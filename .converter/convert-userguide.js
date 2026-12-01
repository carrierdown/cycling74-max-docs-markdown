"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "userguide", "content");
const OUT = path.join(ROOT, "markdown", "userguide");

const Fragment = Symbol("Fragment");

// jsx shim: returns a lightweight node the renderer understands.
function h(type, props) {
  props = props || {};
  return { $$: true, type, props, children: props.children };
}
const runtime = { Fragment, jsx: h, jsxs: h };

function loadModule(code) {
  // code is a function body that uses arguments[0] and ends with `return {default: MDXContent}`
  const fn = new Function(code);
  return fn(runtime);
}

// ---- render node tree to markdown ----
function textOf(node) {
  // raw text content, no markdown formatting (for code blocks)
  if (node == null || node === false) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node.$$) return textOf(node.children);
  return "";
}

function langFromClass(cls) {
  if (!cls) return "";
  const m = String(cls).match(/language-([\w-]+)/);
  if (m) return m[1];
  return "";
}

// inline vs block context handled by tag
function render(node, ctx) {
  ctx = ctx || {};
  if (node == null || node === false || node === true) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map((n) => render(n, ctx)).join("");
  if (!node.$$) return "";

  const { type, props } = node;
  const kids = props.children;

  if (type === Fragment) return render(kids, ctx);
  if (typeof type !== "string") return render(kids, ctx); // unknown component -> children

  const inner = () => render(kids, ctx);

  switch (type) {
    case "h1":
      return `\n# ${render(kids, ctx).trim()}\n\n`;
    case "h2":
      return `\n## ${render(kids, ctx).trim()}\n\n`;
    case "h3":
      return `\n### ${render(kids, ctx).trim()}\n\n`;
    case "h4":
      return `\n#### ${render(kids, ctx).trim()}\n\n`;
    case "h5":
      return `\n##### ${render(kids, ctx).trim()}\n\n`;
    case "h6":
      return `\n###### ${render(kids, ctx).trim()}\n\n`;
    case "p":
      return `\n${render(kids, ctx).trim()}\n\n`;
    case "br":
      return "  \n";
    case "strong":
    case "b":
      return `**${inner()}**`;
    case "em":
    case "i":
      return `*${inner()}*`;
    case "del":
    case "s":
      return `~~${inner()}~~`;
    case "a": {
      const href = props.href || "";
      const t = render(kids, ctx).trim() || href;
      return href ? `[${t}](${href})` : t;
    }
    case "code":
      if (ctx.inPre) return render(kids, { ...ctx });
      return "`" + textOf(kids).replace(/`/g, "\\`") + "`";
    case "pre": {
      const lang = langFromClass(props.className) || findLang(kids);
      const body = textOf(kids).replace(/\n$/, "");
      return `\n\`\`\`${lang}\n${body}\n\`\`\`\n\n`;
    }
    case "kbd":
      return "`" + textOf(kids) + "`";
    case "span":
      return render(kids, ctx);
    case "ul":
      return "\n" + renderList(kids, ctx, false) + "\n";
    case "ol":
      return "\n" + renderList(kids, ctx, true) + "\n";
    case "li":
      return render(kids, ctx); // handled by renderList
    case "blockquote": {
      const t = render(kids, ctx).trim();
      return "\n" + t.split("\n").map((l) => "> " + l).join("\n") + "\n\n";
    }
    case "img": {
      const src = props.src || "";
      const alt = props.alt || "";
      return `![${alt}](${src})`;
    }
    case "figure":
      return "\n" + render(kids, ctx).trim() + "\n\n";
    case "figcaption":
      return `\n*${render(kids, ctx).trim()}*\n`;
    case "hr":
      return "\n---\n\n";
    // tables
    case "table":
      return "\n" + renderTable(node, ctx) + "\n";
    case "thead":
    case "tbody":
    case "tr":
    case "th":
    case "td":
      return render(kids, ctx);
    // svg / math and their children -> drop (diagrams not representable)
    case "svg":
      return "";
    case "math": {
      const t = textOf(kids).trim();
      return t ? "`" + t + "`" : "";
    }
    default:
      return render(kids, ctx);
  }
}

function findLang(kids) {
  // pre often wraps a <code className="language-x">
  let found = "";
  (function rec(n) {
    if (found || n == null) return;
    if (Array.isArray(n)) return n.forEach(rec);
    if (n.$$) {
      const l = langFromClass(n.props && n.props.className);
      if (l) {
        found = l;
        return;
      }
      rec(n.children);
    }
  })(kids);
  return found;
}

function renderList(kids, ctx, ordered) {
  const items = [];
  (function collect(n) {
    if (n == null) return;
    if (Array.isArray(n)) return n.forEach(collect);
    if (n.$$) {
      if (n.type === "li") items.push(n);
      else if (n.type === Fragment) collect(n.children);
    }
  })(kids);
  let out = "";
  items.forEach((li, i) => {
    const marker = ordered ? `${i + 1}. ` : "- ";
    let body = render(li.props.children, ctx).trim();
    // indent continuation lines
    body = body.replace(/\n/g, "\n" + " ".repeat(marker.length));
    out += marker + body + "\n";
  });
  return out;
}

function renderTable(node, ctx) {
  const rows = [];
  (function collect(n) {
    if (n == null) return;
    if (Array.isArray(n)) return n.forEach(collect);
    if (n.$$) {
      if (n.type === "tr") rows.push(n);
      else collect(n.children);
    }
  })(node.props.children);
  if (!rows.length) return "";
  const cellText = (tr) => {
    const cells = [];
    (function collect(n) {
      if (n == null) return;
      if (Array.isArray(n)) return n.forEach(collect);
      if (n.$$) {
        if (n.type === "th" || n.type === "td") cells.push(render(n.props.children, ctx).replace(/\n+/g, " ").replace(/\|/g, "\\|").trim());
        else collect(n.children);
      }
    })(tr.props.children);
    return cells;
  };
  const header = cellText(rows[0]);
  let out = "| " + header.join(" | ") + " |\n";
  out += "| " + header.map(() => "---").join(" | ") + " |\n";
  for (let i = 1; i < rows.length; i++) {
    out += "| " + cellText(rows[i]).join(" | ") + " |\n";
  }
  return out;
}

function frontMatter(j) {
  const fm = ["---"];
  const q = (s) => JSON.stringify(String(s));
  if (j.title) fm.push(`title: ${q(j.title)}`);
  if (j.description) fm.push(`description: ${q(j.description)}`);
  if (Array.isArray(j.tags) && j.tags.length) fm.push(`tags: [${j.tags.map(q).join(", ")}]`);
  if (Array.isArray(j.categories) && j.categories.length) fm.push(`categories: [${j.categories.map(q).join(", ")}]`);
  fm.push("---");
  return fm.join("\n") + "\n\n";
}

function convertOne(file) {
  const j = JSON.parse(fs.readFileSync(file, "utf8"));
  const mod = loadModule(j.content);
  const tree = mod.default({});
  let body = render(tree, {});
  body = body.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  return frontMatter(j) + body;
}

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else cb(p);
  }
}

let count = 0,
  errs = 0;
walk(SRC, (file) => {
  if (!file.endsWith(".json")) return;
  const rel = path.relative(SRC, file);
  const outFile = path.join(OUT, rel.replace(/\.json$/, ".md"));
  try {
    const md = convertOne(file);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, md);
    count++;
  } catch (e) {
    errs++;
    console.error("ERR", rel, e.message);
  }
});
console.log(`userguide converted: ${count}, errors: ${errs}`);
