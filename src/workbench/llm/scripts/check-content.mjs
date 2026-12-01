import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
const root = process.cwd(),
  require = createRequire(path.join(root, "package.json")),
  ts = require("typescript");
for (const ext of [".ts", ".tsx"])
  require.extensions[ext] = (module, file) =>
    module._compile(
      ts.transpileModule(fs.readFileSync(file, "utf8"), {
        compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
      }).outputText,
      file,
    );
const { chapterModules } = require(root + "/src/workbench/llm/registry.ts");
const { pages: prefacePages } = require(root + "/src/workbench/llm/preface.tsx");
const { llmJourney } = require(root + "/src/workbench/llmData.ts");
const { llmFrontMatterSources } = require(root + "/src/workbench/llmIndex.ts");
const { llmChapterSource } = require(root + "/src/workbench/llm/chapters/ch01.tsx");
const pages = Object.assign({}, prefacePages, ...chapterModules.map((m) => m.pages));
const errors = [],
  ids = new Set(),
  scenes = new Set(),
  coverage = new Set([...Object.values(llmFrontMatterSources), llmChapterSource.url]),
  chapters = [];
for (const m of chapterModules) {
  const file = `src/workbench/llm/chapters/ch${String(m.number).padStart(2, "0")}.tsx`,
    source = fs.readFileSync(file, "utf8"),
    mod = require(root + "/" + file);
  for (const url of mod.sourceUrls || []) coverage.add(url.replace(/#.*$/, ""));
  if (!m.lessons[0]?.isOverview) errors.push(`${m.number}: missing overview`);
  if (/\bTiny\b|from\s*['"][^'"]*[Ii]nk|<rect\b|<Sheet\b/.test(source)) errors.push(`${m.number}: private drawing primitive`);
  chapters.push({ number: m.number, lessons: m.lessons.length, pages: m.lessons.reduce((n, l) => n + l.steps.length, 0), lines: source.split("\n").length });
}
for (const c of llmJourney.chapters)
  for (const l of c.lessons) {
    if (ids.has(l.id)) errors.push(`duplicate lesson ${l.id}`);
    ids.add(l.id);
    if (scenes.has(l.scene)) errors.push(`duplicate scene ${l.scene}`);
    scenes.add(l.scene);
    if (l.sourceUrl) coverage.add(l.sourceUrl.replace(/#.*$/, ""));
    if (pages[l.scene]?.length !== l.steps.length) errors.push(`${l.id}: pages/steps mismatch`);
    for (const [i, s] of l.steps.entries()) {
      const at = `${l.id}/${i}`;
      if (!s.lead || s.title === s.lead) errors.push(`${at}: missing or repeated lead`);
      if ([...s.anchor].length < 4 || [...s.anchor].length > 7) errors.push(`${at}: next-page anchor ${s.anchor}`);
      if (s.body) errors.push(`${at}: prose body`);
      if (!s.points || s.points.length < 2 || s.points.length > 4) errors.push(`${at}: points count`);
      if (!s.takeaway) errors.push(`${at}: missing practical takeaway`);
      if (/原文|原书|原站|白皮书|本站|机制演示|生产实测|本地教学模拟/.test(JSON.stringify({ title: s.title, lead: s.lead, points: s.points, takeaway: s.takeaway })))
        errors.push(`${at}: reader-facing source or disclaimer copy`);
      if (typeof pages[l.scene]?.[i]?.render !== "function") errors.push(`${at}: missing renderer`);
    }
  }
const catalog = JSON.parse(fs.readFileSync("src/workbench/llm/sources/catalog.json", "utf8"));
for (const entry of catalog) {
  const data = JSON.parse(fs.readFileSync("src/workbench/llm/sources/" + entry.file, "utf8")),
    sha256 = createHash("sha256").update(data.text).digest("hex");
  if (sha256 !== entry.sha256 || data.sha256 !== sha256 || data.url !== entry.url) errors.push("Source integrity: " + entry.url);
}
const unmapped = catalog.map((x) => x.url).filter((u) => !coverage.has(u)),
  primary = new Set(llmJourney.chapters.flatMap((c) => c.lessons.map((l) => (l.sourceUrl || c.sourceUrl || "").replace(/#.*$/, ""))));
const unlinkedCases = catalog.map((x) => x.url).filter((u) => u.includes("/cases/") && u.endsWith(".html") && !primary.has(u));
if (process.env.LLM_FULL === "1") {
  if (chapterModules.length !== 30 || new Set(chapterModules.map((m) => m.number)).size !== 30) errors.push("Incomplete chapter registry");
  if (unmapped.length) errors.push("Unmapped source documents: " + unmapped.length);
  if (unlinkedCases.length) errors.push("Cases without direct lesson source links: " + unlinkedCases.length);
}
const report = {
  chapters,
  totalPages: Object.values(pages).reduce((n, p) => n + p.length, 0),
  lessons: ids.size,
  sourceDocuments: catalog.length,
  sourceCoverage: coverage.size,
  unmapped,
  unlinkedCases,
  errors,
};
if (process.env.LLM_CONTENT_REPORT) fs.writeFileSync(process.env.LLM_CONTENT_REPORT, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
process.exitCode = errors.length ? 1 : 0;
