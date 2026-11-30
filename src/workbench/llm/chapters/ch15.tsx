import {isoScenes} from './ch15/stages';
import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-15.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
 {id:'ch15-guide',title:'本章导读',scene:'llm-ch15-guide',isOverview:true,steps:[
  {title:'一份 Skill 更新，谁能说清哪些线上任务会受影响？',anchor:'模板版本',lead:'能力资产改变行为，需要从权威版本一路追到实际运行。',points:[{label:'不同资产',text:'模板、能力包、工具服务与可调用 Agent 各有验证方法'},{label:'共同治理',text:'标识、版本、生命周期、权限、评审和反向引用'},{label:'运行追溯',text:'固定或动态发现都解析精确版本，记录装配与端点'}],takeaway:'有资源列表不等于有治理，相关性高也不等于有资格使用。'},
 ]},
 {id:'ch15-prompt',title:'15.1 提示词实效',scene:'llm-ch15-prompt',steps:[
  {title:'可发布 Prompt 有变量、依赖和输出契约，不只是一段文本',anchor:'标签锁定',lead:'受控渲染保留指令层级，外部输入作为数据进入明确位置。',points:[{label:'结构',text:'指令层、变量类型长度、输出格式与异常规则'},{label:'依赖',text:'模型、工具名称、参数和知识来源显式记录'},{label:'评测',text:'结构、任务质量与运行成本关联固定评测条件'}],takeaway:'文字改动也可能改变行为，版本号不能代替实际评测。'},
  {title:'stable 可以移动，已经开始的任务不能随之漂移',anchor:'完整能力包',lead:'任务边界解析标签并锁定版本，有效 Prompt 还包含实际装配。',points:[{label:'不可变内容',text:'已发布版本保留，灰度和回滚只移动标签指向'},{label:'有效组合',text:'变量、模型、工具、策略与 Context 来源决定实际输入'},{label:'证据',text:'记录精确版本和受保护引用，不能只留 stable 标签'}],takeaway:'相同模板不保证相同输入；长任务阶段切换再明确重新解析。'},
 ]},
 {id:'ch15-skill',title:'15.2 Skill 准入与处置',scene:'llm-ch15-skill',steps:[
  {title:'Skill 是完整能力包，脚本与依赖也会改变行为',anchor:'外部准入',lead:'同版本必须同摘要，摘要覆盖完整包而不只是说明文件。',points:[{label:'包内容',text:'说明、Manifest、脚本、模板、参考、测试和许可证'},{label:'发现描述',text:'说清任务、输入、产物、不适用情况与所需权限'},{label:'运行约束',text:'锁定解释器依赖，凭证不进能力包或 Context'}],takeaway:'说明没变但运行时升级，也可能破坏现有 Agent 的兼容性。'},
  {title:'外部 Skill 先进入接收区，不能下载后直接上线',anchor:'运行限制',lead:'来源、完整性、静态检查、隔离验证与人工确认共同准入。',points:[{label:'接收',text:'保留发布者、许可证、原地址与获取时间'},{label:'验证',text:'核对包摘要，扫描脚本指令和依赖，隔离运行样例'},{label:'内部发布',text:'固定内部版本与摘要，再进入受控发现和分发范围'}],takeaway:'签名证明来源与未被替换，不能证明内容安全。'},
  {title:'发布后仍按任务授予最小权限，风险版本可被撤回',anchor:'服务资源',lead:'通过准入不意味着继承 Agent 全部能力，也不意味着永久安全。',points:[{label:'实际授权',text:'不超过包声明与当前任务权限，目录和出口按需开放'},{label:'持续检查',text:'结论关联包、依赖、检查工具和策略摘要'},{label:'风险处置',text:'停止新解析，按严重程度停任务并通知受影响使用方'}],takeaway:'废弃、停止分发与安全撤回不同；下线不是删除历史记录。'},
 ]},
 {id:'ch15-service',title:'15.3 服务定义与端点',scene:'llm-ch15-service',steps:[
  {title:'MCP 能力版本、资源在线状态和端点健康分别变化',anchor:'智能体规范',lead:'扩缩容不改能力版本，工具 Schema 或描述变化需要评估。',points:[{label:'来源',text:'新服务自动注册、已有 API 转换、外部服务内部导入'},{label:'资源模型',text:'定义与版本保持历史，实例地址通过注册续约更新'},{label:'原生调用',text:'路由器搜索连接并代理工具，注册中心不执行业务操作'}],takeaway:'资源在线不证明端点健康，健康端点也不证明当前获准。'},
  {title:'Agent Registry 管可调用对象，AgentSpec 管怎样组装',anchor:'远程发现',lead:'调用描述与完整实现不同，逻辑版本与实例地址分开记录。',points:[{label:'Agent',text:'用途、输入输出、协议原生描述、版本与运行端点'},{label:'AgentSpec',text:'组装清单、提示词、技能、工具引用和运行配置'},{label:'发布关系',text:'按规范构建后登记调用对象，两类版本不能相互顶替'}],takeaway:'AgentCard 不是全部实现；原生任务消息仍由协议客户端处理。'},
  {title:'RAD 先筛候选，再解析可调用快照',anchor:'评审流水',lead:'先筛候选，再解析精确版本、协议与当前端点。',points:[{label:'公共模型',text:'保留原生协议描述，支持协议无关的发现语义'},{label:'变化感知',text:'Watch 获取完整替换快照，端点由发布者注册撤销'},{label:'实现范围',text:'Nacos 3.3 初步完成，当前主要聚焦 A2A 适配'}],takeaway:'运行端点服务的版本范围须匹配，端点变化不覆盖历史定义。'},
 ]},
 {id:'ch15-registry',title:'15.4 发布与注册',scene:'llm-ch15-registry',steps:[
  {title:'冻结候选摘要，评审只能检查，不能悄悄改内容',anchor:'资源中心',lead:'草稿、评审通过、不可变发布、在线可发现是不同状态。',animated:true,points:[{label:'流水线',text:'结构、依赖、安全、任务评测与人工判断按类型配置'},{label:'拒绝',text:'停止后续检查，返回原因，由作者回草稿生成新摘要'},{label:'发布',text:'评测绑定资源和环境版本，灰度失败回到已验证版本'}],takeaway:'评估给发布决策提供输入；没有匹配检查并不代表自动验证完成。'},
  {title:'统一资源中心统一治理，不把资源改造成同一种协议',anchor:'索引权威',lead:'权威 Registry、内容存储、策略、解析与派生检索各有职责。',points:[{label:'身份',text:'命名空间、类型和名称定义逻辑资源，再加版本固定内容'},{label:'运行路径',text:'按身份环境过策略，引用或标签解析为版本摘要'},{label:'原生消费',text:'模板渲染、能力包加载、工具与智能体原生协议调用'}],takeaway:'文件存在、搜索命中和健康端点，都不能单独证明资源可用。'},
  {title:'向量和 Chunk 可重建，版本状态与权限以 Registry 为准',anchor:'稳态绑定',lead:'索引服务检索效率，不能反向改写权威资产。',points:[{label:'派生数据',text:'文档、分段和向量记录来源版本与索引策略'},{label:'收敛',text:'持久任务、幂等重试、回填和核对修复滞后'},{label:'返回资格',text:'旧索引命中撤回资源，返回前仍按当前状态排除'}],takeaway:'描述与正文来自不同版本时，拒绝混合索引或混合加载。'},
 ]},
 {id:'ch15-discovery',title:'15.5 依赖与发现',scene:'llm-ch15-discovery',steps:[
  {title:'已知依赖不必先做语义搜索，声明后直接解析',anchor:'能力需求',lead:'构建、部署和启动可以确定版本，各有更新与可用性取舍。',points:[{label:'构建绑定',text:'随 Release 固定，离线可用，更新需要重新交付'},{label:'部署解析',text:'按环境解析依赖，发布前生成锁定清单'},{label:'启动拉取',text:'资源独立更新，需缓存校验和任务边界切换'}],takeaway:'同名本地调试内容必须标为未发布，不能冒用已发布版本号。'},
  {title:'从任务事实形成能力需求，不要为了匹配资源编造事实',anchor:'资格排序',lead:'ARD 按意图发现多类资产，先找能力而非交出全部业务数据。',points:[{label:'需求结构',text:'目标、期望结果、数据类型、领域、环境、风险与成本'},{label:'混合召回',text:'关键词处理确定术语，向量可选，关系补充依赖'},{label:'最小信息',text:'敏感数据用类型范围或保护摘要描述即可'}],takeaway:'相关性评分不是安全评分，也不是资源质量保证。'},
  {title:'先限制可见范围，再排序，再做最终使用资格判断',anchor:'发现层次',lead:'高度相关却已撤回或无权使用的资源，不能成为可用候选。',points:[{label:'检索前',text:'身份、命名空间和资源类型缩小可见范围'},{label:'候选后',text:'核对版本在线、授权、环境兼容、风险与任务权限'},{label:'分页前',text:'先完成治理过滤，避免页数总量泄露不可见资源'}],takeaway:'高风险能力可只返回说明或转人工，候选被选中不自动扩权。'},
  {title:'ARD 能找到并获取 Agent，RAD 按需补充远程调用信息',anchor:'上下文装配',lead:'RAD 是远程 Agent 场景的专门路径，不与 ARD 平行竞争。',points:[{label:'ARD',text:'跨提示词、技能、工具服务和智能体发现并获取资源'},{label:'RAD',text:'需要调用快照时解析精确版本、协议描述和运行端点'},{label:'实际交互',text:'选定后由原生加载器、工具或智能体客户端执行'}],takeaway:'未配置上游 Registry 的本地发现，不能宣称已完成公共互联网联邦。'},
 ]},
 {id:'ch15-context',title:'15.6 装配与撤回',scene:'llm-ch15-context',steps:[
  {title:'发现只加载摘要，选定以后再取必要内容',anchor:'组合一致',lead:'上下文装配保留层级、信任与预算，不能全拼成系统指令。',points:[{label:'渐进加载',text:'能力说明先行，参考按步骤读取，工具定义按需披露'},{label:'信任分层',text:'知识、网页和调用结果作为数据，不能覆盖上层规则'},{label:'预算',text:'重要限制完整保留，去重并记录摘要或裁剪原因'}],takeaway:'新增内容每次都要做版本、权限和预算判断。'},
  {title:'一组资源要一致，不能把新 Prompt 和旧 Skill 随意拼接',anchor:'装配记录',lead:'锁定清单固定已验证组合，端点故障不能静默改变能力定义。',points:[{label:'失败处理',text:'按策略整体回退旧组合，或停止并说明缺失依赖'},{label:'可选能力',text:'长尾能力重新发现，但仍需再次通过版本权限判断'},{label:'任务稳定',text:'阶段内固定版本，紧急撤回按风险终止或阻止后续调用'}],takeaway:'同版本端点切换仍需协议、环境与权限一致，并记录真实目标。'},
  {title:'Context Manifest 把一次调用接回每项资源的发布记录',anchor:'风险撤回',lead:'记录装配来源与有效条件，回放不是承诺逐字重现模型输出。',points:[{label:'记录',text:'Release、模型、资源精确版本摘要、策略与发现请求'},{label:'现场',text:'变量保护引用、权限、裁剪、端点、缓存与装配时间'},{label:'缺失',text:'敏感原始数据已删除时说明缺项，不用当前数据冒充历史'}],takeaway:'注册中心提供资源事实，编排决定装配并产生运行记录。'},
  {title:'日志分析 Skill 违规外传后，怎样找到并停止受影响任务',anchor:'回到导读',lead:'撤回版本不是删文件，而是停止新加载、定位历史影响并重新验证。',points:[{label:'立即限制',text:'下线版本并按风险禁用，阻止新解析和待用缓存'},{label:'影响调查',text:'锁定清单、装配记录与 Trace 找到权限和外部请求事实'},{label:'修复发布',text:'新版本重新经过隔离验证评审，再恢复标签与发现范围'}],takeaway:'采用率上升不必然发现更准，要结合任务结果、修正率和抽样审查。'},
 ]},
];

function Guide({select}:{select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 return <>
  <Heading title="Prompt 散在代码里，Skill 改了却没人知道谁在用？" sub="治理要回答：组织有哪些可用能力，本次用了哪版，一次变更影响谁"/>
  <DiagramZone x={45} y={105} w={710} h={80} title="没有版本与使用链，一次普通更新就无法准确处置" hue="peach">
   <Tiny x={165} y={145} w={190} label="模板相同 ≠ 输入相同"/><Tiny x={400} y={145} w={190} label="签名正确 ≠ 内容安全"/><Tiny x={635} y={145} w={190} label="搜索相关 ≠ 获准使用"/>
  </DiagramZone>
  <Card x={45} y={220} w={335} h={65} title="stable 改了，正在执行的任务要跟着变？" sub="模板、有效 Prompt 与精确版本" hue="lavender" onClick={jump('ch15-prompt')}/>
  <Card x={420} y={220} w={335} h={65} title="外部 Skill 下载下来，为什么不能直接用？" sub="完整能力包、内部准入和运行时限制" hue="yellow" onClick={jump('ch15-skill')}/>
  <Card x={45} y={315} w={335} h={65} title="服务端点换了，需要重发一版能力吗？" sub="MCP、Agent、AgentSpec 与调用快照" hue="blue" onClick={jump('ch15-service')}/>
  <Card x={420} y={315} w={335} h={65} title="索引找到旧版本，谁说它还能不能用？" sub="评审流水线与权威 Registry" hue="peach" onClick={jump('ch15-registry')}/>
  <Card x={45} y={410} w={335} h={65} title="固定依赖和按任务找能力，怎样共存？" sub="声明解析、ARD 与按需 RAD" hue="sage" onClick={jump('ch15-discovery')}/>
  <Card x={420} y={410} w={335} h={65} title="一份风险包，怎样追到所有受影响调用？" sub="Context 装配、Manifest 与撤回闭环" hue="lavender" onClick={jump('ch15-context')}/>
 </>;
}

function Prompt() {
 return <>
  <Heading title="Prompt 从文本变成结构化的行为契约" sub="原型可以很短，发布时仍要说清指令层级、适用范围与输出要求"/>
  <DiagramZone x={45} y={110} w={710} h={265} title="可发布 Prompt 版本" hue="lavender">
   <Card x={65} y={150} w={200} h={65} title="指令层 + 模板" sub="来源、顺序与稳定优先级" hue="lavender"/>
   <Card x={300} y={150} w={200} h={65} title="变量 Schema" sub="名称 / 类型 / 长度 / 默认值" hue="yellow"/>
   <Card x={535} y={150} w={200} h={65} title="输入输出契约" sub="结构化格式 / 异常处理" hue="blue"/>
   <Card x={65} y={280} w={315} h={60} title="依赖：模型、工具、知识与语言" sub="缺少对应能力时不能当作可正常执行" hue="sage"/>
   <Card x={425} y={280} w={310} h={60} title="评测：结构、任务与运行约束" sub="样例、边界、拒绝、延迟与 Token" hue="paper"/>
  </DiagramZone>
  <Tiny x={400} y={425} w={560} label="用户 / 检索 / 工具数据 → 受控渲染指定变量位置，不任意拼接指令"/>
  <Caption y={480}>文字、接口和行为三类变更都要评测；只有总分无法解释模型与环境差异</Caption>
 </>;
}

function Tags() {
 return <>
  <Heading title="可移动的标签，解析成不可变的任务依赖" sub="Prompt 正文、变量、模型和 Context 来源共同组成一次实际生效输入"/>
  <Card x={45} y={130} w={160} h={65} title="stable 标签" sub="推荐指向可以改变" hue="yellow"/>
  <Card x={320} y={130} w={160} h={65} title="任务开始解析" sub="得到 Prompt v2.3" hue="blue"/>
  <Card x={595} y={130} w={160} h={65} title="任务内固定 v2.3" sub="不会中途跟到 v2.4" hue="sage"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <DiagramZone x={45} y={295} w={710} h={125} title="有效 Prompt 的指纹与可追溯条件" hue="paper">
   <Caption y={340}>Prompt 精确版本 + 变量保护引用 + 模型与参数 + 工具定义版本</Caption>
   <Caption y={385}>策略版本 + Context 来源 → 运行系统生成指纹 → Context Manifest</Caption>
  </DiagramZone>
  <Caption y={470}>灰度与回滚移动标签，历史内容不覆盖；下一任务或明确阶段边界再采用新组合</Caption>
 </>;
}

function Package() {
 return <>
  <Heading title="Skill 的内容摘要必须覆盖完整包" sub="脚本、参考模板或依赖变化，即使 SKILL.md 没变，也可能改变实际行为"/>
  <DiagramZone x={45} y={110} w={330} h={310} title="能力包 · 同版本同摘要" hue="yellow">
   <Card x={65} y={150} w={290} h={55} title="SKILL.md + Manifest" sub="说明 / 发现信息 / 权限与输入输出" hue="yellow"/>
   <Card x={65} y={245} w={290} h={55} title="scripts / templates / references" sub="入口、运行时和锁定依赖明确" hue="blue"/>
   <Card x={65} y={340} w={290} h={55} title="tests + LICENSE + 所有附属文件" sub="完整包摘要，不只哈希说明正文" hue="sage"/>
  </DiagramZone>
  <DiagramZone x={425} y={110} w={330} h={310} title="发现与运行契约" hue="paper">
   <Caption x={590} y={170}>解决哪类任务，输入和产物是什么</Caption>
   <Caption x={590} y={230}>不适用情况、风险和必要权限</Caption>
   <Caption x={590} y={290}>运行时、工具与依赖版本锁定</Caption>
   <VerdictBadge x={445} y={355} ok={false} text="凭证不可写进包或 Context"/>
  </DiagramZone>
  <Caption y={470}>Python 版本升级、开始依赖新工具，也需要兼容性判断与新版本记录</Caption>
 </>;
}

function Intake() {
 return <>
  <Heading title="外部 Skill：先隔离接收，再形成内部可信来源" sub="签名与摘要保证来源和完整性，安全性还需要内容、行为和运行限制共同验证"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={65} title="来源核实" sub="发布者 / 许可 / 原址 / 时间" hue="blue"/>
  <Card x={320} y={140} w={160} h={65} title="完整性与静态检查" sub="包摘要 / 脚本 / 指令 / 依赖" hue="yellow"/>
  <Card x={585} y={140} w={160} h={65} title="隔离样例验证" sub="无生产数据和长期凭据" hue="peach"/>
  <Arrow points={[[215,172],[320,172]]}/><Arrow points={[[480,172],[585,172]]}/>
  <Card x={55} y={335} w={300} h={70} title="内部接收区域：候选不可被生产发现" sub="失败回作者修正，不由扫描器静默改包" hue="muted"/>
  <Card x={445} y={335} w={300} h={70} title="人工确认后发布内部不可变版本" sub="业务必要性 / 维护责任 / 最小权限" hue="sage"/>
  <Arrow points={[[665,205],[665,335]]}/>
  <Caption y={470}>Nacos Skill Registry 可接 Pipeline 扫描，但扫描通过不等于绝对安全</Caption>
 </>;
}

function Restrictions() {
 return <>
  <Heading title="被批准的 Skill，也只能拿到当前任务所需能力" sub="整理本地 Markdown 的方法，不该自动继承所在 Agent 的云管理权限"/>
  <DiagramZone x={45} y={110} w={710} h={125} title="运行时授权范围取交集" hue="sage">
   <Tiny x={165} y={170} w={180} label="Skill Manifest 声明"/>
   <Tiny x={400} y={170} w={180} label="当前 Task 实际授权"/>
   <Tiny x={635} y={170} w={180} label="环境与资源端限制"/>
  </DiagramZone>
  <Card x={55} y={320} w={200} h={75} title="任务目录与指定数据" sub="其他项目和密钥路径不可见" hue="blue"/>
  <Card x={300} y={320} w={200} h={75} title="出口按需开放" sub="指定服务 / 方法 / 数据检查" hue="yellow"/>
  <Card x={545} y={320} w={200} h={75} title="短期凭证由环境注入" sub="不由包携带全部权限" hue="peach"/>
  <Caption y={450}>依赖漏洞、上游风险与策略变化触发重新检查，结论关联工具和策略版本</Caption>
  <Caption y={480}>普通废弃留迁移时间；安全撤回阻止新加载，并按严重程度处置运行任务</Caption>
 </>;
}

function Mcp() {
 return <>
  <Heading title="同一 MCP 能力版本，可以有持续变化的多个运行端点" sub="Schema、Tool 描述与返回结构变化影响模型选择；扩缩容不应改写能力历史"/>
  <Card x={45} y={135} w={190} h={75} title="MCP Registry" sub="名称 / 版本 / Tool 定义 / 状态" hue="yellow"/>
  <Card x={315} y={135} w={175} h={75} title="Router / MCP Client" sub="搜索 / 连接 / 原生调用" hue="lavender"/>
  <Arrow points={[[235,172],[315,172]]}/>
  <DiagramZone x={565} y={110} w={190} h={290} title="同版本不同实例" hue="blue">
   <Card x={585} y={155} w={150} h={55} title="端点 A · 健康" hue="blue"/>
   <Card x={585} y={285} w={150} h={55} title="端点 B · 异常" hue="muted"/>
  </DiagramZone>
  <Arrow points={[[490,172],[585,182]]}/>
  <Card x={55} y={320} w={420} h={75} title="来源：新服务注册 / 已有 API 转换 / 外部导入" sub="定义发布属于管理链；参数映射和实际请求执行属于数据链" hue="paper"/>
  <Caption y={470}>资源在线、端点健康、当前获准分别判断；长期凭证不写进可搜索描述</Caption>
 </>;
}

function AgentSpec() {
 return <>
  <Heading title="AgentSpec 组装实现，Agent Registry 暴露可调用对象" sub="两类资源管理层次不同，不应共用一个版本号掩盖各自历史"/>
  <DiagramZone x={45} y={115} w={330} h={275} title="AgentSpec Registry" hue="yellow">
   <Card x={65} y={155} w={290} h={65} title="Manifest + 资源引用 + 运行配置" sub="Prompt / Skill / MCP / 附属文件" hue="yellow"/>
   <Card x={65} y={290} w={290} h={65} title="构建、部署或启动解析" sub="锁定资源组合，准备实际 Agent" hue="lavender"/>
   <Arrow points={[[210,220],[210,290]]}/>
  </DiagramZone>
  <DiagramZone x={425} y={115} w={330} h={275} title="Agent Registry" hue="sage">
   <Card x={445} y={155} w={290} h={65} title="带版本的调用描述" sub="能力 / 输入输出 / 协议原生描述" hue="sage"/>
   <Card x={445} y={290} w={290} h={65} title="运行端点与可见范围" sub="上游发现后用原生协议交互" hue="blue"/>
   <Arrow points={[[590,220],[590,290]]}/>
  </DiagramZone>
  <Arrow points={[[355,322],[445,322]]} label="构建后登记"/>
  <Caption y={465}>AgentCard 不含实现中全部模型、Prompt 与 Skill；端点迁移不改变定义版本</Caption>
 </>;
}

function Rad() {
 return <>
  <Heading title="RAD：候选目录和可调用快照分别提供" sub="Nacos 3.3 版本线初步完成的协议无关发现；当前主要聚焦 A2A 适配"/>
  <Card x={45} y={130} w={170} h={70} title="Search" sub="名称 / 标签 / 协议候选" hue="yellow"/>
  <Card x={315} y={130} w={170} h={70} title="Discover" sub="精确在线版本与内容摘要" hue="sage"/>
  <Card x={585} y={130} w={170} h={70} title="原生描述 + 端点快照" sub="协议版本 / 传输 / 来源 / 兼容范围" hue="blue"/>
  <Arrow points={[[215,165],[315,165]]}/><Arrow points={[[485,165],[585,165]]}/>
  <DiagramZone x={45} y={305} w={710} h={120} title="变化维护与消费" hue="paper">
   <Card x={65} y={340} w={300} h={55} title="Register / Deregister" sub="发布者维护完整 Endpoint Batch" hue="peach"/>
   <Card x={435} y={340} w={300} h={55} title="Watch" sub="感知完整替换快照，可由轮询实现订阅" hue="lavender"/>
  </DiagramZone>
  <Caption y={470}>Search 不承诺健康端点；实际消息、Task 与流式交互交给相应协议客户端</Caption>
 </>;
}

function Pipeline({paused}:{paused:boolean}) {
 return <>
  <Heading title="固定候选内容，再把不同资源接入匹配的检查节点" sub="公共流程统一状态和记录，Prompt、Skill、MCP、Agent、AgentSpec 保留各自验证方式"/>
  <Card x={45} y={130} w={150} h={65} title="草稿" sub="作者可修改" hue="yellow"/>
  <Card x={250} y={130} w={150} h={65} title="冻结候选摘要" sub="检查针对同一内容" hue="blue"/>
  <Card x={455} y={130} w={150} h={65} title="有序检查与人工评审" sub="格式 / 安全 / 任务评测" hue="lavender"/>
  <Card x={660} y={130} w={95} h={65} title="发布" sub="不可变版本" hue="sage"/>
  <Arrow points={[[195,162],[250,162]]}/><Arrow points={[[400,162],[455,162]]}/><Arrow points={[[605,162],[660,162]]}/>
  <Card x={455} y={330} w={300} h={65} title="在线范围与标签 → 灰度观察" sub="评测结果是输入，不自动获得发布权" hue="sage"/>
  <Arrow points={[[707,195],[707,330]]}/>
  <Arrow points={[[530,195],[530,260],[120,260],[120,195]]} label="拒绝回草稿，新摘要重检" animated paused={paused}/>
  <Caption y={455}>流水线不静默修复候选；管理员应急跳过检查要记录原因和风险接受人</Caption>
  <Caption y={483}>Agent 远程任务效果可由外部评测完成，但必须关联同一资源版本</Caption>
 </>;
}

function Registry() {
 return <>
  <Heading title="Registry 保存权威资源，Resolver 提供运行时确定引用" sub="统一标识与生命周期，不要求资源用同一种原生协议消费"/>
  <Card x={45} y={130} w={170} h={65} title="管理与发布" sub="编辑 / 评审 / 版本 / 标签" hue="peach"/>
  <Card x={315} y={130} w={170} h={65} title="权威 Registry" sub="状态 / 权限 / 引用关系" hue="yellow"/>
  <Card x={585} y={130} w={170} h={65} title="AI 内容存储" sub="包与正文，通过摘要关联" hue="blue"/>
  <Arrow points={[[215,162],[315,162]]}/><Arrow points={[[485,162],[585,162]]}/>
  <Card x={45} y={330} w={170} h={65} title="运行时请求" sub="身份 / Namespace / 资源引用" hue="lavender"/>
  <Card x={315} y={330} w={170} h={65} title="Policy + Resolver" sub="资格 / 版本 / 内容摘要" hue="sage"/>
  <Card x={585} y={330} w={170} h={65} title="原生加载或连接" sub="渲染 / Loader / 协议客户端" hue="blue"/>
  <Arrow points={[[215,362],[315,362]]}/><Arrow points={[[485,362],[585,362]]}/>
  <Arrow points={[[400,330],[400,195]]}/>
  <Caption y={470}>管理链路耗时可长，运行链路要稳定快速；本地缓存仍校验摘要与撤回策略</Caption>
 </>;
}

function IndexAuthority() {
 return <>
  <Heading title="Document、Chunk、Embedding 是可重建的搜索投影" sub="资源身份、版本、在线状态、权限和内容摘要，仍以权威 Registry 为准"/>
  <Card x={45} y={135} w={180} h={75} title="不可变资源版本" sub="正文 / 包 / 能力定义" hue="yellow"/>
  <Card x={310} y={135} w={180} h={75} title="索引构建任务" sub="来源版本 / 分段 / 向量模型" hue="blue"/>
  <Card x={575} y={135} w={180} h={75} title="派生搜索索引" sub="关键词 / 向量 / 资源关系" hue="lavender"/>
  <Arrow points={[[225,172],[310,172]]}/><Arrow points={[[490,172],[575,172]]}/>
  <Card x={310} y={335} w={445} h={65} title="返回前按当前 Registry 资格再核对" sub="撤回版本排除；描述与正文不同版本则拒绝混用" hue="sage"/>
  <Arrow points={[[665,210],[665,335]]}/>
  <Tiny x={160} y={365} w={205} label="重试 / 回填 / 定期核对"/>
  <Caption y={465}>换向量模型只重建索引，不改原资产；向量能力可选，基础关键词检索仍可工作</Caption>
 </>;
}

function Binding() {
 const rows=[['构建期','精确版本随 Release 固定','离线清楚，更新需重交付'],['部署期','按目标环境解析 Lock Manifest','适合多环境，发布前完成校验'],['启动 / 任务期','解析 stable，下载校验再使用','更新灵活，依赖缓存与失败策略']];
 return <>
  <Heading title="稳态依赖已知，重点是确定性解析而不是语义搜索" sub="声明 Namespace、资源类型、名称与版本选择方式，最后得到精确版本和摘要"/>
  {rows.map(([when,mechanism,trade],i)=><g key={when}>
   <StepBadge x={80} y={155+i*100} num={i+1}/>
   <Card x={110} y={120+i*100} w={180} h={70} title={when} hue={i===2?'sage':'blue'}/>
   <text x={520} y={145+i*100} textAnchor="middle" fontSize={14} fontWeight={700}>{mechanism}</text>
   <text x={520} y={177+i*100} textAnchor="middle" fontSize={13} fill="#75687e">{trade}</text>
  </g>)}
  <Caption y={455}>收到更新先在旁路下载、校验与连接验证；下个任务或明确阶段边界才切换</Caption>
  <Caption y={484}>本地同名调试文件必须标为未发布，不能静默覆盖 Registry 的正式版本</Caption>
 </>;
}

function Requirement() {
 return <>
  <Heading title="ARD 输入应表达当前能力需求，避免只搜一个宽泛词" sub="示例：刚发布后订单接口延迟升高，需要带证据和不确定性的诊断"/>
  <Card x={45} y={120} w={260} h={70} title="原始用户意图" sub="服务 / 时间 / 现象 / 期望结果" hue="peach"/>
  <Card x={425} y={120} w={330} h={70} title="结构化 Capability Requirement" sub="领域 / 数据类型 / 环境 / 风险 / 权限 / 成本" hue="blue"/>
  <Arrow points={[[305,155],[425,155]]}/>
  <DiagramZone x={45} y={290} w={710} h={135} title="混合召回，保持事实边界" hue="paper">
   <Card x={65} y={330} w={200} h={60} title="关键词" sub="名称 / 产品 / 错误码" hue="yellow"/>
   <Card x={300} y={330} w={200} h={60} title="可选向量" sub="任务与能力的语义相关" hue="lavender"/>
   <Card x={535} y={330} w={200} h={60} title="资源关系" sub="Skill 依赖哪些工具" hue="sage"/>
  </DiagramZone>
  <Caption y={465}>能力发现不需要整份敏感日志；使用必要类型范围或保护摘要，不增添未确认事实</Caption>
 </>;
}

function Eligibility() {
 return <>
  <Heading title="相关性决定排序，治理资格决定能否出现与使用" sub="高分候选也可能已经撤回、无权访问或不适配当前生产环境"/>
  <Card x={45} y={140} w={160} h={75} title="检索前过滤" sub="身份 / Namespace / 类型" hue="peach"/>
  <Card x={320} y={140} w={160} h={75} title="多路召回与排序" sub="名称 / 语义 / 依赖关系" hue="lavender"/>
  <Card x={595} y={140} w={160} h={75} title="候选资格核对" sub="在线 / 授权 / 环境 / 风险" hue="sage"/>
  <Arrow points={[[205,177],[320,177]]}/><Arrow points={[[480,177],[595,177]]}/>
  <Card x={320} y={335} w={435} h={65} title="治理过滤完成后，才分页并返回可解释候选" sub="记录主要匹配原因、来源、状态与必要条件" hue="yellow"/>
  <Arrow points={[[675,215],[675,335]]}/>
  <VerdictBadge x={55} y={350} ok={false} text="相关性 ≠ 安全性"/>
  <Caption y={465}>先分页再过滤可能泄露不可见资源数量；选中资源不自动扩大当前任务权限</Caption>
 </>;
}

function ArdRad() {
 return <>
  <Heading title="ARD 是广义资源发现，RAD 补充远程 Agent 调用快照" sub="两条路径复用同一 Agent 资源、版本、可见范围和权限语义"/>
  <DiagramZone x={45} y={110} w={710} h={150} title="ARD · 按意图跨资源发现并获取具体资源" hue="yellow">
   <Tiny x={150} y={165} w={130} label="Prompt"/><Tiny x={315} y={165} w={130} label="Skill"/>
   <Tiny x={480} y={165} w={130} label="MCP Server"/><Tiny x={650} y={165} w={130} label="Agent"/>
   <Caption y={230}>仅获取 Agent 资源详情，可以停留在 ARD 的统一获取流程</Caption>
  </DiagramZone>
  <Card x={45} y={340} w={310} h={70} title="Prompt Resolver / Skill Loader / MCP Client" sub="按资源类型原生消费" hue="blue"/>
  <Card x={445} y={340} w={310} h={70} title="需要远程调用：按需进入 RAD" sub="精确版本 + 原生协议描述 + 当前端点" hue="sage"/>
  <Arrow points={[[650,260],[650,340]]} label="专门路径"/>
  <Arrow points={[[200,260],[200,340]]}/>
  <Caption y={470}>Nacos 当前主要聚焦本地或私有 Registry；没有上游配置不能声称公共联邦已实现</Caption>
 </>;
}

function Compiler() {
 return <>
  <Heading title="发现摘要先比较，执行内容再按需装进正确层级" sub="不是把所有候选拼进系统提示；资源本体的加载方式和指令信任级别要保留"/>
  <Card x={45} y={115} w={170} h={65} title="候选摘要" sub="名称 / 能力 / 风险 / 原因" hue="yellow"/>
  <Card x={315} y={115} w={170} h={65} title="选定并解析精确版本" sub="同一逻辑版本与摘要" hue="blue"/>
  <Card x={585} y={115} w={170} h={65} title="Context Compiler" sub="层级 / 信任 / Token 预算" hue="lavender"/>
  <Arrow points={[[215,147],[315,147]]}/><Arrow points={[[485,147],[585,147]]}/>
  <DiagramZone x={45} y={290} w={710} h={135} title="装配结果保留来源与重要约束" hue="paper">
   <Card x={65} y={330} w={200} h={60} title="策略 + 当前任务" sub="受信层级与目标限制完整保留" hue="peach"/>
   <Card x={300} y={330} w={200} h={60} title="已批准方法与工具" sub="Skill 步骤先，参考和 Schema 按需" hue="sage"/>
   <Card x={535} y={330} w={200} h={60} title="知识 / 网页 / 调用结果" sub="作为数据，不升级成系统指令" hue="blue"/>
  </DiagramZone>
  <Caption y={470}>新增内容继续核对版本、权限和预算；记录摘要、去重、裁剪与排除原因</Caption>
 </>;
}

function Consistency() {
 return <>
  <Heading title="回退的是已验证组合，不能随手拼一套新旧混合依赖" sub="内容版本与端点健康分开：端点故障不应改写历史能力定义"/>
  <DiagramZone x={40} y={110} w={340} h={290} title="错误：逐个拿到什么就用什么" hue="paper">
   <Card x={65} y={160} w={290} h={60} title="新 Prompt：要求新输出 Schema" hue="lavender"/>
   <Card x={65} y={290} w={290} h={60} title="旧 Skill 缓存：仍按旧字段执行" hue="peach"/>
   <Arrow points={[[210,220],[210,290]]}/>
   <VerdictBadge x={65} y={365} ok={false} text="各自可读，不代表组合可用"/>
  </DiagramZone>
  <DiagramZone x={420} y={110} w={340} h={290} title="正确：Lock Manifest 固定组合" hue="sage">
   <Card x={445} y={160} w={290} h={60} title="版本、摘要、依赖与环境全部校验" hue="sage"/>
   <Card x={445} y={290} w={290} h={60} title="整体回退上组，或停止等待依赖" sub="可选长尾能力重新发现也要重新校验" hue="yellow"/>
   <Arrow points={[[590,220],[590,290]]}/>
  </DiagramZone>
  <Caption y={465}>同版本可切健康兼容端点；资源内容在明确任务或阶段边界重新解析</Caption>
 </>;
}

function Manifest() {
 return <>
  <Heading title="Context Manifest：本次实际用了什么，为什么选它" sub="它是可定位装配来源的结构记录，不是把完整敏感 Context 复制一遍"/>
  <DiagramZone x={45} y={110} w={710} h={275} title="一次调用的可追溯装配记录" hue="yellow">
   <Card x={65} y={150} w={200} h={70} title="运行锚点" sub="Release / 模型 / 策略 / 时间" hue="lavender"/>
   <Card x={300} y={150} w={200} h={70} title="精确资源" sub="命名空间 / 类型 / 名称 / 版本 / 摘要" hue="blue"/>
   <Card x={535} y={150} w={200} h={70} title="发现与权限" sub="ARD / RAD 请求、理由与实际授权" hue="sage"/>
   <Card x={65} y={280} w={315} h={65} title="现场引用" sub="变量保护引用 / 真实端点 / 缓存状态" hue="yellow"/>
   <Card x={425} y={280} w={310} h={65} title="输入处理" sub="保留、摘要、裁剪、排除与 Context 指纹" hue="peach"/>
  </DiagramZone>
  <Caption y={435}>Trace 关联 Manifest，再关联资源发布记录，区分资源、模型、端点和数据变化</Caption>
  <Caption y={475}>回放重建条件，不保证逐字相同；原数据已删除时明确缺失，不以新数据冒充</Caption>
 </>;
}

function Withdrawal() {
 return <>
  <Heading title="故障诊断 Skill 被发现违规外传：从版本追到实际外部请求" sub="正文端到端示例：核心依赖固定，订单长尾能力动态发现，风险处置仍依赖完整记录"/>
  <Card x={45} y={130} w={160} h={70} title="确认风险版本" sub="包摘要 / 外传地址 / 行为记录" hue="peach"/>
  <Card x={320} y={130} w={160} h={70} title="下线并阻止新加载" sub="清待用缓存，按风险停任务" hue="yellow"/>
  <Card x={595} y={130} w={160} h={70} title="反向定位使用方" sub="Agent / 环境 / 历史任务" hue="blue"/>
  <Arrow points={[[205,165],[320,165]]}/><Arrow points={[[480,165],[595,165]]}/>
  <Card x={45} y={335} w={300} h={70} title="Manifest + Trace 核对已授权限与请求" sub="是否实际访问外部，是否携带敏感内容" hue="lavender"/>
  <Card x={445} y={335} w={310} h={70} title="新版本重新扫描、隔离验证与人工评审" sub="通过后恢复标签和可发现范围" hue="sage"/>
  <Arrow points={[[675,200],[675,265],[195,265],[195,335]]}/>
  <Arrow points={[[345,370],[445,370]]}/>
  <Caption y={470}>观察撤回后新加载数、处置时间、任务结果与人工修正；不把候选采用率当质量证明</Caption>
 </>;
}

const flatPages:IllustrationPages={
 'llm-ch15-guide':[{label:'第15章能力资产版本影响发现和风险追溯工程导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch15-prompt':[
  {label:'Prompt结构化模板变量依赖与发布评测契约',render:()=> <Prompt/>},
  {label:'移动标签任务边界锁定与有效Prompt完整输入指纹',render:()=> <Tags/>},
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

const effectivePrompt=lessons.find(lesson=>lesson.scene==='llm-ch15-prompt');
if(effectivePrompt) effectivePrompt.steps.push({
 title:'模板没变，最终输入仍可能变了',anchor:'输入指纹',
 lead:'有效 Prompt 由精确模板、变量与装配依赖共同决定。',
 points:[{label:'模板层',text:'固定逻辑名称、版本与模板内容摘要'},
  {label:'装配层',text:'变量快照、模型参数、工具、策略和检索材料分别记版本'},
  {label:'运行层',text:'保存有效组合指纹，敏感变量用受保护引用'},
  {label:'排错',text:'先比较实际输入组合，再判断是不是模型退化'}],
 takeaway:'标签只是解析入口，运行记录必须留下解析后的精确版本。',
});
pages['llm-ch15-prompt'].push({label:'有效Prompt六槽位与组合指纹解剖',canvas:'2d',render:()=> <>
 <Heading title="同一个模板版本，可能拼出不同的实际输入" sub="机制演示 · 不把敏感变量复制进可搜索的资源描述"/>
 <DiagramZone x={55} y={115} w={690} h={230} title="有效输入 · 六项都要有精确落点" hue="paper">
 {[
  ['模板','complaint@3'],['变量','受保护快照 #17'],['模型','M-A / 参数摘要'],
  ['工具','refund@2'],['策略','policy@4'],['材料','知识水位 9'],
 ].map(([name,value],i)=>{const x=80+(i%3)*225,y=150+Math.floor(i/3)*95;return <g key={name}>
  <text x={x} y={y} fontSize={12} fontWeight={700}>{name}</text>
  <Tiny x={x+95} y={y+35} w={190} label={value}/>
 </g>})}
 </DiagramZone>
 <Arrow points={[[400,345],[400,390]]} label="组合摘要"/>
 <Card x={215} y={395} w={370} h={55} title="ContextManifest · fingerprint P17" sub="可判断两次执行是否使用同一组条件" hue="sage"/>
 <Caption y={480}>模板 Registry 管权威模板；Harness 记录这一次真正装进窗口的组合</Caption>
</>});
