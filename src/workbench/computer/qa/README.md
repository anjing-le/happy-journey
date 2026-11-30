# 双轨图解离线验收

这些检查只读取两条赛道，不启动 HTTP 服务器，也不修改公共工作台。

```sh
BASE_PATH=/happy-journey/ npm run build && npm run build
node src/workbench/computer/qa/render.cjs all
node src/workbench/computer/qa/browser.mjs
node src/workbench/computer/qa/full-app.mjs
```

需要本机 Chrome；可用 `CHROME_BIN` 指定可执行文件，用 `JOURNEY_QA_OUTPUT` 更改证据目录（默认 `/tmp/journey-offline`）。浏览器通过 `file://` 加载 SVG 与构建产物，远程调试端口仅用于浏览器控制，不是站点预览。

- `render.cjs`：核对全部 lesson / step 与画布注册，执行导读回调检查目标 ID，统计 iso 占比，检查引用措辞、短标题与提要长度。
- `browser.mjs`：在 1440×900、860×720 下用真实字体计算 SVG 文字与图形边界；检查文字相撞、卡片文字溢出、可见箭头穿字与前景图形裁切。忽略有意扩展且受遮罩保护的地板网格；考虑不透明前景对路径的遮挡。
- `full-app.mjs`：加载完成静态预渲染的整页，逐课点击左栏、逐页点击下一步，检查场景与页号、目录和按钮截断、代码块横向溢出、导读跳转及浏览器异常。`JOURNEY_QA_SMOKE=1` 可仅检查前言与冷启动。

机制数量与资源占用都采用明确的教学示例。检查项完成比例不当作资源负载，案例结论不被推导为实测 CPU、时延或费用。

自动几何检查不能替代教学审稿。仍需审查箭头动作、状态归属、容量分母和适用范围是否与讲解一致。本轮已独立复核并校正 DNS 委派、TLS 消息方向、TCP 关闭状态、缓冲读写方向、epoll 的应用处理者、MESI 与流水线冲刷等机制。

AI 内容清除了 159 组已被沙盘替代的旧画布注册；删除前后全部 817 页 SVG 的 SHA-256 完全一致。AI 专属客户端脚本从约 1.35 MB 降至约 732 KB（gzip 约 250 KB）；构建仍会提示单包超过 500 KB，后续可在允许调整加载底座时进一步按章加载。
