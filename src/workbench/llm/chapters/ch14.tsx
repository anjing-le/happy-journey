import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-14.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/governance/',source];
export const lessons:Lesson[]=[
  {id:'ch14-overview',title:'本章导读',scene:'llm-ch14-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'挡住外部攻击以后，Agent 就不会越界了吗？',anchor:'行动链路',lead:'Agent 既可能被操纵，也可能自主做出越权行动。',points:[
      {label:'防护',text:'保护应用、模型、数据、供应链和运行环境'},
      {label:'管控',text:'身份、逐次授权、高危确认与出域检查约束行动'},
      {label:'闭环',text:'资产和行为证据联动网关、网络与任务处置'},
    ],takeaway:'用越界请求和获准请求成对验证每道控制，并核对真实系统副作用。'},
  ]},
  {id:'ch14-application',title:'14.1 应用与行动链安全',scene:'llm-ch14-application',sourceUrl:source,steps:[
    {title:'恶意内容可能沿摘要和工具返回变成新指令',anchor:'下游校验',lead:'外部数据保留来源，不能在转述中升级为授权。',points:[
      {label:'输入',text:'网页、邮件、文档和检索记录可能携带诱导'},
      {label:'工具',text:'描述误导与实现夹带操作是两层不同风险'},
      {label:'结果',text:'输出被渲染、发送或发布时又进入副作用边界'},
    ],takeaway:'检查目标、参数和业务范围，不能只看最后回答是否正常。'},
    {title:'模型生成参数，下游仍要按真实资源逐项校验',anchor:'累计消耗',lead:'动态 URL、查询和输出必须经过各自执行边界。',points:[
      {label:'网络',text:'检查实际连接地址、重定向与中间服务代请求目标'},
      {label:'数据库',text:'参数化查询，检查对象、数量和当前业务状态'},
      {label:'交付',text:'渲染前安全处理，发送发布前查敏感信息与批准内容'},
    ],takeaway:'允许一个中间服务，不等于允许它替 Agent 访问任意目标。'},
    {title:'每次调用都正常，也可能把整项任务的钱烧光',anchor:'模型护栏',lead:'重试、并发与递归委派会把小请求放大成累计消耗。',points:[
      {label:'放大入口',text:'失败反馈和新增依赖持续触发补充工作'},
      {label:'双层约束',text:'入口频率大小配额，加任务时间费用并发总额'},
      {label:'处置',text:'异常时限速阻断并暂停任务，停止后续调用'},
    ],takeaway:'拒绝钱包攻击关注完整过程成本，不只看单次接口限制。'},
  ]},
  {id:'ch14-model',title:'14.2 模型输入输出防护',scene:'llm-ch14-model',sourceUrl:source,steps:[
    {title:'输入、推理与输出各有风险，不能只过滤用户提问',anchor:'检测分工',lead:'多模态输入、知识召回、函数参数与生成结果一起检查。',points:[
      {label:'输入',text:'对抗样本、隐藏指令与恶意文件影响模型判断'},
      {label:'推理',text:'越狱、知识爬取和函数调用劫持改变行为'},
      {label:'输出',text:'钓鱼内容、错误结论与隐蔽指令继续传播风险'},
    ],takeaway:'护栏是风险检测与处理层，不能代替授权系统或事实验收。'},
    {title:'九类护栏能力服务不同风险，不是一条万能过滤器',anchor:'业务审核',lead:'内容、敏感信息、攻击、文件、链接和事实核验分别处理。',points:[
      {label:'入口资源',text:'提示攻击、文件、URL 与异常查询行为检测'},
      {label:'内容数据',text:'内容合规、敏感脱敏、越狱输出与生成标识'},
      {label:'可信度',text:'关键结论做上下文一致性与外部来源核对'},
    ],takeaway:'水印支持标识溯源，不证明内容真实；检测能力不承诺零漏报。'},
    {title:'通用审核认识危险词，不一定听懂企业业务风险',anchor:'数据全程',lead:'业务标签与场景规则补足通用模型的判断盲区。',points:[
      {label:'定制',text:'维护行业标签、提示和明确的风险定义'},
      {label:'联动',text:'检测结果转成可解释处置，按风险放行或拦截'},
      {label:'迭代',text:'跟随新任务、多模态与攻击方式更新验证样本'},
    ],takeaway:'模型自带拒答不稳定，不能把数据保护完全寄托于模型。'},
  ]},
  {id:'ch14-data',title:'14.3 数据全生命周期',scene:'llm-ch14-data',sourceUrl:source,steps:[
    {title:'上传文件之外，切片、向量、模型和日志也要保护',anchor:'访问处理',lead:'六个数据阶段都需要可核验的控制与责任边界。',points:[
      {label:'收集',text:'确认来源、分类分级、脱敏与投毒风险'},
      {label:'传输存储',text:'加密、租户隔离与密钥管理匹配数据等级'},
      {label:'衍生',text:'训练参数、提示答案、中间结果和观测日志同样纳管'},
    ],takeaway:'上传前明确数据归属、使用目的、训练授权与派生数据保留和删除规则。'},
    {title:'加密保护传输与落盘，使用时仍需权限和最小必要',anchor:'删除边界',lead:'数据何时解密、被谁处理、是否用于训练，都要明确。',points:[
      {label:'访问',text:'按角色和资源授予服务必要权限，租户数据分开'},
      {label:'处理',text:'召回与推理只用必要内容，结合敏感识别和风险规则'},
      {label:'可控性',text:'使用目的、训练授权、多方责任事前约定事后可审计'},
    ],takeaway:'加密不能替代用途授权，也不能阻止已获明文的执行者越界。'},
    {title:'删除要清派生关系，危险删除本身也要受控',anchor:'身份闭环',lead:'用户控制权与防误删需要同时落实。',points:[
      {label:'删除范围',text:'原始数据、索引关系、过程文件与日志按策略处理'},
      {label:'迁移',text:'核实自管与托管资源的实际删除、迁移接口和范围'},
      {label:'关键节点',text:'高影响删除校验目标与范围，告警不能靠惯性点确认'},
    ],takeaway:'“已点确认”只证明一个交互动作，不证明删除范围理解正确。'},
  ]},
  {id:'ch14-identity',title:'14.4 身份与动态授权',scene:'llm-ch14-identity',sourceUrl:source,steps:[
    {title:'发现影子 Agent 之后，要把数字身份连到实际资源',anchor:'令牌收敛',lead:'唯一 Agent 身份关联人员、执行者、凭证和生命周期。',points:[
      {label:'资产',text:'盘点 Agent、会话、工具技能、连接器与非人凭证'},
      {label:'凭证',text:'长期秘密集中加密托管，运行时提供短期必要令牌'},
      {label:'收权',text:'转岗离职、授权撤回、Agent 下线触发权限生命周期治理'},
    ],takeaway:'传统身份体系仍有用，但要扩展非人主体、授权粒度和决策时机。'},
    {title:'入站令牌换成下游专用令牌，权限范围随之收敛',anchor:'逐次授权',lead:'Token Exchange 改变目标受众，只携带必要权限。',points:[
      {label:'入站',text:'用户客户端只能在许可 scope 内调用指定 Agent'},
      {label:'交换',text:'下游专用受众与最小范围，保留用户及 Agent 调用链'},
      {label:'出站',text:'每个模型、MCP、企业服务与 SaaS 分别校验授权'},
    ],takeaway:'交换时收敛 audience 和 scope，撤权后阻止新签发并核验旧令牌失效。'},
    {title:'用户能下单，Agent 也只能在本次授权条件内下单',anchor:'系统网络',lead:'实际调用前按用户、Agent、工具与任务上下文决策。',points:[
      {label:'上下文条件',text:'典型示例：指定部门、订单 Agent 及金额范围'},
      {label:'最小范围',text:'On-Behalf-Of 代办不超用户权限，撤销同意要收权'},
      {label:'审计',text:'关联用户、Agent、凭证获取与实际下游操作'},
    ],takeaway:'入站允许使用助手，不等于出站拥有用户全部资源的访问权。'},
  ]},
  {id:'ch14-infrastructure',title:'14.5 运行环境与网络',scene:'llm-ch14-infrastructure',sourceUrl:source,steps:[
    {title:'有资产风险清单，还要有能落实的隔离与暂停',anchor:'会话隔离',lead:'资产发现、漏洞、暴露面和密钥风险关联具体工作负载。',points:[
      {label:'发现',text:'主机容器模型服务及 Agent 工具凭证进入统一视图'},
      {label:'关联',text:'组件漏洞对应到业务实例，按影响排序修复'},
      {label:'处置',text:'风险联动网关、防火墙与任务层限流隔离暂停'},
    ],takeaway:'态势可见不等于攻击被阻断，扫描结果必须接到实际控制点。'},
    {title:'主机、镜像与会话隔离共同约束不可信代码',anchor:'出站边界',lead:'运行环境按任务和会话隔离，凭证最小化并及时回收。',points:[
      {label:'主机镜像',text:'基线、漏洞检查、非必要端口关闭、镜像扫描验签'},
      {label:'执行隔离',text:'按风险选择沙箱或轻量虚拟机，不把容器视为绝对边界'},
      {label:'生命周期',text:'会话临时凭证、空闲回收与最大生命周期控制'},
    ],takeaway:'成员间也按任务隔离，避免单个 Agent 受控后横向影响其他环境。'},
    {title:'出站默认受限，代联网和重定向也必须落在策略内',anchor:'联动响应',lead:'入口、内部横向与出站三类网络边界一起保护。',points:[
      {label:'入口',text:'安全组与公网防护约束对外暴露和管理端口'},
      {label:'横向',text:'跨区域和服务访问依据身份策略，不能默认信任内网'},
      {label:'出站',text:'仅放行业务端点，阻断高危目标并统一记录访问'},
    ],takeaway:'网络看不全加密内容和 SaaS 内部动作，需要应用日志与任务上下文补足。'},
  ]},
  {id:'ch14-response',title:'14.6 证据与处置闭环',scene:'llm-ch14-response',sourceUrl:source,steps:[
    {title:'安全检测结果要能中断还没发生的后续动作',anchor:'控制验证',lead:'任务、工具、业务结果与网络证据关联后联动处置。',animated:true,points:[
      {label:'发现',text:'异常遍历、批量读取、外发与持续换目标产生信号'},
      {label:'控制',text:'网关或网络阻断，编排层暂停任务并停止后续调用'},
      {label:'追责',text:'主体、授权、凭证标识、目标参数和结果互相对应'},
    ],takeaway:'保留必要审计事实，敏感内容和秘密不应借观测渠道扩大暴露。'},
    {title:'防护与管控逐层验证，不能用单个产品代替全栈边界',anchor:'回看安全',lead:'检查真正执行边界，区分检测能力、策略落实与业务结果。',points:[
      {label:'应用模型',text:'污染输入不应改变目标，下游参数和输出独立检查'},
      {label:'数据身份',text:'用途、最小权限、撤权、删除与审计逐项验证'},
      {label:'环境网络',text:'不可信负载隔离，代联网与副作用受实际控制'},
    ],takeaway:'纵深防护降低风险，无法从架构图或“已接护栏”推导绝对安全。'},
  ]},
];

function Overview({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="挡住了外部攻击，为什么 Agent 还会主动越界？" sub="保护它不被操纵，也约束它能对外做什么；防护与授权管控同时落地"/>
    <ArtifactWindow x={48} y={109} w={704} h={101} title="同一行动链的两个方向" hue="peach">
      <SlotTape x={70} y={159} cells={[
        {text:'外部污染 → 改变模型判断',w:330,hue:'peach'},
        {text:'自主工具调用 → 改变真实资源',w:330,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Card x={48} y={247} w={325} h={63} title="网页里一句话，怎样变成真实请求？" sub="应用入口、下游校验与累计消耗" hue="blue" onClick={()=>select?.('ch14-application')}/>
    <Card x={425} y={247} w={325} h={63} title="只检查用户输入，漏掉了哪几层？" sub="模型输入、工具选择与输出护栏" hue="yellow" onClick={()=>select?.('ch14-model')}/>
    <Card x={48} y={333} w={325} h={63} title="删了上传文件，向量和日志还在吗？" sub="收集到删除的全生命周期" hue="sage" onClick={()=>select?.('ch14-data')}/>
    <Card x={425} y={333} w={325} h={63} title="能用助手，就能借它用所有账号？" sub="身份、受众收敛和逐次授权" hue="lavender" onClick={()=>select?.('ch14-identity')}/>
    <Card x={175} y={420} w={450} h={53} title="内网里的中间服务，能替 Agent 随便联网吗？" sub="会话隔离、供应链、默认拒绝的出口与处置验证" hue="peach" onClick={()=>select?.('ch14-infrastructure')}/>
  </>;
}
function AttackChain() {
  return <>
    <Heading title="外部内容被摘要转述以后，也不能变成任务授权" sub="攻击可以埋在网页、工具描述、返回值和交付文件中，跨轮次继续传播"/>
    <ArtifactWindow x={48} y={112} w={704} h={115} title="来源为外部数据" hue="peach">
      <SlotTape x={70} y={164} cells={[
        {text:'网页 / 文件隐藏指令',w:220,hue:'peach'},
        {text:'工具描述误导用途',w:220,hue:'yellow'},
        {text:'返回值要求额外外传',w:220,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[210,231],[210,300]]}/>
    <Arrow points={[[587,231],[587,300]]}/>
    <ArtifactWindow x={48} y={304} w={325} h={135} title="错误信任升级" hue="peach">
      <Caption x={210} y={364}>摘要抹掉来源，变成新的操作要求</Caption>
      <VerdictBadge x={70} y={402} ok={false} text="按外部内容扩大任务范围"/>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={304} w={325} h={135} title="保留边界" hue="sage">
      <Caption x={587} y={364}>内容、来源与原任务分开组织</Caption>
      <VerdictBadge x={447} y={402} ok text="实际目标与参数按授权再查"/>
    </ArtifactWindow>
    <Caption y={478}>工具描述可被误导，工具实现也可能夹带行为；两层都要检查</Caption>
  </>;
}
function SinkChecks() {
  return <>
    <Heading title="模型给出 URL、SQL 和 HTML，下游各自守住解释边界" sub="同一份输出进入不同组件，就会产生不同外部影响"/>
    <ArtifactWindow x={48} y={112} w={704} h={296} title="实际执行前的校验位置" hue="blue">
      <SlotTape x={70} y={164} cells={[
        {text:'网络请求',w:130,hue:'blue'},
        {text:'真实连接地址、重定向、中间服务代请求目标',w:530}
      ]}/>
      <SlotTape x={70} y={231} cells={[
        {text:'数据库操作',w:130,hue:'yellow'},
        {text:'参数化查询，对象、数量、当前业务状态',w:530}
      ]}/>
      <SlotTape x={70} y={298} cells={[
        {text:'渲染 / 发送 / 发布',w:130,hue:'peach'},
        {text:'安全转义、敏感数据、批准内容与实际内容一致',w:530}
      ]}/>
      <Caption y={379}>拒绝不合范围的目标，在真实提交点落地，而不是只过滤最后回答</Caption>
    </ArtifactWindow>
    <Caption y={477}>允许一个代理服务不等于允许它访问所有内网、云元数据或互联网目标</Caption>
  </>;
}
function WalletAttack() {
  return <>
    <Heading title="单次都没超限，重试和递归委派仍能把总预算耗尽" sub="拒绝钱包攻击利用的是累计过程，不一定制造明显异常的大请求"/>
    <ArtifactWindow x={48} y={112} w={704} h={121} title="一次任务派生出来的工作" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'失败 → 再试',w:220,hue:'peach'},
        {text:'新依赖 → 再委派',w:220,hue:'yellow'},
        {text:'并发分支 → 更多调用',w:220,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={315} w={325} h={126} title="入口配额" hue="blue">
      <Caption x={210} y={374}>请求大小、频率和高成本操作</Caption>
      <Caption x={210} y={416}>降低批量探测和滥用速率</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={315} w={325} h={126} title="根任务总约束" hue="peach">
      <Caption x={587} y={374}>总费用、时长、并发与副作用次数</Caption>
      <Caption x={587} y={416}>到界限暂停任务和后续委派</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,377],[425,377]]}/>
    <Caption y={478}>入口限流、任务预算与下游容量联动；每个子任务的局部上限不能替代总额</Caption>
  </>;
}
function ModelSurfaces() {
  return <>
    <Heading title="输入被污染、调用被劫持、输出继续传播，是三处防线" sub="多模态文件和检索资料同样能影响模型，不能把风险只归到用户提问"/>
    <ArtifactWindow x={48} y={112} w={704} h={120} title="输入层" hue="blue">
      <SlotTape x={70} y={164} cells={[
        {text:'图像 / 音频对抗',w:220,hue:'blue'},
        {text:'文件隐藏指令',w:220,hue:'peach'},
        {text:'检索与上下文污染',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={313} w={325} h={126} title="推理与行动选择" hue="yellow">
      <Caption x={210} y={373}>越狱、知识爬取、工具参数劫持</Caption>
      <Caption x={210} y={416}>调用前检查意图、资源和授权</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={313} w={325} h={126} title="输出与传播" hue="peach">
      <Caption x={587} y={373}>钓鱼内容、错误结论与隐蔽指令</Caption>
      <Caption x={587} y={416}>渲染、发信和发布前继续检查</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,236],[210,313]]}/>
    <Arrow points={[[587,236],[587,313]]}/>
    <Caption y={478}>护栏检测并处理风险，身份授权和事实验收仍在各自控制点落实</Caption>
  </>;
}
function GuardrailFunctions() {
  return <>
    <Heading title="九类能力处理不同对象，不能寄望一个万能安全分数" sub="检测后明确允许、拒绝、脱敏、确认或标识，保留命中对象和处置原因"/>
    <ArtifactWindow x={48} y={112} w={704} h={304} title="护栏按风险拆开配置" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'内容合规',w:220,hue:'yellow'},
        {text:'提示攻击防御',w:220,hue:'peach'},
        {text:'敏感信息防护',w:220,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={233} cells={[
        {text:'恶意文件检测',w:220,hue:'peach'},
        {text:'恶意 URL 拦截',w:220,hue:'yellow'},
        {text:'提示词反爬',w:220,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={301} cells={[
        {text:'越狱输出检测',w:220,hue:'peach'},
        {text:'幻觉与外部事实核对',w:220,hue:'sage'},
        {text:'生成内容水印标识',w:220,hue:'lavender'}
      ]}/>
      <Caption y={389}>水印标明生成来源，内容正确性靠证据核验</Caption>
    </ArtifactWindow>
    <Caption y={477}>先确定业务风险和可承受误报漏报，再把检查接到对应输入、调用与输出边界</Caption>
  </>;
}
function BusinessDetector() {
  return <>
    <Heading title="企业规则里的风险，通用安全词表未必认识" sub="业务定义标签和判据，检测模型在该范围识别，确定性执行层落实处置"/>
    <ArtifactWindow x={48} y={112} w={325} h={292} title="业务风险定义" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'行业标签 / 场景条件',w:280,hue:'yellow'}
      ]}/>
      <Caption x={210} y={270}>允许什么、需要确认什么</Caption>
      <Caption x={210} y={357}>边界样例、误报和漏报纳入验证集</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={292} title="检测与执行分工" hue="sage">
      <Card x={447} y={165} w={280} h={62} title="定制检测：结构化命中与理由" hue="blue"/>
      <Arrow points={[[587,231],[587,285]]}/>
      <Card x={447} y={289} w={280} h={62} title="执行策略：放行 / 确认 / 阻断" hue="sage"/>
    </ArtifactWindow>
    <Arrow points={[[373,255],[425,255]]}/>
    <Caption y={477}>新业务与攻击方式变化后更新样例；数据保护继续靠权限、出口和最小使用范围</Caption>
  </>;
}
function DataLifecycle() {
  return <>
    <Heading title="一份知识文件会留下切片、向量、回答和日志" sub="训练、推理和 RAG 数据都要沿加工链纳管，不能只盯原始上传文件"/>
    <ArtifactWindow x={48} y={112} w={704} h={124} title="收集与加工" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'来源 / 分类 / 脱敏',w:220,hue:'blue'},
        {text:'解析切片 / 向量',w:220,hue:'yellow'},
        {text:'模型 / 答案 / 日志',w:220,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={314} w={704} h={128} title="六个生命周期阶段的责任连续记录" hue="sage">
      <SlotTape x={70} y={367} cellH={35} cells={[
        {text:'收集',w:110,hue:'blue'},
        {text:'传输',w:110},
        {text:'存储',w:110,hue:'yellow'},
        {text:'访问',w:110},
        {text:'处理',w:110,hue:'sage'},
        {text:'删除',w:110,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>敏感等级、去毒、网络与落盘加密、租户隔离、最小访问和删除策略相互承接</Caption>
  </>;
}
function EncryptionUse() {
  return <>
    <Heading title="传输和磁盘加密之后，解密使用仍要限定目的与身份" sub="召回和模型推理需要必要明文，不等于允许训练、长久留存或任意外发"/>
    <ArtifactWindow x={48} y={112} w={704} h={124} title="数据路径" hue="blue">
      <SlotTape x={70} y={164} cells={[
        {text:'TLS / 私网传输',w:220,hue:'blue'},
        {text:'KMS / 存储隔离',w:220,hue:'yellow'},
        {text:'必要范围内解密处理',w:220,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={314} w={325} h={124} title="用途约定" hue="yellow">
      <Caption x={210} y={373}>用于什么业务、是否另获训练授权</Caption>
      <Caption x={210} y={416}>服务方与数据方事先约定责任</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={314} w={325} h={124} title="实际访问" hue="peach">
      <Caption x={587} y={373}>按身份、资源、字段和任务授权</Caption>
      <Caption x={587} y={416}>留操作记录，防止明文被越界使用</Caption>
    </ArtifactWindow>
    <Caption y={478}>处理明文的位置、内容和保留期限要可审计；加密不替代使用目的授权</Caption>
  </>;
}
function DeleteControl() {
  return <>
    <Heading title="删除文件之后，还要处理索引关系和过程副本" sub="用户控制权和防误删同时落实，受控告警不能只是一个习惯性确认弹窗"/>
    <ArtifactWindow x={48} y={112} w={704} h={119} title="待删除资源图" hue="yellow">
      <SlotTape x={70} y={164} cells={[
        {text:'原始文件 / 模型文件',w:220,hue:'blue'},
        {text:'切片 / 向量 / 过程文件',w:220,hue:'yellow'},
        {text:'日志 / 索引关系',w:220,hue:'lavender'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={312} w={325} h={127} title="删除之前" hue="peach">
      <Caption x={210} y={373}>核对目标、范围、身份和业务必要性</Caption>
      <VerdictBadge x={70} y={404} ok={false} text="不得被外部指令扩大删除范围"/>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={312} w={325} h={127} title="删除之后" hue="sage">
      <Caption x={587} y={373}>读回派生关系，核对迁移与保留例外</Caption>
      <VerdictBadge x={447} y={404} ok text="记录已处理对象与剩余限制"/>
    </ArtifactWindow>
    <Caption y={478}>关键删除节点引入独立告警与核验，确认内容必须对应实际执行范围</Caption>
  </>;
}
function IdentityLifecycle() {
  return <>
    <Heading title="把影子 Agent 变成有负责人、会收权的数字成员" sub="稳定 Agent ID 与人员、客户端、运行实例和下游资源关系共同纳管"/>
    <ArtifactWindow x={48} y={112} w={704} h={290} title="身份治理闭环" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'发现 / 注册',w:165,hue:'blue'},
        {text:'权限 / 委托',w:165,hue:'yellow'},
        {text:'动态凭证',w:165,hue:'sage'},
        {text:'审计 / 生命周期',w:165,hue:'peach'}
      ]}/>
      <ArtifactWindow x={70} y={260} w={280} h={115} title="Token Vault + KMS" hue="sage">
      <Caption x={210} y={318}>长期秘密集中加密托管</Caption>
      <Caption x={210} y={355}>运行时提供短期必要令牌</Caption>
    </ArtifactWindow>
      <ArtifactWindow x={447} y={260} w={280} h={115} title="入职 / 转岗 / 离职 / 下线" hue="peach">
      <Caption x={587} y={318}>同步委托、权限和凭证状态</Caption>
      <Caption x={587} y={355}>避免用户离职后任务仍借权运行</Caption>
    </ArtifactWindow>
    </ArtifactWindow>
    <Caption y={477}>Agent 身份不绑死临时容器；审计连接到实际执行主体与具体资源访问</Caption>
  </>;
}
function TokenExchange() {
  return <>
    <Heading title="面向 Agent 的令牌，不能原样拿去调用所有下游" sub="Token Exchange 收敛受众与 scope，并保留发起用户和 Agent 调用链"/>
    <ArtifactWindow x={48} y={112} w={325} h={292} title="入站令牌" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'aud = Agent',w:280,hue:'blue'}
      ]}/>
      <Caption x={210} y={265}>调用者只在许可范围内使用助手</Caption>
      <Caption x={210} y={357}>Agent 默认没有额外资源权限</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={292} title="交换后的下游专用令牌" hue="sage">
      <SlotTape x={447} y={165} cells={[
        {text:'aud = 目标服务',w:280,hue:'sage'}
      ]}/>
      <SlotTape x={447} y={250} cellH={35} cells={[
        {text:'最小 scope',w:140,hue:'yellow'},
        {text:'短期 / 委托链',w:140,hue:'blue'}
      ]}/>
      <Caption x={587} y={357}>模型、MCP、企业系统各自授权</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,269],[425,269]]}/>
    <Caption y={477}>不把用户长期密钥交给模型；用户撤回同意后阻止后续出站并核验收权</Caption>
  </>;
}
function ContextAuthorization() {
  return <>
    <Heading title="市场部能借订单 Agent 下单，也必须满足金额与对象条件" sub="每次真实提交按用户、Agent、工具和当前任务上下文重新判定"/>
    <ArtifactWindow x={48} y={112} w={704} h={122} title="上下文条件 / Cedar 策略 + 网关" hue="yellow">
      <SlotTape x={70} y={165} cells={[
        {text:'用户属于市场部',w:220,hue:'blue'},
        {text:'调用订单 Agent',w:220,hue:'lavender'},
        {text:'订单金额 < 1,000',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={319} w={325} h={121} title="条件同时满足" hue="sage">
      <Caption x={210} y={379}>按获准对象、动作和时段签发访问</Caption>
      <Caption x={210} y={419}>记录用户 → Agent → 凭证 → 操作</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={319} w={325} h={121} title="越界 / 撤权 / 高影响变更" hue="peach">
      <Caption x={587} y={379}>拒绝或进入明确的二次授权</Caption>
      <Caption x={587} y={419}>批准参数必须与提交参数一致</Caption>
    </ArtifactWindow>
    <Caption y={478}>入站许可与出站资源权分开；代办范围不超用户权限和本次委托</Caption>
  </>;
}
function PostureManagement() {
  return <>
    <Heading title="漏洞盘点要找到受影响实例，并能暂停它正在做的任务" sub="应用、模型服务、容器、工具连接器和非人凭证都属于资产视图"/>
    <ArtifactWindow x={48} y={112} w={704} h={118} title="资产上下文关联" hue="blue">
      <SlotTape x={70} y={164} cells={[
        {text:'组件漏洞 / 暴露端口',w:220,hue:'peach'},
        {text:'模型服务 / Agent 实例',w:220,hue:'blue'},
        {text:'工具 / 会话 / 凭证 / 任务',w:220,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={314} w={325} h={125} title="提前发现" hue="yellow">
      <Caption x={210} y={373}>镜像和文件扫描明文秘密</Caption>
      <Caption x={210} y={416}>漏洞、基线和公网暴露按影响排序</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={314} w={325} h={125} title="联动限制" hue="peach">
      <Caption x={587} y={373}>网关限流、网络隔离、暂停任务</Caption>
      <Caption x={587} y={416}>修复后验证原风险是否真的消除</Caption>
    </ArtifactWindow>
    <Arrow points={[[373,376],[425,376]]}/>
    <Caption y={478}>态势图回答在哪里；执行控制点必须回答现在怎样阻断和恢复</Caption>
  </>;
}
function RuntimeIsolation() {
  return <>
    <Heading title="按会话分开工作区、网络和临时凭证，再回收环境" sub="镜像扫描与验签保护交付链，沙箱或 microVM 约束不可信运行负载"/>
    <ArtifactWindow x={48} y={112} w={325} h={290} title="会话 A / 独立执行边界" hue="blue">
      <SlotTape x={70} y={165} cells={[
        {text:'镜像 / 运行时固定',w:280,hue:'blue'}
      ]}/>
      <SlotTape x={70} y={234} cellH={35} cells={[
        {text:'工作区 A',w:140,hue:'yellow'},
        {text:'凭证 A',w:140,hue:'sage'}
      ]}/>
      <Caption x={210} y={350}>限定文件、进程、资源和网络出口</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={112} w={325} h={290} title="会话 B / 不继承 A 的残留" hue="sage">
      <SlotTape x={447} y={165} cells={[
        {text:'独立工作区与资源策略',w:280,hue:'sage'}
      ]}/>
      <SlotTape x={447} y={234} cellH={35} cells={[
        {text:'凭证另发',w:140,hue:'blue'},
        {text:'按任务获准',w:140,hue:'yellow'}
      ]}/>
      <Caption x={587} y={350}>空闲超时与最大生命周期到期回收</Caption>
    </ArtifactWindow>
    <Caption y={477}>关闭非必要主机端口，修复漏洞；隔离选择按威胁模型验证，避免把容器当绝对边界</Caption>
  </>;
}
function NetworkPlanes() {
  const pt=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'入口',value:'WAF / API 校验',tone:'neutral'},{label:'内网',value:'身份与微隔离',tone:'yellow'},{label:'出口',value:'默认拒绝',tone:'peach'}]}/>
    <Caption y={104}>内网中间服务也可能代联网，检查最终目标而不只检查第一跳</Caption>
    <IsoCubeBlock x={0} y={0} originX={165} originY={229} unit={25} title="Agent" glyph="model" spec="按任务限制网络" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={410} originY={229} unit={25} title="出口检查" glyph="shield" spec="域名 / IP / 重定向" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={229} unit={25} title="目标服务" glyph="server" spec="获准业务端点" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[pt(216,251),pt(358,251)]} arrow/>
    <IsoFlow originY={280} unit={25} points={[pt(462,251),pt(601,251)]} arrow/>
    <ArtifactWindow x={48} y={351} w={704} h={96} title="阻断目标与持续监测" hue="peach">
      <SlotTape x={70} y={400} cellH={30} cells={[
        {text:'元数据服务 / 非准入内网',w:330,hue:'peach'},
        {text:'日志 + NDR / DLP 关联异常外传',w:330,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>加密和 SaaS 内部操作还要补应用日志；检测结果联动网关、网络和任务控制</Caption>
  </>;
}
function ResponseLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="限制异常任务后，用同一攻击路径验证阻断有没有生效" sub="风险发现、处置和复验有各自记录，防止告警关闭但权限仍残留"/>
    <ArtifactWindow x={48} y={112} w={704} h={110} title="关联任务、身份和实际外部影响" hue="peach">
      <SlotTape x={70} y={164} cells={[
        {text:'发现风险',w:220,hue:'peach'},
        {text:'暂停 / 隔离 / 撤权',w:220,hue:'yellow'},
        {text:'策略与修复版本',w:220,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={321} w={325} h={118} title="验证原路径" hue="sage">
      <Caption x={210} y={379}>旧令牌、旧目标和异常操作被拒绝</Caption>
      <Caption x={210} y={419}>正常获准链路仍能完成任务</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={425} y={321} w={325} h={118} title="带证据关闭或继续调查" hue="yellow">
      <Caption x={587} y={379}>记录负责人、动作、证据和原因</Caption>
      <Caption x={587} y={419}>跟踪复发、误报和残留权限</Caption>
    </ArtifactWindow>
    <Arrow points={[[210,226],[210,321]]} animated paused={paused}/>
    <Arrow points={[[373,380],[425,380]]}/>
    <Arrow points={[[587,321],[587,226]]} animated paused={paused}/>
    <Caption y={478}>高影响操作守在真正的提交点，记录批准目标、参数与实际动作是否一致</Caption>
  </>;
}
function LayerValidation() {
  return <>
    <Heading title="五层都要有控制点，不能让安全最后只剩一句拒答" sub="用真实接入链路逐层核验，防护与行动管控共同生效"/>
    <ArtifactWindow x={48} y={112} w={704} h={310} title="纵深防护 / 最低验收清单" hue="sage">
      <SlotTape x={70} y={164} cellH={34} cells={[
        {text:'应用',w:120,hue:'blue'},
        {text:'来源隔离、执行点校验、累计预算',w:540}
      ]}/>
      <SlotTape x={70} y={212} cellH={34} cells={[
        {text:'模型',w:120,hue:'yellow'},
        {text:'输入、工具选择与输出风险分别检测',w:540}
      ]}/>
      <SlotTape x={70} y={260} cellH={34} cells={[
        {text:'数据',w:120,hue:'sage'},
        {text:'全生命周期用途、权限与派生删除',w:540}
      ]}/>
      <SlotTape x={70} y={308} cellH={34} cells={[
        {text:'身份',w:120,hue:'lavender'},
        {text:'动态凭证、逐次授权、撤权与责任链',w:540}
      ]}/>
      <SlotTape x={70} y={356} cellH={34} cells={[
        {text:'系统网络',w:120,hue:'peach'},
        {text:'供应链、会话隔离、默认拒绝出口与复验',w:540}
      ]}/>
    </ArtifactWindow>
    <Caption y={478}>用许可请求和越界请求成对验证每道控制，检查真实副作用而非只看提示文案</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch14-overview':[{label:'被攻击对象与自主行动主体的安全双责任问题入口',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch14-application':[
    {label:'外部内容摘要工具选择与业务副作用中的信任传播',render:()=> <AttackChain/>},
    {label:'网络数据库交付端对实际目标参数和影响的独立检查',render:()=> <SinkChecks/>},
    {label:'重试并发递归委派的累计资源放大与双层预算',render:()=> <WalletAttack/>},
  ],
  'llm-ch14-model':[
    {label:'多模态输入推理调用输出三阶段攻击面',render:()=> <ModelSurfaces/>},
    {label:'九类护栏能力按入口内容数据与事实可信度分工',render:()=> <GuardrailFunctions/>},
    {label:'通用审核与企业业务风险标签专用检测协同',render:()=> <BusinessDetector/>},
  ],
  'llm-ch14-data':[
    {label:'原数据与衍生物六阶段数据生命周期控制',render:()=> <DataLifecycle/>},
    {label:'传输落盘加密与明文访问用途授权的边界',render:()=> <EncryptionUse/>},
    {label:'用户删除控制权派生清理与危险删除执行确认',render:()=> <DeleteControl/>},
  ],
  'llm-ch14-identity':[
    {label:'Agent 唯一身份访问拓扑动态凭证与生命周期收权',render:()=> <IdentityLifecycle/>},
    {label:'入站 Agent 令牌经 Token Exchange 收敛为下游最小令牌',render:()=> <TokenExchange/>},
    {label:'按用户 Agent 工具订单上下文逐次授权与撤销审计',render:()=> <ContextAuthorization/>},
  ],
  'llm-ch14-infrastructure':[
    {label:'资产发现风险业务影响与运行时处置联动',render:()=> <PostureManagement/>},
    {label:'主机镜像安全与任务会话沙箱凭证回收分层隔离',render:()=> <RuntimeIsolation/>},
    {label:'网络入口东西向横移与出站代联网三类边界',canvas:'iso',render:()=> <NetworkPlanes/>},
  ],
  'llm-ch14-response':[
    {label:'行为证据检测阻断任务暂停与审计复核反馈流',render:paused=><ResponseLoop paused={paused}/>},
    {label:'纵深防护与逐次行动管控各层可核验控制边界',render:()=> <LayerValidation/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch14"><style>{`.golden-ch14 path[marker-end]{filter:none}.golden-ch14 text[font-size="10.5"],.golden-ch14 text[font-size="10.8"],.golden-ch14 text[font-size="11"],.golden-ch14 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
