# 素材清单与转化边界（不进入读者界面）

核对日期：2026-12-01。

本轮按 VibeHub 的中文公开目录覆盖八类 360 个词条，另覆盖九节产品官网课程和中文“防止 AI 味儿”25项。保留概念名称与分类对应关系；讲解、示例、判断题、可交互实验重新创作，不复制整站文案、提示词或题库。

## 覆盖依据

- https://vibe-hub.org/ ：中文入口与分类。
- https://vibe-hub.org/.well-known/vibehub.json ：公开内容发现清单。
- https://vibe-hub.org/api/agent/v1/manifest ：内容 API 的结构与修订标识；本次下载 revision `8bd0124c23d96f32`。
- https://vibe-hub.org/sitemap.xml ：与公开词条 API 的360个唯一 ID 交叉核对。
- `https://vibe-hub.org/api/agent/v1/lessons/{id}` ：词条机制、场景、边界与关联概念。完整输入快照只存在被Git忽略的 `.pocket/vibehub-full/`，不随读者页面发布。
- https://vibe-hub.org/anti-ai-flavor ：中文为11项表达问题、8项页面问题、6项交互问题。英文版本当时只有18项，不拿英文数量代替中文覆盖。
- 产品官网九节：`https://vibe-hub.org/courses/product-website/` 下的 `01-page-structure`、`02-visual-direction`、`03-hero-cta`、`04-content-structure`、`05-evidence-pricing-faq`、`06-layout-surface`、`07-form-and-interaction`、`08-responsive`、`09-delivery-and-agent`。

## 章节重组与知识映射

知识材料仍保留八类360个唯一概念：前端146、后端73、产品25、测试14、技术栈20、AI43、Git15、设计风格24。

它们按任务主线重新聚合为六篇16章：页面/布局/导航、表单与状态、协议/权限/数据、AI/版本/测试/发布、官网实战、风格与表达品控。每章围绕具体任务手绘课题，保留全部 360 个概念的章内归属；图解不从词条批量生成，也不把概念数量等同于独立课程页数量。

- `chapters/human/ch01.tsx` ～ `ch16.tsx`：手写的状态、结构、图解和右栏提要。
- `book.tsx`：只汇总已独立编写的导读与章节注册。
- `concepts.ts`：360个概念到16章的唯一归属，缺失映射直接报错。
- `shared.tsx`：只重导出官方手绘 SDK。`ink.tsx` 已删除；每页依知识关系直接组合官方实物窗口、槽位带、容量条、分区与沙盘。
- `qa/` 与根目录 `scripts/human-first-*.mjs`：实际渲染、工作台翻页、实验状态和图文复读检查。

原九节官网课程的职责分工、视觉规则、首屏/CTA、内容布局、证据定价FAQ、盒模型、表单、手机导航与交付检查，归入第13～14章并与前面已讲清的机制相互关联。中文25项品控进入第15～16章；不以这些特征推断作者身份。

## 演示边界

所有实验均为客户端本地教学。没有连接真实账号、AI、数据库、预约、上传或支付服务；刷新会重置。模型输出、时间与负载条凡非实际运算均明确作为预设或教学值。API密钥示例只显示变量名。

涉及接口语义的补充核对：

- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch ：响应与业务结果分层。
- https://developer.mozilla.org/en-US/docs/Glossary/Idempotent ：重复调用的预期业务效果。
- https://react.dev/learn/reacting-to-input-with-state ：状态与界面反馈。

## 维护入口

`topics/{frontend,backend,product,testing,technology,ai,git,design}.ts` 保存各类独立撰写的提要；`concepts.ts` 维护章内知识归属；每个章节维护自己的具体视觉对象与交互状态。不得修改通用工作台来适配某个词条。

## 黄金样板重制验收

16 章与三页前言共 166 页。第 13～16 章补齐手机菜单焦点、丢失回执后的原编号查询、24 种风格线索与 11 类语言对照；交互数值由实际客户端状态计算。图解内无悬浮放大或概念对照遮挡。运行 `node src/workbench/vibe/qa/render.cjs` 与 `node src/workbench/vibe/qa/browser.mjs` 可复核全部已注册页面；实际三栏工作台另逐页验证翻页、导读跳转和按钮内部文字。
