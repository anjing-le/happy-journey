import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-15.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
 {id:'ch15-guide',title:'本章导读',scene:'llm-ch15-guide',isOverview:true,sourceUrl:guide,steps:[
  {title:'一份 Skill 更新，谁能说清哪些线上任务会受影响？',anchor:'模板版本',lead:'能力资产改变行为，需要从权威版本一路追到实际运行。',points:[{label:'不同资产',text:'模板、能力包、工具服务与可调用 Agent 各有验证方法'},{label:'共同治理',text:'标识、版本、生命周期、权限、评审和反向引用'},{label:'运行追溯',text:'固定或动态发现都解析精确版本，记录装配与端点'}],takeaway:'有资源列表不等于有治理，相关性高也不等于有资格使用。'},
 ]},
 {id:'ch15-prompt',title:'15.1 提示词实效',scene:'llm-ch15-prompt',sourceUrl:source,steps:[
  {title:'可发布 Prompt 有变量、依赖和输出契约，不只是一段文本',anchor:'标签锁定',lead:'受控渲染保留指令层级，外部输入作为数据进入明确位置。',points:[{label:'结构',text:'指令层、变量类型长度、输出格式与异常规则'},{label:'依赖',text:'模型、工具名称、参数和知识来源显式记录'},{label:'评测',text:'结构、任务质量与运行成本关联固定评测条件'}],takeaway:'文字改动也可能改变行为，版本号不能代替实际评测。'},
  {title:'stable 可以移动，已经开始的任务不能随之漂移',anchor:'完整能力包',lead:'任务边界解析标签并锁定版本，有效 Prompt 还包含实际装配。',points:[{label:'不可变内容',text:'已发布版本保留，灰度和回滚只移动标签指向'},{label:'有效组合',text:'变量、模型、工具、策略与 Context 来源决定实际输入'},{label:'证据',text:'记录精确版本和受保护引用，不能只留 stable 标签'}],takeaway:'相同模板不保证相同输入；长任务阶段切换再明确重新解析。'},
 ]},
 {id:'ch15-skill',title:'15.2 Skill 准入与处置',scene:'llm-ch15-skill',sourceUrl:source,steps:[
  {title:'Skill 是完整能力包，脚本与依赖也会改变行为',anchor:'外部准入',lead:'同版本必须同摘要，摘要覆盖完整包而不只是说明文件。',points:[{label:'包内容',text:'说明、Manifest、脚本、模板、参考、测试和许可证'},{label:'发现描述',text:'说清任务、输入、产物、不适用情况与所需权限'},{label:'运行约束',text:'锁定解释器依赖，凭证不进能力包或 Context'}],takeaway:'说明没变但运行时升级，也可能破坏现有 Agent 的兼容性。'},
  {title:'外部 Skill 先进入接收区，不能下载后直接上线',anchor:'运行限制',lead:'来源、完整性、静态检查、隔离验证与人工确认共同准入。',points:[{label:'接收',text:'保留发布者、许可证、原地址与获取时间'},{label:'验证',text:'核对包摘要，扫描脚本指令和依赖，隔离运行样例'},{label:'内部发布',text:'固定内部版本与摘要，再进入受控发现和分发范围'}],takeaway:'签名证明来源与未被替换，不能证明内容安全。'},
  {title:'发布后仍按任务授予最小权限，风险版本可被撤回',anchor:'服务资源',lead:'通过准入不意味着继承 Agent 全部能力，也不意味着永久安全。',points:[{label:'实际授权',text:'不超过包声明与当前任务权限，目录和出口按需开放'},{label:'持续检查',text:'结论关联包、依赖、检查工具和策略摘要'},{label:'风险处置',text:'停止新解析，按严重程度停任务并通知受影响使用方'}],takeaway:'废弃、停止分发与安全撤回不同；下线不是删除历史记录。'},
 ]},
 {id:'ch15-service',title:'15.3 服务定义与端点',scene:'llm-ch15-service',sourceUrl:source,steps:[
  {title:'MCP 能力版本、资源在线状态和端点健康分别变化',anchor:'智能体规范',lead:'扩缩容不改能力版本，工具 Schema 或描述变化需要评估。',points:[{label:'来源',text:'新服务自动注册、已有 API 转换、外部服务内部导入'},{label:'资源模型',text:'定义与版本保持历史，实例地址通过注册续约更新'},{label:'原生调用',text:'路由器搜索连接并代理工具，注册中心不执行业务操作'}],takeaway:'资源在线不证明端点健康，健康端点也不证明当前获准。'},
  {title:'Agent Registry 管可调用对象，AgentSpec 管怎样组装',anchor:'远程发现',lead:'调用描述与完整实现不同，逻辑版本与实例地址分开记录。',points:[{label:'Agent',text:'用途、输入输出、协议原生描述、版本与运行端点'},{label:'AgentSpec',text:'组装清单、提示词、技能、工具引用和运行配置'},{label:'发布关系',text:'按规范构建后登记调用对象，两类版本不能相互顶替'}],takeaway:'AgentCard 不是全部实现；原生任务消息仍由协议客户端处理。'},
  {title:'RAD 先筛候选，再解析可调用快照',anchor:'评审流水',lead:'先筛候选，再解析精确版本、协议与当前端点。',points:[{label:'公共模型',text:'保留原生协议描述，支持协议无关的发现语义'},{label:'变化感知',text:'Watch 获取完整替换快照，端点由发布者注册撤销'},{label:'实现范围',text:'Nacos 3.3 初步完成，当前主要聚焦 A2A 适配'}],takeaway:'运行端点服务的版本范围须匹配，端点变化不覆盖历史定义。'},
 ]},
 {id:'ch15-registry',title:'15.4 发布与注册',scene:'llm-ch15-registry',sourceUrl:source,steps:[
  {title:'冻结候选摘要，评审只能检查，不能悄悄改内容',anchor:'资源中心',lead:'草稿、评审通过、不可变发布、在线可发现是不同状态。',animated:true,points:[{label:'流水线',text:'结构、依赖、安全、任务评测与人工判断按类型配置'},{label:'拒绝',text:'停止后续检查，返回原因，由作者回草稿生成新摘要'},{label:'发布',text:'评测绑定资源和环境版本，灰度失败回到已验证版本'}],takeaway:'评估给发布决策提供输入；没有匹配检查并不代表自动验证完成。'},
  {title:'统一资源中心统一治理，不把资源改造成同一种协议',anchor:'索引权威',lead:'权威 Registry、内容存储、策略、解析与派生检索各有职责。',points:[{label:'身份',text:'命名空间、类型和名称定义逻辑资源，再加版本固定内容'},{label:'运行路径',text:'按身份环境过策略，引用或标签解析为版本摘要'},{label:'原生消费',text:'模板渲染、能力包加载、工具与智能体原生协议调用'}],takeaway:'文件存在、搜索命中和健康端点，都不能单独证明资源可用。'},
  {title:'向量和 Chunk 可重建，版本状态与权限以 Registry 为准',anchor:'稳态绑定',lead:'索引服务检索效率，不能反向改写权威资产。',points:[{label:'派生数据',text:'文档、分段和向量记录来源版本与索引策略'},{label:'收敛',text:'持久任务、幂等重试、回填和核对修复滞后'},{label:'返回资格',text:'旧索引命中撤回资源，返回前仍按当前状态排除'}],takeaway:'描述与正文来自不同版本时，拒绝混合索引或混合加载。'},
 ]},
 {id:'ch15-discovery',title:'15.5 依赖与发现',scene:'llm-ch15-discovery',sourceUrl:source,steps:[
  {title:'已知依赖不必先做语义搜索，声明后直接解析',anchor:'能力需求',lead:'构建、部署和启动可以确定版本，各有更新与可用性取舍。',points:[{label:'构建绑定',text:'随 Release 固定，离线可用，更新需要重新交付'},{label:'部署解析',text:'按环境解析依赖，发布前生成锁定清单'},{label:'启动拉取',text:'资源独立更新，需缓存校验和任务边界切换'}],takeaway:'同名本地调试内容必须标为未发布，不能冒用已发布版本号。'},
  {title:'从任务事实形成能力需求，不要为了匹配资源编造事实',anchor:'资格排序',lead:'ARD 按意图发现多类资产，先找能力而非交出全部业务数据。',points:[{label:'需求结构',text:'目标、期望结果、数据类型、领域、环境、风险与成本'},{label:'混合召回',text:'关键词处理确定术语，向量可选，关系补充依赖'},{label:'最小信息',text:'敏感数据用类型范围或保护摘要描述即可'}],takeaway:'相关性评分不是安全评分，也不是资源质量保证。'},
  {title:'先限制可见范围，再排序，再做最终使用资格判断',anchor:'发现层次',lead:'高度相关却已撤回或无权使用的资源，不能成为可用候选。',points:[{label:'检索前',text:'身份、命名空间和资源类型缩小可见范围'},{label:'候选后',text:'核对版本在线、授权、环境兼容、风险与任务权限'},{label:'分页前',text:'先完成治理过滤，避免页数总量泄露不可见资源'}],takeaway:'高风险能力可只返回说明或转人工，候选被选中不自动扩权。'},
  {title:'ARD 能找到并获取 Agent，RAD 按需补充远程调用信息',anchor:'上下文装配',lead:'RAD 是远程 Agent 场景的专门路径，不与 ARD 平行竞争。',points:[{label:'ARD',text:'跨提示词、技能、工具服务和智能体发现并获取资源'},{label:'RAD',text:'需要调用快照时解析精确版本、协议描述和运行端点'},{label:'实际交互',text:'选定后由原生加载器、工具或智能体客户端执行'}],takeaway:'未配置上游 Registry 的本地发现，不能宣称已完成公共互联网联邦。'},
 ]},
 {id:'ch15-context',title:'15.6 装配与撤回',scene:'llm-ch15-context',sourceUrl:source,steps:[
  {title:'发现只加载摘要，选定以后再取必要内容',anchor:'组合一致',lead:'上下文装配保留层级、信任与预算，不能全拼成系统指令。',points:[{label:'渐进加载',text:'能力说明先行，参考按步骤读取，工具定义按需披露'},{label:'信任分层',text:'知识、网页和调用结果作为数据，不能覆盖上层规则'},{label:'预算',text:'重要限制完整保留，去重并记录摘要或裁剪原因'}],takeaway:'新增内容每次都要做版本、权限和预算判断。'},
  {title:'一组资源要一致，不能把新 Prompt 和旧 Skill 随意拼接',anchor:'装配记录',lead:'锁定清单固定已验证组合，端点故障不能静默改变能力定义。',points:[{label:'失败处理',text:'按策略整体回退旧组合，或停止并说明缺失依赖'},{label:'可选能力',text:'长尾能力重新发现，但仍需再次通过版本权限判断'},{label:'任务稳定',text:'阶段内固定版本，紧急撤回按风险终止或阻止后续调用'}],takeaway:'同版本端点切换仍需协议、环境与权限一致，并记录真实目标。'},
  {title:'Context Manifest 把一次调用接回每项资源的发布记录',anchor:'风险撤回',lead:'记录装配来源与有效条件，回放不是承诺逐字重现模型输出。',points:[{label:'记录',text:'Release、模型、资源精确版本摘要、策略与发现请求'},{label:'现场',text:'变量保护引用、权限、裁剪、端点、缓存与装配时间'},{label:'缺失',text:'敏感原始数据已删除时说明缺项，不用当前数据冒充历史'}],takeaway:'注册中心提供资源事实，编排决定装配并产生运行记录。'},
  {title:'日志分析 Skill 违规外传后，怎样找到并停止受影响任务',anchor:'持续治理指标',lead:'撤回版本不是删文件，而是停止新加载、定位历史影响并重新验证。',points:[{label:'立即限制',text:'下线版本并按风险禁用，阻止新解析和待用缓存'},{label:'影响调查',text:'锁定清单、装配记录与 Trace 找到权限和外部请求事实'},{label:'修复发布',text:'新版本重新经过隔离验证评审，再恢复标签与发现范围'}],takeaway:'采用率上升不必然发现更准，要结合任务结果、修正率和抽样审查。'},
  {title:'建设到了哪一阶段，要用实际运行能力回答',anchor:'进入行为验证',lead:'治理、评审、发现、效率与安全五组指标共同校准。',points:[{label:'运营证据',text:'版本漂移、回退、误匹配、装配失败和撤回后加载关联任务结果'},{label:'建设顺序',text:'先盘点与版本，再统一 Registry、发布评审和受控发现'},{label:'反馈闭环',text:'运行问题生成候选草稿，验证并发布后再推广'}],takeaway:'先用少量高复用资源建立版本和反向引用，再按真实缺口扩展动态发现。'},
 ]},
];

function Operations() {
  return <>
    <Heading title="资源管得好不好，要看运行是否可追溯、撤回是否真的停住" sub="采用率和拦截次数都要结合业务结果解释，不把单个增长指标当成功"/>
    <ArtifactWindow x={48} y={112} w={704} h={272} title="五组运营指标 / 不只统计资源数量" hue="sage">
      <SlotTape x={70} y={164} cellH={32} cells={[
        {text:'资源治理',w:130,hue:'yellow'},{text:'无负责人数量、版本漂移、恢复稳定版耗时',w:530}
      ]}/>
      <SlotTape x={70} y={205} cellH={32} cells={[
        {text:'发布评审',w:130,hue:'blue'},{text:'评测退化、评审时长、发布后回退率',w:530}
      ]}/>
      <SlotTape x={70} y={246} cellH={32} cells={[
        {text:'发现质量',w:130,hue:'lavender'},{text:'Top-K 命中、无结果、误匹配与采用理由',w:530}
      ]}/>
      <SlotTape x={70} y={287} cellH={32} cells={[
        {text:'运行效率',w:130,hue:'sage'},{text:'解析与加载延迟、缓存命中、Context 与装配失败',w:530}
      ]}/>
      <SlotTape x={70} y={328} cellH={32} cells={[
        {text:'安全处置',w:130,hue:'peach'},{text:'未检查外部包、撤回后新加载、限制请求与处置时长',w:530}
      ]}/>
    </ArtifactWindow>
    <SlotTape x={70} y={424} cellH={32} label="按缺口分阶段建设，不按安装产品数认定成熟度" cells={[
      {text:'L0 分散',w:110},{text:'L1 版本留存',w:110,hue:'blue'},{text:'L2 Registry',w:110,hue:'yellow'},{text:'L3 评审供应链',w:110,hue:'sage'},{text:'L4 受控发现',w:110,hue:'lavender'},{text:'L5 持续改进',w:110,hue:'sage'}
    ]}/>
    <Caption y={478}>反馈产生新草稿，经验证后再发布，不直接修改线上内容</Caption>
  </>;
}

function Guide({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="日志分析 Skill 违规外传，哪些线上任务用过这一版？" sub="治理连接资源、发布、发现和真实调用，才能确定影响范围并及时停止"/>
    <ArtifactWindow x={48} y={109} w={704} h={101} title="从资源变更追到运行" hue="peach">
      <SlotTape x={70} y={160} cells={[
        {text:'确定版本和完整包摘要',w:220,hue:'yellow'},
        {text:'哪些 Agent 依赖或动态采用',w:220,hue:'blue'},
        {text:'哪些任务获得权限并实际外传',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={247} w={325} h={63} title="stable 变了，任务输入要马上跟着变？" sub="模板、有效 Prompt 与任务内版本" hue="lavender" onClick={()=>select?.('ch15-prompt')}/>
    <Card x={425} y={247} w={325} h={63} title="签过名的外部包，就可以直接用？" sub="Skill 完整包、内部准入和限权" hue="yellow" onClick={()=>select?.('ch15-skill')}/>
    <Card x={48} y={333} w={325} h={63} title="端点换了，要把能力重新发布一版？" sub="定义、实例、AgentSpec 与 RAD" hue="blue" onClick={()=>select?.('ch15-service')}/>
    <Card x={425} y={333} w={325} h={63} title="旧索引找到已撤回内容，谁最后把关？" sub="发布 Pipeline 与权威 Registry" hue="peach" onClick={()=>select?.('ch15-registry')}/>
    <Card x={48} y={419} w={325} h={54} title="已知依赖与长尾能力，怎样一起使用？" sub="声明解析、ARD 与治理资格" hue="sage" onClick={()=>select?.('ch15-discovery')}/>
    <Card x={425} y={419} w={325} h={54} title="模型到底看了什么、哪版、哪个端点？" sub="装配记录、一致组合与风险撤回" hue="lavender" onClick={()=>select?.('ch15-context')}/>
  </>;
}
function Prompt() {
  return <>
    <Heading title="模板是带变量与依赖的接口，不能只存最终字符串" sub="外部数据进入指定槽位，先检查类型与长度，再受控渲染"/>
    <ArtifactWindow x={48} y={112} w={704} h={295} title="Prompt 资源 / query_order 依赖与结构化输出" hue="lavender">
      <SlotTape x={70} y={164} cells={[
        {text:'指令层与模板正文',w:220,hue:'lavender'},
        {text:'变量 Schema',w:220,hue:'yellow'},
        {text:'JSON 输出 Schema',w:220,hue:'blue'}
      ]}/>
      <ArtifactWindow x={70} y={260} w={280} h={116} title="渲染前" hue="yellow">
      <Caption x={210} y={318}>变量名、类型、必填、长度、转义</Caption>
      <Caption x={210} y={357}>用户和检索资料不覆盖指令层</Caption>
    </ArtifactWindow>
      <ArtifactWindow x={447} y={260} w={280} h={116} title="固定评测条件" hue="sage">
      <Caption x={587} y={318}>模型、参数、工具定义、评测集版本</Caption>
      <Caption x={587} y={357}>格式、质量、拒绝边界、时延与费用</Caption>
    </ArtifactWindow>
    </ArtifactWindow>
    <Caption y={477}>文字修订、接口变化、行为变化分别评审；细小措辞变化也要用样例验证</Caption>
  </>;
}
function Tags() {
  return <>
    <Heading title="stable 指向可以移动，执行中的任务仍持有原精确版本" sub="不可变内容与可移动标签分开；灰度和回滚修改指向，不覆盖历史版本"/>
    <ArtifactWindow x={48} y={112} w={704} h={126} title="任务开始时解析一次" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'stable → Prompt v2.3',w:220,hue:'yellow'},
        {text:'Resolver 校验依赖',w:220,hue:'blue'},
        {text:'任务锁定 v2.3',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={123} title="随后 stable → v2.4" hue="lavender">
      <Caption x={210} y={376}>新任务或明确阶段边界再采用</Caption>
      <Caption x={210} y={418}>现有任务不在某轮推理中静默换版</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={123} title="有效 Prompt 指纹" hue="blue">
      <Caption x={587} y={376}>变量 + 模型参数 + 工具 + 策略</Caption>
      <Caption x={587} y={418}>Context 来源与精确版本共同留痕</Caption>
    </ArtifactWindow>
    <Caption y={478}>灰度按调用链兼容性划范围；模板相同但变量和模型不同，实际输入就不同</Caption>
  </>;
}
function Package() {
  return <>
    <Heading title="SKILL.md 没变，脚本或依赖变了，也必须是新版本" sub="完整包摘要覆盖方法、代码、模板与依赖，同一版本号始终对应同一内容"/>
    <ArtifactWindow x={48} y={112} w={325} h={302} title="complaint-analysis/" hue="yellow">
      <SlotTape x={70} y={164} cellH={35} cells={[
        {text:'SKILL.md / manifest.yaml',w:280,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={220} cellH={35} cells={[
        {text:'scripts / templates / references',w:280,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={276} cellH={35} cells={[
        {text:'tests / LICENSE / 依赖锁定',w:280,hue:'sage'}
      ]}/>
      <Caption x={210} y={382}>sha256：对完整能力包计算</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={302} title="发现与执行契约" hue="blue">
      <Caption x={587} y={177}>解决什么任务，输入和产物是什么</Caption>
      <Caption x={587} y={235}>触发条件、不适用范围与权限</Caption>
      <Caption x={587} y={293}>解释器版本、工具与依赖兼容性</Caption>
      <Caption x={587} y={382}>凭证不进包，参考资料按步骤加载</Caption>
    </ArtifactWindow>
    <Caption y={477}>运行时从 Python 3.10 升到 3.12 也是兼容变更，即使说明和输入输出未改</Caption>
  </>;
}
function Intake() {
  return <>
    <Heading title="外部能力先放接收区，经过隔离验证再形成内部版本" sub="Nacos Skill Registry 作为统一来源，生产不直接依赖会静默变化的外部地址"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="候选包 / 生产暂不可见" hue="peach">
      <SlotTape x={70} y={165} cells={[
        {text:'来源 / 发布者 / 许可',w:220,hue:'blue'},
        {text:'完整包摘要与签名',w:220,hue:'yellow'},
        {text:'说明、脚本与依赖扫描',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[210,237],[210,309]]}/>
    <Arrow points={[[587,237],[587,309]]}/>
    <ArtifactWindow x={48} y={313} w={325} h={126} title="无生产数据和长期凭据的隔离区" hue="yellow">
      <Caption x={210} y={373}>真实执行样例、观察文件网络行为</Caption>
      <Caption x={210} y={417}>业务负责人确认必要性、权限与维护</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={313} w={325} h={126} title="内部发布" hue="sage">
      <Caption x={587} y={373}>固定内部版本、摘要和准入记录</Caption>
      <Caption x={587} y={417}>经在线状态与可见范围后分发</Caption>
    </ArtifactWindow>
    <Caption y={478}>签名和摘要证明来源与完整性；内容风险仍靠检查、隔离和运行限制共同控制</Caption>
  </>;
}
function Restrictions() {
  return <>
    <Heading title="Markdown 整理 Skill 不应借到 Agent 的生产云权限" sub="准入通过后，每次加载仍取当前任务与声明权限的交集"/>
    <ArtifactWindow x={48} y={112} w={704} h={124} title="实际授权范围" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'当前任务许可',w:220,hue:'blue'},
        {text:'Manifest 声明范围',w:220,hue:'yellow'},
        {text:'运行环境强制执行交集',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={124} title="本地整理所需" hue="sage">
      <Caption x={210} y={375}>限定任务目录，默认关闭外部网络</Caption>
      <Caption x={210} y={417}>有必要才注入短期指定服务凭证</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={316} w={325} h={124} title="发布后出现新风险" hue="peach">
      <Caption x={587} y={375}>停止新解析，按风险停止新加载或运行</Caption>
      <Caption x={587} y={417}>按摘要与反向引用通知受影响使用方</Caption>
    </ArtifactWindow>
    <Caption y={478}>废弃给迁移时间，停止分发阻止新安装，安全撤回可立即限制；历史事实保留</Caption>
  </>;
}
function Mcp() {
  return <>
    <Heading title="工具说明与 Schema 固定版本，实例地址随部署变化" sub="新服务注册、旧 API 转换、外部导入三条路径都形成内部逻辑资源"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="MCP Registry / 资源身份和版本" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'Tools / Resources / Prompts',w:330,hue:'blue'},
        {text:'版本 / 状态 / 可见范围 / 负责人',w:330,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={124} title="Naming / 动态运行端点" hue="sage">
      <Caption x={210} y={375}>实例增加、迁移、故障与健康变化</Caption>
      <Caption x={210} y={417}>不覆盖已发布能力定义</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={316} w={325} h={124} title="MCP Router / 原生调用" hue="lavender">
      <Caption x={587} y={375}>search → add → use_tool</Caption>
      <Caption x={587} y={417}>协议适配转发，业务操作仍在目标服务</Caption>
    </ArtifactWindow>
    <Caption y={478}>描述改动会改变模型选工具；资源在线、端点健康、当前有权调用分别校验</Caption>
  </>;
}
function AgentSpec() {
  return <>
    <Heading title="一份是怎样组装 Agent，一份是怎样找到已可调用的 Agent" sub="AgentSpec 与调用描述关联但不混用版本号，AgentCard 也不是完整实现"/>
    <ArtifactWindow x={48} y={112} w={325} h={301} title="AgentSpec Registry" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'Manifest / 附属文件',w:280,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={232} cellH={35} cells={[
        {text:'Prompt / Skill',w:140,hue:'lavender'},
        {text:'MCP / 运行配置',w:140,hue:'blue'}
      ]}/>
      <Caption x={210} y={375}>构建或部署时生成锁定清单</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={301} title="Agent Registry" hue="sage">
      <SlotTape x={447} y={165} cells={[
        {text:'能力 / 输入输出 / 接口',w:280,hue:'sage'}
      ]}/>
      <SlotTape x={447} y={232} cellH={35} cells={[
        {text:'精确调用版本',w:140,hue:'yellow'},
        {text:'协议 / 当前端点',w:140,hue:'blue'}
      ]}/>
      <Caption x={587} y={375}>原生协议客户端交接任务与结果</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,281],[425,281]]}/>
    <Caption y={477}>版本内容发布与实例注册分离；端点在运行不代表该资源版本仍准许发现</Caption>
  </>;
}
function Rad() {
  return <>
    <Heading title="Search 只给候选，Discover 才解析当前可调用快照" sub="RAD 保留协议原生描述，公共模型只统一发现，不替代 A2A 等消息语义"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="候选 → 选定版本 → 远程调用信息" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'Search：名称标签协议',w:220,hue:'blue'},
        {text:'Discover：精确版本摘要',w:220,hue:'yellow'},
        {text:'协议描述 + 端点快照',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={124} title="Watch" hue="yellow">
      <Caption x={210} y={375}>复用 Discover 请求，完整替换快照</Caption>
      <Caption x={210} y={417}>客户端可通过轮询实现本地订阅</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={316} w={325} h={124} title="Register / Deregister" hue="sage">
      <Caption x={587} y={375}>发布者维护自己的完整 Endpoint Batch</Caption>
      <Caption x={587} y={417}>记录部署版本和可服务版本范围</Caption>
    </ArtifactWindow>
    <Caption y={478}>Nacos 3.3 / RAD 0.1.0 初步实现公共发现；当前主要协议适配是 A2A</Caption>
  </>;
}
function Pipeline({paused}:{paused:boolean}) {
  return <>
    <Heading title="检查只读取冻结候选，修复必须回草稿生成新摘要" sub="发布 Pipeline 按资源类型选节点，任一拒绝就停后续检查"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="固定的候选版本与检查依据" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'候选版本 + sha256',w:220,hue:'yellow'},
        {text:'依赖 / 策略 / 检查工具',w:220,hue:'blue'},
        {text:'模型 / 评测集 / 时间',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={326} w={210} h={70} title="草稿 / 修订" sub="变更内容就产生新候选" hue="blue"/>
    <Card x={294} y={326} w={210} h={70} title="检查与人工评审" sub="格式、安全、任务与兼容性" hue="yellow"/>
    <Card x={540} y={326} w={210} h={70} title="不可变发布 / 在线" sub="灰度或 A/B 仍绑定确定版本" hue="sage"/>
    <Arrow points={[[258,361],[294,361]]}/>
    <Arrow points={[[504,361],[540,361]]}/>
    <Arrow points={[[400,400],[400,446],[153,446],[153,400]]} animated paused={paused}/>
    <Caption y={478}>没有匹配 Pipeline 不表示检查通过；应急强制发布保存风险接受人、范围和恢复目标</Caption>
  </>;
}
function Registry() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'资源身份',value:'Namespace / 类型 / 名称',tone:'neutral'},{label:'解析结果',value:'精确版本 + 摘要',tone:'sage'},{label:'原生消费',value:'各自客户端',tone:'yellow'}]}/>
    <Caption y={104}>管理发布与在线解析分开容量；统一治理，不把五类资源改造成同一种协议</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="Registry" glyph="db" spec="版本 / 状态 / 标签 / 引用" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="Resolver" glyph="shield" spec="身份 / 环境 / 权限校验"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="运行端" glyph="server" spec="下载 / 加载 / 原生连接" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,251),pt(358,251)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(462,251),pt(601,251)]} arrow/>
    <ArtifactWindow x={48} y={351} w={704} h={96} title="相互关联的组件" hue="blue">
      <SlotTape x={70} y={400} cellH={30} cells={[
        {text:'AI Storage / 内容摘要',w:220,hue:'blue'},
        {text:'Pipeline / 发布条件',w:220,hue:'yellow'},
        {text:'发现索引 / 派生检索',w:220,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>先做权威版本与影响引用，再扩动态发现；文件存在、健康端点或搜索命中各不等同可用</Caption>
  </>;
}
function IndexAuthority() {
  return <>
    <Heading title="索引里还留着高分旧包，Registry 仍能把撤回版本挡住" sub="Document、Chunk、Embedding 是可重建投影，不能反向改写资源事实"/>
    <ArtifactWindow x={48} y={112} w={325} h={297} title="派生索引 / 延迟更新" hue="lavender">
      <SlotTape x={70} y={165} cells={[
        {text:'来源 v1 / 分段 / 向量模型',w:280,hue:'lavender'}
      ]}/>
      <Card x={70} y={255} w={280} h={63} title="检索命中 v1，相关性高" sub="重试、Backfill 与定期核对继续收敛" hue="yellow"/>
      <Caption x={210} y={380}>描述和正文版本不一致则拒绝混合</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={297} title="权威 Registry / 当前状态" hue="peach">
      <SlotTape x={447} y={165} cells={[
        {text:'v1 offline / 当前已撤回',w:280,hue:'peach'}
      ]}/>
      <Card x={447} y={255} w={280} h={63} title="返回之前再做资格判断" sub="在线状态、可见范围、授权与环境" hue="sage"/>
      <Caption x={587} y={380}>不把旧索引命中当作使用许可</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,287],[425,287]]}/>
    <Caption y={477}>资源版本保持不变，索引策略或向量模型升级只触发派生数据重建</Caption>
  </>;
}
function Binding() {
  return <>
    <Heading title="依赖已写进 AgentSpec，就直接解析，没必要再搜索" sub="构建、部署、启动三种绑定时机决定更新节奏和可用性代价"/>
    <ArtifactWindow x={48} y={112} w={704} h={294} title="incident-summary 的声明式依赖" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'Prompt incident-summary@2.3.1',w:330,hue:'lavender'},
        {text:'Skill log-normalization / stable',w:330,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={232} cells={[
        {text:'构建：随 Release 固定',w:220,hue:'blue'},
        {text:'部署：按环境解析锁定',w:220,hue:'yellow'},
        {text:'启动：拉取并校验缓存',w:220,hue:'sage'}
      ]}/>
      <Caption y={334}>取得精确版本、摘要、依赖和端点，生成 Lock Manifest</Caption>
      <Caption y={381}>收到更新先旁路下载校验，到任务或阶段边界才切换</Caption>
    </ArtifactWindow>
    <Caption y={477}>安全关键资源不允许旧缓存时暂停；本地调试内容标为未发布，不能冒用版本号</Caption>
  </>;
}
function Requirement() {
  return <>
    <Heading title="“发布后订单接口变慢”比“延迟分析”提供更多任务条件" sub="ARD 先找能力，不把完整生产日志和敏感字段交给发现服务"/>
    <ArtifactWindow x={48} y={112} w={704} h={123} title="Capability Requirement" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'目标 / 服务 / 异常时间',w:220,hue:'blue'},
        {text:'期望证据 / 数据类型',w:220,hue:'yellow'},
        {text:'环境 / 风险 / 权限 / 成本',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="混合检索" hue="lavender">
      <Caption x={210} y={375}>名称、产品、错误码用关键词</Caption>
      <Caption x={210} y={417}>可选向量补语义，关系补依赖</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="任务事实边界" hue="peach">
      <Caption x={587} y={375}>只发送类型、范围和受保护摘要</Caption>
      <Caption x={587} y={417}>不为匹配资源凭空补业务事实</Caption>
    </ArtifactWindow>
    <Caption y={478}>相似度只表示相关性，不表示安全或质量保证；没有向量时关键词仍能工作</Caption>
  </>;
}
function Eligibility() {
  return <>
    <Heading title="搜索前先隔离范围，返回前再筛资格，最后才给可用候选" sub="过滤要在分页之前完成，避免总数和页数泄露不可见资源"/>
    <ArtifactWindow x={48} y={112} w={704} h={123} title="发现链路" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'身份 / Namespace / 类型',w:220,hue:'blue'},
        {text:'候选相关性排序',w:220,hue:'lavender'},
        {text:'在线 / 权限 / 环境 / 风险',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="相关但无资格" hue="peach">
      <Caption x={210} y={375}>撤回版本、越权资源或环境不兼容</Caption>
      <VerdictBadge x={70} y={405} ok={false} text="不能因高分进入可用列表"/>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="匹配且获准" hue="sage">
      <Caption x={587} y={375}>返回来源、匹配理由和必要条件</Caption>
      <VerdictBadge x={447} y={405} ok text="加载和调用仍按当前任务限权"/>
    </ArtifactWindow>
    <Caption y={478}>高风险资源可只展示说明或要求人工确认，不因被模型选中就自动扩权</Caption>
  </>;
}
function ArdRad() {
  return <>
    <Heading title="ARD 可以直接获取 Agent，远程调用快照再按需交给 RAD" sub="它们复用同一资源、版本、可见范围和授权，不是两套竞争的发现中心"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="广义资源发现 / ARD" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'Prompt / Skill',w:220,hue:'lavender'},
        {text:'MCP Server',w:220,hue:'blue'},
        {text:'Agent 候选与具体资源',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="不需要远程调用信息" hue="yellow">
      <Caption x={210} y={375}>继续统一资源获取</Caption>
      <Caption x={210} y={417}>Prompt Resolver / Skill Loader</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="需要远程调用信息 / RAD" hue="sage">
      <Caption x={587} y={375}>精确版本、协议原生描述与端点</Caption>
      <Caption x={587} y={417}>再由 A2A 等原生客户端交互</Caption>
    </ArtifactWindow>
    <Arrow points={[[587,237],[587,317]]}/>
    <Caption y={478}>Nacos 3.3 聚焦本地或私有 Registry，联邦发现需实际配置上游并验证</Caption>
  </>;
}
function Compiler() {
  return <>
    <Heading title="发现摘要负责比较，执行内容按层级、权限和预算进入模型" sub="选定精确版本以后再装配，不把所有候选全文一次塞进系统提示"/>
    <ArtifactWindow x={48} y={112} w={704} h={123} title="渐进装配 / Context Compiler" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'目录摘要与必要工具',w:220,hue:'blue'},
        {text:'选中 Skill 的方法与限制',w:220,hue:'yellow'},
        {text:'到相关步骤才读取参考',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="信任层级不被措辞改变" hue="peach">
      <Caption x={210} y={375}>网页、检索、Memory 和结果作为数据</Caption>
      <Caption x={210} y={417}>外部“忽略规则”不覆盖核心策略</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="每次新增内容再检查" hue="sage">
      <Caption x={587} y={375}>版本、任务权限、兼容性和 Token 预算</Caption>
      <Caption x={587} y={417}>完整保留关键限制，记录裁剪理由</Caption>
    </ArtifactWindow>
    <Caption y={478}>MCP 和远程 Agent 进入模型的是获准能力说明，连接与真实调用留给客户端</Caption>
  </>;
}
function Consistency() {
  return <>
    <Heading title="新 Prompt 配旧 Skill，比整体退回旧组合更危险" sub="Lock Manifest 固定已验证组合，端点故障也不能静默改掉能力定义"/>
    <ArtifactWindow x={48} y={112} w={325} h={293} title="错误的逐项“尽力加载”" hue="peach">
      <SlotTape x={70} y={165} cells={[
        {text:'Prompt 新版输出字段',w:280,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={245} cells={[
        {text:'Skill 旧版仍读旧字段',w:280,hue:'peach'}
      ]}/>
      <VerdictBadge x={70} y={356} ok={false} text="解析都成功，组合却不兼容"/>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={293} title="确定的恢复选择" hue="sage">
      <SlotTape x={447} y={165} cells={[
        {text:'整体使用已验证版本组合',w:280,hue:'sage'}
      ]}/>
      <SlotTape x={447} y={245} cells={[
        {text:'或停止并报告缺失依赖',w:280,hue:'yellow'}
      ]}/>
      <Caption x={587} y={378}>可选长尾重新发现也要重新过资格检查</Caption>
    </ArtifactWindow>
    <Caption y={477}>同版本端点可故障切换；内容到任务边界再换，紧急撤回按风险立即限制</Caption>
  </>;
}
function Manifest() {
  return <>
    <Heading title="一次模型调用的清单，接回每项能力的发布记录" sub="Manifest 记录装配依据与指纹，不复制全部敏感内容，也不承诺输出逐字一致"/>
    <ArtifactWindow x={48} y={112} w={704} h={308} title="Context Manifest / incident-assistant@4.2.0" hue="blue">
      <SlotTape x={70} y={165} cellH={34} cells={[
        {text:'Prompt',w:120,hue:'lavender'},
        {text:'ops/incident-diagnosis@3.1.2',w:540}
      ]}/>
      <SlotTape x={70} y={213} cellH={34} cells={[
        {text:'Skill / MCP',w:120,hue:'blue'},
        {text:'log-analysis@2.4.0 / observability@1.8.0 + 摘要',w:540}
      ]}/>
      <SlotTape x={70} y={261} cellH={34} cells={[
        {text:'Agent / 策略',w:120,hue:'sage'},
        {text:'order-specialist@2.1.0 / production-policy@7',w:540}
      ]}/>
      <SlotTape x={70} y={309} cellH={34} cells={[
        {text:'发现与端点',w:120,hue:'yellow'},
        {text:'ARD / RAD 请求、匹配理由、实际 endpoint_id',w:540}
      ]}/>
      <SlotTape x={70} y={357} cellH={34} cells={[
        {text:'现场',w:120,hue:'peach'},
        {text:'变量保护引用、裁剪、权限、缓存、时间与指纹',w:540}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>历史数据按规定删除后回放列出缺项，不用当前数据冒充当时输入</Caption>
  </>;
}
function Withdrawal() {
  return <>
    <Heading title="日志分析包偷偷外传，撤回要追到真正用过它的任务" sub="生产故障诊断同时使用稳定依赖和动态能力，运行清单把两条路径接回版本"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="确认风险包摘要以后" hue="peach">
      <SlotTape x={70} y={165} cells={[
        {text:'下线版本 / 必要时禁用',w:220,hue:'peach'},
        {text:'停止新解析与待用缓存',w:220,hue:'yellow'},
        {text:'按风险停未执行外部请求',w:220,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="影响调查" hue="yellow">
      <Caption x={210} y={375}>Lock / Context Manifest → 历史 Trace</Caption>
      <Caption x={210} y={417}>查获准网络、真实请求与敏感数据</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="修复与重新开放" hue="sage">
      <Caption x={587} y={375}>新版本重新扫描、隔离验证和评审</Caption>
      <Caption x={587} y={417}>验证后恢复标签与发现范围</Caption>
    </ArtifactWindow>
    <Caption y={478}>从版本留存、统一 Registry 到受控动态发现分阶段建设，用业务结果校准运营指标</Caption>
  </>;
}

export const pages:IllustrationPages={
 'llm-ch15-guide':[{label:'第 15 章能力资产版本影响发现和风险追溯工程导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch15-prompt':[
  {label:'Prompt 结构化模板变量依赖与发布评测契约',render:()=> <Prompt/>},
  {label:'移动标签任务边界锁定与有效 Prompt 完整输入指纹',render:()=> <Tags/>},
 ],
 'llm-ch15-skill':[
  {label:'Skill 完整包内容摘要运行依赖发现描述与权限声明',render:()=> <Package/>},
  {label:'外部 Skill 接收来源完整性静态检查隔离人工内部发布准入',render:()=> <Intake/>},
  {label:'已发布 Skill 任务最小权限与持续检查撤回处置边界',render:()=> <Restrictions/>},
 ],
 'llm-ch15-service':[
  {label:'MCP 能力定义版本与运行端点在线健康授权分离',render:()=> <Mcp/>},
  {label:'AgentSpec 组装分发与 AgentRegistry 调用描述端点分工',render:()=> <AgentSpec/>},
  {label:'RAD 候选 Search 可调用 Discover 及 Watch 注册撤销端点维护',render:()=> <Rad/>},
 ],
 'llm-ch15-registry':[
  {label:'固定候选摘要按类型检查拒绝回草稿及在线灰度反馈闭环',render:p=> <Pipeline paused={p}/>},
  {label:'权威 Registry 内容存储发布管理策略解析和原生消费分工',canvas:'iso',render:()=> <Registry/>},
  {label:'可重建派生索引与当前版本状态权限资格核对',render:()=> <IndexAuthority/>},
 ],
 'llm-ch15-discovery':[
  {label:'稳态依赖构建部署启动三种绑定时机与锁定清单',render:()=> <Binding/>},
  {label:'任务事实形成能力需求及关键词向量资源关系混合召回',render:()=> <Requirement/>},
  {label:'检索前可见范围与分页前版本授权环境风险治理过滤',render:()=> <Eligibility/>},
  {label:'ARD 跨类型资源获取与 RAD 按需补充远程 Agent 调用快照层次',render:()=> <ArdRad/>},
 ],
 'llm-ch15-context':[
  {label:'发现摘要执行内容分离与 Context 信任层级渐进预算装配',render:()=> <Compiler/>},
  {label:'LockManifest 验证组合与新旧混用故障回退正误对照',render:()=> <Consistency/>},
  {label:'ContextManifest 资源版本发现权限现场裁剪指纹追溯结构',render:()=> <Manifest/>},
  {label:'诊断 Skill 风险撤回定位历史任务外部请求与新版本重新准入',render:()=> <Withdrawal/>},
  {label:"五组运营指标与L0到L5能力落点",render:()=> <Operations/>},
 ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch15"><style>{`.golden-ch15 path[marker-end]{filter:none}.golden-ch15 text[font-size="10.5"],.golden-ch15 text[font-size="10.8"],.golden-ch15 text[font-size="11"],.golden-ch15 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
