import {isoScenes} from './ch09/stages';
import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const root='https://aliyun.github.io/ai-agent-handbook/run/';
const source=root+'chapter-09.html';
const overview=root+'chapter-09/overview.html';
const routing=root+'chapter-09/intelligent-routing.html';
const practice=root+'chapter-09/hiroute-coding-practice.html';
export const sourceUrls:string[]=[root,source,overview,routing,practice];
export const lessons:Lesson[]=[
 {id:'ch09-guide',title:'本章导读',scene:'llm-ch09-guide',isOverview:true,steps:[
  {title:'统一入口之后，为什么仍会超支、越权和假完成？',anchor:'网关边界',lead:'统一治理的是调用路径，业务任务仍有自己的权威边界。',points:[{label:'三类语义',text:'模型、工具和 Agent 入口各自治理不同对象'},{label:'工程底线',text:'重试预算、流式解析、真实身份与审批重新准入'},{label:'智价比',text:'同一验收标准下，衡量完成任务的总成本'}],takeaway:'HTTP 成功、用量可见和模型评分都不能代替业务 Outcome。'},
 ]},
 {id:'ch09-boundary',title:'9.1 三种入口语义',scene:'llm-ch09-boundary',steps:[
  {title:'三种网关语义可组合，不是成熟度台阶',anchor:'完整调用',lead:'模型调用、工具执行和任务入口具有不同的治理对象。',points:[{label:'LLM',text:'模型端点、协议、可靠性和实际尝试计量'},{label:'MCP',text:'工具代理、目录集成和当前身份的执行权限'},{label:'Agent',text:'身份、路由、配额、亲和与跨调用关联'}],takeaway:'任务状态、恢复契约和成功判定不因流量过网关而转移。'},
  {title:'客服退款：入口治理一路跟到实际执行',anchor:'模型治理',lead:'一次任务经过多种策略点，最终回到业务账本验收。',points:[{label:'任务入口',text:'核验委托身份，路由到具备所需能力的运行时'},{label:'模型与工具',text:'模型选择降级；查询鉴权；退款等待审批'},{label:'结果归属',text:'批准后重新准入，结果用量回写任务关联记录'}],takeaway:'三类语义可同进程，也可分组件；身份和计费关联必须一致。'},
 ]},
 {id:'ch09-llm',title:'9.2 模型流量与预算',scene:'llm-ch09-llm',steps:[
  {title:'选模型与选推理实例，是两次不同判断',anchor:'流式边界',lead:'能力路由改变输出行为，端点调度优化运行条件。',points:[{label:'模型选择',text:'任务能力、数据地域、成本门槛与质量回归'},{label:'端点选择',text:'队列、在途请求与缓存局部性等实现信号'},{label:'适配边界',text:'声明能力子集，记录适配器和实际模型版本'}],takeaway:'接口兼容不代表能力等价，缓存亲和不代表业务状态恢复。'},
  {title:'半个字节事件与首个心跳，都不是首个有效 Token',anchor:'重试放大',lead:'SSE 需要增量重组事件，时延与结算都要保留真实边界。',points:[{label:'解析',text:'跨切片重组，限制单事件、缓冲和解析时间'},{label:'时限',text:'连接、首字节、首 Token、空闲和总截止分别定义'},{label:'未知用量',text:'中断、取消或缺失 usage 不得记录为零消耗'}],takeaway:'HTTP 200 后仍可能出现流内错误，客户端取消不证明上游停止。'},
  {title:'每层重试三次，一次逻辑调用可能执行九次',anchor:'严格预算',lead:'跨层传递绝对截止时间、剩余尝试与成本上限。',points:[{label:'先判断',text:'认证错不重试，结果不明先按可能已执行处理'},{label:'再约束',text:'逻辑调用关联实际尝试，原子消耗尝试额度'},{label:'再切换',text:'检查工具、结构化输出、地域和能力兼容性'}],takeaway:'流式已提交后通常不能透明重放；没有可靠兜底就明确失败。'},
  {title:'先查余额后扣费，无法保证并发下的严格上限',anchor:'工具准入',lead:'严格预算需要可证明的最大消耗、原子预留与幂等结算。',points:[{label:'超支窗口',text:'余额 100，两次各 80 同时通过可能消耗 160'},{label:'原子准入',text:'可用额度扣除已结算与在途预留，再检查最大消耗'},{label:'结算对账',text:'按实际用量结算；结果未知不因租约到期就退款'}],takeaway:'速率、时间窗、余额配额与严格预算分别声明，不能混称。'},
 ]},
 {id:'ch09-mcp',title:'9.3 工具协议与授权',scene:'llm-ch09-mcp',steps:[
  {title:'通告的能力、当前权限和执行结果要分开看',anchor:'不可旁路',lead:'Registry 给目录，网关做准入，资源端执行最终限制。',points:[{label:'目录发现',text:'端点版本和能力声明，不证明依赖健康或获授权'},{label:'逐次鉴权',text:'过滤可见清单后，实际调用仍必须再次检查'},{label:'协议信息',text:'clientInfo 与协议元数据不能充当身份凭据'}],takeaway:'Schema 合法不代表业务授权成立，工具输出也不是可信指令。'},
  {title:'如果还持有直连密钥，入口策略就能被绕过',anchor:'桥接范围',lead:'不可绕过依赖凭证、网络与资源端限制共同成立。',points:[{label:'身份交集',text:'调用者、工作负载、任务委托和资源限制取交集'},{label:'路径收敛',text:'托管凭证、约束出口与发现，禁止未授权直连'},{label:'参数限制',text:'主机路径编码与资源权限防止模板越界'}],takeaway:'框架理解任务意图，网关统一策略，资源端限制最终操作。'},
  {title:'协议桥接要声明方向，不能假装所有版本都兼容',anchor:'任务关联',lead:'参考实现支持 Modern 下游到 Legacy 上游的有限桥接。',points:[{label:'版本声明',text:'分别验证发现、调用、订阅与可选任务扩展'},{label:'镜像校验',text:'头部协议方法名称与正文按对应方法核对'},{label:'上游重构',text:'重新生成合法请求，默认不透传会话 Cookie 与凭证'}],takeaway:'本章基线 MCP 2026-07-28；产品支持范围需按实际版本复核。'},
 ]},
 {id:'ch09-agent',title:'9.4 任务账本与租户',scene:'llm-ch09-agent',steps:[
  {title:'从 Task 下钻到每次 Attempt，才能解释真实成本',anchor:'亲和恢复',lead:'调用记录是任务账本的输入之一，不能冒充完整任务事实。',points:[{label:'关联链',text:'任务、会话、交互轮、逻辑调用与实际尝试分开记录'},{label:'归属验证',text:'任务身份绑定认证主体，缺少关联可记待归因'},{label:'权威边界',text:'业务管状态与验收，运行时管执行与资源事实'}],takeaway:'Trace 会采样和缺段；不能自动作为财务或任务权威账本。'},
  {title:'路由亲和能找回入口，不能凭空找回项目',anchor:'租户配额',lead:'缓存未命中应影响性能，状态丢失才影响业务连续性。',points:[{label:'可信路由',text:'按能力、租户、环境与运行时健康筛选入口'},{label:'目标不可用',text:'返回暂不可路由或进入明确支持的恢复流程'},{label:'执行契约',text:'业务定义检查点内容，Runtime 持久化并恢复'}],takeaway:'转发到空运行时并返回成功，不是任务已续跑。'},
  {title:'入口请求结束，不等于运行中的任务释放槽位',anchor:'统一治理',lead:'认证身份、财务归属和执行资源是不同维度。',points:[{label:'身份与费用',text:'人、工作负载、Task 不等于组织团队项目层级'},{label:'并发',text:'网关限制入口在途，活动任务以执行系统账本为准'},{label:'预算压力',text:'发出信号，由编排保存进度或请求额外授权'}],takeaway:'借用空闲容量不代表可以撤回已执行操作或已发生费用。'},
 ]},
 {id:'ch09-govern',title:'9.5 审批与受控发布',scene:'llm-ch09-govern',steps:[
  {title:'批准之后，身份、参数与预算都要重新检查',anchor:'审计证据',lead:'审批是持久业务状态，不是让 HTTP 连接无限等待。',points:[{label:'挂起',text:'不实际执行，保存工具版本、参数摘要和有效期'},{label:'重新准入',text:'身份、委托、批准范围与预算全部重新验证'},{label:'拒绝撤销',text:'终止并保留未执行事实，不暗改成只读请求'}],takeaway:'重复回调要防重放，外部结果未知不能盲目重试。'},
  {title:'放行、执行、用量结算和业务完成分别记账',anchor:'发布门禁',lead:'审计有追溯价值，是否构成业务 Evidence 由验收标准定义。',points:[{label:'实际结果',text:'同一次调用可执行成功但用量仍待对账'},{label:'身份与隐私',text:'清除伪造主体头，默认记录元数据并按需脱敏'},{label:'财务归因',text:'保留实际模型、缓存类别、价格版本与历史归属'}],takeaway:'通用日志只关联业务 Outcome，不能代替获授权的验收者。'},
  {title:'评估提出建议，发布授权决定是否进入生产',anchor:'智能路由',lead:'运行自适应必须留在已授权候选与约束范围内。',animated:true,points:[{label:'变更链',text:'观测、候选、构建验证、治理门禁、灰度与反馈'},{label:'版本追踪',text:'策略插件资源版本与批次关联，跟踪实例确认'},{label:'回滚边界',text:'入口策略可回滚，已发生副作用仍需业务处置'}],takeaway:'热更新不等于无影响，Redis 故障行为也不能用统一口号概括。'},
 ]},
 {id:'ch09-routing',title:'9.6 智价比与真实实践',scene:'llm-ch09-routing',steps:[
  {title:'把复合选模问题拆成三问，再由程序决定',anchor:'信任回放',lead:'模型给出判断信号，阈值程序负责选经济组或主力组。',points:[{label:'胜任度',text:'上一步做得怎样，明确否定可作为失败证据'},{label:'简单概率',text:'这一步多难，按场景定义候选和验收标准'},{label:'问题延续',text:'已知未解决的问题是否仍影响当前步骤'}],takeaway:'新用户消息、压缩或重建时重选，一轮内部保持模型稳定。'},
  {title:'多放手要更多证据，收回保护要更及时',anchor:'受控复跑',lead:'评分有误差，调整前先回放真实历史，再小范围验证。',points:[{label:'证据门槛',text:'案例要求至少 30 个评分步骤、覆盖多个会话'},{label:'非对称阈值',text:'建议扩大经济组要求更高，持续低分则收回'},{label:'受控调整',text:'历史回放显示换模影响面，确认后发布新设置'}],takeaway:'这些是 HiRoute 的案例规则，不是所有任务通用的胜任标准。'},
  {title:'真实并发缺陷复跑：节省费用，也增加交付时间',anchor:'主线支线',lead:'同一独立验收下比较质量、完整时间和总费用。',points:[{label:'实验条件',text:'修复前基线、同一现象、14 条并发流独立验收'},{label:'样本限制',text:'每种策略仅 3 次，API 等价费率固定而非订阅账单'},{label:'观察结果',text:'分流与主力均 3/3，通过时间与费用存在交换'}],takeaway:'300 亿 Token 含大量缓存读取，代码净增量也不是交付质量。'},
  {title:'主线保留上下文，独立支线再委派',anchor:'回到导读',lead:'任务路由选工作 Agent，模型路由选执行中的模型。',points:[{label:'主线',text:'耦合的核心改造保留在同一会话，按阶段选模'},{label:'旁支',text:'边界干净的资料查询或日志分析交给独立 Worker'},{label:'验收反馈',text:'测试与人工纠偏触发保护，完成后交回可核对摘要'}],takeaway:'把父子用量、等待协调和返工一起算，避免隐形上下文成本。'},
 ]},
];

function Index({select}:{select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 return <>
  <Heading title="流量都进一个口，为什么还会越权、超支和假完成？" sub="模型、工具、任务各有治理语义；入口可统一，业务责任不能被吞掉"/>
  <DiagramZone x={45} y={102} w={710} h={80} title="三个误判" hue="peach">
   <Tiny x={165} y={145} w={190} label="HTTP 200 ≠ 任务成功"/><Tiny x={400} y={145} w={190} label="查余额 ≠ 严格预算"/><Tiny x={635} y={145} w={190} label="发现工具 ≠ 获准执行"/>
  </DiagramZone>
  <Card x={45} y={215} w={335} h={65} title="模型、工具、任务，到底谁管哪段？" sub="从退款任务看三种入口语义" hue="blue" onClick={jump('ch09-boundary')}/>
  <Card x={420} y={215} w={335} h={65} title="为什么一条请求会重试九次还超支？" sub="流式、尝试预算与原子预留" hue="yellow" onClick={jump('ch09-llm')}/>
  <Card x={45} y={310} w={335} h={65} title="列不出的工具，为什么仍可能被执行？" sub="逐次授权、旁路和协议桥接" hue="peach" onClick={jump('ch09-mcp')}/>
  <Card x={420} y={310} w={335} h={65} title="长任务跨了三次会话，账怎么算？" sub="任务关联、亲和与执行槽位" hue="sage" onClick={jump('ch09-agent')}/>
  <Card x={45} y={405} w={335} h={65} title="审批通过，为什么还可能不能执行？" sub="重新准入、审计与受控发布" hue="lavender" onClick={jump('ch09-govern')}/>
  <Card x={420} y={405} w={335} h={65} title="便宜模型怎样用，才不把返工变贵？" sub="三问路由、历史回放与真实复跑" hue="blue" onClick={jump('ch09-routing')}/>
 </>;
}

function Semantics() {
 return <>
  <Heading title="三种治理语义各管一类对象，可以组合部署" sub="统一的是主体映射、策略边界与调用关联，不是把所有职责挤进同一个进程"/>
  <DiagramZone x={40} y={115} w={220} h={245} title="LLM Gateway" hue="lavender">
   <Card x={60} y={155} w={180} h={65} title="模型调用 / Attempt" sub="路由 / 可靠性 / Token 计量" hue="lavender"/>
   <Caption x={150} y={280}>不判定回答的业务正确性</Caption><Caption x={150} y={320}>实际尝试逐次记成本</Caption>
  </DiagramZone>
  <DiagramZone x={290} y={115} w={220} h={245} title="MCP Gateway" hue="blue">
   <Card x={310} y={155} w={180} h={65} title="工具请求与执行权" sub="代理 / 目录集成 / 鉴权" hue="blue"/>
   <Caption x={400} y={280}>目录不授予操作权限</Caption><Caption x={400} y={320}>通告能力不证明健康</Caption>
  </DiagramZone>
  <DiagramZone x={540} y={115} w={220} h={245} title="Agent Gateway" hue="sage">
   <Card x={560} y={155} w={180} h={65} title="任务关联的入口流量" sub="身份 / 亲和 / 配额 / 关联" hue="sage"/>
   <Caption x={650} y={280}>不定义业务 State</Caption><Caption x={650} y={320}>不替 Runtime 实现恢复</Caption>
  </DiagramZone>
  <Tiny x={400} y={420} w={600} label="业务应用：Task、成功标准、任务账本；授权 Verifier：Outcome"/>
  <Caption y={473}>API Gateway、Service Mesh 可提供基础能力，Registry 管理目录信息</Caption>
 </>;
}

function Refund() {
 return <>
  <Heading title="客服查单并退款：三类语义进入同一任务链" sub="结果与实际用量回到任务账本，业务应用再判断是否真正解决了问题"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={65} title="Agent 入口" sub="核验委托 / 选 Runtime" hue="sage"/>
  <Card x={320} y={140} w={160} h={65} title="LLM 模型路由" sub="能力 / 降级 / 用量" hue="lavender"/>
  <Card x={585} y={140} w={160} h={65} title="MCP 查询订单" sub="只读工具仍须鉴权" hue="blue"/>
  <Arrow points={[[215,172],[320,172]]}/><Arrow points={[[480,172],[585,172]]}/>
  <StepBadge x={135} y={300} num={4}/><StepBadge x={400} y={300} num={5}/><StepBadge x={665} y={300} num={6}/>
  <Card x={55} y={335} w={160} h={65} title="退款申请挂起" sub="高风险动作等待审批" hue="peach"/>
  <Card x={320} y={335} w={160} h={65} title="批准后重新准入" sub="委托 / 参数摘要 / 预算" hue="yellow"/>
  <Card x={585} y={335} w={160} h={65} title="执行退款并记录" sub="结果 / 实际用量 / 任务关联" hue="sage"/>
  <Arrow points={[[665,205],[665,250],[180,250],[180,335]]}/>
  <Arrow points={[[215,367],[320,367]]}/><Arrow points={[[480,367],[585,367]]}/>
  <Caption y={465}>执行成功、费用结算、业务成功是三种记录，不能互相顶替</Caption>
 </>;
}

function RoutingLayers() {
 return <>
  <Heading title="先挑满足任务要求的模型，再挑承载它的端点" sub="模型别名背后的实际能力、适配器版本和计费来源都要可追溯"/>
  <Card x={45} y={135} w={170} h={70} title="任务约束" sub="质量 / 地域 / 预算 / 协议" hue="sage"/>
  <Card x={310} y={135} w={180} h={70} title="模型选择" sub="静态映射 / 成本 / 语义" hue="lavender"/>
  <Arrow points={[[215,170],[310,170]]}/>
  <DiagramZone x={565} y={110} w={190} h={280} title="同模型端点选择" hue="blue">
   <Card x={585} y={150} w={150} h={55} title="实例 A" sub="队列 / 在途请求" hue="blue"/>
   <Card x={585} y={285} w={150} h={55} title="实例 B" sub="前缀缓存局部性" hue="yellow"/>
  </DiagramZone>
  <Arrow points={[[490,160],[585,177]]}/><Arrow points={[[490,190],[525,190],[525,312],[585,312]]}/>
  <Card x={65} y={320} w={400} h={70} title="能力契约：只承诺已验证的支持子集" sub="工具 / 图片 / 推理 / 缓存用量 / 停止原因逐项核对" hue="paper"/>
  <Caption y={450}>端点缓存信号可能过期，缓存未命中应降低性能，而非丢失 Task</Caption>
  <Caption y={480}>已授权候选内的自适应选址，不等于可以自动改模型范围或数据地域</Caption>
 </>;
}

function Streaming() {
 return <>
  <Heading title="SSE 是传输形式，字节切片并不是完整业务事件" sub="首个字节、首个心跳事件和首个有效 Token，是不同测量点"/>
  <Tiny x={140} y={130} w={170} label="切片 A：半个事件"/><Tiny x={400} y={130} w={170} label="切片 B：余下 + 新事件"/><Tiny x={660} y={130} w={170} label="切片 C：usage / 结束"/>
  <Arrow points={[[225,130],[315,130]]}/><Arrow points={[[485,130],[575,130]]}/>
  <DiagramZone x={70} y={230} w={660} h={150} title="有界增量解析器 · 跨切片保留有限解析状态" hue="blue">
   <Card x={95} y={270} w={160} h={65} title="重组完整事件" sub="限制单事件与总缓冲" hue="blue"/>
   <Card x={320} y={270} w={160} h={65} title="区分心跳与内容" sub="TTFT 从有效生成算起" hue="yellow"/>
   <Card x={545} y={270} w={160} h={65} title="判定正常与中断" sub="记录流内错误与未知用量" hue="peach"/>
   <Arrow points={[[255,302],[320,302]]}/><Arrow points={[[480,302],[545,302]]}/>
  </DiagramZone>
  <Caption y={430}>连接 / 首字节 / 首 Token / 空闲 / 总截止：分开定义，心跳不能冒充产出</Caption>
  <Caption y={470}>usage 缺失或客户端取消：估算或待对账，不能记零或直接退款</Caption>
 </>;
}

function Retry() {
 return <>
  <Heading title="各层各试三次，端到端就可能变成九次上游消耗" sub="尚未收到响应，不代表上游尚未执行或尚未计费"/>
  <DiagramZone x={45} y={110} w={710} h={105} title="没有跨层预算" hue="peach">
   <Card x={65} y={140} w={160} h={50} title="SDK 最多 3 次" hue="peach"/>
   <Card x={320} y={140} w={160} h={50} title="网关每次再 3 次" hue="peach"/>
   <Card x={575} y={140} w={160} h={50} title="上游最多到达 9 次" hue="yellow"/>
   <Arrow points={[[225,165],[320,165]]}/><Arrow points={[[480,165],[575,165]]}/>
  </DiagramZone>
  <DiagramZone x={45} y={290} w={710} h={135} title="共享总约束：先确认可重试，再核对剩余额度" hue="sage">
   <Card x={65} y={330} w={200} h={60} title="稳定 Call 身份" sub="关联 Attempt 1 / 2 / 3" hue="blue"/>
   <Card x={300} y={330} w={200} h={60} title="绝对截止 + 尝试预算" sub="按 call_id 原子扣减" hue="yellow"/>
   <Card x={535} y={330} w={200} h={60} title="每次尝试预留成本" sub="耗尽就明确失败" hue="sage"/>
  </DiagramZone>
  <Caption y={470}>重试、摘除和切换分别记录；流式提交后不能悄悄重播整段结果</Caption>
 </>;
}

function Budget() {
 return <>
  <Heading title="严格预算：检查和预留必须是同一次原子准入" sub="相同 Token 数在不同模型、缓存类别和价格版本下不等价于相同金额"/>
  <DiagramZone x={40} y={110} w={340} h={295} title="只查余额，结束后扣减" hue="paper">
   <Tiny x={210} y={155} w={240} label="余额 100：两个请求同时检查"/>
   <Card x={65} y={220} w={120} h={65} title="请求 A：80" sub="看到 100，允许" hue="peach"/>
   <Card x={235} y={220} w={120} h={65} title="请求 B：80" sub="也看到 100，允许" hue="peach"/>
   <Caption x={210} y={335}>总消耗可能达到 160</Caption>
   <VerdictBadge x={65} y={365} ok={false} text="原子扣费不能撤销已发生费用"/>
  </DiagramZone>
  <DiagramZone x={420} y={110} w={340} h={295} title="最坏消耗有界 + 原子预留" hue="sage">
   <Card x={445} y={145} w={290} h={55} title="可用 = 授权 − 已结算 − 在途预留" hue="yellow"/>
   <Card x={445} y={245} w={290} h={55} title="A 预留 80 → B 只剩 20，拒绝" sub="检查与预留同一事务" hue="sage"/>
   <Arrow points={[[590,200],[590,245]]}/>
   <Caption x={590} y={350}>实际用量幂等结算，释放多余预留</Caption>
   <Caption x={590} y={382}>结果未知：保守保留并对账</Caption>
  </DiagramZone>
  <Caption y={465}>最大消耗不可证明时，只能声明软预算或有界超额，不能承诺硬上限</Caption>
 </>;
}

function Discovery() {
 return <>
  <Heading title="从通告清单到真实执行，中间有独立的权限检查" sub="协议版本、clientInfo、能力声明都不能替代认证凭据"/>
  <Card x={45} y={135} w={165} h={65} title="Registry / Discover" sub="端点 / 版本 / 声明能力" hue="yellow"/>
  <Card x={315} y={135} w={170} h={65} title="tools/list 可见清单" sub="可减少无权工具误选" hue="blue"/>
  <Card x={590} y={135} w={165} h={65} title="模型选择工具" sub="形成调用意图" hue="lavender"/>
  <Arrow points={[[210,167],[315,167]]}/><Arrow points={[[485,167],[590,167]]}/>
  <Card x={590} y={325} w={165} h={65} title="tools/call 再鉴权" sub="主体 / 工具 / 参数范围" hue="peach"/>
  <Card x={315} y={325} w={170} h={65} title="资源端实际操作" sub="后端授权与依赖状态" hue="blue"/>
  <Card x={45} y={325} w={165} h={65} title="观测实际结果" sub="成功 / 失败 / 结果不明" hue="sage"/>
  <Arrow points={[[672,200],[672,325]]}/><Arrow points={[[590,357],[485,357]]}/><Arrow points={[[315,357],[210,357]]}/>
  <Caption y={465}>目录只回答通告了什么，不证明当前获准、后端健康或这次执行成功</Caption>
 </>;
}

function Bypass() {
 return <>
  <Heading title="网关要不可绕过，先收住密钥和网络出口" sub="如果 Agent 还可拿长期密钥直连后端，工具列表过滤挡不住执行"/>
  <Card x={55} y={145} w={160} h={65} title="Agent / Harness" sub="不持有任意直连凭证" hue="lavender"/>
  <Card x={320} y={145} w={160} h={65} title="网关逐次准入" sub="认证 / 参数 / 预算 / 策略" hue="peach"/>
  <Card x={585} y={145} w={160} h={65} title="资源服务器" sub="最终最小权限约束" hue="blue"/>
  <Arrow points={[[215,177],[320,177]]}/><Arrow points={[[480,177],[585,177]]}/>
  <path d="M135 210V267H665V210" fill="none" stroke="#bc7566" strokeWidth={2} strokeDasharray="6 5"/>
  <VerdictBadge x={275} y={285} ok={false} text="禁止未授权的直连旁路"/>
  <DiagramZone x={55} y={340} w={690} h={95} title="授权范围取交集，不能由模型声明扩大" hue="sage">
   <Caption y={384}>调用者原有权限 ∩ 工作负载权限 ∩ Task 委托 ∩ 资源端限制</Caption>
   <Caption y={415}>受控出口 / 托管凭证 / 域名与发现收敛 / 旁路审计</Caption>
  </DiagramZone>
  <Caption y={475}>REST 模板需编码参数并限制主机路径；“只读 SQL”不能靠字符串前缀判定</Caption>
 </>;
}

function Bridge() {
 return <>
  <Heading title="桥接是有限的协议翻译，不是无限兼容承诺" sub="基线：MCP 2026-07-28；Higress 参考提交只声明 Modern 下游到 Legacy 上游"/>
  <Card x={45} y={140} w={170} h={75} title="Modern 下游" sub="逐请求元数据 / 发现" hue="blue"/>
  <Card x={315} y={140} w={170} h={75} title="桥接代理" sub="校验 / 初始化 / 映射" hue="yellow"/>
  <Card x={585} y={140} w={170} h={75} title="Legacy 上游" sub="握手 / 会话标识 / 响应" hue="lavender"/>
  <Arrow points={[[215,177],[315,177]]}/><Arrow points={[[485,177],[585,177]]}/>
  <DiagramZone x={45} y={305} w={710} h={120} title="转发前的两个核对" hue="paper">
   <Card x={65} y={340} w={300} h={55} title="协议头与正文一致" sub="按方法核对版本、RPC 方法和名称镜像" hue="blue"/>
   <Card x={435} y={340} w={300} h={55} title="上游请求重新构造" sub="不任意透传 Cookie、会话与认证头" hue="peach"/>
  </DiagramZone>
  <Caption y={460}>订阅与 Tasks 扩展需要显式支持；发现和调用可用不代表扩展全部可用</Caption>
  <text x="400" y="488" textAnchor="middle" fontSize="11.5" fill="#776981">实现方向与能力子集需按部署版本重新核验</text>
 </>;
}

function Ledger() {
 return <>
  <Heading title="一项 Task 可以跨会话，成本下钻到每一次实际尝试" sub="这是分析归因路径，不强制所有系统采用同一存储树"/>
  <Card x={45} y={115} w={135} h={60} title="Task" sub="业务目标 / Outcome" hue="sage"/>
  <Card x={235} y={115} w={135} h={60} title="Session" sub="一段执行上下文" hue="blue"/>
  <Card x={425} y={115} w={135} h={60} title="Turn" sub="一轮交互或控制循环" hue="lavender"/>
  <Card x={615} y={115} w={140} h={60} title="Call → Attempt" sub="逻辑调用 / 实际消耗" hue="yellow"/>
  <Arrow points={[[180,145],[235,145]]}/><Arrow points={[[370,145],[425,145]]}/><Arrow points={[[560,145],[615,145]]}/>
  <DiagramZone x={45} y={280} w={710} h={140} title="任务账本由多方事实汇入，不由一条 Trace 冒充" hue="paper">
   <Card x={65} y={320} w={200} h={65} title="网关调用事实" sub="模型 / 用量来源 / Attempt" hue="yellow"/>
   <Card x={300} y={320} w={200} h={65} title="Runtime 执行事实" sub="资源费 / 恢复 / 等待" hue="blue"/>
   <Card x={535} y={320} w={200} h={65} title="业务 State + 验收" sub="成功标准 / Evidence / Outcome" hue="sage"/>
  </DiagramZone>
  <Caption y={460}>关联标识绑定认证主体；共享调用有明确分摊规则，缺少信息保留待归因</Caption>
  <Caption y={488}>采样 Trace、模型 tool_calls 意图和工具实际执行记录不可混作同一事实</Caption>
 </>;
}

function Affinity() {
 return <>
  <Heading title="亲和把请求带到合适入口，恢复由执行系统负责" sub="KV 缓存复用是性能优化，Checkpoint 与工作区保存业务连续性"/>
  <Card x={45} y={135} w={165} h={65} title="可信 Session / Runtime 键" sub="经认证绑定租户范围" hue="sage"/>
  <Card x={315} y={135} w={170} h={65} title="入口亲和路由" sub="查表 / 哈希 / 能力与健康" hue="blue"/>
  <Card x={590} y={135} w={165} h={65} title="已有项目环境" sub="可访问工作区与状态" hue="yellow"/>
  <Arrow points={[[210,167],[315,167]]}/><Arrow points={[[485,167],[590,167]]}/>
  <Arrow points={[[400,200],[400,285]]} label="目标不可用"/>
  <Card x={70} y={330} w={285} h={65} title="明确暂不可路由" sub="保留原任务关联与失败原因" hue="peach"/>
  <Card x={445} y={330} w={285} h={65} title="进入支持的恢复入口" sub="按任务契约读状态和项目文件" hue="sage"/>
  <Arrow points={[[400,285],[212,285],[212,330]]}/><Arrow points={[[400,285],[587,285],[587,330]]}/>
  <Caption y={465}>不能任意转到空 Runtime 后声称续跑成功；一次 429 也不证明工作区丢失</Caption>
 </>;
}

function Tenant() {
 return <>
  <Heading title="认证身份、财务归属和资源槽位，不能混成一棵树" sub="同一个 Agent 可以服务多个项目，一个项目也可使用多个 Agent"/>
  <DiagramZone x={45} y={110} w={330} h={125} title="谁在调用 · 身份关系" hue="blue">
   <Caption x={210} y={160}>人 / 工作负载 / Agent 实例 / Task</Caption>
   <Caption x={210} y={205}>映射可信主体与可验证委托</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={110} w={330} h={125} title="费用记给谁 · 财务归属" hue="yellow">
   <Caption x={590} y={160}>组织 / 团队 / 项目 / 历史有效期</Caption>
   <Caption x={590} y={205}>不能直接信任客户端项目头</Caption>
  </DiagramZone>
  <DiagramZone x={45} y={310} w={710} h={115} title="资源并发：两个不同账本" hue="paper">
   <Card x={65} y={345} w={285} h={55} title="入口在途请求：网关计数" sub="HTTP 请求已结束，不代表异步任务结束" hue="peach"/>
   <Card x={450} y={345} w={285} h={55} title="活动任务槽位：Runtime 计数" sub="取消 / 检查点 / 结果未知需明确处置" hue="sage"/>
  </DiagramZone>
  <Caption y={475}>预算压力交由编排停止新步骤、保存进度或请求授权，不能用抢占抹掉费用</Caption>
 </>;
}

function Approval() {
 return <>
  <Heading title="审批批准的，是特定范围内的一次请求" sub="等待期间身份会过期、参数会变化、预算会被占用，因此批准后仍要重新准入"/>
  <Card x={45} y={125} w={160} h={65} title="高风险请求" sub="主体 / 工具版本 / 参数摘要" hue="lavender"/>
  <Card x={315} y={125} w={170} h={65} title="持久化待审批" sub="HTTP 可结束，暂不执行" hue="yellow"/>
  <Card x={595} y={125} w={160} h={65} title="批准记录" sub="批准者 / 范围 / 有效期" hue="sage"/>
  <Arrow points={[[205,157],[315,157]]}/><Arrow points={[[485,157],[595,157]]}/>
  <Card x={595} y={325} w={160} h={65} title="重新准入" sub="身份 / 委托 / 参数 / 预算" hue="peach"/>
  <Card x={315} y={325} w={170} h={65} title="幂等实际执行" sub="回调认证与防重放" hue="blue"/>
  <Card x={45} y={325} w={160} h={65} title="记录实际结果" sub="失败或未知同样记录" hue="yellow"/>
  <Arrow points={[[675,190],[675,325]]}/><Arrow points={[[595,357],[485,357]]}/><Arrow points={[[315,357],[205,357]]}/>
  <Caption y={455}>拒绝、超时、撤销：终止并保持未执行，不能悄悄换成只读工具</Caption>
  <Caption y={484}>无幂等支持且结果未知：业务查询、对账或补偿，网关不盲目重投</Caption>
 </>;
}

function Audit() {
 return <>
  <Heading title="同一调用，至少分清四种不同状态" sub="审计记录是追溯材料；只有符合成功标准的 Evidence 才能支持业务判定"/>
  <Card x={45} y={130} w={150} h={80} title="策略放行" sub="规则版本 / 判断依据" hue="peach"/>
  <Card x={250} y={130} w={150} h={80} title="工具执行成功" sub="实际动作与结果引用" hue="blue"/>
  <Card x={455} y={130} w={150} h={80} title="用量待对账" sub="估算 / 实际 / 未知" hue="yellow"/>
  <Card x={660} y={130} w={95} h={80} title="Outcome" sub="业务验收" hue="sage"/>
  <Arrow points={[[195,170],[250,170]]}/><Arrow points={[[400,170],[455,170]]}/><Arrow points={[[605,170],[660,170]]}/>
  <DiagramZone x={45} y={300} w={710} h={125} title="默认记元数据，敏感内容按需受控" hue="paper">
   <Caption y={345}>主体引用 / Task / Call / Attempt / Policy / Approval / 实际模型与价格版本</Caption>
   <Caption y={390}>内容限长、脱敏、权限隔离与留存；密钥和签名地址不进入普通日志</Caption>
  </DiagramZone>
  <Caption y={470}>关联链可以贯通，四种状态并不互相推出；实时准入账与财务账需要对账</Caption>
 </>;
}

function ControlLoop({paused}:{paused:boolean}) {
 return <>
  <Heading title="评估可提出候选，不能直接改生产策略" sub="数据面自适应只在已授权候选范围内选址；扩大权限与预算属于治理变更"/>
  <Card x={55} y={130} w={160} h={65} title="观测与诊断" sub="质量 / 费用 / 故障证据" hue="blue"/>
  <Card x={320} y={130} w={160} h={65} title="候选变更" sub="模型 / 工具 / 路由 / 预算" hue="yellow"/>
  <Card x={585} y={130} w={160} h={65} title="构建与验证" sub="协议 / 质量 / 授权 / 安全" hue="lavender"/>
  <Arrow points={[[215,162],[320,162]]}/><Arrow points={[[480,162],[585,162]]}/>
  <Card x={585} y={330} w={160} h={65} title="治理授权与门禁" sub="责任人 / 依赖 / 回滚方案" hue="peach"/>
  <Card x={320} y={330} w={160} h={65} title="灰度与配置发布" sub="分批生效 / 实例版本确认" hue="sage"/>
  <Card x={55} y={330} w={160} h={65} title="数据面执行" sub="跟踪真实策略与反馈" hue="blue"/>
  <Arrow points={[[665,195],[665,330]]}/><Arrow points={[[585,362],[480,362]]}/><Arrow points={[[320,362],[215,362]]}/>
  <Arrow points={[[135,330],[135,195]]} animated paused={paused}/>
  <Caption y={460}>热更新仍需测试在途流与兼容；回滚配置文本不会撤销已经发生的业务动作</Caption>
 </>;
}

function ThreeQuestions() {
 return <>
  <Heading title="三问路由：让模型回答问题，让程序组合决策" sub="场景先定候选和验收，再判断当前阶段需要哪一种能力"/>
  <DiagramZone x={45} y={110} w={710} h={155} title="一次决策请求，拆开三个独立问题" hue="lavender">
   <Card x={65} y={150} w={200} h={75} title="上一步做得怎么样？" sub="胜任度评分" hue="blue"/>
   <Card x={300} y={150} w={200} h={75} title="这一步有多难？" sub="简单概率" hue="yellow"/>
   <Card x={535} y={150} w={200} h={75} title="旧问题仍然适用吗？" sub="已知未解决问题的延续性" hue="peach"/>
  </DiagramZone>
  <Arrow points={[[400,265],[400,325]]}/>
  <Card x={220} y={325} w={360} h={65} title="确定性阈值程序选择模型组" sub="经济组 / 主力组 / 低分保护" hue="sage"/>
  <Caption y={435}>保护不是预测未来必败，而是处理已知未解决问题对当前阶段的影响</Caption>
  <Caption y={474}>仅新用户消息、压缩或重建时重选，一轮内保持稳定以复用缓存</Caption>
 </>;
}

function Trust() {
 return <>
  <Heading title="信任度调整：累计证据、非对称门槛、先回放" sub="以下数字是 HiRoute 案例规则；模型评分本身有误差，不能当作标准答案"/>
  <DiagramZone x={45} y={110} w={710} h={110} title="扩大经济组的证据门槛" hue="sage">
   <Tiny x={165} y={165} w={190} label="≥ 30 个已评分步骤"/>
   <Tiny x={400} y={165} w={190} label="≥ 3 会话，覆盖 ≥ 60%"/>
   <Tiny x={635} y={165} w={190} label="其中 ≥ 85% 达胜任线"/>
  </DiagramZone>
  <Card x={65} y={300} w={290} h={70} title="持续低分：及时收回保护" sub="至少 30 个评分步骤，达标比例 < 70%" hue="peach"/>
  <Card x={445} y={300} w={290} h={70} title="调整之前：历史回放影响面" sub="哪些阶段会换模，先看证据再发布" hue="blue"/>
  <Arrow points={[[355,335],[445,335]]}/>
  <Caption y={420}>明确否定可提示失败；用户继续安排或没有反馈，不能据此编造失败</Caption>
  <Caption y={463}>先从熟悉且可验收的简单步骤试用新模型，再用新任务小范围验证</Caption>
 </>;
}

function Experiment() {
 const bars=[{x:65,title:'全经济模型',pass:'1 / 3',time:'唯一通过 51分34秒',cost:'费用未汇总',fill:'#f4dbcd'}, {x:315,title:'按阶段分流',pass:'3 / 3',time:'中位 32分25秒',cost:'API 等价 $2.65',fill:'#e8efd9'},{x:565,title:'全主力模型',pass:'3 / 3',time:'中位 17分46秒',cost:'API 等价 $6.45',fill:'#e6dff0'}];
 return <>
  <Heading title="一个并发缺陷的受控复跑：质量、时间、费用一起比较" sub="修复前基线；仅给问题现象；14 条并发交错网关流做独立验收；每组 3 次"/>
  {bars.map(b=><g key={b.title}>
   <rect x={b.x} y={115} width={170} height={285} rx={15} fill={b.fill} stroke="#65596c" strokeWidth={2}/>
   <text x={b.x+85} y={150} textAnchor="middle" fontSize={16} fontWeight={700}>{b.title}</text>
   <text x={b.x+85} y={215} textAnchor="middle" fontSize={31} fontWeight={750}>{b.pass}</text>
   <text x={b.x+85} y={245} textAnchor="middle" fontSize={13}>独立验收通过</text>
   <text x={b.x+85} y={305} textAnchor="middle" fontSize={13}>{b.time}</text>
   <text x={b.x+85} y={360} textAnchor="middle" fontSize={14} fontWeight={700}>{b.cost}</text>
  </g>)}
  <Caption y={438}>分流更便宜，主力更快；3 次样本不足以推导所有仓库的成功率</Caption>
  <text x="400" y="472" textAnchor="middle" fontSize="11.5" fill="#776981">固定 API 费率估算，分流计入决策成本，不是订阅账单节省承诺</text>
 </>;
}

function Mainline() {
 return <>
  <Heading title="主线不拆，独立支线外包；完成后再交回干净摘要" sub="耦合改造保留全局上下文，模型路由在同一会话内按阶段换能力"/>
  <DiagramZone x={45} y={110} w={330} h={285} title="主 Agent · 核心改造" hue="lavender">
   <Card x={70} y={150} w={280} h={65} title="定位根因 / 架构判断 / 核心补丁" sub="主力模型处理关键取舍" hue="lavender"/>
   <Card x={70} y={290} w={280} h={65} title="按既定方案补测试与文档" sub="经济模型推进，验收和人工反馈兜底" hue="sage"/>
   <Arrow points={[[210,215],[210,290]]}/>
  </DiagramZone>
  <DiagramZone x={465} y={110} w={290} h={285} title="独立 Worker · 清晰输入输出" hue="blue">
   <Card x={490} y={150} w={240} h={65} title="资料 / 调用方 / 首处报错" sub="独立上下文与轻量工具链" hue="blue"/>
   <Card x={490} y={290} w={240} h={65} title="本地静默等待完成" sub="返回带路径和证据的摘要" hue="yellow"/>
   <Arrow points={[[610,215],[610,290]]}/>
  </DiagramZone>
  <Arrow points={[[350,175],[490,175]]} label="有界委派"/>
  <Arrow points={[[490,322],[350,322]]} label="结果交回"/>
  <Caption y={445}>人工指出“不能放宽内存红线”与测试失败，都是触发下一轮保护的信号</Caption>
  <Caption y={478}>主线 + Worker + 决策 + 等待协调 + 返工，共同决定总成本</Caption>
 </>;
}

const flatPages:IllustrationPages={
 'llm-ch09-guide':[{label:'第09章治理边界与智能路由工程追问导读',render:(_p,s)=><Index select={s}/>}],
 'llm-ch09-boundary':[
  {label:'LLM MCP Agent三种可组合治理语义与业务权威边界',render:()=> <Semantics/>},
  {label:'客服订单查询退款任务的入口模型工具审批结果完整链',render:()=> <Refund/>},
 ],
};

// Chapter-local isometric stages preserve the lesson's spatial identities.
export const pages:IllustrationPages={...flatPages};
for (const lesson of lessons) {
 const renderStage=isoScenes[lesson.scene];
 if (!renderStage) continue;
 lesson.steps.forEach(step=>{step.animated=true;step.anchor=step.anchor.slice(0,6);});
 pages[lesson.scene]=lesson.steps.map((step,index)=>({
  label:step.title,canvas:'iso' as const,render:paused=>renderStage(index,paused),
 }));
}

const gatewayBoundary=lessons.find(lesson=>lesson.scene==='llm-ch09-boundary');
if(gatewayBoundary) gatewayBoundary.steps.push({
 title:'同一次退款，需要核对四份不同的事实',anchor:'四种事实',
 lead:'入口已放行，不代表退款、费用与客户问题同时完成。',
 points:[{label:'准入',text:'当前主体获准提交这组固定参数'},
  {label:'执行',text:'按操作号查询实际退款对象和版本'},
  {label:'费用',text:'模型尝试结算可能晚于工具执行'},
  {label:'业务',text:'责任人按任务验收，不能由网关日志代判'}],
 takeaway:'四份记录关联同一 Task，但保留各自状态和权威所有者。',
});
pages['llm-ch09-boundary'].push({label:'退款任务四种独立事实的具体记录',canvas:'2d',render:()=> <>
 <Heading title="一次退款，四份记录可能暂时不同步" sub="机制演示 · task-17 只负责关联，不能把一份成功复制成四份成功"/>
 {[
  {x:55,y:120,t:'准入判定',h:'peach' as const,a:'主体：客服委托 / order-42',b:'决定：ALLOW · policy-v3'},
  {x:420,y:120,t:'资源端事实',h:'sage' as const,a:'操作号：refund-op-7',b:'结果：已退款 · revision 8'},
  {x:55,y:300,t:'用量结算',h:'yellow' as const,a:'调用：Call-9 / Attempt-2',b:'状态：待对账，不能记为零'},
  {x:420,y:300,t:'业务验收',h:'lavender' as const,a:'任务：task-17 / 客户退款',b:'状态：待核对到账与工单'},
 ].map(row=><DiagramZone key={row.t} x={row.x} y={row.y} w={325} h={130} title={row.t} hue={row.h}>
  <Tiny x={row.x+162} y={row.y+48} w={285} label={row.a}/>
  <Tiny x={row.x+162} y={row.y+95} w={285} label={row.b}/>
 </DiagramZone>)}
 <Caption y={475}>关联 ID 用来互查；相同 ID 不是状态必须相同的理由</Caption>
</>});
