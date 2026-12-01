import fs from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const output = "/tmp/ai-human-first-qa";
await fs.mkdir(output, { recursive: true });
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { chapterModules } = await server.ssrLoadModule(
    "/src/workbench/llm/registry.ts",
  );
  const { llmBookOverview } = await server.ssrLoadModule(
    "/src/workbench/llm/preface.tsx",
  );
  const { LlmIllustration } = await server.ssrLoadModule(
    "/src/workbench/LlmIllustrations.tsx",
  );
  const all = [llmBookOverview, ...chapterModules.flatMap((m) => m.lessons)];
  const pages = all.flatMap((l) =>
    l.steps.map((s, i) => ({
      id: l.id,
      index: i,
      step: s,
      html: renderToStaticMarkup(
        React.createElement(LlmIllustration, {
          scene: l.scene,
          stepIndex: i,
          paused: true,
        }),
      ),
    })),
  );
  await fs.writeFile(
    path.join(output, "figures.html"),
    `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fbfaf6;font-family:Arial,"PingFang SC",sans-serif}.frame{width:800px;height:500px;display:none}.stage-svg{width:800px;height:500px}.frame.active{display:block}</style>${pages.map((p, i) => `<section class="frame${i === 0 ? " active" : ""}" data-frame="${i}" data-id="${p.id}" data-step="${p.index}">${p.html.replace(/id="([^"]+)"/g, (_, id) => `id="${id}-${i}"`).replace(/url\(#([^)]*)\)/g, (_, id) => `url(#${id}-${i})`)}</section>`).join("")}<script>window.show=i=>{document.querySelector('.active')?.classList.remove('active');document.querySelector('[data-frame="'+i+'"]').classList.add('active')};</script>`,
  );
  const meta = {
    chapters: chapterModules.length,
    lessons: all.length,
    pages: pages.length,
    counts: chapterModules.map((m) => ({
      chapter: m.number,
      sections: m.lessons.length,
      pages: m.lessons.reduce((n, l) => n + l.steps.length, 0),
    })),
    anchors: pages
      .filter((p) => p.step.anchor.length < 4 || p.step.anchor.length > 7)
      .map((p) => ({ id: p.id, index: p.index, anchor: p.step.anchor })),
    repeated: pages.flatMap((p) =>
      [p.step.title, p.step.lead, ...(p.step.points || []).map((x) => x.text)]
        .filter((t) => t.length >= 10 && p.html.includes(">" + t + "</text>"))
        .map((text) => ({ id: p.id, index: p.index, text })),
    ),
    forbidden: pages
      .filter((p) =>
        /原文|原书|白皮书|本文|本站|机制演示|不代表生产|本地教学模拟|不构成/.test(
          JSON.stringify(p.step),
        ),
      )
      .map((p) => ({ id: p.id, index: p.index })),
    frames: pages.map((p) => ({ id: p.id, index: p.index })),
  };
  await fs.writeFile(
    path.join(output, "metadata.json"),
    JSON.stringify(meta, null, 2),
  );
  console.log(JSON.stringify({ ...meta, frames: undefined }, null, 2));
} finally {
  await server.close();
}
