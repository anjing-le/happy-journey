import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const guide='https://aliyun.github.io/ai-agent-handbook/cases/';
const hub=guide+'chapter-28/';
const minimax=hub+'minimax.html';
const shinewing=hub+'shinewing.html';
const bilibili=hub+'bilibili.html';
const topsports=hub+'topsports.html';
export const sourceUrls:string[]=[guide,hub,minimax,shinewing,bilibili,topsports];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch28-overview',title:'本章导读',scene:'llm-ch28-overview',isOverview:true,sourceUrl:hub,steps:[
    st('客户、内容、办公与门店，四种约束不能用同一套答案','海量写入','业务目标不同，底座、能力组织和验收口径也不同。',[['记忆数据','MiniMax聚焦对话数据存取与潮汐负载'],['企业协同','信永中和连接统一入口、专业Agent与系统'],['内容零售','B站提取群体洞察，滔搏交付可执行经营动作']],'以下机制来自四篇案例，报告数字受限于各自场景边界，不推成普遍收益。'),
  ]},
  {id:'ch28-minimax',title:'28.1 长周期记忆底座',scene:'llm-ch28-minimax',sourceUrl:minimax,steps:[
    st('多模态对话越存越多，单主写入与大字段同时承压','弹性计算','MiniMax案例先解决数据承载，不直接等于记忆推理质量。',[['业务压力','角色模板、对话、音视频等数据持续增长'],['写入扩展','PolarDB Limitless多主把写入分散到Shard'],['在线迭代','分布式DDL支持不停服的表结构演进']],'数据能保存和快速读取，不证明Agent已正确选择、遗忘或理解记忆。'),
    st('计算所有权变化，不必每次搬走物理数据','大字段','共享存储让弹性主要调整计算与分区所有权。',[['峰谷矛盾','峰值保障与低谷闲置成本需要同时处理'],['解耦机制','PolarStore承载共享数据，计算节点按负载调整'],['状态迁移','保留元数据与事务边界，避免把扩容当零成本']],'秒级扩缩容属于特定架构陈述，正式采用需按负载和实例条件验证。'),
    st('大字段优化与冷热分层，处理两类不同瓶颈','收益边界','活跃对话要快，低频历史可用另一种成本与延迟。',[['大字段','列存布局、局部更新与网络优化减少处理开销'],['高频点查','按用户拉对话流依赖异步执行与缓存'],['冷热区分','热数据响应与冷历史检索不应混成一个SLO']],'注意区分已落地实践与后续演进方向，不能把展望全部当上线完成。'),
    st('外部案例的性能与成本报告，不能替代自己的压测基线','办公协同','报告收益受限于特定业务负载，测试条件仍需补齐。',[['报告性能','案例实测千亿级对话表读写提升超3倍'],['报告成本','案例实测计算降50%、存储降75%'],['口径缺口','缺少完整压测配置、窗口与对照条件'],['建议验收','相同数据规模与流量下核延迟、事务和总成本']],'数据库收益与业务记忆正确率是两层结论，不用一个百分比代替。'),
  ]},
  {id:'ch28-shinewing',title:'28.2 办公多智能体',scene:'llm-ch28-shinewing',sourceUrl:shinewing,steps:[
    st('专业服务员工需要统一入口，也需要专业能力分工','系统连接','AgentCore组织专业Agent，业务方负责场景与集成。',[['角色分工','知识制度、OA、企业查询和文档辅助分别承担任务'],['统一入口','管理Agent识别任务，复杂时拆解和汇总'],['责任边界','企业规划知识与系统，平台方提供技术支持']],'统一管理不意味着各类Agent共享全部企业数据或相同权限。'),
    st('从制度问答到工时填报，读与写需要不同核验','模型治理','系统通过MCP开放能力，动作仍在授权范围内发生。',[['只读查询','制度知识、工时和企业信息各有来源'],['写入服务','工时填报要关联员工身份、目标与操作记录'],['实际验收','建议读回OA结果，不能用对话回执代替成功']],'案例未给每种业务动作的完整协议，读回与审批是建议核验项。'),
    st('AI网关统一模型入口，集中处理稳定性与成本','实施范围','路由、认证、限流、敏感防护与用量归因共同实施。',[['多模型','主模型延迟或异常时按策略选择备用'],['用量成本','按部门、Agent与模型统计调用和Token'],['安全审计','身份权限、数据保护与过程记录关联']],'模型Fallback只是调用连续性机制，备用模型仍需验证业务效果。'),
    st('最后一周联调上线，不代表整个项目只花一周','内容洞察','实施时间与业务收益需分清前期准备与最终联调阶段。',[['已报告','一周指最终上线阶段的联调、配置与测试'],['已有结果','统一企业入口和多类办公能力逐步形成'],['后续方向','跨系统协同、经营分析等仍含探索计划'],['指标范围','缺少统一节时比例时，需按场景另验']],'不要把上线受理、使用便利和专业服务质量提升混为已量化事实。'),
  ]},
  {id:'ch28-bilibili',title:'28.3 全域内容洞察',scene:'llm-ch28-bilibili',sourceUrl:bilibili,steps:[
    st('内容中的品牌反馈，不会自动变成标准商业实体','模型协同','视频与互动先结构化，再形成群体层面的商业洞察。',[['多模态','ASR、关键帧OCR与多模态模型提取语义'],['标签体系','类目、属性、属性值和品牌SPU共同描述'],['实体挂靠','非标准名称对齐到标准产品库']],'去标识化群体分析不同于个人画像，不能把讨论意向当真实购买。'),
    st('大小模型分工：大模型探索语义，小模型处理高频任务','过滤流水','按内容体裁与商业标签形成M×N洞察矩阵。',[['大模型','挖掘标签体系与处理复杂多模态语义'],['小模型','在实体抽取、过滤和匹配等任务控制成本延迟'],['底座服务','训练推理调度与数据库模型算子各有层次']],'模型组合不是固定优劣顺序，需分别校验准确率、召回与成本。'),
    st('评论先过滤，再关联实体，最后挖意图和属性','数据边界','减少无关内容进入昂贵分析，把预算用到相关材料。',[['商业过滤','轻量NLP筛可能涉及品牌与产品的文本'],['语义关联','识别类目、品牌、SPU及其关系'],['高阶挖掘','群体兴趣、购买意愿与关注属性结构化'],['错误传播','建议检查过滤漏召回与下游误识别']],'案例实测多数互动非商业内容，但不能据此无条件采用相同过滤阈值。'),
    st('库内模型算子减少搬运，不代表整条链路无出域','洞察验收','标准实体对齐与群体洞察应分别验证。',[['库内路径','SQL调用模型算子完成产品类目与实体挂靠'],['外部协同','案例也联动通用大模型，需核实具体数据流'],['落地应用','哔哩指数、选UP主、洞察报告等使用此体系'],['收益边界','仍需结合自身转化复算 ROI，建议核验业务结果']],'内容讨论、营销触达与真实转化有不同证据，不能一条语义推完因果。'),
  ]},
  {id:'ch28-topsports',title:'28.4 零售能力运营',scene:'llm-ch28-topsports',sourceUrl:topsports,steps:[
    st('平台管资源与协作，零售经验决定专业能力','训练归因','资源、Skill、专业Agent与Team Leader逐层组织。',[['共用底座','知识、数据、MCP与API避免每项目重接'],['岗位能力','经营、商品、陪练、会员、营销各有职责'],['资源边界','Workspace、角色和凭证限定本店授权范围'],['业务责任','什么算合格、何时人确认仍由企业定义']],'多个Agent能独立运行，不意味着一起就能完成业务协作。'),
    st('销量偏差不等于员工不会卖，练货前先核实原因','经营动作','先确认真实训练需求，再让商品和陪练能力接力。',[['分析提示','经营Agent发现销售偏差，现场确认需求'],['训练依据','商品Agent提供资料、卖点与搭配'],['练习反馈','陪练互动后安排补练，并观察实际服务表现'],['规模边界','案例单月练货数与商品数只代表使用规模']],'训练次数多不能证明能力提升，销售问题也可能来自库存或其他因素。'),
    st('线索与周末经营，交给店长的是准备好的行动','持续运营','AI串联分析准备，人确认并执行，业务反馈回到下一轮。',[['线索准备','经营会员筛顾客，商品匹配，营销备沟通'],['门店计划','结合经营、库存与会员，允许追问修改'],['权限限制','共享能力不等于跨门店共享数据'],['报告范围','2 小时缩短至约 20 分钟为单次经营分析表现']],'顾客维护由店长确认跟进；不能把分析节时当成交或利润提升。'),
    st('AgentLoop改能力，Business Loop验证经营结果','回到导读','业务、IT与AI共同运营，低价值场景允许退出。',[['业务','定义目标、验收与长期场景负责人'],['IT与AI','系统权限稳定性、工程资产评测与版本优化'],['能力沉淀','SOP Skill明确条件、工具、异常与人工点'],['持续衡量','采用、正确率、接管、耗时、成本与业务执行']],'调用增长不会自动让Agent变好，反馈必须转为可验证的版本改进。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const cards=[
    {x:55,y:225,id:'minimax',t:'对话越多，记忆就一定更好吗？',s:'MiniMax：数据吞吐与长周期承载',h:'blue' as const},
    {x:435,y:225,id:'shinewing',t:'统一入口后，业务系统谁来管？',s:'信永中和：专业分工、模型与权限',h:'yellow' as const},
    {x:55,y:350,id:'bilibili',t:'看见购买意愿，就证明转化了吗？',s:'B站：实体结构化与群体洞察',h:'sage' as const},
    {x:435,y:350,id:'topsports',t:'多Agent出报告，店长少了哪些活？',s:'滔搏：岗位动作、能力复制与运营',h:'peach' as const},
  ];
  return <>
    <Heading
      title="同样叫业务提效，瓶颈可能在完全不同的地方" sub="四篇案例分别解决数据底座、办公协同、内容洞察与门店经营，不照搬技术栈"/>
    <Card x={75} y={110} w={280} h={65} title="先看真实业务约束" sub="数据量、角色权限、语义和执行责任" hue="lavender"/>
    <Arrow points={[[355,142],[445,142]]}/>
    <Card x={445} y={110} w={280} h={65} title="再核对机制与收益边界" sub="实验报告、当前实践、未来计划分开" hue="blue"/>
    {cards.map(p=><Card key={p.id} x={p.x} y={p.y} w={310} h={80} title={p.t} sub={p.s} hue={p.h} active onClick={()=>select?.('ch28-'+p.id)}/>)}
    <text x="400" y="475" textAnchor="middle" fontSize="11.5" fill="#776981">客户、销售与运营四案例；点击问题进入对应约束与机制</text>
  </>;
}

function Writes() {
  return <>
    <Heading
      title="MiniMax：海量多模态对话先面临写入与大字段承载" sub="角色模板、历史对话与音视频共同增长，传统单主和大JSON路径成为瓶颈"/>
    <Card x={65} y={115} w={670} h={60} title="星野等对话业务：大量用户持续写入交互数据" hue="lavender"/>
    <Arrow points={[[400,175],[400,225]]}/>
    <DiagramZone x={45} y={225} w={710} h={195} title="PolarDB Limitless · 多主分布式写入" hue="blue">
      {[145,400,655].map((x,i)=><g key={x}>
        <Card x={x-90} y={270} w={180} h={65} title={`计算节点 / Shard ${i+1}`} sub="分散写入压力" hue="blue"/>
        <Tiny x={x} y={380} w={180} label="对话数据分区"/>
        <Arrow points={[[x,335],[x,367]]}/>
      </g>)}
    </DiagramZone>
    <Caption y={475}>多主解除单写点瓶颈，在线分布式DDL支持结构演进；吞吐能力不等于记忆理解质量</Caption>
  </>;
}

function Elastic() {
  return <>
    <Heading
      title="共享存储让扩缩容少做数据搬运，计算随潮汐调整" sub="方案采用PolarStore共享存储，扩容主要切换分区计算所有权与必要状态"/>
    <DiagramZone x={45} y={120} w={325} h={170} title="低谷计算规模" hue="blue">
      <Card x={100} y={175} w={215} h={65} title="少量活跃计算节点" sub="不为峰值始终保留全部资源" hue="blue"/>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={170} title="高峰按负载扩展" hue="sage">
      <Tiny x={515} y={185} w={100} label="新增计算"/><Tiny x={670} y={185} w={100} label="新增计算"/>
      <Caption x={592} y={255}>重新调度分区所有权</Caption>
    </DiagramZone>
    <DiagramZone x={80} y={375} w={640} h={75} title="同一份PolarStore共享物理数据" hue="yellow">
      <Caption x={400} y={420}>不要求每次扩容重新复制全量数据，但元数据、事务与状态仍需协调</Caption>
    </DiagramZone>
    <Arrow points={[[207,290],[207,335],[400,335],[400,375]]}/><Arrow points={[[592,290],[592,375]]}/>
    <Caption y={483}>秒级弹性是案例陈述，采用时需在自己的突发负载和事务条件下验证</Caption>
  </>;
}

function Fields() {
  return <>
    <Heading
      title="大字段处理与冷热数据管理，分别优化实时路径和历史成本" sub="文章包含已用能力与后续数据底座方向；图示机制，不承诺任意规模的统一延迟"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="实时对话高频路径" hue="blue">
      <Card x={70} y={165} w={275} h={65} title="按用户拉取对话流" sub="高频点查、上下文缓存、异步执行" hue="blue"/>
      <Caption x={207} y={295}>大JSON / Blob局部更新</Caption>
      <Caption x={207} y={365}>减少全量大字段处理和传输开销</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="长周期历史与多模态方向" hue="yellow">
      <Card x={455} y={165} w={275} h={65} title="按访问热度分层" sub="热数据与低频历史成本分开" hue="yellow"/>
      <Caption x={592} y={295}>冷热延迟分别定义SLO</Caption>
      <Caption x={592} y={365}>文件与检索快，不代表召回事实正确</Caption>
    </DiagramZone>
    <Caption y={475}>案例提到列存布局、局部更新与RDMA等优化；不要跳过数据分布与访问模式直接复制</Caption>
  </>;
}

function MiniMetrics() {
  return <>
    <Heading
      title="实验报告的数据库收益，限定在文章案例范围" sub="缺少完整压测配置、窗口和对照细节，数字不能直接成为别家系统承诺"/>
    {[
      {x:45,t:'读写性能',v:'超3倍',s:'千亿级对话表场景口径',h:'blue' as const},
      {x:295,t:'计算成本',v:'降低50%',s:'弹性计算资源场景口径',h:'yellow' as const},
      {x:545,t:'存储成本',v:'降低75%',s:'冷热分层归档场景口径',h:'sage' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={130} w={210} h={200} title={p.t} hue={p.h}>
      <text x={p.x+105} y={210} fontSize={26} fontWeight={750} textAnchor="middle" fill="#59446a">{p.v}</text>
      <Caption x={p.x+105} y={290}>{p.s}</Caption>
    </DiagramZone>)}
    <DiagramZone x={75} y={395} w={650} h={65} title="迁移到自己业务时的建议核验" hue="paper">
      <Caption x={400} y={435}>同规模数据、相同读写分布与峰谷流量下，对比延迟、事务、总成本及记忆召回质量</Caption>
    </DiagramZone>
  </>;
}

function OfficeTeam() {
  return <>
    <Heading
      title="信永中和：一个员工入口，背后保留专业Agent分工" sub="企业负责业务规划、知识与内部系统，平台方提供AgentCore、AI网关和技术支持"/>
    <Card x={260} y={110} w={280} h={65} title="内部应用统一入口 / 管理Agent" sub="识别任务类型，必要时拆解与汇总" hue="lavender"/>
    {[
      {x:45,t:'制度流程',s:'企业知识库查询'},
      {x:235,t:'OA服务',s:'工时查询与填报'},
      {x:425,t:'企业信息',s:'基础、关联与风险参考'},
      {x:615,t:'文档辅助',s:'总结、提炼与汇报'},
    ].map(p=><g key={p.t}>
      <Card x={p.x} y={300} w={140} h={85} title={p.t} sub={p.s} hue="blue"/>
      <Arrow points={[[400,175],[400,235],[p.x+70,235],[p.x+70,300]]}/>
    </g>)}
    <Caption y={470}>统一入口降低选择负担；资产与权限按专业职责配置，不等于任意Agent都能读写全部系统</Caption>
  </>;
}

function OA() {
  return <>
    <Heading
      title="问制度是检索，填工时会写入，完成证据不一样" sub="案例报告知识、OA、企业查询与文档能力；具体写入协议未在文章展开"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="制度与信息查询" hue="blue">
      <Card x={70} y={170} w={275} h={65} title="检索知识或查询业务数据" sub="当前员工获准访问的范围" hue="blue"/>
      <Caption x={207} y={300}>返回内容与来源可核对</Caption>
      <Caption x={207} y={365}>结果作为辅助，不冒充专业结论</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="OA填报等写入任务" hue="peach">
      <Card x={455} y={170} w={275} h={65} title="MCP能力连接内部系统" sub="员工身份、目标对象与操作范围" hue="peach"/>
      <Caption x={592} y={300}>建议：动作前核对字段与授权</Caption>
      <Caption x={592} y={365}>建议：提交后读回OA实际记录</Caption>
    </DiagramZone>
    <Caption y={475}>建议验收项不是案例已披露的全部实现；对话说已提交不能替代实际系统成功</Caption>
  </>;
}

function OfficeGateway() {
  return <>
    <Heading
      title="模型治理在网关集中，专业任务仍由Agent与业务负责" sub="信永中和案例把模型统一接入、认证、流控、成本和安全保护落在共同入口"/>
    <Card x={55} y={115} w={180} h={65} title="部门 / 专业Agent" sub="身份、任务与模型需求" hue="lavender"/>
    <Card x={310} y={115} w={180} h={65} title="AI网关" sub="认证、权限、限流与敏感防护" hue="yellow"/>
    <Arrow points={[[235,147],[310,147]]}/>
    <Card x={565} y={115} w={180} h={65} title="主模型" sub="正常请求路径" hue="sage"/>
    <Card x={565} y={300} w={180} h={65} title="备用模型" sub="异常或延迟时按策略切换" hue="blue"/>
    <Arrow points={[[490,147],[565,147]]}/><Arrow points={[[490,160],[530,160],[530,332],[565,332]]}/>
    <DiagramZone x={65} y={310} w={400} h={110} title="统一归因与审计" hue="paper">
      <Caption x={265} y={355}>部门、Agent、模型调用量与Token</Caption>
      <Caption x={265} y={395}>谁在何时调用能力、执行什么操作</Caption>
    </DiagramZone>
    <Caption y={475}>Fallback改善服务连续性，但切换后专业任务质量仍需验证，调用量也不等于办公收益</Caption>
  </>;
}

function OfficeScope() {
  return <>
    <Heading
      title="“一周上线”指最终关键阶段，不能当整个项目周期" sub="先完成规划、知识梳理、技术验证和系统对接，再进入最终联调上线阶段"/>
    <Card x={45} y={140} w={190} h={85} title="前期建设" sub="规划、场景、知识和集成准备" hue="blue"/>
    <Card x={310} y={140} w={190} h={85} title="最后一周" sub="联调、环境、应用接入与测试优化" hue="yellow"/>
    <Card x={575} y={140} w={180} h={85} title="正式上线" sub="内部员工统一AI服务入口" hue="sage"/>
    <Arrow points={[[235,182],[310,182]]}/><Arrow points={[[500,182],[575,182]]}/>
    <DiagramZone x={65} y={350} w={670} h={95} title="收益与后续方向的适用边界" hue="paper">
      <Caption x={400} y={390}>局部提效不等于全流程节时；经营分析、跨系统协同等还含未来探索</Caption>
      <Caption x={400} y={425}>建议按每类任务验证正确性、写入结果、使用成本与员工实际工作减少量</Caption>
    </DiagramZone>
  </>;
}

function Entity() {
  return <>
    <Heading
      title="B站：从多模态内容提取，到标准商业实体对齐" sub="分析去标识化公开互动的群体趋势，不追踪个人，也不把兴趣表述直接当成交"/>
    <Card x={45} y={120} w={190} h={75} title="视频画面 / 语音 / 字幕" sub="ASR、关键帧OCR与多模态语义" hue="blue"/>
    <Card x={310} y={120} w={190} h={75} title="标签与实体抽取" sub="类目、属性、属性值、品牌、SPU" hue="yellow"/>
    <Card x={575} y={120} w={180} h={75} title="标准产品库挂靠" sub="把同义和非标准名称对齐" hue="sage"/>
    <Arrow points={[[235,157],[310,157]]}/><Arrow points={[[500,157],[575,157]]}/>
    <DiagramZone x={85} y={335} w={630} h={100} title="非标产品名称对齐示例" hue="paper">
      <Tiny x={235} y={385} w={220} label="抽取：尼康Z5"/>
      <Tiny x={565} y={385} w={250} label="标准库：尼康Z5微单相机"/>
      <Arrow points={[[345,385],[440,385]]}/>
    </DiagramZone>
    <Caption y={475}>“相机—防抖技术—IBIS”等属性体系与标准实体一起，让内容能被稳定查询和聚合</Caption>
  </>;
}

function Matrix() {
  const labels=['品牌 / 类目','SPU / 商品','属性 / 意图'];
  const forms=['视频','评论','图文'];
  return <>
    <Heading
      title="M个商业标签 × N种内容体裁，需要分工而非全量大模型" sub="大模型挖掘体系与复杂语义，领域小模型在高频确定任务上控制延迟和成本"/>
    {forms.map((t,i)=><text key={t} x={265+i*160} y={130} textAnchor="middle" fontSize={13}>{t}</text>)}
    {labels.map((t,i)=><g key={t}>
      <text x={100} y={190+i*75} textAnchor="middle" fontSize={13}>{t}</text>
      {forms.map((f,j)=><rect key={f} x={200+j*160} y={160+i*75} width={130} height={50} rx={8} fill={i===2?'#fdf6df':'#e7f1f9'} stroke="#59446a"/>)}
    </g>)}
    <DiagramZone x={65} y={410} w={670} h={55} title="框架分层" hue="paper">
      <Caption x={400} y={445}>基建训练推理调度 → 数据与模型组合 → 数据库模型算子与应用服务</Caption>
    </DiagramZone>
    <Caption y={490}>矩阵是任务覆盖，不证明每一格已同等准确；需按体裁和实体类型分别评测</Caption>
  </>;
}

function Filter() {
  return <>
    <Heading
      title="互动内容三级处理，把昂贵语义分析留给相关材料" sub="实验报告大多数互动非商业内容；过滤会节约成本，也可能漏掉真正有价值的线索"/>
    <StepBadge x={145} y={120} num={1}/><StepBadge x={400} y={120} num={2}/><StepBadge x={655} y={120} num={3}/>
    <Card x={45} y={165} w={200} h={95} title="轻量商业化过滤" sub="BGE+BiLSTM等快速筛无关内容" hue="blue"/>
    <Card x={300} y={165} w={200} h={95} title="实体与语义关联" sub="识别类目、品牌、SPU及其关系" hue="yellow"/>
    <Card x={555} y={165} w={200} h={95} title="意图与属性挖掘" sub="群体购买意愿、续航、价格等" hue="sage"/>
    <Arrow points={[[245,212],[300,212]]}/><Arrow points={[[500,212],[555,212]]}/>
    <DiagramZone x={65} y={350} w={670} h={90} title="建议按阶段定位误差，而不只看最终洞察好不好看" hue="paper">
      <Caption x={400} y={395}>过滤漏召回 → 实体误识别 → 属性或意图误判，各自采样核对并计入成本</Caption>
    </DiagramZone>
    <Caption y={480}>匿名群体的兴趣趋势是营销参考，不能推出某个人会购买，也不能直接证明ROI增加</Caption>
  </>;
}

function InDatabase() {
  return <>
    <Heading
      title="库内算子减少特定步骤的数据搬运，不概括全部模型链路" sub="案例同时描述PolarDB for AI库内挂靠与通用大模型协同，数据边界需逐调用核实"/>
    <DiagramZone x={45} y={125} w={400} h={275} title="库内挂靠路径" hue="blue">
      <Card x={65} y={170} w={360} h={60} title="SQL PREDICT调用定制模型算子" sub="标准类目限定、品牌与产品名作为输入" hue="blue"/>
      <Arrow points={[[245,230],[245,290]]}/>
      <Card x={65} y={290} w={360} h={65} title="结构化类目与实体对齐结果" sub="减少该处理步骤数据搬运和服务胶水" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={495} y={125} w={260} h={275} title="下游应用与结果边界" hue="yellow">
      <Caption x={625} y={180}>哔哩指数、选UP主</Caption>
      <Caption x={625} y={245}>洞察报告、搜索词包等</Caption>
      <Caption x={625} y={310}>仍需结合自身转化复算 ROI</Caption>
      <Caption x={625} y={370}>建议查标准对齐与真实业务结果</Caption>
    </DiagramZone>
    <Caption y={475}>库内处理不自动证明所有外部模型请求都无数据出域，去标识化与用途限制仍要维持</Caption>
  </>;
}

function RetailLayers() {
  return <>
    <Heading
      title="滔搏：把重复资源连接，变成可协作的岗位能力" sub="AgentCore统一管理与身份资源边界，零售方定义业务合格与人工确认条件"/>
    <DiagramZone x={45} y={115} w={710} h={85} title="用户与团队" hue="lavender">
      <Caption x={400} y={165}>AI助手接目标 → Team Leader拆解、调度、汇总</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={250} w={710} h={85} title="专业Agent与方法" hue="blue">
      <Caption x={400} y={300}>经营 / 商品 / 陪练 / 会员 / 营销 → 商品查询、库存、会员分群Skill</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={385} w={710} h={75} title="共用资源与治理" hue="yellow">
      <Caption x={400} y={430}>知识、业务数据、MCP与API；Workspace、角色、凭证、观测与评估贯穿</Caption>
    </DiagramZone>
    <Arrow points={[[400,200],[400,250]]}/><Arrow points={[[400,335],[400,385]]}/>
  </>;
}

function Training() {
  return <>
    <Heading
      title="销量偏差只是线索，不能直接归因为员工不会介绍商品" sub="滔搏一线练货：先结合现场确认训练需求，再让专业能力接力"/>
    <Card x={45} y={125} w={190} h={80} title="经营Agent发现偏差" sub="现场反馈核实是否确有训练需求" hue="yellow"/>
    <Card x={310} y={125} w={190} h={80} title="商品Agent提供依据" sub="商品资料、卖点与搭配内容" hue="blue"/>
    <Card x={575} y={125} w={180} h={80} title="陪练Agent互动训练" sub="练习、反馈与补练建议" hue="sage"/>
    <Arrow points={[[235,165],[310,165]]}/><Arrow points={[[500,165],[575,165]]}/>
    <DiagramZone x={65} y={340} w={670} h={100} title="训练之后要观察实际服务，而不只看评分和次数" hue="paper">
      <Caption x={400} y={380}>案例单月商品超5700件、练货超39万次，体现使用规模，不证明销售改善</Caption>
      <Caption x={400} y={418}>效果不佳要查训练需求、内容和评价，库存或客群因素也可能影响销量</Caption>
    </DiagramZone>
  </>;
}

function ActionReady() {
  return <>
    <Heading
      title="店长需要准备好的行动，不只是多一份要读的分析报告" sub="线索挖掘先串联分析与准备，门店经营再结合库存会员组织周末安排"/>
    <DiagramZone x={45} y={120} w={710} h={130} title="面向顾客维护的准备链" hue="paper">
      <Card x={65} y={160} w={190} h={60} title="经营 + 会员" sub="识别优先维护顾客" hue="blue"/>
      <Card x={305} y={160} w={190} h={60} title="商品 + 营销" sub="匹配可售商品和沟通建议" hue="yellow"/>
      <Card x={545} y={160} w={190} h={60} title="店长确认与跟进" sub="人承担关键决策和执行" hue="sage"/>
      <Arrow points={[[255,190],[305,190]]}/><Arrow points={[[495,190],[545,190]]}/>
    </DiagramZone>
    <DiagramZone x={65} y={330} w={670} h={110} title="周末经营安排的双重边界" hue="peach">
      <Caption x={400} y={372}>主推、陈列和顾客维护可追问修改；只能访问本店授权数据</Caption>
      <Caption x={400} y={413}>从 2 小时缩短至约 20 分钟是单次经营分析，不代表所有店任务或成交收益</Caption>
    </DiagramZone>
    <Caption y={480}>回访与成交记录进入下一轮顾客维护，分析节时与真实经营改善分别验证</Caption>
  </>;
}

function Operate() {
  return <>
    <Heading
      title="业务闭环与能力闭环相连，但各自回答不同问题" sub="高频刚需场景先定原流程与验收，再沉淀有版本、负责人和测评标准的SOP Skill"/>
    <DiagramZone x={45} y={120} w={325} h={280} title="Business Loop · 经营是否改善" hue="yellow">
      <Caption x={207} y={180}>建议有没有被采纳并执行</Caption>
      <Caption x={207} y={250}>训练与顾客维护是否奏效</Caption>
      <Caption x={207} y={320}>业务负责目标与验收</Caption>
      <Caption x={207} y={375}>长期低价值场景可调整或退出</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={280} title="AgentLoop · 能力怎样改好" hue="blue">
      <Caption x={592} y={180}>正确率、异常、人工兜底与单次成本</Caption>
      <Caption x={592} y={250}>工具修复、Skill更新与版本测评</Caption>
      <Caption x={592} y={320}>IT保系统权限与运行，AI保工程评测</Caption>
      <Caption x={592} y={375}>反馈变成经过验证的改动</Caption>
    </DiagramZone>
    <Arrow points={[[370,260],[430,260]]} label="真实反馈"/>
    <Caption y={475}>上线后共同负责有效性；调用量增加不等于自动进化，关键执行责任仍由人承担</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch28-overview':[{label:'四类客户运营约束与案例可点击问题入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch28-minimax':[
    {label:'MiniMax海量对话多主Shard写入与数据承载边界',render:()=> <Writes/>},
    {label:'PolarStore共享数据与计算所有权弹性调整',render:()=> <Elastic/>},
    {label:'大字段实时访问与长周期冷热数据成本延迟区别',render:()=> <Fields/>},
    {label:'读写性能与成本收益与测试条件缺口 建议迁移核验',render:()=> <MiniMetrics/>},
  ],
  'llm-ch28-shinewing':[
    {label:'信永中和统一入口管理Agent与四类专业能力',render:()=> <OfficeTeam/>},
    {label:'制度信息检索与OA写入的权限和验收层次',render:()=> <OA/>},
    {label:'统一AI网关主备模型 成本归因与安全审计',render:()=> <OfficeGateway/>},
    {label:'前期建设 最后一周联调 正式上线与未来探索分界',render:()=> <OfficeScope/>},
  ],
  'llm-ch28-bilibili':[
    {label:'B站多模态提取 商业标签实体与标准产品库对齐',render:()=> <Entity/>},
    {label:'商业标签乘内容体裁矩阵与大小模型任务分工',render:()=> <Matrix/>},
    {label:'轻量过滤 实体关联 意图属性挖掘三级成本漏斗',render:()=> <Filter/>},
    {label:'PolarDB for AI库内SQL模型挂靠与全链路数据边界',render:()=> <InDatabase/>},
  ],
  'llm-ch28-topsports':[
    {label:'滔搏资源 Skill 专业Agent Team Leader与治理层次',render:()=> <RetailLayers/>},
    {label:'销售偏差现场核实 商品依据 陪练反馈与效果归因',render:()=> <Training/>},
    {label:'顾客维护准备到店长确认 本店权限与单次节时范围',render:()=> <ActionReady/>},
    {label:'Business Loop与AgentLoop 三方持续运营和退出机制',render:()=> <Operate/>},
  ],
};
