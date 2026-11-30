import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-04.html';
export const sourceUrls:string[]=[
  'https://aliyun.github.io/ai-agent-handbook/build/',
  source,
];
export const lessons:Lesson[]=[
  {id:'ch04-overview',title:'本章导读',scene:'llm-ch04-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'模型说完了，生产修复却还没结束',anchor:'进入循环',lead:'一次输出不能承载跨步骤、等待与验收的任务。',points:[
      {label:'推进',text:'用循环、权威状态与预算组织离散判断'},
      {label:'控制',text:'计划门禁、受控委派与中断续行'},
      {label:'交付',text:'用目标相关的环境证据提交完成'},
    ],takeaway:'本章定义任务契约；物理执行与落盘由运行层承载。'},
  ]},
  {id:'ch04-loop',title:'4.1 循环与权威状态',scene:'llm-ch04-loop',sourceUrl:source,steps:[
    {title:'五个阶段，把结果重新变成下一步输入',anchor:'权威状态',lead:'模型提出意图，循环负责行动、观察与验收。',animated:true,points:[
      {label:'准备判断',text:'Prepare装配任务视图，Model选择意图'},
      {label:'行动观察',text:'Act受控执行，Observe更新任务事实'},
      {label:'申请完成',text:'Verify验收；不通过则带缺口继续'},
    ],takeaway:'工具返回、用户补充与子任务结果都能成为反馈。'},
    {title:'会话记得说过什么，任务状态记得做到哪',anchor:'等待预算',lead:'权威状态决定当前任务，不靠翻聊天猜进度。',points:[
      {label:'目标事实',text:'保存范围、目标版本与已确认影响'},
      {label:'进度证据',text:'保存阶段、Todo、产物引用与验收依据'},
      {label:'控制边界',text:'保存等待原因、子任务与剩余预算'},
    ],takeaway:'模型当前视图从权威状态生成，消息历史不是唯一来源。'},
    {title:'等待不是失败，预算耗尽也不能悄悄截断',anchor:'外部计划',lead:'显式状态说明为何停；外部预算约束何时停。',points:[
      {label:'可续状态',text:'缺输入、等审批、等事件与主动暂停分开'},
      {label:'真实终态',text:'验收通过、不能继续、显式取消各自记录'},
      {label:'多维预算',text:'步数、时长、费用、并发与风险共同约束'},
    ],takeaway:'接近阈值先收敛；耗尽时交代终态与未完成项。'},
  ]},
  {id:'ch04-plan',title:'4.2 计划与阶段门禁',scene:'llm-ch04-plan',sourceUrl:source,steps:[
    {title:'计划是可修改的控制对象',anchor:'先读后写',lead:'计划外部化目标、依赖、当前项与验收证据。',points:[
      {label:'轻量Todo',text:'目标明确、步骤少时只记可交付事项'},
      {label:'计划模式',text:'先只读探索，计划确认后再执行'},
      {label:'规划执行',text:'长任务分开维护阶段依赖与逐项执行'},
    ],takeaway:'重规划保留已完成项，并说明新事实；不能改目标掩盖失败。'},
    {title:'“先计划”必须落实到工具权限',anchor:'阶段门禁',lead:'提示词不能替代计划批准前的写入限制。',points:[
      {label:'探索',text:'只开放读取与计划工具，代码不可写'},
      {label:'确认',text:'计划写入plans/PLAN.md并触发人工确认'},
      {label:'执行',text:'获批后切换权限；Todo随状态跨调用保存'},
    ],takeaway:'权限模式、工具白名单、持久状态与人工确认共同生效。'},
    {title:'漏洞修复分五段，每段有产物和放行依据',anchor:'受控分工',lead:'阶段边界先验收，避免沿错误方向继续投入。',points:[
      {label:'事实到计划',text:'核验影响范围，再确认升级与回滚方案'},
      {label:'实施到验证',text:'授权目录变更，固定差异后独立检查'},
      {label:'发布准备',text:'变更单具备证据与责任人审批入口'},
    ],takeaway:'阶段要说清输出、证据位置与确认人，本章不自动发布。'},
  ]},
  {id:'ch04-delegate',title:'4.3 委派与责任流转',scene:'llm-ch04-delegate',sourceUrl:source,steps:[
    {title:'增加角色之前，先问究竟隔离了什么',anchor:'委派契约',lead:'子代理以隔离与并行收益抵消交接合并成本。',points:[
      {label:'上下文',text:'分析只读依赖，评审只看固定差异和报告'},
      {label:'能力权限',text:'修改者可写隔离分支，评审者不可改代码'},
      {label:'并行边界',text:'独立探索可并行，修改依赖已确认版本'},
    ],takeaway:'短任务、高依赖或频繁共享修改，委派可能得不偿失。'},
    {title:'委派的是子任务，主任务仍要负责结果',anchor:'合并结果',lead:'机器可读契约限定交付、权限、预算与失败语义。',points:[
      {label:'输入',text:'明确目标边界、已知事实与不可改变决定'},
      {label:'执行',text:'指定工具环境、时间费用与重试升级规则'},
      {label:'输出',text:'附结构化结果、证据引用与父任务验收条件'},
    ],takeaway:'委派保留父任务责任；Handoff须记录控制权和责任人转移。'},
    {title:'子代理答案先当反馈，再决定是否采用',anchor:'长程续行',lead:'合并前检查结构、输入版本、证据时间和父级验收。',points:[
      {label:'版本',text:'固定代码差异；旧版本评审不可直接合并'},
      {label:'失败传播',text:'关键失败快停，非关键尽力，必要时改派或升级'},
      {label:'共享写入',text:'使用隔离分支、对象锁或补丁合并'},
    ],takeaway:'子代理不默认继承父任务全部上下文与权限。'},
  ]},
  {id:'ch04-continue',title:'4.4 异步与跨窗续行',scene:'llm-ch04-continue',sourceUrl:source,steps:[
    {title:'断开的是连接，继续存在的是任务',anchor:'恢复核对',lead:'稳定任务身份让执行跨越请求、进程与模型窗口。',animated:true,points:[
      {label:'提交',text:'返回task_id与事件游标，客户端可断开'},
      {label:'等待',text:'保存等待状态与续行点，释放当前计算资源'},
      {label:'唤醒',text:'收到完成事件后从权威状态重建任务视图'},
    ],takeaway:'后台契约还需父任务、超时、取消、幂等与结果位置。'},
    {title:'恢复不是接着背诵旧窗口',anchor:'服务边界',lead:'先形成一致续行点，再核对环境与授权继续。',points:[
      {label:'暂停前',text:'停止新行动，处理可中断操作并保存状态'},
      {label:'续行点',text:'目标计划、事实、失败尝试、产物与剩余预算'},
      {label:'恢复时',text:'核对已执行动作、工作区、权限与外部条件'},
    ],takeaway:'取消沿父子任务传播；已发生副作用必须保留，必要时补偿。'},
    {title:'复用成熟内核，企业仍要接好服务责任',anchor:'稳定内核',lead:'共享会话能接续对话，不能替代业务任务控制。',points:[
      {label:'SDK路径',text:'企业补齐身份、队列、并发、产物与业务幂等'},
      {label:'共享接续',text:'记录session_id，任意实例通过resume恢复'},
      {label:'托管路径',text:'映射业务任务与平台Session，保留审批验收责任'},
    ],takeaway:'本地SDK进程不等于分布式服务，平台托管也不代业务验收。'},
  ]},
  {id:'ch04-kernel',title:'4.5 扩展与内核测试',scene:'llm-ch04-kernel',sourceUrl:source,steps:[
    {title:'新增能力挂在生命周期，不把循环改成条件森林',anchor:'契约测试',lead:'内核统一迁移状态，扩展返回结构化决策或补丁。',points:[
      {label:'明确时机',text:'准备、模型、行动、状态与验收各有挂接点'},
      {label:'明确约束',text:'声明执行顺序、读写范围、冲突与失败规则'},
      {label:'统一提交',text:'扩展不各自维护状态，也不绕过行动检查'},
    ],takeaway:'扩展不能隐改用户目标，或仅凭模型自述标记完成。'},
    {title:'补丁已写入、测试未返回：就在此处断电',anchor:'完成证据',lead:'用可重复输入验证确定性控制，不只看最终回答。',points:[
      {label:'迁移顺序',text:'合法事件才迁移；扩展冲突与短路可预测'},
      {label:'恢复',text:'重建状态后先查原测试任务，不重放修改'},
      {label:'预算',text:'步骤、时长、费用与风险达到阈值能收敛'},
    ],takeaway:'固定样本或回放测试控制逻辑，真实模型效果另做评估。'},
  ]},
  {id:'ch04-verify',title:'4.6 可靠性与完成验收',scene:'llm-ch04-verify',sourceUrl:source,steps:[
    {title:'失败先分类，尤其别重放结果不明的写操作',anchor:'验证回路',lead:'超时可能只是响应丢失，重试前先查是否已执行。',points:[
      {label:'按因处理',text:'瞬时退避、参数修正、环境重建、拒权等待'},
      {label:'有副作用',text:'记录幂等键与请求结果，先查状态再决定'},
      {label:'无进展',text:'重复参数或错误且无新事实时触发重规划'},
    ],takeaway:'缩小范围、切换能力、独立评审或转人工应有明确依据。'},
    {title:'模型只申请完成，验收器给缺口与证据',anchor:'目标验收',lead:'验证失败进入反馈；风险越高，验收责任越明确。',animated:true,points:[
      {label:'验证组合',text:'结构、真实环境、确定性检查按任务组合'},
      {label:'质量责任',text:'开放结果可独立模型审阅，高影响由责任人确认'},
      {label:'缺口返回',text:'失败证据与可修复性决定修复、转交或结束'},
    ],takeaway:'单次完成门禁与跨版本评估是两件事，平台信号不替业务语义。'},
    {title:'可审批变更已完成，不等于生产已发布',anchor:'回看主线',lead:'完成条件跟随任务目标，交付可寻址证据与剩余动作。',points:[
      {label:'修复证据',text:'依赖无重引入、授权差异、测试扫描与独立评审'},
      {label:'变更准备',text:'变更单附影响、回滚方案和证据引用'},
      {label:'范围判定',text:'目标含发布才继续核验审批与真实部署状态'},
    ],takeaway:'Task维护版本、幂等、审批和产物；平台观测只是验收输入。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="模型说“修好了”，扫描却没结束？" sub="漏洞修复跨过工具、审批和多个执行者；聊天停止不是任务完成"/>
    <DiagramZone x={45} y={105} w={710} h={94} title="把一次判断组织成持续的任务过程" hue="paper">
      <Card x={65} y={128} w={200} h={49} title="离散模型判断" sub="下一步怎么做" hue="lavender"/>
      <Arrow points={[[265,152],[520,152]]} label="任务契约承接过程"/>
      <Card x={520} y={128} w={210} h={49} title="可恢复、可核验的交付" sub="证据决定是否结束" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={229} w={325} h={58} title="它到底做到哪，为什么停下？" sub="4.1 循环、状态与预算" hue="blue" onClick={jump('ch04-loop')}/>
    <Card x={425} y={229} w={325} h={58} title="先规划后修改，谁来强制？" sub="4.2 计划与阶段门禁" hue="yellow" onClick={jump('ch04-plan')}/>
    <Card x={50} y={319} w={325} h={58} title="分给别人后，谁对结果负责？" sub="4.3 隔离、委派与接管" hue="sage" onClick={jump('ch04-delegate')}/>
    <Card x={425} y={319} w={325} h={58} title="断网换实例，怎样正确接着做？" sub="4.4 稳定任务身份与续行点" hue="blue" onClick={jump('ch04-continue')}/>
    <Card x={50} y={409} w={325} h={58} title="加能力时，怎么不破坏原有控制？" sub="4.5 扩展挂点与契约测试" hue="lavender" onClick={jump('ch04-kernel')}/>
    <Card x={425} y={409} w={325} h={58} title="没报错、已停止，就能算完成？" sub="4.6 恢复策略与证据验收" hue="peach" onClick={jump('ch04-verify')}/>
  </>;
}

function Loop({paused}:{paused:boolean}) {
  return <>
    <Heading title="稳定循环：读状态，作判断，行动后再看事实" sub="示例：支付服务依赖升级；每一轮围绕当前缺口行动"/>
    <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
    <Card x={50} y={130} w={170} h={68} title="Prepare · 准备" sub="目标版本 / 当前缺口" hue="blue"/>
    <Card x={315} y={130} w={170} h={68} title="Model · 判断" sub="申请工具、等待或完成" hue="lavender"/>
    <Card x={580} y={130} w={170} h={68} title="Act · 行动" sub="受控修改依赖 / 测试" hue="yellow"/>
    <Arrow points={[[220,164],[315,164]]}/><Arrow points={[[485,164],[580,164]]}/>
    <StepBadge x={605} y={276} num={4}/><StepBadge x={340} y={276} num={5}/>
    <Card x={580} y={310} w={170} h={68} title="Observe · 观察" sub="标准化测试 / 扫描结果" hue="blue"/>
    <Arrow points={[[665,198],[665,310]]}/>
    <Arrow points={[[665,378],[665,443],[35,443],[35,220],[135,220],[135,198]]} animated paused={paused}/>
    <Tiny x={145} y={407} w={182} label="反馈写入权威任务状态"/>
    <Card x={315} y={310} w={170} h={68} title="Verify · 验收" sub="环境事实是否满足目标" hue="sage"/>
    <Arrow points={[[400,198],[400,310]]} label="完成申请"/>
    <Arrow points={[[315,362],[270,362],[270,233],[135,233],[135,198]]} dashed/>
    <Tiny x={400} y={420} w={146} label="通过 → COMPLETED" hue="#eaf3e8"/>
    <Arrow points={[[400,378],[400,407]]}/>
    <Caption y={472}>验收不通过：返回缺口；行动后观察：回到准备阶段</Caption>
  </>;
}

function Authority() {
  return <>
    <Heading title="权威状态：把进度从聊天记录里拿出来" sub="原文示例：payment-core 由 4.2.1 升级至 4.2.4"/>
    <DiagramZone x={45} y={110} w={255} h={310} title="只靠会话历史" hue="paper">
      <Card x={65} y={150} w={215} h={55} title="几百条消息" sub="模型说过 / 工具返回过"/>
      <Arrow points={[[172,205],[172,282]]} label="推测进度"/>
      <Card x={65} y={282} w={215} h={65} title="“看起来已经修好”" sub="缺少扫描通过的依据" hue="peach"/>
      <VerdictBadge x={67} y={377} ok={false} text="不能据此提交完成"/>
    </DiagramZone>
    <DiagramZone x={340} y={110} w={415} h={310} title="可机读任务对象：由系统持续更新" hue="yellow">
      <Card x={360} y={142} w={175} h={58} title="目标 / 已确认事实" sub="payment-core → 4.2.4" hue="sage"/>
      <Card x={555} y={142} w={180} h={58} title="阶段 / Todo" sub="实施中；独立评审待做" hue="blue"/>
      <Card x={360} y={228} w={175} h={58} title="产物 / 完成依据" sub="impact-report.md / 待扫描" hue="yellow"/>
      <Card x={555} y={228} w={180} h={58} title="阻塞 / 预算 / 子任务" sub="剩余步数与等待原因" hue="peach"/>
      <Arrow points={[[547,286],[547,333]]}/>
      <Card x={395} y={333} w={305} h={58} title="本轮任务视图" sub="给模型已核验的当前事实" hue="lavender"/>
    </DiagramZone>
    <Caption y={466}>“扫描还没过”是当前事实，不会被一句自述完成覆盖</Caption>
  </>;
}

function StateBudget() {
  return <>
    <Heading title="等待可恢复；终态必须明确；预算由系统控制" sub="运行层可据等待状态释放资源，界面也能准确解释进度"/>
    <Card x={305} y={104} w={190} h={52} title="RUNNING" sub="准备 / 推理 / 行动" hue="lavender"/>
    <DiagramZone x={45} y={220} w={330} h={195} title="可恢复：说明等待条件" hue="blue">
      <Tiny x={133} y={263} w={130} label="缺输入"/><Tiny x={287} y={263} w={130} label="等审批"/>
      <Tiny x={133} y={319} w={130} label="等外部事件"/><Tiny x={287} y={319} w={130} label="主动暂停"/>
      <Caption x={210} y={388}>条件满足 → 重建任务视图</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={220} w={330} h={195} title="结束：说明实际结果" hue="paper">
      <Card x={445} y={252} w={290} h={38} title="COMPLETED · 验收通过" hue="sage"/>
      <Card x={445} y={306} w={290} h={38} title="FAILED · 当前策略无法继续" hue="peach"/>
      <Card x={445} y={360} w={290} h={38} title="CANCELLED · 显式终止"/>
    </DiagramZone>
    <Arrow points={[[350,156],[350,185],[210,185],[210,220]]}/>
    <Arrow points={[[450,156],[450,185],[590,185],[590,220]]}/>
    <Tiny x={400} y={455} w={610} label="步骤 / 时间 / Token与费用 / 工具次数 / 子任务并发 / 高风险动作" hue="#fdf6df"/>
    <Caption y={490}>接近预算阈值先缩范围、停新委派；耗尽时交付未完成清单</Caption>
  </>;
}

function PlanChoices() {
  return <>
    <Heading title="任务结构越复杂，计划对象需要表达的约束越多" sub="三种控制方式按任务选择，不是成熟度阶梯"/>
    <DiagramZone x={45} y={115} w={210} h={300} title="轻量 Todo" hue="blue">
      <Card x={65} y={154} w={170} h={54} title="查影响 → 改版本" sub="目标明确 / 反馈快" hue="blue"/>
      <Tiny x={150} y={260} w={164} label="当前项：补测试"/>
      <Caption x={150} y={322}>只记可交付状态</Caption>
      <Caption x={150} y={368}>不记每次读文件</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={115} w={210} h={300} title="Plan Mode" hue="yellow">
      <Card x={315} y={154} w={170} h={54} title="先探索影响面" sub="环境未知 / 需要审阅" hue="yellow"/>
      <Arrow points={[[400,208],[400,282]]}/>
      <Card x={315} y={282} w={170} h={58} title="确认计划再执行" sub="权限模式随确认切换" hue="sage"/>
      <Caption x={400} y={382}>把探索与修改分开</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={115} w={210} h={300} title="Planner–Executor" hue="lavender">
      <Card x={565} y={154} w={170} h={54} title="规划者维护依赖" sub="分析通过 → 允许改版本" hue="lavender"/>
      <Arrow points={[[650,208],[650,282]]}/>
      <Card x={565} y={282} w={170} h={58} title="执行者逐项推进" sub="按阶段交证据" hue="blue"/>
      <Caption x={650} y={382}>长任务 / 多依赖</Caption>
    </DiagramZone>
    <Caption y={465}>新扫描推翻假设 → 记录触发事实，保留已完成项，修订剩余计划</Caption>
  </>;
}

function PlanMode() {
  return <>
    <Heading title="“计划没批准不能改代码”要成为系统事实" sub="原文 AgentScope 示例：Plan Mode + Task List"/>
    <DiagramZone x={45} y={120} w={310} h={295} title="探索模式 · 只读代码" hue="blue">
      <Card x={65} y={159} w={270} h={55} title="读取仓库 / 影响分析" sub="只开放读取与计划工具" hue="blue"/>
      <Arrow points={[[200,214],[200,285]]}/>
      <Card x={65} y={285} w={270} h={59} title="plan_write → plans/PLAN.md" sub="todo_write → Agent状态" hue="yellow"/>
      <VerdictBadge x={74} y={373} ok={false} text="代码写入不在白名单"/>
    </DiagramZone>
    <Card x={425} y={159} w={315} h={68} title="plan_exit · 人工确认" sub="责任人审阅范围、兼容与回滚风险" hue="peach"/>
    <Arrow points={[[335,314],[388,314],[388,193],[425,193]]}/>
    <Arrow points={[[582,227],[582,308]]} label="批准后切换权限"/>
    <Card x={425} y={308} w={315} h={68} title="执行模式 · 授权目录可写" sub="修改依赖、补测试，持续更新Todo" hue="sage"/>
    <Caption y={463}>计划和Todo跨调用保存；“请先规划”这句提示本身没有阻止写入的能力</Caption>
  </>;
}

function StageGates() {
  const stages=[
    {x:50,y:120,n:1,t:'影响分析',s:'模块 / 依赖链 / 实例',g:'核验版本与可追溯范围'},
    {x:300,y:120,n:2,t:'修复规划',s:'方案 / 风险 / 回滚',g:'责任人批准，开放写权限'},
    {x:550,y:120,n:3,t:'变更实施',s:'差异 / 锁文件 / 测试',g:'只在授权工作区修改'},
    {x:425,y:325,n:4,t:'独立验证',s:'测试 / 扫描 / 评审',g:'强制项通过或显式接受缺口'},
    {x:100,y:325,n:5,t:'发布准备',s:'变更单 / 窗口 / 回滚入口',g:'等待责任人审批'},
  ];
  return <>
    <Heading title="每一阶段都交产物，过门禁后再往下走" sub="门禁也是压缩上下文、人工接管与跨窗口续行的稳定边界"/>
    {stages.map(s=><g key={s.n}>
      <StepBadge x={s.x+95} y={s.y-20} num={s.n}/>
      <Card x={s.x} y={s.y} w={200} h={67} title={s.t} sub={s.s} hue={s.n===5?'sage':'blue'}/>
      <text x={s.x+100} y={s.y+96} textAnchor="middle" fontSize="11.5" fill="#776981">{s.g}</text>
    </g>)}
    <Arrow points={[[250,153],[300,153]]}/><Arrow points={[[500,153],[550,153]]}/>
    <Arrow points={[[750,153],[770,153],[770,290],[650,290],[650,358],[625,358]]}/>
    <Arrow points={[[425,358],[300,358]]}/>
    <Caption y={472}>发布准备不是自动发布；输出、证据位置、确认人缺一不可</Caption>
  </>;
}

function RoleIsolation() {
  return <>
    <Heading title="分工要隔离信息与权限，还要遵守依赖" sub="任务很短或频繁共享修改时，新增交接可能比省下的时间更多"/>
    <DiagramZone x={45} y={120} w={210} h={290} title="分析子任务" hue="blue">
      <Card x={65} y={160} w={170} h={60} title="依赖 / 代码探索" sub="相关文件；只读工具" hue="blue"/>
      <Card x={65} y={310} w={170} h={60} title="影响报告" sub="目标版本与来源"/>
      <Arrow points={[[150,220],[150,310]]}/>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={290} title="修复子任务" hue="yellow">
      <Card x={315} y={160} w={170} h={60} title="限定范围可写" sub="隔离分支；确认目标版本" hue="yellow"/>
      <Card x={315} y={310} w={170} h={60} title="固定补丁 + 测试" sub="形成可评审快照"/>
      <Arrow points={[[400,220],[400,310]]}/>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={290} title="独立评审子任务" hue="sage">
      <Card x={565} y={160} w={170} h={60} title="独立上下文" sub="只读固定差异与证据" hue="sage"/>
      <Card x={565} y={310} w={170} h={60} title="缺陷 / 证据缺口" sub="不修改被评审代码"/>
      <Arrow points={[[650,220],[650,310]]}/>
    </DiagramZone>
    <Arrow points={[[235,340],[275,340],[275,190],[315,190]]}/>
    <Arrow points={[[485,340],[525,340],[525,190],[565,190]]}/>
    <Caption y={462}>独立探索可并行；修改等版本确认；评审等差异与测试固定</Caption>
  </>;
}

function DelegationContract() {
  return <>
    <Heading title="委派保留责任，接管改变当前责任人" sub="都需要任务关系与状态记录，不能只发一句“交给你了”"/>
    <Card x={60} y={112} w={240} h={62} title="父任务：修复支付漏洞" sub="维护全局目标、计划与预算" hue="lavender"/>
    <DiagramZone x={410} y={112} w={335} h={225} title="子任务的可机读契约" hue="paper">
      <Tiny x={577} y={151} w={280} label="目标边界 / 已知事实 / 固定决定"/>
      <Tiny x={577} y={208} w={280} label="工具权限 / 预算 / 失败与升级规则"/>
      <Tiny x={577} y={265} w={280} label="输出结构 / 证据来源 / 父级验收条件"/>
    </DiagramZone>
    <Arrow points={[[300,143],[410,143]]}/>
    <Card x={60} y={276} w={240} h={62} title="受限子任务：评审补丁" sub="只读、独立上下文、有步骤上限" hue="blue"/>
    <Arrow points={[[410,307],[300,307]]}/>
    <Arrow points={[[90,276],[90,219],[180,219],[180,174]]} label="返回后父级验收"/>
    <DiagramZone x={60} y={397} w={685} h={65} title="Handoff · 控制权转移" hue="peach">
      <text x={402} y={435} textAnchor="middle" fontSize="13">新责任人接收目标、状态、恢复位置；记录责任人变更</text>
    </DiagramZone>
  </>;
}

function MergeResults() {
  return <>
    <Heading title="子任务产物是新反馈，不能直接变成主任务事实" sub="共享写入用隔离分支、对象级锁或补丁合并；避免互相覆盖"/>
    <Card x={50} y={115} w={210} h={65} title="评审子任务返回" sub="结果 / 输入版本 / 证据时间" hue="blue"/>
    <Arrow points={[[260,147],[335,147]]}/>
    <Card x={335} y={115} w={190} h={65} title="父任务校验" sub="Schema / 版本 / 验收条件" hue="yellow"/>
    <Arrow points={[[525,147],[590,147]]}/>
    <Card x={590} y={115} w={160} h={65} title="权威状态" sub="通过后才写入" hue="sage"/>
    <DiagramZone x={45} y={250} w={710} h={180} title="显式失败策略" hue="paper">
      <Card x={65} y={283} w={145} h={83} title="关键分析失败" sub="FAIL_FAST · 快停" hue="peach"/>
      <Card x={240} y={283} w={145} h={83} title="非关键探索" sub="BEST_EFFORT · 尽力" hue="blue"/>
      <Card x={415} y={283} w={145} h={83} title="瞬时故障" sub="重试或改派" hue="yellow"/>
      <Card x={590} y={283} w={145} h={83} title="业务需决定" sub="ESCALATE · 升级" hue="lavender"/>
      <Caption y={404}>旧代码上的评审结论，需要更新输入再验证</Caption>
    </DiagramZone>
    <Caption y={470}>父任务有权委派，不代表子任务自动获得父任务的全部授权</Caption>
  </>;
}

function AsyncTask({paused}:{paused:boolean}) {
  return <>
    <Heading title="一次扫描跨过连接断开与执行实例替换" sub="稳定 task_id + 事件游标 + 等待状态 + Continuation（续行点）"/>
    <StepBadge x={145} y={108} num={1}/><StepBadge x={400} y={108} num={2}/><StepBadge x={655} y={108} num={3}/>
    <Card x={50} y={135} w={190} h={62} title="客户端提交" sub="拿到task_id与事件游标" hue="blue"/>
    <Card x={305} y={135} w={190} h={62} title="Harness 启动扫描" sub="记录后台任务与父任务" hue="lavender"/>
    <Card x={560} y={135} w={190} h={62} title="外部扫描运行" sub="独立产出可查询结果" hue="yellow"/>
    <Arrow points={[[240,166],[305,166]]}/><Arrow points={[[495,166],[560,166]]}/>
    <Card x={305} y={295} w={190} h={68} title="WAITING_EVENT" sub="保存续行点，释放当前资源" hue="peach"/>
    <Arrow points={[[400,197],[400,295]]}/>
    <Card x={560} y={295} w={190} h={68} title="Runtime 收到完成事件" sub="重建任务视图，恢复循环" hue="sage"/>
    <Arrow points={[[655,197],[655,295]]} animated paused={paused}/>
    <Arrow points={[[495,329],[560,329]]}/>
    <Card x={50} y={295} w={190} h={68} title="客户端重新接入" sub="按游标取进度与产物" hue="blue"/>
    <Arrow points={[[655,363],[655,416],[145,416],[145,363]]}/>
    <Caption y={470}>连接可以断，当前计算资源可以释放；任务与恢复位置持续存在</Caption>
  </>;
}

function Continuation() {
  return <>
    <Heading title="跨窗口续行：保存一致继续点，恢复前再核对" sub="Continuation 保存控制语义；具体存储与上下文装配留给第05章"/>
    <Card x={50} y={118} w={200} h={65} title="旧窗口 / 旧进程" sub="先停止创建新行动" hue="blue"/>
    <Card x={550} y={118} w={200} h={65} title="新窗口 / 新实例" sub="从权威状态重建视图" hue="sage"/>
    <DiagramZone x={290} y={120} w={220} h={267} title="一致续行点" hue="yellow">
      <Tiny x={400} y={163} w={178} label="目标 / 当前计划"/>
      <Tiny x={400} y={217} w={178} label="事实 / 失败尝试"/>
      <Tiny x={400} y={271} w={178} label="产物引用 / 等待项"/>
      <Tiny x={400} y={325} w={178} label="剩余预算 / 权限模式"/>
    </DiagramZone>
    <Arrow points={[[250,150],[290,150]]}/><Arrow points={[[510,150],[550,150]]}/>
    <Card x={550} y={290} w={200} h={97} title="恢复核对" sub="外部动作 / 工作区 / 权限" hue="peach"/>
    <Arrow points={[[650,183],[650,290]]}/>
    <Caption x={150} y={293}>暂停：保存最新状态</Caption>
    <Caption x={150} y={335}>取消：向子任务传播</Caption>
    <Caption y={457}>已经发生的发布、写入、通知仍是事实；需要时补偿，不能随取消抹去</Caption>
  </>;
}

function ServiceBoundary() {
  return <>
    <Heading title="SDK复用执行内核，服务仍要有任务控制层" sub="原文 Qoder SDK 与 Cloud Agents 路径；产品示例不构成平台能力通用保证"/>
    <DiagramZone x={45} y={110} w={710} h={102} title="企业服务负责" hue="paper">
      <Card x={65} y={137} w={190} h={51} title="身份 / 任务队列" sub="租户边界与并发控制" hue="blue"/>
      <Card x={305} y={137} w={190} h={51} title="业务任务映射" sub="Task ↔ Session" hue="yellow"/>
      <Card x={545} y={137} w={190} h={51} title="幂等 / 审批 / 验收" sub="目标与成功标准" hue="peach"/>
    </DiagramZone>
    <Card x={60} y={284} w={195} h={65} title="SDK Worker A" sub="复用计划、模型与工具循环" hue="lavender"/>
    <Card x={310} y={284} w={195} h={65} title="SDK Worker B" sub="通过session_id恢复" hue="lavender"/>
    <Card x={560} y={284} w={180} h={65} title="Cloud Agents" sub="托管执行与Session" hue="sage"/>
    <Arrow points={[[157,212],[157,284]]}/><Arrow points={[[407,212],[407,284]]}/><Arrow points={[[650,212],[650,284]]}/>
    <Card x={185} y={408} w={300} h={49} title="共享 Session Store" sub="任意实例resume，接续同一会话" hue="blue"/>
    <Arrow points={[[157,349],[157,432],[185,432]]}/><Arrow points={[[407,349],[407,408]]}/>
    <Caption x={635} y={414}>托管减轻运行负担</Caption><Caption x={635} y={446}>业务责任仍在企业</Caption>
  </>;
}

function Middleware() {
  return <>
    <Heading title="稳定内核定迁移，扩展只在明确挂点给建议" sub="Middleware / Hook / Ability：读运行上下文，返回 Decision 或 Patch"/>
    <DiagramZone x={45} y={120} w={710} h={107} title="核心循环：统一提交权威状态" hue="lavender">
      {['Prepare','Model','Action','State','Verify'].map((t,i)=><Card key={t} x={66+i*140} y={151} w={110} h={47} title={t} hue="lavender"/>)}
    </DiagramZone>
    <DiagramZone x={45} y={315} w={710} h={119} title="生命周期扩展：声明顺序、范围、冲突与失败语义" hue="paper">
      <Card x={65} y={349} w={190} h={57} title="准备前 / 模型后" sub="路由、解析、无进展检测" hue="blue"/>
      <Card x={305} y={349} w={190} h={57} title="行动前 / 状态后" sub="预算、结果标准化、检查点" hue="yellow"/>
      <Card x={545} y={349} w={190} h={57} title="验收前后" sub="选择验收器、返回缺口" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[755,375],[775,375],[775,174],[755,174]]}/>
    <Caption y={475}>扩展不绕过统一行动检查，不隐改目标，不各自维护一份权威状态</Caption>
  </>;
}

function KernelTests() {
  return <>
    <Heading title="把模型输出固定，才能单独测执行内核的控制" sub="强制中断点：补丁已写入，但原测试任务结果还未返回"/>
    <Card x={55} y={115} w={190} h={65} title="录制回放 / 固定样本" sub="替代模型的非确定性输出" hue="blue"/>
    <Card x={310} y={115} w={180} h={65} title="原任务已写补丁" sub="测试task_id已记录" hue="yellow"/>
    <Arrow points={[[245,147],[310,147]]}/>
    <Card x={555} y={115} w={190} h={65} title="强制中断再恢复" sub="先查询原测试任务" hue="sage"/>
    <Arrow points={[[490,147],[555,147]]}/>
    <DiagramZone x={45} y={265} w={710} h={168} title="四类可重复的契约检查" hue="paper">
      <Card x={65} y={302} w={145} h={77} title="状态迁移" sub="合法事件 / 取消传播" hue="blue"/>
      <Card x={240} y={302} w={145} h={77} title="扩展顺序" sub="冲突 / 短路稳定" hue="lavender"/>
      <Card x={415} y={302} w={145} h={77} title="恢复接续" sub="不重复外部副作用" hue="sage"/>
      <Card x={590} y={302} w={145} h={77} title="预算与边界" sub="到阈值按策略收敛" hue="peach"/>
      <Caption y={410}>恢复后不再改一次补丁，也不重新启动发布</Caption>
    </DiagramZone>
    <Caption y={470}>这些测试证明控制契约；真实模型端到端效果另由评估验证</Caption>
  </>;
}

function Reliability() {
  return <>
    <Heading title="先分清失败原因，再决定重试、修正还是等待" sub="网络超时和权限拒绝不是同一种故障，处理方式也不同"/>
    <DiagramZone x={45} y={110} w={330} h={305} title="可诊断失败 → 对应策略" hue="paper">
      <Card x={65} y={144} w={290} h={44} title="瞬时故障 → 有界退避" hue="blue"/>
      <Card x={65} y={207} w={290} h={44} title="参数错误 / 缺环境 → 修正 / 重建" hue="yellow"/>
      <Card x={65} y={270} w={290} h={44} title="权限拒绝 / 业务缺口 → 等待或终止" hue="peach"/>
      <Card x={65} y={333} w={290} h={54} title="无新事实却重复探索 → 重规划" sub="必要时缩范围、独立评审或转人工" hue="lavender"/>
    </DiagramZone>
    <DiagramZone x={425} y={110} w={330} h={305} title="有副作用且结果不明：先查证" hue="sage">
      <Card x={445} y={144} w={290} h={54} title="发布请求超时" sub="也可能已执行，只是响应丢失" hue="peach"/>
      <Arrow points={[[590,198],[590,267]]}/>
      <Card x={445} y={267} w={290} h={55} title="按幂等键 / 请求记录查状态" sub="确认上次动作究竟有没有发生" hue="blue"/>
      <VerdictBadge x={457} y={366} ok={false} text="未证明未执行，不直接重复"/>
    </DiagramZone>
    <Caption y={467}>切换模型、工具或环境也要记录：权限、能力和结果质量可能变化</Caption>
  </>;
}

function VerifyLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="完成是系统提交的状态，不是模型的一句判断" sub="验收强度随风险组合；Verifier返回缺口、失败证据与可修复性"/>
    <Card x={50} y={118} w={180} h={65} title="模型申请完成" sub="“补丁和报告已生成”" hue="lavender"/>
    <Arrow points={[[230,150],[310,150]]}/>
    <Card x={310} y={118} w={180} h={65} title="授权验收器" sub="核对当前任务成功条件" hue="yellow"/>
    <Arrow points={[[490,150],[570,150]]}/>
    <Card x={570} y={118} w={180} h={65} title="证据通过后提交" sub="COMPLETED + Outcome" hue="sage"/>
    <DiagramZone x={45} y={270} w={710} h={150} title="按结果与风险选择验收组合" hue="paper">
      <Tiny x={145} y={310} w={160} label="结构：Schema与文件"/>
      <Tiny x={400} y={310} w={190} label="环境：真实系统与差异"/>
      <Tiny x={655} y={310} w={160} label="确定性：规则与测试"/>
      <Tiny x={245} y={377} w={235} label="独立模型：开放质量与遗漏"/>
      <Tiny x={560} y={377} w={235} label="责任人：高影响审阅与签署"/>
    </DiagramZone>
    <Arrow points={[[400,183],[400,225],[140,225],[140,183]]} label="失败缺口 → 新反馈" animated paused={paused}/>
    <Caption y={469}>能修复则继续；不能继续则转交或失败，不能把停止直接当成功</Caption>
  </>;
}

function Evidence() {
  return <>
    <Heading title="同一补丁，两种目标，对应不同完成条件" sub="本章原文交付：change_ready_for_approval；剩余动作为审批与发布窗口"/>
    <DiagramZone x={45} y={110} w={710} h={145} title="共同证据包：能定位到真实产物" hue="paper">
      <Card x={65} y={147} w={200} h={62} title="依赖 / 授权差异" sub="无传递重引入；范围符合计划" hue="blue"/>
      <Card x={300} y={147} w={200} h={62} title="测试 / 扫描 / 评审" sub="强制项通过；无阻断问题" hue="sage"/>
      <Card x={535} y={147} w={200} h={62} title="变更单 CR-18427" sub="影响 / 回滚 / 证据引用" hue="yellow"/>
      <Caption y={238}>Artifact引用可寻址；平台Trace与监控提供运行信号</Caption>
    </DiagramZone>
    <Card x={65} y={333} w={300} h={80} title="目标：形成可审批变更" sub="证据齐全 → 可判本任务完成" hue="sage"/>
    <Card x={435} y={333} w={300} h={80} title="目标：包含真实发布" sub="继续核验审批与真实部署状态" hue="peach"/>
    <Arrow points={[[215,255],[215,333]]}/><Arrow points={[[585,255],[585,333]]}/>
    <Caption y={459}>AgentCore等平台的观测与评估，不替企业定义业务完成语义</Caption>
    <SourceLink x={400} y={487} url={source}>原文4.6：验证强度、完成证据与平台边界</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch04-overview':[{label:'任务持续过程的痛点与六个可点击问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch04-loop':[
    {label:'五阶段任务循环与实际反馈路径',render:paused=><Loop paused={paused}/>},
    {label:'聊天历史与权威任务对象的内部对照',render:()=> <Authority/>},
    {label:'可恢复等待状态与多维预算终态边界',render:()=> <StateBudget/>},
  ],
  'llm-ch04-plan':[
    {label:'Todo计划模式与规划执行分离的适用机制',render:()=> <PlanChoices/>},
    {label:'只读探索到人工确认和可写执行的权限切换',render:()=> <PlanMode/>},
    {label:'五阶段修复产物及进入下一阶段的门禁',render:()=> <StageGates/>},
  ],
  'llm-ch04-delegate':[
    {label:'分析修复评审的上下文权限与先后依赖',render:()=> <RoleIsolation/>},
    {label:'父子任务委派契约与Handoff责任转移',render:()=> <DelegationContract/>},
    {label:'子结果合并校验与四类失败传播策略',render:()=> <MergeResults/>},
  ],
  'llm-ch04-continue':[
    {label:'后台扫描跨连接和实例的异步恢复流',render:paused=><AsyncTask paused={paused}/>},
    {label:'一致续行点内部内容与恢复核对机制',render:()=> <Continuation/>},
    {label:'SDK共享会话和平台托管的企业服务边界',render:()=> <ServiceBoundary/>},
  ],
  'llm-ch04-kernel':[
    {label:'稳定循环内核与生命周期扩展挂点',render:()=> <Middleware/>},
    {label:'固定模型输入后在安全点强制中断的契约测试',render:()=> <KernelTests/>},
  ],
  'llm-ch04-verify':[
    {label:'按失败类型恢复与副作用结果不明时先查证',render:()=> <Reliability/>},
    {label:'申请完成到验收失败反馈和证据通过的闭环',render:paused=><VerifyLoop paused={paused}/>},
    {label:'可审批变更与真实发布的不同完成证据',render:()=> <Evidence/>},
  ],
};
