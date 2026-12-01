import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const root='https://aliyun.github.io/ai-agent-handbook/run/';
const overview=root+'chapter-10/overview.html';
const durable=root+'chapter-10/durable-agent.html';
const scope=root+'chapter-10/agentscope-durable.html';
export const sourceUrls:string[]=[root,root+'chapter-10.html',overview,durable,scope];
const s=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch10-overview',title:'本章导读',scene:'llm-ch10-overview',isOverview:true,sourceUrl:overview,steps:[
    s('第四封邮件发出后崩溃，继续会不会重发？','完成分层','异步让请求先返回，Durable让任务有依据地恢复。',[['真实断点','前三封完成，第四封未确认，第五封未开始'],['核心分工','业务状态、调度租约、工具事实分别持久化'],['覆盖范围','异步、定时、工作流与两篇Durable实践']],'不会凭空补回外部事实的机制，不能承诺恰好一次。'),
  ]},
  {id:'ch10-task',title:'10.1 任务事实与完成',scene:'llm-ch10-task',sourceUrl:overview,steps:[
    s('Task跨越请求和Session，状态有自己的权威','结果层次','Task是业务单元，Session只组织相关交互。',[['业务权威','业务应用定义Task状态、目标与合法转换'],['执行承载','Harness推进，Runtime维护资源和租约'],['恢复条件','新Session显式加载授权状态和外部操作记录']],'Session之间不会天然共享上下文，也不会天然提供隔离。'),
    s('进程跑完、材料齐全与业务成功逐层判断','异步队列','succeeded只说明执行结果，不直接形成Outcome。',[['运行信号','Worker健康与执行状态用于调度'],['证据材料','日志和产物先核验来源与完整性'],['业务判定','授权Verifier按成功标准形成Outcome']],'运维强制标记成功只改变执行状态，不能越层判业务成功。'),
    s('异步受理要可靠，繁忙时要停止拉取','定时触发','队列缓冲、调度分配与状态机各管一件事。',[['任务接收','可靠受理后返回稳定Task ID'],['资源分配','按优先级、FIFO与可用槽位调度'],['背压控制','队列水位、并发配额与租约约束过载'],['状态同步','回调和Watch只是信号，丢失后查权威状态']],'请求超时不证明后台停止，轮询失败也不证明Worker失效。'),
  ]},
  {id:'ch10-schedule',title:'10.2 触发、等待与预算',scene:'llm-ch10-schedule',sourceUrl:overview,steps:[
    s('定时与事件触发，共享同一条执行链','错过策略','触发决定何时产生Task，不接管业务State。',[['时间入口','Cron、指定时间与固定频率'],['事件入口','Webhook、MQ和内部事件'],['统一执行','都进入任务队列，复用重试与对账']],'发生标识绑定调度ID与计划时间，并明确时区。'),
    s('调度停机错过三次，补跑几次必须事先定','持久等待','错过策略与并发阻塞策略，回答不同问题。',[['错过处理','最新一次、全部、跳过或交人工选择'],['并发已满','排队、跳过或按约定合并为最新任务'],['补跑约束','限制数量、速率、并发和副作用次数']],'外置调度降低重复触发概率，不提供外部动作恰好一次。'),
    s('等审批可以释放算力，但保留状态仍有成本','工作流','能否休眠取决于恢复能力，不取决于内置或外置。',[['持久等待','保存等待对象、版本和恢复位置'],['审批唤醒','接收方校验身份、Task、版本和事件有效性'],['完整预算','算力外还有存储、网络、重试与人工成本']],'审批超时不是批准；恢复时重查授权，预算耗尽应暂停。'),
  ]},
  {id:'ch10-workflow',title:'10.3 工作流依赖与重跑',scene:'llm-ch10-workflow',sourceUrl:overview,steps:[
    s('固定DAG可以嵌入动态Agent节点','汇聚语义','编排结构、触发方式与异步执行可以独立组合。',[['固定依赖','DAG保持无环，按依赖驱动节点就绪'],['局部自主','单个节点内部可以运行完整Agent循环'],['有界迭代','集合动态展开；真正带环业务改用状态机']],'多个业务节点和依赖边已能表达并行，不必强加控制节点。'),
    s('AND等哪些终态，OR赢后怎样收尾','检查点','汇聚必须定义失败与迟到分支的处置。',[['AND','全部到终态后，按全成功或阈值策略继续'],['OR','任一满足条件即继续，显式取消未选分支'],['迟到结果','归档审计，不改变已经就绪的下游']],'取消请求不一定瞬间消除已发生副作用，还要处理收尾。'),
    s('Checkpoint可复用计算，不自动去重外部写入','持久任务','外部提交与本地检查点之间仍存在故障窗口。',[['可复用','版本匹配的步骤结果可直接读取'],['危险窗口','邮件已发送，节点检查点尚未提交'],['按需组合','幂等、账本、Outbox、围栏、对账与补偿']],'围栏拒绝旧执行者，不替代跨系统事务或业务对账。'),
  ]},
  {id:'ch10-durable',title:'10.4 持久执行内核',scene:'llm-ch10-durable',sourceUrl:durable,steps:[
    s('从保存消息，到保存可恢复的任务阶段','原子提交','恢复依据是已提交逻辑边界，不是旧程序某一行。',[['持久对象','Entry记录历史，Document保存结构化状态'],['任务阶段','Task保存类型、版本、checkpoint与等待'],['受理身份','Submission与requestId关联原输入及结果']],'async/await不创造跨进程等待关系，数据库名也不决定可靠性。'),
    s('记录、文档与任务一起提交后，才允许推进','逐封恢复','同一Commit原子保存相关事实与下一执行位置。',[['一起保存','回执Entry、邮件Document和子Task终态'],['提交之外','模型请求和真实工具操作不占存储事务'],['持久后可见','先Storage确认，再更新内存视图并唤醒']],'原子性覆盖内核数据，发邮件本身仍需要外部确认契约。'),
    s('第四封查原操作，第五封才开始执行','交互任务','逐封操作身份与外部可查询性决定恢复粒度。',[['已确认','前三封读取回执，不重新发送'],['结果未知','第四封按原操作ID查询，确认后补记'],['未执行','第五封从初始阶段运行'],['前提限制','邮件服务须支持幂等受理与原操作查询']],'没有查询与幂等能力时保留未知，交业务核实，不能猜。'),
  ]},
  {id:'ch10-scope',title:'10.5 会话任务交互',scene:'llm-ch10-scope',sourceUrl:scope,steps:[
    s('submit排后续工作，steer调整当前任务','断线回放','Session含Thread，Thread有队列，Turn标识任务。',[['顺序请求','调查之后写报告，submit创建后续Turn'],['运行插话','不要改生产配置，steer送到原Turn'],['独立工作','另开Thread审查固定补丁，结论显式转交']],'Thread隔离上下文，不自动隔离文件、凭证或Sandbox。'),
    s('页面回放只观察原任务，不再发起模型调用','异步工具','保存Session、Thread、Turn身份与消费游标。',[['提交重试','相同requestId和原输入找回同一Turn'],['重新观察','读取状态、历史与持久事件'],['游标失效','用快照替换视图，再接后续事件']],'关闭订阅不取消后台工作，实时文字预览不是恢复唯一依据。'),
    s('测试等二十分钟，要接回原执行而不是重跑','分离执行','executionId把意图、物理运行、结果和应用位置串起来。',[['原操作运行','按原身份查询，不启动第二份测试'],['结果已保存','补交原结果，接回原检查点'],['已应用确认','应用结果与新检查点一起提交'],['原操作未知','继续核实，业务失败与传输中断分别处理']],'ReAct负责推理，Harness组织信息，Durable延续执行。'),
  ]},
  {id:'ch10-runtime',title:'10.6 接管与持续服务',scene:'llm-ch10-runtime',sourceUrl:scope,steps:[
    s('Brain可替换，Hands接回原Sandbox与结果','租约接管','两侧账本与稳定资源绑定让长工具独立推进。',[['Brain','通过Executor选择Java或Python工具环境'],['Hands','受理原执行并保存输出、结果与交付状态'],['三通道','commands、controls与updates分工'],['边界说明','唤醒MQ是提示，不承担工具结果传输']],'Brain 与 Hands 细粒度分离属于演进架构，需核对实际版本支持。'),
    s('通知加速发现，租约决定谁能继续','持续服务','共享状态、兼容定义、执行权与原工作区缺一不可。',[['失联接管','旧租约到期，新实例认领原任务'],['拒绝旧写','Fencing阻止旧实例覆盖新进度'],['遗漏兜底','定期扫描权威状态，通知丢失仍可发现'],['版本条件','定义或状态不能兼容时保留阻塞原因']],'持久化重试与退避，不能每换实例就把重试额度清零。'),
    s('持续在线可以休眠，但每次行动都有来源','回到导读','事件入口、业务定时器和消息交付各有独立职责。',[['新工作','告警或巡检用稳定身份创建新的Turn'],['原工作','审批和测试结果接回未完成Turn'],['消息交付','业务消息Outbox与工具结果Outbox分开'],['通知节奏','任务完成和用户已收到通知分别记录']],'长期记忆解释背景，Durable记录进度；业务事实仍查询权威系统。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[['task','执行成功就算业务完成？','五层完成语义与权威状态'],['schedule','停机漏了三次巡检怎么办？','触发、错过策略与等待成本'],['workflow','分支先返回，其他分支呢？','依赖、汇聚与局部重跑'],['durable','第四封邮件到底发没发？','原子提交和逐封恢复'],['scope','“接着做”和“改要求”一样吗？','队列、插话与原任务观察'],['runtime','旧实例醒来会不会覆盖新进度？','账本、围栏与持续服务']];
  return <>
    <Heading title="五封邮件：前三封已确认，第四封结果未知" sub="进程在保存第四封回执前崩溃，第五封尚未开始；“重新运行”会重复吗？"/>
    {[1,2,3,4,5].map((n,i)=><Card key={n} x={45+i*150} y={110} w={110} h={60} title={`邮件${n}`} sub={n<4?'已确认':n===4?'未知':'未开始'} hue={n<4?'sage':n===4?'peach':'blue'}/>)}
    {q.map(([id,t,sub],i)=><Card key={id} x={45+i%3*250} y={225+Math.floor(i/3)*125} w={210} h={80} title={t} sub={sub} hue="yellow" active onClick={()=>select?.('ch10-'+id)}/>)}
    <text x="400" y="475" textAnchor="middle" fontSize="11.5" fill="#776981">三篇子文共同回答：任务怎样跨越连接与实例生命周期</text>
  </>;
}
function Authority() {
  return <>
    <Heading title="Task长期存在，Session与执行实例可以更换" sub="一次分析报告任务可跨Session续跑，但必须显式装载授权的Task State"/>
    <DiagramZone x={50} y={115} w={700} h={125} title="业务应用拥有Task权威" hue="yellow">
      <Card x={75} y={155} w={200} h={55} title="业务参数 / 成功标准" hue="yellow"/>
      <Card x={305} y={155} w={190} h={55} title="已完成步骤 / 等待对象" hue="blue"/>
      <Card x={525} y={155} w={200} h={55} title="副作用记录 / 版本" hue="peach"/>
    </DiagramZone>
    <Card x={70} y={340} w={230} h={65} title="Session A / Worker A" sub="准备报告后进入审批等待" hue="lavender"/>
    <Card x={500} y={340} w={230} h={65} title="Session B / Worker B" sub="校验授权并加载原状态续跑" hue="sage"/>
    <Arrow points={[[185,340],[185,240]]} label="保存进度"/><Arrow points={[[615,240],[615,340]]} label="显式恢复"/>
    <Caption y={467}>Runtime保存租约与实例状态，Environment落实网络、资源与权限隔离</Caption>
  </>;
}
function Completion() {
  return <>
    <Heading title="执行信号与Outcome之间，还隔着证据核验" sub="运维可以修正授权范围内的执行状态，但不能因此替业务宣布成功"/>
    <Card x={55} y={115} w={190} h={65} title="Worker在线 / 租约有效" sub="运维状态：能不能执行" hue="blue"/>
    <Card x={310} y={115} w={190} h={65} title="Execution succeeded" sub="本次运行已经结束" hue="lavender"/>
    <Card x={565} y={115} w={190} h={65} title="候选证据" sub="日志、快照、报告、Trace" hue="yellow"/>
    <Arrow points={[[245,147],[310,147]]}/><Arrow points={[[500,147],[565,147]]}/>
    <Card x={565} y={330} w={190} h={65} title="Evidence" sub="来源完整且满足验收引用" hue="sage"/>
    <Card x={310} y={330} w={190} h={65} title="授权Verifier核验" sub="按业务成功标准判断" hue="blue"/>
    <Card x={55} y={330} w={190} h={65} title="业务Outcome" sub="报告可读、结论可追溯" hue="sage"/>
    <Arrow points={[[660,180],[660,330]]}/><Arrow points={[[565,362],[500,362]]}/><Arrow points={[[310,362],[245,362]]}/>
    <Caption y={470}>Evaluation提供评分与诊断；只有获得授权并符合标准，评分才参与验收</Caption>
  </>;
}
function Queue() {
  return <>
    <Heading title="异步把请求寿命和执行寿命分开" sub="受理后返回Task ID；后续靠查询、通知和可恢复状态跟踪，不要求用户一直在线"/>
    <Card x={45} y={115} w={170} h={65} title="可靠受理Task" sub="稳定ID + 业务状态" hue="blue"/>
    <Card x={315} y={115} w={170} h={65} title="优先级队列" sub="同优先级FIFO" hue="yellow"/>
    <Card x={585} y={115} w={170} h={65} title="调度器" sub="租约、重试、槽位选择" hue="lavender"/>
    <Arrow points={[[215,147],[315,147]]}/><Arrow points={[[485,147],[585,147]]}/>
    <DiagramZone x={65} y={300} w={300} h={125} title="Worker池忙碌" hue="peach">
      <Tiny x={145} y={350} w={110} label="槽位已满"/><Tiny x={285} y={350} w={110} label="暂停拉取"/>
      <Caption x={215} y={395}>配额、水位与完成速率联合背压</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={300} w={300} h={125} title="权威状态持久化" hue="sage">
      <Caption x={585} y={345}>回调、轮询与Watch只给变化信号</Caption><Caption x={585} y={395}>漏信号后重新读取状态并对账</Caption>
    </DiagramZone>
    <Arrow points={[[670,180],[670,250],[215,250],[215,300]]}/>
    <Caption y={470}>队列持续积压需限速、拒绝或扩容；查询失败先看租约，不能直接认定失效</Caption>
  </>;
}
function Triggers() {
  return <>
    <Heading title="何时产生任务，与怎样执行任务，是不同维度" sub="时间触发和事件触发都转换为Task，共用调度、重试与状态恢复"/>
    <DiagramZone x={45} y={120} w={280} h={250} title="时间入口" hue="blue">
      <Caption x={185} y={175}>Cron：每天固定时刻</Caption><Caption x={185} y={245}>ScheduledAt：未来一次</Caption><Caption x={185} y={315}>FixedRate：按固定频率</Caption>
    </DiagramZone>
    <DiagramZone x={475} y={120} w={280} h={250} title="事件入口" hue="sage">
      <Caption x={615} y={175}>Webhook：业务方推送</Caption><Caption x={615} y={245}>MQ：订阅业务事件</Caption><Caption x={615} y={315}>内部事件：其他Task完成</Caption>
    </DiagramZone>
    <Card x={300} y={395} w={200} h={55} title="同一任务队列" sub="调度ID + 计划发生时间" hue="yellow"/>
    <Arrow points={[[185,370],[185,422],[300,422]]}/><Arrow points={[[615,370],[615,422],[500,422]]}/>
    <Caption y={483}>明确时区、授权范围和发生标识；定时器不拥有业务成功判定权</Caption>
  </>;
}
function Misfire() {
  return <>
    <Heading title="调度器停机三小时：错过的巡检该怎样补？" sub="常见可选策略：支持范围和默认值需以具体调度系统实现为准"/>
    <Tiny x={130} y={115} w={130} label="09:00 漏触发"/><Tiny x={330} y={115} w={130} label="10:00 漏触发"/><Tiny x={530} y={115} w={130} label="11:00 漏触发"/>
    <path d="M80 155H720" stroke="#59446a" strokeWidth="2"/><Caption x={680} y={190}>12:00恢复</Caption>
    {[
      {x:45,t:'run_latest',sub:'只补最新一次',h:'blue' as const},
      {x:235,t:'run_all',sub:'有上限地补全部',h:'yellow' as const},
      {x:425,t:'skip',sub:'从下个未来点继续',h:'sage' as const},
      {x:615,t:'prompt',sub:'挂起交业务方选择',h:'peach' as const},
    ].map(p=><Card key={p.t} x={p.x} y={250} w={140} h={90} title={p.t} sub={p.sub} hue={p.h}/>)}
    <DiagramZone x={75} y={395} w={650} h={65} title="另一项约定：当前并发已满" hue="paper">
      <Caption x={400} y={435}>排队、跳过或合并为最新；补跑仍限制数量、速率和外部副作用</Caption>
    </DiagramZone>
  </>;
}
function Waiting() {
  return <>
    <Heading title="hold可以不占推理算力，但恢复材料和环境仍有成本" sub="是否常驻由持久等待能力决定，不能单凭内置或外置调度下结论"/>
    <Card x={55} y={115} w={180} h={65} title="保存审批等待" sub="Task、版本、对象和继续位置" hue="yellow"/>
    <Card x={310} y={115} w={180} h={65} title="按条件释放Worker" sub="状态与必要环境继续保留" hue="blue"/>
    <Card x={565} y={115} w={180} h={65} title="审批事件到Runtime" sub="主体、结论、Task与审批版本" hue="sage"/>
    <Arrow points={[[235,147],[310,147]]}/><Arrow points={[[490,147],[565,147]]}/>
    <DiagramZone x={70} y={300} w={660} h={130} title="重新投递之前的确定性检查" hue="peach">
      <Card x={90} y={340} w={185} h={60} title="未过期且未重复" hue="peach"/>
      <Card x={307} y={340} w={185} h={60} title="符合当前状态与授权" hue="yellow"/>
      <Card x={525} y={340} w={185} h={60} title="预算与资源仍可用" hue="blue"/>
    </DiagramZone>
    <Arrow points={[[655,180],[655,250],[400,250],[400,300]]}/>
    <Caption y={470}>存储、通知、环境、重试、人工与网络都计成本；超时本身不构成批准</Caption>
  </>;
}
function Dag() {
  return <>
    <Heading title="DAG固定依赖，节点内部仍可以动态决策" sub="触发方式、异步执行和工作流编排可以组合，不必捆绑选择"/>
    <Card x={45} y={220} w={130} h={65} title="读取问题" hue="blue"/>
    <Card x={290} y={115} w={200} h={65} title="Agent调查节点" sub="内部可多轮调用工具" hue="lavender"/>
    <Card x={290} y={330} w={200} h={65} title="固定数据校验节点" sub="确定性规则" hue="yellow"/>
    <Card x={625} y={220} w={130} h={65} title="汇总交付" hue="sage"/>
    <Arrow points={[[175,252],[230,252],[230,147],[290,147]]}/><Arrow points={[[230,252],[230,362],[290,362]]}/>
    <Arrow points={[[490,147],[560,147],[560,252],[625,252]]}/><Arrow points={[[490,362],[560,362],[560,252]]}/>
    <Caption y={450}>ForEach可运行时展开有界子图；审批驳回再起草这类真循环用状态机</Caption>
    <Caption y={480}>DAG本身保持无环；节点检查点按版本保存输入、输出与状态</Caption>
  </>;
}
function Joins() {
  return <>
    <Heading title="并行分支怎样汇聚，要把失败和迟到规则写明" sub="普通依赖按成功或跳过就绪；显式Join另有自己的就绪策略"/>
    <DiagramZone x={45} y={120} w={325} h={300} title="AND Join" hue="blue">
      <Tiny x={130} y={175} w={110} label="分支A终态"/><Tiny x={285} y={175} w={110} label="分支B终态"/>
      <Card x={100} y={270} w={220} h={65} title="所有分支到达终态后" sub="全成功或至少N成功才继续" hue="sage"/>
      <Arrow points={[[130,188],[130,235],[210,235],[210,270]]}/><Arrow points={[[285,188],[285,235],[210,235]]}/>
      <Caption x={207} y={390}>失败、取消、跳过也要纳入策略</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={300} title="OR Join" hue="yellow">
      <Tiny x={515} y={175} w={110} label="分支A先满足"/><Tiny x={670} y={175} w={110} label="分支B未选中"/>
      <Card x={485} y={270} w={220} h={65} title="立即就绪并取消其他分支" sub="迟到结果只归档审计" hue="peach"/>
      <Arrow points={[[515,188],[515,235],[595,235],[595,270]]}/>
      <Caption x={592} y={390}>未选分支不能继续无边界地产生副作用</Caption>
    </DiagramZone>
    <Caption y={470}>结果汇聚与实际操作收尾分别记录，取消不自动撤销已提交外部操作</Caption>
  </>;
}
function Gap() {
  return <>
    <Heading title="外部动作已发生，本地检查点却可能还没保存" sub="Checkpoint避免重复计算，外部副作用是否幂等仍由业务和外部系统共同决定"/>
    <Card x={45} y={130} w={190} h={70} title="保存发送意图" sub="固定operationId、收件人与正文" hue="blue"/>
    <Card x={310} y={130} w={190} h={70} title="邮件服务接受请求" sub="外部事实已经改变" hue="yellow"/>
    <Card x={575} y={130} w={180} h={70} title="尚未保存回执" sub="此刻进程崩溃" hue="peach"/>
    <Arrow points={[[235,165],[310,165]]}/><Arrow points={[[500,165],[575,165]]}/>
    <DiagramZone x={65} y={310} w={300} h={120} title="能确认原操作" hue="sage">
      <Caption x={215} y={355}>按幂等键查询，补记同一回执</Caption><Caption x={215} y={400}>不重发已经完成的邮件</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={310} w={300} h={120} title="不能查询也不能幂等" hue="peach">
      <Caption x={585} y={355}>保留UNKNOWN并核实</Caption><Caption x={585} y={400}>不能盲目重发，也不能直接跳过</Caption>
    </DiagramZone>
    <Caption y={470}>按后端能力组合事务、Outbox、去重账本、围栏与补偿，不机械堆叠</Caption>
  </>;
}
function Persistent() {
  return <>
    <Heading title="把调用栈里的进度，变成可解释的持久对象" sub="Durable子文展示执行内核；AgentScope Durable子文再展开Thread / Turn接口"/>
    <DiagramZone x={45} y={120} w={710} h={285} title="Session作为状态与提交范围" hue="paper">
      <Card x={70} y={165} w={190} h={65} title="Entry" sub="不可变用户输入、模型与工具结果" hue="blue"/>
      <Card x={305} y={165} w={190} h={65} title="Document" sub="计划、回执、带版本业务数据" hue="yellow"/>
      <Card x={540} y={165} w={190} h={65} title="Task" sub="类型、版本、阶段与checkpoint" hue="lavender"/>
      <Tiny x={180} y={315} w={230} label="Submission：稳定受理与处理结果"/>
      <Tiny x={555} y={315} w={290} label="pending / waiting / sleeping / completing"/>
      <Caption x={400} y={380}>恢复读取已保存阶段，找到兼容处理器，再获得调度机会</Caption>
    </DiagramZone>
    <Caption y={470}>阶段代码可以重入；外部不可重复动作必须拆分或保存可确认的操作身份</Caption>
  </>;
}
function Commit() {
  return <>
    <Heading title="原子Commit使回执、任务终态和业务进度一起生效" sub="普通关键提交必须先持久化再采纳；高频文字预览可以是受限的延迟例外"/>
    <DiagramZone x={55} y={115} w={690} h={130} title="一个事务草稿的写集合" hue="yellow">
      <Card x={75} y={155} w={190} h={60} title="追加工具结果Entry" hue="blue"/>
      <Card x={305} y={155} w={190} h={60} title="更新邮件回执Document" hue="yellow"/>
      <Card x={535} y={155} w={190} h={60} title="结束子Task并推进父等待" hue="sage"/>
    </DiagramZone>
    <StepBadge x={150} y={305} num={1}/><StepBadge x={400} y={305} num={2}/><StepBadge x={650} y={305} num={3}/>
    <Card x={55} y={340} w={190} h={65} title="校验并冻结写集合" sub="同Session提交按序" hue="blue"/>
    <Card x={305} y={340} w={190} h={65} title="Storage原子持久化" sub="明确提交回执" hue="yellow"/>
    <Card x={555} y={340} w={190} h={65} title="采纳、更新视图、唤醒" sub="下一阶段只依赖已确认事实" hue="sage"/>
    <Arrow points={[[245,372],[305,372]]}/><Arrow points={[[495,372],[555,372]]}/>
    <Caption y={470}>模型调用与邮件发送在事务之外；这不是内核数据和外部服务的跨系统事务</Caption>
  </>;
}
function Emails() {
  return <>
    <Heading title="恢复五封邮件：读回执、查原操作、启动未做工作" sub="此例明确依赖邮件服务支持稳定操作ID的幂等受理与原操作查询"/>
    <DiagramZone x={45} y={120} w={220} h={290} title="邮件1—3 · 已确认" hue="sage">
      <Card x={65} y={165} w={180} h={65} title="读取保存的回执" sub="复用终态与完整结果" hue="sage"/>
      <Caption x={155} y={305}>不再发送</Caption><Caption x={155} y={370}>父任务等待关系仍存在</Caption>
    </DiagramZone>
    <DiagramZone x={290} y={120} w={220} h={290} title="邮件4 · 结果未知" hue="yellow">
      <Card x={310} y={165} w={180} h={65} title="查询原operationId" sub="确认已发送则补记回执" hue="yellow"/>
      <Caption x={400} y={305}>原身份绑定收件人与正文</Caption><Caption x={400} y={370}>不能把重试变成新发送</Caption>
    </DiagramZone>
    <DiagramZone x={535} y={120} w={220} h={290} title="邮件5 · 尚未开始" hue="blue">
      <Card x={555} y={165} w={180} h={65} title="执行初始阶段" sub="先保存发送意图" hue="blue"/>
      <Caption x={645} y={305}>完成后原子保存结果</Caption><Caption x={645} y={370}>全部收尾后父任务汇总</Caption>
    </DiagramZone>
    <Caption y={470}>黑盒批量工具不知道内部逐封进度；需要业务子任务公开恢复边界</Caption>
  </>;
}
function Turns() {
  return <>
    <Heading title="排队的新工作，与正在执行的补充要求，分开处理" sub="AgentScope Durable：ReActAgent管推理，HarnessAgent管信息，Durable管持久延续"/>
    <DiagramZone x={45} y={120} w={445} h={285} title="Session中的main Thread" hue="blue">
      <Card x={65} y={165} w={180} h={70} title="调查Turn：执行中" sub="定位订单服务超时" hue="lavender"/>
      <Card x={285} y={165} w={180} h={70} title="报告Turn：排队" sub="submit：调查后写报告" hue="yellow"/>
      <Arrow points={[[245,200],[285,200]]}/>
      <Card x={95} y={310} w={340} h={55} title="steer：先不要改生产配置" sub="持久受理后在原执行安全边界应用" hue="peach"/>
      <Arrow points={[[155,310],[155,235]]}/>
    </DiagramZone>
    <DiagramZone x={530} y={120} w={225} h={285} title="review Thread独立上下文" hue="sage">
      <Card x={550} y={165} w={185} h={70} title="审查Turn" sub="读取固定版本补丁" hue="sage"/>
      <Caption x={642} y={310}>结论由应用明确转交</Caption><Caption x={642} y={370}>文件和凭证另配权限</Caption>
    </DiagramZone>
    <Caption y={470}>steer不撤回已发送工具；确认signal.applied等事件后才知道新要求已生效</Caption>
  </>;
}
function Replay() {
  return <>
    <Heading title="重新打开页面，是观察原Turn，不是再提交一遍" sub="请求响应丢失时可用原requestId和原输入重试，取得相同任务身份"/>
    <Card x={55} y={115} w={190} h={65} title="保存的身份" sub="Session / Thread / Turn" hue="blue"/>
    <Card x={310} y={115} w={190} h={65} title="查询原任务" sub="status、history与当前快照" hue="yellow"/>
    <Card x={565} y={115} w={190} h={65} title="游标续传事件" sub="从上次确认位置继续" hue="sage"/>
    <Arrow points={[[245,147],[310,147]]}/><Arrow points={[[500,147],[565,147]]}/>
    <DiagramZone x={65} y={300} w={300} h={125} title="游标仍有效" hue="blue">
      <Caption x={215} y={350}>接收后续持久事件</Caption><Caption x={215} y={400}>界面幂等应用进度</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={300} w={300} h={125} title="游标已失效" hue="yellow">
      <Caption x={585} y={350}>当前快照替换旧视图</Caption><Caption x={585} y={400}>再继续接收后续事件</Caption>
    </DiagramZone>
    <Caption y={470}>回放不重调模型或工具；关闭观察连接不会隐式取消后台任务</Caption>
  </>;
}
function Handoff() {
  return <>
    <Heading title="同一个executionId，区分三次持久交接" sub="测试本身失败、结果传输中断和原操作未知，必须分别处理"/>
    <StepBadge x={150} y={112} num={1}/><StepBadge x={400} y={112} num={2}/><StepBadge x={650} y={112} num={3}/>
    <Card x={45} y={155} w={210} h={85} title="调用意图已保存" sub="检查点 + 固定参数 + 等待条件" hue="blue"/>
    <Card x={295} y={155} w={210} h={85} title="工具完成且结果已保存" sub="原执行身份、完整输出与状态" hue="yellow"/>
    <Card x={545} y={155} w={210} h={85} title="结果已应用到上下文" sub="应用确认 + 新检查点原子提交" hue="sage"/>
    <Arrow points={[[255,197],[295,197]]}/><Arrow points={[[505,197],[545,197]]}/>
    <DiagramZone x={65} y={330} w={670} h={95} title="接管者先定位缺哪一次交接" hue="paper">
      <Caption x={400} y={372}>仍运行 → 查询等待　　已完成 → 补交原结果　　未应用 → 接回原检查点</Caption>
      <Caption x={400} y={405}>不能确认 → 保留UNKNOWN核实，不启动重复操作</Caption>
    </DiagramZone>
    <Caption y={470}>原测试明确失败则交回Agent决定下一步；修改后新测试是新的业务行动</Caption>
  </>;
}
function BrainHands() {
  return <>
    <Heading title="Brain推进决策，Hands管理原工具执行" sub="下面依据AgentScope Durable实现；AgentCore子文中的更细分离需区分演进方向"/>
    <DiagramZone x={45} y={120} w={280} h={290} title="Brain" hue="lavender">
      <Card x={65} y={165} w={240} h={65} title="HarnessAdapter / Runtime" sub="原生检查点与任务继续位置" hue="lavender"/>
      <Card x={65} y={305} w={240} h={65} title="RecordStore / SessionBackend" sub="待发命令、已接收结果与应用确认" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={475} y={120} w={280} h={290} title="Hands" hue="sage">
      <Card x={495} y={165} w={240} h={65} title="ExecutionStore / Worker" sub="受理、去重、查询与取消原操作" hue="sage"/>
      <Card x={495} y={305} w={240} h={65} title="SandboxBindings" sub="保存Java或Python工作区身份" hue="peach"/>
      <Arrow points={[[615,230],[615,305]]}/>
    </DiagramZone>
    <Arrow points={[[325,195],[475,195]]} label="commands / controls"/>
    <Arrow points={[[475,337],[325,337]]} label="updates结果回传"/>
    <Caption y={470}>两侧账本持久化后交接；恢复沿用原Sandbox，不能把空目录当原工作区</Caption>
  </>;
}
function Lease() {
  return <>
    <Heading title="MQ提示哪里有变化，租约与围栏决定谁能提交" sub="兼容Agent定义、共享Backend和原工作区访问权限是跨主机接管前提"/>
    <Card x={55} y={120} w={190} h={65} title="实例A失联" sub="旧租约到期" hue="peach"/>
    <Card x={310} y={120} w={190} h={65} title="扫描 / 通知发现任务" sub="重新读取权威状态" hue="yellow"/>
    <Card x={565} y={120} w={190} h={65} title="实例B获得新租约" sub="加载原Turn与检查点" hue="sage"/>
    <Arrow points={[[245,152],[310,152]]}/><Arrow points={[[500,152],[565,152]]}/>
    <DiagramZone x={65} y={310} w={300} h={120} title="A恢复后使用旧token提交" hue="peach">
      <VerdictBadge x={90} y={340} ok={false} text="Fencing拒绝过期执行权"/>
      <Caption x={215} y={405}>防止覆盖B已经推进的状态</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={310} w={300} h={120} title="B沿原重试状态继续" hue="blue">
      <Caption x={585} y={355}>重试次数与退避时间也持久化</Caption><Caption x={585} y={405}>版本无法解释时阻塞，不猜测迁移</Caption>
    </DiagramZone>
    <Caption y={470}>通知丢失靠扫描兜底；MQ唤醒不替代工具命令、控制与结果通道</Caption>
  </>;
}
function AlwaysOn() {
  return <>
    <Heading title="持续服务是多次工作的循环，不要求推理进程永远在线" sub="告警入口、业务定时器、持久任务与面向用户的消息交付由应用共同组织"/>
    <Card x={45} y={120} w={190} h={65} title="事件收件箱" sub="告警、用户消息与外部回调" hue="blue"/>
    <Card x={310} y={120} w={190} h={65} title="稳定身份提交Turn" sub="新工作排队，原响应接回原任务" hue="lavender"/>
    <Card x={575} y={120} w={180} h={65} title="完成工作并保存" sub="等待工具、审批或未来时间" hue="yellow"/>
    <Arrow points={[[235,152],[310,152]]}/><Arrow points={[[500,152],[575,152]]}/>
    <Card x={575} y={330} w={180} h={65} title="业务定时器" sub="三十分钟后生成新的巡检事件" hue="sage"/>
    <Card x={310} y={330} w={190} h={65} title="用户消息发件箱" sub="另记投递状态与渠道重试" hue="blue"/>
    <Arrow points={[[665,185],[665,330]]}/><Arrow points={[[575,362],[500,362]]}/>
    <Arrow points={[[575,380],[540,380],[540,445],[140,445],[140,185]]} label="下一次有工作再唤醒" dashed/>
    <Caption x={400} y={483}>任务完成 ≠ 用户已收到通知；Memory解释背景，Durable保存执行进度</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch10-overview':[{label:'五封邮件中断现场与六个可点击工程追问',render:(_p,select)=><Index select={select}/>}],
  'llm-ch10-task':[
    {label:'Task权威状态跨Session与Worker的显式接续',render:()=> <Authority/>},
    {label:'运维 执行 候选材料 Evidence Verifier Outcome分层',render:()=> <Completion/>},
    {label:'异步受理 队列调度 槽位背压与权威状态对账',render:()=> <Queue/>},
  ],
  'llm-ch10-schedule':[
    {label:'定时和事件触发汇入统一Task执行路径',render:()=> <Triggers/>},
    {label:'停机错过触发的四种处理与并发阻塞策略',render:()=> <Misfire/>},
    {label:'审批持久等待 释放Worker 与恢复有效性校验',render:()=> <Waiting/>},
  ],
  'llm-ch10-workflow':[
    {label:'无环固定依赖与内部动态Agent节点组合',render:()=> <Dag/>},
    {label:'AND终态策略和OR先到取消迟到处理对照',render:()=> <Joins/>},
    {label:'外部发送提交与本地Checkpoint之间的故障窗口',render:()=> <Gap/>},
  ],
  'llm-ch10-durable':[
    {label:'持久Entry Document Task Submission与逻辑恢复边界',render:()=> <Persistent/>},
    {label:'回执记录 业务文档 子任务状态的原子Commit提交顺序',render:()=> <Commit/>},
    {label:'五封邮件逐封复用 查原操作与启动未执行工作的恢复',render:()=> <Emails/>},
  ],
  'llm-ch10-scope':[
    {label:'Session Thread Turn的submit排队与steer安全插话',render:()=> <Turns/>},
    {label:'原任务身份查询 事件游标续传与快照替换观察',render:()=> <Replay/>},
    {label:'工具意图 原执行结果 上下文应用的三次持久交接',render:()=> <Handoff/>},
  ],
  'llm-ch10-runtime':[
    {label:'Brain Hands两侧账本 三通道与原Sandbox资源绑定',render:()=> <BrainHands/>},
    {label:'实例失联 新租约接管 与Fencing拒绝旧写机制',render:()=> <Lease/>},
    {label:'事件收件箱 持久Turn 业务定时器与用户消息交付',render:()=> <AlwaysOn/>},
  ],
};
