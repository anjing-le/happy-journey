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
await fs.writeFile(dir + "/workbench-title-fix.html", fullHtml);
const checks = [],
  issues = [],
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
    url: "file://" + dir + "/workbench-title-fix.html?width=" + width,
  });
  await new Promise((r) => setTimeout(r, 400));
  for (let ch = 1; ch <= 30; ch++) {
    const num = String(ch).padStart(2, "0");
    await ev(
      `(()=>{const h=[...document.querySelectorAll('.wb-chapter__head')].find(x=>x.textContent.trim().startsWith('${num} ·'));if(h.getAttribute('aria-expanded')!=='true')h.click()})()`,
    );
    await new Promise((r) => setTimeout(r, 30));
    await ev(
      `document.querySelector('#wb-ai-agent-ai-native-${num}-lessons .wb-tab').click()`,
    );
    await new Promise((r) => setTimeout(r, 40));
    const found = await ev(
      `(()=>[...document.querySelectorAll('#wb-ai-agent-ai-native-${num}-lessons .wb-tab__title,.wb-chapter__title')].map(e=>({text:e.textContent,client:e.clientWidth,scroll:e.scrollWidth})))()`,
    );
    checks.push({ viewport: width, chapter: ch, titles: found });
    issues.push(
      ...found
        .filter((t) => t.client > 0 && t.scroll > t.client + 1)
        .map((t) => ({ viewport: width, chapter: ch, ...t })),
    );
    if ([20, 22, 26, 27, 28].includes(ch)) {
      const img = await send("Page.captureScreenshot", { format: "png" });
      await fs.writeFile(
        dir + "/title-fix-" + ch + "-" + width + ".png",
        Buffer.from(img.data, "base64"),
      );
    }
  }
}
await fs.writeFile(
  dir + "/title-fix.json",
  JSON.stringify({ checks, issues, errors }, null, 2),
);
console.log(
  JSON.stringify({ chapterViewports: checks.length, issues, errors }),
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
