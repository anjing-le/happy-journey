# 计算机专栏离线验收

范围为前言与四篇十六章：65 个核心小节、16 个章导读，共 215 页。每章仅组合官方手绘原语，旧简笔画辅助已移除。右栏内容独立存放在各章 `.data.json` 中。

```sh
npm ci
BASE_PATH=/happy-journey/ npm run build
npm run build
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/render.cjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/adjacent.cjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/browser.mjs
JOURNEY_QA_OUTPUT=/tmp/computer-human-first node src/workbench/computer/qa/full-app.mjs
```

需要本机 Chrome，可用 `CHROME_BIN` 指定。脚本通过 `file://` 加载内嵌 SVG 及构建产物，不启动站点 HTTP 预览服务。Chrome 每次使用独立 profile 与自动分配的远程调试端口。

- `render.cjs` 检查全部场景注册、页数、导读跳转 ID、右栏提要长度与禁止的出处措辞。
- `browser.mjs` 在 1440×900、860×720 两种视口下检查全部 215 页。使用真实字体和 SVG 变换后的包围盒，核对前景安全区 `[36,764] × [16,484]`、字号至少 11.5、文字重叠、卡片溢出、`path` 和 `polyline` 箭头穿字。背景网格不计入前景。
- `full-app.mjs` 用构建后的真实工作台逐页点击，每页等待 320 ms 稳定画面后截图，检查场景、页号、目录、按钮内层 span 截断、全部导读跳转以及运行时错误；在全部 16 章分别验证正反向真实滚轮输入。每次滚动由四个连续事件组成，以跨过共享工作台的分页阈值。

图解重点抽检前部地址槽与指针、中部缓存行与线程现场、后部协议时序与扩展沙盘。只有真正流转的页面启用动画；第 16 章负载与缓存演进采用等轴测，其余协议结构和时序采用二维图。

最终巡检为 215 页 × 2 视口、146 个导读跳转、32 组双向滚轮，均无问题。随后三个小节的右栏文案更新，再补验 18 页和 4 组滚轮；完整截图集已用补验图替换对应页面。

验收结果见 `verification.json`。运行时图像和明细 JSON 位于 `JOURNEY_QA_OUTPUT`，不将生成的大体积临时文件提交到仓库。自动几何检查之外仍复核了 TCP 四次挥手的消息方向、整行一致性、滑窗的正数前提、堆下沉和页偏移不变等机制。

## 最终独立复核与补验

先做两视口全量 430 页次、146 次精确入口断言与 32 组滚轮往返检查，再补验修订章节，最终问题为零。缓存行图按 8 B、8 B、48 B 修正槽位比例并区分写权申请与授予；流式 socket 的 EOF 与整连接关闭分开，明确半关闭后仍可能有待发响应。第 08、12 章分别补验 26 页次、8 次入口、2 组滚轮，均通过。完整结果与报告路径已追加到 `verification.json`。
