import type {Lesson} from '../../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,VerdictBadge,type IllustrationPages,type SelectLesson} from '../../shared';
const base='https://aliyun.github.io/ai-agent-handbook/cases/jev/';
export const sourceUrls:string[]=[base,base+'deep-dive.html',base+'harness-decisions.html',base+'agentcore-ticket-triage.html'];
export const lessons:Lesson[]=[
  {id:'ch29-jev-index',title:'决策专题导读',scene:'llm-ch29-jev-index',sourceUrl:sourceUrls[0],isOverview:true,steps:[
    {title:'把“小而快的判断”从长篇生成中拆出来',anchor:'判断地图',lead:'决策模型给结构化判断，代码和Harness决定如何采用。',points:[{label:'输出',text:'分类、评分和是否判断适合程序分支'},{label:'控制',text:'候选、阈值、权限、执行和验收仍由系统负责'},{label:'来源',text:'将小而快的结构化判断从长生成链路中拆出'}],takeaway:'类型正确不保证判断正确，概率与置信度也不是成功收据。'},
    {title:'从原子判断到完整业务，哪里需要哪种证据？',anchor:'决策类型',lead:'模型机制、接入、路由与评测分别验证，不相互替代。',points:[{label:'起步',text:'理解类型化输入与概率含义，先接一个明确用途'},{label:'应用',text:'工单、模型路由和运维各用自身业务样本验证'},{label:'验收',text:'阈值、概率校准、回退与完整任务效果分开核对'}],takeaway:'示意数据、小规模演示与完整实验的证据强度须严格区分。'},
  ]},
  {id:'ch29-jev-primitives',title:'决策类型与概率',scene:'llm-ch29-jev-primitives',sourceUrl:sourceUrls[1],steps:[
    {title:'共享state，独立问题，返回预定义答案空间内的判断',anchor:'概率边界',lead:'Choice选项、Score等级、Noul命题对应不同语义。',points:[{label:'输入',text:'state提供必要材料，问题ID关联标准和答案'},{label:'三类型',text:'单选给分布，分档给分数，是非给成立概率'},{label:'组合',text:'多题可一次请求，代码按各题含义组合'}],takeaway:'明确规则与日期计算交给代码；不要把算术多跳推理塞给分类器。'},
    {title:'置信度高，是分布集中，不是“这题正确率就是这么高”',anchor:'接入内核',lead:'校准谈大量预测与实际频率，单次仍可能选错。',points:[{label:'概率',text:'反映候选结果倾向，目标业务需检查实际频率'},{label:'置信度',text:'Choice和Score概括分布集中度，不直接表示本题正确率'},{label:'结构',text:'选项内仍可能误判，不同原语问同题也可能不一致'}],takeaway:'RLCD具体架构与训练细节未完整公开，速度宣传不作为通用收益。'},
  ]},
  {id:'ch29-jev-harness',title:'Harness决策接线',scene:'llm-ch29-jev-harness',sourceUrl:sourceUrls[2],steps:[
    {title:'工具适用、调用放行、操作成功，是三个检查点',anchor:'信息与修订',lead:'工具筛选只改变候选目录，不改变权限和业务事实。',points:[{label:'筛选',text:'逐工具可多选，不确定或服务失败回退原目录'},{label:'防护',text:'具体调用执行前检查，强制模式失败拒绝保护动作'},{label:'事实',text:'原权限参数幂等仍校验，成功还需业务系统收据'}],takeaway:'路由先排不合格候选，阶段显式切换；语义通过不能当授权。'},
    {title:'压缩先归档，检索先ACL，修订只改文字不重放工具',anchor:'模式与故障',lead:'语义判断嵌入各位置，但每处保留原有安全与状态契约。',points:[{label:'信息',text:'不确定材料保留，归档失败不压缩，恢复不重执行'},{label:'证据',text:'先过滤权限，保留可纠正错误前提的事实'},{label:'输出',text:'最终稿有限次纯文本修订，不带工具，不重跑业务'}],takeaway:'监督与轨迹评估只观察建议，不能自行停止任务或提交完成。'},
    {title:'影子模式先收样本，各用途失败时的回退方向不同',anchor:'工单落地',lead:'通过、失败、证据不足与调用故障不能混成一个低分。',points:[{label:'状态',text:'区分明确不通过、证据不足与接口故障'},{label:'模式',text:'默认关闭，SHADOW记录建议，ENFORCE按用途采用'},{label:'预算',text:'单次超时不等于总预算，重试退避也计算入判断耗时'}],takeaway:'代码评审监督和在线轨迹评估仅OFF/SHADOW，离线脚本不证明模型效果。'},
  ]},
  {id:'ch29-jev-ticket',title:'工单分诊与部署',scene:'llm-ch29-jev-ticket',sourceUrl:sourceUrls[3],steps:[
    {title:'分诊只定类别和优先级，诊断报告仍要查询业务依据',anchor:'包与交付',lead:'决策模型分类，生成模型结合工单和手册给复核建议。',points:[{label:'分类',text:'按影响范围和企业标准决定类别优先级，校验枚举'},{label:'资料',text:'工单查询与手册检索补事实和操作依据'},{label:'边界',text:'演示数据实际调用不等于生产根因确诊或修复完成'}],takeaway:'所有用户登录失败与发票补开分别处理，类别不是根因结论。'},
    {title:'代码包发布应用，Team再接任务归属与报告审核',anchor:'路由实践',lead:'平台就绪、服务调用与团队成果验收是不同证据层。',points:[{label:'打包',text:'应用运行依赖随JAR入ZIP，平台按启动配置运行'},{label:'更新',text:'OSS包覆盖不改运行快照，需显式更新Agent'},{label:'协作',text:'可信任务上下文传给Worker，Leader审核后用户验收'}],takeaway:'普通与流式调用都要验证，Team 高代码协作通常先按白名单受控开放。'},
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="模型长篇解释之前，很多环节只需要一个可消费的判断" sub="将高频分类、评分与路由判断从长篇生成中解耦出来"/>
    <Card x={55} y={120} w={220} h={70} title="生成模型" sub="写内容、提出动作、复杂推导" hue="lavender"/>
    <Card x={525} y={120} w={220} h={70} title="决策模型" sub="选项、分档、命题概率" hue="blue"/>
    <Arrow points={[[275,155],[525,155]]} label="按问题选择适合职责"/>
    <Card x={55} y={285} w={320} h={70} title="它返回的概率到底表示什么？" sub="类型、原子问题与校准边界" hue="yellow" onClick={jump('ch29-jev-primitives')}/>
    <Card x={425} y={285} w={320} h={70} title="接入以后会直接执行或改业务吗？" sub="Harness内核各挂点与回退方向" hue="sage" onClick={jump('ch29-jev-harness')}/>
    <Card x={205} y={415} w={390} h={65} title="结构化判断怎样成为可部署的工单服务？" sub="分诊、依据、代码包与任务交付" hue="peach" onClick={jump('ch29-jev-ticket')}/>
  </>;
}

function TopicEvidence({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="同样叫“判断有效”，证据可能只在不同层成立" sub="从接口能解析，到完整任务有收益，中间还要走过路由与采用策略"/>
    <DiagramZone x={45} y={115} w={710} h={119} title="机制与真实采用之间" hue="paper">
      <Tiny x={145} y={165} w={160} label="结构合法"/><Tiny x={400} y={165} w={190} label="目标判断准确且校准"/><Tiny x={655} y={165} w={160} label="完整业务有收益"/>
      <text x={400} y={217} textAnchor="middle" fontSize="12">每一层有自己的样本、判据、版本与失败策略，不能用前层替代后层</text>
    </DiagramZone>
    <Card x={55} y={306} w={320} h={64} title="当前难度与历史胜任度怎样分开？" sub="HiRoute阶段路由" hue="blue" onClick={jump('ch29-jev-hiroute')}/>
    <Card x={425} y={306} w={320} h={64} title="本地决策，是否等于历史永不上云？" sub="d3本地与云端小规模实测" hue="yellow" onClick={jump('ch29-jev-local')}/>
    <Card x={55} y={411} w={320} h={64} title="调阈值、概率校准与风险聚合怎样验证？" sub="自动化评测" hue="sage" onClick={jump('ch29-jev-evals')}/>
    <Card x={425} y={411} w={320} h={64} title="单题快准，为何整场故障诊断仍会退步？" sub="AgenticOps接入位置实测" hue="peach" onClick={jump('ch29-jev-ops')}/>
  </>;
}

function Primitives() {
  return <>
    <Heading title="state是被判断的材料，问题定义答案空间和采用含义" sub="问题ID是结果关联键；同一份材料可带多题，但业务聚合仍由代码负责"/>
    <Card x={205} y={108} w={390} h={62} title="共享state：原请求、记录、候选和必要事实" sub="只给当前问题真正需要的材料，保留字段含义和来源" hue="blue"/>
    <DiagramZone x={45} y={280} w={210} h={145} title="Choice · 多选一" hue="blue"><Card x={65} y={320} w={170} h={70} title="哪个处理团队？" sub="选项 + 各项概率 + 置信度" hue="blue"/></DiagramZone>
    <DiagramZone x={295} y={280} w={210} h={145} title="Score · 有序分档" hue="yellow"><Card x={315} y={320} w={170} h={70} title="严重程度哪一档？" sub="分数 + 等级概率 + 置信度" hue="yellow"/></DiagramZone>
    <DiagramZone x={545} y={280} w={210} h={145} title="Noul · 命题是否成立" hue="sage"><Card x={565} y={320} w={170} h={70} title="记录支持草稿吗？" sub="输出“是”的概率，方向需写清" hue="sage"/></DiagramZone>
    <Arrow points={[[335,170],[335,226],[35,226],[35,355],[65,355]]}/><Arrow points={[[400,170],[400,244],[280,244],[280,355],[315,355]]}/><Arrow points={[[465,170],[465,226],[765,226],[765,355],[735,355]]}/>
    <Caption y={476}>明确日期计算和权限事实先用代码检查，语义原子问题交模型，复杂推理保留其他路径</Caption>
  </>;
}

function Confidence() {
  return <>
    <Heading title="分布集中与实际正确，是两件要分别验证的事" sub="单次confidence不能按字面解释为这次判断正确的概率"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="一次选择的返回值" hue="blue">
      <Card x={65} y={155} w={290} h={65} title="选项概率与选中结果" sub="模型在已定义答案集合内的倾向" hue="blue"/>
      <Card x={65} y={311} w={290} h={65} title="置信度概括分布集中度" sub="高分仍可能是自信地选错" hue="yellow"/>
      <Arrow points={[[210,220],[210,311]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="大量预测的概率校准" hue="sage">
      <Card x={445} y={155} w={290} h={65} title="相近预测概率分组" sub="和真实观察频率对照，检查业务数据" hue="sage"/>
      <Card x={445} y={311} w={290} h={65} title="独立验证阈值与采用策略" sub="不同问题原语也要测一致性" hue="peach"/>
      <Arrow points={[[590,220],[590,311]]}/>
    </DiagramZone>
    <Caption y={476}>类型安全只限制可输出范围；RLCD未公开细节和厂商速度描述不等于项目收益承诺</Caption>
  </>;
}

function HarnessStages() {
  return <>
    <Heading title="查询和退款都适用，不表示现在就能退款" sub="AgentScope以JevClient和决策组件接入，不把决策模型冒充生成模型Provider"/>
    <Card x={55} y={120} w={190} h={72} title="推理前：筛工具" sub="可多选；不确定回原目录" hue="blue"/>
    <Card x={305} y={120} w={190} h={72} title="行动前：检查具体调用" sub="ENFORCE拒绝时不派发保护动作" hue="yellow"/>
    <Card x={555} y={120} w={190} h={72} title="执行后：业务收据" sub="订单是否实际退款，仍查真实系统" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={65} y={311} w={670} h={116} title="原有强制边界继续保留" hue="paper">
      <Tiny x={165} y={357} w={180} label="身份与权限"/><Tiny x={400} y={357} w={180} label="参数与幂等"/><Tiny x={635} y={357} w={180} label="目标状态与独立验收"/>
      <Caption y={409}>阶段路由先排容量配额不合格候选，阶段由应用显式切换，模型建议不直接调度团队</Caption>
    </DiagramZone>
    <Caption y={476}>工具候选筛选、执行放行、授权与成功四种语义分开记录</Caption>
  </>;
}

function InformationAndRevision() {
  return <>
    <Heading title="信息处理和输出修订，不能悄悄重放已经执行的业务动作" sub="将压缩归档、证据处理、记忆准入、草稿修订与持续监督分别装配"/>
    <DiagramZone x={45} y={115} w={710} h={141} title="进入模型之前" hue="paper">
      <Card x={65} y={151} w={200} h={70} title="压缩前必须归档" sub="不确定保留，失败不改当前历史" hue="blue"/>
      <Card x={300} y={151} w={200} h={70} title="检索先ACL" sub="保留能推翻用户前提的有用证据" hue="yellow"/>
      <Card x={535} y={151} w={200} h={70} title="记忆另做准入" sub="持久价值与冲突建议不自动写入" hue="lavender"/>
    </DiagramZone>
    <Card x={65} y={341} w={290} h={74} title="最终文本审核失败" sub="有限次纯文本修订，不携带工具" hue="peach"/>
    <Card x={445} y={341} w={290} h={74} title="修订审核通过才发布" sub="错误、不确定或耗尽不发未认可原稿" hue="sage"/>
    <Arrow points={[[355,378],[445,378]]}/>
    <Caption y={476}>恢复归档只读原消息不执行工具；监督、评估和代码评审不自行提交完成或批准合并</Caption>
  </>;
}

function ModesAndErrors() {
  return <>
    <Heading title="明确失败、证据不足、调用故障，不能全塞进“不通过”" sub="JevJudge返回结构化状态；SHADOW与ENFORCE按具体用途决定回退方向"/>
    <DiagramZone x={45} y={115} w={710} h={142} title="四种状态保留不同语义" hue="paper">
      <Card x={65} y={151} w={145} h={70} title="PASS" sub="满足判据" hue="sage"/>
      <Card x={240} y={151} w={145} h={70} title="FAIL" sub="明确不满足" hue="peach"/>
      <Card x={415} y={151} w={145} h={70} title="INCONCLUSIVE" sub="证据不足，待补充" hue="yellow"/>
      <Card x={590} y={151} w={145} h={70} title="ERROR" sub="接口失败，不是假命题" hue="blue"/>
    </DiagramZone>
    <Card x={65} y={340} w={200} h={76} title="筛选 / 路由故障" sub="保留原流程候选与模型" hue="blue"/>
    <Card x={300} y={340} w={200} h={76} title="受保护动作检查故障" sub="拒绝派发，不冒险执行" hue="peach"/>
    <Card x={535} y={340} w={200} h={76} title="发布前审核故障" sub="不发未经认可的草稿" hue="yellow"/>
    <Caption y={476}>默认OFF，影子先收样本；观察中保留跳过弃权错误，总判断预算包含重试和退避</Caption>
  </>;
}

function TicketTriage() {
  return <>
    <Heading title="登录全故障与补开发票，先分诊再找对应处理依据" sub="百炼decision-model-preview做结构化分类，qwen-plus结合业务工具生成建议"/>
    <Card x={55} y={120} w={190} h={70} title="工单文本与企业分级标准" sub="全部用户中断 / 无服务中断" hue="blue"/>
    <Card x={305} y={120} w={190} h={70} title="分类和优先级" sub="枚举校验后才进入后续处理" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70} title="查工单与手册" sub="lookup_ticket / lookup_runbook" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <Card x={205} y={335} w={390} h={78} title="有来源与待确认项的分诊报告" sub="P1登录故障查上游与变更；P3发票查账期主体和状态" hue="lavender"/>
    <Arrow points={[[650,190],[650,266],[400,266],[400,335]]}/>
    <Caption y={476}>调用真实接口，但工单和手册为演示数据；分诊类别不构成生产根因或授权修复</Caption>
  </>;
}

function TicketDelivery() {
  return <>
    <Heading title="服务就绪、真实调用、团队验收，逐层留证据" sub="Java应用与运行依赖打入app.jar并置于ZIP根目录，平台维护基础运行环境"/>
    <Card x={55} y={120} w={190} h={72} title="本地工程与代码包" sub="修改测试后重新构建发布" hue="blue"/>
    <Card x={305} y={120} w={190} h={72} title="AgentCore运行服务" sub="启动命令、端口、健康检查与日志" hue="yellow"/>
    <Card x={555} y={120} w={190} h={72} title="普通与流式调用" sub="核类别、优先级、工具与资料引用" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={65} y={307} w={670} h={124} title="Team按需扩展：任务身份和报告交付另行验证" hue="paper">
      <Tiny x={165} y={354} w={180} label="可信任务上下文 → Worker"/><Tiny x={400} y={354} w={180} label="报告文件 → Leader审核"/><Tiny x={635} y={354} w={180} label="最终报告 → 用户验收"/>
      <Caption y={411}>高代码协作采用白名单机制；上传新OSS包不改变运行快照，显式更新才读取新包</Caption>
    </DiagramZone>
    <text x="400" y="477" textAnchor="middle" fontSize="11.5" fill="#776981">工单实践：部署、调用、运行管理与协作接线</text>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch29-jev-index':[{label:'决策专题的独立定位与三个可点击机制入口',render:(_p,s)=><Index select={s}/>},{label:'判断接口业务采用和完整任务收益的不同证据层',render:(_p,s)=><TopicEvidence select={s}/>}],
  'llm-ch29-jev-primitives':[{label:'共享state下Choice Score Noul类型化决策输入输出',render:()=> <Primitives/>},{label:'单次分布置信度与跨样本业务概率校准的边界',render:()=> <Confidence/>}],
  'llm-ch29-jev-harness':[{label:'工具候选具体调用授权业务收据分开的执行链',render:()=> <HarnessStages/>},{label:'压缩归档ACL证据记忆准入与纯文本修订边界',render:()=> <InformationAndRevision/>},{label:'四类Judge状态与不同用途影子强制失败回退方向',render:()=> <ModesAndErrors/>}],
  'llm-ch29-jev-ticket':[{label:'结构化分诊工具查询生成报告与人工确认事项',render:()=> <TicketTriage/>},{label:'代码包服务调用任务归属报告审核与用户验收分层',render:()=> <TicketDelivery/>}],
};
