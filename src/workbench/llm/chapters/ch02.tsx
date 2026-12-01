import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html';
const guide='https://aliyun.github.io/ai-agent-handbook/architecture/';
export const sourceUrls:string[]=[source,guide];

export const lessons:Lesson[]=[
  {id:'ch02-guide',title:'本章导读',scene:'llm-ch02-guide',isOverview:true,sourceUrl:guide,steps:[
    {title:'组件都买齐了，为什么仍然不可靠？',anchor:'三种视图',lead:'架构先划清责任，再为自主性补齐保障。',points:[
      {label:'能力遗漏',text:'组件图回答有什么，不能替代责任分工'},
      {label:'责任混乱',text:'平台图明确执行、资源和策略分别归谁'},
      {label:'演示陷阱',text:'生命周期图把发布、证据与改进连起来'},
    ],takeaway:'按任务风险选择最低充分架构，不以组件数量判成熟。'},
  ]},
  {id:'ch02-views',title:'2.1 三视图定责任',scene:'llm-ch02-views',sourceUrl:source,steps:[
    {title:'同一个状态库，要回答三个不同问题',anchor:'责任全景',lead:'三个视图互补，不能由一个推导出另一个。',points:[
      {label:'组件视图',text:'状态库保存任务事实，支持恢复'},
      {label:'平台视图',text:'资源方管理一致性、租户与保留期'},
      {label:'生命周期',text:'运行写入证据，调优读取并复现问题'},
    ],takeaway:'组件齐全，不代表责任清楚或变更可控。'},
    {title:'五个责任域围绕一次任务咬合',anchor:'安全横切',lead:'责任域表示分工，不是严格调用栈或建设顺序。',points:[
      {label:'业务与构建',text:'业务定目标验收，编排组织模型和能力'},
      {label:'运行与控制',text:'运行承载任务，控制定义允许哪些动作'},
      {label:'调优',text:'分析生产证据，交回候选变更而非直改生产'},
    ],takeaway:'业务与应用定义问题，不属于广义 Harness。'},
    {title:'安全责任贯穿每一次边界交接',anchor:'构建编排',lead:'安全分析只是一个环节，无法包办系统安全。',points:[
      {label:'设计构建',text:'先定义风险，再实现约束与验证'},
      {label:'运行控制',text:'隔离、身份、权限和审计共同约束行动'},
      {label:'调优验证',text:'用安全评估、红队和仿真检查措施有效性'},
    ],takeaway:'增加工具和凭证时，同时检查影响范围与验证能力。'},
  ]},
  {id:'ch02-core',title:'2.2 编排与信息边界',scene:'llm-ch02-core',sourceUrl:source,steps:[
    {title:'模型可替换，整套任务行为仍要回归',anchor:'任务循环',lead:'协议能兼容，不代表多步任务能力等价。',points:[
      {label:'路由依据',text:'任务类型、预算、数据边界与负载'},
      {label:'评估维度',text:'任务能力、上下文、工具稳定性和运营边界'},
      {label:'组合验证',text:'模型与编排一起测，检查中间约束是否保留'},
    ],takeaway:'降级模型返回合法参数，也可能执行出错误结果。'},
    {title:'编排持有任务语义，运行时保障持续执行',anchor:'信息分流',lead:'下一步做什么，与在哪个实例执行需要解耦。',animated:true,points:[
      {label:'编排',text:'重建上下文、判断动作、审批与终止'},
      {label:'运行时',text:'排队、分配实例、恢复检查点和回收配额'},
      {label:'接口',text:'通过任务与外部状态交接，避免绑定实例内存'},
    ],takeaway:'模型变强后也应重新评估旧脚手架，必要时简化。'},
    {title:'当前所见与任务事实，不能混成一份聊天',anchor:'经验知识',lead:'上下文会重建，任务事实必须独立持久化。',points:[
      {label:'Context',text:'为本次决策选择指令、摘要和相关结果'},
      {label:'State',text:'保存计划、工具状态与检查点，支撑恢复'},
      {label:'压缩边界',text:'摘要与截断不能改写已发生的任务事实'},
    ],takeaway:'让实例和上下文可替换，让事实保持可追溯。'},
    {title:'经验、知识、方法，三种资产分别治理',anchor:'受控行动',lead:'同放一个向量库，不能代替不同的治理规则。',points:[
      {label:'Memory',text:'运行产生的经验，要设写入门槛和遗忘机制'},
      {label:'Knowledge',text:'组织既有知识，要跟随来源权限和更新周期'},
      {label:'Skill',text:'任务方法作为版本化资产，可验证与回滚'},
    ],takeaway:'按需把有用资产送入上下文，而非整库塞入窗口。'},
  ]},
  {id:'ch02-action',title:'2.3 行动与恢复边界',scene:'llm-ch02-action',sourceUrl:source,steps:[
    {title:'发现能力，到真正执行之间有六道关',anchor:'隔离边界',lead:'工具描述、连接协议和执行环境各负不同责任。',points:[
      {label:'请求前',text:'选能力，再检查身份权限与参数'},
      {label:'执行后',text:'隔离执行后校验结果，记录状态与审计'},
      {label:'协议',text:'MCP 发现能力，A2A 交换委派与任务状态'},
    ],takeaway:'知道工具、参数合法、命令成功，都不能替代授权验收。'},
    {title:'沙箱控制可达范围，审批判断是否应做',anchor:'持久恢复',lead:'技术隔离、动作授权、业务意图与结果正确需分别检查。',points:[
      {label:'技术隔离',text:'控制文件、进程、网络、资源和凭证注入'},
      {label:'动作授权',text:'按身份资源判断，业务高风险处需要审批'},
      {label:'结果验证',text:'执行成功后核对交付与外部环境变化'},
    ],takeaway:'按风险选择进程、容器或更强隔离，隔离不等于批准。'},
    {title:'实例重启后，从持久事实恢复同一任务',anchor:'平台三面',lead:'不同持久对象需要不同的一致性和保留保证。',points:[
      {label:'事实与接点',text:'事件日志和检查点需要顺序与一致性'},
      {label:'工作与交付',text:'工作区可快照回滚，制品可寻址保留'},
      {label:'恢复',text:'新实例读取进度，核对外部结果后继续'},
    ],takeaway:'重启进程解决可用性，正确续跑还要理解任务状态。'},
  ]},
  {id:'ch02-platform',title:'2.4 平台落位与选型',scene:'llm-ch02-platform',sourceUrl:source,steps:[
    {title:'执行、资源、控制，三面分工才能明确',anchor:'策略分发',lead:'集中定义策略，分布执行判定，异步汇回审计。',points:[
      {label:'执行面',text:'Worker、队列、沙箱和网关数据路径'},
      {label:'数据资源',text:'保存任务事实，并提供模型、工具和知识'},
      {label:'控制面',text:'管理版本、租户、身份、预算、评估与审计'},
    ],takeaway:'执行实例可以失败，不能持有任务唯一真实状态。'},
    {title:'三个网关粒度，别把成本和权限混成一条策略',anchor:'部署取舍',lead:'网关能力可合并，治理对象仍须清楚区分。',points:[
      {label:'模型粒度',text:'路由、协议适配、限流、容灾和 Token 成本'},
      {label:'工具粒度',text:'工具注册、凭证托管、访问控制和审计'},
      {label:'任务粒度',text:'Agent 路由、会话连续性、租户配额和预算'},
    ],takeaway:'高风险撤权需补强刷新、短期凭证或集中校验。'},
    {title:'把共享保障交给平台，把差异保留给业务',anchor:'发布单元',lead:'部署形态取决于数据边界、定制需求和运营能力。',points:[
      {label:'轻量起步',text:'内嵌 SDK 简单，但状态密钥与策略容易分散'},
      {label:'托管组合',text:'托管节省运营；私有执行面守住域内数据'},
      {label:'自行运营',text:'全自托管可控性强，需要长期平台团队投入'},
    ],takeaway:'平台提供安全默认路径，应用保留业务组合选择权。'},
  ]},
  {id:'ch02-lifecycle',title:'2.5 发布与证据闭环',scene:'llm-ch02-lifecycle',sourceUrl:source,steps:[
    {title:'发布的不只是代码，而是一套可追溯组合',anchor:'五阶段',lead:'Agent Release 绑定影响行为的六类要素。',points:[
      {label:'认知与编排',text:'模型路由预算、编排代码配置和终止条件'},
      {label:'信息与能力',text:'提示词知识技能版本、工具权限与凭证范围'},
      {label:'环境与验证',text:'运行隔离配置、数据集、评估器与准入阈值'},
    ],takeaway:'生产任务绑定发布版本，失败才有可复现的起点。'},
    {title:'五阶段相互反馈，治理贯穿每个阶段',anchor:'受控改进',lead:'运行事实驱动下一版，边界错了要回到架构。',animated:true,points:[
      {label:'架构构建',text:'先定风险与边界，再形成可评估的候选版本'},
      {label:'运行治理',text:'产生状态轨迹成本，执行策略并发现风险'},
      {label:'调优反馈',text:'生成实验与补丁；结构风险返回架构决策'},
    ],takeaway:'治理不是上线之后补流程，要落进策略、接口和数据。'},
    {title:'生产轨迹生成补丁，补丁重新过发布门禁',anchor:'回到架构',lead:'候选改进需评估、检查、版本化与可回滚发布。',animated:true,points:[
      {label:'证据',text:'轨迹、失败案例与反馈进入数据集和评估'},
      {label:'变更',text:'补丁回到构建，回归与安全检查后形成新版本'},
      {label:'发布',text:'经门禁灰度上线，观察并保留回滚能力'},
    ],takeaway:'在线实验是取证通道，不能成为绕过门禁的发布捷径。'},
    {title:'是修一个提示词，还是必须重新定边界？',anchor:'回到导读',lead:'用风险来源判断改动层级，选择最低充分架构。',points:[
      {label:'局部失误',text:'参数或上下文选择问题，形成可测的候选补丁'},
      {label:'结构失误',text:'形态或权限模型错误，返回架构评审'},
      {label:'补齐条件',text:'明确何时需要持久状态、隔离和共享治理'},
    ],takeaway:'架构的价值是让每份自主性都有边界、证据与验证。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="演示能完成，换模型、换实例、扩租户就失控？" sub="不是继续堆组件，而是先把能力、责任与变更路径分清"/>
    <DiagramZone x={50} y={103} w={700} h={90} title="四种常被演示掩盖的边界错误" hue="peach">
      <Tiny x={145} y={148} w={150} label="模型 ≠ 全套系统"/>
      <Tiny x={315} y={148} w={150} label="编排 ≠ 运行实例"/>
      <Tiny x={485} y={148} w={150} label="上下文 ≠ 任务事实"/>
      <Tiny x={655} y={148} w={150} label="发现工具 ≠ 获准"/>
    </DiagramZone>
    <Card x={50} y={230} w={330} h={65} title="一座状态库，为什么要画三次？" sub="辨认能力、平台责任与生命周期位置" hue="blue" onClick={jump('ch02-views')}/>
    <Card x={420} y={230} w={330} h={65} title="换模型，为什么连恢复都出错？" sub="拆开任务编排、上下文与持久事实" hue="lavender" onClick={jump('ch02-core')}/>
    <Card x={50} y={325} w={330} h={65} title="沙箱里成功，就能改生产吗？" sub="把授权、隔离、结果核验分清" hue="peach" onClick={jump('ch02-action')}/>
    <Card x={420} y={325} w={330} h={65} title="哪些自己做，哪些交给平台？" sub="三平面、网关与部署形态的取舍" hue="sage" onClick={jump('ch02-platform')}/>
    <Card x={220} y={420} w={360} h={55} title="调优补丁怎样变成可信的新版本？" sub="从发布组合到证据驱动的受控改进" hue="yellow" onClick={jump('ch02-lifecycle')}/>
  </>;
}

function ThreeViews() {
  return <>
    <Heading title="同一个 State Store，三张图回答三种问题" sub="组件齐全 ≠ 责任明确 ≠ 变更可控"/>
    <DiagramZone x={45} y={115} w={220} h={310} title="组件 · 有什么用" hue="blue">
      <Card x={70} y={155} w={170} h={60} title="State Store" sub="任务事实的持久化能力" hue="yellow"/>
      <Arrow points={[[155,215],[155,285]]}/>
      <Card x={70} y={285} w={170} h={60} title="恢复任务" sub="读计划 / 工具状态 / 接点"/>
      <Caption x={155} y={395}>检查能力是否遗漏</Caption>
    </DiagramZone>
    <DiagramZone x={290} y={115} w={220} h={310} title="平台 · 谁来管" hue="sage">
      <DiagramZone x={310} y={165} w={180} h={190} title="数据与资源面" hue="paper">
        <Card x={325} y={205} w={150} h={55} title="State Store" hue="yellow"/>
        <Caption x={400} y={300}>一致性 / 租户 / 保留期</Caption>
        <Caption x={400} y={330}>明确资源方与责任人</Caption>
      </DiagramZone>
      <Caption x={400} y={395}>检查责任是否缺位</Caption>
    </DiagramZone>
    <DiagramZone x={535} y={115} w={220} h={310} title="生命周期 · 如何用" hue="lavender">
      <Card x={560} y={155} w={170} h={55} title="运行写入事实" sub="事件 / Checkpoint" hue="blue"/>
      <Arrow points={[[645,210],[645,280]]}/>
      <Card x={560} y={280} w={170} h={65} title="调优读取证据" sub="复现失败 / 对比新版本" hue="yellow"/>
      <Caption x={645} y={395}>检查改进能否被证明</Caption>
    </DiagramZone>
    <Caption y={465}>先说明当前在讨论哪张图，再讨论某个组件的位置</Caption>
  </>;
}

function Domains() {
  return <>
    <Heading title="五个责任域，围绕交付形成主线与反馈" sub="业务定义为什么做；模型之外的工程能力归入广义 Harness"/>
    <Card x={60} y={100} w={440} h={58} title="业务与应用：目标、触发、验收" sub="对话 / API / 消息 / 定时与事件" hue="sage"/>
    <DiagramZone x={40} y={200} w={480} h={240} title="Model + 广义 Harness 的工程责任" hue="paper">
      <Card x={65} y={235} w={430} h={65} title="构建编排：Model + Loop + Context + 能力定义" sub="绑定能力，决定下一步与终止条件" hue="lavender"/>
      <Card x={65} y={355} w={430} h={60} title="生产运行：调度、状态、工作区、隔离与恢复" sub="真正运行工具、浏览器、Shell 与外部操作" hue="blue"/>
      <Arrow points={[[280,300],[280,355]]}/>
    </DiagramZone>
    <Arrow points={[[280,158],[280,235]]}/>
    <Card x={570} y={120} w={185} h={95} title="治理与控制" sub="版本 / 身份 / 策略 / 审计" hue="peach"/>
    <Card x={570} y={340} w={185} h={95} title="调优" sub="证据 / 评估 / 候选变更" hue="yellow"/>
    <Arrow points={[[570,170],[540,170],[540,267],[495,267]]} dashed/>
    <Arrow points={[[570,193],[552,193],[552,385],[495,385]]} dashed/>
    <Arrow points={[[495,398],[570,398]]}/>
    <Arrow points={[[662,340],[662,215]]} label="变更证据" dashed/>
    <Caption y={475}>调优不直改生产：候选变更回到构建，经过治理门禁</Caption>
  </>;
}

function Security() {
  const rows=[['业务','风险与验收边界','允许查账，付款须审批'],['构建','安全约束与结果验证','参数校验，检查目标账户'],['运行','隔离与执行控制','限制网络和凭证可达范围'],['治理','身份、策略与审计','谁批准了哪笔操作'],['调优','安全评估与仿真','检查越权尝试是否被阻断']];
  return <>
    <Heading title="Security 不是最末端的一张检查单" sub="以付款助手为示意：每个责任域都要给出自己的安全回答"/>
    <rect x={55} y={105} width={690} height={330} rx={18} fill="#fff6ed" stroke="#66514b" strokeWidth={2}/>
    {rows.map(([name,duty,example],i)=><g key={name}>
      <StepBadge x={88} y={140+i*60} num={i+1}/>
      <text x={125} y={145+i*60} fontSize={15} fontWeight={700}>{name}</text>
      <text x={220} y={145+i*60} fontSize={14} fill="#66514b">{duty}</text>
      <text x={465} y={145+i*60} fontSize={14} fill="#66514b">{example}</text>
      {i<4&&<path d={`M115 ${168+i*60}H720`} stroke="#d9c4b5"/>}
    </g>)}
    <Caption y={465}>调优侧的 Security Analysis 验证措施，不替其他责任域承担安全</Caption>
  </>;
}

function ModelRouting() {
  return <>
    <Heading title="模型路由改变的是行为，不只是接口地址" sub="规划、摘要与评审可用不同模型；每条降级路径都要连同编排回归"/>
    <Card x={55} y={130} w={150} h={65} title="任务与约束" sub="预算 / 数据边界 / 负载" hue="sage"/>
    <Card x={315} y={130} w={170} h={65} title="Model Router" sub="按需求选认知能力" hue="lavender"/>
    <Arrow points={[[205,162],[315,162]]}/>
    <Card x={595} y={100} w={150} h={55} title="规划模型" sub="目标分解 / 多步推理" hue="blue"/>
    <Card x={595} y={190} w={150} h={55} title="摘要模型" sub="筛选信息 / 控制成本" hue="yellow"/>
    <Arrow points={[[485,150],[540,150],[540,127],[595,127]]}/>
    <Arrow points={[[485,175],[540,175],[540,217],[595,217]]}/>
    <DiagramZone x={55} y={300} w={690} h={130} title="完整 Harness 回归：不能只检查 Schema" hue="paper">
      <VerdictBadge x={80} y={330} ok={false} text="合法调用，丢了中间约束"/>
      <VerdictBadge x={425} y={330} ok text="全过程与最终结果都达标"/>
      <Caption x={228} y={397}>接口成功 ≠ 任务正确</Caption>
      <Caption x={572} y={397}>检查上下文、工具纠错与运营边界</Caption>
    </DiagramZone>
    <Caption y={465}>模型可替换；与旧模型配套的补偿性脚手架也需要重评</Caption>
  </>;
}

function Orchestration({paused}:{paused:boolean}) {
  return <>
    <Heading title="编排管任务语义，Runtime 管持续运行" sub="交接的是任务与状态；不把业务循环绑进某个 Worker 的内存"/>
    <DiagramZone x={45} y={112} w={435} h={280} title="Harness 编排层" hue="lavender">
      <Card x={70} y={155} w={150} h={60} title="构造上下文" sub="指令 / 摘要 / 按需能力" hue="blue"/>
      <Card x={300} y={155} w={150} h={60} title="模型判断" sub="计划 / 动作 / 终止" hue="lavender"/>
      <Card x={300} y={295} w={150} h={60} title="权限钩子与验证" sub="审批 / 参数 / 预算" hue="peach"/>
      <Card x={70} y={295} w={150} h={60} title="接收结果" sub="分类错误 / 更新进度" hue="yellow"/>
      <Arrow points={[[220,185],[300,185]]}/><Arrow points={[[375,215],[375,295]]}/>
      <Arrow points={[[300,325],[220,325]]}/><Arrow points={[[145,295],[145,215]]} animated paused={paused}/>
    </DiagramZone>
    <DiagramZone x={550} y={112} w={205} h={280} title="Runtime" hue="blue">
      <Card x={575} y={155} w={155} h={60} title="队列与 Worker" sub="调度 / 并发 / 超时" hue="blue"/>
      <Card x={575} y={295} w={155} h={60} title="接点与资源" sub="恢复 / 取消 / 回收" hue="yellow"/>
      <Arrow points={[[652,215],[652,295]]}/>
    </DiagramZone>
    <Arrow points={[[450,325],[575,325]]} label="任务 / 状态"/>
    <Caption y={440}>结束前还要核验结果；完成、失败、待审批都有明确停止条件</Caption>
    <Caption y={473}>Runtime 更换实例，不应迫使编排逻辑重写</Caption>
  </>;
}

function ContextState() {
  return <>
    <Heading title="上下文是当前视野，State 是已发生的事实" sub="换窗口、做摘要或中断实例，都不应改写任务进度"/>
    <DiagramZone x={45} y={110} w={320} h={310} title="本次调用 · Context" hue="blue">
      <Card x={70} y={155} w={270} h={55} title="指令 + 任务 + 相关摘要" sub="只放当前判断所需信息" hue="blue"/>
      <Tiny x={205} y={265} w={235} label="检索 / 结果卸载 / 按需披露"/>
      <Arrow points={[[205,210],[205,252]]}/>
      <Card x={100} y={330} w={210} h={55} title="新窗口重建视野" sub="不是恢复事实的唯一来源" hue="paper"/>
      <Arrow points={[[205,278],[205,330]]}/>
    </DiagramZone>
    <DiagramZone x={435} y={110} w={320} h={310} title="任务级 · State" hue="yellow">
      <Card x={460} y={155} w={270} h={55} title="计划 / Todo / 工具调用状态" sub="持久化、顺序与一致性" hue="yellow"/>
      <Card x={460} y={290} w={270} h={75} title="Checkpoint：已读 A，待核对 B" sub="实例更换后仍可定位同一任务" hue="sage"/>
      <Arrow points={[[595,210],[595,290]]}/>
    </DiagramZone>
    <Arrow points={[[435,327],[365,327]]} label="按需读取"/>
    <Caption y={465}>压缩可改变表达长度，不能让“已执行”变成“未执行”</Caption>
  </>;
}

function Assets() {
  return <>
    <Heading title="同样能检索，写入来源与治理方式却不同" sub="三类资产按需进入 Context，而非混进一个无差别的记忆库"/>
    <DiagramZone x={40} y={115} w={220} h={245} title="Memory · 过去经验" hue="yellow">
      <Card x={60} y={155} w={180} h={55} title="运行生成" sub="偏好 / 决策 / 任务经验" hue="yellow"/>
      <Arrow points={[[150,210],[150,265]]}/>
      <Card x={60} y={265} w={180} h={60} title="写入门槛 + 遗忘" sub="防错误经验反复被沿用"/>
    </DiagramZone>
    <DiagramZone x={290} y={115} w={220} h={245} title="Knowledge · 外部知识" hue="blue">
      <Card x={310} y={155} w={180} h={55} title="组织内容同步" sub="规范 / 产品文档 / 索引" hue="blue"/>
      <Arrow points={[[400,210],[400,265]]}/>
      <Card x={310} y={265} w={180} h={60} title="权限过滤 + 更新" sub="保留出处，避免越权过期"/>
    </DiagramZone>
    <DiagramZone x={540} y={115} w={220} h={245} title="Skill · 可复用方法" hue="sage">
      <Card x={560} y={155} w={180} h={55} title="发布任务方法" sub="说明 / 脚本 / 模板 / 检查" hue="sage"/>
      <Arrow points={[[650,210],[650,265]]}/>
      <Card x={560} y={265} w={180} h={60} title="版本化 + 验证" sub="可发布、复用与回滚"/>
    </DiagramZone>
    <path d="M150 360V395H650V360M400 360V395" fill="none" stroke="#65596c" strokeWidth={2}/>
    <Arrow points={[[400,395],[400,425]]}/>
    <Tiny x={400} y={440} w={320} label="Context：此刻只取与任务相关的部分"/>
    <Caption y={480}>共享存储产品可以，治理责任不能因此合并</Caption>
  </>;
}

function SixGates() {
  return <>
    <Heading title="一次受控行动，走完六个环节才算闭合" sub="Tool 定能力；Protocol 定连接；Environment 承担真实影响"/>
    <StepBadge x={135} y={110} num={1}/><StepBadge x={400} y={110} num={2}/><StepBadge x={665} y={110} num={3}/>
    <Card x={55} y={140} w={160} h={65} title="选择能力" sub="Tool / MCP / A2A" hue="lavender"/>
    <Card x={320} y={140} w={160} h={65} title="身份与权限" sub="当前主体 / 资源 / 策略" hue="peach"/>
    <Card x={585} y={140} w={160} h={65} title="参数校验" sub="Schema / 范围 / 语义" hue="yellow"/>
    <Arrow points={[[215,172],[320,172]]}/><Arrow points={[[480,172],[585,172]]}/>
    <StepBadge x={135} y={300} num={4}/><StepBadge x={400} y={300} num={5}/><StepBadge x={665} y={300} num={6}/>
    <Card x={55} y={330} w={160} h={65} title="隔离环境执行" sub="浏览器 / Shell / API" hue="blue"/>
    <Card x={320} y={330} w={160} h={65} title="结果校验" sub="是否符合业务目标" hue="sage"/>
    <Card x={585} y={330} w={160} h={65} title="状态与审计" sub="事实 / 结果 / 责任追溯" hue="yellow"/>
    <Arrow points={[[665,205],[665,250],[180,250],[180,330]]}/>
    <Arrow points={[[215,362],[320,362]]}/><Arrow points={[[480,362],[585,362]]}/>
    <Caption y={450}>三类常见错认：发现当授权、参数合法当意图正确、成功当安全</Caption>
    <text x="400" y="478" textAnchor="middle" fontSize="11.5" fill="#776981">六环节来自本章受控行动边界</text>
  </>;
}

function Sandbox() {
  return <>
    <Heading title="在沙箱里能做，不等于业务上应该做" sub="以数据库变更为示意，四种检查分别回答四个问题"/>
    <DiagramZone x={45} y={112} w={330} h={310} title="Sandbox · 技术可达范围" hue="blue">
      <Card x={70} y={150} w={280} h={55} title="隔离执行环境" sub="文件 / 进程 / 资源 / 网络 / Secrets" hue="blue"/>
      <Card x={100} y={265} w={220} h={65} title="SQL 能运行" sub="仅说明技术路径可达" hue="yellow"/>
      <Arrow points={[[210,205],[210,265]]}/>
      <VerdictBadge x={80} y={370} ok={false} text="把技术成功当成执行许可"/>
    </DiagramZone>
    <DiagramZone x={425} y={112} w={330} h={310} title="其余三种检查仍不可省" hue="sage">
      <Card x={450} y={150} w={280} h={55} title="授权：该身份能否改该表？" sub="工具权限与资源策略" hue="peach"/>
      <Card x={450} y={245} w={280} h={55} title="审批：这次业务变更是否获准？" sub="目标与影响范围核对" hue="yellow"/>
      <Card x={450} y={340} w={280} h={55} title="核验：实际结果是否正确？" sub="数据与业务验收证据" hue="sage"/>
      <Arrow points={[[590,205],[590,245]]}/><Arrow points={[[590,300],[590,340]]}/>
    </DiagramZone>
    <Caption y={465}>进程、容器、微虚拟机或独立账号：隔离强度按风险选</Caption>
  </>;
}

function Recovery() {
  return <>
    <Heading title="持久对象分开保存，新实例才有可靠接点" sub="存储产品可复用，事实、文件和制品的一致性要求不能混淆"/>
    <Card x={65} y={115} w={160} h={60} title="旧实例 A" sub="可能任意时刻中断" hue="muted"/>
    <Card x={575} y={115} w={160} h={60} title="新实例 B" sub="恢复同一 Task" hue="blue"/>
    <DiagramZone x={45} y={245} w={710} h={175} title="外部持久资源 · 不随 Worker 消失" hue="paper">
      <Card x={65} y={285} w={155} h={85} title="Event + 接点" sub="强一致 / 顺序保证" hue="yellow"/>
      <Card x={240} y={285} w={155} h={85} title="Workspace" sub="文件 / 快照 / 回滚" hue="blue"/>
      <Card x={415} y={285} w={155} h={85} title="Artifact" sub="可寻址 / 可保留" hue="sage"/>
      <Card x={590} y={285} w={145} h={85} title="Memory / 知识" sub="可检索 / 可治理" hue="lavender"/>
      <Caption y={398}>Task、租户与版本关联，让每类对象有明确归属</Caption>
    </DiagramZone>
    <Arrow points={[[145,175],[145,210],[400,210],[400,270],[145,270],[145,285]]} label="事实落盘"/>
    <Arrow points={[[655,285],[655,175]]} label="读状态续跑"/>
    <Tiny x={400} y={140} w={245} label="核对外部结果，避免从头重放"/>
    <Caption y={465}>会话记录和向量检索，无法替代所有持久化职责</Caption>
  </>;
}

function Planes() {
  return <>
    <Heading title="三平面：策略集中定义，动作分布执行" sub="控制面管理规则；请求路径执行判定；审计异步汇回"/>
    <DiagramZone x={45} y={105} w={710} h={90} title="控制面 · 平台治理责任" hue="peach">
      <Card x={70} y={132} w={200} h={42} title="版本 / 租户 / 身份" hue="peach"/>
      <Card x={300} y={132} w={200} h={42} title="Policy / Budget" hue="yellow"/>
      <Card x={530} y={132} w={200} h={42} title="观测 / 评估 / Audit" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={45} y={270} w={390} h={150} title="执行面 · 可弹性、可失败" hue="blue">
      <Card x={65} y={310} w={155} h={65} title="Queue / Worker" sub="Task / Session / Loop" hue="blue"/>
      <Card x={250} y={310} w={160} h={65} title="Sandbox / 网关" sub="路径中执行策略判定" hue="lavender"/>
      <Arrow points={[[220,342],[250,342]]}/>
    </DiagramZone>
    <DiagramZone x={490} y={270} w={265} h={150} title="数据与资源面 · 持久与供给" hue="yellow">
      <Card x={515} y={310} w={215} h={65} title="状态 / 文件 / 模型 / 工具" sub="所有权 / 一致性 / 保留期 / 租户" hue="yellow"/>
    </DiagramZone>
    <Arrow points={[[330,195],[330,310]]} label="下发策略" dashed/>
    <Arrow points={[[410,342],[515,342]]}/>
    <Arrow points={[[675,270],[675,174]]} label="异步审计" dashed/>
    <Caption y={465}>控制面不必成为每次调用的强同步依赖，但撤权传播延迟要兜底</Caption>
  </>;
}

function Gateways() {
  return <>
    <Heading title="同一网关产品，也有三种不同治理对象" sub="这是本章按治理粒度做的归纳，不是厂商产品定义"/>
    <DiagramZone x={45} y={112} w={710} h={275} title="AI Gateway 的策略执行职责" hue="paper">
      <Tiny x={150} y={155} w={155} label="一次模型调用"/>
      <Tiny x={400} y={155} w={155} label="一次工具调用"/>
      <Tiny x={650} y={155} w={155} label="一项 Agent 任务"/>
      <Arrow points={[[150,168],[150,220]]}/><Arrow points={[[400,168],[400,220]]}/><Arrow points={[[650,168],[650,220]]}/>
      <Card x={70} y={220} w={160} h={65} title="LLM Gateway" sub="路由 / 限流 / Token 成本" hue="lavender"/>
      <Card x={320} y={220} w={160} h={65} title="MCP Gateway" sub="注册 / 凭证 / 工具 ACL" hue="blue"/>
      <Card x={570} y={220} w={160} h={65} title="Agent Gateway" sub="租户配额 / 预算 / 会话" hue="sage"/>
      <Caption x={150} y={335}>模型调用成本</Caption>
      <Caption x={400} y={335}>工具操作权限</Caption>
      <Caption x={650} y={335}>整项任务限额</Caption>
      <Caption y={367}>分别定口径，避免一项限额覆盖另一项权限</Caption>
    </DiagramZone>
    <VerdictBadge x={80} y={423} ok text="高风险撤权：短期凭证 / 强制刷新 / 集中校验"/>
    <Caption y={478}>策略集中管理，判定点分布在 Harness、Gateway、Runtime 与 Sandbox</Caption>
  </>;
}

function Deployment() {
  return <>
    <Heading title="四种拓扑，各自交换便利、边界与运营成本" sub="先判断差异化资产和数据边界，再决定平台化的范围"/>
    <DiagramZone x={40} y={110} w={340} h={140} title="① 应用内嵌 SDK" hue="blue">
      <Card x={60} y={142} w={110} h={47} title="应用 / SDK" hue="blue"/>
      <Card x={235} y={142} w={125} h={47} title="模型 / 工具"/>
      <Arrow points={[[170,165],[235,165]]}/>
      <Caption x={210} y={226}>起步快，状态密钥策略容易分散</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={110} w={340} h={140} title="② 托管 Harness + Runtime" hue="lavender">
      <Card x={440} y={142} w={110} h={47} title="业务应用"/>
      <Card x={615} y={142} w={125} h={47} title="托管执行" hue="lavender"/>
      <Arrow points={[[550,165],[615,165]]}/>
      <Caption x={590} y={226}>减运营，需核实扩展与数据边界</Caption>
    </DiagramZone>
    <DiagramZone x={40} y={295} w={340} h={140} title="③ 托管控制 + 私有执行" hue="sage">
      <Card x={60} y={327} w={110} h={47} title="托管控制" hue="peach"/>
      <Card x={235} y={327} w={125} h={47} title="域内执行" hue="sage"/>
      <Arrow points={[[170,350],[235,350]]} dashed/>
      <Caption x={210} y={411}>守住数据域，增加连通与兼容成本</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={295} w={340} h={140} title="④ 自托管 / 混合云" hue="yellow">
      <Card x={440} y={327} w={300} h={47} title="自管控制、执行、资源与跨域连接" hue="yellow"/>
      <Caption x={590} y={411}>深度可控，需要专门平台运营团队</Caption>
    </DiagramZone>
    <Caption y={474}>业务保留 Prompt、Skill、Tool 与验收标准；平台共享通用保障</Caption>
  </>;
}

function Release() {
  const items=[['模型与路由','版本 / 参数 / 推理预算','lavender'],['Harness 编排','代码 / 循环 / 钩子 / 停止','blue'],['信息资产策略','Prompt / Skill / 知识版本','yellow'],['能力与权限','Tool / MCP / 凭证范围','sage'],['运行环境','Runtime / 沙箱 / 网络','peach'],['评估与风险','数据集 / 基线 / 准入阈值','blue']] as const;
  return <>
    <Heading title="Agent Release：可复现的发布组合" sub="相同代码，换模型、Prompt 或工具策略，也会产生不同轨迹"/>
    <DiagramZone x={45} y={110} w={710} h={280} title="一次发布绑定六类行为要素" hue="paper">
      {items.map(([title,sub,hue],i)=><g key={title}>
        <Card x={65+(i%3)*235} y={155+Math.floor(i/3)*125} w={200} h={80} title={title} sub={sub} hue={hue}/>
      </g>)}
    </DiagramZone>
    <Arrow points={[[400,390],[400,425]]}/>
    <Tiny x={400} y={442} w={430} label="Task → Release ID → 完整组合与验证依据"/>
    <Caption y={480}>不留版本的在线 Prompt 修改，会使旧评估结论失去适用范围</Caption>
  </>;
}

function Lifecycle({paused}:{paused:boolean}) {
  return <>
    <Heading title="五阶段是证据闭环，不是一次走完的瀑布" sub="治理贯穿全过程：设计边界、实现策略、运行判定、检测风险、验证变更"/>
    <StepBadge x={125} y={107} num={1}/><StepBadge x={400} y={107} num={2}/><StepBadge x={675} y={107} num={3}/>
    <Card x={45} y={137} w={160} h={70} title="架构设计" sub="形态 / 自主性 / 责任边界" hue="sage"/>
    <Card x={320} y={137} w={160} h={70} title="构建" sub="候选 Release / 评估门禁" hue="lavender"/>
    <Card x={595} y={137} w={160} h={70} title="运行" sub="任务 / 状态 / 轨迹 / 成本" hue="blue"/>
    <Arrow points={[[205,172],[320,172]]}/><Arrow points={[[480,172],[595,172]]}/>
    <StepBadge x={675} y={290} num={4}/><StepBadge x={400} y={290} num={5}/>
    <Card x={595} y={325} w={160} h={70} title="治理" sub="策略 / 审批 / 审计 / 风险" hue="peach"/>
    <Card x={320} y={325} w={160} h={70} title="调优" sub="数据集 / 实验 / 候选补丁" hue="yellow"/>
    <Arrow points={[[675,207],[735,207],[735,315],[675,315],[675,325]]}/><Arrow points={[[595,360],[480,360]]}/>
    <Arrow points={[[480,345],[525,345],[525,225],[400,225],[400,207]]} label="回构建验证" animated paused={paused}/>
    <Arrow points={[[320,360],[125,360],[125,207]]} label="边界问题重设计" dashed/>
    <Caption y={455}>治理和调优发现结构性风险时，显式回到架构决策</Caption>
    <Caption y={484}>不是运行之后才治理：每一阶段都必须有策略与验证产物</Caption>
  </>;
}

function EvidenceLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="调优产出候选补丁，不直接改写生产 Agent" sub="观测、评估、发布必须接成一条可回溯链路"/>
    <Card x={55} y={130} w={160} h={65} title="生产事实" sub="Trace / 失败 / 成本 / 反馈" hue="blue"/>
    <Card x={320} y={130} w={160} h={65} title="复现与实验" sub="Dataset + Evaluator" hue="yellow"/>
    <Card x={585} y={130} w={160} h={65} title="候选补丁" sub="Prompt / Skill / Harness" hue="lavender"/>
    <Arrow points={[[215,162],[320,162]]}/><Arrow points={[[480,162],[585,162]]}/>
    <Card x={55} y={335} w={160} h={65} title="灰度与回滚" sub="观察新版本实际表现" hue="sage"/>
    <Card x={320} y={335} w={160} h={65} title="准入门禁" sub="评估 / 安全 / 审批" hue="peach"/>
    <Card x={585} y={335} w={160} h={65} title="回构建新版本" sub="版本化绑定全部要素" hue="lavender"/>
    <Arrow points={[[665,195],[665,335]]}/><Arrow points={[[585,367],[480,367]]}/><Arrow points={[[320,367],[215,367]]}/>
    <Arrow points={[[135,335],[135,195]]} label="继续取证" animated paused={paused}/>
    <VerdictBadge x={258} y={242} ok={false} text="候选补丁绕过门禁直进生产"/>
    <Caption y={460}>在线对比实验可以取证，但观测通道不是发布通道</Caption>
  </>;
}

function Redesign() {
  return <>
    <Heading title="哪里出了问题，决定回到哪一层修改" sub="最低充分架构也要写明：什么时候必须补齐新能力"/>
    <Card x={300} y={100} w={200} h={55} title="生产失败与风险证据" hue="yellow"/>
    <Arrow points={[[400,155],[400,185]]}/>
    <path d="M400 185L495 240L400 295L305 240Z" fill="#f7ecd9" stroke="#65596c" strokeWidth={2}/>
    <text x={400} y={236} textAnchor="middle" fontSize={14}>问题来自</text>
    <text x={400} y={258} textAnchor="middle" fontSize={14}>原有边界？</text>
    <Card x={65} y={350} w={270} h={75} title="局部：回构建生成候选补丁" sub="上下文选择 / 参数校验 / 结果验证" hue="lavender"/>
    <Card x={465} y={350} w={270} h={75} title="结构：回架构重新评审" sub="任务形态 / 权限模型 / 数据边界" hue="peach"/>
    <Arrow points={[[305,240],[200,240],[200,350]]} label="局部失误"/>
    <Arrow points={[[495,240],[600,240],[600,350]]} label="结构风险"/>
    <Caption y={465}>权限边界选错，继续加 Prompt 往往只会把风险藏得更深</Caption>
    <text x="400" y="490" textAnchor="middle" fontSize="11.5" fill="#776981">架构篇：为自主性建立对等保障</text>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch02-guide':[{label:'第02章痛点与工程追问跳转地图',render:(_p,select)=><Overview select={select}/>}],
  'llm-ch02-views':[
    {label:'同一状态库在组件平台生命周期三个视图中的不同责任',render:()=> <ThreeViews/>},
    {label:'业务构建运行治理调优五责任域的主线与横向控制',render:()=> <Domains/>},
    {label:'安全横跨五个责任域的具体工程责任',render:()=> <Security/>},
  ],
  'llm-ch02-core':[
    {label:'模型路由降级与完整编排回归验证机制',render:()=> <ModelRouting/>},
    {label:'编排语义循环与Runtime持续执行的任务状态接口',render:p=> <Orchestration paused={p}/>},
    {label:'单次上下文视野与持久任务状态的分流及重建',render:()=> <ContextState/>},
    {label:'Memory Knowledge Skill三类资产的来源治理与按需披露',render:()=> <Assets/>},
  ],
  'llm-ch02-action':[
    {label:'能力选择授权校验隔离验证审计六个受控行动环节',render:()=> <SixGates/>},
    {label:'沙箱技术可达范围与授权审批结果验证的分界',render:()=> <Sandbox/>},
    {label:'事件检查点工作区制品的持久职责与跨实例恢复',render:()=> <Recovery/>},
  ],
  'llm-ch02-platform':[
    {label:'执行面数据资源面控制面的分工策略下发与异步审计',render:()=> <Planes/>},
    {label:'LLM MCP Agent三种网关粒度与高风险撤权补强',render:()=> <Gateways/>},
    {label:'内嵌托管私有执行自托管四种部署拓扑的边界取舍',render:()=> <Deployment/>},
  ],
  'llm-ch02-lifecycle':[
    {label:'Agent Release绑定六类行为要素并关联生产任务',render:()=> <Release/>},
    {label:'五阶段证据闭环以及调优治理返回架构的反馈',render:p=> <Lifecycle paused={p}/>},
    {label:'生产轨迹实验候选补丁门禁灰度回滚的受控改进闭环',render:p=> <EvidenceLoop paused={p}/>},
    {label:'局部候选补丁与结构性架构重设计的分支判断',render:()=> <Redesign/>},
  ],
};
