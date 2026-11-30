import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const guide='https://aliyun.github.io/ai-agent-handbook/cases/';
const hub=guide+'chapter-26/';
const genui=hub+'genui.html';
const vibe=hub+'vibe-designing.html';
export const sourceUrls:string[]=[guide,hub,genui,vibe];
const st=(title:string,anchor:string,lead:string,p:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:p.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch26-overview',title:'本章导读',scene:'llm-ch26-overview',isOverview:true,sourceUrl:hub,steps:[
    st('能生成界面，为什么还需要设计工程？','界面分工','GenUI承接运行交付，设计工程建设生成能力。',[['两个现场','研发态形成可复用能力，运行态组织具体交互'],['共同约束','业务事实、可信组件和服务端授权各守边界'],['证据范围','案例报告机制与进展，没有统一量化收益基线']],'生成完整不等于体验优秀，结构合法也不等于业务事实正确。'),
  ]},
  {id:'ch26-genui-assets',title:'26.1 生成界面约束',scene:'llm-ch26-genui-assets',sourceUrl:genui,steps:[
    st('文字、固定页面与GenUI，各自承接哪类任务','设计资产','长尾任务需要富表达与操作，稳定流程不必每次生成。',[['自然语言','开放说明与解释，不为纯文本强套组件'],['固定页面','稳定高频流程与复杂事务走成熟控制台'],['GenUI','按本次业务结果动态组织证据、对比与操作']],'GenUI补交付最后一公里，不替代所有页面与语言。'),
    st('Catalog、Template与规则，把设计知识送入生成','三重边界','资产控制可用元素、常见结构与使用方式。',[['Catalog','本次可用组件及数据操作契约是硬边界'],['Template','按常见意图推荐信息组织与示例'],['规则','约束层级、组件选择、风险与操作确认']],'共享设计Catalog是跨协议资产，协议catalog由适配层生成。'),
    st('动态生成可以灵活，渲染实现必须可信','业务事实','白名单、Schema和客户端组件构成三重约束。',[['可用范围','Catalog限定组件和操作元素'],['结构校验','未知类型、字段错误和引用缺失先拦下'],['执行渲染','本地Registry映射受审组件，不执行任意生成代码']],'灵活性属于Agent组织内容，确定性由受控数据契约和客户端实施。'),
  ]},
  {id:'ch26-genui-runtime',title:'26.2 运行时数据闭环',scene:'llm-ch26-genui-runtime',sourceUrl:genui,steps:[
    st('界面合法，不代表“CPU很高”这个结论真实','节点结构','业务结果是事实源，协议数据只是呈现方式。',[['事实来源','数值来自真实业务系统，结论关联证据'],['表达语义','Agent选择指标、风险、对比和操作'],['视觉实现','布局、品牌、样式与组件交互由客户端实现']],'Schema能证明结构符合契约，不能证明数值或因果结论成立。'),
    st('json-render Spec用节点字典和引用组成界面','双向通道','root指定入口，elements按ID引用组织结构。',[['语义Block','InsightBlock组织结论、指标与证据'],['可复用节点','Grid、MetricCard和图表映射已知组件'],['可回放','结构化协议产物可记录、比较和定位问题']],'原文慢日志图中的数值是示例数据，不应当成真实运行诊断。'),
    st('界面往下交付，操作往上回传，授权留服务端','设计体系','点击确认表达意图，不能直接授予执行权限。',[['通道A','服务端生成数据，客户端校验与渲染'],['通道B','Action Event带必要状态回传'],['服务执行','重新鉴权、策略、执行与审计，再回流结果']],'两协议共享设计语义，不共享一份可直接互换的JSON。'),
  ]},
  {id:'ch26-vibe-foundation',title:'26.3 设计能力工程化',scene:'llm-ch26-vibe-foundation',sourceUrl:vibe,steps:[
    st('意图能变代码之后，体验仍缺业务语境','声明契约','CloudAI Design把能力分为工程、运行和反馈三层。',[['设计工程','把业务、组件、文化素材和验收转为可调用资产'],['动态交互','运行时按任务组织交互'],['演进反馈','评价、巡检与修订回流设计系统']],'原文关于设计范式的判断是实践主张，不代表所有团队已有相同能力。'),
    st('设计声明回答“好是什么”，执行契约回答“怎么做”','精修回流','质量标准与生成过程分开表达，才能检查哪里偏离。',[['声明内容','产品结构、业务语义、风格、交互和约束'],['执行方法','把设计经验、流程与检查转为Agent能力'],['共同产物','Design Skill、组件规则与验收标准可复用']],'继续堆Prompt不是唯一途径；设计知识需要可发现、可执行和可验收。'),
    st('Agent先给Baseline，设计师精修后沉淀规则','动态交互','精修不只改这张图，还要识别可复用的规则和组件。',[['初版生成','读取设计资产，在业务语境中产出基线'],['专业判断','复杂交互与高审美场景保留设计师精修'],['回流机制','新规则、组件与经验再进入共享系统']],'Figma MCP在原文是可用精修手段，不证明自动实现所有质量闭环。'),
  ]},
  {id:'ch26-vibe-feedback',title:'26.4 意图交互与评价',scene:'llm-ch26-vibe-feedback',sourceUrl:vibe,steps:[
    st('训练机械臂：让用户在关键决策处确认与调整','质量品味','Agent组织过程界面，帮助用户理解推荐后继续任务。',[['意图输入','用户表达训练机械臂模型的目标'],['方案生成','结合平台能力与上下文推荐算法、资源和参数'],['关键节点','临时界面承接确认、修改与继续推进']],'这是一种体验组织示例，资源实际执行仍需业务与授权系统。'),
    st('质量底线与Taste判断，评价内容并不相同','反馈改进','先保障语义可用与视觉一致，再讨论叙事和产品气质。',[['质量','语义、场景、合规、交互与视觉一致'],['Taste','文化、叙事、产品气质和细节的综合判断'],['可检机制','将可执行规则交评价器，主观判断需校准']],'把审美写成评分项不代表偏好已客观化，仍要复核是否符合语境。'),
    st('生成、巡检、修订与资产回流要有可追溯依据','路线验收','原文提出由评价与体验巡检推进Baseline改进。',[['识别问题','输出具体偏离位置与规则依据'],['提出修订','区别一次性修正和可复用系统规则'],['验证回流','确认没有损害原有体验后再沉淀'],['结果边界','原文未给统一提升指标，采用需另做验证']],'建议记录候选、修改、评价与人工判断，避免把愿景描述当已实现效果。'),
  ]},
  {id:'ch26-validation',title:'26.5 选型、降级与核验',scene:'llm-ch26-validation',sourceUrl:genui,steps:[
    st('不同技术路径处于不同阶段，不能一概称已打通','流式降级','资产尽量稳定，协议波动通过适配层隔离。',[['json-render','原文报告生成、校验、渲染已闭环'],['A2UI','原文报告业务验证，设计资产适配进行中'],['OpenUI','原文列为规划路径，尚未接入']],'这些是文章记录的阶段，正式采用仍核对当前版本和支持范围。'),
    st('流式节点边收边验，坏节点降级不拖死整屏','验收维度','消息与节点级校验支持增量更新和局部容错。',[['按粒度校验','未知组件、错误类型或引用缺失不直接渲染'],['容错处理','失败节点降级或跳过，不等待整屏齐备'],['性能约束','Spec体积影响Token和首屏，增量更新需测量']],'首屏可见、结构有效与完整任务成功是不同验收层次。'),
    st('案例如何转为本团队可核验的交付','回到导读','按生成、交互、安全与接入四面验证，指标是建议。',[['生成体验','建议测结构有效率、业务完整度与组件选择'],['交互性能','建议测首屏、增量、多轮状态与Token成本'],['安全观测','验证事实来源、服务鉴权、降级与回放'],['兼容接入','核对资产覆盖、跨端复用和适配维护成本']],'案例没有证明任意任务都更快更好，稳定强事务场景仍优先成熟控制台。'),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[['genui-assets','长尾任务为何总缺一张合用的页面？','GenUI的组件、结构和规则'],['genui-runtime','界面确认，能直接替代授权吗？','事实、协议与服务端执行'],['vibe-foundation','反复纠正，为何仍像默认模板？','把设计知识变成工程资产'],['vibe-feedback','Baseline之后怎样变好？','意图交互、评价和品味判断'],['validation','好看的样图能证明上线质量吗？','技术阶段、容错和验收边界']];
  return <>
    <Heading
      title="把意图变成界面，还要把界面变成可用体验" sub="两项阿里云设计实践：Vibe Designing建设能力系统，GenUI承担运行时交付"/>
    <Card x={55} y={110} w={300} h={65} title="研发态：设计声明与执行契约" sub="业务、组件、风格、流程和验收资产化" hue="blue"/>
    <Arrow
      points={[[355,142],[445,142]]}/>
    <Card x={445} y={110} w={300} h={65} title="运行态：依据真实结果组织界面" sub="内容、证据、选择与确认继续驱动任务" hue="sage"/>
    {q.map(([id,t,sub],i)=><Card key={id} x={i<3?45+i*250:170+(i-3)*250} y={i<3?230:350} w={210} h={80} title={t} sub={sub} hue="yellow" active onClick={()=>select?.('ch26-'+id)}/>)}
    <SourceLink
      x={400} y={475} url={hub}>两案例分别阅读，不把设计愿景等同于量化落地结果</SourceLink>
  </>;
}

function Fit() {
  return <>
    <Heading
      title="不是所有任务都需要生成一张页面" sub="GenUI案例的真实痛点：纯文本难对比证据，固定页面难覆盖运行时长尾结果"/>
    {[
      {x:45,t:'自然语言',a:'解释开放问题',b:'阅读、追问与理解',c:'不为文字强套组件',h:'blue' as const},
      {x:295,t:'固定页面 / 控制台',a:'稳定高频与强事务',b:'字段多、流程强约束',c:'提前设计并充分验证',h:'yellow' as const},
      {x:545,t:'GenUI',a:'结果结构不可穷举',b:'证据对比与就地继续',c:'受约束地动态组织',h:'sage' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={130} w={210} h={275} title={p.t} hue={p.h}>
      <Caption x={p.x+105} y={195}>{p.a}</Caption>
      <Caption x={p.x+105} y={280}>{p.b}</Caption>
      <Caption x={p.x+105} y={365}>{p.c}</Caption>
    </DiagramZone>)}
    <Caption y={475}>例如诊断任务要比较指标、证据和方案，再决定是否继续高风险操作</Caption>
  </>;
}

function Assets() {
  return <>
    <Heading
      title="CloudAI共享设计资产，分别约束可用元素和组织方式" sub="资产独立于具体协议；协议适配器把共享语义翻译成具体数据契约"/>
    <DiagramZone x={45} y={120} w={710} h={150} title="共享设计知识" hue="paper">
      <Card x={65} y={165} w={190} h={70} title="Catalog" sub="组件、业务Block、数据操作契约" hue="blue"/>
      <Card x={305} y={165} w={190} h={70} title="Template" sub="常见任务意图的信息结构" hue="yellow"/>
      <Card x={545} y={165} w={190} h={70} title="使用规则" sub="层级、风险、选择和操作确认" hue="sage"/>
    </DiagramZone>
    <Arrow
      points={[[400,270],[400,340]]}/>
    <Card x={250} y={340} w={300} h={70} title="目标协议适配层" sub="生成各协议catalog、Schema与渲染映射" hue="lavender"/>
    <Caption y={470}>共享Catalog不是某协议的直接输入；增量提供任务所需资产，帮助Agent收敛</Caption>
  </>;
}

function Constraint() {
  return <>
    <Heading
      title="生成结构化描述，渲染前通过三重受控边界" sub="不直接把模型产出的HTML、JavaScript或JSX带入客户端可执行边界"/>
    <Card x={45} y={130} w={190} h={85} title="Catalog白名单" sub="只允许已知组件与操作元素" hue="blue"/>
    <Card x={310} y={130} w={190} h={85} title="Schema校验" sub="类型、字段、引用与必要约束" hue="yellow"/>
    <Card x={575} y={130} w={180} h={85} title="本地Registry" sub="映射受信CloudAI组件实现" hue="sage"/>
    <Arrow
      points={[[235,172],[310,172]]}/>
    <Arrow
      points={[[500,172],[575,172]]}/>
    <DiagramZone x={65} y={335} w={670} h={100} title="Agent选择呈现语义，客户端决定具体实现" hue="paper">
      <Caption x={400} y={375}>Agent：指标、证据、风险和操作　　客户端：品牌、布局、样式和交互</Caption>
      <Caption x={400} y={410}>结构合法不证明内容正确，可信组件不替代服务端授权</Caption>
    </DiagramZone>
    <Caption y={480}>动态不等于任意代码执行；生成自由度通过确定性的契约与本地实现收束</Caption>
  </>;
}

function Fact() {
  return <>
    <Heading
      title="同一业务事实可以重新组织，但不能在呈现时被编造" sub="案例中的慢日志诊断Spec是结构演示，不构成真实系统因果证明"/>
    <DiagramZone x={45} y={125} w={325} h={280} title="业务结果 · 事实源" hue="blue">
      <Tiny x={207} y={185} w={270} label="真实指标 / 数据对象 / 证据引用"/>
      <Caption x={207} y={275}>结论可溯源，必要时业务二次核对</Caption>
      <Caption x={207} y={365}>数字和口径由业务系统返回</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={125} w={325} h={280} title="UI协议 · 呈现层" hue="yellow">
      <Tiny x={592} y={185} w={270} label="指标卡 / 对比表 / 图表 / 操作"/>
      <Caption x={592} y={275}>Schema检查结构，不检查事实</Caption>
      <Caption x={592} y={365}>漂亮图表也可能承载错误因果</Caption>
    </DiagramZone>
    <Arrow
      points={[[370,245],[430,245]]}/>
    <Caption y={470}>数值正确、结论有据、结构合法、渲染可用，应分别验证</Caption>
  </>;
}

function SpecTree() {
  return <>
    <Heading
      title="json-render Spec：扁平节点字典，通过ID引用组织树" sub="root指向insight，elements保存组件类型、props和children，客户端查Registry映射"/>
    <Card x={60} y={120} w={210} h={65} title="root: insight" sub="入口ID指向InsightBlock" hue="lavender"/>
    <Card x={340} y={120} w={190} h={65} title="insight.children" sub="metrics / evidence" hue="blue"/>
    <Arrow
      points={[[270,152],[340,152]]}/>
    <Card x={100} y={285} w={250} h={65} title="metrics: Grid" sub="CPU、内存、连接、锁等待卡片" hue="yellow"/>
    <Card x={465} y={285} w={250} h={65} title="evidence: ChartGroup" sub="时间轴与慢日志指标数据" hue="sage"/>
    <Arrow
      points={[[400,185],[400,235],[225,235],[225,285]]}/>
    <Arrow
      points={[[450,185],[450,235],[590,235],[590,285]]}/>
    <DiagramZone x={80} y={410} w={640} h={55} title="结构化产物可记录、比较、回放" hue="paper">
      <Caption x={400} y={445}>未知组件、字段类型错误或引用缺失可在渲染前定位</Caption>
    </DiagramZone>
  </>;
}

function Channels() {
  return <>
    <Heading
      title="两条方向相反的数据通道，共同推进同一任务" sub="界面确认只是意图，所有鉴权、执行和审计仍发生在服务端"/>
    <DiagramZone x={45} y={120} w={300} h={285} title="Agent Server" hue="blue">
      <Card x={65} y={165} w={260} h={65} title="业务结果 + 设计资产" sub="目标协议适配生成UI数据" hue="blue"/>
      <Card x={65} y={300} w={260} h={65} title="鉴权、策略、执行与审计" sub="业务结果变化后再生成界面" hue="peach"/>
    </DiagramZone>
    <DiagramZone x={455} y={120} w={300} h={285} title="Client / Renderer" hue="sage">
      <Card x={475} y={165} w={260} h={65} title="校验、解析状态、可信渲染" hue="sage"/>
      <Card x={475} y={300} w={260} h={65} title="用户选择、填写或确认" sub="Action Event + 必要状态" hue="yellow"/>
      <Arrow
      points={[[605,230],[605,300]]}/>
    </DiagramZone>
    <Arrow
      points={[[345,197],[455,197]]} label="A：界面数据"/>
    <Arrow
      points={[[455,332],[345,332]]} label="B：交互事件"/>
    <Caption y={475}>json-render不限定传输；A2UI用消息更新Surface，协议JSON不能直接互换</Caption>
  </>;
}

function Foundation() {
  return <>
    <Heading
      title="Vibe Designing：意图到体验之间，需要一套能力系统" sub="原文将CloudAI Design划为三个互相支持的层面，解决模板化与缺少业务语境"/>
    <DiagramZone x={45} y={120} w={710} h={90} title="设计工程 · Design Foundation" hue="blue">
      <Caption x={400} y={172}>业务知识、文化素材、组件规范、设计方法与验收标准 → Agent工程资产</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={260} w={710} h={80} title="动态交互 · Generative Runtime" hue="sage">
      <Caption x={400} y={310}>依据本次任务、上下文与业务结果，动态组织过程界面</Caption>
    </DiagramZone>
    <DiagramZone x={45} y={390} w={710} h={70} title="自我进化 · Evolution Loop" hue="yellow">
      <Caption x={400} y={434}>评价与体验巡检发现问题，修订后反哺下一轮生成</Caption>
    </DiagramZone>
    <Arrow
      points={[[400,210],[400,260]]}/><Arrow points={[[400,340],[400,390]]}/>
  </>;
}

function Contracts() {
  return <>
    <Heading
      title="把设计声明与执行契约拆开，才能检查质量和过程" sub="这是Vibe Designing案例提出的工程化方法，不只是写一段更长的风格提示"/>
    <DiagramZone x={45} y={120} w={325} h={285} title="设计声明 · 什么是好的设计" hue="blue">
      <Caption x={207} y={175}>产品结构与业务语义</Caption>
      <Caption x={207} y={245}>风格、交互逻辑和组件约束</Caption>
      <Caption x={207} y={315}>通用体验原则与质量底线</Caption>
      <Caption x={207} y={375}>用来检查产出是否符合语境</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={120} w={325} h={285} title="执行契约 · 怎样做出好设计" hue="yellow">
      <Caption x={592} y={175}>加载什么资料和组件资产</Caption>
      <Caption x={592} y={245}>按什么流程生成和检查</Caption>
      <Caption x={592} y={315}>怎样处理复杂交互和修订</Caption>
      <Caption x={592} y={375}>把设计经验转为可执行能力</Caption>
    </DiagramZone>
    <Caption y={475}>设计师的交付可包含Design Skill、组件规则与评价器，而不只是一份静态文件</Caption>
  </>;
}

function Refine() {
  return <>
    <Heading
      title="精修能改善本次作品，资产回流才可能改善下一次生成" sub="原文报告应用于Agent构建、运维、观测和安全等产品场景，未给统一量化收益"/>
    <Card x={45} y={130} w={190} h={75} title="Agent读取设计能力" sub="产出符合现有语境的Baseline" hue="blue"/>
    <Card x={310} y={130} w={190} h={75} title="设计师精修" sub="复杂交互、高审美与具体判断" hue="yellow"/>
    <Card x={575} y={130} w={180} h={75} title="可复用修订" sub="新规则、组件和经验" hue="sage"/>
    <Arrow
      points={[[235,167],[310,167]]}/><Arrow points={[[500,167],[575,167]]}/>
    <DiagramZone x={90} y={340} w={620} h={95} title="工具可帮助精修，判断与验证仍然有归属" hue="paper">
      <Caption x={400} y={392}>Figma MCP是案例给出的手段之一；一次精修不等于所有经验已自动回流</Caption>
    </DiagramZone>
    <Caption y={480}>建议验证修订是否在新任务中被实际加载、正确采用，而非只确认资产文件存在</Caption>
  </>;
}

function Robot() {
  return <>
    <Heading
      title="机械臂训练示例：UI围绕用户决策临时形成" sub="从寻找平台菜单，转向让Agent结合目标、平台能力与最佳实践组织下一步"/>
    <Card x={65} y={115} w={670} h={60} title="用户意图：我想训练一个机械臂模型" hue="lavender"/>
    <Arrow
      points={[[400,175],[400,225]]}/>
    <DiagramZone x={45} y={225} w={710} h={195} title="按上下文组织的关键决策" hue="paper">
      <Card x={65} y={270} w={190} h={80} title="算法与训练方案" sub="显示推荐与适用解释" hue="blue"/>
      <Card x={305} y={270} w={190} h={80} title="算力与参数调整" sub="用户修改资源、预算与配置" hue="yellow"/>
      <Card x={545} y={270} w={190} h={80} title="关键节点确认" sub="表达继续意图，服务端再授权" hue="sage"/>
      <Arrow
      points={[[255,310],[305,310]]}/><Arrow points={[[495,310],[545,310]]}/>
      <Caption x={400} y={397}>任务继续推进，结果变化后可更新过程界面</Caption>
    </DiagramZone>
    <Caption y={475}>这是交互组织示例，不证明实际资源已经配置、授权或部署完成</Caption>
  </>;
}

function Taste() {
  return <>
    <Heading
      title="质量解决可用底线，Taste牵引更具体的体验判断" sub="原文把Taste扩展为文化、叙事、产品气质与交互细节，不只视觉美观"/>
    <DiagramZone x={45} y={125} w={325} h={280} title="质量底线" hue="blue">
      <Caption x={207} y={175}>语义准确，场景合理</Caption>
      <Caption x={207} y={245}>业务合规，交互可用</Caption>
      <Caption x={207} y={315}>视觉一致，规则可执行</Caption>
      <Tiny x={207} y={375} w={250} label="可检查规则进入evaluator"/>
    </DiagramZone>
    <DiagramZone x={430} y={125} w={325} h={280} title="Taste判断" hue="yellow">
      <Caption x={592} y={175}>文化与叙事是否贴合语境</Caption>
      <Caption x={592} y={245}>产品气质与细节是否合适</Caption>
      <Caption x={592} y={315}>偏好标准需要解释与校准</Caption>
      <Tiny x={592} y={375} w={250} label="专业判断不因评分而自动客观"/>
    </DiagramZone>
    <Caption y={475}>建议把具体问题、规则依据与人工判断保留，别把“更有品味”当无来源结论</Caption>
  </>;
}

function Evolution() {
  return <>
    <Heading
      title="把一次提醒转为系统规则，需要修订与回归证据" sub="Vibe Designing提出的演进闭环；下方是依其主张整理的建议验证路径"/>
    <Card x={45} y={130} w={190} h={75} title="生成Baseline" sub="记录使用资产与输出版本" hue="blue"/>
    <Card x={310} y={130} w={190} h={75} title="评价与体验巡检" sub="语义、可用性、视觉和细节" hue="yellow"/>
    <Card x={575} y={130} w={180} h={75} title="具体问题与修订" sub="定位组件、规则或单次内容" hue="peach"/>
    <Arrow
      points={[[235,167],[310,167]]}/><Arrow points={[[500,167],[575,167]]}/>
    <Card x={310} y={340} w={300} h={75} title="验证修订再回流资产" sub="区分局部改好与可复用规则，检查原体验不退化" hue="sage"/>
    <Arrow
      points={[[665,205],[665,275],[460,275],[460,340]]}/>
    <Arrow
      points={[[310,377],[140,377],[140,205]]} label="下一轮采用" dashed/>
    <Caption y={475}>原文没有统一量化对比，不能把设计愿景直接报告为已验证的成本或质量提升</Caption>
  </>;
}

function Routes() {
  return <>
    <Heading
      title="文章中的三条路线，不处于同一个接入阶段" sub="下方为原文记录的状态；正式实施时仍要核对当前版本和实际支持能力"/>
    {[
      {x:45,t:'json-render',a:'UI Spec + Renderer',b:'生成、校验与渲染闭环已打通',c:'后续拓展真实业务验证',h:'sage' as const},
      {x:295,t:'A2UI',a:'声明式流式消息',b:'业务验证完成，设计资产适配中',c:'Catalog与组件映射仍需完善',h:'yellow' as const},
      {x:545,t:'OpenUI',a:'面向模型的行式DSL',b:'原文状态为规划，尚未接入',c:'技术验证与资产映射待推进',h:'muted' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={135} w={210} h={270} title={p.t} hue={p.h}>
      <Caption x={p.x+105} y={195}>{p.a}</Caption>
      <Caption x={p.x+105} y={280}>{p.b}</Caption>
      <Caption x={p.x+105} y={365}>{p.c}</Caption>
    </DiagramZone>)}
    <Caption y={475}>资产保持稳定语义，适配层承接协议演进，避免协议改动蔓延进全部业务设计</Caption>
  </>;
}

function Streaming() {
  return <>
    <Heading
      title="增量消息逐条校验，非法节点局部降级或跳过" sub="流式不意味着先无校验渲染；也不必等整屏生成结束才给用户看结果"/>
    <Card x={45} y={120} w={190} h={75} title="增量节点到达" sub="按消息与节点级消费" hue="blue"/>
    <Card x={310} y={120} w={190} h={75} title="结构校验" sub="组件、字段类型与引用完整性" hue="yellow"/>
    <Card x={575} y={120} w={180} h={75} title="可信节点渲染" sub="状态解析与增量更新" hue="sage"/>
    <Arrow
      points={[[235,157],[310,157]]}/><Arrow points={[[500,157],[575,157]]}/>
    <DiagramZone x={65} y={335} w={300} h={100} title="失败节点" hue="peach">
      <Caption x={215} y={385}>降级或跳过，并保留可追踪原因</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={335} w={300} h={100} title="性能需实际测量" hue="blue">
      <Caption x={585} y={385}>Spec体积、首屏时间与Token成本</Caption>
    </DiagramZone>
    <Caption y={475}>首屏已经显示、结构有效与任务成功，是三个不同的验收结论</Caption>
  </>;
}

function Verify() {
  return <>
    <Heading
      title="把案例转为本团队验收，要按四个面收集证据" sub="以下是依原文评估方向整理的建议指标，不是文章报告的量化成绩"/>
    {[
      {x:45,y:125,t:'生成与体验',s:'结构有效率、业务完整度、组件选择',h:'blue' as const},
      {x:435,y:125,t:'交互与性能',s:'首屏、增量、多轮状态、Token成本',h:'yellow' as const},
      {x:45,y:315,t:'安全与可观测',s:'事实来源、权限、降级、回放与审计',h:'peach' as const},
      {x:435,y:315,t:'兼容与接入',s:'资产覆盖、跨端复用、适配维护成本',h:'sage' as const},
    ].map(p=><DiagramZone key={p.t} x={p.x} y={p.y} w={320} h={115} title={p.t} hue={p.h}>
      <Caption x={p.x+160} y={p.y+65}>{p.s}</Caption>
    </DiagramZone>)}
    <Caption y={478}>结果必须对具体任务负责；稳定高频与强事务界面，不因GenUI出现就失去价值</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch26-overview':[{label:'研发态设计资产与运行态界面交付及五个问题入口',render:(_p,select)=><Index select={select}/>}],
  'llm-ch26-genui-assets':[
    {label:'自然语言 固定控制台 GenUI的任务价值域对照',render:()=> <Fit/>},
    {label:'跨协议共享Catalog Template规则到协议适配',render:()=> <Assets/>},
    {label:'Catalog Schema Registry可信组件三重生成边界',render:()=> <Constraint/>},
  ],
  'llm-ch26-genui-runtime':[
    {label:'业务事实源与界面结构呈现分离 Schema不能验事实',render:()=> <Fact/>},
    {label:'json-render root elements ID引用与指标证据节点树',render:()=> <SpecTree/>},
    {label:'界面下发与Action Event回传双通道 服务端授权边界',render:()=> <Channels/>},
  ],
  'llm-ch26-vibe-foundation':[
    {label:'CloudAI Design设计工程 动态交互 自我进化三层能力',render:()=> <Foundation/>},
    {label:'设计声明与执行契约的质量和过程职责',render:()=> <Contracts/>},
    {label:'Agent基线 设计师精修 可复用规则回流与验证',render:()=> <Refine/>},
  ],
  'llm-ch26-vibe-feedback':[
    {label:'机械臂训练目标到方案资源参数确认的过程界面',render:()=> <Robot/>},
    {label:'质量底线和文化叙事产品气质Taste判断的区别',render:()=> <Taste/>},
    {label:'生成 体验巡检 具体修订 验证资产回流建议闭环',render:()=> <Evolution/>},
  ],
  'llm-ch26-validation':[
    {label:'原文json-render已闭环 A2UI适配中 OpenUI规划状态',render:()=> <Routes/>},
    {label:'流式节点逐项校验 局部降级 与性能实际测量',render:()=> <Streaming/>},
    {label:'生成体验 交互性能 安全观测 兼容接入建议验收',render:()=> <Verify/>},
  ],
};
