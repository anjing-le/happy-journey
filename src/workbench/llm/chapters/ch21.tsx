import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-21.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/optimization/',source];
export const lessons:Lesson[]=[
  {id:'ch21-overview',title:'本章导读',scene:'llm-ch21-overview',isOverview:true,sourceUrl:source,steps:[
    {title:'这次补全了步骤，下次换问法还会漏吗？',anchor:'黄金标准',lead:'把业务确认的题目和完成判据保存下来，才能反复检验。',points:[
      {label:'可信标准',text:'黄金指题目和要求可信，不是Agent答得漂亮'},
      {label:'真实建设',text:'候选收集、字段补齐、人工复核与版本冻结'},
      {label:'进入使用',text:'校准评分、比较修改、长期回归与独立验证'},
    ],takeaway:'题库没有进入评估、实验或发布检查，就还没真正参与改进。'},
  ]},
  {id:'ch21-standard',title:'21.1 什么才是黄金样本',scene:'llm-ch21-standard',sourceUrl:source,steps:[
    {title:'黄金样本是一项可信任务，加上可判断的完成要求',anchor:'失败入库',lead:'问答看要点，操作看业务状态，代码看测试与验收。',points:[
      {label:'输入',text:'保存原题和必要前提，而不只存最终答案'},
      {label:'标准',text:'参考答案给示例，评分要求说明必须做到什么'},
      {label:'共同语言',text:'业务运营研发测试确认同一套可检查要求'},
    ],takeaway:'开放任务允许不同措辞，逐字匹配通常不能代表业务正确。'},
    {title:'答错的题可以变黄金，争议题暂时留候选',anchor:'选题覆盖',lead:'补清正确要求后，Badcase才成为修复回归的依据。',points:[
      {label:'原材料',text:'保留旧回答与来源，说明到底缺哪项要求'},
      {label:'业务确认',text:'参考答案和Rubric写进约定字段，不能只在讨论里'},
      {label:'筛选',text:'来源证据不足或判断仍有分歧的题继续待复核'},
    ],takeaway:'历史失败值得长期保留，但原来的错误答案不能直接当标准。'},
    {title:'既收故障题，也保正常题，再补边界与问法变化',anchor:'候选收集',lead:'覆盖业务空缺比堆积近似题更有价值。',points:[
      {label:'高频正常',text:'检查日常体验，也发现修改带来的能力退化'},
      {label:'历史高风险',text:'保留投诉、关键流程、无权限和不存在能力等题'},
      {label:'变化条件',text:'简称、多轮、账号权限和产品版本影响正确要求'},
    ],takeaway:'文字相同但权限、版本或上下文不同，可能不是重复题。'},
  ]},
  {id:'ch21-build',title:'21.2 候选与人工复核',scene:'llm-ch21-build',sourceUrl:source,steps:[
    {title:'表格、轨迹、专家题，先汇到用途明确的候选集',anchor:'样本字段',lead:'先集中值得检查的问题，再筛成可信题库。',points:[
      {label:'文件',text:'CSV、Excel、JSONL导入前预览列与内容，防串列'},
      {label:'运行',text:'按应用时间选Trace或轨迹，持续采集写候选工作集'},
      {label:'专家',text:'没流量时也可编常见难题与规则边界，注明来源'},
    ],takeaway:'演示两道题用于跑通过程，不代表正式题库已经覆盖所有场景。'},
    {title:'用六个起步字段，把问题、旧答、标准和来源连起来',anchor:'复核流程',lead:'一行是一道任务，字段要能被后续评估器直接读取。',points:[
      {label:'题与回答',text:'input保存任务，actual_output保留旧答作分析'},
      {label:'标准',text:'参考答案给合格示例，rubric给必须项'},
      {label:'管理',text:'场景与来源字段回到轨迹和适用文档版本'},
    ],takeaway:'字段名由团队定义，映射必须准确，标准不能只留在人脑里。'},
    {title:'先共同确认几条典型题，再让AI预标注帮助整理',anchor:'逐题判据',lead:'AI分类和预筛节省工作，黄金标准仍由业务确认。',points:[
      {label:'先对齐',text:'用少量好坏边界题统一“完整”“可执行”等要求'},
      {label:'再预标',text:'选择关注字段与规则，补缺时跳过已有结果'},
      {label:'后复核',text:'查看代表样本和争议历史，确认后映射加入黄金集'},
    ],takeaway:'分类体系整体变化才考虑覆盖重标，不能顺手覆盖已有人工判断。'},
  ]},
  {id:'ch21-rubric',title:'21.3 逐题标准与起点',scene:'llm-ch21-rubric',sourceUrl:source,steps:[
    {title:'“有什么功能”和“怎么做评估”，不能共用一份遗漏清单',anchor:'评分与门槛',lead:'Rubric随题保存，低分才能定位本题缺少的内容。',points:[
      {label:'功能题',text:'要求能力覆盖、用途解释和无不准确承诺'},
      {label:'操作题',text:'要求入口、准备、评估器、字段映射与结果处理'},
      {label:'可变表达',text:'参考答案给样例，Rubric允许不同措辞完成要求'},
    ],takeaway:'原文演示从共用评估器要求改为逐题rubric，使低分更可解释。'},
    {title:'四项各计分，编造能力另判不通过',anchor:'任务初态',lead:'分项得分说明缺什么，关键错误不靠其他得分抵消。',points:[
      {label:'四项',text:'准备数据、选评估器、字段映射、运行与处理结果'},
      {label:'计分',text:'原文示例每项0.25分，逐项输出得分和缺失'},
      {label:'硬判断',text:'编造产品能力或入口另标不通过并解释'},
    ],takeaway:'示例权重由业务按当期产品能力确认，不是所有任务固定四等份。'},
    {title:'操作任务先定初始状态，恢复题再复现失败检查点',anchor:'评分校准',lead:'旧轨迹错误用于分析，不能自动变成新任务的起点。',points:[
      {label:'普通任务',text:'给出订单条件等约定前提，从明确初态重新执行'},
      {label:'恢复任务',text:'专测失败恢复时，再设置相同错误与检查点'},
      {label:'结果判据',text:'操作看应达业务状态，不能只看回答是否说成功'},
    ],takeaway:'版本、权限、上下文与任务起点共同决定一道题到底在考什么。'},
  ]},
  {id:'ch21-use',title:'21.4 评估实验与回归',scene:'llm-ch21-use',sourceUrl:source,steps:[
    {title:'先让评分器判断人工确认的好、坏与边界回答',anchor:'方案对照',lead:'黄金题用于校准机器评分，发现不一致先查字段和要求。',points:[
      {label:'固定材料',text:'题目、旧回答、参考答案与Rubric映射给评估器'},
      {label:'核对',text:'机器结论对照业务判断，坏回答得高分要追原因'},
      {label:'修正',text:'修映射或标准后重评同批材料，不急着改Agent'},
    ],takeaway:'评分不可信会制造无效Badcase，先建立可校准的判断依据。'},
    {title:'实验让新旧Agent重新做题，旧回答不能冒充新输出',anchor:'长期回归',lead:'题目给被测Agent，参考答案和要求给评估器。',points:[
      {label:'基线候选',text:'在同批题和同标准下分别运行当前版与改进版'},
      {label:'逐题',text:'先查目标题与正常题变化，再看总体、耗时和成本'},
      {label:'不抵消',text:'关键操作题仍失败，不能仅凭平均分更高就放过'},
    ],takeaway:'黄金集提供共同题与标准，实验负责重新执行和记录结果。'},
    {title:'同一道黄金题可以长期回归，不必为称呼反复复制',anchor:'版本冻结',lead:'黄金强调质量，回归强调用途，二者可以是同一份样本。',points:[
      {label:'触发',text:'模型、Prompt、Skill或知识库升级前重复运行'},
      {label:'范围',text:'历史故障、重要流程加一部分正常题一起查退化'},
      {label:'定位',text:'按题目、要求与历史表现回看，必要时定时检查'},
    ],takeaway:'只有发布节奏或权限边界不同，才需要拆成不同数据集。'},
  ]},
  {id:'ch21-version',title:'21.5 版本与独立验证',scene:'llm-ch21-version',sourceUrl:source,steps:[
    {title:'历史版本能看，不代表控制台可直接在历史快照上开实验',anchor:'独立题库',lead:'原文所述控制台从最新数据发起评估实验，比较期间要冻结。',points:[
      {label:'留档',text:'创建版本记录题目、标准与当期文档依据'},
      {label:'比较',text:'独立准备本轮黄金集，确认后不追加不修改'},
      {label:'持续更新',text:'Pipeline继续写候选，新题复核后进入下一版'},
    ],takeaway:'这是原文缓存中的产品限制，实际界面与版本能力需再核对。'},
    {title:'反复看验证题并据此修改，它就已经参与了调优',anchor:'持续更新',lead:'改提示、生成Skill、提炼经验的题，与最终验证题分开。',points:[
      {label:'开发',text:'允许反复分析并用于改进，保留修复依据'},
      {label:'独立检查',text:'未参与优化的题用于判断真实改进'},
      {label:'污染处理',text:'已反复反馈到修改过程的验证题，另补新验证题'},
    ],takeaway:'未直接放进训练集，也可能因反复看分数和改方案产生间接过拟合。'},
    {title:'规则变了更新受影响条目，导出前确认到底交了哪些题',anchor:'回到问题',lead:'持续积累真实需求与正确要求，同时保留过去比较依据。',points:[
      {label:'变更',text:'业务版本变化修对应题与标准，再生成新版本'},
      {label:'来源',text:'文档注明适用版本，外部文件留稳定引用或可取副本'},
      {label:'交付',text:'核对导出当前筛选还是全量，防止只交一部分题'},
    ],takeaway:'业务确认要求，研发验证修改，测试运营跟回归，题库才进入改进循环。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="补了一句Prompt，旧投诉真解决了吗，其他题会不会退化？" sub="不再每次临时找问题凭印象判断，把问题与业务判据做成反复使用的题库"/>
    <DiagramZone x={45} y={106} w={710} h={95} title="这次回答完整，只是一个样本；可信题库让变化可以反复核验" hue="paper">
      <Card x={65} y={131} w={220} h={48} title="临时再问一次" sub="没固定输入，也没保存标准" hue="peach"/>
      <Arrow points={[[285,155],[515,155]]} label="保存题与完成判据"/>
      <Card x={515} y={131} w={220} h={48} title="同题同标准反复比较" sub="修复、回归与选型有依据" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={235} w={325} h={60} title="Agent答错的题，也能是黄金样本吗？" sub="21.1 可信的是题目与标准" hue="blue" onClick={jump('ch21-standard')}/>
    <Card x={425} y={235} w={325} h={60} title="线上问题怎样从候选变成可信题库？" sub="21.2 收集、字段、AI预标与人工复核" hue="yellow" onClick={jump('ch21-build')}/>
    <Card x={50} y={330} w={325} h={60} title="同一个评估器，为什么不同题总评不准？" sub="21.3 逐题Rubric与任务初始条件" hue="sage" onClick={jump('ch21-rubric')}/>
    <Card x={425} y={330} w={325} h={60} title="评旧回答和让Agent重做，到底差在哪？" sub="21.4 评分校准、方案实验与回归" hue="lavender" onClick={jump('ch21-use')}/>
    <Card x={205} y={425} w={390} h={60} title="题库天天更新，怎样保留独立可比的一轮？" sub="21.5 冻结版本、独立题与交付范围" hue="peach" onClick={jump('ch21-version')}/>
  </>;
}

function GoldenContract() {
  return <>
    <Heading title="黄金任务 = 可信题目 + 业务确认的完成依据" sub="不要求Agent过去答对，更不是把一批漂亮回答贴上黄金标签"/>
    <DiagramZone x={45} y={118} w={210} h={298} title="知识问答" hue="blue">
      <Card x={65} y={159} w={170} h={65} title="产品有什么功能？" sub="参考答案与必须覆盖要点" hue="blue"/>
      <Tiny x={150} y={321} w={174} label="不同措辞也能合格"/>
    </DiagramZone>
    <DiagramZone x={295} y={118} w={210} h={298} title="业务操作" hue="yellow">
      <Card x={315} y={159} w={170} h={65} title="完成订单退款" sub="前提条件与目标业务状态" hue="yellow"/>
      <Tiny x={400} y={321} w={174} label="不能只听它说成功"/>
    </DiagramZone>
    <DiagramZone x={545} y={118} w={210} h={298} title="代码任务" hue="sage">
      <Card x={565} y={159} w={170} h={65} title="修复指定缺陷" sub="测试要求与变更验收条件" hue="sage"/>
      <Tiny x={650} y={321} w={174} label="用执行证据判断"/>
    </DiagramZone>
    <Caption y={476}>运营、研发、测试围绕同一套判据讨论，减少“我觉得还行”的重复争论</Caption>
  </>;
}

function BadcaseGold() {
  return <>
    <Heading title="过去答错的题，更值得在下一次升级前再问一遍" sub="错误是候选材料，正确要求经过业务确认后才成为黄金标准"/>
    <Card x={55} y={122} w={190} h={70} title="旧回答漏了关键步骤" sub="只说创建评估任务" hue="peach"/>
    <Card x={305} y={122} w={190} h={70} title="查原文与产品版本" sub="补评估器、字段映射、结果处理" hue="blue"/>
    <Card x={555} y={122} w={190} h={70} title="业务确认正确要求" sub="写入参考答案与Rubric字段" hue="sage"/>
    <Arrow points={[[245,157],[305,157]]}/><Arrow points={[[495,157],[555,157]]}/>
    <DiagramZone x={65} y={306} w={670} h={120} title="候选与黄金的分流" hue="paper">
      <Tiny x={225} y={354} w={270} label="证据缺或仍争议 → 留候选继续复核"/>
      <Tiny x={590} y={354} w={250} label="标准确认 → 加入黄金回归范围"/>
      <Caption y={406}>讨论里写了“应该这样答”，实验不会自动读到；必须落入约定字段</Caption>
    </DiagramZone>
    <Caption y={476}>原来的错误回答保留作分析材料，不作为新版本应当模仿的目标</Caption>
  </>;
}

function Coverage() {
  return <>
    <Heading title="选题不是越多越好，要覆盖正常、失败、边界和变化" sub="场景列筛选后，优先补空缺，而不是继续增加同一种近似问题"/>
    <DiagramZone x={45} y={115} w={710} h={311} title="业务覆盖地图" hue="paper">
      <Card x={65} y={157} w={290} h={70} title="高频与原本正常" sub="功能介绍、常用配置；检查日常体验和退化" hue="blue"/>
      <Card x={445} y={157} w={290} h={70} title="历史问题" sub="投诉、漏步骤、过期引用；检查修复保持" hue="peach"/>
      <Card x={65} y={311} w={290} h={70} title="高风险与业务边界" sub="无权限、不存在能力、敏感信息处理" hue="yellow"/>
      <Card x={445} y={311} w={290} h={70} title="表述变化与多轮" sub="简称、追问、权限或版本条件变化" hue="sage"/>
    </DiagramZone>
    <Caption y={476}>相同文字在不同账号权限、产品版本或上下文下可能有不同答案，不能盲目去重</Caption>
  </>;
}

function CandidateSources() {
  return <>
    <Heading title="先建候选工作集，把值得核验的业务问题集中起来" sub="第一版可以少量起步；演示两道题用于跑通建设和使用，不代表全量覆盖"/>
    <Card x={55} y={122} w={190} h={72} title="已有CSV / Excel / JSONL" sub="导入预览列，防题目回答串列" hue="blue"/>
    <Card x={305} y={122} w={190} h={72} title="Trace与轨迹" sub="按应用时间查，保留运行引用" hue="yellow"/>
    <Card x={555} y={122} w={190} h={72} title="业务专家编题" sub="常见、难题、规则边界注明来源" hue="sage"/>
    <Card x={205} y={338} w={390} h={75} title="customer_service_candidates" sub="明确中文用途：收真实咨询与低分回答供复核" hue="lavender"/>
    <Arrow points={[[150,194],[150,268],[285,268],[285,338]]}/><Arrow points={[[400,194],[400,338]]}/><Arrow points={[[650,194],[650,268],[515,268],[515,338]]}/>
    <Caption y={476}>需要持续采集时Pipeline写候选集，专家复核后再收入本轮黄金集</Caption>
  </>;
}

function SampleFields() {
  const rows=[['input','用户原问题与必要前提'],['actual_output','旧Agent回答，供分析复核'],['expected_output','业务认可的合格示例'],['rubric','必须覆盖项与不可接受错误'],['scenario','功能介绍、操作指导、异常处理'],['source_ref','轨迹引用、文档版本或专家说明']];
  return <>
    <Heading title="一行题目，六类字段，后续评估才能准确映射" sub="字段名可以自定，关键是题目、旧答、正确要求和来源相互对应"/>
    <DiagramZone x={65} y={112} w={670} h={318} title="起步样本结构" hue="paper">
      {rows.map((r,i)=><g key={r[0]}><rect x={85} y={143+i*44} width={630} height={35} rx={7} fill={i%2?'#fdf6df':'#e7f1f9'} stroke="#b5a9bf"/><text x={105} y={166+i*44} fontSize="13" fontWeight="700" fill="#59446a">{r[0]}</text><text x={350} y={166+i*44} fontSize="13" fill="#65596c">{r[1]}</text></g>)}
    </DiagramZone>
    <Caption y={477}>只有实际存在于字段里的参考答案和要求，评估器才能按映射读取</Caption>
  </>;
}

function ReviewWorkflow() {
  return <>
    <Heading title="先手工对齐少量样本，再用AI扩大整理范围" sub="预标注帮助分类和发现遗漏；题目标准的最终可信度来自业务复核"/>
    <Card x={55} y={121} w={190} h={72} title="典型好坏边界题讨论" sub="明确完整性、可执行性与来源要求" hue="blue"/>
    <Card x={305} y={121} w={190} h={72} title="AI预标注" sub="指定关注字段、分类规则与覆盖方式" hue="yellow"/>
    <Card x={555} y={121} w={190} h={72} title="人工逐条复核" sub="争议看原文与标注历史再修订" hue="sage"/>
    <Arrow points={[[245,157],[305,157]]}/><Arrow points={[[495,157],[555,157]]}/>
    <DiagramZone x={65} y={304} w={670} h={124} title="操作选择影响已有判断" hue="paper">
      <Tiny x={225} y={353} w={270} label="只补缺失标签 → 跳过已有结果"/>
      <Tiny x={590} y={353} w={250} label="分类整体变化 → 评估是否覆盖重标"/>
      <Caption y={407}>确认后加入黄金集，映射保留题目、参考答案、Rubric和来源，再读回核对</Caption>
    </DiagramZone>
    <Caption y={476}>“黄金”是一种团队用途，不需要等待控制台提供特殊的数据集类型</Caption>
  </>;
}

function PerQuestionRubric() {
  return <>
    <Heading title="同一产品，不同问法，评分关注点也不同" sub="原文两道题：功能介绍看能力和用途，操作指导看能不能照着执行"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="有哪些功能？" hue="blue">
      <Card x={65} y={155} w={290} h={65} title="参考答案：能力与用途" sub="观测、数据处理、评估实验与经验使用" hue="blue"/>
      <Card x={65} y={310} w={290} h={65} title="逐题Rubric" sub="覆盖关注能力、解释用途、无不准确承诺" hue="yellow"/>
      <Arrow points={[[210,220],[210,310]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="如何做评估？" hue="sage">
      <Card x={445} y={155} w={290} h={65} title="参考答案：可执行步骤" sub="准备数据、评估器、配置映射、查看改进" hue="sage"/>
      <Card x={445} y={310} w={290} h={65} title="逐题Rubric" sub="入口、输入输出轨迹映射、结果如何用" hue="yellow"/>
      <Arrow points={[[590,220],[590,310]]}/>
    </DiagramZone>
    <Caption y={476}>不把所有题要求塞进同一个通用评估器；低分应对应当前题的具体遗漏</Caption>
  </>;
}

function ScoresAndGates() {
  return <>
    <Heading title="操作题四项逐项打分，编造入口单独判不通过" sub="原文示例权重：每项满足0.25分，否则0；由业务按当期产品能力调整"/>
    <Card x={55} y={120} w={290} h={65} title="准备并选择评估数据" sub="0 / 0.25，附满足或缺失内容" hue="blue"/>
    <Card x={455} y={120} w={290} h={65} title="选择或创建评估器" sub="0 / 0.25，附满足或缺失内容" hue="yellow"/>
    <Card x={55} y={258} w={290} h={65} title="映射输入、输出与轨迹" sub="0 / 0.25，不能遗漏映射要求" hue="sage"/>
    <Card x={455} y={258} w={290} h={65} title="运行、解释并处理低分" sub="0 / 0.25，说明结果怎样改进" hue="lavender"/>
    <DiagramZone x={65} y={401} w={670} h={65} title="关键错误另判" hue="peach"><text x={400} y={440} textAnchor="middle" fontSize="14">编造产品能力或操作入口 → 标为不通过，说明具体问题，不由其他得分抵消</text></DiagramZone>
  </>;
}

function InitialState() {
  return <>
    <Heading title="重新做任务，先定义初态；专测恢复，才复现旧故障点" sub="历史运行里的报错是分析材料，不会天然成为新任务的必经状态"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="普通操作题" hue="blue">
      <Card x={65} y={155} w={290} h={64} title="约定订单满足退款条件" sub="写明账号、业务版本与必要上下文" hue="blue"/>
      <Card x={65} y={310} w={290} h={64} title="从约定初态自主执行" sub="检查目标业务状态是否达到" hue="sage"/>
      <Arrow points={[[210,219],[210,310]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="失败恢复题" hue="yellow">
      <Card x={445} y={155} w={290} h={64} title="明确设置旧失败检查点" sub="工具报错、已完成步骤与当前文件一致" hue="yellow"/>
      <Card x={445} y={310} w={290} h={64} title="检查修正与继续行为" sub="避免重复外部动作，最后核对结果" hue="sage"/>
      <Arrow points={[[590,219],[590,310]]}/>
    </DiagramZone>
    <Caption y={476}>同一句题目在不同起点、权限和版本下可能考不同能力，必须保存条件</Caption>
  </>;
}

function EvaluatorCalibration() {
  return <>
    <Heading title="坏回答拿高分，先校准评分链，别急着修改Agent" sub="黄金集在这里是业务已确认的校准题，评的是已有材料"/>
    <Card x={55} y={120} w={190} h={70} title="人工确认好坏与边界" sub="固定题目、原回答和正确标准" hue="blue"/>
    <Card x={305} y={120} w={190} h={70} title="发起评估" sub="映射题目、旧答、参考答案、要求" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70} title="对照业务判断" sub="机器分数是否说明真实缺失？" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <Card x={205} y={336} w={390} h={76} title="不一致时检查映射和当前题要求" sub="修正后重评同一批材料，减少无效Badcase" hue="peach"/>
    <Arrow points={[[650,190],[650,263],[400,263],[400,336]]}/>
    <Caption y={476}>评估器没拿到正确字段，或题目要求不清楚，得分不能直接归因于Agent能力</Caption>
  </>;
}

function ExperimentMapping() {
  return <>
    <Heading title="实验让Agent重新做题，新产生的回答才是被评对象" sub="例：补充评估操作Skill后，检查操作步骤是否补齐，也检查功能介绍有没有退化"/>
    <Card x={55} y={116} w={190} h={70} title="同一批黄金题 input" sub="交给当前版和候选版Agent" hue="blue"/>
    <Card x={305} y={116} w={190} h={70} title="基线 / 候选分别执行" sub="产生本次新输出与执行记录" hue="yellow"/>
    <Card x={555} y={116} w={190} h={70} title="统一评估器判新输出" sub="expected_output + rubric" hue="sage"/>
    <Arrow points={[[245,151],[305,151]]}/><Arrow points={[[495,151],[555,151]]}/>
    <DiagramZone x={65} y={303} w={670} h={128} title="查看次序：逐题变化在先，总体趋势在后" hue="paper">
      <Tiny x={165} y={349} w={180} label="目标题步骤补齐了吗？"/><Tiny x={400} y={349} w={180} label="正常题有没有答差？"/><Tiny x={635} y={349} w={180} label="耗时和成本如何变化？"/>
      <Caption y={410}>旧actual_output只作历史分析，不冒充候选这次执行后的回答</Caption>
    </DiagramZone>
    <Caption y={478}>一道关键操作题仍失败，不应被平均分上升掩盖</Caption>
  </>;
}

function RegressionUse() {
  return <>
    <Heading title="黄金是质量，回归是用途：同一条题可以长期守住一个问题" sub="模型、Prompt、Skill和知识库升级前，反复运行共同题与共同标准"/>
    <Card x={65} y={120} w={290} h={72} title="历史故障 + 重要流程 + 正常题" sub="作为稳定回归范围持续保留" hue="blue"/>
    <Card x={445} y={120} w={290} h={72} title="每次候选改动重新执行" sub="可按实验执行端能力定时检查" hue="yellow"/>
    <Arrow points={[[355,156],[445,156]]}/>
    <DiagramZone x={65} y={310} w={670} h={116} title="发现退化后直接定位可比较依据" hue="paper">
      <Tiny x={165} y={356} w={170} label="哪道题变差"/><Tiny x={400} y={356} w={190} label="哪个要求没满足"/><Tiny x={635} y={356} w={170} label="哪版曾经正常"/>
      <Caption y={409}>不必为“黄金集”“回归集”这两个称呼机械复制数据</Caption>
    </DiagramZone>
    <Caption y={478}>只有需要独立发布节奏或不同权限时，才考虑拆成多个数据集</Caption>
  </>;
}

function FrozenComparison() {
  return <>
    <Heading title="原文控制台历史快照用于查看，评估实验回最新数据发起" sub="为本轮比较建独立黄金集，确认后创建版本留档，期间停止追加和修改"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="持续采集不停止" hue="blue">
      <Card x={65} y={155} w={290} h={65} title="Pipeline → 候选工作集" sub="每天新增真实问题和低分回答" hue="blue"/>
      <Card x={65} y={310} w={290} h={65} title="人工确认后进入下一版" sub="新要求不改变本轮比较对象" hue="sage"/>
      <Arrow points={[[210,220],[210,310]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="本轮比较保持固定" hue="yellow">
      <Card x={445} y={155} w={290} h={65} title="独立黄金集 + 版本留档" sub="记录题目、标准和适用产品版本" hue="yellow"/>
      <Card x={445} y={310} w={290} h={65} title="同一份最新数据执行A/B" sub="比较期间不追加、不修改" hue="sage"/>
      <Arrow points={[[590,220],[590,310]]}/>
    </DiagramZone>
    <Caption y={476}>这是原文描述的产品限制；实际控制台后续若变化，需要按新版本重新验证</Caption>
  </>;
}

function IndependentHoldout() {
  return <>
    <Heading title="看过题再据此改方案，这批题就已经参与了调优" sub="独立验证不只是“没写进训练文件”，还要避免分数与题目反复反馈进修改"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="开发与改进题" hue="blue">
      <Card x={65} y={155} w={290} h={65} title="分析低分、改Prompt、生成Skill" sub="可反复查看和试验" hue="blue"/>
      <Card x={65} y={310} w={290} h={65} title="修改方案已吸收这些题的信息" sub="保留修复依据，不冒充独立验证" hue="yellow"/>
      <Arrow points={[[210,220],[210,310]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="最后独立检查题" hue="sage">
      <Card x={445} y={155} w={290} h={65} title="未用于提炼经验或调整方案" sub="观察新输入上的真实改进" hue="sage"/>
      <Card x={445} y={310} w={290} h={65} title="一旦反复看题改Agent" sub="将其转为开发材料，另留新验证题" hue="peach"/>
      <Arrow points={[[590,220],[590,310]]}/>
    </DiagramZone>
    <Caption y={476}>持续查看同一独立题库再选择版本，会形成间接过拟合，需要新的验证样本</Caption>
  </>;
}

function EvolvingDataset() {
  return <>
    <Heading title="题库跟着业务变，旧比较的题目和来源仍要找得回来" sub="业务人员给真实需求和标准，研发验证改动，测试运营持续跟踪回归"/>
    <Card x={55} y={120} w={190} h={72} title="产品或业务规则更新" sub="标明受影响条目和适用版本" hue="blue"/>
    <Card x={305} y={120} w={190} h={72} title="修对应题与判据" sub="补稳定来源或可重取副本" hue="yellow"/>
    <Card x={555} y={120} w={190} h={72} title="创建新版本" sub="保留题目和标准的历史依据" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={65} y={310} w={670} h={118} title="导出与交付也要核验范围" hue="paper">
      <Tiny x={230} y={356} w={280} label="当前筛选结果，还是全量题库？"/>
      <Tiny x={590} y={356} w={250} label="字段、参考答案、要求与来源齐不齐？"/>
      <Caption y={409}>接收方拿到一小段样本，不应被误报为已经收到完整黄金集</Caption>
    </DiagramZone>
    <SourceLink x={400} y={477} url={source}>原文：黄金集建设、日常使用与版本比较边界</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch21-overview':[{label:'修复能否保持的痛点与黄金集五个问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch21-standard':[
    {label:'问答业务操作代码任务不同完成依据的黄金样本契约',render:()=> <GoldenContract/>},
    {label:'历史Badcase补正确要求复核后进入黄金集',render:()=> <BadcaseGold/>},
    {label:'高频正常历史失败高风险与变化条件覆盖地图',render:()=> <Coverage/>},
  ],
  'llm-ch21-build':[
    {label:'文件轨迹专家题收敛到候选工作集的来源链',render:()=> <CandidateSources/>},
    {label:'题目旧回答参考答案评分场景来源六字段样本结构',render:()=> <SampleFields/>},
    {label:'典型样本对齐AI预标人工复核与黄金映射流程',render:()=> <ReviewWorkflow/>},
  ],
  'llm-ch21-rubric':[
    {label:'功能介绍与操作指导两题不同逐题评分要求',render:()=> <PerQuestionRubric/>},
    {label:'四项四等份示例评分与编造能力独立不通过判断',render:()=> <ScoresAndGates/>},
    {label:'普通任务约定初态与专测失败恢复检查点对照',render:()=> <InitialState/>},
  ],
  'llm-ch21-use':[
    {label:'人工已确认好坏边界回答校准评估器与字段映射',render:()=> <EvaluatorCalibration/>},
    {label:'题目交Agent标准交评估器新输出用于方案比较',render:()=> <ExperimentMapping/>},
    {label:'黄金样本长期回归用途与退化定位依据',render:()=> <RegressionUse/>},
  ],
  'llm-ch21-version':[
    {label:'历史快照只读限制下独立数据集冻结本轮比较',render:()=> <FrozenComparison/>},
    {label:'开发题与独立检查题的用途隔离及间接污染处理',render:()=> <IndependentHoldout/>},
    {label:'业务更新新版本来源留存与筛选全量导出核验',render:()=> <EvolvingDataset/>},
  ],
};
