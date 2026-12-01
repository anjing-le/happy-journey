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
const result = [];
const errors = [];
ws.addEventListener("message", (e) => {
  const d = JSON.parse(e.data);
  if (d.method === "Runtime.exceptionThrown")
    errors.push(d.params.exceptionDetails.text);
});
for (const width of [1440, 860]) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: width === 1440 ? 900 : 720,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url: "file://" + dir + "/workbench.html" });
  for (let i = 0; i < 100; i++) {
    if (await ev('!!document.querySelector(".wb-tab--active")')) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await new Promise((r) => setTimeout(r, 400));
  for (const ch of [1, 5, 10, 16, 21, 25, 29, 30]) {
    await ev(
      `(()=>{const h=[...document.querySelectorAll('.wb-chapter__head')].find(x=>x.textContent.trim().startsWith('${String(ch).padStart(2, "0")} ·'));h.click()})()`,
    );
    await new Promise((r) => setTimeout(r, 70));
    await ev(
      `document.querySelector('#wb-ai-agent-ai-native-${String(ch).padStart(2, "0")}-lessons .wb-tab').click()`,
    );
    await new Promise((r) => setTimeout(r, 120));
    const before = await ev(
      `({scene:document.querySelector('[data-llm-scene]').dataset.llmScene,page:document.querySelector('[data-llm-page]').dataset.llmPage,title:document.querySelector('.wb-step-title').textContent,anchor:document.querySelector('.wb-btn-next').textContent.trim()})`,
    );
    const bounds = await ev(
      `(()=>{const b=document.querySelector('.stage-svg').getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}})()`,
    );
    for (let k = 0; k < 12; k++) {
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        x: bounds.x,
        y: bounds.y,
        deltaX: 0,
        deltaY: 42,
      });
      await new Promise((r) => setTimeout(r, 10));
    }
    await new Promise((r) => setTimeout(r, 150));
    const after = await ev(
      `({page:document.querySelector('[data-llm-page]').dataset.llmPage,scene:document.querySelector('[data-llm-scene]').dataset.llmScene})`,
    );
    result.push({
      viewport: width,
      chapter: ch,
      before,
      after,
      wheelAdvanced: after.page !== before.page || after.scene !== before.scene,
    });
    const shot = await send("Page.captureScreenshot", { format: "png" });
    await fs.writeFile(
      dir + "/workbench-" + ch + "-" + width + ".png",
      Buffer.from(shot.data, "base64"),
    );
    for (let k = 0; k < 12; k++) {
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        x: bounds.x,
        y: bounds.y,
        deltaX: 0,
        deltaY: -42,
      });
      await new Promise((r) => setTimeout(r, 10));
    }
    await new Promise((r) => setTimeout(r, 150));
    result.at(-1).wheelReversed = await ev(
      `document.querySelector('[data-llm-page]').dataset.llmPage==='${before.page}'`,
    );
  }
}
await fs.writeFile(
  dir + "/workbench.json",
  JSON.stringify({ result, errors }, null, 2),
);
console.log(
  JSON.stringify({
    checks: result.length,
    forward: result.filter((r) => r.wheelAdvanced).length,
    reverse: result.filter((r) => r.wheelReversed).length,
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
