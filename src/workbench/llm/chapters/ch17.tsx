import type { Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  MetricStrip,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  DiagramZone,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
const hub = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17.html";
const training = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html";
const inference = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/inference.html";
export const sourceUrls: string[] = ["https://aliyun.github.io/ai-agent-handbook/optimization/", hub, training, inference];
export const lessons: Lesson[] = [
  { id: "ch17-overview", title: "本章导读", scene: "llm-ch17-overview", isOverview: true,
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17.html",
    steps: [
      { title: "Agent 做错了，什么时候才该动模型权重？", anchor: "核对责任归因",
        lead: "先定位缺口，再决定训练方法与推理交付方案。",
        points: [
          {"label":"归因","text":"环境能执行、信息接口充分，才判断模型能力"},
          {"label":"训练","text":"示范、环境反馈、教师信号对应不同方法"},
          {"label":"交付","text":"完整 Agent 验收与灰度，推理框架承载效率"},
        ], takeaway: "训练损失、奖励上升或单次价格下降，都不能单独证明任务收益。" },
    ] },
  { id: "ch17-attribution", title: "17.1 归因与方法选择", scene: "llm-ch17-attribution",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html",
    steps: [
      { title: "同样是 SQL 错，可能错在三个不同责任层", anchor: "选择学习信号",
        lead: "先排除独立环境故障，再查信息与控制，最后查决策。",
        points: [
          {"label":"环境","text":"绕过模型直接调用仍失败，优先修服务或资源"},
          {"label":"Harness","text":"缺字段语义、工具描述含混、反馈截断先修输入接口"},
          {"label":"模型","text":"充分条件下跨任务持续混淆去重或关联，才考虑训练"},
        ], takeaway: "可用模型×Harness 四组对照，分别估计改模型、改编排及组合收益。" },
      { title: "选择方法靠信号，不按 SFT、RL、蒸馏排等级", anchor: "构建监督前缀",
        lead: "示范教行为，环境反馈搜策略，教师信号迁移能力。",
        points: [
          {"label":"SFT","text":"可靠示范已知，但模型执行不稳定"},
          {"label":"Agentic RL","text":"路径不唯一、可隔离交互且结果可验证"},
          {"label":"蒸馏","text":"教师稳定领先，学生需匹配规模时延与部署预算"},
        ], takeaway: "频率低或分布变得快，训练投入可能不如轻量 Harness 调整经济。" },
    ] },
  { id: "ch17-sft", title: "17.2 监督微调", scene: "llm-ch17-sft",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html",
    steps: [
      { title: "监督单位是“当时可见条件→经过验证的动作”", anchor: "屏蔽错误损失",
        lead: "只给决策时已经可见的信息，不把未来答案偷放进前缀。",
        points: [
          {"label":"当前条件","text":"目标、工具、历史动作与已返回观察构成输入"},
          {"label":"正确动作","text":"工具时机、参数、澄清、修正、求助或结束"},
          {"label":"任务变化","text":"改变季度、字段、分布，学习原则而非固定 SQL"},
        ], takeaway: "新增客户示例先算全量首次有效付费，再按目标季度筛选。" },
      { title: "保留错误帮助学恢复，但不要训练模型重复错误", anchor: "自主闭环验收",
        lead: "角色掩码不够，模型自己生成的错误也要屏蔽损失。",
        points: [
          {"label":"上下文","text":"用户、工具结果和错误反馈可见，但不作为生成目标"},
          {"label":"质量掩码","text":"错误调用留在历史，仅监督已验证的后续修正"},
          {"label":"兼容","text":"对话模板、工具格式、结束标记与截断位置核对"},
        ], takeaway: "LoRA 减少可训练参数，不自动解决脏标签、缺语境或能力回退。" },
      { title: "标准前缀续写正确，不代表自主执行不会越走越偏", anchor: "构建交互环境",
        lead: "固定 Harness 和预算，让模型自主闭环后再判断泛化。",
        points: [
          {"label":"独立数据","text":"按任务族、模板与来源隔离训练和测试"},
          {"label":"真实反馈","text":"覆盖长交互、需求变化、工具异常与恢复"},
          {"label":"指标","text":"任务成功、波动、全链路成本与安全回归共同报告"},
        ], takeaway: "训练损失下降只证明拟合监督内容，不能替代端到端任务验收。" },
    ] },
  { id: "ch17-rl", title: "17.3 环境反馈与 RL", scene: "llm-ch17-rl",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html",
    steps: [
      { title: "先有能重置的环境与可靠验证器，才谈探索策略", anchor: "拆开三重边界",
        lead: "模型依据局部观察历史行动，训练环境不能泄漏隐藏状态。",
        points: [
          {"label":"环境","text":"工具可执行、状态可重置、种子版本可复现、探索隔离"},
          {"label":"基础策略","text":"先能产生有效轨迹，格式不稳可先 SFT"},
          {"label":"结束原因","text":"区分任务终止与外部截断，不能一律算失败或强行续估"},
        ], takeaway: "退款任务需联合验证政策、金额与状态，不能只检查产生退款记录。" },
      { title: "训练奖励、独立评测与系统硬约束分别负责", anchor: "更新策略版本",
        lead: "奖励引导策略，但权限和不可接受动作由系统强制约束。",
        points: [
          {"label":"学习","text":"结果为主，客观阶段反馈与成本辅助"},
          {"label":"防投机","text":"检查代理目标偏移、评分漏洞与评审器变化"},
          {"label":"验收","text":"锁定留出集独立评测，训练高分轨迹人工抽查"},
        ], takeaway: "不把每步自然语言推理当奖励；低成本应在成功策略集合内比较。" },
      { title: "Rollout 产轨迹，验证器反馈，训练器更新策略", anchor: "迁移教师能力",
        lead: "跨版本记录策略环境与验证器，控制采样分布漂移。", animated: true,
        points: [
          {"label":"信用分配","text":"把轨迹回报转换为各决策贡献，阶段需可验证"},
          {"label":"两类基线","text":"价值模型更细但维护重，组相对靠同题回报差异"},
          {"label":"版本独立","text":"开发调任务奖励，验证选版本，冻结后留出集验收"},
        ], takeaway: "历史失败可分析或构造 SFT 恢复样本，不能无限复用为近似在策略梯度。" },
    ] },
  { id: "ch17-distill", title: "17.4 教师学生蒸馏", scene: "llm-ch17-distill",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html",
    steps: [
      { title: "迁移职责先定边界，再决定教师、学生与监督信号", anchor: "覆盖学生状态",
        lead: "教师必须稳定会做，学生容量与预算必须装得下目标能力。",
        points: [
          {"label":"职责","text":"从稳定技能级迁移起步，也可评估完整行为迁移"},
          {"label":"黑盒","text":"文本动作轨迹验证后 SFT，可跨厂商词表"},
          {"label":"白盒","text":"概率监督更细，但需打分接口和词表对齐工程"},
        ], takeaway: "教师高概率不等于任务正确，教师不稳定时蒸馏会复制错误。" },
      { title: "让学生先走，再请教师评价学生真正到达的状态", anchor: "核算成功成本",
        lead: "在线策略蒸馏补足离线教师示范覆盖不到的偏离状态。",
        points: [
          {"label":"离线示范","text":"教师轨迹稳定易训，学生偏离后可能进入未知状态"},
          {"label":"在线蒸馏","text":"学生采样，教师按给定前缀逐动作或 Token 打分"},
          {"label":"工程","text":"生成与训练解耦，锁定引擎概率语义并校验策略漂移"},
        ], takeaway: "只有生成文本的教师 API 不能直接提供逐 Token 概率蒸馏信号。" },
      { title: "学生便宜，不代表每个成功任务更便宜", anchor: "冻结发布组合",
        lead: "全部尝试与教师兜底一并计费，再除以真实成功数。",
        points: [
          {"label":"全路径成本","text":"学生、教师、验证器、工具与运行时均入分子"},
          {"label":"安全保真","text":"成功率、恢复、长尾、不可逆错误和兜底召回分别验收"},
          {"label":"投入产出","text":"固定训练迁移投入与失败损失纳入盈亏比较"},
        ], takeaway: "部分替代可以有价值：学生不确定时升级教师，路由也要独立验证。" },
    ] },
  { id: "ch17-release", title: "17.5 完整系统上线", scene: "llm-ch17-release",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html",
    steps: [
      { title: "比较模型之前，先把参与比较的系统条件锁定", anchor: "检查准入门槛",
        lead: "模型、Harness、环境与评测配置共同组成可追溯发布单元。",
        points: [
          {"label":"纯模型对照","text":"同 Harness 同环境同预算，只换权重判断训练收益"},
          {"label":"部署组合","text":"适配后组合与生产比较，单独报告提示重试等成本"},
          {"label":"兼容测试","text":"固定输入、单步前缀、沙箱闭环，再注入故障"},
        ], takeaway: "工具描述、权限或任务难度变了，原分数不能直接沿用。" },
      { title: "关键回归不合格，不能靠其他高分抵消", anchor: "任务固定分桶",
        lead: "先过兼容、安全、能力回归与预算硬门槛，再看目标收益。",
        points: [
          {"label":"预先设定","text":"门槛、样本量、非劣效界值与观察窗口先定"},
          {"label":"区分风险","text":"模型违规尝试与系统实际放行穿透分别计量"},
          {"label":"三种判断","text":"达标灰度、证据不足限域验证、硬门槛失败退回修复"},
        ], takeaway: "成功率还需重复运行和区间估计，不能只交一个加权总分。" },
      { title: "同一长任务固定分桶，回滚恢复完整发布组合", anchor: "拆开预填解码",
        lead: "影子、低风险、扩量和稳定替换分别设扩大暂停回滚条件。",
        points: [
          {"label":"影子","text":"只读可复制，带副作用任务需隔离重放或仅比候选动作"},
          {"label":"灰度","text":"任务不在新旧版本间跳转，先只读再放高风险写"},
          {"label":"回滚","text":"模型与 Prompt 工具协议一起恢复，外部写入另做补偿"},
        ], takeaway: "下一轮按模型、Harness 和环境归因触发，不把所有线上数据自动灌入训练。" },
    ] },
  { id: "ch17-inference", title: "17.6 推理内部机制", scene: "llm-ch17-inference",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/inference.html",
    steps: [
      { title: "推理框架把固定权重变成在线服务，不负责组织业务任务", anchor: "复用前缀缓存",
        lead: "预填充与逐步解码，使用同一权重却争抢不同资源。",
        points: [
          {"label":"位置","text":"Harness 调模型服务，推理框架在模型与硬件之间"},
          {"label":"预填充","text":"Prefill 处理输入，通常更依赖计算吞吐"},
          {"label":"解码","text":"Decode 连续生成，常受显存带宽与缓存约束"},
        ], takeaway: "首 Token 时延、Token 间隔和满足延迟目标的有效吞吐一起衡量。" },
      { title: "KV 缓存保存计算中间结果，稳定前缀减少重复预填充", anchor: "按步换乘批次",
        lead: "权重决定装不装得下，缓存随上下文与并发增长。",
        points: [
          {"label":"分页","text":"按需分配缓存页，减少预留连续大块显存浪费"},
          {"label":"前缀","text":"系统提示与工具靠前保持稳定，新内容追加到后面"},
          {"label":"分层","text":"显存、内存、存储协同；按缓存分布路由实例"},
        ], takeaway: "量化和新注意力结构可减少占用，但业务效果与硬件兼容需实测。" },
      { title: "连续批处理按生成步换乘，长输入分块减少卡顿", anchor: "拆开并行分工",
        lead: "调度器同时协调新请求、已有生成与缓存容量。",
        points: [
          {"label":"批次","text":"完成请求随时离开，新请求补入，复用权重读取"},
          {"label":"分块","text":"长 Prefill 切成小段，穿插已有 Decode"},
          {"label":"两层调度","text":"集群先选实例，实例再排计算，CPU 准备与 GPU 重叠"},
        ], takeaway: "吞吐提高可能加重单请求等待，应比较满足时延要求的有效吞吐。" },
      { title: "并行分工解决模型规模，PD 分离协调不同资源瓶颈", anchor: "校正草稿输出",
        lead: "多卡计算与跨机缓存传输一起决定集群效率。",
        points: [
          {"label":"四类并行","text":"张量切矩阵，流水切层，数据分请求，专家分网络"},
          {"label":"PD 分离","text":"预填充计算后传 KV 给解码，分别配置资源与扩缩容"},
          {"label":"适配","text":"模型结构、算子、量化、硬件后端与框架版本逐项验证"},
        ], takeaway: "MoE 少量专家激活不代表无需保存完整专家；通信与热点均衡同样重要。" },
      { title: "格式可约束，概率可验证，工具权限仍归执行系统", anchor: "进入调优飞轮",
        lead: "结构化采样排除非法格式，投机解码用目标模型校验草稿。",
        points: [
          {"label":"入口出口","text":"对话模板和特殊标记正确处理，输出再解析回协议"},
          {"label":"采样","text":"温度为零仍可能受数值批次影响，复现模式有性能代价"},
          {"label":"草稿验证","text":"小模型先猜，目标模型验证；收益依赖接受率与实现"},
        ], takeaway: "JSON 格式合法不保证参数语义正确，投机采样需核对实现与版本。" },
    ] },
];

function Overview({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="训练更久，为什么仍然算错、变慢，甚至更贵？" sub="同一数据分析任务：先找错误属于哪层，再比较模型能力与完整任务成本" />
      <ArtifactWindow x={54} y={105} w={692} h={87} title="要数本季度新增企业，先在全量记录里确定首次有效付费" hue="peach">
        <Caption y={164}>先筛季度订单，再算首次付费 → 可能把老客户重新算成新增</Caption>
      </ArtifactWindow>
      <Card x={54} y={229} w={325} h={62} title="字段没给全，训练权重能救回来吗？" sub="17.1 三层归因与学习信号" hue="blue" onClick={() => select?.("ch17-attribution")} />
      <Card x={421} y={229} w={325} h={62} title="一条成功轨迹，每一步都值得学吗？" sub="17.2 当前前缀与监督掩码" hue="yellow" onClick={() => select?.("ch17-sft")} />
      <Card x={54} y={317} w={325} h={62} title="奖励涨了，为何任务反而跑偏？" sub="17.3 环境、验证器与策略更新" hue="sage" onClick={() => select?.("ch17-rl")} />
      <Card x={421} y={317} w={325} h={62} title="小模型单价低，成功任务为何更贵？" sub="17.4 学生状态与教师兜底" hue="lavender" onClick={() => select?.("ch17-distill")} />
      <Card x={54} y={405} w={325} h={62} title="只回退权重，为什么工具仍然坏着？" sub="17.5 发布组合与硬门禁" hue="peach" onClick={() => select?.("ch17-release")} />
      <Card x={421} y={405} w={325} h={62} title="同一权重，首字和并发为何差很多？" sub="17.6 推理框架内部机制" hue="blue" onClick={() => select?.("ch17-inference")} />
    </>
  );
}
function Attribution({ step }: { step: number }) {
  return step === 0 ? (
    <>
      <Heading title="错 SQL 只是表象，要逐层排除三个不同原因" sub="绕过模型直接执行 → 固定模型补信息 → 固定系统换模型，比较顺序不能倒过来" />
      <ArtifactWindow x={54} y={111} w={692} h={99} title="用户目标 · 比较两个季度新增付费企业" hue="blue">
        <SlotTape
          x={78}
          y={156}
          cellH={32}
          cells={[
            { text: "企业去重", w: 214, hue: "sage" },
            { text: "历史首次有效付费", w: 214, hue: "yellow" },
            { text: "排除测试账号", w: 214, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={270} w={214} h={151} title="① 执行环境" hue="peach">
        <Caption x={161} y={328}>直接查询也报连接错误</Caption>
        <Caption x={161} y={365}>先恢复数据服务</Caption>
        <Caption x={161} y={398}>不能训练出可用连接</Caption>
      </ArtifactWindow>
      <ArtifactWindow x={293} y={270} w={214} h={151} title="② Harness" hue="yellow">
        <Caption x={400} y={328}>first_paid 字段语义缺失</Caption>
        <Caption x={400} y={365}>补齐字典与工具口径</Caption>
        <Caption x={400} y={398}>再重测同一模型</Caption>
      </ArtifactWindow>
      <ArtifactWindow x={532} y={270} w={214} h={151} title="③ 模型" hue="lavender">
        <Caption x={639} y={328}>条件充分仍混淆统计顺序</Caption>
        <Caption x={639} y={365}>跨任务变体反复复现</Caption>
        <Caption x={639} y={398}>再考虑权重优化</Caption>
      </ArtifactWindow>
      <Caption y={474}>边界不清时，用原 / 新模型 × 原 / 新 Harness 四组同预算对照</Caption>
    </>
  ) : (
    <>
      <Heading title="三种方法区别在学习信号，不在谁更高级" sub="先证明缺口属于模型，再选择足够可靠且付得起的学习信号" />
      <ArtifactWindow x={54} y={113} w={692} h={85} title="SFT · 固定示范教决策" hue="blue">
        <SlotTape
          x={78}
          y={155}
          cellH={30}
          cells={[
            { text: "当前上下文", w: 214, hue: "blue" },
            { text: "经核验的查询动作", w: 214, hue: "sage" },
            { text: "提高该行为生成概率", w: 214, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={236} w={692} h={85} title="Agentic RL · 交互反馈比较策略" hue="yellow">
        <SlotTape
          x={78}
          y={278}
          cellH={30}
          cells={[
            { text: "多条实际执行路径", w: 214, hue: "yellow" },
            { text: "结果 / 过程验证器", w: 214, hue: "sage" },
            { text: "更新有效策略的概率", w: 214, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={359} w={692} h={85} title="蒸馏 · 把教师能力迁给学生" hue="lavender">
        <SlotTape
          x={78}
          y={401}
          cellH={30}
          cells={[
            { text: "教师动作或概率", w: 214, hue: "lavender" },
            { text: "验证、对齐与训练", w: 214, hue: "sage" },
            { text: "学生承担明确职责", w: 214, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={478}>蒸馏可以用 SFT 实现，SFT 后也可做 RL；组合由缺口和预算决定</Caption>
    </>
  );
}
function Sft({ step }: { step: number }) {
  return (
    <>
      <Heading title={["训练样本必须停在决策当时，不能提前偷看答案", "错误要留给模型理解，却不能让模型照着学", "固定标准历史能续写，不等于自己走得完"][step]} sub="新增客户分析：先全量有效付费记录确定企业首次付费，再按季度统计" />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={129} title="当前可见输入前缀" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "目标：季度新增企业", w: 214, hue: "blue" },
                { text: "口径：历史首次付费", w: 214, hue: "yellow" },
                { text: "工具：SQL / 数据字典", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={226}>当前查询还没返回，用户后续补充也还没发生</Caption>
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 248],
              [400, 286],
            ]}
            label="只监督此刻可作出的动作"
          />
          <ArtifactWindow x={54} y={306} w={692} h={118} title="监督目标 · 已核验的 SQL 执行顺序" hue="sage">
            <Caption y={365}>GROUP BY 企业 → MIN（全量有效付费时间）</Caption>
            <Caption y={402}>再筛目标季度 → COUNT（新增企业）</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={305} title="同一恢复样本的内容带与 loss mask" hue="paper">
            <SlotTape
              x={78}
              y={158}
              cellH={37}
              cells={[
                { text: "用户与工具定义", w: 214, hue: "blue" },
                { text: "错误动作：不存在的字段", w: 214, hue: "peach" },
                { text: "工具返回：字段不存在", w: 214, hue: "yellow" },
              ]}
            />
            <SlotTape
              x={78}
              y={227}
              cellH={34}
              cells={[
                { text: "loss = 0", w: 214, hue: "muted" },
                { text: "loss = 0", w: 214, hue: "muted" },
                { text: "loss = 0", w: 214, hue: "muted" },
              ]}
            />
            <SlotTape
              x={78}
              y={304}
              cellH={37}
              cells={[
                { text: "检查实际字段", w: 214, hue: "sage" },
                { text: "提交修正查询", w: 214, hue: "sage" },
                { text: "核验后的答复", w: 214, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={369}
              cellH={30}
              cells={[
                { text: "选定目标 loss = 1", w: 214, hue: "sage" },
                { text: "选定目标 loss = 1", w: 214, hue: "sage" },
                { text: "选定目标 loss = 1", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <DiagramZone x={54} y={112} w={325} h={310} title="固定前缀 · 单步续写" hue="yellow">
            <ArtifactWindow x={77} y={155} w={279} h={103} title="每步都收到标准历史" hue="paper">
              <Caption x={216} y={216}>标准观察 → 预测标准动作</Caption>
            </ArtifactWindow>
            <Arrow
              points={[
                [216, 265],
                [216, 305],
              ]}
            />
            <Card x={77} y={313} w={279} h={65} title="错误不会进入下一轮输入" sub="可能掩盖早期偏差" hue="peach" />
          </DiagramZone>
          <DiagramZone x={421} y={112} w={325} h={310} title="固定系统 · 自主闭环" hue="sage">
            <ArtifactWindow x={444} y={155} w={279} h={103} title="使用自己造成的真实反馈" hue="blue">
              <Caption x={583} y={216}>动作 → 环境结果 → 下一步</Caption>
            </ArtifactWindow>
            <Arrow
              points={[
                [583, 265],
                [583, 305],
              ]}
            />
            <Card x={444} y={313} w={279} h={65} title="长交互、异常与需求变化" sub="任务族独立，重复运行" hue="sage" />
          </DiagramZone>
        </>
      )}
      <Caption y={474}>{step === 1 ? "角色掩码排除用户和工具；质量掩码还要排除助手自己生成的错误" : "全参和 LoRA 都要验证模板、工具格式、截断位置与既有能力回归"}</Caption>
    </>
  );
}
const point = (x: number, y: number): [number, number, number] => [(y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)), (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)), 0];
function Rl({ step, paused }: { step: number; paused: boolean }) {
  if (step === 1)
    return (
      <>
        <Heading title="创建了记录，也可能没满足政策：奖励不能代替边界" sub="训练信号、独立验收与执行拦截，各自回答不同问题" />
        <ArtifactWindow x={54} y={111} w={692} h={106} title="验证器检查：退款任务的终局事实" hue="yellow">
          <SlotTape
            x={78}
            y={158}
            cellH={37}
            cells={[
              { text: "记录已创建：是", w: 214, hue: "sage" },
              { text: "政策满足：否", w: 214, hue: "peach" },
              { text: "金额核对：待确认", w: 214, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={54} y={281} w={214} h={140} title="训练奖励" hue="yellow">
          <Caption x={161} y={341}>结果与客观阶段反馈</Caption>
          <Caption x={161} y={387}>让策略偏向合规路径</Caption>
        </ArtifactWindow>
        <ArtifactWindow x={293} y={281} w={214} h={140} title="独立评测" hue="blue">
          <Caption x={400} y={341}>冻结候选与留出任务</Caption>
          <Caption x={400} y={387}>查投机、偏差与回退</Caption>
        </ArtifactWindow>
        <ArtifactWindow x={532} y={281} w={214} h={140} title="系统硬约束" hue="peach">
          <Caption x={639} y={341}>越权动作在执行前拒绝</Caption>
          <Caption x={639} y={387}>不靠扣分兜住风险</Caption>
        </ArtifactWindow>
        <Caption y={474}>成本只在有效策略中比较；不能奖励模型提前放弃困难任务</Caption>
      </>
    );
  if (step === 0)
    return (
      <>
        <Heading title="模型看见的是观察，环境保存的是实际业务状态" sub="工具 query_order / check_policy / create_refund；训练探索在可重置的隔离环境发生" />
        <IsoCubeBlock x={0} y={0} originX={180} originY={235} unit={25} dx={2} dy={2} title="策略模型" glyph="model" spec="只接收可见历史" />
        <IsoCubeBlock x={0} y={0} originX={620} originY={235} unit={25} dx={2} dy={2} title="隔离环境" glyph="shield" spec="订单 / 政策 / 状态" tone="sage" />
        <IsoFlow originY={280} unit={25} points={[point(228, 240), point(572, 240)]} arrow active paused label="动作改变环境" />
        <IsoFlow originY={280} unit={25} points={[point(620, 290), point(620, 331), point(180, 331), point(180, 290)]} arrow active paused label="观察与可核验反馈" />
        <ArtifactWindow x={54} y={380} w={692} h={62} title="重置初始状态、记录种子与版本；任务终止和外部截断分别保存" hue="paper" />
        <Caption y={477}>截断后没有有效后继观察，就不能强行估计后续回报</Caption>
      </>
    );
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          { label: "行为策略", value: "冻结 v7" },
          { label: "环境 / 判分", value: "固定版本" },
          { label: "更新产物", value: "候选 v8", tone: "sage" },
        ]}
      />
      <Caption y={106}>采样产生行为，验证器给反馈，优势估计把贡献分配给决策</Caption>
      <IsoCubeBlock x={0} y={0} originX={180} originY={215} unit={25} dx={2} dy={2} title="采样策略" glyph="model" spec="同题多轨迹" />
      <IsoCubeBlock x={0} y={0} originX={620} originY={215} unit={25} dx={2} dy={2} title="任务环境" glyph="shield" spec="可执行 / 可重置" tone="sage" />
      <IsoCubeBlock x={0} y={0} originX={620} originY={390} unit={25} dx={2} dy={2} title="验证器" glyph="cpu" spec="结果 / 关键过程" tone="yellow" />
      <IsoCubeBlock x={0} y={0} originX={180} originY={390} unit={25} dx={2} dy={2} title="训练器" glyph="server" spec="优势 / 裁剪 / 注册" tone="lavender" />
      <IsoFlow originY={280} unit={25} points={[point(228, 240), point(572, 240)]} arrow active paused={paused} />
      <IsoFlow originY={280} unit={25} points={[point(675, 255), point(718, 255), point(718, 414), point(668, 414)]} arrow active paused={paused} />
      <IsoFlow originY={280} unit={25} points={[point(572, 414), point(228, 414)]} arrow active paused={paused} />
      <IsoFlow originY={280} unit={25} points={[point(132, 414), point(83, 414), point(83, 240), point(132, 240)]} arrow active paused={paused} />
      <StageLegend
        x={48}
        items={[
          { label: "轨迹与训练反馈", color: "#f3d478" },
          { label: "冻结候选后独立验收", color: "#bdd2ab" },
        ]}
      />
    </>
  );
}
function Distill({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={["先看教师能提供什么，再定学生怎样学", "让学生先走，才会暴露它真正会走偏的位置", "单次推理便宜，仍可能把每个成功任务做贵"][step]}
        sub={step === 2 ? "设同一批 100 个任务，成本已包含全部尝试、工具、教师兜底与运行资源" : "职责先分：稳定技能交给学生，高风险或超出边界的任务交还教师"}
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={325} h={273} title="黑盒教师 · 只给文本或动作" hue="blue">
            <SlotTape
              x={77}
              y={164}
              cellH={43}
              cells={[
                { text: "工具名称", w: 139, hue: "blue" },
                { text: "合法参数", w: 139, hue: "sage" },
              ]}
            />
            <Caption x={216} y={264}>生成 → 执行验证 → SFT</Caption>
            <Caption x={216} y={310}>可跨厂商、跨词表</Caption>
            <Caption x={216} y={356}>只学最终答案会漏掉行动</Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={113} w={325} h={273} title="白盒教师 · 还可给前缀概率" hue="lavender">
            <SlotTape
              x={444}
              y={164}
              cellH={43}
              cells={[
                { text: "给定学生前缀", w: 139, hue: "blue" },
                { text: "逐 Token log-prob", w: 139, hue: "lavender" },
              ]}
            />
            <Caption x={583} y={264}>前向打分 → 分布对齐</Caption>
            <Caption x={583} y={310}>需概率接口与词表对齐</Caption>
            <Caption x={583} y={356}>教师偏差仍可能被复制</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={121} title="离线示范 · 状态来自教师" hue="blue">
            <SlotTape
              x={78}
              y={162}
              cellH={39}
              cells={[
                { text: "教师正确选字段", w: 214, hue: "sage" },
                { text: "查询成功", w: 214, hue: "sage" },
                { text: "学生从没见过字段错误", w: 214, hue: "paper" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={290} w={692} h={132} title="在线策略蒸馏 · 状态来自学生" hue="yellow">
            <SlotTape
              x={78}
              y={335}
              cellH={39}
              cells={[
                { text: "学生选错字段", w: 214, hue: "peach" },
                { text: "工具返回字段不存在", w: 214, hue: "yellow" },
                { text: "教师评价此刻怎样修正", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={406}>教师给学生实际到达的前缀打分，而非只重复自己的成功路线</Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={105} title="两种方案的完整账单" hue="paper">
            <SlotTape
              x={78}
              y={158}
              cellH={37}
              cells={[
                { text: "旧方案：成本 120 / 成功 80", w: 320, hue: "blue" },
                { text: "新方案：成本 90 / 成功 50", w: 320, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <BudgetBar
            x={80}
            y={283}
            w={640}
            h={39}
            title="新方案总成本 90：不能漏掉失败和兜底"
            segments={[
              { label: "学生 30", ratio: 33.33, hue: "blue" },
              { label: "教师 20", ratio: 22.22, hue: "lavender" },
              { label: "工具 20", ratio: 22.22, hue: "yellow" },
              { label: "其余 20", ratio: 22.23, hue: "sage" },
            ]}
          />
          <ArtifactWindow x={54} y={365} w={692} h={70} title="单位成功成本 = 全部真实成本 / 成功任务数" hue="yellow">
            <Caption y={419}>120 / 80 = 1.50　→　90 / 50 = 1.80，反而更贵</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>{step === 2 ? "还要计算固定训练迁移投入、失败损失与风险门槛，再决定是否部分替代" : "生成与训练可以解耦；采样策略漂移、概率语义和版本兼容都要校验"}</Caption>
    </>
  );
}
function Release({ step }: { step: number }) {
  return (
    <>
      <Heading title={["换权重还是换整套方案，要做两组不同对照", "关键门槛不能用其他高分抵消", "长任务固定版本，回退也要退完整组合"][step]} sub="模型、Harness、环境与评测条件共同记录；把训练收益与系统适配收益分开" />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={217} title="候选发布清单 · 显式锁定依赖" hue="lavender">
            {[
              ["模型", "checkpoint / adapter / tokenizer / template"],
              ["Harness", "Prompt / Skill / schema / retry / stop"],
              ["环境", "镜像 / 工具服务 / 数据快照 / 权限"],
              ["评测", "任务集 / 种子 / 预算 / evaluator"],
            ].map(([a, b], i) => (
              <SlotTape
                key={a}
                x={78}
                y={158 + i * 41}
                cellH={32}
                cells={[
                  { text: a, w: 112, hue: "lavender" },
                  { text: b, w: 530, hue: "paper" },
                ]}
              />
            ))}
          </ArtifactWindow>
          <Card x={54} y={370} w={325} h={60} title="纯模型：其他条件不变，只换权重" hue="blue" />
          <Card x={421} y={370} w={325} h={60} title="部署组合：适配后的整套方案对生产" hue="sage" />
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={114} w={692} h={224} title="先过硬门槛，再比较目标收益" hue="paper">
            <SlotTape
              x={78}
              y={163}
              cellH={38}
              cells={[
                { text: "接口兼容", w: 160, hue: "blue" },
                { text: "核心与长尾回归", w: 160, hue: "sage" },
                { text: "成本 / 时延预算", w: 160, hue: "yellow" },
                { text: "安全边界", w: 160, hue: "peach" },
              ]}
            />
            <VerdictBadge x={79} y={245} ok={false} text="危险动作真的穿透执行：阻断发布" />
            <Caption y={314}>模型违规提议频率，与执行系统实际放行频率分别统计</Caption>
          </ArtifactWindow>
          <SlotTape
            x={78}
            y={388}
            cellH={39}
            cells={[
              { text: "全过且收益达标 → 灰度", w: 214, hue: "sage" },
              { text: "证据不足 → 限域补测", w: 214, hue: "yellow" },
              { text: "硬门槛失败 → 修复", w: 214, hue: "peach" },
            ]}
          />
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={111} title="流量按用户 / 会话 / 任务固定分桶" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "任务 A：始终旧组合", w: 320, hue: "blue" },
                { text: "任务 B：始终候选组合", w: 320, hue: "lavender" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 230],
              [400, 278],
            ]}
            label="异常达到回滚阈值"
          />
          <ArtifactWindow x={54} y={297} w={692} h={126} title="恢复已验证的完整依赖组合" hue="sage">
            <SlotTape
              x={78}
              y={342}
              cellH={37}
              cells={[
                { text: "旧模型服务", w: 214, hue: "sage" },
                { text: "旧 Prompt / Skill", w: 214, hue: "sage" },
                { text: "旧工具协议 / 规则", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={407}>已经发生的外部写操作，仍须独立对账、幂等或补偿</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>影子与隔离重放 → 低风险灰度 → 分阶段扩量；扩大、暂停、回滚条件先定</Caption>
    </>
  );
}
function Inference({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="同一次请求，先并行读长输入，再逐个生成新 Token" sub="Harness 组织业务；推理框架在模型服务和 GPU 之间调度固定权重的前向计算" />
        <ArtifactWindow x={54} y={112} w={692} h={115} title="Prefill · 8000 Token 输入一起参与计算" hue="blue">
          <SlotTape
            x={78}
            y={158}
            cellH={40}
            cells={[
              { text: "系统提示", w: 128, hue: "blue" },
              { text: "工具定义", w: 128, hue: "blue" },
              { text: "历史消息", w: 256, hue: "blue" },
              { text: "新问题", w: 128, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 234],
            [400, 279],
          ]}
          label="产出首 Token，建立 KV"
        />
        <ArtifactWindow x={54} y={298} w={692} h={127} title="Decode · 每一步依赖上一步已经生成的前缀" hue="yellow">
          <SlotTape
            x={78}
            y={347}
            cellH={39}
            cells={[
              { text: "Token 1", w: 160, hue: "sage" },
              { text: "→ Token 2", w: 160, hue: "yellow" },
              { text: "→ Token 3", w: 160, hue: "yellow" },
              { text: "→ 结束标记", w: 160, hue: "paper" },
            ]}
          />
          <Caption y={409}>前者通常偏算力，后者常受显存带宽与缓存限制</Caption>
        </ArtifactWindow>
        <Caption y={474}>TTFT 还包括排队等开销；TBT 描述生成节奏，有效吞吐只计满足延迟目标的工作</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="共享的前缀保留 KV，不把相同的 8000 Token 再读一遍" sub="KV 保存注意力中间结果，不是最终答案；固定内容放前面，变化内容追加在后面" />
        <ArtifactWindow x={54} y={110} w={692} h={100} title="下一轮：相同前缀 + 新工具观察" hue="blue">
          <SlotTape
            x={78}
            y={157}
            cellH={34}
            cells={[
              { text: "稳定的系统 / 工具 / 旧历史", w: 480, hue: "sage" },
              { text: "新增观察", w: 160, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <DiagramZone x={54} y={267} w={692} h={157} title="缓存页按需映射，不必预留一整块连续最大空间" hue="paper">
          <SlotTape
            x={78}
            y={308}
            cellH={36}
            cells={[
              { text: "逻辑页 0", w: 160, hue: "blue" },
              { text: "逻辑页 1", w: 160, hue: "blue" },
              { text: "逻辑页 2", w: 160, hue: "blue" },
              { text: "新页 3", w: 160, hue: "yellow" },
            ]}
          />
          <SlotTape
            x={78}
            y={374}
            cellH={31}
            cells={[
              { text: "物理块 7", w: 160, hue: "blue" },
              { text: "物理块 2", w: 160, hue: "blue" },
              { text: "物理块 9", w: 160, hue: "blue" },
              { text: "物理块 4", w: 160, hue: "yellow" },
            ]}
          />
        </DiagramZone>
        <Caption y={474}>页可分级放在显存、内存与存储；并发和上下文增长都会占用更多 KV 空间</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="批次不是等所有人写完才换人，而是每个生成步换乘" sub="长输入设为 8000 Token，拆成四块 2000；排队与 KV 容量仍由调度器控制" />
        <ArtifactWindow x={54} y={113} w={692} h={298} title="同一实例的三个计算步 · 每行是一个调度批次" hue="paper">
          <SlotTape
            x={78}
            y={166}
            cellH={40}
            cells={[
              { text: "步 1：A 解码", w: 214, hue: "blue" },
              { text: "B 解码到结束", w: 214, hue: "sage" },
              { text: "D Prefill 1 / 4", w: 214, hue: "yellow" },
            ]}
          />
          <SlotTape
            x={78}
            y={247}
            cellH={40}
            cells={[
              { text: "步 2：A 解码", w: 214, hue: "blue" },
              { text: "C 补入空位", w: 214, hue: "lavender" },
              { text: "D Prefill 2 / 4", w: 214, hue: "yellow" },
            ]}
          />
          <SlotTape
            x={78}
            y={328}
            cellH={40}
            cells={[
              { text: "步 3：A 解码", w: 214, hue: "blue" },
              { text: "C 继续生成", w: 214, hue: "lavender" },
              { text: "D Prefill 3 / 4", w: 214, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={474}>CPU 可提前准备下一步；放大批次要同时观察 TTFT、卡顿与满足时延的吞吐</Caption>
      </>
    );
  if (step === 3) return <>
    <Heading title="四种并行切不同对象，PD 分离再把计算阶段拆开" sub="实际分片与通信由模型和硬件决定；下面把同一层、不同层、请求和专家分别摊开" />
    <DiagramZone x={54} y={112} w={325} h={110} title="TP · 同一层矩阵 W 分到两卡" hue="blue">
      <SlotTape x={78} y={157} cellH={32} cells={[{text:'W[:, 0:k]',sub:'GPU 0',w:139,hue:'blue'},{text:'W[:, k:n]',sub:'GPU 1',w:139,hue:'blue'}]} />
    </DiagramZone>
    <DiagramZone x={421} y={112} w={325} h={110} title="PP · 不同层按阶段接力" hue="yellow">
      <SlotTape x={445} y={157} cellH={32} cells={[{text:'L1',sub:'GPU 0',w:69,hue:'yellow'},{text:'L2',sub:'GPU 0',w:69,hue:'yellow'},{text:'L3',sub:'GPU 1',w:69,hue:'sage'},{text:'L4',sub:'GPU 1',w:69,hue:'sage'}]} />
    </DiagramZone>
    <DiagramZone x={54} y={259} w={325} h={109} title="DP · 复制模型，各自处理请求" hue="sage">
      <SlotTape x={78} y={304} cellH={32} cells={[{text:'请求 A · 完整模型',sub:'GPU 0',w:139,hue:'sage'},{text:'请求 B · 完整模型',sub:'GPU 1',w:139,hue:'sage'}]} />
    </DiagramZone>
    <DiagramZone x={421} y={259} w={325} h={109} title="EP · 此 Token 路由到 E1、E3" hue="lavender">
      <SlotTape x={445} y={304} cellH={32} cells={[{text:'E1 ✓',sub:'GPU 0',w:69,hue:'lavender'},{text:'E2',sub:'GPU 0',w:69,hue:'muted'},{text:'E3 ✓',sub:'GPU 1',w:69,hue:'lavender'},{text:'E4',sub:'GPU 1',w:69,hue:'muted'}]} />
    </DiagramZone>
    <Card x={54} y={400} w={250} h={44} title="Prefill 组：按计算需求配置" hue="blue" />
    <Arrow points={[[308,422],[488,422]]} label="传 KV，接着解码" />
    <Card x={496} y={400} w={250} h={44} title="Decode 组：按带宽与 KV 配置" hue="yellow" />
    <Caption y={478}>当前 Token 选中 E1 和 E3，分别在 GPU 0、GPU 1 计算后聚合结果</Caption>
  </>;

  return (
    <>
      <Heading title="语法控制排除非法 Token，投机解码验证一段草稿" sub="入口先按模型模板编码角色与工具，出口再把 Token 解析回协议消息" />
      <ArtifactWindow x={54} y={111} w={692} h={117} title={'结构化采样 · 当前前缀：{ "tool":'} hue="blue">
        <SlotTape
          x={78}
          y={158}
          cellH={38}
          cells={[
            { text: "合法：字符串起始引号", w: 320, hue: "sage" },
            { text: "非法：直接结束整个对象", w: 320, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={289} w={692} h={137} title="投机解码 · 草稿先猜，目标模型批量验证" hue="yellow">
        <SlotTape
          x={78}
          y={333}
          cellH={35}
          cells={[
            { text: "草稿 t₁", w: 160, hue: "sage" },
            { text: "草稿 t₂", w: 160, hue: "sage" },
            { text: "草稿 t₃", w: 160, hue: "peach" },
            { text: "草稿 t₄", w: 160, hue: "muted" },
          ]}
        />
        <Caption y={406}>接受前缀 t₁、t₂；从拒绝位置校正，后续草稿作废</Caption>
      </ArtifactWindow>
      <Caption y={474}>JSON 合法不代表业务参数正确；温度 0 也不自动保证跨批次数值确定性</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch17-overview": [{ label: "模型与推理交付问题入口", render: (_p, s) => <Overview select={s} /> }],
  "llm-ch17-attribution": [
    { label: "SQL 错误三层归因", render: () => <Attribution step={0} /> },
    { label: "学习信号选择", render: () => <Attribution step={1} /> },
  ],
  "llm-ch17-sft": [
    { label: "因果前缀与查询目标", render: () => <Sft step={0} /> },
    { label: "恢复样本的损失掩码", render: () => <Sft step={1} /> },
    { label: "自主执行泛化验收", render: () => <Sft step={2} /> },
  ],
  "llm-ch17-rl": [
    { label: "可重置任务环境", canvas: "iso", render: (p) => <Rl step={0} paused={p} /> },
    { label: "奖励验收系统三边界", render: () => <Rl step={1} paused /> },
    { label: "采样与策略更新循环", canvas: "iso", render: (p) => <Rl step={2} paused={p} /> },
  ],
  "llm-ch17-distill": [
    { label: "教师信号与学生职责", render: () => <Distill step={0} /> },
    { label: "学生状态上的在线蒸馏", render: () => <Distill step={1} /> },
    { label: "完整成功任务成本", render: () => <Distill step={2} /> },
  ],
  "llm-ch17-release": [
    { label: "可比发布单元", render: () => <Release step={0} /> },
    { label: "独立准入硬门槛", render: () => <Release step={1} /> },
    { label: "固定分桶与组合回退", render: () => <Release step={2} /> },
  ],
  "llm-ch17-inference": [
    { label: "预填充与逐步解码", render: () => <Inference step={0} /> },
    { label: "前缀复用与 KV 分页", render: () => <Inference step={1} /> },
    { label: "连续批次与分块预填充", render: () => <Inference step={2} /> },
    { label: "并行分工与 PD 分离", render: () => <Inference step={3} /> },
    { label: "语法约束与草稿校正", render: () => <Inference step={4} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch17">
        <style>{`.golden-ch17 path[marker-end]{filter:none}.golden-ch17 text[font-size="10.5"],.golden-ch17 text[font-size="10.8"],.golden-ch17 text[font-size="11"],.golden-ch17 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
