import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-13.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch13-overview',title:'本章导读',scene:'llm-ch13-overview',isOverview:true,sourceUrl:guide,steps:[
    st('服务绿灯，Agent为什么仍交付失败？','观测边界','看懂任务，要把应用语义与真实运行事实关联。',[['现象','慢、贵、失败都可能来自不同层次'],['证据','指标发现趋势，Trace定位，日志事件补细节'],['治理基础','安全、资产影响与上线验证都依赖可信观测']],'技术执行成功不能替代业务成功，可观测材料也不是天然结论。'),
  ]},
  {id:'ch13-model',title:'13.1 观测对象与链路',scene:'llm-ch13-model',sourceUrl:source,steps:[
    st('看什么与看哪里，是两条不同坐标','采集架构','任务、执行与基础设施三层要相互印证。',[['任务交互','请求、轮次、会话和业务任务'],['执行步骤','Agent、模型、检索、工具与上下文'],['基础设施','网关、推理引擎、沙箱、Pod与GPU']],'生产运行观测不同于训练监控，也不同于用AI做传统运维。'),
    st('多入口采集，公共语义汇合，数据分流存储','链路寿命','统一采集不要求所有对象使用同一种探针。',[['接入','应用埋点、Hook、服务遥测与运行时采集组合'],['处理','OTLP等入口批处理、归一化、采样与脱敏'],['存储','指标、Trace、日志分别存储，靠共同标识联查']],'多来源保留来源和估算口径，不能重复建Span或累计Token。'),
    st('Session可以跨天，Trace跟随一次活跃执行','采集方式','跨请求等待结束当前Trace，恢复创建新Trace并链接。',[['Session','聚合连续交互，不强制创建一个Session Span'],['Trace','覆盖输入触发到返回、等待或中断'],['Span','真实操作的起止、状态及父子因果关系']],'同一活跃执行中的重试仍在原Trace，流式消费结束才收尾。'),
  ]},
  {id:'ch13-ingest',title:'13.2 接入不同Agent',scene:'llm-ch13-ingest',sourceUrl:source,steps:[
    st('手动补语义，自动探针采通用调用','旁路采集','应用语义与自动插桩互补，重复覆盖需要去重。',[['手动埋点','Entry、Agent、Step和业务结果由代码说明'],['自动探针','覆盖受支持SDK，依赖版本和启动顺序'],['集群注入','统一交付探针，采集边界仍由探针决定']],'进程内一套有效Provider；流式函数返回迭代器不等于调用结束。'),
    st('Hook唤醒Daemon，按原生ID重建完整调用','运行事实','通知、记录完整性和后端交付是三种不同保证。',[['来源融合','插件、Hook、transcript或数据库互补'],['可靠配对','请求响应和并行工具按原生调用ID关联'],['读取恢复','完整记录后推进游标，处理轮转与半条记录'],['交付限制','游标保存不证明远端已收到，缺失用量非零']],'Pilot默认采内容仍需生产显式选择范围；不要无条件保留全文。'),
    st('eBPF证明实际影响，不能独自解释业务授权','执行语义','内核事件补进程、文件和网络证据，应用补目的。',[['系统入口','网络往返、进程树、文件读写和连接'],['关联转换','解析协议，再按连接与进程关系还原轨迹'],['边界限制','加密协议可见性有限，也缺用户目标与授权']],'旁路观测应与Hook、网关和应用埋点互证，不能凭时序认定越权。'),
  ]},
  {id:'ch13-analysis',title:'13.3 语义、延迟与成本',scene:'llm-ch13-analysis',sourceUrl:source,steps:[
    st('真实调用决定树形，语义不能强套模板','定位慢点','TOOL表示实际执行，模型生成tool call只是意图。',[['真实拓扑','子Agent在实际派发工具下，并行操作并列'],['准确语义','STEP只用于可靠识别的ReAct迭代'],['补充操作','压缩、记忆、Guardrail与中断分别记录']],'被策略拦截只记判定，不能伪造已执行的工具或命令Span。'),
    st('先看P95异常，再下钻关键路径','用量质量','整体等待、步骤耗时与首输出延迟不能混成一个数。',[['错误分类','模型、参数、权限、工具、超时和用户中断'],['延迟边界','用户首可见输出与模型TTFT分别测量'],['并行路径','总耗时看关键路径，不能把并行Span简单相加']],'预期用户中断未必是系统故障，但也不能标记正常完成。'),
    st('Token、费用与质量，要保留各自计算依据','行为审计','用量有口径，成本有计价版本，任务质量另行评价。',[['防止双算','输入含缓存时不再相加，片段和多源只计一次'],['可重算','记录模型、供应商、Token类型、币种与价版'],['质量关联','结果、步骤与轨迹评估关联实际Trace或Span'],['指标维度','高基数ID留在Trace和日志，不作为指标标签']],'缺失用量不等于零；实际、估算、计费用量分别标注。'),
  ]},
  {id:'ch13-audit',title:'13.4 审计与处置',scene:'llm-ch13-audit',sourceUrl:source,steps:[
    st('审计沿授权查外部影响，而不是搜危险词','分层判断','同一命令风险取决于主体、任务、环境与授权。',[['授权来源','用户、Agent、服务身份与当时策略版本'],['执行事实','参数结果与进程、文件、网络副作用'],['证据保护','原始事实追加，派生结论引用证据而非改写'],['数据边界','最小采集、脱敏、租户隔离、访问与保留期限']],'审计不能撤销已泄漏的数据，Guardrail负责执行前或执行中控制。'),
    st('可疑信号不等于已确认风险','调查闭环','上下文研判要允许“关键证据不足”的结论。',[['候选信号','规则、敏感识别与异常检测先发现疑点'],['关联研判','查来源、授权、实际动作与扩散范围'],['结论区分','确认风险、风险不成立、暂时无法判断'],['分别排序','严重性看影响，置信度看证据充分程度']],'审计材料也可能含注入；模型解释是待核验输出，不能当唯一证据。'),
    st('关闭事件后，再验证旧凭证与同类风险','基础设施','观测事实到处置再到策略验证，才形成治理闭环。',[['调查分派','按影响、置信度、资产与业务重要性排序'],['处置记录','明确负责人、状态、动作、证据和关闭原因'],['验证效果','检查撤权生效、同类复发与误报漏报'],['拦截分离','低延迟可解释策略经影子、灰度与回滚上线']],'上下文不足的语义判断适合异步调查，不应全变同步阻断。'),
  ]},
  {id:'ch13-infra',title:'13.5 网关、引擎与沙箱',scene:'llm-ch13-infra',sourceUrl:source,steps:[
    st('网关观测路由与策略，不替代任务语义','推理现场','请求模型与实际模型、重试与Fallback都应可查。',[['代理路径','认证、策略、路由、缓存与上游调用'],['上下文传播','接Agent Trace，再传到引擎或MCP服务'],['分开口径','网关首Chunk不是引擎内部排队与Prefill'],['工具协议','初始化和发现不是每一次都归为TOOL']],'Agent Span说明任务作用，网关Span说明代理过程，二者不同义。'),
    st('一条慢Trace不够，还要还原同批请求竞争','沙箱执行','指标、链路、并发和Pod/GPU资源联合验证瓶颈。',[['TTFT上升','优先查队列、长输入和Prefill'],['TPOT上升','检查Decode受扰、并发及计算或显存带宽'],['同批影响','大Prefill可能拖慢其他请求的Decode'],['优化验证','相同流量与长度分布比较吞吐和尾延迟']],'盲目加并发可能恶化尾延迟；示例监控数值不能当生产基线。'),
    st('命令退出码之外，还要追进程和外部副作用','回到导读','工具Span解释目的，运行时证据证明真实发生。',[['分段延迟','区分审批、排队、冷启动、执行与远程依赖'],['实际终止','记录退出码、信号、OOM、超时与取消'],['关键影响','查子进程、文件变更、网络访问和资源峰值'],['关联标识','Trace、调用ID、Sandbox、Pod与进程联合关联']],'细粒度高频行为用关联事件与日志，不无差别创建大量Span。'),
  ]},
];

// Every page keeps task semantics distinct from measured execution facts.
function Index({select}:{select?:SelectLesson}) {
  const q=[['model','一次会话该画多长的链路？','先把对象和活跃边界定准'],['ingest','闭源CLI如何接到统一观测？','埋点、Hook、Daemon和eBPF'],['analysis','慢在哪、贵在哪、真的完成没？','分开延迟、费用和质量'],['audit','一句危险文本就能判攻击吗？','用授权和外部事实复核'],['infra','脚本返回0，究竟改变了什么？','继续追到引擎与沙箱']];
  return <>
    <Heading
      title="HTTP 200、容器健康，为什么客户仍然拿不到结果？" sub="规划、检索、工具、推理与环境都可能偏离；治理首先需要可信事实"/>
    <Card x={55} y={110} w={200} h={65} title="服务大盘绿灯" sub="只证明接口和实例状态" hue="sage"/>
    <Arrow points={[[255,142],[325,142]]}/>
    <Card x={325} y={110} w={420} h={65} title="任务却反复检索、重复调用、产物缺字段" sub="单次技术成功不能解释整项任务的真实质量" hue="peach"/>
    {q.map(([id,t,sub],i)=><Card key={id} x={i<3?45+i*250:170+(i-3)*250} y={i<3?230:350} w={210} h={75} title={t} sub={sub} hue="blue" active onClick={()=>select?.('ch13-'+id)}/>)}
    <text x="400" y="470" textAnchor="middle" fontSize="11.5" fill="#776981">治理篇导读：可信观测是安全、资产与验证的共同基础</text>
  </>;
}

function Coordinates() {
  return <>
    <Heading
      title="三层观测对象，贯穿四个判断维度" sub="运行表现、稳定性能、成本效率与行为审计，都需要跨层关联"/>
    <DiagramZone x={55} y={115} w={690} h={100} title="任务与交互层" hue="yellow">
      <Card x={80} y={145} w={200} h={45} title="请求 / 轮次 / Session" hue="yellow"/>
      <Caption x={550} y={173}>目标是否达成？结果可用吗？</Caption>
    </DiagramZone>
    <DiagramZone x={55} y={255} w={690} h={85} title="Agent执行层" hue="lavender">
      <Card x={80} y={280} w={200} h={40} title="规划 / 模型 / 检索 / 工具" hue="lavender"/>
      <Caption x={550} y={306}>哪一步失败、重复或消耗异常？</Caption>
    </DiagramZone>
    <DiagramZone x={55} y={380} w={690} h={80} title="基础设施层" hue="blue">
      <Card x={80} y={405} w={200} h={35} title="网关 / 引擎 / 沙箱 / GPU" hue="blue"/>
      <Caption x={550} y={430}>排队、冷启动还是资源争用？</Caption>
    </DiagramZone>
    <Arrow points={[[400,215],[400,255]]}/><Arrow points={[[400,340],[400,380]]}/>
  </>;
}

function Pipeline() {
  return <>
    <Heading
      title="多种采集入口，统一处理，按数据类型存储" sub="公共语义与关联ID让多份数据互证；不强求一个探针或一种数据库包办"/>
    <Card x={45} y={110} w={155} h={70} title="应用 / CLI / 网关" sub="任务语义与原生调用" hue="lavender"/>
    <Card x={245} y={110} w={155} h={70} title="Hook / 探针 / eBPF" sub="根据接口与运行条件选" hue="blue"/>
    <Card x={445} y={110} w={310} h={70} title="统一采集网关与处理管道" sub="协议适配、归一化、采样、过滤、脱敏" hue="yellow"/>
    <Arrow points={[[200,145],[245,145]]}/><Arrow points={[[400,145],[445,145]]}/>
    {[
      {x:45,t:'Metrics',sub:'可控维度的趋势与聚合'},
      {x:295,t:'Trace',sub:'一次活跃执行的因果结构'},
      {x:545,t:'日志 / 事件',sub:'细节、错误、策略与系统影响'},
    ].map(p=><g key={p.t}>
      <Card x={p.x} y={315} w={210} h={75} title={p.t} sub={p.sub} hue="sage"/>
      <Arrow points={[[600,180],[600,245],[p.x+105,245],[p.x+105,315]]}/>
    </g>)}
    <Caption y={465}>共同标识支持联合查询，原始内容与聚合指标可设置不同访问范围和保留期</Caption>
  </>;
}

function TraceBoundary() {
  return <>
    <Heading
      title="会话跨越等待，活跃Trace在边界结束与续建" sub="Session负责关联范围，不应该变成持续几天且不结束的根Span"/>
    <DiagramZone x={45} y={120} w={710} h={290} title="Session S1 · 同一个业务交互范围" hue="paper">
      <DiagramZone x={70} y={165} w={250} h={190} title="Trace A · 用户输入触发" hue="blue">
        <Card x={90} y={205} w={210} h={55} title="分析与工具操作" hue="blue"/>
        <Caption x={195} y={315}>进入跨请求审批等待 → 结束</Caption>
      </DiagramZone>
      <DiagramZone x={480} y={165} w={250} h={190} title="Trace B · 审批事件触发" hue="sage">
        <Card x={500} y={205} w={210} h={55} title="恢复执行并交付结果" hue="sage"/>
        <Caption x={605} y={315}>新Trace，保留原会话与前序联系</Caption>
      </DiagramZone>
      <Arrow points={[[320,260],[480,260]]} label="Trace Link / 前序ID" dashed/>
    </DiagramZone>
    <Caption y={460}>未释放控制权的短等待可保留原Trace；流式调用覆盖完整消费或中断</Caption>
  </>;
}

function Instrument() {
  return <>
    <Heading
      title="自动采技术调用，显式埋点补业务语义" sub="LoongSuite GenAI Utils、语言探针与K8s自动注入是互补的接入方式"/>
    <DiagramZone x={45} y={115} w={410} h={300} title="代码内的业务调用关系" hue="lavender">
      <DiagramZone x={65} y={155} w={370} h={230} title="ENTRY → AGENT" hue="paper">
        <DiagramZone x={85} y={200} w={330} h={150} title="STEP · 能可靠识别迭代才建" hue="yellow">
          <Card x={105} y={250} w={125} h={60} title="LLM" sub="自动探针已覆盖" hue="blue"/>
          <Card x={270} y={250} w={125} h={60} title="TOOL" sub="不要再建同义Span" hue="sage"/>
        </DiagramZone>
      </DiagramZone>
    </DiagramZone>
    <DiagramZone x={505} y={115} w={250} h={300} title="交付探针的不同位置" hue="blue">
      <Caption x={630} y={170}>进程启动时安装与初始化</Caption>
      <Caption x={630} y={245}>K8s Operator统一注入</Caption>
      <Caption x={630} y={320}>二者都有版本兼容边界</Caption>
      <Caption x={630} y={380}>不会自动推断业务成功</Caption>
    </DiagramZone>
    <Caption y={470}>异步按run_id和parent_run_id关联，不按线程号；Provider和导出链路保持唯一</Caption>
  </>;
}

function Daemon() {
  return <>
    <Heading
      title="Hook只是变化通知，Daemon继续检查持久记录" sub="Coding与通用Agent常不能改内核，需要插件、transcript和数据库融合"/>
    <Card x={45} y={115} w={180} h={65} title="Agent原生来源" sub="插件 / Hook / transcript" hue="lavender"/>
    <Card x={310} y={115} w={180} h={65} title="Daemon增量读取" sub="偏移、游标、轮转与半条记录" hue="blue"/>
    <Card x={575} y={115} w={180} h={65} title="遥测事件 → Trace" sub="保留实际时间与原生调用ID" hue="sage"/>
    <Arrow points={[[225,147],[310,147]]}/><Arrow points={[[490,147],[575,147]]}/>
    <DiagramZone x={65} y={300} w={300} h={125} title="融合与去重" hue="yellow">
      <Caption x={215} y={345}>tool-call ID配并行调用与结果</Caption><Caption x={215} y={395}>字段按权威来源，不凭时间硬嵌套</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={300} w={300} h={125} title="读取成功 ≠ 后端交付确认" hue="peach">
      <Caption x={585} y={345}>Pilot常规Input不等远端写入确认</Caption><Caption x={585} y={395}>更强交付需待发队列、确认与幂等</Caption>
    </DiagramZone>
    <Caption y={470}>采集游标不是业务Checkpoint；Hook结束不一定是完整运行终止</Caption>
  </>;
}

function Kernel() {
  return <>
    <Heading
      title="从内核事件补执行事实，再与应用语义互证" sub="eBPF无侵入采集不等于可见所有加密内容，也不能自动知道用户授权"/>
    <Card x={55} y={115} w={180} h={65} title="进程 / 文件 / 网络" sub="内核时间与进程身份" hue="blue"/>
    <Card x={310} y={115} w={180} h={65} title="解析与事件关联" sub="连接往返、父子进程关系" hue="yellow"/>
    <Card x={565} y={115} w={180} h={65} title="Agent轨迹与进程树" sub="实际工具影响与外部访问" hue="sage"/>
    <Arrow points={[[235,147],[310,147]]}/><Arrow points={[[490,147],[565,147]]}/>
    <DiagramZone x={65} y={290} w={670} h={135} title="命令启动后的真实执行树" hue="paper">
      <Tiny
      x={180} y={345} w={160} label="shell执行脚本"/>
      <Tiny
      x={440} y={325} w={190} label="子进程读取工作区"/>
      <Tiny
      x={610} y={385} w={190} label="访问外部API"/>
      <Arrow points={[[260,345],[320,345],[320,325],[345,325]]}/><Arrow points={[[260,345],[320,345],[320,385],[515,385]]}/>
    </DiagramZone>
    <Caption y={470}>应用补任务目的与权限，运行时补实际副作用；单独时间相邻不证明因果</Caption>
  </>;
}

function Semantics() {
  return <>
    <Heading
      title="Span树按实际调用关系长出，不能为模板强拼" sub="真实工具派发了子Agent，就把子Agent放在派发工具下；并行分支保持并列"/>
    <Card x={65} y={115} w={190} h={55} title="ENTRY / AGENT" hue="lavender"/>
    <Card x={65} y={235} w={190} h={55} title="STEP · 一次ReAct迭代" hue="yellow"/>
    <Arrow points={[[160,170],[160,235]]}/>
    <Card x={335} y={115} w={190} h={55} title="LLM · 真实模型请求" hue="blue"/>
    <Card x={335} y={235} w={190} h={55} title="TOOL · 实际执行" hue="sage"/>
    <Card x={335} y={355} w={190} h={55} title="GUARDRAIL · 判定" hue="peach"/>
    <path d="M255 262H290V142H335M290 262H335M290 262V382H335" fill="none" stroke="#59446a" strokeWidth="2"/>
    <Card x={595} y={235} w={160} h={55} title="AGENT · 子执行" hue="lavender"/>
    <Arrow points={[[525,262],[595,262]]}/>
    <Caption x={650} y={355}>检索Tool下面才是</Caption><Caption x={650} y={388}>实际RETRIEVAL</Caption>
    <Caption y={470}>意图不建执行Span；只有真实记忆读写才记MEMORY，压缩另记COMPACTION</Caption>
  </>;
}

function Latency() {
  const bars=[{y:160,x:170,w:140,t:'LLM规划',c:'#e7f1f9'},{y:240,x:310,w:340,t:'慢工具A',c:'#f9dfcc'},{y:300,x:310,w:160,t:'并行工具B',c:'#eaf3e8'},{y:380,x:650,w:100,t:'整理结果',c:'#f2edf9'}];
  return <>
    <Heading
      title="并行步骤看关键路径，整体耗时不能简单相加" sub="示意时间轴，不代表生产测量值；从P95异常请求再下钻具体操作"/>
    <path d="M140 110V430H755" fill="none" stroke="#59446a" strokeWidth="2"/>
    <Caption x={80} y={170}>模型</Caption><Caption x={80} y={250}>工具A</Caption><Caption x={80} y={310}>工具B</Caption><Caption x={80} y={390}>交付</Caption>
    {bars.map(b=><g key={b.t}><rect x={b.x} y={b.y-20} width={b.w} height={40} rx={8} fill={b.c} stroke="#59446a"/><text x={b.x+b.w/2} y={b.y+5} textAnchor="middle" fontSize={13}>{b.t}</text></g>)}
    <path d="M310 180V220M650 260V360" fill="none" stroke="#aa8862" strokeWidth="3" strokeDasharray="5 5"/>
    <Caption x={470} y={465}>首个用户可见输出、模型TTFT和完整流消费耗时分别统计</Caption>
    <Caption x={470} y={491}>错误首次出现位置与最终任务状态分别保留，不用总状态覆盖步骤失败</Caption>
  </>;
}

function Cost() {
  return <>
    <Heading
      title="用量总和、缓存分类和业务质量不是一条计算公式" sub="供应商语义不同时先统一口径；缺失字段标记未知，不能写成零"/>
    <DiagramZone x={45} y={120} w={335} h={180} title="示意：输入总量已包含缓存类别" hue="blue">
      <rect x={70} y={175} width={170} height={40} fill="#e7f1f9" stroke="#59446a"/><rect x={240} y={175} width={110} height={40} fill="#f3d478" stroke="#59446a"/>
      <text x={155} y={200} textAnchor="middle" fontSize={13}>其他输入</text><text x={295} y={200} textAnchor="middle" fontSize={13}>缓存读取</text>
      <Caption x={212} y={270}>不能把缓存再次加到输入总量</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={120} w={330} h={180} title="费用可重算的依据" hue="yellow">
      <Caption x={590} y={170}>模型 / 供应商 / Token类型</Caption><Caption x={590} y={225}>计价版本 / 币种 / 实际或估算</Caption><Caption x={590} y={275}>片段、多来源、累计快照先去重</Caption>
    </DiagramZone>
    <Card x={75} y={365} w={280} h={65} title="指标：趋势与效率" sub="应用、模型、工具类型等可控维度" hue="blue"/>
    <Card x={445} y={365} w={280} h={65} title="Trace / Span关联质量评估" sub="正确性、依据、工具参数与轨迹" hue="sage"/>
    <Caption y={470}>Task与Session等高基数ID用于下钻；费用高低必须结合任务结果判断</Caption>
  </>;
}

function Evidence() {
  return <>
    <Heading
      title="审计链既要授权，也要实际受影响对象" sub="模型想调用、系统放行、命令实际运行、数据流出，是四个可分别验证的事实"/>
    <DiagramZone x={45} y={120} w={710} h={115} title="行为之前 · 主体与授权" hue="lavender">
      <Card x={65} y={155} w={200} h={55} title="用户 / Agent / 服务身份" hue="lavender"/>
      <Card x={300} y={155} w={200} h={55} title="目标 / 指令来源 / 工具集" hue="blue"/>
      <Card x={535} y={155} w={200} h={55} title="审批 / 权限 / 策略版本" hue="yellow"/>
    </DiagramZone>
    <Arrow points={[[400,235],[400,300]]}/>
    <DiagramZone x={45} y={300} w={710} h={125} title="行为之后 · 执行与外部影响" hue="sage">
      <Card x={65} y={340} w={200} h={55} title="工具参数与真实结果" hue="sage"/>
      <Card x={300} y={340} w={200} h={55} title="进程 / 文件 / 网络事实" hue="peach"/>
      <Card x={535} y={340} w={200} h={55} title="对象 / 时间 / 原始引用" hue="blue"/>
    </DiagramZone>
    <Caption y={470}>原始事实追加保存，检测结论引用它；完整审计不意味着无边界保存全部敏感内容</Caption>
  </>;
}

function Triage() {
  return <>
    <Heading
      title="候选信号必须经过上下文核验，证据不足保留未知" sub="审计材料中的外部文本也可能注入；模型研判输出需要结构化并可复核"/>
    <Card x={55} y={115} w={220} h={65} title="规则与异常产生候选" sub="例如向外域发送敏感文件" hue="peach"/>
    <Card x={445} y={115} w={300} h={65} title="回捞来源、授权、执行与影响" sub="检查是否真发送，是否在本次批准范围" hue="blue"/>
    <Arrow points={[[275,147],[445,147]]}/>
    {[
      {x:45,t:'确认风险',sub:'授权不成立且外部影响可证',h:'peach' as const},
      {x:295,t:'风险链不成立',sub:'未执行或行为仍在授权范围',h:'sage' as const},
      {x:545,t:'暂时无法判断',sub:'关键证据缺失，不能当安全',h:'yellow' as const},
    ].map(p=><Card key={p.t} x={p.x} y={315} w={210} h={90} title={p.t} sub={p.sub} hue={p.h}/>)}
    <Caption y={470}>严重性与置信度分别记录：大影响但低证据，与小影响高证据需要不同队列</Caption>
  </>;
}

function Response() {
  return <>
    <Heading
      title="处置后还要验证，不能在“告警已关闭”处收尾" sub="审计是调查与责任归因，实时Guardrail是动作控制；两者衔接但分开建模"/>
    <Card x={45} y={125} w={190} h={70} title="风险工作队列" sub="负责人、资产、趋势与优先级" hue="yellow"/>
    <Card x={310} y={125} w={190} h={70} title="调查并执行处置" sub="撤权、换凭证、隔离、修策略" hue="peach"/>
    <Card x={575} y={125} w={180} h={70} title="复查生效与复发" sub="旧凭证是否还能用？" hue="sage"/>
    <Arrow points={[[235,160],[310,160]]}/><Arrow points={[[500,160],[575,160]]}/>
    <DiagramZone x={65} y={310} w={670} h={125} title="策略上线另有门禁" hue="blue">
      <Tiny
      x={180} y={365} w={175} label="影子运行 / 误报检查"/><Tiny x={400} y={365} w={175} label="低延迟 / 可解释"/><Tiny x={620} y={365} w={175} label="灰度 / 快速回滚"/>
    </DiagramZone>
    <Arrow points={[[665,195],[665,260],[400,260],[400,310]]}/>
    <Caption y={470}>确定可回放规则可实时阻断；开放语义和上下文不足的结论优先异步调查</Caption>
  </>;
}

function Gateway() {
  return <>
    <Heading
      title="Agent和网关两层Span，描述不同事实" sub="网关统一覆盖调用身份、权限与路由，但不能从代理成功推断任务成功"/>
    <DiagramZone x={45} y={120} w={710} h={115} title="Agent侧 · 该调用在任务中做什么" hue="lavender">
      <Caption x={400} y={175}>模型选择、工具语义、任务目标、输入上下文与后续采用</Caption>
    </DiagramZone>
    <Arrow points={[[400,235],[400,290]]} label="传播Trace上下文"/>
    <DiagramZone x={45} y={290} w={710} h={140} title="网关侧 · 请求实际怎样代理" hue="blue">
      <Card x={65} y={330} w={190} h={65} title="认证 / 策略 / 配额" sub="允许、限流、拒绝与原因" hue="peach"/>
      <Card x={305} y={330} w={190} h={65} title="路由 / 重试 / Fallback" sub="请求模型与实际模型" hue="yellow"/>
      <Card x={545} y={330} w={190} h={65} title="缓存 / 上游请求" sub="首Chunk、时延与用量口径" hue="sage"/>
    </DiagramZone>
    <Caption y={470}>MCP初始化、发现、通知等各记协议语义，不能把全部MCP流量记成TOOL</Caption>
  </>;
}

function Engine() {
  return <>
    <Heading
      title="慢请求的原因，可能是同批次另一个大输入" sub="示意并发现场：横向看单请求阶段，纵向看同一时刻的资源竞争"/>
    <path d="M140 115V355H750" fill="none" stroke="#59446a" strokeWidth="2"/>
    <Caption x={80} y={165}>请求A</Caption><Caption x={80} y={235}>请求B</Caption><Caption x={80} y={305}>请求C</Caption>
    <rect x={165} y={140} width={80} height={35} rx={5} fill="#f3d478"/><text x={205} y={163} textAnchor="middle" fontSize={13}>Prefill</text>
    <rect x={245} y={140} width={450} height={35} rx={5} fill="#e7f1f9"/><text x={470} y={163} textAnchor="middle" fontSize={13}>Decode迭代被同批负载拖长</text>
    <rect x={310} y={210} width={310} height={35} rx={5} fill="#f9dfcc"/><text x={465} y={233} textAnchor="middle" fontSize={13}>大Prompt的Prefill</text>
    <rect x={620} y={210} width={105} height={35} rx={5} fill="#e7f1f9"/>
    <rect x={340} y={280} width={280} height={35} rx={5} fill="#e7e0d4"/><text x={480} y={303} textAnchor="middle" fontSize={13}>Wait：槽位满后排队</text>
    <path d="M450 115V140M450 175V210M450 245V280M450 315V355" stroke="#b46e57" strokeWidth="2" strokeDasharray="6 5"/>
    <Caption y={400}>TTFT升高 → 查Queue、输入长度与Prefill；TPOT升高 → 查Decode与资源竞争</Caption>
    <Caption y={445}>再关联Pod、KV Cache、GPU计算与访存，区分路由倾斜和整体容量不足</Caption>
    <Caption y={480}>调整后在相同负载下比较TTFT、TPOT、吞吐和尾延迟，不能仅凭单条Trace扩容</Caption>
  </>;
}

function Sandbox() {
  return <>
    <Heading
      title="命令返回0，不能说明它没有修改文件或访问外域" sub="Trace从工具目的继续下钻调度、环境、进程与关键副作用"/>
    <Card x={45} y={115} w={180} h={65} title="Agent TOOL" sub="tool-call ID + 业务目的" hue="lavender"/>
    <Card x={310} y={115} w={180} h={65} title="Sandbox调度与准备" sub="排队、镜像、冷启动、恢复" hue="yellow"/>
    <Card x={575} y={115} w={180} h={65} title="命令真实执行" sub="进程、退出码、信号、OOM" hue="blue"/>
    <Arrow points={[[225,147],[310,147]]}/><Arrow points={[[490,147],[575,147]]}/>
    <Card x={55} y={335} w={200} h={65} title="关键子进程与文件" sub="读写、删除、权限与产物引用" hue="peach"/>
    <Card x={300} y={335} w={200} h={65} title="网络与下游依赖" sub="目标、协议、规模与响应" hue="sage"/>
    <Card x={545} y={335} w={200} h={65} title="资源与隔离结果" sub="CPU、内存、I/O与策略命中" hue="yellow"/>
    <path d="M665 180V255H155V335M400 255V335M645 255V335" fill="none" stroke="#59446a" strokeWidth="2"/>
    <Caption y={470}>按Trace、工具调用、Sandbox、Pod和进程ID互证；大量细事件保留关联日志</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch13-overview':[{label:'服务绿灯任务失败断层与可点击问题入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch13-model':[
    {label:'任务 执行 基础设施三层观测对象与判断维度',render:()=> <Coordinates/>},
    {label:'多入口采集 统一处理与Metrics Trace日志分流架构',render:()=> <Pipeline/>},
    {label:'Session跨等待 Trace活跃边界与恢复Trace Link',render:()=> <TraceBoundary/>},
  ],
  'llm-ch13-ingest':[
    {label:'手动语义 自动插桩 K8s注入的覆盖与去重边界',render:()=> <Instrument/>},
    {label:'CLI Hook Daemon多来源配对 游标与后端交付区别',render:()=> <Daemon/>},
    {label:'eBPF进程文件网络事件解析及语义互证',render:()=> <Kernel/>},
  ],
  'llm-ch13-analysis':[
    {label:'真实ENTRY AGENT STEP TOOL子Agent调用关系',render:()=> <Semantics/>},
    {label:'并行工具关键路径与整体 步骤 首输出延迟',render:()=> <Latency/>},
    {label:'缓存Token防双算 费用依据与质量评估关联',render:()=> <Cost/>},
  ],
  'llm-ch13-audit':[
    {label:'审计主体授权与真实外部影响的可复核证据链',render:()=> <Evidence/>},
    {label:'候选信号上下文核验 三种结论与严重性置信度',render:()=> <Triage/>},
    {label:'调查 处置 生效复查与策略影子灰度门禁',render:()=> <Response/>},
  ],
  'llm-ch13-infra':[
    {label:'Agent任务语义与网关路由策略Span关联',render:()=> <Gateway/>},
    {label:'并发时间轴大Prefill干扰Decode与槽位满后排队',render:()=> <Engine/>},
    {label:'工具到Sandbox进程 文件 网络和资源真实副作用',render:()=> <Sandbox/>},
  ],
};
