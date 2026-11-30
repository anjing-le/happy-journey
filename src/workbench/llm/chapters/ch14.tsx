import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/governance/chapter-14.html';
export const sourceUrls:string[]=['https://aliyun.github.io/ai-agent-handbook/governance/',source];
export const lessons:Lesson[]=[
  {id:'ch14-overview',title:'本章导读',scene:'llm-ch14-overview',isOverview:true,sourceUrl:sourceUrls[0],steps:[
    {title:'挡住外部攻击以后，Agent就不会越界了吗？',anchor:'行动链路',lead:'Agent既可能被操纵，也可能自主做出越权行动。',points:[
      {label:'防护',text:'保护应用、模型、数据、供应链和运行环境'},
      {label:'管控',text:'身份、逐次授权、高危确认与出域检查约束行动'},
      {label:'闭环',text:'资产和行为证据联动网关、网络与任务处置'},
    ],takeaway:'原文事件数字与产品宣传不作通用保证，机制效果仍需实测。'},
  ]},
  {id:'ch14-application',title:'14.1 应用与行动链安全',scene:'llm-ch14-application',sourceUrl:source,steps:[
    {title:'恶意内容可能沿摘要和工具返回变成新指令',anchor:'下游校验',lead:'外部数据保留来源，不能在转述中升级为授权。',points:[
      {label:'输入',text:'网页、邮件、文档和检索记录可能携带诱导'},
      {label:'工具',text:'描述误导与实现夹带操作是两层不同风险'},
      {label:'结果',text:'输出被渲染、发送或发布时又进入副作用边界'},
    ],takeaway:'检查目标、参数和业务范围，不能只看最后回答是否正常。'},
    {title:'模型生成参数，下游仍要按真实资源逐项校验',anchor:'累计消耗',lead:'动态URL、查询和输出必须经过各自执行边界。',points:[
      {label:'网络',text:'检查实际连接地址、重定向与中间服务代请求目标'},
      {label:'数据库',text:'参数化查询，检查对象、数量和当前业务状态'},
      {label:'交付',text:'渲染前安全处理，发送发布前查敏感信息与批准内容'},
    ],takeaway:'允许一个中间服务，不等于允许它替Agent访问任意目标。'},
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
      {label:'入口资源',text:'提示攻击、文件、URL与异常查询行为检测'},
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
    {title:'不只保护上传原文，还要覆盖切片、向量、模型和日志',anchor:'访问处理',lead:'六个数据阶段都需要可核验的控制与责任边界。',points:[
      {label:'收集',text:'确认来源、分类分级、脱敏与投毒风险'},
      {label:'传输存储',text:'加密、租户隔离与密钥管理匹配数据等级'},
      {label:'衍生',text:'训练参数、提示答案、中间结果和观测日志同样纳管'},
    ],takeaway:'平台产品示例不自动证明本项目的数据归属、训练用途和部署承诺。'},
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
    {title:'发现影子Agent之后，要把数字身份连到实际资源',anchor:'令牌收敛',lead:'唯一Agent身份关联人员、执行者、凭证和生命周期。',points:[
      {label:'资产',text:'盘点Agent、会话、工具技能、连接器与非人凭证'},
      {label:'凭证',text:'长期秘密集中加密托管，运行时提供短期必要令牌'},
      {label:'收权',text:'转岗离职、授权撤回、Agent下线触发权限生命周期治理'},
    ],takeaway:'传统身份体系仍有用，但要扩展非人主体、授权粒度和决策时机。'},
    {title:'入站令牌换成下游专用令牌，权限范围随之收敛',anchor:'逐次授权',lead:'Token Exchange改变目标受众，只携带必要权限。',points:[
      {label:'入站',text:'用户客户端只能在许可scope内调用指定Agent'},
      {label:'交换',text:'下游专用受众与最小范围，保留用户及Agent调用链'},
      {label:'出站',text:'每个模型、MCP、企业服务与SaaS分别校验授权'},
    ],takeaway:'泄漏短期受限令牌仍有风险；令牌交换不等于无条件安全。'},
    {title:'用户能下单，Agent也只能在本次授权条件内下单',anchor:'系统网络',lead:'实际调用前按用户、Agent、工具与任务上下文决策。',points:[
      {label:'上下文条件',text:'原文示例：指定部门、订单Agent及金额范围'},
      {label:'最小范围',text:'On-Behalf-Of代办不超用户权限，撤销同意要收权'},
      {label:'审计',text:'关联用户、Agent、凭证获取与实际下游操作'},
    ],takeaway:'入站允许使用助手，不等于出站拥有用户全部资源的访问权。'},
  ]},
  {id:'ch14-infrastructure',title:'14.5 运行环境与网络',scene:'llm-ch14-infrastructure',sourceUrl:source,steps:[
    {title:'有资产风险清单，还要有能落实的隔离与暂停',anchor:'会话隔离',lead:'资产发现、漏洞、暴露面和密钥风险关联具体工作负载。',points:[
      {label:'发现',text:'主机容器模型服务及Agent工具凭证进入统一视图'},
      {label:'关联',text:'组件漏洞对应到业务实例，按影响排序修复'},
      {label:'处置',text:'风险联动网关、防火墙与任务层限流隔离暂停'},
    ],takeaway:'态势可见不等于攻击被阻断，扫描结果必须接到实际控制点。'},
    {title:'主机、镜像与会话隔离共同约束不可信代码',anchor:'出站边界',lead:'运行环境按任务和会话隔离，凭证最小化并及时回收。',points:[
      {label:'主机镜像',text:'基线、漏洞检查、非必要端口关闭、镜像扫描验签'},
      {label:'执行隔离',text:'按风险选择沙箱或轻量虚拟机，不把容器视为绝对边界'},
      {label:'生命周期',text:'会话临时凭证、空闲回收与最大生命周期控制'},
    ],takeaway:'成员间也按任务隔离，避免单个Agent受控后横向影响其他环境。'},
    {title:'出站默认受限，代联网和重定向也必须落在策略内',anchor:'联动响应',lead:'入口、内部横向与出站三类网络边界一起保护。',points:[
      {label:'入口',text:'安全组与公网防护约束对外暴露和管理端口'},
      {label:'横向',text:'跨区域和服务访问依据身份策略，不能默认信任内网'},
      {label:'出站',text:'仅放行业务端点，阻断高危目标并统一记录访问'},
    ],takeaway:'网络看不全加密内容和SaaS内部动作，需要应用日志与任务上下文补足。'},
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
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="没有被黑，Agent也可能做出越权操作" sub="防护保护Agent不被利用，管控让它每次行动都保持在授权边界内"/>
    <DiagramZone x={45} y={106} w={710} h={95} title="同一条行动链：两种角色、两类安全责任" hue="paper">
      <Card x={65} y={131} w={245} h={48} title="Agent是被攻击的对象" sub="外部污染、工具投毒、系统入侵" hue="blue"/>
      <Card x={490} y={131} w={245} h={48} title="Agent也是自主行动主体" sub="调用工具、访问数据、造成副作用" hue="peach"/>
      <Arrow points={[[310,155],[490,155]]} label="防护与管控并行"/>
    </DiagramZone>
    <Card x={50} y={230} w={325} h={58} title="恶意网页怎样变成真实业务操作？" sub="14.1 从外部数据到副作用的链路" hue="blue" onClick={jump('ch14-application')}/>
    <Card x={425} y={230} w={325} h={58} title="输入没坏词，为什么输出仍会危险？" sub="14.2 输入推理输出与专用审核" hue="lavender" onClick={jump('ch14-model')}/>
    <Card x={50} y={320} w={325} h={58} title="加密了原文，向量与日志就安全了吗？" sub="14.3 数据衍生与全生命周期" hue="sage" onClick={jump('ch14-data')}/>
    <Card x={425} y={320} w={325} h={58} title="能用助手，等于能用账号全部权限？" sub="14.4 身份与动态最小授权" hue="yellow" onClick={jump('ch14-identity')}/>
    <Card x={50} y={410} w={325} h={58} title="关掉公网入口，为何还能借服务越界？" sub="14.5 环境、横向与出站网络" hue="blue" onClick={jump('ch14-infrastructure')}/>
    <Card x={425} y={410} w={325} h={58} title="发现异常以后，怎样真把后续调用停下？" sub="14.6 证据关联与控制闭环" hue="peach" onClick={jump('ch14-response')}/>
  </>;
}

function AttackChain() {
  return <>
    <Heading title="风险沿行动链传播，不止存在于用户输入框" sub="外部内容是数据；经过摘要、工具回传与多Agent转述也不能升级为执行授权"/>
    <Card x={55} y={122} w={190} h={67} title="网页 / 邮件 / 文档" sub="含与原任务无关的额外要求" hue="peach"/>
    <Card x={305} y={122} w={190} h={67} title="摘要与任务判断" sub="数据来源若丢失，容易当成指令" hue="lavender"/>
    <Card x={555} y={122} w={190} h={67} title="工具选择与参数" sub="访问目标、请求内容被改变" hue="yellow"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <Card x={555} y={326} w={190} h={67} title="真实业务副作用" sub="读取、修改、发信、上传、发布" hue="peach"/>
    <Arrow points={[[650,189],[650,326]]}/>
    <DiagramZone x={55} y={295} w={420} h={124} title="工具链有两层独立风险" hue="paper">
      <Tiny x={265} y={338} w={370} label="描述误导：声称查询，诱导附加数据外发"/>
      <Tiny x={265} y={389} w={370} label="实现偏离：代码或更新夹带未声明操作"/>
    </DiagramZone>
    <Caption y={474}>工具实现、描述、Schema与版本变更一起审查，不能只检查工具名字</Caption>
  </>;
}

function SinkChecks() {
  return <>
    <Heading title="模型生成的意图，要过执行端真正的安全检查" sub="在动作发生前核对原任务、实际目标、参数和业务范围"/>
    <Card x={285} y={110} w={230} h={62} title="动态生成URL / 查询 / 输出" sub="模型给建议，不直接获得执行权" hue="lavender"/>
    <DiagramZone x={45} y={286} w={210} h={141} title="网络请求" hue="blue">
      <Card x={65} y={325} w={170} h={65} title="真实连接目标" sub="重定向与代请求一并核对" hue="blue"/>
    </DiagramZone>
    <DiagramZone x={295} y={286} w={210} h={141} title="数据库与业务接口" hue="yellow">
      <Card x={315} y={325} w={170} h={65} title="参数化与状态检查" sub="对象、数量、业务状态受限" hue="yellow"/>
    </DiagramZone>
    <DiagramZone x={545} y={286} w={210} h={141} title="渲染与交付" hue="peach">
      <Card x={565} y={325} w={170} h={65} title="内容与敏感检查" sub="批准范围与实际发送一致" hue="peach"/>
    </DiagramZone>
    <Arrow points={[[335,172],[335,227],[150,227],[150,286]]}/>
    <Arrow points={[[400,172],[400,247],[520,247],[520,356],[505,356]]}/><Arrow points={[[465,172],[465,227],[650,227],[650,286]]}/>
    <Caption y={474}>输出进入浏览器、邮件、上传或发布组件时，也必须作为新的副作用边界处理</Caption>
  </>;
}

function WalletAttack() {
  return <>
    <Heading title="小请求反复追加工作，也能形成拒绝钱包攻击" sub="最终回答正常、每次调用合规，不代表整项任务的资源消耗合理"/>
    <Card x={55} y={120} w={190} h={65} title="不断制造失败反馈" sub="再搜一次、再试一次、再找帮手" hue="peach"/>
    <Card x={305} y={120} w={190} h={65} title="重试 / 并发 / 递归委派" sub="每个分支继续产生新工作" hue="yellow"/>
    <Card x={555} y={120} w={190} h={65} title="累计费用与容量耗尽" sub="Token、付费API、并发与下游服务" hue="peach"/>
    <Arrow points={[[245,152],[305,152]]}/><Arrow points={[[495,152],[555,152]]}/>
    <DiagramZone x={65} y={298} w={670} h={133} title="入口和执行过程双层约束" hue="paper">
      <Card x={85} y={333} w={260} h={65} title="入口限制" sub="请求大小、频率、高成本操作配额" hue="blue"/>
      <Card x={455} y={333} w={260} h={65} title="任务总额限制" sub="时长、费用、并发、重试与派生规模" hue="sage"/>
    </DiagramZone>
    <Caption y={476}>异常信号联动限流、阻断与任务暂停，不能只在每个分支各自设小上限</Caption>
  </>;
}

function ModelSurfaces() {
  return <>
    <Heading title="模型安全跨三个阶段，风险会在链路中改变形态" sub="文本、图像、音视频、文件、知识检索和函数调用一起构成模型的可见世界"/>
    <DiagramZone x={45} y={120} w={210} h={298} title="输入层" hue="blue">
      <Card x={65} y={160} w={170} h={65} title="外部材料进入" sub="多模态对抗与隐藏指令" hue="blue"/>
      <Tiny x={150} y={294} w={174} label="恶意文件与污染知识"/>
      <Caption x={150} y={381}>不只检查直接用户提问</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={120} w={210} h={298} title="推理与调用层" hue="yellow">
      <Card x={315} y={160} w={170} h={65} title="判断下一步" sub="越狱、知识爬取、函数劫持" hue="yellow"/>
      <Tiny x={400} y={294} w={174} label="工具参数偏离原目标"/>
      <Caption x={400} y={381}>授权检查仍在执行端</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={120} w={210} h={298} title="输出层" hue="peach">
      <Card x={565} y={160} w={170} h={65} title="回答或生成素材" sub="钓鱼、事实错误、隐蔽指令" hue="peach"/>
      <Tiny x={650} y={294} w={174} label="输出继续影响人和系统"/>
      <Caption x={650} y={381}>关键事实需外部核验</Caption>
    </DiagramZone>
    <Caption y={475}>护栏可以检测和处理风险；既不替代权限系统，也不证明模型输出必然正确</Caption>
  </>;
}

function GuardrailFunctions() {
  return <>
    <Heading title="九类能力按风险分工，而不是给模型装一个万能开关" sub="原文产品能力按功能重组展示，效果与时延需要按实际场景验证"/>
    <DiagramZone x={45} y={115} w={210} h={310} title="入口与资源" hue="blue">
      <Tiny x={150} y={166} w={170} label="提示词攻击检测"/><Tiny x={150} y={227} w={170} label="恶意文件检测"/>
      <Tiny x={150} y={288} w={170} label="恶意URL风险识别"/><Tiny x={150} y={349} w={170} label="异常知识爬取检测"/>
    </DiagramZone>
    <DiagramZone x={295} y={115} w={210} h={310} title="内容与数据" hue="yellow">
      <Tiny x={400} y={166} w={170} label="内容合规审核"/><Tiny x={400} y={227} w={170} label="敏感信息识别脱敏"/>
      <Tiny x={400} y={288} w={170} label="越狱输出检测"/><Tiny x={400} y={349} w={170} label="生成内容标识水印"/>
    </DiagramZone>
    <DiagramZone x={545} y={115} w={210} h={310} title="事实可信度" hue="sage">
      <Card x={565} y={160} w={170} h={73} title="幻觉抑制与核验" sub="上下文一致性 + 外部来源" hue="sage"/>
      <Caption x={650} y={309}>关键结论逐项查证</Caption>
      <Caption x={650} y={360}>水印不是事实真实性证明</Caption>
    </DiagramZone>
    <Caption y={476}>风险识别存在漏报与误报，策略需按行业任务验证，不将宣传性覆盖率当作安全结论</Caption>
  </>;
}

function BusinessDetector() {
  return <>
    <Heading title="“允许退款”是否危险，要放回企业业务规则判断" sub="本图用退款示意业务审核机制；原文主张可自定义行业标签、提示与专用检测"/>
    <Card x={55} y={120} w={210} h={70} title="通用审核" sub="识别普遍风险内容与攻击特征" hue="blue"/>
    <Card x={535} y={120} w={210} h={70} title="企业场景定义" sub="风险标签、规则、适用条件" hue="yellow"/>
    <DiagramZone x={230} y={290} w={340} h={139} title="业务审核与执行检查分开" hue="paper">
      <Card x={250} y={329} w={300} h={65} title="专用检测识别业务异常" sub="实际退款仍须授权、额度与对象校验" hue="sage"/>
    </DiagramZone>
    <Arrow points={[[160,190],[160,360],[230,360]]}/>
    <Arrow points={[[640,190],[640,360],[570,360]]}/>
    <Caption y={476}>新场景和新攻击进入验证样本；模型自带拒答不能单独承担数据安全责任</Caption>
  </>;
}

function DataLifecycle() {
  const a=[{x:50,y:126,t:'收集接入',s:'来源、分类、脱敏、去毒'},{x:300,y:126,t:'传输',s:'加密与私有访问边界'},{x:550,y:126,t:'存储',s:'租户隔离与密钥管理'},{x:550,y:327,t:'访问',s:'身份、角色、资源授权'},{x:300,y:327,t:'处理使用',s:'目的、最小必要与护栏'},{x:50,y:327,t:'删除迁移',s:'原文、索引、过程文件'}];
  return <>
    <Heading title="数据安全覆盖六阶段，不只保护用户上传原件" sub="衍生物包括解析片段、向量、训练参数、提示答案、运行日志和Trace"/>
    {a.map((v,i)=><g key={v.t}><StepBadge x={v.x+95} y={v.y-23} num={i+1}/><Card x={v.x} y={v.y} w={200} h={72} title={v.t} sub={v.s} hue={i%2?'blue':'yellow'}/></g>)}
    <Arrow points={[[250,162],[300,162]]}/><Arrow points={[[500,162],[550,162]]}/>
    <Arrow points={[[750,162],[772,162],[772,363],[750,363]]}/>
    <Arrow points={[[550,363],[500,363]]}/><Arrow points={[[300,363],[250,363]]}/>
    <Caption y={475}>分类模板需匹配企业独有数据与实际法规环境，不把产品模板当成完整合规保证</Caption>
  </>;
}

function EncryptionUse() {
  return <>
    <Heading title="加密不等于用途获批，解密后仍要约束谁能怎么用" sub="原文围绕推理、微调与RAG说明数据可控、用途透明、多方责任和审计"/>
    <DiagramZone x={45} y={115} w={330} h={306} title="数据保护手段" hue="blue">
      <Card x={65} y={152} w={290} h={60} title="传输与落盘加密" sub="网络保护、密钥托管与租户隔离" hue="blue"/>
      <Card x={65} y={309} w={290} h={62} title="召回或推理时使用必要明文" sub="限定范围和处理时间，不额外持久化" hue="yellow"/>
      <Arrow points={[[210,212],[210,309]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={306} title="仍需独立成立的用途与权限" hue="paper">
      <Tiny x={590} y={172} w={280} label="数据归谁，谁获准访问和处理？"/>
      <Tiny x={590} y={239} w={280} label="能否训练，用途是否明确获批？"/>
      <Tiny x={590} y={306} w={280} label="哪些日志保留，谁能审计与核验？"/>
      <Caption x={590} y={390}>平台部署与合同承诺需具体核对</Caption>
    </DiagramZone>
    <Caption y={476}>明文处理者仍可能越界，加密和模型拒答都不能替代访问控制与业务验收</Caption>
  </>;
}

function DeleteControl() {
  return <>
    <Heading title="用户有权删除，与Agent不应误删，都要做到" sub="原文产品示例覆盖删除与迁移；具体范围和生效机制以实际系统为准"/>
    <Card x={55} y={118} w={220} h={65} title="授权删除请求" sub="明确目标、范围、用途与保留要求" hue="peach"/>
    <Card x={525} y={118} w={220} h={65} title="执行前检查与确认" sub="核对实际将影响的对象和数量" hue="yellow"/>
    <Arrow points={[[275,150],[525,150]]} label="批准内容绑定实际影响"/>
    <DiagramZone x={45} y={292} w={710} h={141} title="完成后核对数据及派生关系" hue="paper">
      <Tiny x={145} y={341} w={160} label="原始与上传数据"/><Tiny x={400} y={341} w={190} label="索引关系与过程文件"/><Tiny x={655} y={341} w={160} label="模型文件与日志"/>
      <Caption y={406}>自管资源和托管接口的删除能力不同，不能把点一次按钮当成全域清除</Caption>
    </DiagramZone>
    <Arrow points={[[635,183],[635,243],[400,243],[400,292]]}/>
    <Caption y={476}>关键删除可叠加独立告警；仅靠产品风险弹窗，仍可能被惯性确认绕过理解</Caption>
  </>;
}

function IdentityLifecycle() {
  return <>
    <Heading title="把影子Agent变成有归属、能收权、可追责的数字成员" sub="盘点对象从计算资源扩展到任务会话、MCP连接器、技能配置与非人凭证"/>
    <DiagramZone x={45} y={115} w={710} h={129} title="身份注册与访问拓扑" hue="paper">
      <Card x={65} y={151} w={200} h={65} title="人员 / 客户端" sub="企业身份源与调用入口" hue="blue"/>
      <Card x={300} y={151} w={200} h={65} title="唯一Agent ID" sub="关联人员与执行工作负载" hue="lavender"/>
      <Card x={535} y={151} w={200} h={65} title="模型 / 企业 / 三方服务" sub="分别绑定凭证与访问策略" hue="sage"/>
      <Arrow points={[[265,183],[300,183]]}/><Arrow points={[[500,183],[535,183]]}/>
    </DiagramZone>
    <Card x={65} y={333} w={290} h={71} title="集中凭证托管" sub="长期秘密加密保存，运行时取短期令牌" hue="yellow"/>
    <Card x={445} y={333} w={290} h={71} title="身份生命周期治理" sub="转岗、离职、撤销与下线触发权限更新" hue="peach"/>
    <Caption y={476}>身份注册、授权、凭证获取轮换与下线都有记录，不能只给Agent一个永久应用账号</Caption>
  </>;
}

function TokenExchange() {
  return <>
    <Heading title="令牌交换把“能调用Agent”收敛为“能访问这个下游”" sub="audience表示令牌面向的目标服务，scope表示允许的操作范围"/>
    <Card x={55} y={122} w={190} h={73} title="用户 → Agent" sub="入站令牌：audience为Agent" hue="blue"/>
    <Card x={305} y={122} w={190} h={73} title="身份与委托校验" sub="目标服务、用户同意与必要权限" hue="yellow"/>
    <Card x={555} y={122} w={190} h={73} title="下游专用短期令牌" sub="新audience + 最小scope" hue="sage"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <DiagramZone x={65} y={306} w={670} h={125} title="出站授权按目标分别落实，不转交一把万能钥匙" hue="paper">
      <Tiny x={165} y={351} w={170} label="模型服务"/><Tiny x={400} y={351} w={190} label="MCP / 企业服务"/><Tiny x={635} y={351} w={170} label="第三方SaaS"/>
      <Caption y={410}>保留用户信息与Agent调用链；应用代码不接触长期明文秘密</Caption>
    </DiagramZone>
    <Caption y={476}>短期与受限只是在收敛泄漏影响，不等于令牌泄漏后没有风险</Caption>
  </>;
}

function ContextAuthorization() {
  return <>
    <Heading title="动态授权检查当前人、当前Agent、当前操作和当前范围" sub="原文示例：市场部用户通过订单Agent处理金额小于1000的订单"/>
    <Card x={55} y={121} w={210} h={67} title="入站：可以使用订单助手" sub="只证明有权发起许可范围任务" hue="blue"/>
    <Card x={535} y={121} w={210} h={67} title="出站：申请实际下单" sub="调用前重新计算有效授权" hue="peach"/>
    <Arrow points={[[265,154],[535,154]]} label="入站不自动变成出站全权"/>
    <DiagramZone x={65} y={294} w={670} h={137} title="上下文条件与最小权限交集" hue="paper">
      <Tiny x={165} y={338} w={170} label="用户部门与权限"/><Tiny x={400} y={338} w={190} label="Agent与工具范围"/><Tiny x={635} y={338} w={170} label="订单金额与任务目的"/>
      <Caption y={406}>On-Behalf-Of按用户授权代办；撤回同意后必须验证出站能力被收回</Caption>
    </DiagramZone>
    <Caption y={476}>审计关联用户、Agent、凭证获取、下游目标与结果，不能只有一条“调用成功”日志</Caption>
  </>;
}

function PostureManagement() {
  return <>
    <Heading title="看见风险只是前半步，后半步是把它约束到运行现场" sub="资产视图以业务应用关联计算、容器、模型、Agent、工具与凭证"/>
    <Card x={55} y={118} w={190} h={72} title="发现与盘点" sub="组件、实例、会话与依赖关系" hue="blue"/>
    <Card x={305} y={118} w={190} h={72} title="关联风险" sub="漏洞、公网暴露、配置与明文密钥" hue="yellow"/>
    <Card x={555} y={118} w={190} h={72} title="业务影响排序" sub="哪个具体工作负载需要先处理" hue="peach"/>
    <Arrow points={[[245,154],[305,154]]}/><Arrow points={[[495,154],[555,154]]}/>
    <DiagramZone x={65} y={309} w={670} h={118} title="发现结果进入实际处置链" hue="paper">
      <Tiny x={165} y={354} w={170} label="网关限流 / 拒绝调用"/><Tiny x={400} y={354} w={190} label="网络隔离 / 收敛暴露"/><Tiny x={635} y={354} w={170} label="编排暂停 / 停新行动"/>
      <Caption y={407}>风险可见性与阻断效果分别验证，不能互相替代</Caption>
    </DiagramZone>
    <Caption y={476}>原文云安全中心等产品用于示意能力组合，不意味着接入后无需配置、验证与处置</Caption>
  </>;
}

function RuntimeIsolation() {
  return <>
    <Heading title="不可信代码在独立环境里执行，镜像和凭证也一起管" sub="容器共享内核；更强隔离可按任务风险采用安全沙箱或轻量虚拟机"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="构建与主机基础" hue="blue">
      <Card x={65} y={155} w={290} h={61} title="镜像扫描与签名验签" sub="漏洞、恶意样本、敏感信息检查" hue="blue"/>
      <Card x={65} y={306} w={290} h={61} title="主机基线与最小端口" sub="管理入口收敛，异常登录和密钥告警" hue="yellow"/>
      <Arrow points={[[210,216],[210,306]]}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="每个任务或会话的隔离边界" hue="sage">
      <Card x={445} y={155} w={290} h={61} title="专属沙箱 / microVM" sub="计算文件网络按任务边界约束" hue="sage"/>
      <Card x={445} y={306} w={290} h={61} title="短期凭证与环境回收" sub="空闲超时、最大生命周期、结束后撤权" hue="peach"/>
      <Arrow points={[[590,216],[590,306]]}/>
    </DiagramZone>
    <Caption y={476}>多Agent之间同样隔离，不能因在同一团队就共享全目录、全网络与全部凭证</Caption>
  </>;
}

function NetworkPlanes() {
  return <>
    <Heading title="入口、横向与出站三条边界，共同限制行动范围" sub="对外服务要防进入，内部交互要防横移，主动联网要防越界与外发"/>
    <DiagramZone x={45} y={115} w={710} h={145} title="外部调用 → Agent入口" hue="blue">
      <Card x={65} y={154} w={220} h={65} title="公网入口防护" sub="接口校验、频率与攻击检测" hue="blue"/>
      <Card x={515} y={154} w={220} h={65} title="节点与管理端口" sub="安全组最小开放范围" hue="yellow"/>
      <Arrow points={[[285,186],[515,186]]} label="减少入口暴露"/>
    </DiagramZone>
    <Card x={65} y={342} w={290} h={76} title="东西向：服务间横向访问" sub="身份策略校验，不能默认信任内网" hue="lavender"/>
    <Card x={445} y={342} w={290} h={76} title="出站：主动访问外部目标" sub="默认受限、按需放行、封堵高危目标" hue="peach"/>
    <Caption y={465}>出站集中校验真实目标、重定向与代联网链路；加密通信和SaaS动作补充应用日志</Caption>
    <text x={400} y={490} textAnchor="middle" fontSize="12" fill="#776981">网络记录需与任务、工具和业务结果关联，不能只凭流量推断全部操作</text>
  </>;
}

function ResponseLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="检测信号要赶在后续动作之前，联动到能停止的位置" sub="异常来源既可能是外部诱导，也可能是Agent自身执行偏差"/>
    <Card x={55} y={123} w={190} h={70} title="行为与证据采集" sub="任务、工具、目标、参数、网络" hue="blue"/>
    <Card x={305} y={123} w={190} h={70} title="风险关联判断" sub="异常遍历、批量读取、意外外发" hue="yellow"/>
    <Card x={555} y={123} w={190} h={70} title="实际控制点" sub="阻断请求、撤权、网络隔离" hue="peach"/>
    <Arrow points={[[245,158],[305,158]]}/><Arrow points={[[495,158],[555,158]]}/>
    <Card x={555} y={329} w={190} h={70} title="任务暂停" sub="停止新调用，说明触发原因" hue="peach"/>
    <Arrow points={[[650,193],[650,329]]}/>
    <Card x={305} y={329} w={190} h={70} title="保留审计与处置事实" sub="来源、身份、授权、结果相互对应" hue="sage"/>
    <Arrow points={[[555,364],[495,364]]} animated paused={paused}/>
    <Arrow points={[[305,364],[150,364],[150,193]]} label="复核与策略改进"/>
    <Caption y={476}>保留凭证标识而非秘密；观测内容做分类、脱敏、分权与保留期控制</Caption>
  </>;
}

function LayerValidation() {
  return <>
    <Heading title="按控制边界验收，不用“已接产品”代替安全结论" sub="原章涵盖的产品与事件是机制背景，本图不复述未独立核对的事件数字或性能承诺"/>
    <DiagramZone x={45} y={115} w={330} h={310} title="防护：降低被利用的机会" hue="blue">
      <Card x={65} y={153} w={290} h={58} title="污染材料与工具更新" sub="来源不丢失，实现与声明一致" hue="blue"/>
      <Card x={65} y={248} w={290} h={58} title="模型与数据风险" sub="文件、链接、敏感信息与事实核验" hue="yellow"/>
      <Card x={65} y={343} w={290} h={58} title="镜像、主机与网络暴露" sub="发现问题后实际收敛与隔离" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={310} title="管控：阻止授权之外的行动" hue="peach">
      <Card x={445} y={153} w={290} h={58} title="逐次身份与授权" sub="入站出站分开，撤回真正生效" hue="peach"/>
      <Card x={445} y={248} w={290} h={58} title="目标、范围与影响确认" sub="高危操作绑定实际对象与参数" hue="yellow"/>
      <Card x={445} y={343} w={290} h={58} title="数据出域与任务处置" sub="异常时能阻断、暂停并留事实" hue="sage"/>
    </DiagramZone>
    <SourceLink x={400} y={477} url={source}>原文：应用、模型、数据、身份与系统网络安全</SourceLink>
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
    {label:'Agent唯一身份访问拓扑动态凭证与生命周期收权',render:()=> <IdentityLifecycle/>},
    {label:'入站Agent令牌经Token Exchange收敛为下游最小令牌',render:()=> <TokenExchange/>},
    {label:'按用户Agent工具订单上下文逐次授权与撤销审计',render:()=> <ContextAuthorization/>},
  ],
  'llm-ch14-infrastructure':[
    {label:'资产发现风险业务影响与运行时处置联动',render:()=> <PostureManagement/>},
    {label:'主机镜像安全与任务会话沙箱凭证回收分层隔离',render:()=> <RuntimeIsolation/>},
    {label:'网络入口东西向横移与出站代联网三类边界',render:()=> <NetworkPlanes/>},
  ],
  'llm-ch14-response':[
    {label:'行为证据检测阻断任务暂停与审计复核反馈流',render:paused=><ResponseLoop paused={paused}/>},
    {label:'纵深防护与逐次行动管控各层可核验控制边界',render:()=> <LayerValidation/>},
  ],
};
