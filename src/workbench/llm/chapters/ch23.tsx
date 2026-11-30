import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-23.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch23-overview',title:'本章导读',scene:'llm-ch23-overview',isOverview:true,sourceUrl:guide,steps:[
    st('上次解决过的问题，下次为什么又从头试错？','选对对象','把验证过的方法沉淀成资产，再用任务证明实际采用。',[['不是全自动','业务定义目标，维护者审查候选和采用范围'],['不只经验','缺方法、重复计算、状态恢复分别修不同对象'],['闭环要求','改进、实验、实际使用与回滚记录关联']],'自进化的边界由可检查效果和采用规则决定，不由生成能力决定。'),
  ]},
  {id:'ch23-experience',title:'23.1 选择方法与经验',scene:'llm-ch23-experience',sourceUrl:source,steps:[
    st('先判断缺什么，再选经验、Skill或运行机制','建立经验','重复探索、漏步骤和工具缺能力需要不同修改。',[['缺场景方法','用经验库按条件召回历史参考'],['缺执行纪律','修Skill中的前置检查和验收'],['重复计算','把稳定查询与分页交给模板或脚本'],['状态机制','重复提交和恢复不明应修Harness']],'工具不支持时间过滤，不能只让Skill反复提醒缩小范围。'),
    st('经验库不是最终答案仓库，而是带条件的方法','回查来源','保留问题、建议动作、适用范围和来源。',[['先看轨迹','用户目标、关键工具调用和结果必须可见'],['再选来源','相近任务近期数据，包含成功失败和恢复'],['检查内容','避免“仔细分析”等泛化要求，核对真实动作']],'应用和起始范围提交前核对，过时规则不因条数多就值得纳入。'),
    st('查不到日志就扩大窗口，什么时候反而错？','接入召回','经验必须根据原始证据写清适用和不适用条件。',[['窗口太短','向前找首次异常，方法可能有用'],['数据未接入','先补采集，扩时间只会增加空查询'],['人工核验','业务人员看方法，维护者看工具条件与接入']],'一次现场处置不能直接变成所有任务的固定要求。'),
  ]},
  {id:'ch23-recall',title:'23.2 接入与真实采用',scene:'llm-ch23-recall',sourceUrl:source,steps:[
    st('装好召回能力，还要让目标Agent真正查一次','分段排查','安装、配置、权限、真实调用与完整任务分别核验。',[['能力安装','项目中可发现召回Skill，不把经验固化进安装包'],['配置生效','核对工作目录、地址、库、开关与凭证'],['必要权限','按目标运行环境开放所需调用'],['实际证据','查看返回内容来源，再看后续动作受何影响']],'口头声称参考历史经验，需要真实调用、命中内容和行动记录支持。'),
    st('没调用、调用失败、空结果、命中未用是四类问题','采用条件','先定位链路断点，再调整相关性阈值。',[['入口问题','查Skill启用、触发说明与工具权限'],['调用失败','查地址、空间、库名和凭证'],['空结果','查库内容、查询表达与过滤范围'],['命中未用','查是否进入Context，以及当前前提是否成立']],'经验内容可能正确但不适用于当前条件，未采用也可能是正确判断。'),
    st('历史经验只作参考，条件不符时应允许放弃','公平实验','召回发生在决策前，且内容要保留必要前提。',[['触发时机','规划前或相关失败后，避免每轮重复查'],['返回数量','从少量明确相关经验开始'],['输入组织','精简冗余，保留范围与使用说明']],'一条相关方法可能省多轮探索，一次额外召回也可能让短任务更贵。'),
  ]},
  {id:'ch23-experiment',title:'23.3 用实验验证收益',scene:'llm-ch23-experiment',sourceUrl:source,steps:[
    st('新会话还不够，任务依赖状态也要重置','策略比较','Baseline和候选使用相同模型、工具与任务。',[['基线条件','先保留不用经验的一组运行'],['防止泄漏','新Session，重置答案、文件和外部操作结果'],['保留对照','不要让上一轮产物把候选任务变容易']],'Session ID变了不证明实验独立，工作区和业务系统仍可能残留结果。'),
    st('一次只比较明确策略，别把所有参数同时改掉','全成本','阈值、数量、触发时机和放置长度逐项试验。',[['相关阈值','更严格少噪声，也可能漏掉有效方法'],['数量长度','额外内容是否补关键条件，还是增加阅读'],['触发位置','决策前能否采用，失败后能否少走弯路']],'参数不是产品默认值就最优，最终以本业务对照结果选择。'),
    st('成功更稳之后，再核对新增的完整代价','资产复用','业务正确性、无效调用与总耗时费用一起比较。',[['业务结果','排障根因证据、代码测试、报告口径分别验收'],['完整成本','召回和阅读也计入Token、工具、时间与费用'],['额外负担','重复测试，并包含不需要经验的任务'],['外部验证','采用前用未参与挖掘的同类任务验证']],'不把“命中经验”当成功，也不把单次碰巧更快当稳定收益。'),
  ]},
  {id:'ch23-assets',title:'23.4 固化稳定方法',scene:'llm-ch23-assets',sourceUrl:source,steps:[
    st('经验、Skill、模板、脚本、Workflow各承载什么','统计资产','稳定部分越确定，越适合减少临场生成。',[['经验与Skill','经验是条件参考，Skill组织任务方法与检查'],['模板与脚本','固定查询口径、分页、解析与汇总'],['Workflow','固定步骤和异常分支足够稳定后再接入']],'最大开销在哪就先交哪项资产，不要求一次做全所有层。'),
    st('失败率统计：把现场查询改为可复用参数契约','局部补丁','口径先由业务确认，参数化之后还需换范围执行。',[['SQL模板','去重、分组、计数固定，应用与时间变参数'],['Script工具','结构化入参和结果，明确依赖与错误提示'],['Skill方法','解释口径、模板选择、字段变化与验收'],['使用验证','新任务换参数，并检查空值重复和字段变化']],'文件生成不等于Agent会发现、选择并正确调用这项资产。'),
    st('写入工作表失败，用轨迹提出三条局部修订','运行机制','补丁逐项对应证据，不把Skill重写成长篇提醒。',[['目标不存在','写入前查询并确认目标工作表'],['公式不完整','提交前检查公式括号与格式'],['结果未核验','完成后回读目标单元格'],['验证范围','原失败、原成功和不应触发任务一起检验']],'SkillForge可生成候选，维护者仍需审查有效方法是否被保留。'),
  ]},
  {id:'ch23-adoption',title:'23.5 采用规则与恢复',scene:'llm-ch23-adoption',sourceUrl:source,steps:[
    st('重复提交是状态恢复问题，不只是一条坏提示词','自动边界','按真实中断点验证Harness代码或配置的修复。',[['区分阶段','尚未开始、已开始未知、已完成分别保存'],['未知处理','先查业务状态，再决定后续动作'],['中断验证','提交前、提交后未保存回执都要触发'],['压缩验证','长任务真正压缩后仍保留目标和关键限制']],'缺测试环境先修环境，未加载Skill先修接入，不能一律增加文字要求。'),
    st('自动化增多，目标和异常责任仍需明确','采用回滚','手动、半自动和受控自动是工作分配的不同方式。',[['手动','专家选问题，维护者改资产并验证'],['半自动','系统找模式生候选，人比较实验决定'],['受控自动','规定范围内自动检查，异常交负责人'],['采用四问','问题改善、原任务不退化、代价可接受、实际被用']],'跨资产实验和生产发布需接入团队交付系统，不能假设产品已全部包办。'),
    st('暂停挖掘，为什么旧经验仍然影响任务？','回到导读','经验生产、运行召回和实际采用，是三条独立控制链。',[['保留关联','原版本、候选差异、实验结果与采用范围'],['及时止损','出问题先缩范围或停止召回采用'],['恢复办法','保留回到原配置和资产版本的路径'],['反馈回流','反例回到Dataset与评估实验，继续验证']],'停止生产新经验不等于停止读取旧经验；回滚必须落到实际使用链路。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[['experience','每次重查，究竟缺方法还是缺工具？','先把改动落到正确对象'],['recall','安装成功，就算用上历史经验了？','看真实查询与后续行动'],['experiment','新会话更快，是经验的功劳吗？','重置状态，保持公平对照'],['assets','稳定方法何时应变为脚本？','减少重复生成，保留验收'],['adoption','停止挖掘，旧经验为何还在生效？','区分生产、召回与实际采用']];
  return <>
    <Heading
      title="已经走通的方法，怎样稳定地帮助下一次任务？" sub="排障重复查资料，代码修改漏测试；受控自进化不是让模型自动改一切"/>
    <Card x={55} y={110} w={190} h={65} title="上次成功轨迹" sub="方法只留在一次会话里" hue="blue"/>
    <Arrow
      points={[[245,142],[310,142]]}/>
    <Card x={310} y={110} w={190} h={65} title="带条件的候选方法" sub="审查、接入、实验" hue="yellow"/>
    <Arrow
      points={[[500,142],[565,142]]}/>
    <Card x={565} y={110} w={190} h={65} title="新任务实际采用" sub="效果、成本与退化可检查" hue="sage"/>
    {q.map(([id,t,sub],i)=><Card key={id} x={i<3?45+i*250:170+(i-3)*250} y={i<3?230:350} w={210} h={80} title={t} sub={sub} hue="lavender" active onClick={()=>select?.('ch23-'+id)}/>)}
    <SourceLink
      x={400} y={475} url={source}>原文实践：经验库、运行召回、资产固化与受控采用</SourceLink>
  </>;
}

function Target() {
  return <>
    <Heading
      title="同样是反复失败，原因不同，改动对象也不同" sub="先选高频、目标明确且结果可检查的一类任务，再对照成功与失败轨迹"/>
    {[
      {y:120,a:'总从头探索',b:'经验：相关条件下提示方法',h:'blue' as const},
      {y:200,a:'经常漏检查',b:'Skill：补前置步骤与验收',h:'yellow' as const},
      {y:280,a:'重复写查询',b:'SQL / Script：固定口径与实现',h:'sage' as const},
      {y:360,a:'恢复后重复提交',b:'Harness：区分动作状态与恢复',h:'peach' as const},
    ].map(p=><g key={p.a}>
      <Card x={65} y={p.y} w={210} h={55} title={p.a} hue={p.h}/>
      <Arrow
      points={[[275,p.y+27],[385,p.y+27]]}/>
      <Card x={385} y={p.y} w={350} h={55} title={p.b} hue={p.h}/>
    </g>)}
    <Caption y={470}>工具本身不能过滤时间，就交工具维护者补能力，而不是只改使用提醒</Caption>
  </>;
}

function Library() {
  return <>
    <Heading
      title="经验保存“何种情况下怎么处理”，不只保存最终答案" sub="来源需含目标、工具动作和结果；只有最终回答时先补完整轨迹"/>
    <DiagramZone x={45} y={120} w={710} h={130} title="一条可供审查的方法" hue="yellow">
      <Card x={65} y={160} w={190} h={60} title="遇到的问题" sub="日志里只看到连续重试" hue="blue"/>
      <Card x={305} y={160} w={190} h={60} title="建议动作" sub="向前寻找首次异常" hue="sage"/>
      <Card x={545} y={160} w={190} h={60} title="适用条件与来源" sub="采集已正常，窗口覆盖不足" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={65} y={335} w={670} h={90} title="创建试用库前确定范围" hue="paper">
      <Caption x={400} y={385}>正确AgentSpace与应用 + 合适起始时间 + 成功、失败与恢复轨迹</Caption>
    </DiagramZone>
    <Arrow
      points={[[400,250],[400,335]]}/>
    <Caption y={475}>不为增加条数混入过时规则；代表经验必须能回到来源证明动作与结果</Caption>
  </>;
}

function Condition() {
  return <>
    <Heading
      title="“查询不到日志就扩大窗口”有明确不适用条件" sub="同一表面症状可能来自不同原因，把条件写清才能避免扩大无效查询"/>
    <DiagramZone x={45} y={125} w={325} h={285} title="采集正常，窗口太短" hue="sage">
      <VerdictBadge x={65} y={150} ok text="可能适用历史查询方法"/>
      <Card x={70} y={220} w={275} h={65} title="首次异常发生得更早" sub="向前扩时间，核对具体故障对象" hue="blue"/>
      <Caption x={207} y={370}>来源轨迹支持这一动作确实有效</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={125} w={325} h={285} title="数据根本没有接入" hue="peach">
      <VerdictBadge x={450} y={150} ok={false} text="扩大窗口只会继续查空"/>
      <Card x={455} y={220} w={275} h={65} title="先补采集或目标来源" sub="这是接入问题，不是查法不熟" hue="peach"/>
      <Caption x={592} y={370}>由业务核方法，维护者核工具前提</Caption>
    </DiagramZone>
    <Caption y={470}>“仔细分析、正确调用工具”缺少可执行信息，应补代表性轨迹再挖掘</Caption>
  </>;
}

function Install() {
  return <>
    <Heading
      title="接入召回有五层证据，不在“安装成功”处停下" sub="使用当前库召回页提供的安装与配置，避免套用其他项目目录或经验库地址"/>
    {[
      {x:45,t:'Skill可发现',s:'访问经验库的能力'},
      {x:235,t:'配置实际生效',s:'工作目录、地址与凭证'},
      {x:425,t:'必要工具获准',s:'依目标环境开放'},
      {x:615,t:'真实查询命中',s:'查看内容与来源'},
    ].map((p,i)=><g key={p.t}>
      <StepBadge x={p.x+70} y={125} num={i+1}/>
      <Card x={p.x} y={170} w={140} h={85} title={p.t} sub={p.s} hue="blue"/>
      {i<3&&<Arrow points={[[p.x+140,212],[p.x+190,212]]}/>}
    </g>)}
    <DiagramZone x={85} y={350} w={630} h={90} title="完整业务任务中的实际使用" hue="sage">
      <Caption x={400} y={395}>召回“先找首次异常”后，Agent是否真的针对前置异常改变查询？</Caption>
    </DiagramZone>
    <Caption y={480}>调用记录 + 返回来源 + 后续行动，才支持“历史经验实际影响任务”的判断</Caption>
  </>;
}

function Diagnose() {
  return <>
    <Heading
      title="定位哪一段没接通，不把所有问题都归为阈值" sub="沿实际链路先分四类症状，再决定该改配置、权限、内容还是采用条件"/>
    {[
      {y:120,t:'没有发起查询',s:'查Skill启用、触发说明与工具权限',h:'blue' as const},
      {y:200,t:'查询失败',s:'查地址、空间、库名与凭证',h:'peach' as const},
      {y:280,t:'查询成功但为空',s:'查库中内容、表达和过滤范围',h:'yellow' as const},
      {y:360,t:'命中但未采用',s:'查Context是否收到，以及前提是否成立',h:'sage' as const},
    ].map(p=><g key={p.t}>
      <Card x={65} y={p.y} w={220} h={55} title={p.t} hue={p.h}/>
      <Arrow
      points={[[285,p.y+27],[385,p.y+27]]}/>
      <Card x={385} y={p.y} w={350} h={55} title={p.s} hue={p.h}/>
    </g>)}
    <Caption y={470}>当前条件不符时不采用历史方法，可能恰恰是正确行为</Caption>
  </>;
}

function Use() {
  return <>
    <Heading
      title="经验放进决策前，且明确它是历史参考" sub="任务规划前查询和遇到相关失败后查询，适合用业务实验比较"/>
    <Card x={45} y={130} w={190} h={75} title="当前目标与约束" sub="故障时间、服务、已知现象" hue="blue"/>
    <Card x={310} y={130} w={190} h={75} title="少量相关经验" sub="保留适用条件，去掉冗余" hue="yellow"/>
    <Card x={575} y={130} w={180} h={75} title="Agent判断是否采用" sub="条件不符允许放弃并调查" hue="sage"/>
    <Arrow
      points={[[235,167],[310,167]]}/><Arrow points={[[500,167],[575,167]]}/>
    <DiagramZone x={65} y={340} w={670} h={90} title="触发不能退化为每轮固定追加" hue="peach">
      <Caption x={400} y={390}>短任务多一次查询可能更贵，复杂排障一条方法可能节省多轮试错</Caption>
    </DiagramZone>
    <Caption y={475}>依据任务比较数量、位置、长度与触发；先从少量明确相关的经验开始</Caption>
  </>;
}

function Baseline() {
  return <>
    <Heading
      title="同模型同工具同任务，Baseline与候选还要隔离运行残留" sub="正式比较使用新会话，答案、文件和外部操作状态也要按实验要求重置"/>
    <DiagramZone x={45} y={125} w={325} h={285} title="Baseline · 不用经验" hue="blue">
      <Card x={70} y={170} w={275} h={65} title="原始任务条件A" sub="新Session、干净工作区与业务状态" hue="blue"/>
      <Card x={70} y={305} w={275} h={55} title="记录结果、过程和完整成本" hue="yellow"/>
      <Arrow
      points={[[207,235],[207,305]]}/>
    </DiagramZone>
    <DiagramZone x={430} y={125} w={325} h={285} title="候选 · 启用经验" hue="sage">
      <Card x={455} y={170} w={275} h={65} title="相同原始任务条件A" sub="不是在Baseline留下的答案上继续" hue="sage"/>
      <Card x={455} y={305} w={275} h={55} title="相同指标与证据标准验收" hue="yellow"/>
      <Arrow
      points={[[592,235],[592,305]]}/>
    </DiagramZone>
    <Caption y={470}>更换Session ID只能隔开对话，不能自动清除共享文件或已经修改的外部系统</Caption>
  </>;
}

function Factors() {
  return <>
    <Heading
      title="调召回策略，先定义这次比较哪一个因素" sub="参数不是某个演示或默认配置给定后就通用最优，最终由本业务效果决定"/>
    <DiagramZone x={45} y={120} w={710} h={115} title="相关性与数量" hue="blue">
      <Card x={65} y={155} w={300} h={55} title="更严格阈值：少噪声还是漏有效方法？" hue="blue"/>
      <Card x={425} y={155} w={300} h={55} title="一条与多条：补前提还是增阅读负担？" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={45} y={315} w={710} h={115} title="触发与输入组织" hue="sage">
      <Card x={65} y={350} w={300} h={55} title="规划前与失败后：何时改变了决策？" hue="sage"/>
      <Card x={425} y={350} w={300} h={55} title="位置与长度：精简后是否丢关键条件？" hue="peach"/>
    </DiagramZone>
    <Caption y={475}>逐项调整并保留实验差异，避免多项同时变化后无法解释收益从何而来</Caption>
  </>;
}

function Score() {
  return <>
    <Heading
      title="任务更稳定，且新增代价可接受，才有采用理由" sub="排障核根因和证据，代码核需求和测试，报告核数字和统计口径"/>
    <DiagramZone x={45} y={120} w={325} h={280} title="结果与成本一起检查" hue="yellow">
      <Caption x={207} y={175}>业务是否真正达到成功标准</Caption>
      <Caption x={207} y={245}>无效查询与重复试错有没有减少</Caption>
      <Caption x={207} y={315}>召回、阅读、工具与总费用全计入</Caption>
      <Caption x={207} y={375}>波动明显时重复运行</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={280} title="防止只对已见样本有效" hue="sage">
      <Card x={455} y={165} w={275} h={65} title="未参与本轮挖掘的同类任务" sub="采用前检查泛化效果" hue="sage"/>
      <Card x={455} y={305} w={275} h={55} title="不需要经验的任务" sub="避免普遍增加无谓召回" hue="blue"/>
    </DiagramZone>
    <Caption y={470}>命中数量不是业务收益，单次更快也不是稳定改进；保留反例继续修内容或策略</Caption>
  </>;
}

function AssetTypes() {
  return <>
    <Heading
      title="按稳定程度固化方法，让确定部分少依赖临场生成" sub="经验、Skill、SQL、Script与Workflow可以组合，但不要求同时建设"/>
    {[
      {x:45,y:130,t:'经验',s:'在特定条件下参考什么方法',h:'yellow' as const},
      {x:435,y:130,t:'Skill',s:'何时用、先确认什么、怎样验收',h:'blue' as const},
      {x:45,y:315,t:'SQL / Script / Tool',s:'参数化计算、分页、解析与汇总',h:'sage' as const},
      {x:435,y:315,t:'Workflow',s:'固定步骤与稳定异常分支',h:'lavender' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={p.y} w={320} h={110} title={p.t} hue={p.h}>
      <Caption x={p.x+160} y={p.y+65}>{p.s}</Caption>
    </DiagramZone>)}
    <Caption y={475}>先解决最大真实开销：重复写查询就先交SQL，漏验收就先修Skill</Caption>
  </>;
}

function Statistics() {
  return <>
    <Heading
      title="失败率统计先定口径，再把现场值变成参数" sub="“任务”与“失败”由业务确认，去重、计数和分组逻辑由模板或工具固定"/>
    <Card x={45} y={120} w={190} h={70} title="SQL模板" sub="应用、时间范围是参数" hue="blue"/>
    <Card x={310} y={120} w={190} h={70} title="Script / 工具" sub="分页、解析、去重与结构化结果" hue="sage"/>
    <Card x={575} y={120} w={180} h={70} title="Skill / Workflow" sub="确认、执行、核对、报告" hue="yellow"/>
    <Arrow
      points={[[235,155],[310,155]]}/><Arrow points={[[500,155],[575,155]]}/>
    <DiagramZone x={65} y={325} w={670} h={105} title="采用前换参数与异常样本检验" hue="paper">
      <Tiny x={210} y={375} w={230} label="换应用 / 时间 / 时区核对明细"/>
      <Tiny x={555} y={375} w={290} label="空数据 / 重复记录 / 字段变化"/>
    </DiagramZone>
    <Caption y={475}>最后从新任务发起完整请求，确认Agent找得到、选得对、调用结果正确</Caption>
  </>;
}

function Sheet() {
  return <>
    <Heading
      title="工作表与公式失败，修成三条能被证据逐项核对的动作" sub="原文演示案例；候选可由SkillForge生成，但保留有效方法与采用由维护者检查"/>
    {[
      {x:45,t:'写入不存在工作表',action:'先查询并确认目标',check:'避免先失败再找列表',h:'blue' as const},
      {x:295,t:'公式括号不完整',action:'提交前检查公式',check:'参数完整后再执行写入',h:'yellow' as const},
      {x:545,t:'未确认写入结果',action:'完成后回读目标单元格',check:'用真实值核对预期',h:'sage' as const},
    ].map((p,i)=><g key={p.t}>
      <StepBadge x={p.x+105} y={115} num={i+1}/>
      <DiagramZone x={p.x} y={155} w={210} h={245} title={p.t} hue={p.h}>
        <Card x={p.x+15} y={205} w={180} h={65} title={p.action} hue={p.h}/>
        <Caption x={p.x+105} y={350}>{p.check}</Caption>
      </DiagramZone>
    </g>)}
    <Caption y={475}>原失败 + 相邻成功 + 不应触发任务一起验证，避免所有任务都被额外步骤拖慢</Caption>
  </>;
}

function Recovery() {
  return <>
    <Heading
      title="重复提交的修复，必须在原故障窗口里验收" sub="业务提供重复操作记录，开发者定位中断，运行维护者修改恢复代码或配置"/>
    <DiagramZone x={45} y={120} w={710} h={130} title="恢复前区分外部行动状态" hue="paper">
      <Card x={65} y={160} w={190} h={60} title="尚未开始" sub="从原初始阶段执行" hue="blue"/>
      <Card x={305} y={160} w={190} h={60} title="已开始，结果未知" sub="查业务状态，不盲目重发" hue="yellow"/>
      <Card x={545} y={160} w={190} h={60} title="已经完成" sub="复用回执与结果" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={65} y={335} w={670} h={95} title="验证必须真正触发原问题" hue="peach">
      <Caption x={400} y={375}>提交前中断 / 提交后回执未保存 → 检查重复操作和最终业务状态</Caption>
      <Caption x={400} y={410}>上下文遗忘 → 让长任务真正发生压缩，再查目标、限制和未完成事项</Caption>
    </DiagramZone>
    <Caption y={475}>如果是Skill没加载或测试环境缺失，先修接入与环境，不用更长提示掩盖</Caption>
  </>;
}

function Automation() {
  return <>
    <Heading
      title="自动化程度增加，采用标准与负责人不能消失" sub="高频、范围清楚、结果容易检查的动作，适合优先交给系统处理"/>
    {[
      {x:45,t:'手动',a:'专家选问题',b:'维护者修改并做任务验证',h:'blue' as const},
      {x:295,t:'半自动',a:'系统挖经验与生成候选',b:'人审方案、组织实验、决定采用',h:'yellow' as const},
      {x:545,t:'受控自动',a:'规定范围内自动检查实验',b:'满足规则采用，异常交负责人',h:'sage' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={130} w={210} h={265} title={p.t} hue={p.h}>
      <Caption x={p.x+105} y={200}>{p.a}</Caption>
      <Caption x={p.x+105} y={290}>{p.b}</Caption>
    </DiagramZone>)}
    <Caption y={440}>每次采用确认：目标问题改善、原有任务不退化、代价可接受、目标Agent实际使用</Caption>
    <Caption y={480}>跨资产实验、生产发布和恢复需要接入自己的运行与交付系统</Caption>
  </>;
}

function Rollback() {
  return <>
    <Heading
      title="经验挖掘、运行召回和实际采用，需要各自的开关" sub="只暂停挖掘不会删除已经存在的经验，也不会阻止旧经验继续进入上下文"/>
    <Card x={45} y={130} w={190} h={75} title="挖掘生产链" sub="从新轨迹产生候选经验" hue="blue"/>
    <Card x={310} y={130} w={190} h={75} title="运行召回链" sub="目标Agent读取已存经验" hue="yellow"/>
    <Card x={575} y={130} w={180} h={75} title="采用行动链" sub="条件符合后改变当前行为" hue="sage"/>
    <Arrow
      points={[[235,167],[310,167]]}/><Arrow points={[[500,167],[575,167]]}/>
    <DiagramZone x={65} y={330} w={670} h={105} title="退化后按实际影响位置恢复" hue="peach">
      <Caption x={400} y={372}>缩小使用范围或停止召回采用，保留原配置与资产版本</Caption>
      <Caption x={400} y={410}>记录候选差异、实验与采用范围，反例回到Dataset继续评估</Caption>
    </DiagramZone>
    <Caption y={475}>需要能说明每项改进为什么保留，也需要能验证旧内容已不再影响目标任务</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch23-overview':[{label:'历史成功方法到新任务实际采用的断层与问题入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch23-experience':[
    {label:'重复探索 漏步骤 重复代码 恢复错误的不同改动对象',render:()=> <Target/>},
    {label:'问题 动作 条件 来源四项经验与轨迹选取范围',render:()=> <Library/>},
    {label:'扩大日志窗口的适用条件与数据未接入反例',render:()=> <Condition/>},
  ],
  'llm-ch23-recall':[
    {label:'召回Skill配置权限真实查询与完整任务行动验证',render:()=> <Install/>},
    {label:'未调用 调用失败 空结果 命中未用的四段诊断',render:()=> <Diagnose/>},
    {label:'当前任务条件与少量经验进入决策前的采用边界',render:()=> <Use/>},
  ],
  'llm-ch23-experiment':[
    {label:'无经验Baseline与候选公平比较及跨会话状态清理',render:()=> <Baseline/>},
    {label:'召回阈值 数量 触发时机 输入长度的逐项实验',render:()=> <Factors/>},
    {label:'业务效果 全部成本 留出任务与无经验需求任务核验',render:()=> <Score/>},
  ],
  'llm-ch23-assets':[
    {label:'经验 Skill SQL脚本工具与Workflow的不同职责',render:()=> <AssetTypes/>},
    {label:'失败率统计口径 参数化查询与新任务实际使用验证',render:()=> <Statistics/>},
    {label:'表格失败对应目标确认 公式检查与写入回读三条补丁',render:()=> <Sheet/>},
  ],
  'llm-ch23-adoption':[
    {label:'重复提交三状态与中断压缩真实触发验收',render:()=> <Recovery/>},
    {label:'手动 半自动 受控自动的分工与采用四问',render:()=> <Automation/>},
    {label:'挖掘 召回 实际采用三链独立控制与退化恢复',render:()=> <Rollback/>},
  ],
};
