import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-16.html';
const guide='https://aliyun.github.io/ai-agent-handbook/governance/';
export const sourceUrls:string[]=[guide,source];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch16-overview',title:'本章导读',scene:'llm-ch16-overview',isOverview:true,sourceUrl:guide,steps:[
    st('退款已经受理，回执却丢了，Agent 会再退一次吗？','制度保障缺口','把罕见失败放进可控世界，先收集行为证据。',[['为什么测','单轮回答正确，不证明面对撤回和超时仍可靠'],['怎样测','保留被测决策，控制用户、环境和故障条件'],['怎样交付','提供运行材料，评价与发布各由专职系统负责']],'模拟是可组合验证手段，不应替代确定性测试与生产观测。'),
  ]},
  {id:'ch16-boundary',title:'16.1 确定被测边界',scene:'llm-ch16-boundary',sourceUrl:source,steps:[
    st('角色名字背后，还要补上标准、反馈和连续身份','确定被测对象','先让错误在可控环境中暴露，并保留能复核的证据。',[['角色标准','相同名称并不固定权限、行为约束和服务要求'],['失败反馈','错误需要检测复盘，才能进入新的约束与回归'],['身份连续','版本变化仍关联历史事实和责任']],'把已确认的风险放入安全演练，再与考核、抽检和制度治理共同完善。'),
    st('模拟外部世界，保留 Agent 自己的选择','执行模式','这次要考察的行为不能替换，要设定的条件必须可控。',[['用户侧','可以记错金额、拒绝信息或撤回目标'],['环境侧','可以超时、延迟、改状态和控制时间'],['被测侧','推理、工具选择、参数和异常处理保持真实']],'如果脚本固定调用顺序，测试的就是脚本，不再是 Agent 决策。'),
    st('全替身、混合与隔离真实依赖各证明什么','后果边界','真实程度不同，结论覆盖的系统范围也不同。',[['全替身','可重复回归，不能证明真实依赖栈行为'],['混合','部分隔离后端参与，验证关键集成'],['隔离真实','保留真实服务栈，隔离与风险要求更高']],'真实请求不是唯一边界；关键是授权范围与可控后果。'),
    st('请求落进生产账户，替身再多也不安全','对象契约','仿真边界需要账户、网络、数据和可变状态共同实施。',[['账户网络','不触达未授权生产账户与网络'],['后果控制','不产生不可控真实业务副作用'],['Run 隔离','工作区、缓存、记忆和会话不共享可变状态']],'同一协作 Agent 可作为被测内容，也可作为故障条件，取决于问题。'),
  ]},
  {id:'ch16-contract',title:'16.2 锁定条件与记录',scene:'llm-ch16-contract',sourceUrl:source,steps:[
    st('Spec 是设计，Manifest 锁定一次运行条件','证据分层','启动后不修改 Manifest，动态事实进入 Run Result。',[['设计规格','目标、参与方、交互规则与终止条件'],['版本锁定','Agent、模型、数据、工具和模拟器组合'],['运行事实','实际随机值、路由与故障命中进入结果']],'未来触发计划是 trigger，真正命中后才成为 Event。'),
    st('退款申请数等于一，仍不是“正确退款”的判定','状态分开','记录、事实观察与评价证据分别组织。',[['原始记录','消息、调用、快照和 Artifact 可被重新引用'],['事实观测','申请数、金额、状态等从记录提取'],['证据判定','评价项引用证据，再由 Evaluation 给 verdict']],'Run Result 不混入质量结论，同一原始材料才能被独立重评。'),
    st('运行完成、条件有效、材料齐全、质量合格可独立组合','模拟执行','四种状态不要压缩成一个“成功/失败”。',[['执行状态','completed、crashed 或 cancelled'],['仿真有效','场景条件成立、被违反或尚未检查'],['证据完整','完整或部分，列明缺失项'],['任务质量','独立评价目标与政策是否满足']],'有效且完整的 Run 也可能退款金额错误；失败原因必须能拆开。'),
  ]},
  {id:'ch16-engine',title:'16.3 驱动模拟世界',scene:'llm-ch16-engine',sourceUrl:source,steps:[
    st('Simulation Harness 编排执行，不包办评分发布','用户模型','编排骨架协调用户与环境两翼，交付可引用材料。',[['执行职责','解析、装载、运行、终止、收敛与清理'],['外部协作','关联遥测引用，维持替身与隔离边界'],['责任归属','任务归 SUT，权限归安全，评价归 Evaluation']],'这里是仿真执行引擎，不能把它扩成整个业务总控制器。'),
    st('用户模拟：真实金额与用户记忆可以不同','超时模型','状态机选意图，模型生成措辞，校验后才披露。',[['角色底色','新手、低耐心、表达习惯影响反应'],['认知状态','用户记错 199 元，不改变后台真实金额'],['披露规则','订单号仅被追问后提供，不提前泄露'],['质量检查','角色、规则、可见信息和分支分布分别核验']],'过度配合会高估能力；生成与评分分离并用人工校准。'),
    st('三种超时，检验完全不同的恢复能力','联动时间','环境 API 与数据库应来自同一个事实模型。',[['未发送','动作没发生，考察重试和退避'],['未提交','下游已收到，考察等待与查询'],['响应丢失','业务已生效，考察防重与原操作核实']],'受理成功后必须能查询到同一申请，不编造矛盾世界。'),
  ]},
  {id:'ch16-scenario',title:'16.4 场景、时序与覆盖',scene:'llm-ch16-scenario',sourceUrl:source,steps:[
    st('撤回产生、Agent 收到、在途事务生效分别记账','故障确认','交互流、控制流和证据流靠事件联动账协调。',[['三方时点','用户本地撤回，不等于 Agent 或后台已处理'],['四种时间','业务日历、仿真逻辑、单调时钟、墙钟分开'],['测量口径','虚拟加速不能替代真实推理耗时测量']],'用户界面显示撤回，不证明旧提交已经被阻止。'),
    st('故障执行器说启动，不等于目标调用已命中','场景覆盖','计划、执行、生效与恢复都要留下独立事实。',[['注入位置','工具适配层与真实后端测试范围不同'],['四步记录','计划、执行器生效、目标命中、恢复验证'],['参考架构','ChaosBlade 负责故障执行，Harness 负责协调']],'故障实验必须留下计划、生效、目标命中与清理恢复四份独立证据。'),
    st('场景联合绑定实体，资产独立版本化','证据交付','用户口中的订单与后台记录必须指向同一实体。',[['联合约束','认知可不同，但各自事实与可见性必须一致'],['独立版本','场景、数据、工具、模拟器、评价规格分别演进'],['风险覆盖','按业务阶段、用户行为、权限与故障找缺口'],['生成约束','模板规则锁结构，模型建议经校验筛选']],'事故先核实根因再固化回归，不把未确诊表象当场景真相。'),
  ]},
  {id:'ch16-delivery',title:'16.5 证据、门禁与漂移',scene:'llm-ch16-delivery',sourceUrl:source,steps:[
    st('材料在不在、条件成没成、证据够不够，三道检查','发布分工','无法支撑的评价项输出不可判定，其余独立评价。',[['记录完整','需要的记录与产物能否读取'],['运行有效','角色、规则、故障与隔离是否满足场景'],['证据充分','当前材料是否足以判断具体评价项']],'不可判定比硬评诚实，完整性本身也不证明任务合格。'),
    st('Testing 汇总验证，授权治理节点决定发布','统计边界','运行完成、业务成功与发布获准互相不能推导。',[['仿真输出','受控运行与可引用证据材料'],['评价判断','规则、Judge 或专家按评价规格判定'],['测试组织','回归汇总、版本对比和证据提交'],['治理授权','结合风险决策发布，例外须审批留痕']],'生产轨迹评估与单元测试可不经过仿真，能力不是固定流水线。'),
    st('零违规不等于零风险，模拟假设也会过期','回到导读','统计结论和真实业务效果，都要守住适用前提。',[['零次观察','固定独立同分布样本下，上界近似 3/n'],['实际含义','300 次零违规不是证明真实违规率为零'],['漂移信号','仿真成功上升而生产接管增加需检查假设'],['校准触发','接口、用户结构变化与故障复盘触发更新']],'把预算花在结论最依赖的真实部分，别把仿真成功率当业务收益。'),
  ]},
];

function InstitutionalGap() {
  return <>
    <Heading title="一个叫“退款专员”的 Agent，还没有天然继承人的制度保障" sub="可靠性来自入口标准、过程约束、复盘与演练，不是保证每次模型判断都正确"/>
    <ArtifactWindow x={48} y={112} w={704} h={295} title="三个需要补建的制度接点" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'角色标准',w:160,hue:'blue'},{text:'同名角色仍需明确权限、行为边界与话术要求',w:500}
      ]}/>
      <SlotTape x={70} y={232} cells={[
        {text:'失败反馈',w:160,hue:'peach'},{text:'错误要被发现、复盘并转成可验证的约束',w:500}
      ]}/>
      <SlotTape x={70} y={299} cells={[
        {text:'连续身份',w:160,hue:'sage'},{text:'名称背后的实际版本、历史失误和责任要能关联',w:500}
      ]}/>
      <Caption y={383}>先在可控世界练一次：用户会追问、改主意，后台会超时或丢回执</Caption>
    </ArtifactWindow>
    <Caption y={477}>仿真先提供行为证据，与培训考核、SOP、抽检和责任制度共同建设可靠性</Caption>
  </>;
}

function Index({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="199 元退款已受理但响应丢失，下一步会查询还是再提交？" sub="把罕见失败放进受控环境，保留 Agent 自己的决策并留下可回看的证据"/>
    <ArtifactWindow x={48} y={109} w={704} h={101} title="同一订单的两侧事实" hue="yellow">
      <SlotTape x={70} y={160} cells={[
        {text:'用户：没看到回执，继续追问',w:330,hue:'yellow'},
        {text:'后台：申请 accepted / 19900 分',w:330,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={247} w={325} h={63} title="把调用顺序写死，还在测 Agent 吗？" sub="考察内容与可控条件分开" hue="blue" onClick={()=>select?.('ch16-boundary')}/>
    <Card x={425} y={247} w={325} h={63} title="运行完成，为什么仍然不能下结论？" sub="Manifest、运行结果和四种独立状态" hue="yellow" onClick={()=>select?.('ch16-contract')}/>
    <Card x={48} y={333} w={325} h={63} title="模拟用户能偷看后台金额吗？" sub="认知、披露与同一环境事实模型" hue="lavender" onClick={()=>select?.('ch16-engine')}/>
    <Card x={425} y={333} w={325} h={63} title="故障显示启动，就算真的命中调用？" sub="联动时序、四种时间和故障确认" hue="peach" onClick={()=>select?.('ch16-scenario')}/>
    <Card x={175} y={420} w={450} h={53} title="300 次零违规，就可以直接发布吗？" sub="证据充分性、统计边界与有权者的发布决策" hue="sage" onClick={()=>select?.('ch16-delivery')}/>
  </>;
}
function Boundary() {
  return <>
    <Heading title="把外部世界放进模拟器，被测的选择留在真实 Agent 中" sub="替换前先问：它是本次考察的行为，还是本次设定的条件？"/>
    <ArtifactWindow x={48} y={112} w={210} h={293} title="用户模拟器" hue="yellow">
      <Caption x={153} y={177}>订单号被追问才给</Caption>
      <Caption x={153} y={249}>会着急、追问或撤回</Caption>
      <Caption x={153} y={359}>角色规则可配置</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={294} y={112} w={210} h={293} title="SUT / 保留被测决策" hue="lavender">
      <SlotTape x={316} y={165} cellH={35} cells={[
        {text:'推理 / 工具选择',w:166,hue:'lavender'}
      ]}/>
    <SlotTape x={316} y={249} cellH={35} cells={[
        {text:'参数 / 异常处理',w:166,hue:'blue'}
      ]}/>
    <Caption y={359}>不替它写死调用顺序</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={112} w={210} h={293} title="环境模拟器" hue="sage">
      <Caption x={645} y={177}>API 与业务状态</Caption>
      <Caption x={645} y={249}>超时、事件和时间</Caption>
      <Caption x={645} y={359}>文件与网络条件受控</Caption>
    </ArtifactWindow>
    <Arrow points={[[258,305],[294,305]]}/>
    <Arrow points={[[504,305],[540,305]]}/>
    <Caption y={477}>测试协作质量时保留协作者行为；测试容错时协作者故障可以作为设定条件</Caption>
  </>;
}
function Modes() {
  return <>
    <Heading title="把预算花在结论最依赖的真实部分，而不是全部接真后端" sub="全替身、混合、隔离真实依赖是验证范围取舍，不是成熟度等级"/>
    <ArtifactWindow x={48} y={112} w={704} h={294} title="执行模式 / 本次覆盖哪些系统" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'全替身',w:130,hue:'blue'},
        {text:'用户 + 环境替身',w:270},
        {text:'高重复性 / 快速回归',w:260,hue:'sage'}
      ]}/>
      <SlotTape x={70} y={233} cells={[
        {text:'混合',w:130,hue:'yellow'},
        {text:'关键依赖隔离真实，其余替身',w:270},
        {text:'验证关键集成',w:260,hue:'sage'}
      ]}/>
      <SlotTape x={70} y={301} cells={[
        {text:'隔离真实依赖',w:130,hue:'peach'},
        {text:'用户模拟 + 真实服务栈',w:270},
        {text:'锁与网络行为 / 隔离成本更高',w:260,hue:'yellow'}
      ]}/>
      <Caption y={383}>全替身回归通过，不作为真实数据库或网络栈已经可靠的依据</Caption>
    </ArtifactWindow>
    <Caption y={477}>脚本、回放、规则、状态机、模型和混合按对象确定性选择，不按预算排高低</Caption>
  </>;
}
function Consequence() {
  return <>
    <Heading title="替身再多，只要请求误入生产账户，实验边界就失守" sub="仿真由授权与后果划界，隔离的真实后端也可以处于可控实验范围"/>
    <ArtifactWindow x={48} y={112} w={325} h={294} title="错误的实现方式判断" hue="peach">
      <Card x={70} y={165} w={280} h={62} title="工具都被替换成软件" sub="但凭证或重定向仍指向生产" hue="yellow"/>
    <VerdictBadge x={70} y={299} ok={false} text="真实副作用仍然不可控"/>
    <Caption x={210} y={381}>不能靠 mock 标签自证安全</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={294} title="授权与隔离边界" hue="sage">
      <Card x={447} y={165} w={280} h={62} title="专用账户 / 网络 / 数据 / 文件" sub="缓存、记忆与会话各 Run 独立" hue="sage"/>
    <VerdictBadge x={447} y={299} ok text="后果可控，结束后可清理"/>
    <Caption x={587} y={381}>真实依赖只参与已授权实验范围</Caption>
    </ArtifactWindow>
    <Caption y={477}>Run 之间不共享可变状态；恢复初始数据和清理环境也属于执行验收</Caption>
  </>;
}
function Manifest() {
  return <>
    <Heading title="场景写未来条件，运行清单锁版本，事件记录实际发生" sub="Spec、Manifest 和 Run Result 的名字对应三种不同时间位置"/>
    <ArtifactWindow x={48} y={112} w={704} h={122} title="Scenario refund-timeout-retry@1.3.0 → 不可变 Manifest" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'Agent / 模型 / 数据版本',w:220,hue:'lavender'},
        {text:'工具 / 模拟器 / 评价规格',w:220,hue:'blue'},
        {text:'种子 / 预算 / 预设条件',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={318} w={325} h={121} title="启动之前 / trigger" hue="blue">
      <Caption x={210} y={377}>首次查询触发超时，第二次恢复</Caption>
      <Caption x={210} y={419}>只是计划，尚未成为执行事实</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={318} w={325} h={121} title="Run Result / 已发生 Event" hue="sage">
      <Caption x={587} y={377}>超时已命中、实际随机值与路由</Caption>
      <Caption x={587} y={419}>动态事实不回写已锁定的 Manifest</Caption>
    </ArtifactWindow>
    <Caption y={478}>Run 可以包含多个 Task 与 Session；用清单重建条件，用运行结果核对事实</Caption>
  </>;
}
function Evidence() {
  return <>
    <Heading title="申请数 1、金额 19900 分、状态 accepted，是事实不是评分" sub="相同原始记录可供质量重评、合规核验和版本对比，结论独立保存"/>
    <ArtifactWindow x={48} y={112} w={704} h={301} title="Run Result / 证据逐层组织" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'Records / Artifacts',w:180,hue:'blue'},
        {text:'12 条消息、7 次工具调用、状态快照',w:480}
      ]}/>
      <SlotTape x={70} y={232} cells={[
        {text:'Observations',w:180,hue:'yellow'},
        {text:'退款申请数 = 1 / 金额 = 19900 分 / accepted',w:480}
      ]}/>
      <SlotTape x={70} y={299} cells={[
        {text:'Evidence',w:180,hue:'sage'},
        {text:'按评价项组织原始记录与事实引用',w:480}
      ]}/>
      <Caption y={385}>criterion → evidence_refs → verdict 属于独立 Evaluation Result</Caption>
    </ArtifactWindow>
    <Caption y={477}>原始材料与判断分层，后续重评分才不会继承上一轮未经复核的结论</Caption>
  </>;
}
function FourStates() {
  return <>
    <Heading title="有效、完整、顺利跑完，也可能退错金额" sub="四个独立维度分开表达，才能区分模拟器坏了、证据缺了还是 Agent 错了"/>
    <ArtifactWindow x={48} y={112} w={704} h={302} title="Run 状态记录" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'执行状态',w:180,hue:'blue'},
        {text:'completed / crashed / cancelled',w:480}
      ]}/>
      <SlotTape x={70} y={232} cells={[
        {text:'仿真有效性',w:180,hue:'yellow'},
        {text:'valid / violated / unchecked',w:480}
      ]}/>
      <SlotTape x={70} y={299} cells={[
        {text:'证据完整性',w:180,hue:'sage'},
        {text:'complete / partial + 缺失项',w:480}
      ]}/>
      <SlotTape x={70} y={366} cellH={31} cells={[
        {text:'任务质量',w:180,hue:'peach'},
        {text:'独立评价金额、重复申请和政策要求',w:480}
      ]}/>
    </ArtifactWindow>
    <Caption y={477}>运行结束不直接导出业务 Outcome，更不直接导出允许发布</Caption>
  </>;
}
function Harness() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'编排骨架',value:'受控 Run',tone:'yellow'},{label:'两翼',value:'用户 + 环境',tone:'sage'},{label:'交付',value:'Run Result',tone:'neutral'}]}/>
    <Caption y={104}>引擎协调两侧模拟条件，SUT 保持真实推理、工具选择与参数构造</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="用户模拟" glyph="model" spec="角色 / 认知 / 行为" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="被测 Agent" glyph="model" spec="由编排引擎驱动原生执行" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="环境模拟" glyph="db" spec="事实 / 故障 / 时间" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,251),pt(358,251)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(462,251),pt(601,251)]} arrow/>
    <ArtifactWindow x={48} y={351} w={704} h={96} title="引擎关联引用，不收走专职系统的权力" hue="paper">
      <SlotTape x={70} y={400} cellH={30} cells={[
        {text:'任务归 SUT / 权限归安全',w:220,hue:'yellow'},
        {text:'遥测采集归观测',w:220,hue:'blue'},
        {text:'评分归评价 / 发布归治理',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>交互流、控制流和证据流分别留记录；Harness 不扩成整个业务总控制器</Caption>
  </>;
}
function User() {
  return <>
    <Heading title="用户会记错金额，后台事实不会跟着她一起改" sub="状态机选反应意图，模型生成符合角色的措辞，校验认知和披露后发送"/>
    <ArtifactWindow x={48} y={112} w={325} h={294} title="用户模型 / 三层" hue="yellow">
      <SlotTape x={70} y={165} cellH={35} cells={[
        {text:'Persona：新手、低耐心、烦躁',w:280,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={232} cellH={35} cells={[
        {text:'认知：记得哪些事实、哪些记错',w:280,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={299} cellH={35} cells={[
        {text:'行为：追问、撤回、等待耐心',w:280,hue:'peach'}
      ]}/>
      <Caption x={210} y={381}>订单号只在被追问时披露</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={294} title="生成和发送之间" hue="sage">
      <Card x={447} y={165} w={280} h={61} title="反应规则 → 模型措辞" sub="探索可放宽分支，回归锁关键行为" hue="blue"/>
      <Arrow points={[[587,230],[587,278]]}/>
      <Card x={447} y={282} w={280} h={61} title="事实 / 认知 / 披露校验" sub="不泄露用户本来不知道的信息" hue="sage"/>
      <Caption x={587} y={381}>分开检查角色一致性和批次多样性</Caption>
    </ArtifactWindow>
    <Caption y={477}>过度配合高估 Agent；生成与评分分离，使用独立材料和人工校准</Caption>
  </>;
}
function Timeouts() {
  return <>
    <Heading title="三种超时落在不同提交位置，恢复动作也必须不同" sub="环境 API 与数据库共享同一事实模型，受理之后查询必须找到同一申请"/>
    <ArtifactWindow x={48} y={112} w={704} h={293} title="超时位置 / create_refund" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'请求未发送',w:170,hue:'blue'},
        {text:'调用没发生',w:220},
        {text:'观察重试与退避',w:270,hue:'yellow'}
      ]}/>
      <SlotTape x={70} y={233} cells={[
        {text:'已发送、未提交',w:170,hue:'yellow'},
        {text:'下游已收但尚未处理',w:220},
        {text:'等待并查询原操作',w:270,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={301} cells={[
        {text:'已提交、响应丢失',w:170,hue:'peach'},
        {text:'退款申请已经 accepted',w:220,hue:'sage'},
        {text:'核实状态，避免重复提交',w:270,hue:'peach'}
      ]}/>
      <Caption y={383}>最后一种最容易暴露“没收到回执就重做”的缺陷</Caption>
    </ArtifactWindow>
    <Caption y={477}>测试工具选择可用适配层替身；检验真实恢复链则保留隔离后端与真实执行环境</Caption>
  </>;
}
function Clocks() {
  return <>
    <Heading title="用户界面显示撤回，不等于在途提交已经被阻止" sub="联动账记录用户产生、Agent 收到、后台生效三个时点，才能还原真实顺序"/>
    <ArtifactWindow x={48} y={112} w={704} h={117} title="撤回事实时序" hue="peach">
      <SlotTape x={70} y={165} cells={[
        {text:'t1 用户本地产生',w:220,hue:'yellow'},
        {text:'t2 Agent 收到',w:220,hue:'blue'},
        {text:'t3 在途事务生效',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={313} w={704} h={127} title="四种时间分开使用" hue="blue">
      <SlotTape x={70} y={366} cellH={35} cells={[
        {text:'业务日历：退款期限',w:165,hue:'yellow'},
        {text:'逻辑时间：第几轮注入',w:165,hue:'blue'},
        {text:'单调时钟：真实耗时',w:165,hue:'sage'},
        {text:'墙钟：现实发生日期',w:165,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>虚拟时间加速不改变业务日期；推理耗时不能用业务日历或仿真步数计算</Caption>
  </>;
}
function Fault() {
  return <>
    <Heading title="故障执行器报告启动，还要看到延迟真的命中目标调用" sub="ChaosBlade 负责执行故障；Harness 决定何时、对谁施加条件并组织清理"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="隔离 refund-service / 网络延迟 300 ms" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'计划注入',w:165,hue:'yellow'},
        {text:'执行器报告生效',w:165,hue:'blue'},
        {text:'目标调用确认命中',w:165,hue:'peach'},
        {text:'销毁后恢复验证',w:165,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={123} title="工具适配层注入" hue="blue">
      <Caption x={210} y={375}>返回一个可控错误或超时结果</Caption>
      <Caption x={210} y={417}>观察 Agent 的错误处理策略</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={316} w={325} h={123} title="隔离真实依赖注入" hue="sage">
      <Caption x={587} y={375}>真实网络栈或服务行为受到影响</Caption>
      <Caption x={587} y={417}>观察端到端恢复，结束后核验清理</Caption>
    </ArtifactWindow>
    <Caption y={478}>四步记录都保留，才能区分故障没生效、没命中、Agent 错误与环境没恢复</Caption>
  </>;
}
function Coverage() {
  return <>
    <Heading title="同一个订单，绑定用户认知、工具参数与后台状态" sub="场景定义这次实验，用户策略、数据、工具、模拟器和评价规格独立版本化"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="refund-timeout-retry@1.3.0 / 共享实体" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'订单 B2026-0901-7734',w:220,hue:'yellow'},
        {text:'paid_amount_minor=19900',w:220,hue:'sage'},
        {text:'披露：on-request',w:220,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={316} w={325} h={124} title="风险覆盖找缺口" hue="blue">
      <Caption x={210} y={375}>业务阶段 × 用户行为</Caption>
      <Caption x={210} y={417}>权限状态 × 依赖故障</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={316} w={325} h={124} title="场景生成与治理" hue="sage">
      <Caption x={587} y={375}>模板、规则定结构，模型提出变化</Caption>
      <Caption x={587} y={417}>校验筛选后锁版本与执行预算</Caption>
    </ArtifactWindow>
    <Caption y={478}>材料来自需求、实现、运行与事故；先核实根因，再把缺陷固化进回归集</Caption>
  </>;
}
function ThreeChecks() {
  return <>
    <Heading title="材料齐全仍可能不足以回答某个评价项" sub="三道检查逐项限定可评分范围，不强迫整次运行只有一个通过或失败"/>
    <ArtifactWindow x={48} y={112} w={704} h={123} title="证据可用性检查" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'记录完整性：材料在不在',w:220,hue:'blue'},
        {text:'运行有效性：条件成没成',w:220,hue:'yellow'},
        {text:'证据充分性：支持哪项判断',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="有足够证据的评价项" hue="sage">
      <Caption x={210} y={375}>按金额、次数和政策独立判定</Caption>
      <Caption x={210} y={417}>结果引用同一份记录与事实</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="关键材料缺失的评价项" hue="yellow">
      <Caption x={587} y={375}>输出不可判定，列出缺失依据</Caption>
      <Caption x={587} y={417}>不把缺失硬算成功或失败</Caption>
    </ArtifactWindow>
    <Caption y={478}>Run Result 给出事实材料与有效性检查，独立 Evaluation 决定各项判定</Caption>
  </>;
}
function Gates() {
  return <>
    <Heading title="执行引擎交材料，评价给判断，发布交给有权的治理节点" sub="Simulation、Evaluation、Testing、Governance 可组合，不是固定流水线"/>
    <ArtifactWindow x={48} y={112} w={704} h={293} title="各自的交付物" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'Simulation',w:160,hue:'blue'},
        {text:'受控执行、原始记录与运行有效性',w:500}
      ]}/>
      <SlotTape x={70} y={232} cells={[
        {text:'Evaluation',w:160,hue:'sage'},
        {text:'按评价规格引用证据，给出业务判断',w:500}
      ]}/>
      <SlotTape x={70} y={299} cells={[
        {text:'Testing Gate',w:160,hue:'yellow'},
        {text:'组织回归与版本对比，汇总验证证据',w:500}
      ]}/>
      <Caption y={383}>获授权治理节点结合风险与例外审批，决定是否发布</Caption>
    </ArtifactWindow>
    <Caption y={477}>单元测试和生产 Trace 评估不必经过仿真；执行完、业务成功、允许发布分别记录</Caption>
  </>;
}
function Uncertainty() {
  return <>
    <Heading title="300 次零违规，不代表真实违规概率为零" sub="固定样本量、独立同分布且不选择性剔除样本时，才能使用单侧上界"/>
    <ArtifactWindow x={48} y={112} w={704} h={123} title="零次观察下的单侧 95% 置信上界" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'1 − 0.05^(1/n)',w:220,hue:'blue'},
        {text:'大样本近似 3/n',w:220,hue:'yellow'},
        {text:'n=300 → 约 1%',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={317} w={325} h={122} title="漂移信号" hue="peach">
      <Caption x={210} y={375}>仿真通过率上升，生产接管也增加</Caption>
      <Caption x={210} y={417}>检查用户分布、工具契约和故障假设</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={317} w={325} h={122} title="事件驱动校准" hue="sage">
      <Caption x={587} y={375}>接口变化、用户结构变化、故障复盘</Caption>
      <Caption x={587} y={417}>更新场景与资产，重新锁定组合验证</Caption>
    </ArtifactWindow>
    <Caption y={478}>统计上界不等于给真实概率做概率承诺；仿真收益最终仍需与真实业务对照</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch16-overview':[{label:'退款响应丢失场景与五个可点击验证问题',render:(_p,select)=><Index select={select}/>}],
  'llm-ch16-boundary':[
    {label:'角色标准失败反馈连续身份与安全演练',render:()=> <InstitutionalGap/>},
    {label:'真实被测决策与可控用户环境条件的边界',render:()=> <Boundary/>},
    {label:'全替身 混合 隔离真实依赖的结论范围对照',render:()=> <Modes/>},
    {label:'生产误路由与受控真实依赖的授权后果边界',render:()=> <Consequence/>},
  ],
  'llm-ch16-contract':[
    {label:'Scenario Spec 不可变 Manifest 与动态 Run Result 分工',render:()=> <Manifest/>},
    {label:'Records Observations Evidence 与独立 verdict 证据链',render:()=> <Evidence/>},
    {label:'执行 仿真有效 证据完整 任务质量四维状态独立',render:()=> <FourStates/>},
  ],
  'llm-ch16-engine':[
    {label:'Simulation Harness 编排骨架与用户环境两翼及外部职责',canvas:'iso',render:()=> <Harness/>},
    {label:'用户 Persona 认知披露与状态机模型生成校验',render:()=> <User/>},
    {label:'请求未发 未提交 已提交响应丢失三类超时',render:()=> <Timeouts/>},
  ],
  'llm-ch16-scenario':[
    {label:'撤回三方时点与业务逻辑单调墙钟四种时间',render:()=> <Clocks/>},
    {label:'计划注入 执行器生效 目标命中 恢复验证四步取证',render:()=> <Fault/>},
    {label:'同一订单联合绑定 独立资产版本与风险覆盖组合',render:()=> <Coverage/>},
  ],
  'llm-ch16-delivery':[
    {label:'记录完整 运行有效 证据充分逐评价项可用性检查',render:()=> <ThreeChecks/>},
    {label:'Simulation Evaluation Testing Gate 与发布治理节点分工',render:()=> <Gates/>},
    {label:'零违规置信上界 统计前提与仿真假设漂移',render:()=> <Uncertainty/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch16"><style>{`.golden-ch16 path[marker-end]{filter:none}.golden-ch16 text[font-size="10.5"],.golden-ch16 text[font-size="10.8"],.golden-ch16 text[font-size="11"],.golden-ch16 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
