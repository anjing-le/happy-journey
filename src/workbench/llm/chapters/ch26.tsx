import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const guide='https://aliyun.github.io/ai-agent-handbook/cases/';
const hub=guide+'chapter-26/';
const genui=hub+'genui.html';
const vibe=hub+'vibe-designing.html';
export const sourceUrls:string[]=[guide,hub,genui,vibe];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({
  title,anchor,lead,
  points:p.map(([label,text])=>({label,text})),
  takeaway,
});
export const lessons:Lesson[]=[
  {id:'ch26-overview',title:'本章导读',scene:'llm-ch26-overview',isOverview:true,sourceUrl:hub,steps:[
    st('能生成界面，为什么还需要设计工程？','界面分工','GenUI 承接运行交付，设计工程建设生成能力。',[['两个现场','研发态形成可复用能力，运行态组织具体交互'],['共同约束','业务事实、可信组件和服务端授权各守边界'],['体验责任','有上下文的生成与可检查的修订共同保证体验']],'生成完整不等于体验优秀，结构合法也不等于业务事实正确。'),
  ]},
  {id:'ch26-genui-assets',title:'26.1 生成界面约束',scene:'llm-ch26-genui-assets',sourceUrl:genui,steps:[
    st('文字、固定页面与 GenUI，各自承接哪类任务','设计资产','长尾任务需要富表达与操作，稳定流程不必每次生成。',[['自然语言','开放说明与解释，不为纯文本强套组件'],['固定页面','稳定高频流程与复杂事务走成熟控制台'],['GenUI','按本次业务结果动态组织证据、对比与操作']],'GenUI 补交付最后一公里，不替代所有页面与语言。'),
    st('Catalog、Template 与规则，把设计知识送入生成','三重边界','资产控制可用元素、常见结构与使用方式。',[['Catalog','本次可用组件及数据操作契约是硬边界'],['Template','按常见意图推荐信息组织与示例'],['规则','约束层级、组件选择、风险与操作确认']],'共享设计 Catalog 是跨协议资产，协议 catalog 由适配层生成。'),
    st('动态生成可以灵活，渲染实现必须可信','业务事实','白名单、Schema 和客户端组件构成三重约束。',[['可用范围','Catalog 限定组件和操作元素'],['结构校验','未知类型、字段错误和引用缺失先拦下'],['执行渲染','本地 Registry 映射受审组件，不执行任意生成代码']],'灵活性属于 Agent 组织内容，确定性由受控数据契约和客户端实施。'),
  ]},
  {id:'ch26-genui-runtime',title:'26.2 运行时数据闭环',scene:'llm-ch26-genui-runtime',sourceUrl:genui,steps:[
    st('界面合法，不代表“CPU 很高”这个结论真实','节点结构','业务结果是事实源，协议数据只是呈现方式。',[['事实来源','数值来自真实业务系统，结论关联证据'],['表达语义','Agent 选择指标、风险、对比和操作'],['视觉实现','布局、品牌、样式与组件交互由客户端实现']],'Schema 能证明结构符合契约，不能证明数值或因果结论成立。'),
    st('json-render Spec 用节点字典和引用组成界面','双向通道','root 指定入口，elements 按 ID 引用组织结构。',[['语义 Block','InsightBlock 组织结论、指标与证据'],['可复用节点','Grid、MetricCard 和图表映射已知组件'],['可回放','结构化协议产物可记录、比较和定位问题']],'界面绑定业务返回值；慢日志与资源同时波动仍需继续查因果。'),
    st('界面往下交付，操作往上回传，授权留服务端','设计体系','点击确认表达意图，不能直接授予执行权限。',[['通道 A','服务端生成数据，客户端校验与渲染'],['通道 B','Action Event 带必要状态回传'],['服务执行','重新鉴权、策略、执行与审计，再回流结果']],'两协议共享设计语义，不共享一份可直接互换的 JSON。'),
  ]},
  {id:'ch26-vibe-foundation',title:'26.3 设计能力工程化',scene:'llm-ch26-vibe-foundation',sourceUrl:vibe,steps:[
    st('意图能变代码之后，体验仍缺业务语境','声明契约','CloudAI Design 把能力分为工程、运行和反馈三层。',[['设计工程','把业务、组件、文化素材和验收转为可调用资产'],['动态交互','运行时按任务组织交互'],['演进反馈','评价、巡检与修订回流设计系统']],'先建设可加载的设计资产，再让运行时与评价机制使用同一套规则。'),
    st('设计声明回答“好是什么”，执行契约回答“怎么做”','精修回流','质量标准与生成过程分开表达，才能检查哪里偏离。',[['声明内容','产品结构、业务语义、风格、交互和约束'],['执行方法','把设计经验、流程与检查转为 Agent 能力'],['共同产物','Design Skill、组件规则与验收标准可复用']],'继续堆 Prompt 不是唯一途径；设计知识需要可发现、可执行和可验收。'),
    st('Agent 先给 Baseline，设计师精修后沉淀规则','创造能力扩散','精修不只改这张图，还要识别可复用的规则和组件。',[['初版生成','读取设计资产，在业务语境中产出基线'],['专业判断','复杂交互与高审美场景保留设计师精修'],['回流机制','新规则、组件与经验再进入共享系统']],'精修发现的共性问题要改到组件或规则，避免下一次重新提醒。'),
    st('设计作品开始变成工具、能力与可交互的体验','动态交互决策','AI Coding 让设计师把专业判断转成可运行作品。',[['个人','自制小工具发布 npm，两天 150 多次下载'],['团队','Vibe Designing Jam 出现 40 多个作品'],['教育','文化计算把傩文化、传统乐器转成交互体验']],'用实际作品检验想法，再把可复用专业能力沉淀成设计资产。'),
  ]},
  {id:'ch26-vibe-feedback',title:'26.4 意图交互与评价',scene:'llm-ch26-vibe-feedback',sourceUrl:vibe,steps:[
    st('训练机械臂：让用户在关键决策处确认与调整','质量品味','Agent 组织过程界面，帮助用户理解推荐后继续任务。',[['意图输入','用户表达训练机械臂模型的目标'],['方案生成','结合平台能力与上下文推荐算法、资源和参数'],['关键节点','临时界面承接确认、修改与继续推进']],'把预算、配置与风险交给用户确认，实际执行前服务端再校验权限。'),
    st('质量底线与 Taste 判断，评价内容并不相同','反馈改进','先保障语义可用与视觉一致，再讨论叙事和产品气质。',[['质量','语义、场景、合规、交互与视觉一致'],['Taste','文化、叙事、产品气质和细节的综合判断'],['可检机制','将可执行规则交评价器，主观判断需校准']],'把审美写成评分项不代表偏好已客观化，仍要复核是否符合语境。'),
    st('生成、巡检、修订与资产回流要有可追溯依据','路线验收','通过评价与体验巡检持续推进基线改进。',[['识别问题','输出具体偏离位置与规则依据'],['提出修订','区别一次性修正和可复用系统规则'],['验证回流','确认没有损害原有体验后再沉淀'],['结果边界','缺少统一量化提升指标时，采用需另做验证']],'修一张界面与修生成规则分别回归，避免新规则破坏已有任务。'),
  ]},
  {id:'ch26-validation',title:'26.5 选型、降级与核验',scene:'llm-ch26-validation',sourceUrl:genui,steps:[
    st('不同技术路径处于不同阶段，不能一概称已打通','流式降级','资产尽量稳定，协议波动通过适配层隔离。',[['json-render','实验报告生成、校验、渲染已闭环'],['A2UI','实验报告业务验证，设计资产适配进行中'],['OpenUI','处于规划路径，尚未正式接入']],'把协议变动隔在适配层，别让业务组件跟着每条协议一起改。'),
    st('流式节点边收边验，坏节点降级不拖死整屏','验收维度','消息与节点级校验支持增量更新和局部容错。',[['按粒度校验','未知组件、错误类型或引用缺失不直接渲染'],['容错处理','失败节点降级或跳过，不等待整屏齐备'],['性能约束','Spec 体积影响 Token 和首屏，增量更新需测量']],'首屏可见、结构有效与完整任务成功是不同验收层次。'),
    st('案例如何转为本团队可核验的交付','回到导读','按生成、交互、安全与接入四面验证，指标是建议。',[['生成体验','建议测结构有效率、业务完整度与组件选择'],['交互性能','建议测首屏、增量、多轮状态与 Token 成本'],['安全观测','验证事实来源、服务鉴权、降级与回放'],['兼容接入','核对资产覆盖、跨端复用和适配维护成本']],'稳定强事务流程优先固定控制台，长尾结果再考虑动态生成。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="说清目标后，还得能看懂证据、作出选择" sub="研发态沉淀设计能力，运行态交付过程界面；两者共用可检查的规则"/>
    <ArtifactWindow x={50} y={108} w={700} h={112} title="用户正面对的最后一公里" hue="peach">
      <SlotTape x={72} y={161} cells={[{text:'一段诊断回复',w:220},{text:'多组证据待比较',w:220,hue:'yellow'},{text:'操作风险待确认',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <Card x={50} y={253} w={330} h={59} title="文字和控制台，什么时候不够用？" sub="按任务选表达方式" hue="blue" onClick={()=>select?.('ch26-genui-assets')}/>
    <Card x={420} y={253} w={330} h={59} title="一张合法界面，能说明事实正确？" sub="事实、Spec 与服务端执行" hue="yellow" onClick={()=>select?.('ch26-genui-runtime')}/>
    <Card x={50} y={335} w={330} h={59} title="反复提醒，为什么还像默认模板？" sub="设计声明与执行契约" hue="lavender" onClick={()=>select?.('ch26-vibe-foundation')}/>
    <Card x={420} y={335} w={330} h={59} title="一次精修，怎样改变下一次生成？" sub="体验评价与规则回流" hue="sage" onClick={()=>select?.('ch26-vibe-feedback')}/>
    <Card x={200} y={420} w={400} h={53} title="流式坏节点会拖死整个页面吗？" sub="协议适配、局部降级与四面验收" hue="peach" onClick={()=>select?.('ch26-validation')}/>
  </>;
}
function Fit() {
  return <>
    <Heading title="三种表达，承接三种不同的工作" sub="看用户此刻要解释、填写固定流程，还是比较本次任务独有的结果"/>
    <ArtifactWindow x={48} y={120} w={220} h={311} title="对话 · 开放解释" hue="blue">
      <text x={70} y={185} fontSize={14}>为什么慢查询会拖慢接口？</text>
      <text x={70} y={234} fontSize={13}>先解释等待和资源占用，</text>
      <text x={70} y={261} fontSize={13}>再围绕疑问继续追问。</text>
      <SlotTape x={70} y={330} cells={[{text:'理解 → 追问',w:174,hue:'blue'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={290} y={120} w={220} h={311} title="控制台 · 固定事务" hue="yellow">
      <SlotTape x={312} y={180} cells={[{text:'地域',w:77},{text:'实例配置',w:97,hue:'yellow'}]}/>
      <SlotTape x={312} y={253} cells={[{text:'规格',w:77},{text:'校验规则',w:97,hue:'yellow'}]}/>
      <text x={312} y={364} fontSize={13}>稳定字段和状态提前设计</text>
    </ArtifactWindow>
    <ArtifactWindow x={532} y={120} w={220} h={311} title="GenUI · 长尾结果" hue="sage">
      <SlotTape x={554} y={180} cells={[{text:'结论',w:87,hue:'sage'},{text:'证据',w:87,hue:'blue'}]}/>
      <SlotTape x={554} y={253} cells={[{text:'方案 A',w:87},{text:'方案 B',w:87,hue:'yellow'}]}/>
      <text x={554} y={364} fontSize={13}>围绕当前结果组织下一步</text>
    </ArtifactWindow>
    <Caption y={475}>固定强事务不重新生成；开放说明不强套组件；长尾结果需要富表达</Caption>
  </>;
}
function Assets() {
  return <>
    <Heading title="生成前，先给模型一套可用的设计词汇" sub="组件清单限制输出空间；意图模板与使用规则决定如何组合"/>
    <ArtifactWindow x={48} y={117} w={340} h={214} title="跨协议共享资产" hue="lavender">
      <SlotTape x={68} y={167} cellH={36} cells={[{text:'Catalog',w:100,hue:'blue'},{text:'MetricCard / Chart / Action',w:198}]}/>
      <SlotTape x={68} y={220} cellH={36} cells={[{text:'Template',w:100,hue:'yellow'},{text:'诊断：结论 → 证据 → 建议',w:198}]}/>
      <SlotTape x={68} y={273} cellH={36} cells={[{text:'使用规则',w:100,hue:'sage'},{text:'高风险操作前显示影响',w:198}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={467} y={117} w={285} h={214} title="目标协议适配" hue="blue">
      <SlotTape x={487} y={172} cells={[{text:'json-render Spec',w:245,hue:'blue'}]}/>
      <SlotTape x={487} y={253} cells={[{text:'A2UI 消息 / catalog',w:245,hue:'sage'}]}/>
    </ArtifactWindow>
    <Arrow points={[[392,225],[467,225]]}/>
    <ArtifactWindow x={100} y={380} w={600} h={84} title="按本次任务增量加载" hue="yellow">
      <text x={400} y={437} textAnchor="middle" fontSize={14}>只带诊断所需 Block，避免整套组件库挤占生成上下文</text>
    </ArtifactWindow>
  </>;
}
function Constraint() {
  return <>
    <Heading title="模型提出结构，可信客户端保留实现权" sub="从开放代码生成，收束为可检查的数据与受审组件"/>
    <ArtifactWindow x={48} y={115} w={305} h={210} title="模型输出 · 结构化节点" hue="yellow">
      <text x={70} y={176} fontSize={14}>type: MetricCard</text>
      <text x={70} y={208} fontSize={14}>props: {'{ title: "68%" }'}</text>
      <text x={70} y={250} fontSize={14}>type: UnknownScript</text>
      <VerdictBadge x={70} y={275} ok={false} text="未知类型先拦截"/>
    </ArtifactWindow>
    <Arrow points={[[353,188],[445,188]]}/>
    <ArtifactWindow x={445} y={115} w={307} h={210} title="客户端 · 受审实现" hue="sage">
      <SlotTape x={467} y={172} cells={[{text:'Schema',w:94,hue:'yellow'},{text:'类型 / 字段 / 引用',w:169}]}/>
      <SlotTape x={467} y={250} cells={[{text:'Registry',w:94,hue:'sage'},{text:'本地 CloudAI 组件',w:169}]}/>
    </ArtifactWindow>
    <DiagramZone x={48} y={380} w={704} h={80} title="三重确定性" hue="paper">
      <text x={400} y={429} textAnchor="middle" fontSize={14}>Catalog 限定元素 → Schema 检查结构 → 客户端组件完成渲染</text>
    </DiagramZone>
  </>;
}
function Fact() {
  return <>
    <Heading title="同一份业务返回，可以换布局，不能换事实" sub="业务数据进入协议时保留绑定关系；Schema 检查不了因果推断"/>
    <ArtifactWindow x={48} y={119} w={290} h={268} title="业务结果 · 指标来源" hue="blue">
      <SlotTape x={68} y={172} cells={[{text:'CPU',w:115},{text:'68%',w:131,hue:'blue'}]}/>
      <SlotTape x={68} y={246} cells={[{text:'内存',w:115},{text:'61%',w:131,hue:'blue'}]}/>
      <text x={68} y={344} fontSize={13}>保留查询范围与证据引用</text>
    </ArtifactWindow>
    <Arrow points={[[338,215],[430,215]]}/>
    <ArtifactWindow x={430} y={119} w={322} h={268} title="呈现节点 · 不发明数据" hue="sage">
      <SlotTape x={452} y={172} cells={[{text:'MetricCard',w:140,hue:'sage'},{text:'68%',w:138}]}/>
      <SlotTape x={452} y={246} cells={[{text:'MetricCard',w:140,hue:'sage'},{text:'61%',w:138}]}/>
      <text x={452} y={344} fontSize={13}>卡片与图表引用相同事实源</text>
    </ArtifactWindow>
    <VerdictBadge x={114} y={431} ok={false} text="CPU 与慢日志同时波动，就直接宣称因果"/>
  </>;
}
function SpecTree() {
  return <>
    <Heading title="一屏界面，其实是一份按 ID 连接的节点字典" sub="root 只指入口；节点定义集中在 elements，客户端解析类型与引用"/>
    <ArtifactWindow x={48} y={110} w={320} h={356} title="Spec · 扁平字典" hue="lavender">
      <text x={70} y={166} fontSize={14}>root: "insight"</text>
      <text x={70} y={208} fontSize={13}>insight: InsightBlock</text>
      <text x={70} y={236} fontSize={13}>children: [metrics, evidence]</text>
      <text x={70} y={282} fontSize={13}>metrics: Grid · columns: 4</text>
      <text x={70} y={310} fontSize={13}>children: [cpu, memory, …]</text>
      <text x={70} y={356} fontSize={13}>evidence: ChartGroup</text>
      <text x={70} y={384} fontSize={13}>children: [health-chart]</text>
      <text x={70} y={433} fontSize={13}>cpu: MetricCard · title: 68%</text>
    </ArtifactWindow>
    <ArtifactWindow x={427} y={110} w={325} h={356} title="解析后的组件树" hue="sage">
      <Card x={455} y={161} w={268} h={48} title="InsightBlock" hue="sage"/>
      <Arrow points={[[510,213],[510,251]]}/>
      <Arrow points={[[670,213],[670,251]]}/>
      <Card x={448} y={255} w={130} h={50} title="Grid" hue="yellow"/>
      <Card x={606} y={255} w={130} h={50} title="ChartGroup" hue="blue"/>
      <Arrow points={[[510,309],[510,354]]}/>
      <Arrow points={[[670,309],[670,354]]}/>
      <SlotTape x={448} y={360} cells={[{text:'68%',w:63,hue:'yellow'},{text:'61%',w:63,hue:'yellow'}]}/>
      <Card x={606} y={355} w={130} h={53} title="ComboChart" hue="blue"/>
      <text x={589} y={444} textAnchor="middle" fontSize={12}>缺失引用可在渲染前定位</text>
    </ArtifactWindow>
    <Arrow points={[[368,286],[427,286]]}/>
  </>;
}
function Channels() {
  return <>
    <Heading title="下行交付界面，上行回传意图，执行回到服务端" sub="每次操作重新经过身份、权限和审计；渲染成功不是授权凭据"/>
    <ArtifactWindow x={48} y={115} w={285} h={315} title="Agent Server" hue="blue">
      <SlotTape x={69} y={172} cells={[{text:'真实结果 + 设计资产',w:242,hue:'blue'}]}/>
      <text x={190} y={252} textAnchor="middle" fontSize={13}>生成 Spec / 增量消息</text>
      <SlotTape x={69} y={339} cells={[{text:'鉴权 → 执行 → 审计',w:242,hue:'peach'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={467} y={115} w={285} h={315} title="Client / Renderer" hue="sage">
      <SlotTape x={488} y={172} cells={[{text:'校验 → 解析 → 可信组件',w:242,hue:'sage'}]}/>
      <text x={610} y={252} textAnchor="middle" fontSize={13}>用户比较证据，填写与确认</text>
      <SlotTape x={488} y={339} cells={[{text:'Action Event + 必要状态',w:242,hue:'yellow'}]}/>
    </ArtifactWindow>
    <Arrow points={[[333,238],[467,238]]} label="界面数据"/>
    <Arrow points={[[467,365],[333,365]]} label="交互事件"/>
    <Arrow points={[[610,274],[610,339]]}/>
    <Caption y={474}>执行结果变化后，再下发更新；网络传输由协议和业务宿主承接</Caption>
  </>;
}
function Foundation() {
  return <>
    <Heading title="不让每次生成，都从通用默认审美重新开始" sub="CloudAI Design 把设计师的专业积累变成三个互相支撑的工作现场"/>
    <ArtifactWindow x={48} y={116} w={704} h={100} title="研发态 · Design Foundation" hue="blue">
      <SlotTape x={70} y={167} cells={[{text:'业务 / 文化语境',w:220,hue:'blue'},{text:'组件 / 交互规范',w:220},{text:'方法 / 验收标准',w:216,hue:'yellow'}]}/>
    </ArtifactWindow>
    <Arrow points={[[400,220],[400,268]]}/>
    <ArtifactWindow x={48} y={268} w={704} h={80} title="运行态 · Generative Runtime" hue="sage">
      <text x={400} y={323} textAnchor="middle" fontSize={14}>本次意图 + 当前数据 → 为此刻决策组织过程界面</text>
    </ArtifactWindow>
    <Arrow points={[[400,352],[400,397]]}/>
    <ArtifactWindow x={48} y={397} w={704} h={76} title="反馈态 · Evolution Loop" hue="lavender">
      <text x={400} y={451} textAnchor="middle" fontSize={14}>体验巡检找到偏差，修订组件与规则，再用于下一次任务</text>
    </ArtifactWindow>
  </>;
}
function Contracts() {
  return <>
    <Heading title="把“好是什么”和“怎样做出来”分开写清" sub="同一条设计经验，需要既能验收产物，也能指导生成过程"/>
    <ArtifactWindow x={48} y={115} w={332} h={306} title="设计声明 · 检查产物" hue="blue">
      <SlotTape x={69} y={171} cells={[{text:'业务语义 / 产品结构',w:288,hue:'blue'}]}/>
      <SlotTape x={69} y={247} cells={[{text:'风格 / 交互 / 组件约束',w:288,hue:'yellow'}]}/>
      <SlotTape x={69} y={323} cells={[{text:'可用性与体验底线',w:288,hue:'sage'}]}/>
      <text x={214} y={398} textAnchor="middle" fontSize={13}>用于判断生成结果偏在哪里</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={115} w={332} h={306} title="执行契约 · 检查过程" hue="lavender">
      <StepBadge x={449} y={189} num={1}/>
      <text x={473} y={194} fontSize={14}>按任务加载资料与组件</text>
      <StepBadge x={449} y={265} num={2}/>
      <text x={473} y={270} fontSize={14}>按流程生成并检查</text>
      <StepBadge x={449} y={341} num={3}/>
      <text x={473} y={346} fontSize={14}>依据偏差修订与复测</text>
      <text x={586} y={398} textAnchor="middle" fontSize={13}>用于定位是哪道工序走偏</text>
    </ArtifactWindow>
    <Caption y={473}>作品也可以是一套 Design Skill、一组组件规则与持续巡检的评价器</Caption>
  </>;
}
function Refine() {
  return <>
    <Heading title="精修一次作品，也修正下一次生成的依据" sub="复杂交互与审美判断由设计师把关；共性问题回到系统资产"/>
    <ArtifactWindow x={48} y={116} w={305} h={220} title="Baseline → 专业精修" hue="yellow">
      <SlotTape x={69} y={170} cells={[{text:'业务含义',w:130},{text:'组件层级',w:130,hue:'yellow'}]}/>
      <SlotTape x={69} y={252} cells={[{text:'Figma MCP / 设计师判断',w:260,hue:'sage'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={447} y={116} w={305} h={220} title="修订分成两种产物" hue="lavender">
      <SlotTape x={469} y={170} cells={[{text:'本次界面修正',w:260,hue:'yellow'}]}/>
      <SlotTape x={469} y={252} cells={[{text:'规则 / 组件 / 新经验',w:260,hue:'lavender'}]}/>
    </ArtifactWindow>
    <Arrow points={[[353,225],[447,225]]}/>
    <ArtifactWindow x={135} y={389} w={530} h={79} title="下一轮生成" hue="sage">
      <text x={400} y={443} textAnchor="middle" fontSize={14}>加载新资产，检查同类问题减少，也检查旧体验没有退化</text>
    </ArtifactWindow>
    <Arrow points={[[600,340],[600,389]]}/>
  </>;
}
function Creation() {
  return <>
    <Heading title="作品从静态交稿，延伸到工具、体验与可调用能力" sub="个人、团队与教育三个现场，都把专业判断推进到可运行的结果"/>
    <ArtifactWindow x={48} y={116} w={220} h={300} title="设计师创造工具" hue="blue">
      <SlotTape x={70} y={174} cells={[{text:'自制工具 → npm',w:174,hue:'blue'}]}/>
      <text x={158} y={274} textAnchor="middle" fontSize={22}>150+ 次下载</text>
      <text x={158} y={319} textAnchor="middle" fontSize={13}>发布后的两天</text>
      <text x={158} y={382} textAnchor="middle" fontSize={13}>从使用工具到自己解决问题</text>
    </ArtifactWindow>
    <ArtifactWindow x={290} y={116} w={220} h={300} title="设计团队改变流程" hue="yellow">
      <SlotTape x={312} y={174} cells={[{text:'Vibe Designing Jam',w:174,hue:'yellow'}]}/>
      <text x={400} y={274} textAnchor="middle" fontSize={22}>40+ 个作品</text>
      <text x={400} y={319} textAnchor="middle" fontSize={13}>产品 / 传播 / 体验度量</text>
      <text x={400} y={382} textAnchor="middle" fontSize={13}>用真实产物探索新工作方式</text>
    </ArtifactWindow>
    <ArtifactWindow x={532} y={116} w={220} h={300} title="文化计算课堂" hue="lavender">
      <SlotTape x={554} y={174} cells={[{text:'傩文化 / 传统乐器',w:174,hue:'lavender'}]}/>
      <text x={642} y={274} textAnchor="middle" fontSize={16}>图文 → 互动作品</text>
      <text x={642} y={319} textAnchor="middle" fontSize={13}>研究 / 视觉 / 交互连接</text>
      <text x={642} y={382} textAnchor="middle" fontSize={13}>表达文化语境，而不只换风格</text>
    </ArtifactWindow>
    <Caption y={474}>能力系统的价值，最后仍要回到具体的人能否使用、理解与继续创造</Caption>
  </>;
}
function Robot() {
  return <>
    <Heading title="机械臂训练任务：临时界面围绕决策点形成" sub="不先要求用户理解整套平台菜单，而是帮助他比较方案、调整资源再继续"/>
    <ArtifactWindow x={48} y={112} w={704} h={79} title="用户目标" hue="lavender">
      <text x={400} y={166} textAnchor="middle" fontSize={18}>我想训练一个机械臂模型</text></ArtifactWindow>
    <Arrow points={[[400,195],[400,239]]}/>
    <ArtifactWindow x={48} y={239} w={704} h={224} title="任务过程中生成的决策界面" hue="sage">
      <StepBadge x={82} y={299} num={1}/>
      <SlotTape x={108} y={279} cellH={37} cells={[{text:'算法与训练方案',w:180,hue:'blue'},{text:'结合平台能力与最佳实践',w:438}]}/>
      <StepBadge x={82} y={363} num={2}/>
      <SlotTape x={108} y={343} cellH={37} cells={[{text:'资源与参数',w:180,hue:'yellow'},{text:'用户确认预算与配置',w:438}]}/>
      <StepBadge x={82} y={427} num={3}/>
      <SlotTape x={108} y={407} cellH={37} cells={[{text:'继续执行',w:180,hue:'sage'},{text:'服务端校验后推进任务',w:438}]}/>
    </ArtifactWindow>
  </>;
}
function Taste() {
  return <>
    <Heading title="完整可用是底线，合不合语境还需要专业判断" sub="质量与 Taste 一起牵引体验，不能把主观偏好藏进一个不解释的总分"/>
    <ArtifactWindow x={48} y={116} w={332} h={309} title="质量 · 可检查的约束" hue="blue">
      <SlotTape x={70} y={171} cells={[{text:'语义准确 / 场景合理',w:286,hue:'blue'}]}/>
      <SlotTape x={70} y={247} cells={[{text:'业务合规 / 交互可用',w:286,hue:'sage'}]}/>
      <SlotTape x={70} y={323} cells={[{text:'视觉一致 / 规则可执行',w:286,hue:'yellow'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={116} w={332} h={309} title="Taste · 有理由的选择" hue="lavender">
      <SlotTape x={442} y={171} cells={[{text:'文化与叙事',w:286,hue:'lavender'}]}/>
      <SlotTape x={442} y={247} cells={[{text:'产品气质与交互细节',w:286,hue:'yellow'}]}/>
      <text x={586} y={343} textAnchor="middle" fontSize={14}>为什么这样表达更贴合这类用户？</text>
      <text x={586} y={383} textAnchor="middle" fontSize={13}>保留理由与人工校准</text>
    </ArtifactWindow>
    <Caption y={474}>评价器承接可执行规则，具体审美判断仍需解释适用语境</Caption>
  </>;
}
function Evolution() {
  return <>
    <Heading title="把一次反复提醒，改造成可复用的检查规则" sub="先确定问题属于单次内容、组件还是生成规则，再决定修改落点"/>
    <ArtifactWindow x={48} y={119} w={305} h={251} title="体验巡检记录" hue="peach">
      <SlotTape x={69} y={172} cells={[{text:'语义 / 可用性 / 视觉 / 细节',w:261,hue:'peach'}]}/>
      <text x={69} y={259} fontSize={14}>偏离位置 + 依据 + 影响</text>
      <text x={69} y={312} fontSize={14}>本次改好，还要定位共性</text>
    </ArtifactWindow>
    <Arrow points={[[353,240],[447,240]]}/>
    <ArtifactWindow x={447} y={119} w={305} h={251} title="修订与回归" hue="sage">
      <SlotTape x={469} y={172} cells={[{text:'局部内容',w:126,hue:'yellow'},{text:'系统资产',w:135,hue:'lavender'}]}/>
      <text x={469} y={259} fontSize={14}>当前任务重新验收</text>
      <text x={469} y={312} fontSize={14}>其他任务检查是否退化</text>
    </ArtifactWindow>
    <Arrow points={[[600,374],[600,437],[200,437],[200,374]]} label="下一轮采用" dashed/>
  </>;
}
function Routes() {
  return <>
    <Heading title="共用设计语义，协议实现分别适配" sub="路线的接入状态不同，把变化隔在适配层，不让它扩散到业务资产"/>
    <ArtifactWindow x={48} y={115} w={704} h={103} title="稳定的设计资产" hue="lavender">
      <SlotTape x={70} y={166} cells={[{text:'Component / Block',w:220,hue:'blue'},{text:'Catalog / Template',w:220,hue:'yellow'},{text:'使用规则',w:216,hue:'sage'}]}/>
    </ArtifactWindow>
    <Arrow points={[[160,222],[160,280]]}/>
      <Arrow points={[[400,222],[400,280]]}/>
      <Arrow points={[[640,222],[640,280]]}/>
    <ArtifactWindow x={48} y={280} w={220} h={173} title="json-render" hue="sage">
      <text x={158} y={338} textAnchor="middle" fontSize={14}>UI Spec + Renderer</text>
      <text x={158} y={385} textAnchor="middle" fontSize={13}>生成、校验、渲染已打通</text>
      <text x={158} y={424} textAnchor="middle" fontSize={13}>继续拓展业务验证</text></ArtifactWindow>
    <ArtifactWindow x={290} y={280} w={220} h={173} title="A2UI" hue="yellow">
      <text x={400} y={338} textAnchor="middle" fontSize={14}>流式协议消息</text>
      <text x={400} y={385} textAnchor="middle" fontSize={13}>已有业务场景验证</text>
      <text x={400} y={424} textAnchor="middle" fontSize={13}>设计资产适配进行中</text></ArtifactWindow>
    <ArtifactWindow x={532} y={280} w={220} h={173} title="OpenUI" hue="muted">
      <text x={642} y={338} textAnchor="middle" fontSize={14}>面向模型的行式 DSL</text>
      <text x={642} y={385} textAnchor="middle" fontSize={13}>纳入规划，尚未接入</text>
      <text x={642} y={424} textAnchor="middle" fontSize={13}>先做验证与资产映射</text></ArtifactWindow>
  </>;
}
function Streaming() {
  return <>
    <Heading title="一条坏节点，就在它自己的边界降级" sub="每条增量消息到达先校验，不把整屏完整性当作首屏出现的前提"/>
    <ArtifactWindow x={48} y={116} w={704} h={113} title="增量到达顺序" hue="blue">
      <SlotTape x={70} y={172} cells={[{text:'① Insight',w:164,hue:'sage'},{text:'② CPU 卡',w:164,hue:'sage'},{text:'③ 未知类型',w:164,hue:'peach'},{text:'④ 证据图',w:164,hue:'sage'}]}/>
    </ArtifactWindow>
    <Arrow points={[[235,233],[235,283]]}/>
      <Arrow points={[[565,233],[565,283]]}/>
    <ArtifactWindow x={48} y={283} w={332} h={178} title="已通过节点继续显示" hue="sage">
      <SlotTape x={70} y={337} cells={[{text:'结论',w:143,hue:'sage'},{text:'CPU 卡',w:143,hue:'yellow'}]}/>
      <text x={214} y={419} textAnchor="middle" fontSize={13}>证据节点随后增量更新</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={283} w={332} h={178} title="失败节点留下原因" hue="peach">
      <VerdictBadge x={446} y={337} ok={false} text="未知类型不进入渲染"/>
      <text x={586} y={419} textAnchor="middle" fontSize={13}>局部降级或跳过，保留可追踪位置</text>
    </ArtifactWindow>
  </>;
}
function Verify() {
  return <>
    <Heading title="验收从“看着不错”，落到四份可检查的记录" sub="结构、交互、安全和接入都要对具体任务负责"/>
    <ArtifactWindow x={48} y={113} w={332} h={150} title="生成与体验" hue="blue">
      <SlotTape x={69} y={166} cells={[{text:'结构有效',w:143,hue:'sage'},{text:'业务完整',w:143,hue:'yellow'}]}/>
      <text x={214} y={240} textAnchor="middle" fontSize={13}>组件选择是否帮助用户完成任务</text></ArtifactWindow>
    <ArtifactWindow x={420} y={113} w={332} h={150} title="交互与性能" hue="yellow">
      <SlotTape x={442} y={166} cells={[{text:'首屏 / Token',w:143,hue:'yellow'},{text:'增量 / 多轮',w:143,hue:'blue'}]}/>
      <text x={586} y={240} textAnchor="middle" fontSize={13}>Spec 体积与状态续接一起测</text></ArtifactWindow>
    <ArtifactWindow x={48} y={309} w={332} h={150} title="安全与可观测" hue="peach">
      <SlotTape x={69} y={362} cells={[{text:'事实来源',w:143,hue:'blue'},{text:'服务授权',w:143,hue:'peach'}]}/>
      <text x={214} y={436} textAnchor="middle" fontSize={13}>坏节点降级能定位、可回放</text></ArtifactWindow>
    <ArtifactWindow x={420} y={309} w={332} h={150} title="兼容与接入" hue="sage">
      <SlotTape x={442} y={362} cells={[{text:'资产覆盖',w:143,hue:'sage'},{text:'适配成本',w:143,hue:'lavender'}]}/>
      <text x={586} y={436} textAnchor="middle" fontSize={13}>跨端复用与业务接入分别核对</text></ArtifactWindow>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch26-overview':[{label:'设计能力与结果交付问题入口',canvas:'2d',render:(_,select)=><Index select={select}/>}],
  'llm-ch26-genui-assets':[
    {label:'对话固定表单与长尾结果具象对照',canvas:'2d',render:()=> <Fit/>},
    {label:'共享 Catalog 模板规则与协议适配',canvas:'2d',render:()=> <Assets/>},
    {label:'节点白名单结构校验与可信实现',canvas:'2d',render:()=> <Constraint/>},
  ],
  'llm-ch26-genui-runtime':[
    {label:'指标事实绑定到不同呈现节点',canvas:'2d',render:()=> <Fact/>},
    {label:'扁平节点字典解析为组件树',canvas:'2d',render:()=> <SpecTree/>},
    {label:'界面下行与操作上行双通道',canvas:'2d',render:()=> <Channels/>},
  ],
  'llm-ch26-vibe-foundation':[
    {label:'研发运行反馈三个设计现场',canvas:'2d',render:()=> <Foundation/>},
    {label:'设计声明与执行契约检查对象',canvas:'2d',render:()=> <Contracts/>},
    {label:'精修分为本次内容与可复用规则',canvas:'2d',render:()=> <Refine/>},
    {label:'个人团队教育三种可运行设计作品',canvas:'2d',render:()=> <Creation/>},
  ],
  'llm-ch26-vibe-feedback':[
    {label:'机械臂模型训练过程决策界面',canvas:'2d',render:()=> <Robot/>},
    {label:'质量检查槽位与有理由的品味判断',canvas:'2d',render:()=> <Taste/>},
    {label:'体验偏差修订与跨任务回归',canvas:'2d',render:()=> <Evolution/>},
  ],
  'llm-ch26-validation':[
    {label:'三种协议路线的独立适配与阶段',canvas:'2d',render:()=> <Routes/>},
    {label:'流式节点校验与局部降级',canvas:'2d',render:()=> <Streaming/>},
    {label:'四面验收记录与具体检查对象',canvas:'2d',render:()=> <Verify/>},
  ],
};
for(const group of Object.values(pages))for(const page of group){
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch26"><style>{`.golden-ch26 path[marker-end]{filter:none}.golden-ch26 text[font-size="10.5"],.golden-ch26 text[font-size="10.8"],.golden-ch26 text[font-size="11"],.golden-ch26 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
