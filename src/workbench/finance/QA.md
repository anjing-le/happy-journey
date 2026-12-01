# 图解金融 · 内容与图形验收

第一批：前言 3 页、01–04 各 10 页，共 43 页，17 个小节入口。

基线 76e8a2a。只使用官方手绘容器、槽位、容量条和箭头；现金与风险不是服务器，没有用无意义的 CPU 负载或等轴测方块代替账本。

双路径构建通过。构建后实际工作台以 file:// 加载，在 1440×900、860×720 两视口遍历全部 43 页，共 86 次页面检查、40 次具体目标跳转、8 组滚轮往返；金融部分的几何、标题/按钮截断、图文长句复读、运行错误均为 0。截图及逐页报告：`/tmp/core-first-finance-fitness/report.json`（报告另含健身，需按 track 区分）。

人工复核重点：现金付款日期与月末余额；按相同风险折现；费用与物价的复合增长；增加值避免重复；固定权重与涨幅口径；债权/股权剩余顺序；基金申购同时增资增份；贷款与存款双边记账；央行购债区分银行/非银行卖方。

复跑：先执行 `BASE_PATH=/happy-journey/ npm run build && npm run build`，再运行 `CORE_BOOKS=finance CORE_QA_OUT=/tmp/finance-book-check node scripts/core-books-qa.mjs`。浏览器为本机 Chrome，脚本不启动 HTTP 预览服务。
