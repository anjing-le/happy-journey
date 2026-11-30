# 素材与核对记录（不进入读者界面）

2026-11-30。Vibe Hub 用于发现知识范围与使用场景；讲解、案例、模拟器与课程组织重新创作。

- https://vibe-hub.org/en/ ：前端、后端、产品、测试、技术栈、AI、Git、设计风格八类；映射到六篇课程目录，不把一词硬拆成一章。
- https://vibe-hub.org/en/state ：区分临时状态与保存记录；等待、成功、失败。
- https://vibe-hub.org/en/hover ：鼠标、键盘与触屏的反馈边界。
- https://vibe-hub.org/en/anti-ai-flavor ：品控主题。
- https://react.dev/learn/reacting-to-input-with-state ：声明式状态与输入反馈；教学异步模拟。
- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch ：HTTP 错误不必然导致 fetch Promise 拒绝，应检查状态并遵守业务契约。
- https://developer.mozilla.org/en-US/docs/Glossary/Idempotent ：重复操作的预期效果；POST 不天然保证业务幂等。

首组模拟器只使用页面内的记录账本。不发网络请求、不存用户真实资料，刷新网页重置。故障代表明确写入前拒绝；回执丢失代表教学写入已提交。真实系统中故障码、查询一致性、幂等期限与重试策略必须以其接口契约为准。
