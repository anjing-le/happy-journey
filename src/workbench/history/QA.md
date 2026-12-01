# 图解历史验收记录

2026-12-01，分支 `rewrite/human-first-history`，基线 `163e6bd`。改动范围仅 `src/workbench/history/**`。

## 内容与导航

6 篇、18 章；每章导读 1 页 + 3 个核心小节 × 3 页，前言 1 页，共 181 页。54 个正文 scene 均有独立图版，renderer 按 scene 注册，不再只根据 stepIndex 选三张旧导览。162 个正文 lead 全部不同，所有页 title 与 lead 不同。正文全部 162 个 anchor 为 4—7 字，并预告下一页或下一节。所有章节均可进入，没有空 lessons。

六篇依次采用纪年与地层、作物/城市/泥板、粮税/法律/仪式、绿洲/季风/区域国家、跨洋物种/工业/战争、家庭/知识/生态等具体构图。复用范围是文字、线、家屋、舟船、粮粒、人物、泥板和海岸投影等基础图形。全景海岸来自 Natural Earth 公有领域数据，经纬度和路线用同一投影；海路增加沿岸及海域中继点，避免穿越阿拉伯半岛。

## 双路径构建

已完成并通过：

```sh
BASE_PATH=/happy-journey/ npm run build
npm run build
```

两次 TypeScript、客户端构建、SSR 与预渲染均退出 0。日志为 `/tmp/history-base-build.log`、`/tmp/history-root-build.log`。构建中的 AI Agent 大 chunk 提示来自既有其他赛道，不是编译错误。

## 真实浏览器几何

使用本机 Google Chrome headless，以 `file://` 加载构建产物；临时 HTML 仅把 `/assets/` 引用改成构建目录的绝对 file URL，没有启动 HTTP 内容服务。测试结束关闭该 Chrome 并移除专属用户数据目录。

| 视口 | 完整遍历 | 唯一 scene/page | 非空页 | 安全区/字号/文字重叠/形状越界问题 |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 181 | 181 | 181 | 0 |
| 860 × 720 | 181 | 181 | 181 | 0 |

对实际 SVG 的前景形状与文字测量 getBBox；文字字号均 ≥ 12，边界均在 `[36,764] × [16,484]` 内。仅排除画布底纹与 SVG defs。修正过一处文书标签 y 越界，最终复测为 0。人工查看前、中、后章节 01、09、18，以及印度洋 10 和跨洋交换 13 的实际截图。

完整测量记录：`/tmp/history-geometry.json`；摘要：`/tmp/history-qa-results.log`。截图：`/tmp/history-{1440,860}-ch{01,09,18,10,13}.png`。

## 真实交互

- 导读问题卡实际进入 `hi-silk`，SVG 按钮同时支持 Enter/Space。
- 在主舞台发送真实 Chrome mouseWheel：页码 `0 → 1 → 0`，上下滚轮正常翻页。
- Chrome 键盘 ArrowRight：页码进入 `1`。
- 860 宽视口点击“放大图解”：aria-pressed 为 true，SVG 宽 800，阅读容器宽 519、scrollWidth 为 800，可阅读完整字号并横向平移。
- 顺序点击下一步遍历所有 181 页后回到前言。

可在完成构建后复现：

```sh
node src/workbench/history/qa.mjs
```

脚本断言完整页数、唯一页数、几何边界与实际导航；任一失败均非零退出。

## 合并边界

历史内容已经全部完成。基线共享 WorkbenchApp 在每节最后一页使用下一节完整标题覆盖 anchor；主线负责人已确认统一修复，历史分支保持共享文件只读。最终合并后由主线复核该共享按钮行为。首页 scope 由主线更新为 `6 篇 · 18 章`。本分支不 push、不 merge、不启动预览服务。
