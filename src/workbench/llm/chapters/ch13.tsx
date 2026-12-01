import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-13.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch13-overview',title:'本章导读',scene:'llm-ch13-overview',isOverview:true,sourceUrl:guide,steps:[
    st('服务绿灯，Agent 为什么仍交付失败？','观测边界','看懂任务，要把应用语义与真实运行事实关联。',[['现象','慢、贵、失败都可能来自不同层次'],['证据','指标发现趋势，Trace 定位，日志事件补细节'],['治理基础','安全、资产影响与上线验证都依赖可信观测']],'技术执行成功不能替代业务成功，可观测材料也不是天然结论。'),
  ]},
  {id:'ch13-model',title:'13.1 观测对象与链路',scene:'llm-ch13-model',sourceUrl:source,steps:[
    st('看什么与看哪里，是两条不同坐标','采集架构','任务、执行与基础设施三层要相互印证。',[['任务交互','请求、轮次、会话和业务任务'],['执行步骤','Agent、模型、检索、工具与上下文'],['基础设施','网关、推理引擎、沙箱、Pod 与 GPU']],'生产运行观测不同于训练监控，也不同于用 AI 做传统运维。'),
    st('多入口采集，公共语义汇合，数据分流存储','链路寿命','统一采集不要求所有对象使用同一种探针。',[['接入','应用埋点、Hook、服务遥测与运行时采集组合'],['处理','OTLP 等入口批处理、归一化、采样与脱敏'],['存储','指标、Trace、日志分别存储，靠共同标识联查']],'多来源保留来源和估算口径，不能重复建 Span 或累计 Token。'),
    st('Session 可以跨天，Trace 跟随一次活跃执行','采集方式','跨请求等待结束当前 Trace，恢复创建新 Trace 并链接。',[['Session','聚合连续交互，不强制创建一个 Session Span'],['Trace','覆盖输入触发到返回、等待或中断'],['Span','真实操作的起止、状态及父子因果关系']],'同一活跃执行中的重试仍在原 Trace，流式消费结束才收尾。'),
  ]},
  {id:'ch13-ingest',title:'13.2 接入不同 Agent',scene:'llm-ch13-ingest',sourceUrl:source,steps:[
    st('手动补语义，自动探针采通用调用','旁路采集','应用语义与自动插桩互补，重复覆盖需要去重。',[['手动埋点','Entry、Agent、Step 和业务结果由代码说明'],['自动探针','覆盖受支持 SDK，依赖版本和启动顺序'],['集群注入','统一交付探针，采集边界仍由探针决定']],'进程内一套有效 Provider；流式函数返回迭代器不等于调用结束。'),
    st('Hook 唤醒 Daemon，按原生 ID 重建完整调用','运行事实','通知、记录完整性和后端交付是三种不同保证。',[['来源融合','插件、Hook、transcript 或数据库互补'],['可靠配对','请求响应和并行工具按原生调用 ID 关联'],['读取恢复','完整记录后推进游标，处理轮转与半条记录'],['交付限制','游标保存不证明远端已收到，缺失用量非零']],'Pilot 默认采内容仍需生产显式选择范围；不要无条件保留全文。'),
    st('eBPF 证明实际影响，不能独自解释业务授权','执行语义','内核事件补进程、文件和网络证据，应用补目的。',[['系统入口','网络往返、进程树、文件读写和连接'],['关联转换','解析协议，再按连接与进程关系还原轨迹'],['边界限制','加密协议可见性有限，也缺用户目标与授权']],'旁路观测应与 Hook、网关和应用埋点互证，不能凭时序认定越权。'),
  ]},
  {id:'ch13-analysis',title:'13.3 语义、延迟与成本',scene:'llm-ch13-analysis',sourceUrl:source,steps:[
    st('真实调用决定树形，语义不能强套模板','定位慢点','TOOL 表示实际执行，模型生成 tool call 只是意图。',[['真实拓扑','子 Agent 在实际派发工具下，并行操作并列'],['准确语义','STEP 只用于可靠识别的 ReAct 迭代'],['补充操作','压缩、记忆、Guardrail 与中断分别记录']],'被策略拦截只记判定，不能伪造已执行的工具或命令 Span。'),
    st('先看 P95 异常，再下钻关键路径','用量质量','整体等待、步骤耗时与首输出延迟不能混成一个数。',[['错误分类','模型、参数、权限、工具、超时和用户中断'],['延迟边界','用户首可见输出与模型 TTFT 分别测量'],['并行路径','总耗时看关键路径，不能把并行 Span 简单相加']],'预期用户中断未必是系统故障，但也不能标记正常完成。'),
    st('Token、费用与质量，要保留各自计算依据','行为审计','用量有口径，成本有计价版本，任务质量另行评价。',[['防止双算','输入含缓存时不再相加，片段和多源只计一次'],['可重算','记录模型、供应商、Token 类型、币种与价版'],['质量关联','结果、步骤与轨迹评估关联实际 Trace 或 Span'],['指标维度','高基数 ID 留在 Trace 和日志，不作为指标标签']],'缺失用量不等于零；实际、估算、计费用量分别标注。'),
  ]},
  {id:'ch13-audit',title:'13.4 审计与处置',scene:'llm-ch13-audit',sourceUrl:source,steps:[
    st('审计沿授权查外部影响，而不是搜危险词','分层判断','同一命令风险取决于主体、任务、环境与授权。',[['授权来源','用户、Agent、服务身份与当时策略版本'],['执行事实','参数结果与进程、文件、网络副作用'],['证据保护','原始事实追加，派生结论引用证据而非改写'],['数据边界','最小采集、脱敏、租户隔离、访问与保留期限']],'审计不能撤销已泄漏的数据，Guardrail 负责执行前或执行中控制。'),
    st('可疑信号不等于已确认风险','调查闭环','上下文研判要允许“关键证据不足”的结论。',[['候选信号','规则、敏感识别与异常检测先发现疑点'],['关联研判','查来源、授权、实际动作与扩散范围'],['结论区分','确认风险、风险不成立、暂时无法判断'],['分别排序','严重性看影响，置信度看证据充分程度']],'审计材料也可能含注入；模型解释是待核验输出，不能当唯一证据。'),
    st('关闭事件后，再验证旧凭证与同类风险','基础设施','观测事实到处置再到策略验证，才形成治理闭环。',[['调查分派','按影响、置信度、资产与业务重要性排序'],['处置记录','明确负责人、状态、动作、证据和关闭原因'],['验证效果','检查撤权生效、同类复发与误报漏报'],['拦截分离','低延迟可解释策略经影子、灰度与回滚上线']],'上下文不足的语义判断适合异步调查，不应全变同步阻断。'),
  ]},
  {id:'ch13-infra',title:'13.5 网关、引擎与沙箱',scene:'llm-ch13-infra',sourceUrl:source,steps:[
    st('网关观测路由与策略，不替代任务语义','推理现场','请求模型与实际模型、重试与 Fallback 都应可查。',[['代理路径','认证、策略、路由、缓存与上游调用'],['上下文传播','接 Agent Trace，再传到引擎或 MCP 服务'],['分开口径','网关首 Chunk 不是引擎内部排队与 Prefill'],['工具协议','初始化和发现不是每一次都归为 TOOL']],'Agent Span 说明任务作用，网关 Span 说明代理过程，二者不同义。'),
    st('一条慢 Trace 不够，还要还原同批请求竞争','沙箱执行','指标、链路、并发和 Pod/GPU 资源联合验证瓶颈。',[['TTFT 上升','优先查队列、长输入和 Prefill'],['TPOT 上升','检查 Decode 受扰、并发及计算或显存带宽'],['同批影响','大 Prefill 可能拖慢其他请求的 Decode'],['优化验证','相同流量与长度分布比较吞吐和尾延迟']],'先查单实例倾斜还是整体饱和，再用相同输入输出长度分布验证调整。'),
    st('命令退出码之外，还要追进程和外部副作用','回到导读','工具 Span 解释目的，运行时证据证明真实发生。',[['分段延迟','区分审批、排队、冷启动、执行与远程依赖'],['实际终止','记录退出码、信号、OOM、超时与取消'],['关键影响','查子进程、文件变更、网络访问和资源峰值'],['关联标识','Trace、调用 ID、Sandbox、Pod 与进程联合关联']],'细粒度高频行为用关联事件与日志，不无差别创建大量 Span。'),
  ]},
];

// Every page keeps task semantics distinct from measured execution facts.
function Index({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="接口绿灯，任务却重复调用，还漏了交付字段" sub="先把任务语义与进程、文件、网络事实连起来，再判断异常属于哪一层"/>
    <ArtifactWindow x={48} y={109} w={704} h={102} title="同一任务的两份信号" hue="peach">
      <SlotTape x={70} y={160} cells={[
        {text:'HTTP 200 / Worker 在线',w:330,hue:'sage'},
        {text:'重复工具调用 / 产物不完整',w:330,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={247} w={325} h={63} title="会话跨天，链路也要一直开着？" sub="三层对象与活跃执行边界" hue="blue" onClick={()=>select?.('ch13-model')}/>
    <Card x={425} y={247} w={325} h={63} title="闭源 CLI 怎样接入统一观测？" sub="埋点、Hook、Daemon 与运行时事实" hue="yellow" onClick={()=>select?.('ch13-ingest')}/>
    <Card x={48} y={333} w={325} h={63} title="慢、贵、质量差，要查同一个数吗？" sub="真实调用树、关键路径和用量口径" hue="lavender" onClick={()=>select?.('ch13-analysis')}/>
    <Card x={425} y={333} w={325} h={63} title="看到危险文本，就能确认攻击？" sub="原始事实、候选风险与调查处置" hue="peach" onClick={()=>select?.('ch13-audit')}/>
    <Card x={175} y={420} w={450} h={53} title="脚本退出码是 0，究竟改变了什么？" sub="继续追到网关、推理并发与沙箱副作用" hue="sage" onClick={()=>select?.('ch13-infra')}/>
  </>;
}
function Coordinates() {
  return <>
    <Heading title="由任务结果往下查，直到找到执行与资源现场" sub="同一标识联起三层；运行表现、稳定性、效率和审计可以从不同方向下钻"/>
    <ArtifactWindow x={48} y={112} w={704} h={98} title="任务与交互 / Session S1 · Task T7" hue="yellow">
      <SlotTape x={70} y={162} cellH={31} cells={[
        {text:'请求 / 轮次',w:220},
        {text:'任务目标 / 交付物',w:220,hue:'yellow'},
        {text:'业务验收与反馈',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={267} w={704} h={92} title="Agent 执行 / 当前 Trace" hue="lavender">
      <SlotTape x={70} y={315} cellH={30} cells={[
        {text:'规划 / Context',w:220,hue:'lavender'},
        {text:'模型 / 检索',w:220,hue:'blue'},
        {text:'工具实际调用',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={408} w={704} h={62} title="基础设施 / 网关、引擎、Sandbox、Pod、GPU" hue="blue">
      <Caption y={453}>排队、冷启动、资源争用与文件网络事实</Caption>
    </ArtifactWindow>
    <Arrow points={[[400,214],[400,267]]}/>
    <Arrow points={[[400,363],[400,408]]}/>
  </>;
}
function Pipeline() {
  return <>
    <Heading title="采集入口各不相同，汇聚时保留公共语义和数据来源" sub="应用最懂目标，服务端最懂处理状态，内核最能证明实际运行"/>
    <ArtifactWindow x={48} y={112} w={704} h={110} title="多种入口可组合，按原生调用标识去重" hue="blue">
      <SlotTape x={70} y={163} cells={[
        {text:'SDK / 框架插桩',w:220,hue:'blue'},
        {text:'Hook / transcript',w:220,hue:'yellow'},
        {text:'网关遥测 / eBPF',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Card x={190} y={270} w={420} h={65} title="OTLP 汇聚 / 批处理 / 语义归一 / 采样脱敏" sub="实际、估算、缺失分别记录，不能重复建 Span 或累计 Token" hue="yellow"/>
    <Arrow points={[[400,226],[400,270]]}/>
    <SlotTape x={70} y={397} label="分流保存，靠共同标识联合查询" cells={[
        {text:'Metrics 聚合趋势',w:220,hue:'sage'},
        {text:'Trace 因果路径',w:220,hue:'lavender'},
        {text:'日志事件 诊断细节',w:220,hue:'blue'}
      ]}/>
    <Arrow points={[[400,339],[400,386]]}/>
    <Caption y={478}>原始内容与聚合指标采用不同保存周期和访问范围，不强求单一存储模型</Caption>
  </>;
}
function TraceBoundary() {
  return <>
    <Heading title="审批等一夜，会话不断，活跃 Trace 却要收尾" sub="同一活跃执行内的重试留在原 Trace；释放执行后恢复用新 Trace 关联"/>
    <ArtifactWindow x={48} y={112} w={704} h={101} title="Session S1 / 跨请求的稳定关联" hue="yellow">
      <SlotTape x={70} y={162} cellH={32} cells={[
        {text:'Trace A：用户请求',w:220,hue:'blue'},
        {text:'持久审批等待',w:220,hue:'yellow'},
        {text:'Trace B：审批响应',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={312} w={325} h={125} title="Trace A / 活跃调用" hue="blue">
      <SlotTape x={70} y={365} cellH={32} cells={[
        {text:'LLM / 工具 / 重试',w:140},
        {text:'进入等待后结束',w:140,hue:'yellow'}
      ]}/>
    <Caption x={210} y={417}>流式要等消费结束或中断才收尾</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={312} w={325} h={125} title="Trace B / 重新激活" hue="sage">
      <SlotTape x={447} y={365} cellH={32} cells={[
        {text:'原 Session / 前序',w:140,hue:'yellow'},
        {text:'恢复并交付',w:140,hue:'sage'}
      ]}/>
    <Caption x={587} y={417}>前序标识或 Trace Link 连接因果</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,217],[210,312]]}/>
    <Arrow points={[[587,217],[587,312]]}/>
    <Caption y={478}>Session 是关联范围，不必创建一个持续几天的 Session 根 Span</Caption>
  </>;
}
function Instrument() {
  return <>
    <Heading title="自动探针找技术调用，业务代码补为什么做这一步" sub="LoongSuite GenAI Utils 与探针互补，K8s 注入只是批量交付探针"/>
    <ArtifactWindow x={48} y={112} w={704} h={250} title="应用入口与真实执行边界" hue="blue">
      <SlotTape x={70} y={164} cells={[
        {text:'手动 SDK / 回调',w:180,hue:'blue'},
        {text:'ENTRY / AGENT / 业务阶段和目标',w:480}
      ]}/>
      <SlotTape x={70} y={230} cells={[
        {text:'进程探针',w:180,hue:'lavender'},
        {text:'受支持模型 SDK / HTTP / 数据库',w:480}
      ]}/>
      <SlotTape x={70} y={296} cells={[
        {text:'Operator 注入',w:180,hue:'yellow'},
        {text:'Pod 创建时交付同一探针及配置',w:480}
      ]}/>
    </ArtifactWindow>
    <VerdictBadge x={70} y={411} ok={false} text="自动已有 LLM Span，再手动创建同义 LLM Span"/>
    <Caption y={477}>保留一套有效 Provider；流式返回迭代器并不表示响应已完整消费</Caption>
  </>;
}
function Daemon() {
  return <>
    <Heading title="Hook 只是唤醒，Daemon 还要等完整记录、按 ID 配对" sub="Pilot 的读取游标记录本地进度，不是业务检查点或远端交付确认"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="transcript 增量读取 / 原生调用身份" hue="yellow">
      <SlotTape x={70} y={164} cells={[
        {text:'llm.request · r7',w:220,hue:'blue'},
        {text:'llm.response · r7',w:220,hue:'sage'},
        {text:'末尾半条 → 暂不推进',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={318} w={325} h={124} title="Daemon 本地处理" hue="blue">
      <Caption x={210} y={377}>文件偏移 / 轮转 / 去重状态存盘</Caption>
      <Caption x={210} y={419}>工具按 tool-call ID 分别配对</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={318} w={325} h={124} title="远端写入链路" hue="sage">
      <Caption x={587} y={377}>待发队列、交付确认和后端幂等</Caption>
      <Caption x={587} y={419}>更强交付保证须单独接上</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,237],[210,318]]}/>
    <Arrow points={[[373,378],[425,378]]}/>
    <Caption y={478}>常规 Input 发出事件后保存游标，不等待远端确认；缺失用量保留缺失</Caption>
  </>;
}
function Kernel() {
  return <>
    <Heading title="模型说“运行脚本”，进程、文件和连接才证明执行" sub="AgentSight 从内核事件解析协议与进程关系，应用侧补业务目的和授权"/>
    <ArtifactWindow x={48} y={112} w={325} h={288} title="内核与用户态探针事件" hue="blue">
      <SlotTape x={70} y={164} cellH={35} cells={[
        {text:'网络请求 / 响应',w:280,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={230} cellH={35} cells={[
        {text:'父进程 → 子进程 → 退出',w:280,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={296} cellH={35} cells={[
        {text:'文件读写 / 网络目标 / 时间戳',w:280,hue:'sage'}
      ]}/>
      <Caption x={210} y={374}>HTTP 解析，连接配对，进程树关联</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={288} title="可关联的执行事实" hue="sage">
      <Card x={447} y={164} w={280} h={59} title="进程事件树" sub="命令、派生进程和产物" hue="yellow"/>
      <Card x={447} y={268} w={280} h={59} title="Agent 轨迹" sub="模型往返与真实工具活动" hue="sage"/>
      <Caption x={587} y={374}>加密与部分用户态协议可见性有限</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,255],[425,255]]}/>
    <Caption y={477}>用 Hook、网关和应用身份互证，不能凭网络时序单独判断是否越权</Caption>
  </>;
}
function Semantics() {
  return <>
    <Heading title="被护栏拒绝的调用不能伪装成执行成功的 TOOL" sub="树形由真实发起关系决定，STEP 只用于能可靠识别的 ReAct 迭代"/>
    <ArtifactWindow x={48} y={112} w={704} h={304} title="ENTRY → AGENT / 一轮真实行动" hue="lavender">
      <SlotTape x={70} y={164} cells={[
        {text:'LLM 生成调用意图',w:330,hue:'lavender'},
        {text:'GUARDRAIL 检查参数与授权',w:330,hue:'yellow'}
      ]}/>
      <Arrow points={[[587,210],[587,244],[210,244],[210,272]]}/>
    <Arrow points={[[587,244],[587,272]]}/>
      <ArtifactWindow x={70} y={272} w={280} h={117} title="允许：实际 TOOL" hue="sage">
      <Caption x={210} y={329}>检索工具 → RETRIEVAL</Caption>
      <Caption x={210} y={369}>派发工具 → 子 AGENT 调用</Caption>
    </ArtifactWindow>
      <ArtifactWindow x={447} y={272} w={280} h={117} title="拒绝：只记录判定" hue="peach">
      <Caption x={587} y={329}>未发生工具或命令执行</Caption>
      <Caption x={587} y={369}>保留规则、处置与拒绝原因</Caption>
    </ArtifactWindow>
    </ArtifactWindow>
    <Caption y={477}>MEMORY 只记真实管理操作；压缩记录前后规模与引用，不重复保存被替换全文</Caption>
  </>;
}
function Latency() {
  return <>
    <Heading title="并行工具跑了两段时间，用户却只等关键路径" sub="先从 P95 / P99 聚合异常进入同一时间窗口，再对照 Span 起止和错误"/>
    <ArtifactWindow x={48} y={112} w={704} h={253} title="时间向右 / 工具并行，不把子 Span 简单求和" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'整体请求',w:130,hue:'blue'},
        {text:'编排 → 模型 → 并行工具 → 汇总',w:530}
      ]}/>
      <SlotTape x={200} y={235} cellH={35} cells={[
        {text:'工具 A 开始',w:160,hue:'yellow'},
        {text:'先结束',w:160,hue:'sage'}
      ]}/>
      <SlotTape x={200} y={299} cellH={35} cells={[
        {text:'工具 B 同时开始',w:160,hue:'blue'},
        {text:'持续等待下游',w:210,hue:'peach'},
        {text:'关键路径',w:160,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <SlotTape x={70} y={416} cellH={35} cells={[
        {text:'用户首可见输出',w:220,hue:'yellow'},
        {text:'模型 TTFT',w:220,hue:'blue'},
        {text:'结束 / 中断原因',w:220,hue:'peach'}
      ]}/>
    <Caption y={478}>模型、参数、权限、工具和超时分开统计；用户主动中断不硬计系统故障</Caption>
  </>;
}
function Cost() {
  return <>
    <Heading title="同一次响应多处采到，Token 只算一次" sub="实际用量、估算用量与计费用量分别保存，才能重算和审计"/>
    <ArtifactWindow x={48} y={112} w={704} h={126} title="一份调用用量 / 来源语义优先" hue="yellow">
      <SlotTape x={70} y={164} cells={[
        {text:'input 已含 cache read/write',w:330,hue:'blue'},
        {text:'不能再次把缓存加到总 input',w:330,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={315} w={325} h={125} title="可复算的费用依据" hue="sage">
      <Caption x={210} y={373}>供应商 / 模型 / Token 类型</Caption>
      <Caption x={210} y={417}>计价版本 / 币种 / 估算标记</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={315} w={325} h={125} title="质量与效率另行关联" hue="blue">
      <Caption x={587} y={373}>调用次数、重复步骤和任务结果</Caption>
      <Caption x={587} y={417}>Judge / 规则 / 人工评价挂回 Span</Caption>
    </ArtifactWindow>
    <Caption y={478}>Task、Session 和用户 ID 留给 Trace 下钻，指标维度控制基数；未知用量不记零</Caption>
  </>;
}
function Evidence() {
  return <>
    <Heading title="审计从当时授权，追到真正受影响的文件与目标" sub="原始事实追加保留，检测结论引用证据，不为修改结论改写事实"/>
    <ArtifactWindow x={48} y={112} w={704} h={301} title="最小可复核责任链" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'主体 / 任务 / 范围',w:180,hue:'blue'},
        {text:'用户、Agent、服务、租户与委托',w:480}
      ]}/>
      <SlotTape x={70} y={229} cells={[
        {text:'意图 / 授权',w:180,hue:'yellow'},
        {text:'指令来源、审批与当时策略版本',w:480}
      ]}/>
      <SlotTape x={70} y={293} cells={[
        {text:'执行 / 外部影响',w:180,hue:'peach'},
        {text:'tool-call、进程、文件、连接、结果',w:480}
      ]}/>
      <SlotTape x={70} y={357} cellH={32} cells={[
        {text:'判断 / 证据引用',w:180,hue:'sage'},
        {text:'风险对象、事件时间、规则或模型版本',w:480}
      ]}/>
    </ArtifactWindow>
    <Caption y={477}>审计数据也可能包含秘密：内容最小化、脱敏、分权、加密并限制保留期</Caption>
  </>;
}
function Triage() {
  return <>
    <Heading title="一条疑似泄露信号，先回捞上下文再决定处置" sub="严重性衡量影响，置信度衡量证据，两者不能压成同一个分数"/>
    <ArtifactWindow x={48} y={112} w={704} h={111} title="原始事实 → 候选信号 → 关联研判" hue="yellow">
      <SlotTape x={70} y={164} cells={[
        {text:'规则 / 敏感识别',w:220,hue:'yellow'},
        {text:'任务与来源授权',w:220,hue:'blue'},
        {text:'真实动作与传播范围',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={322} w={210} h={118} title="证据确认风险" hue="peach">
      <Caption x={153} y={383}>进入分派与调查</Caption>
      <Caption x={153} y={419}>保留影响和置信度</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={294} y={322} w={210} h={118} title="风险链不成立" hue="sage">
      <Caption y={383}>实际仍在授权范围内</Caption>
      <Caption y={419}>留可复核的排除理由</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={322} w={210} h={118} title="关键证据缺失" hue="yellow">
      <Caption x={645} y={383}>暂时无法判断</Caption>
      <Caption x={645} y={419}>不当成安全结论</Caption>
    </ArtifactWindow>
    <Caption y={478}>审计材料也可能带提示注入；模型限制工具、结构化输出，解释仍需验证</Caption>
  </>;
}
function Response() {
  return <>
    <Heading title="撤销凭证之后，还要查旧凭证是否仍被使用" sub="风险队列交付可分派事件，而不是不断堆叠没人接手的告警"/>
    <ArtifactWindow x={48} y={112} w={704} h={119} title="调查工作单" hue="peach">
      <SlotTape x={70} y={164} cells={[
        {text:'负责人 / 状态',w:220,hue:'yellow'},
        {text:'动作 / 证据 / 关闭原因',w:220,hue:'blue'},
        {text:'影响对象 / 传播范围',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={321} w={210} h={75} title="轮换凭证 / 收回权限" sub="隔离会话，修正上下文与白名单" hue="peach"/>
    <Card x={294} y={321} w={210} h={75} title="验证旧行为被阻断" sub="再查复发、误报、漏报与关闭时长" hue="sage"/>
    <Card x={540} y={321} w={210} h={75} title="发布确定性策略" sub="影子运行、灰度与快速回滚" hue="yellow"/>
    <Arrow points={[[258,359],[294,359]]}/>
    <Arrow points={[[504,359],[540,359]]}/>
    <Caption y={477}>上下文不足的开放式语义判断先做异步调查；实时阻断需低延迟且可解释</Caption>
  </>;
}
function Gateway() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'应用语义',value:'模型与工具目的',tone:'neutral'},{label:'网关事实',value:'策略与实际路由',tone:'yellow'},{label:'引擎事实',value:'排队与执行阶段',tone:'sage'}]}/>
    <Caption y={104}>请求模型不等于实际模型，重试与 Fallback 留下每次真实上游调用</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="Agent" glyph="model" spec="传入 Trace 上下文" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="Gateway" glyph="shield" spec="身份 / 策略 / 路由" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="上游" glyph="server" spec="引擎 / MCP Server" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,251),pt(358,251)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(462,251),pt(601,251)]} arrow/>
    <ArtifactWindow x={48} y={351} w={704} h={96} title="代理 Span 的处理过程" hue="blue">
      <SlotTape x={70} y={400} cellH={30} cells={[
        {text:'认证与授权结果',w:220,hue:'blue'},
        {text:'请求模型 / 实际端点',w:220,hue:'yellow'},
        {text:'耗时 / 用量 / 拒绝原因',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>MCP 初始化、能力发现和通知不是 TOOL；网关首 Chunk 不代替引擎内部 TTFT</Caption>
  </>;
}
function Engine() {
  return <>
    <Heading title="同批大 Prefill 会拖慢旁边的 Decode，不只影响自己" sub="最大并发为 8 的连续批处理，需要把慢请求与同一时刻的其他请求放在一起看"/>
    <ArtifactWindow x={48} y={112} w={704} h={245} title="并发现场 / 时间向右，同刻纵向对照" hue="blue">
      <SlotTape x={70} y={165} cellH={35} cells={[
        {text:'请求 A',w:100,hue:'blue'},
        {text:'Decode',w:180,hue:'sage'},
        {text:'等待资源被占',w:180,hue:'peach'},
        {text:'Decode 继续',w:200,hue:'sage'}
      ]}/>
      <SlotTape x={70} y={225} cellH={35} cells={[
        {text:'请求 B',w:100,hue:'blue'},
        {text:'Decode',w:180,hue:'sage'},
        {text:'同批迭代变慢',w:180,hue:'peach'},
        {text:'Decode 继续',w:200,hue:'sage'}
      ]}/>
      <SlotTape x={70} y={285} cellH={35} cells={[
        {text:'长输入 C',w:100,hue:'yellow'},
        {text:'排队',w:180},
        {text:'大 Prefill',w:180,hue:'yellow'},
        {text:'Decode',w:200,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <SlotTape x={70} y={411} cellH={35} cells={[
        {text:'TTFT ↑：先查排队和输入',w:330,hue:'yellow'},
        {text:'TPOT ↑：查 Decode 争用',w:330,hue:'peach'}
      ]}/>
    <Caption y={478}>对照 Pod / GPU、KV Cache 与长度分布；同负载验证优化，不能盲目加并发</Caption>
  </>;
}
function Sandbox() {
  return <>
    <Heading title="exit 0 只说明进程退出，子进程和外部变化还要继续追" sub="审批、排队、镜像准备、冷启动、命令执行与远程依赖分别计时"/>
    <ArtifactWindow x={48} y={112} w={704} h={115} title="TOOL 调用 / 稳定执行关联" hue="yellow">
      <SlotTape x={70} y={164} cells={[
        {text:'Trace / tool-call ID',w:220,hue:'blue'},
        {text:'Sandbox / Pod / PID',w:220,hue:'yellow'},
        {text:'真实源时间戳',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={312} w={325} h={126} title="进程与资源" hue="blue">
      <Caption x={210} y={373}>父子进程、退出码、信号、OOM</Caption>
      <Caption x={210} y={416}>CPU、内存峰值、I/O 与文件描述符</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={312} w={325} h={126} title="实际系统副作用" hue="peach">
      <Caption x={587} y={373}>工作区文件修改与网络目标</Caption>
      <Caption x={587} y={416}>策略拒绝、越界访问和下游结果</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,231],[210,312]]}/>
    <Arrow points={[[587,231],[587,312]]}/>
    <Caption y={478}>关键操作可建子 Span，高频细粒度活动用事件或日志；输出保留摘要与受控引用</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch13-overview':[{label:'服务绿灯任务失败断层与可点击问题入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch13-model':[
    {label:'任务 执行 基础设施三层观测对象与判断维度',render:()=> <Coordinates/>},
    {label:'多入口采集 统一处理与 Metrics Trace 日志分流架构',render:()=> <Pipeline/>},
    {label:'Session 跨等待 Trace 活跃边界与恢复 Trace Link',render:()=> <TraceBoundary/>},
  ],
  'llm-ch13-ingest':[
    {label:'手动语义 自动插桩 K8s 注入的覆盖与去重边界',render:()=> <Instrument/>},
    {label:'CLI Hook Daemon 多来源配对 游标与后端交付区别',render:()=> <Daemon/>},
    {label:'eBPF 进程文件网络事件解析及语义互证',render:()=> <Kernel/>},
  ],
  'llm-ch13-analysis':[
    {label:'真实 ENTRY AGENT STEP TOOL 子 Agent 调用关系',render:()=> <Semantics/>},
    {label:'并行工具关键路径与整体 步骤 首输出延迟',render:()=> <Latency/>},
    {label:'缓存 Token 防双算 费用依据与质量评估关联',render:()=> <Cost/>},
  ],
  'llm-ch13-audit':[
    {label:'审计主体授权与真实外部影响的可复核证据链',render:()=> <Evidence/>},
    {label:'候选信号上下文核验 三种结论与严重性置信度',render:()=> <Triage/>},
    {label:'调查 处置 生效复查与策略影子灰度门禁',render:()=> <Response/>},
  ],
  'llm-ch13-infra':[
    {label:'Agent 任务语义与网关路由策略 Span 关联',canvas:'iso',render:()=> <Gateway/>},
    {label:'并发时间轴大 Prefill 干扰 Decode 与槽位满后排队',render:()=> <Engine/>},
    {label:'工具到 Sandbox 进程 文件 网络和资源真实副作用',render:()=> <Sandbox/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch13"><style>{`.golden-ch13 path[marker-end]{filter:none}.golden-ch13 text[font-size="10.5"],.golden-ch13 text[font-size="10.8"],.golden-ch13 text[font-size="11"],.golden-ch13 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
