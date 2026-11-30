import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
import {lessons as foundationLessons,pages as foundationPages,sourceUrls as foundationSources} from './ch29/jev-foundations';
import {lessons as practiceLessons,pages as practicePages,sourceUrls as practiceSources} from './ch29/jev-practices';
import {lessons as personalLessons,pages as personalPages,sourceUrls as personalSources} from './ch29/personal';

const source='https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html';
export const sourceUrls:string[]=[
  'https://aliyun.github.io/ai-agent-handbook/cases/',
  source,
  ...foundationSources,
  ...practiceSources,
  ...personalSources,
];
const coreLessons:Lesson[]=[
  {id:'ch29-overview',title:'本章导读',scene:'llm-ch29-overview',isOverview:true,sourceUrl:source,steps:[
    {title:'多Agent能做高风险流程，但谁签字、什么才算成功？',anchor:'专题扩展',lead:'具体场景定义正确，分工、授权与证据让执行可控。',points:[
      {label:'正文范围',text:'正文列15项决赛作品，详细展开其中9项设计'},
      {label:'工程主线',text:'执行与确认分离，精确授权、确定性计算与合法拒绝'},
      {label:'证据边界',text:'多数作品尚非日常生产产品，各按原文验证范围呈现'},
    ],takeaway:'篇导读旧口径写9项；本章按正文区分15项总览与9项详解。'},
    {title:'决策模型与Personal Agent，是原站独立专题扩展',anchor:'确定性责任',lead:'按主题归入前沿实践，不冒充GOAI作品或原章子页。',points:[
      {label:'决策专题',text:'8页来源涵盖原理、接入、路由、校准与运维实测'},
      {label:'个人专题',text:'4页来源涵盖产品观察、服务架构与协同实践'},
      {label:'阅读边界',text:'具体文章分别标来源，示意、演示、实测不混用'},
    ],takeaway:'先看约束与机制，再看证据能支持到哪一层，不用作品数量证明成熟度。'},
  ]},
  {id:'ch29-goai-precision',title:'29.1 计算与语义准入',scene:'llm-ch29-goai-precision',sourceUrl:source,steps:[
    {title:'EnergyMesh：Agent组织调度，优化器负责算，设备保护仍独立',anchor:'语义闸门',lead:'模型治理层不替代确定性优化和设备级安全控制。',points:[
      {label:'约束',text:'负荷、光伏、储能、电价与生产条件持续变化'},
      {label:'机制',text:'感知核状态，规划调优化器，独立审计和人工批准后模拟执行'},
      {label:'核验范围',text:'公开园区数据、数字孪生与模拟设备，基线对照和独立复算'},
    ],takeaway:'原文演示闭环不等于真实现场自动调度上线，BMS等保护系统继续负责安全。'},
    {title:'FinFlux：结构没变，业务含义也可能已经漂移',anchor:'多专业会审',lead:'数据准入需要证据、影响评估与签署，三条路径都说清依据。',points:[
      {label:'约束',text:'字段口径漂移沿血缘传入计算、风控与分析'},
      {label:'机制',text:'采证、影响评估、结论签署独立分工，复用画像和口径Skill'},
      {label:'核验范围',text:'期货行情资产跑通放行、暂缓、拦截及人工签署回放'},
    ],takeaway:'暂缓和拦截不是流程失败，API正常与Schema通过不能代替业务语义核验。'},
  ]},
  {id:'ch29-goai-acceptance',title:'29.2 独立确认与裁决',scene:'llm-ch29-goai-acceptance',sourceUrl:source,steps:[
    {title:'总工之眼：专业意见冲突，不做“平均答案”',anchor:'设备与食品',lead:'多专业审查关联到同一工程对象，关键分歧交真人裁决。',points:[
      {label:'约束',text:'各专业各自合规，不代表跨专业条件能同时成立'},
      {label:'机制',text:'协调分派可追溯事实，专业会审后独立核验证据'},
      {label:'核验范围',text:'AgentTeams运行记录关联意见、异常恢复与人工技术决定'},
    ],takeaway:'证据不足或不同专业冲突时保留依据，真人总工的技术责任不能被模型折中替代。'},
    {title:'店巡Agent：设备恢复了，商品安全还没有被证明',anchor:'受控修改',lead:'独立审计重新查询两条确认路径，均通过才复售和关事件。',points:[
      {label:'遏制',text:'冷柜异常先停售，再诊断维修，防止处理期间风险扩散'},
      {label:'独立核验',text:'设备状态与商品批次分开，联合工单和审批记录确认'},
      {label:'核验范围',text:'六类正常异常场景覆盖误报、审批超时与维修查询异常'},
    ],takeaway:'风险或证据缺口仍在，就保持停售并拒绝关闭，这本身是正确结果。'},
  ]},
  {id:'ch29-goai-controlled',title:'29.3 修复与金额边界',scene:'llm-ch29-goai-controlled',sourceUrl:source,steps:[
    {title:'SceneGuard：原件只读，白名单修复，复验不过零发布',anchor:'佣金结算',lead:'可追溯受控修改优先于“总得发布一个结果”。',points:[
      {label:'约束',text:'格式、材质、网格和贴图缺陷影响导入渲染与性能'},
      {label:'机制',text:'协调、审计、计划、修复、回归分工，关键步留检查点'},
      {label:'核验范围',text:'代码层打通缺陷检出、受控修复、回归复验和发布证据主链'},
    ],takeaway:'高风险先暂停待批准，回归失败回滚并不发布，不能把修复者自述当复验。'},
    {title:'RevGuard：佣金金额由十进制规则引擎产生',anchor:'数据流水线',lead:'模型匹配政策和组织流程，不能直接承担精确金额责任。',points:[
      {label:'约束',text:'政策版本、等级生效时间与激励组件比公式更容易错'},
      {label:'机制',text:'专用引擎精算，写台账绑定审批令牌，独立角色复核'},
      {label:'核验范围',text:'八标准用例覆盖典型异议，审批写入反向冲销和轨迹可查'},
    ],takeaway:'写入失败进入反向冲销，完成状态依据台账与独立验证，不是语言模型报出的数字。'},
  ]},
  {id:'ch29-goai-pipeline',title:'29.4 数据交付与共性',scene:'llm-ch29-goai-pipeline',sourceUrl:source,steps:[
    {title:'DataFlow-Agent：不是给一段脚本，而是给能修改复跑的流水线',anchor:'共性边界',lead:'先复用已有算子，缺能力才生成新算子，围绕统一流水线状态协作。',points:[
      {label:'约束',text:'临时脚本难沉淀，依赖不透明，失败难定位'},
      {label:'机制',text:'需求解析、算子检索和执行分工，修改前后都校验'},
      {label:'核验范围',text:'展示生成、人工编辑、保存运行、结果追踪与再次执行'},
    ],takeaway:'可编辑流水线、运行记录和明确数据出口共同构成交付，聊天答案不是数据产物。'},
    {title:'哪些共同选择超出了赛题必选要求？',anchor:'安全与运维',lead:'分工审批是赛题要求，独立验证与精确授权是作品进一步的设计。',points:[
      {label:'独立性',text:'作者、执行者不能自己为交付签字，拒绝是合法结果'},
      {label:'精确性',text:'授权绑定目标和动作，关键数值交确定性引擎'},
      {label:'可回放',text:'同次运行的角色调用、人工决定、产物和状态可关联'},
    ],takeaway:'其余六项正文主要给定位与片段机制，不能补编它们的生产指标或完整验证链。'},
  ]},
  {id:'ch29-goai-operations',title:'29.5 精确授权与恢复',scene:'llm-ch29-goai-operations',sourceUrl:source,steps:[
    {title:'CyberGuard：授权一次具体提案，独立复测还可以推翻结论',anchor:'生产操作',lead:'执行者不能扩大处置范围，目标修正后重走规划与授权。',points:[
      {label:'约束',text:'封禁隔离禁账号会影响生产，也可能污染证据'},
      {label:'机制',text:'分诊情报取证遏制验证恢复审计七职能，审批绑定提案和目标'},
      {label:'核验范围',text:'完整运行含服务异常恢复、目标修正、动作回滚与两轮复测'},
    ],takeaway:'发现处置目标有误就退回重新规划和批准，不能沿用旧许可继续动另一个对象。'},
    {title:'OpsKeeper：工单、提案、目标和指令全部匹配才执行',anchor:'结构化决策',lead:'只读定位、精确授权修复、独立业务恢复验证相互分开。',points:[
      {label:'约束',text:'错误目标或命令成功，都可能掩盖真实生产风险'},
      {label:'机制',text:'插件接团队，控制与执行分离，四类标识逐项匹配'},
      {label:'核验范围',text:'连接池耗尽演示先拒错误目标，再批准正确目标并核探针'},
    ],takeaway:'拒错目标是明确验证结论；一个具体故障演示不证明任意生产故障能自治解决。'},
  ]},
];

export const lessons:Lesson[]=[...coreLessons,...foundationLessons,...practiceLessons,...personalLessons];

function ChapterGuide({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="多Agent已能分工，谁能证明高风险动作真的做对？" sub="正文列15项决赛作品，其中9项有完整设计展开；多数尚未进入日常生产"/>
    <DiagramZone x={45} y={106} w={710} h={94} title="先定义场景里的正确，再组织执行、确认、授权与证据" hue="paper">
      <Card x={65} y={130} w={220} h={48}
      title="模型处理语义与流程"
      sub="解释、规划、分派与材料组织" hue="lavender"/>
      <Arrow points={[[285,154],[515,154]]} label="边界与验收独立"/>
      <Card x={515} y={130} w={220} h={48}
      title="确定性执行与独立确认"
      sub="计算、授权、回读与人工裁决" hue="sage"/>
    </DiagramZone>
    <Card x={50} y={235} w={325} h={60}
      title="电价计划和金融字段，谁对精确性负责？"
      sub="EnergyMesh / FinFlux" hue="blue" onClick={jump('ch29-goai-precision')}/>
    <Card x={425} y={235} w={325} h={60}
      title="意见冲突、设备修好，为什么还不能关单？"
      sub="总工之眼 / 店巡Agent" hue="yellow" onClick={jump('ch29-goai-acceptance')}/>
    <Card x={50} y={330} w={325} h={60}
      title="三维原件和台账金额，怎样不被模型改坏？"
      sub="SceneGuard / RevGuard" hue="peach" onClick={jump('ch29-goai-controlled')}/>
    <Card x={425} y={330} w={325} h={60}
      title="数据流程怎样可编辑、可复跑、可交付？"
      sub="DataFlow与可迁移共性" hue="sage" onClick={jump('ch29-goai-pipeline')}/>
    <Card x={205} y={425} w={390} h={60}
      title="高危动作授权后，目标或结论变了怎么办？"
      sub="CyberGuard / OpsKeeper" hue="blue" onClick={jump('ch29-goai-operations')}/>
  </>;
}

function ExtensionGuide({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="把独立专题放在前沿实践一起读，但保留原来的来源边界" sub="原站独立专题，按主题归入本章扩展；不冒充GOAI作品或第29章原生子页"/>
    <DiagramZone x={45} y={115} w={330} h={229} title="决策模型专题 · 8页来源" hue="blue">
      <Card x={65} y={154} w={290} h={70}
      title="如何用小判断组织可控的大流程？"
      sub="原理、AgentScope、工单部署" hue="blue" onClick={jump('ch29-jev-index')}/>
      <Card x={65} y={263} w={290} h={60}
      title="路由与评测怎样证明值得采用？"
      sub="HiRoute、d3、阈值校准、AgenticOps" hue="yellow" onClick={jump('ch29-jev-hiroute')}/>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={229} title="Personal Agent专题 · 4页来源" hue="lavender">
      <Card x={445} y={154} w={290} h={70}
      title="私人助手怎样从长在线走向可信交付？"
      sub="产品、技术、商业观察" hue="lavender" onClick={jump('ch29-personal-index')}/>
      <Card x={445} y={263} w={290} h={60}
      title="远端大脑与本地执行如何相接？"
      sub="AaaS、SuperAgent与协同空间" hue="sage" onClick={jump('ch29-personal-index')}/>
    </DiagramZone>
    <DiagramZone x={65} y={407} w={670} h={65} title="来源证据按各文独立核对" hue="paper">
      <text x={400} y={445} textAnchor="middle" fontSize="13">示意API数字、小规模脚本演示、公开对照、作者观察和产品愿景，不互相替代</text>
    </DiagramZone>
  </>;
}

function EnergyMesh() {
  return <>
    <Heading title="EnergyMesh：Agent治理调度流程，确定性系统承担精确计算" sub="现场负荷、光伏、储能与分时电价变化时，旧计划需要核验和重新批准"/>
    <StepBadge x={135} y={109} num={1}/><StepBadge x={400} y={109} num={2}/><StepBadge x={665} y={109} num={3}/>
    <Card x={50} y={139} w={170} h={70}
      title="感知角色核状态"
      sub="现场状态快照与约束" hue="blue"/>
    <Card x={315} y={139} w={170} h={70}
      title="规划调用优化器"
      sub="确定性计算功率和成本" hue="yellow"/>
    <Card x={580} y={139} w={170} h={70}
      title="独立审计可拒绝"
      sub="失效计划不继续执行" hue="sage"/>
    <Arrow points={[[220,174],[315,174]]}/><Arrow points={[[485,174],[580,174]]}/>
    <Card x={580} y={331} w={170} h={70}
      title="人工批准对应版本"
      sub="执行者仅执行已授权计划" hue="peach"/>
    <Card x={315} y={331} w={170} h={70}
      title="模拟执行与回读"
      sub="结果、回退与独立复算" hue="blue"/>
    <Card x={50} y={331} w={170} h={70}
      title="设备级控制与保护"
      sub="BMS / PCS继续负责安全" hue="paper"/>
    <Arrow points={[[665,209],[665,331]]}/><Arrow points={[[580,366],[485,366]]}/>
    <Caption y={461}>验证边界：公开园区数据、数字孪生、模拟设备，Baseline与Optimization对照</Caption>
    <text x={400} y={489} textAnchor="middle" fontSize="12" fill="#776981">这是治理层闭环验证，不把模拟执行说成生产现场全自动调度上线</text>
  </>;
}

function FinFlux() {
  return <>
    <Heading title="FinFlux：接口正常、结构合法，也可能已经改了业务口径" sub="数据语义漂移会沿血缘传到计算、风控和分析，进入前必须形成有依据的准入结论"/>
    <Card x={55} y={120} w={190} h={70}
      title="证据采集"
      sub="资产画像、字段与来源版本" hue="blue"/>
    <Card x={305} y={120} w={190} h={70}
      title="影响评估"
      sub="血缘追溯、统计口径比对" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70}
      title="结论签署"
      sub="角色产物、模型调用与人工决定关联" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <DiagramZone x={65} y={306} w={670} h={124} title="三条同等完整的合法准入路径" hue="paper">
      <Card x={85} y={343} w={180} h={61}
      title="放行"
      sub="为什么可以进入" hue="sage"/>
      <Card x={310} y={343} w={180} h={61}
      title="暂缓"
      sub="仍在等待什么条件" hue="yellow"/>
      <Card x={535} y={343} w={180} h={61}
      title="拦截"
      sub="具体哪处语义漂移不允许" hue="peach"/>
    </DiagramZone>
    <Caption y={476}>验证边界：期货行情资产的完整链路与三路径可复现记录，人工签署与证据可回放</Caption>
  </>;
}

function ChiefEngineer() {
  return <>
    <Heading title="总工之眼：专业各自通过，不等于同一工程对象整体可行" sub="会审协调跨专业条件，独立核验证据；不把不同意见平均成一个虚假的确定结论"/>
    <Card x={55} y={120} w={190} h={70}
      title="协调角色"
      sub="同一工程对象与可追溯事实" hue="blue"/>
    <Card x={305} y={120} w={190} h={70}
      title="多专业分别审查"
      sub="各专业意见保留自己的依据" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70}
      title="独立证据核验"
      sub="审结论是否有足够支持" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <DiagramZone x={65} y={307} w={670} h={122} title="存在分歧或证据不足" hue="peach">
      <Card x={85} y={343} w={260} h={61}
      title="保留各专业意见与依据"
      sub="不强行折中，不抹掉冲突" hue="yellow"/>
      <Card x={455} y={343} w={260} h={61}
      title="真人总工程师复核裁决"
      sub="决定与责任明确留痕" hue="peach"/>
      <Arrow points={[[345,373],[455,373]]}/>
    </DiagramZone>
    <Caption y={476}>验证边界：真实AgentTeams会审、跨专业关系、异常恢复、证据核验与人工技术裁决记录</Caption>
  </>;
}

function StorePatrol() {
  return <>
    <Heading title="店巡Agent：设备恢复与商品安全，两条确认路径不能互相替代" sub="冷柜异常先停售遏制，维修完成后仍需重新查批次、审批和设备事实"/>
    <Card x={275} y={108} w={250} h={61}
      title="异常 → 先停售，再诊断处置"
      sub="执行者不能确认自己的处置成功" hue="peach"/>
    <DiagramZone x={45} y={280} w={330} h={140}
      title="独立Auditor查询路径一" hue="blue"><Card x={65} y={320} w={290} h={65}
      title="设备状态与维修工单"
      sub="设备是否真实恢复、维修是否闭环" hue="blue"/></DiagramZone>
    <DiagramZone x={425} y={280} w={330} h={140}
      title="独立Auditor查询路径二" hue="yellow"><Card x={445} y={320} w={290} h={65}
      title="商品批次与审批记录"
      sub="商品是否仍存在不可接受风险" hue="yellow"/></DiagramZone>
    <Arrow points={[[330,169],[330,225],[35,225],[35,352],[65,352]]}/><Arrow points={[[470,169],[470,225],[765,225],[765,352],[735,352]]}/>
    <Tiny x={400} y={458} w={650} label="两路均通过才复售关事件；任一路证据缺口或风险仍在 → 保持停售"/>
    <text x={400} y={490} textAnchor="middle" fontSize="12" fill="#776981">验证边界：六类正常异常场景，含误报、审批超时与维修查询异常</text>
  </>;
}

function SceneGuard() {
  return <>
    <Heading title="SceneGuard：修复不是任意改原件，复验不过就不发布" sub="三维资产格式、材质、网格和贴图缺陷影响导入、渲染与性能"/>
    <DiagramZone x={45} y={115} w={710} h={138} title="修改边界：原始文件只读、修复动作白名单、每步检查点" hue="paper">
      <Card x={65} y={151} w={200} h={67}
      title="审计与修复计划"
      sub="协调者拆任务，明确改哪里" hue="blue"/>
      <Card x={300} y={151} w={200} h={67}
      title="受控修复"
      sub="高风险暂停，批准后从继续点恢复" hue="yellow"/>
      <Card x={535} y={151} w={200} h={67}
      title="独立回归验证"
      sub="重新检查资产与质量要求" hue="sage"/>
      <Arrow points={[[265,184],[300,184]]}/><Arrow points={[[500,184],[535,184]]}/>
    </DiagramZone>
    <Card x={65} y={343} w={290} h={73}
      title="复验通过 → 可追溯发布结论"
      sub="内容寻址证据标明修复后的版本" hue="sage"/>
    <Card x={445} y={343} w={290} h={73}
      title="复验失败 → 回滚 + 零发布"
      sub="宁可停住，不发布未验证的资产" hue="peach"/>
    <Caption y={476}>验证边界：代码层主链从缺陷检出、修复、复验到发布证据打通，不推断规模化生产效果</Caption>
  </>;
}

function RevGuard() {
  return <>
    <Heading title="RevGuard：模型组织流程和匹配政策，规则引擎精算金额" sub="政策版本、等级生效时间与激励组件影响结果，不能只核公式写没写错"/>
    <Card x={55} y={120} w={190} h={70}
      title="多角色取证匹配政策"
      sub="订单、合同、回款、等级与版本" hue="blue"/>
    <Card x={305} y={120} w={190} h={70}
      title="十进制规则引擎"
      sub="按条款精算，不由模型直接报金额" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70}
      title="审批令牌绑定台账写入"
      sub="高风险动作凭对应许可执行" hue="peach"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <Card x={555} y={331} w={190} h={70}
      title="独立验证角色复核"
      sub="账目、政策、金额与依据一致" hue="sage"/>
    <Card x={55} y={331} w={190} h={70}
      title="失败反向冲销"
      sub="保留原操作与回滚证据" hue="peach"/>
    <Arrow points={[[650,190],[650,331]]}/>
    <Arrow points={[[555,366],[245,366]]} label="写入失败走冲销，不悄悄手工改账"/>
    <Caption y={476}>验证边界：八个标准用例，覆盖政策错配、等级时点冲突与激励漏算，审批和运行轨迹可查</Caption>
  </>;
}

function DataFlow() {
  return <>
    <Heading title="DataFlow：先检索平台算子复用，确实缺能力再生成" sub="交付不是一次性的处理脚本，而是可编辑、可保存、可再次执行的数据流水线"/>
    <Card x={55} y={120} w={190} h={72}
      title="需求解析Agent"
      sub="任务目标和数据处理要求" hue="blue"/>
    <Card x={305} y={120} w={190} h={72}
      title="算子检索Agent"
      sub="先复用，能力缺口才新建算子" hue="yellow"/>
    <Card x={555} y={120} w={190} h={72}
      title="实际执行Agent"
      sub="运行、结果追踪与数据出口" hue="sage"/>
    <Arrow points={[[245,156],[305,156]]}/><Arrow points={[[495,156],[555,156]]}/>
    <DiagramZone x={65} y={310} w={670} h={119} title="Agent、可视化界面、后端共享同一份流水线状态" hue="paper">
      <Tiny x={165} y={357} w={180} label="人工修改前后都校验"/><Tiny x={400} y={357} w={180} label="算子与依赖可编辑"/><Tiny x={635} y={357} w={180} label="保存运行并重新执行"/>
      <Caption y={409}>明确结果数据出口与运行记录，失败时可追到处理环节，而不是只剩一段对话</Caption>
    </DiagramZone>
    <Caption y={476}>验证边界：可视化编辑、算子管理、生成修改保存与复跑展示，不外推任意数据质量保证</Caption>
  </>;
}

function CommonPatterns() {
  return <>
    <Heading title="赛题要求分工审批，作品进一步把谁能签字和什么能执行写清" sub="正文总览还有六项作品，主要提供定位和部分设计片段，不能补编完整生产链路"/>
    <DiagramZone x={45} y={115} w={710} h={141} title="跨九例可迁移的设计判断" hue="paper">
      <Tiny x={145} y={165} w={160} label="执行与验证分权"/><Tiny x={400} y={165} w={190} label="授权绑定动作和目标"/><Tiny x={655} y={165} w={160} label="关键计算确定性"/>
      <text x={400} y={232} textAnchor="middle" fontSize="13">证据不足可拒绝，同一次运行留下角色、调用、人工决定与最终状态的关联</text>
    </DiagramZone>
    <Card x={65} y={332} w={200} h={81}
      title="CodeNotary / MergePilot"
      sub="盲测隔离、严重风险阻断等片段" hue="blue"/>
    <Card x={300} y={332} w={200} h={81}
      title="RepoMesh / DevOrbit"
      sub="多仓交付与研发闭环的定位" hue="yellow"/>
    <Card x={535} y={332} w={200} h={81}
      title="OrgRebase / OpenXnet"
      sub="组织规则与跨平台恢复的定位" hue="sage"/>
    <Caption y={476}>总览为15项、详解为9项；不复述报名成绩数字，不把原文探索评价当作生产实效证明</Caption>
  </>;
}

function CyberGuard() {
  return <>
    <Heading title="CyberGuard：每次批准只覆盖具体提案与目标，复测可推翻结论" sub="七类职能处理安全告警，但封禁隔离禁账号的真实影响需要精确授权与回滚"/>
    <DiagramZone x={45} y={115} w={710} h={138} title="按职责推进，不让执行者自己给处置签字" hue="paper">
      <Card x={65} y={151} w={200} h={67}
      title="分诊 / 情报 / 取证"
      sub="告警与材料形成处置提案" hue="blue"/>
      <Card x={300} y={151} w={200} h={67}
      title="授权后遏制"
      sub="执行不能扩大提案目标范围" hue="peach"/>
      <Card x={535} y={151} w={200} h={67}
      title="验证 / 恢复 / 审计"
      sub="独立复测，确认真实恢复状态" hue="sage"/>
      <Arrow points={[[265,184],[300,184]]}/><Arrow points={[[500,184],[535,184]]}/>
    </DiagramZone>
    <Card x={65} y={342} w={290} h={75}
      title="复测发现目标有误"
      sub="退回规划，不把旧许可挪到新目标" hue="yellow"/>
    <Card x={445} y={342} w={290} h={75}
      title="重新规划与重新人工授权"
      sub="已执行动作保留并按需回滚" hue="peach"/>
    <Arrow points={[[355,379],[445,379]]}/>
    <Caption y={476}>验证边界：原文完整运行串七职能，含服务异常恢复、目标修正、动作回滚与两轮独立复测</Caption>
  </>;
}

function OpsKeeper() {
  return <>
    <Heading title="OpsKeeper：四类标识逐一匹配，错误目标就拒绝执行" sub="调查只读定位，修复精确获批，独立验证业务恢复，不以命令成功冒充故障消失"/>
    <Card x={55} y={120} w={190} h={70}
      title="只读调查角色"
      sub="先查故障对象与证据" hue="blue"/>
    <Card x={305} y={120} w={190} h={70}
      title="修复执行前检查"
      sub="控制层与执行层分开" hue="yellow"/>
    <Card x={555} y={120} w={190} h={70}
      title="独立恢复验证"
      sub="查询真实连接数与新健康探针" hue="sage"/>
    <Arrow points={[[245,155],[305,155]]}/><Arrow points={[[495,155],[555,155]]}/>
    <DiagramZone x={65} y={307} w={670} h={123} title="授权绑定，不是一张可复用通行证" hue="paper">
      <Tiny x={145} y={357} w={145} label="故障工单"/><Tiny x={315} y={357} w={145} label="处置提案"/><Tiny x={485} y={357} w={145} label="目标对象"/><Tiny x={655} y={357} w={145} label="具体指令"/>
      <text x={400} y={410} textAnchor="middle" fontSize="13">任一不匹配 → 拒绝；人工批准正确目标后重新派发，留下故障时间线与审计</text>
    </DiagramZone>
    <SourceLink x={400} y={477} url={source}>原文29.3.9：连接池耗尽演示，重点验证拒绝错误目标</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch29-overview':[
    {label:'GOAI九个详细案例的具体约束与可点击问题入口',render:(_paused,select)=><ChapterGuide select={select}/>},
    {label:'原站独立Jev和Personal专题按前沿实践归入扩展的来源地图',render:(_paused,select)=><ExtensionGuide select={select}/>},
  ],
  'llm-ch29-goai-precision':[
    {label:'EnergyMesh确定性调度独立审计授权版本模拟回读与设备保护',render:()=> <EnergyMesh/>},
    {label:'FinFlux字段语义血缘漂移的证据评估签署三路径准入',render:()=> <FinFlux/>},
  ],
  'llm-ch29-goai-acceptance':[
    {label:'总工之眼跨专业同对象条件冲突独立证据与真人裁决',render:()=> <ChiefEngineer/>},
    {label:'店巡Agent先停售设备恢复和商品安全独立双路通过',render:()=> <StorePatrol/>},
  ],
  'llm-ch29-goai-controlled':[
    {label:'SceneGuard原件只读白名单检查点批准恢复复验回滚零发布',render:()=> <SceneGuard/>},
    {label:'RevGuard政策时点匹配十进制规则精算审批写账与反向冲销',render:()=> <RevGuard/>},
  ],
  'llm-ch29-goai-pipeline':[
    {label:'DataFlow先算子复用后生成共享可编辑状态与可复跑数据交付',render:()=> <DataFlow/>},
    {label:'赛题必选与独立验收精确授权确定性计算及其余作品证据边界',render:()=> <CommonPatterns/>},
  ],
  'llm-ch29-goai-operations':[
    {label:'CyberGuard七职能提案目标绑定审批独立复测与重新授权',render:()=> <CyberGuard/>},
    {label:'OpsKeeper工单提案目标指令四类标识匹配与独立业务恢复验证',render:()=> <OpsKeeper/>},
  ],
  ...foundationPages,
  ...practicePages,
  ...personalPages,
};
