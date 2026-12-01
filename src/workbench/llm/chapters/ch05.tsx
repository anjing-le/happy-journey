import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-05.html';
export const sourceUrls=['https://aliyun.github.io/ai-agent-handbook/build/',source];

export const lessons:Lesson[]=[
  {id:'ch05-overview',title:'本章导读',scene:'llm-ch05-overview',isOverview:true,sourceUrl:source,steps:[
    {title:'窗口装不下任务世界，哪些信息绝不能丢？',anchor:'信息边界',lead:'窗口是本轮工作视图，不是任务的权威数据库。',points:[{label:'窗口有限',text:'日志越塞越多，审批与目标反而被淹没'},{label:'事实外置',text:'先保存真实状态，再压缩叙述历史'},{label:'资产复用',text:'经验、企业事实与方法各有治理责任'}],takeaway:'看过、记住、获准执行，是三件不同的事。'},
  ]},
  {id:'ch05-context',title:'5.1 本轮该看见什么',scene:'llm-ch05-context',sourceUrl:source,steps:[
    {title:'先隔离身份，再找相关材料',anchor:'先过滤',lead:'越权材料进入候选上下文时，隔离就已经失败。',points:[{label:'错误顺序',text:'跨租户召回，再要求模型不要泄漏'},{label:'正确顺序',text:'身份定作用域，权限过滤后才做相关排序'},{label:'信任分层',text:'外部网页是数据，不能覆盖平台政策'}],takeaway:'相似度不能决定读取权限。'},
    {title:'给关键约束留位置，而非平均分配窗口',anchor:'留出预算',lead:'上下文预算随任务阶段变化，输出空间也要预留。',points:[{label:'固定底线',text:'规则、目标、状态和验收条件不得挤掉'},{label:'动态额度',text:'实施期偏重工具，验收期偏重证据'},{label:'重复材料',text:'去重、摘要或换成按需读取的引用'}],takeaway:'更长的窗口也不能代替选择信息。'},
    {title:'同一段文本，来源与版本可能完全不同',anchor:'输入清单',lead:'Manifest解释模型为何看见这些材料。',points:[{label:'来源证据',text:'记录稳定ID、作用域、版本和内容摘要'},{label:'选择依据',text:'记录权限、信任等级与选中原因'},{label:'变换证据',text:'保留Token数及摘要、截断、引用方式'}],takeaway:'排查错误先核对模型是否看见正确材料。'},
  ]},
  {id:'ch05-compact',title:'5.2 压缩后还能接着做',scene:'llm-ch05-compact',sourceUrl:source,steps:[
    {title:'审批藏在旧消息里，截断就会制造事故',anchor:'先落事实',lead:'影响后续行动的事实，必须先进入权威状态。',points:[{label:'先提交',text:'保存审批、对象ID、工具结果和预算消耗'},{label:'后压缩',text:'摘要覆盖事件范围，事实与推测分开'},{label:'再验证',text:'重建后检查目标、阻塞、权限和证据'}],takeaway:'摘要不能重新决定已经发生的业务事实。'},
    {title:'三万行扫描结果，别让每轮都重复搬运',anchor:'结果卸载',lead:'大结果退出窗口，但必须留下稳定可查的引用。',points:[{label:'完整原件',text:'扫描文件保留版本、权限与校验摘要'},{label:'活动窗口',text:'只保留漏洞摘要、阻断项和范围读取入口'},{label:'再次取用',text:'需要某项证据时，按范围取回原文'}],takeaway:'过期临时URL不能充当恢复依据。'},
    {title:'换一个窗口，不必让任务重新开工',anchor:'交接验证',lead:'重置依靠一致继续点，不靠重放整段聊天。',points:[{label:'交接包',text:'目标、计划、事实、产物、等待项和预算'},{label:'重新装配',text:'交接包结合当前Task状态与环境事实'},{label:'质量指标',text:'检查事实保留、续行成功、矛盾与引用可用'}],takeaway:'压缩省下的Token，要扣除额外读取与压缩成本。'},
  ]},
  {id:'ch05-state',title:'5.3 状态放在哪一层',scene:'llm-ch05-state',sourceUrl:source,steps:[
    {title:'用户换手机，修复任务不该换一个身份',anchor:'三种边界',lead:'Call、Session、Task分别标记请求、交互和目标。',points:[{label:'Call',text:'一次请求，携带当前身份与临时凭证'},{label:'Session',text:'交互连续性，一条会话可以含多个任务'},{label:'Task',text:'可跨会话和节点，保留目标与验收证据'}],takeaway:'把Task ID等同聊天线程，会卡住后台与跨端续接。'},
    {title:'存了快照，不代表能安全重放动作',anchor:'恢复位置',lead:'事件、快照、检查点各回答不同的恢复问题。',points:[{label:'事件日志',text:'解释发生经过，支持审计与状态重建'},{label:'状态快照',text:'快速读取当前聚合视图'},{label:'安全检查点',text:'另含继续点、幂等信息与环境依赖'}],takeaway:'工具事务未完成时，不能把任意保存点叫检查点。'},
    {title:'文件写出来，只完成了产物生命周期的起点',anchor:'产物验收',lead:'Workspace承载工作过程，Ready仍需独立验收。',points:[{label:'输入与草稿',text:'保留来源，临时探索按期清理'},{label:'状态与证据',text:'计划和继续点可查，测试证据单独保留'},{label:'发布门槛',text:'Draft经验证才Ready，发布另需授权'}],takeaway:'Framework、SDK、托管路径都要交代状态由谁保存。'},
  ]},
  {id:'ch05-assets',title:'5.4 经验与事实分开',scene:'llm-ch05-assets',sourceUrl:source,steps:[
    {title:'一次成功，不该自动变成全公司的通用规律',anchor:'经验门禁',lead:'Memory是选择性经验，不是无限追加的聊天仓库。',points:[{label:'先判价值',text:'未来是否会复用，是否有结果证据'},{label:'绑定条件',text:'租户、项目、时效、来源与适用前提'},{label:'冲突处理',text:'保留来源版本，高影响冲突需复核'}],takeaway:'未验证猜测不固化；过时经验要衰减、纠正或删除。'},
    {title:'历史修复经验，不能覆盖今天生效的发布制度',anchor:'事实归属',lead:'Knowledge提供权威事实，Memory提供有条件的经验。',points:[{label:'知识责任',text:'制度与业务数据由内容所有者维护'},{label:'记忆责任',text:'任务经验由用户、项目或Harness治理'},{label:'读取时机',text:'实时强一致事实优先查询权威工具'}],takeaway:'检索命中不是事实有效，更不是操作授权。'},
    {title:'四类记忆应该去不同的位置',anchor:'复用位置',lead:'当前状态、历史结果、稳定事实和行动方法不要混存。',points:[{label:'当前工作',text:'Working放Task，Episodic保留条件与结果'},{label:'稳定事实',text:'Semantic记来源与更新时间'},{label:'成熟方法',text:'Procedural验证稳定后升级为Skill'}],takeaway:'原始记忆流水保留来源，长期记忆另行合并与去重。'},
  ]},
  {id:'ch05-skills',title:'5.5 方法按需加载',scene:'llm-ch05-skills',sourceUrl:source,steps:[
    {title:'几百个Skill，不必每轮把说明书全部塞进来',anchor:'渐进披露',lead:'发现、选择、执行三层披露，减少误选与窗口开销。',points:[{label:'发现',text:'只暴露名称、适用条件与主要风险'},{label:'选择',text:'核对依赖、版本、环境与当前权限'},{label:'执行',text:'真正需要才读具体脚本、模板和参考'}],takeaway:'发现一个Skill，不等于它在当前任务可以执行。'},
    {title:'Tool是动作，Skill是如何正确组合动作',anchor:'方法边界',lead:'稳定步骤交给脚本，模糊判断留给模型。',points:[{label:'确定步骤',text:'格式校验、依赖查询与测试由工具执行'},{label:'语义判断',text:'比较方案、解释异常、根据证据调整'},{label:'权限不变',text:'脚本仍经过行动检查、沙箱与审批'}],takeaway:'“按Skill执行”不能突破只读模式或生产权限。'},
    {title:'一次修复成功，还差测试和发布才是可复用资产',anchor:'版本治理',lead:'Skill的版本、依赖与回归结果必须随任务可追溯。',points:[{label:'提取方法',text:'去掉一次性路径和任务ID，补齐测试'},{label:'受控发布',text:'领域与安全评审后进入允许作用域'},{label:'效果复核',text:'比较成功率、成本、错误与人工修改量'}],takeaway:'线上绑定明确版本，不能依赖不可追溯的latest。'},
  ]},
  {id:'ch05-govern',title:'5.6 资产撤回与回归',scene:'llm-ch05-govern',sourceUrl:source,steps:[
    {title:'删掉向量，摘要和缓存里可能还留着秘密',anchor:'彻底撤回',lead:'删除必须沿稳定资产ID追踪整个派生链。',points:[{label:'先止读',text:'停止新读取与上下文注入'},{label:'清派生',text:'原文、切片、向量、摘要和缓存一起处理'},{label:'改引用',text:'更新Manifest与Skill，验证受影响版本'}],takeaway:'降低检索权重是遗忘策略，不等于数据已经撤回。'},
    {title:'只改了一份知识，也可能让线上Agent退化',anchor:'资产回归',lead:'信息资产的更新与代码一样需要分层回归。',points:[{label:'变更分析',text:'结构权限校验，定位受影响任务与Agent'},{label:'灰度比较',text:'按场景、租户、风险比较成本与效果'},{label:'监测回滚',text:'检查引用、泄漏、记忆误用和上下文膨胀'}],takeaway:'托管Session与执行环境，不替企业治理知识和经验。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const qs=[['ch05-context','看见了相似材料，为什么仍不能读？','身份过滤先于相关性排序'],['ch05-compact','窗口满了，怎样不把审批一起忘掉？','权威事实先提交，再重建窗口'],['ch05-state','会话还在，任务为何仍无法恢复？','请求、交互、任务各有状态'],['ch05-assets','昨天的成功，今天能直接照搬吗？','经验条件与权威事实分开'],['ch05-skills','几百种方法，如何只拿当前这一种？','渐进披露与可测试版本'],['ch05-govern','原文删了，怎么确认所有副本撤回？','沿派生链删除并做反退化']];
  return <>
    <Heading title="有限窗口，面对持续增长的任务世界" sub="同一漏洞修复：公告、代码、扫描、审批、补丁都在增长，模型不能每轮全带走"/>
    <DiagramZone x={55} y={105} w={690} h={85} title="先立住边界" hue="lavender">
      <Tiny x={170} y={150} w={175} label="当前Context：工作视图"/>
    <Arrow points={[[260,150],[320,150]]}/>
    <Tiny x={510} y={150} w={350} label="外置Task / Workspace：可核验的任务事实"/>
    </DiagramZone>
    {qs.map((q,i)=>
    <Card key={q[0]} x={i%2?415:55} y={225+Math.floor(i/2)*78} w={330} h={58} title={q[1]} sub={q[2]} hue={i%2?'sage':'blue'} active onClick={()=>select?.(q[0])}/>)}
    <Caption y={478}>先决定信息责任，再决定数据库、向量库与存储产品</Caption>
  </>;
}
function Filter() {
  return <>
    <Heading title="权限过滤必须发生在信息进入模型之前" sub="漏洞修复者只被委派访问项目A；项目B的日志再相似也不该成为候选材料"/>
    <VerdictBadge x={55} y={100} ok={false} text="先召回，后提醒"/>
    <VerdictBadge x={430} y={100} ok text="先隔离，再检索"/>
    <DiagramZone x={45} y={155} w={335} h={260} title="隔离失败" hue="peach">
      <Card x={75} y={185} w={275} h={55} title="全租户索引" sub="A日志 + B合同 + 外部网页"/>
      <Arrow points={[[212,240],[212,295]]}/>
    <Card x={75} y={295} w={275} h={65} title="模型已读到B合同" sub="“请勿泄漏”无法撤回输入" hue="peach"/>
    </DiagramZone>
    <DiagramZone x={420} y={155} w={335} h={260} title="受控构建" hue="sage">
      <Tiny x={588} y={195} w={260} label="调用身份 → 租户 / 项目 / Task"/>
      <Arrow points={[[588,208],[588,260]]}/>
    <Card x={450} y={260} w={275} h={55} title="先检查ACL与信任等级" sub="网页内容不能升级为系统指令"/>
      <Arrow points={[[588,315],[588,360]]}/>
    <Tiny x={588} y={380} w={260} label="仅允许范围内排序、去重"/>
    </DiagramZone>
    <Caption y={460}>平台政策高于项目规则；历史经验不能覆盖当前权威事实</Caption>
    </>;
}
function Budget() {
  const cols=[['实施阶段',['规则 / 目标','当前状态','工具说明 / 文件','近期错误','预留输出与观察']],['验收阶段',['规则 / 目标','当前状态','测试 / 扫描证据','验收条件','预留输出与观察']]];
  return <>
    <Heading title="窗口预算是任务决策，不是静态百分比" sub="示意分配，不代表产品默认比例；不可变约束不能被冗长日志挤走"/>
    {cols.map(([title,rows],i)=>
    <DiagramZone key={String(title)} x={80+i*360} y={115} w={280} h={300} title={String(title)} hue={i?'sage':'blue'}>
      {(rows as string[]).map((t,j)=>
    <g key={t}>
    <rect x={105+i*360} y={145+j*48} width={230} height={37} rx={6} fill={j<2?'#e8dff3':j===4?'#f5e9c9':'#e7eedf'} stroke="#82758b"/>
    <text x={220+i*360} y={169+j*48} textAnchor="middle" fontSize={13}>{t}</text>
    </g>)}
    </DiagramZone>)}<Caption y={460}>重复过程退出活动窗口；未解决错误与待审批动作仍属于活动状态</Caption>
    </>;
}
function Manifest() {
  return <>
    <Heading title="保存输入清单，才知道“为什么漏看了发布限制”" sub="Context Policy随Agent版本绑定，Manifest记录每轮实际选择"/>
    <Card x={55} y={110} w={240} h={70} title="候选：生产变更政策" sub="版本7 · 项目权限允许" hue="sage"/>
    <Card x={55} y={235} w={240} h={70} title="候选：无关用户记忆" sub="作用域不匹配" hue="muted"/>
    <Arrow points={[[295,145],[400,145]]} label="选中"/>
    <Arrow points={[[295,270],[400,270]]} label="排除"/>
    <DiagramZone x={400} y={110} w={345} h={300} title="本轮Manifest：不存敏感原文" hue="lavender">
      <Tiny x={573} y={158} w={290} label="source_id / scope / version / hash"/>
      <Tiny x={573} y={217} w={290} label="权限依据 / 信任等级 / 选择原因"/>
      <Tiny x={573} y={276} w={290} label="实际Token数 / 摘要或引用化"/>
      <Tiny x={573} y={346} w={290} label="omitted：无关记忆 / scope_mismatch"/>
    </DiagramZone>
    <Caption y={460}>同样的文本，不同来源与版本会产生不同的可信度和授权依据</Caption>
    </>;
}
function Commit() {
  return <>
    <Heading title="先保存真实发生的事，再让旧对话退出窗口" sub="反例：审批已拒绝，但压缩摘要把它写成“待发布”，会错误触发生产变更"/>
    <VerdictBadge x={60} y={105} ok={false} text="摘要决定事实"/>
    <Card x={60} y={155} w={680} h={60} title="旧消息：审批拒绝 → 自由摘要：可以继续 → 错误发布" sub="一个语言压缩错误变成真实副作用" hue="peach"/>
    <VerdictBadge x={60} y={255} ok text="权威状态约束续行"/>
    {['Commit · 审批拒绝落状态','Compact · 历史附来源','Rebuild · 读取当前状态','Validate · 权限与未决项'].map((t,i)=>
    <g key={t}>
    <StepBadge x={137+i*175} y={313} num={i+1}/>
    <Card x={60+i*175} y={345} w={155} h={65} title={t.split(' · ')[0]} sub={t.split(' · ')[1]} hue={i===0?'sage':'blue'}/>{i<3&&<Arrow points={[[215+i*175,377],[235+i*175,377]]}/>}</g>)}
    <Caption y={460}>从工具结果、审批记录与Task State确定性取事实，再压缩叙述</Caption>
    </>;
}
function Evict() {
  return <>
    <Heading title="把扫描原件留在工作区，模型只带可追索摘要" sub="漏洞修复例：完整SARIF在外部保存，阻断项可以按需再次读取"/>
    <DiagramZone x={50} y={115} w={300} h={285} title="Workspace / Artifact" hue="blue">
      {[0,1,2,3,4].map(i=>
    <rect key={i} x={92+i*5} y={160+i*5} width={180} height={135} rx={8} fill="#e5eaf3" stroke="#65596c"/>)}
      <text x={192} y={225} textAnchor="middle" fontSize={14}>security-scan.sarif</text>
      <Caption x={200} y={357}>稳定ID · 版本 · 权限 · 校验摘要</Caption>
    </DiagramZone>
    <Arrow points={[[350,180],[450,180]]} label="摘要引用"/>
    <Card x={450} y={135} w={300} h={95} title="活动Context" sub="漏洞数量 / 阻断项 / 文件引用" hue="sage"/>
    <Arrow points={[[600,230],[600,310]]} label="需要详情"/>
    <Card x={450} y={310} w={300} h={65} title="read_range：只取目标漏洞" sub="读取仍检查权限与原件版本"/>
    <Arrow points={[[450,345],[350,345]]}/>
    <Caption y={460}>不是删掉原件，而是停止每轮重复搬运同一大结果</Caption>
    </>;
}
function Continuation() {
  return <>
    <Heading title="新窗口从继续点出发，不重放完整聊天" sub="压缩后仍不够，或进入新阶段时，才考虑Context Reset"/>
    <Card x={55} y={125} w={180} h={65} title="旧窗口接近上限" sub="不是任务已经结束" hue="peach"/>
    <Arrow points={[[235,157],[310,157]]}/>
    <DiagramZone x={310} y={110} w={435} h={210} title="一致Continuation Package" hue="lavender">
      {['目标 / 验收条件','计划 / 待办 / 阻塞','已确认事实 / 决定','Artifact / 工作区清单','异步任务 / 审批','权限 / 预算 / 下一步'].map((t,i)=>
    <Tiny key={t} x={i%2?630:425} y={155+Math.floor(i/2)*62} w={190} label={t}/>)}
    </DiagramZone>
    <Arrow points={[[528,320],[528,365]]}/>
    <Card x={310} y={365} w={435} h={65} title="新Context + 当前权威状态 + 当前环境" sub="核对事实保留、引用可用、续行成功和矛盾率" hue="sage"/>
    <Caption y={468}>原件引用可用、权限未漂移、外部动作不重复，才算交接成功</Caption>
    </>;
}
function Identities() {
  return <>
    <Heading title="请求会结束，交互会换端，任务仍持续" sub="Session与Task是多对多关联，不能用聊天线程ID代替所有对象"/>
    <DiagramZone x={50} y={110} w={280} h={300} title="用户的交互入口" hue="blue">
      <Card x={75} y={150} w={230} h={65} title="电脑Session A" sub="Call 1：发起漏洞修复"/>
      <Card x={75} y={290} w={230} h={65} title="手机Session B" sub="Call 2：查看并审批"/>
    </DiagramZone>
    <DiagramZone x={450} y={110} w={300} h={300} title="独立Task服务" hue="sage">
      <Card x={480} y={150} w={240} h={85} title="Task 17 · 修复依赖漏洞" sub="计划 / 预算 / 证据 / 等待审批" hue="sage"/>
      <Card x={480} y={295} w={240} h={65} title="Task 18 · 另一项报告" sub="与同一Session关联"/>
    </DiagramZone>
    <Arrow points={[[305,180],[480,180]]}/>
    <Arrow points={[[305,320],[380,320],[380,215],[480,215]]}/>
    <Arrow points={[[305,200],[350,200],[350,340],[480,340]]} dashed/>
    <Caption y={460}>Call携带临时身份与游标；长期目标和完成证据属于Task</Caption>
    </>;
}
function Checkpoint() {
  return <>
    <Heading title="事件告诉你发生过什么，检查点告诉你从哪安全继续" sub="快照让读取变快，但它未必包含在途工具事务的恢复信息"/>
    <DiagramZone x={50} y={115} w={700} h={125} title="任务事件时间线" hue="blue">
      {['开始修复','补丁已生成','测试通过','发布请求在途'].map((t,i)=>
    <g key={t}>
    <Tiny x={145+i*170} y={175} w={145} label={t}/>{i<3&&<Arrow points={[[218+i*170,175],[242+i*170,175]]}/>}</g>)}
    </DiagramZone>
    <Arrow points={[[315,240],[315,290]]}/>
    <Card x={80} y={295} w={290} h={95} title="Snapshot：当前聚合视图" sub="计划完成到哪，预算还剩多少" hue="lavender"/>
    <Arrow points={[[485,240],[485,290]]}/>
    <Card x={430} y={295} w={290} h={95} title="Checkpoint：安全继续点" sub="快照 + Continuation + 幂等 / 环境" hue="sage"/>
    <Caption y={455}>在途发布先核对外部结果，不能因为保存过快照就再次提交</Caption>
    </>;
}
function Workspace() {
  return <>
    <Heading title="工作区不只是一个目录，里面的对象责任不同" sub="Scratch可清理，Evidence要支撑验收；所有对象都需要来源、权限、版本与保留期限"/>
    <DiagramZone x={55} y={115} w={690} h={170} title="当前任务的可检查工作记忆" hue="blue">
      {['inputs · 原始公告','scratch · 临时探索','state · 计划 / 继续点','artifacts · 补丁','evidence · 测试扫描'].map((t,i)=>
    <Card key={t} x={78+i*133} y={160} w={118} h={75} title={t.split(' · ')[0]} sub={t.split(' · ')[1]}/>)}
    </DiagramZone>
    {['Draft','Validating','Ready','Published'].map((t,i)=>
    <g key={t}>
    <Card x={65+i*180} y={345} w={130} h={55} title={t} hue={i>1?'sage':'lavender'}/>{i<3&&<Arrow points={[[195+i*180,372],[245+i*180,372]]}/>}</g>)}
    <Caption y={323}>格式与业务验证通过，才Ready；发布另需授权</Caption>
    <Caption y={465}>Framework自建接口；SDK需补共享状态；托管路径仍需保存业务映射</Caption>
    </>;
}
function MemoryGate() {
  return <>
    <Heading title="成功轨迹先进入候选区，不能自动升级为长期经验" sub="一次升级成功，可能依赖特定框架、版本和项目兼容补丁"/>
    <Card x={50} y={130} w={210} h={75} title="任务Trace与Outcome" sub="补丁、测试、失败尝试与条件" hue="blue"/>
    <Arrow points={[[260,168],[340,168]]}/>
    <DiagramZone x={340} y={110} w={410} h={190} title="写入前检查" hue="lavender">
      <Tiny x={545} y={155} w={350} label="未来价值？有证据？敏感数据？"/>
      <Tiny x={545} y={210} w={350} label="属于谁？保留多久？冲突如何纠正？"/>
      <Caption x={545} y={272}>“猜测不兼容” → 不写入长期Memory</Caption>
    </DiagramZone>
    <Arrow points={[[545,300],[545,350]]}/>
    <Card x={340} y={350} w={410} h={70} title="项目经验：特殊兼容约束" sub="来源 / 条件 / 验证时间 / 版本 / 纠正入口" hue="sage"/>
    <Caption y={467}>检索命中还要核对当前身份、任务目的和经验适用条件</Caption>
    </>;
}
function Knowledge() {
  return <>
    <Heading title="经验与制度可以一起进入窗口，权威责任不能混淆" sub="旧任务曾跳过某项检查，不代表今天可以违反正式发布制度"/>
    <DiagramZone x={50} y={115} w={310} h={240} title="Memory：有条件的历史经验" hue="lavender">
      <Card x={80} y={155} w={250} h={70} title="某依赖需要兼容补丁" sub="项目A / 当时版本 / 当时结果"/>
      <Caption x={205} y={305}>用户或项目负责纠正与遗忘</Caption>
    </DiagramZone>
    <DiagramZone x={440} y={115} w={310} h={240} title="Knowledge：企业权威事实" hue="sage">
      <Card x={470} y={155} w={250} h={70} title="发布制度与当前经营数据" sub="生效时间 / 来源 / ACL / 所有者"/>
      <Caption x={595} y={305}>内容所有者负责同步与发布</Caption>
    </DiagramZone>
    <Arrow points={[[205,355],[205,410],[350,410]]}/>
    <Arrow points={[[595,355],[595,410],[450,410]]}/>
    <Tiny x={400} y={410} w={95} label="本轮证据"/>
    <Caption y={465}>实时且要求强一致的数据，优先查权威系统，不能仅信离线索引</Caption>
    </>;
}
function MemoryTypes() {
  return <>
    <Heading title="不是所有记忆都应该长期留在同一份文件里" sub="原始流水保留来源，整理后的长期经验另行去重；稳定方法需要测试而非只写总结"/>
    {[
      ['Working · 当前工作','待审批补丁、未解决测试错误','Task State / Workspace','blue'],
      ['Episodic · 历史经历','曾修过什么，在什么条件下成功','按任务检索，保留Outcome','lavender'],
      ['Semantic · 稳定事实','项目特殊约束、已确认个人偏好','记录来源、时效与作用域','sage'],
      ['Procedural · 行动方法','经过验证的影响分析与测试步骤','成熟后升级为版本化Skill','yellow'],
    ].map((a,i)=>
    <DiagramZone key={a[0]} x={i%2?425:55} y={115+Math.floor(i/2)*165} w={320} h={130} title={a[0]} hue={a[3] as 'blue'}>
    <Card x={i%2?450:80} y={150+Math.floor(i/2)*165} w={270} h={65} title={a[1]} sub={a[2]}/>
    </DiagramZone>)}
    <Caption y={465}>临时猜测不算事实；稳定事实也需要更新、纠正与失效规则</Caption>
    </>;
}
function Disclosure() {
  return <>
    <Heading title="加载能力像取工具：先找到，再检查，最后展开" sub="模型无需每轮阅读几百个完整Skill；当前只修漏洞，不该加载合同审阅脚本"/>
    {[
      ['发现','名称 / 简述 / 适用条件','只知道候选能力存在'],
      ['选择','Manifest / 依赖 / 权限','当前用户与环境是否满足'],
      ['执行','详细指令 / 脚本 / 模板','只读本步骤真正需要的资源'],
    ].map((a,i)=>
    <g key={a[0]}>
    <StepBadge x={155+i*245} y={130} num={i+1}/>
    <DiagramZone x={55+i*245} y={175} w={200} h={210} title={a[0]} hue={i===2?'sage':'blue'}>
    <Card x={70+i*245} y={215} w={170} h={70} title={a[1].split(' / ')[0]} sub={a[1].split(' / ').slice(1).join(' / ')}/>
    <text x={155+i*245} y={340} textAnchor="middle" fontSize={11.5}>{a[2]}</text>
    </DiagramZone>{i<2&&<Arrow points={[[255+i*245,260],[300+i*245,260]]}/>}</g>)}
    <Caption y={460}>只读阶段可发现生产发布Skill，但缺少授权时不能进入可执行状态</Caption>
    </>;
}
function SkillParts() {
  return <>
    <Heading title="Skill组合方法，不自带额外权限" sub="漏洞修复：模型决定影响范围，脚本查依赖和跑测试，生产发布依然单独授权"/>
    <DiagramZone x={55} y={115} w={690} h={170} title="同一个Skill包" hue="lavender">
      <Card x={80} y={155} w={285} h={85} title="模型指令：处理不确定性" sub="比较修复方案 / 解释失败 / 调整计划" hue="lavender"/>
      <Card x={435} y={155} w={285} h={85} title="脚本与模板：确定性步骤" sub="dependency-tree / verify / 报告模板" hue="blue"/>
      <Arrow points={[[365,195],[435,195]]}/>
    </DiagramZone>
    <Arrow points={[[578,285],[578,335]]}/>
    <Card x={435} y={335} w={285} h={70} title="Action Plane检查后才执行" sub="策略 / 审批 / 沙箱 / 环境权限" hue="sage"/>
    <VerdictBadge x={70} y={350} ok={false} text="Skill说明书不能绕过只读模式"/>
    <Caption y={460}>Tool定义“做什么动作”，Skill封装“何时如何正确使用动作”</Caption>
    </>;
}
function SkillRelease() {
  return <>
    <Heading title="把一次成功变成可回归、可撤回的方法资产" sub="去掉任务专属ID、临时路径与偶然判断，让脚本、模板和验收契约可以重复验证"/>
    {['Draft：抽取方法','Test：脚本与用例','Review：领域安全','Publish：限定作用域'].map((t,i)=>
    <g key={t}>
    <Card x={55+i*180} y={140} w={145} h={70} title={t.split('：')[0]} sub={t.split('：')[1]} hue={i===3?'sage':'blue'}/>{i<3&&<Arrow points={[[200+i*180,175],[235+i*180,175]]}/>}</g>)}
    <Arrow points={[[668,210],[668,325]]}/>
    <Card x={475} y={325} w={260} h={75} title="Observe：是否真的改善任务" sub="成功率 / 成本 / 人工改动 / 安全事件" hue="sage"/>
    <Arrow points={[[475,360],[320,360]]}/>
    <Card x={65} y={325} w={255} h={75} title="Update / Deprecate / Rollback" sub="缩小适用条件、修订或停用" hue="peach"/>
    <Arrow points={[[190,325],[190,265],[308,265],[308,210]]} dashed/>
    <Caption y={460}>Trace绑定具体Skill版本；latest不适合作为不可追溯的生产执行依据</Caption>
    </>;
}
function Delete() {
  return <>
    <Heading title="真正撤回一条资料，要沿派生关系把它收干净" sub="稳定资产ID让原文、切片、向量、缓存、总结与Skill引用能够互相追踪"/>
    <Tiny x={400} y={110} w={300} label="先禁止新读取与Context注入"/>
    <Card x={70} y={185} w={175} h={65} title="原始文档 / Memory" sub="稳定ID、来源与保留期限" hue="blue"/>
    <Card x={330} y={185} w={165} h={65} title="切片 / 向量 / 缓存" sub="删除或隔离派生副本" hue="lavender"/>
    <Card x={575} y={185} w={165} h={65} title="摘要 / 实体关系" sub="高层合并内容也需处理" hue="peach"/>
    <Arrow points={[[245,217],[330,217]]}/>
    <Arrow points={[[495,217],[575,217]]}/>
    <Arrow points={[[658,250],[658,340],[555,340]]}/>
    <Card x={285} y={310} w={270} h={65} title="更新引用与受影响Agent版本" sub="Manifest / Skill / 评估样本" hue="sage"/>
    <Caption y={430}>只保留合法且最小化的审计证明，再触发验证或受控重新发布</Caption>
    <Caption y={465}>遗忘可以是权重衰减；必须撤回的数据不能只降分</Caption>
    </>;
}
function Regression() {
  return <>
    <Heading title="知识、记忆与Skill的变更，也会改变执行结果" sub="一个资产帮助了某类任务，也可能损害其他租户、风险层级或复杂度的任务"/>
    <Card x={55} y={110} w={190} h={65} title="Context / 资产变更" sub="Policy、索引、记忆、Skill" hue="lavender"/>
    <Arrow points={[[245,142],[320,142]]}/>
    <Card x={320} y={110} w={180} h={65} title="结构权限与影响分析" sub="定位受影响Agent与用例" hue="blue"/>
    <Arrow points={[[500,142],[570,142]]}/>
    <Card x={570} y={110} w={175} h={65} title="离线回放与安全评估" sub="按场景 / 租户 / 风险分层" hue="blue"/>
    <Arrow points={[[658,175],[658,290]]}/>
    <Card x={570} y={290} w={175} h={75} title="灰度新Agent版本" sub="不是直接覆盖线上资产" hue="sage"/>
    <Arrow points={[[570,327],[465,327]]}/>
    <Card x={190} y={290} w={275} h={75} title="监测与保留 / 修订 / 回滚" sub="成本延迟、引用、泄漏、误选、膨胀" hue="peach"/>
    <Caption y={455}>托管可以代管Session和环境；企业仍要决定哪些知识可见、记忆可写</Caption>
    </>;
}

export const pages:IllustrationPages={
  'llm-ch05-overview':[{label:'信息边界问题导读',render:(_,select)=>
    <Overview select={select}/>}],
  'llm-ch05-context':[
    {label:'身份信任过滤管线',render:()=> <Filter/>},
    {label:'按阶段分配上下文预算',render:()=> <Budget/>},
    {label:'输入来源版本清单',render:()=> <Manifest/>},
  ],
  'llm-ch05-compact':[
    {label:'先提交事实再压缩',render:()=> <Commit/>},
    {label:'工具大结果按需卸载',render:()=> <Evict/>},
    {label:'窗口继续点与质量验证',render:()=> <Continuation/>},
  ],
  'llm-ch05-state':[
    {label:'请求会话任务独立关联',render:()=> <Identities/>},
    {label:'日志快照检查点区别',render:()=> <Checkpoint/>},
    {label:'外部工作区与产物状态',render:()=> <Workspace/>},
  ],
  'llm-ch05-assets':[
    {label:'记忆写入验证门禁',render:()=> <MemoryGate/>},
    {label:'企业事实与经验权威边界',render:()=> <Knowledge/>},
    {label:'四类记忆各自归位',render:()=> <MemoryTypes/>},
  ],
  'llm-ch05-skills':[
    {label:'能力渐进式披露三层',render:()=> <Disclosure/>},
    {label:'模型判断与确定性脚本',render:()=> <SkillParts/>},
    {label:'方法资产测试发布回归',render:()=> <SkillRelease/>},
  ],
  'llm-ch05-govern':[
    {label:'信息撤回派生清理链',render:()=> <Delete/>},
    {label:'信息资产反退化发布',render:()=> <Regression/>},
  ],
};
