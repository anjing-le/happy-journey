import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
const root = process.cwd(),
  require = createRequire(path.join(root, "package.json")),
  baseline = JSON.parse(fs.readFileSync(new URL("../qa/golden-baseline.json", import.meta.url), "utf8"));
const preface = "src/workbench/llm/preface.tsx",
  approved = baseline.prefaceLayoutApproval;
const checked = baseline.files
  .filter((x) => x.file !== preface || !approved)
  .map(({ file, sha256 }) => ({ file, unchanged: createHash("sha256").update(fs.readFileSync(file)).digest("hex") === sha256 }));
const changed = checked.filter((x) => !x.unchanged);
let prefaceSemantics;
if (approved) {
  const ts = require("typescript");
  for (const ext of [".ts", ".tsx"])
    require.extensions[ext] = (m, f) =>
      m._compile(ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { jsx: 4, module: 1, target: 9, esModuleInterop: true } }).outputText, f);
  const React = require("react"),
    { renderToStaticMarkup } = require("react-dom/server"),
    m = require(root + "/" + preface),
    sdk = require(root + "/src/workbench/llm/shared.tsx");
  const source = fs.readFileSync(preface, "utf8"),
    ast = ts.createSourceFile(preface, source, 99, true, 4),
    events = [];
  function walk(node) {
    if (ts.isJsxAttribute(node) && node.name.getText(ast) === "onClick") events.push(node.initializer.getText(ast).replace(/\s+/g, " "));
    ts.forEachChild(node, walk);
  }
  walk(ast);
  const pages = m.pages["llm-book-overview"].map((p) => ({
    label: p.label,
    texts: [
      ...renderToStaticMarkup(
        React.createElement(
          sdk.IllustrationCanvas,
          { label: p.label },
          p.render(true, () => {}),
        ),
      ).matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g),
    ].map((x) => x[1]),
  }));
  prefaceSemantics = {
    lesson: JSON.stringify(m.llmBookOverview) === JSON.stringify(approved.lesson),
    events: JSON.stringify(events) === JSON.stringify(approved.events),
    pageTextAndOrder: JSON.stringify(pages) === JSON.stringify(approved.pages),
  };
  if (Object.values(prefaceSemantics).some((v) => !v)) changed.push({ file: preface, unchanged: false });
}
console.log(JSON.stringify({ baseline: baseline.commit, byteIdentical: checked.length, approvedPrefaceLayout: prefaceSemantics, changed }, null, 2));
if (changed.length) process.exitCode = 1;
