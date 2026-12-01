"use strict";
const fs = require("fs");
const path = require("path");
const { XMLParser } = require("fast-xml-parser");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "refpages");
const OUT = path.join(ROOT, "markdown", "refpages");

const parser = new XMLParser({
  preserveOrder: true,
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  trimValues: false,
  processEntities: true,
  htmlEntities: true,
  commentPropName: "#comment",
});

// ---- helpers to navigate preserveOrder trees ----
// A node is an object with one non-"#text"/":@" key => tag, plus ":@" for attrs.
function tagName(node) {
  for (const k of Object.keys(node)) {
    if (k === ":@" || k === "#text" || k === "#comment") continue;
    return k;
  }
  return null;
}
function attrs(node) {
  const a = node[":@"] || {};
  const out = {};
  for (const k of Object.keys(a)) out[k.replace(/^@_/, "")] = a[k];
  return out;
}
function children(node) {
  const t = tagName(node);
  return t ? node[t] : [];
}
// find first child element with given tag
function child(node, name) {
  for (const c of children(node)) if (tagName(c) === name) return c;
  return null;
}
function childrenNamed(node, name) {
  return children(node).filter((c) => tagName(c) === name);
}

// ---- inline rendering (mixed content) ----
function renderInline(nodes) {
  if (!Array.isArray(nodes)) return "";
  let out = "";
  for (const n of nodes) {
    if (typeof n["#text"] !== "undefined") {
      out += String(n["#text"]);
      continue;
    }
    const t = tagName(n);
    if (!t) continue;
    const a = attrs(n);
    const inner = renderInline(children(n));
    switch (t) {
      case "m": // message / literal
      case "o": // object name
      case "at": // attribute name
      case "ar": // argument
      case "misc":
        out += "`" + inner.trim() + "`";
        break;
      case "b":
        out += "**" + inner + "**";
        break;
      case "i":
        out += "*" + inner + "*";
        break;
      case "s":
        out += "~~" + inner + "~~";
        break;
      case "sup":
        out += "^" + inner;
        break;
      case "br":
        out += "  \n";
        break;
      case "a":
      case "link":
      case "openfilelink": {
        const href = a.href || a.name || a.ref || "";
        const text = inner.trim() || href;
        out += href ? `[${text}](${href})` : text;
        break;
      }
      case "code":
      case "pre":
        out += "`" + inner.trim() + "`";
        break;
      default:
        out += inner;
    }
  }
  return out;
}

// collapse pretty-print whitespace for a block of inline content
function inlineText(nodes) {
  return renderInline(nodes)
    .replace(/[ \t]*\n[ \t]*/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.,;:)])/g, "$1")
    .trim();
}

// get digest/description/discussion text of a node
function sect(node, name) {
  const c = child(node, name);
  return c ? inlineText(children(c)) : "";
}

function esc(s) {
  return String(s).replace(/\|/g, "\\|");
}

// ---- section builders ----
function buildIOList(listNode, itemTag, label) {
  if (!listNode) return "";
  const items = childrenNamed(listNode, itemTag);
  if (!items.length) return "";
  let md = `\n## ${label}\n\n`;
  for (const it of items) {
    const a = attrs(it);
    const id = a.id !== undefined ? a.id : "";
    const type = a.type && a.type !== "INLET_TYPE" && a.type !== "OUTLET_TYPE" ? ` (${a.type})` : "";
    const digest = sect(it, "digest");
    const desc = sect(it, "description");
    const head = [id !== "" ? `**${id}**` : null, type ? type.trim() : null].filter(Boolean).join(" ");
    md += `- ${head ? head + ": " : ""}${digest || ""}`.trimEnd() + "\n";
    if (desc && desc !== "TEXT_HERE" && desc !== digest) md += `  ${desc}\n`;
  }
  return md;
}

function buildArgs(node) {
  const list = child(node, "objarglist");
  if (!list) return "";
  const args = childrenNamed(list, "objarg");
  if (!args.length) return "";
  let md = `\n## Arguments\n\n`;
  for (const ar of args) {
    const a = attrs(ar);
    const opt = a.optional === "1" ? " *(optional)*" : "";
    const type = a.type ? ` \`${a.type}\`` : "";
    const digest = sect(ar, "digest");
    const desc = sect(ar, "description");
    const disc = sect(ar, "discussion");
    md += `### ${a.name}${type}${opt}\n\n`;
    if (digest) md += `${digest}\n\n`;
    if (desc && desc !== "TEXT_HERE" && desc !== digest) md += `${desc}\n\n`;
    if (disc) md += `${disc}\n\n`;
  }
  return md;
}

function buildMethods(node, listTag, label) {
  const list = child(node, listTag);
  if (!list) return "";
  const methods = children(list).filter((c) => {
    const t = tagName(c);
    return t && /method$/.test(t) === false ? t.endsWith("method") || t === "method" : true;
  });
  const ms = children(list).filter((c) => tagName(c) && tagName(c).toLowerCase().includes("method"));
  if (!ms.length) return "";
  let md = `\n## ${label}\n\n`;
  for (const m of ms) {
    const a = attrs(m);
    const argl = child(m, "arglist");
    let sig = "";
    if (argl) {
      const parts = children(argl)
        .filter((c) => tagName(c) === "arg" || tagName(c) === "arggroup")
        .map((c) => {
          const aa = attrs(c);
          return aa.name ? `${aa.name}${aa.optional === "1" ? "?" : ""}` : "";
        })
        .filter(Boolean);
      if (parts.length) sig = " " + parts.join(" ");
    }
    const digest = sect(m, "digest");
    const desc = sect(m, "description");
    md += `### \`${a.name}${sig}\``;
    if (a.type) md += ` — ${a.type}`;
    md += `\n\n`;
    if (digest) md += `${digest}\n\n`;
    if (desc && desc !== digest) md += `${desc}\n\n`;
  }
  return md;
}

function enumValues(attrNode) {
  // look for enumlist anywhere in nested attributelists
  const found = [];
  function rec(n) {
    for (const c of children(n)) {
      if (tagName(c) === "enumlist") {
        for (const e of childrenNamed(c, "enum")) {
          const a = attrs(e);
          const d = sect(e, "digest");
          found.push(a.name + (d ? ` — ${d}` : ""));
        }
      } else if (tagName(c)) rec(c);
    }
  }
  rec(attrNode);
  return found;
}
function attrMeta(attrNode) {
  // gather label/default/units from nested attributelist metadata
  const meta = {};
  for (const al of childrenNamed(attrNode, "attributelist")) {
    for (const sub of childrenNamed(al, "attribute")) {
      const a = attrs(sub);
      if (a.value && ["default", "label", "units", "range"].includes(a.name) && !meta[a.name]) {
        meta[a.name] = a.value;
      }
    }
  }
  return meta;
}

function buildAttributes(node) {
  const list = child(node, "attributelist");
  if (!list) return "";
  const items = childrenNamed(list, "attribute");
  if (!items.length) return "";
  let md = `\n## Attributes\n\n`;
  for (const at of items) {
    const a = attrs(at);
    const access = [a.get === "1" ? "get" : null, a.set === "1" ? "set" : null].filter(Boolean).join("/");
    const digest = sect(at, "digest");
    const desc = sect(at, "description");
    const meta = attrMeta(at);
    md += `### ${a.name}`;
    const bits = [];
    if (a.type) bits.push(a.type);
    if (a.size && a.size !== "1") bits.push(`size ${a.size}`);
    if (access) bits.push(access);
    if (bits.length) md += ` \`(${bits.join(", ")})\``;
    md += `\n\n`;
    if (meta.label) md += `*${meta.label}*\n\n`;
    if (digest) md += `${digest}\n\n`;
    if (desc && desc !== digest) md += `${desc}\n\n`;
    const kv = [];
    if (meta.default) kv.push(`Default: \`${meta.default}\``);
    if (meta.range) kv.push(`Range: \`${meta.range}\``);
    if (meta.units) kv.push(`Units: ${meta.units}`);
    if (kv.length) md += kv.join(" · ") + "\n\n";
    const evs = enumValues(at);
    if (evs.length) {
      md += `Values:\n`;
      for (const e of evs) md += `- \`${e.split(" — ")[0]}\`${e.includes(" — ") ? " — " + e.split(" — ").slice(1).join(" — ") : ""}\n`;
      md += `\n`;
    }
  }
  return md;
}

function buildSeeAlso(node) {
  const list = child(node, "seealsolist");
  if (!list) return "";
  const items = childrenNamed(list, "seealso").map((s) => attrs(s).name).filter(Boolean);
  if (!items.length) return "";
  return `\n## See Also\n\n` + items.map((n) => `- [${n}](${n}.md)`).join("\n") + "\n";
}

function convertOne(file, rel) {
  const xml = fs.readFileSync(file, "utf8");
  const tree = parser.parse(xml);
  const objNode = tree.find((n) => tagName(n) === "c74object");
  if (!objNode) return null;
  const a = attrs(objNode);
  const name = a.name || path.basename(file).replace(/\.maxref\.xml$/, "");
  const digest = sect(objNode, "digest");
  const description = sect(objNode, "description");
  const disc = sect(objNode, "discussion");

  let md = `# ${name}\n\n`;
  const meta = [];
  if (a.module) meta.push(`**Module:** ${a.module}`);
  if (a.category) meta.push(`**Category:** ${a.category}`);
  if (meta.length) md += meta.join(" · ") + "\n\n";
  if (digest) md += `> ${digest}\n\n`;
  if (description) md += `${description}\n\n`;
  if (disc) md += `${disc}\n\n`;

  // tags from metadata
  const mdl = child(objNode, "metadatalist");
  if (mdl) {
    const tags = childrenNamed(mdl, "metadata")
      .filter((m) => attrs(m).name === "tag")
      .map((m) => inlineText(children(m)))
      .filter(Boolean);
    if (tags.length) md += `**Tags:** ${[...new Set(tags)].join(", ")}\n\n`;
  }

  md += buildIOList(child(objNode, "inletlist"), "inlet", "Inlets");
  md += buildIOList(child(objNode, "outletlist"), "outlet", "Outlets");
  md += buildArgs(objNode);
  md += buildMethods(objNode, "methodlist", "Messages");
  md += buildMethods(objNode, "mcwrapper", "MC Wrapper Messages");
  md += buildMethods(objNode, "jittermethodlist", "Jitter Messages");
  md += buildAttributes(objNode);
  md += buildSeeAlso(objNode);

  md = md.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  return { name, md };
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
  if (!file.endsWith(".maxref.xml") && !file.endsWith(".xml")) return;
  if (!file.endsWith(".maxref.xml")) return; // skip modules index xml
  const rel = path.relative(SRC, file);
  const outFile = path.join(OUT, rel.replace(/\.maxref\.xml$/, ".md"));
  try {
    const res = convertOne(file, rel);
    if (!res) return;
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, res.md);
    count++;
  } catch (e) {
    errs++;
    console.error("ERR", rel, e.message);
  }
});
console.log(`refpages converted: ${count}, errors: ${errs}`);
