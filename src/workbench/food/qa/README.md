# 美食首批验收

## 范围

前言 3 页；01–04 各 1 页导读 + 3 个核心小节 × 3 页，共 43 页、17 个目录小节。可见目录只注册完成章节。全部静态 2D，无负载百分比、外链或免责文本。

## 构建与类型

在独立 worktree 安装 `npm ci`；`BASE_PATH=/happy-journey/ npm run build` 与 `npm run build` 均通过，包含新赛道类型检查和现有路线构建。此 worktree 按职责未修改 Vite/SSR 注册，因此新 `/food/` 路由产物由根集成后另行验收，不能把旧路线构建成功说成已验证新路由 SSR。

## 赛道内静态几何

```sh
node src/workbench/food/qa/render.cjs
JOURNEY_QA_OUTPUT=/tmp/food-core-qa SHOTS=1 node src/workbench/food/qa/browser.mjs
```

React SSR 将全部图解写入 `/tmp/food-core-qa/audit.html`，通过 `file://` 打开，无 HTTP 预览服务。1440 × 900 与 860 × 720 两个视口共检查 86 个页面状态。

结果：文字重叠 0、文字/形状安全区越界 0、卡片文字越界 0、箭头穿字 0、小于 11.5 px 文字 0。核对 page/step 数量一致、lead ≤ 34 字、points 为 2–4 项、anchor 为 4–7 字、无 animated。联系图输出 `contact-0.png` 至 `contact-4.png`，逐章人工检查连续推进和不同题目的构图差异。

人工检查后修正两处表达：前言第二页改成三种操作路径汇入整口体验，避免误画成蛋白质变化必然导致乳化的链；舌面各类味觉点交错分布，避免图面暗示区域味觉地图。几何检查发现前言反馈箭头穿字，已改图并复检为 0。

## 知识与边界

权威来源与逐节映射见 `../SOURCES.md`。不把单一温度作为所有食品的安全标准；不把外壳上色当作安全依据；蛋黄酱操作使用巴氏杀菌蛋制品。未提供未经核对的安全数字。

本轮静态验收覆盖图解 SVG；整合后的真实工作台目录跳转、按钮、滚轮、持久化及路由 SSR 由根验收，不以此报告替代。
