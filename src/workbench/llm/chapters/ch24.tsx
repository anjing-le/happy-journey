import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-24.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/optimization/',source];
export const lessons:Lesson[]=[
  {id:'ch24-overview',title:'本章导读',scene:'llm-ch24-overview',isOverview:true,sourceUrl:source,steps:[
    {title:'Region里指标都过了，跨洋用户为什么仍觉得慢？',anchor:'分工边界',lead:'全球交付新增网络、缓存、内容与前置安全优化维度。',points:[
      {label:'分层',text:'边缘处理合适的前置请求，权威任务状态仍受控'},
      {label:'衡量',text:'分区域体验、全路径成本与Region任务结果联合看'},
      {label:'演进',text:'按真实全球化需求选最低充分阶段，先验证再扩大'},
    ],takeaway:'原文性能数字均为示例，产品能力状态也要按实际区域版本核对。'},
  ]},
  {id:'ch24-runtime',title:'24.1 边缘与中心分工',scene:'llm-ch24-runtime',sourceUrl:source,steps:[
    {title:'模型更快，补不了用户到Region的物理距离',anchor:'可就地条件',lead:'把端到端等待拆开，边缘主要改善网络接入与传输。',points:[
      {label:'Region因素',text:'排队、环境、模型、工具、沙箱与人工等待'},
      {label:'网络因素',text:'就近接入、骨干选路、连接复用与流式转发'},
      {label:'边界',text:'边缘不替代任务正确性、复杂状态与深度执行'},
    ],takeaway:'先测实际网络占比再决定投入，不能拿示例比例当企业基线。'},
    {title:'能在边缘算完，不代表应在边缘提交结果',anchor:'两级运行时',lead:'事实权威、授权、副作用、驻留和恢复语义共同决定位置。',points:[
      {label:'可就地',text:'公开幂等低风险、无需权威状态判定且驻留合规'},
      {label:'回源',text:'一致性、顺序、长任务、个性化或写副作用需受控执行'},
      {label:'路由',text:'多Region按延迟成本负载选择，但合规和身份先约束'},
    ],takeaway:'边缘处理占比不是单一最大化目标，任务正确性优先。'},
    {title:'近用户做前置，近源做有状态深度任务',anchor:'全球评估',lead:'两级运行时通过外置状态与明确版本契约协作。',points:[
      {label:'EdgeFunction',text:'鉴权、路由、预处理、缓存和初筛在第一跳完成'},
      {label:'RegionFunction',text:'上下文、工具编排、推理调度、记忆和沙箱接近源系统'},
      {label:'一致性',text:'权威源、版本钉扎、激活、并发控制与断网降级都要定义'},
    ],takeaway:'轻量隔离运行环境不自动承载完整有状态Agent，也不自动保证行为一致。'},
  ]},
  {id:'ch24-measure',title:'24.2 全球质量与归因',scene:'llm-ch24-measure',sourceUrl:source,steps:[
    {title:'同一个总体平均数，会藏住某个地区的长尾体验',anchor:'全路径成本',lead:'分区域看首字、传输、长连接、完整输出和恢复。',points:[
      {label:'性能',text:'各区域TTFT分位数、边缘到源时延与建连时间'},
      {label:'体验安全',text:'流式完整性、断连恢复、拦截和识别质量'},
      {label:'联合准入',text:'Region任务正确性与全球交付SLO一起验收'},
    ],takeaway:'指标阈值按业务SLO和实测设定，不能把原文假设延迟当产品保证。'},
    {title:'Token少了，如果多付边缘费用，最终账单仍可能更高',anchor:'区域归因',lead:'模型、回源带宽与边缘请求一起计量，比较总成本。',points:[
      {label:'节省',text:'缓存节省Token、降低回源流量与重复处理'},
      {label:'新增',text:'边缘请求、计算、存储和治理运维也有成本'},
      {label:'对照',text:'固定请求分布，联看命中率、任务质量与时延'},
    ],takeaway:'低流量或低命中率可发生成本反转，不优化也可能是合理选择。'},
    {title:'只有一个地区工具超时，先查网络与路由',anchor:'语义缓存',lead:'关联边缘外部环境和Region任务轨迹，避免失败就改Prompt。',points:[
      {label:'差异信号',text:'区域延迟、网络、缓存、工具与威胁模式共同聚合'},
      {label:'责任',text:'边缘提供基础设施观测，平台团队做归因与修改'},
      {label:'改动验证',text:'模型Skill不变时小范围测路由补丁，成功率时延联合判'},
    ],takeaway:'单条日志只是现象，跨区对照和具体执行证据才支撑优化判断。'},
  ]},
  {id:'ch24-cache',title:'24.3 缓存键与失效边界',scene:'llm-ch24-cache',sourceUrl:source,steps:[
    {title:'问题语义相似，不代表答案可以跨用户直接共用',anchor:'缓存身份',lead:'语义缓存只用于允许复用的公开、幂等、低风险内容。',points:[
      {label:'可缓存',text:'地区和版本适用的公开政策等稳定问答'},
      {label:'不宜缓存',text:'个性化、权限敏感、实时状态和高正确性风险回答'},
      {label:'未命中',text:'受控回源推理；结果也需再检查是否具备入缓存条件'},
    ],takeaway:'客户订单查询的结果不能因命中相似问题就变成公开政策缓存。'},
    {title:'缓存键不仅是问题向量，还包含身份与版本范围',anchor:'失效回源',lead:'租户、权限域、地区、模型、Prompt和知识版本参与隔离。',points:[
      {label:'身份',text:'不同租户、权限域与地区不能错误复用同一答案'},
      {label:'版本',text:'模型、提示与知识变化时，旧答案适用范围重新判断'},
      {label:'时效',text:'TTL、来源标记与失效策略明确后才接受命中'},
    ],takeaway:'原文缓存键与命中规则是企业参考实现，不能当作网关自动完成的保证。'},
    {title:'政策改版、授权撤销或节点断网时，如何拒绝旧命中？',anchor:'资产分发',lead:'定义失效、版本激活与回源规则，安全降级比盲目命中重要。',points:[
      {label:'更新',text:'变更触发刷新，版本钉扎记录执行点生效状态'},
      {label:'异常',text:'拿不到有效版本时按策略回源或拒绝，不悄悄用旧权限'},
      {label:'衡量',text:'命中率趋势与回源比例、总成本和错误命中一起看'},
    ],takeaway:'缓存命中率更高不必然更好，错误答案与跨域泄露必须单独检查。'},
  ]},
  {id:'ch24-assets',title:'24.4 分发与安全',scene:'llm-ch24-assets',sourceUrl:source,steps:[
    {title:'治理流程全球一致，数据与Context按驻留要求分布',anchor:'内容转换',lead:'统一发布资产版本，区域变体保留当地语言知识与合规边界。',points:[
      {label:'版本',text:'能力资产分发到执行点，激活版本状态可核对'},
      {label:'区域',text:'语言、知识、分类脱敏、保留与删除按地区要求适配'},
      {label:'基线',text:'核心能力与治理统一，路由缓存等策略允许区域调整'},
    ],takeaway:'把资产复制到各处不等于完成一致激活，断网与并发写必须有规则。'},
    {title:'HTML转Markdown减少二次处理，结构化网站调用仍有实验边界',anchor:'安全分层',lead:'内容转换与工具调用是不同机制，权限不会因格式改变而放宽。',points:[
      {label:'已述能力',text:'原文将HTML转Markdown列为ESA已发布能力'},
      {label:'参考实现',text:'摘要生成、向量索引与部分分发策略需企业实现'},
      {label:'实验技术',text:'WebMCP由网站注册结构化能力，不能视为统一成熟授权规范'},
    ],takeaway:'WebMCP处于早期提案和试验，支付删除不自动套用同一强制确认规则。'},
    {title:'边缘筛直接风险，Region结合完整上下文做深层判断',anchor:'生产验证',lead:'DDoS、WAF/Bot和语义护栏分层，但都不替代中心授权审计。',points:[
      {label:'前置过滤',text:'吸收攻击流量、传统请求防护、直接注入初筛'},
      {label:'中心判断',text:'间接注入、复杂权限与行为分析需要完整上下文'},
      {label:'联动',text:'安全事件双向共享，爬虫识别认证与访问策略分开'},
    ],takeaway:'AI爬虫管理可涉及认证、精细控制和计费，具体可用性按区域与产品核对。'},
  ]},
  {id:'ch24-rollout',title:'24.5 验证灰度与演进',scene:'llm-ch24-rollout',sourceUrl:source,steps:[
    {title:'仿真问“如果发生”，真实边缘观测问“实际发生了什么”',anchor:'受控灰度',lead:'生产参数回流仿真，补齐上线前没有想到的网络与区域条件。',animated:true,points:[
      {label:'仿真',text:'合成用户环境与回放覆盖边界、长尾和假设条件'},
      {label:'生产',text:'真实区域请求、断连、威胁与缓存反映实际分布'},
      {label:'回流',text:'实测弱网等参数加入新场景，重新验证恢复策略'},
    ],takeaway:'线上观测不能替代上线前仿真，仿真通过也不证明全球实际体验达标。'},
    {title:'策略由团队生成候选，经验证后才到区域灰度',anchor:'最低充分',lead:'开发、灰度、生产逐步提升，异常按版本回退。',points:[
      {label:'候选',text:'平台关联证据，团队生成路由缓存或安全补丁'},
      {label:'灰度',text:'小范围实流量观察成功率、质量、时延、成本和安全'},
      {label:'合规',text:'采集最小化、匿名化、访问控制与跨区要求贯穿闭环'},
    ],takeaway:'“自进化”不是原始流量自动改生产；规则审核或评测后再灰度生效。'},
    {title:'不必为了全球化想象，先建一整套边缘原生Agent',anchor:'回看分层',lead:'先加速保护，再迁合适能力，最后按规模评估两级运行时。',points:[
      {label:'阶段一',text:'网络接入、加速和安全增强，先做区域基线与效果验证'},
      {label:'阶段二',text:'缓存、路由与轻量预处理上边缘，核算卸载收益'},
      {label:'阶段三',text:'两级运行时按权威和副作用分工，容灾版本契约补齐'},
    ],takeaway:'单区域、驻留严格、低命中或重状态业务可止步前两阶段，甚至不引入。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="模型和工具都不慢，跨洋用户还是等到断线？" sub="边缘优化是空间维度的补充，处理网络、重复推理、内容和第一跳威胁"/>
    <DiagramZone x={45} y={106} w={710} h={95} title="Region内正确运行，还要全球交付达标" hue="paper">
      <Card x={65} y={131} w={220} h={48} title="中心任务质量与状态" sub="复杂推理、工具、记忆、写入" hue="blue"/>
      <Arrow points={[[285,155],[515,155]]} label="边缘补齐用户侧链路"/>
      <Card x={515} y={131} w={220} h={48} title="真实全球体验与成本" sub="传输、缓存、分发、安全初筛" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={235} w={325} h={60} title="哪些请求能就地结束，哪些必须回源？" sub="24.1 事实权威与两级运行时" hue="blue" onClick={jump('ch24-runtime')}/>
    <Card x={425} y={235} w={325} h={60} title="地区差异与总成本，怎样归到正确环节？" sub="24.2 全球质量、计量与证据归因" hue="yellow" onClick={jump('ch24-measure')}/>
    <Card x={50} y={330} w={325} h={60} title="语义相似的订单问题，能直接共用答案吗？" sub="24.3 缓存资格、键与失效" hue="peach" onClick={jump('ch24-cache')}/>
    <Card x={425} y={330} w={325} h={60} title="版本、驻留与安全，如何跨节点不漂移？" sub="24.4 资产分发与前置防线" hue="sage" onClick={jump('ch24-assets')}/>
    <Card x={205} y={425} w={390} h={60} title="真实区域流量怎样回流验证，而不盲目自动改生产？" sub="24.5 仿真互补、受控灰度与最低充分阶段" hue="lavender" onClick={jump('ch24-rollout')}/>
  </>;
}

function LatencyDecomposition() {
  return <>
    <Heading title="先把等待拆开，才能知道边缘优化到底改善哪一段" sub="网络物理距离不是靠更快的模型计算可以抵消的"/>
    <DiagramZone x={45} y={115} w={710} h={140} title="端到端任务等待的不同来源" hue="paper">
      <Tiny x={145} y={164} w={155} label="排队 / 环境准备"/><Tiny x={315} y={164} w={155} label="模型 / 工具调用"/>
      <Tiny x={485} y={164} w={155} label="沙箱 / 人工等待"/><Tiny x={655} y={164} w={155} label="网络传输" hue="#fdf6df"/>
      <Caption y={229}>前六类需要各自的运行与交互优化，边缘主要解决用户接入和传输路径</Caption>
    </DiagramZone>
    <Card x={65} y={341} w={290} h={72} title="用户就近进入边缘节点" sub="降低首跳，复用连接与优化流式转发" hue="blue"/>
    <Card x={445} y={341} w={290} h={72} title="边缘到Region选择合适链路" sub="骨干选路、连接参数与缓冲配合" hue="sage"/>
    <Arrow points={[[355,377],[445,377]]}/>
    <Caption y={476}>先测全球区域基线与各段占比；原文假设数值不是实际业务结论</Caption>
  </>;
}

function PlacementBoundary() {
  return <>
    <Heading title="能处理，不只看算力，还看权限、状态权威和副作用" sub="公开低风险问题可就地；复杂推理、顺序一致性与状态变更不能只按网络更近决策"/>
    <Card x={275} y={110} w={250} h={63} title="进入边缘的请求" sub="先检查身份、地区与任务语义" hue="blue"/>
    <DiagramZone x={45} y={288} w={330} h={138} title="满足就地完成条件" hue="sage">
      <Card x={65} y={327} w={290} h={65} title="公开 + 幂等 + 低风险" sub="无权威状态判定，驻留范围允许" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={425} y={288} w={330} h={138} title="进入受控Region执行" hue="peach">
      <Card x={445} y={327} w={290} h={65} title="订单查询 / 写入 / 长任务" sub="权威事实、权限、顺序与恢复需要一致" hue="peach"/>
    </DiagramZone>
    <Arrow points={[[330,173],[330,229],[210,229],[210,288]]}/>
    <Arrow points={[[470,173],[470,229],[590,229],[590,288]]}/>
    <Caption y={476}>模型路由可优化延迟成本与负载，但不能突破身份授权、数据驻留与事实正确性</Caption>
  </>;
}

function TwoLevelRuntime() {
  return <>
    <Heading title="两级运行时：近用户的轻量前置，近源的有状态深度任务" sub="原文以ESA EdgeFunction与RegionFunction举例，具体能力按运行环境与区域核对"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="EdgeFunction · 第一跳" hue="blue">
      <Card x={65} y={155} w={290} h={65} title="鉴权 / 路由 / 请求预处理" sub="低延迟前置逻辑与安全初筛" hue="blue"/>
      <Card x={65} y={311} w={290} h={65} title="允许的缓存命中直接返回" sub="不承担任意权威状态更新" hue="sage"/>
      <Arrow points={[[210,220],[210,311]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="RegionFunction · 近源" hue="yellow">
      <Card x={445} y={155} w={290} h={65} title="上下文 / 工具 / 推理调度" sub="接近模型、数据库和业务系统" hue="yellow"/>
      <Card x={445} y={311} w={290} h={65} title="记忆读写与隔离执行" sub="持久状态和深度任务受控推进" hue="lavender"/>
      <Arrow points={[[590,220],[590,311]]}/>
    </DiagramZone>
    <Arrow points={[[355,188],[445,188]]}/>
    <Caption y={476}>状态外置还需权威源、版本钉扎、激活协议、并发写控制、断网降级与回滚契约</Caption>
  </>;
}

function GlobalMetrics() {
  return <>
    <Heading title="区域体验不能被全球平均值掩盖，流式完整性也要测" sub="同一个Agent在各地的网络和长连接表现不同，需要按区域分层统计"/>
    <DiagramZone x={45} y={115} w={710} h={148} title="边缘交付指标" hue="paper">
      <Card x={65} y={152} w={200} h={72} title="性能分布" sub="TTFT P50/P95/P99、建连与传输" hue="blue"/>
      <Card x={300} y={152} w={200} h={72} title="体验完整性" sub="流式输出完整、断连恢复与区域一致" hue="yellow"/>
      <Card x={535} y={152} w={200} h={72} title="成本与安全" sub="总成本、命中、回源、拦截识别质量" hue="peach"/>
    </DiagramZone>
    <Card x={65} y={352} w={290} h={72} title="Region准入" sub="回答正确、任务完成、状态连续" hue="sage"/>
    <Card x={445} y={352} w={290} h={72} title="全球交付准入" sub="各区域SLO与边缘策略达标" hue="blue"/>
    <Tiny x={400} y={387} w={52} label="同时"/>
    <Caption y={479}>全球基线与最低门槛按真实业务设定，不能从原文示例延迟直接推出上线资格</Caption>
  </>;
}

function FullCost() {
  return <>
    <Heading title="节省模型Token之后，还要减去边缘层新增的真实成本" sub="不同账单体系分开计费，不代表可以只报告看起来下降最多的那一项"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="可能节省的部分" hue="sage">
      <Card x={65} y={154} w={290} h={62} title="重复推理被缓存替代" sub="减少模型Token与部分回源调用" hue="sage"/>
      <Card x={65} y={310} w={290} h={62} title="内容转换和分发" sub="减少二次解析和回源带宽" hue="blue"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="需要新增计入的部分" hue="yellow">
      <Card x={445} y={154} w={290} h={62} title="边缘请求 / 计算 / 存储" sub="请求费用与缓存维护都有成本" hue="yellow"/>
      <Card x={445} y={310} w={290} h={62} title="策略和运维投入" sub="治理、失效、区域合规与监控" hue="peach"/>
    </DiagramZone>
    <Caption y={476}>固定请求分布比较总成本、质量和延迟；流量小或命中低时，成本可能反而上升</Caption>
  </>;
}

function RegionalAttribution() {
  return <>
    <Heading title="某个工具只在一个地区超时，不要直接去改Skill" sub="边缘看用户侧外部环境，Region看模型、工具与任务结果，关联后才做归因"/>
    <Card x={55} y={122} w={190} h={70} title="边缘区域信号" sub="时延、丢包、断连、命中与拦截" hue="blue"/>
    <Card x={305} y={122} w={190} h={70} title="Region任务证据" sub="模型输出、工具参数、服务结果" hue="yellow"/>
    <Card x={555} y={122} w={190} h={70} title="跨区域对照归因" sub="排除模型Skill版本与业务条件差异" hue="sage"/>
    <Arrow points={[[245,157],[305,157]]}/><Arrow points={[[495,157],[555,157]]}/>
    <DiagramZone x={65} y={310} w={670} h={119} title="责任分工与验证" hue="paper">
      <Tiny x={225} y={358} w={270} label="边缘平台提供观测和灰度基础"/>
      <Tiny x={590} y={358} w={250} label="Agent团队提出路由等候选补丁"/>
      <Caption y={409}>小范围比较成功率与时延，再决定扩大；单个区域的现象不能直接推广全球</Caption>
    </DiagramZone>
    <Caption y={478}>统一能力基线之外，路由、缓存、工具超时与安全策略按区域条件有依据地调整</Caption>
  </>;
}

function CacheEligibility() {
  return <>
    <Heading title="相似问法只能触发候选，能否复用答案还要先判范围" sub="原文客服示例：公开退货政策可以考虑缓存，实际订单查询必须另行授权"/>
    <DiagramZone x={45} y={115} w={330} h={309} title="公开、幂等、低风险" hue="sage">
      <Card x={65} y={155} w={290} h={65} title="本地区公开退货政策" sub="有明确知识版本与有效期" hue="sage"/>
      <Card x={65} y={311} w={290} h={65} title="授权范围内缓存命中" sub="附来源与版本，直接返回可用内容" hue="blue"/>
      <Arrow points={[[210,220],[210,311]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={309} title="个性化、敏感、实时或写入" hue="peach">
      <Card x={445} y={155} w={290} h={65} title="我的订单能退多少钱？" sub="涉及具体身份、订单状态与政策计算" hue="peach"/>
      <Card x={445} y={311} w={290} h={65} title="回源查询真实业务事实" sub="推理结果不自动写入公开缓存" hue="yellow"/>
      <Arrow points={[[590,220],[590,311]]}/>
    </DiagramZone>
    <Caption y={476}>未命中回源只说明需要继续处理，最终输出仍要重新确认是否符合缓存资格</Caption>
  </>;
}

function CacheKey() {
  return <>
    <Heading title="语义向量之外，缓存键要带上答案适用的身份与版本" sub="缓存基础能力由网关提供，命中策略与隔离键的具体正确性由企业实现并验证"/>
    <Card x={275} y={108} w={250} h={62} title="新问题的语义候选" sub="相似度超过阈值也不能直接返回" hue="lavender"/>
    <DiagramZone x={65} y={278} w={670} h={145} title="必须对齐的适用边界" hue="paper">
      <Tiny x={165} y={323} w={180} label="租户 / 权限域 / 地区"/><Tiny x={400} y={323} w={180} label="模型 / Prompt / 知识版本"/><Tiny x={635} y={323} w={180} label="TTL / 来源 / 生效状态"/>
      <Card x={220} y={374} w={360} h={35} title="条件一致且允许复用 → 接受命中" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[400,170],[400,278]]}/>
    <Caption y={477}>否则回源或拒绝，防止跨租户泄露、越权、区域政策错用和旧版本答案污染</Caption>
  </>;
}

function CacheInvalidation() {
  return <>
    <Heading title="更新、撤权和断网，决定旧缓存什么时候不能再用" sub="命中更多不是唯一目标；错误命中率、来源新鲜度与权限边界单独检查"/>
    <Card x={55} y={120} w={190} h={70} title="知识或授权变化" sub="政策改版、权限撤销、模型提示更新" hue="peach"/>
    <Card x={305} y={120} w={190} h={70} title="刷新与版本激活" sub="钉扎版本，记录执行点生效状态" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70} title="新命中按有效键判断" sub="旧缓存失效，保留来源标记" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <DiagramZone x={65} y={310} w={670} h={117} title="断网或版本不确定时的显式降级" hue="paper">
      <Tiny x={225} y={357} w={270} label="允许回源且源端可用 → 受控回源"/>
      <Tiny x={590} y={357} w={250} label="权限或有效版本不明 → 按策略拒绝"/>
      <Caption y={409}>不悄悄以旧权限、旧地区政策或过期状态继续返回</Caption>
    </DiagramZone>
    <Caption y={476}>同时观察命中率趋势、回源比例、错误答案、总成本和响应质量</Caption>
  </>;
}

function AssetDistribution() {
  return <>
    <Heading title="全球统一治理基线，区域Context和数据按驻留差异化" sub="统一发布流程与版本，不意味着所有地区必须复制同一份敏感资料"/>
    <Card x={205} y={108} w={390} h={64} title="经过评审的Prompt / Skill / Context版本" sub="发布触发同步，钉扎与激活协议记录当前生效版本" hue="lavender"/>
    <DiagramZone x={45} y={287} w={330} h={140} title="区域A执行点" hue="blue"><Card x={65} y={327} w={290} h={65} title="统一核心能力 + 当地变体" sub="语言、知识、分类、保留与删除策略A" hue="blue"/></DiagramZone>
    <DiagramZone x={425} y={287} w={330} h={140} title="区域B执行点" hue="sage"><Card x={445} y={327} w={290} h={65} title="同一治理流程 + 当地变体" sub="语言、知识、分类、保留与删除策略B" hue="sage"/></DiagramZone>
    <Arrow points={[[320,172],[320,231],[210,231],[210,287]]}/><Arrow points={[[480,172],[480,231],[590,231],[590,287]]}/>
    <Caption y={476}>同步完成、版本激活、并发写入与断网回退要分别定义，不能只把文件复制过去</Caption>
  </>;
}

function ContentWebMcp() {
  return <>
    <Heading title="内容更适合机器读取，与网站可以被结构化调用，是两件事" sub="能力状态按原文区分，不把企业参考实现和实验技术一并说成已成熟交付"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="内容转换" hue="blue">
      <Card x={65} y={156} w={290} h={65} title="HTML → Markdown" sub="原文列为ESA已发布，减少二次解析" hue="blue"/>
      <Card x={65} y={312} w={290} h={65} title="摘要与向量索引" sub="原文作为企业参考实现，仍需建设" hue="yellow"/>
      <Arrow points={[[210,221],[210,312]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="WebMCP · 实验技术" hue="lavender">
      <Card x={445} y={156} w={290} h={65} title="网站注册结构化工具" sub="用接口替代部分视觉解析操作" hue="lavender"/>
      <Card x={445} y={312} w={290} h={65} title="调用仍要遵守业务授权" sub="不构成支付删除统一强制确认规范" hue="peach"/>
      <Arrow points={[[590,221],[590,312]]}/>
    </DiagramZone>
    <Caption y={476}>格式转换不改变原内容可信度和数据权限；实际产品状态按版本与区域重新核验</Caption>
  </>;
}

function SecurityLayers() {
  return <>
    <Heading title="边缘做第一道过滤，中心做完整上下文与任务权限判断" sub="直接注入可前置初筛，检索内容、工具返回等间接注入仍需Region深入检测"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="边缘过滤" hue="blue">
      <Card x={65} y={151} w={290} h={54} title="网络层：DDoS清洗" sub="减少攻击流量进入回源链路" hue="blue"/>
      <Card x={65} y={248} w={290} h={54} title="应用层：WAF / Bot管理" sub="传统请求攻击与恶意爬虫识别" hue="yellow"/>
      <Card x={65} y={345} w={290} h={54} title="语义层：AI护栏初筛" sub="直接注入、越狱和敏感风险" hue="peach"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="Region判断与双向联动" hue="sage">
      <Card x={445} y={151} w={290} h={67} title="复杂授权 / 行为 / 审计" sub="结合任务历史和真实访问范围" hue="sage"/>
      <Card x={445} y={312} w={290} h={67} title="安全事件与新规则双向同步" sub="过滤不代表业务动作已授权" hue="lavender"/>
      <Arrow points={[[590,218],[590,312]]}/>
    </DiagramZone>
    <Caption y={476}>AI爬虫识别、身份认证、访问控制与按访问计费是不同能力，不混同合法性与付费资格</Caption>
  </>;
}

function SimulationFeedback({paused}:{paused:boolean}) {
  return <>
    <Heading title="仿真覆盖假设场景，生产边缘观测补充真实区域分布" sub="本图不沿用原文假设百分比和毫秒数，实际参数来自企业生产基线"/>
    <Card x={55} y={122} w={190} h={72} title="上线前仿真" sub="用户、工具、网络环境与模型回放" hue="blue"/>
    <Card x={305} y={122} w={190} h={72} title="受控发布" sub="按预定任务与全球SLO验收" hue="yellow"/>
    <Card x={555} y={122} w={190} h={72} title="真实边缘观测" sub="区域请求、断连、攻击、缓存" hue="sage"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <Card x={305} y={331} w={190} h={72} title="实测参数变成新场景" sub="补弱网与恢复等回归覆盖" hue="lavender"/>
    <Arrow points={[[650,194],[650,270],[400,270],[400,331]]}/>
    <Arrow points={[[305,367],[150,367],[150,194]]} animated paused={paused}/>
    <Caption y={476}>生产观测不是上线前演练的替代物；仿真通过也不能直接推断全球真实体验合格</Caption>
  </>;
}

function EdgeGrayRelease() {
  return <>
    <Heading title="候选策略先验证，再从开发提升灰度，最后按证据到生产" sub="ESA站点版本与Agent发布条件联动；原始观测不自动直接修改线上规则"/>
    <Card x={55} y={122} w={190} h={72} title="开发环境" sub="克隆配置，团队提出并验证候选" hue="blue"/>
    <Card x={305} y={122} w={190} h={72} title="灰度环境" sub="按请求规则引入小范围真实流量" hue="yellow"/>
    <Card x={555} y={122} w={190} h={72} title="生产环境" sub="效果达标后提升，异常回退版本" hue="sage"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <DiagramZone x={65} y={310} w={670} h={119} title="联合观察与治理要求" hue="paper">
      <Tiny x={165} y={357} w={180} label="成功率 / 质量 / 时延"/><Tiny x={400} y={357} w={180} label="总成本 / 命中 / 安全"/><Tiny x={635} y={357} w={180} label="匿名化 / 授权 / 跨区合规"/>
      <Caption y={410}>规则校验、人工审核或自动评测后再灰度，不把“自进化”理解成无控制改生产</Caption>
    </DiagramZone>
    <Caption y={478}>全局基线统一，局部策略因区域证据调整；未达全局准入不能只凭Region内通过发布</Caption>
  </>;
}

function MaturityStages() {
  return <>
    <Heading title="选择最低充分阶段，全球化规模不足就不额外加复杂度" sub="本书自评成熟度与部署阶段不一一对应，不能只凭名称判断具备能力"/>
    <DiagramZone x={45} y={115} w={210} h={310} title="一：基础设施增强" hue="blue">
      <Card x={65} y={156} w={170} h={73} title="接入、传输与安全" sub="网络配置增强，业务逻辑少改" hue="blue"/>
      <Caption x={150} y={304}>测基线与重点地区效果</Caption><Caption x={150} y={366}>适合全球化起步</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={115} w={210} h={310} title="二：适合能力上边缘" hue="yellow">
      <Card x={315} y={156} w={170} h={73} title="缓存、路由、预处理" sub="卸载公开低风险重复请求" hue="yellow"/>
      <Caption x={400} y={304}>核总成本与内容延迟</Caption><Caption x={400} y={366}>命中策略需企业实现</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={115} w={210} h={310} title="三：两级运行时" hue="sage">
      <Card x={565} y={156} w={170} h={73} title="边缘前置、中心重计算" sub="状态、版本、降级与故障切换契约" hue="sage"/>
      <Caption x={650} y={304}>按规模和SLO决定</Caption><Caption x={650} y={366}>正确性优先于边缘占比</Caption>
    </DiagramZone>
    <SourceLink x={400} y={477} url={source}>原文24.8–24.9：能力状态、限制与企业决策</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch24-overview':[{label:'跨洋体验与中心边缘协作五个可点击问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch24-runtime':[
    {label:'端到端七类等待与边缘主要改善的网络传输段',render:()=> <LatencyDecomposition/>},
    {label:'事实权威授权副作用驻留恢复共同决定就地或回源',render:()=> <PlacementBoundary/>},
    {label:'EdgeFunction轻量前置与RegionFunction有状态深度分工',render:()=> <TwoLevelRuntime/>},
  ],
  'llm-ch24-measure':[
    {label:'全球分区域时延完整性安全与Region任务联合准入',render:()=> <GlobalMetrics/>},
    {label:'Token带宽节省与边缘请求计算治理新增总成本',render:()=> <FullCost/>},
    {label:'边缘区域外部环境关联Region轨迹后归因路由补丁',render:()=> <RegionalAttribution/>},
  ],
  'llm-ch24-cache':[
    {label:'公开政策可缓存与个人订单实时事实必须回源对照',render:()=> <CacheEligibility/>},
    {label:'语义候选结合租户权限地区模型提示知识版本缓存键',render:()=> <CacheKey/>},
    {label:'政策更新撤权断网时缓存刷新激活失效和安全回源',render:()=> <CacheInvalidation/>},
  ],
  'llm-ch24-assets':[
    {label:'全球统一资产治理版本激活与区域驻留Context变体',render:()=> <AssetDistribution/>},
    {label:'HTML转Markdown参考摘要索引与实验WebMCP边界',render:()=> <ContentWebMcp/>},
    {label:'边缘DDoS WAF语义初筛与Region完整授权安全联动',render:()=> <SecurityLayers/>},
  ],
  'llm-ch24-rollout':[
    {label:'上线前仿真生产边缘真实观测与参数回流新场景',render:paused=><SimulationFeedback paused={paused}/>},
    {label:'开发灰度生产版本提升与任务质量全成本联合检查',render:()=> <EdgeGrayRelease/>},
    {label:'边缘基础增强部分能力与两级运行时三个最低充分阶段',render:()=> <MaturityStages/>},
  ],
};
