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
process.on("exit", () => proc.kill());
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
const meta = JSON.parse(await fs.readFile(dir + "/metadata.json", "utf8"));
const expected = meta.frames.map((f) => ({
  scene: f.id === "llm-book-overview" ? f.id : "llm-" + f.id,
  page: String(f.index),
}));
const result = [];
const errors = [];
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
    url: "file://" + dir + "/workbench.html?viewport=" + width,
  });
  await new Promise((r) => setTimeout(r, 500));
  for (let i = 0; i < meta.pages; i++) {
    const actual = await ev(
      `({scene:document.querySelector('[data-llm-scene]')?.dataset.llmScene,page:document.querySelector('[data-llm-page]')?.dataset.llmPage})`,
    );
    const match =
      actual?.scene === expected[i].scene && actual?.page === expected[i].page;
    result.push({
      viewport: width,
      frame: i,
      ...meta.frames[i],
      match,
      actual,
    });
    if (!match)
      throw Error("Navigation mismatch " + JSON.stringify(result.at(-1)));
    if (/^ch(01|16|30)-/.test(meta.frames[i].id)) {
      const shot = await send("Page.captureScreenshot", { format: "png" });
      await fs.writeFile(
        dir + "/read-" + i + "-" + width + ".png",
        Buffer.from(shot.data, "base64"),
      );
    }
    if (i === meta.pages - 1) break;
    const bounds = await ev(
      `(()=>{const b=document.querySelector('.stage-svg').getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}})()`,
    );
    for (let k = 0; k < 3; k++)
      await send("Input.dispatchMouseEvent", {
        type: "mouseWheel",
        x: bounds.x,
        y: bounds.y,
        deltaX: 0,
        deltaY: 42,
      });
    await new Promise((r) => setTimeout(r, 125));
    if (i % 60 === 59)
      console.log(JSON.stringify({ viewport: width, verified: i + 1 }));
  }
}
await fs.writeFile(
  dir + "/all-wheel.json",
  JSON.stringify({ result, errors }, null, 2),
);
console.log(
  JSON.stringify({
    checked: result.length,
    transitions: result.length - 2,
    failed: result.filter((r) => !r.match).length,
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
