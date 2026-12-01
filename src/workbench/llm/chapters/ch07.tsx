import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoActorPlatform,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type SelectLesson,type IllustrationPages} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-07.html';
const guide='https://aliyun.github.io/ai-agent-handbook/run/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
  {id:'ch07-guide',title:'本章导读',scene:'llm-ch07-guide',isOverview:true,sourceUrl:guide,steps:[
    {title:'本地能跑，为什么上线后既贵又容易丢任务？',anchor:'展开工作空间',lead:'执行环境要同时满足真实操作、任务续行与资源控制。',points:[{label:'工具执行',text:'脚本、浏览器与桌面要返回可检查的运行结果'},{label:'持续项目',text:'会话、任务状态与工作区不能依赖单个实例'},{label:'规模服务',text:'独立尝试、等待成本与回收必须一起设计'}],takeaway:'先把一条任务的执行、等待、续行和回收跑稳，再按瓶颈扩大并发。'},
  ]},
  {id:'ch07-space',title:'7.1 沙箱部署关系',scene:'llm-ch07-space',sourceUrl:source,steps:[
    {title:'沙箱提供可编程工作空间，不止是一个命令接口',anchor:'分清部署位置',lead:'计算、文件、依赖和操作入口共同决定实际执行能力。',points:[{label:'环境内容',text:'用户空间、资源、文件、语言依赖和工具入口'},{label:'控制边界',text:'网络、凭证、挂载、隔离与生命周期分别明确'},{label:'适用任务',text:'路径需要探索时用沙箱，固定业务动作可直调 API'}],takeaway:'验收沙箱同时检查依赖、挂载、服务、命令通道和结果回传。'},
    {title:'use 与 in 是部署关系，评测是另一维度',anchor:'让运行来反馈',lead:'编排在沙箱外或内，都可以用于训练和评测。',points:[{label:'use sandbox',text:'外部编排按步骤调用环境中的代码或浏览器'},{label:'in sandbox',text:'Agent 进程与主要工具链共享持续项目环境'},{label:'RL / Eval',text:'强调批量交互、重置、独立尝试与可比较结果'}],takeaway:'按任务所需持续进程与共享文件选择 use 或 in，评测策略另行设计。'},
    {title:'执行反馈改变下一步，验收确认业务结果',anchor:'跨工具用文件',lead:'沙箱返回证据，编排选择动作，验收判定结果。',animated:true,points:[{label:'判断',text:'模型与编排根据目标选择命令和下一步'},{label:'执行',text:'环境返回退出码、错误、文件变化与页面结果'},{label:'验收',text:'测试、规则、评测器或用户核对实际交付'}],takeaway:'用测试、页面与文件变化核对结果，把失败反馈送回编排继续修正。'},
  ]},
  {id:'ch07-tools',title:'7.2 跨工具共享工作区',scene:'llm-ch07-tools',sourceUrl:source,steps:[
    {title:'数据处理用输入、脚本和产物串起证据',anchor:'同目录接力',lead:'沙箱让动态处理可执行，也让分析结论可复核。',points:[{label:'探索',text:'检查样本和异常值，再编写清洗与统计脚本'},{label:'修正',text:'错误回送任务循环，修正字段映射或计算逻辑'},{label:'交付',text:'保留输入版本、脚本、必要日志与输出文件'}],takeaway:'保留输入版本和脚本，独立核对统计范围、关键数值与交付文件。'},
    {title:'AIO 把下载、处理、预览放到同一任务目录',anchor:'承载工具依赖',lead:'共享工作区减少传文件和对路径的衔接成本。',points:[{label:'工具协作',text:'浏览器下载，代码读取，生成页面再浏览检查'},{label:'共享边界',text:'同任务按需共享，不同租户项目仍应隔离'},{label:'组合代价',text:'跨工具收益要覆盖镜像体积、启动和维护成本'}],takeaway:'先比较跨工具交接收益，再承担组合镜像、启动和维护成本。'},
    {title:'MCP 与 Skill 的描述后面，仍有真实运行依赖',anchor:'找回同一项目',lead:'协议适配负责连接，沙箱承载进程、依赖与文件。',points:[{label:'能力约定',text:'MCP 定义发现调用，Skill 提供方法步骤脚本'},{label:'依赖环境',text:'语言、CLI、文件与浏览器随版本化模板启动'},{label:'按需供给',text:'按用户任务分配，空闲时回收或休眠'}],takeaway:'将工具依赖固化为版本化模板，应用验收结果，平台管理环境供给。'},
  ]},
  {id:'ch07-long',title:'7.3 会话续行与接管',scene:'llm-ch07-long',sourceUrl:source,steps:[
    {title:'稳定会话找环境，可信身份找工作区',anchor:'把唤醒留外面',lead:'请求到实例、身份到数据，是两类独立映射。',points:[{label:'会话亲和',text:'稳定逻辑标识解析到当前环境，不绑定临时地址'},{label:'数据挂载',text:'服务端校验租户用户项目归属，再挂载目录'},{label:'恢复核对',text:'核对任务状态、文件、依赖版本和归属完整性'}],takeaway:'挂载前核对归属和必要版本，失败就阻断，任务事实由状态服务接回。'},
    {title:'先保存继续点，再让沙箱休眠',anchor:'拒绝旧端写入',lead:'唤醒入口在沙箱外，休眠中的 Agent 不继续工作。',animated:true,points:[{label:'进入等待',text:'检查在途工作，保存继续点和等待条件'},{label:'外部唤醒',text:'路由、定时器或消息入口接到事件后恢复环境'},{label:'恢复验收',text:'检查文件、进程、端口、凭证与外部连接'}],takeaway:'休眠前保存接点并检查在途工作，唤醒后重验连接、凭据和服务可用性。'},
    {title:'失去心跳，不代表旧实例已停止写入',anchor:'从快照开分支',lead:'接管前必须阻止旧执行者继续影响受保护状态。',points:[{label:'故障分类',text:'存储故障先恢复存储，反复重建实例无效'},{label:'围栏机制',text:'写入入口拒绝旧执行代次，而非只更新编号'},{label:'外部结果',text:'按原操作标识核对，结果不明时等待或人工处理'}],takeaway:'在受保护写入口拒绝旧代次，外部操作按原 ID 查明结果后再续行。'},
  ]},
  {id:'ch07-eval',title:'7.4 快照分叉与评测',scene:'llm-ch07-eval',sourceUrl:source,steps:[
    {title:'模板定起点，快照留进度，分叉开独立尝试',anchor:'重置全部初态',lead:'一次准备可供多次探索，但分支写入必须隔离。',points:[{label:'Template',text:'固化系统、工具、依赖版本与启动参数'},{label:'Snapshot',text:'保存指定范围的文件或内存，复用已完成准备'},{label:'Fork',text:'从同一快照创建独立可写分支，比较补丁轨迹'}],takeaway:'从可信快照派生私有写层，比较各分支补丁与测试再决定合并。'},
    {title:'重置沙箱，不会自动撤回已经发出的消息',anchor:'保护独立评分',lead:'可比较的初始条件必须覆盖任务相关的外部状态。',points:[{label:'Reset',text:'恢复约定起点，避免上一轮改动污染下一轮'},{label:'外部状态',text:'数据库、消息和业务动作需要独立重置机制'},{label:'隔离条件',text:'使用测试租户或数据副本，分支独立写入'}],takeaway:'为评测定义外部数据重置，避免文件恢复而数据库或消息状态仍留在上一轮。'},
    {title:'环境返回证据，独立评测系统计算得分',anchor:'比较等待成本',lead:'有效轨迹吞吐与模型能力，需要分别归因。',points:[{label:'证据采集',text:'观察、动作、退出码、截图、差异与运行轨迹'},{label:'独立评分',text:'评分规则和关键验证材料不能由执行者改写'},{label:'故障归因',text:'区分环境未就绪与 Agent 未完成，分阶段计时'}],takeaway:'保护评分规则不被执行者改写，环境故障与任务失败分开统计。'},
  ]},
  {id:'ch07-resource',title:'7.5 等待成本与弹性',scene:'llm-ch07-resource',sourceUrl:source,steps:[
    {title:'状态保留越多，等待成本和恢复代价越要权衡',anchor:'算到真正可用',lead:'运行、暂停、休眠与文件重建保留的内容不同。',points:[{label:'持续与暂停',text:'前者保持资源，后者通常仍保留内存状态'},{label:'休眠与重建',text:'持久化后释放执行资源，或仅存文件重启进程'},{label:'决策依据',text:'等待时长、恢复频率、状态大小与保留期限'}],takeaway:'按等待长度、恢复频率和状态大小，比较完整周期资源费用与恢复开销。'},
    {title:'首次可用从申请算到工具和项目都就绪',anchor:'有界弹性供给',lead:'镜像准备快，不代表完整任务的响应就快。',points:[{label:'冷启动',text:'排队、分配、镜像、挂载和服务初始化全部计时'},{label:'提前准备',text:'镜像缓存与实例预热分别减少不同阶段等待'},{label:'任务绑定',text:'身份、挂载和恢复检查不能被预热省略'}],takeaway:'首次可用计时直到身份、工作区、依赖和服务就绪，同时标出并发与缓存条件。'},
    {title:'扩容要有上限，缩容要等任务到可恢复点',anchor:'分清三层责任',lead:'容量不是只看 CPU，还要看整条资源链。',points:[{label:'容量核对',text:'内存、子进程、连接、存储、网络与模型配额'},{label:'有界负载',text:'单实例并发与池规模分别限额，排队或明确拒绝'},{label:'安全回收',text:'先停止接新工作，再等在途完成或保存继续点'}],takeaway:'限制实例并发和资源池上限，缩容先排空新工作，再等可恢复点清理。'},
  ]},
  {id:'ch07-platform',title:'7.6 平台分工与验收',scene:'llm-ch07-platform',sourceUrl:source,steps:[
    {title:'编排、Runtime、Sandbox，职责清楚即可组合部署',anchor:'选隔离与入口',lead:'任务语义、生命周期和执行环境是三类责任。',points:[{label:'Harness',text:'持目标上下文，决定动作、委派和终止'},{label:'Runtime',text:'把任务组织为可启动、等待、取消和恢复的过程'},{label:'Sandbox',text:'提供计算工具环境，执行动作并返回证据'}],takeaway:'约定状态保存、取消和恢复接口，交付物与必要记录独立于计算实例保留。'},
    {title:'接入接口不决定隔离强度，也不决定运营责任',anchor:'演练整段任务',lead:'后端隔离、开发入口与托管方式是不同选择。',points:[{label:'隔离后端',text:'容器、用户态内核、MicroVM 各有边界与兼容代价'},{label:'接入入口',text:'SDK/API 面向应用，Kubernetes 资源面向平台'},{label:'实际权限',text:'网络、文件、挂载、日志都要落实身份边界'}],takeaway:'把后端隔离、SDK 或集群入口、运营归属分开选择，再验证完整生命周期。'},
    {title:'用完整任务链，验证环境是否真的带来收益',anchor:'进入状态存储',lead:'时延、成本、续行和产物验收必须使用同一任务口径。',points:[{label:'任务基线',text:'工具从输入到产物，长任务从等待到续行交付'},{label:'故障验证',text:'退出、取消、错挂载、旧实例回归和旧任务恢复'},{label:'成本口径',text:'失败重试、存储、网络、预热都计入成功任务成本'}],takeaway:'用真实任务演练退出、错挂载、取消、旧端回归和旧快照升级，按成功任务算成本。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="项目还没做完，实例却没了；一直保活，又贵在哪？" sub="从一个可工作的环境出发，再解决跨工具、等待续行、并行尝试与生产运营"/>
    <ArtifactWindow x={53} y={107} w={694} h={99} title="同一个项目的四个时刻" hue="paper"><SlotTape x={75} y={154} cells={[
      {text:'执行：修改与测试',w:162,hue:'blue'},{text:'等待：人还没回来',w:162,hue:'yellow'},{text:'续行：已有成果要在',w:162,hue:'sage'},{text:'交付：文件另行保留',w:162,hue:'lavender'}
    ]}/>
    </ArtifactWindow>
    <Card x={50} y={235} w={325} h={58} title="一个命令接口，为什么还不能算能工作？" sub="7.1 工作空间、部署关系与执行反馈" hue="blue" onClick={jump('ch07-space')}/>
    <Card x={425} y={235} w={325} h={58} title="下载、计算、预览，为何总在搬文件？" sub="7.2 共享工作区与真实工具依赖" hue="sage" onClick={jump('ch07-tools')}/>
    <Card x={50} y={322} w={325} h={58} title="实例换了，怎样接回同一个项目？" sub="7.3 归属映射、外部唤醒与围栏" hue="yellow" onClick={jump('ch07-long')}/>
    <Card x={425} y={322} w={325} h={58} title="同一项目试十种方案，如何互不覆盖？" sub="7.4 模板、快照、分叉与重置" hue="lavender" onClick={jump('ch07-eval')}/>
    <Card x={50} y={409} w={325} h={58} title="该休眠还是保活，扩容之后又卡在哪？" sub="7.5 等待成本、就绪边界与弹性容量" hue="peach" onClick={jump('ch07-resource')}/>
    <Card x={425} y={409} w={325} h={58} title="SDK 接通了，谁负责故障后的整段任务？" sub="7.6 平台分工、隔离后端与验收" hue="blue" onClick={jump('ch07-platform')}/>
  </>;
}

function Anatomy() {
  return <>
    <Heading title="沙箱把运行条件组织为一份按任务分配的空间" sub="创建、连接、执行、保留、回收分别明确；固定业务查询可以直接调用窄 API"/>
    <ArtifactWindow x={53} y={112} w={694} h={309} title="Sandbox · /tasks/project-a" hue="blue">
      <SlotTape x={75} y={165} cellH={39} cells={[
        {text:'计算与用户空间',w:176,hue:'blue'},{text:'进程 / CPU / 内存 / 文件系统',w:472}
      ]}/>
      <SlotTape x={75} y={218} cellH={39} cells={[
        {text:'项目与依赖',w:176,hue:'yellow'},{text:'源码目录 / 解释器 / 解析库 / 构建工具',w:472}
      ]}/>
      <SlotTape x={75} y={271} cellH={39} cells={[
        {text:'操作与观察',w:176,hue:'sage'},{text:'Shell / Browser / Desktop → 返回文件与页面结果',w:472}
      ]}/>
      <SlotTape x={75} y={347} cellH={42} cells={[
        {text:'授权挂载',w:162,hue:'peach'},{text:'网络出口',w:162,hue:'peach'},{text:'短期凭据',w:162,hue:'yellow'},{text:'状态与观测',w:162,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={473}>通道能连上以后，还要确认依赖可运行、文件可读取、服务可启动、结果能返回</Caption>
  </>;
}

function Relations() {
  return <>
    <Heading title="use 与 in 改变进程位置，RL / Eval 改变使用方式" sub="两种部署关系都可训练评测，短调用或长项目也不被某一种位置锁定"/>
    <DiagramZone x={45} y={119} w={335} h={246} title="Agent use sandbox" hue="paper">
      <Card x={65} y={166} w={120} h={57} title="外部编排" sub="Model / Harness" hue="lavender"/>
      <ArtifactWindow x={230} y={157} w={128} h={133} title="沙箱" hue="blue"><SlotTape x={243} y={208} cellH={35} cells={[
        {text:'命令与页面',w:100,hue:'blue'}
      ]}/>
    </ArtifactWindow>
      <Arrow points={[[189,195],[225,195]]}/>
      <Caption x={212} y={335}>已有应用逐步增加执行能力</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={119} w={335} h={246} title="Agent in sandbox" hue="blue">
      <ArtifactWindow x={440} y={157} w={292} h={133} title="沙箱内共享同一项目" hue="blue"><SlotTape x={457} y={208} cellH={35} cells={[
        {text:'Agent 进程',w:128,hue:'lavender'},{text:'工具与工作区',w:128,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
      <Caption x={587} y={335}>模型推理仍可由远端服务提供</Caption>
    </DiagramZone>
    <SlotTape x={75} y={419} label="训练与评测叠加在任一种部署之上" cells={[
      {text:'批量独立交互',w:216,hue:'yellow'},{text:'轨迹 / 结果采集',w:216,hue:'sage'},{text:'Reset / 可比较初态',w:216,hue:'blue'}
    ]}/>
  </>;
}

function Feedback({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="模型看到错误与页面变化以后，才决定下一次修改" sub="编排掌握任务语义；沙箱执行实际命令；业务验收确认结果是否符合目标"/>
    <IsoCubeBlock x={0} y={0} originX={160} originY={222} unit={25} dx={2} dy={2} title="编排判断" glyph="model" spec="修网页 / 选择下一步"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={222} unit={25} dx={2} dy={2} title="执行环境" glyph="cpu" spec="写文件 / 测试 / 浏览器" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(207,238),point(592,238)]} active arrow paused={paused} label="受控命令与文件操作"/>
    <ArtifactWindow x={262} y={351} w={276} h={90} title="本次实际返回" hue="yellow"><SlotTape x={280} y={395} cellH={30} cells={[
      {text:'错误',w:80,hue:'peach'},{text:'Diff',w:80,hue:'blue'},{text:'页面结果',w:80,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(640,276),point(640,395),point(543,395)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(257,395),point(160,395),point(160,276)]} active arrow paused={paused}/>
    <StageLegend x={48} y={474} items={[{label:'命令与运行反馈',color:'#f3d478'},{label:'验收再决定交付',color:'#a6c8a3'}]}/>
  </>;
}

function DataWork() {
  return <>
    <Heading title="列名不统一时，让脚本读取实际样本再修正映射" sub="经营数据分析保留输入、处理过程和输出，结论才可复核"/>
    <ArtifactWindow x={52} y={118} w={318} h={282} title="用户提交的文件样本" hue="blue"><SlotTape x={73} y={174} cellH={38} cells={[
      {text:'文件 A',w:88,hue:'blue'},{text:'customer_id / amount',w:184}
    ]}/>
    <SlotTape x={73} y={233} cellH={38} cells={[
      {text:'文件 B',w:88,hue:'yellow'},{text:'客户编号 / 金额',w:184}
    ]}/>
    <Caption x={211} y={332}>先确认行数、数据范围与异常值</Caption><Caption x={211} y={376}>不是把两个文件直接按列序拼接</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={118} w={318} h={282} title="脚本与交付结果" hue="sage"><SlotTape x={451} y={174} cellH={38} cells={[
      {text:'字段映射',w:276,hue:'yellow'}
    ]}/>
    <Arrow points={[[589,216],[589,253]]}/>
    <SlotTape x={451} y={258} cellH={38} cells={[
      {text:'统计结果',w:138,hue:'sage'},{text:'图表文件',w:138,hue:'blue'}
    ]}/>
    <Caption x={589} y={354}>错误返回后修正逻辑，再运行并核对</Caption></ArtifactWindow>
    <Arrow points={[[374,258],[425,258]]}/>
    <Caption y={470}>交付包绑定输入版本、执行脚本与必要日志，验收数据范围与关键统计</Caption>
  </>;
}

function SharedWorkspace() {
  return <>
    <Heading title="下载、处理与预览围绕同一任务目录交接" sub="AIO 让工具共享需要协作的文件，租户和项目边界仍各自保持"/>
    <StepBadge x={155} y={111} num={1}/>
    <StepBadge x={400} y={111} num={2}/>
    <StepBadge x={645} y={111} num={3}/>
    <ArtifactWindow x={48} y={149} w={218} h={128} title="Browser 下载" hue="blue"><SlotTape x={67} y={204} cellH={38} cells={[
      {text:'data.csv',w:178,hue:'blue'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={149} w={218} h={128} title="代码处理" hue="lavender"><SlotTape x={310} y={204} cellH={38} cells={[
      {text:'report.html',w:178,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={149} w={218} h={128} title="Browser 预览" hue="sage"><SlotTape x={553} y={204} cellH={38} cells={[
      {text:'页面与导出文件',w:178,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Arrow points={[[270,213],[287,213]]}/>
    <Arrow points={[[513,213],[530,213]]}/>
    <ArtifactWindow x={53} y={352} w={694} h={89} title="/task/project · 同一份工作文件" hue="yellow"><SlotTape x={75} y={397} cellH={30} cells={[
      {text:'下载文件',w:216,hue:'blue'},{text:'处理脚本',w:216,hue:'lavender'},{text:'报告 / 截图 / 导出物',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Arrow points={[[155,281],[155,346]]}/>
    <Arrow points={[[400,281],[400,346]]}/>
    <Arrow points={[[645,346],[645,281]]}/>
    <Caption y={474}>简单代码任务优先轻模板；组合环境的收益要覆盖镜像、启动与维护成本</Caption>
  </>;
}

function ToolRuntime() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="stdio 工具还需要一个真的能启动的进程环境" sub="MCP 负责能力连接，Skill 提供方法；语言、CLI、文件与浏览器仍要有人承载"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={225} unit={25} dx={2} dy={2} title="调用方" glyph="model" spec="远程工具请求"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={225} unit={25} dx={2} dy={2} title="协议适配" glyph="server" spec="远程 RPC ↔ stdio" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={225} unit={25} dx={2} dy={2} title="工具进程" glyph="cpu" spec="沙箱内依赖与工作区" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,241),point(352,241)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,241),point(597,241)]} active arrow paused/>
    <SlotTape x={75} y={368} label="同一套生命周期供给，不同工具版本与用户数据保持隔离" cells={[
      {text:'启动',w:162,hue:'blue'},{text:'连接使用',w:162,hue:'sage'},{text:'无人使用时休眠',w:162,hue:'yellow'},{text:'回收或按需扩容',w:162,hue:'peach'}
    ]}/>
    <Caption y={469}>适配层不负责安装依赖；环境进程活着也不代表工具结果已通过业务验收</Caption>
  </>;
}

function Mapping() {
  return <>
    <Heading title="Session 找当前环境，身份决定能挂哪份项目文件" sub="容器地址可以变，逻辑入口和工作区身份保持稳定；任务事实单独保存"/>
    <ArtifactWindow x={53} y={116} w={694} h={112} title="两类独立映射" hue="blue"><SlotTape x={75} y={167} cells={[
      {text:'稳定 Session → 当前环境',w:324,hue:'blue'},{text:'租户 / 用户 / 项目 → 工作区归属',w:324,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={298} w={330} h={137} title="工作区 · 已有成果" hue="yellow"><SlotTape x={75} y={351} cellH={35} cells={[
      {text:'源码 / 依赖 / 中间制品',w:284,hue:'yellow'}
    ]}/>
    <Caption x={218} y={413}>挂载只恢复覆盖范围内的文件</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={298} w={318} h={137} title="Task · 权威进度" hue="sage"><SlotTape x={450} y={351} cellH={35} cells={[
      {text:'目标 / 已做动作 / 外部结果',w:276,hue:'sage'}
    ]}/>
    <Caption x={589} y={413}>恢复后重新读取、核对进度</Caption></ArtifactWindow>
    <Arrow points={[[218,232],[218,292]]}/>
    <Arrow points={[[589,232],[589,292]]}/>
    <Caption y={475}>归属不符、挂载失败或版本缺失就阻断，不能把空目录当恢复成功</Caption>
  </>;
}

function SleepLoop({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'Task 状态',value:'等待用户',tone:'yellow'},{label:'沙箱状态',value:'休眠中'},{label:'唤醒入口',value:'沙箱之外',tone:'sage'}]}/>
    <Caption y={103}>先保存继续点与在途事实，外部事件到达后再恢复环境</Caption>
    <IsoCubeBlock x={0} y={0} originX={160} originY={222} unit={25} dx={2} dy={2} title="原执行环境" glyph="server" spec="休眠时不运行 Loop" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={222} unit={25} dx={2} dy={2} title="外部入口" glyph="queue" spec="请求 / 消息 / 定时器" tone="sage"/>
    <ArtifactWindow x={269} y={350} w={262} h={90} title="Runtime 唤醒与可用性检查" hue="blue"><Caption y={405}>文件、进程、端口、连接与凭据</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(640,276),point(640,396),point(536,396)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(264,396),point(160,396),point(160,276)]} active arrow paused={paused}/>
    <SlotTape x={284} y={184} cells={[
      {text:'继续点持久化',w:232,hue:'yellow'}
    ]}/>
    <StageLegend x={48} y={474} items={[{label:'外部事件唤醒后续行',color:'#f3d478'},{label:'重要增量持续保存',color:'#a6c8a3'}]}/>
  </>;
}

function Takeover() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="失联只是看不见，旧进程重新出现时还可能写" sub="接管后撤销旧执行权，写入入口实际校验代次；存储故障应先恢复存储"/>
    <IsoCubeBlock x={0} y={0} originX={160} originY={218} unit={25} dx={2} dy={2} title="旧实例" glyph="server" spec="执行代次 8" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={218} unit={25} dx={2} dy={2} title="新实例" glyph="server" spec="取得代次 9" tone="sage"/>
    <ArtifactWindow x={269} y={331} w={262} h={104} title="受保护的写入端" hue="yellow"><SlotTape x={288} y={381} cellH={34} cells={[
      {text:'当前有效代次 = 9',w:224,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(160,272),point(160,386),point(264,386)]} active arrow muted dashed paused/>
    <IsoFlow originY={280} unit={25} points={[point(640,272),point(640,386),point(536,386)]} active arrow paused/>
    <VerdictBadge x={63} y={309} ok={false} text="代次 8 写入拒绝"/>
    <VerdictBadge x={566} y={309} ok text="代次 9 可写"/>
    <Caption y={475}>外部构建结果不明时，用原构建 ID 查询；围栏不会替你撤销已发出的动作</Caption>
  </>;
}

function Fork() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="从准备好的快照出发，分支只写自己的空间" sub="Template 定义起点，Snapshot 保留准备成果，Fork 分出独立尝试"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={230} unit={25} dx={2} dy={2} title="模板 v3" glyph="memory" spec="仓库 / 依赖 / 基础测试" tone="accent"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={230} unit={25} dx={2} dy={2} title="环境快照" glyph="db" spec="共享未改内容" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={183} unit={23} dx={2} dy={2} title="尝试 A" glyph="cpu" spec="私有文件与进程"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={354} unit={23} dx={2} dy={2} title="尝试 B" glyph="cpu" spec="独立端口与变更" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,246),point(352,246)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,246),point(537,246),point(537,199),point(600,199)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,246),point(537,246),point(537,370),point(600,370)]} active arrow paused/>
    <ArtifactWindow x={53} y={359} w={431} h={80} title="Harness 比较与合并" hue="paper"><Caption x={268} y={413}>收集补丁、测试与轨迹，再作协作判断</Caption></ArtifactWindow>
    <Caption y={477}>分叉收益取决于准备成本、快照大小、分叉次数与恢复开销</Caption>
  </>;
}

function Reset() {
  return <>
    <Heading title="环境回到快照，外部数据库却可能还留着上一轮写入" sub="Reset 应覆盖任务初态的全部相关条件，防止前一次尝试污染后一次"/>
    <ArtifactWindow x={52} y={121} w={330} h={285} title="只重置环境" hue="peach"><SlotTape x={74} y={179} cells={[
      {text:'文件已恢复',w:142,hue:'sage'},{text:'外部动作未撤销',w:142,hue:'peach'}
    ]}/>
    <Caption x={218} y={282}>共享可写挂载继续传播改动</Caption><VerdictBadge x={89} y={341} ok={false} text="下一轮并非同一初始条件"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={121} w={318} h={285} title="完整重置契约" hue="sage"><SlotTape x={450} y={179} cells={[
      {text:'分支私有写层',w:138,hue:'blue'},{text:'独立测试租户',w:138,hue:'sage'}
    ]}/>
    <Caption x={589} y={282}>外部数据副本或明确的重置流程</Caption><VerdictBadge x={466} y={341} ok text="验证可比较的完整起点"/>
    </ArtifactWindow>
    <Caption y={471}>环境快照保存执行条件，模型训练检查点保存权重与优化器，两者不同</Caption>
  </>;
}

function Scoring() {
  return <>
    <Heading title="执行者可以改项目，不能顺手改掉评分规则" sub="环境只返回观察和轨迹，独立评测系统据此定义成功、得分与奖励"/>
    <ArtifactWindow x={52} y={119} w={330} h={284} title="执行者可写范围" hue="blue"><SlotTape x={74} y={175} cells={[
      {text:'项目代码',w:142,hue:'lavender'},{text:'运行脚本',w:142,hue:'blue'}
    ]}/>
    <Arrow points={[[216,221],[216,272]]}/>
    <SlotTape x={74} y={277} cells={[
      {text:'退出码 / 页面 / 差异',w:284,hue:'yellow'}
    ]}/>
    <Caption x={218} y={375}>记录动作与结果的因果轨迹</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={119} w={318} h={284} title="独立保护的验收侧" hue="sage"><SlotTape x={450} y={175} cells={[
      {text:'评分规则',w:138,hue:'sage'},{text:'关键验证材料',w:138,hue:'yellow'}
    ]}/>
    <VerdictBadge x={471} y={271} ok={false} text="执行者不可写"/>
    <Caption x={589} y={349}>分开记录环境故障与任务失败</Caption><Caption x={589} y={381}>再比较有效轨迹吞吐</Caption></ArtifactWindow>
    <Arrow points={[[386,299],[425,299]]}/>
    <Caption y={473}>准备、模型等待、工具执行和评分分别计时，避免把供给失败算成能力退化</Caption>
  </>;
}

function StateCost() {
  return <>
    <Heading title="等待越长，越需要比较保留范围和恢复成本" sub="相同 pause 名称可能保留不同状态，决策依据是资源语义而不是接口名"/>
    <ArtifactWindow x={53} y={113} w={694} h={312} title="四种状态保留方案" hue="paper">
      <SlotTape x={75} y={166} cellH={45} cells={[
        {text:'持续运行',w:147,hue:'blue'},{text:'进程 + 全部执行资源',w:245},{text:'即时继续，等待仍占资源',w:256,hue:'blue'}
      ]}/>
      <SlotTape x={75} y={227} cellH={45} cells={[
        {text:'浅层暂停',w:147,hue:'yellow'},{text:'内存 + 文件状态',w:245},{text:'短等待敏感，内存仍需保留',w:256,hue:'yellow'}
      ]}/>
      <SlotTape x={75} y={288} cellH={45} cells={[
        {text:'深度休眠',w:147,hue:'sage'},{text:'持久化支持的状态，释放计算',w:245},{text:'长等待合适，需要重新加载',w:256,hue:'sage'}
      ]}/>
      <SlotTape x={75} y={349} cellH={45} cells={[
        {text:'仅文件重建',w:147,hue:'lavender'},{text:'工作区 + 必要任务事实',w:245},{text:'重启进程，补未保存上下文',w:256,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={474}>按等待时长、恢复频率、状态大小与保留期限，计算完整周期的成功任务成本</Caption>
  </>;
}

function Readiness() {
  return <>
    <Heading title="首次可用不是镜像拉完，而是项目和工具都能工作" sub="排队、分配、镜像、挂载、初始化和恢复检查，计时边界一直走到真实可执行"/>
    <ArtifactWindow x={53} y={115} w={694} h={121} title="申请 → 可用：每段都记录起止事件" hue="blue"><SlotTape x={75} y={168} cells={[
      {text:'排队 / 分配',w:162,hue:'yellow'},{text:'镜像 / 初始化',w:162,hue:'blue'},{text:'身份 / 工作区挂载',w:162,hue:'peach'},{text:'服务与命令就绪',w:162,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={307} w={218} h={126} title="冷启动" hue="blue"><Caption x={157} y={367}>承担全部准备等待</Caption><Caption x={157} y={408}>随环境规格和队列变化</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={307} w={218} h={126} title="镜像缓存 / 预热" hue="yellow"><Caption y={367}>减少镜像准备阶段</Caption><Caption y={408}>不等于已启动可用实例</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={307} w={218} h={126} title="实例预热池" hue="sage"><Caption x={643} y={367}>持续保留已启动环境</Caption><Caption x={643} y={408}>分配后仍绑定身份与数据</Caption></ArtifactWindow>
    <Caption y={475}>P95 / P99 同时注明起止事件、并发、环境大小与缓存条件，不能只比空环境启动</Caption>
  </>;
}

function Capacity() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'入口',value:'有界排队',tone:'yellow'},{label:'容量边界',value:'实例并发 + 池上限'},{label:'缩容条件',value:'可恢复后回收',tone:'sage'}]}/>
    <Caption y={103}>预热池承接常见流量，按需扩容；创建快以后还要检查共享依赖瓶颈</Caption>
    <IsoActorPlatform x={0} y={0} originX={130} originY={223} unit={22} count={5} label="突发请求"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={219} unit={25} dx={2} dy={2} title="任务队列" glyph="queue" spec="超限排队或明确拒绝" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={219} unit={25} dx={2} dy={2} title="资源池" glyph="server" spec="单实例并发与总规模" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(196,242),point(352,242)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,242),point(602,242)]} active arrow paused/>
    <ArtifactWindow x={53} y={350} w={694} h={90} title="缩容按任务状态排空，不按低 CPU 猜测空闲" hue="paper"><SlotTape x={75} y={395} cellH={31} cells={[
      {text:'停止新工作',w:216,hue:'peach'},{text:'完成在途或保存继续点',w:216,hue:'yellow'},{text:'清理进程 / 文件 / 挂载 / 网络',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Caption y={476}>内存、子进程、连接、模型、存储与出口配额一起测，防止无限扩容转移瓶颈</Caption>
  </>;
}

function Responsibilities() {
  return <>
    <Heading title="任务语义、执行生命周期、操作环境先分工再组合" sub="三个职责可同进程也可拆分；Task 结果不能由进程是否存活来猜"/>
    <ArtifactWindow x={53} y={115} w={694} h={121} title="任务侧到环境侧的责任契约" hue="lavender"><SlotTape x={75} y={168} cells={[
      {text:'Harness：目标 / 决策 / 终止',w:216,hue:'lavender'},{text:'Runtime：等待 / 取消 / 恢复',w:216,hue:'blue'},{text:'Sandbox：工具 / 运行反馈',w:216,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={307} w={694} h={126} title="平台三平面以 Task、实例、环境版本、结果与成本关联" hue="paper"><SlotTape x={75} y={360} cells={[
      {text:'执行：循环 / 执行组件 / 沙箱',w:216,hue:'blue'},{text:'资源：镜像 / 状态 / 文件 / 制品',w:216,hue:'yellow'},{text:'控制：身份 / 模板 / 配额 / 策略',w:216,hue:'peach'}
    ]}/>
    <Caption y={414}>计算资源可以释放，工作区、必要运行记录与正式交付物各设保留责任</Caption></ArtifactWindow>
    <Caption y={475}>应用编排负责写入和读取恢复状态，平台提供资源、身份、存储与生命周期接口</Caption>
  </>;
}

function Integration() {
  return <>
    <Heading title="隔离后端、接入入口和运营归属是三项独立选择" sub="容器通常共享宿主内核；用户态内核验证兼容；MicroVM 仍需网络、存储与身份控制"/>
    <ArtifactWindow x={53} y={113} w={694} h={123} title="根据代码可信程度、租户边界、系统需求与运维成本选后端" hue="blue"><SlotTape x={75} y={167} cells={[
      {text:'容器：成熟镜像与运维生态',w:216,hue:'blue'},{text:'用户态内核：减少内核接触面',w:216,hue:'lavender'},{text:'MicroVM：独立内核边界',w:216,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={330} h={134} title="应用开发者 · SDK / API" hue="sage"><Caption x={218} y={364}>创建、连接、执行、文件与释放</Caption><Caption x={218} y={412}>可托管也可自建，任务关联由应用维护</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={306} w={318} h={134} title="平台团队 · Kubernetes" hue="peach"><Caption x={589} y={364}>模板、实例、预热池、存储与控制器</Caption><Caption x={589} y={412}>自行集成容量、升级与运行策略</Caption></ArtifactWindow>
    <Caption y={475}>预热不带用户凭据；重新分配前清理残留，迁移时逐项验证超时、挂载与恢复</Caption>
  </>;
}

function Validation() {
  return <>
    <Heading title="一次完整任务的成功成本，比单个启动数字更有意义" sub="工具供给、开发项目、长会话与训练评测分别验证，不混用负载口径"/>
    <ArtifactWindow x={53} y={114} w={694} h={121} title="完整生命周期分段计量" hue="blue"><SlotTape x={75} y={168} cells={[
      {text:'准备 / 执行 / 等待 / 续行',w:324,hue:'blue'},{text:'结果保存 / 资源释放 / 残留清理',w:324,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={298} w={694} h={142} title="上线前故障演练：状态、文件、授权与资源必须仍然对应" hue="yellow"><SlotTape x={75} y={352} cellH={38} cells={[
      {text:'退出 / 旧实例复现',w:216,hue:'peach'},{text:'错挂载 / 取消 / 恢复失败',w:216,hue:'yellow'},{text:'新版本接回旧任务与快照',w:216,hue:'sage'}
    ]}/>
    <Caption y={420}>失败重试、存储、网络、预热与模型费用，同口径计入成功任务总成本</Caption></ArtifactWindow>
    <Caption y={477}>新建模板通过不代替旧任务恢复通过，完成存量迁移后再撤除旧配置</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch07-guide':[{label:'执行等待续行与环境运营的六个问题',canvas:'2d',render:(_p,s)=><Overview select={s}/>}],
  'llm-ch07-space':[
    {label:'任务沙箱中的真实用户空间文件依赖与操作控制',canvas:'2d',render:()=> <Anatomy/>},
    {label:'Agent use in两种部署与正交RL Eval负载',canvas:'2d',render:()=> <Relations/>},
    {label:'编排环境执行与实际反馈的闭环',canvas:'iso',render:p=> <Feedback paused={p}/>},
  ],
  'llm-ch07-tools':[
    {label:'不一致列名经脚本映射成为可复核统计',canvas:'2d',render:()=> <DataWork/>},
    {label:'浏览器代码预览围绕任务目录共享文件',canvas:'2d',render:()=> <SharedWorkspace/>},
    {label:'远程工具适配与stdio进程依赖的承载',canvas:'iso',render:()=> <ToolRuntime/>},
  ],
  'llm-ch07-long':[
    {label:'会话环境和身份工作区两种独立映射',canvas:'2d',render:()=> <Mapping/>},
    {label:'保存继续点后休眠及沙箱外部事件唤醒',canvas:'iso',render:p=> <SleepLoop paused={p}/>},
    {label:'新实例接管时写入口拒绝旧代次',canvas:'iso',render:()=> <Takeover/>},
  ],
  'llm-ch07-eval':[
    {label:'模板准备快照与分叉独立可写尝试',canvas:'iso',render:()=> <Fork/>},
    {label:'Reset覆盖文件和外部任务初态的正误',canvas:'2d',render:()=> <Reset/>},
    {label:'执行可写与独立保护评分证据的边界',canvas:'2d',render:()=> <Scoring/>},
  ],
  'llm-ch07-resource':[
    {label:'四种状态保留方案及等待和恢复代价',canvas:'2d',render:()=> <StateCost/>},
    {label:'首次真实可用的完整分段与三种准备策略',canvas:'2d',render:()=> <Readiness/>},
    {label:'有界排队预热池供给与可恢复排空回收',canvas:'iso',render:()=> <Capacity/>},
  ],
  'llm-ch07-platform':[
    {label:'Harness Runtime Sandbox与平台三平面责任',canvas:'2d',render:()=> <Responsibilities/>},
    {label:'隔离后端SDK Kubernetes入口与运营归属',canvas:'2d',render:()=> <Integration/>},
    {label:'完整任务成功成本与故障恢复基线',canvas:'2d',render:()=> <Validation/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch07"><style>{`.golden-ch07 path[marker-end]{filter:none}.golden-ch07 text[font-size="10.5"],.golden-ch07 text[font-size="10.8"],.golden-ch07 text[font-size="11"],.golden-ch07 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
