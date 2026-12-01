import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,IsoCubeBlock,IsoFlow,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const root='https://aliyun.github.io/ai-agent-handbook/run/';
const source=root+'chapter-09.html';
const overview=root+'chapter-09/overview.html';
const routing=root+'chapter-09/intelligent-routing.html';
const practice=root+'chapter-09/hiroute-coding-practice.html';
export const sourceUrls:string[]=[root,source,overview,routing,practice];
export const lessons:Lesson[]=[
 {id:'ch09-guide',title:'本章导读',scene:'llm-ch09-guide',isOverview:true,sourceUrl:source,steps:[
  {title:'统一入口之后，为什么仍会超支、越权和假完成？',anchor:'区分三种入口',lead:'统一治理的是调用路径，业务任务仍有自己的权威边界。',points:[{label:'三类语义',text:'模型、工具和 Agent 入口各自治理不同对象'},{label:'工程底线',text:'重试预算、流式解析、真实身份与审批重新准入'},{label:'智价比',text:'同一验收标准下，衡量完成任务的总成本'}],takeaway:'HTTP 成功、用量可见和模型评分都不能代替业务 Outcome。'},
 ]},
 {id:'ch09-boundary',title:'9.1 三种入口语义',scene:'llm-ch09-boundary',sourceUrl:overview,steps:[
  {title:'三种网关语义可组合，不是成熟度台阶',anchor:'走完整段调用',lead:'模型调用、工具执行和任务入口具有不同的治理对象。',points:[{label:'LLM',text:'模型端点、协议、可靠性和实际尝试计量'},{label:'MCP',text:'工具代理、目录集成和当前身份的执行权限'},{label:'Agent',text:'身份、路由、配额、亲和与跨调用关联'}],takeaway:'任务状态、恢复契约和成功判定不因流量过网关而转移。'},
  {title:'客服退款：入口治理一路跟到实际执行',anchor:'分开模型端点',lead:'一次任务经过多种策略点，最终回到业务账本验收。',points:[{label:'任务入口',text:'核验委托身份，路由到具备所需能力的运行时'},{label:'模型与工具',text:'模型选择降级；查询鉴权；退款等待审批'},{label:'结果归属',text:'批准后重新准入，结果用量回写任务关联记录'}],takeaway:'三类语义可同进程，也可分组件；身份和计费关联必须一致。'},
 ]},
 {id:'ch09-llm',title:'9.2 模型流量与预算',scene:'llm-ch09-llm',sourceUrl:overview,steps:[
  {title:'选模型与选推理实例，是两次不同判断',anchor:'解析流式边界',lead:'能力路由改变输出行为，端点调度优化运行条件。',points:[{label:'模型选择',text:'任务能力、数据地域、成本门槛与质量回归'},{label:'端点选择',text:'队列、在途请求与缓存局部性等实现信号'},{label:'适配边界',text:'声明能力子集，记录适配器和实际模型版本'}],takeaway:'接口兼容不代表能力等价，缓存亲和不代表业务状态恢复。'},
  {title:'半个字节事件与首个心跳，都不是首个有效 Token',anchor:'限制尝试预算',lead:'SSE 需要增量重组事件，时延与结算都要保留真实边界。',points:[{label:'解析',text:'跨切片重组，限制单事件、缓冲和解析时间'},{label:'时限',text:'连接、首字节、首 Token、空闲和总截止分别定义'},{label:'未知用量',text:'中断、取消或缺失 usage 不得记录为零消耗'}],takeaway:'HTTP 200 后仍可能出现流内错误，客户端取消不证明上游停止。'},
  {title:'每层重试三次，一次逻辑调用可能执行九次',anchor:'先预留再结算',lead:'跨层传递绝对截止时间、剩余尝试与成本上限。',points:[{label:'先判断',text:'认证错不重试，结果不明先按可能已执行处理'},{label:'再约束',text:'逻辑调用关联实际尝试，原子消耗尝试额度'},{label:'再切换',text:'检查工具、结构化输出、地域和能力兼容性'}],takeaway:'流式已提交后通常不能透明重放；没有可靠兜底就明确失败。'},
  {title:'先查余额后扣费，无法保证并发下的严格上限',anchor:'看工具的准入',lead:'严格预算需要可证明的最大消耗、原子预留与幂等结算。',points:[{label:'超支窗口',text:'余额 100，两次各 80 同时通过可能消耗 160'},{label:'原子准入',text:'可用额度扣除已结算与在途预留，再检查最大消耗'},{label:'结算对账',text:'按实际用量结算；结果未知不因租约到期就退款'}],takeaway:'速率、时间窗、余额配额与严格预算分别声明，不能混称。'},
 ]},
 {id:'ch09-mcp',title:'9.3 工具协议与授权',scene:'llm-ch09-mcp',sourceUrl:overview,steps:[
  {title:'通告的能力、当前权限和执行结果要分开看',anchor:'封住直连旁路',lead:'Registry 给目录，网关做准入，资源端执行最终限制。',points:[{label:'目录发现',text:'端点版本和能力声明，不证明依赖健康或获授权'},{label:'逐次鉴权',text:'过滤可见清单后，实际调用仍必须再次检查'},{label:'协议信息',text:'clientInfo 与协议元数据不能充当身份凭据'}],takeaway:'Schema 合法不代表业务授权成立，工具输出也不是可信指令。'},
  {title:'如果还持有直连密钥，入口策略就能被绕过',anchor:'声明桥接范围',lead:'不可绕过依赖凭证、网络与资源端限制共同成立。',points:[{label:'身份交集',text:'调用者、工作负载、任务委托和资源限制取交集'},{label:'路径收敛',text:'托管凭证、约束出口与发现，禁止未授权直连'},{label:'参数限制',text:'主机路径编码与资源权限防止模板越界'}],takeaway:'框架理解任务意图，网关统一策略，资源端限制最终操作。'},
  {title:'协议桥接要声明方向，不能假装所有版本都兼容',anchor:'贯通任务账本',lead:'参考实现支持 Modern 下游到 Legacy 上游的有限桥接。',points:[{label:'版本声明',text:'分别验证发现、调用、订阅与可选任务扩展'},{label:'镜像校验',text:'头部协议方法名称与正文按对应方法核对'},{label:'上游重构',text:'重新生成合法请求，默认不透传会话 Cookie 与凭证'}],takeaway:'锁定部署的协议与制品版本，逐项验证发现、调用、订阅、桥接和任务扩展。'},
 ]},
 {id:'ch09-agent',title:'9.4 任务账本与租户',scene:'llm-ch09-agent',sourceUrl:overview,steps:[
  {title:'从 Task 下钻到每次 Attempt，才能解释真实成本',anchor:'找入口与恢复',lead:'调用记录是任务账本的输入之一，不能冒充完整任务事实。',points:[{label:'关联链',text:'任务、会话、交互轮、逻辑调用与实际尝试分开记录'},{label:'归属验证',text:'任务身份绑定认证主体，缺少关联可记待归因'},{label:'权威边界',text:'业务管状态与验收，运行时管执行与资源事实'}],takeaway:'Trace 会采样和缺段；不能自动作为财务或任务权威账本。'},
  {title:'路由亲和能找回入口，不能凭空找回项目',anchor:'分开身份槽位',lead:'缓存未命中应影响性能，状态丢失才影响业务连续性。',points:[{label:'可信路由',text:'按能力、租户、环境与运行时健康筛选入口'},{label:'目标不可用',text:'返回暂不可路由或进入明确支持的恢复流程'},{label:'执行契约',text:'业务定义检查点内容，Runtime 持久化并恢复'}],takeaway:'转发到空运行时并返回成功，不是任务已续跑。'},
  {title:'入口请求结束，不等于运行中的任务释放槽位',anchor:'批准重新准入',lead:'认证身份、财务归属和执行资源是不同维度。',points:[{label:'身份与费用',text:'人、工作负载、Task 不等于组织团队项目层级'},{label:'并发',text:'网关限制入口在途，活动任务以执行系统账本为准'},{label:'预算压力',text:'发出信号，由编排保存进度或请求额外授权'}],takeaway:'借用空闲容量不代表可以撤回已执行操作或已发生费用。'},
 ]},
 {id:'ch09-govern',title:'9.5 审批与受控发布',scene:'llm-ch09-govern',sourceUrl:overview,steps:[
  {title:'批准之后，身份、参数与预算都要重新检查',anchor:'分别记录结果',lead:'审批是持久业务状态，不是让 HTTP 连接无限等待。',points:[{label:'挂起',text:'不实际执行，保存工具版本、参数摘要和有效期'},{label:'重新准入',text:'身份、委托、批准范围与预算全部重新验证'},{label:'拒绝撤销',text:'终止并保留未执行事实，不暗改成只读请求'}],takeaway:'重复回调要防重放，外部结果未知不能盲目重试。'},
  {title:'放行、执行、用量结算和业务完成分别记账',anchor:'变更受控发布',lead:'审计有追溯价值，是否构成业务 Evidence 由验收标准定义。',points:[{label:'实际结果',text:'同一次调用可执行成功但用量仍待对账'},{label:'身份与隐私',text:'清除伪造主体头，默认记录元数据并按需脱敏'},{label:'财务归因',text:'保留实际模型、缓存类别、价格版本与历史归属'}],takeaway:'通用日志只关联业务 Outcome，不能代替获授权的验收者。'},
  {title:'评估提出建议，发布授权决定是否进入生产',anchor:'进入三问路由',lead:'运行自适应必须留在已授权候选与约束范围内。',animated:true,points:[{label:'变更链',text:'观测、候选、构建验证、治理门禁、灰度与反馈'},{label:'版本追踪',text:'策略插件资源版本与批次关联，跟踪实例确认'},{label:'回滚边界',text:'入口策略可回滚，已发生副作用仍需业务处置'}],takeaway:'热更新不等于无影响，Redis 故障行为也不能用统一口号概括。'},
 ]},
 {id:'ch09-routing',title:'9.6 三问路由保护',scene:'llm-ch09-routing',sourceUrl:routing,steps:[
  {title:'把复合选模判断拆开，最后由程序按阈值决定',anchor:'看五轮接力',lead:'模型输出判断信号，程序选择模型组并执行保护。',points:[{label:'上一步',text:'评胜任度，明确否定是失败证据，沉默不是'},{label:'这一步',text:'评简单概率，场景决定候选与验收标准'},{label:'旧问题',text:'判断已知未解决问题是否仍影响本轮'}],takeaway:'把评分、难度与问题延续分别保留，不让一次自由选组吞掉决策依据。'},
  {title:'写说明失败之后，保护只跟随仍然相关的问题',anchor:'用证据放手',lead:'低分与当前问题相关时先用主力，修好再重新分流。',points:[{label:'简单任务',text:'使用说明先交经济组，收到明确的质量否定'},{label:'保护修复',text:'胜任度 0.32，改写受影响，下一轮主力接手'},{label:'解除保护',text:'改写达到 0.83，问题解决，后续导出回经济组'}],takeaway:'保护针对已知问题的延续，不把一次失败解释成永远不能用经济模型。'},
  {title:'扩大经济组之前，先跨会话积累证据并回放',anchor:'守住轮次缓存',lead:'多放手门槛更高，持续低分时收回要及时。',points:[{label:'扩大门槛',text:'上次调整后至少 30 个评分步骤、3 会话，评分覆盖至少六成'},{label:'胜任比例',text:'扩大要求至少 85% 达线；至少 30 步中低于 70% 则收回'},{label:'发布之前',text:'用真实历史回放换模影响，再小范围验证'}],takeaway:'评分本身有误差，把规则实际值、样本范围和回放结果一起保留。'},
  {title:'新一轮才重新选择，别在每次工具调用后反复换模',anchor:'进入编码实战',lead:'轮内固定模型，减少前后共享上下文缓存的损失。',points:[{label:'重选时机',text:'新用户消息、上下文压缩或重建时触发'},{label:'轮内执行',text:'工具反馈继续同一模型，不每次重做复杂路由'},{label:'效果证据',text:'21 次调用留在同一模型的会话，缓存命中接近九成'}],takeaway:'同时看决策开销、缓存损失与任务返工，别只比较输入输出单价。'},
 ]},
 {id:'ch09-practice',title:'9.7 编码实战回放',scene:'llm-ch09-practice',sourceUrl:practice,steps:[
  {title:'单请求都正常，共享流式状态却把两个请求的用量串账',anchor:'比较三种跑法',lead:'独立验收需要覆盖并发交错，单条请求全绿不够。',points:[{label:'真实缺陷',text:'Higress #5310 的 Claude / Vertex 转换共用了状态对象'},{label:'失效结果',text:'不同流的 usage 与 message ID 被写到对方记录'},{label:'验证边界',text:'从修复前基线复跑，用 14 条并发流独立验收'}],takeaway:'测试必须交错推进多条流，检查每个请求自己的 ID、事件和用量。'},
  {title:'分流组省费用，主力组更快，两者都通过三次验收',anchor:'看内存根因',lead:'同一质量门槛下比较完整耗时与总费用，保留样本范围。',points:[{label:'三组复跑',text:'全经济 1/3，阶段分流 3/3，全主力 3/3'},{label:'通过耗时',text:'分流中位 32 分 25 秒，主力中位 17 分 46 秒'},{label:'固定费率',text:'API 等价费用 $2.65 对 $6.45，分流包含决策开销'},{label:'阶段接力',text:'一次 56 请求中，前两轮主力 19 次，第三轮经济 37 次'}],takeaway:'把时间、通过率、决策与返工合起来算，固定费率估算和订阅实付分开记。'},
  {title:'把内存上限调高能让测试变绿，却毁掉设计约束',anchor:'主线旁支分开',lead:'人的明确纠偏也进入保护信号，核心设计不能靠浅测兜底。',points:[{label:'复现场景',text:'3M 长历史中 model 在 JSON 尾部，前缀被重复保存扫描'},{label:'错误修法',text:'经济模型放宽内存预算，绕过了低内存红线'},{label:'主力接手',text:'认证后启动请求私有 Replay，改用有界增量定位'},{label:'验证结果',text:'不放宽上限，覆盖 928 个相关用例及三种协议入口'}],takeaway:'先锁定不可放宽的约束，再用真实长请求复现根因并检验修复。'},
  {title:'任务路由选工作 Agent，模型路由选它当前这一轮的模型',anchor:'回放再发布',lead:'主线保留上下文，边界清楚的独立支线才交给 Worker。',points:[{label:'已发布计划',text:'稳定调用名绑定用途、执行 Harness、候选模型与思考设置'},{label:'执行契约',text:'任务独立 ID、幂等提交，按受理时的计划版本运行'},{label:'等待结果',text:'本机 CLI 静默等待，完成后返回带路径的可核对摘要'}],takeaway:'把主线、Worker、路由决策、等待协调和返工用量放到同一笔总账。'},
  {title:'调信任度先看真实历史，确认影响面后再上线',anchor:'进入长程任务',lead:'路由经验由真实验收和历史回放积累，不能一次配完就不管。',points:[{label:'复盘',text:'查看切换原因与两组用量，沉淀仓库的难度边界'},{label:'历史回放',text:'近 7 天 106 阶段，阈值 0.5 时约 49% 进入经济组'},{label:'保护底线',text:'低分保护继续生效，调整后先用新任务小范围验证'}],takeaway:'测试与人工反馈共同守住质量，新模型先接熟悉、可验收的任务。'},
 ]},
];

function Index({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select('ch09-'+id):undefined;
  return <>
    <Heading title="入口统一以后，为什么还是会重试放大、超支和假完成？" sub="把模型、工具与任务入口分别治理，再用真实编码任务验证路由是否划算"/>
    <ArtifactWindow x={53} y={105} w={694} h={91} title="三种不能混算的成功" hue="peach"><SlotTape x={75} y={147} cellH={34} cells={[
      {text:'HTTP / 流正常',w:216,hue:'blue'},{text:'用量可计量可对账',w:216,hue:'yellow'},{text:'业务目标已核验',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Card x={48} y={230} w={218} h={67} title="模型、工具、任务各管哪段？" sub="9.1 三种可组合治理语义" hue="blue" onClick={jump('boundary')}/>
    <Card x={291} y={230} w={218} h={67} title="一次调用怎么变九次消耗？" sub="9.2 流式、重试与严格预算" hue="yellow" onClick={jump('llm')}/>
    <Card x={534} y={230} w={218} h={67} title="不在清单里也可能被调用？" sub="9.3 发现、授权与直连旁路" hue="peach" onClick={jump('mcp')}/>
    <Card x={48} y={330} w={218} h={67} title="任务跨三次会话，账怎么算？" sub="9.4 亲和、归属与执行槽位" hue="sage" onClick={jump('agent')}/>
    <Card x={291} y={330} w={218} h={67} title="审批通过，为什么还要检查？" sub="9.5 重新准入与受控发布" hue="lavender" onClick={jump('govern')}/>
    <Card x={534} y={330} w={218} h={67} title="便宜模型怎样用才不返工？" sub="9.6 三问、保护与历史回放" hue="blue" onClick={jump('routing')}/>
    <Card x={210} y={431} w={380} h={48} title="真实并发缺陷、内存红线与工作 Agent 委派" sub="9.7 HiRoute 编码实践：质量、时间与费用一起核对" hue="sage" onClick={jump('practice')}/>
  </>;
}

function Semantics() {
  return <>
    <Heading title="三种入口语义，不是三档升级；同一调用也别重复计费" sub="共同认证和关联标识贯通，模型、工具和任务各有自己的治理粒度"/>
    <ArtifactWindow x={48} y={122} w={218} h={288} title="LLM Gateway" hue="lavender"><SlotTape x={67} y={177} cells={[
      {text:'Call / Attempt',w:178,hue:'lavender'}
    ]}/>
    <Caption x={157} y={270}>模型、端点与协议适配</Caption><Caption x={157} y={316}>重试、缓存与 Token 计量</Caption><Caption x={157} y={381}>不代业务判回答正确性</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={122} w={218} h={288} title="MCP Gateway" hue="blue"><SlotTape x={310} y={177} cells={[
      {text:'工具请求 / 执行权',w:178,hue:'blue'}
    ]}/>
    <Caption y={270}>协议代理与目录集成</Caption><Caption y={316}>按主体、工具和参数鉴权</Caption><Caption y={381}>发现不等于授权或健康</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={122} w={218} h={288} title="Agent Gateway" hue="sage"><SlotTape x={553} y={177} cells={[
      {text:'任务关联的入口请求',w:178,hue:'sage'}
    ]}/>
    <Caption x={643} y={270}>身份、能力路由与亲和</Caption><Caption x={643} y={316}>配额与跨调用观测关联</Caption><Caption x={643} y={381}>不定义 State 和恢复步骤</Caption></ArtifactWindow>
    <Caption y={473}>业务拥有目标、账本与 Outcome；Harness 编排、Runtime 运行，Registry 提供目录</Caption>
  </>;
}

function Refund() {
  return <>
    <Heading title="查询订单与申请退款，在同一任务里经过不同准入条件" sub="入口绑定委托身份，查询工具只读放行，资金动作先审批后重新准入"/>
    <ArtifactWindow x={53} y={115} w={694} h={120} title="前半段：按调用对象选择正确治理点" hue="blue"><SlotTape x={75} y={168} cells={[
      {text:'Agent：身份与目标 Runtime',w:216,hue:'sage'},{text:'LLM：模型路由与降级',w:216,hue:'lavender'},{text:'MCP：查询订单再鉴权',w:216,hue:'blue'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={307} w={694} h={133} title="后半段：资金动作与业务判断仍各守边界" hue="peach"><SlotTape x={75} y={360} cells={[
      {text:'申请退款：持久等待审批',w:216,hue:'peach'},{text:'批准：重查参数、委托、预算',w:216,hue:'yellow'},{text:'执行与结果：回写任务关联',w:216,hue:'sage'}
    ]}/>
    <Caption y={420}>工具实际结果、用量结算与业务成功分别记录，由授权验收者判断 Outcome</Caption></ArtifactWindow>
    <Arrow points={[[400,239],[400,301]]}/>
    <Caption y={475}>统一入口只保证准入、转发与记录一致，不接管任务状态和业务正确性</Caption>
  </>;
}

function RoutingLayers() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="先决定需要哪种能力，再决定同一模型由哪个实例承载" sub="前者改变任务行为，后者根据队列、在途请求和缓存信号改善运行条件"/>
    <IsoCubeBlock x={0} y={0} originX={150} originY={235} unit={25} dx={2} dy={2} title="能力准入" glyph="shield" spec="质量 / 地域 / 工具协议" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={235} unit={25} dx={2} dy={2} title="模型组" glyph="model" spec="实际模型与版本"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={190} unit={23} dx={2} dy={2} title="端点 A" glyph="server" spec="队列 / 在途请求" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={359} unit={23} dx={2} dy={2} title="端点 B" glyph="server" spec="前缀缓存关联" tone="accent"/>
    <IsoFlow originY={280} unit={25} points={[point(197,251),point(352,251)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,251),point(538,251),point(538,206),point(605,206)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,251),point(538,251),point(538,375),point(605,375)]} active arrow paused/>
    <ArtifactWindow x={53} y={366} w={432} h={77} title="统一接口也要核对真实能力子集" hue="paper"><Caption x={269} y={419}>工具、结构输出、缓存用量与停止原因</Caption></ArtifactWindow>
    <Caption y={477}>缓存关联只是可能命中，失配应影响性能；不能拿推理缓存替代 Task 状态恢复</Caption>
  </>;
}

function Streaming() {
  return <>
    <Heading title="收到半个事件就不能解析，首个心跳也不能算首个有效 Token" sub="连接、首字节、TTFT、流式空闲与总截止分别计时；HTTP 200 后仍可能流内报错"/>
    <ArtifactWindow x={53} y={115} w={694} h={120} title="网络字节切片，并不等于业务事件边界" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'切片 A：data: {…',w:216,hue:'blue'},{text:'切片 B：余下内容 + 新事件',w:216,hue:'yellow'},{text:'切片 C：usage / 结束',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,239],[400,285]]}/>
    <ArtifactWindow x={53} y={290} w={694} h={147} title="有限增量状态：拼完整事件，限制长度、总缓冲与解析时间" hue="yellow"><SlotTape x={75} y={344} cells={[
      {text:'心跳 / 元数据',w:216,hue:'yellow'},{text:'首个有效生成 Token',w:216,hue:'sage'},{text:'正常流尾 / 错误 / 取消',w:216,hue:'peach'}
    ]}/>
    <Caption y={417}>心跳不断不代表有有效产出；缺失 usage 保留估算或待对账，不能记零</Caption></ArtifactWindow>
    <Caption y={476}>客户端取消不证明上游停止，按受支持适配器请求用量并核对实际消耗</Caption>
  </>;
}

function Retry() {
  return <>
    <Heading title="SDK 三次，网关每次再三次：上游最多收到九次" sub="请求未收到响应，也可能已经执行、计费；每次实际尝试都要受同一总约束"/>
    <ArtifactWindow x={53} y={115} w={694} h={130} title="没有共享预算时的尝试放大" hue="peach"><SlotTape x={75} y={169} cells={[
      {text:'SDK Attempt 1 → 3 次上游',w:216,hue:'peach'},{text:'SDK Attempt 2 → 3 次上游',w:216,hue:'peach'},{text:'SDK Attempt 3 → 3 次上游',w:216,hue:'peach'}
    ]}/>
    <Caption y={226}>各层都认为上限是 3，端到端却变成 3 × 3 = 9</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={131} title="先判断可重试，再消耗剩余尝试与成本额度" hue="sage"><SlotTape x={75} y={365} cells={[
      {text:'稳定 call_id / attempt_id',w:216,hue:'blue'},{text:'绝对截止与剩余次数',w:216,hue:'yellow'},{text:'每次尝试原子计数与预留',w:216,hue:'sage'}
    ]}/>
    <Caption y={423}>认证错误先修凭据；切换模型核对工具、输出、地域和能力兼容</Caption></ArtifactWindow>
    <Caption y={477}>流已交给客户端后不能悄悄整段重播，没有验证过的兜底路径就明确失败</Caption>
  </>;
}

function Budget() {
  return <>
    <Heading title="余额 100，两次各 80 先检查后扣费，就可能花到 160" sub="严格上限要求最坏消耗可证明，检查与预留是同一次原子操作"/>
    <ArtifactWindow x={52} y={121} w={330} h={285} title="软余额：两个请求同时看见 100" hue="peach"><SlotTape x={74} y={181} label="两个调用都先获准" cells={[
      {text:'A 请求 80',w:142,hue:'peach'},{text:'B 请求 80',w:142,hue:'peach'}
    ]}/>
    <Caption x={218} y={281}>响应后原子扣费不会丢账</Caption><VerdictBadge x={89} y={338} ok={false} text="却不能撤销已经花出的 160"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={121} w={318} h={285} title="硬预算：原子预留后再准入" hue="sage"><BudgetBar x={450} y={181} w={276} title="授权额度 100" segments={[
      {label:'A 已预留 80',ratio:80,hue:'yellow'},{label:'剩余 20',ratio:20,hue:'sage'}
    ]}/>
    <Caption x={589} y={281}>B 的最坏消耗 80 ＞ 可用 20</Caption><VerdictBadge x={474} y={338} ok={false} text="拒绝 B，等结算释放预留"/>
    </ArtifactWindow>
    <Caption y={471}>可用 = 授权 − 已结算 − 在途预留；未知结果先保守保留，再按真实用量幂等对账</Caption>
  </>;
}

function Discovery() {
  return <>
    <Heading title="清单过滤减少误选，真实 tools/call 仍要再鉴权" sub="Registry 管端点、版本和声明，网关管准入，资源端落实最终权限与执行"/>
    <ArtifactWindow x={53} y={115} w={694} h={126} title="发现阶段：能力声明不是授权或健康结论" hue="yellow"><SlotTape x={75} y={169} cells={[
      {text:'Registry / server discover',w:216,hue:'yellow'},{text:'tools/list 按权限过滤',w:216,hue:'blue'},{text:'模型提出 tools/call',w:216,hue:'lavender'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={307} w={694} h={134} title="执行阶段：身份、工具和参数当前是否允许？" hue="peach"><SlotTape x={75} y={360} cells={[
      {text:'认证与参数级授权',w:216,hue:'peach'},{text:'资源端限制与依赖状态',w:216,hue:'blue'},{text:'成功 / 失败 / 结果未知',w:216,hue:'sage'}
    ]}/>
    <Caption y={422}>Schema 合法只保证结构；clientInfo 与逐请求协议元数据都不能充当身份</Caption></ArtifactWindow>
    <Arrow points={[[400,245],[400,301]]}/>
    <Caption y={477}>只读健康探针与真实业务写动作分开，不能为了探活造成副作用</Caption>
  </>;
}

function Bypass() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="密钥和直连网络还在手里，就谈不上不可绕过的入口" sub="授权取调用者、工作负载、任务委托和资源端限制的交集，不能被模型自述扩大"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={222} unit={25} dx={2} dy={2} title="Agent" glyph="model" spec="不持任意直连凭据"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={222} unit={25} dx={2} dy={2} title="准入网关" glyph="shield" spec="身份 / 参数 / 策略" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={222} unit={25} dx={2} dy={2} title="资源端" glyph="server" spec="最终最小权限" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,238),point(352,238)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,238),point(597,238)]} active arrow paused/>
    <ArtifactWindow x={53} y={350} w={694} h={91} title="把旁路收住，入口策略才有效" hue="peach"><SlotTape x={75} y={395} cellH={31} cells={[
      {text:'凭据托管与明确委托',w:216,hue:'blue'},{text:'出口 / 发现 / 域名收敛',w:216,hue:'yellow'},{text:'禁止未授权直连并审计',w:216,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <Caption y={476}>REST 模板正确编码且限制主机路径，只读 SQL 用受限账号与受控接口落实</Caption>
  </>;
}

function Bridge() {
  return <>
    <Heading title="按协议版本核对镜像关系，桥接方向和扩展能力分别声明" sub="Modern 下游到 Legacy 上游需要初始化、消息映射与上游请求重构"/>
    <ArtifactWindow x={53} y={115} w={694} h={125} title="MCP 2026-07-28 · 具名 tools/call" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'MCP-Protocol-Version',w:216,hue:'blue'},{text:'Mcp-Method: tools/call',w:216,hue:'yellow'},{text:'Mcp-Name ↔ 正文工具名',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={694} h={135} title="Higress 连接契约：显式核对已支持的方向与子集" hue="paper"><SlotTape x={75} y={360} cells={[
      {text:'Modern 下游',w:216,hue:'blue'},{text:'代理：初始化 / 映射',w:216,hue:'yellow'},{text:'Legacy 上游',w:216,hue:'lavender'}
    ]}/>
    <Caption y={422}>不默认反向兼容；订阅和 Tasks 扩展单独启用，不任意透传 Cookie 与认证头</Caption></ArtifactWindow>
    <Caption y={477}>按对应方法验证头与正文，不给无名称方法强加名称头，协议自述不能代替身份</Caption>
  </>;
}

function Ledger() {
  return <>
    <Heading title="从 Task 下钻到每次 Attempt，重试与恢复费用才不会漏账" sub="这是一条归因路径，不强制所有系统同用一棵存储树，共享调用要有分摊规则"/>
    <ArtifactWindow x={53} y={115} w={694} h={120} title="稳定关联且绑定认证主体" hue="yellow"><SlotTape x={75} y={169} cells={[
      {text:'Task',w:129,hue:'sage'},{text:'Session',w:129,hue:'blue'},{text:'Turn',w:129,hue:'lavender'},{text:'Call',w:129,hue:'yellow'},{text:'Attempt',w:129,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={694} h={135} title="完整任务账本由不同权威来源汇入" hue="paper"><SlotTape x={75} y={360} cells={[
      {text:'网关：实际模型与调用用量',w:216,hue:'yellow'},{text:'Runtime：资源、等待与恢复',w:216,hue:'blue'},{text:'业务：State / Evidence / Outcome',w:216,hue:'sage'}
    ]}/>
    <Caption y={421}>缺少可靠关联就保留待归因，不能让客户端伪造项目头转移费用</Caption></ArtifactWindow>
    <Caption y={476}>Trace 会采样缺段，模型 tool_calls 只是意图；财务账按实际执行、价格与结算状态核对</Caption>
  </>;
}

function Affinity() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="亲和目标不可用时，不要把请求丢进一个空 Runtime 假装续跑" sub="可信 Session 与能力、环境、租户和健康共同筛选入口，恢复由任务契约决定"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={222} unit={25} dx={2} dy={2} title="可信请求" glyph="shield" spec="Session / Task / 租户" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={222} unit={25} dx={2} dy={2} title="亲和路由" glyph="server" spec="查表 / 哈希 / 能力健康"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={222} unit={25} dx={2} dy={2} title="项目环境" glyph="memory" spec="目标当前不可用" tone="ghost"/>
    <IsoFlow originY={280} unit={25} points={[point(202,238),point(352,238)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,238),point(597,238)]} active arrow paused muted dashed/>
    <ArtifactWindow x={53} y={350} w={330} h={90} title="没有支持的恢复能力" hue="peach"><Caption x={218} y={405}>明确暂不可路由，保留任务关联</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={350} w={318} h={90} title="有明确恢复入口" hue="sage"><Caption x={589} y={405}>Runtime 接回状态与对应工作区</Caption></ArtifactWindow>
    <Caption y={476}>KV 缓存亲和是性能条件，Task 持久化是业务条件；一次 429 不证明项目已经丢失</Caption>
  </>;
}

function Tenant() {
  return <>
    <Heading title="谁调用、费用归谁、槽位由谁占用，要分别建账" sub="一个 Agent 可以服务多项目，一个项目也可用多个 Agent，不混成固定单一层级"/>
    <ArtifactWindow x={53} y={115} w={330} h={124} title="身份与可验证委托" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'人 / 工作负载 / Agent / Task',w:284,hue:'blue'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={115} w={318} h={124} title="财务归属与生效历史" hue="yellow"><SlotTape x={450} y={169} cells={[
      {text:'组织 / 团队 / 项目',w:276,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={694} h={135} title="两个不同并发账本：HTTP 已结束，后台任务可能仍然运行" hue="paper"><SlotTape x={75} y={360} cells={[
      {text:'入口在途请求：网关计数',w:324,hue:'peach'},{text:'活动任务槽位：Runtime 账本',w:324,hue:'sage'}
    ]}/>
    <Caption y={421}>加权公平、租户槽位与优先级减少挤占，预算压力交编排收敛或保存进度</Caption></ArtifactWindow>
    <Caption y={476}>借用闲置容量不代表能抹去已执行动作与费用，抢占要处理取消、检查点和补偿</Caption>
  </>;
}

function Approval() {
  return <>
    <Heading title="审批等待期间，身份、参数或余额都可能已经变化" sub="请求持久挂起而非无限占着 HTTP；批准回调防重放，实际转发前重新准入"/>
    <ArtifactWindow x={53} y={115} w={694} h={128} title="待审批事实：当前不执行" hue="yellow"><SlotTape x={75} y={168} cells={[
      {text:'主体 / 任务 / 工具版本',w:216,hue:'blue'},{text:'参数摘要 / 风险 / 有效期',w:216,hue:'yellow'},{text:'批准者 / 范围 / 回调身份',w:216,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={130} title="批准后重新准入 → 幂等执行 → 实际结果入账" hue="sage"><SlotTape x={75} y={365} cells={[
      {text:'身份与委托仍有效？',w:216,hue:'blue'},{text:'对象、版本与参数未变？',w:216,hue:'yellow'},{text:'预算与当前策略允许？',w:216,hue:'sage'}
    ]}/>
    <Caption y={422}>拒绝、超时或撤销都终止并记未执行，不偷偷降成只读请求</Caption></ArtifactWindow>
    <Caption y={476}>已提交但结果不明交业务查询、对账或补偿，批准不授予无条件重投权</Caption>
  </>;
}

function Audit() {
  return <>
    <Heading title="放行、执行、结算和业务完成，四种状态可以同时不同" sub="审计解释谁做了什么，是否构成 Evidence 由成功标准与获授权 Verifier 决定"/>
    <ArtifactWindow x={53} y={115} w={694} h={129} title="同一次 tool_execution_result" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'decision: allow',w:216,hue:'yellow'},{text:'execution: succeeded',w:216,hue:'sage'},{text:'usage: pending reconciliation',w:216,hue:'peach'}
    ]}/>
    <Caption y={225}>工具执行成功可以同时用量待对账，业务 Outcome 仍由任务侧核验</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={130} title="默认记录关联与版本，内容字段按需脱敏受控" hue="paper"><SlotTape x={75} y={365} cells={[
      {text:'主体 / Task / Call / Attempt',w:216,hue:'blue'},{text:'Policy / Approval / 实际模型',w:216,hue:'yellow'},{text:'价格版本 / 用量来源 / 状态',w:216,hue:'sage'}
    ]}/>
    <Caption y={422}>限制长度、采样、访问和保留；密钥与签名地址不进入普通日志</Caption></ArtifactWindow>
    <Caption y={476}>准入账与财务账允许有时延差异，但必须有可核对规则，不能把放行日志当成功日志</Caption>
  </>;
}

function ControlLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="评估可以提建议，生产发布仍然要过验证、授权与灰度" sub="已发布策略内部的自适应选址，只能在授权的模型、地域、权限和预算内工作"/>
    <Card x={53} y={134} w={160} h={65} title="观测与诊断" sub="证据 / 费用 / 故障" hue="blue"/>
    <Card x={320} y={134} w={160} h={65} title="候选变更" sub="路由 / 工具 / 预算" hue="yellow"/>
    <Card x={587} y={134} w={160} h={65} title="构建与回归" sub="协议 / 质量 / 安全" hue="lavender"/>
    <Arrow points={[[213,166],[320,166]]}/>
    <Arrow points={[[480,166],[587,166]]}/>
    <Card x={53} y={330} w={160} h={65} title="数据面执行" sub="真实版本与新观测" hue="blue"/>
    <Card x={320} y={330} w={160} h={65} title="灰度配置发布" sub="批次 / 实例确认" hue="sage"/>
    <Card x={587} y={330} w={160} h={65} title="治理发布门禁" sub="授权 / 依赖 / 回滚" hue="peach"/>
    <Arrow points={[[667,199],[667,330]]}/>
    <Arrow points={[[587,362],[480,362]]}/>
    <Arrow points={[[320,362],[213,362]]}/>
    <Arrow points={[[133,330],[133,199]]} animated paused={paused}/>
    <Caption y={456}>策略、插件制品、目标资源与批次联合验证，热更新也要保护在途流</Caption>
    <Caption y={478}>Redis 故障分支逐项测试，回滚入口配置不会撤销已发生的业务副作用</Caption>
  </>;
}

function ThreeQuestions() {
  return <>
    <Heading title="决策模型不直接报模型名，而是给出三个可以分别核对的信号" sub="场景先设候选与验收要求，确定性程序按阈值选经济组、主力组或低分保护"/>
    <ArtifactWindow x={53} y={115} w={694} h={131} title="一次决策请求，拆开三个问题" hue="lavender"><SlotTape x={75} y={169} cells={[
      {text:'上一步胜任度',w:216,hue:'blue'},{text:'这一步简单概率',w:216,hue:'yellow'},{text:'未解决问题仍相关？',w:216,hue:'peach'}
    ]}/>
    <Caption y={227}>明确否定进入表现证据；用户继续安排或沉默，不据此编造失败</Caption></ArtifactWindow>
    <Arrow points={[[400,250],[400,291]]}/>
    <ArtifactWindow x={53} y={296} w={694} h={143} title="程序组合判断：阈值可回放，理由可追踪" hue="sage"><SlotTape x={75} y={351} cells={[
      {text:'简单且没有适用的遗留问题',w:324,hue:'sage'},{text:'复杂或低分问题仍影响当前工作',w:324,hue:'peach'}
    ]}/>
    <Caption x={237} y={418}>可分给经济组</Caption><Caption x={562} y={418}>交主力组或触发保护</Caption></ArtifactWindow>
    <Caption y={477}>问题延续是在判断已知缺口是否适用，不是要求模型预测下一步一定会不会失败</Caption>
  </>;
}

function HandoffTimeline() {
  return <>
    <Heading title="写说明没做好，改写先保护；问题修好以后再回经济组" sub="同一真实会话的五轮需求：难度与遗留问题一步步变化，不能按场景一次定终身"/>
    <ArtifactWindow x={53} y={113} w={694} h={312} title="需求 → 本轮选组 → 上一步反馈如何影响后续" hue="paper">
      <SlotTape x={75} y={163} cellH={40} cells={[
        {text:'1 补测试',w:176,hue:'blue'},{text:'主力组',w:132,hue:'lavender'},{text:'工作不够简单',w:340}
      ]}/>
      <SlotTape x={75} y={213} cellH={40} cells={[
        {text:'2 讨论设计取舍',w:176,hue:'yellow'},{text:'主力组',w:132,hue:'lavender'},{text:'需要关键判断',w:340}
      ]}/>
      <SlotTape x={75} y={263} cellH={40} cells={[
        {text:'3 写运维使用说明',w:176,hue:'blue'},{text:'经济组',w:132,hue:'sage'},{text:'用户否定：像功能介绍，评分 0.32',w:340,hue:'peach'}
      ]}/>
      <SlotTape x={75} y={313} cellH={40} cells={[
        {text:'4 按反馈改写',w:176,hue:'yellow'},{text:'主力保护',w:132,hue:'lavender'},{text:'遗留问题直接相关，改写评分 0.83',w:340,hue:'sage'}
      ]}/>
      <SlotTape x={75} y={363} cellH={40} cells={[
        {text:'5 导出数据',w:176,hue:'blue'},{text:'经济组',w:132,hue:'sage'},{text:'原问题已解决，按新一步难度重选',w:340}
      ]}/>
    </ArtifactWindow>
    <Caption y={475}>保护不是永久撤掉经济组；把失败与当前任务的关联保存下来，才知道何时该解除</Caption>
  </>;
}

function Trust() {
  return <>
    <Heading title="扩大经济组要求更多证据，持续不胜任则及时收回" sub="HiRoute 的非对称门槛结合评分覆盖与跨会话样本，不依赖一两次好运"/>
    <ArtifactWindow x={53} y={115} w={694} h={130} title="扩大经济组的证据检查" hue="sage"><SlotTape x={75} y={169} cells={[
      {text:'≥ 30 个已评分步骤',w:216,hue:'blue'},{text:'≥ 3 会话，覆盖 ≥ 60%',w:216,hue:'yellow'},{text:'其中 ≥ 85% 达胜任线',w:216,hue:'sage'}
    ]}/>
    <Caption y={226}>至少 30 个评分步骤中，达标比例低于 70% 则建议收回</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={130} title="调整不能只拖一个滑块就直接覆盖生产" hue="yellow"><SlotTape x={75} y={365} cells={[
      {text:'积累实际值和样本范围',w:216,hue:'blue'},{text:'回放哪些步骤会换模型',w:216,hue:'yellow'},{text:'确认发布后小范围新任务验证',w:216,hue:'sage'}
    ]}/>
    <Caption y={422}>评分模型也会误判，规则、阈值、证据与计划版本一起追踪</Caption></ArtifactWindow>
    <Caption y={477}>先让新模型处理熟悉且可验收的简单步骤，用总成功成本判断是否值得继续扩大</Caption>
  </>;
}

function TurnCache() {
  return <>
    <Heading title="一次用户需求里连续 21 次调用，轮内不反复换模型" sub="新用户消息、上下文压缩或重建才重选；保留一轮工具循环共享的上下文缓存"/>
    <ArtifactWindow x={53} y={115} w={694} h={131} title="同一轮的重复调用共享前缀" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'Call 1 · 选定模型',w:216,hue:'yellow'},{text:'Call 2 … Call 20 · 同模型',w:216,hue:'blue'},{text:'Call 21 · 同模型结束本轮',w:216,hue:'sage'}
    ]}/>
    <Caption y={226}>工具反馈继续运行，不在每一次模型请求前重新切换提供方</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={130} title="真实会话的缓存观察与代价" hue="yellow"><BudgetBar x={75} y={367} w={648} segments={[
      {label:'缓存命中接近九成',ratio:90,hue:'sage'},{label:'其余读取',ratio:10,hue:'yellow'}
    ]}/>
    <Caption y={422}>真正换模型时，第一条请求需要重建缓存；路由决策也有时间和费用</Caption></ArtifactWindow>
    <Caption y={477}>别只算便宜模型的 Token 单价，决策、缓存损失、错误返工都进入任务总成本</Caption>
  </>;
}

function StreamOwnership() {
  return <>
    <Heading title="两个流交错时，共用状态会把 message ID 和 usage 写错归属" sub="Higress #5310：Claude / Vertex 转换单请求正常，多请求交错暴露共享对象问题"/>
    <ArtifactWindow x={52} y={119} w={330} h={284} title="错误：两个请求共用转换状态" hue="peach"><SlotTape x={74} y={175} cellH={35} cells={[
      {text:'A：message_id=A',w:284,hue:'blue'}
    ]}/>
    <SlotTape x={74} y={230} cellH={35} cells={[
      {text:'B：覆盖为 message_id=B',w:284,hue:'yellow'}
    ]}/>
    <SlotTape x={74} y={285} cellH={35} cells={[
      {text:'A 继续：却读取 B 的 ID / usage',w:284,hue:'peach'}
    ]}/>
    <VerdictBadge x={96} y={359} ok={false} text="单请求用例看不见串账"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={119} w={318} h={284} title="正确：状态属于请求本身" hue="sage"><SlotTape x={450} y={175} cellH={35} cells={[
      {text:'请求 A 私有：ID / usage / 流状态',w:276,hue:'blue'}
    ]}/>
    <SlotTape x={450} y={245} cellH={35} cells={[
      {text:'请求 B 私有：ID / usage / 流状态',w:276,hue:'yellow'}
    ]}/>
    <VerdictBadge x={468} y={359} ok text="14 条并发流独立检查归属"/>
    </ArtifactWindow>
    <Caption y={475}>从已修复问题的修复前基线复跑，仅给现象，验证不同策略能否完成同一缺陷修复</Caption>
  </>;
}

function Experiment() {
  return <>
    <Heading title="三组各复跑三次：阶段分流更便宜，全主力交付更快" sub="同一修复前基线、同一问题现象、14 条并发流独立验收；通过样本统计交付耗时"/>
    <ArtifactWindow x={48} y={122} w={218} h={254} title="全经济模型" hue="peach"><Caption x={157} y={188}>独立验收 1 / 3</Caption><SlotTape x={67} y={218} cellH={38} cells={[
      {text:'唯一通过 51 分 34 秒',w:178,hue:'peach'}
    ]}/>
    <Caption x={157} y={321}>另两次未通过验收</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={122} w={218} h={254} title="按阶段分流" hue="sage"><Caption y={188}>独立验收 3 / 3</Caption><SlotTape x={310} y={218} cellH={38} cells={[
      {text:'中位 32 分 25 秒',w:178,hue:'sage'}
    ]}/>
    <Caption y={321}>API 等价 $2.65</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={122} w={218} h={254} title="全主力模型" hue="lavender"><Caption x={643} y={188}>独立验收 3 / 3</Caption><SlotTape x={553} y={218} cellH={38} cells={[
      {text:'中位 17 分 46 秒',w:178,hue:'lavender'}
    ]}/>
    <Caption x={643} y={321}>API 等价 $6.45</Caption></ArtifactWindow>
    <SlotTape x={75} y={420} label="一次 56 请求的阶段接力，核心补丁在后半段保持原样" cells={[
      {text:'前两轮：主力定位与核心修复 19 次',w:324,hue:'lavender'},{text:'第三轮：经济组补回归 37 次',w:324,hue:'sage'}
    ]}/>
  </>;
}

function MemoryRedline() {
  return <>
    <Heading title="长请求让内存超限，调高上限是绕过约束而非修复根因" sub="HiRoute PR #225：model 排在 JSON 尾部，旧逻辑额外保留原始前缀并反复扫描"/>
    <ArtifactWindow x={53} y={115} w={694} h={129} title="复现输入：3M 长对话历史，model 字段位于尾部" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'认证通过',w:162,hue:'sage'},{text:'大量历史前缀',w:324,hue:'blue'},{text:'尾部 model',w:162,hue:'yellow'}
    ]}/>
    <Caption y={225}>经济模型能复现，却用放宽内存预算让测试变绿；人的否定触发主力保护</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={130} title="修复实现：认证后，使用当前请求私有的 Replay 写入器" hue="sage"><SlotTape x={75} y={365} cells={[
      {text:'有界增量状态定位 model',w:324,hue:'blue'},{text:'前缀直接 Replay，避免额外副本',w:324,hue:'sage'}
    ]}/>
    <Caption y={422}>不放宽内存红线，通过 928 个相关用例和三种协议入口长历史回归</Caption></ArtifactWindow>
    <Caption y={477}>把设计约束固定下来，再修根因；浅层单测不能替代人在场判断架构边界</Caption>
  </>;
}

function WorkerRouting() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="主线按阶段换模型，独立支线才交另一个工作 Agent" sub="任务路由选 Harness，模型路由选当前轮模型；保留原生工具链、登录和权限边界"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={225} unit={25} dx={2} dy={2} title="主 Agent" glyph="model" spec="耦合改造留同一上下文"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={225} unit={25} dx={2} dy={2} title="已发布计划" glyph="shield" spec="用途 / Harness / 模型设置" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={225} unit={25} dx={2} dy={2} title="独立 Worker" glyph="cpu" spec="Pi / DSH / Codex 等" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,241),point(352,241)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,241),point(597,241)]} active arrow paused/>
    <ArtifactWindow x={53} y={351} w={694} h={90} title="hiroute worker exec → status / result / continue / cancel" hue="blue"><SlotTape x={75} y={396} cellH={31} cells={[
      {text:'task / run 独立身份与幂等提交',w:216,hue:'yellow'},{text:'锁定受理时的计划版本',w:216,hue:'blue'},{text:'CLI 静默等待，完成再交证据',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Caption y={477}>给 Worker 清楚的目录、目标与验收条件，只交回带路径摘要，避免父模型无信息地反复醒来</Caption>
  </>;
}

function Replay() {
  return <>
    <Heading title="阈值调到 0.5 前，先看近 7 天 106 个真实阶段会怎样换模" sub="约 49% 会进入经济组，低分保护仍保留；回放帮助看清影响面，再用新任务验证"/>
    <ArtifactWindow x={53} y={115} w={694} h={132} title="历史回放结果，不是提前承诺下一单一定省钱" hue="blue"><BudgetBar x={75} y={174} w={648} title="106 个真实阶段 · 简单概率阈值 0.5" segments={[
      {label:'经济组约 49%',ratio:49,hue:'sage'},{label:'其余阶段交主力 / 保护',ratio:51,hue:'lavender'}
    ]}/>
    <Caption y={229}>保留每轮为什么切换、两组用了多少、是否触发保护以及后续验收</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={313} w={694} h={130} title="把复盘反馈送回场景计划，发布前再验证" hue="yellow"><SlotTape x={75} y={367} cells={[
      {text:'真实失败与人工纠偏',w:216,hue:'peach'},{text:'仓库难度边界与候选策略',w:216,hue:'yellow'},{text:'历史回放 + 新任务小范围',w:216,hue:'sage'}
    ]}/>
    <Caption y={424}>主线、Worker、决策、等待和返工一起算总账，代码净增量与 Token 总量不当质量指标</Caption></ArtifactWindow>
    <Caption y={478}>先让新模型接熟悉且有验收标准的常规工作，再用结果决定是否扩大范围</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch09-guide':[{label:'三类网关工程问题及真实路由实践入口',canvas:'2d',render:(_p,s)=><Index select={s}/>}],
  'llm-ch09-boundary':[
    {label:'LLM MCP Agent三种治理对象与职责边界',canvas:'2d',render:()=> <Semantics/>},
    {label:'同一客服任务的模型工具审批和结果治理',canvas:'2d',render:()=> <Refund/>},
  ],
  'llm-ch09-llm':[
    {label:'模型能力选择与同模型推理端点选址',canvas:'iso',render:()=> <RoutingLayers/>},
    {label:'跨字节切片重组SSE及心跳有效Token用量边界',canvas:'2d',render:()=> <Streaming/>},
    {label:'SDK网关重试乘积与共享调用尝试预算',canvas:'2d',render:()=> <Retry/>},
    {label:'余额100两次80并发反例和原子预留',canvas:'2d',render:()=> <Budget/>},
  ],
  'llm-ch09-mcp':[
    {label:'工具目录清单与真实调用当前授权独立检查',canvas:'2d',render:()=> <Discovery/>},
    {label:'凭据网络和资源端共同限定不可绕过路径',canvas:'iso',render:()=> <Bypass/>},
    {label:'Modern请求元数据镜像和有限方向协议桥接',canvas:'2d',render:()=> <Bridge/>},
  ],
  'llm-ch09-agent':[
    {label:'Task Session Turn Call Attempt和不同账本来源',canvas:'2d',render:()=> <Ledger/>},
    {label:'入口亲和不可用时明确失败或进入支持恢复',canvas:'iso',render:()=> <Affinity/>},
    {label:'身份财务归属与入口及任务两种并发账本',canvas:'2d',render:()=> <Tenant/>},
  ],
  'llm-ch09-govern':[
    {label:'审批持久等待批准后身份参数预算重新准入',canvas:'2d',render:()=> <Approval/>},
    {label:'同次调用放行成功执行和用量待对账的审计',canvas:'2d',render:()=> <Audit/>},
    {label:'评估候选到构建授权灰度和运行反馈闭环',canvas:'2d',render:p=> <ControlLoop paused={p}/>},
  ],
  'llm-ch09-routing':[
    {label:'胜任度简单概率和旧问题延续的三问决策',canvas:'2d',render:()=> <ThreeQuestions/>},
    {label:'真实五轮会话0.32保护0.83解除后重新分流',canvas:'2d',render:()=> <HandoffTimeline/>},
    {label:'HiRoute跨会话证据门槛和非对称信任调整',canvas:'2d',render:()=> <Trust/>},
    {label:'21调用轮内固定与缓存命中和边界重选',canvas:'2d',render:()=> <TurnCache/>},
  ],
  'llm-ch09-practice':[
    {label:'Higress5310并发流共享状态导致ID用量串账',canvas:'2d',render:()=> <StreamOwnership/>},
    {label:'三策略三次独立验收及19与37调用接力',canvas:'2d',render:()=> <Experiment/>},
    {label:'HiRoute225长历史内存红线与有界Replay根因修复',canvas:'2d',render:()=> <MemoryRedline/>},
    {label:'锁计划版本委派工作Agent并静默等待结果',canvas:'iso',render:()=> <WorkerRouting/>},
    {label:'106真实阶段阈值0.5回放影响与小范围发布',canvas:'2d',render:()=> <Replay/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch09"><style>{`.golden-ch09 path[marker-end]{filter:none}.golden-ch09 text[font-size="10.5"],.golden-ch09 text[font-size="10.8"],.golden-ch09 text[font-size="11"],.golden-ch09 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
