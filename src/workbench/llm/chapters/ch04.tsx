import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,MetricStrip,IsoActorPlatform,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-04.html';
export const sourceUrls:string[]=[
  'https://aliyun.github.io/ai-agent-handbook/build/',
  source,
];
export const lessons:Lesson[]=[
  {id:'ch04-overview',title:'本章导读',scene:'llm-ch04-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'模型说完了，生产修复却还没结束',anchor:'先看任务循环',lead:'一次输出不能承载跨步骤、等待与验收的任务。',points:[
      {label:'推进',text:'用循环、权威状态与预算组织离散判断'},
      {label:'控制',text:'计划门禁、受控委派与中断续行'},
      {label:'交付',text:'用目标相关的环境证据提交完成'},
    ],takeaway:'把当前阶段、等待原因与完成依据存成 Task，运行层负责实际承载。'},
  ]},
  {id:'ch04-loop',title:'4.1 循环与权威状态',scene:'llm-ch04-loop',sourceUrl:source,steps:[
    {title:'五个阶段，把结果重新变成下一步输入',anchor:'查看权威状态',lead:'模型提出意图，循环负责行动、观察与验收。',animated:true,points:[
      {label:'准备判断',text:'Prepare 装配任务视图，Model 选择意图'},
      {label:'行动观察',text:'Act 受控执行，Observe 更新任务事实'},
      {label:'申请完成',text:'Verify 验收；不通过则带缺口继续'},
    ],takeaway:'工具、用户和子任务的反馈统一标准化，再交给循环决定下一步。'},
    {title:'会话记得说过什么，任务状态记得做到哪',anchor:'分清等待终态',lead:'权威状态决定当前任务，不靠翻聊天猜进度。',points:[
      {label:'目标事实',text:'保存范围、目标版本与已确认影响'},
      {label:'进度证据',text:'保存阶段、Todo、产物引用与验收依据'},
      {label:'控制边界',text:'保存等待原因、子任务与剩余预算'},
    ],takeaway:'从权威状态生成当前视图，关键事实不靠重新阅读聊天来推断。'},
    {title:'等待不是失败，预算耗尽也不能悄悄截断',anchor:'把计划外部化',lead:'显式状态说明为何停；外部预算约束何时停。',points:[
      {label:'可续状态',text:'缺输入、等审批、等事件与主动暂停分开'},
      {label:'真实终态',text:'验收通过、不能继续、显式取消各自记录'},
      {label:'多维预算',text:'步数、时长、费用、并发与风险共同约束'},
    ],takeaway:'预算接近阈值先停新委派并收敛范围，耗尽后交出未完成项。'},
  ]},
  {id:'ch04-plan',title:'4.2 计划与阶段门禁',scene:'llm-ch04-plan',sourceUrl:source,steps:[
    {title:'计划是可修改的控制对象',anchor:'先锁只读权限',lead:'计划外部化目标、依赖、当前项与验收证据。',points:[
      {label:'轻量 Todo',text:'目标明确、步骤少时只记可交付事项'},
      {label:'计划模式',text:'先只读探索，计划确认后再执行'},
      {label:'规划执行',text:'长任务分开维护阶段依赖与逐项执行'},
    ],takeaway:'重规划附上新事实并保留已完成项，验收标准变化须重新确认。'},
    {title:'“先计划”必须落实到工具权限',anchor:'按阶段设门禁',lead:'提示词不能替代计划批准前的写入限制。',points:[
      {label:'探索',text:'只开放读取与计划工具，代码不可写'},
      {label:'确认',text:'计划写入 plans/PLAN.md 并触发人工确认'},
      {label:'执行',text:'获批后切换权限；Todo 随状态跨调用保存'},
    ],takeaway:'计划批准前关闭代码写工具，计划和 Todo 在调用之外保存。'},
    {title:'漏洞修复分五段，每段有产物和放行依据',anchor:'拆开角色边界',lead:'阶段边界先验收，避免沿错误方向继续投入。',points:[
      {label:'事实到计划',text:'核验影响范围，再确认升级与回滚方案'},
      {label:'实施到验证',text:'授权目录变更，固定差异后独立检查'},
      {label:'发布准备',text:'变更单具备证据与责任人审批入口'},
    ],takeaway:'每阶段规定产物、证据位置与确认人，发布准备停在授权边界。'},
  ]},
  {id:'ch04-delegate',title:'4.3 委派与责任流转',scene:'llm-ch04-delegate',sourceUrl:source,steps:[
    {title:'增加角色之前，先问究竟隔离了什么',anchor:'明确委派契约',lead:'子代理以隔离与并行收益抵消交接合并成本。',points:[
      {label:'上下文',text:'分析只读依赖，评审只看固定差异和报告'},
      {label:'能力权限',text:'修改者可写隔离分支，评审者不可改代码'},
      {label:'并行边界',text:'独立探索可并行，修改依赖已确认版本'},
    ],takeaway:'先比较隔离与并行收益，再决定是否承担交接、合并和共享写入成本。'},
    {title:'委派的是子任务，主任务仍要负责结果',anchor:'校验合并结果',lead:'机器可读契约限定交付、权限、预算与失败语义。',points:[
      {label:'输入',text:'明确目标边界、已知事实与不可改变决定'},
      {label:'执行',text:'指定工具环境、时间费用与重试升级规则'},
      {label:'输出',text:'附结构化结果、证据引用与父任务验收条件'},
    ],takeaway:'父任务验收子结果；控制权移交另记责任人、最新状态和恢复位置。'},
    {title:'子代理答案先当反馈，再决定是否采用',anchor:'跨过连接中断',lead:'合并前检查结构、输入版本、证据时间和父级验收。',points:[
      {label:'版本',text:'固定代码差异；旧版本评审不可直接合并'},
      {label:'失败传播',text:'关键失败快停，非关键尽力，必要时改派或升级'},
      {label:'共享写入',text:'使用隔离分支、对象锁或补丁合并'},
    ],takeaway:'子任务默认最小权限，合并前校验输入版本与证据时间。'},
  ]},
  {id:'ch04-continue',title:'4.4 异步与跨窗续行',scene:'llm-ch04-continue',sourceUrl:source,steps:[
    {title:'断开的是连接，继续存在的是任务',anchor:'保存一致续点',lead:'稳定任务身份让执行跨越请求、进程与模型窗口。',animated:true,points:[
      {label:'提交',text:'返回 task_id 与事件游标，客户端可断开'},
      {label:'等待',text:'保存等待状态与续行点，释放当前计算资源'},
      {label:'唤醒',text:'收到完成事件后从权威状态重建任务视图'},
    ],takeaway:'后台任务绑定稳定 ID、续行点、超时取消与结果位置。'},
    {title:'恢复不是接着背诵旧窗口',anchor:'补齐服务责任',lead:'先形成一致续行点，再核对环境与授权继续。',points:[
      {label:'暂停前',text:'停止新行动，处理可中断操作并保存状态'},
      {label:'续行点',text:'目标计划、事实、失败尝试、产物与剩余预算'},
      {label:'恢复时',text:'核对已执行动作、工作区、权限与外部条件'},
    ],takeaway:'恢复前核对授权与外部结果；取消保留已执行事实并按需补偿。'},
    {title:'复用成熟内核，企业仍要接好服务责任',anchor:'扩展稳定内核',lead:'共享会话能接续对话，不能替代业务任务控制。',points:[
      {label:'SDK 路径',text:'企业补齐身份、队列、并发、产物与业务幂等'},
      {label:'共享接续',text:'记录 session_id，任意实例通过 resume 恢复'},
      {label:'托管路径',text:'映射业务任务与平台 Session，保留审批验收责任'},
    ],takeaway:'将 Task、并发、幂等和验收放在企业服务层，SDK 与托管路径分别适配。'},
  ]},
  {id:'ch04-kernel',title:'4.5 扩展与内核测试',scene:'llm-ch04-kernel',sourceUrl:source,steps:[
    {title:'新增能力挂在生命周期，不把循环改成条件森林',anchor:'在安全点中断',lead:'内核统一迁移状态，扩展返回结构化决策或补丁。',points:[
      {label:'明确时机',text:'准备、模型、行动、状态与验收各有挂接点'},
      {label:'明确约束',text:'声明执行顺序、读写范围、冲突与失败规则'},
      {label:'统一提交',text:'扩展不各自维护状态，也不绕过行动检查'},
    ],takeaway:'声明扩展顺序与读写范围，由内核统一提交状态并实施冲突规则。'},
    {title:'补丁已写入、测试未返回：就在此处断电',anchor:'按失败来恢复',lead:'用可重复输入验证确定性控制，不只看最终回答。',points:[
      {label:'迁移顺序',text:'合法事件才迁移；扩展冲突与短路可预测'},
      {label:'恢复',text:'重建状态后先查原测试任务，不重放修改'},
      {label:'预算',text:'步骤、时长、费用与风险达到阈值能收敛'},
    ],takeaway:'在每个安全点强制中断，验证能续跑、能停下且不重复副作用。'},
  ]},
  {id:'ch04-verify',title:'4.6 可靠性与完成验收',scene:'llm-ch04-verify',sourceUrl:source,steps:[
    {title:'失败先分类，尤其别重放结果不明的写操作',anchor:'提交完成申请',lead:'超时可能只是响应丢失，重试前先查是否已执行。',points:[
      {label:'按因处理',text:'瞬时退避、参数修正、环境重建、拒权等待'},
      {label:'有副作用',text:'记录幂等键与请求结果，先查状态再决定'},
      {label:'无进展',text:'重复参数或错误且无新事实时触发重规划'},
    ],takeaway:'无进展时依据重复行动和缺失事实重规划，结果不明的写操作先查证。'},
    {title:'模型只申请完成，验收器给缺口与证据',anchor:'按目标验收',lead:'验证失败进入反馈；风险越高，验收责任越明确。',animated:true,points:[
      {label:'验证组合',text:'结构、真实环境、确定性检查按任务组合'},
      {label:'质量责任',text:'开放结果可独立模型审阅，高影响由责任人确认'},
      {label:'缺口返回',text:'失败证据与可修复性决定修复、转交或结束'},
    ],takeaway:'按任务风险组合验收器，把失败缺口作为反馈，跨版本效果另做评估。'},
    {title:'可审批变更已完成，不等于生产已发布',anchor:'进入信息契约',lead:'完成条件跟随任务目标，交付可寻址证据与剩余动作。',points:[
      {label:'修复证据',text:'依赖无重引入、授权差异、测试扫描与独立评审'},
      {label:'变更准备',text:'变更单附影响、回滚方案和证据引用'},
      {label:'范围判定',text:'目标含发布才继续核验审批与真实部署状态'},
    ],takeaway:'完成状态附可寻址证据与剩余动作，只有目标含发布才继续核验部署。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="补丁写好了，但扫描还在跑：任务该处于什么状态？" sub="支付服务漏洞修复：把判断、等待、分工和验收组织成一个持续过程"/>
    <ArtifactWindow x={53} y={107} w={694} h={97} title="同一 Task 的独立事实" hue="yellow">
      <SlotTape x={75} y={153} cells={[
        {text:'补丁已写',w:162,hue:'sage'},
        {text:'扫描进行中',w:162,hue:'yellow'},
        {text:'评审未完成',w:162,hue:'peach'},
        {text:'不能交付',w:162,hue:'paper'}
      ]}/>
    </ArtifactWindow>
    <Card x={50} y={235} w={325} h={58} title="它做到哪，为什么会停下？" sub="4.1 循环、权威状态与预算" hue="blue" onClick={jump('ch04-loop')}/>
    <Card x={425} y={235} w={325} h={58} title="先计划后修改，谁真正挡住写入？" sub="4.2 外部计划与阶段门禁" hue="yellow" onClick={jump('ch04-plan')}/>
    <Card x={50} y={322} w={325} h={58} title="交给子代理，结果责任也交出去吗？" sub="4.3 受限委派与合并验证" hue="sage" onClick={jump('ch04-delegate')}/>
    <Card x={425} y={322} w={325} h={58} title="断网换实例，如何不重复修改？" sub="4.4 异步任务与一致续行点" hue="blue" onClick={jump('ch04-continue')}/>
    <Card x={50} y={409} w={325} h={58} title="加一种能力，怎样不打乱状态机？" sub="4.5 扩展顺序与契约测试" hue="lavender" onClick={jump('ch04-kernel')}/>
    <Card x={425} y={409} w={325} h={58} title="模型停止，凭什么认定任务完成？" sub="4.6 故障分类与证据验收" hue="peach" onClick={jump('ch04-verify')}/>
  </>;
}

function Loop({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'任务',value:'依赖漏洞修复'},{label:'当前事实',value:'扫描未通过',tone:'peach'},{label:'完成状态',value:'继续修复',tone:'yellow'}]}/>
    <Caption y={104}>Prepare 装配事实 → Model 选下一步 → Act 执行 → Observe 接回结果</Caption>
    <IsoCubeBlock x={0} y={0} originX={150} originY={224} unit={25} dx={2} dy={2} title="准备" glyph="memory" spec="目标 / 状态 / 能力" tone="accent"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={188} unit={25} dx={2} dy={2} title="判断" glyph="model" spec="修改 / 等待 / 完成申请"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={224} unit={25} dx={2} dy={2} title="行动" glyph="cpu" spec="交给统一 Action Plane" tone="yellow"/>
    <IsoFlow originY={280} unit={25} points={[point(197,233),point(352,206)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(447,206),point(602,233)]} active arrow paused={paused}/>
    <ArtifactWindow x={52} y={350} w={302} h={90} title="Observe · 新事实" hue="blue"><Caption x={203} y={403}>标准化结果，更新权威任务状态</Caption></ArtifactWindow>
    <ArtifactWindow x={431} y={350} w={317} h={90} title="Verify · 完成门禁" hue="sage"><Caption x={589} y={403}>检查证据，不通过就返回缺口</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(650,278),point(650,313),point(203,313),point(203,345)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(110,345),point(110,310),point(150,310),point(150,279)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(400,242),point(400,303),point(589,303),point(589,345)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(589,444),point(589,455),point(40,455),point(40,300),point(150,300),point(150,279)]} active arrow failed marbleFill="#e26b58" paused={paused}/>
    <StageLegend x={48} y={474} items={[{label:'行动与反馈',color:'#f3d478'},{label:'验收缺口回流',color:'#e26b58',failed:true}]}/>
  </>;
}

function Authority() {
  return <>
    <Heading title="当前状态由系统读取，不让模型从几百条消息里猜" sub="同一修复任务：目标版本已确认、补丁实施中、评审与完成证据仍为空"/>
    <ArtifactWindow x={53} y={113} w={694} h={313} title="Task · remediation-2026-0917" hue="yellow">
      <SlotTape x={75} y={162} cellH={38} cells={[
        {text:'state / stage',w:176,hue:'yellow'},
        {text:'RUNNING / implement_fix',w:472}
      ]}/>
      <SlotTape x={75} y={211} cellH={38} cells={[
        {text:'confirmed facts',w:176,hue:'blue'},
        {text:'payment-core：4.2.1 → 4.2.4',w:472}
      ]}/>
      <SlotTape x={75} y={260} cellH={38} cells={[
        {text:'Todo',w:176,hue:'sage'},
        {text:'影响确认 ✓ / 修改进行中 / 评审待做',w:472}
      ]}/>
      <SlotTape x={75} y={309} cellH={38} cells={[
        {text:'Artifact / Budget',w:176,hue:'lavender'},
        {text:'impact-report.md / 36 步 / 48 分钟',w:472}
      ]}/>
      <VerdictBadge x={231} y={376} ok={false} text="completion_evidence 为空，不能提交完成"/>
    </ArtifactWindow>
    <Caption y={472}>Prepare 从这份对象生成当前视图；聊天保留经过，不持有唯一任务事实</Caption>
  </>;
}

function StateBudget() {
  return <>
    <Heading title="等待是可恢复状态，终止要交代结果与未完成项" sub="资源可以释放；任务身份、等待条件和剩余预算仍然保留"/>
    <ArtifactWindow x={52} y={116} w={330} h={249} title="可以继续：等待原因明确" hue="blue">
      <SlotTape x={74} y={169} cells={[
        {text:'缺输入',w:142,hue:'blue'},
        {text:'等审批',w:142,hue:'yellow'}
      ]}/>
      <SlotTape x={74} y={242} cells={[
        {text:'等外部事件',w:142,hue:'sage'},
        {text:'主动暂停',w:142,hue:'lavender'}
      ]}/>
      <Caption x={217} y={334}>条件满足 → 重建 Context 后恢复</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={116} w={318} h={249} title="真正终态：保留可查事实" hue="paper">
      <Card x={451} y={166} w={274} h={43} title="COMPLETED · 验收通过" hue="sage"/>
      <Card x={451} y={230} w={274} h={43} title="FAILED · 当前策略不能继续" hue="peach"/>
      <Card x={451} y={294} w={274} h={43} title="CANCELLED · 显式取消"/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={402} w={696} h={62} title="外部预算，模型不能自行延长" hue="yellow"><Caption y={448}>步骤、时长、Token / 费用、工具次数、子任务并发、高风险动作次数</Caption></ArtifactWindow>
  </>;
}

function PlanChoices() {
  return <>
    <Heading title="计划不是展示思考过程，而是可读、可改、可验的控制对象" sub="按依赖和风险选择控制方式；重规划保留完成项并附触发事实"/>
    <ArtifactWindow x={48} y={125} w={218} h={283} title="轻量 Todo" hue="blue">
      <SlotTape x={67} y={182} cells={[
        {text:'查影响 ✓',w:89,hue:'sage'},
        {text:'补测试',w:89,hue:'yellow'}
      ]}/>
      <Caption x={157} y={279}>目标明确，步骤较少</Caption><Caption x={157} y={328}>只记录交付状态变化</Caption><Caption x={157} y={377}>不列每次微小工具调用</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={125} w={218} h={283} title="Plan Mode" hue="yellow">
      <Card x={310} y={180} w={178} h={49} title="只读探索影响面" hue="blue"/>
      <Arrow points={[[399,233],[399,283]]}/>
      <Card x={310} y={288} w={178} h={49} title="人工批准计划后执行" hue="sage"/>
      <Caption y={377}>用于未知环境和高影响修改</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={125} w={218} h={283} title="Planner–Executor" hue="lavender">
      <SlotTape x={553} y={182} cells={[
        {text:'分析先过',w:89,hue:'blue'},
        {text:'再改版本',w:89,hue:'yellow'}
      ]}/>
      <Caption x={643} y={279}>规划者维护阶段与依赖</Caption><Caption x={643} y={328}>执行者逐项交付</Caption><Caption x={643} y={377}>适合长任务与可并行分组</Caption>
    </ArtifactWindow>
    <Caption y={472}>新扫描推翻假设：修改剩余方案，不能改写成功条件来掩盖失败</Caption>
  </>;
}

function PlanMode() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="计划未批准，代码写工具就不在可执行集合里" sub="AgentScope：Plan Mode、计划文件、Todo、权限白名单与人工确认共同生效"/>
    <IsoCubeBlock x={0} y={0} originX={150} originY={236} unit={25} dx={2} dy={2} title="只读探索" glyph="memory" spec="Read / Grep / 计划工具" tone="accent"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={236} unit={25} dx={2} dy={2} title="计划确认" glyph="shield" spec="plan_exit → 责任人" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={236} unit={25} dx={2} dy={2} title="可写执行" glyph="cpu" spec="仅批准目录可 Edit" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(197,253),point(352,253)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,253),point(602,253)]} active arrow paused/>
    <ArtifactWindow x={52} y={353} w={330} h={85} title="跨调用保存" hue="yellow"><Caption x={217} y={406}>plans/PLAN.md 与状态中的 Todo</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={353} w={318} h={85} title="未批准或拒绝" hue="peach"><VerdictBadge x={473} y={396} ok={false} text="Edit / Bash 不放行"/>
    </ArtifactWindow>
    <Caption y={474}>“先规划再修改”需要执行层约束，不能只变成 Prompt 里的礼貌要求</Caption>
  </>;
}

function StageGates() {
  return <>
    <Heading title="在每个稳定边界验收，别到最后才发现走错方向" sub="漏洞修复五阶段：输出、证据位置与确认责任必须同时存在"/>
    <ArtifactWindow x={53} y={112} w={694} h={308} title="阶段产物 → 进入下一阶段的条件" hue="paper">
      <StepBadge x={84} y={177} num={1}/>
    <SlotTape x={111} y={158} cellH={36} cells={[
        {text:'影响分析',w:132,hue:'blue'},
        {text:'模块 / 依赖链 / 实例清单',w:257},
        {text:'版本与影响范围可追溯',w:220,hue:'blue'}
      ]}/>
      <StepBadge x={84} y={228} num={2}/>
    <SlotTape x={111} y={209} cellH={36} cells={[
        {text:'修复规划',w:132,hue:'yellow'},
        {text:'升级 / 兼容风险 / 回滚方案',w:257},
        {text:'计划获批，开放写权限',w:220,hue:'yellow'}
      ]}/>
      <StepBadge x={84} y={279} num={3}/>
    <SlotTape x={111} y={260} cellH={36} cells={[
        {text:'变更实施',w:132,hue:'lavender'},
        {text:'差异 / 锁文件 / 测试补充',w:257},
        {text:'仅授权工作区发生修改',w:220,hue:'lavender'}
      ]}/>
      <StepBadge x={84} y={330} num={4}/>
    <SlotTape x={111} y={311} cellH={36} cells={[
        {text:'独立验证',w:132,hue:'sage'},
        {text:'测试 / 扫描 / 评审报告',w:257},
        {text:'强制检查全部通过',w:220,hue:'sage'}
      ]}/>
      <StepBadge x={84} y={381} num={5}/>
    <SlotTape x={111} y={362} cellH={36} cells={[
        {text:'发布准备',w:132,hue:'peach'},
        {text:'变更单 / 窗口 / 回滚入口',w:257},
        {text:'等待责任人发布审批',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Caption y={470}>门禁也为压缩上下文、人工接管和跨窗口续行提供稳定继续点</Caption>
  </>;
}

function RoleIsolation() {
  return <>
    <Heading title="独立角色必须拥有独立上下文与受限能力" sub="分析可以并行探索；修改等待目标版本确认；评审等待固定差异和测试"/>
    <ArtifactWindow x={48} y={124} w={218} h={293} title="依赖分析子任务" hue="blue">
      <BudgetBar x={67} y={185} w={178} segments={[{label:'依赖与相关代码',ratio:100,hue:'blue'}]}/>
      <Caption x={157} y={270}>只读工具，保留事实来源</Caption><Arrow points={[[157,290],[157,329]]}/>
      <Card x={67} y={334} w={178} h={53} title="影响报告与目标版本" hue="blue"/>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={124} w={218} h={293} title="修复子任务" hue="yellow">
      <BudgetBar x={310} y={185} w={178} segments={[{label:'确认的方案与目标',ratio:100,hue:'yellow'}]}/>
      <Caption y={270}>隔离分支可写，禁止发布</Caption><Arrow points={[[400,290],[400,329]]}/>
      <Card x={310} y={334} w={178} h={53} title="固定补丁与测试结果" hue="yellow"/>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={124} w={218} h={293} title="独立评审子任务" hue="sage">
      <BudgetBar x={553} y={185} w={178} segments={[{label:'差异快照与证据',ratio:100,hue:'sage'}]}/>
      <Caption x={643} y={270}>独立只读，不改被审代码</Caption><Arrow points={[[643,290],[643,329]]}/>
      <Card x={553} y={334} w={178} h={53} title="阻断问题与证据缺口" hue="sage"/>
    </ArtifactWindow>
    <Caption y={472}>短任务或共享频繁修改时，隔离与交接成本可能高于并行收益</Caption>
  </>;
}

function DelegationContract() {
  return <>
    <Heading title="Delegation 保留父任务责任，Handoff 转移控制权" sub="两者都需记录目标、状态、关系与当前责任人，不能只发一句自然语言"/>
    <ArtifactWindow x={53} y={115} w={694} h={250} title="独立评审 · 子任务契约" hue="sage">
      <SlotTape x={75} y={164} cellH={38} cells={[
        {text:'输入与边界',w:168,hue:'blue'},
        {text:'固定 Diff / 测试引用 / 不得改已定目标',w:480}
      ]}/>
      <SlotTape x={75} y={214} cellH={38} cells={[
        {text:'能力与预算',w:168,hue:'yellow'},
        {text:'只读工具 / 独立工作区 / 最多 8 步',w:480}
      ]}/>
      <SlotTape x={75} y={264} cellH={38} cells={[
        {text:'交付与失败',w:168,hue:'peach'},
        {text:'阻断问题 / 一般问题 / 证据缺口 / 升级条件',w:480}
      ]}/>
      <Caption y={341}>父任务仍维护总目标、依赖、预算，并验收子任务结果</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={407} w={694} h={61} title="Handoff · 与委派不同" hue="lavender"><Caption y={452}>接收方成为当前责任人，获得目标、最新状态和恢复位置</Caption></ArtifactWindow>
  </>;
}

function MergeResults() {
  return <>
    <Heading title="子任务返回的是 Observation，不是直接写入的真相" sub="父任务先核对 Schema、输入版本、证据时间，再提交权威状态"/>
    <ArtifactWindow x={53} y={117} w={694} h={111} title="合并入口 · 评审结果" hue="blue"><SlotTape x={75} y={169} cells={[
        {text:'输入 commit',w:216,hue:'yellow'},
        {text:'证据生成时间',w:216,hue:'blue'},
        {text:'结构与验收条件',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,232],[400,270]]}/>
    <ArtifactWindow x={53} y={275} w={694} h={150} title="失败类别决定传播方式" hue="paper">
      <SlotTape x={75} y={323} cellH={38} cells={[
        {text:'关键分析失败',w:162,hue:'peach'},
        {text:'非关键探索',w:162,hue:'blue'},
        {text:'瞬时故障',w:162,hue:'yellow'},
        {text:'业务需决断',w:162,hue:'lavender'}
      ]}/>
      <SlotTape x={75} y={375} cellH={31} cells={[
        {text:'FAIL_FAST',w:162,hue:'peach'},
        {text:'BEST_EFFORT',w:162,hue:'blue'},
        {text:'重试或改派',w:162,hue:'yellow'},
        {text:'ESCALATE',w:162,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={472}>并发写同一对象时，用隔离分支、对象锁或补丁合并；不依赖口头避让</Caption>
  </>;
}

function AsyncTask({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'任务身份',value:'稳定 task_id'},{label:'等待状态',value:'WAITING_EVENT',tone:'yellow'},{label:'当前实例',value:'可以释放',tone:'sage'}]}/>
    <Caption y={103}>后台扫描运行期间，任务保留；连接与计算实例可以结束</Caption>
    <IsoActorPlatform x={0} y={0} originX={135} originY={220} unit={22} count={1} label="客户端断开"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={216} unit={25} dx={2} dy={2} title="任务状态" glyph="db" spec="Continuation / 游标" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={216} unit={25} dx={2} dy={2} title="安全扫描" glyph="cpu" spec="独立后台任务" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(200,240),point(352,240)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,240),point(602,240)]} active arrow paused={paused}/>
    <ArtifactWindow x={272} y={353} w={256} h={89} title="完成事件唤醒 Runtime" hue="blue"><Caption y={407}>读取权威状态，重建任务视图</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(650,270),point(650,397),point(533,397)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(400,348),point(400,270)]} active arrow paused={paused}/>
    <Caption x={145} y={385}>跨端按游标查看</Caption><Caption x={145} y={419}>产物与完成证据</Caption>
    <StageLegend x={48} y={474} items={[{label:'提交与唤醒事件',color:'#f3d478'},{label:'等待不等于失败',color:'#a6c8a3'}]}/>
  </>;
}

function Continuation() {
  return <>
    <Heading title="暂停时做一致交接，恢复时重新核对世界" sub="Context Reset 控制续行语义；不会自动撤销已经发生的副作用"/>
    <ArtifactWindow x={53} y={116} w={694} h={253} title="Continuation · 保存到实例之外" hue="yellow">
      <SlotTape x={75} y={167} cells={[
        {text:'目标 / 计划',w:216,hue:'sage'},
        {text:'已确认事实 / 失败尝试',w:216,hue:'blue'},
        {text:'产物 / 等待项',w:216,hue:'yellow'}
      ]}/>
      <SlotTape x={75} y={242} cells={[
        {text:'外部动作结果',w:216,hue:'peach'},
        {text:'权限模式 / 剩余预算',w:216,hue:'lavender'},
        {text:'工作区版本',w:216,hue:'blue'}
      ]}/>
      <Caption y={339}>停止新行动，保存接点；取消向子任务传播，并保留已执行事实</Caption>
    </ArtifactWindow>
    <Arrow points={[[400,373],[400,405]]}/>
    <Card x={75} y={410} w={648} h={52} title="恢复前重查：目标、外部结果、权限、工作区与预算" hue="sage"/>
  </>;
}

function ServiceBoundary() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="复用内核不会自动长出企业任务服务" sub="SDK 共享 Session 支持任意实例 resume；Cloud Agents 托管更多执行基础"/>
    <ArtifactWindow x={53} y={110} w={694} h={97} title="企业任务控制面" hue="yellow"><SlotTape x={75} y={157} cells={[
        {text:'租户 / Task / Session',w:216,hue:'yellow'},
        {text:'队列 / 并发 / 幂等',w:216,hue:'blue'},
        {text:'审批 / Artifact / Outcome',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <IsoCubeBlock x={0} y={0} originX={155} originY={319} unit={25} dx={2} dy={2} title="Worker A" glyph="server" spec="Qoder SDK" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={319} unit={25} dx={2} dy={2} title="Worker B" glyph="server" spec="同一 Session 续接" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={319} unit={25} dx={2} dy={2} title="托管执行" glyph="cpu" spec="平台 Session / Event"/>
    <IsoFlow originY={280} unit={25} points={[point(155,212),point(155,255)]} active arrow paused muted/>
    <IsoFlow originY={280} unit={25} points={[point(400,212),point(400,255)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(645,212),point(645,255)]} active arrow paused/>
    <SlotTape x={75} y={417} cells={[
        {text:'SDK：共享历史之外仍要保存文件与 Task',w:324,hue:'blue'},
        {text:'托管：目标、授权、验收仍由企业定义',w:324,hue:'sage'}
      ]}/>
  </>;
}

function Middleware() {
  return <>
    <Heading title="核心 Loop 保持稳定，扩展在明确生命周期点生效" sub="Middleware、Hook 或 Ability 读取上下文并返回 Decision / Patch，由内核统一提交"/>
    <ArtifactWindow x={53} y={116} w={694} h={123} title="稳定内核 · 确定状态迁移顺序" hue="lavender"><SlotTape x={75} y={172} cells={[
        {text:'Prepare',w:129,hue:'blue'},
        {text:'Model',w:129,hue:'lavender'},
        {text:'Action',w:129,hue:'peach'},
        {text:'State',w:129,hue:'yellow'},
        {text:'Verify',w:129,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[184,243],[184,285]]}/>
    <Arrow points={[[400,243],[400,285]]}/>
    <Arrow points={[[616,243],[616,285]]}/>
    <ArtifactWindow x={48} y={290} w={218} h={134} title="准备 / 模型钩子" hue="blue"><Caption x={157} y={349}>路由、解析、无进展检测</Caption><Caption x={157} y={394}>不隐改用户目标</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={290} w={218} h={134} title="行动 / 状态钩子" hue="yellow"><Caption y={349}>预算、结果标准化、接点</Caption><Caption y={394}>不绕过统一行动检查</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={290} w={218} h={134} title="验证钩子" hue="sage"><Caption x={643} y={349}>选择验收器、生成缺口</Caption><Caption x={643} y={394}>不依据自述提交完成</Caption></ArtifactWindow>
    <Caption y={471}>扩展要声明顺序、读写范围、冲突规则和失败语义，不能各写一份状态</Caption>
  </>;
}

function KernelTests() {
  return <>
    <Heading title="在补丁已写、测试结果未回时强制中断" sub="固定模型输出，单独验证状态机与恢复控制；再用真实模型检验端到端效果"/>
    <ArtifactWindow x={53} y={115} w={694} h={125} title="可重复恢复样本" hue="blue"><SlotTape x={75} y={170} cells={[
        {text:'补丁已经写入 ✓',w:216,hue:'sage'},
        {text:'test_task_id 已保存',w:216,hue:'yellow'},
        {text:'进程中断 / 重新启动',w:216,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <VerdictBadge x={78} y={275} ok={false} text="再次修改文件或重复发起发布"/>
    <VerdictBadge x={443} y={275} ok text="先查询原测试任务的结果"/>
    <ArtifactWindow x={53} y={338} w={694} h={98} title="四类契约逐项检查" hue="paper"><SlotTape x={75} y={387} cellH={31} cells={[
        {text:'合法状态迁移',w:162,hue:'blue'},
        {text:'扩展顺序稳定',w:162,hue:'lavender'},
        {text:'恢复不重复副作用',w:162,hue:'sage'},
        {text:'预算到限会收敛',w:162,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Caption y={474}>控制测试定位确定性失误，模型评分不能代替这些边界检查</Caption>
  </>;
}

function Reliability() {
  return <>
    <Heading title="超时先查结果，参数错先修参数，拒权不能盲重试" sub="无新事实却反复探索时，先重新规划，再考虑缩范围、改派或转人工"/>
    <ArtifactWindow x={53} y={115} w={694} h={237} title="失败类型 → 可以采取的恢复策略" hue="paper">
      <SlotTape x={75} y={163} cellH={36} cells={[
        {text:'瞬时网络 / 模型错误',w:270,hue:'blue'},
        {text:'有界退避，记录次数与预算',w:378}
      ]}/>
      <SlotTape x={75} y={210} cellH={36} cells={[
        {text:'参数错误 / 环境缺失',w:270,hue:'yellow'},
        {text:'修正输入 / 重建环境，不重复同错',w:378}
      ]}/>
      <SlotTape x={75} y={257} cellH={36} cells={[
        {text:'权限拒绝 / 业务条件不满足',w:270,hue:'peach'},
        {text:'等待、终止或明确缺口',w:378}
      ]}/>
      <SlotTape x={75} y={304} cellH={31} cells={[
        {text:'写操作超时，结果未知',w:270,hue:'lavender'},
        {text:'按幂等键查实际状态，再定是否重试',w:378}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={393} w={694} h={68} title="没有进展的信号" hue="yellow"><Caption y={441}>重复工具与近似参数、相同报错、计划不变、工作区无新增事实</Caption></ArtifactWindow>
  </>;
}

function VerifyLoop({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="模型只能申请完成，Verifier 才有提交完成的依据" sub="未通过的验收带回缺口与证据，循环据此修复、重规划、转交或失败"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={221} unit={25} dx={2} dy={2} title="完成申请" glyph="model" spec="补丁与报告已生成"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={221} unit={25} dx={2} dy={2} title="Verifier" glyph="shield" spec="成功条件 / 环境事实" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={221} unit={25} dx={2} dy={2} title="完成状态" glyph="db" spec="证据通过才提交" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,237),point(352,237)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(447,237),point(597,237)]} active arrow paused={paused}/>
    <ArtifactWindow x={53} y={344} w={694} h={93} title="验收器组合随风险选择" hue="paper"><SlotTape x={75} y={390} cellH={31} cells={[
        {text:'Schema / 文件',w:129,hue:'blue'},
        {text:'环境查询',w:129,hue:'blue'},
        {text:'规则 / 测试',w:129,hue:'sage'},
        {text:'独立模型',w:129,hue:'lavender'},
        {text:'责任人签署',w:129,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(400,275),point(400,310),point(155,310),point(155,275)]} active arrow paused={paused} failed marbleFill="#e26b58"/>
    <StageLegend x={48} y={474} items={[{label:'完成申请与核验',color:'#f3d478'},{label:'失败缺口回流',color:'#e26b58',failed:true}]}/>
  </>;
}

function Evidence() {
  return <>
    <Heading title="可审批变更已完成，生产未发布也可能正是正确结果" sub="任务目标若包含发布，再继续核验审批与真实部署状态；不自行扩大范围"/>
    <ArtifactWindow x={53} y={113} w={694} h={243} title="change_ready_for_approval · 证据包" hue="sage">
      <SlotTape x={75} y={161} cellH={36} cells={[
        {text:'依赖 / 授权目录',w:216,hue:'blue'},
        {text:'无传递重引入；Diff 符合批准计划',w:432}
      ]}/>
      <SlotTape x={75} y={209} cellH={36} cells={[
        {text:'测试 / 扫描 / 评审',w:216,hue:'sage'},
        {text:'强制项通过；没有未关闭阻断问题',w:432}
      ]}/>
      <SlotTape x={75} y={257} cellH={36} cells={[
        {text:'变更单 CR-18427',w:216,hue:'yellow'},
        {text:'影响范围、回滚方案与证据引用',w:432}
      ]}/>
      <Caption y={333}>remaining_actions：责任人审批，安排发布窗口</Caption>
    </ArtifactWindow>
    <Card x={53} y={401} w={330} h={62} title="目标止于变更准备 → 可提交完成" sub="Outcome 与剩余动作一起交付" hue="sage"/>
    <Card x={430} y={401} w={318} h={62} title="目标包含发布 → 继续核验生效" sub="批准版本、真实部署与回滚入口" hue="peach"/>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch04-overview':[{label:'持续任务的六类控制与验收问题',canvas:'2d',render:(_p,s)=><Overview select={s}/>}],
  'llm-ch04-loop':[
    {label:'五阶段Loop与行动反馈和独立完成验证',canvas:'iso',render:p=><Loop paused={p}/>},
    {label:'漏洞修复权威Task对象的真实字段',canvas:'2d',render:()=> <Authority/>},
    {label:'可恢复等待与明确终态和预算',canvas:'2d',render:()=> <StateBudget/>},
  ],
  'llm-ch04-plan':[
    {label:'Todo Plan Mode Planner Executor三种控制对象',canvas:'2d',render:()=> <PlanChoices/>},
    {label:'只读到计划批准再到可写执行的权限变化',canvas:'iso',render:()=> <PlanMode/>},
    {label:'漏洞修复五阶段的产物和门禁',canvas:'2d',render:()=> <StageGates/>},
  ],
  'llm-ch04-delegate':[
    {label:'分析修复评审的独立Context与能力',canvas:'2d',render:()=> <RoleIsolation/>},
    {label:'父子委派合同与Handoff控制权转移',canvas:'2d',render:()=> <DelegationContract/>},
    {label:'合并结果前的版本与Schema核验和失败传播',canvas:'2d',render:()=> <MergeResults/>},
  ],
  'llm-ch04-continue':[
    {label:'等待扫描时释放实例与事件唤醒续行',canvas:'iso',render:p=><AsyncTask paused={p}/>},
    {label:'一致续行包与恢复前核对',canvas:'2d',render:()=> <Continuation/>},
    {label:'SDK多实例续接与托管路径的企业控制面',canvas:'iso',render:()=> <ServiceBoundary/>},
  ],
  'llm-ch04-kernel':[
    {label:'稳定Loop和扩展生命周期的插入位置',canvas:'2d',render:()=> <Middleware/>},
    {label:'补丁已写测试未回的强制中断契约测试',canvas:'2d',render:()=> <KernelTests/>},
  ],
  'llm-ch04-verify':[
    {label:'不同失败类型对应的恢复策略',canvas:'2d',render:()=> <Reliability/>},
    {label:'模型完成申请与Verifier的缺口反馈循环',canvas:'iso',render:p=><VerifyLoop paused={p}/>},
    {label:'可审批变更的完整证据与目标边界',canvas:'2d',render:()=> <Evidence/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch04"><style>{`.golden-ch04 path[marker-end]{filter:none}.golden-ch04 text[font-size="10.5"],.golden-ch04 text[font-size="10.8"],.golden-ch04 text[font-size="11"],.golden-ch04 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
