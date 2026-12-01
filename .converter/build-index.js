"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const MD = path.join(ROOT, "markdown");

function firstQuote(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "m"));
  return m ? m[1].replace(/\\"/g, '"') : "";
}

// ---- refpages index, grouped by module folder ----
const refRoot = path.join(MD, "refpages");
const modules = fs.readdirSync(refRoot).filter((d) => fs.statSync(path.join(refRoot, d)).isDirectory());
const moduleTitles = {
  "max-ref": "Max",
  "msp-ref": "MSP (Audio)",
  "jit-ref": "Jitter (Video/Matrix)",
  "m4l-ref": "Max for Live",
  "abl-ref": "Ableton DSP",
};
for (const mod of modules) {
  const dir = path.join(refRoot, mod);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "index.md").sort();
  let idx = `# ${moduleTitles[mod] || mod} Object Reference\n\n${files.length} objects.\n\n`;
  for (const f of files) {
    const txt = fs.readFileSync(path.join(dir, f), "utf8");
    const name = (txt.match(/^# (.+)$/m) || [, f.replace(/\.md$/, "")])[1];
    const dm = txt.match(/^> (.+)$/m);
    const digest = dm ? dm[1] : "";
    idx += `- [${name}](${f})${digest ? " — " + digest : ""}\n`;
  }
  fs.writeFileSync(path.join(dir, "index.md"), idx);
}

// ---- userguide index (recursive) ----
const ugRoot = path.join(MD, "userguide");
function ugEntries(dir, base = "") {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.isDirectory()) {
      out.push({ dir: true, name: e.name, rel: path.join(base, e.name) });
      out.push(...ugEntries(path.join(dir, e.name), path.join(base, e.name)));
    } else if (e.name.endsWith(".md") && e.name !== "index.md" && e.name !== "README.md") {
      const txt = fs.readFileSync(path.join(dir, e.name), "utf8");
      const fm = (txt.match(/^---\n([\s\S]*?)\n---/) || [, ""])[1];
      out.push({
        name: firstQuote(fm, "title") || e.name.replace(/\.md$/, ""),
        desc: firstQuote(fm, "description"),
        rel: path.join(base, e.name),
      });
    }
  }
  return out;
}
const ug = ugEntries(ugRoot);
let ugIdx = `# Max/MSP User Guide\n\nTopic guides converted from the Cycling '74 documentation.\n\n`;
for (const e of ug) {
  if (e.dir) {
    ugIdx += `\n### ${e.name}/\n\n`;
  } else {
    ugIdx += `- [${e.name}](${e.rel})${e.desc ? " — " + e.desc : ""}\n`;
  }
}
fs.writeFileSync(path.join(ugRoot, "README.md"), ugIdx);

// ---- top-level README ----
let readme = `# Cycling '74 Max/MSP Documentation (Markdown)\n\n`;
readme += `Machine-readable Markdown conversion of the Max/MSP reference and user guide, ` +
  `for easy reference by humans and LLMs.\n\n`;
readme += `## User Guide\n\nConceptual topic guides — see [userguide/README.md](userguide/README.md).\n\n`;
readme += `## Object Reference\n\nPer-object reference pages (inlets, outlets, arguments, messages, attributes):\n\n`;
for (const mod of modules) {
  const n = fs.readdirSync(path.join(refRoot, mod)).filter((f) => f.endsWith(".md") && f !== "index.md").length;
  readme += `- [${moduleTitles[mod] || mod}](refpages/${mod}/index.md) — ${n} objects\n`;
}
readme += `\n---\n\n`;
readme += `*Source: \`/Applications/Max.app/Contents/Resources/C74/docs\` ` +
`(plus the \`ableton-dsp\` package docs at ` +
`\`/Applications/Max.app/Contents/Resources/C74/packages/ableton-dsp/docs\` for the \`abl-ref\` module). ` +
`Regenerate with the scripts in \`.converter/\`. Images are referenced from the original ` +
`\`userguide/images/\` and \`refpages/\` folders.*\n`;
fs.writeFileSync(path.join(MD, "README.md"), readme);

console.log("indexes generated:", modules.length, "module indexes + userguide index + README");
