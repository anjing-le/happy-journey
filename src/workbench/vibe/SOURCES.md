# 素材清单与转化边界（不进入读者界面）

核对日期：2026-11-30。

本轮按 VibeHub 的中文公开目录覆盖八类 360 个词条，另覆盖九节产品官网课程和中文“防止 AI 味儿”25项。保留概念名称与分类对应关系；讲解、示例、判断题、可交互实验重新创作，不复制整站文案、提示词或题库。

## 覆盖依据

- https://vibe-hub.org/ ：中文入口与分类。
- https://vibe-hub.org/.well-known/vibehub.json ：公开内容发现清单。
- https://vibe-hub.org/api/agent/v1/manifest ：内容 API 的结构与修订标识；本次下载 revision `8bd0124c23d96f32`。
- https://vibe-hub.org/sitemap.xml ：与公开词条 API 的360个唯一 ID 交叉核对。
- `https://vibe-hub.org/api/agent/v1/lessons/{id}` ：词条机制、场景、边界与关联概念。完整输入快照只存在被Git忽略的 `.pocket/vibehub-full/`，不随读者页面发布。
- https://vibe-hub.org/anti-ai-flavor ：中文为11项表达问题、8项页面问题、6项交互问题。英文版本当时只有18项，不拿英文数量代替中文覆盖。
- 产品官网九节：`https://vibe-hub.org/courses/product-website/` 下的 `01-page-structure`、`02-visual-direction`、`03-hero-cta`、`04-content-structure`、`05-evidence-pricing-faq`、`06-layout-surface`、`07-form-and-interaction`、`08-responsive`、`09-delivery-and-agent`。

## 数量与映射

| 类别 | 词条 |
|---|---:|
| 前端 | 146 |
| 后端 | 73 |
| 产品 | 25 |
| 测试 | 14 |
| 技术栈 | 20 |
| AI | 43 |
| Git | 15 |
| 设计风格 | 24 |
| 合计 | 360 |

- 每个词条映射到 `vc-term-{id}`，三页分别用于辨认机制、操作核对与判断练习。334个输入词条有配套判断题，本轮不复制这些题目，360个词条均重新编写边界判断。
- 八类词条按输入子分类分成87个短章，保留子分类名称；较长分类每五个词条分组。
- 九章官网实战以“旅程收藏工具”为连续教学背景，每章四个任务，独立于词条目录。
- 25项品控对照分成五个短章。质量问题不用于推断创作者身份。
- 保留保存按钮综合样板。全专栏共103个目录节点（含无外包标题的前言）、528个小节、1380页。

## 演示边界

所有实验均为客户端本地教学。没有连接真实账号、AI、数据库、预约、上传或支付服务；刷新会重置。模型输出、时间与负载条凡非实际运算均明确作为预设或教学值。API密钥示例只显示变量名。

涉及接口语义的补充核对：

- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch ：响应与业务结果分层。
- https://developer.mozilla.org/en-US/docs/Glossary/Idempotent ：重复调用的预期业务效果。
- https://react.dev/learn/reacting-to-input-with-state ：状态与界面反馈。

## 维护入口

`topics/{frontend,backend,product,testing,technology,ai,git,design}.ts` 保存各类独立撰写的提要；`topics/outline.ts` 维护目录与词条归属；`ControlLab`、`MechanismLab`、`StyleLab` 分别承载组件、运行机制与风格实验。`backendStates.ts` 保存73个明确的输入、变更与验收快照。不得修改通用工作台来适配某个词条。
