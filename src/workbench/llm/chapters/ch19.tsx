import type {Lesson} from '../../types';

import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[
 source,
 guide,
];

export const lessons:Lesson[]=[
 {id:'ch19-guide',title:'本章导读',scene:'llm-ch19-guide',isOverview:true,sourceUrl:guide,steps:[
  {title:'用户说没解决，是模型不行，还是根本没拿到材料？',anchor:'核对采集',lead:'先用轨迹核对实际过程，再把问题落到可验证的改进对象。',points:[{label:'看过程',text:'输入、行动、工具反馈与最终输出放到同一条证据链'},{label:'分对象',text:'排除采集和环境问题，再看信息、控制与模型能力'},{label:'变样本',text:'有依据的记录先入候选集，确认判据后再做实验'}],takeaway:'轨迹帮助解释发生了什么，不会自动证明任务成功或根因。'},
 ]},
 {id:'ch19-first',title:'19.1 先核对一条真任务',scene:'llm-ch19-first',sourceUrl:source,steps:[
  {title:'从自己执行过的一条任务，核对数据确实到达',anchor:'排查空表',lead:'开关已开不等于新执行已经进入轨迹中心。',points:[{
 label:'记现场',
 text:'执行时间、原问题和回答，能取得时保存追踪标识',
},{
 label:'接入',
 text:'选择 AgentSpace，按处理费用提示配置观测与清洗',
},{
 label:'读回',
 text:'发新任务后核对输入输出，工具调用和返回确实可见',
}],takeaway:'先有自己认识的基准记录，才知道列表展示是否可信。'},
  {title:'列表为空，先查空间、时间与采集，不反复发业务请求',anchor:'覆盖类型',lead:'没有记录可能是采集问题，不能直接说 Agent 没执行。',points:[{label:'前端条件',text:'核对空间、时间窗口和筛选条件'},{label:'采集链',text:'核对清洗采集状态，再看观测新请求是否上报'},{label:'定位方法',text:'一次只改变一项条件，保留可复核的时间与标识'}],takeaway:'反复重发有副作用的任务，既不能定位采集，还可能重复执行。'},
  {title:'正常、失败、多轮各核对一次，确认分析入口可用',anchor:'检索方式',lead:'第一条看对后，还要确认失败反馈和用户补充不会被丢掉。',points:[{label:'正常记录',text:'问题原文与最终回答对应，工具入参结果可展开'},{label:'失败记录',text:'错误与失败后的处理步骤保留，区别缺失返回'},{label:'多轮记录',text:'补充的信息能在相关记录中找到，并有可靠关联'}],takeaway:'记录完整度需要验证，不能只凭一个总步骤数判断。'},
 ]},
 {id:'ch19-search',title:'19.2 检索与样本分组',scene:'llm-ch19-search',sourceUrl:source,steps:[
  {title:'有标识先精确找，没有再逐步加筛选',anchor:'语义检索',lead:'按问题选择范围，比同时堆满条件更容易定位。',points:[{label:'单次执行',text:'已知追踪标识优先精确定位，投诉配合发生时间'},{label:'连续交互',text:'会话标识查用户补充，应用工具时间查特定能力'},{label:'为空',text:'撤回最近增加条件，而非同时改所有设置'}],takeaway:'输入框查用户需求，输出框查回答，按调查目标选择。'},
  {title:'关键字找原话，语义搜索找相似意图',anchor:'意图分组',lead:'相似度只产生候选，不能当作回答质量分。',points:[{label:'关键字',text:'原话、产品名称与特定错误表述更容易精确定位'},{label:'语义',text:'不同措辞的操作指导意图可成为同一调查候选'},{label:'确认',text:'先读代表记录，再判断是否同场景同难度同错误'}],takeaway:'保留默认设置看结果，再依据真实匹配调整，不用分数替代阅读。'},
  {title:'问概念和要操作步骤，不能用同一完整性标准',anchor:'读懂过程',lead:'先分用户真正要什么，再比较答案是否充分。',points:[{label:'概念理解',text:'简短定性可能已经满足需求'},{label:'操作指导',text:'需要可执行步骤，泛泛介绍即使流畅也可能无用'},{label:'分组',text:'分别保留样本和期望行为，避免混合评分误判'}],takeaway:'同一评估关键词，不代表同一业务意图和验收标准。'},
 ]},
 {id:'ch19-read',title:'19.3 关键步骤',scene:'llm-ch19-read',sourceUrl:source,steps:[
  {title:'先看目标与答案，再展开真正影响结论的步骤',anchor:'相邻事实',lead:'从结果回到关键行动，比逐字翻全部记录更有方向。',points:[{label:'概览',text:'用户最终要求、输出、步骤工具、耗时和用量'},{label:'定位',text:'搜索工具名、内容或错误，展开入参和执行结果'},{label:'委派',text:'沿关联子轨迹核对交出去的目标和收到的返回'}],takeaway:'并行显示不证明先后依赖，子 Agent 结束也不证明主目标达成。'},
  {title:'把结论写成相邻事实，而不是一句质量不好',anchor:'三个对象',lead:'用户要求、检索内容与最终回答的差异，才能指向修改位置。',points:[{label:'需求',text:'用户明确要求完整的操作流程'},{label:'过程',text:'检索词针对流程，工具已返回完整步骤'},{label:'结果',text:'最终答案只讲概念，说明材料没有被正确使用'}],takeaway:'材料根本没有、检索没有找到、找到却未使用，是不同改进对象。'},
  {title:'Trace、Session 和 Trajectory 组织范围不同',anchor:'错误处理',lead:'记录边界不自动等于业务任务边界。',points:[{label:'Trace',text:'追踪关联的一组调用，范围受实际采集限制'},{label:'Session',text:'连续交互可含多条追踪，也可能包含多个任务'},{label:'Trajectory',text:'整理行为步骤工具与指标，仍要核对覆盖了哪些任务部分'}],takeaway:'ATIF 统一交换材料；可靠任务关联不能靠时间接近或措辞相似猜测。'},
 ]},
 {id:'ch19-diagnose',title:'19.4 归因到可执行改进',scene:'llm-ch19-diagnose',sourceUrl:source,steps:[
  {title:'工具说缺退款原因，Agent 为什么却说已提交？',anchor:'恢复策略',lead:'沿入参、失败反馈与后续动作，区分工具契约和编排错误。',points:[{label:'工具入参',text:'确认哪个字段未传，用户是否已提供必要内容'},{label:'失败反馈',text:'确认工具明确表达失败，Agent 实际收到什么'},{label:'后续处理',text:'追问补参或修正调用，不能把错误回报写成成功'}],takeaway:'实际退款申请是否产生，还要核对业务系统，不能只看轨迹输出。'},
  {title:'失败后修参成功，与原样重试三次不是同一种行为',anchor:'消耗分析',lead:'保留真实重试过程，才能判断是否具备恢复能力。',points:[{label:'有效恢复',text:'利用错误补齐参数，再次调用并核对结果'},{label:'无效循环',text:'输入和错误未变却反复重试，需要停止或转人工'},{label:'数据完整',text:'清洗压掉重复历史，不应抹去真实重复调用'}],takeaway:'两条轨迹都有失败步骤，调优建议仍可能完全不同。'},
  {title:'高 Token 先找多出来的工作，不能先删必要验证',anchor:'业务核验',lead:'在相近任务间比较步骤、返回和结果，再提出节省候选。',points:[{label:'分组比较',text:'同应用同意图，按耗时用量找偏高记录'},{label:'重复价值',text:'后一次检索是否带来新信息，工具返回是否过量'},{label:'实验',text:'复用结果、截短无关返回或限重试后，验证答案仍完整'}],takeaway:'Token 不是金额；模型费率、质量、时延与返工都要一起看。'},
  {title:'回答完成、工具接收、执行结束与业务目标达成分别确认',anchor:'样本入库',lead:'质检需要产物或业务状态，材料不足先记待确认。',points:[{label:'内容任务',text:'检查关键能力覆盖或操作流程是否真正可用'},{label:'行动任务',text:'生成文件看最终制品，提交变更核对实际系统状态'},{label:'数据问题',text:'缺失记录先补采集，不直接归为 Agent 的错误样本'}],takeaway:'补知识、修工具、改策略或先补数据，下一步必须具体且可验证。'},
 ]},
 {id:'ch19-dataset',title:'19.5 留样与管线加工',scene:'llm-ch19-dataset',sourceUrl:source,steps:[
  {title:'加入数据集后读回字段，别把答案和完整轨迹接反',anchor:'候选确认',lead:'详情单条加入或列表批量加入，都要核对实际入库内容。',points:[{label:'最小字段',text:'用户输入、最终输出、轨迹内容，按需增加来源和消耗'},{label:'映射',text:'写已有数据集时保持字段语义，长轨迹保留必要判断材料'},{label:'读回',text:'题目、回答、过程在同一条目标记录中对应'}],takeaway:'任务已创建只是后台受理，必须追踪运行并检查实际样本。'},
  {title:'轨迹先是候选样本，业务确认后才进入黄金集',anchor:'重复加工',lead:'确认问题、补期望行为，也保留正常例防止修一处坏一片。',points:[{label:'明确问题',text:'按功能覆盖、操作指导等业务场景分别确认'},{label:'期望行为',text:'保留证据和判据，说明正确动作或答案应该是什么'},{label:'防退化',text:'失败例和正常例一起用于后续评估对比'}],takeaway:'历史轨迹记录实际行为；重新实验还需要题目、入口、环境和评分标准。'},
  {title:'单条复盘发现规则，Pipeline 把规则重复应用到同类数据',anchor:'回到导读',lead:'带着明确业务目标和真实预览样本，建立可复用加工流程。',animated:true,points:[{label:'范围',text:'确定应用、时间、意图条件与目标候选数据集'},{label:'加工',text:'提取问题、检索内容、答案、工具状态与来源，去重分流'},{label:'确认',text:'先预览代表样本，再提交后台任务并读回目标数据'}],takeaway:'没有评估所需的过程材料，自动导入再多记录也无法判断问题。'},
 ]},
];

function Guide({select}:{select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 return <>
  <Heading title="用户说“没解决”，下一步究竟该改哪里？" sub="先排除环境和采集，再看信息供给与执行控制，最后才判断模型能力缺口"/>
  <DiagramZone x={45} y={105} w={710} h={90} title="同一句“回答不好”，可能来自三种完全不同的事实" hue="peach">
   <Tiny x={165} y={150} w={185} label="知识里根本没有流程"/><Tiny x={400} y={150} w={185} label="有流程但没有检索到"/><Tiny x={635} y={150} w={185} label="找到了却只写概念"/>
  </DiagramZone>
  <Card x={45} y={235} w={335} h={65} title="列表有开关，为何还是找不到刚才的任务？" sub="从一条熟悉任务核对采集完整性" hue="blue" onClick={jump('ch19-first')}/>
  <Card x={420} y={235} w={335} h={65} title="搜到相似问题，能直接算同一种错误吗？" sub="标识检索、语义候选和业务意图分组" hue="yellow" onClick={jump('ch19-search')}/>
  <Card x={45} y={330} w={335} h={65} title="几十步执行，怎样最快找到关键证据？" sub="从目标结果追到工具和相邻事实" hue="lavender" onClick={jump('ch19-read')}/>
  <Card x={420} y={330} w={335} h={65} title="失败和高消耗，都该归罪于模型吗？" sub="错误恢复、无效工作与真实业务核验" hue="sage" onClick={jump('ch19-diagnose')}/>
  <Card x={200} y={425} w={400} h={55} title="发现问题后，怎样让这次复盘变成可重复评估？" sub="候选样本、字段读回、判据与 Pipeline" hue="peach" onClick={jump('ch19-dataset')}/>
 </>;
}

function FirstRecord() {
 return <>
  <Heading title="选自己执行过的任务，给轨迹入口一把可信标尺" sub="示例：向客服 Agent 问“如何做评估”，记住时间、原文与返回"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={75} title="记现场" sub="执行时间 / 问题 / 回答 / 标识" hue="peach"/>
  <Card x={320} y={140} w={160} h={75} title="配置轨迹入口" sub="AgentSpace / 接入 / 清洗采集" hue="blue"/>
  <Card x={585} y={140} w={160} h={75} title="发一条新任务" sub="实际请求形成采集验证" hue="lavender"/>
  <Arrow points={[[215,177],[320,177]]}/><Arrow points={[[480,177],[585,177]]}/>
  <DiagramZone x={55} y={315} w={690} h={110} title="打开对应记录读回，而非只确认开关亮着" hue="sage">
   <Caption y={360}>输入原文 = 刚才的问题，输出 = 刚才的回答</Caption>
   <Caption y={400}>如果做了知识检索，能展开看到那次调用和实际返回</Caption>
  </DiagramZone>
  <Arrow points={[[665,215],[665,315]]}/>
  <Caption y={475}>接入与清洗可能涉及处理和费用提示，按实际界面完成配置再验证到达</Caption>
 </>;
}

function EmptyList() {
 return <>
  <Heading title="列表为空：先沿数据路径定位，不要反复重发业务任务" sub="没有采集记录与任务没有执行，是两个待核实的判断"/>
  <Card x={45} y={130} w={160} h={65} title="空间与时间" sub="是否对应刚才的执行" hue="yellow"/>
  <Card x={320} y={130} w={160} h={65} title="筛选条件" sub="先撤回最近增加的一项" hue="blue"/>
  <Card x={595} y={130} w={160} h={65} title="采集与清洗状态" sub="配置是否生效，处理是否开启" hue="lavender"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <Card x={320} y={335} w={435} h={65} title="回观测入口查新请求是否上报" sub="保留时间和身份，必要时工程侧回查原采集记录" hue="sage"/>
  <Arrow points={[[675,195],[675,335]]}/>
  <VerdictBadge x={55} y={350} ok={false} text="不断重发不能代替定位"/>
  <Caption y={460}>一次只改一项检索条件；有副作用的任务重复发起还可能产生重复操作</Caption>
 </>;
}

function Coverage() {
 return <>
  <Heading title="让三类真实执行，验证轨迹究竟保住了什么" sub="先看对一条，再检查错误处理和多轮补充的信息不会消失"/>
  <DiagramZone x={40} y={115} w={220} h={285} title="正常任务" hue="sage">
   <Card x={60} y={155} w={180} h={65} title="原问题 → 最终回答" sub="与实际现场相符" hue="sage"/>
   <Caption x={150} y={290}>调用和返回能对应</Caption><Caption x={150} y={350}>必要过程可以展开</Caption>
  </DiagramZone>
  <DiagramZone x={290} y={115} w={220} h={285} title="失败任务" hue="peach">
   <Card x={310} y={155} w={180} h={65} title="错误 → 后续处理" sub="不是只留最终一句话" hue="peach"/>
   <Caption x={400} y={290}>错误是否清楚保留</Caption><Caption x={400} y={350}>缺失返回单独标明</Caption>
  </DiagramZone>
  <DiagramZone x={540} y={115} w={220} h={285} title="多轮任务" hue="blue">
   <Card x={560} y={155} w={180} h={65} title="用户补充 → 后续回答" sub="相关记录有可靠关联" hue="blue"/>
   <Caption x={650} y={290}>补充信息可以找回</Caption><Caption x={650} y={350}>不能只凭时间靠近合并</Caption>
  </DiagramZone>
  <Caption y={465}>列表里的 Steps、Tokens 与耗时是线索，记录完整度还需要实际内容核对</Caption>
 </>;
}

function Filters() {
 return <>
  <Heading title="用问题决定检索入口，条件从少到多缩小范围" sub="空结果先撤掉最近加入的条件，避免同时改动多项失去定位依据"/>
  <Card x={45} y={115} w={210} h={70} title="知道某次执行" sub="TraceID + 发生时间" hue="yellow"/>
  <Card x={295} y={115} w={210} h={70} title="要看连续交互" sub="SessionID + 用户补充" hue="blue"/>
  <Card x={545} y={115} w={210} h={70} title="调查特定能力" sub="应用 + 工具 + 时间窗口" hue="lavender"/>
  <path d="M150 185V240H650V185M400 185V240" fill="none" stroke="#65596c" strokeWidth={2}/>
  <Arrow points={[[400,240],[400,305]]}/>
  <DiagramZone x={95} y={305} w={610} h={115} title="再加实际调查目标对应的条件" hue="paper">
   <Tiny x={245} y={365} w={240} label="输入：查用户需求与问题原话"/>
   <Tiny x={555} y={365} w={240} label="输出：查 Agent 回答和错误表述"/>
  </DiagramZone>
  <Caption y={470}>耗时、模型和用量可继续缩小范围，但不要先把所有字段全部填满</Caption>
 </>;
}

function Search() {
 return <>
  <Heading title="关键词与语义检索，解决不同的“找得到”问题" sub="语义相似度只给候选，不会自动告诉你质量或根因"/>
  <DiagramZone x={40} y={115} w={340} h={285} title="关键词 · 知道原话或确定术语" hue="blue">
   <Card x={65} y={160} w={290} h={65} title="“如何做评估” / 产品名 / 错误码" sub="定位字面明确的记录" hue="blue"/>
   <Caption x={210} y={305}>适合投诉原话与具体错误</Caption>
   <Caption x={210} y={360}>输入与输出分开选择</Caption>
  </DiagramZone>
  <DiagramZone x={420} y={115} w={340} h={285} title="语义搜索 · 知道要调查的意图" hue="lavender">
   <Card x={445} y={160} w={290} h={65} title="“需要具体操作流程”" sub="召回“如何评分”“怎样建评测任务”" hue="lavender"/>
   <Caption x={590} y={305}>先看代表记录是否真是目标场景</Caption>
   <VerdictBadge x={445} y={350} ok={false} text="搜索分数不是质量分"/>
  </DiagramZone>
  <Caption y={470}>相似问法不代表相同任务难度、相同缺项或相同错误原因</Caption>
 </>;
}

function Intent() {
 return <>
  <Heading title="同样问“评估”，概念理解和操作指导的合格答案不同" sub="混在一起评分，会同时误伤简洁回答和放过空泛介绍"/>
  <Card x={45} y={115} w={710} h={60} title="先读几条代表输入，确认用户到底想完成什么" hue="yellow"/>
  <Arrow points={[[230,175],[230,245]]}/><Arrow points={[[590,175],[590,245]]}/>
  <DiagramZone x={45} y={245} w={330} h={175} title="想理解概念" hue="blue">
   <Card x={65} y={280} w={290} h={60} title="评估是什么，有何用途？" sub="简洁定性可能足够" hue="blue"/>
   <Caption x={210} y={390}>按概念准确性与核心覆盖验收</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={245} w={330} h={175} title="想完成操作" hue="sage">
   <Card x={445} y={280} w={290} h={60} title="怎样建任务并给回答评分？" sub="仅概念说明不能满足需求" hue="sage"/>
   <Caption x={590} y={390}>按可执行步骤与关键条件验收</Caption>
  </DiagramZone>
  <Caption y={470}>分开分析与留样，让后续评分判据对应真实意图</Caption>
 </>;
}

function Reading() {
 return <>
  <Heading title="读轨迹：先确立目标和结果，再沿关键步骤找证据" sub="不必逐字看全部内容；先用概览确定应展开哪一段"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={70} title="读输入与最终输出" sub="最终要求是什么，回答了什么" hue="peach"/>
  <Card x={320} y={140} w={160} h={70} title="看步骤与消耗概览" sub="工具 / Tokens / 耗时" hue="yellow"/>
  <Card x={585} y={140} w={160} h={70} title="搜索关键步骤" sub="工具名 / 核心内容 / 错误" hue="blue"/>
  <Arrow points={[[215,175],[320,175]]}/><Arrow points={[[480,175],[585,175]]}/>
  <DiagramZone x={55} y={310} w={690} h={115} title="展开调用，核对当时真正看到和做了什么" hue="sage">
   <Caption y={355}>用户补充 → Agent 行动 → 工具入参 → 实际返回 → 后续回答</Caption>
   <Caption y={395}>多 Agent 再沿委派核对交付目标和实际收到的结果，不只看结束标记</Caption>
  </DiagramZone>
  <Arrow points={[[665,210],[665,310]]}/>
  <Caption y={475}>字段或关联疑似缺失时，可查看 JSON 并让工程侧回查采集，不能直接补猜过程</Caption>
 </>;
}

function Adjacent() {
 return <>
  <Heading title="把“质量不好”拆成别人能复核的相邻事实" sub="客服示例：材料有没有、有没有找到、找到后有没有使用，是三类不同问题"/>
  <Card x={45} y={130} w={210} h={90} title="用户明确要操作步骤" sub="当前目标和验收方向" hue="peach"/>
  <Card x={295} y={130} w={210} h={90} title="检索实际返回完整流程" sub="工具结果已经包含所需材料" hue="blue"/>
  <Card x={545} y={130} w={210} h={90} title="最终回答仍只有概念" sub="目标与已知材料没有进入答案" hue="yellow"/>
  <Arrow points={[[255,175],[295,175]]}/><Arrow points={[[505,175],[545,175]]}/>
  <Arrow points={[[400,220],[400,305]]}/>
  <Card x={145} y={305} w={510} h={80} title="候选改进：回答组织与材料使用策略" sub="先记录相关步骤，再用明确评分与实验验证" hue="sage"/>
  <Caption y={440}>如果知识里缺材料，应补知识；检索词偏题，应修检索；不能一律要求换强模型</Caption>
  <Caption y={479}>相邻事实支撑待验证方向，不自动证明所有同类失败都有相同根因</Caption>
 </>;
}

function Objects() {
 return <>
  <Heading title="三种记录对象，都不能靠名字推导“完整任务”" sub="ATIF 组织可交换步骤、消息、工具观察、指标和来源扩展，便于阅读与加工"/>
  <DiagramZone x={40} y={115} w={220} h={285} title="Trace · 调用关联" hue="blue">
   <Card x={60} y={155} w={180} h={65} title="一组模型工具服务调用" sub="由追踪上下文关联" hue="blue"/>
   <Caption x={150} y={295}>适合定位执行与调用问题</Caption><Caption x={150} y={355}>范围受实际采集限制</Caption>
  </DiagramZone>
  <DiagramZone x={290} y={115} w={220} h={285} title="Session · 连续交互" hue="yellow">
   <Card x={310} y={155} w={180} h={65} title="用户多轮补充与上下文" sub="可能包含多条 Trace" hue="yellow"/>
   <Caption x={400} y={295}>会话内可能有多个任务</Caption><Caption x={400} y={355}>会话标识用于找关联记录</Caption>
  </DiagramZone>
  <DiagramZone x={540} y={115} w={220} h={285} title="Trajectory · 行为材料" hue="sage">
   <Card x={560} y={155} w={180} h={65} title="整理后的步骤与工具交换" sub="减少反复携带的历史内容" hue="sage"/>
   <Caption x={650} y={295}>适合分析和加工样本</Caption><Caption x={650} y={355}>核对实际覆盖的任务部分</Caption>
  </DiagramZone>
  <Caption y={465}>真正的重试保留；清洗冗余历史不能抹去执行事实、缺失返回和未知业务结果</Caption>
 </>;
}

function RefundFailure() {
 return <>
  <Heading title="工具失败以后，Agent 有没有利用错误正确行动？" sub="用户已给订单号，工具却返回“缺少退款原因”，Agent 回复“申请已提交”"/>
  <Card x={45} y={130} w={160} h={75} title="展开工具入参" sub="退款原因字段是否缺失" hue="yellow"/>
  <Card x={320} y={130} w={160} h={75} title="展开实际返回" sub="是否明确表达失败" hue="peach"/>
  <Card x={595} y={130} w={160} h={75} title="查看后续行动" sub="追问 / 修参数 / 再调用" hue="blue"/>
  <Arrow points={[[205,167],[320,167]]}/><Arrow points={[[480,167],[595,167]]}/>
  <DiagramZone x={45} y={305} w={710} h={115} title="沿不同事实，提出不同改进对象" hue="paper">
   <Card x={65} y={340} w={300} h={55} title="清楚失败却告知成功：错误处理策略" hue="peach"/>
   <Card x={435} y={340} w={300} h={55} title="返回没有表达失败：同时检查工具接口" hue="yellow"/>
  </DiagramZone>
  <Caption y={470}>退款申请是否真实产生，仍需业务系统查询；轨迹中的一句“已提交”不能作准</Caption>
 </>;
}

function Recovery() {
 return <>
  <Heading title="都是失败调用，利用反馈的恢复与原样循环完全不同" sub="记录重试链，才能判断需要补材料、改工具还是收紧停止条件"/>
  <DiagramZone x={40} y={115} w={340} h={285} title="有效恢复" hue="sage">
   <Card x={65} y={155} w={290} h={60} title="错误：缺少退款原因" hue="peach"/>
   <Card x={65} y={285} w={290} h={65} title="追问并补参 → 成功调用 → 核对结果" sub="反馈改变了下一步操作" hue="sage"/>
   <Arrow points={[[210,215],[210,285]]}/>
   <VerdictBadge x={65} y={365} ok text="失败后具备恢复行为"/>
  </DiagramZone>
  <DiagramZone x={420} y={115} w={340} h={285} title="无效循环" hue="paper">
   <Card x={445} y={155} w={290} h={60} title="同一输入 → 同一错误" hue="peach"/>
   <Card x={445} y={285} w={290} h={65} title="原样重复，再次失败" sub="没有新信息，未触发停止或人工处理" hue="yellow"/>
   <Arrow points={[[590,215],[590,285]]}/>
   <VerdictBadge x={445} y={365} ok={false} text="需要检查重试与停止条件"/>
  </DiagramZone>
  <Caption y={470}>这不是展示层可以删掉的重复；真正发生的失败与重试正是分析材料</Caption>
 </>;
}

function Consumption() {
 return <>
  <Heading title="看多出来的工作是否带来信息，而不是看到高 Token 就裁剪" sub="先筛同应用、同意图的相近任务，再比较高消耗记录"/>
  <Card x={45} y={130} w={160} h={70} title="同意图任务分组" sub="耗时 / Steps / Tokens" hue="blue"/>
  <Card x={320} y={130} w={160} h={70} title="逐次检查检索与动作" sub="输入、返回有没有变化" hue="yellow"/>
  <Card x={595} y={130} w={160} h={70} title="判断新增价值" sub="新材料还是反复读同一份" hue="lavender"/>
  <Arrow points={[[205,165],[320,165]]}/><Arrow points={[[480,165],[595,165]]}/>
  <Card x={55} y={335} w={300} h={65} title="有新信息：探索可能必要" sub="复杂任务、测试和状态确认也会增加用量" hue="sage"/>
  <Card x={445} y={335} w={300} h={65} title="无新增：提出节省候选" sub="复用结果 / 限无效重试 / 裁无关返回" hue="peach"/>
  <Arrow points={[[675,200],[675,260],[595,260],[595,335]]}/>
  <Caption y={465}>节省后还要实验核对答案完整与质量；费用同时受模型和计费方式影响</Caption>
 </>;
}

function Outcome() {
 const items=[['Agent 输出','“已完成”只是一次回答','peach'],['工具接收','只证明请求被受理','yellow'],['执行结束','不自动证明业务目标实现','blue'],['业务验收','文件、表单或配置实际符合要求','sage']] as const;
 return <>
  <Heading title="四种完成信号，各自只能证明自己的那一层" sub="回答与执行事实是否一致，是业务质检的核心问题"/>
  {items.map(([title,sub,hue],i)=><g key={title}>
   <StepBadge x={80} y={145+i*75} num={i+1}/>
   <Card x={110} y={115+i*75} w={180} h={60} title={title} hue={hue}/>
   <text x={520} y={150+i*75} textAnchor="middle" fontSize={15} fill="#65596c">{sub}</text>
  </g>)}
  <Caption y={470}>没有产物或实际状态先记待确认；采集缺失先补数据，不直接登记 Agent 错误</Caption>
 </>;
}

function Mapping() {
 return <>
  <Heading title="加入 Dataset 之后，必须打开目标数据集读回核对" sub="单条详情加入与列表批量加入都需要字段映射；后台受理不等于实际入库"/>
  <DiagramZone x={45} y={110} w={300} h={280} title="轨迹来源字段" hue="blue">
   <Tiny x={195} y={165} w={230} label="用户输入"/><Tiny x={195} y={250} w={230} label="Agent 最终输出"/><Tiny x={195} y={335} w={230} label="完整轨迹与必要来源"/>
  </DiagramZone>
  <DiagramZone x={455} y={110} w={300} h={280} title="目标样本的同一条记录" hue="sage">
   <Tiny x={605} y={165} w={230} label="题目 / input"/><Tiny x={605} y={250} w={230} label="回答 / output"/><Tiny x={605} y={335} w={230} label="过程 / trajectory / metadata"/>
  </DiagramZone>
  <Arrow points={[[310,165],[490,165]]}/><Arrow points={[[310,250],[490,250]]}/><Arrow points={[[310,335],[490,335]]}/>
  <Caption y={440}>不要把最终答案和完整轨迹接反；长过程确认评估所需内容没有被截掉</Caption>
  <Caption y={480}>大批导入检查任务结果与实际样本，创建成功只是受理阶段</Caption>
 </>;
}

function Candidates() {
 return <>
  <Heading title="真实轨迹是候选，不是自动成立的黄金样本" sub="业务人员确认问题并补期望行为，才能给评分与实验一个可复核的判据"/>
  <Card x={45} y={130} w={160} h={70} title="候选行为记录" sub="输入 / 输出 / 工具反馈" hue="yellow"/>
  <Card x={320} y={130} w={160} h={70} title="业务确认与期望" sub="问题成立吗？应怎样做？" hue="peach"/>
  <Card x={595} y={130} w={160} h={70} title="带判据的数据集" sub="供后续评估和对比实验" hue="sage"/>
  <Arrow points={[[205,165],[320,165]]}/><Arrow points={[[480,165],[595,165]]}/>
  <DiagramZone x={45} y={305} w={710} h={115} title="失败例与正常例一起保留" hue="paper">
   <Card x={65} y={340} w={300} h={55} title="功能覆盖缺项 / 操作指导不完整" sub="保留相邻事实和期望行为" hue="peach"/>
   <Card x={435} y={340} w={300} h={55} title="原本合格的常规回答" sub="防止修复投诉却伤害正常路径" hue="blue"/>
  </DiagramZone>
  <Caption y={470}>重跑还需要题目、运行入口、必要环境与评分标准，不能只给历史最终答案</Caption>
 </>;
}

function Pipeline({paused}:{paused:boolean}) {
 return <>
  <Heading title="把单条复盘中看懂的规则，重复应用到同类轨迹" sub="示例：处理这段时间客服操作类问题，保留问题、检索、答案、工具状态和来源"/>
  <Card x={45} y={130} w={160} h={70} title="范围与业务目标" sub="应用 / 时间 / 场景 / 目标集" hue="peach"/>
  <Card x={320} y={130} w={160} h={70} title="声明加工规则" sub="提取 / 去重 / 分流 / 补字段" hue="yellow"/>
  <Card x={595} y={130} w={160} h={70} title="预览真实代表样本" sub="判断材料是否完整保留" hue="blue"/>
  <Arrow points={[[205,165],[320,165]]}/><Arrow points={[[480,165],[595,165]]}/>
  <Card x={595} y={335} w={160} h={70} title="后台处理任务" sub="追踪运行，不只看创建成功" hue="lavender"/>
  <Card x={320} y={335} w={160} h={70} title="读回目标样本" sub="字段语义 / 来源 / 同条对应" hue="sage"/>
  <Card x={45} y={335} w={160} h={70} title="用于评估与实验" sub="业务判据仍需确认" hue="yellow"/>
  <Arrow points={[[675,200],[675,335]]}/><Arrow points={[[595,370],[480,370]]}/><Arrow points={[[320,370],[205,370]]}/>
  <Arrow points={[[135,335],[135,200]]} label="反馈加工规则" animated paused={paused}/>
  <Caption y={470}>持续新增数据沿同一规则加工，减少每天手工复制，但不跳过结果核对</Caption>
 </>;
}

export const pages:IllustrationPages={
 'llm-ch19-guide':[{label:'第19章从用户投诉到轨迹证据与可验证改进导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch19-first':[
  {label:'熟悉任务记现场配置采集发新请求并读回真实记录',render:()=> <FirstRecord/>},
  {label:'空列表按空间时间筛选采集观测路径定位',render:()=> <EmptyList/>},
  {label:'正常失败多轮三类执行验证轨迹覆盖完整性',render:()=> <Coverage/>},
 ],
 'llm-ch19-search':[
  {label:'按单次追踪会话关联特定工具问题选择筛选入口',render:()=> <Filters/>},
  {label:'关键字原话与语义意图候选的检索边界',render:()=> <Search/>},
  {label:'概念理解和操作指导按真实意图区分验收分组',render:()=> <Intent/>},
 ],
 'llm-ch19-read':[
  {label:'目标输出概览关键步骤入参结果子轨迹的阅读路径',render:()=> <Reading/>},
  {label:'用户要求检索返回答案遗漏相邻事实指向改进对象',render:()=> <Adjacent/>},
  {label:'Trace Session Trajectory三对象ATIF与任务覆盖边界',render:()=> <Objects/>},
 ],
 'llm-ch19-diagnose':[
  {label:'退款缺参错误反馈与假成功回复的工具编排分层归因',render:()=> <RefundFailure/>},
  {label:'利用错误补参核验成功和原样循环失败的恢复对照',render:()=> <Recovery/>},
  {label:'相近任务比较新增信息价值并实验验证节省候选',render:()=> <Consumption/>},
  {label:'Agent输出工具受理执行结束业务验收四层事实区别',render:()=> <Outcome/>},
 ],
 'llm-ch19-dataset':[
  {label:'用户输入最终输出轨迹来源到Dataset字段映射与读回',render:()=> <Mapping/>},
  {label:'候选轨迹业务确认期望行为正常失败样本与黄金判据',render:()=> <Candidates/>},
  {label:'业务目标加工规则真实预览后台任务读回评估反馈闭环',render:p=> <Pipeline paused={p}/>},
 ],
};
