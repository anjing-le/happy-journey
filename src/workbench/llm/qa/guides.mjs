import fs from "node:fs/promises";
import { spawn } from "node:child_process";
const dir = "/tmp/ai-human-first-qa",
  profile = dir + "/chrome-" + process.pid;
await fs.mkdir(profile, { recursive: true });
const proc = spawn(
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--no-first-run",
    "--disable-gpu",
    "--remote-debugging-port=0",
    "--user-data-dir=" + profile,
    "--allow-file-access-from-files",
    "about:blank",
  ],
  { stdio: "ignore" },
);
let port;
for (let i = 0; i < 100; i++) {
  try {
    port = (await fs.readFile(profile + "/DevToolsActivePort", "utf8")).split(
      "\n",
    )[0];
    break;
  } catch {
    await new Promise((r) => setTimeout(r, 100));
  }
}
const targets = await (
  await fetch("http://127.0.0.1:" + port + "/json")
).json();
const ws = new WebSocket(
  targets.find((t) => t.type === "page").webSocketDebuggerUrl,
);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const jobs = new Map();
ws.onmessage = (e) => {
  const d = JSON.parse(e.data);
  if (d.id) {
    jobs.get(d.id)?.(d);
    jobs.delete(d.id);
  }
};
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const i = ++id;
    jobs.set(i, (d) => (d.error ? reject(d.error) : resolve(d.result)));
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const ev = async (expression) =>
  (
    await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    })
  ).result.value;
await send("Page.enable");
await send("Runtime.enable");
const fullHtml = (await fs.readFile("dist/ai-agent/index.html", "utf8"))
  .replaceAll('"/assets/', '"file://' + process.cwd() + "/dist/assets/")
  .replaceAll(
    '"/favicon.svg',
    '"file://' + process.cwd() + "/dist/favicon.svg",
  );
await fs.writeFile(dir + "/workbench.html", fullHtml);
const metadata = JSON.parse(await fs.readFile(dir + "/metadata.json", "utf8"));
const checks = [],
  anchors = [],
  wheel = [],
  errors = [];
ws.addEventListener("message", (e) => {
  const d = JSON.parse(e.data);
  if (d.method === "Runtime.exceptionThrown")
    errors.push(d.params.exceptionDetails.text);
});
for (const width of [1440, 860]) {
  await ev("try{localStorage.clear()}catch{}");
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: width === 1440 ? 900 : 720,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", {
    url: "file://" + dir + "/workbench.html?guides=" + width,
  });
  await new Promise((r) => setTimeout(r, 450));
  for (let ch = 1; ch <= 30; ch++) {
    const number = String(ch).padStart(2, "0");
    await ev(
      `(()=>{const h=[...document.querySelectorAll('.wb-chapter__head')].find(x=>x.textContent.trim().startsWith('${number} ·'));if(h.getAttribute('aria-expanded')!=='true')h.click()})()`,
    );
    await new Promise((r) => setTimeout(r, 30));
    const open = async () => {
      await ev(
        `document.querySelector('#wb-ai-agent-ai-native-${number}-lessons .wb-tab').click()`,
      );
      await new Promise((r) => setTimeout(r, 45));
    };
    await open();
    const guide = await ev(
      `({scene:document.querySelector('[data-llm-scene]').dataset.llmScene,button:document.querySelector('.wb-btn-next').textContent.trim(),targets:[...document.querySelectorAll('[data-guide-target]')].map(e=>e.dataset.guideTarget)})`,
    );
    anchors.push({
      chapter: ch,
      viewport: width,
      rendered: guide.button,
      requiresSharedAnchorFix: true,
    });
    const ss = await send("Page.captureScreenshot", { format: "png" });
    if ([1, 5, 10, 16, 17, 25, 28, 29, 30].includes(ch))
      await fs.writeFile(
        dir + "/guide-" + ch + "-" + width + ".png",
        Buffer.from(ss.data, "base64"),
      );
    for (let q = 0; q < 3; q++) {
      if (q) await open();
      const b = await ev(
        `(()=>{const e=document.querySelectorAll('[data-guide-target]')[${q}],r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`,
      );
      await send("Input.dispatchMouseEvent", {
        type: "mousePressed",
        x: b.x,
        y: b.y,
        button: "left",
        clickCount: 1,
      });
      await send("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        x: b.x,
        y: b.y,
        button: "left",
        clickCount: 1,
      });
      await new Promise((r) => setTimeout(r, 45));
      const actual = await ev(
        `({scene:document.querySelector('[data-llm-scene]').dataset.llmScene,page:document.querySelector('[data-llm-page]').dataset.llmPage})`,
      );
      checks.push({
        chapter: ch,
        viewport: width,
        question: q,
        expected: "llm-" + guide.targets[q],
        actual,
        passed:
          actual.scene === "llm-" + guide.targets[q] && actual.page === "0",
      });
    }
    await open();
    const b = await ev(
      `(()=>{const r=document.querySelector('.stage-svg').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`,
    );
    for (let k = 0; k < 3; k++)
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        x: b.x,
        y: b.y,
        deltaX: 0,
        deltaY: 42,
      });
    await new Promise((r) => setTimeout(r, 130));
    const actual = await ev(
      `document.querySelector('[data-llm-scene]').dataset.llmScene`,
    );
    wheel.push({
      chapter: ch,
      viewport: width,
      passed: actual === "llm-ch" + number + "-1",
    });
  }
}
await fs.writeFile(
  dir + "/guides.json",
  JSON.stringify({ checks, anchors, wheel, errors }, null, 2),
);
console.log(
  JSON.stringify({
    jumps: checks.length,
    jumpFailures: checks.filter((c) => !c.passed).length,
    wheel: wheel.length,
    wheelFailures: wheel.filter((c) => !c.passed).length,
    errors,
  }),
);
ws.close();
proc.kill();
await new Promise((r) => setTimeout(r, 300));
await fs.rm(profile, {
  recursive: true,
  force: true,
  maxRetries: 5,
  retryDelay: 200,
});
