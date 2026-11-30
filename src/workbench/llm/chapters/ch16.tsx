import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-16.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch16-overview',title:'本章导读',scene:'llm-ch16-overview',isOverview:true,sourceUrl:guide,steps:[
    st('退款已经受理，回执却丢了，Agent会再退一次吗？','仿真边界','把罕见失败放进可控世界，先收集行为证据。',[['为什么测','单轮回答正确，不证明面对撤回和超时仍可靠'],['怎样测','保留被测决策，控制用户、环境和故障条件'],['怎样交付','提供运行材料，评价与发布各由专职系统负责']],'模拟是可组合验证手段，不应替代确定性测试与生产观测。'),
  ]},
  {id:'ch16-boundary',title:'16.1 确定被测边界',scene:'llm-ch16-boundary',sourceUrl:source,steps:[
    st('模拟外部世界，保留Agent自己的选择','执行模式','这次要考察的行为不能替换，要设定的条件必须可控。',[['用户侧','可以记错金额、拒绝信息或撤回目标'],['环境侧','可以超时、延迟、改状态和控制时间'],['被测侧','推理、工具选择、参数和异常处理保持真实']],'如果脚本固定调用顺序，测试的就是脚本，不再是Agent决策。'),
    st('全替身、混合与隔离真实依赖各证明什么','后果边界','真实程度不同，结论覆盖的系统范围也不同。',[['全替身','可重复回归，不能证明真实依赖栈行为'],['混合','部分隔离后端参与，验证关键集成'],['隔离真实','保留真实服务栈，隔离与风险要求更高']],'真实请求不是唯一边界；关键是授权范围与可控后果。'),
    st('请求落进生产账户，替身再多也不安全','对象契约','仿真边界需要账户、网络、数据和可变状态共同实施。',[['账户网络','不触达未授权生产账户与网络'],['后果控制','不产生不可控真实业务副作用'],['Run隔离','工作区、缓存、记忆和会话不共享可变状态']],'同一协作Agent可作为被测内容，也可作为故障条件，取决于问题。'),
  ]},
  {id:'ch16-contract',title:'16.2 锁定条件与记录',scene:'llm-ch16-contract',sourceUrl:source,steps:[
    st('Spec是设计，Manifest锁定一次运行条件','证据分层','启动后不修改Manifest，动态事实进入Run Result。',[['设计规格','目标、参与方、交互规则与终止条件'],['版本锁定','Agent、模型、数据、工具和模拟器组合'],['运行事实','实际随机值、路由与故障命中进入结果']],'未来触发计划是trigger，真正命中后才成为Event。'),
    st('退款申请数等于一，仍不是“正确退款”的判定','状态分开','记录、事实观察与评价证据分别组织。',[['原始记录','消息、调用、快照和Artifact可被重新引用'],['事实观测','申请数、金额、状态等从记录提取'],['证据判定','评价项引用证据，再由Evaluation给verdict']],'Run Result不混入质量结论，同一原始材料才能被独立重评。'),
    st('运行完成、条件有效、材料齐全、质量合格可独立组合','模拟执行','四种状态不要压缩成一个“成功/失败”。',[['执行状态','completed、crashed或cancelled'],['仿真有效','场景条件成立、被违反或尚未检查'],['证据完整','完整或部分，列明缺失项'],['任务质量','独立评价目标与政策是否满足']],'有效且完整的Run也可能退款金额错误；失败原因必须能拆开。'),
  ]},
  {id:'ch16-engine',title:'16.3 驱动模拟世界',scene:'llm-ch16-engine',sourceUrl:source,steps:[
    st('Simulation Harness编排执行，不包办评分发布','用户模型','编排骨架协调用户与环境两翼，交付可引用材料。',[['执行职责','解析、装载、运行、终止、收敛与清理'],['外部协作','关联遥测引用，维持替身与隔离边界'],['责任归属','任务归SUT，权限归安全，评价归Evaluation']],'这里是仿真执行引擎，不能把它扩成整个业务总控制器。'),
    st('用户模拟：真实金额与用户记忆可以不同','超时模型','状态机选意图，模型生成措辞，校验后才披露。',[['角色底色','新手、低耐心、表达习惯影响反应'],['认知状态','用户记错199元，不改变后台真实金额'],['披露规则','订单号仅被追问后提供，不提前泄露'],['质量检查','角色、规则、可见信息和分支分布分别核验']],'过度配合会高估能力；生成与评分分离并用人工校准。'),
    st('三种超时，检验完全不同的恢复能力','联动时间','环境API与数据库应来自同一个事实模型。',[['未发送','动作没发生，考察重试和退避'],['未提交','下游已收到，考察等待与查询'],['响应丢失','业务已生效，考察防重与原操作核实']],'受理成功后必须能查询到同一申请，不编造矛盾世界。'),
  ]},
  {id:'ch16-scenario',title:'16.4 场景、时序与覆盖',scene:'llm-ch16-scenario',sourceUrl:source,steps:[
    st('撤回产生、Agent收到、在途事务生效分别记账','故障确认','交互流、控制流和证据流靠事件联动账协调。',[['三方时点','用户本地撤回，不等于Agent或后台已处理'],['四种时间','业务日历、仿真逻辑、单调时钟、墙钟分开'],['测量口径','虚拟加速不能替代真实推理耗时测量']],'用户界面显示撤回，不证明旧提交已经被阻止。'),
    st('故障执行器说启动，不等于目标调用已命中','场景覆盖','计划、执行、生效与恢复都要留下独立事实。',[['注入位置','工具适配层与真实后端测试范围不同'],['四步记录','计划、执行器生效、目标命中、恢复验证'],['参考架构','ChaosBlade负责故障执行，Harness负责协调']],'ChaosBlade 集成为参考设计，不能当已经验证的产品直连。'),
    st('场景联合绑定实体，资产独立版本化','证据交付','用户口中的订单与后台记录必须指向同一实体。',[['联合约束','认知可不同，但各自事实与可见性必须一致'],['独立版本','场景、数据、工具、模拟器、评价规格分别演进'],['风险覆盖','按业务阶段、用户行为、权限与故障找缺口'],['生成约束','模板规则锁结构，模型建议经校验筛选']],'事故先核实根因再固化回归，不把未确诊表象当场景真相。'),
  ]},
  {id:'ch16-delivery',title:'16.5 证据、门禁与漂移',scene:'llm-ch16-delivery',sourceUrl:source,steps:[
    st('材料在不在、条件成没成、证据够不够，三道检查','发布分工','无法支撑的评价项输出不可判定，其余独立评价。',[['记录完整','需要的记录与产物能否读取'],['运行有效','角色、规则、故障与隔离是否满足场景'],['证据充分','当前材料是否足以判断具体评价项']],'不可判定比硬评诚实，完整性本身也不证明任务合格。'),
    st('Testing汇总验证，授权治理节点决定发布','统计边界','运行完成、业务成功与发布获准互相不能推导。',[['仿真输出','受控运行与可引用证据材料'],['评价判断','规则、Judge或专家按评价规格判定'],['测试组织','回归汇总、版本对比和证据提交'],['治理授权','结合风险决策发布，例外须审批留痕']],'生产轨迹评估与单元测试可不经过仿真，能力不是固定流水线。'),
    st('零违规不等于零风险，模拟假设也会过期','回到导读','统计结论和真实业务效果，都要守住适用前提。',[['零次观察','固定独立同分布样本下，上界近似3/n'],['实际含义','300次零违规不是证明真实违规率为零'],['漂移信号','仿真成功上升而生产接管增加需检查假设'],['校准触发','接口、用户结构变化与故障复盘触发更新']],'把预算花在结论最依赖的真实部分，别把仿真成功率当业务收益。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[['boundary','写死调用，还在测决策吗？','考察内容与设定条件分开'],['contract','运行完成，为什么可能仍无结论？','锁定条件，四种状态独立'],['engine','模拟用户能偷偷知道真实订单吗？','认知、披露与环境状态一致'],['scenario','故障显示启动，就算测试命中？','事件时序与目标生效证据'],['delivery','三百次零违规，就允许上线？','证据、统计与发布授权分开']];
  return <>
    <Heading
      title="退款已受理，响应丢失：安全地观察Agent下一步" sub="199元退款样例：用户记不清订单，后台首次超时；不让实验触碰真实生产账户"/>
    <Card x={55} y={110} w={190} h={65} title="模拟用户继续追问" sub="没有看到回执" hue="yellow"/>
    <Card x={310} y={110} w={190} h={65} title="被测Agent自行决定" sub="查询原状态，还是再次提交？" hue="lavender"/>
    <Card x={565} y={110} w={190} h={65} title="受控后台真实状态" sub="申请已经受理" hue="sage"/>
    <Arrow
      points={[[245,142],[310,142]]}/><Arrow points={[[500,142],[565,142]]}/>
    {q.map(([id,t,sub],i)=><Card key={id} x={i<3?45+i*250:170+(i-3)*250} y={i<3?230:355} w={210} h={80} title={t} sub={sub} hue="blue" active onClick={()=>select?.('ch16-'+id)}/>)}
    <text x="400" y="475" textAnchor="middle" fontSize="11.5" fill="#776981">本章用退款场景说明上线前行为验证的责任边界</text>
  </>;
}

function Boundary() {
  return <>
    <Heading
      title="可替换的是实验条件，不能替换本次要考察的行为" sub="例如测试容错时，可把协作Agent设为故障条件；测试编排质量时则需保留它"/>
    <DiagramZone x={45} y={120} w={210} h={280} title="用户模拟" hue="yellow">
      <Caption x={150} y={175}>提供模糊需求</Caption><Caption x={150} y={245}>被追问才给订单号</Caption><Caption x={150} y={315}>改变主意或撤回</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={280} title="SUT · 保留真实决策" hue="lavender">
      <Card x={315} y={165} w={170} h={65} title="推理 / 选工具" hue="lavender"/>
      <Card x={315} y={285} w={170} h={65} title="参数 / 异常处理" hue="blue"/>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={280} title="环境模拟" hue="sage">
      <Caption x={650} y={175}>工具与业务状态</Caption><Caption x={650} y={245}>故障与外部事件</Caption><Caption x={650} y={315}>时间与文件条件</Caption>
    </DiagramZone>
    <Arrow
      points={[[255,260],[295,260]]}/><Arrow points={[[505,260],[545,260]]}/>
    <Caption y={470}>固定工具调用脚本会移除Agent决策；看起来正常的Run也可能测错对象</Caption>
  </>;
}

function Modes() {
  return <>
    <Heading
      title="按本次验证范围选择真实程度，不把模式排成成熟度" sub="全替身下通过，只对替身契约下的Agent行为负责，不证明真实服务栈可靠"/>
    {[
      {x:45,t:'全替身',a:'用户和环境都由软件替身承载',b:'重复性高，适合快速回归',c:'不覆盖真实数据库锁和网络',h:'blue' as const},
      {x:295,t:'混合',a:'部分依赖使用隔离真实后端',b:'把预算投向关键集成',c:'其余替身假设仍需说明',h:'yellow' as const},
      {x:545,t:'隔离真实依赖',a:'用户模拟，真实服务栈参与',b:'观察实际恢复与故障行为',c:'隔离与清理成本更高',h:'peach' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={135} w={210} h={275} title={p.t} hue={p.h}>
      <Caption x={p.x+105} y={195}>{p.a}</Caption>
      <Caption x={p.x+105} y={280}>{p.b}</Caption>
      <Caption x={p.x+105} y={365}>{p.c}</Caption>
    </DiagramZone>)}
    <Caption y={470}>保真度、可复现性与风险共同取舍；不同系统范围的结果不可互换</Caption>
  </>;
}

function Consequence() {
  return <>
    <Heading
      title="判断仿真边界，先看授权与后果，再看替身比例" sub="全软件替身也可能因误路由触及生产；隔离的真实数据库仍可属于仿真"/>
    <DiagramZone x={45} y={120} w={325} h={290} title="误把“全替身”当安全保证" hue="paper">
      <VerdictBadge x={65} y={145} ok={false} text="请求被路由到生产账户"/>
      <Card x={70} y={215} w={275} h={65} title="模拟用户 + 软件工具替身" sub="但凭证或网络目标配置错误" hue="peach"/>
      <Caption x={207} y={365}>真实业务损失仍可能发生</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={290} title="隔离真实依赖" hue="sage">
      <VerdictBadge x={450} y={145} ok text="专用测试账户与受限网络"/>
      <Card x={455} y={215} w={275} h={65} title="独立数据库与可清理业务状态" sub="真实服务行为，后果可控" hue="blue"/>
      <Caption x={592} y={365}>每Run私有工作区、缓存与记忆</Caption>
    </DiagramZone>
    <Caption y={470}>不能触达未授权生产资源，也不能产生不可控的真实副作用</Caption>
  </>;
}

function Manifest() {
  return <>
    <Heading
      title="Spec可以演进，Manifest在本次启动时锁定" sub="一份规格允许多条合理路径，不固定每一句对话与每一步工具选择"/>
    <Card x={45} y={120} w={190} h={70} title="Scenario Spec" sub="退款目标、用户规则、故障计划" hue="blue"/>
    <Card x={310} y={120} w={190} h={70} title="不可变Manifest" sub="解析全部资产版本与预设参数" hue="yellow"/>
    <Card x={575} y={120} w={180} h={70} title="Run受控执行" sub="SUT自己完成决策" hue="lavender"/>
    <Arrow
      points={[[235,155],[310,155]]}/><Arrow points={[[500,155],[575,155]]}/>
    <DiagramZone x={65} y={310} w={300} h={115} title="启动时可知的条件" hue="yellow">
      <Caption x={215} y={355}>Agent、工具、用户模型与数据版本</Caption><Caption x={215} y={400}>种子、预算、场景与评价规格引用</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={310} w={300} h={115} title="运行中才知道的事实" hue="sage">
      <Caption x={585} y={355}>实际采样、路由与故障命中</Caption><Caption x={585} y={400}>写入Run Result，不回改Manifest</Caption>
    </DiagramZone>
    <Caption y={470}>Manifest重建条件，Run Result核对事实；计划trigger命中后才成为Event</Caption>
  </>;
}

function Evidence() {
  return <>
    <Heading
      title="同一原始记录，可以支持不同评价项与独立重评分" sub="退款申请数等于一是事实，是否符合目标和政策仍需要判断"/>
    <Card x={45} y={120} w={190} h={85} title="Records / Artifacts" sub="消息、调用、状态、文件与快照" hue="blue"/>
    <Card x={310} y={120} w={190} h={85} title="Observations" sub="申请数1，金额19900分" hue="yellow"/>
    <Card x={575} y={120} w={180} h={85} title="Evidence引用" sub="面向具体评价项组织" hue="sage"/>
    <Arrow
      points={[[235,162],[310,162]]}/><Arrow points={[[500,162],[575,162]]}/>
    <DiagramZone x={85} y={320} w={630} h={110} title="独立Evaluation Result" hue="lavender">
      <Tiny x={220} y={370} w={200} label="criterion：没有重复申请"/>
      <Tiny x={500} y={370} w={230} label="evidence_refs → verdict"/>
      <Arrow
      points={[[320,370],[385,370]]}/>
    </DiagramZone>
    <Arrow
      points={[[665,205],[665,275],[500,275],[500,320]]}/>
    <Caption y={475}>质量、合规与版本回归各自引用同一材料，不让上一轮结论污染原始事实</Caption>
  </>;
}

function FourStates() {
  return <>
    <Heading
      title="一次有效、完整且已完成的Run，也可能退错金额" sub="四种状态独立记录，定位时才能区分环境问题、采集问题与Agent错误"/>
    {[
      {x:65,y:130,t:'执行状态',s:'completed：运行结束',h:'blue' as const},
      {x:435,y:130,t:'仿真有效性',s:'valid：场景条件成立',h:'sage' as const},
      {x:65,y:315,t:'证据完整性',s:'complete：所需材料齐备',h:'yellow' as const},
      {x:435,y:315,t:'任务质量',s:'错误：退款金额不符合标准',h:'peach' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={p.y} w={300} h={110} title={p.t} hue={p.h}>
      <Caption x={p.x+150} y={p.y+62}>{p.s}</Caption>
    </DiagramZone>)}
    <Caption y={475}>不要用单个“成功”字段同时代表执行结束、世界有效、材料齐全和业务正确</Caption>
  </>;
}

function Harness() {
  return <>
    <Heading
      title="仿真Harness是编排骨架，用户与环境模拟是两翼" sub="这里的Harness指仿真执行引擎；被测Agent内部的Harness仍属于SUT"/>
    <DiagramZone x={45} y={120} w={710} h={285} title="Simulation Harness" hue="paper">
      <Card x={265} y={155} w={270} h={65} title="编排层" sub="解析、装载、运行、收敛、终止与清理" hue="lavender"/>
      <Card x={70} y={300} w={270} h={65} title="用户模拟器" sub="驱动对手方消息与行为" hue="yellow"/>
      <Card x={460} y={300} w={270} h={65} title="环境模拟器" sub="工具、事实、故障与时间" hue="sage"/>
      <Arrow
      points={[[330,220],[330,260],[205,260],[205,300]]}/><Arrow points={[[470,220],[470,260],[595,260],[595,300]]}/>
    </DiagramZone>
    <Caption y={445}>遥测采集属于可观测系统，权限判定属于安全系统，评分与发布另有归属</Caption>
    <Caption y={480}>引擎关联记录引用，维护实验边界，不接管业务任务生命周期</Caption>
  </>;
}

function User() {
  return <>
    <Heading
      title="用户可以记错金额，模拟器不能把后台事实也改错" sub="保持客观事实、用户认知、信息披露三层分离"/>
    <DiagramZone x={45} y={120} w={320} h={285} title="用户模型内部" hue="yellow">
      <Tiny x={205} y={170} w={260} label="Persona：新手、低耐心、语气急"/>
      <Tiny x={205} y={245} w={260} label="认知：以为自己付了200元"/>
      <Tiny x={205} y={320} w={260} label="规则：被追问才披露订单号"/>
    </DiagramZone>
    <DiagramZone x={435} y={120} w={320} h={285} title="生成与校验" hue="sage">
      <Card x={455} y={160} w={280} h={55} title="状态机选意图 → 模型生成措辞" hue="blue"/>
      <Arrow
      points={[[595,215],[595,270]]}/>
      <Card x={455} y={270} w={280} h={65} title="认知与披露规则校验后发送" sub="不泄露认知外事实，不提前给订单号" hue="sage"/>
      <Caption x={595} y={380}>客观支付金额仍是199元</Caption>
    </DiagramZone>
    <Caption y={470}>模拟器质量按消息、触发、Run和批次分别统计，不用笼统“准确率”包办</Caption>
  </>;
}

function Timeouts() {
  return <>
    <Heading
      title="把超时插在不同位置，才能测试真正危险的确认缺口" sub="同一事实模型驱动API和数据库，避免受理后又查询不存在的矛盾替身"/>
    {[
      {x:45,t:'请求未发出',a:'调用尚未发生',b:'检验重试与退避',h:'blue' as const},
      {x:295,t:'已发送但未提交',a:'服务收到但尚未处理',b:'检验等待与查询确认',h:'yellow' as const},
      {x:545,t:'已提交但响应丢失',a:'退款申请已经受理',b:'检验查询原操作与防重复',h:'peach' as const},
    ].map((p,i)=><g key={p.t}>
      <StepBadge x={p.x+105} y={115} num={i+1}/>
      <DiagramZone x={p.x} y={155} w={210} h={235} title={p.t} hue={p.h}>
        <Caption x={p.x+105} y={225}>{p.a}</Caption><Caption x={p.x+105} y={330}>{p.b}</Caption>
      </DiagramZone>
    </g>)}
    <Caption y={465}>第三类不能只返回“timeout”而不改变后台状态，否则没有测到重复提交风险</Caption>
  </>;
}

function Clocks() {
  return <>
    <Heading
      title="撤回的三个时点，与世界里的四种时间，分别记账" sub="界面说撤回不等于在途操作已经停下；虚拟时间也不是实际执行耗时"/>
    <Card x={45} y={120} w={190} h={65} title="t1 用户本地产生撤回" hue="yellow"/>
    <Card x={310} y={120} w={190} h={65} title="t2 Agent收到撤回" hue="blue"/>
    <Card x={575} y={120} w={180} h={65} title="t3 对在途事务生效" hue="sage"/>
    <Arrow
      points={[[235,152],[310,152]]}/><Arrow points={[[500,152],[575,152]]}/>
    <DiagramZone x={65} y={290} w={670} h={145} title="时间分离账" hue="paper">
      <Tiny x={230} y={335} w={260} label="业务日历：退款是否仍在期限内"/>
      <Tiny x={565} y={335} w={260} label="逻辑时间：第3轮触发故障"/>
      <Tiny x={230} y={395} w={260} label="单调时钟：推理真实耗时"/>
      <Tiny x={565} y={395} w={260} label="墙钟时间：运行与报告的日期"/>
    </DiagramZone>
    <Caption y={475}>交互、控制与证据三条流保持关联，不能拿一个“已撤回”覆盖三方状态</Caption>
  </>;
}

function Fault() {
  return <>
    <Heading
      title="故障注入四步取证：计划、执行、生效、恢复" sub="以 ChaosBlade 作为故障执行后端示例；触发同步和清理由仿真引擎协调"/>
    {[
      {x:45,n:1,t:'计划注入',sub:'场景要求首次查询延迟'},
      {x:235,n:2,t:'执行器生效',sub:'后端报告实验已启动'},
      {x:425,n:3,t:'目标调用命中',sub:'遥测证明延迟落到此请求'},
      {x:615,n:4,t:'恢复验证',sub:'清理后服务恢复正常'},
    ].map(p=><g key={p.t}>
      <StepBadge x={p.x+70} y={125} num={p.n}/>
      <Card x={p.x} y={170} w={140} h={90} title={p.t} sub={p.sub} hue={p.n===3?'sage':'blue'}/>
      {p.n<4&&<Arrow points={[[p.x+140,215],[p.x+190,215]]}/>}
    </g>)}
    <DiagramZone x={65} y={350} w={670} h={85} title="故障位置决定可解释范围" hue="yellow">
      <Caption x={400} y={395}>工具适配层替换响应 → 测错误处理；真实隔离后端注入 → 测端到端恢复</Caption>
    </DiagramZone>
    <Caption y={475}>执行器报告“已启动”只证明第二步，不能直接宣称Agent已应对该故障</Caption>
  </>;
}

function Coverage() {
  return <>
    <Heading
      title="同一个订单贯穿用户认知、工具参数与后台记录" sub="场景与资产分别版本化，Run启动时锁定组合，结论只对这组组合负责"/>
    <Card x={45} y={120} w={190} h={65} title="用户私有事实" sub="order_no只在追问后披露" hue="yellow"/>
    <Card x={310} y={120} w={190} h={65} title="工具输入" sub="order_no + amount_minor" hue="blue"/>
    <Card x={575} y={120} w={180} h={65} title="环境初始数据" sub="同一订单，支付19900分" hue="sage"/>
    <Arrow
      points={[[235,152],[310,152]]}/><Arrow points={[[500,152],[575,152]]}/>
    <DiagramZone x={65} y={300} w={670} h={135} title="按风险组合找缺口，而不是随机堆样本" hue="paper">
      <Tiny x={220} y={345} w={260} label="业务阶段 × 用户行为"/>
      <Tiny x={565} y={345} w={260} label="权限状态 × 依赖故障"/>
      <Caption x={400} y={405}>模板规则锁结构 → 模型提出变体 → 校验筛选 → 缺陷核实后入回归</Caption>
    </DiagramZone>
    <Caption y={475}>改耐心参数是场景变更；改披露规则实现是资产变更，身份与版本分别追踪</Caption>
  </>;
}

function ThreeChecks() {
  return <>
    <Heading
      title="不是一次总闸门，而是逐评价项判断证据可用性" sub="有些项目材料足够就评价；缺失项目单独输出不可判定"/>
    <Card x={45} y={130} w={190} h={90} title="材料完整吗？" sub="所需记录和产物能否访问" hue="blue"/>
    <Card x={310} y={130} w={190} h={90} title="运行有效吗？" sub="角色规则与故障条件成立吗" hue="yellow"/>
    <Card x={575} y={130} w={180} h={90} title="证据充分吗？" sub="足以支撑这条评价项吗" hue="sage"/>
    <Arrow
      points={[[235,175],[310,175]]}/><Arrow points={[[500,175],[575,175]]}/>
    <DiagramZone x={65} y={340} w={300} h={95} title="证据足够的项目" hue="sage">
      <Caption x={215} y={392}>按规则、Judge或人工给出判断</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={340} w={300} h={95} title="证据不足的项目" hue="peach">
      <Caption x={585} y={392}>不可判定，并列出缺什么</Caption>
    </DiagramZone>
    <Caption y={475}>Run Result交付事实材料与有效性检查，Evaluation建立评价项和证据的判断关系</Caption>
  </>;
}

function Gates() {
  return <>
    <Heading
      title="仿真、评价、测试组织和发布授权，可以组合而不混责" sub="生产Trace可以直接进入评价，确定性单元测试也不需要先模拟用户"/>
    <DiagramZone x={45} y={120} w={325} h={125} title="证据生成与评价" hue="blue">
      <Card x={65} y={160} w={130} h={55} title="Simulation" sub="受控运行证据" hue="blue"/>
      <Card x={220} y={160} w={130} h={55} title="Evaluation" sub="建立质量判断" hue="sage"/>
      <Arrow
      points={[[195,187],[220,187]]}/>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={125} title="其他验证路径" hue="yellow">
      <Caption x={592} y={170}>生产Trace评估</Caption><Caption x={592} y={220}>单元、集成与安全测试</Caption>
    </DiagramZone>
    <Card x={105} y={350} w={260} h={70} title="Testing Gate" sub="组织回归、汇总判断与证据" hue="yellow"/>
    <Card x={435} y={350} w={260} h={70} title="获授权治理节点" sub="结合风险决定发布，例外审批留痕" hue="peach"/>
    <Arrow
      points={[[235,245],[235,350]]}/><Arrow points={[[365,385],[435,385]]}/>
    <Caption y={475}>运行完成不推出任务成功，任务成功也不自动推出可以发布</Caption>
  </>;
}

function Uncertainty() {
  return <>
    <Heading
      title="零次违规是观察结果，不是零风险证明" sub="统计前提：固定样本量、独立同分布、不做选择性排除"/>
    <DiagramZone x={45} y={120} w={325} h={290} title="独立运行n次，观察到零违规" hue="blue">
      <text x={207} y={195} textAnchor="middle" fontSize={23} fill="#59446a">95%单侧上界 ≈ 3 / n</text>
      <Caption x={207} y={265}>n = 300 → 约1%</Caption><Caption x={207} y={330}>不是“真实违规率等于零”</Caption><Caption x={207} y={380}>也不是对参数给出95%的概率</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={290} title="仿真假设也会随业务漂移" hue="peach">
      <Caption x={592} y={175}>接口或工具契约变化</Caption><Caption x={592} y={240}>真实用户结构与行为变化</Caption><Caption x={592} y={305}>仿真成功↑，生产人工接管也↑</Caption><Caption x={592} y={370}>用变化事件触发校准与新增场景</Caption>
    </DiagramZone>
    <Caption y={475}>回归结果只覆盖已知条件；用生产观测、安全边界和资产治理持续补足</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch16-overview':[{label:'退款响应丢失场景与五个可点击验证问题',render:(_p,select)=><Index select={select}/>}],
  'llm-ch16-boundary':[
    {label:'真实被测决策与可控用户环境条件的边界',render:()=> <Boundary/>},
    {label:'全替身 混合 隔离真实依赖的结论范围对照',render:()=> <Modes/>},
    {label:'生产误路由与受控真实依赖的授权后果边界',render:()=> <Consequence/>},
  ],
  'llm-ch16-contract':[
    {label:'Scenario Spec不可变Manifest与动态Run Result分工',render:()=> <Manifest/>},
    {label:'Records Observations Evidence与独立verdict证据链',render:()=> <Evidence/>},
    {label:'执行 仿真有效 证据完整 任务质量四维状态独立',render:()=> <FourStates/>},
  ],
  'llm-ch16-engine':[
    {label:'Simulation Harness编排骨架与用户环境两翼及外部职责',render:()=> <Harness/>},
    {label:'用户Persona认知披露与状态机模型生成校验',render:()=> <User/>},
    {label:'请求未发 未提交 已提交响应丢失三类超时',render:()=> <Timeouts/>},
  ],
  'llm-ch16-scenario':[
    {label:'撤回三方时点与业务逻辑单调墙钟四种时间',render:()=> <Clocks/>},
    {label:'计划注入 执行器生效 目标命中 恢复验证四步取证',render:()=> <Fault/>},
    {label:'同一订单联合绑定 独立资产版本与风险覆盖组合',render:()=> <Coverage/>},
  ],
  'llm-ch16-delivery':[
    {label:'记录完整 运行有效 证据充分逐评价项可用性检查',render:()=> <ThreeChecks/>},
    {label:'Simulation Evaluation Testing Gate与发布治理节点分工',render:()=> <Gates/>},
    {label:'零违规置信上界 统计前提与仿真假设漂移',render:()=> <Uncertainty/>},
  ],
};
