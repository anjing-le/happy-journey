import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,IsoCubeBlock,IsoFlow,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-05.html';
export const sourceUrls=['https://aliyun.github.io/ai-agent-handbook/build/',source];

export const lessons:Lesson[]=[
  {id:'ch05-overview',title:'本章导读',scene:'llm-ch05-overview',isOverview:true,sourceUrl:source,steps:[
    {title:'窗口装不下任务世界，哪些信息绝不能丢？',anchor:'先筛可见信息',lead:'窗口是本轮工作视图，不是任务的权威数据库。',points:[{label:'窗口有限',text:'日志越塞越多，审批与目标反而被淹没'},{label:'事实外置',text:'先保存真实状态，再压缩叙述历史'},{label:'资产复用',text:'经验、企业事实与方法各有治理责任'}],takeaway:'把当前视图、持久事实和可复用资产分别管理，并记录各自责任人。'},
  ]},
  {id:'ch05-context',title:'5.1 本轮该看见什么',scene:'llm-ch05-context',sourceUrl:source,steps:[
    {title:'先隔离身份，再找相关材料',anchor:'按阶段分预算',lead:'越权材料进入候选上下文时，隔离就已经失败。',points:[{label:'错误顺序',text:'跨租户召回，再要求模型不要泄漏'},{label:'正确顺序',text:'身份定作用域，权限过滤后才做相关排序'},{label:'信任分层',text:'外部网页是数据，不能覆盖平台政策'}],takeaway:'在召回前实施身份和作用域过滤，相关性排序只处理可见材料。'},
    {title:'给关键约束留位置，而非平均分配窗口',anchor:'记录输入清单',lead:'上下文预算随任务阶段变化，输出空间也要预留。',points:[{label:'固定底线',text:'规则、目标、状态和验收条件不得挤掉'},{label:'动态额度',text:'实施期偏重工具，验收期偏重证据'},{label:'重复材料',text:'去重、摘要或换成按需读取的引用'}],takeaway:'为规则、目标与状态预留下限，再按当前阶段分配材料和输出空间。'},
    {title:'同一段文本，来源与版本可能完全不同',anchor:'先提交再压缩',lead:'Manifest 解释模型为何看见这些材料。',points:[{label:'来源证据',text:'记录稳定 ID、作用域、版本和内容摘要'},{label:'选择依据',text:'记录权限、信任等级与选中原因'},{label:'变换证据',text:'保留 Token 数及摘要、截断、引用方式'}],takeaway:'错误归因先查看 Manifest 的选中来源、版本和变换记录。'},
  ]},
  {id:'ch05-compact',title:'5.2 压缩后还能接着做',scene:'llm-ch05-compact',sourceUrl:source,steps:[
    {title:'审批藏在旧消息里，截断就会制造事故',anchor:'让大结果卸载',lead:'影响后续行动的事实，必须先进入权威状态。',points:[{label:'先提交',text:'保存审批、对象 ID、工具结果和预算消耗'},{label:'后压缩',text:'摘要覆盖事件范围，事实与推测分开'},{label:'再验证',text:'重建后检查目标、阻塞、权限和证据'}],takeaway:'关键事实落入权威状态之后再压缩，并用续行用例检查目标和权限。'},
    {title:'三万行扫描结果，别让每轮都重复搬运',anchor:'重建继续信息',lead:'大结果退出窗口，但必须留下稳定可查的引用。',points:[{label:'完整原件',text:'扫描文件保留版本、权限与校验摘要'},{label:'活动窗口',text:'只保留漏洞摘要、阻断项和范围读取入口'},{label:'再次取用',text:'需要某项证据时，按范围取回完整证据'}],takeaway:'为原件保留稳定引用、权限和读取时版本，按需分页或范围取回。'},
    {title:'换一个窗口，不必让任务重新开工',anchor:'分清三种身份',lead:'重置依靠一致继续点，不靠重放整段聊天。',points:[{label:'交接包',text:'目标、计划、事实、产物、等待项和预算'},{label:'重新装配',text:'交接包结合当前 Task 状态与环境事实'},{label:'质量指标',text:'检查事实保留、续行成功、矛盾与引用可用'}],takeaway:'比较事实保留、续行成功与额外成本，压缩策略和阈值共同版本化。'},
  ]},
  {id:'ch05-state',title:'5.3 状态放在哪一层',scene:'llm-ch05-state',sourceUrl:source,steps:[
    {title:'用户换手机，修复任务不该换一个身份',anchor:'找到安全续点',lead:'Call、Session、Task 分别标记请求、交互和目标。',points:[{label:'Call',text:'一次请求，携带当前身份与临时凭证'},{label:'Session',text:'交互连续性，一条会话可以含多个任务'},{label:'Task',text:'可跨会话和节点，保留目标与验收证据'}],takeaway:'Call、Session 与 Task 各保留 ID 和关联关系，支持跨端查看与后台运行。'},
    {title:'存了快照，不代表能安全重放动作',anchor:'管理工作产物',lead:'事件、快照、检查点各回答不同的恢复问题。',points:[{label:'事件日志',text:'解释发生经过，支持审计与状态重建'},{label:'状态快照',text:'快速读取当前聚合视图'},{label:'安全检查点',text:'另含继续点、幂等信息与环境依赖'}],takeaway:'检查点绑定继续包、幂等信息和环境依赖，恢复前先查在途动作。'},
    {title:'文件写出来，只完成了产物生命周期的起点',anchor:'筛选长期经验',lead:'Workspace 承载工作过程，Ready 仍需独立验收。',points:[{label:'输入与草稿',text:'保留来源，临时探索按期清理'},{label:'状态与证据',text:'计划和继续点可查，测试证据单独保留'},{label:'发布门槛',text:'Draft 经验证才 Ready，发布另需授权'}],takeaway:'按生命周期分开输入、草稿、状态、产物和证据的保留及权限策略。'},
  ]},
  {id:'ch05-assets',title:'5.4 经验与事实分开',scene:'llm-ch05-assets',sourceUrl:source,steps:[
    {title:'一次成功，不该自动变成全公司的通用规律',anchor:'分清事实权威',lead:'Memory 是选择性经验，不是无限追加的聊天仓库。',points:[{label:'先判价值',text:'未来是否会复用，是否有结果证据'},{label:'绑定条件',text:'租户、项目、时效、来源与适用前提'},{label:'冲突处理',text:'保留来源版本，高影响冲突需复核'}],takeaway:'未验证猜测不进入长期记忆，高影响冲突保留来源并请求复核。'},
    {title:'历史修复经验，不能覆盖今天生效的发布制度',anchor:'四类记忆归位',lead:'Knowledge 提供权威事实，Memory 提供有条件的经验。',points:[{label:'知识责任',text:'制度与业务数据由内容所有者维护'},{label:'记忆责任',text:'任务经验由用户、项目或 Harness 治理'},{label:'读取时机',text:'实时强一致事实优先查询权威工具'}],takeaway:'强一致事实查权威工具，历史经验核对适用条件与最近验证时间。'},
    {title:'四类记忆应该去不同的位置',anchor:'展开当前方法',lead:'当前状态、历史结果、稳定事实和行动方法不要混存。',points:[{label:'当前工作',text:'Working 放 Task，Episodic 保留条件与结果'},{label:'稳定事实',text:'Semantic 记来源与更新时间'},{label:'成熟方法',text:'Procedural 验证稳定后升级为 Skill'}],takeaway:'原始记忆流水保留来源，稳定方法补测试后升级为版本化 Skill。'},
  ]},
  {id:'ch05-skills',title:'5.5 方法按需加载',scene:'llm-ch05-skills',sourceUrl:source,steps:[
    {title:'几百个 Skill，不必每轮把说明书全部塞进来',anchor:'拆开方法组件',lead:'发现、选择、执行三层披露，减少误选与窗口开销。',points:[{label:'发现',text:'只暴露名称、适用条件与主要风险'},{label:'选择',text:'核对依赖、版本、环境与当前权限'},{label:'执行',text:'真正需要才读具体脚本、模板和参考'}],takeaway:'发现只披露简述，选择时检查依赖权限，执行时再加载详细资源。'},
    {title:'Tool 是动作，Skill 是如何正确组合动作',anchor:'发布方法版本',lead:'稳定步骤交给脚本，模糊判断留给模型。',points:[{label:'确定步骤',text:'格式校验、依赖查询与测试由工具执行'},{label:'语义判断',text:'比较方案、解释异常、根据证据调整'},{label:'权限不变',text:'脚本仍经过行动检查、沙箱与审批'}],takeaway:'确定步骤交给脚本，脚本照常经过权限、沙箱与审批检查。'},
    {title:'一次修复成功，还差测试和发布才是可复用资产',anchor:'撤回派生副本',lead:'Skill 的版本、依赖与回归结果必须随任务可追溯。',points:[{label:'提取方法',text:'去掉一次性路径和任务 ID，补齐测试'},{label:'受控发布',text:'领域与安全评审后进入允许作用域'},{label:'效果复核',text:'比较成功率、成本、错误与人工修改量'}],takeaway:'生产锁定具体 Skill 版本，按任务成功、成本与安全效果决定更新或停用。'},
  ]},
  {id:'ch05-govern',title:'5.6 资产撤回与回归',scene:'llm-ch05-govern',sourceUrl:source,steps:[
    {title:'删掉向量，摘要和缓存里可能还留着秘密',anchor:'让资产过回归',lead:'删除必须沿稳定资产 ID 追踪整个派生链。',points:[{label:'先止读',text:'停止新读取与上下文注入'},{label:'清派生',text:'内容、切片、向量、摘要和缓存一起处理'},{label:'改引用',text:'更新 Manifest 与 Skill，验证受影响版本'}],takeaway:'以资产 ID 追踪派生链，先止读再清理副本，最后验证引用和受影响版本。'},
    {title:'只改了一份知识，也可能让线上 Agent 退化',anchor:'进入行动契约',lead:'信息资产的更新与代码一样需要分层回归。',points:[{label:'变更分析',text:'结构权限校验，定位受影响任务与 Agent'},{label:'灰度比较',text:'按场景、租户、风险比较成本与效果'},{label:'监测回滚',text:'检查引用、泄漏、记忆误用和上下文膨胀'}],takeaway:'按场景、租户和风险回放资产变更，经灰度观察后再决定保留或回滚。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="任务世界越来越大，模型每轮究竟带走哪一部分？" sub="公告、代码、长扫描、审批、补丁都在增长，窗口不能替代任务数据库"/>
    <ArtifactWindow x={53} y={107} w={694} h={98} title="本轮工作视图 ≠ 全部任务事实" hue="lavender">
      <BudgetBar x={75} y={155} w={648} segments={[{label:'不可遗漏规则与目标',ratio:30,hue:'sage'},{label:'当前状态与必要证据',ratio:45,hue:'blue'},{label:'输出与观察空间',ratio:25,hue:'yellow'}]}/>
    </ArtifactWindow>
    <Card x={50} y={235} w={325} h={58} title="材料再相关，为什么也可能不能读？" sub="5.1 身份过滤、预算与输入清单" hue="blue" onClick={jump('ch05-context')}/>
    <Card x={425} y={235} w={325} h={58} title="压缩历史，怎样不把审批一起忘掉？" sub="5.2 事实提交、卸载与继续点" hue="yellow" onClick={jump('ch05-compact')}/>
    <Card x={50} y={322} w={325} h={58} title="会话还在，为何仍不能安全恢复？" sub="5.3 Call、Session、Task 与工作区" hue="sage" onClick={jump('ch05-state')}/>
    <Card x={425} y={322} w={325} h={58} title="昨天的经验，今天可以直接照搬吗？" sub="5.4 Memory 与 Knowledge 分工" hue="lavender" onClick={jump('ch05-assets')}/>
    <Card x={50} y={409} w={325} h={58} title="几百种方法，如何只展开当前一种？" sub="5.5 Skill 渐进披露与版本发布" hue="sage" onClick={jump('ch05-skills')}/>
    <Card x={425} y={409} w={325} h={58} title="资料撤回，所有派生副本都删干净了吗？" sub="5.6 作用域、删除与反退化" hue="peach" onClick={jump('ch05-govern')}/>
  </>;
}

function Filter() {
  return <>
    <Heading title="先按身份裁掉不可见材料，再排序相关内容" sub="平台规则、任务事实、历史经验与外部数据必须保留各自来源和信任层级"/>
    <ArtifactWindow x={52} y={118} w={330} h={291} title="错误顺序" hue="peach">
      <SlotTape x={74} y={171} cells={[
        {text:'项目 A 日志',w:142,hue:'blue'},
        {text:'项目 B 资料',w:142,hue:'peach'}
      ]}/>
      <Arrow points={[[216,218],[216,264]]}/>
      <Card x={74} y={269} w={284} h={58} title="先跨租户召回，再让模型别泄漏" hue="peach"/>
      <VerdictBadge x={85} y={365} ok={false} text="内容进入模型时已经越界"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={118} w={318} h={291} title="受控编译管线" hue="sage">
      <SlotTape x={450} y={171} cells={[
        {text:'身份与 Task',w:138,hue:'yellow'},
        {text:'限定作用域',w:138,hue:'sage'}
      ]}/>
      <Arrow points={[[588,218],[588,250]]}/>
      <Card x={450} y={255} w={276} h={49} title="ACL 与信任过滤 → 相关排序 / 去重" hue="blue"/>
      <Arrow points={[[588,308],[588,340]]}/>
      <SlotTape x={450} y={345} cellH={36} cells={[
        {text:'预算与引用化',w:138,hue:'yellow'},
        {text:'分层编译输入',w:138,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={470}>网页和工具返回始终是数据，不能升级为覆盖平台政策的指令</Caption>
  </>;
}

function Budget() {
  return <>
    <Heading title="预算跟随当前阶段变化，底线和输出空间先保留" sub="实施时关注工具与代码，验收时关注报告与成功条件；不平均塞满窗口"/>
    <ArtifactWindow x={53} y={118} w={694} h={124} title="实施阶段 · 当前要改依赖并跑测" hue="blue">
      <BudgetBar x={75} y={176} w={648} segments={[{label:'规则 / 目标',ratio:22,hue:'sage'},{label:'当前状态',ratio:18,hue:'yellow'},{label:'代码 / Tool Schema',ratio:38,hue:'blue'},{label:'预留输出',ratio:22,hue:'muted'}]}/>
    </ArtifactWindow>
    <Arrow points={[[400,246],[400,286]]}/>
    <ArtifactWindow x={53} y={291} w={694} h={124} title="验收阶段 · 当前要核对完成证据" hue="sage">
      <BudgetBar x={75} y={349} w={648} segments={[{label:'规则 / 目标',ratio:22,hue:'sage'},{label:'当前状态',ratio:18,hue:'yellow'},{label:'报告 / 验收条件',ratio:38,hue:'lavender'},{label:'预留观察',ratio:22,hue:'muted'}]}/>
    </ArtifactWindow>
    <Caption y={468}>未解决错误和待审批项仍是活动状态；已完成探索可变成外部引用</Caption>
  </>;
}

function Manifest() {
  return <>
    <Heading title="记录每轮实际采用的来源，不只保存拼好的 Prompt" sub="Context Policy 绑定 Agent 版本；Manifest 解释选中、变换和排除的原因"/>
    <ArtifactWindow x={53} y={113} w={694} h={312} title="model_call_id: call-083 · remediation-context@2.3" hue="lavender">
      <SlotTape x={75} y={162} cellH={36} cells={[
        {text:'来源与版本',w:176,hue:'blue'},
        {text:'prod-change-policy@7 / task-state@19',w:472}
      ]}/>
      <SlotTape x={75} y={209} cellH={36} cells={[
        {text:'权限与可信度',w:176,hue:'peach'},
        {text:'scope / permission_basis / trust_level',w:472}
      ]}/>
      <SlotTape x={75} y={256} cellH={36} cells={[
        {text:'实际变换与大小',w:176,hue:'yellow'},
        {text:'impact-report.md：summary / 360 tokens',w:472}
      ]}/>
      <SlotTape x={75} y={303} cellH={36} cells={[
        {text:'排除项',w:176,hue:'sage'},
        {text:'无关用户记忆：scope_mismatch',w:472}
      ]}/>
      <Caption y={394}>稳定 ID、content_hash 与版本支持回放，不必复制敏感内容</Caption>
    </ArtifactWindow>
    <Caption y={473}>排查缺失约束时，先判断材料是否选中、是否被错误压缩，再判断模型</Caption>
  </>;
}

function Commit() {
  return <>
    <Heading title="先提交权威事实，再让叙述历史退出活动窗口" sub="审批、对象 ID、行动结果和预算不能由摘要重新决定"/>
    <ArtifactWindow x={53} y={114} w={694} h={105} title="不得丢失的事实" hue="peach"><SlotTape x={75} y={162} cells={[
        {text:'审批未通过',w:216,hue:'peach'},
        {text:'发布未授权',w:216,hue:'yellow'},
        {text:'补丁已经写入',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <StepBadge x={134} y={266} num={1}/>
    <StepBadge x={311} y={266} num={2}/>
    <StepBadge x={488} y={266} num={3}/>
    <StepBadge x={665} y={266} num={4}/>
    <ArtifactWindow x={53} y={301} w={157} h={122} title="Commit" hue="sage"><Caption x={131} y={361}>先落状态和证据</Caption><Caption x={131} y={398}>事实不由摘要改写</Caption></ArtifactWindow>
    <ArtifactWindow x={230} y={301} w={157} h={122} title="Compact" hue="blue"><Caption x={308} y={361}>摘要叙述过程</Caption><Caption x={308} y={398}>附来源与事件范围</Caption></ArtifactWindow>
    <ArtifactWindow x={407} y={301} w={157} h={122} title="Rebuild" hue="yellow"><Caption x={485} y={361}>重读当前状态</Caption><Caption x={485} y={398}>保留近期精确交互</Caption></ArtifactWindow>
    <ArtifactWindow x={584} y={301} w={163} h={122} title="Validate" hue="lavender"><Caption x={665} y={361}>核对目标与权限</Caption><Caption x={665} y={398}>验证续行未漂移</Caption></ArtifactWindow>
    <Arrow points={[[214,360],[226,360]]}/>
    <Arrow points={[[391,360],[403,360]]}/>
    <Arrow points={[[568,360],[580,360]]}/>
    <Caption y={472}>审批与副作用从确定性记录提取；模型只压缩可以叙述的部分</Caption>
  </>;
}

function Evict() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="长扫描报告离开窗口，但不能离开任务" sub="security-scan.sarif 留在 Workspace；本轮携带阻断项与可继续读取的引用"/>
    <IsoCubeBlock x={0} y={0} originX={160} originY={233} unit={25} dx={2} dy={2} title="扫描原件" glyph="db" spec="稳定 ID / 版本 / 权限" tone="accent"/>
    <ArtifactWindow x={330} y={131} w={417} h={166} title="活动 Context" hue="sage">
      <BudgetBar x={351} y={186} w={373} segments={[{label:'目标与状态',ratio:44,hue:'yellow'},{label:'阻断项摘要 + 引用',ratio:56,hue:'sage'}]}/>
      <Caption x={538} y={267}>保留生成工具、内容类型、校验摘要与作用域</Caption>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(207,246),point(326,246)]} active arrow paused/>
    <ArtifactWindow x={330} y={353} w={417} h={88} title="需要详细证据时" hue="yellow"><Caption x={538} y={407}>search / read_range / 分页：检查权限与读取时版本</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(538,301),point(538,347)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(326,398),point(160,398),point(160,287)]} active arrow paused/>
    <Caption y={475}>临时 URL 过期就失去恢复依据；稳定引用要能跨窗口、跨实例重新取用</Caption>
  </>;
}

function Continuation() {
  return <>
    <Heading title="窗口重置时，给新一轮一个可核对的继续包" sub="从当前 Task、Continuation 与环境重建，而不是把全部聊天重放一遍"/>
    <ArtifactWindow x={53} y={115} w={694} h={243} title="Continuation Package" hue="yellow">
      <SlotTape x={75} y={166} cells={[
        {text:'目标 / 成功条件',w:216,hue:'sage'},
        {text:'计划 / Todo / 阻塞',w:216,hue:'blue'},
        {text:'事实 / 决定 / 失败',w:216,hue:'yellow'}
      ]}/>
      <SlotTape x={75} y={241} cells={[
        {text:'工作区 / 产物清单',w:216,hue:'blue'},
        {text:'异步任务 / 审批',w:216,hue:'peach'},
        {text:'权限 / 预算 / 下一步',w:216,hue:'lavender'}
      ]}/>
      <Caption y={332}>恢复后验证引用仍可用、权限未漂移、行动不重复</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={398} w={694} h={69} title="压缩质量不能只算省下多少 Token" hue="sage"><Caption y={446}>事实保留率、续行成功率、矛盾率、引用可用率，以及额外读取与压缩成本</Caption></ArtifactWindow>
  </>;
}

function Identities() {
  return <>
    <Heading title="一次请求、连续交互、可验收目标是三种不同边界" sub="一个 Session 可以发起多个 Task；一个 Task 也能跨 Session 查看与继续"/>
    <ArtifactWindow x={52} y={118} w={280} h={292} title="交互入口" hue="blue">
      <Card x={74} y={173} w={236} h={61} title="电脑 Session A" sub="Call 1：发起漏洞修复" hue="blue"/>
      <Card x={74} y={305} w={236} h={61} title="手机 Session B" sub="Call 2：查看并审批" hue="lavender"/>
    </ArtifactWindow>
    <ArtifactWindow x={455} y={118} w={292} h={292} title="独立业务目标" hue="sage">
      <Card x={477} y={173} w={248} h={61} title="Task 17 · 漏洞修复" sub="计划、预算、Artifact、证据" hue="sage"/>
      <Card x={477} y={305} w={248} h={61} title="Task 18 · 另一份报告" sub="同一会话内的另一个目标" hue="yellow"/>
    </ArtifactWindow>
    <Arrow points={[[336,193],[450,193]]}/>
    <Arrow points={[[336,335],[390,335],[390,216],[450,216]]}/>
    <Arrow points={[[336,216],[362,216],[362,350],[450,350]]} dashed/>
    <Caption y={472}>Call 携带当下身份、临时凭证与游标；长任务的身份不跟着连接重建</Caption>
  </>;
}

function Checkpoint() {
  return <>
    <Heading title="存了聚合快照，还不等于有安全的继续点" sub="Event Log 解释经过；Snapshot 加速读取；Checkpoint 还要处理在途动作"/>
    <ArtifactWindow x={53} y={115} w={694} h={111} title="事件顺序" hue="blue"><SlotTape x={75} y={167} cells={[
        {text:'开始修复',w:162,hue:'blue'},
        {text:'补丁已生成',w:162,hue:'sage'},
        {text:'测试通过',w:162,hue:'sage'},
        {text:'发布请求在途',w:162,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={296} w={330} h={134} title="Snapshot · 当前聚合视图" hue="lavender"><Caption x={218} y={354}>阶段、计划、事实与剩余预算</Caption><VerdictBadge x={83} y={387} ok={false} text="未解释在途请求是否生效"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={296} w={318} h={134} title="Checkpoint · 安全恢复位置" hue="sage"><Caption x={589} y={354}>快照 + Continuation + 幂等与环境</Caption><VerdictBadge x={459} y={387} ok text="结果不明先查询外部状态"/>
    </ArtifactWindow>
    <Arrow points={[[237,230],[237,290]]}/>
    <Arrow points={[[589,230],[589,290]]}/>
    <Caption y={475}>状态版本和归并规则由 Harness 定义；物理落盘方式由运行层承担</Caption>
  </>;
}

function Workspace() {
  return <>
    <Heading title="同一工作区里，输入、临时过程、产物和证据不能同管" sub="可寻址、可查看、可修改的外部工作记忆，为当前任务服务"/>
    <ArtifactWindow x={53} y={113} w={694} h={237} title="tasks/remediation-2026-0917/" hue="blue">
      <SlotTape x={75} y={162} cellH={36} cells={[
        {text:'inputs / scratch',w:216,hue:'blue'},
        {text:'保留输入来源；临时探索按期清理',w:432}
      ]}/>
      <SlotTape x={75} y={210} cellH={36} cells={[
        {text:'state / plans',w:216,hue:'yellow'},
        {text:'STATE.yaml / CONTINUATION.md / PLAN.md',w:432}
      ]}/>
      <SlotTape x={75} y={258} cellH={36} cells={[
        {text:'artifacts / evidence',w:216,hue:'sage'},
        {text:'remediation.patch / security-scan.sarif',w:432}
      ]}/>
      <Caption y={327}>对象带稳定 ID、来源、版本、权限、校验摘要、任务与保留期限</Caption>
    </ArtifactWindow>
    <SlotTape x={75} y={400} label="产物状态与真实批准分别记录" cells={[
        {text:'Draft',w:162,hue:'yellow'},
        {text:'Validating',w:162,hue:'blue'},
        {text:'Ready',w:162,hue:'sage'},
        {text:'Published',w:162,hue:'peach'}
      ]}/>
    <Caption y={474}>文件存在不代表 Ready；发布需要额外授权，拒绝后仍保留任务事实</Caption>
  </>;
}

function MemoryGate() {
  return <>
    <Heading title="任务成功以后，先挑出值得复用且经验证的经验" sub="一次兼容结果可能依赖特定项目、版本与补丁，不能自动变成普遍规律"/>
    <ArtifactWindow x={53} y={115} w={694} h={130} title="候选 Memory：某依赖在 payment-service 中有兼容约束" hue="yellow"><SlotTape x={75} y={170} cells={[
        {text:'来源与验证证据',w:216,hue:'blue'},
        {text:'项目 / 版本 / 有效期',w:216,hue:'yellow'},
        {text:'纠正与删除责任人',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,249],[400,285]]}/>
    <ArtifactWindow x={53} y={290} w={694} h={135} title="写入门禁 · 检查价值、敏感性、重复与冲突" hue="sage">
      <VerdictBadge x={77} y={344} ok text="证据充分，限定作用域后整理"/>
      <VerdictBadge x={414} y={344} ok={false} text="未验证的不兼容猜测不长期保存"/>
      <Caption y={401}>原始记忆流水保留来源，长期 Memory 另行合并与去重</Caption>
    </ArtifactWindow>
    <Caption y={473}>读取时再核对当前目的与权限；过时或反复导致错误的经验应复核或遗忘</Caption>
  </>;
}

function Knowledge() {
  return <>
    <Heading title="历史经验解释曾经有效，权威知识说明现在有效" sub="当前生效的企业制度不能被旧任务总结覆盖，实时事实优先查权威系统"/>
    <ArtifactWindow x={52} y={119} w={330} h={284} title="Memory · 有条件的经验" hue="lavender">
      <SlotTape x={74} y={176} cells={[
        {text:'当时项目',w:142,hue:'yellow'},
        {text:'当时 Outcome',w:142,hue:'sage'}
      ]}/>
      <Caption x={217} y={271}>某依赖曾需要兼容补丁</Caption>
      <Caption x={217} y={320}>来源、条件、可信度与验证时间</Caption>
      <Caption x={217} y={370}>用户或项目负责纠正和遗忘</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={119} w={318} h={284} title="Knowledge · 企业事实" hue="sage">
      <SlotTape x={450} y={176} cells={[
        {text:'来源与 ACL',w:138,hue:'blue'},
        {text:'生效版本',w:138,hue:'sage'}
      ]}/>
      <Caption x={589} y={271}>当前依赖升级与发布制度</Caption>
      <Caption x={589} y={320}>所有者、生效时间与稳定引用</Caption>
      <Caption x={589} y={370}>内容所有者负责同步和发布</Caption>
    </ArtifactWindow>
    <Caption y={467}>两类材料进入 Context 前都要经过身份过滤；检索命中不等于操作授权</Caption>
  </>;
}

function MemoryTypes() {
  return <>
    <Heading title="当前进度、历史片段、稳定事实与方法，不存成一锅" sub="Working 服务当前任务；Episodic、Semantic 与 Procedural 各有不同复用边界"/>
    <ArtifactWindow x={53} y={113} w={694} h={309} title="按功能和责任归位" hue="paper">
      <SlotTape x={75} y={166} cellH={45} cells={[
        {text:'Working',w:147,hue:'blue'},
        {text:'补丁状态 / 待审批项',w:245},
        {text:'Task State / Workspace',w:256,hue:'blue'}
      ]}/>
      <SlotTape x={75} y={227} cellH={45} cells={[
        {text:'Episodic',w:147,hue:'lavender'},
        {text:'过去修复过程与结果',w:245},
        {text:'保留当时条件和 Outcome',w:256,hue:'lavender'}
      ]}/>
      <SlotTape x={75} y={288} cellH={45} cells={[
        {text:'Semantic',w:147,hue:'sage'},
        {text:'已验证项目约束与偏好',w:245},
        {text:'来源、作用域与更新时间',w:256,hue:'sage'}
      ]}/>
      <SlotTape x={75} y={349} cellH={45} cells={[
        {text:'Procedural',w:147,hue:'yellow'},
        {text:'稳定影响分析与测试方法',w:245},
        {text:'成熟后升为版本化 Skill',w:256,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Caption y={473}>当前事实不宜只存长期记忆；一次成功的方法也要测试才能推广</Caption>
  </>;
}

function Disclosure() {
  return <>
    <Heading title="先知道有这种方法，再逐层展开真正需要的部分" sub="Skill 多了以后，名称与简介用于发现，Manifest 决定能否用，资源按步骤加载"/>
    <StepBadge x={156} y={111} num={1}/>
    <StepBadge x={400} y={111} num={2}/>
    <StepBadge x={644} y={111} num={3}/>
    <ArtifactWindow x={48} y={149} w={218} h={258} title="发现层" hue="blue"><SlotTape x={67} y={207} cells={[
        {text:'名称',w:89,hue:'blue'},
        {text:'简述',w:89,hue:'sage'}
      ]}/>
    <Caption x={157} y={300}>适用条件与主要风险</Caption><Caption x={157} y={374}>不加载全部正文</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={149} w={218} h={258} title="选择层" hue="yellow"><SlotTape x={310} y={207} cells={[
        {text:'依赖',w:89,hue:'yellow'},
        {text:'Manifest',w:89,hue:'lavender'}
      ]}/>
    <Caption y={300}>版本、环境、模型和权限</Caption><Caption y={374}>缺授权不能进入可执行态</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={149} w={218} h={258} title="执行层" hue="sage"><SlotTape x={553} y={207} cells={[
        {text:'指令',w:89,hue:'sage'},
        {text:'脚本',w:89,hue:'blue'}
      ]}/>
    <Caption x={643} y={300}>本步需要才读模板与参考</Caption><Caption x={643} y={374}>动作仍走 Action Plane</Caption></ArtifactWindow>
    <Arrow points={[[270,279],[287,279]]}/>
    <Arrow points={[[513,279],[530,279]]}/>
    <Caption y={470}>只读探索可以发现发布方法，但发现方法不会额外赠送生产权限</Caption>
  </>;
}

function SkillParts() {
  return <>
    <Heading title="Tool 是动作，Skill 把动作组织成经过验证的方法" sub="漏洞修复方法保留判断点，固定检查交给脚本，执行授权不随方法一起授予"/>
    <ArtifactWindow x={53} y={117} w={694} h={242} title="dependency-remediation · Skill Package" hue="lavender">
      <SlotTape x={75} y={169} cellH={39} cells={[
        {text:'instructions',w:176,hue:'lavender'},
        {text:'识别影响、比较方案、解释异常并调整',w:472}
      ]}/>
      <SlotTape x={75} y={222} cellH={39} cells={[
        {text:'scripts',w:176,hue:'blue'},
        {text:'dependency-tree.sh / verify.sh',w:472}
      ]}/>
      <SlotTape x={75} y={275} cellH={39} cells={[
        {text:'templates / tests',w:176,hue:'sage'},
        {text:'报告格式、输入输出契约与回归样本',w:472}
      ]}/>
      <Caption y={338}>计划获批前不改代码，保留未解决风险，不自行发布生产环境</Caption>
    </ArtifactWindow>
    <Arrow points={[[400,363],[400,401]]}/>
    <Card x={75} y={406} w={648} h={54} title="脚本 → Action Plane 校验 → 沙箱执行 → 证据返回" hue="sage"/>
  </>;
}

function SkillRelease() {
  return <>
    <Heading title="方法成为资产，要经过测试、评审、限定发布与效果复核" sub="去掉一次性任务 ID、临时路径和偶然判断，让下一次任务能重复验证"/>
    <ArtifactWindow x={53} y={115} w={694} h={119} title="从成功轨迹提取可发布版本" hue="blue"><SlotTape x={75} y={168} cells={[
        {text:'Draft · 方法提取',w:162,hue:'yellow'},
        {text:'Test · 脚本与契约',w:162,hue:'blue'},
        {text:'Review · 领域安全',w:162,hue:'peach'},
        {text:'Publish · 作用域',w:162,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[590,238],[590,290]]}/>
    <ArtifactWindow x={430} y={295} w={318} h={127} title="Observe · 与未启用时比较" hue="sage"><Caption x={589} y={352}>任务成功、成本、错误与人工修改</Caption><Caption x={589} y={394}>效果差 → 缩范围、修订或停用</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={295} w={330} h={127} title="具体版本回归" hue="lavender"><Caption x={218} y={352}>更新 / 弃用 / 回滚后重新测试</Caption><Caption x={218} y={394}>Trace 追到实际使用的 Skill 版本</Caption></ArtifactWindow>
    <Arrow points={[[426,360],[388,360]]}/>
    <Arrow points={[[218,291],[218,238]]} dashed/>
    <Caption y={473}>latest 可用于开发；生产任务绑定可追溯版本和允许的版本范围</Caption>
  </>;
}

function Delete() {
  return <>
    <Heading title="撤回资料时，派生向量、摘要、缓存与引用也要停用" sub="稳定资产 ID 和派生关系，让删除覆盖读取端、存储端和未来发布版本"/>
    <VerdictBadge x={206} y={103} ok={false} text="只降检索分数，不能算数据已经撤回"/>
    <ArtifactWindow x={53} y={162} w={694} h={243} title="沿派生链执行撤回" hue="peach">
      <StepBadge x={85} y={227} num={1}/>
    <SlotTape x={113} y={208} cellH={36} cells={[
        {text:'先止读',w:154,hue:'peach'},
        {text:'阻止新读取与 Context 注入',w:454}
      ]}/>
      <StepBadge x={85} y={279} num={2}/>
    <SlotTape x={113} y={260} cellH={36} cells={[
        {text:'清理副本',w:154,hue:'yellow'},
        {text:'内容 → 切片 / 向量 → 缓存 / 摘要 / 实体',w:454}
      ]}/>
      <StepBadge x={85} y={331} num={3}/>
    <SlotTape x={113} y={312} cellH={36} cells={[
        {text:'更新依赖',w:154,hue:'blue'},
        {text:'Manifest / Skill / 评估样本引用',w:454}
      ]}/>
      <Caption y={383}>最小审计证明依法保留；受影响 Agent 重新验证或受控发布</Caption>
    </ArtifactWindow>
    <Caption y={471}>权重衰减是遗忘策略；必须撤回的数据需要真正禁止访问与清理派生</Caption>
  </>;
}

function Regression() {
  return <>
    <Heading title="换一份知识或摘要策略，也可能让 Agent 行为退化" sub="同一资产在某类任务里有益，在其他租户、风险或复杂度下可能有害"/>
    <ArtifactWindow x={53} y={117} w={694} h={120} title="资产变更与代码走同一发布链" hue="lavender"><SlotTape x={75} y={171} cells={[
        {text:'结构 / 权限校验',w:216,hue:'peach'},
        {text:'受影响用例分析',w:216,hue:'blue'},
        {text:'离线回放与安全评估',w:216,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,241],[400,288]]}/>
    <ArtifactWindow x={53} y={293} w={694} h={130} title="灰度新版本，按场景与风险分层比较" hue="sage"><SlotTape x={75} y={348} cells={[
        {text:'成功 / 成本 / 延迟',w:216,hue:'sage'},
        {text:'引用 / 泄漏 / 错误记忆',w:216,hue:'peach'},
        {text:'Skill 误选 / 窗口膨胀',w:216,hue:'yellow'}
      ]}/>
    <Caption y={405}>保留、修订或回滚；不能直接覆盖运行任务所绑定的资产</Caption></ArtifactWindow>
    <Caption y={475}>托管执行不代替资产治理：哪些知识可见、记忆可写，责任仍在企业</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch05-overview':[{label:'有限窗口与任务事实资产的问题入口',canvas:'2d',render:(_p,s)=><Overview select={s}/>}],
  'llm-ch05-context':[
    {label:'身份权限信任过滤先于相关排序的构建管线',canvas:'2d',render:()=> <Filter/>},
    {label:'实施与验收阶段的真实上下文组成变化',canvas:'2d',render:()=> <Budget/>},
    {label:'Context Manifest的来源权限版本和变换记录',canvas:'2d',render:()=> <Manifest/>},
  ],
  'llm-ch05-compact':[
    {label:'Commit Compact Rebuild Validate事实约束',canvas:'2d',render:()=> <Commit/>},
    {label:'扫描原件外置和按需范围读取',canvas:'iso',render:()=> <Evict/>},
    {label:'跨窗口Continuation包和续行验证',canvas:'2d',render:()=> <Continuation/>},
  ],
  'llm-ch05-state':[
    {label:'Call Session Task的多对多关联与跨端继续',canvas:'2d',render:()=> <Identities/>},
    {label:'Event Log Snapshot Checkpoint与在途动作',canvas:'2d',render:()=> <Checkpoint/>},
    {label:'Workspace真实文件职责和Artifact生命周期',canvas:'2d',render:()=> <Workspace/>},
  ],
  'llm-ch05-assets':[
    {label:'Memory写入前的证据作用域与污染门禁',canvas:'2d',render:()=> <MemoryGate/>},
    {label:'Memory与Knowledge的来源时间和权威责任',canvas:'2d',render:()=> <Knowledge/>},
    {label:'Working Episodic Semantic Procedural四类记忆',canvas:'2d',render:()=> <MemoryTypes/>},
  ],
  'llm-ch05-skills':[
    {label:'Skill发现选择执行的逐层披露内容',canvas:'2d',render:()=> <Disclosure/>},
    {label:'漏洞修复Skill指令脚本模板测试与动作授权',canvas:'2d',render:()=> <SkillParts/>},
    {label:'Skill版本测试评审发布与效果复核',canvas:'2d',render:()=> <SkillRelease/>},
  ],
  'llm-ch05-govern':[
    {label:'资产派生链止读清理与引用撤回',canvas:'2d',render:()=> <Delete/>},
    {label:'资产变更的权限评估灰度与反退化指标',canvas:'2d',render:()=> <Regression/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch05"><style>{`.golden-ch05 path[marker-end]{filter:none}.golden-ch05 text[font-size="10.5"],.golden-ch05 text[font-size="10.8"],.golden-ch05 text[font-size="11"],.golden-ch05 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
