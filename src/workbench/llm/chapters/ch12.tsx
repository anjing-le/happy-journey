import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-12.html';
const guide='https://aliyun.github.io/ai-agent-handbook/run/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
 {id:'ch12-guide',title:'本章导读',scene:'llm-ch12-guide',isOverview:true,sourceUrl:guide,steps:[
  {title:'前端断线、Worker 换了，任务结果还能找回来吗？',anchor:'两轴地图',lead:'让业务标识、必要状态和结果获取独立于当前连接。',points:[{label:'两个坐标',text:'谁与谁通信，决定契约；怎样解耦，决定失效方式'},{label:'三类状态',text:'任务事实、执行检查点、消息消费位置分别负责'},{label:'逐段选型',text:'按时长、断连要求与恢复责任选择最低充分语义'}],takeaway:'流式、异步编程和后台任务不是同一回事。'},
 ]},
 {id:'ch12-map',title:'12.1 两轴与通信契约',scene:'llm-ch12-map',sourceUrl:source,steps:[
  {title:'四个通信面，先辨认通信双方的责任',anchor:'交互地图',lead:'协议只覆盖部分契约，持久化、授权和恢复仍需实现。',points:[{label:'人机与能力',text:'用户看进度并输入，Agent 向工具和数据请求能力'},{label:'协作与内构',text:'Agent 交接任务，内部组件交换指令和结果'},{label:'责任边界',text:'通信传对象引用，不代替状态存储与任务验收'}],takeaway:'先按通信双方确定责任，再分别补齐状态、授权与恢复契约。'},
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
  {title:'MCP 会话收敛，状态责任上推应用显式句柄',anchor:'协作任务',lead:'协议无状态化，减少的是协议会话依赖，不是业务状态。',points:[{label:'版本变化',text:'从双端点到单端点，再到逐请求元数据与按需发现'},{label:'扩展边界',text:'Tasks 是可选扩展，订阅与核心工具调用分别验证'},{label:'重新请求',text:'新版核心不提供旧 SSE 续传，幂等与未知结果由应用处理'}],takeaway:'锁定端点协议与扩展版本，断流后按原操作身份处理幂等和结果查询。'},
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
  return <>
    <Heading title="关掉网页后，结果去哪查？换个节点后，消息从哪接？" sub="先检查标识、状态和恢复要求，再选择每一段的通信机制"/>
    <ArtifactWindow x={48} y={109} w={704} h={100} title="不能继续默认成立的条件" hue="peach">
      <SlotTape x={70} y={159} cellH={32} cells={[{text:'耗时有界？',w:165,hue:'yellow'},{text:'会话绑连接？',w:165,hue:'peach'},{text:'等待没成本？',w:165,hue:'blue'},{text:'端点不变？',w:165,hue:'lavender'}]}/>

    </ArtifactWindow>
    <Card x={48} y={246} w={325} h={63} title="同样叫异步，断线后为什么不一样？" sub="通信双方、四档语义与六项契约" hue="blue" onClick={()=>select?.('ch12-map')}/>
    <Card x={425} y={246} w={325} h={63} title="SSE 开着，就代表任务可以后台跑？" sub="直接返回、流、句柄与持久通道" hue="yellow" onClick={()=>select?.('ch12-semantics')}/>
    <Card x={48} y={333} w={325} h={63} title="MCP 无状态，A2A 有任务，是冲突？" sub="能力调用与持续交接的不同责任" hue="lavender" onClick={()=>select?.('ch12-protocol')}/>
    <Card x={425} y={333} w={325} h={63} title="会话多了，怎样不压垮消息系统？" sub="按业务键治理、手脑分离、逻辑通道" hue="sage" onClick={()=>select?.('ch12-channel')}/>
    <Card x={176} y={420} w={448} h={54} title="手机断线之后，怎样继续看进度和处理审批？" sub="观察窗口、持久待办与最低充分选型" hue="peach" onClick={()=>select?.('ch12-human')}/>
  </>;
}
function Planes() {
  return <>
    <Heading title="同一个 Agent 的四种通信关系，面对不同失效点" sub="分类用于分析双方责任，各条链路可以采用不同协议和交互语义"/>
    <ArtifactWindow x={48} y={112} w={325} h={134} title="人机 / 用户或前端 ↔ Agent" hue="peach">
      <SlotTape x={70} y={164} cellH={34} cells={[{text:'增量文本 / 状态',w:140},{text:'引导 / 人工批准',w:140,hue:'peach'}]}/>
    <Caption x={210} y={226}>需要最高可见性，连接却最容易断</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={134} title="能力 / Agent ↔ 工具与数据" hue="blue">
      <SlotTape x={447} y={164} cellH={34} cells={[{text:'MCP 工具调用',w:140,hue:'blue'},{text:'资源 / 提示',w:140}]}/>
    <Caption x={587} y={226}>同一接口体系遇到毫秒与分钟级调用</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={312} w={325} h={134} title="协作 / Agent ↔ Agent" hue="sage">
      <SlotTape x={70} y={364} cellH={34} cells={[{text:'任务交接',w:140,hue:'sage'},{text:'反馈 / 产物',w:140}]}/>
    <Caption x={210} y={426}>耗时长，还要跨框架与组织建立信任</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={312} w={325} h={134} title="内构 / 服务端组件之间" hue="yellow">
      <SlotTape x={447} y={364} cellH={34} cells={[{text:'指令 / 执行事件',w:140,hue:'yellow'},{text:'路由 / 背压',w:140}]}/>
    <Caption x={587} y={426}>海量临时会话带来元数据和隔离成本</Caption>
    </ArtifactWindow>
    <Caption y={478}>协议接通后，持久化、身份、授权和恢复仍需有明确实现</Caption>
  </>;
}
function Matrix() {
  return <>
    <Heading title="横看关系，纵看解耦：不是所有链路都需要最高档" sub="S1 / S2 依赖当前请求，S3 / S4 分别外置任务和消费位置"/>
    <ArtifactWindow x={48} y={112} w={704} h={306} title="四面 × 四档 / 可组合的通信选择" hue="yellow">
      <SlotTape x={70} y={163} cellH={35} cells={[{text:'关系',w:80,hue:'yellow'},{text:'S1 请求返回',w:145,hue:'blue'},{text:'S2 请求流',w:145,hue:'lavender'},{text:'S3 任务句柄',w:145,hue:'sage'},{text:'S4 持久通道',w:145,hue:'peach'}]}/>
      <SlotTape x={70} y={214} cellH={35} cells={[{text:'人机',w:80,hue:'peach'},{text:'表单问答',w:145},{text:'Token 流',w:145},{text:'待办 / 任务',w:145},{text:'多端会话',w:145}]}/>
      <SlotTape x={70} y={265} cellH={35} cells={[{text:'能力',w:80,hue:'blue'},{text:'短工具调用',w:145},{text:'工具当前进度',w:145},{text:'可选 Tasks',w:145},{text:'另配通道',w:145}]}/>
      <SlotTape x={70} y={316} cellH={35} cells={[{text:'协作',w:80,hue:'sage'},{text:'简单 Message',w:145},{text:'任务流更新',w:145},{text:'任务查询推送',w:145},{text:'消息网格',w:145}]}/>
      <SlotTape x={70} y={367} cellH={30} cells={[{text:'内构',w:80,hue:'yellow'},{text:'内部 RPC',w:145},{text:'组件流转',w:145},{text:'任务表认领',w:145},{text:'会话事件流',w:145}]}/>

    </ArtifactWindow>
    <Caption y={451}>句柄支持离线查结果，消费位置支持保留范围内补读，两项要分别验证</Caption>
    <Caption y={478}>非阻塞编程省线程，流式增加可见性，任务异步拆开执行与请求寿命</Caption>
  </>;
}
function Contract() {
  return <>
    <Heading title="断线时还能继续的契约，要把六个问题说完整" sub="同一语音会话可要求内部保序，不必要求所有用户全局保序"/>
    <ArtifactWindow x={48} y={112} w={704} h={307} title="一次会话通道 / 生产通信契约" hue="blue">
      <SlotTape x={70} y={164} cellH={34} cells={[{text:'标识',w:92,hue:'blue'},{text:'session-s1 / task-t7 / message-m4 各自保留',w:568}]}/>
      <SlotTape x={70} y={211} cellH={34} cells={[{text:'顺序 / 投递',w:92,hue:'yellow'},{text:'会话内序号；至少一次时用消息键去重',w:568}]}/>
      <SlotTape x={70} y={258} cellH={34} cells={[{text:'续传点',w:92,hue:'sage'},{text:'通道 + 已确认序号；任务查询另有句柄',w:568}]}/>
      <SlotTape x={70} y={305} cellH={34} cells={[{text:'生命周期',w:92,hue:'lavender'},{text:'创建、保留、过期与销毁，覆盖恢复窗口',w:568}]}/>
      <SlotTape x={70} y={352} cellH={34} cells={[{text:'背压',w:92,hue:'peach'},{text:'限流、积压水位、重试和截止时间都有边界',w:568}]}/>

    </ArtifactWindow>
    <Caption y={451}>回收前检查活跃任务、未确认消息和恢复所需数据；不以连接关闭作为销毁条件</Caption>
    <Caption y={478}>业务状态、执行检查点、消息日志和消费位置可以关联，但不能互相冒充</Caption>
  </>;
}
function RequestResponse() {
  return <>
    <Heading title="短查询直接返回，仍需说明超时后的操作事实" sub="同步让控制路径简单，不自动消除跨进程重试和结果不明"/>
    <ArtifactWindow x={48} y={112} w={210} h={128} title="调用方" hue="blue">
      <Caption x={153} y={171}>输入 / 幂等键 / 截止时间</Caption>
      <Caption x={153} y={217}>等待一次返回</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={112} w={210} h={128} title="服务端" hue="sage">
      <Caption x={645} y={171}>时长可控的单次能力</Caption>
      <Caption x={645} y={217}>返回结果或明确错误</Caption>
    </ArtifactWindow>
    <Arrow points={[[258,161],[540,161]]} label="请求"/>
    <Arrow points={[[540,213],[258,213]]} label="返回值 / 错误"/>
    <ArtifactWindow x={48} y={318} w={704} h={124} title="若写操作已发生但响应没回来" hue="peach">
      <SlotTape x={70} y={369} cells={[{text:'超时：结果未知',w:220,hue:'peach'},{text:'按原键查实际状态',w:220,hue:'yellow'},{text:'再决定重试或处理',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <Caption y={478}>短链路不必强加队列；跨进程仍需追踪，非阻塞 I/O 也要核算连接与内存</Caption>
  </>;
}
function Stream() {
  return <>
    <Heading title="当前流里收到 Token，与离线后取回任务，是两件事" sub="S2 按请求逐步返回事件，断连之后的行为要由端点契约说明"/>
    <ArtifactWindow x={48} y={112} w={704} h={150} title="一次请求的响应体 / SSE" hue="lavender">
      <SlotTape x={70} y={166} cells={[{text:'文本片段',w:165,hue:'lavender'},{text:'工具开始',w:165,hue:'yellow'},{text:'工具进度',w:165,hue:'blue'},{text:'连接中断',w:165,hue:'peach'}]}/>
      <Caption y={240}>如果内容只在当前流和内存里，断连就可能形成永久缺口</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={335} w={704} h={103} title="额外核对，不能从 SSE 三个字推导" hue="yellow">
      <SlotTape x={70} y={386} cellH={32} cells={[{text:'后台是否继续？',w:220,hue:'peach'},{text:'结果按什么 ID 查？',w:220,hue:'sage'},{text:'丢的事件能否补？',w:220,hue:'blue'}]}/>

    </ArtifactWindow>
    <Caption y={478}>流结束与业务结束分开；流可以订阅持久任务，也可以只是一次临时调用</Caption>
  </>;
}
function Handle() {
  return <>
    <Heading title="先收下稳定句柄，之后从另一个连接查回结果" sub="S3 要明确任务和结果保存多久，以及调用方有什么查询权限"/>
    <ArtifactWindow x={48} y={112} w={325} h={118} title="提交连接 A" hue="blue">
      <SlotTape x={70} y={164} cellH={34} cells={[{text:'提交工作',w:140},{text:'返回 Task ID',w:140,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={118} title="持久任务入口" hue="yellow">
      <SlotTape x={447} y={164} cellH={34} cells={[{text:'任务当前状态',w:140,hue:'yellow'},{text:'结果引用',w:140,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={318} w={325} h={118} title="查询连接 B / 稍后重新进入" hue="sage">
      <SlotTape x={70} y={370} cellH={34} cells={[{text:'原 Task ID + 身份',w:140,hue:'blue'},{text:'取回当前结果',w:140,hue:'sage'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={318} w={325} h={118} title="通知 / 可按能力组合" hue="paper">
      <Caption x={587} y={379}>轮询、回调或订阅提醒状态变化</Caption>
      <Caption x={587} y={415}>丢通知后仍可查询任务</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,171],[425,171]]}/>
    <Arrow points={[[210,318],[210,277],[587,277],[587,234]]}/>
    <Caption y={478}>任务 ID 不自动提供事件重播或故障恢复；这些保证分别定义和验证</Caption>
  </>;
}
function Durable({paused}:{paused:boolean}) {
  return <>
    <Heading title="S4 保留消息与消费位置，重连补读要处理重复" sub="逻辑通道与执行进程解耦，消息续传不直接等于业务任务续跑"/>
    <ArtifactWindow x={48} y={112} w={704} h={128} title="通道 session-s1 / 保留窗口内" hue="yellow">
      <SlotTape x={70} y={165} cells={[{text:'序号 101 已确认',w:220,hue:'sage'},{text:'102 未确认',w:220,hue:'yellow'},{text:'103 新消息',w:220,hue:'blue'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={319} w={325} h={119} title="断线后消费端" hue="blue">
      <Caption x={210} y={377}>从已确认 101 补读 102、103</Caption>
      <Caption x={210} y={416}>消息去重键避免重复更新</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={319} w={325} h={119} title="处理完成再确认" hue="sage">
      <Caption x={587} y={377}>消费游标推进到 103</Caption>
      <Caption x={587} y={416}>未确认则按契约再次投递</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,244],[210,319]]} animated paused={paused}/>
    <Arrow points={[[373,377],[425,377]]}/>
    <Arrow points={[[587,319],[587,244]]} animated paused={paused}/>
    <Caption y={478}>日志要成为业务权威，另需完整事件、顺序、版本和重建契约</Caption>
  </>;
}
function McpEvolution() {
  return <>
    <Heading title="MCP 减少协议会话，任务状态改用显式句柄管理" sub="协议无状态不等于业务无状态；核心与可选 Tasks 分别协商"/>
    <ArtifactWindow x={48} y={112} w={704} h={250} title="传输演进 / 状态责任变化" hue="blue">
      <SlotTape x={70} y={165} cellH={35} cells={[{text:'2024-11-05',w:140,hue:'blue'},{text:'stdio / HTTP 双端点，常驻推送',w:520}]}/>
      <SlotTape x={70} y={218} cellH={35} cells={[{text:'2025-03-26',w:140,hue:'lavender'},{text:'Streamable HTTP 单端点，保留协议会话',w:520}]}/>
      <SlotTape x={70} y={271} cellH={35} cells={[{text:'2025-11-25',w:140,hue:'yellow'},{text:'保留会话；加入实验性 Tasks',w:520}]}/>
      <SlotTape x={70} y={324} cellH={25} cells={[{text:'2026-07-28',w:140,hue:'sage'},{text:'逐请求元数据、按需发现；Tasks 为官方可选扩展',w:520}]}/>

    </ArtifactWindow>
    <SlotTape x={70} y={410} cellH={36} cells={[{text:'server/discover',w:220,hue:'blue'},{text:'subscriptions/listen',w:220,hue:'yellow'},{text:'应用保存任务与结果',w:220,hue:'sage'}]}/>
    <Caption y={478}>新核心移除旧 SSE 续传；多轮输入、幂等与未知结果按应用任务契约处理</Caption>
  </>;
}
function A2a() {
  return <>
    <Heading title="任务可以跨过输出连接，推送提醒你回来查询" sub="A2A 用 Task、Message、Artifact 表达持续交接，也允许简单消息直接返回"/>
    <ArtifactWindow x={48} y={112} w={704} h={122} title="任务状态 / 独立于当前流" hue="sage">
      <SlotTape x={70} y={165} cells={[{text:'submitted',w:132},{text:'working',w:132,hue:'blue'},{text:'需输入 / 授权',w:132,hue:'yellow'},{text:'完成 / 失败',w:132,hue:'sage'},{text:'取消 / 拒绝',w:132,hue:'peach'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={318} w={210} h={122} title="Stream / S2" hue="blue">
      <Caption x={153} y={375}>连接期间看过程</Caption>
      <Caption x={153} y={416}>当前请求完就断开</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={294} y={318} w={210} h={122} title="Push / S3 通知" hue="yellow">
      <Caption y={375}>状态更新提醒查询</Caption>
      <Caption y={416}>不是唯一结果交付路径</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={318} w={210} h={122} title="Query / S3" hue="sage">
      <Caption x={645} y={375}>按 Task ID 读取</Caption>
      <Caption x={645} y={416}>状态、完整结果与产物</Caption>
    </ArtifactWindow>
    <Arrow points={[[504,378],[540,378]]}/>
    <Caption y={478}>按端点能力选轮询、流或推送，不要求三者齐全；保留期和查询授权必须明确</Caption>
  </>;
}
function Composition() {
  return <>
    <Heading title="编排者交任务，专业成员再调工具，两种协议可以串起来" sub="MCP 管垂直能力访问，A2A 管水平协作，不用状态多少判优劣"/>
    <ArtifactWindow x={48} y={112} w={210} h={151} title="编排 Agent" hue="yellow">
      <Caption x={153} y={174}>目标、约束与产物要求</Caption>
      <Caption x={153} y={230}>记录业务 Task 映射</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={112} w={210} h={151} title="专业 Agent" hue="sage">
      <Caption x={645} y={174}>接收 Task / 交付 Artifact</Caption>
      <Caption x={645} y={230}>自己的 Harness 和上下文</Caption>
    </ArtifactWindow>
    <Arrow points={[[258,186],[540,186]]} label="A2A 委派与反馈"/>
    <ArtifactWindow x={540} y={344} w={210} h={100} title="工具 / 数据" hue="blue">
      <Caption x={645} y={406}>查询、计算与资源访问</Caption>
    </ArtifactWindow>
    <Arrow points={[[645,267],[645,344]]} label="MCP"/>
    <ArtifactWindow x={48} y={344} w={325} h={100} title="应用继续负责" hue="peach">
      <Caption x={210} y={404}>身份、授权、状态、外部操作与验收</Caption>
    </ArtifactWindow>
    <Caption y={478}>A2A 有三种传输绑定，MCP 可扩展长任务；协议名称不能替代端点能力核验</Caption>
  </>;
}
function Voice() {
  return <>
    <Heading title="语音包按会话保序，响应去找用户当前连接" sub="智能语音链路把请求排序与响应路由分开，减少全链路节点粘滞"/>
    <ArtifactWindow x={48} y={112} w={704} h={127} title="请求侧 / 分片音频" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'s1: 音频 1',w:165,hue:'blue'},{text:'s1: 音频 2',w:165,hue:'blue'},{text:'s2: 音频 1',w:165,hue:'sage'},{text:'s1 内保持顺序',w:165,hue:'yellow'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={321} w={325} h={122} title="响应逻辑通道 s1" hue="yellow">
      <Caption x={210} y={379}>异步模型 / 语音合成结果</Caption>
      <Caption x={210} y={420}>保留窗口内可补读</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={321} w={325} h={122} title="用户当前网关节点" hue="sage">
      <Caption x={587} y={379}>只订阅本节点关联会话</Caption>
      <Caption x={587} y={420}>旧连接删除订阅，新节点续订</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,380],[425,380]]}/>
    <Caption y={478}>按通道积压定位消费者；请求会话内有序，不承诺跨会话全局有序</Caption>
  </>;
}
function UserChannel() {
  return <>
    <Heading title="同一用户突发，不该把其他人的流量一起堵死" sub="百炼网关和资产中心按真实业务并发单元选择通道键"/>
    <ArtifactWindow x={48} y={112} w={704} h={133} title="网关 / 用户 × 模型：入口管硬上限，通道管节奏" hue="yellow">
      <SlotTape x={70} y={166} cells={[{text:'用户 A × 模型 X',w:220,hue:'peach'},{text:'通道挂起，稍后恢复',w:220,hue:'yellow'},{text:'用户 B 不受牵连',w:220,hue:'sage'}]}/>
      <Caption y={226}>漏桶排队移到进程外，不把几十万等待请求堆进 JVM</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={319} w={704} h={125} title="资产中心 / 用户：素材元数据与对象存储索引" hue="blue">
      <SlotTape x={70} y={371} cells={[{text:'用户 A 通道：积压',w:220,hue:'peach'},{text:'白名单 / 内容安全 / 落库',w:220,hue:'yellow'},{text:'用户 B 通道：继续',w:220,hue:'sage'}]}/>

    </ArtifactWindow>
    <Caption y={478}>消息不搬大文件；验收活跃通道数、公平性、积压和回收成本</Caption>
  </>;
}
function BrainHands({paused}:{paused:boolean}) {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'Qoder 决策侧',value:'推进 Session',tone:'accent'},{label:'会话通道',value:'同会话有序',tone:'yellow'},{label:'执行侧',value:'按需认领',tone:'sage'}]}/>
    <Caption y={104}>脑决定下一步，路交接命令和事件，手只计算当前这一棒</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="Runtime" glyph="model" spec="决策 / 插话 / 多 Agent"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="RocketMQ" glyph="queue" spec="Session / 环境通道" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="Worker" glyph="cpu" spec="认领 / 执行 / 释放" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,251),pt(358,251)]} arrow active paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[pt(462,251),pt(601,251)]} arrow active paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[pt(655,294),pt(655,322),pt(165,322),pt(165,294)]} arrow active paused={paused}/>
    <ArtifactWindow x={48} y={351} w={704} h={95} title="Session State / 持久事实" hue="sage">
      <SlotTape x={70} y={400} cellH={30} cells={[{text:'接单与等待',w:220,hue:'yellow'},{text:'原执行 / 结果 / 交付',w:220,hue:'sage'},{text:'环境 / 产物稳定引用',w:220,hue:'blue'}]}/>

    </ArtifactWindow>
    <Caption y={478}>通知、指令与执行事件有各自保证；会话常驻、计算流动、状态可续</Caption>
  </>;
}
function Lightweight() {
  return <>
    <Heading title="十万会话，是十万个逻辑键，不必复制十万套主题资源" sub="LiteTopic 或等效复用机制把物理存储和逻辑通道分离"/>
    <ArtifactWindow x={48} y={112} w={325} h={315} title="三种直觉方案的膨胀点" hue="peach">
      <SlotTape x={70} y={166} cellH={40} cells={[{text:'会话 = 标准主题',w:140,hue:'peach'},{text:'元数据 / 路由更新',w:140}]}/>
      <SlotTape x={70} y={241} cellH={40} cells={[{text:'全量广播',w:140,hue:'peach'},{text:'所有节点过滤全量',w:140}]}/>
      <SlotTape x={70} y={316} cellH={40} cells={[{text:'每会话消费组',w:140,hue:'peach'},{text:'协调与状态爆炸',w:140}]}/>
      <Caption x={210} y={400}>会话绑定常驻 Worker 还会锁住算力</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={315} title="少量父主题共享物理存储" hue="sage">
      <SlotTape x={447} y={166} cells={[{text:'s1',w:70,hue:'blue'},{text:'s2',w:70,hue:'yellow'},{text:'s3',w:70,hue:'sage'},{text:'s…',w:70,hue:'lavender'}]}/>
      <Card x={447} y={241} w={280} h={56} title="双向索引：客户端 ↔ 逻辑通道" hue="blue"/>
      <SlotTape x={447} y={329} cellH={35} cells={[{text:'就绪集合公平调度',w:140,hue:'sage'},{text:'空闲 TTL 自动回收',w:140,hue:'yellow'}]}/>
      <Caption x={587} y={400}>单通道挂起立即释放线程</Caption>

    </ArtifactWindow>
    <Caption y={477}>压测活跃比例、索引和消费状态成本，连同持久性、保序与恢复一起验收</Caption>
  </>;
}
function Frontend() {
  return <>
    <Heading title="手机和电脑都是观察窗，服务端任务不住在浏览器里" sub="Remote Control 的多端会话说明这一分工；事件格式与运行位置分开"/>
    <ArtifactWindow x={48} y={112} w={704} h={111} title="服务端 / 独立任务与持久结果" hue="sage">
      <SlotTape x={70} y={164} cells={[{text:'任务身份与授权',w:220,hue:'yellow'},{text:'状态 / 历史 / 产物',w:220,hue:'sage'},{text:'持久事件与保留范围',w:220,hue:'blue'}]}/>

    </ArtifactWindow>
    <ArtifactWindow x={48} y={319} w={325} h={121} title="电脑观察窗" hue="blue">
      <Caption x={210} y={377}>断开只关闭当前连接</Caption>
      <Caption x={210} y={417}>不默认为后台任务发送取消</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={319} w={325} h={121} title="手机观察窗" hue="yellow">
      <Caption x={587} y={377}>快照重建当前视图</Caption>
      <Caption x={587} y={417}>要精确补读则另带有效事件游标</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,227],[210,319]]}/>
    <Arrow points={[[587,227],[587,319]]}/>
    <Caption y={478}>AG-UI 表达文本、工具和状态事件；应用实现鉴权、持久化与恢复契约</Caption>
  </>;
}
function HumanWait() {
  return <>
    <Heading title="运行中补一句引导，与明天才来的审批，不能同样处理" sub="审批对象必须在前端消失后仍可查、可确认、可关联原任务"/>
    <ArtifactWindow x={48} y={112} w={325} h={313} title="实时引导 / 当前任务活跃" hue="blue">
      <Card x={70} y={168} w={280} h={66} title="调整当前分析方向" sub="当前请求域流式或控制通道" hue="blue"/>
      <Caption x={210} y={294}>明确进入哪一轮执行</Caption>
      <Caption x={210} y={376}>已发出的工具操作不能被文字撤销</Caption>

    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={313} title="阻塞审批 / 持久收件箱" hue="yellow">
      <SlotTape x={447} y={166} cellH={36} cells={[{text:'Task / 等待对象',w:140},{text:'审批版本 / 权限',w:140,hue:'yellow'}]}/>
      <Arrow points={[[587,206],[587,264]]}/>
      <Card x={447} y={268} w={280} h={64} title="服务端验证输入后接回原任务" sub="重复、过期、撤销分别处理" hue="sage"/>
      <Caption x={587} y={393}>窗口关闭不批准，也不静默取消</Caption>

    </ArtifactWindow>
    <Caption y={477}>通知丢失时能查询待办；UI 副本不成为业务权威，审批超时依策略处理</Caption>
  </>;
}
function Selection() {
  return <>
    <Heading title="只在真正需要解耦的地方，付出额外存储和运维成本" sub="同一应用可以保留直接查询，同时拥有后台任务与可补读通道"/>
    <ArtifactWindow x={48} y={112} w={704} h={298} title="逐段判断 / 不把四档当升级任务" hue="yellow">
      <SlotTape x={70} y={165} cells={[{text:'工具短调用',w:165,hue:'blue'},{text:'时长和失败路径可控',w:280},{text:'S1 直接返回',w:215}]}/>
      <SlotTape x={70} y={228} cells={[{text:'用户看过程',w:165,hue:'lavender'},{text:'需要增量变化可见',w:280},{text:'叠加 S2 流式',w:215}]}/>
      <SlotTape x={70} y={291} cells={[{text:'审批 / 长工具',w:165,hue:'sage'},{text:'离线后执行并取回结果',w:280},{text:'S3 稳定任务句柄',w:215}]}/>
      <SlotTape x={70} y={354} cellH={32} cells={[{text:'组件独立消费',w:165,hue:'peach'},{text:'补读、扇出、削峰、通道治理',w:280},{text:'组合 S4 持久通道',w:215}]}/>

    </ArtifactWindow>
    <Caption y={451}>每增加一跳，都计入排队与持久化延迟、幂等、保留、死信和追踪成本</Caption>
    <Caption y={478}>连接时限、任务保留与消息保留三张表分别维护，才能说明断线后怎样继续</Caption>
  </>;
}

export const pages:IllustrationPages={
 'llm-ch12-guide':[{label:'第 12 章连接实例变化的通信工程追问导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch12-map':[
  {label:'人机能力协作内构四通信面和双方职责',render:()=> <Planes/>},
  {label:'四通信面与请求流式句柄持久通道的两轴选型矩阵',render:()=> <Matrix/>},
  {label:'标识顺序投递续传生命周期背压六项通信契约',render:()=> <Contract/>},
 ],
 'llm-ch12-semantics':[
  {label:'S1 直接请求返回和写操作超时未知结果的核对路径',render:()=> <RequestResponse/>},
  {label:'S2 请求域流式及断连后执行查询补读三个独立问题',render:()=> <Stream/>},
  {label:'S3 提交句柄独立执行及离线后认证查询结果',render:()=> <Handle/>},
  {label:'S4 持久通道序号位置重投去重处理确认闭环',render:p=> <Durable paused={p}/>},
 ],
 'llm-ch12-protocol':[
  {label:'MCP 四代传输与无状态核心应用状态任务扩展分界',render:()=> <McpEvolution/>},
  {label:'A2A 任务生命周期与流式推送查询三种机制分工',render:()=> <A2a/>},
  {label:'编排 Agent 用 A2A 委派专业 Agent 再用 MCP 访问工具的组合',render:()=> <Composition/>},
 ],
 'llm-ch12-channel':[
  {label:'语音会话请求分区保序与响应逻辑通道精准订阅',render:()=> <Voice/>},
  {label:'用户乘模型限流通道及资产中心用户元数据通道治理粒度',render:()=> <UserChannel/>},
  {label:'Qoder 脑路手底决策消息执行持久事实的手脑分离闭环',canvas:'iso',render:p=> <BrainHands paused={p}/>},
  {label:'海量逻辑通道复用父主题物理存储与索引活跃调度机制',render:()=> <Lightweight/>},
 ],
 'llm-ch12-human':[
  {label:'服务端独立任务与多端观察视图快照和事件续传边界',render:()=> <Frontend/>},
  {label:'实时引导和持久审批收件箱两类人工等待语义',render:()=> <HumanWait/>},
  {label:'短调用过程可见长等待与消费治理的最低充分选型路径',render:()=> <Selection/>},
 ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch12"><style>{`.golden-ch12 path[marker-end]{filter:none}.golden-ch12 text[font-size="10.5"],.golden-ch12 text[font-size="10.8"],.golden-ch12 text[font-size="11"],.golden-ch12 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
