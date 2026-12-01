import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-12.html';
const guide='https://aliyun.github.io/ai-agent-handbook/run/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
 {id:'ch12-guide',title:'本章导读',scene:'llm-ch12-guide',isOverview:true,sourceUrl:guide,steps:[
  {title:'前端断线、Worker 换了，任务结果还能找回来吗？',anchor:'两轴地图',lead:'让业务标识、必要状态和结果获取独立于当前连接。',points:[{label:'两个坐标',text:'谁与谁通信，决定契约；怎样解耦，决定失效方式'},{label:'三类状态',text:'任务事实、执行检查点、消息消费位置分别负责'},{label:'逐段选型',text:'按时长、断连要求与恢复责任选择最低充分语义'}],takeaway:'流式、异步编程和后台任务不是同一回事。'},
 ]},
 {id:'ch12-map',title:'12.1 两轴与通信契约',scene:'llm-ch12-map',sourceUrl:source,steps:[
  {title:'四个通信面，先辨认通信双方的责任',anchor:'交互地图',lead:'协议只覆盖部分契约，持久化、授权和恢复仍需实现。',points:[{label:'人机与能力',text:'用户看进度并输入，Agent 向工具和数据请求能力'},{label:'协作与内构',text:'Agent 交接任务，内部组件交换指令和结果'},{label:'责任边界',text:'通信传对象引用，不代替状态存储与任务验收'}],takeaway:'这是本章的分析分类，不是行业统一的标准分层。'},
  {title:'四档语义可逐段组合，不必全系统升级',anchor:'六项契约',lead:'从请求到持久通道，增加的是明确的解耦能力和代价。',points:[{label:'S1 / S2',text:'请求取结果，或当前请求内逐步收到事件'},{label:'S3 / S4',text:'任务句柄稍后查结果，持久通道补读与消费治理'},{label:'正交判断',text:'句柄是否独立、事件能否续传，需要分别声明'}],takeaway:'任务句柄不保证事件重播，事件序号不保证业务恢复。'},
  {title:'一份可用于生产的通信契约，至少回答六个问题',anchor:'同步边界',lead:'标识、顺序、投递、续传、生命周期与背压缺一项都要说明。',points:[{label:'对象与投递',text:'任务会话消息分别标识，保序作用域与去重键明确'},{label:'恢复与清理',text:'声明查询或续传位置，以及保留期和销毁条件'},{label:'过载行为',text:'限流、积压、重试和截止时间形成有界背压'}],takeaway:'回收前核对活跃任务、未确认消息与必要恢复窗口。'},
 ]},
 {id:'ch12-semantics',title:'12.2 四档交互语义',scene:'llm-ch12-semantics',sourceUrl:source,steps:[
  {title:'S1：短且可控的调用，保留直接的请求返回路径',anchor:'请求流式',lead:'同步调用简单，但超时不代表没有产生外部影响。',points:[{label:'优势',text:'输入输出直接关联，单进程调用栈保留失败上下文'},{label:'适用',text:'执行时长与失败路径明确，独立扩缩容需求可控'},{label:'结果未知',text:'写操作超时后查状态或按幂等契约处理'}],takeaway:'跨进程同步同样需要追踪；非阻塞实现也仍可能保留连接成本。'},
  {title:'S2：当前连接看得到，不代表离线之后能取回',anchor:'任务句柄',lead:'增量可见是流式的价值，任务独立存在需另有契约。',points:[{label:'过程反馈',text:'Token、工具进度与状态变化按事件逐步到达'},{label:'断连问题',text:'执行是否继续、结果在哪查、事件是否补齐分别约定'},{label:'持久边界',text:'只有连接内临时状态，断连就可能丢失未保存内容'}],takeaway:'HTTP 流结束与业务任务结束，是两个不同边界。'},
  {title:'S3：提交后拿句柄，结果与连接解耦',anchor:'持久通道',lead:'稳定任务标识支持稍后查询，保留与恢复仍需单独承诺。',points:[{label:'提交',text:'服务端持久任务与结果引用，返回可查询标识'},{label:'通知',text:'轮询、回调或订阅按能力组合，通知只是取结果提示'},{label:'取回',text:'查询必须有授权、保留期和失败后的明确状态'}],takeaway:'返回 Task ID 不自动证明持久性、事件重播或执行恢复。'},
  {title:'S4：持久通道保存消息与消费位置',anchor:'协议分工',lead:'消息补读可以恢复观察进度，业务续行还依赖任务状态。',animated:true,points:[{label:'通道契约',text:'逻辑命名、序号位置、结果保留和未确认重投'},{label:'幂等',text:'断连后从确认位置补读，重复消息按去重规则处理'},{label:'运维代价',text:'增加存储保留、排队延迟、死信与背压治理'}],takeaway:'只有完整事件溯源契约，事件日志才可作为业务重建权威。'},
 ]},
 {id:'ch12-protocol',title:'12.3 MCP 与 A2A 分工',scene:'llm-ch12-protocol',sourceUrl:source,steps:[
  {title:'MCP 会话收敛，状态责任上推应用显式句柄',anchor:'协作任务',lead:'协议无状态化，减少的是协议会话依赖，不是业务状态。',points:[{label:'版本变化',text:'从双端点到单端点，再到逐请求元数据与按需发现'},{label:'扩展边界',text:'Tasks 是可选扩展，订阅与核心工具调用分别验证'},{label:'重新请求',text:'新版核心不提供旧 SSE 续传，幂等与未知结果由应用处理'}],takeaway:'本章协议基线是 2026-07-28；实际能力必须绑定端点版本。'},
  {title:'A2A 用任务生命周期，表达持续的 Agent 交接',anchor:'协议组合',lead:'流式看过程，推送提醒变化，任务查询取得状态与产物。',points:[{label:'基本对象',text:'消息可直接返回；任务关联状态与产物'},{label:'等待状态',text:'执行中可需要输入或授权，连接不定义任务寿命'},{label:'取结果',text:'收到通知后按任务标识查询，不将回调当唯一结果保证'}],takeaway:'协议完成状态是互操作信息，业务最终验收仍需明确责任人。'},
  {title:'MCP 垂直调能力，A2A 水平交任务，可以一起用',anchor:'通道治理',lead:'两种协议管理不同关系，不能用有状态或无状态评优劣。',points:[{label:'能力关系',text:'工具、资源与提示访问，短调用也可用可选任务扩展'},{label:'协作关系',text:'Agent 之间交接目标、状态更新与产物引用'},{label:'组合方式',text:'编排者委派专业执行者，专业执行者再调工具'}],takeaway:'协议提供互操作，目录授权、持久化和恢复需要实现配套。'},
 ]},
 {id:'ch12-channel',title:'12.4 通道键与手脑分离',scene:'llm-ch12-channel',sourceUrl:source,steps:[
  {title:'语音会话：请求保序，响应送到用户当前连接',anchor:'用户通道',lead:'按会话命名逻辑通道，节点更换后重新订阅关联消息。',points:[{label:'请求侧',text:'会话标识作为分区键，约束会话内处理顺序'},{label:'响应侧',text:'按会话隔离，节点只订阅相关通道并动态增删'},{label:'恢复条件',text:'保留窗口和有效期内补读，任务状态仍独立保存'}],takeaway:'不承诺跨会话全局顺序，断开旧连接不应丢失逻辑会话。'},
  {title:'通道键取用户或用户乘模型，治理粒度随之改变',anchor:'手脑分离',lead:'让积压和暂停只影响对应业务单元，避免一个用户拖住所有人。',points:[{label:'网关节奏',text:'用户乘模型通道单独调速，入口固定窗口管硬上限'},{label:'资产中心',text:'用户通道传元数据和对象索引，不把大文件塞进消息'},{label:'验收',text:'检查活跃通道、积压、公平性与管理成本'}],takeaway:'共享队列也能实现隔离，但需要额外的分区或调度机制。'},
  {title:'手脑分离：任务不属于某台机器，机器只算当前一棒',anchor:'轻量通道',lead:'决策、交接、执行和事实各自持有不同责任。',animated:true,points:[{label:'脑与路',text:'决策推进状态，消息通道保序交接并承担背压'},{label:'手与底',text:'执行者按需计算，会话状态保留接单与结果事实'},{label:'恢复',text:'持久化等待后释放 Worker，事件返回再认领继续'}],takeaway:'执行端失联要核对接收、进度、结果、取消与未知状态。'},
  {title:'海量会话不必每个都建一套完整标准主题',anchor:'人机交互',lead:'逻辑通道复用物理存储，仍要维护必要索引和消费状态。',points:[{label:'失效模式',text:'标准主题元数据、全量广播或独立消费组都会放大成本'},{label:'轻量机制',text:'父主题共享存储，逻辑键和双向索引实现精准投递'},{label:'活跃调度',text:'就绪集合、公平排空、单通道挂起与空闲回收'}],takeaway:'压测持久性、保序、恢复和规模成本，不用产品名称代替验收。'},
 ]},
 {id:'ch12-human',title:'12.5 断连视图与选型',scene:'llm-ch12-human',sourceUrl:source,steps:[
  {title:'前端是任务观察窗口，不是任务权威状态',anchor:'人工等待',lead:'断连只影响可见性，重连用快照或保留范围内事件恢复视图。',points:[{label:'服务端',text:'任务独立存在，持有权威状态与持久结果'},{label:'界面',text:'AG-UI 等事件表达文本工具与状态同步，固定采用版本'},{label:'恢复方式',text:'当前视图可取快照，精确补读另约定事件标识与保留期'}],takeaway:'支持状态快照和人工输入，不等于能无缺口重播全部事件。'},
  {title:'运行中引导和阻塞审批，等待语义不同',anchor:'逐段选型',lead:'人工可能很久才回应，审批必须独立于前端连接持久化。',points:[{label:'实时引导',text:'会话活跃时的修正可走请求域流式通道'},{label:'持久等待',text:'审批存入收件箱，绑定任务、等待条件和授权范围'},{label:'继续执行',text:'服务端认证输入，核对当前等待再推进任务'}],takeaway:'通知丢失仍可查询待办；窗口关闭不能静默取消或批准操作。'},
  {title:'逐段加机制，只为已出现的时长和恢复要求付费',anchor:'回到导读',lead:'最低充分语义先满足当前约束，再按明确触发条件升级。',points:[{label:'短调用',text:'S1 起步，需要过程可见时加 S2'},{label:'长等待',text:'连接外继续与离线取回用 S3 任务句柄'},{label:'独立消费',text:'削峰、补读和通道治理需要时组合 S4'}],takeaway:'异步增加存储、延迟、幂等、保留和追踪成本，必须纳入选型。'},
 ]},
];

function Guide({select}:{select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 return <>
  <Heading title="关掉网页，任务消失；换台机器，结果又找不到？" sub="先问状态放在哪、谁能查询和怎样补读，再问该选哪个中间件"/>
  <DiagramZone x={45} y={105} w={710} h={90} title="四个不能继续默认成立的前提" hue="peach">
   <Tiny x={145} y={150} w={160} label="调用耗时始终有界？"/><Tiny x={315} y={150} w={160} label="会话依赖这条连接？"/>
   <Tiny x={485} y={150} w={160} label="等待不占额外资源？"/><Tiny x={655} y={150} w={160} label="物理端点永远不变？"/>
  </DiagramZone>
  <Card x={45} y={235} w={335} h={65} title="同样是异步，为什么断线后表现不同？" sub="两轴地图与六项可验证通信契约" hue="blue" onClick={jump('ch12-map')}/>
  <Card x={420} y={235} w={335} h={65} title="SSE 开着，就等于任务能后台跑吗？" sub="请求、流式、句柄与持久通道各解什么" hue="yellow" onClick={jump('ch12-semantics')}/>
  <Card x={45} y={330} w={335} h={65} title="MCP 无状态，A2A 有任务，是路线冲突？" sub="区分能力访问与持续任务交接" hue="lavender" onClick={jump('ch12-protocol')}/>
  <Card x={420} y={330} w={335} h={65} title="十万会话怎样不把队列元数据拖垮？" sub="通道键、手脑分离与轻量逻辑通道" hue="sage" onClick={jump('ch12-channel')}/>
  <Card x={200} y={425} w={400} h={55} title="手机断线后，怎样继续看进度并完成审批？" sub="观察视图、持久人工等待与最低充分选型" hue="peach" onClick={jump('ch12-human')}/>
 </>;
}

function Planes() {
 return <>
  <Heading title="四个通信面：先看双方是谁，再定通信责任" sub="分类描述关系，不要求四面采用同一种协议或交互档位"/>
  <Card x={310} y={205} w={180} h={80} title="Agent / Harness" sub="目标、上下文与任务控制" hue="lavender"/>
  <Card x={45} y={90} w={190} h={70} title="人机面：用户 / 前端" sub="过程可见 / 输入 / 打断" hue="peach"/>
  <Card x={565} y={90} w={190} h={70} title="能力面：工具 / 数据" sub="MCP 能力调用与访问" hue="blue"/>
  <Card x={45} y={350} w={190} h={70} title="协作面：其他 Agent" sub="A2A 任务交接与产物" hue="sage"/>
  <Card x={565} y={350} w={190} h={70} title="内构面：服务端组件" sub="内部 RPC / 队列 / 事件流" hue="yellow"/>
  <Arrow points={[[235,125],[270,125],[270,230],[310,230]]}/>
  <Arrow points={[[490,230],[530,230],[530,125],[565,125]]}/>
  <Arrow points={[[310,265],[270,265],[270,385],[235,385]]}/>
  <Arrow points={[[490,265],[530,265],[530,385],[565,385]]}/>
  <Caption y={465}>人机连接最不可靠、工具耗时差异大、协作需信任、内部通道需规模治理</Caption>
 </>;
}

function Matrix() {
 const rows=[['人机','表单问答','增量 Token','待办 / 任务列表','多端会话通道'],['能力','直接工具调用','请求内工具进度','可选 Tasks 扩展','额外通道契约'],['协作','简单 Message','任务过程流','A2A 任务查询','Agent 消息网格'],['内构','内部 RPC','组件流式转发','任务表与认领','会话事件通道']];
 return <>
  <Heading title="四个通信面 × 四档语义：按每一段链路组合" sub="列表示解耦能力，行表示通信关系；这不是必经升级路径"/>
  {['通信面','S1 请求返回','S2 请求域流','S3 任务句柄','S4 持久通道'].map((t,i)=><text key={t} x={[95,240,400,560,710][i]} y={125} textAnchor="middle" fontSize={14} fontWeight={700}>{t}</text>)}
  {rows.map((row,i)=><g key={row[0]}>
   <rect x={40} y={155+i*60} width={720} height={48} rx={10} fill={i%2?'#ecf2e5':'#f4eedf'} stroke="#9d9186"/>
   {row.map((t,j)=><text key={j} x={[95,240,400,560,710][j]} y={185+i*60} textAnchor="middle" fontSize={j?12:14} fontWeight={j?500:700}>{t}</text>)}
  </g>)}
  <Caption y={445}>独立任务句柄支持离线查询；独立消费位置支持保留范围内事件补读</Caption>
  <Caption y={478}>两个条件互不推出，消息补读也不能直接恢复业务执行</Caption>
 </>;
}

function Contract() {
 const items=[['标识','Task、Session、消息分别标识'],['顺序','按会话或任务保序，非全局有序'],['投递','声明重投与幂等去重键'],['续传','查询句柄与事件补读位置分开'],['生命周期','创建、保留、过期与回收条件'],['背压','积压、限流、重试与截止均有界']];
 return <>
  <Heading title="通信契约六问：发生故障时，仍知道下一步怎么做" sub="消息日志、消费位置、执行检查点和业务状态可关联，但不能互相冒充"/>
  {items.map(([title,sub],i)=><g key={title}>
   <StepBadge x={85+(i%2)*390} y={140+Math.floor(i/2)*110} num={i+1}/>
   <Card x={110+(i%2)*390} y={110+Math.floor(i/2)*110} w={245} h={70} title={title} sub={sub} hue={i%2?'blue':'yellow'}/>
  </g>)}
  <Caption y={465}>把标识绑定成消息线程，会限制后台任务、多人协作与跨渠道续接</Caption>
 </>;
}

function RequestResponse() {
 return <>
  <Heading title="S1：短且可控的调用，用直接返回减少额外机制" sub="同步的简单性来自清楚的范围，不来自“绝不会重复执行”的假设"/>
  <Card x={55} y={145} w={170} h={70} title="调用方" sub="输入 + 幂等键 + 截止时间" hue="lavender"/>
  <Card x={575} y={145} w={170} h={70} title="可达服务端" sub="时长有界 / 返回值或错误" hue="blue"/>
  <Arrow points={[[225,165],[575,165]]} label="请求"/>
  <Arrow points={[[575,200],[225,200]]} label="当前请求取结果"/>
  <DiagramZone x={55} y={310} w={690} h={110} title="结果未知：不能把超时当成尚未执行" hue="peach">
   <Card x={75} y={345} w={280} h={50} title="按幂等键查询已发生的业务操作" hue="yellow"/>
   <Card x={445} y={345} w={280} h={50} title="仅按明确契约决定重试或终止" hue="sage"/>
   <Arrow points={[[355,370],[445,370]]}/>
  </DiagramZone>
  <Caption y={470}>跨进程仍需追踪；异步 I/O 可省线程，但连接、内存与等待费用仍存在</Caption>
 </>;
}

function Stream() {
 return <>
  <Heading title="S2：一个请求内看过程，连接本身不保证留住任务" sub="Token 与工具事件可逐步到达，但后台执行、持久查询和事件续传要分别声明"/>
  <DiagramZone x={45} y={110} w={710} h={180} title="当前请求域" hue="blue">
   <Card x={70} y={165} w={170} h={65} title="前端连接" sub="此刻接收增量变化" hue="peach"/>
   <Card x={560} y={165} w={170} h={65} title="生成 / 执行服务" sub="逐步写入当前响应流" hue="lavender"/>
   <Arrow points={[[560,197],[240,197]]} label="文本 / 工具进度 / 状态事件"/>
  </DiagramZone>
  <Tiny x={400} y={335} w={260} label="断连：下面三项都不能靠 SSE 推断"/>
  <Card x={45} y={395} w={210} h={60} title="执行继续还是取消？" hue="yellow"/>
  <Card x={295} y={395} w={210} h={60} title="结果是否仍可查询？" hue="sage"/>
  <Card x={545} y={395} w={210} h={60} title="错过事件能否补齐？" hue="blue"/>
  <Caption y={488}>只有流内临时状态时，断连或进程退出可能丢失未持久化内容</Caption>
 </>;
}

function Handle() {
 return <>
  <Heading title="S3：先返回句柄，稍后凭可信标识取回结果" sub="首次请求结束，任务仍可独立存在；保存多久、谁能读以及怎样恢复另有约定"/>
  <Card x={45} y={130} w={160} h={65} title="客户端提交" sub="请求 + 授权身份" hue="peach"/>
  <Card x={320} y={130} w={160} h={65} title="持久任务服务" sub="Task ID + 状态 + 结果引用" hue="blue"/>
  <Card x={595} y={130} w={160} h={65} title="执行系统" sub="独立调度与任务恢复" hue="lavender"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <Card x={45} y={335} w={160} h={65} title="离线后重新接入" sub="凭 Task ID 再认证查询" hue="peach"/>
  <Card x={320} y={335} w={160} h={65} title="读状态与结果" sub="可轮询或通知后拉取" hue="sage"/>
  <Card x={595} y={335} w={160} h={65} title="保存执行结果" sub="按约定保留与授权访问" hue="yellow"/>
  <Arrow points={[[675,195],[675,335]]}/><Arrow points={[[595,367],[480,367]]}/><Arrow points={[[205,367],[320,367]]}/>
  <Caption y={465}>通知可能丢失，查询仍需可靠；Task ID 本身不自动保证事件重播</Caption>
 </>;
}

function Durable({paused}:{paused:boolean}) {
 return <>
  <Heading title="S4：消息独立保留，消费者按确认位置继续" sub="重投和重播会产生重复，业务状态与外部副作用依旧需要幂等规则"/>
  <Card x={45} y={140} w={160} h={65} title="生产者" sub="按逻辑通道发送" hue="lavender"/>
  <DiagramZone x={280} y={110} w={240} h={240} title="通道 session-42" hue="yellow">
   <Tiny x={400} y={165} w={190} label="保留消息：101 / 102 / 103"/>
   <Card x={305} y={245} w={190} h={65} title="消费位置：已确认 101" sub="断线后从保留范围补读" hue="yellow"/>
  </DiagramZone>
  <Card x={595} y={140} w={160} h={65} title="新消费者实例" sub="补读 102、103 并去重" hue="blue"/>
  <Arrow points={[[205,172],[280,172]]}/><Arrow points={[[520,172],[595,172]]} animated paused={paused}/>
  <Arrow points={[[675,205],[675,277],[495,277]]} label="处理后确认"/>
  <Tiny x={400} y={410} w={550} label="未确认按契约重投；越过保留窗口或位置丢失会出现缺口"/>
  <Caption y={470}>重播消息不会自动恢复进程，也不能撤回或去重外部已完成操作</Caption>
 </>;
}

function McpEvolution() {
 const rows=[['2024-11-05','stdio / HTTP + SSE 双端点','管理常驻推送连接'],['2025-03-26','Streamable HTTP 单端点','会话头、可选事件重放'],['2025-11-25','保留会话，实验性 Tasks','长任务机制开始独立'],['2026-07-28','逐请求元数据 + 按需发现','核心无会话，Tasks 可选扩展']];
 return <>
  <Heading title="MCP 演进：协议会话减少，业务状态需要更明确" sub="本章按通信语义比较版本，不把新版无状态核心解释为应用没有状态"/>
  {rows.map(([date,form,state],i)=><g key={date}>
   <StepBadge x={70} y={145+i*70} num={i+1}/>
   <rect x={100} y={115+i*70} width={650} height={55} rx={10} fill={i===3?'#e7efd9':'#f2ecdf'} stroke="#9c8f80"/>
   <text x={175} y={149+i*70} textAnchor="middle" fontSize={13} fontWeight={700}>{date}</text>
   <text x={405} y={149+i*70} textAnchor="middle" fontSize={13}>{form}</text>
   <text x={655} y={149+i*70} textAnchor="middle" fontSize={12}>{state}</text>
  </g>)}
  <Caption y={440}>反向输入改用多轮往返；变更通知仍可能使用显式订阅的持续连接</Caption>
  <Caption y={475}>新版核心移除旧 SSE 续传：重新请求的幂等、任务保留与未知结果由应用负责</Caption>
 </>;
}

function A2a() {
 return <>
  <Heading title="A2A：Task 持有生命周期，流式和通知各司其职" sub="简单交互可以直接返回 Message；持续工作才需要可查询的 Task 与 Artifact"/>
  <DiagramZone x={45} y={110} w={710} h={105} title="任务生命周期示意 · 保留期与查询权限由服务端契约决定" hue="sage">
   <Tiny x={140} y={165} w={130} label="已提交 / 执行中"/>
   <Tiny x={400} y={165} w={210} label="需要输入 / 需要授权"/>
   <Tiny x={660} y={165} w={150} label="完成 / 失败 / 取消"/>
   <Arrow points={[[205,165],[295,165]]}/><Arrow points={[[505,165],[585,165]]}/>
  </DiagramZone>
  <Card x={55} y={315} w={200} h={80} title="请求内流式" sub="当前连接中的过程可见" hue="blue"/>
  <Card x={300} y={315} w={200} h={80} title="推送通知" sub="提醒任务变化，触发拉取" hue="yellow"/>
  <Card x={545} y={315} w={200} h={80} title="Task 查询" sub="取完整状态和可访问产物" hue="sage"/>
  <Arrow points={[[500,355],[545,355]]}/>
  <Caption y={460}>通知不是唯一送达保证；流完不代表任务结束，任务完成也不等于业务验收</Caption>
 </>;
}

function Composition() {
 return <>
  <Heading title="能力调用与任务交接，允许同时出现在一个系统里" sub="MCP 更偏垂直访问能力，A2A 更偏水平委派工作，两者可以组合"/>
  <Card x={55} y={155} w={180} h={75} title="编排 Agent" sub="交接目标与产物约束" hue="lavender"/>
  <Card x={565} y={155} w={180} h={75} title="专业 Agent" sub="持续处理被委派任务" hue="sage"/>
  <Arrow points={[[235,192],[565,192]]} label="A2A：Task / Message / Artifact"/>
  <Card x={565} y={345} w={180} h={75} title="工具与数据" sub="查询 / 计算 / 受控操作" hue="blue"/>
  <Arrow points={[[655,230],[655,345]]} label="MCP：能力调用"/>
  <DiagramZone x={55} y={315} w={390} h={105} title="仍需平台补齐的责任" hue="paper">
   <Caption x={250} y={357}>身份授权 / 目录 / 持久化 / 查询保留期</Caption>
   <Caption x={250} y={395}>未知结果 / 幂等 / 业务验收与成果接受</Caption>
  </DiagramZone>
  <Caption y={470}>不要按协议“有状态 / 无状态”给整个应用选路线，应按通信关系做判断</Caption>
 </>;
}

function Voice() {
 return <>
  <Heading title="语音会话：请求按会话保序，响应按当前订阅精准投递" sub="示意公开案例的通信机制，不把单组压测推成所有实现的性能上限"/>
  <Card x={45} y={130} w={160} h={65} title="用户语音切片" sub="session_id = S42" hue="peach"/>
  <Card x={320} y={130} w={160} h={65} title="请求分区顺序主题" sub="分区键 = Session" hue="yellow"/>
  <Card x={595} y={130} w={160} h={65} title="模型 / ASR / TTS" sub="异步处理与结果生成" hue="lavender"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <Card x={595} y={335} w={160} h={65} title="响应通道 S42" sub="逻辑会话隔离与保留" hue="blue"/>
  <Card x={320} y={335} w={160} h={65} title="当前网关节点订阅" sub="断连删订阅，重连续订" hue="sage"/>
  <Card x={45} y={335} w={160} h={65} title="用户当前连接" sub="节点换了，仍看同一会话" hue="peach"/>
  <Arrow points={[[675,195],[675,335]]}/><Arrow points={[[595,367],[480,367]]}/><Arrow points={[[320,367],[205,367]]}/>
  <Caption y={465}>会话内顺序不代表全局有序；补读受通道保留期与任务有效期约束</Caption>
 </>;
}

function UserChannel() {
 return <>
  <Heading title="通道以什么命名，就以什么业务粒度治理" sub="用户 A 的积压或暂停，不应让用户 B 的消费一起停住"/>
  <DiagramZone x={45} y={110} w={335} h={290} title="网关限流：用户 × 模型" hue="blue">
   <Card x={65} y={150} w={295} h={60} title="入口固定窗口：粗粒度硬上限" sub="请求进入独立逻辑限流通道" hue="blue"/>
   <Tiny x={150} y={275} w={130} label="A × 模型甲"/><Tiny x={295} y={275} w={110} label="B × 模型甲"/>
   <Caption x={210} y={345}>消费侧单通道挂起并到期恢复</Caption>
   <Caption x={210} y={380}>节奏控制离开进程内等待队列</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={110} w={330} h={290} title="资产中心：用户" hue="sage">
   <Card x={445} y={150} w={290} h={60} title="消息只带元数据 + 对象存储索引" sub="白名单 / 内容安全 / 持久化" hue="sage"/>
   <Tiny x={520} y={275} w={125} label="用户 A 通道"/><Tiny x={670} y={275} w={125} label="用户 B 通道"/>
   <Caption x={590} y={345}>大图片与视频不随消息反复传输</Caption>
   <Caption x={590} y={380}>通配订阅，临时通道按期回收</Caption>
  </DiagramZone>
  <Caption y={465}>验证活跃通道数、每通道积压、公平性与管理成本，不能仅凭队列名称判断</Caption>
 </>;
}

function BrainHands({paused}:{paused:boolean}) {
 return <>
  <Heading title="脑决定下一步，手完成当前一棒，事实留在外部" sub="Qoder Cloud Agent 案例：会话常驻、计算流动、状态可续"/>
  <Card x={45} y={130} w={175} h={75} title="脑：决策与状态推进" sub="任务目标 / 插话 / 多 Agent" hue="lavender"/>
  <Card x={315} y={130} w={175} h={75} title="路：Session 消息通道" sub="指令 / 事件 / 异步工作项" hue="yellow"/>
  <Card x={585} y={130} w={170} h={75} title="手：Sandbox Worker" sub="认领任务 / 按需计算" hue="blue"/>
  <Arrow points={[[220,167],[315,167]]}/><Arrow points={[[490,167],[585,167]]}/>
  <Card x={235} y={335} w={330} h={75} title="底：Session State 持久化事实" sub="接单 / 继续点 / 结果 / 等待条件" hue="sage"/>
  <Arrow points={[[670,205],[670,372],[565,372]]}/>
  <Arrow points={[[235,372],[132,372],[132,205]]} label="事件后重新接棒" animated paused={paused}/>
  <Caption y={455}>先保存必要工作区与操作事实，才能释放 Worker 或换实例</Caption>
  <Caption y={484}>指令削峰、结果保序与工作项弹性消费，可采用不同投递和顺序要求</Caption>
 </>;
}

function Lightweight() {
 return <>
  <Heading title="海量逻辑会话，共享物理存储而不复制完整主题资源" sub="以 LiteTopic 类机制为例，其他共享分区与索引实现也可满足相同契约"/>
  <Tiny x={145} y={130} w={165} label="Session A 逻辑通道"/><Tiny x={400} y={130} w={165} label="Session B 逻辑通道"/><Tiny x={655} y={130} w={165} label="Session C 逻辑通道"/>
  <DiagramZone x={45} y={240} w={710} h={165} title="少量父主题 · 共享物理消息存储" hue="yellow">
   <Card x={65} y={285} w={200} h={65} title="轻量键 + 双向索引" sub="客户端 ↔ 通道，精准投递" hue="blue"/>
   <Card x={300} y={285} w={200} h={65} title="就绪集合公平排空" sub="按活跃而非全订阅数调度" hue="sage"/>
   <Card x={535} y={285} w={200} h={65} title="消费位置 + 生命周期" sub="单通道暂停 / 空闲回收" hue="peach"/>
  </DiagramZone>
  <Arrow points={[[145,143],[145,200],[30,200],[30,270],[165,270],[165,285]]}/><Arrow points={[[400,143],[400,240]]}/><Arrow points={[[655,143],[655,240]]}/>
  <Caption y={450}>反例：每会话完整主题、全量广播过滤、每实例独立消费组都会增加不同成本</Caption>
  <Caption y={480}>逻辑轻量化不能省掉持久性、隔离、确认、保序与恢复的验收</Caption>
 </>;
}

function Frontend() {
 return <>
  <Heading title="服务端任务是真相，多个客户端只是观察窗口" sub="AG-UI 事件表达界面交互，持久化与断连恢复仍由服务端契约补齐"/>
  <DiagramZone x={45} y={110} w={710} h={120} title="服务端 · 独立于连接的 Task / 状态 / 结果" hue="sage">
   <Card x={70} y={150} w={280} h={55} title="当前状态快照" sub="用于重建此刻的界面视图" hue="sage"/>
   <Card x={450} y={150} w={280} h={55} title="保留事件与续传位置" sub="需要精确补读时另行约定" hue="yellow"/>
  </DiagramZone>
  <Card x={65} y={350} w={190} h={65} title="桌面窗口" sub="断开不定义任务终止" hue="blue"/>
  <Card x={305} y={350} w={190} h={65} title="手机重连" sub="重新认证并绑定 Task" hue="peach"/>
  <Card x={545} y={350} w={190} h={65} title="另一台浏览器" sub="共享视图，非共享权威" hue="lavender"/>
  <Arrow points={[[160,230],[160,350]]}/><Arrow points={[[400,230],[400,350]]}/><Arrow points={[[640,230],[640,350]]}/>
  <Caption y={465}>恢复当前视图可以只取快照；无缺口事件重播还需标识、保留窗口和去重</Caption>
 </>;
}

function HumanWait() {
 return <>
  <Heading title="活跃会话的引导，与可能隔天才来的审批不同" sub="前者依赖此刻交互，后者必须有持久等待条件和可查询收件箱"/>
  <DiagramZone x={40} y={115} w={340} h={290} title="实时引导 · 请求域流式可用" hue="blue">
   <Card x={65} y={165} w={290} h={65} title="用户运行中修改方向" sub="当前任务活跃时接收修正" hue="peach"/>
   <Card x={65} y={300} w={290} h={60} title="Harness 判断如何调整下一步" sub="以目标和当前状态为依据" hue="lavender"/>
   <Arrow points={[[210,230],[210,300]]}/>
  </DiagramZone>
  <DiagramZone x={420} y={115} w={340} h={290} title="阻塞审批 · 持久状态" hue="yellow">
   <Card x={445} y={165} w={290} h={65} title="保存 Task + 等待条件 + 审批范围" sub="客户端离线后仍可查询待办" hue="yellow"/>
   <Card x={445} y={300} w={290} h={60} title="认证输入，核对当前等待再续行" sub="超时 / 撤销 / 重复输入分别处理" hue="sage"/>
   <Arrow points={[[590,230],[590,300]]}/>
  </DiagramZone>
  <Caption y={465}>窗口关闭不能静默批准或取消业务操作；通知可丢，待办和任务状态不能凭空消失</Caption>
 </>;
}

function Selection() {
 return <>
  <Heading title="从每一段实际需求出发，选最低充分通信语义" sub="不是把整个系统统一改成消息驱动，而是在需要解耦的位置增加机制"/>
  <Card x={45} y={130} w={160} h={65} title="短且可控" sub="S1 请求返回" hue="blue"/>
  <Card x={320} y={130} w={160} h={65} title="还要过程可见" sub="叠加 S2 流式" hue="lavender"/>
  <Arrow points={[[205,162],[320,162]]}/>
  <Card x={595} y={130} w={160} h={65} title="离线后继续与取回" sub="S3 任务句柄" hue="sage"/>
  <Arrow points={[[480,162],[595,162]]}/>
  <Card x={315} y={335} w={440} h={70} title="需要补读、削峰、扇出或独立消费治理" sub="组合 S4 持久通道；确认保留、顺序与重投契约" hue="yellow"/>
  <Arrow points={[[675,195],[675,335]]}/>
  <DiagramZone x={45} y={305} w={220} h={120} title="新增机制也有账单" hue="peach">
   <Caption x={155} y={350}>排队与持久化延迟</Caption>
   <Caption x={155} y={385}>幂等 / 保留 / 追踪 / 死信</Caption>
  </DiagramZone>
  <text x="400" y="475" textAnchor="middle" fontSize="11.5" fill="#776981">按时长、断连要求、端点能力与运维成本逐段判断</text>
 </>;
}

export const pages:IllustrationPages={
 'llm-ch12-guide':[{label:'第12章连接实例变化的通信工程追问导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch12-map':[
  {label:'人机能力协作内构四通信面和双方职责',render:()=> <Planes/>},
  {label:'四通信面与请求流式句柄持久通道的两轴选型矩阵',render:()=> <Matrix/>},
  {label:'标识顺序投递续传生命周期背压六项通信契约',render:()=> <Contract/>},
 ],
 'llm-ch12-semantics':[
  {label:'S1直接请求返回和写操作超时未知结果的核对路径',render:()=> <RequestResponse/>},
  {label:'S2请求域流式及断连后执行查询补读三个独立问题',render:()=> <Stream/>},
  {label:'S3提交句柄独立执行及离线后认证查询结果',render:()=> <Handle/>},
  {label:'S4持久通道序号位置重投去重处理确认闭环',render:p=> <Durable paused={p}/>},
 ],
 'llm-ch12-protocol':[
  {label:'MCP四代传输与无状态核心应用状态任务扩展分界',render:()=> <McpEvolution/>},
  {label:'A2A任务生命周期与流式推送查询三种机制分工',render:()=> <A2a/>},
  {label:'编排Agent用A2A委派专业Agent再用MCP访问工具的组合',render:()=> <Composition/>},
 ],
 'llm-ch12-channel':[
  {label:'语音会话请求分区保序与响应逻辑通道精准订阅',render:()=> <Voice/>},
  {label:'用户乘模型限流通道及资产中心用户元数据通道治理粒度',render:()=> <UserChannel/>},
  {label:'Qoder脑路手底决策消息执行持久事实的手脑分离闭环',render:p=> <BrainHands paused={p}/>},
  {label:'海量逻辑通道复用父主题物理存储与索引活跃调度机制',render:()=> <Lightweight/>},
 ],
 'llm-ch12-human':[
  {label:'服务端独立任务与多端观察视图快照和事件续传边界',render:()=> <Frontend/>},
  {label:'实时引导和持久审批收件箱两类人工等待语义',render:()=> <HumanWait/>},
  {label:'短调用过程可见长等待与消费治理的最低充分选型路径',render:()=> <Selection/>},
 ],
};
