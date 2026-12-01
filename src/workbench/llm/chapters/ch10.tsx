import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,StepBadge,VerdictBadge,MetricStrip,IsoCubeBlock,IsoFlow,type IllustrationPages,type SelectLesson} from '../shared';
const root='https://aliyun.github.io/ai-agent-handbook/run/';
const overview=root+'chapter-10/overview.html';
const durable=root+'chapter-10/durable-agent.html';
const scope=root+'chapter-10/agentscope-durable.html';
export const sourceUrls:string[]=[root,root+'chapter-10.html',overview,durable,scope];
const s=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch10-overview',title:'本章导读',scene:'llm-ch10-overview',isOverview:true,sourceUrl:overview,steps:[
    s('第四封邮件发出后崩溃，继续会不会重发？','任务如何续接','异步让请求先返回，Durable 让任务有依据地恢复。',[['真实断点','前三封完成，第四封未确认，第五封未开始'],['核心分工','业务状态、调度租约、工具事实分别持久化'],['覆盖范围','异步、定时、工作流与两篇 Durable 实践']],'外部结果不明时先查原操作，已确认工作复用，未执行部分才启动。'),
  ]},
  {id:'ch10-task',title:'10.1 任务事实与完成',scene:'llm-ch10-task',sourceUrl:overview,steps:[
    s('任务换了会话，业务进度仍要留在原处','结果层次','Task 是业务单元，Session 只组织相关交互。',[['业务权威','业务应用定义 Task 状态、目标与合法转换'],['执行承载','Harness 推进，Runtime 维护资源和租约'],['恢复条件','新 Session 显式加载授权状态和外部操作记录']],'Session 之间不会天然共享上下文，也不会天然提供隔离。'),
    s('进程跑完、材料齐全与业务成功逐层判断','异步队列','succeeded 只说明执行结果，不直接形成 Outcome。',[['运行信号','Worker 健康与执行状态用于调度'],['证据材料','日志和产物先核验来源与完整性'],['业务判定','授权 Verifier 按成功标准形成 Outcome']],'运维强制标记成功只改变执行状态，不能越层判业务成功。'),
    s('异步受理要可靠，繁忙时要停止拉取','定时触发','队列缓冲、调度分配与状态机各管一件事。',[['任务接收','可靠受理后返回稳定 Task ID'],['资源分配','按优先级、FIFO 与可用槽位调度'],['背压控制','队列水位、并发配额与租约约束过载'],['状态同步','回调和 Watch 只是信号，丢失后查权威状态']],'请求超时不证明后台停止，轮询失败也不证明 Worker 失效。'),
  ]},
  {id:'ch10-schedule',title:'10.2 触发、等待与预算',scene:'llm-ch10-schedule',sourceUrl:overview,steps:[
    s('定时与事件触发，共享同一条执行链','错过策略','触发决定何时产生 Task，不接管业务 State。',[['时间入口','Cron、指定时间与固定频率'],['事件入口','Webhook、MQ 和内部事件'],['统一执行','都进入任务队列，复用重试与对账']],'发生标识绑定调度 ID 与计划时间，并明确时区。'),
    s('调度停机错过三次，补跑几次必须事先定','持久等待','错过策略与并发阻塞策略，回答不同问题。',[['错过处理','最新一次、全部、跳过或交人工选择'],['并发已满','排队、跳过或按约定合并为最新任务'],['补跑约束','限制数量、速率、并发和副作用次数']],'外置调度降低重复触发概率，不提供外部动作恰好一次。'),
    s('等审批可以释放算力，但保留状态仍有成本','固定依赖图','能否休眠取决于恢复能力，不取决于内置或外置。',[['持久等待','保存等待对象、版本和恢复位置'],['审批唤醒','接收方校验身份、Task、版本和事件有效性'],['完整预算','算力外还有存储、网络、重试与人工成本']],'审批超时不是批准；恢复时重查授权，预算耗尽应暂停。'),
  ]},
  {id:'ch10-workflow',title:'10.3 工作流依赖与重跑',scene:'llm-ch10-workflow',sourceUrl:overview,steps:[
    s('固定 DAG 可以嵌入动态 Agent 节点','汇聚语义','编排结构、触发方式与异步执行可以独立组合。',[['固定依赖','DAG 保持无环，按依赖驱动节点就绪'],['局部自主','单个节点内部可以运行完整 Agent 循环'],['有界迭代','集合动态展开；真正带环业务改用状态机']],'多个业务节点和依赖边已能表达并行，不必强加控制节点。'),
    s('AND 等哪些终态，OR 赢后怎样收尾','外部提交缺口','汇聚必须定义失败与迟到分支的处置。',[['AND','全部到终态后，按全成功或阈值策略继续'],['OR','任一满足条件即继续，显式取消未选分支'],['迟到结果','归档审计，不改变已经就绪的下游']],'取消请求不一定瞬间消除已发生副作用，还要处理收尾。'),
    s('Checkpoint 可复用计算，不自动去重外部写入','持久任务','外部提交与本地检查点之间仍存在故障窗口。',[['可复用','版本匹配的步骤结果可直接读取'],['危险窗口','邮件已发送，节点检查点尚未提交'],['按需组合','幂等、账本、Outbox、围栏、对账与补偿']],'围栏拒绝旧执行者，不替代跨系统事务或业务对账。'),
  ]},
  {id:'ch10-durable',title:'10.4 持久执行内核',scene:'llm-ch10-durable',sourceUrl:durable,steps:[
    s('从保存消息，到保存可恢复的任务阶段','原子提交','恢复依据是已提交逻辑边界，不是旧程序某一行。',[['持久对象','Entry 记录历史，Document 保存结构化状态'],['任务阶段','Task 保存类型、版本、checkpoint 与等待'],['受理身份','Submission 与 requestId 关联原输入及结果']],'async/await 不创造跨进程等待关系，数据库名也不决定可靠性。'),
    s('记录、文档与任务一起提交后，才允许推进','工具重放检查','同一 Commit 原子保存相关事实与下一执行位置。',[['一起保存','回执 Entry、邮件 Document 和子 Task 终态'],['提交之外','模型请求和真实工具操作不占存储事务'],['持久后可见','先 Storage 确认，再更新内存视图并唤醒']],'原子性覆盖内核数据，发邮件本身仍需要外部确认契约。'),
    s('结果未确认的工具，不应当作从没执行过','逐封恢复','重放要同时满足调用时和恢复时的安全策略。',[['意图提交','固定最终参数、原操作身份和 execute 恢复入口'],['安全重放','两次策略都为 safe，才用保存的参数重入'],['禁止重放','记录 interrupted 与部分输出，转入核实处理']],'不可重复动作拆成可确认阶段，工具作者对 safe 的业务含义负责。'),
    s('第四封查原操作，第五封才开始执行','排队与插话','逐封操作身份与外部可查询性决定恢复粒度。',[['已确认','前三封读取回执，不重新发送'],['结果未知','第四封按原操作 ID 查询，确认后补记'],['未执行','第五封从初始阶段运行'],['前提限制','邮件服务须支持幂等受理与原操作查询']],'没有查询与幂等能力时保留未知，交业务核实，不能猜。'),
  ]},
  {id:'ch10-scope',title:'10.5 会话任务交互',scene:'llm-ch10-scope',sourceUrl:scope,steps:[
    s('submit 排后续工作，steer 调整当前任务','断线回放','Thread 组织上下文和队列，Turn 标识一项工作。',[['顺序请求','调查之后写报告，submit 创建后续 Turn'],['运行插话','不要改生产配置，steer 送到原 Turn'],['独立工作','另开 Thread 审查固定补丁，结论显式转交']],'Thread 隔离上下文，不自动隔离文件、凭证或 Sandbox。'),
    s('页面回放只观察原任务，不再发起模型调用','异步工具','保存 Session、Thread、Turn 身份与消费游标。',[['提交重试','相同 requestId 和原输入找回同一 Turn'],['重新观察','读取状态、历史与持久事件'],['游标失效','用快照替换视图，再接后续事件']],'关闭订阅不取消后台工作，实时文字预览不是恢复唯一依据。'),
    s('测试等二十分钟，要接回原执行而不是重跑','分离执行','executionId 把意图、物理运行、结果和应用位置串起来。',[['原操作运行','按原身份查询，不启动第二份测试'],['结果已保存','补交原结果，接回原检查点'],['已应用确认','应用结果与新检查点一起提交'],['原操作未知','继续核实，业务失败与传输中断分别处理']],'ReAct 负责推理，Harness 组织信息，Durable 延续执行。'),
  ]},
  {id:'ch10-runtime',title:'10.6 接管与持续服务',scene:'llm-ch10-runtime',sourceUrl:scope,steps:[
    s('Brain 可替换，Hands 接回原 Sandbox 与结果','租约接管','两侧账本与稳定资源绑定让长工具独立推进。',[['Brain','通过 Executor 选择 Java 或 Python 工具环境'],['Hands','受理原执行并保存输出、结果与交付状态'],['三通道','commands、controls 与 updates 分工'],['边界说明','唤醒 MQ 是提示，不承担工具结果传输']],'原 Sandbox 身份与执行记录必须保留到任务收尾，接管时查询原操作。'),
    s('通知加速发现，租约决定谁能继续','持续服务','共享状态、兼容定义、执行权与原工作区缺一不可。',[['失联接管','旧租约到期，新实例认领原任务'],['拒绝旧写','Fencing 阻止旧实例覆盖新进度'],['遗漏兜底','定期扫描权威状态，通知丢失仍可发现'],['版本条件','定义或状态不能兼容时保留阻塞原因']],'持久化重试与退避，不能每换实例就把重试额度清零。'),
    s('持续在线可以休眠，但每次行动都有来源','托管边界图','事件入口、业务定时器和消息交付各有独立职责。',[['新工作','告警或巡检用稳定身份创建新的 Turn'],['原工作','审批和测试结果接回未完成 Turn'],['消息交付','业务消息 Outbox 与工具结果 Outbox 分开'],['通知节奏','任务完成和用户已收到通知分别记录']],'长期记忆解释背景，Durable 记录进度；业务事实仍查询权威系统。'),
    s('共享状态契约，仍要保留原生恢复粒度','进入团队协作','托管平台和执行内核的恢复保证必须分别约定。',[['已有托管','AgentCore 提供 Harness 托管、中断续接与节点恢复'],['建设方向','细粒度提交、手脑分离和可靠调度继续延伸'],['恢复条件','匹配内核、兼容状态、原环境和资源访问缺一不可']],'清理状态前追踪未完成任务的引用，检查点、结果与产物按恢复依赖保留。'),
  ]},
];

function ToolReplay() {
  return <>
    <Heading title="工具意图已保存，结果却没保存：按可能已经执行处理" sub="普通函数工具的恢复入口，沿用已固定参数，不重新运行可能改参数的前处理"/>
    <ArtifactWindow x={48} y={112} w={704} h={113} title="call 阶段 → execute 恢复入口" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'参数校验 / 调用前检查',w:220},{text:'提交最终参数与重放策略',w:220,hue:'yellow'},{text:'事务外执行工具',w:220,hue:'sage'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={308} w={325} h={131} title="调用时 safe 且恢复时仍 safe" hue="sage">
      <Caption x={210} y={366}>使用已保存参数重新执行</Caption>
      <VerdictBadge x={70} y={402} ok text="工具作者保证业务可安全重复"/>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={308} w={325} h={131} title="任一策略不允许安全重放" hue="peach">
      <Caption x={587} y={366}>记录 interrupted 和已保存输出</Caption>
      <VerdictBadge x={447} y={402} ok={false} text="交后续流程核实原操作"/>
    </ArtifactWindow>
    <Arrow points={[[210,229],[210,308]]}/><Arrow points={[[587,229],[587,308]]}/>
    <Caption y={477}>黑盒批量工具不公开内部进度；要恢复第四封就把逐封阶段与身份显式保存</Caption>
  </>;
}
function PlatformBoundary() {
  return <>
    <Heading title="统一 Session Store 不会把所有 Harness 变成同一种恢复内核" sub="AgentCore 承接原生状态；适配边界决定能从哪里继续"/>
    <ArtifactWindow x={48} y={112} w={325} h={304} title="已有托管边界" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'Harness 原生状态',w:140,hue:'blue'},{text:'平台状态适配',w:140,hue:'yellow'}]}/>
      <Card x={70} y={251} w={280} h={62} title="中断续接 / 指定已保存节点恢复" sub="原生内核解释自己的状态格式" hue="sage"/>
      <Caption x={210} y={379}>恢复节点不会撤销外部业务变更</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={304} title="更细持久执行的建设方向" hue="lavender">
      <SlotTape x={447} y={165} cells={[{text:'细粒度提交边界',w:140,hue:'lavender'},{text:'Brain / Hands',w:140,hue:'sage'}]}/>
      <Card x={447} y={251} w={280} h={62} title="调用受理 / 工具完成 / 结果应用" sub="分别保存进度、原身份和继续条件" hue="yellow"/>
      <Caption x={587} y={379}>可靠调度和原环境让状态获得执行机会</Caption>
    </ArtifactWindow>
    <Caption y={451}>工作区与产物按稳定引用保存；旧状态恢复仍需要匹配内核和兼容定义</Caption>
    <Caption y={478}>未完成任务仍引用的状态、结果和文件必须保留，不能只按聊天历史期限清理</Caption>
  </>;
}

function Index({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="前三封已确认，第四封没回执，第五封还没开始" sub="同一次通知任务，恢复者必须分别处理三种事实"/>
    <ArtifactWindow x={48} y={105} w={704} h={99} title="通知任务 · 进程在第四封回执落盘前退出" hue="peach">
      <SlotTape x={70} y={153} cellH={32} cells={[{text:'① 已确认',w:132,hue:'sage'},{text:'② 已确认',w:132,hue:'sage'},{text:'③ 已确认',w:132,hue:'sage'},{text:'④ 未确认',w:132,hue:'peach'},{text:'⑤ 未启动',w:132,hue:'blue'}]}/>

    </ArtifactWindow>
    <Card x={48} y={240} w={325} h={61} title="进程跑完了，就能宣布成功？" sub="任务身份、完成层次与可靠受理" hue="blue" onClick={()=>select?.('ch10-task')}/>
    <Card x={425} y={240} w={325} h={61} title="审批明天才到，要空等一台机器？" sub="触发、错过策略、持久等待" hue="yellow" onClick={()=>select?.('ch10-schedule')}/>
    <Card x={48} y={324} w={325} h={61} title="先到的分支赢了，其他分支怎么办？" sub="DAG、汇聚与外部写入缺口" hue="sage" onClick={()=>select?.('ch10-workflow')}/>
    <Card x={425} y={324} w={325} h={61} title="第四封到底发了没有，凭什么判断？" sub="原子提交、阶段与原操作查询" hue="lavender" onClick={()=>select?.('ch10-durable')}/>
    <Card x={48} y={408} w={325} h={61} title="补一句要求，是排队还是当场插话？" sub="原 Turn、回放与三次交接" hue="peach" onClick={()=>select?.('ch10-scope')}/>
    <Card x={425} y={408} w={325} h={61} title="换实例之后，怎样接回原测试？" sub="两侧账本、围栏与持续服务" hue="blue" onClick={()=>select?.('ch10-runtime')}/>
  </>;
}
function Authority() {
  return <>
    <Heading title="报告任务跨了两个会话，业务记录还是同一份" sub="Session 改变交互范围，不替任务保存唯一业务事实"/>
    <ArtifactWindow x={48} y={110} w={704} h={151} title="Task · analysis-42 / 业务应用维护" hue="yellow">
      <SlotTape x={70} y={162} cells={[{text:'目标：分析报告',w:220,hue:'yellow'},{text:'状态：待审批',w:220,hue:'peach'},{text:'版本：7',w:220,hue:'blue'}]}/>
      <Caption y={240}>恢复集合：业务参数、检查点、等待对象、外部操作记录</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={336} w={290} h={104} title="Session A / Worker A" hue="muted">
      <Caption x={193} y={390}>生成报告后保存审批等待</Caption>
      <Caption x={193} y={420}>旧进程已退出</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={462} y={336} w={290} h={104} title="Session B / Worker B" hue="sage">
      <Caption x={607} y={390}>取得授权后装载 analysis-42</Caption>
      <Caption x={607} y={420}>沿用待审批对象与业务版本</Caption>

    </ArtifactWindow>
    <Arrow points={[[193,336],[193,265]]}/>
    <Arrow points={[[607,265],[607,336]]}/>
    <Caption y={478}>租户、身份、凭证和 Environment 实施隔离，不能靠会话名称隔离</Caption>
  </>;
}
function Completion() {
  return <>
    <Heading title="一份报告的交付，要经过不同责任人的判断" sub="日志和文件先成为候选材料，再按成功标准核验"/>
    <ArtifactWindow x={48} y={110} w={325} h={126} title="运行记录" hue="blue">
      <SlotTape x={70} y={160} cellH={34} cells={[{text:'Worker 在线',w:140,hue:'blue'},{text:'succeeded',w:140,hue:'sage'}]}/>
      <Caption x={210} y={219}>运行结束，报告是否合格仍待查</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={110} w={325} h={126} title="候选材料" hue="yellow">
      <SlotTape x={447} y={160} cellH={34} cells={[{text:'report@v3',w:140},{text:'数据来源 / 校验',w:140,hue:'yellow'}]}/>
      <Caption x={587} y={219}>可读取、可追溯、满足约定分析范围</Caption>

    </ArtifactWindow>
    <Arrow points={[[373,175],[425,175]]}/>
    <Arrow points={[[587,240],[587,288]]}/>
    <ArtifactWindow x={425} y={292} w={325} h={137} title="获授权 Verifier" hue="sage">
      <Caption x={587} y={348}>按成功标准引用合格 Evidence</Caption>
      <VerdictBadge x={450} y={376} ok text="Outcome：接受报告"/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={292} w={325} h={137} title="运维操作 / 评分" hue="peach">
      <Caption x={210} y={348}>mark_succeeded 留下操作者与原因</Caption>
      <VerdictBadge x={70} y={376} ok={false} text="不能直接替业务验收"/>

    </ArtifactWindow>
    <Caption y={475}>评分能参与验收的前提：标准明确，并由有权者采用</Caption>
  </>;
}
function Queue() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'已受理',value:'Task ID',tone:'sage'},{label:'Worker 槽位',value:'2 / 2',tone:'peach'},{label:'调度动作',value:'暂停拉取',tone:'yellow'}]}/>
    <Caption y={104}>报告任务已持久受理，客户端先拿身份离开</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={230} unit={25} title="任务队列" glyph="queue" spec="优先级 / 同级 FIFO" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={230} unit={25} title="调度器" glyph="server" spec="按空闲槽位投递"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={230} unit={25} title="Worker" glyph="cpu" spec="并发配额已满" tone="peach" loadPct={100} loadLabel="槽位 2/2"/>
    <IsoFlow originY={280} unit={25} points={[pt(214,254),pt(358,254)]} arrow active paused/>
    <IsoFlow originY={280} unit={25} points={[pt(460,254),pt(600,254)]} arrow dashed muted/>
    <ArtifactWindow x={48} y={349} w={704} h={96} title="权威任务状态 / 可靠数据库" hue="sage">
      <SlotTape x={70} y={397} cellH={31} cells={[{text:'queued',w:165,hue:'yellow'},{text:'租约 / Worker',w:165},{text:'事件版本',w:165},{text:'重试 / 截止时间',w:165,hue:'peach'}]}/>

    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[pt(410,290),pt(410,345)]} arrow/>
    <Caption y={476}>回调与 Watch 漏报时重读状态；队列到水位后限速或拒绝新任务</Caption>
  </>;
}
function Triggers() {
  return <>
    <Heading title="一次巡检，无论来自闹钟还是告警，都投递任务" sub="调度负责发生时刻，执行继续使用同一套 Task 机制"/>
    <ArtifactWindow x={48} y={112} w={325} h={188} title="时间规则" hue="blue">
      <SlotTape x={70} y={163} cells={[{text:'Cron',w:100,hue:'blue'},{text:'每天 09:00',w:180}]}/>
      <SlotTape x={70} y={219} cells={[{text:'一次 / 周期',w:100,hue:'yellow'},{text:'ScheduledAt / Rate',w:180}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={188} title="事件入口" hue="sage">
      <SlotTape x={447} y={163} cells={[{text:'业务 → 系统',w:140,hue:'sage'},{text:'Webhook / MQ',w:140}]}/>
      <SlotTape x={447} y={219} cells={[{text:'内部任务',w:140,hue:'yellow'},{text:'状态变化事件',w:140}]}/>

    </ArtifactWindow>
    <Arrow points={[[210,304],[210,336],[400,336],[400,365]]}/>
    <Arrow points={[[587,304],[587,336],[400,336]]}/>
    <ArtifactWindow x={146} y={368} w={508} h={84} title="统一受理与去重" hue="yellow">
      <Caption y={421}>发生标识 = 调度 ID + 计划发生时间（明确时区）</Caption>

    </ArtifactWindow>
    <Caption y={478}>同一执行链处理并发、重试与对账；业务应用继续维护 State 和成功标准</Caption>
  </>;
}
function Misfire() {
  return <>
    <Heading title="停机漏过三次巡检，恢复不能把三次都随意重跑" sub="先按错过策略确定发生点，再按并发策略决定排队方式"/>
    <SlotTape x={70} y={118} label="调度器 12:00 恢复" cells={[{text:'09:00 漏触发',w:220,hue:'peach'},{text:'10:00 漏触发',w:220,hue:'peach'},{text:'11:00 漏触发',w:220,hue:'yellow'}]}/>
    <ArtifactWindow x={48} y={218} w={325} h={202} title="选择补跑范围" hue="yellow">
      <SlotTape x={70} y={270} cellH={32} cells={[{text:'run_latest',w:115,hue:'yellow'},{text:'只取 11:00',w:165}]}/>
      <SlotTape x={70} y={314} cellH={32} cells={[{text:'run_all',w:115,hue:'blue'},{text:'有上限地补三次',w:165}]}/>
      <SlotTape x={70} y={358} cellH={32} cells={[{text:'skip / prompt',w:115,hue:'peach'},{text:'略过 / 人工决定',w:165}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={218} w={325} h={202} title="并发槽位仍满时" hue="blue">
      <Caption x={587} y={279}>排队：保留已选发生点</Caption>
      <Caption x={587} y={326}>跳过：记录没执行哪一次</Caption>
      <Caption x={587} y={373}>合并：只留最新待执行项</Caption>

    </ArtifactWindow>
    <Arrow points={[[373,315],[425,315]]}/>
    <Caption y={475}>补跑也要限制数量、速率、费用和外部副作用次数</Caption>
  </>;
}
function Waiting() {
  return <>
    <Heading title="审批等到第二天，等待对象留下，执行算力可释放" sub="同一任务从 hold 等到获准，重新受理时核验当前条件"/>
    <ArtifactWindow x={48} y={112} w={704} h={101} title="持久审批等待" hue="yellow">
      <SlotTape x={70} y={162} cells={[{text:'Task analysis-42',w:220},{text:'approval-v7',w:220,hue:'yellow'},{text:'继续位置 / 期限',w:220,hue:'blue'}]}/>

    </ArtifactWindow>
    <Card x={48} y={277} w={210} h={67} title="Worker 释放" sub="状态与必要环境继续保留" hue="muted"/>
    <Card x={294} y={277} w={210} h={67} title="审批事件 → Runtime" sub="Task / 版本 / 主体 / 决策" hue="peach"/>
    <Card x={540} y={277} w={210} h={67} title="验证后再入队" sub="期限、去重、状态兼容" hue="sage"/>
    <Arrow points={[[258,310],[294,310]]}/>
    <Arrow points={[[504,310],[540,310]]}/>
    <ArtifactWindow x={120} y={391} w={560} h={64} title="再次调度前" hue="sage">
      <Caption y={438}>当前授权仍有效，预算和执行资源仍允许继续</Caption>

    </ArtifactWindow>
    <Caption y={478}>审批超时按策略拒绝、等待或升级；存储、通知与保留环境继续计费</Caption>
  </>;
}
function Dag() {
  return <>
    <Heading title="固定依赖图中，一个节点仍能自己探索" sub="节点内部的反馈循环，不会让外部 DAG 变成带环图"/>
    <ArtifactWindow x={48} y={204} w={155} h={100} title="任务输入" hue="blue">
      <Caption x={125} y={266}>故障日志与目标</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={286} y={105} w={230} h={133} title="Agent 调查节点" hue="lavender">
      <SlotTape x={306} y={153} cellH={31} cells={[{text:'判断',w:62},{text:'工具',w:64,hue:'yellow'},{text:'反馈',w:62,hue:'sage'}]}/>
      <Caption y={216}>内部多轮，外部交一个结果</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={286} y={313} w={230} h={104} title="确定性校验节点" hue="yellow">
      <Caption y={376}>固定规则检查数据格式</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={597} y={204} w={155} h={100} title="交付汇总" hue="sage">
      <Caption x={674} y={266}>等待所需输入</Caption>
    </ArtifactWindow>
    <Arrow points={[[203,254],[244,254],[244,171],[286,171]]}/>
    <Arrow points={[[244,254],[244,365],[286,365]]}/>
    <Arrow points={[[516,171],[557,171],[557,254],[597,254]]}/>
    <Arrow points={[[516,365],[557,365],[557,254]]}/>
    <Caption y={463}>ForEach 在运行期有界展开；审批退回重写用状态机表达真实循环</Caption>
  </>;
}
function Joins() {
  return <>
    <Heading title="两个分支都结束，和一个分支先满足，是不同承诺" sub="普通依赖按 succeeded / skipped 就绪，显式 Join 另定汇合规则"/>
    <ArtifactWindow x={48} y={112} w={325} h={313} title="AND · 等全部终态再算门槛" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'A succeeded',w:140,hue:'sage'},{text:'B failed',w:140,hue:'peach'}]}/>
      <Arrow points={[[210,210],[210,255]]}/>
      <Card x={70} y={260} w={280} h={62} title="检查全成功 / 至少 N 成功" hue="yellow"/>
      <Caption x={210} y={375}>失败、取消和跳过也要有处理策略</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={313} title="OR · 首个满足后管理剩余分支" hue="yellow">
      <SlotTape x={447} y={164} cells={[{text:'A 满足条件',w:140,hue:'sage'},{text:'B 仍运行',w:140,hue:'yellow'}]}/>
      <Arrow points={[[587,210],[587,255]]}/>
      <Card x={447} y={260} w={280} h={62} title="下游继续，并显式取消 B" hue="sage"/>
      <Caption x={587} y={375}>B 迟到只归档，不改下游结果</Caption>

    </ArtifactWindow>
    <Caption y={475}>取消不撤销已发生的操作；收尾与补偿必须继续有记录</Caption>
  </>;
}
function Gap() {
  return <>
    <Heading title="检查点在本地，邮件已在外部：两个提交之间有缝" sub="恢复者看到有意图没结果时，不能据此认定没发送"/>
    <SlotTape x={70} y={119} label="第四封的故障窗口" cells={[{text:'保存 operationId',w:220,hue:'blue'},{text:'邮件服务已接受',w:220,hue:'sage'},{text:'回执落盘前崩溃',w:220,hue:'peach'}]}/>
    <ArtifactWindow x={48} y={228} w={325} h={193} title="服务可查询并幂等受理" hue="sage">
      <Caption x={210} y={288}>沿原 operationId 查询</Caption>
      <SlotTape x={70} y={319} cells={[{text:'accepted',w:140,hue:'sage'},{text:'补记原回执',w:140}]}/>
      <VerdictBadge x={70} y={383} ok text="不生成第二次发送"/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={228} w={325} h={193} title="服务既不查询也不幂等" hue="peach">
      <Caption x={587} y={288}>无法判断请求是否已被接受</Caption>
      <Card x={447} y={319} w={280} h={42} title="UNKNOWN → 业务核实" hue="peach"/>
      <Caption x={587} y={397}>重发和直接跳过都可能出错</Caption>

    </ArtifactWindow>
    <Caption y={475}>按后端能力选择事务、Outbox、幂等、对账和补偿，而不是全部堆上</Caption>
  </>;
}
function Persistent() {
  return <>
    <Heading title="调用栈消失后，调度器从持久阶段重新进入" sub="恢复的是逻辑边界，不是旧进程停住的机器指令"/>
    <ArtifactWindow x={48} y={112} w={704} h={273} title="Session · 统一状态与提交范围" hue="lavender">
      <SlotTape x={70} y={165} cells={[{text:'Entry：不可变记录',w:220,hue:'blue'},{text:'Document：业务数据',w:220,hue:'yellow'},{text:'Submission：受理',w:220,hue:'sage'}]}/>
      <SlotTape x={70} y={236} label="Task：send-notice / version 1 / operationId 已固定" cells={[{text:'sleeping',w:165,hue:'yellow'},{text:'until：原时间点',w:165},{text:'phase：confirm',w:165,hue:'sage'},{text:'parent：batch',w:165}]}/>
      <Caption y={344}>原定时间到 → 找兼容任务处理器 → 从 confirm 入口重新查询</Caption>

    </ArtifactWindow>
    <SlotTape x={70} y={420} cellH={35} cells={[{text:'waiting：等子任务',w:220,hue:'blue'},{text:'completing：等收尾',w:220,hue:'yellow'},{text:'terminal：读结果',w:220,hue:'sage'}]}/>
    <Caption y={476}>pending / running 按已保存阶段重入；定义缺失或不能迁移时保留阻塞</Caption>
  </>;
}
function Commit() {
  return <>
    <Heading title="回执、业务进度和任务终态，必须一起成为事实" sub="同 Session 提交串行；外部模型与工具调用不占住这个事务"/>
    <ArtifactWindow x={48} y={112} w={704} h={115} title="同一 Commit 的冻结写集合" hue="yellow">
      <SlotTape x={70} y={165} cells={[{text:'Entry + 回执',w:220,hue:'blue'},{text:'Document 更新进度',w:220,hue:'yellow'},{text:'子 Task 完成',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <StepBadge x={150} y={282} num={1}/>
    <StepBadge x={400} y={282} num={2}/>
    <StepBadge x={650} y={282} num={3}/>
    <Card x={48} y={312} w={204} h={70} title="校验并冻结草稿" sub="失败则丢弃，不推进内存" hue="blue"/>
    <Card x={298} y={312} w={204} h={70} title="Storage 原子落盘" sub="保存成功后返回提交回执" hue="yellow"/>
    <Card x={548} y={312} w={204} h={70} title="采纳状态并唤醒" sub="观察者和后续任务看到同一版" hue="sage"/>
    <Arrow points={[[252,347],[298,347]]}/>
    <Arrow points={[[502,347],[548,347]]}/>
    <Caption y={438}>若落盘后通信异常，停止当前 Session；重新打开读取实际提交</Caption>
    <Caption y={476}>可丢的文字预览允许受限延迟写，输入受理和任务阶段必须立即持久化</Caption>
  </>;
}
function Emails() {
  return <>
    <Heading title="子任务逐封留身份，父任务的等待也要存盘" sub="邮件服务提供稳定 operationId 的幂等受理和原操作查询"/>
    <SlotTape x={70} y={115} cells={[{text:'① 回执',w:132,hue:'sage'},{text:'② 回执',w:132,hue:'sage'},{text:'③ 回执',w:132,hue:'sage'},{text:'④ confirm',w:132,hue:'yellow'},{text:'⑤ pending',w:132,hue:'blue'}]}/>
    <ArtifactWindow x={48} y={223} w={210} h={184} title="前三封" hue="sage">
      <Caption x={153} y={280}>读取已提交结果</Caption>
      <Caption x={153} y={322}>不重发、不重算</Caption>
      <VerdictBadge x={70} y={366} ok text="直接复用"/>

    </ArtifactWindow>
    <ArtifactWindow x={294} y={223} w={210} h={184} title="第四封" hue="yellow">
      <Caption y={280}>查原操作是否接受</Caption>
      <Caption y={322}>确认后补记原回执</Caption>
      <VerdictBadge x={316} y={366} ok text="只补缺失交接"/>

    </ArtifactWindow>
    <ArtifactWindow x={540} y={223} w={210} h={184} title="第五封" hue="blue">
      <Caption x={645} y={280}>按初始阶段开始</Caption>
      <Caption x={645} y={322}>先提交意图再发送</Caption>
      <VerdictBadge x={562} y={366} ok text="启动未做工作"/>

    </ArtifactWindow>
    <Caption y={449}>allSettled 等全部；failFast 请求同属子任务停止，再等它们收尾</Caption>
    <Caption y={477}>父任务结果已决定但子任务没收尾时，仍处于 completing</Caption>
  </>;
}
function Turns() {
  return <>
    <Heading title="同一调查里补约束，和调查后写报告，走两条入口" sub="AgentScope Durable 保留 Thread 的顺序队列，也允许明确指向当前 Turn"/>
    <ArtifactWindow x={48} y={113} w={458} h={289} title="Session incident-42 / Thread main" hue="blue">
      <SlotTape x={70} y={168} cells={[{text:'调查 Turn：running',w:207,hue:'lavender'},{text:'报告 Turn：queued',w:207,hue:'yellow'}]}/>
      <Caption x={277} y={245}>submit(report-1)：调查结束后整理报告</Caption>
      <Card x={70} y={291} w={414} h={66} title="steer(constraint-1)：先别改生产配置" sub="先持久受理，再在安全边界应用" hue="peach"/>
      <Arrow points={[[95,291],[95,214]]}/>

    </ArtifactWindow>
    <ArtifactWindow x={548} y={113} w={204} h={289} title="Thread review" hue="sage">
      <Caption x={650} y={177}>补丁固定快照</Caption>
      <Card x={567} y={218} w={165} h={64} title="独立审查 Turn" sub="自己的上下文与队列" hue="sage"/>
      <Caption x={650} y={344}>结论由应用明确转交</Caption>

    </ArtifactWindow>
    <Caption y={451}>signal.applied 确认约束已生效；steer 不能撤回已发出的工具调用</Caption>
    <Caption y={478}>Thread 分开历史和任务；文件、凭证及 Sandbox 是否共享仍需另配</Caption>
  </>;
}
function Replay() {
  return <>
    <Heading title="刷新页面后读原 Turn，不重新发起调查" sub="原 requestId + 原输入可取回同一任务；观察连接与执行生命周期分开"/>
    <ArtifactWindow x={48} y={111} w={704} h={103} title="重新定位原工作" hue="blue">
      <SlotTape x={70} y={161} cells={[{text:'Session incident-42',w:220,hue:'blue'},{text:'Thread main',w:220,hue:'lavender'},{text:'savedTurnId',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={285} w={325} h={153} title="游标仍在保留范围" hue="sage">
      <SlotTape x={70} y={337} cells={[{text:'after cursor-103',w:140},{text:'104 / 105 / 106',w:140,hue:'sage'}]}/>
      <Caption x={210} y={414}>按顺序、幂等地补齐界面</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={285} w={325} h={153} title="历史游标失效" hue="yellow">
      <SlotTape x={447} y={337} cells={[{text:'当前快照',w:140,hue:'yellow'},{text:'再接后续事件',w:140,hue:'sage'}]}/>
      <Caption x={587} y={414}>用新视图替换旧副本</Caption>

    </ArtifactWindow>
    <Arrow points={[[210,218],[210,285]]}/>
    <Arrow points={[[587,218],[587,285]]}/>
    <Caption y={477}>重放不调用模型或工具；可丢的流式预览不能充当唯一恢复依据</Caption>
  </>;
}
function Handoff() {
  return <>
    <Heading title="原测试还在跑、结果没交回、结果没应用，三种续法" sub="统一 executionId，但分别保存工具物理状态和 Harness 应用位置"/>
    <ArtifactWindow x={48} y={111} w={704} h={106} title="二十分钟测试 / 原执行身份" hue="blue">
      <SlotTape x={70} y={162} cells={[{text:'意图 + 检查点已存',w:220,hue:'blue'},{text:'工具结果已存',w:220,hue:'yellow'},{text:'已应用 + 新检查点',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <StepBadge x={153} y={269} num={1}/>
    <StepBadge x={400} y={269} num={2}/>
    <StepBadge x={645} y={269} num={3}/>
    <ArtifactWindow x={48} y={302} w={210} h={136} title="RUNNING" hue="blue">
      <Caption x={153} y={361}>查询原测试</Caption>
      <Caption x={153} y={410}>继续等，不再启动</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={294} y={302} w={210} h={136} title="RESULT SAVED" hue="yellow">
      <Caption y={361}>补交原结果</Caption>
      <Caption y={410}>失败结果也如实接回</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={302} w={210} h={136} title="NOT APPLIED" hue="sage">
      <Caption x={645} y={361}>恢复原检查点</Caption>
      <Caption x={645} y={410}>应用结果并原子确认</Caption>
    </ArtifactWindow>
    <Caption y={476}>查不到事实则保留 UNKNOWN；测试失败后的修复重测是新业务动作</Caption>
  </>;
}
function BrainHands() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'Brain',value:'原 Turn',tone:'accent'},{label:'执行交接',value:'同 executionId',tone:'yellow'},{label:'资源绑定',value:'原 Sandbox',tone:'sage'}]}/>
    <Caption y={103}>推理实例换掉，测试环境和执行记录仍沿原身份连接</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="Brain" glyph="model" spec="HarnessAdapter" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="MQ 交接" glyph="queue" spec="命令 / 控制 / 结果" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="Hands" glyph="cpu" spec="JDK / Python" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(218,251),pt(357,251)]} arrow active paused/>
    <IsoFlow originY={280} unit={25} points={[pt(463,251),pt(601,251)]} arrow active paused/>
    <ArtifactWindow x={48} y={348} w={325} h={100} title="RecordStore / SessionBackend" hue="lavender">
      <Caption x={210} y={406}>待发命令 → 已接结果 → 应用确认</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={348} w={325} h={100} title="ExecutionStore / SandboxBindings" hue="sage">
      <Caption x={587} y={406}>受理去重、输出、原工作区与取消状态</Caption>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[pt(655,296),pt(655,321),pt(165,321),pt(165,296)]} arrow active paused/>
    <Caption y={478}>工具通道传命令和结果；RocketMqWakeups 只提示会话有变化</Caption>
  </>;
}
function Lease() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'旧实例 A',value:'租约过期',tone:'peach'},{label:'新实例 B',value:'重新认领',tone:'sage'},{label:'任务位置',value:'原检查点',tone:'neutral'}]}/>
    <Caption y={103}>通知提示加速发现，扫描兜底找回遗漏的可运行任务</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={230} unit={25} title="旧实例" glyph="server" spec="旧执行 token" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={230} unit={25} title="Backend" glyph="db" spec="租约 / 状态版本" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={230} unit={25} title="新实例" glyph="server" spec="兼容定义 / 新租约" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(217,253),pt(358,253)]} arrow failed muted/>
    <IsoFlow originY={280} unit={25} points={[pt(600,253),pt(462,253)]} arrow active paused/>
    <ArtifactWindow x={48} y={349} w={325} h={100} title="旧提交" hue="peach">
      <VerdictBadge x={70} y={404} ok={false} text="Fencing 拒绝覆盖新进度"/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={349} w={325} h={100} title="恢复前必须满足" hue="sage">
      <Caption x={587} y={407}>共享状态、兼容定义、原资源可访问</Caption>
    </ArtifactWindow>
    <Caption y={477}>重试次数与退避时间同样存盘；不能每次接管都从零计算重试额度</Caption>
  </>;
}
function AlwaysOn() {
  return <>
    <Heading title="持续跟进故障：测试回到旧任务，巡检产生新任务" sub="应用组织事件、业务定时器和通知，Durable 延续已受理的执行"/>
    <ArtifactWindow x={48} y={113} w={325} h={133} title="事件收件箱" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'告警 / 新消息',w:140,hue:'blue'},{text:'新 Turn 排队',w:140,hue:'lavender'}]}/>
      <Caption x={210} y={226}>同事件重投使用稳定请求身份</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={113} w={325} h={133} title="原执行的继续条件" hue="yellow">
      <SlotTape x={447} y={164} cells={[{text:'测试 / 审批结果',w:140,hue:'yellow'},{text:'原 Turn 续行',w:140,hue:'sage'}]}/>
      <Caption x={587} y={226}>接回已有等待，而不是重建任务</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={320} w={325} h={122} title="业务定时器" hue="sage">
      <Caption x={210} y={376}>修复后 30 分钟再检查错误率</Caption>
      <Caption x={210} y={418}>时间到产生新事件和新 Turn</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={320} w={325} h={122} title="面向用户的消息 Outbox" hue="peach">
      <Caption x={587} y={376}>保存渠道、内容与投递状态</Caption>
      <Caption x={587} y={418}>任务完成和通知送达分别记录</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,320],[210,250]]}/>
    <Arrow points={[[587,250],[587,320]]}/>
    <Caption y={477}>Memory 留下服务背景；持久任务记录这次行动到了哪一步、还在等什么</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch10-overview':[{label:'五封邮件中断现场与六个可点击工程追问',render:(_p,select)=><Index select={select}/>}],
  'llm-ch10-task':[
    {label:'Task 权威状态跨 Session 与 Worker 的显式接续',render:()=> <Authority/>},
    {label:'运维 执行 候选材料 Evidence Verifier Outcome 分层',render:()=> <Completion/>},
    {label:'异步受理 队列调度 槽位背压与权威状态对账',canvas:'iso',render:()=> <Queue/>},
  ],
  'llm-ch10-schedule':[
    {label:'定时和事件触发汇入统一 Task 执行路径',render:()=> <Triggers/>},
    {label:'停机错过触发的四种处理与并发阻塞策略',render:()=> <Misfire/>},
    {label:'审批持久等待 释放 Worker 与恢复有效性校验',render:()=> <Waiting/>},
  ],
  'llm-ch10-workflow':[
    {label:'无环固定依赖与内部动态 Agent 节点组合',render:()=> <Dag/>},
    {label:'AND 终态策略和 OR 先到取消迟到处理对照',render:()=> <Joins/>},
    {label:'外部发送提交与本地 Checkpoint 之间的故障窗口',render:()=> <Gap/>},
  ],
  'llm-ch10-durable':[
    {label:'持久 Entry Document Task Submission 与逻辑恢复边界',render:()=> <Persistent/>},
    {label:'回执记录 业务文档 子任务状态的原子 Commit 提交顺序',render:()=> <Commit/>},
    {label:'工具call意图execute恢复与双safe重放检查',render:()=> <ToolReplay/>},
    {label:'五封邮件逐封复用 查原操作与启动未执行工作的恢复',render:()=> <Emails/>},
  ],
  'llm-ch10-scope':[
    {label:'Session Thread Turn 的 submit 排队与 steer 安全插话',render:()=> <Turns/>},
    {label:'原任务身份查询 事件游标续传与快照替换观察',render:()=> <Replay/>},
    {label:'工具意图 原执行结果 上下文应用的三次持久交接',render:()=> <Handoff/>},
  ],
  'llm-ch10-runtime':[
    {label:'Brain Hands 两侧账本 三通道与原 Sandbox 资源绑定',canvas:'iso',render:()=> <BrainHands/>},
    {label:'实例失联 新租约接管 与 Fencing 拒绝旧写机制',canvas:'iso',render:()=> <Lease/>},
    {label:'事件收件箱 持久 Turn 业务定时器与用户消息交付',render:()=> <AlwaysOn/>},
    {label:'AgentCore 托管节点恢复与细粒度持久执行边界',render:()=> <PlatformBoundary/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch10"><style>{`.golden-ch10 path[marker-end]{filter:none}.golden-ch10 text[font-size="10.5"],.golden-ch10 text[font-size="10.8"],.golden-ch10 text[font-size="11"],.golden-ch10 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
