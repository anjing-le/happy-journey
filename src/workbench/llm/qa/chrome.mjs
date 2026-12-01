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
await send("Page.navigate", { url: "file://" + dir + "/figures.html" });
for (let i = 0; i < 100; i++) {
  if (await ev("!!window.show")) break;
  await new Promise((r) => setTimeout(r, 50));
}
const inspect = `(()=>{const svg=document.querySelector('.active svg [data-ai-scene-content]');const texts=[...svg.querySelectorAll('text')].map(el=>{const b=el.getBBox();return {text:el.textContent,x:b.x,y:b.y,w:b.width,h:b.height,size:Number(el.getAttribute('font-size'))}});const o={overflow:[],overlap:[],small:[],shapes:[],lines:[]};for(const t of texts){if(t.x<36||t.y<16||t.x+t.w>764||t.y+t.h>484)o.overflow.push(t);if(t.size<11.5)o.small.push(t)}for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){const a=texts[i],b=texts[j],w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(w>1&&h>1)o.overlap.push({a:a.text,b:b.text,w,h})}for(const el of svg.querySelectorAll('rect,path,polygon,circle,ellipse')){if(el.closest('defs')||el.getAttribute('fill')?.startsWith('url(#illu-dots'))continue;const b=el.getBBox();if(b.x<35||b.y<15||b.x+b.width>765||b.y+b.height>485)o.shapes.push({tag:el.tagName,d:el.getAttribute('d'),x:b.x,y:b.y,w:b.width,h:b.height})}for(const path of svg.querySelectorAll('path[marker-end]')){if(path.closest('defs'))continue;const len=path.getTotalLength();for(const t of texts){for(let d=0;d<=len;d+=3){const pt=path.getPointAtLength(d);if(pt.x>t.x+2&&pt.x<t.x+t.w-2&&pt.y>t.y+2&&pt.y<t.y+t.h-2){const covered=[...svg.querySelectorAll('rect,path,polygon')].some(f=>{if(f===path||f.closest('defs')||!(path.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_FOLLOWING))return false;const st=getComputedStyle(f);if(st.fill==='none'||st.fill.startsWith('url('))return false;const b=f.getBBox();return pt.x>b.x+1&&pt.x<b.x+b.width-1&&pt.y>b.y+1&&pt.y<b.y+b.height-1});if(!covered){o.lines.push({text:t.text,d:path.getAttribute('d'),x:pt.x,y:pt.y});break}}}}}return o})()`;
const meta = JSON.parse(await fs.readFile(dir + "/metadata.json", "utf8")),
  issues = [];
for (const width of [1440, 860]) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: width === 1440 ? 900 : 720,
    deviceScaleFactor: 1,
    mobile: false,
  });
  for (let i = 0; i < meta.pages; i++) {
    await ev("show(" + i + ")");
    const result = await ev(inspect);
    if (Object.values(result).some((v) => v.length))
      issues.push({ frame: i, ...meta.frames[i], viewport: width, ...result });
    if (
      meta.frames[i].id.startsWith("ch30-") ||
      [3, 39, 40, 41, 76, 77, 87, 88, 89, 132, 210, 231, 264, 279].includes(i)
    ) {
      const shot = await send("Page.captureScreenshot", { format: "png" });
      await fs.writeFile(
        dir + "/figure-" + i + "-" + width + ".png",
        Buffer.from(shot.data, "base64"),
      );
    }
  }
}
await fs.writeFile(dir + "/geometry.json", JSON.stringify(issues, null, 2));
console.log(
  JSON.stringify(
    {
      frames: meta.pages * 2,
      issues: issues.length,
      details: issues.slice(0, 8),
    },
    null,
    2,
  ),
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
