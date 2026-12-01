import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = process.cwd(),
  require = createRequire(path.join(root, "package.json")),
  ts = require("typescript");
for (const ext of [".ts", ".tsx"])
  require.extensions[ext] = (m, f) =>
    m._compile(
      ts.transpileModule(fs.readFileSync(f, "utf8"), { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } })
        .outputText,
      f,
    );
const names = (process.env.CORE_BOOKS || 'finance,music,food,fitness').split(',');
const books = names.map(id => require(root + '/src/workbench/' + id + '/book.ts'));
const configs = books.map(b => b.journey);
const homeTitles = require(root + '/src/content.ts').tracks.filter(t => t.href).map(t => t.seriesTitle || t.name).join('|');
const only = process.env.CORE_CHAPTERS?.split(",").map(Number);
const dir = process.env.CORE_QA_OUT || process.env.JOURNEY_QA_OUTPUT || "/tmp/core-books-audit";
fs.mkdirSync(dir, { recursive: true });
for (const route of ["", ...configs.map((c) => c.id)])
  fs.writeFileSync(
    dir + "/" + (route || "home") + ".html",
    fs.readFileSync(`${root}/dist/${route ? route + "/" : ""}index.html`, "utf8").replace(/(["'])\/(?:happy-journey\/)?assets\//g, `$1file://${root}/dist/assets/`),
  );
const profile = dir + "/chrome-" + process.pid,
  chrome = spawn(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--no-first-run",
      "--allow-file-access-from-files",
      "--disable-gpu",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--remote-debugging-port=0",
      "--user-data-dir=" + profile,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
process.on("exit", () => chrome.kill());
let tab;
for (let i = 0; i < 100; i++) {
  try {
    const port = fs.readFileSync(profile + "/DevToolsActivePort", "utf8").split("\n")[0];
    tab = (await (await fetch("http://127.0.0.1:" + port + "/json")).json()).find((x) => x.type === "page");
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 80));
  }
}
if (!tab) throw Error("Chrome failed");
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let seq = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const d = JSON.parse(e.data);
  if (d.id) {
    pending.get(d.id)?.(d);
    pending.delete(d.id);
  }
};
const call = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (d) => (d.error ? reject(d.error) : resolve(d.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
const ev = async (expression) => {
  const r = await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const frame = () => ev("new Promise(r=>setTimeout(r,320))");
await call("Page.enable");
await call("Runtime.enable");
const errors = [],
  issues = [],
  samples = [],
  wheels = [],
  duplicates = [];
let checked = 0,
  links = 0;
ws.addEventListener("message", (e) => {
  const d = JSON.parse(e.data);
  if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails);
});
async function open(route, vp) {
  await call("Emulation.setDeviceMetricsOverride", { ...vp, deviceScaleFactor: 1, mobile: false });
  await call("Page.navigate", { url: pathToFileURL(`${dir}/${route || "home"}.html`).href });
  await ev("new Promise(r=>setTimeout(r,170))");
  if (route) {
    await ev(`localStorage.removeItem('happy-journey:${route}:v6')`);
    await call("Page.reload");
    await ev("new Promise(r=>setTimeout(r,170))");
  }
}
async function select(config, ch, l) {
  const list = `wb-${config.id}-${ch.id}-lessons`;
  if (ch.title && !(await ev(`!!document.getElementById(${JSON.stringify(list)})`))) {
    await ev(
      `(()=>{const b=[...document.querySelectorAll('.wb-chapter__head--btn')].find(b=>b.querySelector('.wb-chapter__title').textContent===${JSON.stringify(ch.title)});if(!b)throw Error('missing chapter');b.click()})()`,
    );
    await frame();
  }
  await ev(
    `(()=>{const list=document.getElementById(${JSON.stringify(list)});const b=[...list.querySelectorAll('.wb-tab')].find(b=>b.querySelector('.wb-tab__title').textContent===${JSON.stringify(l.title)});if(!b)throw Error('missing tab');b.click()})()`,
  );
  await frame();
}
const inspect = fs.readFileSync(root + "/src/workbench/llm/scripts/geometry-check.js", "utf8").replace(".llm-illustration .stage-svg", ".wb-illustration .stage-svg");
const stateExpr = `(()=>{const e=document.querySelector('[data-book-scene],[data-vc-scene],[data-cs-scene],[data-hi-scene],[data-llm-scene]');return{scene:e?.dataset.bookScene??e?.dataset.vcScene??e?.dataset.csScene??e?.dataset.hiScene??e?.dataset.llmScene,index:Number(e?.dataset.bookPage??e?.dataset.vcPage??e?.dataset.csPage??e?.dataset.hiPage??e?.dataset.llmPage),title:document.querySelector('.wb-step-title')?.textContent,anchor:document.querySelector('.wb-btn-next span')?.textContent,truncated:[...document.querySelectorAll('.wb-tab__title,.wb-chapter__title,.wb-btn-next,.wb-btn-next span,pre')].filter(e=>e.getBoundingClientRect().width>0&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),overflow:document.body.scrollWidth>innerWidth+1,text:[...document.querySelectorAll('.wb-stage-card,.wb-panel')].flatMap(root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const values=[];let n;while(n=w.nextNode())values.push(n.textContent);return values}).join('\\n')}})()`;

const renderers = Object.assign({}, ...books.map(b => b.pages));
function guideTargets(scene, index) {
  const targets = [];
  let current;
  const node = renderers[scene][index].render(true, (lessonId, stepIndex = 0) => {
    current = { lessonId, stepIndex };
  });
  function visit(n) {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) {
      n.forEach(visit);
      return;
    }
    if (typeof n.type === "function") {
      if (n.type.name === "Card" || n.type.name === "DiagramCard") {
        if (n.props.onClick) {
          current = undefined;
          n.props.onClick();
          if (!current) throw Error("Guide card did not select a lesson");
          targets.push(current);
        }
        return;
      }
      visit(n.type(n.props));
      return;
    }
    visit(n.props?.children);
  }
  visit(node);
  return targets;
}

for (const vp of [
  { width: 1440, height: 900 },
  { width: 860, height: 720 },
].filter(vp => !process.env.CORE_WIDTHS || process.env.CORE_WIDTHS.split(",").map(Number).includes(vp.width))) {
  await open("", vp);
  const home = await ev("({titles:[...document.querySelectorAll('.featured-card__title')].map(e=>e.textContent),overflow:document.body.scrollWidth>innerWidth+1})");
  if (home.titles.join("|") !== homeTitles || home.overflow) issues.push({ kind: "home", vp, home });
  const shot = await call("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${dir}/home-${vp.width}.png`, Buffer.from(shot.data, "base64"));
  for (const config of configs) {
    await open(config.id, vp);
    let flat = config.chapters.flatMap((c) => c.lessons);
    for (const [ci, ch] of config.chapters.entries())
      for (const l of !only || only.includes(ci) ? ch.lessons.filter(l => !process.env.CORE_GUIDES_ONLY || l.isOverview) : []) {
        await select(config, ch, l);
        for (const [i, s] of l.steps.entries()) {
          const actual = await ev(stateExpr),
            geo = await ev(inspect);
          checked++;
          const last = l === flat.at(-1) && i === l.steps.length - 1;
          const next = flat[flat.indexOf(l) + 1];
          const expected = i < l.steps.length - 1 ? s.anchor : next ? next.title.replace(/^\d+(?:\.\d+)?\s*/, "") : "回到开头";
          let bad =
            actual.scene !== l.scene ||
            actual.index !== i ||
            actual.title !== s.title ||
            actual.anchor !== expected ||
            actual.truncated.length ||
            actual.overflow ||
            Object.values(geo).some((a) => a.length);
          // Do not mistake technical compounds such as 版本文件 for reader-facing 本文.
          if (/原文|原书|原站|白皮书|(?<![版文日])本文|本站|不连接真实|教学模拟|生产实测|未完成的章节|机制演示/.test(actual.text)) {
            issues.push({ kind: "forbidden", track: config.id, lesson: l.id, index: i });
            bad = true;
          }
          const copy = await ev(
            `(()=>{const texts=[...document.querySelectorAll('.wb-illustration svg text')].map(e=>e.textContent.trim());return texts.filter(t=>t.length>=12&&[${JSON.stringify(s.title)},${JSON.stringify(s.lead)},...${JSON.stringify((s.points || []).map((p) => p.text))}].some(r=>r===t))})()`,
          );
          if (copy.length) duplicates.push({ track: config.id, lesson: l.id, index: i, copy });
          if (bad) issues.push({ track: config.id, chapter: ci, lesson: l.id, index: i, vp, actual, geo });
          if (true) {
            const snap = await call("Page.captureScreenshot", { format: "png" });
            const file = `${dir}/${config.id}-${ci}-${l.id}-${i}-${vp.width}.png`;
            fs.writeFileSync(file, Buffer.from(snap.data, "base64"));
            samples.push(file);
          }
          if (i < l.steps.length - 1) {
            await ev("document.querySelector('.wb-btn-next').click()");
            await frame();
          }
        }
        if (l.isOverview) {
          for (let page = 0; page < l.steps.length; page++) {
            const targets = guideTargets(l.scene, page);
            await select(config, ch, l);
            for (let x = 0; x < page; x++) {
              await ev("document.querySelector('.wb-btn-next').click()");
              await frame();
            }
            const buttons = await ev("document.querySelectorAll('.wb-illustration svg [role=button]').length");
            if (buttons !== targets.length) issues.push({ kind: "guide-button-count", lesson: l.id, page, buttons, expected: targets.length });
            for (let n = 0; n < buttons; n++) {
              await select(config, ch, l);
              for (let x = 0; x < page; x++) {
                await ev("document.querySelector('.wb-btn-next').click()");
                await frame();
              }
              await ev(`document.querySelectorAll('.wb-illustration svg [role=button]')[${n}].dispatchEvent(new MouseEvent('click',{bubbles:true}))`);
              await frame();
              const target = await ev(stateExpr);
              const expectedTarget = flat.find((x) => x.id === targets[n]?.lessonId);
              if (!expectedTarget || target.scene !== expectedTarget.scene || target.index !== targets[n].stepIndex)
                issues.push({ kind: "guide-click", track: config.id, lesson: l.id, page, n, target });
              links++;
            }
          }
        }
      }
    for (const ci of config.chapters.map((_, i) => i).filter((i) => i > 0 && (!only || only.includes(i)))) {
      const ch = config.chapters[ci],
        l = ch.lessons.find((l) => !l.isOverview && l.steps.length > 1);
      if (!l) continue;
      await select(config, ch, l);
      await ev("new Promise(r=>setTimeout(r,350))");
      const p = await ev("(()=>{const r=document.querySelector('.wb-illustration').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()");
      for (let n = 0; n < 4; n++) {
        await call("Input.dispatchMouseEvent", { type: "mouseWheel", ...p, deltaX: 0, deltaY: 42 });
        await ev("new Promise(r=>setTimeout(r,17))");
      }
      await ev("new Promise(r=>setTimeout(r,360))");
      const f = await ev(stateExpr);
      for (let n = 0; n < 4; n++) {
        await call("Input.dispatchMouseEvent", { type: "mouseWheel", ...p, deltaX: 0, deltaY: -42 });
        await ev("new Promise(r=>setTimeout(r,17))");
      }
      await ev("new Promise(r=>setTimeout(r,360))");
      const b = await ev(stateExpr);
      wheels.push({ track: config.id, ci, vp, forward: f.index, back: b.index });
      if (f.index !== 1 || b.index !== 0) issues.push({ kind: "wheel", track: config.id, ci, vp, f, b });
    }
    console.log(JSON.stringify({ track: config.id, vp, checked, issues: issues.length, duplicates: duplicates.length, links }));
  }
}
fs.writeFileSync(dir + "/report.json", JSON.stringify({ checked, links, wheels, duplicates, issues, errors, samples }, null, 2));
console.log(JSON.stringify({ checked, links, wheels: wheels.length, duplicates: duplicates.length, issues: issues.length, errors }));
ws.close();
chrome.kill();
process.exitCode = issues.length || errors.length || duplicates.length ? 1 : 0;
