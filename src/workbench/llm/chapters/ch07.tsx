import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type SelectLesson,type IllustrationPages} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-07.html';
const guide='https://aliyun.github.io/ai-agent-handbook/run/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
  {id:'ch07-guide',title:'本章导读',scene:'llm-ch07-guide',isOverview:true,sourceUrl:guide,steps:[
    {title:'本地能跑，为什么上线后既贵又容易丢任务？',anchor:'执行空间',lead:'执行环境要同时满足真实操作、任务续行与资源控制。',points:[{label:'工具执行',text:'脚本、浏览器与桌面要返回可检查的运行结果'},{label:'持续项目',text:'会话、任务状态与工作区不能依赖单个实例'},{label:'规模服务',text:'独立尝试、等待成本与回收必须一起设计'}],takeaway:'先把一个任务跑稳，再扩大并发，避免放大不确定性。'},
  ]},
  {id:'ch07-space',title:'7.1 沙箱与部署关系',scene:'llm-ch07-space',sourceUrl:source,steps:[
    {title:'沙箱提供可编程工作空间，不止是一个命令接口',anchor:'部署关系',lead:'计算、文件、依赖和操作入口共同决定实际执行能力。',points:[{label:'环境内容',text:'用户空间、资源、文件、语言依赖和工具入口'},{label:'控制边界',text:'网络、凭证、挂载、隔离与生命周期分别明确'},{label:'适用任务',text:'路径需要探索时用沙箱，固定业务动作可直调 API'}],takeaway:'隔离是基础；依赖、文件、服务和结果通道都要可用。'},
    {title:'use 与 in 是部署关系，评测是另一维度',anchor:'反馈闭环',lead:'编排在沙箱外或内，都可以用于训练和评测。',points:[{label:'use sandbox',text:'外部编排按步骤调用环境中的代码或浏览器'},{label:'in sandbox',text:'Agent 进程与主要工具链共享持续项目环境'},{label:'RL / Eval',text:'强调批量交互、重置、独立尝试与可比较结果'}],takeaway:'不是三种互斥架构，短任务与长会话也不固定绑定。'},
    {title:'执行反馈改变下一步，验收确认业务结果',anchor:'工具执行',lead:'沙箱返回证据，编排选择动作，验收判定结果。',animated:true,points:[{label:'判断',text:'模型与编排根据目标选择命令和下一步'},{label:'执行',text:'环境返回退出码、错误、文件变化与页面结果'},{label:'验收',text:'测试、规则、评测器或用户核对实际交付'}],takeaway:'程序正常退出，只能证明一个执行环节完成。'},
  ]},
  {id:'ch07-tools',title:'7.2 跨工具共享工作区',scene:'llm-ch07-tools',sourceUrl:source,steps:[
    {title:'数据处理用输入、脚本和产物串起证据',anchor:'共享文件',lead:'沙箱让动态处理可执行，也让分析结论可复核。',points:[{label:'探索',text:'检查样本和异常值，再编写清洗与统计脚本'},{label:'修正',text:'错误回送任务循环，修正字段映射或计算逻辑'},{label:'交付',text:'保留输入版本、脚本、必要日志与输出文件'}],takeaway:'验收数据范围、关键统计和可读性，不能只看退出码。'},
    {title:'AIO 把下载、处理、预览放到同一任务目录',anchor:'依赖承载',lead:'共享工作区减少传文件和对路径的衔接成本。',points:[{label:'工具协作',text:'浏览器下载，代码读取，生成页面再浏览检查'},{label:'共享边界',text:'同任务按需共享，不同租户项目仍应隔离'},{label:'组合代价',text:'跨工具收益要覆盖镜像体积、启动和维护成本'}],takeaway:'并行分支改同一文件时，仍需明确合并规则。'},
    {title:'MCP 与 Skill 的描述后面，仍有真实运行依赖',anchor:'长任务',lead:'协议适配负责连接，沙箱承载进程、依赖与文件。',points:[{label:'能力约定',text:'MCP 定义发现调用，Skill 提供方法步骤脚本'},{label:'依赖环境',text:'语言、CLI、文件与浏览器随版本化模板启动'},{label:'按需供给',text:'按用户任务分配，空闲时回收或休眠'}],takeaway:'应用验收操作结果，平台负责创建、连接和释放环境。'},
  ]},
  {id:'ch07-long',title:'7.3 会话续行与接管',scene:'llm-ch07-long',sourceUrl:source,steps:[
    {title:'稳定会话找环境，可信身份找工作区',anchor:'休眠唤醒',lead:'请求到实例、身份到数据，是两类独立映射。',points:[{label:'会话亲和',text:'稳定逻辑标识解析到当前环境，不绑定临时地址'},{label:'数据挂载',text:'服务端校验租户用户项目归属，再挂载目录'},{label:'恢复核对',text:'核对任务状态、文件、依赖版本和归属完整性'}],takeaway:'挂载失败不能交付空目录；工作区不包含全部任务事实。'},
    {title:'先保存继续点，再让沙箱休眠',anchor:'故障接管',lead:'唤醒入口在沙箱外，休眠中的 Agent 不继续工作。',animated:true,points:[{label:'进入等待',text:'检查在途工作，保存继续点和等待条件'},{label:'外部唤醒',text:'路由、定时器或消息入口接到事件后恢复环境'},{label:'恢复验收',text:'检查文件、进程、端口、凭证与外部连接'}],takeaway:'接口恢复成功，不等于任务已具备继续执行的条件。'},
    {title:'失去心跳，不代表旧实例已停止写入',anchor:'并行探索',lead:'接管前必须阻止旧执行者继续影响受保护状态。',points:[{label:'故障分类',text:'存储故障先恢复存储，反复重建实例无效'},{label:'围栏机制',text:'写入入口拒绝旧执行代次，而非只更新编号'},{label:'外部结果',text:'按原操作标识核对，结果不明时等待或人工处理'}],takeaway:'恢复的是同一任务已有成果，不能盲目重放外部操作。'},
  ]},
  {id:'ch07-eval',title:'7.4 快照分叉与评测',scene:'llm-ch07-eval',sourceUrl:source,steps:[
    {title:'模板定起点，快照留进度，分叉开独立尝试',anchor:'外部重置',lead:'一次准备可供多次探索，但分支写入必须隔离。',points:[{label:'Template',text:'固化系统、工具、依赖版本与启动参数'},{label:'Snapshot',text:'保存指定范围的文件或内存，复用已完成准备'},{label:'Fork',text:'从同一快照创建独立可写分支，比较补丁轨迹'}],takeaway:'暂停恢复是一对一，快照分叉是一对多。'},
    {title:'重置沙箱，不会自动撤回已经发出的消息',anchor:'独立评分',lead:'可比较的初始条件必须覆盖任务相关的外部状态。',points:[{label:'Reset',text:'恢复约定起点，避免上一轮改动污染下一轮'},{label:'外部状态',text:'数据库、消息和业务动作需要独立重置机制'},{label:'隔离条件',text:'使用测试租户或数据副本，分支独立写入'}],takeaway:'环境快照也不是保存模型权重和优化器的训练检查点。'},
    {title:'环境返回证据，独立评测系统计算得分',anchor:'资源策略',lead:'有效轨迹吞吐与模型能力，需要分别归因。',points:[{label:'证据采集',text:'观察、动作、退出码、截图、差异与运行轨迹'},{label:'独立评分',text:'评分规则和关键验证材料不能由执行者改写'},{label:'故障归因',text:'区分环境未就绪与 Agent 未完成，分阶段计时'}],takeaway:'更多环境并发，只有增加有效样本才算真实收益。'},
  ]},
  {id:'ch07-resource',title:'7.5 等待成本与弹性',scene:'llm-ch07-resource',sourceUrl:source,steps:[
    {title:'状态保留越多，等待成本和恢复代价越要权衡',anchor:'首次可用',lead:'运行、暂停、休眠与文件重建保留的内容不同。',points:[{label:'持续与暂停',text:'前者保持资源，后者通常仍保留内存状态'},{label:'休眠与重建',text:'持久化后释放执行资源，或仅存文件重启进程'},{label:'决策依据',text:'等待时长、恢复频率、状态大小与保留期限'}],takeaway:'同名 pause 的状态语义与计费范围需按平台核实。'},
    {title:'首次可用从申请算到工具和项目都就绪',anchor:'容量边界',lead:'镜像准备快，不代表完整任务的响应就快。',points:[{label:'冷启动',text:'排队、分配、镜像、挂载和服务初始化全部计时'},{label:'提前准备',text:'镜像缓存与实例预热分别减少不同阶段等待'},{label:'任务绑定',text:'身份、挂载和恢复检查不能被预热省略'}],takeaway:'比较 P95/P99 时写清起止事件、并发与缓存条件。'},
    {title:'扩容要有上限，缩容要等任务到可恢复点',anchor:'平台接入',lead:'容量不是只看 CPU，还要看整条资源链。',points:[{label:'容量核对',text:'内存、子进程、连接、存储、网络与模型配额'},{label:'有界负载',text:'单实例并发与池规模分别限额，排队或明确拒绝'},{label:'安全回收',text:'先停止接新工作，再等在途完成或保存继续点'}],takeaway:'低 CPU 和没有新请求，都不能单独证明可以回收。'},
  ]},
  {id:'ch07-platform',title:'7.6 平台分工与验收',scene:'llm-ch07-platform',sourceUrl:source,steps:[
    {title:'编排、Runtime、Sandbox，职责清楚即可组合部署',anchor:'隔离接入',lead:'任务语义、生命周期和执行环境是三类责任。',points:[{label:'Harness',text:'持目标上下文，决定动作、委派和终止'},{label:'Runtime',text:'把任务组织为可启动、等待、取消和恢复的过程'},{label:'Sandbox',text:'提供计算工具环境，执行动作并返回证据'}],takeaway:'任务结束可回收计算，必要记录与交付制品另设保留期。'},
    {title:'接入接口不决定隔离强度，也不决定运营责任',anchor:'完整验收',lead:'后端隔离、开发入口与托管方式是不同选择。',points:[{label:'隔离后端',text:'容器、用户态内核、MicroVM 各有边界与兼容代价'},{label:'接入入口',text:'SDK/API 面向应用，Kubernetes 资源面向平台'},{label:'实际权限',text:'网络、文件、挂载、日志都要落实身份边界'}],takeaway:'接口兼容后仍需验证超时、持久化、恢复和错误语义。'},
    {title:'用完整任务链，验证环境是否真的带来收益',anchor:'回到导读',lead:'时延、成本、续行和产物验收必须使用同一任务口径。',points:[{label:'任务基线',text:'工具从输入到产物，长任务从等待到续行交付'},{label:'故障验证',text:'退出、取消、错挂载、旧实例回归和旧任务恢复'},{label:'成本口径',text:'失败重试、存储、网络、预热都计入成功任务成本'}],takeaway:'产品案例是机制参考，性能与成本应使用自身负载验证。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="本地重跑一次的小事，上线后变成丢任务和串数据" sub="运行的地基先做好：环境、状态与流量稳定，协同才不会放大不确定性"/>
    <DiagramZone x={45} y={102} w={710} h={84} title="同一个项目：执行 → 等待 → 用户返回 → 继续修改" hue="peach">
      <Tiny x={175} y={145} w={195} label="只保进程：故障后成果丢失"/>
      <Tiny x={435} y={145} w={215} label="一直常驻：等待也占完整资源"/>
      <Tiny x={665} y={145} w={130} label="共享目录：互相覆盖"/>
    </DiagramZone>
    <Card x={45} y={220} w={335} h={65} title="命令接口，离可工作的环境还差什么？" sub="拆开沙箱能力和 Agent 部署关系" hue="blue" onClick={jump('ch07-space')}/>
    <Card x={420} y={220} w={335} h={65} title="下载、计算、预览为何总在传文件？" sub="让工具围绕同一任务工作区协作" hue="sage" onClick={jump('ch07-tools')}/>
    <Card x={45} y={315} w={335} h={65} title="实例换了，怎样接回同一个项目？" sub="会话映射、外部唤醒与围栏接管" hue="yellow" onClick={jump('ch07-long')}/>
    <Card x={420} y={315} w={335} h={65} title="并行试十次，怎样保证互不污染？" sub="快照、分叉、外部重置与独立评分" hue="lavender" onClick={jump('ch07-eval')}/>
    <Card x={45} y={410} w={335} h={65} title="什么时候该休眠，什么时候该扩容？" sub="按完整任务计算等待、准备与回收成本" hue="peach" onClick={jump('ch07-resource')}/>
    <Card x={420} y={410} w={335} h={65} title="选了 SDK，就等于平台都负责了吗？" sub="分清运营边界，用真实任务验收" hue="blue" onClick={jump('ch07-platform')}/>
  </>;
}

function Anatomy() {
  return <>
    <Heading title="Sandbox：按任务配置、可编程、受控的工作空间" sub="路径在运行中逐步确定，环境就要允许操作、观察和修正"/>
    <DiagramZone x={45} y={110} w={710} h={300} title="任务隔离边界 · 明确创建、连接、保留与回收" hue="blue">
      <Card x={70} y={150} w={195} h={65} title="用户空间 + 计算资源" sub="进程 / CPU / 内存 / 存储" hue="blue"/>
      <Card x={305} y={150} w={195} h={65} title="文件与语言依赖" sub="项目目录 / 解释器 / 解析库" hue="yellow"/>
      <Card x={540} y={150} w={190} h={65} title="操作入口" sub="终端 / 浏览器 / 桌面" hue="sage"/>
      <DiagramZone x={70} y={275} w={660} h={100} title="每一份开放能力，都有配套边界" hue="paper">
        <Tiny x={180} y={325} w={155} label="授权数据挂载"/>
        <Tiny x={400} y={325} w={155} label="网络与短期凭证"/>
        <Tiny x={620} y={325} w={155} label="观测与状态保留"/>
      </DiagramZone>
    </DiagramZone>
    <Caption y={450}>固定参数的查单 API 可以直接调用；不必为每次查询创建沙箱</Caption>
    <Caption y={480}>可用不只看隔离：依赖、文件、服务和结果通道都要就绪</Caption>
  </>;
}

function Relations() {
  return <>
    <Heading title="部署关系两种，训练评测是叠加的负载维度" sub="不要把 use、in、RL/Eval 当成三个互斥产品版本"/>
    <DiagramZone x={40} y={115} w={340} h={230} title="Agent use sandbox" hue="paper">
      <Card x={65} y={155} w={120} h={60} title="外部编排" sub="Model + Harness" hue="lavender"/>
      <DiagramZone x={225} y={155} w={130} h={135} title="沙箱" hue="blue">
        <Card x={240} y={200} w={100} h={55} title="代码 / 页面" hue="blue"/>
      </DiagramZone>
      <Arrow points={[[185,185],[225,185]]}/>
      <Caption x={210} y={320}>为已有应用增加执行能力</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={115} w={340} h={230} title="Agent in sandbox" hue="blue">
      <Card x={445} y={155} w={125} h={60} title="Agent 进程" sub="编排与主要工具链" hue="lavender"/>
      <Card x={610} y={155} w={125} h={60} title="项目工作区" sub="依赖 / 文件 / 服务" hue="yellow"/>
      <Arrow points={[[570,185],[610,185]]}/>
      <Tiny x={590} y={275} w={240} label="模型推理服务仍可位于远端"/>
      <Caption x={590} y={320}>延续项目状态与复杂工具协作</Caption>
    </DiagramZone>
    <DiagramZone x={100} y={395} w={600} h={70} title="训练与评测可使用以上任一种关系" hue="yellow">
      <Caption y={438}>批量交互 · 独立尝试 · 轨迹采集 · 重置与可比较结果</Caption>
    </DiagramZone>
  </>;
}

function Feedback({paused}:{paused:boolean}) {
  return <>
    <Heading title="模型决定动作，沙箱让判断获得真实反馈" sub="以修复网页为例：看到了测试和页面，才知道是否需要继续修改"/>
    <StepBadge x={150} y={110} num={1}/><StepBadge x={650} y={110} num={2}/>
    <Card x={55} y={145} w={190} h={75} title="Model + Harness" sub="读目标 / 选动作 / 控制终止" hue="lavender"/>
    <Card x={555} y={145} w={190} h={75} title="Sandbox 执行" sub="写文件 / 跑测试 / 看页面" hue="blue"/>
    <Arrow points={[[245,182],[555,182]]} label="命令与文件操作"/>
    <StepBadge x={570} y={290} num={3}/><StepBadge x={70} y={290} num={4}/>
    <Card x={555} y={325} w={190} h={75} title="可检查的运行结果" sub="退出状态 / 错误 / Diff / 页面" hue="yellow"/>
    <Card x={55} y={325} w={190} h={75} title="继续修正或交付验收" sub="测试 / 规则 / 用户确认" hue="sage"/>
    <Arrow points={[[650,220],[650,325]]}/><Arrow points={[[555,362],[245,362]]}/>
    <Arrow points={[[150,325],[150,220]]} label="未达标再判断" animated paused={paused}/>
    <Caption y={460}>环境返回执行证据，任务是否正确仍由业务验收判断</Caption>
  </>;
}

function DataWork() {
  return <>
    <Heading title="经营数据分析：把结论接到可复核的输入与程序" sub="格式多变的部分由沙箱探索，稳定高频计算再沉淀成固定工具"/>
    <Card x={55} y={125} w={160} h={65} title="检查样本" sub="列名 / 范围 / 异常值" hue="blue"/>
    <Card x={320} y={125} w={160} h={65} title="脚本清洗与统计" sub="字段映射 / 合并 / 计算" hue="lavender"/>
    <Card x={585} y={125} w={160} h={65} title="输出图表与文件" sub="产物可查看、可下载" hue="sage"/>
    <Arrow points={[[215,157],[320,157]]}/><Arrow points={[[480,157],[585,157]]}/>
    <DiagramZone x={55} y={285} w={690} h={135} title="复核包随任务保留" hue="paper">
      <Card x={75} y={325} w={190} h={55} title="输入版本" sub="本次统计的数据范围" hue="blue"/>
      <Card x={305} y={325} w={190} h={55} title="执行脚本与日志" sub="处理过程能重查" hue="yellow"/>
      <Card x={535} y={325} w={190} h={55} title="结果验收" sub="统计核对 / 格式可读" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[665,190],[665,325]]}/>
    <Arrow points={[[400,190],[400,245],[270,245],[270,157],[320,157]]} label="错误后修正" dashed/>
    <Caption y={466}>正常退出 ≠ 范围正确；独立用户工作区避免依赖冲突和文件混用</Caption>
  </>;
}

function SharedWorkspace() {
  return <>
    <Heading title="AIO：跨工具任务围绕同一份文件前进" sub="减少重复上传下载、路径转换与版本对齐，而不是把所有任务混在一起"/>
    <DiagramZone x={45} y={110} w={710} h={310} title="同一任务环境 · 浏览器 + 代码 + 终端" hue="blue">
      <StepBadge x={150} y={145} num={1}/><StepBadge x={400} y={145} num={2}/><StepBadge x={650} y={145} num={3}/>
      <Card x={65} y={180} w={170} h={60} title="浏览器下载" sub="业务数据 → data.csv" hue="blue"/>
      <Card x={315} y={180} w={170} h={60} title="代码处理" sub="data.csv → report.html" hue="lavender"/>
      <Card x={565} y={180} w={170} h={60} title="浏览器预览" sub="打开页面，检查结果" hue="sage"/>
      <Arrow points={[[235,210],[315,210]]}/><Arrow points={[[485,210],[565,210]]}/>
      <Card x={105} y={320} w={590} h={60} title="/task/project：下载文件、脚本、报告与导出物" sub="同任务工具访问需要协作的文件" hue="yellow"/>
      <Arrow points={[[150,240],[150,320]]}/><Arrow points={[[400,240],[400,320]]}/><Arrow points={[[650,320],[650,240]]}/>
    </DiagramZone>
    <Caption y={455}>租户与项目依然隔离；多个分支修改同一文件仍需要合并规则</Caption>
    <Caption y={484}>只有代码处理的简单任务，轻量模板可能比组合环境更合适</Caption>
  </>;
}

function ToolRuntime() {
  return <>
    <Heading title="MCP 描述调用，沙箱让工具依赖真正运行" sub="以 stdio MCP Server 为例：远程接口与本地进程之间需要适配层"/>
    <Card x={45} y={145} w={150} h={70} title="Agent 调用方" sub="发现能力 / 发出请求" hue="lavender"/>
    <Card x={305} y={145} w={170} h={70} title="适配层或网关" sub="远程协议 ↔ 标准输入输出" hue="peach"/>
    <Arrow points={[[195,180],[305,180]]}/>
    <DiagramZone x={555} y={110} w={200} h={270} title="按用户任务分配的沙箱" hue="blue">
      <Card x={575} y={155} w={160} h={65} title="MCP Server 进程" sub="工具版本与用户数据隔离" hue="blue"/>
      <Card x={575} y={280} w={160} h={65} title="语言 / CLI / 文件" sub="或 Skill 所需脚本与浏览器" hue="yellow"/>
      <Arrow points={[[655,220],[655,280]]}/>
    </DiagramZone>
    <Arrow points={[[475,180],[575,180]]}/>
    <Arrow points={[[575,200],[515,200],[515,270],[390,270],[390,215]]} label="返回进程结果"/>
    <Card x={90} y={350} w={365} h={65} title="生命周期：启动 → 连接 → 使用 → 休眠或回收" sub="模板、依赖、文件和观测统一管理" hue="sage"/>
    <Caption y={470}>协议转换不等于进程承载；两者配合才能按需供给工具服务</Caption>
  </>;
}

function Mapping() {
  return <>
    <Heading title="同一个项目持续工作，依赖两类映射和两类状态" sub="外部入口稳定；容器临时地址、系统路径变化都不能冒充完整恢复"/>
    <Card x={45} y={115} w={180} h={60} title="请求：稳定 Session" sub="不是容器临时地址" hue="lavender"/>
    <Card x={310} y={115} w={180} h={60} title="路由已有或恢复环境" sub="请求 → 当前执行实例" hue="blue"/>
    <Card x={575} y={115} w={180} h={60} title="验证租户 / 用户 / 项目" sub="身份 → 对应数据归属" hue="peach"/>
    <Arrow points={[[225,145],[310,145]]}/><Arrow points={[[490,145],[575,145]]}/>
    <DiagramZone x={45} y={280} w={330} h={135} title="工作区 · 文件成果" hue="yellow">
      <Card x={65} y={320} w={290} h={60} title="源码 / 下载 / 依赖 / 中间制品" sub="挂载只恢复其覆盖范围" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={425} y={280} w={330} h={135} title="状态存储 · 任务事实" hue="sage">
      <Card x={445} y={320} w={290} h={60} title="目标 / 已做步骤 / 待确认 / 外部结果" sub="编排重新读取并核对进度" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[665,175],[665,230],[210,230],[210,320]]} label="校验后挂载"/>
    <Arrow points={[[400,175],[400,250],[590,250],[590,320]]}/>
    <Caption y={465}>归属错误、必要文件缺失或版本不完整：保持恢复失败或等待</Caption>
  </>;
}

function SleepLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="任务可以等待，唤醒控制不能跟着一起睡" sub="重要增量随执行及时保存，不能等到终止信号才一次性写出"/>
    <DiagramZone x={45} y={110} w={440} h={300} title="沙箱内：执行与保存" hue="blue">
      <Card x={70} y={150} w={165} h={60} title="执行项目工作" sub="检查在途操作与服务" hue="blue"/>
      <Card x={285} y={150} w={175} h={60} title="保存继续点" sub="任务状态 / 等待条件" hue="yellow"/>
      <Arrow points={[[235,180],[285,180]]}/>
      <Card x={285} y={310} w={175} h={60} title="休眠中" sub="Agent 不继续任务循环" hue="muted"/>
      <Arrow points={[[372,210],[372,310]]}/>
      <Card x={70} y={310} w={165} h={60} title="恢复检查" sub="文件 / 端口 / 连接 / 凭证" hue="sage"/>
      <Arrow points={[[152,310],[152,210]]} animated paused={paused}/>
    </DiagramZone>
    <DiagramZone x={555} y={110} w={200} h={300} title="沙箱外：唤醒入口" hue="peach">
      <Card x={575} y={150} w={160} h={60} title="请求 / 消息 / 定时器" sub="持续接收外部事件" hue="peach"/>
      <Card x={575} y={310} w={160} h={60} title="Runtime 恢复环境" sub="恢复后才交付后续工作" hue="lavender"/>
      <Arrow points={[[655,210],[655,310]]}/>
    </DiagramZone>
    <Arrow points={[[575,340],[510,340],[510,445],[152,445],[152,370]]} label="检查后续行"/>
    <Caption y={482}>持续计算或后台作业仍需活跃资源；连接状态不能假设原样恢复</Caption>
  </>;
}

function Takeover() {
  return <>
    <Heading title="围栏：接管后，让旧执行者的写入真正失效" sub="失联只是看不到心跳；旧进程可能仍在执行"/>
    <Card x={55} y={130} w={170} h={70} title="旧实例 · 代次 8" sub="失联后重新出现" hue="muted"/>
    <Card x={575} y={130} w={170} h={70} title="新实例 · 代次 9" sub="接管同一任务" hue="blue"/>
    <DiagramZone x={280} y={265} w={240} h={140} title="受保护的存储或写入入口" hue="yellow">
      <Tiny x={400} y={310} w={180} label="当前有效代次 = 9"/>
      <VerdictBadge x={305} y={350} ok text="只接收当前代次写入"/>
    </DiagramZone>
    <Arrow points={[[140,200],[140,330],[280,330]]} label="拒绝旧代次" dashed/>
    <Arrow points={[[660,200],[660,330],[520,330]]} label="允许新代次"/>
    <Caption y={445}>仅更新控制面编号无效：写入路径必须实际拒绝旧执行者</Caption>
    <Caption y={476}>外部构建已提交但结果不明：先用原构建标识查询，不能盲目再提交</Caption>
  </>;
}

function Fork() {
  return <>
    <Heading title="从一份准备好的环境，分出互不覆盖的多次尝试" sub="快照复用准备成本，Fork 必须给分支独立的可写空间"/>
    <Card x={45} y={130} w={150} h={65} title="Template v3" sub="系统 / 工具 / 依赖版本" hue="blue"/>
    <Card x={300} y={130} w={195} h={65} title="准备并保存 Snapshot" sub="仓库检出 / 安装 / 基础测试" hue="yellow"/>
    <Arrow points={[[195,162],[300,162]]}/>
    <Card x={595} y={105} w={160} h={60} title="分支 A · 实现甲" sub="独立文件 / 进程 / 端口" hue="lavender"/>
    <Card x={595} y={215} w={160} h={60} title="分支 B · 实现乙" sub="独立文件 / 进程 / 端口" hue="sage"/>
    <Arrow points={[[495,150],[540,150],[540,135],[595,135]]}/>
    <Arrow points={[[495,175],[540,175],[540,245],[595,245]]}/>
    <Card x={300} y={350} w={455} h={65} title="协调者比较：补丁 + 测试结果 + 轨迹" sub="任务拆分、协作决策与合并属于 Harness 编排层" hue="paper"/>
    <Arrow points={[[675,275],[675,350]]}/>
    <Arrow points={[[755,135],[775,135],[775,382],[755,382]]}/>
    <Caption y={465}>收益取决于准备成本、快照大小、分叉次数与恢复开销</Caption>
  </>;
}

function Reset() {
  return <>
    <Heading title="Reset 要恢复全部相关条件，不只恢复一块磁盘" sub="环境快照无法自动撤回数据库写入、消息发送或已完成业务动作"/>
    <DiagramZone x={40} y={115} w={340} h={300} title="错误：只恢复沙箱" hue="paper">
      <VerdictBadge x={65} y={145} ok={false} text="下一轮看似同一起点"/>
      <Card x={65} y={210} w={125} h={65} title="环境已恢复" sub="文件回到快照" hue="blue"/>
      <Card x={235} y={210} w={120} h={65} title="外部业务" sub="旧消息仍已发送" hue="peach"/>
      <Arrow points={[[190,242],[235,242]]}/>
      <Caption x={210} y={355}>上一轮影响仍污染下一轮</Caption>
      <Caption x={210} y={388}>共享可写挂载也会传播改动</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={115} w={340} h={300} title="正确：明确完整重置契约" hue="sage">
      <VerdictBadge x={445} y={145} ok text="可比较的任务初始条件"/>
      <Card x={445} y={210} w={290} h={60} title="分支私有写入空间" sub="避免文件改动进入其他尝试" hue="yellow"/>
      <Card x={445} y={320} w={290} h={60} title="测试租户 / 数据副本 / 外部重置" sub="逐项覆盖任务涉及的外部状态" hue="sage"/>
      <Arrow points={[[590,270],[590,320]]}/>
    </DiagramZone>
    <Caption y={465}>模型训练检查点保存权重等训练状态；环境快照是另一种对象</Caption>
  </>;
}

function Scoring() {
  return <>
    <Heading title="执行者产生证据，受保护的评测器判定得分" sub="不能让修代码的 Agent 顺手把评分脚本也改到通过"/>
    <DiagramZone x={45} y={115} w={330} h={235} title="可写执行环境" hue="blue">
      <Card x={70} y={155} w={280} h={60} title="Agent 修改与运行" sub="代码 / 页面 / 命令" hue="lavender"/>
      <Card x={70} y={265} w={280} h={55} title="观察与轨迹" sub="退出码 / 截图 / 文件差异" hue="yellow"/>
      <Arrow points={[[210,215],[210,265]]}/>
    </DiagramZone>
    <DiagramZone x={465} y={115} w={290} h={235} title="独立保护的评测逻辑" hue="sage">
      <Card x={490} y={155} w={240} h={60} title="评分规则 + 验证材料" sub="不向执行者开放修改权" hue="sage"/>
      <Card x={490} y={265} w={240} h={55} title="得分与结果比较" sub="决定奖励或评价，非环境自判"/>
      <Arrow points={[[610,215],[610,265]]}/>
    </DiagramZone>
    <Arrow points={[[350,292],[490,292]]} label="执行证据"/>
    <Tiny x={400} y={410} w={570} label="有效轨迹吞吐：剔清环境服务故障，再判断 Agent 未完成"/>
    <Caption y={468}>环境准备、动作等待、模型推理与评分分别计时，避免错误归因</Caption>
  </>;
}

function StateCost() {
  const rows=[['持续运行','进程与完整执行资源','即时交互 / 后台计算'],['浅层暂停','内存与文件，减少活跃计算','短等待 / 恢复敏感'],['深度休眠','支持的状态持久化，释放执行资源','长等待 / 重新加载状态'],['文件后重建','仅工作区与必要任务事实','重启进程 / 重建未保存上下文']];
  return <>
    <Heading title="降低等待浪费，要先说明到底保留了什么" sub="浅、深休眠和 pause 的具体保留范围与计费方式，以平台实际语义为准"/>
    <text x={130} y={120} textAnchor="middle" fontSize={14} fontWeight={700}>策略</text>
    <text x={390} y={120} textAnchor="middle" fontSize={14} fontWeight={700}>保留与释放</text>
    <text x={650} y={120} textAnchor="middle" fontSize={14} fontWeight={700}>适用与代价</text>
    {rows.map(([name,keep,trade],i)=><g key={name}>
      <rect x={45} y={145+i*64} width={710} height={52} rx={10} fill={i%2?'#eef2e8':'#f4eddf'} stroke="#8c8074"/>
      <text x={130} y={176+i*64} textAnchor="middle" fontSize={14} fontWeight={700}>{name}</text>
      <text x={390} y={176+i*64} textAnchor="middle" fontSize={13}>{keep}</text>
      <text x={650} y={176+i*64} textAnchor="middle" fontSize={13}>{trade}</text>
    </g>)}
    <Caption y={450}>等待短且恢复频繁：保存与加载开销可能吃掉休眠收益</Caption>
    <Caption y={480}>等待长且执行短：重点比较活跃占比、状态大小与保留期限</Caption>
  </>;
}

function Readiness() {
  return <>
    <Heading title="首次可用：从申请到工作区和工具真正能用" sub="预热只能提前做与具体任务无关的准备，不能省掉身份绑定与恢复检查"/>
    <StepBadge x={125} y={110} num={1}/><StepBadge x={400} y={110} num={2}/><StepBadge x={675} y={110} num={3}/>
    <Card x={45} y={145} w={160} h={70} title="排队与资源分配" sub="池容量 / 调度等待" hue="blue"/>
    <Card x={320} y={145} w={160} h={70} title="镜像与进程准备" sub="拉取 / 初始化 / 通道" hue="lavender"/>
    <Card x={595} y={145} w={160} h={70} title="任务绑定与就绪" sub="身份 / 挂载 / 依赖 / 服务" hue="sage"/>
    <Arrow points={[[205,180],[320,180]]}/><Arrow points={[[480,180],[595,180]]}/>
    <DiagramZone x={45} y={295} w={710} h={125} title="三种策略，不同测量边界" hue="paper">
      <Card x={65} y={330} w={200} h={55} title="冷启动" sub="实际等待全部准备阶段" hue="blue"/>
      <Card x={300} y={330} w={200} h={55} title="镜像缓存 / 预热" sub="减少镜像准备耗时" hue="yellow"/>
      <Card x={535} y={330} w={200} h={55} title="实例预热池" sub="持续占用资源换短等待" hue="peach"/>
    </DiagramZone>
    <Caption y={465}>P95/P99 标清起止事件、并发量、环境大小与缓存条件</Caption>
  </>;
}

function Capacity() {
  return <>
    <Heading title="有界供给 + 可恢复回收，才是可运营的弹性" sub="创建更快以后，瓶颈可能转移到存储、出口网络或控制接口"/>
    <Card x={45} y={125} w={155} h={65} title="突发请求 / 评测队列" sub="等待有界，超限明确拒绝" hue="peach"/>
    <Card x={315} y={125} w={175} h={65} title="预热池 + 按需创建" sub="池规模上限 / 单实例并发" hue="blue"/>
    <Card x={600} y={125} w={155} h={65} title="任务执行" sub="关联租户、资源与成本" hue="lavender"/>
    <Arrow points={[[200,157],[315,157]]}/><Arrow points={[[490,157],[600,157]]}/>
    <Card x={45} y={315} w={185} h={70} title="停止接收新工作" sub="缩容前先排空入口" hue="yellow"/>
    <Card x={310} y={315} w={185} h={70} title="等完成或到可恢复点" sub="保存状态与必要结果" hue="sage"/>
    <Card x={575} y={315} w={180} h={70} title="回收并清理环境" sub="进程 / 文件 / 挂载 / 网络" hue="blue"/>
    <Arrow points={[[230,350],[310,350]]}/><Arrow points={[[495,350],[575,350]]}/>
    <Arrow points={[[678,190],[678,245],[137,245],[137,315]]}/>
    <Caption y={445}>容量实测同时核对内存、工具子进程、连接、伴生组件与服务配额</Caption>
    <Caption y={478}>低 CPU 可能是在等模型或用户，不能独自作为销毁依据</Caption>
  </>;
}

function Responsibilities() {
  return <>
    <Heading title="任务语义、生命周期与执行环境，分工先于部署" sub="三个职责可以同进程实现，也可由内外组件组合；平台不能凭进程存活猜任务完成"/>
    <Card x={45} y={120} w={200} h={80} title="Harness 编排" sub="目标 / 上下文 / 下一步 / 终止" hue="lavender"/>
    <Card x={300} y={120} w={200} h={80} title="Agent Runtime" sub="启动 / 等待 / 取消 / 恢复" hue="blue"/>
    <Card x={555} y={120} w={200} h={80} title="Sandbox" sub="计算 / 工具环境 / 操作反馈" hue="yellow"/>
    <Arrow points={[[245,160],[300,160]]}/><Arrow points={[[500,160],[555,160]]}/>
    <DiagramZone x={45} y={290} w={710} h={145} title="纳入企业三平面，观测关联 Task、实例、版本、结果与成本" hue="paper">
      <Card x={65} y={330} w={200} h={65} title="执行面" sub="循环 / 执行组件 / 实例" hue="blue"/>
      <Card x={300} y={330} w={200} h={65} title="数据与资源面" sub="镜像 / 状态 / 工作区 / 制品" hue="yellow"/>
      <Card x={535} y={330} w={200} h={65} title="控制面" sub="身份 / 模板准入 / 配额 / 策略" hue="peach"/>
    </DiagramZone>
    <Caption y={475}>释放计算不代表删除交付物；工作区与任务记录分别设置保留责任</Caption>
  </>;
}

function Integration() {
  return <>
    <Heading title="隔离后端、接入入口、运营责任要分别选择" sub="SDK 能接自建平台，Kubernetes 接口也不能独自证明底层隔离强度"/>
    <DiagramZone x={45} y={110} w={710} h={130} title="后端边界：按可信程度、租户、兼容性和运维成本选择" hue="blue">
      <Card x={65} y={150} w={200} h={55} title="容器" sub="生态成熟，通常共享宿主内核" hue="blue"/>
      <Card x={300} y={150} w={200} h={55} title="用户态内核" sub="减少内核接触，需验证兼容" hue="lavender"/>
      <Card x={535} y={150} w={200} h={55} title="MicroVM" sub="独立内核，配套网络存储身份" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={45} y={295} w={340} h={125} title="应用入口 · SDK / API" hue="sage">
      <Card x={65} y={332} w={300} h={55} title="创建 / 连接 / 命令 / 文件 / 释放" sub="运营归属取决于托管或自建方式" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={425} y={295} w={330} h={125} title="平台入口 · Kubernetes" hue="peach">
      <Card x={445} y={332} w={290} h={55} title="模板 / 实例 / 池 / 控制器" sub="平台团队负责集成、容量与维护" hue="peach"/>
    </DiagramZone>
    <Caption y={460}>预热实例不带用户数据凭证；重新分配前清理进程、挂载和网络规则</Caption>
    <Caption y={486}>公共能力按需只读共享，私有目录与日志查询都落实实际权限</Caption>
  </>;
}

function Validation() {
  return <>
    <Heading title="用完整任务链验收，再按真实瓶颈增加机制" sub="案例只提供模式：MCP 按需供给、应用开发工作区、长会话与训练评测各有约束"/>
    <DiagramZone x={45} y={105} w={710} h={115} title="同口径基线：准备 → 执行 → 等待恢复 → 验收 → 回收" hue="blue">
      <Tiny x={170} y={160} w={195} label="任务时延与续行成功率"/>
      <Tiny x={430} y={160} w={215} label="总费用 ÷ 成功完成任务数"/>
      <Tiny x={665} y={160} w={130} label="产物验收通过"/>
    </DiagramZone>
    <DiagramZone x={45} y={275} w={710} h={140} title="故障演练：状态、文件、版本与资源必须仍然对应" hue="paper">
      <Card x={65} y={315} w={200} h={60} title="退出 / 失联后接管" sub="旧实例不能再次写入" hue="peach"/>
      <Card x={300} y={315} w={200} h={60} title="错挂载 / 恢复失败 / 取消" sub="阻断执行，保记录并回收" hue="yellow"/>
      <Card x={535} y={315} w={200} h={60} title="新版本恢复旧任务" sub="核对状态兼容与存量快照" hue="sage"/>
    </DiagramZone>
    <Caption y={453}>费用包含失败、重试、状态存储、网络与预热；整应用对比还需同口径模型费</Caption>
    <text x="400" y="483" textAnchor="middle" fontSize="11.5" fill="#776981">新建路径通过，不能替代恢复路径与旧快照升级验证</text>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch07-guide':[{label:'第07章痛点与运行环境工程追问地图',render:(_p,s)=><Overview select={s}/>}],
  'llm-ch07-space':[
    {label:'可编程沙箱的计算文件依赖操作入口与控制边界',render:()=> <Anatomy/>},
    {label:'Agent use与in两种部署关系以及正交训练评测维度',render:()=> <Relations/>},
    {label:'模型编排沙箱运行证据业务验收的反馈闭环',render:p=> <Feedback paused={p}/>},
  ],
  'llm-ch07-tools':[
    {label:'数据处理的输入版本脚本运行反馈与产物复核机制',render:()=> <DataWork/>},
    {label:'AIO浏览器代码与预览围绕共享任务工作区协作',render:()=> <SharedWorkspace/>},
    {label:'MCP远程协议适配与沙箱本地进程依赖承载边界',render:()=> <ToolRuntime/>},
  ],
  'llm-ch07-long':[
    {label:'逻辑会话到执行环境及可信身份到工作区的两类映射',render:()=> <Mapping/>},
    {label:'保存继续点外部事件唤醒恢复检查与续行闭环',render:p=> <SleepLoop paused={p}/>},
    {label:'故障接管时写入入口围栏拒绝旧执行代次的机制',render:()=> <Takeover/>},
  ],
  'llm-ch07-eval':[
    {label:'Template Snapshot Fork独立分支与结果聚合',render:()=> <Fork/>},
    {label:'Reset不仅恢复环境还需覆盖外部数据库消息与业务影响',render:()=> <Reset/>},
    {label:'执行证据独立评分与环境故障模型能力的归因边界',render:()=> <Scoring/>},
  ],
  'llm-ch07-resource':[
    {label:'运行浅暂停深休眠和文件重建的状态保留及成本权衡',render:()=> <StateCost/>},
    {label:'首次可用时延分段与冷启动镜像缓存实例预热的边界',render:()=> <Readiness/>},
    {label:'有界任务队列资源池与可恢复排空清理回收机制',render:()=> <Capacity/>},
  ],
  'llm-ch07-platform':[
    {label:'Harness Runtime Sandbox职责与三平面平台责任落位',render:()=> <Responsibilities/>},
    {label:'容器用户态内核MicroVM及SDK和Kubernetes入口的独立选择',render:()=> <Integration/>},
    {label:'完整任务时延成功成本恢复故障与版本升级验证基线',render:()=> <Validation/>},
  ],
};
