import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-11.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/run/',source];
export const lessons:Lesson[]=[
  {id:'ch11-overview',title:'本章导读',scene:'llm-ch11-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'Agent各自干完了，为什么整体任务还没交付？',anchor:'异构接入',lead:'团队要组织共同目标、责任、依赖与结果接受。',points:[
      {label:'接入组织',text:'保留成员执行方式，明确团队与任务责任'},
      {label:'持续协作',text:'按依赖调度，版本一致的成果共同覆盖目标'},
      {label:'边界治理',text:'最小共享、协议映射、授权与跨运行观测'},
    ],takeaway:'专业分工与并行收益必须覆盖沟通、合并和运行成本。'},
  ]},
  {id:'ch11-access',title:'11.1 异构成员接入',scene:'llm-ch11-access',sourceUrl:source,steps:[
    {title:'接入已有Agent，不必重写它的执行内核',anchor:'本地成员',lead:'按可控制接口选择SDK、插件或外部适配程序。',points:[
      {label:'可改代码',text:'保留框架逻辑，加入任务与成果接口'},
      {label:'可控启动',text:'插件装配协作能力，适配器管理进程与状态映射'},
      {label:'仅远端API',text:'记录远端任务号，按实际能力查询和控制'},
    ],takeaway:'有流式文本不等于有任务查询、取消或恢复能力。'},
    {title:'本地工作区接入，不等于共享个人全部权限',anchor:'交接验证',lead:'接入指定实例和项目资源，个人配置需明确选择。',points:[
      {label:'资源边界',text:'默认目录不是沙箱，文件和网络限制需真正实施'},
      {label:'可用性',text:'休眠、断网和登录失效需如实反馈状态'},
      {label:'交付通道',text:'本地绝对路径不可跨机读取，提交可访问引用'},
    ],takeaway:'本地执行仍可能调用远端模型或上传成果，需核对实际数据流。'},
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
    {title:'Task保持目标，Task Run记录某次执行',anchor:'依赖调度',lead:'重试、恢复或改派可以产生新Run，不必重建任务。',points:[
      {label:'Task',text:'持有目标、责任、范围、依赖与验收标准'},
      {label:'Task Run',text:'记录执行者、输入输出、起止与结束原因'},
      {label:'Session',text:'成员交互上下文，和任务或Run不要求一一对应'},
    ],takeaway:'只为独立交付、不同责任或明确依赖拆子任务，不逐次拆工具调用。'},
    {title:'测试可先准备，完整验证必须等到指定补丁',anchor:'返工边界',lead:'依赖和有效产物决定何时开始，不是计划创建顺序。',points:[
      {label:'并行准备',text:'编码定位修改时，测试可准备环境与用例'},
      {label:'启动门禁',text:'补丁可用后才对该版本运行完整验证'},
      {label:'分派',text:'兼顾能力、权限与负载，通知后仍以状态为准'},
    ],takeaway:'子任务引用父任务共同约束，避免复制多份目标后产生漂移。'},
    {title:'失败报告要回到具体版本，返工必须有团队上限',anchor:'交付验收',lead:'保留旧产物与失败证据，新版本重新验证。',animated:true,points:[
      {label:'版本反馈',text:'失败用例与补丁V1关联，修订产物生成V2'},
      {label:'阻塞恢复',text:'补齐环境后同一Task开新Run，必要时保留记录改派'},
      {label:'团队停止',text:'时间费用、委派深度、任务数和返工轮次共同约束'},
    ],takeaway:'到阈值停新委派和自动返工，交代阻塞与剩余预算后待决。'},
    {title:'成员提交、内部接受、用户验收和归档，分层推进',anchor:'最小共享',lead:'局部结果可用不等于业务接受，完成仍需交付验收。',points:[
      {label:'候选成果',text:'成员提交产物，需关联验收条件才成为证据'},
      {label:'内部接受',text:'授权审核者确认同一有效版本、检查齐备'},
      {label:'最终完结',text:'用户取得成果并确认接受后归档，未通过沿原任务修订'},
    ],takeaway:'本章“已完成”是团队执行结束，用户验收与归档仍在其后。'},
  ]},
  {id:'ch11-information',title:'11.4 信息共享与交接',scene:'llm-ch11-information',sourceUrl:source,steps:[
    {title:'共享来源，不共享一个无限增长的上下文窗口',anchor:'对象边界',lead:'每个成员按角色、任务、权限和阶段形成局部视图。',points:[
      {label:'共同来源',text:'目标、任务状态、已确认事实与正式产物'},
      {label:'局部视图',text:'研究、实现、测试只取当前决策必需信息'},
      {label:'独立判断',text:'不全量共享探索过程与未经验证的中间推理'},
    ],takeaway:'共享过少易重复，过多增加噪声并传播局部错误。'},
    {title:'当前进度、长期经验、工作文件与运行环境各有归属',anchor:'交接内容',lead:'Task State记录过程，Artifact保存正式成果。',points:[
      {label:'上下文记忆',text:'Context服务当前判断，Memory存经验证的跨任务经验'},
      {label:'事实成果',text:'状态保留责任依赖验收，产物稳定引用可交付内容'},
      {label:'工作条件',text:'工作区供操作文件，环境约束计算网络与凭证'},
    ],takeaway:'消息通知发生变化，接收方再读取当前状态和产物本身。'},
    {title:'好的交接让接收者继续工作，而不是重新猜进度',anchor:'通信映射',lead:'交接目标、已知事实、待处理事项与可用引用。',points:[
      {label:'目标事实',text:'说明范围、交付要求和已经确认的结果'},
      {label:'待处理',text:'列出未解问题、依赖与关键约束'},
      {label:'稳定引用',text:'引用Task、数据和产物，保留来源和适用范围'},
    ],takeaway:'有效方法与决策背景经验证后才进团队记忆，保留维护者和失效规则。'},
  ]},
  {id:'ch11-protocol',title:'11.5 协议与混合路由',scene:'llm-ch11-protocol',sourceUrl:source,steps:[
    {title:'协议Task与业务Task同名，也需要显式映射',anchor:'能力路由',lead:'A2A管Agent协作，MCP接外部能力，消息传播事件。',points:[
      {label:'A2A对象',text:'能力卡、任务、消息、产物与上下文标识各有语义'},
      {label:'适配',text:'协议标识映射业务任务、会话、产物与来源权限'},
      {label:'更新',text:'流式占连接，轮询和推送按已验证能力组合'},
    ],takeaway:'MCP可选Tasks需双方支持，句柄不自动等于业务任务或A2A任务。'},
    {title:'模型建议谁适合，确定性策略决定谁可以接',anchor:'身份授权',lead:'语义筛候选，身份、权限、负载、数据和成本再约束。',points:[
      {label:'发现',text:'能力描述只提供候选，不自动建立信任'},
      {label:'约束',text:'核团队边界、可用性、数据范围与安全策略'},
      {label:'通信',text:'直接交接、共享讨论、事件订阅按需组合'},
    ],takeaway:'普通消息队列不是任务账本；权威事件重建需完整顺序保留契约。'},
  ]},
  {id:'ch11-governance',title:'11.6 授权与协作观测',scene:'llm-ch11-governance',sourceUrl:source,steps:[
    {title:'谁在行动、为何能代办、用什么证明，需要分开',anchor:'出入权限',lead:'主体、委托和凭证分别标识责任、范围和证明载体。',points:[
      {label:'主体',text:'人员服务发起，Agent稳定身份，执行实例实际访问'},
      {label:'委托',text:'记录授权方、受托方、目的、范围、审批和到期'},
      {label:'凭证',text:'临时签发必要资源动作范围，审计只存标识或指纹'},
    ],takeaway:'凭证不是身份，委托不是身份；失败不能降级为共享默认账号。'},
    {title:'能调用Agent，不代表Agent能动用调用者所有资源',anchor:'跨运行追踪',lead:'入站与出站独立校验，实际权限取各策略交集。',points:[
      {label:'入站',text:'校验谁可调用、任务类型、环境、频率和有效期'},
      {label:'出站',text:'每次外部访问按任务委托和资源策略重新判断'},
      {label:'交接',text:'仅传双方允许的最小范围，显式拒绝优先'},
    ],takeaway:'高风险按风险模型审批；策略变化保留历史，可按风险中止运行。'},
    {title:'长任务跨多条Trace，靠任务身份把真实因果接起来',anchor:'回看团队',lead:'团队观测解释责任交接、阻塞、返工与结果接受。',points:[
      {label:'关联',text:'根任务关联各次运行、成员、会话、产物与追踪'},
      {label:'因果',text:'连续上下文用父子Span，跨Trace或汇合用Links'},
      {label:'评估',text:'质量、交接和策略效果另存方法版本时间，不混作事实'},
    ],takeaway:'观测需脱敏分权保留；监控协调成本与整体交付，不能只数成员。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="写代码、测试、安全都说做完了，谁来交付？" sub="把多个Agent接通只是起点：共同目标需要责任、依赖与结果接受"/>
    <DiagramZone x={45} y={105} w={710} h={96} title="团队编排的价值：连接独立能力，但不包办成员执行细节" hue="paper">
      <Card x={65} y={130} w={220} h={49} title="独立Harness与运行环境" sub="保留专业能力与执行边界" hue="blue"/>
      <Arrow points={[[285,154],[515,154]]} label="目标与产物可追踪"/>
      <Card x={515} y={130} w={220} h={49} title="可验收的共同交付" sub="协作收益覆盖协调成本" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={230} w={325} h={58} title="云上业务Agent怎样接到本地开发助手？" sub="11.1 异构接入与交接验收" hue="blue" onClick={jump('ch11-access')}/>
    <Card x={425} y={230} w={325} h={58} title="谁当主管，谁有权决定和接受结果？" sub="11.2 组织拓扑与任务责任" hue="yellow" onClick={jump('ch11-organization')}/>
    <Card x={50} y={320} w={325} h={58} title="并行、返工、改派，怎样避免做乱版本？" sub="11.3 任务状态与结果接受" hue="sage" onClick={jump('ch11-task')}/>
    <Card x={425} y={320} w={325} h={58} title="需要共享什么，又该保留哪些独立空间？" sub="11.4 最小充分信息与交接" hue="lavender" onClick={jump('ch11-information')}/>
    <Card x={50} y={410} w={325} h={58} title="协议接通了，为何还不能认定协作成功？" sub="11.5 协议映射与混合路由" hue="blue" onClick={jump('ch11-protocol')}/>
    <Card x={425} y={410} w={325} h={58} title="交接后能动谁的数据，失败从哪段追？" sub="11.6 身份、授权与协作观测" hue="peach" onClick={jump('ch11-governance')}/>
  </>;
}

function AccessPaths() {
  return <>
    <Heading title="同一团队可以接入三种接口控制范围" sub="构建方式与运行位置是两条轴：框架Agent也能在个人电脑，Coding Agent也能在云上"/>
    <DiagramZone x={45} y={120} w={210} h={294} title="能改应用代码" hue="blue">
      <Card x={65} y={162} w={170} h={68} title="协作SDK / 任务接口" sub="收任务、报阻塞、交成果" hue="blue"/>
      <Arrow points={[[150,230],[150,309]]}/>
      <Card x={65} y={309} w={170} h={66} title="原有Harness" sub="模型工具业务流程沿用"/>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={294} title="可装插件或控启动" hue="yellow">
      <Card x={315} y={162} w={170} h={68} title="插件 + 运行适配器" sub="装配指令、Skill与工具" hue="yellow"/>
      <Arrow points={[[400,230],[400,309]]}/>
      <Card x={315} y={309} w={170} h={66} title="原生Coding Agent" sub="会话映射、状态转换"/>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={294} title="只能调用远端API" hue="sage">
      <Card x={565} y={162} w={170} h={68} title="外部适配程序" sub="记录远端任务编号" hue="sage"/>
      <Arrow points={[[650,230],[650,309]]}/>
      <Card x={565} y={309} w={170} h={66} title="远端托管执行" sub="运行维护归服务提供方"/>
    </DiagramZone>
    <Caption y={470}>实际支持什么就声明什么：流式文本不等于任务查询，断连接不等于取消成功</Caption>
  </>;
}

function LocalBoundary() {
  return <>
    <Heading title="个人工作区接入：指定实例，明确资源，交付可读引用" sub="本地运行并不代表没有外部数据传输，也不保证原来打开的会话能接续"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="个人机器与指定项目" hue="blue">
      <Card x={65} y={155} w={290} h={63} title="已准备依赖与测试环境" sub="只选择任务所需项目和配置" hue="blue"/>
      <Card x={65} y={280} w={290} h={63} title="本地适配程序" sub="报告连接、登录与执行状态" hue="yellow"/>
      <Arrow points={[[210,218],[210,280]]}/>
      <Caption x={210} y={393}>休眠或断网可能导致成员不可用</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="需要真正成立的边界" hue="paper">
      <Tiny x={590} y={169} w={280} label="目录参数不是文件与网络隔离"/>
      <Tiny x={590} y={232} w={280} label="个人工具与账号不可自动继承"/>
      <Tiny x={590} y={295} w={280} label="选择上传成果，不同步整个目录"/>
      <Tiny x={590} y={358} w={280} label="接收方可访问产物，不能只回本地路径"/>
    </DiagramZone>
    <Caption y={470}>远端模型、工具与文件交付均可能发出数据，按实际接口和内容核对</Caption>
  </>;
}

function AcceptanceProbe() {
  return <>
    <Heading title="用一次小范围依赖修复，验证协作链路每一段" sub="请求已发出、Agent已执行、接收方已拿到产物，分别是不同证据"/>
    <StepBadge x={145} y={110} num={1}/><StepBadge x={400} y={110} num={2}/><StepBadge x={655} y={110} num={3}/>
    <Card x={55} y={141} w={180} h={70} title="到达指定成员" sub="输入、身份、工作目录正确" hue="blue"/>
    <Card x={310} y={141} w={180} h={70} title="连续交互与状态" sub="对应会话，等待原因可知" hue="yellow"/>
    <Card x={565} y={141} w={180} h={70} title="接收方读取产物" sub="补丁与报告归属同一任务" hue="sage"/>
    <Arrow points={[[235,176],[310,176]]}/><Arrow points={[[490,176],[565,176]]}/>
    <DiagramZone x={65} y={308} w={670} h={114} title="对声明支持的控制能力逐项实测" hue="paper">
      <Tiny x={210} y={355} w={220} label="取消：后台命令是否真停止？"/>
      <Tiny x={590} y={355} w={220} label="恢复：回到正确任务和会话？"/>
      <Caption y={401}>缺少依赖时，阻塞要能返回团队，而不是伪装执行成功</Caption>
    </DiagramZone>
    <Caption y={474}>这是接入验证；补丁能否修复漏洞，仍需后续任务验收</Caption>
  </>;
}

function Membership() {
  return <>
    <Heading title="成员身份稳定，任务责任随具体工作确定" sub="团队不会随一次Agent执行结束解散，专业能力与组织角色也不是一回事"/>
    <DiagramZone x={45} y={115} w={710} h={115} title="组织关系：Team与成员" hue="blue">
      <Card x={65} y={149} w={200} h={57} title="代码专家" sub="在团队A负责执行" hue="blue"/>
      <Card x={300} y={149} w={200} h={57} title="同一个代码专家" sub="在团队B可负责协调" hue="yellow"/>
      <Card x={535} y={149} w={200} h={57} title="人类成员" sub="澄清需求、专业判断与验收" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={45} y={321} w={710} h={113} title="同一任务上的不同关系" hue="paper">
      <Tiny x={145} y={368} w={155} label="可查看或参与"/><Tiny x={315} y={368} w={155} label="负责执行交付"/>
      <Tiny x={485} y={368} w={155} label="有权内部审核"/><Tiny x={655} y={368} w={155} label="负责业务验收"/>
      <Caption y={412}>这些关系分别记录，加入团队和组织管理权都不自动获得全部任务权力</Caption>
    </DiagramZone>
    <Caption y={472}>角色要说明可自主决定什么、交付什么、何时寻求协调，不能只写一个称呼</Caption>
  </>;
}

function Supervisor() {
  return <>
    <Heading title="主管协调目标和依赖，成员自主执行专业工作" sub="任务边界清楚就可以开工，不必让主管先解完题再分派"/>
    <Card x={275} y={110} w={250} h={70} title="主管成员" sub="全局目标 / 分工 / 跨任务冲突 / 汇总" hue="lavender"/>
    <Card x={55} y={320} w={190} h={76} title="实现成员" sub="自主定位与修改代码" hue="blue"/>
    <Card x={305} y={320} w={190} h={76} title="测试成员" sub="自主选择用例与环境" hue="yellow"/>
    <Card x={555} y={320} w={190} h={76} title="安全成员" sub="自主检查风险与漏洞" hue="sage"/>
    <Arrow points={[[320,180],[320,239],[150,239],[150,320]]}/>
    <Arrow points={[[400,180],[400,320]]}/><Arrow points={[[480,180],[480,239],[650,239],[650,320]]}/>
    <path d="M245 358H305M495 358H555" fill="none" stroke="#65596c" strokeWidth="2" strokeDasharray="5 5"/>
    <Caption y={447}>成员可以直接讨论专业问题，沟通路径不改变任务责任和决策权</Caption>
    <Caption y={480}>主管重点处理阻塞、冲突、资源不足与高风险，不逐次审批所有局部动作</Caption>
  </>;
}

function Topologies() {
  return <>
    <Heading title="对等与分层解决不同协调问题，不是高低级别" sub="拓扑按专业分工、耦合和决策要求选择，不能按Agent数量自动加主管"/>
    <DiagramZone x={45} y={115} w={330} h={305} title="对等：缩短直接协商路径" hue="blue">
      <Card x={65} y={160} w={120} h={60} title="设计成员" hue="blue"/>
      <Card x={235} y={160} w={120} h={60} title="实现成员" hue="yellow"/>
      <Arrow points={[[185,190],[235,190]]}/>
      <Card x={130} y={291} w={160} h={60} title="共同产物负责人" sub="约定整合与分歧规则" hue="sage"/>
      <Arrow points={[[125,220],[125,260],[185,260],[185,291]]}/>
      <Arrow points={[[295,220],[295,260],[235,260],[235,291]]}/>
      <Caption x={210} y={393}>对等不等于每人决定权相同</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={305} title="分层：局部小组完整交付" hue="yellow">
      <Card x={510} y={151} w={160} h={53} title="总体负责人" hue="lavender"/>
      <Card x={445} y={290} w={130} h={62} title="实现小组" sub="独立完成局部交付" hue="blue"/>
      <Card x={605} y={290} w={130} h={62} title="验证小组" sub="明确小组间接口" hue="sage"/>
      <Arrow points={[[550,204],[550,250],[510,250],[510,290]]}/>
      <Arrow points={[[630,204],[630,250],[670,250],[670,290]]}/>
      <Caption x={590} y={393}>多一层，也多信息损耗与汇报延迟</Caption>
    </DiagramZone>
    <Caption y={472}>只有小组承担相对完整的交付责任时，增加层级才有实际收益</Caption>
  </>;
}

function TaskModel() {
  return <>
    <Heading title="任务、一次执行、会话：三个对象分别关联" sub="示例：依赖升级任务因为环境缺失暂停，补齐后由同一任务的新Run继续"/>
    <DiagramZone x={45} y={110} w={710} h={105} title="Task持续保存目标与责任" hue="blue">
      <text x={400} y={151} textAnchor="middle" fontSize="15" fontWeight="700">升级依赖，形成可验收补丁与测试结果</text>
      <text x={400} y={187} textAnchor="middle" fontSize="12">目标 / 范围 / 输入 / 负责人 / 依赖 / 成功标准</text>
    </DiagramZone>
    <Card x={60} y={294} w={295} h={75} title="Run 1：首次执行" sub="测试成员；缺依赖而阻塞；保留记录" hue="peach"/>
    <Card x={445} y={294} w={295} h={75} title="Run 2：补齐后继续" sub="新执行起止、输入输出与结束原因" hue="sage"/>
    <Arrow points={[[210,215],[210,294]]}/><Arrow points={[[590,215],[590,294]]}/>
    <Tiny x={210} y={432} w={290} label="Session A：成员交互上下文"/><Tiny x={590} y={432} w={290} label="Session B：按需要关联Run"/>
    <Caption y={480}>同一Task可跨多个Run与Session；一次消息发送成功不代表已经承接工作</Caption>
  </>;
}

function DependencySchedule() {
  return <>
    <Heading title="能并行准备，不代表能提前接受尚未产生的输入" sub="调度读取负责人、依赖与有效版本，延迟或重复通知不应重新触发已结束任务"/>
    <Card x={55} y={123} w={240} h={65} title="编码：定位并生成补丁" sub="交付Artifact V1" hue="blue"/>
    <Card x={505} y={123} w={240} h={65} title="测试：准备环境与用例" sub="可以与代码定位同时推进" hue="yellow"/>
    <DiagramZone x={245} y={287} w={310} h={132} title="完整验证启动条件" hue="sage">
      <Card x={265} y={327} w={270} h={64} title="补丁V1可用 + 环境已准备" sub="测试明确引用这个有效版本" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[175,188],[175,353],[245,353]]}/>
    <Arrow points={[[625,188],[625,353],[555,353]]}/>
    <Caption y={468}>Leader约定交付物、责任人、依赖和验收，不替执行者预先解决所有专业细节</Caption>
  </>;
}

function Rework({paused}:{paused:boolean}) {
  return <>
    <Heading title="返工连回原任务和产物版本，而不是另开一套记录" sub="需求改成V2时，明确可复用分析和必须返工部分，不能覆盖旧事实"/>
    <Card x={55} y={120} w={180} h={69} title="实现Task提交 V1" sub="代码补丁与修改说明" hue="blue"/>
    <Card x={310} y={120} w={180} h={69} title="验证Task发现失败" sub="用例、错误、输入版本V1" hue="peach"/>
    <Arrow points={[[235,155],[310,155]]}/>
    <Card x={565} y={120} w={180} h={69} title="记录修订要求" sub="关联回实现Task与V1" hue="yellow"/>
    <Arrow points={[[490,155],[565,155]]}/>
    <Card x={55} y={322} w={180} h={69} title="实现Task提交 V2" sub="旧版本与失败证据仍保留" hue="sage"/>
    <Arrow points={[[655,189],[655,253],[145,253],[145,322]]} animated paused={paused}/>
    <Card x={310} y={322} w={180} h={69} title="当前版本重新验证" sub="旧测试不为V2背书" hue="blue"/>
    <Arrow points={[[235,357],[310,357]]}/>
    <Tiny x={650} y={356} w={190} label="达到团队阈值 → 停新返工"/>
    <Caption y={466}>团队统一限制时间、费用、委派深度、派生数量、重试与返工，单成员上限不足以替代</Caption>
  </>;
}

function ResultAcceptance() {
  return <>
    <Heading title="候选产物先被接受，整体交付再由用户验收" sub="原文本章将“已完成”定义为团队执行阶段结束，验收与归档仍属于任务生命周期"/>
    <StepBadge x={135} y={111} num={1}/><StepBadge x={400} y={111} num={2}/><StepBadge x={665} y={111} num={3}/>
    <Card x={50} y={142} w={170} h={72} title="成员提交候选成果" sub="补丁 / 报告 / 修改说明" hue="blue"/>
    <Card x={315} y={142} w={170} h={72} title="授权者内部接受" sub="同版本、检查齐备、可供下游" hue="yellow"/>
    <Card x={580} y={142} w={170} h={72} title="团队完成并交付" sub="共同覆盖根Task目标" hue="sage"/>
    <Arrow points={[[220,178],[315,178]]}/><Arrow points={[[485,178],[580,178]]}/>
    <Card x={580} y={337} w={170} h={72} title="用户取得并验收" sub="接受后归档，任务完结" hue="peach"/>
    <Arrow points={[[665,214],[665,337]]}/>
    <Card x={315} y={337} w={170} h={72} title="未通过则继续修订" sub="沿用原任务与结果关系" hue="blue"/>
    <Arrow points={[[580,373],[485,373]]}/>
    <Caption x={165} y={362}>材料关联验收条件</Caption><Caption x={165} y={395}>才成为支撑判断的证据</Caption>
    <Caption y={473}>只有需要统一口径、解决冲突或综合判断时才额外整合，不固定增加一轮执行</Caption>
  </>;
}

function SharedSources() {
  return <>
    <Heading title="共享可信来源，让不同角色得到不同的当前视图" sub="不是所有成员共用一个不断增长的“大脑”"/>
    <DiagramZone x={45} y={110} w={710} h={103} title="共同来源：受权限控制的目标、约束、任务事实与产物" hue="paper">
      <Tiny x={145} y={164} w={160} label="目标与任务状态"/><Tiny x={400} y={164} w={190} label="已确认事实与依赖结果"/><Tiny x={655} y={164} w={160} label="稳定产物引用"/>
    </DiagramZone>
    <Card x={55} y={316} w={190} h={85} title="研究Context" sub="资料与范围，不加载全部代码过程" hue="blue"/>
    <Card x={305} y={316} w={190} h={85} title="实现Context" sub="计划与相关文件，保留独立判断" hue="yellow"/>
    <Card x={555} y={316} w={190} h={85} title="测试Context" sub="需求、固定补丁与验收规则" hue="sage"/>
    <Arrow points={[[150,213],[150,316]]}/><Arrow points={[[400,213],[400,316]]}/><Arrow points={[[650,213],[650,316]]}/>
    <Caption y={468}>按角色、任务、权限与阶段最小充分选择，避免重复探索，也避免噪声和错误扩散</Caption>
  </>;
}

function InformationObjects() {
  return <>
    <Heading title="六类对象各管一件事，Workspace不吞并全部团队信息" sub="消息告诉你发生了变化，状态与产物告诉你现在事实是什么"/>
    <DiagramZone x={45} y={112} w={710} h={130} title="决策所需信息" hue="paper">
      <Card x={65} y={149} w={200} h={65} title="Context" sub="当前成员此刻需要知道什么" hue="lavender"/>
      <Card x={300} y={149} w={200} h={65} title="Memory" sub="跨任务验证过的方法与经验" hue="blue"/>
      <Card x={535} y={149} w={200} h={65} title="Task State" sub="责任 / 依赖 / 进度 / 验收" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={45} y={320} w={710} h={130} title="实际成果与操作条件" hue="paper">
      <Card x={65} y={357} w={200} h={65} title="Artifact" sub="稳定引用的报告、代码和测试" hue="sage"/>
      <Card x={300} y={357} w={200} h={65} title="Workspace" sub="工作目录、文件、分支和快照" hue="blue"/>
      <Card x={535} y={357} w={200} h={65} title="Environment" sub="计算网络文件系统与凭证映射" hue="peach"/>
    </DiagramZone>
    <Caption y={486}>共享的是可引用事实载体，读取与修改仍受成员职责、任务和数据权限约束</Caption>
  </>;
}

function Handoff() {
  return <>
    <Heading title="交接包给继续工作的依据，不转发完整探索历史" sub="接收方知道目标、已完成部分、剩余缺口，并能打开对应产物"/>
    <Card x={55} y={120} w={195} h={65} title="实现成员" sub="补丁已形成，需测试接续" hue="blue"/>
    <Card x={550} y={120} w={195} h={65} title="测试成员" sub="按来源与适用范围继续工作" hue="sage"/>
    <Arrow points={[[250,152],[550,152]]} label="Handoff：传最小充分信息"/>
    <DiagramZone x={65} y={273} w={670} h={156} title="四类交接内容" hue="paper">
      <Card x={85} y={309} w={135} h={70} title="目标" sub="范围与交付要求" hue="blue"/>
      <Card x={250} y={309} w={135} h={70} title="已知事实" sub="确认与已完成工作" hue="yellow"/>
      <Card x={415} y={309} w={135} h={70} title="待处理" sub="未解问题与依赖" hue="peach"/>
      <Card x={580} y={309} w={135} h={70} title="可用引用" sub="Task / 数据 / 产物" hue="sage"/>
      <Caption y={411}>完整搜索记录与未验证中间判断，通常无需原样传递</Caption>
    </DiagramZone>
    <Caption y={477}>团队记忆另存验证过的方法、决策及背景，注明来源、维护范围和当前有效性</Caption>
  </>;
}

function ProtocolMapping() {
  return <>
    <Heading title="协议标识映射业务对象，名字一样不代表权威一样" sub="A2A负责自治Agent协作，MCP连接工具资源，内部消息传播平台事件"/>
    <DiagramZone x={45} y={110} w={330} h={310} title="A2A互操作对象" hue="blue">
      <Card x={65} y={150} w={290} h={54} title="Agent Card" sub="名称、能力、接口与交互元数据" hue="blue"/>
      <Card x={65} y={248} w={290} h={54} title="Task / Message / Artifact" sub="协议工作、一次通信与协议输出" hue="yellow"/>
      <Card x={65} y={346} w={290} h={54} title="contextId" sub="关联协议交互，不替代业务Session" hue="lavender"/>
    </DiagramZone>
    <DiagramZone x={425} y={110} w={330} h={310} title="适配层保留来源与权限" hue="sage">
      <Card x={445} y={150} w={290} h={54} title="能力候选与可信身份校验" sub="签名、信任来源与授权共同判断" hue="sage"/>
      <Card x={445} y={248} w={290} h={54} title="业务Task / Session / Artifact" sub="承载责任、生命周期与验收语义" hue="blue"/>
      <Card x={445} y={346} w={290} h={54} title="流式 / 轮询 / 推送更新" sub="Streaming持续占连接，按能力组合" hue="yellow"/>
    </DiagramZone>
    <Arrow points={[[355,177],[445,177]]}/><Arrow points={[[355,275],[445,275]]}/>
    <Caption y={474}>MCP可选Tasks须双方显式支持；接通传输仍需验证任务承接、产物可读与恢复</Caption>
  </>;
}

function HybridRouting() {
  return <>
    <Heading title="先问谁有能力，再核对谁被允许、谁能接得住" sub="能力发现不是信任授权；混合路由把语义选择与确定性约束结合"/>
    <Card x={55} y={120} w={190} h={72} title="任务语义理解" sub="模型判断所需专业能力" hue="lavender"/>
    <Card x={305} y={120} w={190} h={72} title="能力与可用性候选" sub="来自声明与实际运行状态" hue="blue"/>
    <Card x={555} y={120} w={190} h={72} title="策略校验后分派" sub="团队 / 权限 / 数据 / 成本" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={45} y={295} w={710} h={136} title="组织关系之外，按交互选择通信路径" hue="paper">
      <Card x={65} y={332} w={200} h={64} title="直接交接" sub="目标状态与产物引用完整" hue="blue"/>
      <Card x={300} y={332} w={200} h={64} title="共享讨论空间" sub="订阅与角色过滤控制噪声" hue="yellow"/>
      <Card x={535} y={332} w={200} h={64} title="事件订阅" sub="处理重复、乱序与消费恢复" hue="peach"/>
    </DiagramZone>
    <Caption y={478}>消息传播意图与引用；Task State与Artifact维护事实，任意消息队列不是任务账本</Caption>
  </>;
}

function IdentityChain() {
  return <>
    <Heading title="主体、委托、凭证：谁做事，为何能做，拿什么证明" sub="Agent身份稳定，不绑定某个模型或临时容器；实际访问来自具体执行主体"/>
    <Card x={55} y={124} w={190} h={68} title="人员 / 服务主体" sub="发起任务与批准范围" hue="blue"/>
    <Card x={305} y={124} w={190} h={68} title="Agent / 工作负载主体" sub="稳定成员身份与职责策略" hue="lavender"/>
    <Card x={555} y={124} w={190} h={68} title="执行主体" sub="Agent版本 / Run / 环境" hue="yellow"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <Card x={65} y={310} w={290} h={85} title="委托授权" sub="授权方、受托方、目的、范围与到期" hue="peach"/>
    <Card x={445} y={310} w={290} h={85} title="临时凭证" sub="限定资源、动作、时段的证明载体" hue="sage"/>
    <Arrow points={[[355,352],[445,352]]}/>
    <Caption y={461}>审计关联主体、委托与凭证标识或指纹，不记录凭证秘密</Caption>
    <text x={400} y={489} textAnchor="middle" fontSize="12" fill="#776981">任一校验失败则拒绝，不能自动降级为共享账号或平台默认权限</text>
  </>;
}

function InboundOutbound() {
  return <>
    <Heading title="入站允许发起请求，出站另行决定可访问哪些资源" sub="人员权限 ∩ 团队边界 ∩ Agent策略 ∩ 资源策略 ∩ 委托范围；显式拒绝优先"/>
    <Card x={55} y={121} w={190} h={70} title="调用主体" sub="人员、服务或其他Agent" hue="blue"/>
    <Card x={305} y={121} w={190} h={70} title="入站校验" sub="任务类型 / 环境 / 频率 / 期限" hue="yellow"/>
    <Card x={555} y={121} w={190} h={70} title="Agent接收任务" sub="固化Run策略版本和决策" hue="lavender"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <Card x={555} y={326} w={190} h={70} title="每次出站访问检查" sub="委托、任务与资源策略" hue="peach"/>
    <Card x={305} y={326} w={190} h={70} title="必要临时凭证" sub="不复用用户长期凭证" hue="sage"/>
    <Card x={55} y={326} w={190} h={70} title="外部系统资源" sub="仅本次任务必要范围" hue="blue"/>
    <Arrow points={[[650,191],[650,326]]}/><Arrow points={[[555,361],[495,361]]}/><Arrow points={[[305,361],[245,361]]}/>
    <Caption y={471}>交接不扩权；高风险按组织模型审批，授权范围变化时重新校验并按需重签凭证</Caption>
  </>;
}

function TeamTracing() {
  return <>
    <Heading title="根任务跨多次运行，用标识保连续，用Trace保真实因果" sub="不能强迫数天任务挤进一条Trace；父子Span与Span Links按因果选用"/>
    <Card x={275} y={110} w={250} h={57} title="根Task与稳定产物引用" sub="关联Team / Run / Session / Agent版本" hue="blue"/>
    <DiagramZone x={45} y={280} w={330} h={140} title="Trace A：首次执行" hue="yellow">
      <Card x={65} y={320} w={130} h={60} title="实现成员运行" sub="模型与工具子Span" hue="yellow"/>
      <Card x={225} y={320} w={130} h={60} title="补丁产物 V1" sub="根任务稳定引用" hue="sage"/>
      <Arrow points={[[195,350],[225,350]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={280} w={330} h={140} title="Trace B：恢复后独立验证" hue="blue">
      <Card x={445} y={320} w={290} h={60} title="测试成员运行与结果接受" sub="Links关联前次产物与并行汇合" hue="blue"/>
    </DiagramZone>
    <Arrow points={[[325,167],[325,224],[210,224],[210,280]]}/>
    <Arrow points={[[475,167],[475,224],[770,224],[770,350],[755,350]]}/>
    <Arrow points={[[375,350],[425,350]]} dashed/>
    <Caption y={461}>指标看阻塞、交接、返工、成本趋势；评估另存方法版本时间，观测内容脱敏分权</Caption>
    <SourceLink x={400} y={490} url={source}>原文11.7：W3C上下文、OpenTelemetry映射与协作观测</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch11-overview':[{label:'共同交付痛点与异构协作六个可点击入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch11-access':[
    {label:'按代码插件远端API控制范围接入不同Harness',render:()=> <AccessPaths/>},
    {label:'个人工作区资源权限可用性与跨机交付边界',render:()=> <LocalBoundary/>},
    {label:'指定成员连续交互状态控制与产物读取的交接验收',render:()=> <AcceptanceProbe/>},
  ],
  'llm-ch11-organization':[
    {label:'团队成员身份与任务参与执行审核业务验收分别记录',render:()=> <Membership/>},
    {label:'主管集中协调与成员局部自主执行的责任结构',render:()=> <Supervisor/>},
    {label:'对等直接协商与专业小组分层交付的内部结构对照',render:()=> <Topologies/>},
  ],
  'llm-ch11-task':[
    {label:'同一Task跨多个Task Run与Session的任务身份模型',render:()=> <TaskModel/>},
    {label:'编码测试并行准备与固定补丁输入的依赖调度',render:()=> <DependencySchedule/>},
    {label:'V1失败反馈到V2修订验证与团队返工停止边界',render:paused=><Rework paused={paused}/>},
    {label:'提交内部接受团队完成用户验收归档的分层语义',render:()=> <ResultAcceptance/>},
  ],
  'llm-ch11-information':[
    {label:'同一共享来源按成员角色任务权限阶段编译局部上下文',render:()=> <SharedSources/>},
    {label:'Context Memory Task State Artifact Workspace Environment职责边界',render:()=> <InformationObjects/>},
    {label:'目标事实待处理引用四类交接信息与经验证团队记忆',render:()=> <Handoff/>},
  ],
  'llm-ch11-protocol':[
    {label:'A2A协议对象与业务任务会话产物显式映射',render:()=> <ProtocolMapping/>},
    {label:'语义能力候选与确定性策略约束的混合路由',render:()=> <HybridRouting/>},
  ],
  'llm-ch11-governance':[
    {label:'人员Agent执行主体与委托授权临时凭证责任链',render:()=> <IdentityChain/>},
    {label:'Agent入站出站分别校验与多策略权限交集',render:()=> <InboundOutbound/>},
    {label:'根任务关联多次运行跨Trace因果和结果接受的协作观测',render:()=> <TeamTracing/>},
  ],
};
