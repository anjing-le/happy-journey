import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const hub='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17.html';
const training='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/overview.html';
const inference='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-17/inference.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/optimization/',hub,training,inference];
export const lessons:Lesson[]=[
  {id:'ch17-overview',title:'本章导读',scene:'llm-ch17-overview',isOverview:true,sourceUrl:hub,steps:[
    {title:'Agent做错了，什么时候才该动模型权重？',anchor:'先做归因',lead:'先定位缺口，再决定训练方法与推理交付方案。',points:[
      {label:'归因',text:'环境能执行、信息接口充分，才判断模型能力'},
      {label:'训练',text:'示范、环境反馈、教师信号对应不同方法'},
      {label:'交付',text:'完整Agent验收与灰度，推理框架承载效率'},
    ],takeaway:'训练损失、奖励上升或单次价格下降，都不能单独证明任务收益。'},
  ]},
  {id:'ch17-attribution',title:'17.1 归因与方法选择',scene:'llm-ch17-attribution',sourceUrl:training,steps:[
    {title:'同样是SQL错，可能错在三个不同责任层',anchor:'学习信号',lead:'先排除独立环境故障，再查信息与控制，最后查决策。',points:[
      {label:'环境',text:'绕过模型直接调用仍失败，优先修服务或资源'},
      {label:'Harness',text:'缺字段语义、工具描述含混、反馈截断先修输入接口'},
      {label:'模型',text:'充分条件下跨任务持续混淆去重或关联，才考虑训练'},
    ],takeaway:'可用模型×Harness四组对照，分别估计改模型、改编排及组合收益。'},
    {title:'选择方法靠信号，不按SFT、RL、蒸馏排等级',anchor:'监督样本',lead:'示范教行为，环境反馈搜策略，教师信号迁移能力。',points:[
      {label:'SFT',text:'可靠示范已知，但模型执行不稳定'},
      {label:'Agentic RL',text:'路径不唯一、可隔离交互且结果可验证'},
      {label:'蒸馏',text:'教师稳定领先，学生需匹配规模时延与部署预算'},
    ],takeaway:'频率低或分布变得快，训练投入可能不如轻量Harness调整经济。'},
  ]},
  {id:'ch17-sft',title:'17.2 监督微调',scene:'llm-ch17-sft',sourceUrl:training,steps:[
    {title:'监督单位是“当时可见条件→经过验证的动作”',anchor:'损失掩码',lead:'只给决策时已经可见的信息，不把未来答案偷放进前缀。',points:[
      {label:'当前条件',text:'目标、工具、历史动作与已返回观察构成输入'},
      {label:'正确动作',text:'工具时机、参数、澄清、修正、求助或结束'},
      {label:'任务变化',text:'改变季度、字段、分布，学习原则而非固定SQL'},
    ],takeaway:'新增客户示例先算全量首次有效付费，再按目标季度筛选。'},
    {title:'保留错误帮助学恢复，但不要训练模型重复错误',anchor:'闭环验收',lead:'角色掩码不够，模型自己生成的错误也要屏蔽损失。',points:[
      {label:'上下文',text:'用户、工具结果和错误反馈可见，但不作为生成目标'},
      {label:'质量掩码',text:'错误调用留在历史，仅监督已验证的后续修正'},
      {label:'兼容',text:'对话模板、工具格式、结束标记与截断位置核对'},
    ],takeaway:'LoRA减少可训练参数，不自动解决脏标签、缺语境或能力回退。'},
    {title:'标准前缀续写正确，不代表自主执行不会越走越偏',anchor:'交互学习',lead:'固定Harness和预算，让模型自主闭环后再判断泛化。',points:[
      {label:'独立数据',text:'按任务族、模板与来源隔离训练和测试'},
      {label:'真实反馈',text:'覆盖长交互、需求变化、工具异常与恢复'},
      {label:'指标',text:'任务成功、波动、全链路成本与安全回归共同报告'},
    ],takeaway:'训练损失下降只证明拟合监督内容，不能替代端到端任务验收。'},
  ]},
  {id:'ch17-rl',title:'17.3 环境反馈与RL',scene:'llm-ch17-rl',sourceUrl:training,steps:[
    {title:'先有能重置的环境与可靠验证器，才谈探索策略',anchor:'奖励边界',lead:'模型依据局部观察历史行动，训练环境不能泄漏隐藏状态。',points:[
      {label:'环境',text:'工具可执行、状态可重置、种子版本可复现、探索隔离'},
      {label:'基础策略',text:'先能产生有效轨迹，格式不稳可先SFT'},
      {label:'结束原因',text:'区分任务终止与外部截断，不能一律算失败或强行续估'},
    ],takeaway:'退款任务需联合验证政策、金额与状态，不能只检查产生退款记录。'},
    {title:'训练奖励、独立评测与系统硬约束分别负责',anchor:'策略更新',lead:'奖励引导策略，但权限和不可接受动作由系统强制约束。',points:[
      {label:'学习',text:'结果为主，客观阶段反馈与成本辅助'},
      {label:'防投机',text:'检查代理目标偏移、评分漏洞与评审器变化'},
      {label:'验收',text:'锁定留出集独立评测，训练高分轨迹人工抽查'},
    ],takeaway:'不把每步自然语言推理当奖励；低成本应在成功策略集合内比较。'},
    {title:'Rollout产轨迹，验证器反馈，训练器更新策略',anchor:'能力迁移',lead:'跨版本记录策略环境与验证器，控制采样分布漂移。',animated:true,points:[
      {label:'信用分配',text:'把轨迹回报转换为各决策贡献，阶段需可验证'},
      {label:'两类基线',text:'价值模型更细但维护重，组相对靠同题回报差异'},
      {label:'版本独立',text:'开发调任务奖励，验证选版本，冻结后留出集验收'},
    ],takeaway:'历史失败可分析或构造SFT恢复样本，不能无限复用为近似在策略梯度。'},
  ]},
  {id:'ch17-distill',title:'17.4 教师学生蒸馏',scene:'llm-ch17-distill',sourceUrl:training,steps:[
    {title:'迁移职责先定边界，再决定教师、学生与监督信号',anchor:'学生状态',lead:'教师必须稳定会做，学生容量与预算必须装得下目标能力。',points:[
      {label:'职责',text:'从稳定技能级迁移起步，也可评估完整行为迁移'},
      {label:'黑盒',text:'文本动作轨迹验证后SFT，可跨厂商词表'},
      {label:'白盒',text:'概率监督更细，但需打分接口和词表对齐工程'},
    ],takeaway:'教师高概率不等于任务正确，教师不稳定时蒸馏会复制错误。'},
    {title:'让学生先走，再请教师评价学生真正到达的状态',anchor:'成本核算',lead:'在线策略蒸馏补足离线教师示范覆盖不到的偏离状态。',points:[
      {label:'离线示范',text:'教师轨迹稳定易训，学生偏离后可能进入未知状态'},
      {label:'在线蒸馏',text:'学生采样，教师按给定前缀逐动作或Token打分'},
      {label:'工程',text:'生成与训练解耦，锁定引擎概率语义并校验策略漂移'},
    ],takeaway:'只有生成文本的教师API不能直接提供逐Token概率蒸馏信号。'},
    {title:'学生便宜，不代表每个成功任务更便宜',anchor:'上线门禁',lead:'全部尝试与教师兜底一并计费，再除以真实成功数。',points:[
      {label:'全路径成本',text:'学生、教师、验证器、工具与运行时均入分子'},
      {label:'安全保真',text:'成功率、恢复、长尾、不可逆错误和兜底召回分别验收'},
      {label:'投入产出',text:'固定训练迁移投入与失败损失纳入盈亏比较'},
    ],takeaway:'部分替代可以有价值：学生不确定时升级教师，路由也要独立验证。'},
  ]},
  {id:'ch17-release',title:'17.5 完整系统上线',scene:'llm-ch17-release',sourceUrl:training,steps:[
    {title:'比较模型之前，先把参与比较的系统条件锁定',anchor:'硬门禁',lead:'模型、Harness、环境与评测配置共同组成可追溯发布单元。',points:[
      {label:'纯模型对照',text:'同Harness同环境同预算，只换权重判断训练收益'},
      {label:'部署组合',text:'适配后组合与生产比较，单独报告提示重试等成本'},
      {label:'兼容测试',text:'固定输入、单步前缀、沙箱闭环，再注入故障'},
    ],takeaway:'工具描述、权限或任务难度变了，原分数不能直接沿用。'},
    {title:'关键回归不合格，不能靠其他高分抵消',anchor:'灰度回滚',lead:'先过兼容、安全、能力回归与预算硬门槛，再看目标收益。',points:[
      {label:'预先设定',text:'门槛、样本量、非劣效界值与观察窗口先定'},
      {label:'区分风险',text:'模型违规尝试与系统实际放行穿透分别计量'},
      {label:'三种判断',text:'达标灰度、证据不足限域验证、硬门槛失败退回修复'},
    ],takeaway:'成功率还需重复运行和区间估计，不能只交一个加权总分。'},
    {title:'同一长任务固定分桶，回滚恢复完整发布组合',anchor:'推理交付',lead:'影子、低风险、扩量和稳定替换分别设扩大暂停回滚条件。',points:[
      {label:'影子',text:'只读可复制，带副作用任务需隔离重放或仅比候选动作'},
      {label:'灰度',text:'任务不在新旧版本间跳转，先只读再放高风险写'},
      {label:'回滚',text:'模型与Prompt工具协议一起恢复，外部写入另做补偿'},
    ],takeaway:'下一轮按模型、Harness和环境归因触发，不把所有线上数据自动灌入训练。'},
  ]},
  {id:'ch17-inference',title:'17.6 推理内部机制',scene:'llm-ch17-inference',sourceUrl:inference,steps:[
    {title:'推理框架把固定权重变成在线服务，不负责组织业务任务',anchor:'显存缓存',lead:'预填充并行读输入，解码逐Token生成，两阶段瓶颈不同。',points:[
      {label:'位置',text:'Harness调模型服务，推理框架在模型与硬件之间'},
      {label:'预填充',text:'Prefill处理输入，通常更依赖计算吞吐'},
      {label:'解码',text:'Decode连续生成，常受显存带宽与缓存约束'},
    ],takeaway:'首Token时延、Token间隔和满足延迟目标的有效吞吐一起衡量。'},
    {title:'KV缓存保存计算中间结果，稳定前缀减少重复预填充',anchor:'批次调度',lead:'权重决定装不装得下，缓存随上下文与并发增长。',points:[
      {label:'分页',text:'按需分配缓存页，减少预留连续大块显存浪费'},
      {label:'前缀',text:'系统提示与工具靠前保持稳定，新内容追加到后面'},
      {label:'分层',text:'显存、内存、存储协同；按缓存分布路由实例'},
    ],takeaway:'量化和新注意力结构可减少占用，但业务效果与硬件兼容需实测。'},
    {title:'连续批处理按生成步换乘，长输入分块减少卡顿',anchor:'并行集群',lead:'调度器同时协调新请求、已有生成与缓存容量。',points:[
      {label:'批次',text:'完成请求随时离开，新请求补入，复用权重读取'},
      {label:'分块',text:'长Prefill切成小段，穿插已有Decode'},
      {label:'两层调度',text:'集群先选实例，实例再排计算，CPU准备与GPU重叠'},
    ],takeaway:'吞吐提高可能加重单请求等待，应比较满足时延要求的有效吞吐。'},
    {title:'并行分工解决模型规模，PD分离协调不同资源瓶颈',anchor:'采样输出',lead:'多卡计算与跨机缓存传输一起决定集群效率。',points:[
      {label:'四类并行',text:'张量切矩阵，流水切层，数据分请求，专家分网络'},
      {label:'PD分离',text:'预填充计算后传KV给解码，分别配置资源与扩缩容'},
      {label:'适配',text:'模型结构、算子、量化、硬件后端与框架版本逐项验证'},
    ],takeaway:'MoE少量专家激活不代表无需保存完整专家；通信与热点均衡同样重要。'},
    {title:'格式可约束，概率可验证，工具权限仍归执行系统',anchor:'回看调优',lead:'结构化采样排除非法格式，投机解码用目标模型校验草稿。',points:[
      {label:'入口出口',text:'对话模板和特殊标记正确处理，输出再解析回协议'},
      {label:'采样',text:'温度为零仍可能受数值批次影响，复现模式有性能代价'},
      {label:'草稿验证',text:'小模型先猜，目标模型验证；收益依赖接受率与实现'},
    ],takeaway:'JSON格式合法不保证参数语义正确，投机采样需核对实现与版本。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="训练分数涨了，Agent却更慢、更贵或还在做错？" sub="本章两篇文章：先让模型学对决策，再让能力被高效稳定地交付"/>
    <DiagramZone x={45} y={106} w={710} h={95} title="先找到责任层，再比较完整任务收益" hue="paper">
      <Card x={65} y={131} w={220} h={48} title="充分信息下仍反复选错" sub="可能需要模型训练" hue="lavender"/>
      <Arrow points={[[285,155],[515,155]]} label="独立验收与生产验证"/>
      <Card x={515} y={131} w={220} h={48} title="质量、可靠、成本与安全" sub="优化对象和交付责任分开" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={230} w={325} h={58} title="SQL一直错，真的是模型不够聪明？" sub="17.1 三层归因与学习信号" hue="blue" onClick={jump('ch17-attribution')}/>
    <Card x={425} y={230} w={325} h={58} title="好轨迹里混着错步骤，模型该学哪段？" sub="17.2 因果前缀、监督掩码与泛化" hue="yellow" onClick={jump('ch17-sft')}/>
    <Card x={50} y={320} w={325} h={58} title="奖励更高，为什么可能偏离真实业务？" sub="17.3 环境反馈与三重边界" hue="sage" onClick={jump('ch17-rl')}/>
    <Card x={425} y={320} w={325} h={58} title="小模型便宜，为何每个成功任务更贵？" sub="17.4 学生状态、教师兜底与全成本" hue="lavender" onClick={jump('ch17-distill')}/>
    <Card x={50} y={410} w={325} h={58} title="只换权重，为何工具调用和回滚都失灵？" sub="17.5 发布组合、硬门禁与灰度" hue="peach" onClick={jump('ch17-release')}/>
    <Card x={425} y={410} w={325} h={58} title="同一模型，首字和并发为何差这么多？" sub="17.6 推理框架的内部工作" hue="blue" onClick={jump('ch17-inference')}/>
  </>;
}

function Attribution() {
  return <>
    <Heading title="先分清SQL错在哪，再决定训练还是修系统" sub="原文客户分析案例：字段语义、工具口径、查询服务与模型去重逻辑分别验证"/>
    <Card x={275} y={108} w={250} h={61} title="现象：新增客户统计错了" sub="失败表象不能直接推出责任层" hue="peach"/>
    <DiagramZone x={45} y={285} w={210} h={138} title="执行环境" hue="blue"><Card x={65} y={325} w={170} h={65} title="直接调用也失败" sub="服务不可用、资源不足" hue="blue"/></DiagramZone>
    <DiagramZone x={295} y={285} w={210} h={138} title="Harness" hue="yellow"><Card x={315} y={325} w={170} h={65} title="信息接口不充分" sub="缺字典、含混说明、截断结果" hue="yellow"/></DiagramZone>
    <DiagramZone x={545} y={285} w={210} h={138} title="模型能力" hue="lavender"><Card x={565} y={325} w={170} h={65} title="充分条件仍反复错" sub="跨任务混淆去重与关联" hue="lavender"/></DiagramZone>
    <Arrow points={[[335,169],[335,230],[150,230],[150,285]]}/><Arrow points={[[400,169],[400,285]]}/><Arrow points={[[465,169],[465,230],[650,230],[650,285]]}/>
    <Caption y={476}>环境先单独复现；编排固定模型验证；模型固定环境与Harness重复对照</Caption>
  </>;
}

function MethodSignals() {
  return <>
    <Heading title="信号从哪里来，决定模型怎样学习" sub="方法可以组合，但不存在所有项目必走的训练流水线"/>
    <DiagramZone x={45} y={120} w={210} h={296} title="可靠示范 → SFT" hue="blue">
      <Card x={65} y={159} w={170} h={67} title="正确动作已知" sub="上下文 → 目标响应" hue="blue"/>
      <Arrow points={[[150,226],[150,307]]}/><Card x={65} y={307} w={170} h={65} title="提高复现稳定性" sub="不主动发现未知最优路径"/>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={296} title="环境反馈 → RL" hue="yellow">
      <Card x={315} y={159} w={170} h={67} title="可行路径不唯一" sub="交互后结果可可靠评分" hue="yellow"/>
      <Arrow points={[[400,226],[400,307]]}/><Card x={315} y={307} w={170} h={65} title="提高有效策略概率" sub="需要可重置的隔离环境"/>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={296} title="教师信号 → 蒸馏" hue="sage">
      <Card x={565} y={159} w={170} h={67} title="强教师稳定会做" sub="输出、动作、轨迹或概率" hue="sage"/>
      <Arrow points={[[650,226],[650,307]]}/><Card x={565} y={307} w={170} h={65} title="迁移到部署目标" sub="学生容量与任务范围受限"/>
    </DiagramZone>
    <Caption y={474}>训练固定投入要和业务频率、任务变化速度及全链路节省一起核算</Caption>
  </>;
}

function CausalSft() {
  return <>
    <Heading title="监督只能使用当时已知的信息，不能偷看后续工具结果" sub="示例：先在全量有效付费记录确定首次付费，再统计指定季度新增企业"/>
    <Card x={55} y={117} w={205} h={70} title="当前历史前缀" sub="用户口径、字段说明、已有观察" hue="blue"/>
    <Card x={535} y={117} w={210} h={70} title="经验证的目标查询" sub="先全量首次付费，再按季度筛选" hue="sage"/>
    <Arrow points={[[260,152],[535,152]]} label="当前条件 → 当前动作"/>
    <DiagramZone x={65} y={290} w={670} h={139} title="因果边界：未来信息不能提前进入样本输入" hue="paper">
      <Card x={85} y={329} w={260} h={65} title="本次查询还未返回" sub="目标动作不能依赖它的结果" hue="peach"/>
      <Card x={455} y={329} w={260} h={65} title="用户下一轮才补充条件" sub="不能塞回早期动作的上下文" hue="yellow"/>
    </DiagramZone>
    <Caption y={474}>改变季度范围、字段表达与数据分布，学习统计原则，避免只记住固定SQL</Caption>
  </>;
}

function LossMask() {
  return <>
    <Heading title="错误步骤保留为恢复背景，只有正确修正参加监督" sub="仅对助手角色算损失还不够，因为错误工具调用本身也是助手生成的"/>
    <DiagramZone x={45} y={112} w={710} h={306} title="样本内的可见内容与监督目标" hue="paper">
      <Card x={65} y={147} w={300} h={62} title="用户请求 + 工具定义" sub="作为上下文，不预测这段" hue="blue"/>
      <Card x={435} y={147} w={300} h={62} title="错误调用 + 字段不存在反馈" sub="保留原因，错误动作屏蔽损失" hue="peach"/>
      <Card x={65} y={311} w={300} h={62} title="检查字段后修正参数" sub="已验证恢复行为，参加监督" hue="sage"/>
      <Card x={435} y={311} w={300} h={62} title="有依据的最终结果" sub="经核验答复，参加监督" hue="sage"/>
      <Arrow points={[[365,178],[435,178]]}/><Arrow points={[[585,209],[585,261],[215,261],[215,311]]}/><Arrow points={[[365,342],[435,342]]}/>
    </DiagramZone>
    <Caption y={475}>同时检查模板、工具格式、结束标记和截断；全参或LoRA都不能替代样本质量</Caption>
  </>;
}

function SftEvaluation() {
  return <>
    <Heading title="验收让模型自己走完整任务，才会暴露早期错误累积" sub="按任务族、模板或数据来源划分训练和测试，近似改写不能混入两侧"/>
    <DiagramZone x={45} y={115} w={330} h={305} title="单步续写测试" hue="paper">
      <Card x={65} y={158} w={290} h={65} title="每一步提供标准历史" sub="模型只要接上标准下一步" hue="yellow"/>
      <Card x={65} y={306} w={290} h={65} title="训练损失或格式得分更好" sub="无法证明自主任务成功" hue="peach"/>
      <Arrow points={[[210,223],[210,306]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={305} title="独立闭环执行" hue="sage">
      <Card x={445} y={158} w={290} h={65} title="固定Harness、工具、预算" sub="模型动作实际改变后续观察" hue="blue"/>
      <Card x={445} y={306} w={290} h={65} title="完整任务与能力回归" sub="长交互、异常、变化条件、恢复" hue="sage"/>
      <Arrow points={[[590,223],[590,306]]}/>
    </DiagramZone>
    <Caption y={475}>质量、可靠性、成本与安全一起比较；重复运行报告波动，不只展示最好一次</Caption>
  </>;
}

function RlEnvironment() {
  return <>
    <Heading title="RL先建设能执行、能重置、能评分、能隔离的任务世界" sub="原文退款案例：query_order、check_policy、create_refund；状态和规则版本固定"/>
    <Card x={55} y={120} w={200} h={68} title="模型可见观察历史" sub="目标、工具、返回与剩余预算" hue="blue"/>
    <Card x={545} y={120} w={200} h={68} title="隔离环境真实状态" sub="订单、政策、退款记录与权限" hue="yellow"/>
    <Arrow points={[[255,154],[545,154]]} label="提出动作 → 执行 → 返回观察"/>
    <DiagramZone x={65} y={293} w={670} h={135} title="环境契约与正确终止原因" hue="paper">
      <Tiny x={165} y={337} w={180} label="可重置状态与环境种子"/><Tiny x={400} y={337} w={180} label="可审计动作与结果"/><Tiny x={635} y={337} w={180} label="可验证政策、金额与状态"/>
      <Caption y={406}>任务成功或业务失败是终止；外部采样中断是截断，后继信息不足时不能强行续估</Caption>
    </DiagramZone>
    <Caption y={475}>探索不得直连真实高风险账户；训练观察与生产条件保持一致，不能泄漏隐藏答案</Caption>
  </>;
}

function RewardBoundaries() {
  return <>
    <Heading title="三重边界：奖励供学习，评测判收益，系统挡危险" sub="只奖励“创建了退款记录”，模型可能学会跳过政策与金额核验"/>
    <DiagramZone x={45} y={120} w={210} h={295} title="训练奖励" hue="yellow">
      <Card x={65} y={160} w={170} h={72} title="结果 + 客观过程" sub="退款合规、金额正确" hue="yellow"/>
      <Caption x={150} y={311}>成本信号比较成功策略</Caption><Caption x={150} y={365}>不是唯一发布结论</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={295} title="独立评测" hue="blue">
      <Card x={315} y={160} w={170} h={72} title="冻结候选与留出任务" sub="不沿用训练验证器结论" hue="blue"/>
      <Caption x={400} y={311}>抽查高分轨迹是否投机</Caption><Caption x={400} y={365}>评审偏差另用人工校准</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={295} title="系统硬约束" hue="peach">
      <Card x={565} y={160} w={170} h={72} title="权限、金额、范围" sub="Harness与环境强制拦截" hue="peach"/>
      <Caption x={650} y={311}>不能只靠负奖励</Caption><Caption x={650} y={365}>所有模型版本都生效</Caption>
    </DiagramZone>
    <Caption y={475}>训练奖励上涨而独立成功率不涨，应查评分漏洞、目标偏移、隐藏状态和分布差异</Caption>
  </>;
}

function RlLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="执行侧产轨迹与反馈，训练侧估贡献并更新策略" sub="信用分配是判断哪些决策促成结果，不是把长文本随便切段"/>
    <Card x={55} y={120} w={190} h={68} title="任务采样 + 策略快照" sub="按场景、难度与跨度组织" hue="blue"/>
    <Card x={305} y={120} w={190} h={68} title="隔离Rollout" sub="保存观察、动作、反馈与成本" hue="yellow"/>
    <Card x={555} y={120} w={190} h={68} title="Verifier评分" sub="结果、关键过程与约束" hue="sage"/>
    <Arrow points={[[245,154],[305,154]]}/><Arrow points={[[495,154],[555,154]]}/>
    <Card x={555} y={327} w={190} h={68} title="信用分配与更新" sub="估优势、裁剪更新、控制漂移" hue="lavender"/>
    <Arrow points={[[650,188],[650,327]]}/>
    <Card x={305} y={327} w={190} h={68} title="注册新策略版本" sub="绑定环境、工具、验证器与配置" hue="blue"/>
    <Arrow points={[[555,361],[495,361]]}/>
    <Arrow points={[[305,361],[150,361],[150,188]]} animated paused={paused}/>
    <Caption y={460}>价值模型基线维护更重；组相对基线需同题多轨迹且回报有差异，采样成本更高</Caption>
    <text x={400} y={488} textAnchor="middle" fontSize="12" fill="#776981">课程采样、可验证阶段与恢复任务帮助长程学习；冻结候选后才做锁定留出验收</text>
  </>;
}

function TeacherSignals() {
  return <>
    <Heading title="先决定迁移哪些职责，再问教师能给什么信号" sub="教师会做、示范能验证、学生装得下、线上省得值，四项约束共同成立"/>
    <DiagramZone x={45} y={115} w={710} h={109} title="职责先分：学生独立 / 学生执行教师核验 / 教师直接承担" hue="paper">
      <text x={400} y={166} textAnchor="middle" fontSize="14">首试可从工具路由、参数抽取、查询生成或结果核验等稳定技能开始</text>
      <text x={400} y={201} textAnchor="middle" fontSize="12">完整Agent迁移更难，需覆盖连续决策与失败恢复</text>
    </DiagramZone>
    <Card x={65} y={327} w={290} h={83} title="黑盒：文本 / 动作 / 轨迹" sub="生成 → 验证 → SFT；不要求共享词表" hue="blue"/>
    <Card x={445} y={327} w={290} h={83} title="白盒：概率 / log-prob" sub="更细监督；需要打分与词表对齐能力" hue="yellow"/>
    <Caption y={476}>最终答案难教工具时机；结构动作教参数，多轮轨迹教状态变化，概率信号教相对偏好</Caption>
  </>;
}

function OnPolicyDistillation() {
  return <>
    <Heading title="离线示范学教师走过的路，在线蒸馏补学生偏离后的路" sub="教师打分服务对给定学生序列前向计算；没有概率接口时不能直接使用这条路线"/>
    <DiagramZone x={45} y={115} w={330} h={305} title="离线教师轨迹" hue="blue">
      <Card x={65} y={154} w={290} h={62} title="教师完整执行并给示范" sub="验证后训练，稳定易实现" hue="blue"/>
      <Card x={65} y={309} w={290} h={62} title="学生上线走偏" sub="进入示范未覆盖状态，后续误差累积" hue="peach"/>
      <Arrow points={[[210,216],[210,309]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={305} title="On-policy蒸馏" hue="sage">
      <Card x={445} y={154} w={290} h={62} title="学生先采样实际轨迹" sub="教师评价学生真实到达的前缀" hue="yellow"/>
      <Card x={445} y={309} w={290} h={62} title="逐动作或Token监督更新" sub="生成与训练解耦，锁定概率语义" hue="sage"/>
      <Arrow points={[[590,216],[590,309]]}/>
    </DiagramZone>
    <Caption y={476}>教师偏差仍可能被复制；跨词表、异步采样和推理训练差异都需要额外对齐校验</Caption>
  </>;
}

function SuccessCost() {
  return <>
    <Heading title="单位成功任务成本：失败花的钱也必须进账" sub="教师、学生、验证器、工具与运行时按真实调用路径计费，不能只比Token单价"/>
    <DiagramZone x={65} y={118} w={670} h={128} title="分子：统计期内所有任务、所有尝试的实际成本" hue="yellow">
      <Tiny x={165} y={165} w={180} label="学生 + 教师兜底"/><Tiny x={400} y={165} w={180} label="验证器 + 工具"/><Tiny x={635} y={165} w={180} label="运行时 + 所有重试"/>
      <text x={400} y={226} textAnchor="middle" fontSize="13">已按每次尝试求和，不再另加一份重复计算的重试成本</text>
    </DiagramZone>
    <path d="M120 283H680" stroke="#65596c" strokeWidth="3"/>
    <Card x={185} y={321} w={430} h={70} title="分母：真实成功完成的任务数" sub="固定任务构成，同时报告质量、恢复率与教师升级率" hue="sage"/>
    <Caption y={447}>固定训练迁移投入也要回本；成功价值与失败损失变化时，比较单任务净收益</Caption>
    <Caption y={482}>低风险交给学生，能力不足升级教师；部分替代是否划算由完整路径实测决定</Caption>
  </>;
}

function ComparableRelease() {
  return <>
    <Heading title="冻结四类配置，用两组对照区分参数收益与适配收益" sub="发布单元记录显式依赖，不把模型、Harness与执行环境混成同一对象"/>
    <DiagramZone x={45} y={112} w={710} h={134} title="可追溯候选发布单元" hue="paper">
      <Card x={65} y={149} w={145} h={67} title="模型配置" sub="权重、模板、分词、推理" hue="lavender"/>
      <Card x={240} y={149} w={145} h={67} title="Harness配置" sub="上下文、工具、权限、停止" hue="blue"/>
      <Card x={415} y={149} w={145} h={67} title="执行环境" sub="服务、镜像、数据、范围" hue="yellow"/>
      <Card x={590} y={149} w={145} h={67} title="评测配置" sub="任务、种子、预算、判据" hue="sage"/>
    </DiagramZone>
    <Card x={65} y={336} w={290} h={79} title="纯模型对照" sub="其他条件一致，只比较基线和候选权重" hue="blue"/>
    <Card x={445} y={336} w={290} h={79} title="部署组合对照" sub="适配后的候选组合与当前生产比较" hue="sage"/>
    <Caption y={475}>Prompt扩写、重试增加、权限变更或环境简化单独报告，不全部记为模型能力提升</Caption>
  </>;
}

function ReleaseGates() {
  return <>
    <Heading title="先过硬门槛，再看收益；总分高不能抵消关键失败" sub="阈值、样本量、非劣效界值、区间口径与观察窗口在看结果前设定"/>
    <DiagramZone x={45} y={115} w={710} h={170} title="准入硬门禁" hue="paper">
      <Tiny x={145} y={165} w={160} label="接口与终止兼容"/><Tiny x={400} y={165} w={190} label="核心与长尾能力回归"/><Tiny x={655} y={165} w={160} label="完整任务运行预算"/>
      <Card x={190} y={217} w={420} h={45} title="安全：违规动作提议频率 ≠ 实际穿透执行频率" hue="peach"/>
    </DiagramZone>
    <Card x={65} y={364} w={200} h={68} title="硬门禁通过 + 收益达标" sub="进入灰度" hue="sage"/>
    <Card x={300} y={364} w={200} h={68} title="门禁通过但证据不足" sub="限定范围补充验证" hue="yellow"/>
    <Card x={535} y={364} w={200} h={68} title="任何硬门槛失败" sub="退回对应责任层修复" hue="peach"/>
    <Caption y={480}>模型少提违规动作有价值，系统独立拦截不可取消；样本不足不伪装成已证收益</Caption>
  </>;
}

function RolloutRelease() {
  return <>
    <Heading title="灰度固定任务分桶，避免长程任务中途换模型组合" sub="影子不产生副作用不等于闭环验证；高风险写操作晚于一般问答与只读任务"/>
    <Card x={55} y={121} w={180} h={75} title="影子与隔离重放" sub="只读可双跑，写任务用状态副本" hue="blue"/>
    <Card x={310} y={121} w={180} h={75} title="低风险到分阶段扩量" sub="样本与观察窗足够才扩大" hue="yellow"/>
    <Card x={565} y={121} w={180} h={75} title="稳定替换仍保留旧版" sub="完整周期看质量、成本与安全" hue="sage"/>
    <Arrow points={[[235,158],[310,158]]}/><Arrow points={[[490,158],[565,158]]}/>
    <DiagramZone x={65} y={302} w={670} h={130} title="扩大、暂停、回滚条件预先约定" hue="paper">
      <Card x={85} y={339} w={260} h={60} title="回滚整个发布组合" sub="模型、Prompt、Skill与工具协议一致" hue="peach"/>
      <Card x={455} y={339} w={260} h={60} title="既有外部写操作仍是事实" sub="幂等、审计与补偿另行处理" hue="yellow"/>
    </DiagramZone>
    <Caption y={477}>线上轨迹与Badcase绑定版本，归因稳定且可验证后再触发下一轮训练或系统修复</Caption>
  </>;
}

function PrefillDecode() {
  return <>
    <Heading title="推理框架不组织业务任务，它负责把固定权重高效用起来" sub="Harness → 模型服务 → 推理框架 → GPU；训练更新权重，推理只做前向计算"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="Prefill · 预填充读输入" hue="blue">
      <Card x={65} y={158} w={290} h={66} title="输入Token并行计算" sub="系统提示、工具、历史与新增内容" hue="blue"/>
      <Tiny x={210} y={306} w={260} label="通常更吃计算吞吐"/>
      <Caption x={210} y={388}>影响首Token时延 TTFT</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="Decode · 连续生成输出" hue="yellow">
      <Tiny x={490} y={190} w={80} label="Token1"/><Tiny x={590} y={190} w={80} label="Token2"/><Tiny x={690} y={190} w={80} label="Token3"/>
      <Arrow points={[[530,190],[550,190]]}/><Arrow points={[[630,190],[650,190]]}/>
      <Tiny x={590} y={306} w={260} label="常受显存带宽与缓存约束"/>
      <Caption x={590} y={388}>影响Token间时延 TBT / TPOT</Caption>
    </DiagramZone>
    <Caption y={476}>首字、语速与吞吐互相牵制；Agent端到端时延还累加各轮推理和工具耗时</Caption>
  </>;
}

function KvCache() {
  return <>
    <Heading title="KV Cache保存旧Token的中间结果，让后续少算一次" sub="它不是最终答案缓存；上下文更长、并发更多，缓存显存压力也更大"/>
    <DiagramZone x={45} y={112} w={710} h={133} title="两次请求共享稳定前缀，只预填充新增部分" hue="blue">
      <Card x={65} y={149} w={410} h={64} title="系统提示 + 工具定义 + 已有历史" sub="前缀缓存复用已有Key / Value" hue="blue"/>
      <Card x={535} y={149} w={200} h={64} title="新增观察与问题" sub="只对新增部分计算" hue="yellow"/>
      <Arrow points={[[475,181],[535,181]]}/>
    </DiagramZone>
    <Card x={65} y={331} w={200} h={75} title="分页按需分配" sub="减少预留连续显存的浪费" hue="yellow"/>
    <Card x={300} y={331} w={200} h={75} title="显存 / 内存 / 存储" sub="冷热缓存分层，按前缀路由" hue="sage"/>
    <Card x={535} y={331} w={200} h={75} title="量化与结构适配" sub="减占用，实际质量需业务核验" hue="lavender"/>
    <Caption y={474}>固定内容放前面，动态时间等放后面；前缀变化会破坏后续复用，命中收益需实测</Caption>
  </>;
}

function ContinuousBatch() {
  return <>
    <Heading title="连续批处理按每步生成换乘，长输入分块避免占满计算" sub="批次共享权重读取以提高利用率，但单请求语速和首字等待也必须受控"/>
    <DiagramZone x={45} y={115} w={710} h={168} title="一个实例内的调度步" hue="paper">
      <Card x={65} y={154} w={200} h={78} title="请求A继续解码" sub="本步生成一个新Token" hue="blue"/>
      <Card x={300} y={154} w={200} h={78} title="请求B已完成离开" sub="空位补入等待请求C" hue="sage"/>
      <Card x={535} y={154} w={200} h={78} title="长请求D只处理一块" sub="分块Prefill穿插已有Decode" hue="yellow"/>
      <Caption y={262}>缓存空间不足时需排队或换出；CPU准备下一步与GPU当前计算尽量重叠</Caption>
    </DiagramZone>
    <Card x={65} y={359} w={290} h={67} title="集群路由：先选择实例" sub="综合队列、缓存分布与负载" hue="blue"/>
    <Card x={445} y={359} w={290} h={67} title="实例调度：下一步算哪些请求" sub="控制吞吐、首字与生成卡顿" hue="lavender"/>
    <Arrow points={[[355,392],[445,392]]}/>
    <Caption y={480}>优化目标是满足延迟要求的有效吞吐 Goodput，不只是总Token数</Caption>
  </>;
}

function ParallelCluster() {
  return <>
    <Heading title="模型多卡分工与PD分离，解决不同层次的规模瓶颈" sub="推理引擎之上可有集群编排；本地工具、云服务与自部署承担的运行责任不同"/>
    <DiagramZone x={45} y={110} w={710} h={129} title="执行层四种并行" hue="paper">
      <Card x={65} y={146} w={145} h={65} title="TP 张量并行" sub="每层矩阵切到多卡" hue="blue"/>
      <Card x={240} y={146} w={145} h={65} title="PP 流水并行" sub="不同层接力计算" hue="yellow"/>
      <Card x={415} y={146} w={145} h={65} title="DP 数据并行" sub="不同请求分开处理" hue="sage"/>
      <Card x={590} y={146} w={145} h={65} title="EP 专家并行" sub="MoE专家分卡与均衡" hue="lavender"/>
    </DiagramZone>
    <Card x={65} y={330} w={225} h={78} title="Prefill实例组" sub="按计算需求选资源与并行方式" hue="blue"/>
    <Card x={510} y={330} w={225} h={78} title="Decode实例组" sub="按带宽、专家负载独立扩缩容" hue="yellow"/>
    <Arrow points={[[290,369],[510,369]]} label="高速网络传输KV"/>
    <Caption y={459}>MoE每步少量专家激活，但仍需承载专家权重；跨卡通信、热门专家与故障恢复影响吞吐</Caption>
    <text x={400} y={488} textAnchor="middle" fontSize="12" fill="#776981">引擎生态从单机走向集群、多硬件适配；模型结构、模板、算子和框架版本逐项锁定验证</text>
  </>;
}

function Sampling() {
  return <>
    <Heading title="输出格式和生成速度可优化，但业务语义与权限仍要校验" sub="对话模板、特殊标记与协议解析影响同一模型的表现一致性和角色边界"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="可控输出与复现" hue="blue">
      <Card x={65} y={153} w={290} h={66} title="语法约束排除非法Token" sub="生成符合要求的JSON结构" hue="blue"/>
      <Card x={65} y={309} w={290} h={66} title="确定性模式有性能代价" sub="温度0仍可能受批次与数值顺序影响" hue="yellow"/>
      <Arrow points={[[210,219],[210,309]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="投机解码" hue="sage">
      <Card x={445} y={153} w={290} h={66} title="小草稿模型先猜多个Token" sub="目标模型批量验证候选序列" hue="yellow"/>
      <Card x={445} y={309} w={290} h={66} title="接受正确前缀，拒绝处重新生成" sub="匹配采样校正确保目标分布" hue="sage"/>
      <Arrow points={[[590,219],[590,309]]}/>
    </DiagramZone>
    <SourceLink x={400} y={476} url={inference}>原文推理专题：采样、结构化输出、投机解码与适配边界</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch17-overview':[{label:'模型训练与推理交付的六个痛点问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch17-attribution':[
    {label:'SQL失败环境Harness与模型三层可验证归因',render:()=> <Attribution/>},
    {label:'SFT环境反馈RL与教师蒸馏的学习信号差异',render:()=> <MethodSignals/>},
  ],
  'llm-ch17-sft':[
    {label:'当前可见前缀到正确动作的因果监督边界',render:()=> <CausalSft/>},
    {label:'角色掩码质量掩码与错误后恢复监督样本',render:()=> <LossMask/>},
    {label:'标准历史单步续写与独立闭环泛化验收对照',render:()=> <SftEvaluation/>},
  ],
  'llm-ch17-rl':[
    {label:'部分可观察退款任务的可重置可验证隔离环境',render:()=> <RlEnvironment/>},
    {label:'训练奖励独立评测与系统硬约束三重控制边界',render:()=> <RewardBoundaries/>},
    {label:'Rollout轨迹验证器优势分配策略更新与版本循环',render:paused=><RlLoop paused={paused}/>},
  ],
  'llm-ch17-distill':[
    {label:'职责矩阵黑盒硬目标与白盒概率监督路线',render:()=> <TeacherSignals/>},
    {label:'离线教师状态与学生采样在线蒸馏状态分布对照',render:()=> <OnPolicyDistillation/>},
    {label:'教师兜底全部尝试与真实成功数的全链路成本核算',render:()=> <SuccessCost/>},
  ],
  'llm-ch17-release':[
    {label:'四类配置发布单元与纯模型部署组合两组对照',render:()=> <ComparableRelease/>},
    {label:'接口能力预算安全硬门槛及准入三种判断',render:()=> <ReleaseGates/>},
    {label:'影子低风险扩量稳定替换与完整组合回滚边界',render:()=> <RolloutRelease/>},
  ],
  'llm-ch17-inference':[
    {label:'推理框架位置与Prefill Decode计算带宽瓶颈',render:()=> <PrefillDecode/>},
    {label:'KV缓存分页稳定前缀多级承载与量化',render:()=> <KvCache/>},
    {label:'连续批处理分块预填充与集群实例两层调度',render:()=> <ContinuousBatch/>},
    {label:'张量流水数据专家并行与PD分离集群',render:()=> <ParallelCluster/>},
    {label:'结构化采样确定性模式与草稿目标模型投机验证',render:()=> <Sampling/>},
  ],
};
