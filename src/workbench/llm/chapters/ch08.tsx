import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/run/chapter-08.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/run/',source];
export const lessons:Lesson[]=[
  {id:'ch08-overview',title:'本章导读',scene:'llm-ch08-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'实例换了，任务事实和成果还找得到吗？',anchor:'先看对象保证',lead:'任务能续、成果能交、语义可信，需要不同存储契约。',points:[
      {label:'运行事实',text:'事件、检查点与执行权支持准确续行'},
      {label:'工作成果',text:'快照、版本与稳定引用脱离临时目录'},
      {label:'语义资产',text:'记忆、知识、本体分别管理来源与更新'},
      {label:'平台治理',text:'身份、版本、权限与生命周期贯穿各层'},
    ],takeaway:'先按对象定义正确性、访问与保留保证，再选择组件组合或一体化服务。'},
  ]},
  {id:'ch08-runtime',title:'8.1 运行事实与恢复',scene:'llm-ch08-runtime',sourceUrl:source,steps:[
    {title:'先分对象正确性，再选存储引擎',anchor:'接点加事件',lead:'四类对象共享身份契约，各自匹配物理承载。',points:[
      {label:'事实',text:'运行状态关注顺序、原子提交、幂等与恢复'},
      {label:'成果',text:'工作区关注版本、快照、稳定引用和回滚'},
      {label:'语义',text:'记忆知识关注来源时效，本体关注身份关系规则'},
    ],takeaway:'运行状态验证原子与顺序，成果验证版本引用，语义资产验证来源与权限。'},
    {title:'事件记发生过什么，检查点记可信时刻的状态',anchor:'拒绝旧代写入',lead:'从最近检查点加后续事件重建，减少全量回放。',points:[
      {label:'事件日志',text:'追加任务事实，顺序边界通常在任务或对象内'},
      {label:'检查点',text:'保存阶段、工具引用、工作区版本与等待条件'},
      {label:'提交策略',text:'事件与状态事务提交，或可靠 Outbox 同步去重'},
    ],takeaway:'把事件和状态可靠同步，关键边界保存检查点，恢复只回放后续已提交事件。'},
    {title:'旧实例还活着，新实例凭什么接管？',anchor:'核对后再续行',lead:'租约授予执行权，写入代次阻止旧实例覆盖新结果。',points:[
      {label:'租约',text:'确定当前执行者，避免双副本同时推进'},
      {label:'围栏',text:'状态写入携带版本或最新代次，拒绝过期写入'},
      {label:'状态指针',text:'关联任务、事件序列、检查点、快照和产物'},
    ],takeaway:'租约与写入围栏共同生效，外部调用另外设置幂等键和结果确认。'},
    {title:'恢复要一起找回进度、文件与外部行动事实',anchor:'隔离文件变化',lead:'快照加事件恢复状态，外部副作用先查明再续做。',points:[
      {label:'读恢复点',text:'读取最新可信检查点及后续已提交事件'},
      {label:'挂环境',text:'按状态指针挂载对应工作区版本'},
      {label:'核动作',text:'查询调用标识与结果，决定继续、补偿或转人工'},
    ],takeaway:'按指针接回事件、文件版本与外部结果，再继续、补偿或转人工。'},
  ]},
  {id:'ch08-workspace',title:'8.2 工作区与产物',scene:'llm-ch08-workspace',sourceUrl:source,steps:[
    {title:'共享不变部分，隔离每个任务的新变化',anchor:'挡住旧文件写',lead:'分层工作区以写时复制创建版本和探索分支。',points:[
      {label:'基础层',text:'只读环境、依赖和模板由受控团队维护'},
      {label:'可写层',text:'任务独占变更，未修改内容继续复用'},
      {label:'快照引用',text:'检查点绑定工作区版本，恢复时挂载准确环境'},
    ],takeaway:'检查点绑定工作区快照，私有分支隔离变化，备份另按独立故障域设计。'},
    {title:'只改任务表租约，挡不住旧文件句柄',anchor:'发布稳定产物',lead:'任务状态执行权和工作区写入权必须分别约束。',points:[
      {label:'支持围栏',text:'文件写入接口逐次验证当前执行代次'},
      {label:'普通文件系统',text:'独占挂载、撤旧端访问，或写私有分支后发布'},
      {label:'协作',text:'通过稳定快照与产物交换，合并需版本和审批'},
    ],takeaway:'普通文件系统使用独占挂载或撤旧端访问，不能只更新任务表租约。'},
    {title:'成果必须有稳定身份，不能只留一个临时路径',anchor:'分清记忆来源',lead:'产物显式发布为不可变版本，并保留元数据与权限。',points:[
      {label:'身份版本',text:'引用经审批的第三版报告，修改生成新版本'},
      {label:'血缘',text:'记录任务、Agent、输入、生成时间与审批状态'},
      {label:'承载',text:'目录小文件、不可变大文件、热点分别匹配后端'},
    ],takeaway:'产物先校验再提升为不可变版本，临时文件与正式成果分别设保留期。'},
  ]},
  {id:'ch08-memory',title:'8.3 长期记忆生命周期',scene:'llm-ch08-memory',sourceUrl:source,steps:[
    {title:'来源与稳定性是两条轴，人设另由构建方维护',anchor:'合并后再召回',lead:'长期记忆是筛选过的可复用记录，不是所有聊天。',points:[
      {label:'来源',text:'用户显式表达、行为归纳、外部业务事实'},
      {label:'稳定性',text:'稳定身份基底、画像、场景事件偏好分别处理'},
      {label:'人设',text:'Persona 由构建或治理方显式维护，不从经历自学'},
    ],takeaway:'记录记忆来源与适用条件，临时事件偏好不自动泛化为长期画像。'},
    {title:'先选值得记的内容，再处理重复、冲突和召回',anchor:'让删除不复活',lead:'相关性之外，还要验证来源、时间与场景适配度。',points:[
      {label:'写入',text:'抽取候选、合并去重；冲突可更新或待确认'},
      {label:'召回',text:'向量、关键词、实体关系多路候选再精排'},
      {label:'校验',text:'近期未必正确，稳定约束不应因低频自动淡出'},
    ],takeaway:'召回结合来源、时间与场景验证，摘要保留来源，冲突显式处理。'},
    {title:'降权、归档与删除，是三种不同操作',anchor:'保住资料语境',lead:'删除要覆盖原记录、摘要、索引与缓存，防止重建复活。',points:[
      {label:'纠正',text:'偏好变化后更新旧记录，标注冲突和生效范围'},
      {label:'遗忘',text:'降低召回权重不等于删除，保留例外隔离用途'},
      {label:'验证',text:'测试纠正、撤权、延迟、恢复及真实任务改善'},
    ],takeaway:'删除同时止读并处理摘要、索引、缓存和重建输入，用后续任务验证撤回有效。'},
  ]},
  {id:'ch08-knowledge',title:'8.4 知识索引与检索',scene:'llm-ch08-knowledge',sourceUrl:source,steps:[
    {title:'文档进入知识库之前，先保住它的上下文',anchor:'多路各补短板',lead:'解析和切片保留结构、来源与版本，减少断章取义。',points:[
      {label:'解析',text:'保留标题、表格、实体、时间数值和图文关系'},
      {label:'切片',text:'按语义边界拆分，保留父标题与适用范围'},
      {label:'更新',text:'变更检测后增量构建，新版本验证后再切流'},
    ],takeaway:'切片保留父标题与适用范围，新索引达到验证水位后才切查询入口。'},
    {title:'型号靠精确匹配，意图靠语义，范围靠过滤',anchor:'沿实体找关系',lead:'授权过滤在召回前，多路候选统一排序并返回出处。',points:[
      {label:'互补召回',text:'向量理解相似含义，关键词保留专有名词'},
      {label:'结构约束',text:'部门、时间、文档类型与权限限定候选空间'},
      {label:'结构探查',text:'DataProbe 仅用只读账号访问授权 Schema'},
    ],takeaway:'检索前实施 ACL，结构化探查用受限只读账号，结果返回具体版本与段落。'},
    {title:'答案分散在多条关系中，才启用图谱路径',anchor:'显式表达业务',lead:'GraphRAG 把片段召回与关系遍历结合，保留来源链路。',points:[
      {label:'基准限制',text:'普通 RAG 命中片段，难直接回答跨实体关联'},
      {label:'新增索引',text:'抽取实体关系，按验证过的规则路由图检索'},
      {label:'证据合并',text:'关系路径与文档事实共同精排，推断仍需验证'},
    ],takeaway:'关系查询按验证过的路由启用图谱，实体与关系证据都附来源和有效时间。'},
  ]},
  {id:'ch08-ontology',title:'8.5 本体与业务语义',scene:'llm-ch08-ontology',sourceUrl:source,steps:[
    {title:'找到“订单逾期”不等于知道怎样处理',anchor:'执行授权分开',lead:'本体显式定义对象、关系、动作与规则。',points:[
      {label:'对象关系',text:'客户、订单、产品身份明确，关联方向可追踪'},
      {label:'动作规则',text:'声明触发条件、权限约束与业务判断条件'},
      {label:'引入时机',text:'持续需要身份约束与多跳查询时再承担建模成本'},
    ],takeaway:'多跳对象与身份约束持续出现时再建本体，先从真实业务概念与关系开始。'},
    {title:'定义动作语义，不等于授权或执行动作',anchor:'模型受控演进',lead:'语义定义、运行执行、授权决定由不同责任方承担。',points:[
      {label:'语义层',text:'定义对象、属性、关系及业务含义'},
      {label:'流转层',text:'表达操作与数据流，执行生命周期由 Runtime 落实'},
      {label:'决策层',text:'规则、策略与 Agent 绑定，授权归治理责任方'},
    ],takeaway:'语义、执行和授权各定责任，重要结论附规则应用、遍历路径与上下文证据。'},
    {title:'业务数据变了，与业务定义变了，走不同更新路径',anchor:'把隔离铺全链',lead:'实例同步看水位，模型变更做版本与影响评估。',points:[
      {label:'实例',text:'订单状态变化更新属性与关系，检查同步差异'},
      {label:'定义',text:'新增概念或规则需维护者验证、版本发布与回滚'},
      {label:'协同',text:'记忆提出候选，知识补资料，本体受控修订'},
    ],takeaway:'实例同步看水位，Schema 和规则变更走版本评审，候选推断经维护者验证。'},
  ]},
  {id:'ch08-govern',title:'8.6 统一治理与容灾',scene:'llm-ch08-govern',sourceUrl:source,steps:[
    {title:'租户隔离要贯穿索引、缓存、链接和日志',anchor:'按版本追水位',lead:'身份沿访问链传播，检索在授权语义空间内进行。',points:[
      {label:'身份',text:'组织、空间、Agent、用户、任务与执行实例关联'},
      {label:'隔离组合',text:'物理、逻辑和行级策略按敏感度与规模组合'},
      {label:'前置过滤',text:'检索前约束权限，不先全域召回再事后删除'},
    ],takeaway:'访问策略覆盖索引、缓存、产物和日志，授权空间在召回前收窄。'},
    {title:'先提交权威事实，再按版本推进派生视图',anchor:'联合恢复演练',lead:'关键状态可靠提交，索引延迟必须有可见水位。',points:[
      {label:'提交',text:'事件、对象元数据与关键状态先可靠落地'},
      {label:'派生',text:'向量、图投影、缓存按版本更新，验证后切换'},
      {label:'血缘策略',text:'对象目录关联来源、权限、保留期和受影响下游'},
    ],takeaway:'权威源先可靠提交，派生视图标明水位，源变更沿血缘触发更新或失效。'},
    {title:'数据可读只是开始，容灾要演练任务能否正确继续',anchor:'进入流量治理',lead:'按对象设恢复点与恢复时间目标，并联合 Runtime 演练。',points:[
      {label:'恢复优先',text:'先恢复权威事实和关键产物，再重建检索派生数据'},
      {label:'生命周期',text:'活跃数据热存，历史归档，按价值和恢复成本保留'},
      {label:'选型验收',text:'检验原子性、引用、撤权、备份恢复与完整导出'},
    ],takeaway:'按对象演练 RPO、RTO、引用与撤权恢复，确认 Runtime 能接回同一任务。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="进程恢复了，任务、文件和业务资料却对不上？" sub="运行事实、工作成果、长期经验和业务语义，各自需要不同的正确性保证"/>
    <ArtifactWindow x={53} y={107} w={694} h={99} title="同一状态指针关联，不把所有对象当一份聊天" hue="paper"><SlotTape x={75} y={154} cells={[
      {text:'Event / Checkpoint',w:162,hue:'blue'},{text:'Workspace / Artifact',w:162,hue:'yellow'},{text:'Memory / Knowledge',w:162,hue:'lavender'},{text:'对象 / 关系 / 规则',w:162,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Card x={50} y={235} w={325} h={58} title="已发生的动作，换实例后会不会再做？" sub="8.1 顺序事实、检查点和执行权" hue="blue" onClick={jump('ch08-runtime')}/>
    <Card x={425} y={235} w={325} h={58} title="换沙箱之后，到底挂哪一版文件？" sub="8.2 写时复制、文件围栏与稳定产物" hue="yellow" onClick={jump('ch08-workspace')}/>
    <Card x={50} y={322} w={325} h={58} title="这次少放辣，就能记成永远不吃辣吗？" sub="8.3 来源、稳定性、合并与删除" hue="lavender" onClick={jump('ch08-memory')}/>
    <Card x={425} y={322} w={325} h={58} title="片段很相关，为什么用错地区的政策？" sub="8.4 解析、混合召回和图谱路径" hue="sage" onClick={jump('ch08-knowledge')}/>
    <Card x={50} y={409} w={325} h={58} title="知道订单逾期，还知道归属与规则吗？" sub="8.5 业务对象、关系和语义责任" hue="peach" onClick={jump('ch08-ontology')}/>
    <Card x={425} y={409} w={325} h={58} title="恢复出一堆数据，任务就能正确继续？" sub="8.6 权限、水位、血缘与容灾" hue="blue" onClick={jump('ch08-govern')}/>
  </>;
}

function StorageMap() {
  return <>
    <Heading title="先确认对象怎样才算正确，再给它匹配引擎" sub="Lakebase 将对象模型和治理契约统一，事务、文件、检索与图仍各有物理职责"/>
    <ArtifactWindow x={53} y={113} w={694} h={309} title="四类对象 → 必须兑现的存储保证" hue="paper">
      <SlotTape x={75} y={165} cellH={44} cells={[
        {text:'event-103 / task-state',w:230,hue:'blue'},{text:'顺序、原子提交、幂等与可恢复历史',w:418}
      ]}/>
      <SlotTape x={75} y={225} cellH={44} cells={[
        {text:'workspace@v3 / report@v3',w:230,hue:'yellow'},{text:'版本、快照、不可变引用与回滚',w:418}
      ]}/>
      <SlotTape x={75} y={285} cellH={44} cells={[
        {text:'偏好 / 企业政策文档',w:230,hue:'lavender'},{text:'来源、时效、召回与权限过滤',w:418}
      ]}/>
      <SlotTape x={75} y={345} cellH={44} cells={[
        {text:'客户 → 订单 → 产品',w:230,hue:'sage'},{text:'对象身份、关系完整性与规则版本',w:418}
      ]}/>
    </ArtifactWindow>
    <Caption y={474}>统一 ID、租户、来源、版本与生命周期，不要求所有对象挤进同一种数据库</Caption>
  </>;
}

function EventCheckpoint() {
  return <>
    <Heading title="只重放检查点之后的已提交事件，不重新执行历史动作" sub="同一 Task 内保序，独立任务并发；事件与当前状态一起提交或可靠同步"/>
    <ArtifactWindow x={53} y={115} w={694} h={119} title="任务事件顺序" hue="blue"><SlotTape x={75} y={169} cells={[
      {text:'101 计划确认',w:162,hue:'blue'},{text:'102 发起调用',w:162,hue:'yellow'},{text:'103 工具返回',w:162,hue:'sage'},{text:'104 等待审批',w:162,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={330} h={130} title="Checkpoint @103" hue="yellow"><SlotTape x={75} y={359} cellH={34} cells={[
      {text:'阶段 / 工具结果 / 工作区版本',w:284,hue:'yellow'}
    ]}/>
    <Caption x={218} y={415}>最近完整快照 + 必要增量</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={306} w={318} h={130} title="恢复的当前视图" hue="sage"><SlotTape x={450} y={359} cellH={34} cells={[
      {text:'已确认到 103 + 回放 104',w:276,hue:'sage'}
    ]}/>
    <Caption x={589} y={415}>恢复为等待审批，不重发工具</Caption></ArtifactWindow>
    <Arrow points={[[218,238],[218,300]]}/>
    <Arrow points={[[387,370],[425,370]]}/>
    <Caption y={474}>外部调用、人工确认、重要文件变更与交接前后主动设点，频率按重做代价选择</Caption>
  </>;
}

function LeasePointer() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="旧端仍活着时，谁的提交才被状态服务接受？" sub="租约选当前执行者，围栏代次与状态版本让旧执行者的写入失效"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={218} unit={25} dx={2} dy={2} title="旧副本" glyph="server" spec="代次 7，网络恢复" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={218} unit={25} dx={2} dy={2} title="新副本" glyph="server" spec="代次 8，持有效租约" tone="sage"/>
    <ArtifactWindow x={269} y={331} w={262} h={105} title="状态提交端" hue="yellow"><SlotTape x={288} y={382} cellH={34} cells={[
      {text:'有效代次 8 / 合法版本',w:224,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(155,272),point(155,386),point(264,386)]} active arrow paused muted dashed/>
    <IsoFlow originY={280} unit={25} points={[point(645,272),point(645,386),point(536,386)]} active arrow paused/>
    <VerdictBadge x={61} y={309} ok={false} text="拒绝代次 7"/>
    <VerdictBadge x={572} y={309} ok text="接受代次 8"/>
    <Caption y={475}>状态指针关联事件序列、Checkpoint、工作区快照与 Artifact，不用扫描散落文件猜进度</Caption>
  </>;
}

function Recovery({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'恢复起点',value:'最近可信检查点',tone:'yellow'},{label:'工作区',value:'绑定同一快照'},{label:'外部动作',value:'结果先核对',tone:'sage'}]}/>
    <Caption y={103}>执行实例可替换，任务事实与文件版本必须一起接回</Caption>
    <IsoCubeBlock x={0} y={0} originX={155} originY={226} unit={25} dx={2} dy={2} title="状态服务" glyph="db" spec="Checkpoint + 后续事件" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={226} unit={25} dx={2} dy={2} title="新执行者" glyph="server" spec="租约 / 状态指针"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={226} unit={25} dx={2} dy={2} title="文件快照" glyph="memory" spec="挂载对应 Workspace" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(202,242),point(352,242)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(447,242),point(597,242)]} active arrow paused={paused}/>
    <ArtifactWindow x={53} y={354} w={694} h={88} title="继续之前查询真实外部系统" hue="peach"><SlotTape x={75} y={397} cellH={30} cells={[
      {text:'调用意图与 ID',w:216,hue:'blue'},{text:'已执行 / 未执行 / 结果不明',w:216,hue:'yellow'},{text:'继续 / 重试 / 补偿 / 转人工',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <StageLegend x={48} y={474} items={[{label:'持久事实恢复与环境接回',color:'#f3d478'},{label:'不凭空承诺恰好一次',color:'#a6c8a3'}]}/>
  </>;
}

function CopyOnWrite() {
  return <>
    <Heading title="两条分支共用未改内容，每次写入只产生自己的新块" sub="Copy-on-Write 的价值在复用稳定基础、隔离变化，不是复制两份同样大的目录"/>
    <ArtifactWindow x={53} y={114} w={694} h={135} title="共享只读基础与授权共享层" hue="blue"><SlotTape x={75} y={167} cells={[
      {text:'镜像 / 依赖',w:216,hue:'blue'},{text:'公共数据块 a、b、c',w:216,hue:'sage'},{text:'快照 S1 的块引用',w:216,hue:'yellow'}
    ]}/>
    <Caption y={230}>未修改块继续复用，基础版本由受控团队维护</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={315} w={330} h={121} title="分支 A · 私有可写层" hue="lavender"><SlotTape x={75} y={369} cellH={36} cells={[
      {text:'复用 a、c',w:142,hue:'blue'},{text:'新块 b′',w:142,hue:'lavender'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={315} w={318} h={121} title="分支 B · 私有可写层" hue="sage"><SlotTape x={450} y={369} cellH={36} cells={[
      {text:'复用 a、b',w:138,hue:'blue'},{text:'新块 c′',w:138,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <Arrow points={[[218,253],[218,309]]}/>
    <Arrow points={[[589,253],[589,309]]}/>
    <Caption y={474}>Checkpoint 引用准确快照；工作区回滚不撤销外部动作，同故障域快照不等于容灾备份</Caption>
  </>;
}

function FileFencing() {
  return <>
    <Heading title="任务表拒绝了旧提交，旧文件句柄却可能早已覆盖成果" sub="状态写入权与工作区可写层的写入权，必须分别约束"/>
    <ArtifactWindow x={52} y={120} w={330} h={286} title="只更新任务表租约" hue="peach"><SlotTape x={74} y={177} cells={[
      {text:'旧代次状态拒绝',w:142,hue:'sage'},{text:'旧句柄仍可写',w:142,hue:'peach'}
    ]}/>
    <Arrow points={[[216,223],[216,274]]}/>
    <Card x={74} y={279} w={284} h={53} title="共享文件已被旧进程覆盖" hue="peach"/>
    <VerdictBadge x={88} y={367} ok={false} text="状态正确也救不回被改文件"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={120} w={318} h={286} title="工作区另外约束写入" hue="sage"><SlotTape x={450} y={174} cellH={38} cells={[
      {text:'支持围栏：每次写验证代次',w:276,hue:'sage'}
    ]}/>
    <SlotTape x={450} y={239} cellH={38} cells={[
      {text:'普通文件系统：独占挂载 / 撤旧端',w:276,hue:'blue'}
    ]}/>
    <SlotTape x={450} y={304} cellH={38} cells={[
      {text:'各写私有分支，现任持有者发布',w:276,hue:'yellow'}
    ]}/>
    <Caption x={589} y={380}>合并新可信版本时再验收与审批</Caption></ArtifactWindow>
    <Caption y={474}>协作方读稳定快照与不可变 Artifact，避免所有 Agent 同时改一个共享目录</Caption>
  </>;
}

function Artifact() {
  return <>
    <Heading title="正式成果有稳定身份，不跟随一次沙箱退出消失" sub="客户流失分析的第三版报告，经审批后可供下一项挽留方案准确引用"/>
    <ArtifactWindow x={52} y={119} w={330} h={284} title="任务私有工作区" hue="yellow"><SlotTape x={74} y={174} cells={[
      {text:'临时表格',w:142,hue:'yellow'},{text:'探索图表',w:142,hue:'blue'}
    ]}/>
    <Caption x={218} y={274}>失败尝试与中间文件按策略清理</Caption><Card x={74} y={316} w={284} h={54} title="校验、分类、权限与审批确认" hue="sage"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={119} w={318} h={284} title="Artifact · report@v3" hue="sage"><SlotTape x={450} y={174} cellH={38} cells={[
      {text:'稳定 ID / 不可变内容版本',w:276,hue:'sage'}
    ]}/>
    <SlotTape x={450} y={241} cellH={38} cells={[
      {text:'来源 Task / 输入 / Agent / 审批',w:276,hue:'yellow'}
    ]}/>
    <SlotTape x={450} y={308} cellH={38} cells={[
      {text:'权限 / 保留期 / 可交付引用',w:276,hue:'blue'}
    ]}/>
    <Caption x={589} y={378}>修改形成 v4，不原地覆盖 v3</Caption></ArtifactWindow>
    <Arrow points={[[386,343],[425,343]]}/>
    <Caption y={474}>目录小文件、不可变大对象和热点缓存分别承载；进入记忆知识还需再做来源与权限校验</Caption>
  </>;
}

function MemoryAxes() {
  return <>
    <Heading title="一句偏好先确认来源，再判断是长期画像还是当前事件" sub="来源与稳定性是正交维度；Persona 是显式维护的身份配置，不由经历自动改写"/>
    <ArtifactWindow x={53} y={113} w={694} h={115} title="来源维度：谁说的，或从哪里归纳的？" hue="blue"><SlotTape x={75} y={166} cells={[
      {text:'用户显式表达',w:216,hue:'blue'},{text:'Agent 行为归纳',w:216,hue:'yellow'},{text:'业务系统确认事实',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={296} w={330} h={137} title="同样来自用户：较稳定画像" hue="lavender"><Card x={75} y={347} w={284} h={49} title="长期偏好简短中文解释" hue="lavender"/>
    <Caption x={218} y={415}>来源引用、适用范围与更新记录</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={296} w={318} h={137} title="同样来自用户：本次事件" hue="yellow"><Card x={450} y={347} w={276} h={49} title="这次聚餐少放辣" hue="yellow"/>
    <Caption x={589} y={415}>不能外推成永远不吃辣</Caption></ArtifactWindow>
    <Caption y={474}>人设、身份与行为边界由构建或治理方维护，单次经历不能自行改动配置</Caption>
  </>;
}

function MemoryPipeline() {
  return <>
    <Heading title="候选先合并去重，冲突显式处理，读取时再判断是否适用" sub="寒暄、一次性调试和未经证实推测不自动沉淀为长期事实"/>
    <ArtifactWindow x={53} y={115} w={694} h={123} title="写入管线" hue="yellow"><SlotTape x={75} y={168} cells={[
      {text:'抽取有长期价值的候选',w:216,hue:'blue'},{text:'匹配旧记录 / 去重合并',w:216,hue:'yellow'},{text:'冲突更新或保留待确认',w:216,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={694} h={132} title="读取管线：身份与作用域先限定候选" hue="sage"><SlotTape x={75} y={360} cells={[
      {text:'向量：相似含义',w:216,hue:'blue'},{text:'关键词：明确词项',w:216,hue:'yellow'},{text:'实体关系：关联历史',w:216,hue:'lavender'}
    ]}/>
    <Caption y={418}>统一精排，再核对来源、时间、类别与当前场景</Caption></ArtifactWindow>
    <Arrow points={[[400,242],[400,300]]}/>
    <Caption y={475}>高频引用不证明正确，时间衰减也不应抹去低频但长期有效的硬约束</Caption>
  </>;
}

function Forgetting() {
  return <>
    <Heading title="纠正或删除，必须同时改变原记录和未来的重建输入" sub="归档、降权与删除是不同操作；法定保留记录按明确用途隔离"/>
    <ArtifactWindow x={53} y={115} w={694} h={128} title="用户撤回一条记忆" hue="peach"><SlotTape x={75} y={169} cells={[
      {text:'原始记录',w:162,hue:'blue'},{text:'派生摘要',w:162,hue:'yellow'},{text:'索引与缓存',w:162,hue:'lavender'},{text:'重建输入与引用',w:162,hue:'peach'}
    ]}/>
    <Caption y={224}>同步止读、清理副本与失效引用，防止下次构建重新引入</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={311} w={694} h={129} title="服务质量需要完整验证" hue="sage"><SlotTape x={75} y={364} cellH={38} cells={[
      {text:'纠正 / 撤权 / 索引延迟 / 恢复',w:324,hue:'sage'},{text:'召回质量 / 并发 / P95 与 P99',w:324,hue:'blue'}
    ]}/>
    <Caption y={421}>图片、音频与视频记忆保留模态、来源和原始资源引用</Caption></ArtifactWindow>
    <Caption y={476}>条目和日活增加不等于任务改善，用对照样本验证后续回答有没有真正变好</Caption>
  </>;
}

function KnowledgeBuild() {
  return <>
    <Heading title="片段如果丢了父标题，海外政策就可能被套到国内业务" sub="解析保留标题、表格、图像、实体与时间，切片保留适用范围和源版本"/>
    <ArtifactWindow x={52} y={118} w={330} h={285} title="文档 v2 的实际结构" hue="blue"><SlotTape x={74} y={174} cells={[
      {text:'父标题：海外业务',w:284,hue:'blue'}
    ]}/>
    <SlotTape x={74} y={242} cells={[
      {text:'子段落：退货政策 / 生效时间',w:284,hue:'yellow'}
    ]}/>
    <Caption x={218} y={347}>语义切片仍携带父标题与版本</Caption><Caption x={218} y={382}>图文和表格不只抽零散文字</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={118} w={318} h={285} title="增量索引的查询切换" hue="sage"><SlotTape x={450} y={174} cells={[
      {text:'旧索引 v1 继续服务',w:276,hue:'blue'}
    ]}/>
    <Arrow points={[[588,220],[588,264]]}/>
    <SlotTape x={450} y={269} cells={[
      {text:'v2 解析 / 构建 / 验证达到水位',w:276,hue:'sage'}
    ]}/>
    <Caption x={589} y={370}>确认源版本一致，再切查询入口</Caption></ArtifactWindow>
    <Caption y={474}>索引记录源、解析和构建版本；增量减少重做，不承诺固定生效时间</Caption>
  </>;
}

function HybridRetrieval() {
  return <>
    <Heading title="同义症状、精确型号与结构化事实，各走合适的召回路径" sub="先限定身份、部门、时间和文档范围，再对有权读取的内容生成候选"/>
    <ArtifactWindow x={53} y={115} w={694} h={101} title="查询：产品型号 + 故障症状 + 当前身份" hue="peach"><SlotTape x={75} y={162} cells={[
      {text:'授权空间 / ACL / 元数据过滤',w:648,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={282} w={218} h={131} title="语义向量" hue="blue"><Caption x={157} y={342}>找概念相似和同义表达</Caption><Caption x={157} y={385}>补关键词未命中的症状</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={282} w={218} h={131} title="全文关键词" hue="yellow"><Caption y={342}>保住型号与精确词项</Caption><Caption y={385}>避免专有名词被语义稀释</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={282} w={218} h={131} title="DataProbe" hue="lavender"><Caption x={643} y={342}>只读账号访问授权 Schema</Caption><Caption x={643} y={385}>补齐结构化业务探查</Caption></ArtifactWindow>
    <Arrow points={[[155,220],[155,276]]}/>
    <Arrow points={[[400,220],[400,276]]}/>
    <Arrow points={[[645,220],[645,276]]}/>
    <Caption y={474}>候选经统一 Rerank，综合相关性、权威性与时效，返回文档、段落和版本引用</Caption>
  </>;
}

function GraphRag() {
  return <>
    <Heading title="高管与竞争对手的任职关联，要先确认是同一个实体" sub="普通片段检索提供资料，图谱层补关系遍历与模式匹配，结论仍附来源核验"/>
    <ArtifactWindow x={53} y={113} w={694} h={111} title="语义召回找到两份相关资料" hue="blue"><SlotTape x={75} y={165} cells={[
      {text:'文档 A：甲公司高管名单',w:324,hue:'blue'},{text:'文档 B：乙公司任职记录',w:324,hue:'yellow'}
    ]}/>
    </ArtifactWindow>
    <DiagramZone x={53} y={291} w={694} h={146} title="新增图谱索引：关系同带来源和有效时间" hue="sage">
      <Card x={75} y={342} w={145} h={55} title="甲公司" sub="文档 A" hue="blue"/>
      <Card x={327} y={342} w={145} h={55} title="同一高管身份" sub="实体核验" hue="yellow"/>
      <Card x={579} y={342} w={145} h={55} title="乙公司" sub="文档 B" hue="sage"/>
      <Arrow points={[[220,369],[327,369]]} label="现任关系"/>
    <Arrow points={[[472,369],[579,369]]} label="任职关系"/>
    </DiagramZone>
    <Caption y={475}>按经过验证的规则启用图路径，关系证据和文本事实合并排序，不把抽取当绝对真相</Caption>
  </>;
}

function OntologyElements() {
  return <>
    <Heading title="订单逾期这句话，还没有说明归属、产品和处理约束" sub="本体把对象身份、关系、动作与规则显式建模，支持持续的多跳业务查询"/>
    <DiagramZone x={53} y={118} w={694} h={160} title="对象与关系的具体实例" hue="blue">
      <Card x={75} y={166} w={145} h={62} title="客户 C-18" sub="等级 / 负责人" hue="blue"/>
      <Card x={327} y={166} w={145} h={62} title="订单 O-37" sub="交付日 / 状态" hue="yellow"/>
      <Card x={579} y={166} w={145} h={62} title="产品 P-09" sub="类型 / 服务约束" hue="sage"/>
      <Arrow points={[[220,197],[327,197]]} label="下单"/>
    <Arrow points={[[472,197],[579,197]]} label="包含"/>
      <Caption y={257}>方向、基数和业务含义明确，不能只靠文本相似判断身份</Caption>
    </DiagramZone>
    <ArtifactWindow x={53} y={346} w={330} h={95} title="规则：在什么条件下应处理" hue="lavender"><Caption x={218} y={402}>交付状态、客户等级与既定业务条件</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={346} w={318} h={95} title="动作：具备什么含义和边界" hue="peach"><Caption x={589} y={402}>触发条件、执行语义与权限要求</Caption></ArtifactWindow>
    <Caption y={476}>只查少量资料可先用检索，多跳关系与身份约束持续出现时再承担建模维护成本</Caption>
  </>;
}

function OntologyLayers() {
  return <>
    <Heading title="语义模型能声明动作，但不会自行获得执行和授权权力" sub="业务定义可以独立演进；Runtime 兑现执行生命周期，治理责任方作授权决策"/>
    <ArtifactWindow x={53} y={116} w={694} h={307} title="本体三层表达与责任交接" hue="paper">
      <SlotTape x={75} y={170} cellH={51} cells={[
        {text:'语义层',w:147,hue:'blue'},{text:'对象 / 属性 / 关系：客户—订单—产品',w:501}
      ]}/>
      <SlotTape x={75} y={242} cellH={51} cells={[
        {text:'数据流转层',w:147,hue:'yellow'},{text:'动作与数据流 → Runtime 执行',w:501}
      ]}/>
      <SlotTape x={75} y={314} cellH={51} cells={[
        {text:'智能决策层',w:147,hue:'lavender'},{text:'规则 / 策略 / Agent 绑定 → 治理授权',w:501}
      ]}/>
      <Caption y={401}>规则结果取决于输入与规则正确，模型推断也需要校验</Caption>
    </ArtifactWindow>
    <Caption y={475}>关键结论附关系遍历、应用规则与上下文证据，给审阅者完整判断路径</Caption>
  </>;
}

function OntologyEvolution() {
  return <>
    <Heading title="订单状态变了是实例同步，逾期定义变了是模型变更" sub="业务数据与 Schema / 规则更新分开处理，语义层不被模型猜测直接改写"/>
    <ArtifactWindow x={53} y={118} w={330} h={222} title="实例数据路径" hue="blue"><SlotTape x={75} y={172} cells={[
      {text:'对象属性 / 当前关系更新',w:284,hue:'blue'}
    ]}/>
    <Arrow points={[[217,218],[217,258]]}/>
    <SlotTape x={75} y={263} cellH={35} cells={[
      {text:'同步水位与校验发现数据差异',w:284,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={118} w={318} h={222} title="定义与规则路径" hue="yellow"><SlotTape x={450} y={172} cells={[
      {text:'新增概念 / 修改规则',w:276,hue:'yellow'}
    ]}/>
    <Arrow points={[[588,218],[588,258]]}/>
    <SlotTape x={450} y={263} cellH={35} cells={[
      {text:'影响评估 / 版本 / 维护者发布',w:276,hue:'peach'}
    ]}/>
    </ArtifactWindow>
    <SlotTape x={75} y={405} label="行业里同样组合：事实资料、历史经验与业务关联各有来源" cells={[
      {text:'金融：客户—持仓—风险等级',w:324,hue:'lavender'},{text:'制造：零部件—供应商—产线—成品',w:324,hue:'sage'}
    ]}/>
    <Caption y={476}>记忆可以提出候选，维护者验证后才修订定义，持续监测语义覆盖盲区</Caption>
  </>;
}

function TenantBoundary() {
  return <>
    <Heading title="租户边界必须贯穿索引、缓存、产物链接与日志查询" sub="组织、空间、Agent、用户、Task 与执行实例的归属随每次访问传播"/>
    <ArtifactWindow x={53} y={116} w={694} h={124} title="隔离强度与规模、敏感度和协作粒度共同选择" hue="paper"><SlotTape x={75} y={170} cells={[
      {text:'物理：独立存储或资源池',w:216,hue:'peach'},{text:'逻辑：库 / Schema / 空间',w:216,hue:'blue'},{text:'行级：角色 / 用户 / 数据标签',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={306} w={694} h={135} title="实际检索先收窄授权空间" hue="sage"><SlotTape x={75} y={360} cells={[
      {text:'认证身份与对象策略',w:324,hue:'peach'},{text:'索引 / 图 / 缓存 / 产物 / 日志',w:324,hue:'sage'}
    ]}/>
    <Caption y={421}>检索前过滤，避免在全域召回和精排时让无权资料参与决策</Caption></ArtifactWindow>
    <Arrow points={[[400,244],[400,300]]}/>
    <Caption y={476}>共享基础设施可以，租户的偏好、记忆、规则和行为影响不能随之混用</Caption>
  </>;
}

function Watermark() {
  return <>
    <Heading title="权威版本先提交，索引追上水位并验证后才切流" sub="事务事实与派生视图分别给保证，不让一次文档更新强绑所有跨组件事务"/>
    <ArtifactWindow x={53} y={115} w={694} h={122} title="文档 v3 的受控推进" hue="blue"><SlotTape x={75} y={168} cells={[
      {text:'文档 / 元数据 / 事件可靠提交',w:216,hue:'blue'},{text:'解析 / 向量 / 图投影增量构建',w:216,hue:'yellow'},{text:'验证水位后从 v2 切到 v3',w:216,hue:'sage'}
    ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={304} w={694} h={137} title="统一元数据与血缘让影响可定位" hue="paper"><SlotTape x={75} y={357} cells={[
      {text:'对象 ID / 版本 / 租户',w:216,hue:'blue'},{text:'来源 / 位置 / 派生关系',w:216,hue:'yellow'},{text:'访问 / 保留 / 删除策略',w:216,hue:'peach'}
    ]}/>
    <Caption y={421}>源更新或撤权时追踪切片、摘要、索引和下游，合法审计保留走显式例外</Caption></ArtifactWindow>
    <Caption y={476}>结果标源版本与索引时间，排查时分清源过期、索引迟滞和模型推理错误</Caption>
  </>;
}

function DisasterRecovery() {
  return <>
    <Heading title="数据能读回来以后，还要验证任务没有重复执行或错接版本" sub="RPO 约束可接受状态损失，RTO 约束恢复时间，按对象和业务等级分别设定"/>
    <ArtifactWindow x={53} y={115} w={694} h={243} title="恢复顺序：先正确性，再检索性能" hue="yellow">
      <StepBadge x={84} y={181} num={1}/>
    <SlotTape x={111} y={162} cellH={37} cells={[
        {text:'权威状态',w:154,hue:'blue'},{text:'最后事件 / 检查点 / 指针 / 租约与幂等',w:454}
      ]}/>
      <StepBadge x={84} y={234} num={2}/>
    <SlotTape x={111} y={215} cellH={37} cells={[
        {text:'成果与授权',w:154,hue:'yellow'},{text:'对应工作区 / 不可变产物 / 外部动作结果',w:454}
      ]}/>
      <StepBadge x={84} y={287} num={3}/>
    <SlotTape x={111} y={268} cellH={37} cells={[
        {text:'派生性能',w:154,hue:'sage'},{text:'由源版本与构建记录恢复向量、图与缓存',w:454}
      ]}/>
      <Caption y={338}>与 Runtime 联合演练主区域失效、索引损坏、误删和跨组件续行</Caption>
    </ArtifactWindow>
    <SlotTape x={75} y={410} cells={[
      {text:'组件组合：自管跨层契约',w:324,hue:'blue'},{text:'一体服务：核验保证与完整导出',w:324,hue:'sage'}
    ]}/>
    <Caption y={477}>按数据价值、访问频率与恢复代价冷热分层，不能以“统一接口”代替每层故障验收</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch08-overview':[{label:'任务事实成果语义和平台治理的问题导览',canvas:'2d',render:(_p,s)=><Overview select={s}/>}],
  'llm-ch08-runtime':[
    {label:'四类具体状态对象对应不同正确性保证',canvas:'2d',render:()=> <StorageMap/>},
    {label:'Checkpoint103加事件104的恢复视图',canvas:'2d',render:()=> <EventCheckpoint/>},
    {label:'执行租约与写入端拒绝旧代次',canvas:'iso',render:()=> <LeasePointer/>},
    {label:'按状态指针恢复文件并查询外部结果',canvas:'iso',render:()=> <Recovery paused/>},
  ],
  'llm-ch08-workspace':[
    {label:'共享块a b c与私有新块的真实写时复制',canvas:'2d',render:()=> <CopyOnWrite/>},
    {label:'任务表围栏不能阻止旧文件句柄的正误现场',canvas:'2d',render:()=> <FileFencing/>},
    {label:'客户流失报告显式提升为稳定不可变版本',canvas:'2d',render:()=> <Artifact/>},
  ],
  'llm-ch08-memory':[
    {label:'记忆来源与稳定性的正交例子及Persona基底',canvas:'2d',render:()=> <MemoryAxes/>},
    {label:'记忆候选合并冲突与多路召回管线',canvas:'2d',render:()=> <MemoryPipeline/>},
    {label:'记忆删除贯穿派生和重建与多模态治理',canvas:'2d',render:()=> <Forgetting/>},
  ],
  'llm-ch08-knowledge':[
    {label:'海外退货政策切片的父标题和增量索引版本',canvas:'2d',render:()=> <KnowledgeBuild/>},
    {label:'授权空间内向量全文和只读DataProbe混合召回',canvas:'2d',render:()=> <HybridRetrieval/>},
    {label:'高管跨公司任职的GraphRAG实体关联路径',canvas:'2d',render:()=> <GraphRag/>},
  ],
  'llm-ch08-ontology':[
    {label:'客户订单产品具体对象与规则动作四要素',canvas:'2d',render:()=> <OntologyElements/>},
    {label:'本体三层表达与执行授权责任分离',canvas:'2d',render:()=> <OntologyLayers/>},
    {label:'实例数据同步与定义规则变更的分流',canvas:'2d',render:()=> <OntologyEvolution/>},
  ],
  'llm-ch08-govern':[
    {label:'物理逻辑行级组合与检索前访问边界',canvas:'2d',render:()=> <TenantBoundary/>},
    {label:'源事实提交索引水位切换和元数据血缘',canvas:'2d',render:()=> <Watermark/>},
    {label:'权威成果派生三层容灾恢复及组件选型',canvas:'2d',render:()=> <DisasterRecovery/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch08"><style>{`.golden-ch08 path[marker-end]{filter:none}.golden-ch08 text[font-size="10.5"],.golden-ch08 text[font-size="10.8"],.golden-ch08 text[font-size="11"],.golden-ch08 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
