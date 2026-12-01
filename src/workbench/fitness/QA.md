# 首批验收记录

日期：2026-12-01。基线：76e8a2a；隔离分支 core/fitness。

## 内容与接口

- 三页前言；01–04 各一页导读、三节各三页，合计 43 页。后四章只留在 CURRICULUM.md。
- `book.ts` 导出 `journey` / `pages`，`registry.ts` 导出 `chapters` / `pages`，每章导出 `chapter` / `lessons` / `pages`，前言导出 `lesson` / `pages`。
- 每页 lead 不超过 34 字；points 为 2–4 条；takeaway 均存在；anchor 4–7 字。场景全部使用 ft- 前缀。
- 16 个前言/章导读跳转目标通过真实 onClick 闭包遍历核对，均指向当前注册小节。没有注册 05–08 空章节。
- 所有主容器使用官方 SDK；力学与身体动作由本地关节、重心和路径辅助 SVG 表达。无 cube、负载百分比、动画或页面绘图工厂。

## 构建

- 独立 `npm ci`。
- `BASE_PATH=/happy-journey/ npm run build` 通过。
- `npm run build` 通过。
- `npm run check` 通过。
- 另用 Vite programmatic build 对 `fitness/index.html` 在 `/`、`/happy-journey/` 两种 base 下分别打包，均通过。健身 JS 约 311 kB（gzip 约 97 kB）。该独立包输出在 `/tmp/fitness-entry-root` 与 `/tmp/fitness-entry-base`。
- 现有共享 vite / SSR 路由由集成者维护，本分支未修改。上面旧路由全量构建与健身独立入口打包分别证明各自层面。

## 静态 SVG 几何

运行：

```sh
node src/workbench/fitness/qa/render.cjs
SHOTS=1 node src/workbench/fitness/qa/browser.mjs
```

只用 `file://` 打开静态 HTML，没有启动 HTTP 预览。

- 两个视口：1440×900、860×720；画布显示宽度分别为 778、553 px。
- 全 43 页 × 两视口，计 86 次：文字重叠 0、文字越界 0、卡内文字溢出 0、箭头穿字 0、内容图形越界 0、小于 11.5 px 文字 0。
- 官方 Canvas 纸张背景属于画布边框，不按内容安全区重复计错；其他图形与文本检查 `[36,764] × [16,484]`。
- 首轮发现 02.2 重心投影竖线穿字，已将文字移至侧边并复测归零。
- 产物目录 `/tmp/fitness-qa`，含 `pages.json`、`lines.json`、全部截图和五张按前言/章节排列的联系图。

## 人类连读

已检查前言及四章联系图并抽看独立大图：目标错配 → 目标要求 → 共同基础；关节 → 多关节协同 → 可控范围；次数 → 分组恢复 → 工作量口径；共同供能 → 强度变化 → 持续参与。图随问题变化，不把人体画成服务节点。

重点复核：力矩用垂直力臂；静态重心分析不包办动态平衡；有氧途径从活动开始参与；力量训练余力与有氧 0–10 分不是同一种刻度；一般成人不必每组力竭。来源及读取限制见 SOURCES.md。

## 集成后仍需实测

由根集成者在正式工作台核对 SSR hydration、目录点击与折叠、右栏文字、全部页路由映射、前言点击、上下滚轮翻页及首页书架入口。本分支的静态 SVG 检查不冒充这些工作台交互已验证。
