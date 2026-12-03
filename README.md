## Max/MSP 9.2.1 documentation reference

A machine-readable Markdown conversion of the official Max/MSP docs lives in
**`markdown/`** — handy for both people and LLMs.

**Entry point:** [`markdown/README.md`](/markdown/README.md)

### How the docs were generated

- **User guide** pages were compiled MDX (JS + JSX runtime) inside JSON; a `jsx → markdown` shim
  renders headings, links, fenced code, tables, lists, blockquotes, and images.
- **Reference pages** were XML, parsed and rendered to structured Markdown.
- The original untouched sources (XML refpages, MDX/JSON userguide, images) remain in
  `/refpages/` and `/userguide/`.

Regenerate the Markdown at any time (requires Node.js):

```sh
cd .converter
node convert-refpages.js && node convert-userguide.js && node build-index.js
```

*Source of the docs: Local Max 9.2.1 installation at `/Applications/Max.app/Contents/Resources/C74/docs`.
In Max 9.2.1, the Ableton DSP (`abl.*`) refpages ship in the bundled package at
`/Applications/Max.app/Contents/Resources/C74/packages/ableton-dsp/docs` and are copied into `/refpages/abl-ref/`.*
