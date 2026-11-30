import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-08.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/run/',source];
export const lessons:Lesson[]=[
  {id:'ch08-overview',title:'本章导读',scene:'llm-ch08-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'实例换了，任务事实和成果还找得到吗？',anchor:'存储分层',lead:'任务能续、成果能交、语义可信，需要不同存储契约。',points:[
      {label:'运行事实',text:'事件、检查点与执行权支持准确续行'},
      {label:'工作成果',text:'快照、版本与稳定引用脱离临时目录'},
      {label:'语义资产',text:'记忆、知识、本体分别管理来源与更新'},
      {label:'平台治理',text:'身份、版本、权限与生命周期贯穿各层'},
    ],takeaway:'统一数据对象不等于单一引擎，也不等于同一种一致性。'},
  ]},
  {id:'ch08-runtime',title:'8.1 运行事实与恢复',scene:'llm-ch08-runtime',sourceUrl:source,steps:[
    {title:'先分对象正确性，再选存储引擎',anchor:'日志快照',lead:'四类对象共享身份契约，各自匹配物理承载。',points:[
      {label:'事实',text:'运行状态关注顺序、原子提交、幂等与恢复'},
      {label:'成果',text:'工作区关注版本、快照、稳定引用和回滚'},
      {label:'语义',text:'记忆知识关注来源时效，本体关注身份关系规则'},
    ],takeaway:'向量库或会话表能存部分信息，不能天然承担所有语义。'},
    {title:'事件记发生过什么，检查点记可信时刻的状态',anchor:'执行租约',lead:'从最近检查点加后续事件重建，减少全量回放。',points:[
      {label:'事件日志',text:'追加任务事实，顺序边界通常在任务或对象内'},
      {label:'检查点',text:'保存阶段、工具引用、工作区版本与等待条件'},
      {label:'提交策略',text:'事件与状态事务提交，或可靠Outbox同步去重'},
    ],takeaway:'诊断日志、模型输出或上下文拷贝不等于恢复依据。'},
    {title:'旧实例还活着，新实例凭什么接管？',anchor:'恢复契约',lead:'租约授予执行权，写入代次阻止旧实例覆盖新结果。',points:[
      {label:'租约',text:'确定当前执行者，避免双副本同时推进'},
      {label:'围栏',text:'状态写入携带版本或最新代次，拒绝过期写入'},
      {label:'状态指针',text:'关联任务、事件序列、检查点、快照和产物'},
    ],takeaway:'可恢复执行不保证外部动作恰好一次，还需幂等与结果确认。'},
    {title:'恢复要一起找回进度、文件与外部行动事实',anchor:'工作成果',lead:'快照加事件恢复状态，外部副作用先查明再续做。',animated:true,points:[
      {label:'读恢复点',text:'读取最新可信检查点及后续已提交事件'},
      {label:'挂环境',text:'按状态指针挂载对应工作区版本'},
      {label:'核动作',text:'查询调用标识与结果，决定继续、补偿或转人工'},
    ],takeaway:'脉冲负载下按任务分区扩展，正确性不能让位于最低延迟。'},
  ]},
  {id:'ch08-workspace',title:'8.2 工作区与产物',scene:'llm-ch08-workspace',sourceUrl:source,steps:[
    {title:'共享不变部分，隔离每个任务的新变化',anchor:'文件围栏',lead:'分层工作区以写时复制创建版本和探索分支。',points:[
      {label:'基础层',text:'只读环境、依赖和模板由受控团队维护'},
      {label:'可写层',text:'任务独占变更，未修改内容继续复用'},
      {label:'快照引用',text:'检查点绑定工作区版本，恢复时挂载准确环境'},
    ],takeaway:'回滚工作区不撤销外部操作；同故障域快照不自动等于容灾备份。'},
    {title:'只改任务表租约，挡不住旧文件句柄',anchor:'正式产物',lead:'任务状态执行权和工作区写入权必须分别约束。',points:[
      {label:'支持围栏',text:'文件写入接口逐次验证当前执行代次'},
      {label:'普通文件系统',text:'独占挂载、撤旧端访问，或写私有分支后发布'},
      {label:'协作',text:'通过稳定快照与产物交换，合并需版本和审批'},
    ],takeaway:'状态提交被拒绝时，旧实例仍可能已经覆盖共享文件。'},
    {title:'成果必须有稳定身份，不能只留一个临时路径',anchor:'长期记忆',lead:'产物显式发布为不可变版本，并保留元数据与权限。',points:[
      {label:'身份版本',text:'引用经审批的第三版报告，修改生成新版本'},
      {label:'血缘',text:'记录任务、Agent、输入、生成时间与审批状态'},
      {label:'承载',text:'目录小文件、不可变大文件、热点分别匹配后端'},
    ],takeaway:'正式产物保留，临时文件按策略清理；进入知识或记忆需再校验。'},
  ]},
  {id:'ch08-memory',title:'8.3 长期记忆生命周期',scene:'llm-ch08-memory',sourceUrl:source,steps:[
    {title:'来源与稳定性是两条轴，人设另由构建方维护',anchor:'记忆写入',lead:'长期记忆是筛选过的可复用记录，不是所有聊天。',points:[
      {label:'来源',text:'用户显式表达、行为归纳、外部业务事实'},
      {label:'稳定性',text:'稳定身份基底、画像、场景事件偏好分别处理'},
      {label:'人设',text:'Persona由构建或治理方显式维护，不从经历自学'},
    ],takeaway:'一次“少放辣”不能自动概括所有饮食习惯。'},
    {title:'先选值得记的内容，再处理重复、冲突和召回',anchor:'纠正删除',lead:'相关性之外，还要验证来源、时间与场景适配度。',points:[
      {label:'写入',text:'抽取候选、合并去重；冲突可更新或待确认'},
      {label:'召回',text:'向量、关键词、实体关系多路候选再精排'},
      {label:'校验',text:'近期未必正确，稳定约束不应因低频自动淡出'},
    ],takeaway:'引用频率不等于正确性；压缩摘要仍需保留来源。'},
    {title:'降权、归档与删除，是三种不同操作',anchor:'外部知识',lead:'删除要覆盖原记录、摘要、索引与缓存，防止重建复活。',points:[
      {label:'纠正',text:'偏好变化后更新旧记录，标注冲突和生效范围'},
      {label:'遗忘',text:'降低召回权重不等于删除，保留例外隔离用途'},
      {label:'验证',text:'测试纠正、撤权、延迟、恢复及真实任务改善'},
    ],takeaway:'多模态记忆保留原资源引用；规模指标不能只报日活或延迟。'},
  ]},
  {id:'ch08-knowledge',title:'8.4 知识索引与检索',scene:'llm-ch08-knowledge',sourceUrl:source,steps:[
    {title:'文档进入知识库之前，先保住它的上下文',anchor:'混合检索',lead:'解析和切片保留结构、来源与版本，减少断章取义。',points:[
      {label:'解析',text:'保留标题、表格、实体、时间数值和图文关系'},
      {label:'切片',text:'按语义边界拆分，保留父标题与适用范围'},
      {label:'更新',text:'变更检测后增量构建，新版本验证后再切流'},
    ],takeaway:'“增量更新”不意味着固定生效时间，需测数据规模和管线。'},
    {title:'型号靠精确匹配，意图靠语义，范围靠过滤',anchor:'关系检索',lead:'授权过滤在召回前，多路候选统一排序并返回出处。',points:[
      {label:'互补召回',text:'向量理解相似含义，关键词保留专有名词'},
      {label:'结构约束',text:'部门、时间、文档类型与权限限定候选空间'},
      {label:'结构探查',text:'DataProbe仅用只读账号访问授权Schema'},
    ],takeaway:'知识导入不自动权威；结果应能回到文档、段落和版本。'},
    {title:'答案分散在多条关系中，才启用图谱路径',anchor:'业务本体',lead:'GraphRAG把片段召回与关系遍历结合，保留来源链路。',points:[
      {label:'基准限制',text:'普通RAG命中片段，难直接回答跨实体关联'},
      {label:'新增索引',text:'抽取实体关系，按验证过的规则路由图检索'},
      {label:'证据合并',text:'关系路径与文档事实共同精排，推断仍需验证'},
    ],takeaway:'图谱抽取和模型推理都可能出错，图结构不自动保证准确。'},
  ]},
  {id:'ch08-ontology',title:'8.5 本体与业务语义',scene:'llm-ch08-ontology',sourceUrl:source,steps:[
    {title:'找到“订单逾期”不等于知道怎样处理',anchor:'语义分层',lead:'本体显式定义对象、关系、动作与规则。',points:[
      {label:'对象关系',text:'客户、订单、产品身份明确，关联方向可追踪'},
      {label:'动作规则',text:'声明触发条件、权限约束与业务判断条件'},
      {label:'引入时机',text:'持续需要身份约束与多跳查询时再承担建模成本'},
    ],takeaway:'知识库给资料，记忆给经历，本体给结构；按需求组合。'},
    {title:'定义动作语义，不等于授权或执行动作',anchor:'受控演进',lead:'语义定义、运行执行、授权决定由不同责任方承担。',points:[
      {label:'语义层',text:'定义对象、属性、关系及业务含义'},
      {label:'流转层',text:'表达操作与数据流，执行生命周期由Runtime落实'},
      {label:'决策层',text:'规则、策略与Agent绑定，授权归治理责任方'},
    ],takeaway:'规则结果依赖输入与规则正确；模型推断要附可审查路径。'},
    {title:'业务数据变了，与业务定义变了，走不同更新路径',anchor:'平台治理',lead:'实例同步看水位，模型变更做版本与影响评估。',points:[
      {label:'实例',text:'订单状态变化更新属性与关系，检查同步差异'},
      {label:'定义',text:'新增概念或规则需维护者验证、版本发布与回滚'},
      {label:'协同',text:'记忆提出候选，知识补资料，本体受控修订'},
    ],takeaway:'不能把模型猜测直接写成组织规则；关注未被模型覆盖的业务。'},
  ]},
  {id:'ch08-govern',title:'8.6 统一治理与容灾',scene:'llm-ch08-govern',sourceUrl:source,steps:[
    {title:'租户隔离要贯穿索引、缓存、链接和日志',anchor:'版本水位',lead:'身份沿访问链传播，检索在授权语义空间内进行。',points:[
      {label:'身份',text:'组织、空间、Agent、用户、任务与执行实例关联'},
      {label:'隔离组合',text:'物理、逻辑和行级策略按敏感度与规模组合'},
      {label:'前置过滤',text:'检索前约束权限，不先全域召回再事后删除'},
    ],takeaway:'访问控制只写在业务表条件里，会留下语义检索与产物旁路。'},
    {title:'先提交权威事实，再按版本推进派生视图',anchor:'故障验收',lead:'关键状态可靠提交，索引延迟必须有可见水位。',points:[
      {label:'提交',text:'事件、对象元数据与关键状态先可靠落地'},
      {label:'派生',text:'向量、图投影、缓存按版本更新，验证后切换'},
      {label:'血缘策略',text:'对象目录关联来源、权限、保留期和受影响下游'},
    ],takeaway:'删除传播有跨系统延迟；法定保留与不可变审计需显式例外。'},
    {title:'数据可读只是开始，容灾要演练任务能否正确继续',anchor:'回看地图',lead:'按对象设恢复点与恢复时间目标，并联合Runtime演练。',points:[
      {label:'恢复优先',text:'先恢复权威事实和关键产物，再重建检索派生数据'},
      {label:'生命周期',text:'活跃数据热存，历史归档，按价值和恢复成本保留'},
      {label:'选型验收',text:'检验原子性、引用、撤权、备份恢复与完整导出'},
    ],takeaway:'组件组合或一体服务都要按故障场景验收，不能凭产品名下结论。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="进程恢复了，文件、记忆和审批事实却对不上？" sub="状态外置以后，关键是把不同对象的正确性契约接起来"/>
    <DiagramZone x={45} y={105} w={710} h={94} title="同一任务跨实例、跨时间、跨角色，仍要指向可信事实" hue="paper">
      <Card x={65} y={129} w={205} h={48} title="实例随时可替换" sub="不再独占任务进度" hue="blue"/>
      <Arrow points={[[270,153],[525,153]]} label="存储契约保持连续"/>
      <Card x={525} y={129} w={205} h={48} title="对象独立可定位" sub="版本 / 来源 / 权限 / 生命周期" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={230} w={325} h={58} title="上次已做的动作，会不会再做一次？" sub="8.1 事件、检查点、租约和恢复" hue="blue" onClick={jump('ch08-runtime')}/>
    <Card x={425} y={230} w={325} h={58} title="换沙箱后，到底挂哪一版文件？" sub="8.2 工作区快照与稳定产物" hue="yellow" onClick={jump('ch08-workspace')}/>
    <Card x={50} y={320} w={325} h={58} title="记住更多，就一定理解得更准？" sub="8.3 记忆筛选、纠正与遗忘" hue="lavender" onClick={jump('ch08-memory')}/>
    <Card x={425} y={320} w={325} h={58} title="找到相关片段，为什么还是答错？" sub="8.4 解析、混合召回与关系检索" hue="sage" onClick={jump('ch08-knowledge')}/>
    <Card x={50} y={410} w={325} h={58} title="“订单逾期”关联谁，又该按什么规则？" sub="8.5 对象、关系与业务本体" hue="peach" onClick={jump('ch08-ontology')}/>
    <Card x={425} y={410} w={325} h={58} title="同一个平台，怎样不串租户、不读旧版本？" sub="8.6 权限、水位、血缘和容灾" hue="blue" onClick={jump('ch08-govern')}/>
  </>;
}

function StorageMap() {
  return <>
    <Heading title="统一的是对象契约，不是把所有内容塞进同一种库" sub="原文以Lakebase参考架构说明能力组合；各层保证仍需分别验证"/>
    <DiagramZone x={45} y={112} w={710} h={123} title="先确认对象各自怎样才算正确" hue="paper">
      <Card x={65} y={146} w={145} h={65} title="运行事实" sub="顺序 / 原子 / 幂等" hue="blue"/>
      <Card x={240} y={146} w={145} h={65} title="工作成果" sub="版本 / 快照 / 引用" hue="yellow"/>
      <Card x={415} y={146} w={145} h={65} title="记忆与知识" sub="检索 / 来源 / 时效" hue="lavender"/>
      <Card x={590} y={146} w={145} h={65} title="业务语义" sub="身份 / 关系 / 规则" hue="sage"/>
    </DiagramZone>
    <Card x={65} y={286} w={670} h={55} title="统一状态契约与元数据" sub="对象ID、租户、版本、来源、权限与保留策略" hue="peach"/>
    <Arrow points={[[400,235],[400,286]]}/>
    <Arrow points={[[400,341],[400,388]]}/>
    <Tiny x={145} y={406} w={155} label="事务能力"/><Tiny x={315} y={406} w={155} label="文件与对象"/>
    <Tiny x={485} y={406} w={155} label="向量与全文"/><Tiny x={655} y={406} w={155} label="关系与图"/>
    <Caption y={467}>存储可靠提交与访问边界；Harness组织控制，Runtime落实生命周期</Caption>
  </>;
}

function EventCheckpoint() {
  return <>
    <Heading title="近期检查点 + 后续已提交事件，重建当前任务" sub="事件日志必须包含完整状态变更与必要输入，才有资格用于重放"/>
    <DiagramZone x={45} y={120} w={710} h={151} title="同一任务内的可靠事实顺序，不强求全局串行" hue="blue">
      <Card x={65} y={157} w={145} h={64} title="计划已确认" sub="event 101" hue="blue"/>
      <Card x={240} y={157} w={145} h={64} title="调用已发起" sub="event 102 + 调用ID" hue="yellow"/>
      <Card x={415} y={157} w={145} h={64} title="工具已返回" sub="event 103 + 结果引用" hue="sage"/>
      <Card x={590} y={157} w={145} h={64} title="等待人工审批" sub="event 104" hue="peach"/>
      <Arrow points={[[210,189],[240,189]]}/><Arrow points={[[385,189],[415,189]]}/><Arrow points={[[560,189],[590,189]]}/>
      <Caption y={249}>当前状态与事件：事务一起提交，或Outbox可靠同步并按事件ID去重</Caption>
    </DiagramZone>
    <Card x={75} y={341} w={255} h={76} title="可信检查点 @103" sub="阶段 / 待办 / 工具引用 / 工作区版本" hue="yellow"/>
    <Arrow points={[[488,221],[488,228],[40,228],[40,302],[203,302],[203,341]]}/>
    <Card x={475} y={341} w={250} h={76} title="恢复到等待审批" sub="检查点103 + 事件104" hue="sage"/>
    <Arrow points={[[330,379],[475,379]]}/>
    <Caption y={468}>外部调用、人工确认、环境大变更与交接前后优先设点；频率按代价选择</Caption>
  </>;
}

function LeasePointer() {
  return <>
    <Heading title="租约确定接力者，围栏拒绝旧代次写入" sub="任务指针把事件、检查点、工作区版本与产物指向同一可信位置"/>
    <Card x={55} y={115} w={210} h={68} title="旧实例 A" sub="持有代次7，网络恢复后仍存活" hue="peach"/>
    <Card x={535} y={115} w={210} h={68} title="新实例 B" sub="取得租约与最新代次8" hue="sage"/>
    <Card x={290} y={260} w={220} h={72} title="状态提交检查" sub="只接受当前代次8与合法版本" hue="yellow"/>
    <Arrow points={[[160,183],[160,230],[345,230],[345,260]]}/>
    <Arrow points={[[640,183],[640,230],[455,230],[455,260]]}/>
    <VerdictBadge x={63} y={282} ok={false} text="代次7提交被拒绝"/>
    <VerdictBadge x={546} y={282} ok text="代次8可以提交"/>
    <DiagramZone x={65} y={395} w={670} h={68} title="可信状态指针" hue="paper">
      <text x={400} y={436} textAnchor="middle" fontSize="12.5">任务版本 → 事件序列 / Checkpoint / Workspace快照 / Artifact引用</text>
    </DiagramZone>
    <Arrow points={[[400,332],[400,395]]}/>
  </>;
}

function Recovery({paused}:{paused:boolean}) {
  return <>
    <Heading title="新实例不是重跑任务，而是接续已确认的事实" sub="外部行动的恰好一次语义，需要幂等键、结果确认与必要补偿"/>
    <StepBadge x={145} y={111} num={1}/><StepBadge x={400} y={111} num={2}/><StepBadge x={655} y={111} num={3}/>
    <Card x={55} y={140} w={180} h={68} title="读取状态指针" sub="取得租约，读可信检查点" hue="blue"/>
    <Card x={310} y={140} w={180} h={68} title="回放后续事件" sub="跳过已确认完成步骤" hue="yellow"/>
    <Card x={565} y={140} w={180} h={68} title="挂载对应工作区" sub="文件版本与任务阶段匹配" hue="lavender"/>
    <Arrow points={[[235,174],[310,174]]}/><Arrow points={[[490,174],[565,174]]}/>
    <Card x={565} y={330} w={180} h={68} title="核对外部调用" sub="意图 / 调用ID / 调用结果" hue="peach"/>
    <Arrow points={[[655,208],[655,330]]}/>
    <Card x={310} y={330} w={180} h={68} title="从正确位置续行" sub="继续 / 补偿 / 转人工" hue="sage"/>
    <Arrow points={[[565,364],[490,364]]} animated paused={paused}/>
    <Card x={55} y={330} w={180} h={68} title="可靠性边界" sub="不丢失、不乱序、不被旧端覆盖" hue="blue"/>
    <Caption y={467}>计算按任务量伸缩；状态按任务分区与热点扩展，历史事件按策略分层</Caption>
  </>;
}

function CopyOnWrite() {
  return <>
    <Heading title="写时复制：共用未改数据，只为变化分配新空间" sub="快照记录文件、目录与元数据；检查点持有对应快照引用"/>
    <DiagramZone x={50} y={120} w={310} h={290} title="任务 A · 分支试验" hue="blue">
      <Card x={75} y={154} w={260} h={52} title="私有可写层 A" sub="只保存本分支新增与修改" hue="yellow"/>
      <Card x={75} y={248} w={260} h={52} title="租户共享层" sub="按身份选择性共享数据" hue="blue"/>
      <Card x={75} y={342} w={260} h={45} title="只读基础环境 / 模板 / 依赖" hue="paper"/>
    </DiagramZone>
    <DiagramZone x={440} y={120} w={310} h={290} title="任务 B · 从同一快照派生" hue="sage">
      <Card x={465} y={154} w={260} h={52} title="私有可写层 B" sub="变化与A隔离，不覆盖A的文件" hue="yellow"/>
      <Card x={465} y={248} w={260} h={52} title="租户共享层" sub="同一内容块可复用" hue="blue"/>
      <Card x={465} y={342} w={260} h={45} title="只读基础环境 / 模板 / 依赖" hue="paper"/>
    </DiagramZone>
    <path d="M335 365H465M335 274H465" fill="none" stroke="#65596c" strokeWidth="2" strokeDasharray="5 5"/>
    <Tiny x={400} y={455} w={620} label="分支 / 回滚只影响工作区版本，不撤销已经发生的外部操作"/>
  </>;
}

function FileFencing() {
  return <>
    <Heading title="任务表拒绝旧写入，并不代表文件也安全" sub="旧进程可能仍持有文件句柄；工作区可写层需要独立写入约束"/>
    <DiagramZone x={45} y={115} w={330} h={305} title="只更新任务租约" hue="paper">
      <Card x={65} y={158} w={290} h={58} title="旧实例的状态提交被拒绝" sub="任务表围栏生效" hue="blue"/>
      <Arrow points={[[210,216],[210,297]]}/>
      <Card x={65} y={297} w={290} h={58} title="但旧文件句柄仍可写" sub="共享目录被旧进程覆盖" hue="peach"/>
      <VerdictBadge x={75} y={378} ok={false} text="文件已污染，状态拒绝也来不及"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={305} title="工作区单独约束写入权" hue="sage">
      <Card x={445} y={152} w={290} h={54} title="后端支持围栏" sub="每次文件写入检查执行代次" hue="sage"/>
      <Card x={445} y={249} w={290} h={54} title="普通文件系统" sub="独占挂载或撤销旧端访问" hue="blue"/>
      <Card x={445} y={346} w={290} h={54} title="分支发布模式" sub="各写私有分支，仅现任持有者发布" hue="yellow"/>
    </DiagramZone>
    <Caption y={468}>协作读稳定快照，改私有分支；形成新可信版本时显式合并和审批</Caption>
  </>;
}

function Artifact() {
  return <>
    <Heading title="临时文件成为正式产物，必须经过显式提升" sub="例：经审批的第三版客户流失报告，供后续挽留方案引用"/>
    <Card x={55} y={120} w={215} h={65} title="任务私有工作区" sub="脚本、表格、失败尝试、中间图表" hue="yellow"/>
    <Card x={520} y={120} w={225} h={65} title="不可变 Artifact v3" sub="稳定对象ID，不随沙箱释放消失" hue="sage"/>
    <Arrow points={[[270,152],[520,152]]} label="校验、确认后发布"/>
    <DiagramZone x={45} y={265} w={710} h={160} title="产物元数据独立可检索，不只写在文件或模型上下文中" hue="paper">
      <Tiny x={145} y={307} w={160} label="源任务 / 生成Agent"/><Tiny x={400} y={307} w={190} label="输入依据 / 审批状态"/>
      <Tiny x={655} y={307} w={160} label="时间 / 版本 / 权限"/>
      <Caption y={377}>目录小文件 → 共享文件能力；不可变大文件 → 对象存储；热点 → 缓存</Caption>
      <Caption y={405}>临时过程按策略清理，正式成果按业务与审计要求保留</Caption>
    </DiagramZone>
    <Caption y={471}>进入记忆或知识库还需提取、分类、来源校验与权限确认，不能自动全量灌入</Caption>
  </>;
}

function MemoryAxes() {
  return <>
    <Heading title="长期记忆：别把来源和稳定性混成一个分类" sub="两个维度正交；同一来源可同时产生稳定画像或临时场景记录"/>
    <DiagramZone x={45} y={110} w={710} h={91} title="稳定基底：Persona由构建方或治理方显式维护" hue="lavender">
      <text x={400} y={161} textAnchor="middle" fontSize="14">人设、身份、行为边界受版本与权限控制，不是Agent经历自动归纳的记忆</text>
    </DiagramZone>
    <text x={400} y={245} textAnchor="middle" fontSize="14" fontWeight="700">来源 → 用户显式表达 / Agent行为归纳 / 外部业务事实</text>
    <Card x={65} y={289} w={290} h={103} title="较稳定画像" sub="例：用户长期偏好简短中文解释" hue="blue"/>
    <Card x={445} y={289} w={290} h={103} title="场景事件偏好" sub="例：这次聚餐少放辣" hue="yellow"/>
    <Tiny x={210} y={439} w={290} label="来源相同，也不意味着稳定性相同"/>
    <Tiny x={590} y={439} w={290} label="临时偏好不概括成永久生活规律"/>
  </>;
}

function MemoryPipeline() {
  return <>
    <Heading title="记忆管线：抽取、比对、处理冲突，再按需召回" sub="只沉淀对后续任务有价值的信息，寒暄和一次性调试不自动入库"/>
    <Card x={50} y={121} w={190} h={62} title="记忆候选" sub="偏好声明 / 经验证的方法" hue="blue"/>
    <Card x={305} y={121} w={190} h={62} title="语义比对与合并" sub="去重、来源与时效检查" hue="yellow"/>
    <Card x={560} y={121} w={190} h={62} title="冲突处理" sub="更新或保留待确认状态" hue="peach"/>
    <Arrow points={[[240,152],[305,152]]}/><Arrow points={[[495,152],[560,152]]}/>
    <DiagramZone x={45} y={275} w={710} h={145} title="读取时：多路候选统一精排，再验证当前适用性" hue="paper">
      <Tiny x={165} y={315} w={190} label="向量：含义相似"/><Tiny x={400} y={315} w={190} label="关键词：明确词项"/><Tiny x={635} y={315} w={190} label="实体关系：关联历史"/>
      <Card x={215} y={363} w={370} h={39} title="精排 + 时间 / 类别 / 场景适配过滤" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[655,183],[655,238],[400,238],[400,275]]}/>
    <Caption y={470}>时间衰减不能抹去长期有效约束，频繁被引用也不能证明内容正确</Caption>
  </>;
}

function Forgetting() {
  return <>
    <Heading title="用户说“忘掉它”，不能只让向量排得更低" sub="记忆更新与删除贯穿原记录、摘要、索引、缓存和重建管线"/>
    <Card x={275} y={111} w={250} h={62} title="纠正 / 撤销 / 删除请求" sub="记录作用范围和生效要求" hue="peach"/>
    <DiagramZone x={45} y={264} w={710} h={145} title="需要传播与核验的对象" hue="paper">
      <Card x={65} y={301} w={145} h={64} title="原始记录" sub="来源与权限" hue="blue"/>
      <Card x={240} y={301} w={145} h={64} title="派生摘要" sub="防止旧结论残留" hue="yellow"/>
      <Card x={415} y={301} w={145} h={64} title="索引与缓存" sub="撤回召回可见性" hue="lavender"/>
      <Card x={590} y={301} w={145} h={64} title="重建输入" sub="防止删除后复活" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[400,173],[400,264]]}/>
    <Tiny x={400} y={452} w={650} label="归档 ≠ 降权 ≠ 删除；依法保留的记录隔离用途并按显式策略处理"/>
    <text x={400} y={487} textAnchor="middle" fontSize="12" fill="#776981">多模态保留原资源引用；同时测召回质量、纠正撤权、并发与P95/P99时延</text>
  </>;
}

function KnowledgeBuild() {
  return <>
    <Heading title="解析质量决定后续召回上限，版本水位决定何时切流" sub="例：海外业务退货政策的适用范围，不能在切片时丢失"/>
    <Card x={50} y={120} w={195} h={72} title="原始政策文档 v2" sub="标题 / 表格 / 图片 / 适用区域" hue="blue"/>
    <Card x={305} y={120} w={190} h={72} title="结构化解析与切片" sub="保留父标题、段落与源版本" hue="yellow"/>
    <Card x={555} y={120} w={195} h={72} title="向量化 / 索引构建" sub="记录解析版本与提交水位" hue="lavender"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={45} y={297} w={710} h={130} title="文档更新：只处理变化部分，保持旧版本可用" hue="paper">
      <Card x={65} y={333} w={200} h={59} title="v1查询入口" sub="新版本未就绪时继续服务" hue="blue"/>
      <Card x={535} y={333} w={200} h={59} title="v2验证完成" sub="达到可用水位后切换" hue="sage"/>
      <Arrow points={[[265,362],[535,362]]} label="源版本与索引一致后切流"/>
    </DiagramZone>
    <Arrow points={[[652,192],[652,297]]}/>
    <Caption y={473}>切片太大噪声多，太小丢语境；增量不承诺固定更新延迟，需实际测量</Caption>
  </>;
}

function HybridRetrieval() {
  return <>
    <Heading title="先限定可见空间，再让多路召回各补短板" sub="以产品型号和故障问题为例：精确名词与相似症状需要不同匹配能力"/>
    <Card x={55} y={111} w={210} h={65} title="问题 + 身份 + 查询范围" sub="租户 / 部门 / 时间 / 文档类型" hue="peach"/>
    <Arrow points={[[265,143],[535,143]]} label="权限在召回前过滤"/>
    <Card x={535} y={111} w={210} h={65} title="授权知识空间" sub="只对允许访问的资料生成候选" hue="sage"/>
    <Card x={55} y={276} w={190} h={66} title="语义向量" sub="识别概念与同义表达" hue="blue"/>
    <Card x={305} y={276} w={190} h={66} title="全文关键词" sub="保留型号与精确词项" hue="yellow"/>
    <Card x={555} y={276} w={190} h={66} title="DataProbe" sub="只读账号 + 授权Schema" hue="lavender"/>
    <path d="M640 176V230H150V276M400 230V276M650 230V276" fill="none" stroke="#65596c" strokeWidth="1.8"/>
    <Card x={205} y={416} w={390} h={51} title="统一精排：相关性、权威性与时效" sub="返回具体文档、段落、版本与引用" hue="sage"/>
    <path d="M150 342V380H650V342M400 342V416" fill="none" stroke="#65596c" strokeWidth="1.8"/>
  </>;
}

function GraphRag() {
  return <>
    <Heading title="关联问题：片段命中之外，再沿实体关系找证据" sub="示例：某公司高管与竞争对手是否存在任职关联？"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="普通RAG基准：检索相关片段" hue="blue">
      <Card x={65} y={157} w={290} h={59} title="文档A：甲公司高管名单" sub="找到人名，但没给跨公司关系" hue="blue"/>
      <Card x={65} y={271} w={290} h={59} title="文档B：乙公司任职记录" sub="独立片段需要明确实体对应" hue="yellow"/>
      <Caption x={210} y={389}>相似片段不是完整关系答案</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="新增图谱索引：实体与关系遍历" hue="sage">
      <Tiny x={490} y={176} w={85} label="甲公司"/><Tiny x={690} y={176} w={85} label="乙公司"/>
      <Tiny x={590} y={278} w={130} label="同一高管身份"/>
      <Arrow points={[[490,189],[490,239],[550,239],[550,265]]}/>
      <Arrow points={[[630,265],[630,239],[690,239],[690,189]]}/>
      <Caption x={590} y={334}>关联路径附原文出处与有效时间</Caption>
      <Card x={445} y={365} w={290} h={41} title="关系证据 + 文档事实 → 合并排序" hue="sage"/>
    </DiagramZone>
    <Caption y={472}>仅按验证过的规则启用图路径；抽取关系和模型推断都保留来源并核验</Caption>
  </>;
}

function OntologyElements() {
  return <>
    <Heading title="本体把业务片段组织为身份、关系、动作和规则" sub="只需查少量资料时可先用RAG；多跳查询成为持续需求时再引入建模"/>
    <DiagramZone x={45} y={120} w={710} h={155} title="对象与关系：是什么，和谁有关" hue="blue">
      <Card x={65} y={157} w={150} h={62} title="客户 C-18" sub="身份 / 等级 / 负责人" hue="blue"/>
      <Card x={325} y={157} w={150} h={62} title="订单 O-37" sub="金额 / 交付日 / 状态" hue="yellow"/>
      <Card x={585} y={157} w={150} h={62} title="产品 P-09" sub="类型 / 服务约束" hue="sage"/>
      <Arrow points={[[215,188],[325,188]]} label="客户下单"/><Arrow points={[[475,188],[585,188]]} label="订单包含"/>
      <Caption y={253}>明确对象身份、关系方向、基数与业务含义</Caption>
    </DiagramZone>
    <Card x={65} y={346} w={290} h={76} title="规则：什么条件下应处理" sub="逾期与客户等级满足既定业务条件" hue="lavender"/>
    <Card x={445} y={346} w={290} h={76} title="动作：允许怎样处理" sub="触发条件、执行逻辑与权限约束" hue="peach"/>
    <Arrow points={[[355,384],[445,384]]}/>
    <Caption y={474}>检索到“订单逾期”，还要知道订单归属、产品规则与可用处理方式</Caption>
  </>;
}

function OntologyLayers() {
  return <>
    <Heading title="本体定义语义，Runtime执行，治理方授权" sub="三层描述递进，但语义定义、执行生命周期与授权责任不能混同"/>
    <DiagramZone x={45} y={115} w={435} h={310} title="本体的三层表达" hue="paper">
      <Card x={65} y={150} w={395} h={56} title="语义层：对象、属性、关系" sub="客户—订单—产品" hue="blue"/>
      <Card x={65} y={250} w={395} h={56} title="数据流转层：操作与数据流" sub="声明业务动作语义" hue="yellow"/>
      <Card x={65} y={350} w={395} h={56} title="智能决策层：规则、权限策略、Agent绑定" sub="保留可授权引用的规则与元数据" hue="lavender"/>
    </DiagramZone>
    <Card x={560} y={250} w={185} h={56} title="Runtime" sub="落实动作执行生命周期" hue="sage"/>
    <Card x={560} y={350} w={185} h={56} title="治理责任方" sub="决定授权边界" hue="peach"/>
    <Arrow points={[[460,278],[560,278]]}/><Arrow points={[[460,378],[560,378]]}/>
    <Caption y={472}>规则与LLM协同仍需校验；关键结论附关系遍历、规则应用与上下文证据</Caption>
  </>;
}

function OntologyEvolution() {
  return <>
    <Heading title="实例更新和模型变更，要走两条受控路径" sub="金融的客户—持仓—风险等级、制造的零部件—产线—成品，均需持续维护"/>
    <DiagramZone x={45} y={115} w={330} h={202} title="实例数据变化" hue="blue">
      <Card x={65} y={151} w={290} h={55} title="订单状态或业务关系更新" sub="保持概念定义，更新当前实例" hue="blue"/>
      <Arrow points={[[210,206],[210,257]]}/>
      <Tiny x={210} y={275} w={270} label="同步水位 + 校验，发现业务数据差异"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={202} title="定义与规则变化" hue="yellow">
      <Card x={445} y={151} w={290} h={55} title="新增概念 / 修改规则" sub="影响评估、版本审批与可回滚发布" hue="yellow"/>
      <Arrow points={[[590,206],[590,257]]}/>
      <Tiny x={590} y={275} w={270} label="业务专家与技术团队共同维护"/>
    </DiagramZone>
    <Card x={65} y={386} w={200} h={65} title="记忆：交付延迟反馈" sub="提出候选，不直接成为规则" hue="lavender"/>
    <Card x={300} y={386} w={200} h={65} title="知识：交付标准资料" sub="提供来源与业务语境" hue="blue"/>
    <Card x={535} y={386} w={200} h={65} title="本体：经验证的关联" sub="维护者确认后生效" hue="sage"/>
    <Arrow points={[[265,418],[300,418]]}/><Arrow points={[[500,418],[535,418]]}/>
    <text x={400} y={486} textAnchor="middle" fontSize="12" fill="#776981">监测实例覆盖率与结构完整性：大量数据无概念可描述，意味着业务语义存在盲区</text>
  </>;
}

function TenantBoundary() {
  return <>
    <Heading title="权限要沿着检索和引用传播，不能只检查业务表" sub="组织 / 工作空间 / Agent / 用户 / Task / execution共同确定访问归属"/>
    <DiagramZone x={45} y={115} w={710} h={132} title="隔离强度按敏感度、规模与协作粒度组合" hue="paper">
      <Card x={65} y={151} w={200} h={65} title="物理隔离" sub="独立存储或资源池" hue="peach"/>
      <Card x={300} y={151} w={200} h={65} title="逻辑隔离" sub="库 / Schema / 命名空间 / 目录" hue="blue"/>
      <Card x={535} y={151} w={200} h={65} title="行级控制" sub="租户 / 角色 / 用户 / 数据标签" hue="sage"/>
    </DiagramZone>
    <Card x={55} y={333} w={205} h={65} title="调用身份与对象策略" sub="每次读写、检索与执行都携带" hue="yellow"/>
    <Card x={535} y={333} w={210} h={65} title="仅在授权空间召回" sub="索引、缓存、图谱、产物与日志" hue="sage"/>
    <Arrow points={[[260,365],[535,365]]} label="检索前过滤，不先全域召回"/>
    <Caption y={470}>共享模型与基础设施，不代表租户的偏好、记忆和规则可以互相影响</Caption>
  </>;
}

function Watermark() {
  return <>
    <Heading title="权威事实先提交，派生视图按版本异步追上" sub="不把所有跨组件写入强行绑成一个事务；对延迟明确标注源版本与水位"/>
    <Card x={50} y={115} w={195} h={67} title="可靠提交文档 v3" sub="源文档 / 对象元数据 / 事件" hue="blue"/>
    <Card x={305} y={115} w={190} h={67} title="解析与索引 v3" sub="幂等构建、增量推进水位" hue="yellow"/>
    <Card x={555} y={115} w={195} h={67} title="验证后切换查询" sub="失败时保留已验证v2" hue="sage"/>
    <Arrow points={[[245,148],[305,148]]}/><Arrow points={[[495,148],[555,148]]}/>
    <DiagramZone x={45} y={275} w={710} h={149} title="统一元数据目录：让变更能够找到受影响下游" hue="paper">
      <Tiny x={145} y={315} w={160} label="对象ID / 租户 / 版本"/><Tiny x={400} y={315} w={190} label="来源 / 血缘 / 存储位置"/>
      <Tiny x={655} y={315} w={160} label="策略 / 保留期 / 分类"/>
      <Caption y={376}>源文档变化或撤权 → 定位切片、向量、图投影、摘要与下游任务</Caption>
      <Caption y={405}>跨系统传播存在延迟，法定保留与不可变审计记录走显式例外策略</Caption>
    </DiagramZone>
    <Caption y={472}>回答异常可区分源数据过期、索引未同步与模型推理问题，避免全部归咎于幻觉</Caption>
  </>;
}

function DisasterRecovery() {
  return <>
    <Heading title="恢复验收：不只是数据还在，而是任务没有重复或错乱" sub="RPO是可接受状态损失，RTO是恢复所需时间；按对象和业务等级分别设定"/>
    <DiagramZone x={45} y={115} w={330} h={276} title="先恢复正确性，再恢复检索性能" hue="blue">
      <Card x={65} y={152} w={290} h={57} title="关键事件 / 检查点 / 状态指针" sub="定位最后确认事实、租约与幂等标识" hue="blue"/>
      <Card x={65} y={250} w={290} h={57} title="工作区版本 / 产物 / 权限" sub="引用有效，外部调用结果得到确认" hue="yellow"/>
      <Card x={65} y={335} w={290} h={39} title="知识、向量与图投影按源数据重建" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={276} title="逐项故障场景验收选型" hue="paper">
      <Tiny x={590} y={164} w={285} label="主区域不可用，运行任务能否续接？"/>
      <Tiny x={590} y={225} w={285} label="索引损坏，源版本与构建记录齐不齐？"/>
      <Tiny x={590} y={286} w={285} label="误删恢复，权限边界会不会被放开？"/>
      <Tiny x={590} y={347} w={285} label="跨组件恢复，副作用会不会重复？"/>
    </DiagramZone>
    <Caption y={439}>近期热存、低频温冷、审计归档；去重与增量控制衍生规模，成本按任务归因</Caption>
    <SourceLink x={400} y={477} url={source}>原文8.7：组件组合、一体化服务与容灾验收</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch08-overview':[{label:'状态外置后事实成果语义资产的六个问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch08-runtime':[
    {label:'四类对象正确性与分层存储统一契约地图',render:()=> <StorageMap/>},
    {label:'任务事件顺序检查点与后续事件重放机制',render:()=> <EventCheckpoint/>},
    {label:'执行租约围栏代次与状态指针内部关联',render:()=> <LeasePointer/>},
    {label:'跨副本恢复时状态文件与外部副作用的核对流',render:paused=><Recovery paused={paused}/>},
  ],
  'llm-ch08-workspace':[
    {label:'分层工作区与写时复制私有分支',render:()=> <CopyOnWrite/>},
    {label:'任务表围栏与文件句柄写入约束的边界',render:()=> <FileFencing/>},
    {label:'临时工作区成果提升为不可变产物与独立元数据',render:()=> <Artifact/>},
  ],
  'llm-ch08-memory':[
    {label:'记忆来源稳定性两个正交维度与显式Persona基底',render:()=> <MemoryAxes/>},
    {label:'记忆写入合并冲突与多路召回精排管线',render:()=> <MemoryPipeline/>},
    {label:'记忆纠正删除在原记录摘要索引缓存及重建中的传播',render:()=> <Forgetting/>},
  ],
  'llm-ch08-knowledge':[
    {label:'文档解析切片增量索引及版本水位切流机制',render:()=> <KnowledgeBuild/>},
    {label:'前置授权过滤下的向量全文DataProbe混合检索',render:()=> <HybridRetrieval/>},
    {label:'普通RAG片段基准与GraphRAG实体关系路径对照',render:()=> <GraphRag/>},
  ],
  'llm-ch08-ontology':[
    {label:'客户订单产品示例中的对象关系动作规则四要素',render:()=> <OntologyElements/>},
    {label:'本体三层语义表达与Runtime治理方职责边界',render:()=> <OntologyLayers/>},
    {label:'本体实例同步模型版本变更与记忆知识受控协同',render:()=> <OntologyEvolution/>},
  ],
  'llm-ch08-govern':[
    {label:'物理逻辑行级隔离与全访问链检索前授权过滤',render:()=> <TenantBoundary/>},
    {label:'权威提交派生水位切换与元数据血缘更新传播',render:()=> <Watermark/>},
    {label:'按数据对象定义恢复目标与联合Runtime容灾验收',render:()=> <DisasterRecovery/>},
  ],
};
