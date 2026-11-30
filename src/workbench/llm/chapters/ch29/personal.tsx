import type {Lesson,LessonStep} from '../../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../../shared';
const hub='https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/';
const observations=hub+'observations.html';
const aaas=hub+'agentscope-aaas.html';
const superagent=hub+'deepseek-superagent.html';
export const sourceUrls:string[]=[hub,observations,aaas,superagent];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch29-personal-index',title:'个人助手导读',scene:'llm-ch29-personal-index',isOverview:true,sourceUrl:hub,steps:[
    st('关掉窗口，谁还记得这项委托？','资料边界','个人助手的持续性来自任务、身份、状态与触发协作。',[['持续委托','跨多次执行和等待，仍接续同一个目标'],['三篇来源','产品观察、服务架构与SuperAgent实践互补'],['归类说明','原站独立专题，在本书第29章扩展收录']],'后台一直有进程不等于持续交付，任务完成仍需外部事实。'),
    st('读产品资料、架构设计和原型分析，证据等级不同','产品路线','产品发布描述、作者判断、实现证据与规划分别阅读。',[['观察文章','含厂商资料、社区反馈和作者商业观点'],['架构文章','建设路径与平台后续方向不能混同现有功能'],['原型实践','区分DSH原理、开源原型和Flock作者实践']],'本专题解释机制，不把文章中的产品时点或排名当当前实测推荐。'),
  ]},
  {id:'ch29-personal-observations',title:'个人产品路线',scene:'llm-ch29-personal-observations',sourceUrl:observations,steps:[
    st('十款产品的区别，先看身份、执行与责任归属','持续委托','原文用四种路线比较产品，不代表当前版本能力一致。',[['独立身份','Cue、Fo、Instinct强调邮箱电话等外部身份'],['生态接入','dots、Muse、Spark连接应用和执行环境'],['角色协作','Grok Bot与Manus组织分工和任务'],['用户控制','OpenClaw、Today侧重部署或记忆管理入口']],'产品资料截至文章时点，用户体验与厂商演示不等于统一基准结果。'),
    st('持续跟进采购，不是把一次模型调用拖两天','权限记忆','长期任务靠持久状态，在事件和批准到达时继续。',[['外置状态','委托目标、待办、触发器和外部动作记录'],['按需运行','邮件延期后唤醒，待批时保存进度'],['停止语义','主任务、子任务和未来计划分别控制']],'暂停当前工作不一定取消未来触发，界面应分别说明。'),
    st('独立邮箱和电脑不会自动带来可撤销的安全','商业判断','身份、凭证、记忆来源和完成证据都要可管理。',[['逐次授权','绑定实际动作和最终资源，撤权影响在途任务'],['凭证隔离','真实凭证尽量留执行侧，不进入模型Context'],['记忆治理','来源、范围、更新、更正和删除可见'],['完成验证','查订单、邮件、文件或PR事实，而非Agent自述']],'会记得某条事实与行为上遵守约束，是两种不同测试。'),
    st('免费入口与数字员工，是作者的商业路线判断','服务架构','能否节省用户操心，需要扣除纠错、审批和接管负担。',[['作者观点','C端佣金广告与B端成果付费是文中推演'],['利益边界','商业推荐应透明，不因佣金牺牲用户目标'],['测试范围','厂商模拟完成率不能推成真实客户成功率'],['验证问题','任务效果、隐私、总成本与用户返工共同看']],'十款产品并未经过统一独立测评，不用宣传数字给产品排名。'),
  ]},
  {id:'ch29-personal-aaas',title:'持续服务架构',scene:'llm-ch29-personal-aaas',sourceUrl:aaas,steps:[
    st('Agent IN Sandbox与Sandbox as Tool按循环位置区分','两类切换','框架、SDK、托管是构建入口，部署边界要另判断。',[['放在里面','完整Harness与任务环境在同一沙箱运行'],['作为工具','Harness在外，通过远程工具调用隔离环境'],['各有代价','前者耦合恢复，后者增加网络与交接协议']],'SDK在外发起不证明Loop也在外，实际运行位置才决定归类。'),
    st('切换本地远端Harness，与切换Hands不是同一种迁移','挂起恢复','一类交接推理执行权，另一类只改变后续工具路由。',[['Harness切换','兼容状态与检查点，撤销旧权再认领'],['Hands切换','核对依赖、工作区与权限，后续调用改路由'],['原调用','已派发执行仍按原ID查询结算，不重发']],'Brain可以留原处而调用本地Hands；本机离线时相应步骤需要等待。'),
    st('长测试先持久等待，再释放推理资源','托管边界','任务状态、工具状态与就绪条件各自保存并关联。',[['派发之前','固定参数、身份和executionId，保存意图'],['等待期间','检查点与等待工具集合确认保存后再挂起'],['恢复之时','结果先持久，取得执行权后应用匹配结果'],['未知处理','超时保留未知，查原操作或转人工']],'Outbox与平台去重不创造外部系统没有提供的幂等能力。'),
    st('AgentScope组织行为，服务层持续交付，平台承载应用','路由协作','自建服务协议不能因部署到AgentCore就自动补齐。',[['AgentScope','工作区、Context、Memory、Skill与交互机制'],['自建服务','受理、持久状态、执行权、调度和工具交接'],['AgentCore','原文以高代码镜像入口承载自建应用'],['后续方向','独立状态服务与统一生命周期管理含演进设想']],'部署健康证明承载，不证明恢复、业务验收或工具副作用已正确。'),
  ]},
  {id:'ch29-personal-superagent',title:'路由协作实践',scene:'llm-ch29-personal-superagent',sourceUrl:superagent,steps:[
    st('Router保持对人连续，Worker分开任务上下文','上下文响应','中心处理任务间关系，不深入每个任务的实现。',[['事件过滤','规则处理简单情况，复杂判断才找模型'],['订阅直通','已有Thread后续事件直接送已订阅Worker'],['并发隔离','每项工作独立Session，结论由中心统一交付']],'原文压测是合成负载，调度尾延迟收益不能直接外推真实研发效率。'),
    st('Inline、Spill与异步工具，把窗口和响应时机拆开','持久授权','近期相关内容入窗口，低频内容留引用，耗时操作后台化。',[['按需召回','沿事件、Thread、Worker等引用逐跳展开'],['短推理步','start返回身份，结果成事件，允许stop'],['在线条件','本地执行保原环境，代价是依赖设备在线'],['能力界限','近期链式召回不等于已解决跨月记忆']],'插话能进来与何时被处理不同，后台化也不代表模型同时推理两件事。'),
    st('Ticket记工作，Mandate记凭什么可做，程序裁决写入','协同责任','持久任务与授权分开，外部动作先记账再派发。',[['独立对象','状态结束不自动决定旧授权是否仍有效'],['确定核心','Router仅提议，程序检查规则、参数和当前状态'],['Outbox','状态与待发动作一起记录，后台补发需确认'],['原型限制','单机单仓库，命令包装不是安全边界']],'文中Watchdog与投机执行属原理描述，作者未在当前原型找到实现。'),
    st('Flock用Quest承载责任，@沟通不自动变委派','回到导读','控制面保存归属和验收，执行会话可替换。',[['责任与验收','Quest有目标、标准、唯一负责人，提交后待验收'],['空间边界','Channel限制上下文与权限，跨空间授权后建任务'],['主动约束','状态变化唤醒，抄送不唤醒，限制连续互叫'],['记忆检索','沿任务关系找证据，长内容保头尾和取回路径']],'文章中的Flock是作者实践；规划的文件记忆接口不等于全部落地。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const routes=[
    {x:45,id:'observations',title:'能长期办事，需要哪些产品控制？',sub:'十款路线、持续性、安全与商业判断',h:'yellow' as const},
    {x:295,id:'aaas',title:'离开电脑，哪部分工作交给云端？',sub:'执行位置、状态服务与Brain / Hands',h:'blue' as const},
    {x:545,id:'superagent',title:'并行做很多事，谁负责到底？',sub:'Router / Worker、任务授权与验收',h:'sage' as const},
  ];
  return <>
    <Heading title="把一项持续委托，接过多次会话、等待与设备切换" sub="原站独立Personal Agent专题，在第29章作扩展收录；并非原始章内的GOAI案例"/>
    <Card x={55} y={115} w={690} h={70} title="持续跟进采购：收到延期就准备替代方案，换供应商前必须问我" sub="跨两天与多次执行，任务和限制不能随窗口关闭而消失" hue="lavender"/>
    {routes.map(p=><Card key={p.id} x={p.x} y={285} w={210} h={95} title={p.title} sub={p.sub} hue={p.h} active onClick={()=>select?.('ch29-personal-'+p.id)}/>)}
    <SourceLink x={400} y={470} url={hub}>专题hub：产品观察、AgentScope服务架构与SuperAgent实践</SourceLink>
  </>;
}

function EvidenceLevel() {
  return <>
    <Heading title="三篇材料回答不同问题，不能合并成一种“已实现”" sub="读机制与责任边界，保留作者判断、厂商资料、原型分析和演进方向的区别"/>
    {[
      {x:45,t:'产品观察',a:'厂商资料与社区使用反馈',b:'作者体验和商业推演',c:'产品信息有发文时点限制',h:'yellow' as const},
      {x:295,t:'服务架构',a:'AgentScope自建服务路径',b:'部署边界与状态交接契约',c:'平台后续方向另行标注',h:'blue' as const},
      {x:545,t:'SuperAgent与Flock',a:'设计文档、原型与作者实践',b:'实现细节和合成实验分开',c:'未找到实现不包装为功能',h:'sage' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={130} w={210} h={275} title={p.t} hue={p.h}>
      <Caption x={p.x+105} y={195}>{p.a}</Caption>
      <Caption x={p.x+105} y={280}>{p.b}</Caption>
      <Caption x={p.x+105} y={365}>{p.c}</Caption>
    </DiagramZone>)}
    <Caption y={475}>不把产品亲测感受推成统一排名，不把原型吞吐实验推成真实团队收益</Caption>
  </>;
}

function Products() {
  return <>
    <Heading title="十款产品按责任路线读，不把名称列表当功能承诺" sub="下方归纳自原文时点；不是对当前版本、价格和可用范围的独立核实"/>
    {[
      {x:45,y:125,t:'外部可寻址身份',a:'Cue / Fo / Instinct',b:'邮箱、电话、支付或跨主体协调',h:'yellow' as const},
      {x:435,y:125,t:'应用生态与环境',a:'dots / Muse / Spark',b:'应用授权、工作区和持续任务',h:'blue' as const},
      {x:45,y:315,t:'任务与多角色组织',a:'Grok Bot / Manus',b:'分工、项目、工具与持续运行',h:'sage' as const},
      {x:435,y:315,t:'部署或记忆可管理',a:'OpenClaw / Today',b:'用户配置、记忆查看修订与删除',h:'lavender' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={p.y} w={320} h={115} title={p.t} hue={p.h}>
      <text x={p.x+160} y={p.y+45} fontSize={14} fontWeight={700} textAnchor="middle">{p.a}</text>
      <Caption x={p.x+160} y={p.y+85}>{p.b}</Caption>
    </DiagramZone>)}
    <Caption y={478}>多Bot不自动构成安全隔离，云电脑与独立身份也不自动保证任务可靠完成</Caption>
  </>;
}

function Delegation() {
  return <>
    <Heading title="长期委托由持久任务等待事件，不要求一次调用永不结束" sub="状态、身份、触发规则、批准与对外操作记录放在单次会话之外"/>
    <Card x={45} y={120} w={190} h={75} title="保存采购委托" sub="下周三前跟进，换供应商要审批" hue="blue"/>
    <Card x={310} y={120} w={190} h={75} title="延期邮件进入触发状态" sub="符合规则才唤醒调查" hue="yellow"/>
    <Card x={575} y={120} w={180} h={75} title="整理替代方案待批" sub="保存进度，用户离线也可等待" hue="sage"/>
    <Arrow points={[[235,157],[310,157]]}/><Arrow points={[[500,157],[575,157]]}/>
    <DiagramZone x={65} y={335} w={670} h={105} title="三类停止要分别表达" hue="peach">
      <Tiny x={195} y={390} w={190} label="暂停主任务"/>
      <Tiny x={400} y={390} w={190} label="停止某个子任务"/>
      <Tiny x={605} y={390} w={190} label="取消未来计划"/>
    </DiagramZone>
    <Caption y={480}>停止其中一项不会天然撤销另外两项，控制界面必须说明范围和实际状态</Caption>
  </>;
}

function Trust() {
  return <>
    <Heading title="记忆和权限都要可撤销，外部动作必须能验证" sub="长期服务扩大了影响时间，也让错误偏好和旧授权可能反复影响新任务"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="用户可管理的长期积累" hue="blue">
      <Caption x={207} y={180}>记忆来自哪次对话或项目</Caption>
      <Caption x={207} y={250}>作用范围、更新时间与过期规则</Caption>
      <Caption x={207} y={320}>查看、更正、删除与影响说明</Caption>
      <Caption x={207} y={375}>能回忆身份与遵守身份分别测试</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="执行侧不可绕过的控制" hue="peach">
      <Caption x={592} y={180}>动作和最终资源逐次授权</Caption>
      <Caption x={592} y={250}>真实凭证与模型上下文隔离</Caption>
      <Caption x={592} y={320}>撤权传到已经启动的任务</Caption>
      <Caption x={592} y={375}>查订单、邮件、文件与PR真实结果</Caption>
    </DiagramZone>
    <Caption y={475}>独立身份方便审计但不自动安全；不能用Agent的“我已经做好了”代替环境事实</Caption>
  </>;
}

function Business() {
  return <>
    <Heading title="作者把商业化分为两条方向，但这不是必然结局" sub="产品观察含主观判断与未独立横评的厂商资料，阅读时不要丢掉证据来源"/>
    <DiagramZone x={45} y={130} w={325} h={250} title="C端方向 · 作者观点" hue="yellow">
      <Caption x={207} y={185}>免费入口，交易佣金与广告</Caption>
      <Caption x={207} y={260}>建议与付费候选需透明区分</Caption>
      <Caption x={207} y={335}>依赖信任，不应偏离用户目标</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={130} w={325} h={250} title="B端方向 · 作者观点" hue="blue">
      <Caption x={592} y={185}>数字员工订阅、任务或成果计费</Caption>
      <Caption x={592} y={260}>深接数据、业务流程与角色权限</Caption>
      <Caption x={592} y={335}>价值必须扣除复核与接管成本</Caption>
    </DiagramZone>
    <Caption y={430}>Fo等厂商模拟测试有固定任务和配置，不是独立横评，也不等于真实客户全量完成率</Caption>
    <Caption y={478}>是否值得采用，测任务效果、隐私、总成本，以及用户为纠错而回来的次数</Caption>
  </>;
}

function Deployment() {
  return <>
    <Heading title="看Loop在哪里运行，才能分清两种沙箱部署" sub="同一种框架、SDK或托管入口，都可能采用其中任一种模式"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="Agent IN Sandbox" hue="blue">
      <DiagramZone x={70} y={170} w={275} h={185} title="任务Sandbox" hue="paper">
        <Card x={90} y={205} w={235} h={55} title="Harness + 工具编排" hue="lavender"/>
        <Card x={90} y={285} w={235} h={45} title="工作区、命令与依赖" hue="blue"/>
      </DiagramZone>
      <Caption x={207} y={385}>起步贴近本地，升级恢复需一起考虑</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="Sandbox as Tool" hue="sage">
      <Card x={455} y={170} w={275} h={55} title="外部服务中的Harness" hue="lavender"/>
      <Card x={455} y={300} w={275} h={55} title="独立Sandbox只执行工具" hue="sage"/>
      <Arrow points={[[592,225],[592,300]]} label="远程调用与结果"/>
      <Caption x={592} y={385}>可分开调度，新增网络与交接责任</Caption>
    </DiagramZone>
    <Caption y={475}>模型可以是远程API；部署服务的容器不一定是执行不可信代码的隔离沙箱</Caption>
  </>;
}

function Switching() {
  return <>
    <Heading title="换Brain与换Hands是两种独立操作" sub="本地Harness可用云状态，远端Harness也可调本地Hands；不能用一根迁移箭头概括"/>
    <DiagramZone x={45} y={120} w={710} h={115} title="Harness执行位置切换" hue="lavender">
      <Card x={65} y={155} w={200} h={55} title="本地Harness停止或撤权" hue="blue"/>
      <Card x={300} y={155} w={200} h={55} title="共享兼容状态与检查点" hue="yellow"/>
      <Card x={535} y={155} w={200} h={55} title="远端认领执行权继续" hue="sage"/>
      <Arrow points={[[265,182],[300,182]]}/><Arrow points={[[500,182],[535,182]]}/>
    </DiagramZone>
    <DiagramZone x={45} y={325} w={710} h={115} title="Hands工具执行端切换" hue="paper">
      <Caption x={400} y={370}>Brain可留原处；后续调用按能力、数据位置与权限改路由</Caption>
      <Caption x={400} y={415}>已派发工具仍用原executionId查询结算，不因切端重发</Caption>
    </DiagramZone>
    <Caption y={480}>本地文件无法随意重建时保留本机执行，但设备离线会让依赖它的步骤等待</Caption>
  </>;
}

function Suspend() {
  return <>
    <Heading title="挂起之前保存等待，恢复之前确认原工具结果" sub="任务执行权、工具物理进度和下一步就绪条件分别持久化"/>
    <StepBadge x={145} y={112} num={1}/><StepBadge x={400} y={112} num={2}/><StepBadge x={655} y={112} num={3}/>
    <Card x={45} y={155} w={200} h={90} title="保存授权调用意图" sub="固定参数、执行身份和executionId" hue="blue"/>
    <Card x={300} y={155} w={200} h={90} title="持久化检查点与等待" sub="确认成功后才释放推理实例" hue="yellow"/>
    <Card x={555} y={155} w={200} h={90} title="结果就绪取得执行权" sub="匹配原调用，应用结果继续任务" hue="sage"/>
    <Arrow points={[[245,200],[300,200]]}/><Arrow points={[[500,200],[555,200]]}/>
    <DiagramZone x={65} y={340} w={670} h={95} title="派发、确认与恢复的共同协议" hue="paper">
      <Caption x={400} y={380}>持久待发记录 / Outbox + 接收去重 + 结果到达与挂起相遇时重查就绪</Caption>
      <Caption x={400} y={416}>外部动作未知则先查询或转人工，不能认为“超时”代表“未发生”</Caption>
    </DiagramZone>
    <Caption y={480}>工具和工作区可有独立生命周期；释放推理实例不是销毁所有未完成执行</Caption>
  </>;
}

function Hosting() {
  return <>
    <Heading title="框架、服务层与平台各自交付一层，不相互代替" sub="原文以自建AgentScope服务通过高代码镜像部署AgentCore为实施路径"/>
    <DiagramZone x={45} y={120} w={710} h={90} title="AgentScope · Agent如何工作" hue="lavender">
      <Caption x={400} y={170}>Context、Memory、工作区、Skill、子任务、文件系统与交互</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={260} w={710} h={90} title="自建服务 · 工作怎样跨请求交付" hue="blue">
      <Caption x={400} y={310}>可靠受理、持久状态、执行权、调度、工具交接、权限与业务验收</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={400} w={710} h={65} title="AgentCore · 应用承载与接入" hue="yellow">
      <Caption x={400} y={440}>镜像、端口、角色、网络、资源、调用与观测；后端存储和工具端按方案连接</Caption>
    </DiagramZone>
    <Arrow points={[[400,210],[400,260]]}/><Arrow points={[[400,350],[400,400]]}/>
    <Caption y={492}>独立云端状态服务和统一生命周期平台含演进方向，部署成功不证明这些能力全部已具备</Caption>
  </>;
}

function Router() {
  return <>
    <Heading title="Router管连续性，Worker管独立任务的并发" sub="中心只看任务间关系，不亲自执行具体工作，避免重成一个深入细节的Team Lead"/>
    <Card x={45} y={120} w={170} h={70} title="Trigger事件" sub="消息、PR评论、CI等" hue="yellow"/>
    <Card x={310} y={120} w={190} h={70} title="规则Fast Path / 模型判断" sub="已有订阅优先直通Worker" hue="blue"/>
    <Card x={595} y={120} w={160} h={70} title="Router" sub="统一对人沟通与协调" hue="lavender"/>
    <Arrow points={[[215,155],[310,155]]}/><Arrow points={[[500,155],[595,155]]}/>
    <DiagramZone x={65} y={315} w={670} h={125} title="每项工作自己的Session与执行上下文" hue="paper">
      <Card x={90} y={355} w={180} h={55} title="Worker修Bug" hue="blue"/>
      <Card x={310} y={355} w={180} h={55} title="Worker写方案" hue="yellow"/>
      <Card x={530} y={355} w={180} h={55} title="Worker跑数据" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[675,190],[675,255],[400,255],[400,315]]}/>
    <Caption y={480}>合成负载压测支持调度取舍，不证明真实团队必然同等提速，也要计算新增Token代价</Caption>
  </>;
}

function Window() {
  return <>
    <Heading title="近期内容放窗口，低频内容留引用，长工具变事件" sub="Inline / Spill按局部性管理有限窗口；链式召回沿事件、Thread和Worker记录找下一跳"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="上下文像Cache管理" hue="blue">
      <Card x={70} y={165} w={275} h={60} title="Inline：近期最相关片段" sub="省去一次查找，仍受预算限制" hue="blue"/>
      <Card x={70} y={290} w={275} h={60} title="Spill：摘要、ID与取回路径" sub="低频历史在窗口外按引用展开" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="推理步保持短，消息才早处理" hue="sage">
      <Card x={455} y={165} w={275} h={60} title="start工具立即返执行身份" sub="后台完成后再投递结果事件" hue="sage"/>
      <Card x={455} y={290} w={275} h={60} title="新要求在下一推理步进入" sub="需要时stop原操作，不能只收不处理" hue="peach"/>
    </DiagramZone>
    <Caption y={475}>异步全双工不是模型同时思考；近期引用召回不等于解决跨月长期记忆</Caption>
  </>;
}

function Ticket() {
  return <>
    <Heading title="Ticket说明做哪件事，Mandate说明凭什么可以做" sub="授权凭证独立于任务终态，旧任务重新启动时仍需检查当前规则与范围"/>
    <DiagramZone x={45} y={120} w={710} h={130} title="模型提出请求，确定性核心是唯一状态写入者" hue="paper">
      <Card x={65} y={160} w={190} h={65} title="Router接单提议" sub="不直接修改权威Ticket" hue="lavender"/>
      <Card x={305} y={160} w={190} h={65} title="核心检查" sub="规则版本、权限、参数、当前状态" hue="blue"/>
      <Card x={545} y={160} w={190} h={65} title="Ticket + Mandate" sub="工作归属与授权分别记账" hue="yellow"/>
      <Arrow points={[[255,192],[305,192]]}/><Arrow points={[[495,192],[545,192]]}/>
    </DiagramZone>
    <DiagramZone x={65} y={340} w={670} h={95} title="先记账再动手" hue="sage">
      <Caption x={400} y={380}>状态与待发动作一并提交 → Outbox派发 → 按原身份确认结果</Caption>
      <Caption x={400} y={415}>新主动规则先试运行只记判断，核对证据后再放开实际执行</Caption>
    </DiagramZone>
    <Caption y={480}>当前原型单机单仓库，命令包装非隔离边界；文章原理中的Watchdog未被作者找到实现</Caption>
  </>;
}

function Flock() {
  return <>
    <Heading title="Flock：沟通是@，正式委派是Quest，完成还需验收" sub="下面是文章作者报告的协同空间实践；并非DSH原型中的所有机制"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="控制面 · 比会话更持久" hue="yellow">
      <Tiny x={207} y={175} w={275} label="Quest：目标、标准、唯一负责人"/>
      <Tiny x={207} y={250} w={275} label="提交一版结果 → 待验收 → 认可或退回"/>
      <Caption x={207} y={325}>父子任务与依赖形成工作关系图</Caption>
      <Caption x={207} y={375}>沿关系取证，不把长历史全塞窗口</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="执行面 · 轮次和会话可替换" hue="blue">
      <Caption x={592} y={175}>Channel限定上下文与权限</Caption>
      <Caption x={592} y={245}>@只沟通，正式建单才领执行权</Caption>
      <Caption x={592} y={315}>抄送不唤醒，约束连续互相调用</Caption>
      <Caption x={592} y={375}>验收独立上下文且不持执行权限</Caption>
    </DiagramZone>
    <Caption y={475}>被唤醒不等于被委派；规划中的文件式记忆接口和已实现任务链检索要分开看</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch29-personal-index':[
    {label:'持续采购委托与三篇Personal专题可点击入口',render:(_p,select)=><Index select={select}/>},
    {label:'产品观察 服务架构 原型实践三种证据层次',render:()=> <EvidenceLevel/>},
  ],
  'llm-ch29-personal-observations':[
    {label:'原文十款Personal产品四类路线与时点边界',render:()=> <Products/>},
    {label:'采购委托事件唤醒等待与三种独立停止范围',render:()=> <Delegation/>},
    {label:'记忆可管理和逐次授权 外部完成事实的边界',render:()=> <Trust/>},
    {label:'C端与B端商业路线作者判断 厂商测试和真实收益边界',render:()=> <Business/>},
  ],
  'llm-ch29-personal-aaas':[
    {label:'Agent IN Sandbox与Sandbox as Tool实际Loop位置对照',render:()=> <Deployment/>},
    {label:'Harness执行权交接与Hands后续调用路由的独立切换',render:()=> <Switching/>},
    {label:'长工具意图持久化 等待挂起 结果恢复与未知核实',render:()=> <Suspend/>},
    {label:'AgentScope行为 自建服务协议 AgentCore承载三层职责',render:()=> <Hosting/>},
  ],
  'llm-ch29-personal-superagent':[
    {label:'Router连续性 Worker独立并发 规则和订阅事件直通',render:()=> <Router/>},
    {label:'Inline Spill链式引用与异步工具保持短推理步',render:()=> <Window/>},
    {label:'Ticket Mandate确定核心 Outbox和主动规则试运行',render:()=> <Ticket/>},
    {label:'Flock Quest责任验收 控制执行分离 Channel与@语义',render:()=> <Flock/>},
  ],
};
