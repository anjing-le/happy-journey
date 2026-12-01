# 图解 AI Agent · 黄金样板重制与验收

课程共 30 章、214 个小节入口、615 页图解。以已验收的第 01、02 章为样板，按每批 3～4 章重制第 03～30 章。各章独立维护数据和画布；并行制作使用独立 Git worktree。首页、共享工作台、手势与官方图元没有因本轮内容生产而修改。

## 内容与来源

`sources/catalog.json` 收录 89 个书内文档的具体 URL、正文摘要和 SHA-256；`sources/` 保留对应全文与许可。第 09、10、17、18 章的全部子专题，以及第 25～29 章下辖案例与独立专题，都按实际命题拆解，不把目录名当成内容。

FDE 随研发案例放在第 25 章；Jev 与 Personal Agent 随前沿实践放在第 29 章。案例对应具体 `lesson.sourceUrl`。只交代定位的案例不补编架构、数据或成绩；已发生的失败、建议新增的验收和未来方案分开叙述。读者画布与右栏独立讲解，不出现外部引用按钮或来源施工文案。

第 01、02 章保持开工基线的文件字节不变。用户另行明确允许前言三页仅修排版；排版修订通过数据、SVG 文字顺序和跳转表达式的语义比对，保留全部内容、结构和入口目标。

## 模块

- `shared.tsx`：官方图元的转出与少量标题、图注辅助。
- `preface.tsx`：三页前言与阅读指南，七篇版图及五类读者路线全部可用。
- `chapters/ch01.tsx`—`ch30.tsx`：逐章数据与专门构图。
- `chapters/ch29/`：长篇专题的独立画布模块。
- `registry.ts`：集中注册章节。
- `qa/`：来源覆盖、封板及浏览器验收摘要。

画法按机制选择：上下文槽位和架构分工用二维解剖；执行、容量和跨节点恢复用等轴测；案例保留具体部件、失败路径与架构取舍。没有通用运行沙盘工厂，也不依赖 Ink、裸矩形卡片或折角 Sheet。

## 复现检查

```sh
LLM_FULL=1 node src/workbench/llm/scripts/check-content.mjs
node src/workbench/llm/scripts/verify-sealed.mjs
BASE_PATH=/happy-journey/ npm run build && npm run build
LLM_QA_OUT=/tmp/ai-agent-golden-audit node src/workbench/llm/scripts/audit-book.mjs
```

浏览器脚本通过 `file://` 加载构建产物，使用独立 Chrome profile 与自动分配的调试端口，不启动站点预览服务。`LLM_QA_CHAPTERS=0,1,2` 可指定前言及章节子集；每次都按当前数据重新执行。

两种视口为 1440×900、860×720。每页等待 320 ms 后检查场景、步号、标题、预告按钮内层 span、左栏标题、文字重叠、箭头穿字、图元安全区、字号和 ArtifactWindow 内部溢出，并保存逐页截图。导读入口按声明的具体 lesson/step 断言，不只判断“跳到了别处”；每章验证真实滚轮正反翻页。脚本几何检查之外，逐批人工连读画面并核对对应全文。

`check-content.mjs` 核对 30 章注册、页面/steps 一致性、提要字段、4～7 字预告、89 份源文校验与案例具体链接。`verify-sealed.mjs` 核对 11 个受保护文件字节，以及获准排版修订的前言语义基准。

## 发布

每批通过双路径构建和浏览器验收后，以 `anjing-le <245548353+anjing-le@users.noreply.github.com>` 提交到 main 并推送 origin main。Cloudflare 与 GitHub Pages 分别核对实际线上入口脚本文件名和 SHA-256，不以工作流受理或首页 HTTP 200 代替发布完成。

最终页数、检查次数与补验范围见 `qa/golden-verification.json`。截图与运行日志保留在任务专属临时目录，不把大体积生成物加入 Git。当前 AI Agent 入口脚本约 1,186 kB（gzip 约 369 kB），Vite 仍提示大于默认分块阈值；类型检查、构建与 SSR 预渲染均通过。本轮未改动受保护的构建底座。

最终覆盖 615 页 × 两视口，共 1,230 个页面状态、420 次精确入口断言、60 组滚轮往返。全量发现的第 04 章粒子边距问题已修，另以两视口完整补验该章 36 页次、12 个入口和 2 组滚轮；最终未发现未解决的几何或运行问题。
