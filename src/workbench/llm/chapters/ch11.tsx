import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,StepBadge,VerdictBadge,MetricStrip,IsoCubeBlock,IsoFlow,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-11.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/run/',source];
export const lessons:Lesson[]=[
  {id:'ch11-overview',title:'本章导读',scene:'llm-ch11-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'Agent 各自干完了，为什么整体任务还没交付？',anchor:'异构接入',lead:'团队要组织共同目标、责任、依赖与结果接受。',points:[
      {label:'接入组织',text:'保留成员执行方式，明确团队与任务责任'},
      {label:'持续协作',text:'按依赖调度，版本一致的成果共同覆盖目标'},
      {label:'边界治理',text:'最小共享、协议映射、授权与跨运行观测'},
    ],takeaway:'专业分工与并行收益必须覆盖沟通、合并和运行成本。'},
  ]},
  {id:'ch11-access',title:'11.1 异构成员接入',scene:'llm-ch11-access',sourceUrl:source,steps:[
    {title:'接入已有 Agent，不必重写它的执行内核',anchor:'本地成员',lead:'按可控制接口选择 SDK、插件或外部适配程序。',points:[
      {label:'可改代码',text:'保留框架逻辑，加入任务与成果接口'},
      {label:'可控启动',text:'插件装配协作能力，适配器管理进程与状态映射'},
      {label:'仅远端 API',text:'记录远端任务号，按实际能力查询和控制'},
    ],takeaway:'按查询、取消、恢复能力分别约定任务接口，再安排成员职责。'},
    {title:'本地工作区接入，不等于共享个人全部权限',anchor:'交接验证',lead:'接入指定实例和项目资源，个人配置需明确选择。',points:[
      {label:'资源边界',text:'默认目录不是沙箱，文件和网络限制需真正实施'},
      {label:'可用性',text:'休眠、断网和登录失效需如实反馈状态'},
      {label:'交付通道',text:'本地绝对路径不可跨机读取，提交可访问引用'},
    ],takeaway:'接入前明确模型出站、文件上传和保留范围，只传获准交付物。'},
    {title:'用一次实际交接验证接通了哪一层',anchor:'组织关系',lead:'请求到达、连续交互、状态与产物可读分别核验。',points:[
      {label:'到达执行',text:'指定成员收到输入，身份和工作目录正确'},
      {label:'连续状态',text:'后续消息关联会话，区分执行、等待、失败与结束'},
      {label:'交付控制',text:'接收方读到对应产物；声明的取消恢复实测'},
    ],takeaway:'协作接通不证明补丁解决漏洞，业务效果仍按任务验收。'},
  ]},
  {id:'ch11-organization',title:'11.2 团队组织与决策',scene:'llm-ch11-organization',sourceUrl:source,steps:[
    {title:'属于团队，不等于负责每项任务或有审核权',anchor:'集中协调',lead:'成员关系、任务参与、执行责任与审核责任分别记录。',points:[
      {label:'组织',text:'团队可持续承接任务，成员身份不随一次执行结束'},
      {label:'专业角色',text:'擅长代码不等于主管，角色取决于团队关系'},
      {label:'任务责任',text:'查看、执行、接受结果与最终验收不是同一权限'},
    ],takeaway:'人可以负责需求澄清和专业判断，不只是失败后的兜底者。'},
    {title:'主管负责协调，不替成员决定每次工具调用',anchor:'对等分层',lead:'共同目标与约束集中，局部执行在边界内自主。',points:[
      {label:'主管',text:'分配交付责任、处理依赖和冲突、汇总结果'},
      {label:'执行者',text:'在目标与边界内自主决定专业步骤'},
      {label:'协调触发',text:'阻塞、冲突、资源不足和高风险才上升处理'},
    ],takeaway:'主管预先解题、事后重复执行，会重新制造单点瓶颈。'},
    {title:'对等缩短路径，分层收敛局部问题，都要清楚决策权',anchor:'任务模型',lead:'组织拓扑按耦合与交付选择，不按成员数量升级。',points:[
      {label:'对等',text:'直接交换信息，预先约定分歧处理和最终整合者'},
      {label:'分层',text:'小组承担完整交付才值得增加层级'},
      {label:'通信',text:'直接沟通不改变归属，也不自动扩大决定权'},
    ],takeaway:'分层会带来信息损耗、汇报延迟与跨层协调成本。'},
  ]},
  {id:'ch11-task',title:'11.3 任务与验收',scene:'llm-ch11-task',sourceUrl:source,steps:[
    {title:'Task 保持目标，Task Run 记录某次执行',anchor:'依赖调度',lead:'重试、恢复或改派可以产生新 Run，不必重建任务。',points:[
      {label:'Task',text:'持有目标、责任、范围、依赖与验收标准'},
      {label:'Task Run',text:'记录执行者、输入输出、起止与结束原因'},
      {label:'Session',text:'成员交互上下文，和任务或 Run 不要求一一对应'},
    ],takeaway:'只为独立交付、不同责任或明确依赖拆子任务，不逐次拆工具调用。'},
    {title:'测试可先准备，完整验证必须等到指定补丁',anchor:'返工边界',lead:'依赖和有效产物决定何时开始，不是计划创建顺序。',points:[
      {label:'并行准备',text:'编码定位修改时，测试可准备环境与用例'},
      {label:'启动门禁',text:'补丁可用后才对该版本运行完整验证'},
      {label:'分派',text:'兼顾能力、权限与负载，通知后仍以状态为准'},
    ],takeaway:'子任务引用父任务共同约束，避免复制多份目标后产生漂移。'},
    {title:'失败报告要回到具体版本，返工必须有团队上限',anchor:'交付验收',lead:'保留旧产物与失败证据，新版本重新验证。',animated:true,points:[
      {label:'版本反馈',text:'失败用例与补丁 V1 关联，修订产物生成 V2'},
      {label:'阻塞恢复',text:'补齐环境后同一 Task 开新 Run，必要时保留记录改派'},
      {label:'团队停止',text:'时间费用、委派深度、任务数和返工轮次共同约束'},
    ],takeaway:'到阈值停新委派和自动返工，交代阻塞与剩余预算后待决。'},
    {title:'成员提交、内部接受、用户验收和归档，分层推进',anchor:'最小共享',lead:'局部结果可用不等于业务接受，完成仍需交付验收。',points:[
      {label:'候选成果',text:'成员提交产物，需关联验收条件才成为证据'},
      {label:'内部接受',text:'授权审核者确认同一有效版本、检查齐备'},
      {label:'最终完结',text:'用户取得成果并确认接受后归档，未通过沿原任务修订'},
    ],takeaway:'交付包先核对同一有效版本，用户取得并接受后才归档。'},
  ]},
  {id:'ch11-information',title:'11.4 信息共享与交接',scene:'llm-ch11-information',sourceUrl:source,steps:[
    {title:'共享来源，不共享一个无限增长的上下文窗口',anchor:'对象边界',lead:'每个成员按角色、任务、权限和阶段形成局部视图。',points:[
      {label:'共同来源',text:'目标、任务状态、已确认事实与正式产物'},
      {label:'局部视图',text:'研究、实现、测试只取当前决策必需信息'},
      {label:'独立判断',text:'不全量共享探索过程与未经验证的中间推理'},
    ],takeaway:'共享过少易重复，过多增加噪声并传播局部错误。'},
    {title:'当前进度、长期经验、工作文件与运行环境各有归属',anchor:'交接内容',lead:'Task State 记录过程，Artifact 保存正式成果。',points:[
      {label:'上下文记忆',text:'Context 服务当前判断，Memory 存经验证的跨任务经验'},
      {label:'事实成果',text:'状态保留责任依赖验收，产物稳定引用可交付内容'},
      {label:'工作条件',text:'工作区供操作文件，环境约束计算网络与凭证'},
    ],takeaway:'消息通知发生变化，接收方再读取当前状态和产物本身。'},
    {title:'好的交接让接收者继续工作，而不是重新猜进度',anchor:'通信映射',lead:'交接目标、已知事实、待处理事项与可用引用。',points:[
      {label:'目标事实',text:'说明范围、交付要求和已经确认的结果'},
      {label:'待处理',text:'列出未解问题、依赖与关键约束'},
      {label:'稳定引用',text:'引用 Task、数据和产物，保留来源和适用范围'},
    ],takeaway:'有效方法与决策背景经验证后才进团队记忆，保留维护者和失效规则。'},
  ]},
  {id:'ch11-protocol',title:'11.5 协议与混合路由',scene:'llm-ch11-protocol',sourceUrl:source,steps:[
    {title:'协议 Task 与业务 Task 同名，也需要显式映射',anchor:'能力路由',lead:'A2A 管 Agent 协作，MCP 接外部能力，消息传播事件。',points:[
      {label:'A2A 对象',text:'能力卡、任务、消息、产物与上下文标识各有语义'},
      {label:'适配',text:'协议标识映射业务任务、会话、产物与来源权限'},
      {label:'更新',text:'流式占连接，轮询和推送按已验证能力组合'},
    ],takeaway:'MCP 可选 Tasks 需双方支持，句柄不自动等于业务任务或 A2A 任务。'},
    {title:'模型建议谁适合，确定性策略决定谁可以接',anchor:'身份授权',lead:'语义筛候选，身份、权限、负载、数据和成本再约束。',points:[
      {label:'发现',text:'能力描述只提供候选，不自动建立信任'},
      {label:'约束',text:'核团队边界、可用性、数据范围与安全策略'},
      {label:'通信',text:'直接交接、共享讨论、事件订阅按需组合'},
    ],takeaway:'普通消息队列不是任务账本；权威事件重建需完整顺序保留契约。'},
  ]},
  {id:'ch11-governance',title:'11.6 授权与协作观测',scene:'llm-ch11-governance',sourceUrl:source,steps:[
    {title:'谁在行动、为何能代办、用什么证明，需要分开',anchor:'出入权限',lead:'主体、委托和凭证分别标识责任、范围和证明载体。',points:[
      {label:'主体',text:'人员服务发起，Agent 稳定身份，执行实例实际访问'},
      {label:'委托',text:'记录授权方、受托方、目的、范围、审批和到期'},
      {label:'凭证',text:'临时签发必要资源动作范围，审计只存标识或指纹'},
    ],takeaway:'凭证不是身份，委托不是身份；失败不能降级为共享默认账号。'},
    {title:'能调用 Agent，不代表 Agent 能动用调用者所有资源',anchor:'跨运行追踪',lead:'入站与出站独立校验，实际权限取各策略交集。',points:[
      {label:'入站',text:'校验谁可调用、任务类型、环境、频率和有效期'},
      {label:'出站',text:'每次外部访问按任务委托和资源策略重新判断'},
      {label:'交接',text:'仅传双方允许的最小范围，显式拒绝优先'},
    ],takeaway:'高风险按风险模型审批；策略变化保留历史，可按风险中止运行。'},
    {title:'长任务跨多条 Trace，靠任务身份把真实因果接起来',anchor:'回看团队',lead:'团队观测解释责任交接、阻塞、返工与结果接受。',points:[
      {label:'关联',text:'根任务关联各次运行、成员、会话、产物与追踪'},
      {label:'因果',text:'连续上下文用父子 Span，跨 Trace 或汇合用 Links'},
      {label:'评估',text:'质量、交接和策略效果另存方法版本时间，不混作事实'},
    ],takeaway:'观测需脱敏分权保留；监控协调成本与整体交付，不能只数成员。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="补丁、测试、安全都说完成，交到用户手上却对不上？" sub="一次依赖升级的共同交付，必须把责任、有效版本和验收接起来"/>
    <ArtifactWindow x={48} y={107} w={704} h={101} title="同一依赖升级 / 三份局部结果" hue="peach">
      <SlotTape x={70} y={157} cells={[{text:'代码 patch@v2',w:220,hue:'sage'},{text:'测试基于 patch@v1',w:220,hue:'peach'},{text:'用户尚未取得成果',w:220,hue:'yellow'}]}/>

    </ArtifactWindow>
    <Card x={48} y={246} w={325} h={62} title="本地 Coding Agent 怎样加入团队？" sub="保留原执行方式，验证交接能力" hue="blue" onClick={()=>select?.('ch11-access')}/>
    <Card x={425} y={246} w={325} h={62} title="有主管，是不是每步都要请示？" sub="组织角色与局部决策权" hue="yellow" onClick={()=>select?.('ch11-organization')}/>
    <Card x={48} y={327} w={325} h={62} title="补丁变了，旧测试还能证明什么？" sub="依赖、返工上限与用户接受" hue="sage" onClick={()=>select?.('ch11-task')}/>
    <Card x={425} y={327} w={325} h={62} title="各自上下文不同，怎样保持共同事实？" sub="最小共享、版本产物与交接" hue="lavender" onClick={()=>select?.('ch11-information')}/>
    <Card x={48} y={408} w={325} h={62} title="协议 Task 能直接当业务任务吗？" sub="显式映射与受控混合路由" hue="blue" onClick={()=>select?.('ch11-protocol')}/>
    <Card x={425} y={408} w={325} h={62} title="委派之后，谁用了谁的权限？" sub="责任链、策略交集与跨运行追踪" hue="peach" onClick={()=>select?.('ch11-governance')}/>
  </>;
}
function AccessPaths() {
  return <>
    <Heading title="不同的 Harness 保留原样，在外侧接任务与结果" sub="接入方式取决于你能改什么，不要求团队统一更换执行内核"/>
    <ArtifactWindow x={48} y={112} w={704} h={276} title="依赖升级任务 → 已有执行者" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'可改应用代码',w:165,hue:'blue'},{text:'协作 SDK / 确定性接口',w:270},{text:'原框架执行',w:225,hue:'sage'}]}/>
      <SlotTape x={70} y={236} cells={[{text:'可装插件 / 控启动',w:165,hue:'yellow'},{text:'指令、Skill、工具 + 进程适配',w:270},{text:'Coding Agent',w:225,hue:'lavender'}]}/>
      <SlotTape x={70} y={307} cells={[{text:'只能访问远程 API',w:165,hue:'peach'},{text:'团队 Task ↔ 远端任务号',w:270},{text:'远端服务管理运行',w:225,hue:'blue'}]}/>

    </ArtifactWindow>
    <Caption y={441}>接口能提供多少进度、取消和恢复，就声明多少；工具写入仍检查任务归属</Caption>
    <Caption y={476}>内部子代理不自动成为团队成员，需要独立分派时才建立成员关系</Caption>
  </>;
}
function LocalBoundary() {
  return <>
    <Heading title="本地成员只接指定项目，不继承用户的整台电脑" sub="依赖和测试环境可以留在本机，权限、在线条件与交付另行约定"/>
    <ArtifactWindow x={48} y={112} w={325} h={286} title="开发者电脑 / 指定 Agent 实例" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'项目工作区',w:140,hue:'blue'},{text:'获选工具 / Skill',w:140,hue:'yellow'}]}/>
      <Card x={70} y={234} w={280} h={59} title="实际沙箱 / 文件与网络策略" sub="目录参数不阻止越界读取" hue="peach"/>
      <Caption x={210} y={345}>休眠、断网或登录失效 → 报告阻塞</Caption>
      <Caption x={210} y={377}>个人账号和配置逐项选择</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={286} title="团队的接收方" hue="sage">
      <VerdictBadge x={447} y={172} ok={false} text="/Users/.../patch 无法跨机读"/>
      <Card x={447} y={234} w={280} h={59} title="只提交获准文件和稳定引用" sub="接收方可读取 patch@v1 / test@v1" hue="sage"/>
      <Caption x={587} y={345}>模型调用和上传仍可能出机</Caption>
      <Caption x={587} y={377}>不默认同步整个项目目录</Caption>

    </ArtifactWindow>
    <Arrow points={[[373,264],[425,264]]}/>
    <Caption y={475}>持续在线工作交给具备对应运行条件的成员；本地会话续接按实际接口验证</Caption>
  </>;
}
function AcceptanceProbe() {
  return <>
    <Heading title="真正交接一次依赖升级，沿链核对五个结果" sub="接入测试覆盖“接到 → 做到 → 交到”，修复效果另按业务标准验收"/>
    <StepBadge x={81} y={167} num={1}/><StepBadge x={81} y={221} num={2}/><StepBadge x={81} y={275} num={3}/><StepBadge x={81} y={329} num={4}/><StepBadge x={81} y={383} num={5}/>
    <ArtifactWindow x={110} y={104} w={640} h={342} title="一次任务的交接检查记录" hue="sage">
      <SlotTape x={132} y={151} cellH={32} cells={[{text:'到达指定成员',w:170,hue:'blue'},{text:'输入、身份、项目目录一致',w:426}]}/>
      <SlotTape x={132} y={205} cellH={32} cells={[{text:'延续正确会话',w:170,hue:'lavender'},{text:'补充要求没进别的任务',w:426}]}/>
      <SlotTape x={132} y={259} cellH={32} cells={[{text:'状态可区分',w:170,hue:'yellow'},{text:'运行 / 等待依赖 / 失败 / 结束',w:426}]}/>
      <SlotTape x={132} y={313} cellH={32} cells={[{text:'成果接收',w:170,hue:'sage'},{text:'接收方读取所属任务的补丁与报告',w:426}]}/>
      <SlotTape x={132} y={367} cellH={32} cells={[{text:'控制与恢复',w:170,hue:'peach'},{text:'确认取消生效，验证声明的恢复行为',w:426}]}/>
    </ArtifactWindow>
    <Caption y={476}>缺依赖就如实传阻塞；关闭输出连接不能当作取消已经生效</Caption>
  </>;
}
function Membership() {
  return <>
    <Heading title="同一个成员，属于团队、参与任务和有权验收是三件事" sub="专业能力与组织角色分开，团队也不随某次运行结束而消失"/>
    <ArtifactWindow x={48} y={112} w={704} h={298} title="依赖升级 / 责任账本" hue="yellow">
      <SlotTape x={70} y={164} cellH={35} cells={[{text:'成员',w:160,hue:'yellow'},{text:'团队关系',w:150},{text:'任务职责',w:190},{text:'接受权限',w:160,hue:'peach'}]}/>
      <SlotTape x={70} y={217} cellH={35} cells={[{text:'Coding Agent',w:160,hue:'lavender'},{text:'研发组成员',w:150},{text:'实现子任务',w:190},{text:'不能最终验收',w:160}]}/>
      <SlotTape x={70} y={270} cellH={35} cells={[{text:'测试 Agent',w:160,hue:'blue'},{text:'质量组成员',w:150},{text:'验证指定补丁',w:190},{text:'接受测试范围',w:160}]}/>
      <SlotTape x={70} y={323} cellH={35} cells={[{text:'用户负责人',w:160,hue:'sage'},{text:'团队业务角色',w:150},{text:'需求 / 决策',w:190},{text:'最终接受交付',w:160,hue:'sage'}]}/>

    </ArtifactWindow>
    <Caption y={451}>能查看任务不等于负责执行；管理组织不自动拥有业务验收权</Caption>
    <Caption y={478}>同一个 Agent 在不同团队可以担任不同角色，能力强不自动成为主管</Caption>
  </>;
}
function Supervisor() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'主管协调',value:'目标与依赖',tone:'yellow'},{label:'成员自主',value:'专业步骤',tone:'sage'},{label:'升级处理',value:'阻塞 / 冲突',tone:'peach'}]}/>
    <Caption y={104}>主管定交付边界；编码和测试各自使用自己的 Harness</Caption>
    <IsoCubeBlock x={0} y={0} originX={400} originY={199} unit={25} title="Leader" glyph="server" spec="范围 / 负责人 / 交付标准" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={165} originY={339} unit={25} title="编码" glyph="cpu" spec="选择文件与修改方法" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={635} originY={339} unit={25} title="测试" glyph="shield" spec="选择用例与验证方法" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(351,235),pt(205,317)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(449,235),pt(592,317)]} arrow/>
    <ArtifactWindow x={288} y={320} w={224} h={112} title="无需逐步请示" hue="paper">
      <Caption y={377}>任务清楚即可开展</Caption>
      <Caption y={408}>只把跨任务问题升级</Caption>
    </ArtifactWindow>
    <Caption y={477}>避免主管先做一遍再分派，也避免收到成果后再把全部工作重做一遍</Caption>
  </>;
}
function Topologies() {
  return <>
    <Heading title="对等缩短讨论路径，分层收拢完整交付" sub="组织描述决策和责任，成员直接交流不改变任务归属"/>
    <ArtifactWindow x={48} y={112} w={325} h={310} title="对等 · 先定分歧规则" hue="blue">
      <Card x={70} y={170} w={110} h={53} title="实现" hue="lavender"/>
      <Card x={240} y={170} w={110} h={53} title="验证" hue="sage"/>
      <Arrow points={[[180,196],[240,196]]}/>
      <Arrow points={[[295,227],[295,266],[210,266],[210,294]]}/>
      <Card x={100} y={298} w={220} h={57} title="约定共同产物整合者" sub="分歧交指定负责人决定" hue="yellow"/>
      <Caption x={210} y={397}>对等不等于人人能决定所有事</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={310} title="分层 · 专业组承担完整成果" hue="yellow">
      <Card x={488} y={165} w={200} h={50} title="总体负责人" hue="yellow"/>
      <Arrow points={[[535,219],[535,255],[505,255],[505,284]]}/>
    <Arrow points={[[640,219],[640,255],[665,255],[665,284]]}/>
      <Card x={447} y={288} w={135} h={66} title="研发小组" sub="交付补丁与说明" hue="lavender"/>
      <Card x={607} y={288} w={120} h={66} title="质量小组" sub="交付验证结论" hue="sage"/>
      <Caption x={587} y={397}>多一层就多一次信息损耗与延迟</Caption>

    </ArtifactWindow>
    <Caption y={476}>上下文高度耦合、必须串行的工作，留给单 Agent 往往更划算</Caption>
  </>;
}
function TaskModel() {
  return <>
    <Heading title="同一依赖升级任务，失败重跑不该把目标也重建" sub="Task 持有工作约定，每次 Task Run 保留实际执行记录"/>
    <ArtifactWindow x={48} y={112} w={704} h={126} title="根 Task / 升级依赖并交付可验证补丁" hue="yellow">
      <SlotTape x={70} y={163} cells={[{text:'目标 / 范围',w:165,hue:'yellow'},{text:'负责人 / 约束',w:165},{text:'依赖 / 交付物',w:165},{text:'验收条件',w:165,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={318} w={325} h={119} title="验证 Task · Run 1" hue="peach">
      <Caption x={210} y={376}>执行者 A / Session A</Caption>
      <Caption x={210} y={414}>环境缺依赖，记录阻塞和结束原因</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={318} w={325} h={119} title="同一验证 Task · Run 2" hue="sage">
      <Caption x={587} y={376}>补齐环境，必要时重新分派</Caption>
      <Caption x={587} y={414}>新执行记录引用原任务和当前输入</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,242],[210,318]]}/>
    <Arrow points={[[587,242],[587,318]]}/>
    <Caption y={477}>只把独立责任、可独立交付或明确依赖拆成子任务，不把每次工具调用任务化</Caption>
  </>;
}
function DependencySchedule() {
  return <>
    <Heading title="编码和测试能同时准备，但测试不能验证未来补丁" sub="调度判断看依赖与有效版本，不看计划节点创建先后"/>
    <ArtifactWindow x={48} y={112} w={325} h={122} title="实现子任务" hue="lavender">
      <Caption x={210} y={173}>定位修改范围并生成代码差异</Caption><Card x={70} y={190} w={280} h={30} title="产物 patch@v1" hue="sage"/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={122} title="测试准备 · 可并行" hue="blue">
      <Caption x={210} y={377}>安装依赖、构建用例和数据</Caption><Card x={70} y={394} w={280} h={30} title="准备就绪，尚未给出验证结论" hue="yellow"/>

    </ArtifactWindow>
    <ArtifactWindow x={465} y={205} w={285} h={139} title="完整验证 · 两项都满足" hue="sage">
      <SlotTape x={487} y={255} cellH={35} cells={[{text:'patch@v1',w:120,hue:'lavender'},{text:'环境就绪',w:120,hue:'blue'}]}/>
      <Caption x={607} y={322}>报告绑定同一补丁版本</Caption>

    </ArtifactWindow>
    <Arrow points={[[373,174],[420,174],[420,250],[465,250]]}/>
    <Arrow points={[[373,377],[420,377],[420,310],[465,310]]}/>
    <Caption y={477}>共同约束引用父任务，局部任务只补责任与交付条件；通知到达后仍查当前状态</Caption>
  </>;
}
function Rework({paused}:{paused:boolean}) {
  return <>
    <Heading title="失败返回指定补丁，返工生成新版本，而非抹掉旧结论" sub="同一根 Task 保留过程；需求变化、环境重试和代码返工分别记录"/>
    <ArtifactWindow x={48} y={112} w={250} h={126} title="patch@v1 / 验证结果" hue="peach">
      <Caption x={173} y={171}>失败用例 + 输入版本 + 修订要求</Caption>
      <VerdictBadge x={70} y={205} ok={false} text="V1 未通过"/>

    </ArtifactWindow>
    <ArtifactWindow x={500} y={112} w={250} h={126} title="实现者修订" hue="lavender">
      <Caption x={625} y={171}>保留 V1，生成 patch@v2</Caption>
      <Caption x={625} y={214}>V1 仍可追溯，不再代表当前版本</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={500} y={329} w={250} h={102} title="重新验证 V2" hue="sage">
      <Caption x={625} y={390}>test@v2 明确引用 patch@v2</Caption>
    </ArtifactWindow>
    <Arrow points={[[298,175],[500,175]]}/>
    <Arrow points={[[625,242],[625,329]]}/>
    <Arrow points={[[500,382],[422,382],[422,275],[173,275],[173,242]]} animated paused={paused}/>
    <ArtifactWindow x={48} y={329} w={300} h={102} title="团队停止边界" hue="yellow">
      <Caption x={198} y={385}>总时长 / 费用 / 委派深度</Caption>
      <Caption x={198} y={414}>派生任务数 / 重试 / 返工轮次</Caption>
    </ArtifactWindow>
    <Caption y={476}>达到阈值就停新委派和自动返工，保留有效成果、阻塞与剩余预算等人决策</Caption>
  </>;
}
function ResultAcceptance() {
  return <>
    <Heading title="成员的“做完”，必须经过同版本接受与用户验收" sub="不固定增设聚合 Agent；只有真正需要整合或解决冲突时才增加阶段"/>
    <ArtifactWindow x={48} y={112} w={704} h={125} title="同一当前版本的交付包" hue="sage">
      <SlotTape x={70} y={165} cells={[{text:'patch@v2',w:220,hue:'lavender'},{text:'test@v2',w:220,hue:'blue'},{text:'修改说明 / 限制',w:220,hue:'yellow'}]}/>

    </ArtifactWindow>
    <StepBadge x={128} y={282} num={1}/>
    <StepBadge x={400} y={282} num={2}/>
    <StepBadge x={672} y={282} num={3}/>
    <Card x={48} y={316} w={160} h={82} title="内部接受" sub="有权者确认可供下游使用" hue="yellow"/>
    <Card x={320} y={316} w={160} h={82} title="用户取得并验收" sub="符合目标则确认接受" hue="sage"/>
    <Card x={592} y={316} w={160} h={82} title="归档完结" sub="固定版本、证据和责任" hue="blue"/>
    <Arrow points={[[208,357],[320,357]]}/>
    <Arrow points={[[480,357],[592,357]]}/>
    <Caption y={449}>团队执行结束可记“已完成”；验收不通过仍沿原 Task 与产物关系修订</Caption>
    <Caption y={478}>候选报告先关联成功条件，才能成为支持具体判断的 Evidence</Caption>
  </>;
}
function SharedSources() {
  return <>
    <Heading title="共同事实只有一套，编码和测试却不必看同一个窗口" sub="Context 按成员、任务、权限和当前阶段选择，保留独立判断"/>
    <ArtifactWindow x={48} y={112} w={704} h={109} title="共同来源" hue="yellow">
      <SlotTape x={70} y={163} cells={[{text:'父任务目标 / 约束',w:220,hue:'yellow'},{text:'Task 当前状态',w:220,hue:'blue'},{text:'patch@v2 / 确认事实',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={306} w={325} h={132} title="编码成员 Context" hue="lavender">
      <SlotTape x={70} y={359} cells={[{text:'相关代码',w:140,hue:'lavender'},{text:'失败用例',w:140,hue:'peach'}]}/>
      <Caption x={210} y={418}>不装入测试者全部探索过程</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={306} w={325} h={132} title="测试成员 Context" hue="blue">
      <SlotTape x={447} y={359} cells={[{text:'固定补丁',w:140,hue:'sage'},{text:'验证范围',w:140,hue:'blue'}]}/>
      <Caption x={587} y={418}>不把实现者未证实判断当事实</Caption>

    </ArtifactWindow>
    <Arrow points={[[210,225],[210,306]]}/>
    <Arrow points={[[587,225],[587,306]]}/>
    <Caption y={477}>共享不足导致重复探索，共享过量增加噪声并扩散错误；取最小充分集合</Caption>
  </>;
}
function InformationObjects() {
  return <>
    <Heading title="进度、文件、经验和运行条件，不能都塞进 Workspace" sub="各对象保持自己的生命周期，当前 Context 只读取需要的部分"/>
    <ArtifactWindow x={48} y={112} w={704} h={314} title="依赖升级的信息归属" hue="blue">
      <SlotTape x={70} y={163} cellH={35} cells={[{text:'Task State',w:150,hue:'yellow'},{text:'负责人、依赖、返工、验收状态',w:510}]}/>
      <SlotTape x={70} y={216} cellH={35} cells={[{text:'Artifact',w:150,hue:'sage'},{text:'patch@v2 / test@v2 稳定交付引用',w:510}]}/>
      <SlotTape x={70} y={269} cellH={35} cells={[{text:'Memory',w:150,hue:'lavender'},{text:'已验证方法 + 来源 + 适用范围 + 失效规则',w:510}]}/>
      <SlotTape x={70} y={322} cellH={35} cells={[{text:'Workspace',w:150,hue:'blue'},{text:'工作文件、分支和快照，按策略保留',w:510}]}/>
      <SlotTape x={70} y={375} cellH={30} cells={[{text:'Environment',w:150,hue:'peach'},{text:'本次计算、网络、文件和凭证映射边界',w:510}]}/>

    </ArtifactWindow>
    <Caption y={476}>消息只提示变化；下游重新读取当前任务事实与正式产物，而非只读摘要</Caption>
  </>;
}
function Handoff() {
  return <>
    <Heading title="交接补丁给测试者，要给继续工作的接点" sub="传目标、已知事实、待处理和可用引用，不把完整搜索历史当交付"/>
    <ArtifactWindow x={48} y={112} w={704} h={306} title="Handoff / 实现 → 测试" hue="sage">
      <SlotTape x={70} y={164} cells={[{text:'目标',w:110,hue:'yellow'},{text:'验证升级后依赖的兼容与安全范围',w:550}]}/>
      <SlotTape x={70} y={222} cells={[{text:'确认事实',w:110,hue:'sage'},{text:'补丁已生成；已完成必要实现检查',w:550}]}/>
      <SlotTape x={70} y={280} cells={[{text:'待处理',w:110,hue:'peach'},{text:'完整验证尚未完成，列明依赖与约束',w:550}]}/>
      <SlotTape x={70} y={338} cells={[{text:'引用',w:110,hue:'blue'},{text:'父 Task / 当前 patch@v2 / 可访问测试数据',w:550}]}/>

    </ArtifactWindow>
    <Caption y={449}>接收者能核对来源、适用范围和当前版本，才有条件继续执行</Caption>
    <Caption y={478}>复用经验经过结果或人验证后入记忆；保留维护者、更新时间和淘汰条件</Caption>
  </>;
}
function ProtocolMapping() {
  return <>
    <Heading title="同名 Task 不等于同一权威：协议对象要映射业务责任" sub="A2A 用于成员交接，MCP 连接工具，内部事件提示状态变化"/>
    <ArtifactWindow x={48} y={112} w={325} h={312} title="A2A 协议侧" hue="blue">
      <SlotTape x={70} y={166} cellH={35} cells={[{text:'Task / contextId',w:140,hue:'blue'},{text:'Message / Artifact',w:140}]}/>
      <Card x={70} y={251} w={280} h={61} title="Agent Card 描述能力" sub="签名、信任来源和授权仍需核验" hue="yellow"/>
      <Caption x={210} y={378}>Streaming / 查询 / Push 按能力组合</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={312} title="业务适配侧" hue="sage">
      <SlotTape x={447} y={166} cellH={35} cells={[{text:'业务 Task / Run',w:140,hue:'yellow'},{text:'Session / 产物',w:140,hue:'sage'}]}/>
      <Card x={447} y={251} w={280} h={61} title="保留映射、来源与权限" sub="业务定义目标、状态和验收" hue="sage"/>
      <Caption x={587} y={378}>MCP Tasks 扩展也需单独映射</Caption>

    </ArtifactWindow>
    <Arrow points={[[373,184],[425,184]]}/>
    <Caption y={476}>流式占用当前连接；协议完成也不直接取代成果接受和最终业务验收</Caption>
  </>;
}
function HybridRouting() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'语义建议',value:'代码验证',tone:'accent'},{label:'候选校验',value:'权限 + 可用性',tone:'yellow'},{label:'最终分派',value:'获准成员',tone:'sage'}]}/>
    <Caption y={103}>“擅长测试”只进入候选列表，不能越过团队、数据和成本策略</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={230} unit={25} title="模型建议" glyph="model" spec="任务内容 / 能力描述"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={230} unit={25} title="策略闸门" glyph="shield" spec="身份 / 数据 / 负载" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={230} unit={25} title="执行成员" glyph="server" spec="接单后查 Task State" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,252),pt(358,252)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(463,252),pt(601,252)]} arrow/>
    <ArtifactWindow x={48} y={351} w={704} h={97} title="消息平面" hue="paper">
      <SlotTape x={70} y={400} cellH={30} cells={[{text:'直接 Handoff',w:220,hue:'blue'},{text:'按角色订阅讨论',w:220,hue:'yellow'},{text:'发布状态事件',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <Caption y={477}>普通队列不是任务账本；事件重建需完整记录、顺序、保留和版本契约</Caption>
  </>;
}
function IdentityChain() {
  return <>
    <Heading title="审计要找出谁发起、谁代办、哪次执行用了什么范围" sub="主体标识责任，委托表达授权，临时凭证只是访问证明"/>
    <ArtifactWindow x={48} y={112} w={704} h={114} title="责任链 / 每次 Task Run 都关联" hue="yellow">
      <SlotTape x={70} y={165} cells={[{text:'人员 / 服务发起人',w:220,hue:'blue'},{text:'稳定 Agent 主体',w:220,hue:'lavender'},{text:'实际执行工作负载',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={304} w={325} h={134} title="委托记录" hue="peach">
      <Caption x={210} y={361}>授权方 → 受托方 / 目的 / 范围</Caption>
      <Caption x={210} y={411}>审批证据与到期时间</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={304} w={325} h={134} title="临时访问凭证" hue="sage">
      <Caption x={587} y={361}>限定资源、动作和时段</Caption>
      <Caption x={587} y={411}>审计保留标识或指纹，不写秘密</Caption>

    </ArtifactWindow>
    <Arrow points={[[210,230],[210,304]]}/>
    <Arrow points={[[587,230],[587,304]]}/>
    <Caption y={477}>认证或授权失败直接拒绝，不降级使用平台默认账号或用户长期密钥</Caption>
  </>;
}
function InboundOutbound() {
  return <>
    <Heading title="能发起依赖升级，不代表能借 Agent 读取全部生产数据" sub="入站与出站独立校验，委派不扩大任何一方的权限"/>
    <ArtifactWindow x={48} y={112} w={325} h={295} title="入站：谁能调用 Agent" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'调用主体',w:140,hue:'blue'},{text:'获准任务类型',w:140}]}/>
      <Caption x={210} y={267}>环境、频率、有效期和高风险确认</Caption>
      <VerdictBadge x={70} y={346} ok text="允许发起当前 Task"/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={295} title="出站：本次具体资源访问" hue="peach">
      <SlotTape x={447} y={165} cells={[{text:'任务委托',w:140,hue:'yellow'},{text:'资源 / 动作',w:140,hue:'peach'}]}/>
      <Caption x={587} y={267}>人员 ∩ 团队 ∩ Agent ∩ 资源 ∩ 委托</Caption>
      <VerdictBadge x={447} y={346} ok={false} text="显式拒绝优先，不能借权"/>

    </ArtifactWindow>
    <Arrow points={[[373,229],[425,229]]}/>
    <Caption y={449}>运行保存策略版本与历史决策；撤权或风险变化可中止仍在运行的任务</Caption>
    <Caption y={478}>任务目的或授权范围改变时重新校验，必要时审批并重新签发短期凭证</Caption>
  </>;
}
function TeamTracing() {
  return <>
    <Heading title="根任务跨多次运行，追踪保留每段真实因果" sub="不要把持续数天的任务强塞进一条 Trace；跨段用业务标识和 Links 关联"/>
    <ArtifactWindow x={48} y={112} w={704} h={100} title="稳定关联" hue="yellow">
      <SlotTape x={70} y={162} cellH={32} cells={[{text:'teamId / taskId',w:220,hue:'yellow'},{text:'taskRunId / sessionId',w:220,hue:'blue'},{text:'Agent 版本 / Artifact',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={299} w={325} h={139} title="Trace A · 首次实现" hue="lavender">
      <SlotTape x={70} y={351} cellH={34} cells={[{text:'实现 Span',w:140,hue:'lavender'},{text:'模型 / 工具子 Span',w:140}]}/>
      <Caption x={210} y={414}>产物 patch@v2 成为下游输入</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={299} w={325} h={139} title="Trace B · 恢复后验证" hue="blue">
      <SlotTape x={447} y={351} cellH={34} cells={[{text:'验证运行',w:140,hue:'blue'},{text:'Links → 先前执行',w:140,hue:'yellow'}]}/>
      <Caption x={587} y={414}>合并多来源不强造单一父子关系</Caption>

    </ArtifactWindow>
    <Arrow points={[[210,216],[210,299]]}/>
    <Arrow points={[[587,216],[587,299]]}/>
    <Caption y={477}>记录交接、阻塞、返工和成本；评估另存方法版本，敏感内容脱敏、分权、限期</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch11-overview':[{label:'共同交付痛点与异构协作六个可点击入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch11-access':[
    {label:'按代码插件远端 API 控制范围接入不同 Harness',render:()=> <AccessPaths/>},
    {label:'个人工作区资源权限可用性与跨机交付边界',render:()=> <LocalBoundary/>},
    {label:'指定成员连续交互状态控制与产物读取的交接验收',render:()=> <AcceptanceProbe/>},
  ],
  'llm-ch11-organization':[
    {label:'团队成员身份与任务参与执行审核业务验收分别记录',render:()=> <Membership/>},
    {label:'主管集中协调与成员局部自主执行的责任结构',canvas:'iso',render:()=> <Supervisor/>},
    {label:'对等直接协商与专业小组分层交付的内部结构对照',render:()=> <Topologies/>},
  ],
  'llm-ch11-task':[
    {label:'同一 Task 跨多个 Task Run 与 Session 的任务身份模型',render:()=> <TaskModel/>},
    {label:'编码测试并行准备与固定补丁输入的依赖调度',render:()=> <DependencySchedule/>},
    {label:'V1 失败反馈到 V2 修订验证与团队返工停止边界',render:paused=><Rework paused={paused}/>},
    {label:'提交内部接受团队完成用户验收归档的分层语义',render:()=> <ResultAcceptance/>},
  ],
  'llm-ch11-information':[
    {label:'同一共享来源按成员角色任务权限阶段编译局部上下文',render:()=> <SharedSources/>},
    {label:'Context Memory Task State Artifact Workspace Environment 职责边界',render:()=> <InformationObjects/>},
    {label:'目标事实待处理引用四类交接信息与经验证团队记忆',render:()=> <Handoff/>},
  ],
  'llm-ch11-protocol':[
    {label:'A2A 协议对象与业务任务会话产物显式映射',render:()=> <ProtocolMapping/>},
    {label:'语义能力候选与确定性策略约束的混合路由',canvas:'iso',render:()=> <HybridRouting/>},
  ],
  'llm-ch11-governance':[
    {label:'人员 Agent 执行主体与委托授权临时凭证责任链',render:()=> <IdentityChain/>},
    {label:'Agent 入站出站分别校验与多策略权限交集',render:()=> <InboundOutbound/>},
    {label:'根任务关联多次运行跨 Trace 因果和结果接受的协作观测',render:()=> <TeamTracing/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch11"><style>{`.golden-ch11 path[marker-end]{filter:none}.golden-ch11 text[font-size="10.5"],.golden-ch11 text[font-size="10.8"],.golden-ch11 text[font-size="11"],.golden-ch11 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
