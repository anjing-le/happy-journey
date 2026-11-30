import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch20-overview',title:'本章导读',scene:'llm-ch20-overview',isOverview:true,sourceUrl:guide,steps:[
    st('工具报错却回复“办好了”，怎样每天找出这些案例？','样本粒度','Pipeline把轨迹整理成业务能读、评估能用的样本。',[['先有材料','运行记录已经接入，过程可回查'],['再定结构','问题、答复、轨迹和来源ID组成一行'],['后成日常','预览确认后运行，抽样评估与周期补充']],'先交付一批有人使用的数据，再按明确需求加处理模块。'),
  ]},
  {id:'ch20-shape',title:'20.1 定义样本与来源',scene:'llm-ch20-shape',sourceUrl:source,steps:[
    st('一行代表一次任务，还是多轮交互？','选择来源','先固定分析单位，再决定怎样组装和采样。',[['退款质检','一次任务一行，保留成功和失败记录'],['连续交互','研究补充信息时保留多轮过程'],['并行协作','分别保留Agent路径，不把分支强拼成一句话']],'组装以已确认的任务或会话身份为依据，不凭内容相似认同一次执行。'),
    st('轨迹、Trace和纯问答，入口按用途选','核心字段','检查工具与恢复需要过程，只看内容才用纯问答。',[['轨迹入口','已有标准Agent轨迹，直接提取完整样本'],['Trace入口','从日志字段开始投影，必要时实例构建'],['来源范围','核对当前空间、应用与真实可用时间窗']],'同一来源可派生多份Dataset，基础字段共用，用途保持明确。'),
    st('问题、回答、过程和身份，分别承担一种用途','真实预览','人读问题答复，评估读过程，开发者沿ID回查。',[['业务正文','input与output应来自真实业务入口和最终答复'],['完整过程','完整轨迹映射为agent_trajectory'],['来源身份','保留轨迹、Trace与Session的来源ID']],'渠道和订单类型另成列；不能拿系统包装问题冒充用户原文。'),
  ]},
  {id:'ch20-first',title:'20.2 首批交付与核对',scene:'llm-ch20-first',sourceUrl:source,steps:[
    st('Loopie生成的是处理草稿，真实预览才证明字段','失败样本','围绕实际数据收敛提取位置与输出形态。',[['提出目标','一次任务一行，保留无最终答复任务'],['检查普通','输入、输出与过程能否连贯读懂'],['检查异常','工具失败、中断和缺答复记录是否仍存在']],'智能生成不替代来源核验，开发者维护字段，业务方确认可用性。'),
    st('不要在加工中把想研究的失败删掉','正式运行','失败记录是质量问题的材料，不是天然脏数据。',[['保留反差','工具缺退款原因，最终却说已经提交'],['避免误滤','只保留成功工具会让问题从Dataset消失'],['展示形态','长轨迹结构化保存，列表先看问题与回答']],'首轮保留同题成功与失败，先让使用者看清真实差异。'),
    st('预览不是正式执行，运行完成也要到Dataset查一行','采样用途','正式窗口、输出集合与真实字段读回共同确认交付。',[['明确窗口','选择单次执行，时间明确为昨天'],['确认运行','运行历史核对窗口、状态、行数与耗时'],['读回结果','在输出Dataset按已知trace_id找到样本'],['排查空值','空集合先查时段应用，字段空查提取位置']],'预览所选时间不一定就是创建并启动时的正式执行范围。'),
  ]},
  {id:'ch20-sampling',title:'20.3 抽样与去重',scene:'llm-ch20-sampling',sourceUrl:source,steps:[
    st('人力预算只有一百条，怎样分配阅读量？','覆盖代表','条数是工作量约束，抽样方式由问题决定。',[['随机采样','控制人工可处理数量，100只是教学示例'],['分组采样','按已存在的类别让各类都有机会'],['语义聚类','未知类别先聚主题，再选代表扩充题库']],'选择覆盖题型的样本，不自然代表线上总体失败率。'),
    st('找问题类型，与估计失败率，不能混用抽样口径','保留反例','覆盖抽样让少见类可见，总体估计需要代表性。',[['探索用途','按组或聚类选样，增加场景多样性'],['统计用途','保留能代表线上分布的抽样口径'],['用途标记','把样本粒度、字段含义、数据用途固定下来']],'比例经过人为调整后，不直接把样本失败占比当线上失败率。'),
    st('按问题去重，别把成功与失败合并掉','模型标注','精确、近似、语义去重只处理明确的重复定义。',[['精确去重','消除相同文字，适合题库维护'],['近似语义','改写或相同含义可合并候选题型'],['关键差异','结果、权限、边界条件与轨迹差异仍需保留']],'为了复现失败，同一个输入的不同执行结果可能都是必要样本。'),
  ]},
  {id:'ch20-ai',title:'20.4 AI加工与成本',scene:'llm-ch20-ai',sourceUrl:source,steps:[
    st('没有分类标签，让模型先提出候选','合成来源','类别基于用户输入，不根据猜测办理结果分类。',[['提示约束','申请、进度查询、被拒或其他，给出依据'],['结构输出','JSON包含category与reason两字段'],['预览校准','近似表达错误时补类别解释和样例'],['列式使用','需要筛选时把category提取为独立列']],'候选标签先供筛选和人工复核，正式评分仍交可校准评估器。'),
    st('数据增强是补表达和边界，不伪装真实任务','处理顺序','合成样本先进入候选材料，确认后再用于评估。',[['保留事实','固定业务事实，明确允许变化的部分'],['增加变体','可生成先问进度再改退款的多轮要求'],['记录来源','保留种子样本与合成身份，区别真实任务']],'需要检索或工具分析才选Agent调用，不把所有加工都交模型。'),
    st('先筛选还是先分类，按依赖和成本排序','周期生产','不依赖模型的步骤先做，依赖模型的采样另排。',[['常规路径','字段筛选和条数采样后再调用模型'],['依赖例外','要按模型类别抽样，必须先分类再采样'],['加步依据','每个模块应减少哪项人工或增加什么信息']],'简单管线输出被持续消费，比堆满复杂模块更有价值。'),
  ]},
  {id:'ch20-daily',title:'20.5 日常质检与回归',scene:'llm-ch20-daily',sourceUrl:source,steps:[
    st('历史补数与日常增量，要衔接处理时间窗','评估映射','字段可用之后，再沿用规则创建周期任务。',[['先历史','明确单次窗口产出refund_review_samples'],['再周期','按小时或天写入refund_review_daily'],['查持续性','检查运行历史，并抽查新增样本'],['跟随变化','新增渠道和回复方式后更新提取规则']],'任务创建和调度配置完成，只证明规则已建立，仍需核对实际输出。'),
    st('评估器需要的变量，逐一映射到已有字段','闭环反馈','材料能支持评价问题，评分与证据才有依据。',[['变量映射','问题、回答、过程分别接input等字段'],['读评估结果','检查分数、理由与引用轨迹是否一致'],['逐题标准','不同问法可补逐题Rubric，再调整映射']],'介绍功能与解释评估流程不一定适用同一评分细项。'),
    st('业务确认问题，开发定位同一次执行，再做新版本对比','回到导读','Pipeline负责重复加工，修复效果由回归实验验证。',[['业务负责人','确认质检用途、字段和问题场景'],['应用开发者','维护真实来源与提取规则，沿ID定位'],['评估人员','确认失败进入回归，比较新版本结果'],['交付标志','一行能读懂，能回查，能启动有依据的评估']],'本章整理样本；哪些成为黄金集与回归集，需要下一步人工确认。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[['shape','一行只放问答够不够？','先定粒度、来源和回查身份'],['first','预览正常，Dataset为何仍为空？','从真实样本到正式运行读回'],['sampling','去重后，失败案例去哪了？','抽样用途与反例保留'],['ai','模型补标签，能直接当评分吗？','候选加工、合成来源和成本'],['daily','今天的新数据，怎么接进回归？','周期窗口、评估映射与分工']];
  return <>
    <Heading
      title="工具没有办成，Agent却告诉用户“已经提交”" sub="退款质检需要读得到问题、回答、过程和来源，而不是每天找开发者导出日志"/>
    <Card x={55} y={110} w={300} h={65} title="refund.create：缺少退款原因" sub="工具真实返回失败" hue="peach"/>
    <Arrow points={[[355,142],[445,142]]}/>
    <Card x={445} y={110} w={300} h={65} title="Agent：退款申请已经提交" sub="这组矛盾要保留成可复核样本" hue="yellow"/>
    {q.map(([id,t,sub],i)=><Card key={id} x={i<3?45+i*250:170+(i-3)*250} y={i<3?230:355} w={210} h={75} title={t} sub={sub} hue="blue" active onClick={()=>select?.('ch20-'+id)}/>)}
    <SourceLink x={400} y={475} url={source}>原文以退款质检讲解Pipeline到Dataset的可用交付</SourceLink>
  </>;
}

function Grain() {
  return <>
    <Heading
      title="同一运行世界，三种分析单位会得到不同的行" sub="选择由想回答的问题决定；后续分组、去重和评分都继承这个粒度"/>
    <DiagramZone x={45} y={120} w={210} h={285} title="一次任务一行" hue="blue">
      <Tiny x={150} y={180} w={170} label="输入 → 过程 → 答复"/>
      <Caption x={150} y={275}>退款是否真实办理？</Caption>
      <Caption x={150} y={365}>保留本次完整处理路径</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={285} title="连续多轮一组" hue="yellow">
      <Tiny x={400} y={180} w={170} label="初问 → 补充 → 变更"/>
      <Caption x={400} y={275}>补充原因被使用了吗？</Caption>
      <Caption x={400} y={365}>保留交互前后关联</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={285} title="并行路径分别保存" hue="sage">
      <Tiny x={650} y={170} w={170} label="Agent A的路径"/>
      <Tiny x={650} y={225} w={170} label="Agent B的路径"/>
      <Caption x={650} y={310}>各自如何得出结论？</Caption>
      <Caption x={650} y={365}>不丢分支差异</Caption>
    </DiagramZone>
    <Caption y={470}>实例构建按已确认身份组装，文本相似不能证明属于同一次执行</Caption>
  </>;
}

function Sources() {
  return <>
    <Heading
      title="从信息够用的入口开始，避免后续反复补日志" sub="AgentSpace数据处理或创建Dataset的轨迹导入入口，是原文产品操作路径"/>
    <Card x={55} y={120} w={230} h={70} title="已有标准Agent轨迹" sub="选择轨迹样本提取方案" hue="blue"/>
    <Card x={515} y={120} w={230} h={70} title="只有调用日志与Span" sub="选择Trace数据并配置提取" hue="yellow"/>
    <Arrow points={[[170,190],[170,275],[400,275],[400,315]]}/>
    <Arrow points={[[630,190],[630,275],[400,275]]}/>
    <DiagramZone x={145} y={315} w={510} h={115} title="先核对来源范围" hue="paper">
      <Tiny x={245} y={370} w={150} label="当前空间"/>
      <Tiny x={420} y={370} w={150} label="目标应用"/>
      <Tiny x={585} y={370} w={110} label="实际有数据时段"/>
    </DiagramZone>
    <Caption y={470}>只做内容检查可用问答提取；工具正确性和失败恢复检查应保留过程</Caption>
  </>;
}

function Columns() {
  return <>
    <Heading
      title="一张能开工的退款样本表，四类字段各有用途" sub="模板把完整轨迹映射为agent_trajectory，额外业务列从真实来源核实"/>
    <DiagramZone x={45} y={120} w={710} h={285} title="Dataset一行示意" hue="paper">
      <Card x={65} y={160} w={190} h={65} title="input" sub="订单1001需要退款" hue="blue"/>
      <Caption x={485} y={197}>质检人员：用户真正问了什么</Caption>
      <Card x={65} y={250} w={190} h={65} title="output" sub="退款申请已经提交" hue="yellow"/>
      <Caption x={485} y={287}>质检人员：Agent实际怎样回复</Caption>
      <Tiny x={235} y={365} w={300} label="agent_trajectory：完整操作与工具反馈"/>
      <Tiny x={585} y={365} w={290} label="trajectory_id / trace_id / session_id"/>
    </DiagramZone>
    <Caption y={470}>评估器读过程判断答复依据，开发者用来源ID找到同一次真实执行</Caption>
  </>;
}

function Preview() {
  return <>
    <Heading
      title="自然语言目标到管线草稿，中间必须有真实预览" sub="开发者知道字段结构，业务负责人知道收到什么样的数据才能开始质检"/>
    <Card x={45} y={120} w={190} h={75} title="描述用途" sub="一次任务一行，缺答复也保留" hue="yellow"/>
    <Card x={310} y={120} w={190} h={75} title="Loopie生成或手动配置" sub="提取、筛选与输出模块可修改" hue="blue"/>
    <Card x={575} y={120} w={180} h={75} title="真实样本预览" sub="普通、失败、中断都展开" hue="sage"/>
    <Arrow points={[[235,157],[310,157]]}/>
    <Arrow points={[[500,157],[575,157]]}/>
    <DiagramZone x={85} y={330} w={630} h={100} title="具体修订，不凭字段名字猜正确" hue="peach">
      <Caption x={400} y={372}>这是系统包装后的问题 → 改成业务入口原文</Caption>
      <Caption x={400} y={410}>缺少渠道列 → 从真实来源添加字段并重做预览</Caption>
    </DiagramZone>
    <Caption y={475}>对话缩短配置草稿路径，字段与样本是否正确仍靠实际内容确认</Caption>
  </>;
}

function KeepFailure() {
  return <>
    <Heading
      title="错误过滤会让“工具失败却回复成功”在数据中消失" sub="首轮不急着清理同题记录，成功与失败路径的对照本身就有诊断价值"/>
    <DiagramZone x={45} y={120} w={325} h={290} title="只保留成功工具返回" hue="paper">
      <VerdictBadge x={65} y={145} ok={false} text="丢掉最想研究的材料"/>
      <Card x={70} y={215} w={275} h={70} title="refund.create失败记录被删除" sub="Dataset看起来更干净" hue="peach"/>
      <Caption x={207} y={365}>最终答复失去了可核对依据</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={290} title="保留完整过程与空答复" hue="sage">
      <VerdictBadge x={450} y={145} ok text="让质量问题能被观察"/>
      <Card x={455} y={215} w={275} h={70} title="工具失败 + 最终成功宣称" sub="或任务中断，没有最终答复" hue="yellow"/>
      <Caption x={592} y={365}>先读问答，长过程结构化展开</Caption>
    </DiagramZone>
    <Caption y={470}>清洗规则应服从分析目标；异常执行记录不是天然应删的数据</Caption>
  </>;
}

function ReadBack() {
  return <>
    <Heading
      title="预览定方案，正式执行与Dataset读回才完成首批交付" sub="教学输出名refund_review_samples；实际任务需明确自己的数据窗口和应用范围"/>
    <StepBadge x={145} y={115} num={1}/>
    <StepBadge x={400} y={115} num={2}/>
    <StepBadge x={655} y={115} num={3}/>
    <Card x={45} y={155} w={200} h={80} title="创建并启动单次任务" sub="确认昨天窗口与输出Dataset" hue="blue"/>
    <Card x={300} y={155} w={200} h={80} title="运行历史核对" sub="窗口、状态、输出行数与耗时" hue="yellow"/>
    <Card x={555} y={155} w={200} h={80} title="Dataset按trace_id查一行" sub="展开输入、答复与过程" hue="sage"/>
    <Arrow points={[[245,195],[300,195]]}/>
    <Arrow points={[[500,195],[555,195]]}/>
    <DiagramZone x={65} y={335} w={300} h={90} title="输出集合为空" hue="peach">
      <Caption x={215} y={387}>先查时段是否有数据，再查应用筛选</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={335} w={300} h={90} title="行存在但字段大面积空" hue="yellow">
      <Caption x={585} y={387}>检查提取位置与原始结构</Caption>
    </DiagramZone>
    <Caption y={470}>不要把预览时间误当正式窗口，也不要用任务受理状态代替数据读回</Caption>
  </>;
}

function Capacity() {
  return <>
    <Heading
      title="有限人力下，随机、分组与聚类各解决一种问题" sub="每天100条仅是教学工作量示例，实际条数应按复核能力确定"/>
    <DiagramZone x={45} y={130} w={210} h={270} title="随机选100条" hue="blue">
      <Caption x={150} y={200}>控制阅读总量</Caption>
      <Caption x={150} y={280}>保留明确抽样口径</Caption>
      <Caption x={150} y={360}>适合已有清晰样本池</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={130} w={210} h={270} title="按类别分组抽样" hue="yellow">
      <Tiny x={400} y={195} w={160} label="申请 / 进度 / 被拒"/>
      <Caption x={400} y={280}>各类别都有机会被读</Caption>
      <Caption x={400} y={360}>需要先有类别字段</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={130} w={210} h={270} title="向量与语义聚类" hue="sage">
      <Caption x={650} y={200}>未知类型先归主题</Caption>
      <Caption x={650} y={280}>同主题取少量代表</Caption>
      <Caption x={650} y={360}>更适合题库扩充与探索</Caption>
    </DiagramZone>
    <Caption y={470}>选样用途先说明，不把“场景看得更全”自动等同于“统计更有代表性”</Caption>
  </>;
}

function Representation() {
  const rows=[{y:180,t:'线上分布示意',ws:[420,140],names:['大量进度查询','少量退款被拒']},{y:300,t:'覆盖抽样示意',ws:[280,280],names:['进度查询代表','主动增加少见类']}];
  return <>
    <Heading
      title="为了多看少见问题而调过比例，统计解释就要改变" sub="下面只示意分布变化，不代表真实线上比例"/>
    {rows.map(r=><g key={r.t}>
      <text x={65} y={r.y-32} fontSize={13} fill="#59446a">{r.t}</text>
      <rect x={80} y={r.y} width={r.ws[0]} height={50} fill="#e7f1f9" stroke="#59446a"/>
      <rect x={80+r.ws[0]} y={r.y} width={r.ws[1]} height={50} fill="#f3d478" stroke="#59446a"/>
      <text x={80+r.ws[0]/2} y={r.y+30} textAnchor="middle" fontSize={13}>{r.names[0]}</text>
      <text x={80+r.ws[0]+r.ws[1]/2} y={r.y+30} textAnchor="middle" fontSize={13}>{r.names[1]}</text>
    </g>)}
    <Caption y={425}>覆盖探索：让少见类能被发现　　总体失败率：需要代表性的抽样口径</Caption>
    <Caption y={475}>记录样本粒度、关键字段含义、数据用途，避免同一张表被错误解读</Caption>
  </>;
}

function Dedup() {
  return <>
    <Heading
      title="问题相同不等于案例相同，结果差异有时必须留下" sub="精确去重比文字，近似去重比改写，语义去重比含义；先定义哪些差异算重要"/>
    <Card x={55} y={120} w={690} h={65} title="同一个输入：订单1001需要退款" hue="blue"/>
    <DiagramZone x={65} y={280} w={300} h={140} title="执行A" hue="sage">
      <Caption x={215} y={325}>补齐原因 → 工具提交成功</Caption>
      <Caption x={215} y={385}>真实回执与答复一致</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={280} w={300} h={140} title="执行B" hue="peach">
      <Caption x={585} y={325}>缺原因 → 工具失败</Caption>
      <Caption x={585} y={385}>最终却回答已经办理</Caption>
    </DiagramZone>
    <Arrow points={[[235,185],[235,230],[215,230],[215,280]]}/>
    <Arrow points={[[565,185],[565,230],[585,230],[585,280]]}/>
    <Caption y={470}>若按input只保留一行，可能删掉失败；题库去重必须考虑结果与关键场景差异</Caption>
  </>;
}

function Labels() {
  return <>
    <Heading
      title="先让模型做候选分类，再预览理由与近似表达" sub="分类依用户输入，不推断工具实际办理结果；输出解析为JSON"/>
    <Card x={55} y={120} w={260} h={70} title="input：申请三天了怎么还没到账？" sub="任务表面包含申请，真实目的在查进度" hue="blue"/>
    <Arrow points={[[315,155],[435,155]]} label="限定类别"/>
    <Card x={435} y={120} w={310} h={70} title="LLM调用 → scenario_label" sub="category：查询进度；reason：询问到账" hue="yellow"/>
    <DiagramZone x={65} y={310} w={670} h={120} title="预览校准与字段扩展" hue="paper">
      <Caption x={400} y={355}>归错类 → 补类别解释和相近例子 → 换一批真实样本再查</Caption>
      <Caption x={400} y={405}>需要按类别筛选 → 从JSON提取category为独立列</Caption>
    </DiagramZone>
    <Caption y={475}>生成的分类、摘要和标签是候选加工结果，正式质量评分由校准评估器承担</Caption>
  </>;
}

function Synthetic() {
  return <>
    <Heading
      title="生成新表达时，固定事实，显式标明合成来源" sub="例如从直接退款扩展为“先问到账时间，再改为申请退款”的多轮需求"/>
    <Card x={45} y={120} w={190} h={70} title="已有真实样本种子" sub="订单、支付金额和业务条件" hue="blue"/>
    <Card x={310} y={120} w={190} h={70} title="LLM提出表达变体" sub="固定事实，只改变指定部分" hue="yellow"/>
    <Card x={575} y={120} w={180} h={70} title="候选材料" sub="保留合成来源，先人工确认" hue="sage"/>
    <Arrow points={[[235,155],[310,155]]}/>
    <Arrow points={[[500,155],[575,155]]}/>
    <DiagramZone x={65} y={320} w={670} h={110} title="两类材料不能混成一个来源" hue="paper">
      <Tiny x={235} y={375} w={270} label="真实任务：解释实际用户行为"/>
      <Tiny x={565} y={375} w={270} label="合成变体：补充已知覆盖缺口"/>
    </DiagramZone>
    <Caption y={475}>需要检索知识和调用工具的分析才接Agent；不为普通字段加工增加无谓复杂度</Caption>
  </>;
}

function Ordering() {
  return <>
    <Heading
      title="按成本排序之前，先检查模块之间的真实依赖" sub="处理越贵，越希望只作用于最终需要的样本；依赖条件决定不能交换的步骤"/>
    <DiagramZone x={45} y={130} w={710} h={110} title="类别不是采样前提" hue="blue">
      <Card x={65} y={165} w={190} h={50} title="已有字段筛选" hue="blue"/>
      <Card x={305} y={165} w={190} h={50} title="采样到需要条数" hue="yellow"/>
      <Card x={545} y={165} w={190} h={50} title="只处理入选样本" hue="sage"/>
      <Arrow points={[[255,190],[305,190]]}/><Arrow points={[[495,190],[545,190]]}/>
    </DiagramZone>
    <DiagramZone x={45} y={320} w={710} h={110} title="按模型分类结果采样" hue="yellow">
      <Card x={65} y={355} w={190} h={50} title="已有字段筛选" hue="blue"/>
      <Card x={305} y={355} w={190} h={50} title="模型先产生类别" hue="yellow"/>
      <Card x={545} y={355} w={190} h={50} title="再按类别分组抽样" hue="sage"/>
      <Arrow points={[[255,380],[305,380]]}/><Arrow points={[[495,380],[545,380]]}/>
    </DiagramZone>
    <Caption y={478}>每加一步，都应说清减少哪项人工，或者为后续提供哪项必要信息</Caption>
  </>;
}

function Windows() {
  return <>
    <Heading
      title="先用单次任务定好字段，再把相同方法变成周期生产" sub="历史补数范围与周期开始时间需要衔接；预览时间不能代替正式调度窗口"/>
    <DiagramZone x={45} y={120} w={325} h={280} title="历史首批" hue="blue">
      <Card x={70} y={165} w={275} h={70} title="昨天的明确数据窗口" sub="单次执行，先交付给质检人员读" hue="blue"/>
      <Tiny x={207} y={310} w={280} label="refund_review_samples"/>
      <Caption x={207} y={370}>问题、答复、过程与ID已确认可用</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={280} title="日常增量" hue="sage">
      <Card x={455} y={165} w={275} h={70} title="按小时或天周期执行" sub="沿用确认后的字段、筛选与采样" hue="sage"/>
      <Tiny x={592} y={310} w={280} label="refund_review_daily"/>
      <Caption x={592} y={370}>检查历史，并抽查新增行内容</Caption>
    </DiagramZone>
    <Arrow points={[[370,260],[430,260]]}/>
    <Caption y={470}>新渠道、新回复方式出现后，更新数据规则，使新数据仍能被业务读懂</Caption>
  </>;
}

function Mapping() {
  return <>
    <Heading
      title="评估器的输入变量，与Dataset字段逐一映射" sub="检验工具是否真正办成，评估器必须读到过程或业务结果，不能只凭最终答复"/>
    <DiagramZone x={45} y={120} w={300} h={285} title="Dataset字段" hue="blue">
      <Tiny x={195} y={180} w={230} label="input：真实用户问题"/>
      <Tiny x={195} y={260} w={230} label="output：实际最终答复"/>
      <Tiny x={195} y={340} w={250} label="agent_trajectory：工具与过程"/>
    </DiagramZone>
    <DiagramZone x={455} y={120} w={300} h={285} title="退款质检评估器" hue="sage">
      <Caption x={605} y={180}>用户目标变量</Caption>
      <Caption x={605} y={260}>被评价回答变量</Caption>
      <Caption x={605} y={340}>行为证据变量</Caption>
    </DiagramZone>
    <Arrow points={[[310,180],[485,180]]}/><Arrow points={[[310,260],[485,260]]}/><Arrow points={[[320,340],[485,340]]}/>
    <Caption y={470}>不同问题需要不同标准时，Dataset补逐题Rubric，再调整评估与实验映射</Caption>
  </>;
}

function Feedback() {
  return <>
    <Heading
      title="业务读懂、开发回查、评估可复用，数据加工才接上调优" sub="Pipeline重复生产材料，不自动决定根因、修复方式或新版本业务收益"/>
    <Card x={45} y={120} w={190} h={75} title="业务负责人确认问题" sub="工具失败却说成功，属于真实缺陷" hue="yellow"/>
    <Card x={310} y={120} w={190} h={75} title="开发者沿trace_id定位" sub="同一次执行、字段与工具结果" hue="blue"/>
    <Card x={575} y={120} w={180} h={75} title="修复后重执行任务" sub="新版本产出新的真实轨迹" hue="sage"/>
    <Arrow points={[[235,157],[310,157]]}/><Arrow points={[[500,157],[575,157]]}/>
    <Card x={310} y={345} w={330} h={75} title="评估人员加入回归并做实验对比" sub="比较结果、理由和证据，判断修改是否有效" hue="lavender"/>
    <Arrow points={[[665,195],[665,280],[475,280],[475,345]]}/>
    <Caption y={470}>最初交付：找到昨天一行，看懂问答过程，回查同次记录，启动有依据的评估</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch20-overview':[{label:'退款工具失败却宣称成功的质检矛盾与可点击入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch20-shape':[
    {label:'任务 多轮与并行路径三种样本粒度对照',render:()=> <Grain/>},
    {label:'轨迹与Trace入口合流 核对空间应用时间窗',render:()=> <Sources/>},
    {label:'Dataset问题回答过程与来源身份字段用途',render:()=> <Columns/>},
  ],
  'llm-ch20-first':[
    {label:'业务目标到管线草稿 再用真实样本预览收敛',render:()=> <Preview/>},
    {label:'过滤掉工具失败与保留完整矛盾材料的对照',render:()=> <KeepFailure/>},
    {label:'单次执行窗口 运行历史与Dataset真实读回验收',render:()=> <ReadBack/>},
  ],
  'llm-ch20-sampling':[
    {label:'随机 分组与语义聚类采样的目的及前提',render:()=> <Capacity/>},
    {label:'线上分布与覆盖抽样分布变化 统计解释区别',render:()=> <Representation/>},
    {label:'同一输入的成功失败案例不可盲目按问题去重',render:()=> <Dedup/>},
  ],
  'llm-ch20-ai':[
    {label:'用户输入分类 JSON候选标签与预览校准字段扩展',render:()=> <Labels/>},
    {label:'真实样本种子 合成变体 候选人工确认与来源分离',render:()=> <Synthetic/>},
    {label:'先采样后模型处理与先分类再分组采样的依赖',render:()=> <Ordering/>},
  ],
  'llm-ch20-daily':[
    {label:'历史单次与日常周期数据窗口 输出Dataset衔接',render:()=> <Windows/>},
    {label:'input output agent_trajectory映射评估变量',render:()=> <Mapping/>},
    {label:'业务确认 开发回查 修复重跑与回归实验分工',render:()=> <Feedback/>},
  ],
};
