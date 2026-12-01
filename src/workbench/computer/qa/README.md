# 计算机专栏离线验收

范围为前言与四篇十六章：65 个核心小节、16 个章导读，共 214 页。概念图由各章自行绘制；`ink.tsx` 仅提供文字、矩形、数值格与连线，不负责课题构图或状态演进。右栏内容独立存放在各章 `.data.json` 中。

```sh
npm ci
BASE_PATH=/happy-journey/ npm run build
npm run build
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/render.cjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/adjacent.cjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/browser.mjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/full-app.mjs
```

需要本机 Chrome，可用 `CHROME_BIN` 指定。脚本通过 `file://` 加载内嵌 SVG 及构建产物，不启动站点 HTTP 预览服务。Chrome 的本地远程调试端口只供脚本控制浏览器。

- `render.cjs` 检查全部场景注册、页数、导读跳转 ID、右栏提要长度与禁止的出处措辞。
- `browser.mjs` 在 1440×900、860×720 两种视口下检查全部 214 页。使用真实字体和 SVG 变换后的包围盒，核对前景安全区 `[36,764] × [16,484]`、字号至少 11.5、文字重叠、卡片溢出、`path` 和 `polyline` 箭头穿字。背景网格不计入前景。
- `full-app.mjs` 用构建后的真实工作台逐页点击，检查场景、页号、目录和按钮截断、导读跳转以及运行时错误；在第 2、8、16 章分别验证正反向真实滚轮输入。每次滚动由四个连续事件组成，以跨过共享工作台的分页阈值。

图解重点抽检前部地址槽与指针、中部缓存行与线程现场、后部协议时序与扩展沙盘。所有动画标记关闭，因为本轮页面只包含翻页时的离散状态变化；第 16 章负载与缓存演进采用等轴测，其余结构和时序采用二维图。

验收结果见 `verification.json`。运行时图像和明细 JSON 位于 `JOURNEY_QA_OUTPUT`，不将生成的大体积临时文件提交到仓库。自动几何检查之外仍复核了 TCP 四次挥手的消息方向、整行一致性、滑窗的正数前提、堆下沉和页偏移不变等机制。
