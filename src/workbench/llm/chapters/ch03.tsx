import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,SourceLink,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-03.html';
const guide='https://aliyun.github.io/ai-agent-handbook/build/';
export const sourceUrls:string[]=[guide,source];

export const lessons:Lesson[]=[
  {
    id:'ch03-overview',title:'本章导读',scene:'llm-ch03-overview',isOverview:true,sourceUrl:guide,
    steps:[{
      title:'模型会修漏洞，谁负责把修复交付？',anchor:'职责边界',
      lead:'四类入口分配实现责任，不代表成熟度高低。',
      points:[
        {label:'先定目标',text:'报告、补丁、合并请求、发布是不同授权'},
        {label:'再选入口',text:'比较定制深度、数据位置和维护责任'},
        {label:'仍需验收',text:'托管执行与平台发布都不能替代业务成功'},
      ],takeaway:'复用通用保障，保留自己的任务、权限和验收契约。',
    }],
  },
  {
    id:'ch03-boundaries',title:'3.1 Harness 负责什么',scene:'llm-ch03-boundaries',sourceUrl:source+'#_3-1-agent-model-harness',
    steps:[
      {title:'长提示词，补不上工程边界',anchor:'拆开职责',lead:'Harness 把模型判断接入可执行、可验证的过程。',points:[{label:'模型局限',text:'窗口有限，不能证明外部动作已经完成'},{label:'新增保障',text:'权威状态、执行检查、恢复与完成验证'},{label:'任务例子',text:'修复漏洞必须交出补丁、测试与扫描证据'}],takeaway:'提示词可以表达限制，系统仍要实际实施限制。'},
      {title:'一个产品可以覆盖多层，责任仍要拆开',anchor:'任务契约',lead:'编排决定怎么做，运行承载过程，沙箱限制影响。',points:[{label:'Harness',text:'准备信息、选择能力、推进步骤并验证'},{label:'Runtime',text:'调度进程，承载等待和故障恢复'},{label:'Sandbox',text:'限制文件、进程、网络、凭证与资源'}],takeaway:'同一SDK提供多层能力，也要说明每层由谁负责。'},
      {title:'先固定任务契约，再挑构建入口',anchor:'高代码',lead:'同一个修复目标，允许影响的系统可以完全不同。',points:[{label:'只读分析',text:'只产报告，不触碰仓库与外部系统'},{label:'生成变更',text:'隔离区改代码、跑测试并创建合并请求'},{label:'生产发布',text:'另需明确授权、审批与发布验收'}],takeaway:'“修复完成”不能自行扩张为“生产已发布”。'},
    ],
  },
  {
    id:'ch03-framework',title:'3.2 高代码自主构建',scene:'llm-ch03-framework',sourceUrl:source+'#_3-2-基于高代码框架自主构建-harness',
    steps:[
      {title:'框架给零件，团队定义任务语义',anchor:'组合能力',lead:'需要改循环或上下文策略时，代码级控制更有价值。',points:[{label:'最小起点',text:'模型、工作区、用户与Session身份'},{label:'团队控制',text:'审批时机、重试规则、状态迁移与成功证据'},{label:'框架不包办',text:'隔离、恢复、安全、评估仍需明确实现'}],takeaway:'自主构建指团队实现Harness，不是Agent自己造框架。'},
      {title:'按成功标准叠加能力，而非全部开启',anchor:'服务化',lead:'新增部件应补上具体缺口，并能单独验证。',points:[{label:'先计划',text:'Plan Mode配合审批，未批准不写代码'},{label:'控信息',text:'压缩消息，大结果卸载到工作区'},{label:'控执行',text:'命令进入沙箱，策略限制网络与凭证'}],takeaway:'确定步骤沉淀为工具或策略，判断留在模型循环。'},
      {title:'单机能跑，离多人在线服务还差一圈',anchor:'产品化',lead:'共享状态与执行租约让任务跨过进程失效。',points:[{label:'接入层',text:'身份、租户、配额与任务排队'},{label:'执行层',text:'Worker读取共享状态，按租约接续任务'},{label:'环境层',text:'按租户隔离工作区，使用短时凭证'},{label:'恢复边界',text:'Harness定恢复契约，Runtime落实存储调度'}],takeaway:'同一任务不能让两个Worker同时重放高影响动作。'},
    ],
  },
  {
    id:'ch03-productized',title:'3.3 产品复用',scene:'llm-ch03-productized',sourceUrl:source+'#_3-3-复用产品化的-harness',
    steps:[
      {title:'CLI、SDK、工作区助手，交付入口不同',anchor:'权限回调',lead:'复用成熟工作方式，同时明确谁发起和保存状态。',points:[{label:'CLI',text:'人直接在工作区发起任务并查看过程'},{label:'SDK',text:'宿主应用发起、消费事件并处理权限'},{label:'工作区助手',text:'跨入口延续Memory、Skill与工作区'}],takeaway:'它们都不能凭产品Session直接宣布企业Task完成。'},
      {title:'SDK嵌入：预授权读取，修改交给审批',anchor:'状态拆分',lead:'权限回调必须挡住实际调用，而不只是弹提示。',points:[{label:'工具集合',text:'tools限制可用能力，读取可预授权'},{label:'审批回调',text:'展示真实输入，拒绝、取消、超时均拒绝'},{label:'环境约束',text:'工作区不注入生产凭证，并阻断发布网络'},{label:'结果验收',text:'result保存为运行结果，补丁测试另行核验'}],takeaway:'“不要发布”的文字要求，应落实为权限与网络限制。'},
      {title:'Session可续接，文件和业务状态未必可恢复',anchor:'工作区助手',lead:'会话记录只是恢复材料之一，不能当完整检查点。',points:[{label:'会话存储',text:'保存历史，不包含认证、文件快照或Task状态'},{label:'独立保存',text:'任务、产物、快照、凭证和Outcome分别管理'},{label:'失效恢复',text:'核对已执行动作与外部状态，再决定续跑'}],takeaway:'历史读得出来，不意味着最后一次工具调用可以重放。'},
      {title:'工作区的连续体验，不等于企业强隔离',anchor:'托管执行',lead:'多入口共享记忆便利，也扩大了状态和凭证边界。',points:[{label:'复用内容',text:'QwenPaw工作区承载配置、Memory和Skill'},{label:'实际限制',text:'原文提示后台子Agent不可恢复'},{label:'隔离条件',text:'沙箱要启用约束，Hub不等于强多租户'},{label:'企业补齐',text:'身份、审批、Task、审计与Outcome控制'}],takeaway:'可部署云端只说明部署位置，不等于企业托管服务。'},
    ],
  },
  {
    id:'ch03-managed',title:'3.4 托管任务与验收',scene:'llm-ch03-managed',sourceUrl:source+'#_3-4-基于模型构建-agent',
    steps:[
      {title:'托管减少Worker维护，保留企业责任',anchor:'托管对象',lead:'服务承担约定范围的循环与环境，企业定义成功。',points:[{label:'平台承担',text:'基础Loop、Session推进与隔离运行资源'},{label:'企业承担',text:'身份、工具、业务状态、审批与验收'},{label:'适用条件',text:'异步、批量和计划任务，可接受托管边界'}],takeaway:'托管范围要按约定确认，不能把责任整体交出去。'},
      {title:'四个对象，把定义与一次执行分开',anchor:'事件恢复',lead:'Agent可复用，Session把定义、环境与本次目标绑定。',points:[{label:'Agent',text:'模型、指令、工具和Skill等版本化定义'},{label:'Environment',text:'依赖、资源、启动配置与受控凭证'},{label:'Session',text:'一次执行关联业务task_id'},{label:'Event',text:'输入、工具、状态和结果回传应用'}],takeaway:'企业Task与云Session保存映射，产物和审批才能追溯。'},
      {title:'先订阅再发送，断线按游标恢复',anchor:'云与平台',lead:'事件流是过程事实，idle只说明当前回合结束。',animated:true,points:[{label:'发起顺序',text:'确认SSE订阅建立，再发送任务消息'},{label:'恢复顺序',text:'处理后保存事件ID，续接并去重'},{label:'补漏核对',text:'历史分页补读，提交超时先查服务端'},{label:'完成判断',text:'以产物、测试、扫描和业务状态验收'}],takeaway:'事件可靠消费与业务成功判定，都是宿主应用责任。'},
    ],
  },
  {
    id:'ch03-platform',title:'3.5 云入口与多源平台',scene:'llm-ch03-platform',sourceUrl:source+'#_3-5-使用云产品快速构建-agent',
    steps:[
      {title:'云产品装配资源，也要从任务反推',anchor:'发布门禁',lead:'创建入口减少集成成本，但不替企业决定权限。',points:[{label:'组合资源',text:'模型、知识、工具、凭证和环境按需引用'},{label:'保留层次',text:'编排、执行基础与控制面职责分开'},{label:'版本核实',text:'地域、版本与隔离恢复能力逐项确认'}],takeaway:'页面里可以配置，不代表生产条件已经满足。'},
      {title:'发布可调用，与任务完成是两道门',anchor:'多源接入',lead:'版本准入验证定义，业务验收验证本次实际结果。',points:[{label:'发布之前',text:'固定定义、资源和策略版本，经评估准入'},{label:'运行之后',text:'关联Task、Trace和Artifact，核对真实结果'},{label:'改版之后',text:'回归、安全检查、灰度与回滚约束上线'}],takeaway:'平台发布状态证明可调用，Outcome还需业务Verifier。'},
      {title:'平台纳管多种来源，不统一内部循环',anchor:'最小交付',lead:'Agent Platform统一公共契约，不是第五类构建入口。',points:[{label:'接入来源',text:'原生定义、框架、SDK Worker与远程服务'},{label:'公共对象',text:'租户身份、版本、Task、事件、产物与结果'},{label:'质量条件',text:'远程Agent也要交付可验收事实'},{label:'证据边界',text:'多源直连图是目标架构，不等于已发布连接'}],takeaway:'AgentCore有双重角色；具体接入仍需查产品支持。'},
      {title:'选择最低充分入口，交出可追溯的责任清单',anchor:'回到导读',lead:'深度定制、数据边界和维护能力共同决定入口。',points:[{label:'代码控制',text:'需改Loop或Context，优先评估框架'},{label:'成熟复用',text:'扩展点够用，复用产品化Harness'},{label:'托管资源',text:'接受运行数据边界，评估服务或云入口'},{label:'共同交付',text:'模型、配置、环境、策略、评估共同版本化'}],takeaway:'平台汇聚证据，业务方仍负责目的、授权和正确性。'},
    ],
  },
];

function Overview({select}:{select?:SelectLesson}) {
  const questions=[
    {x:50,y:235,w:220,id:'ch03-boundaries',title:'一句“修好了”能算交付吗？',sub:'把模型、编排与执行分开',hue:'lavender' as const},
    {x:290,y:235,w:220,id:'ch03-framework',title:'现成循环不合用怎么办？',sub:'看清代码控制与自建责任',hue:'blue' as const},
    {x:530,y:235,w:220,id:'ch03-productized',title:'复用助手还需要补什么？',sub:'拆开工作区、权限和业务状态',hue:'sage' as const},
    {x:170,y:350,w:220,id:'ch03-managed',title:'托管之后谁来验收？',sub:'任务、事件与结果分别归位',hue:'peach' as const},
    {x:410,y:350,w:220,id:'ch03-platform',title:'多团队怎样共享而不混管？',sub:'资源与证据统一，责任保留',hue:'yellow' as const},
  ];
  return <>
    <Heading title="会写补丁的模型，离可交付服务还隔着什么？" sub="漏洞修复只是观察样本：交易、审批、客服都有自己的状态与成功标准"/>
    <Card x={65} y={110} w={195} h={65} title="模型：已经修复" sub="只有自然语言结论" hue="lavender"/>
    <Arrow points={[[260,142],[335,142]]}/>
    <DiagramZone x={335} y={100} w={400} h={95} title="企业必须拿到的证据" hue="paper">
      <Tiny x={410} y={145} w={110} label="变更文件"/><Tiny x={535} y={145} w={110} label="测试 / 扫描"/><Tiny x={660} y={145} w={110} label="授权 / 验收"/>
    </DiagramZone>
    {questions.map(q=><Card key={q.id} x={q.x} y={q.y} w={q.w} h={75} title={q.title} sub={q.sub} hue={q.hue} active onClick={()=>select?.(q.id)}/>)}
    <SourceLink x={400} y={465} url={guide}>依据构建篇导读，点击问题进入对应机制</SourceLink>
  </>;
}

function PromptGap() {
  return <>
    <Heading title="模型提供判断，Harness补上可执行的系统边界" sub="以漏洞修复为例：计划正确，不表示补丁已写入；停止生成，不表示验证通过"/>
    <DiagramZone x={40} y={110} w={230} h={300} title="只有一次模型调用" hue="lavender">
      <Card x={65} y={150} w={180} h={70} title="目标 + Prompt" sub="请修复，不要发布" hue="lavender"/>
      <Arrow points={[[155,220],[155,265]]}/>
      <Card x={65} y={265} w={180} h={65} title="行动意图 / 回答" sub="不是外部事实"/>
      <Caption x={155} y={382}>没有独立执行证据</Caption>
    </DiagramZone>
    <DiagramZone x={310} y={110} w={450} h={300} title="加入Harness后的责任链" hue="paper">
      <Card x={335} y={150} w={175} h={60} title="准备本轮信息" sub="目标、状态、相关文件" hue="blue"/>
      <Card x={560} y={150} w={175} h={60} title="模型提出动作" sub="修改依赖版本" hue="lavender"/>
      <Arrow points={[[510,180],[560,180]]}/>
      <Card x={560} y={285} w={175} h={60} title="检查后执行" sub="权限策略 + 隔离环境" hue="peach"/>
      <Arrow points={[[647,210],[647,285]]}/>
      <Card x={335} y={285} w={175} h={60} title="保存并验证事实" sub="补丁、测试、安全扫描" hue="sage"/>
      <Arrow points={[[560,315],[510,315]]}/>
      <Caption x={535} y={382}>状态与Verifier独立于模型口头结论</Caption>
    </DiagramZone>
    <Caption y={459}>Prompt是输入之一；任务状态、权限检查和结果验证是执行逻辑</Caption>
  </>;
}

function Responsibility() {
  return <>
    <Heading title="别用“一个SDK”掩盖三种不同责任" sub="逻辑边界不要求拆成三个产品，却必须说清数据位置与故障归属"/>
    <DiagramZone x={55} y={115} w={690} h={115} title="Harness · 决定怎么推进" hue="lavender">
      <Card x={80} y={151} w={180} h={55} title="准备上下文" sub="只给本轮必要信息" hue="blue"/>
      <Card x={310} y={151} w={180} h={55} title="模型 / 工具编排" sub="继续、等待、结束" hue="lavender"/>
      <Card x={540} y={151} w={180} h={55} title="权限与验证规则" sub="什么可做 / 什么算成" hue="sage"/>
      <Arrow points={[[260,178],[310,178]]}/><Arrow points={[[490,178],[540,178]]}/>
    </DiagramZone>
    <Arrow points={[[330,230],[330,300]]} label="承载任务"/><Arrow points={[[700,230],[700,300]]} label="约束行动"/>
    <DiagramZone x={55} y={300} w={330} h={125} title="Runtime · 过程怎样持续" hue="blue">
      <Tiny x={140} y={350} w={120} label="进程 / 调度"/><Tiny x={300} y={350} w={120} label="等待 / 恢复"/>
      <Caption x={220} y={397}>Worker换了，任务还能接续</Caption>
    </DiagramZone>
    <DiagramZone x={415} y={300} w={330} h={125} title="Sandbox · 影响范围多大" hue="peach">
      <Tiny x={500} y={350} w={120} label="文件 / 进程"/><Tiny x={660} y={350} w={120} label="网络 / 凭证"/>
      <Caption x={580} y={397}>未授权生产资源不可达</Caption>
    </DiagramZone>
    <Caption y={465}>平台可以共享承载与治理；业务目的和最终判断仍归业务方</Caption>
  </>;
}

function Contract() {
  return <>
    <Heading title="相同的“修漏洞”，三份契约允许三种结果" sub="先写输入、交付物、禁止动作、审批和完成证据，再为能力授权"/>
    {[
      {x:45,title:'分析报告',hue:'blue' as const,items:['读依赖与漏洞信息','输出风险和修复建议','不授予写入权限'],evidence:'报告 + 引用依据'},
      {x:295,title:'隔离区生成变更',hue:'sage' as const,items:['修改代码与依赖','运行测试和安全扫描','按约定创建合并请求'],evidence:'补丁 + 测试 + 扫描'},
      {x:545,title:'生产发布',hue:'peach' as const,items:['需要独立发布授权','满足审批与变更窗口','核验生产状态并可回滚'],evidence:'批准记录 + 生效证据'},
    ].map((p,i)=><g key={p.title}>
      <StepBadge x={p.x+105} y={114} num={i+1}/>
      <DiagramZone x={p.x} y={150} w={210} h={230} title={p.title} hue={p.hue}>
        {p.items.map((line,j)=><Caption key={line} x={p.x+105} y={200+j*58}>{line}</Caption>)}
      </DiagramZone>
      <Card x={p.x+10} y={405} w={190} h={45} title={p.evidence} hue={p.hue}/>
    </g>)}
    <Caption y={482}>范围扩大必须有契约依据，不能由Agent自行推断</Caption>
  </>;
}

function Framework() {
  return <>
    <Heading title="高代码：框架提供抽象，企业实现任务语义" sub="AgentScope为原文示例；价值在可改Loop、Context和状态规则"/>
    <DiagramZone x={45} y={115} w={260} h={285} title="Framework提供的材料" hue="blue">
      <Card x={70} y={155} w={210} h={55} title="模型 / 消息 / 工具" hue="blue"/>
      <Card x={70} y={240} w={210} h={55} title="状态与编排接口" hue="yellow"/>
      <Caption x={175} y={365}>不自动给出业务成功标准</Caption>
    </DiagramZone>
    <Arrow points={[[305,255],[355,255]]}/>
    <DiagramZone x={355} y={115} w={400} h={285} title="团队编写的Harness" hue="lavender">
      <Card x={380} y={155} w={160} h={60} title="最小实例" sub="Model + Workspace" hue="lavender"/>
      <Card x={570} y={155} w={160} h={60} title="调用身份" sub="User + Session" hue="yellow"/>
      <Card x={380} y={285} w={160} h={60} title="任务推进规则" sub="计划、等待、重试" hue="blue"/>
      <Card x={570} y={285} w={160} h={60} title="授权与验收" sub="审批、证据、结束" hue="sage"/>
      <Arrow points={[[460,215],[460,285]]}/><Arrow points={[[650,215],[650,285]]}/>
    </DiagramZone>
    <Caption y={457}>例如扫描失败：重试扫描、改补丁还是转人工，由团队定义</Caption>
  </>;
}

function Compose() {
  return <>
    <Heading title="每加一种能力，都回答一个明确缺口" sub="漏洞修复不需要默认打开所有能力；按可验证的任务要求组合"/>
    <DiagramZone x={45} y={115} w={710} h={115} title="基准：模型 + 工作区 + 调用身份" hue="paper">
      <Card x={70} y={150} w={175} h={55} title="Plan Mode / Todo" sub="写前先计划" hue="blue"/>
      <Card x={312} y={150} w={175} h={55} title="压缩 / 结果卸载" sub="控制输入增长" hue="yellow"/>
      <Card x={555} y={150} w={175} h={55} title="沙箱 + Permission" sub="限制实际副作用" hue="peach"/>
    </DiagramZone>
    <Arrow points={[[157,230],[157,300]]}/><Arrow points={[[400,230],[400,300]]}/><Arrow points={[[642,230],[642,300]]}/>
    <DiagramZone x={45} y={300} w={225} h={125} title="阻止未批准修改" hue="blue">
      <Caption x={157} y={342}>计划 → 人确认 → 才可写</Caption><Caption x={157} y={389}>拒绝后不进入编辑工具</Caption>
    </DiagramZone>
    <DiagramZone x={287} y={300} w={225} h={125} title="外置大结果" hue="yellow">
      <Caption x={400} y={342}>扫描全文保存工作区</Caption><Caption x={400} y={389}>本轮只看摘要与文件引用</Caption>
    </DiagramZone>
    <DiagramZone x={530} y={300} w={225} h={125} title="限制执行环境" hue="peach">
      <Caption x={642} y={342}>命令只在隔离区运行</Caption><Caption x={642} y={389}>无生产Secret与发布通路</Caption>
    </DiagramZone>
    <Caption y={466}>能力可用只是起点；团队仍需测试审批、卸载和隔离契约</Caption>
  </>;
}

function Distributed() {
  return <>
    <Heading title="服务化新增共享状态、租约与隔离资源" sub="以下是企业封装结构；物理存储与调度由Runtime实现"/>
    <Card x={50} y={110} w={155} h={60} title="身份 / 租户接入" sub="认证、配额、路由" hue="blue"/>
    <Card x={310} y={110} w={180} h={60} title="Task服务 / 队列" sub="排队、状态、执行租约" hue="yellow"/>
    <Card x={595} y={110} w={155} h={60} title="Worker集群" sub="承载自建Harness" hue="lavender"/>
    <Arrow points={[[205,140],[310,140]]}/><Arrow points={[[490,140],[595,140]]}/>
    <DiagramZone x={45} y={255} w={330} h={155} title="共享任务事实" hue="yellow">
      <Tiny x={140} y={305} w={125} label="Task / Plan"/><Tiny x={290} y={305} w={125} label="Session / 产物"/>
      <Caption x={210} y={373}>同一任务只允许持租约者推进</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={255} w={335} h={155} title="按租户或任务隔离" hue="peach">
      <Tiny x={505} y={305} w={125} label="Workspace A"/><Tiny x={670} y={305} w={125} label="Workspace B"/>
      <Caption x={587} y={373}>网络、凭证、资源单独约束</Caption>
    </DiagramZone>
    <Arrow points={[[400,170],[400,215],[210,215],[210,255]]}/>
    <Arrow points={[[672,170],[672,255]]}/>
    <Caption y={458}>Worker故障后先读取安全点与外部结果，不能依赖进程消息历史</Caption>
  </>;
}

function Entrances() {
  return <>
    <Heading title="产品化Harness：复用同类工作方式，入口各不同" sub="看发起者、状态边界与事件消费者，不看是不是聊天界面"/>
    {[
      {x:45,name:'Coding CLI',who:'开发者直接发起',state:'项目Workspace',event:'终端中查看与干预',hue:'blue' as const},
      {x:295,name:'Agent SDK',who:'宿主应用提交目标',state:'Session + 受控工作区',event:'应用消费事件与审批',hue:'lavender' as const},
      {x:545,name:'工作区助手',who:'Web / CLI / 消息入口',state:'持续Memory / Skill',event:'多个Channel延续交互',hue:'sage' as const},
    ].map(p=><DiagramZone key={p.name} x={p.x} y={125} w={210} h={285} title={p.name} hue={p.hue}>
      <Card x={p.x+15} y={160} w={180} h={55} title={p.who} hue={p.hue}/>
      <Caption x={p.x+105} y={270}>{p.state}</Caption>
      <Arrow points={[[p.x+105,215],[p.x+105,235],[p.x+200,235],[p.x+200,295],[p.x+105,295],[p.x+105,315]]}/>
      <Card x={p.x+15} y={315} w={180} h={55} title={p.event}/>
    </DiagramZone>)}
    <Caption y={464}>共享的是规划、工具和会话机制；企业Task与Outcome仍需单独定义</Caption>
  </>;
}

function Permission() {
  return <>
    <Heading title="SDK的审批回调，必须卡在真实工具调用前" sub="以Qoder Agent SDK原文示例为依据：可用工具与预授权工具是两层范围"/>
    <Card x={55} y={115} w={180} h={65} title="模型提出调用" sub="Read / Edit / Bash" hue="lavender"/>
    <Card x={310} y={115} w={180} h={65} title="宿主权限回调" sub="展示工具与实际参数" hue="yellow"/>
    <Card x={565} y={115} w={180} h={65} title="受控CLI组件" sub="执行成熟Harness" hue="blue"/>
    <Arrow points={[[235,147],[310,147]]}/><Arrow points={[[490,147],[565,147]]} label="批准才执行"/>
    <DiagramZone x={55} y={270} w={300} h={145} title="拒绝 / 取消 / 超时" hue="peach">
      <VerdictBadge x={80} y={295} ok={false} text="终止本次操作"/>
      <Caption x={205} y={378}>不能把未回答解释为同意</Caption>
    </DiagramZone>
    <DiagramZone x={405} y={270} w={340} h={145} title="即使获准也受环境限制" hue="sage">
      <Tiny x={495} y={320} w={130} label="受控cwd"/><Tiny x={660} y={320} w={130} label="无生产凭证"/>
      <Caption x={575} y={378}>网络策略阻断生产发布通路</Caption>
    </DiagramZone>
    <Arrow points={[[400,180],[400,225],[205,225],[205,270]]}/><Arrow points={[[655,180],[655,270]]}/>
    <Caption y={462}>result只是执行结果；宿主还要核对变更、测试、安全扫描与Outcome</Caption>
  </>;
}

function StateSplit() {
  return <>
    <Heading title="会话续接不能替代完整任务恢复" sub="外部Session Store镜像Transcript，不保存文件检查点与业务判断"/>
    <DiagramZone x={45} y={115} w={230} h={285} title="Session Store有的" hue="blue">
      <Card x={65} y={155} w={190} h={60} title="历史消息 / 工具记录" sub="按session_id续接" hue="blue"/>
      <Caption x={160} y={275}>需要租户键隔离</Caption><Caption x={160} y={323}>顺序、幂等与并发控制</Caption>
    </DiagramZone>
    <DiagramZone x={320} y={115} w={435} h={285} title="企业还需保存和核对的" hue="paper">
      <Card x={340} y={155} w={180} h={60} title="Task / 业务状态" sub="完成哪些 / 等待什么" hue="yellow"/>
      <Card x={550} y={155} w={180} h={60} title="文件快照 / Artifact" sub="工作区是否仍存在" hue="sage"/>
      <Card x={340} y={285} w={180} h={60} title="身份 / 凭证 / 策略" sub="现在是否仍被授权" hue="peach"/>
      <Card x={550} y={285} w={180} h={60} title="外部动作结果" sub="此前提交是否已生效" hue="lavender"/>
    </DiagramZone>
    <Caption y={455}>全部核对后再选Resume、Retry或转人工；不机械重放最后一次调用</Caption>
  </>;
}

function Workspace() {
  return <>
    <Heading title="工作区助手：连续状态与隔离责任一起增长" sub="QwenPaw是原文案例；下方企业封装属于目标设计，不是产品现成能力"/>
    <Tiny x={120} y={120} w={130} label="Web / 桌面"/><Tiny x={340} y={120} w={130} label="CLI / TUI"/><Tiny x={560} y={120} w={130} label="消息Channel"/>
    <path d="M120 133V160H560V133M340 133V190" fill="none" stroke="#59446a" strokeWidth="2"/>
    <DiagramZone x={60} y={190} w={420} h={210} title="同一Agent Workspace" hue="sage">
      <Card x={85} y={230} w={165} h={55} title="配置 / Memory" hue="yellow"/>
      <Card x={290} y={230} w={165} h={55} title="Skill / MCP" hue="sage"/>
      <Caption x={270} y={345}>Cron独立Session，Subagent后台工作</Caption>
      <Caption x={270} y={378}>并发、保留与恢复要逐项确认</Caption>
    </DiagramZone>
    <DiagramZone x={520} y={190} w={230} h={210} title="企业外围控制" hue="peach">
      <Caption x={635} y={240}>身份 / 租户 / Task</Caption><Caption x={635} y={293}>凭证 / 审批 / 审计</Caption><Caption x={635} y={346}>Verifier / Outcome</Caption>
    </DiagramZone>
    <Caption y={445}>原文限制：后台Subagent不可恢复，Sandbox约束需启用</Caption>
    <SourceLink x={400} y={474} url={source}>Hub早期共享部署，不构成陌生用户强多租户边界</SourceLink>
  </>;
}

function Managed() {
  return <>
    <Heading title="托管执行：维护重心从Worker转向任务契约" sub="Qoder Cloud Agents是本章服务化案例；具体承载范围以服务约定为准"/>
    <DiagramZone x={45} y={115} w={310} h={285} title="企业保留" hue="paper">
      <Card x={65} y={155} w={270} h={55} title="目标 / 身份 / 工具与数据" hue="blue"/>
      <Card x={65} y={255} w={270} h={55} title="Task / 审批 / 业务Verifier" hue="sage"/>
      <Caption x={200} y={370}>补丁、测试和扫描结果交叉验收</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={285} title="平台约定范围内托管" hue="lavender">
      <Card x={450} y={155} w={280} h={55} title="Harness / Session推进" hue="lavender"/>
      <Card x={450} y={255} w={280} h={55} title="工具运行 / 隔离执行资源" hue="peach"/>
      <Caption x={590} y={370}>产生事件、变更文件与执行结果</Caption>
    </DiagramZone>
    <Arrow points={[[355,182],[425,182]]} label="委派目标"/>
    <Arrow points={[[425,340],[390,340],[390,445],[200,445],[200,400]]} label="交付证据"/>
    <Caption x={550} y={462}>平台不能替企业批准生产发布</Caption>
  </>;
}

function Objects() {
  return <>
    <Heading title="托管四对象：定义可复用，执行单独绑定" sub="业务task_id与云session_id必须映射，才能把一次执行和业务目标关联"/>
    <DiagramZone x={55} y={115} w={290} h={110} title="Agent · 行为定义" hue="lavender">
      <Caption x={200} y={163}>模型 / System / Tool / Skill</Caption><Caption x={200} y={199}>一个定义可以创建多个Session</Caption>
    </DiagramZone>
    <DiagramZone x={455} y={115} w={290} h={110} title="Environment · 运行模板" hue="peach">
      <Caption x={600} y={163}>容器 / 依赖 / 资源 / 凭证</Caption><Caption x={600} y={199}>声明能访问的系统与网络</Caption>
    </DiagramZone>
    <Card x={285} y={290} w={230} h={70} title="Session · 本次执行" sub="Agent + Environment + 目标" hue="blue"/>
    <Arrow points={[[200,225],[200,325],[285,325]]}/><Arrow points={[[600,225],[600,325],[515,325]]}/>
    <Card x={55} y={398} w={200} h={55} title="业务Task" sub="独立状态与成功标准" hue="yellow"/>
    <Card x={545} y={398} w={200} h={55} title="Event输入与输出" sub="消息 / 工具 / 进度 / 状态" hue="sage"/>
    <Arrow points={[[255,425],[330,425],[330,360]]}/><Arrow points={[[470,360],[470,425],[545,425]]}/>
  </>;
}

function Events({paused}:{paused:boolean}) {
  return <>
    <Heading title="可靠事件消费：先建连接，再发任务，处理后记游标" sub="原文说明新SSE连接只收建连后的事件；历史漏项用列表接口补读"/>
    <StepBadge x={125} y={112} num={1}/><StepBadge x={400} y={112} num={2}/><StepBadge x={675} y={112} num={3}/>
    <Card x={45} y={145} w={160} h={65} title="建立SSE订阅" sub="确认连接成功" hue="blue"/>
    <Card x={320} y={145} w={160} h={65} title="发送user.message" sub="目标进入Session" hue="lavender"/>
    <Card x={595} y={145} w={160} h={65} title="消费执行事件" sub="工具 / 状态 / 产物" hue="sage"/>
    <Arrow points={[[205,177],[320,177]]}/><Arrow points={[[480,177],[595,177]]}/>
    <Card x={595} y={330} w={160} h={65} title="处理成功后" sub="保存event_id" hue="yellow"/>
    <Card x={320} y={330} w={160} h={65} title="断线续接并去重" sub="Last-Event-ID" hue="blue"/>
    <Arrow points={[[675,210],[675,330]]}/><Arrow points={[[595,362],[480,362]]}/>
    <Arrow points={[[400,330],[400,265],[675,265],[675,210]]} label="继续消费" animated paused={paused}/>
    <DiagramZone x={45} y={310} w={210} h={115} title="业务完成另判" hue="peach">
      <Caption x={150} y={355}>idle只表示回合结束</Caption><Caption x={150} y={393}>产物 + 测试 + 扫描验收</Caption>
    </DiagramZone>
    <Caption y={465}>提交超时先核对服务端状态，避免重复修复或重复提交</Caption>
  </>;
}

function CloudAssembly() {
  return <>
    <Heading title="云产品：从任务契约装配共享资源" sub="AgentCore在本章既是原生创建入口，也是多源Agent管理平台的案例"/>
    <Card x={270} y={105} w={260} h={60} title="版本化Agent定义" sub="目标、指令、输入输出、边界" hue="lavender"/>
    <DiagramZone x={45} y={235} w={225} h={165} title="编排需要的资源" hue="blue">
      <Tiny x={157} y={280} w={170} label="Model / Knowledge"/><Tiny x={157} y={335} w={170} label="Memory / Tool / Skill"/>
      <Caption x={157} y={380}>限定数据与能力范围</Caption>
    </DiagramZone>
    <DiagramZone x={287} y={235} w={225} h={165} title="生产执行基础" hue="peach">
      <Tiny x={400} y={280} w={170} label="Runtime / Sandbox"/><Tiny x={400} y={335} w={170} label="Workspace / Channel"/>
      <Caption x={400} y={380}>确认隔离、恢复和资源</Caption>
    </DiagramZone>
    <DiagramZone x={530} y={235} w={225} h={165} title="平台控制与质量" hue="sage">
      <Tiny x={642} y={280} w={170} label="Identity / Credential"/><Tiny x={642} y={335} w={170} label="Trace / Evaluation"/>
      <Caption x={642} y={380}>限制权限并保留质量事实</Caption>
    </DiagramZone>
    <path d="M400 165V200H157V235M400 200V235M400 200H642V235" fill="none" stroke="#59446a" strokeWidth="2"/>
    <Caption y={459}>同一界面配置不等于同一架构层；具体版本与地域能力仍需确认</Caption>
  </>;
}

function Gates() {
  return <>
    <Heading title="可调用版本和合格任务，分别经过两道门" sub="资源配置、策略与模型共同版本化；外部副作用另有幂等、审批与补偿条件"/>
    <DiagramZone x={45} y={120} w={310} h={280} title="定义进入业务前" hue="blue">
      <Card x={65} y={160} w={270} h={55} title="固定定义与资源引用" sub="模型 / 工具 / 环境 / 策略" hue="blue"/>
      <Arrow points={[[200,215],[200,270]]}/>
      <Card x={65} y={270} w={270} h={60} title="评估 / 安全 / 发布准入" sub="保留回滚版本" hue="sage"/>
      <Caption x={200} y={376}>通过 → 这个版本可被调用</Caption>
    </DiagramZone>
    <DiagramZone x={445} y={120} w={310} h={280} title="一次执行结束后" hue="yellow">
      <Card x={465} y={160} w={270} h={55} title="Task关联执行事实" sub="Version / Event / Trace / Artifact" hue="yellow"/>
      <Arrow points={[[600,215],[600,270]]}/>
      <Card x={465} y={270} w={270} h={60} title="业务Verifier核验" sub="真实系统状态与成功标准" hue="sage"/>
      <Caption x={600} y={376}>通过 → 本次Task形成Outcome</Caption>
    </DiagramZone>
    <Arrow points={[[355,245],[445,245]]} label="调用版本"/>
    <Caption y={458}>调优产生的新模型或Harness配置，还要回到左侧门禁再上线</Caption>
  </>;
}

function Federation() {
  return <>
    <Heading title="平台统一公共事实，不强改每个Agent的内部实现" sub="目标架构示意：不能据此推断AgentScope、QwenPaw与QCA已经有现成直连"/>
    {[
      {x:45,title:'平台原生',sub:'资源装配定义'},
      {x:235,title:'框架Workload',sub:'保留自建循环'},
      {x:425,title:'SDK Worker',sub:'保留产品化Harness'},
      {x:615,title:'远程 / SaaS',sub:'按契约返回事实'},
    ].map(p=><g key={p.title}>
      <Card x={p.x} y={115} w={140} h={65} title={p.title} sub={p.sub} hue="lavender"/>

    </g>)}
    <path d="M115 180V215H740V250M305 180V215M495 180V215M685 180V215" fill="none" stroke="#59446a" strokeWidth="2"/>
    <DiagramZone x={45} y={250} w={710} h={170} title="Agent Platform · 公共对象与接入契约" hue="paper">
      <Card x={65} y={290} w={200} h={60} title="目录 / 身份 / 租户" sub="Owner、权限、资源边界" hue="blue"/>
      <Card x={300} y={290} w={200} h={60} title="版本 / Task / Session" sub="可追溯到实际执行配置" hue="yellow"/>
      <Card x={535} y={290} w={200} h={60} title="Event / Artifact / Outcome" sub="过程、产物与业务结果" hue="sage"/>
      <Caption x={400} y={396}>远程Agent若只返回一句结论，无法进入统一质量闭环</Caption>
    </DiagramZone>
    <Caption y={466}>执行可留在企业集群、个人工作区、平台托管域或远程服务</Caption>
  </>;
}

function Choice() {
  return <>
    <Heading title="构建入口按责任选择，交付清单按任务核验" sub="四类入口可以组合；多源平台承接它们，不构成第五档升级路线"/>
    <DiagramZone x={45} y={115} w={340} h={285} title="根据真实限制选入口" hue="paper">
      <Caption x={215} y={165}>需要改Loop / Context → 框架</Caption>
      <Caption x={215} y={230}>现成扩展点够用 → 产品化Harness</Caption>
      <Caption x={215} y={295}>接受运行托管 → Managed Agents</Caption>
      <Caption x={215} y={360}>需要资源装配 → 云产品入口</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={115} w={330} h={285} title="所有入口都要交付" hue="sage">
      <Tiny x={590} y={165} w={260} label="任务契约 / 身份与权限策略"/>
      <Tiny x={590} y={225} w={260} label="状态 / 事件 / 环境 / 产物契约"/>
      <Tiny x={590} y={285} w={260} label="Verifier / 评估基线 / 回滚方案"/>
      <Caption x={590} y={359}>模型、配置与资源版本可追溯</Caption>
    </DiagramZone>
    <Caption y={450}>后续三章展开：任务怎样推进 → 每轮看什么 → 行动怎样获准与验证</Caption>
    <SourceLink x={400} y={480} url={source}>原文3.1—3.7：构建路径与责任边界</SourceLink>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch03-overview':[{label:'漏洞修复交付断层与五个可点击工程问题',render:(_paused,select)=><Overview select={select}/>}],
  'llm-ch03-boundaries':[
    {label:'一次模型调用与Harness执行证据链对照',render:()=> <PromptGap/>},
    {label:'Harness Runtime Sandbox三层责任解剖',render:()=> <Responsibility/>},
    {label:'报告 补丁 生产发布三种任务契约与授权范围',render:()=> <Contract/>},
  ],
  'llm-ch03-framework':[
    {label:'框架基础抽象与企业任务语义的内部组成',render:()=> <Framework/>},
    {label:'按缺口组合计划门禁 信息卸载与执行隔离',render:()=> <Compose/>},
    {label:'自建服务的租约 共享状态与租户工作区边界',render:()=> <Distributed/>},
  ],
  'llm-ch03-productized':[
    {label:'CLI SDK 工作区助手的发起者 状态与事件边界',render:()=> <Entrances/>},
    {label:'SDK权限回调与拒绝 超时 环境约束机制',render:()=> <Permission/>},
    {label:'Session历史与任务 文件 凭证 外部事实拆分',render:()=> <StateSplit/>},
    {label:'QwenPaw工作区复用 企业外围控制与已知限制',render:()=> <Workspace/>},
  ],
  'llm-ch03-managed':[
    {label:'Managed Agents平台托管与企业保留责任',render:()=> <Managed/>},
    {label:'Agent Environment Session Event绑定关系',render:()=> <Objects/>},
    {label:'SSE订阅 发送 消费 保存游标与断线续接闭环',render:paused=> <Events paused={paused}/>},
  ],
  'llm-ch03-platform':[
    {label:'云Agent从定义装配编排 执行与控制面资源',render:()=> <CloudAssembly/>},
    {label:'版本发布准入与本次任务Outcome的双门禁',render:()=> <Gates/>},
    {label:'多源Agent保留内部实现 共享平台公共对象',render:()=> <Federation/>},
    {label:'四类入口责任选择与全部入口共同交付物',render:()=> <Choice/>},
  ],
};
