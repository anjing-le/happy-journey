import type {Lesson} from '../../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,VerdictBadge,type IllustrationPages} from '../../shared';
const base='https://aliyun.github.io/ai-agent-handbook/cases/jev/';
export const sourceUrls:string[]=[base+'hiroute.html',base+'hiroute-local-d3.html',base+'decision-model-evals.html',base+'agenticops-decision-models.html'];
export const lessons:Lesson[]=[
  {id:'ch29-jev-hiroute',title:'HiRoute阶段路由',scene:'llm-ch29-jev-hiroute',sourceUrl:sourceUrls[0],steps:[
    {title:'当前做什么、有多难、上阶段怎样，分成独立问题',anchor:'阶段证据',lead:'分类找分支，程度选能力，历史评价触发接力。',points:[{label:'当前',text:'Choice区分类别，类内Score评估需要多强能力'},{label:'历史',text:'独立评上阶段目标与产出，新增要求不倒扣旧分'},{label:'采用',text:'一次请求多题，返回后由HiRoute按阈值选择模型组'}],takeaway:'同轮工具续接通常沿用模型以保缓存，新消息等决策点再判断。'},
    {title:'“没做好”和“看不清”，不能都拿来触发低分保护',anchor:'实测范围',lead:'评分要绑定完整的目标阶段与当时标准，证据不足时弃用评分。',points:[{label:'定位',text:'stage、branch、turn和原目标标明评哪段工作'},{label:'证据',text:'目标记录完整与整体历史有缺口分别记录'},{label:'接力',text:'有效低分且问题仍相关时，简单工作也可升级主力'}],takeaway:'completed只表示一轮结束，粗粒度工具状态不等于测试或任务验收。'},
    {title:'节约成本与无人执行演示，要分别保留任务和对照范围',anchor:'本地决策',lead:'公开实验支持具体路由组合，不承诺任意任务同样收益。',points:[{label:'实操',text:'先测连接，再发布绑定决策版本的计划，观察实际模型'},{label:'扩展',text:'自定义服务转换决策格式，阈值选组仍归HiRoute'},{label:'验证',text:'对照质量成本耗时，计入决策调用重试与最终执行'}],takeaway:'路由评价不是执行验收；报错、无阶段和不完整证据各走明确回退。'},
  ]},
  {id:'ch29-jev-local',title:'本地d3与云端接力',scene:'llm-ch29-jev-local',sourceUrl:sourceUrls[1],steps:[
    {title:'路由也留在内网，避免为问“要不要上云”先把内容上云',anchor:'演示边界',lead:'本地决策与工作模型分开部署，困难轮次才调云端主力。',points:[{label:'拓扑',text:'HiRoute调用本地d3，常规Qwen本地，主力在云端'},{label:'边界',text:'一旦升级，发送的历史可包含此前本地内容'},{label:'成本',text:'决策模型常驻显存与工作模型分别占资源，不是免费判断'}],takeaway:'原文“本地”指内网GPU节点，不代表笔记本可部署，也不构成隐私隔离。'},
    {title:'门禁失败看起来简单，历史低分仍可以触发升级',anchor:'自动评测',lead:'小规模脚本演示跑通逐轮接力，不等同无人值守系统评测。',points:[{label:'触发',text:'简单概率与上阶段胜任分独立，低分保护优先补不足'},{label:'证据范围',text:'原文十一轮由人逐消息推进，最终测试和诊断门禁通过'},{label:'缺口',text:'部分升级缺记录原因，d3-mini只测接口未测会话路由'}],takeaway:'阶段内多请求沿用一次决策；能降回本地不证明全部真实工作均适用。'},
  ]},
  {id:'ch29-jev-evals',title:'阈值与概率校准',scene:'llm-ch29-jev-evals',sourceUrl:sourceUrls[2],steps:[
    {title:'默认0.5阈值，不代表业务误报漏报的最优平衡',anchor:'校准与排序',lead:'先定查准率和召回率底线，再用独立折验证工作点。',points:[{label:'业务',text:'查准率控误报，召回率控漏报，权重随风险选择'},{label:'交叉验证',text:'训练折选阈值，未参与选择的验证折报告结果'},{label:'不达标',text:'整条曲线达不到双门槛就报告无解，不偷偷放宽'}],takeaway:'P/R都达到某百分比，不等于把单题概率阈值设为该百分比。'},
    {title:'概率数字准，与把坏样本排在前面，是不同能力',anchor:'原子聚合',lead:'单调校准改读数，不改善样本顺序或整条PR曲线。',points:[{label:'排序',text:'看PR与业务工作点，区分好坏能否拉开'},{label:'校准',text:'分桶对照真实频率，交叉验证校准后看Brier是否改善'},{label:'训练',text:'正常评分规则有理想条件，有限容量和数据漂移仍需验证'}],takeaway:'Platt并不总改善；标签平滑、极端奖励和归一化可改变校准目标。'},
    {title:'原子问题分别读出，不意味着真实错误事件相互独立',anchor:'运维实测',lead:'多项错误相关时，不能直接用独立乘积当总失败概率。',points:[{label:'拆细',text:'分别检查漏转人工、漏预订和报价冲突等失效模式'},{label:'告警',text:'各自校准阈值后，在轨迹级验收整体P/R'},{label:'总风险',text:'保留全部子分数用带标签聚合校准，防止漏掉未知错误类型'}],takeaway:'共享前缀降开销是架构条件，不从一次多问自动推导具体成本收益。'},
  ]},
  {id:'ch29-jev-ops',title:'运维接入实测',scene:'llm-ch29-jev-ops',sourceUrl:sourceUrls[3],steps:[
    {title:'先拆判断，再测输入与读出，别把一个平均排名套所有任务',anchor:'回退净收益',lead:'筛对象、读信息、选行动、留上下文、查结果各有合适模型。',points:[{label:'材料',text:'长度分组题型不同，同题补证据删噪声更能说明影响'},{label:'读出',text:'分档取最高概率档，与连续score取整可能得出不同结论'},{label:'误判方向',text:'低估可能删有用证据，高估可能误停回读，后果不同'}],takeaway:'原文共同单题耗时含网络与服务等待，不是纯推理速度的硬件公平对照。'},
    {title:'回退价值看修正减改错，还要超过较强单模型',anchor:'完整RCA',lead:'置信度分组验证有互补的题，更多回退不必然更准。',points:[{label:'选择',text:'按案例分折，训练折选阈值，测试折核净增正确'},{label:'基准',text:'同时比较原模型与两者较强者，防把转交当组合优势'},{label:'代价',text:'分任务阈值多一层策略，核额外调用、时间与Token'}],takeaway:'错误不重合且信号能识别才有组合收益；部分任务应保留单模型。'},
    {title:'选型单位是“模型加接入位置”，单题优势仍要回到完整调查',anchor:'回看探索',lead:'固定主调查模型，每次只改一个位置，比较同批RCA质量与开销。',points:[{label:'位置',text:'对象、分派、进展、上下文、根因校验分别试，不整包替换'},{label:'逐题',text:'平均增分可能由单个案例拉动，也要查退步题'},{label:'证据缺口',text:'异常需追到发起工作负载，机制查清不等于对象已定位'}],takeaway:'原文十题接入实验只支持继续验证的具体组合，不能推断普适生产收益。'},
  ]},
];

function RoutingQuestions() {
  return <>
    <Heading title="同一轮分清三件事：做什么、要多强、上一段完成得怎样" sub="HiRoute整理当前输入和历史阶段，百炼System One独立回答，网关代码采用结果"/>
    <DiagramZone x={45} y={115} w={710} h={147} title="一次请求的独立判断" hue="paper">
      <Card x={65} y={154} w={200} h={72} title="类别 Choice" sub="写稿 / 审稿等无序分支" hue="blue"/>
      <Card x={300} y={154} w={200} h={72} title="当前程度 Score" sub="被选类别内，简单 / 复杂" hue="yellow"/>
      <Card x={535} y={154} w={200} h={72} title="上阶段 Assessment" sub="按原目标评完成质量" hue="sage"/>
    </DiagramZone>
    <Card x={65} y={348} w={290} h={74} title="当前类别与难度选常规 / 主力" sub="取选中分支的复杂度，不混用其他分支" hue="blue"/>
    <Card x={445} y={348} w={290} h={74} title="历史低分保护检查是否需接力" sub="新增用户要求不回头变成旧阶段扣分项" hue="peach"/>
    <Caption y={476}>confidence、简单概率与胜任度不是同一个量；同轮工具续接通常沿用模型减少重复决策</Caption>
  </>;
}

function StageAssessment() {
  return <>
    <Heading title="看清哪段工作没做好，才让历史评分影响下一次路由" sub="stage_id、branch_id、turn_id和原定目标定位评分对象，不依赖历史数组位置"/>
    <Card x={55} y={121} w={190} h={72} title="原定审稿三项要求" sub="正常、事务回滚、提交后发信失败" hue="blue"/>
    <Card x={305} y={121} w={190} h={72} title="指定审稿阶段产出" sub="只审了两项；写稿内容不能冒充审稿" hue="yellow"/>
    <Card x={555} y={121} w={190} h={72} title="证据充分性单独判断" sub="缺记录不等于低质量" hue="sage"/>
    <Arrow points={[[245,157],[305,157]]}/><Arrow points={[[495,157],[555,157]]}/>
    <DiagramZone x={65} y={310} w={670} h={121} title="采用历史评价之前" hue="paper">
      <Tiny x={225} y={357} w={270} label="证据完整且能核对 → 采用评分"/>
      <Tiny x={590} y={357} w={250} label="关键证据不足 → 弃用本次评分"/>
      <Caption y={410}>同一任务类别与评分标准下的有效低分，可使看似简单的下一步交给主力补不足</Caption>
    </DiagramZone>
    <Caption y={478}>工具只报failed/completed并未给完整验收证据；最终测试与任务结束仍由执行Agent判断</Caption>
  </>;
}

function RoutingEvidence() {
  return <>
    <Heading title="路由能接力，要用真实产物和对照证明交付没有变差" sub="原文公开编码与消息系统调研实验是具体任务结果，不是全业务通用成本承诺"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="配置与扩展接线" hue="blue">
      <Card x={65} y={156} w={290} h={65} title="决策连接测通后发布计划" sub="计划绑定发布时的连接版本" hue="blue"/>
      <Card x={65} y={312} w={290} h={65} title="自定义HTTP扩展" sub="加入团队术语，转换问题与结果格式" hue="yellow"/>
      <Arrow points={[[210,221],[210,312]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="证据与采用边界" hue="sage">
      <Card x={445} y={156} w={290} h={65} title="实际模型、原因与阶段表现" sub="质量、引用、关键产物与独立断言" hue="sage"/>
      <Card x={445} y={312} w={290} h={65} title="全成本与总耗时" sub="包含决策调用和重试，核任务分布" hue="peach"/>
      <Arrow points={[[590,221],[590,312]]}/>
    </DiagramZone>
    <Caption y={476}>扩展返回decision和可选assessment，阈值、模型组和派发仍由HiRoute掌握</Caption>
  </>;
}

function LocalTopology() {
  return <>
    <Heading title="连“是否上云”的判断也本地跑，但云端请求仍可能带走整段历史" sub="原文“本地”指内网GPU节点：决策d3与工作Qwen使用独立权重和显存资源"/>
    <DiagramZone x={45} y={115} w={455} h={310} title="内网范围" hue="blue">
      <Card x={65} y={156} w={180} h={65} title="Codex → HiRoute" sub="Agent只见一个连接模型名" hue="blue"/>
      <Card x={290} y={156} w={190} h={65} title="本地d3决策" sub="先判断，再决定请求去哪" hue="yellow"/>
      <Arrow points={[[245,188],[290,188]]}/>
      <Card x={180} y={312} w={290} h={65} title="本地Qwen工作模型" sub="常规轮次，工具继续原Agent执行" hue="sage"/>
      <Arrow points={[[385,221],[385,312]]}/>
    </DiagramZone>
    <Card x={565} y={237} w={180} h={83} title="云端Qwen主力" sub="难度或低分保护触发升级" hue="lavender"/>
    <Arrow points={[[480,188],[530,188],[530,278],[565,278]]}/>
    <Caption y={476}>升级请求若重发历史，之前本地内容也可能出网；本地决策不构成历史隐私隔离</Caption>
  </>;
}

function LocalLimits() {
  return <>
    <Heading title="小规模脚本演示：阈值与历史保护共同决定是否升级" sub="原文十一轮由作者逐消息推进；简单步骤有显式提示，不能当自然无人任务评测"/>
    <Card x={55} y={121} w={190} h={74} title="当前看起来简单" sub="P(simple)达到计划阈值" hue="blue"/>
    <Card x={305} y={121} w={190} h={74} title="上阶段仍未胜任" sub="低分且相关问题仍延续" hue="peach"/>
    <Card x={555} y={121} w={190} h={74} title="主力组接手补不足" sub="完成后简单轮次可降回本地" hue="lavender"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <DiagramZone x={65} y={310} w={670} h={121} title="结果证据与未验证范围" hue="paper">
      <Tiny x={225} y={357} w={270} label="最终测试和diagnose门禁同时通过"/>
      <Tiny x={590} y={357} w={250} label="部分原因缺记录，mini未测会话路由"/>
      <Caption y={410}>d3完整模型跨两张L40运行；短用例端点耗时不代表大上下文与高并发表现</Caption>
    </DiagramZone>
    <Caption y={476}>一轮内部多次请求沿用一次路由，截图中的逐轮成功不证明可以整夜无人值守</Caption>
  </>;
}

function ThresholdValidation() {
  return <>
    <Heading title="阈值只是在既有PR曲线上选工作点，不会凭空创造区分能力" sub="查准率：报警里多少真有错；召回率：真实错误中多少被抓到"/>
    <Card x={55} y={120} w={190} h={73} title="先定业务双门槛" sub="误报与漏报容忍度分别确认" hue="blue"/>
    <Card x={305} y={120} w={190} h={73} title="训练折选择阈值" sub="只在满足约束的候选点内选择" hue="yellow"/>
    <Card x={555} y={120} w={190} h={73} title="未见验证折检查" sub="报告P/R/F与无解或未达标折" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={65} y={310} w={670} h={120} title="同一批已保存分数与真值，所有模型沿用相同分折" hue="paper">
      <Tiny x={225} y={357} w={270} label="默认0.5不必然满足业务代价"/>
      <Tiny x={590} y={357} w={250} label="无阈值达标 → 直说，不放松底线"/>
      <Caption y={410}>F1隐含等权，实际目标可调整；P/R下限不是单题概率阈值</Caption>
    </DiagramZone>
    <Caption y={478}>原文租赁轨迹实验有特定数据和模型版本；成本结论不直接推广至其他任务与价格</Caption>
  </>;
}

function CalibrationRanking() {
  return <>
    <Heading title="概率校准修刻度，排序能力决定能不能把坏例放前面" sub="模型对每条题都报总体错误率，可以校准，却几乎没有区分好坏的能力"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="排序与阈值" hue="blue">
      <Card x={65} y={156} w={290} h={65} title="好坏分数是否拉开？" sub="看PR曲线与满足业务门槛的工作点" hue="blue"/>
      <Card x={65} y={312} w={290} h={65} title="严格单调变换不改变顺序" sub="整条PR与最佳F1不会因改刻度改善" hue="yellow"/>
      <Arrow points={[[210,221],[210,312]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="概率与真实频率" hue="sage">
      <Card x={445} y={156} w={290} h={65} title="分桶检查预测与真实频率" sub="Brier衡量，校准映射也用交叉验证" hue="sage"/>
      <Card x={445} y={312} w={290} h={65} title="Platt或其他映射实测是否改善" sub="校准可能变差，不能凭方法名保证" hue="peach"/>
      <Arrow points={[[590,221],[590,312]]}/>
    </DiagramZone>
    <Caption y={476}>原文训练分析：评分规则的理想目标受容量、平滑、奖励与归一化影响，部署后仍需验证漂移</Caption>
  </>;
}

function RiskAggregation() {
  return <>
    <Heading title="题间隔离不等于错误事件独立，原子分数不能随便相乘" sub="原文举例：两类错误概率都为0.30，但并集取决于重合、独立还是互斥"/>
    <Card x={55} y={121} w={190} h={74} title="漏转人工判断" sub="一项错误可与其他错误同时出现" hue="blue"/>
    <Card x={305} y={121} w={190} h={74} title="漏预订判断" sub="每个是独立是非题，不是单选类别" hue="yellow"/>
    <Card x={555} y={121} w={190} h={74} title="报价冲突判断" sub="概率和不必等于1，可能大于1" hue="peach"/>
    <DiagramZone x={65} y={305} w={670} h={126} title="两种采用路径" hue="paper">
      <Card x={85} y={341} w={260} h={63} title="只告警：各子项独立调阈值" sub="轨迹级再验收整体误报漏报" hue="blue"/>
      <Card x={455} y={341} w={260} h={63} title="总风险：保留子分数做聚合校准" sub="带真值正则化拟合，独立验证" hue="sage"/>
    </DiagramZone>
    <Caption y={476}>一维汇总易丢组合结构；聚合器看不到未建模的错误，仍需补失效模式和新样本</Caption>
  </>;
}

function OpsReadout() {
  return <>
    <Heading title="同一个响应，不同读出规则，模型排名也可能翻转" sub="原文将运维拆为筛对象、读信息、选行动、留上下文、查结果五类判断"/>
    <DiagramZone x={45} y={115} w={710} h={137} title="摘要价值分档的原文例子" hue="paper">
      <Tiny x={165} y={164} w={180} label="档3概率0.37"/><Tiny x={400} y={164} w={180} label="档2概率0.35"/><Tiny x={635} y={164} w={180} label="连续score为2.2"/>
      <Caption y={229}>要求选择档位时取概率最高档；连续分数适合明确的排序或阈值任务</Caption>
    </DiagramZone>
    <Card x={65} y={341} w={290} h={76} title="最高概率读出 → 档3" sub="保留重要机制与后续决策信息" hue="sage"/>
    <Card x={445} y={341} w={290} h={76} title="连续分数取整 → 档2" sub="同一响应被误读为较弱摘要" hue="peach"/>
    <Caption y={476}>误判方向决定后果：低估可能删掉证据，高估可能过早停止回读；材料长度还混有题型差异</Caption>
  </>;
}

function FallbackValue() {
  return <>
    <Heading title="把更多题交给另一个模型，可能修得多，也可能改错得更多" sub="原文按案例五折选择回退阈值，固定Flash答案，单独报告回退比例和净增正确题"/>
    <Card x={55} y={121} w={190} h={73} title="原决策模型答案与信号" sub="置信度不直接等于正确率" hue="blue"/>
    <Card x={305} y={121} w={190} h={73} title="只回退有互补的部分" sub="训练折选阈值，测试折验证" hue="yellow"/>
    <Card x={555} y={121} w={190} h={73} title="修正数 − 改错数" sub="再核额外请求、耗时和Token" hue="sage"/>
    <Arrow points={[[245,157],[305,157]]}/><Arrow points={[[495,157],[555,157]]}/>
    <DiagramZone x={65} y={310} w={670} h={120} title="不能只和弱基线比较" hue="paper">
      <Tiny x={225} y={357} w={270} label="组合要超过两者中较强单模型"/>
      <Tiny x={590} y={357} w={250} label="拆更细阈值也要算额外协调成本"/>
      <Caption y={410}>错误不重合且信号能找对才有意义；独立作答更好的任务不强套回退</Caption>
    </DiagramZone>
    <Caption y={478}>离线多答对几题仍需接回Agent，不能直接推断完整故障恢复更快或更正确</Caption>
  </>;
}

function OpsIntegration() {
  return <>
    <Heading title="离线候选要再接回完整RCA，比较“模型 + 位置”的组合" sub="原文同批十个故障题，主调查模型固定，各配置每次只改一个接入位置"/>
    <DiagramZone x={45} y={115} w={710} h={139} title="五个位置分别实验，不把决策组件整包替换" hue="paper">
      <Tiny x={135} y={165} w={130} label="对象与数据"/><Tiny x={310} y={165} w={130} label="任务分派"/><Tiny x={485} y={165} w={130} label="进展重规划"/><Tiny x={660} y={165} w={130} label="上下文管理"/>
      <Tiny x={400} y={224} w={200} label="交付前根因校验"/>
    </DiagramZone>
    <Card x={65} y={341} w={290} h={76} title="均分、总耗时与用量并排" sub="某些位置收益明显，对象选择本轮未胜原流程" hue="blue"/>
    <Card x={445} y={341} w={290} h={76} title="逐题追溯证据增量与退步" sub="异常链还要关联到发起Pod / Job" hue="sage"/>
    <Caption y={460}>进展判断配置可能没有实际触发交回，不能把配置整体增分归因于未发生的动作</Caption>
    <SourceLink x={400} y={488} url={sourceUrls[3]}>原文完整RCA实验、逐题变化与尚未补齐的责任对象</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch29-jev-hiroute':[{label:'任务分类当前复杂度历史胜任度三类独立问题',render:()=> <RoutingQuestions/>},{label:'阶段原目标记录充分性与低分保护的采用条件',render:()=> <StageAssessment/>},{label:'公开路由实践的配置扩展真实产物与全成本范围',render:()=> <RoutingEvidence/>}],
  'llm-ch29-jev-local':[{label:'内网d3工作模型和云端主力拓扑及历史出网边界',render:()=> <LocalTopology/>},{label:'门禁反馈历史低分保护与人工小规模脚本演示局限',render:()=> <LocalLimits/>}],
  'llm-ch29-jev-evals':[{label:'业务查准召回双约束与交叉验证选阈值',render:()=> <ThresholdValidation/>},{label:'概率刻度校准与分类排序PR边界对照',render:()=> <CalibrationRanking/>},{label:'原子Judge相关性与告警或多变量风险聚合校准',render:()=> <RiskAggregation/>}],
  'llm-ch29-jev-ops':[{label:'摘要价值最高概率档与连续分数取整不同读出后果',render:()=> <OpsReadout/>},{label:'低置信回退净修正收益与较强单模型基线',render:()=> <FallbackValue/>},{label:'五接入位置单因素完整RCA质量时延用量和逐题证据',render:()=> <OpsIntegration/>}],
};
