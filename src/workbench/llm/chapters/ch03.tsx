import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,MetricStrip,IsoActorPlatform,IsoCubeBlock,IsoFlow,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-03.html';
const guide='https://aliyun.github.io/ai-agent-handbook/build/';
export const sourceUrls:string[]=[guide,source];

export const lessons:Lesson[]=[
  {
    id:'ch03-overview',title:'本章导读',scene:'llm-ch03-overview',isOverview:true,sourceUrl:guide,
    steps:[{
      title:'模型会修漏洞，谁负责把修复交付？',anchor:'拆开工程边界',
      lead:'四类入口分配实现责任，不代表成熟度高低。',
      points:[
        {label:'先定目标',text:'报告、补丁、合并请求、发布是不同授权'},
        {label:'再选入口',text:'比较定制深度、数据位置和维护责任'},
        {label:'仍需验收',text:'托管执行与平台发布都不能替代业务成功'},
      ],takeaway:'先定任务、权限和验收契约，再决定哪些保障自建、复用或托管。',
    }],
  },
  {
    id:'ch03-boundaries',title:'3.1 编排职责边界',scene:'llm-ch03-boundaries',sourceUrl:source+'#_3-1-agent-model-harness',
    steps:[
      {title:'长提示词，补不上工程边界',anchor:'再分运行隔离',lead:'Harness 把模型判断接入可执行、可验证的过程。',points:[{label:'模型局限',text:'窗口有限，不能证明外部动作已经完成'},{label:'新增保障',text:'权威状态、执行检查、恢复与完成验证'},{label:'任务例子',text:'修复漏洞必须交出补丁、测试与扫描证据'}],takeaway:'把禁止动作写进权限与环境策略，并用失败用例确认实际被拦截。'},
      {title:'一个产品可以覆盖多层，责任仍要拆开',anchor:'先定任务契约',lead:'编排决定怎么做，运行承载过程，沙箱限制影响。',points:[{label:'Harness',text:'准备信息、选择能力、推进步骤并验证'},{label:'Runtime',text:'调度进程，承载等待和故障恢复'},{label:'Sandbox',text:'限制文件、进程、网络、凭证与资源'}],takeaway:'逐层明确数据位置、恢复责任与迁移接口，即使这些能力来自同一 SDK。'},
      {title:'先固定任务契约，再挑构建入口',anchor:'进入代码构建',lead:'同一个修复目标，允许影响的系统可以完全不同。',points:[{label:'只读分析',text:'只产报告，不触碰仓库与外部系统'},{label:'生成变更',text:'隔离区改代码、跑测试并创建合并请求'},{label:'生产发布',text:'另需明确授权、审批与发布验收'}],takeaway:'任务契约列出交付物与禁止动作；扩大到生产发布必须另行授权。'},
    ],
  },
  {
    id:'ch03-framework',title:'3.2 高代码自主构建',scene:'llm-ch03-framework',sourceUrl:source+'#_3-2-基于高代码框架自主构建-harness',
    steps:[
      {title:'框架给零件，团队定义任务语义',anchor:'按缺口加能力',lead:'需要改循环或上下文策略时，代码级控制更有价值。',points:[{label:'最小起点',text:'模型、工作区、用户与 Session 身份'},{label:'团队控制',text:'审批时机、重试规则、状态迁移与成功证据'},{label:'框架不包办',text:'隔离、恢复、安全、评估仍需明确实现'}],takeaway:'需要修改循环或上下文策略时选框架，并安排团队维护组合行为。'},
      {title:'按成功标准叠加能力，而非全部开启',anchor:'补齐服务边界',lead:'新增部件应补上具体缺口，并能单独验证。',points:[{label:'先计划',text:'Plan Mode 配合审批，未批准不写代码'},{label:'控信息',text:'压缩消息，大结果卸载到工作区'},{label:'控执行',text:'命令进入沙箱，策略限制网络与凭证'}],takeaway:'每增加一项能力，补一项审批、卸载或隔离的契约检查。'},
      {title:'单机能跑，离多人在线服务还差一圈',anchor:'复用成熟内核',lead:'共享状态与执行租约让任务跨过进程失效。',points:[{label:'接入层',text:'身份、租户、配额与任务排队'},{label:'执行层',text:'Worker 读取共享状态，按租约接续任务'},{label:'环境层',text:'按租户隔离工作区，使用短时凭证'},{label:'恢复边界',text:'Harness 定恢复契约，Runtime 落实存储调度'}],takeaway:'同一 Task 由持租约者推进，Worker 失效后先查接点和外部结果。'},
    ],
  },
  {
    id:'ch03-productized',title:'3.3 产品复用',scene:'llm-ch03-productized',sourceUrl:source+'#_3-3-复用产品化的-harness',
    steps:[
      {title:'CLI、SDK、工作区助手，交付入口不同',anchor:'先看权限回调',lead:'复用成熟工作方式，同时明确谁发起和保存状态。',points:[{label:'CLI',text:'人直接在工作区发起任务并查看过程'},{label:'SDK',text:'宿主应用发起、消费事件并处理权限'},{label:'工作区助手',text:'跨入口延续 Memory、Skill 与工作区'}],takeaway:'按发起者、事件消费者和状态范围选 CLI、SDK 或持续工作区。'},
      {title:'SDK 嵌入：预授权读取，修改交给审批',anchor:'核对恢复材料',lead:'权限回调必须挡住实际调用，而不只是弹提示。',points:[{label:'工具集合',text:'tools 限制可用能力，读取可预授权'},{label:'审批回调',text:'展示真实输入，拒绝、取消、超时均拒绝'},{label:'环境约束',text:'工作区不注入生产凭证，并阻断发布网络'},{label:'结果验收',text:'result 保存为运行结果，补丁测试另行核验'}],takeaway:'拒绝、取消和超时都终止本次调用；发布网络与生产凭证另外收紧。'},
      {title:'Session 可续接，文件和业务状态未必可恢复',anchor:'看持续工作区',lead:'会话记录只是恢复材料之一，不能当完整检查点。',points:[{label:'会话存储',text:'保存历史，不包含认证、文件快照或 Task 状态'},{label:'独立保存',text:'任务、产物、快照、凭证和 Outcome 分别管理'},{label:'失效恢复',text:'核对已执行动作与外部状态，再决定续跑'}],takeaway:'恢复前同时取回会话、任务、文件与外部结果，再选择续跑或重试。'},
      {title:'工作区的连续体验，不等于企业强隔离',anchor:'改为托管执行',lead:'多入口共享记忆便利，也扩大了状态和凭证边界。',points:[{label:'复用内容',text:'QwenPaw 工作区承载配置、Memory 和 Skill'},{label:'实际限制',text:'后台子 Agent 中断后不支持自动恢复'},{label:'隔离条件',text:'沙箱要启用约束，Hub 不等于强多租户'},{label:'企业补齐',text:'身份、审批、Task、审计与 Outcome 控制'}],takeaway:'启用沙箱约束，分离用户工作区与凭证，再验证恢复和多租户要求。'},
    ],
  },
  {
    id:'ch03-managed',title:'3.4 托管任务与验收',scene:'llm-ch03-managed',sourceUrl:source+'#_3-4-基于模型构建-agent',
    steps:[
      {title:'托管减少 Worker 维护，保留企业责任',anchor:'绑定四个对象',lead:'服务承担约定范围的循环与环境，企业定义成功。',points:[{label:'平台承担',text:'基础 Loop、Session 推进与隔离运行资源'},{label:'企业承担',text:'身份、工具、业务状态、审批与验收'},{label:'适用条件',text:'异步、批量和计划任务，可接受托管边界'}],takeaway:'把托管范围写进服务约定，企业保留 Task、审批与 Verifier。'},
      {title:'四个对象，把定义与一次执行分开',anchor:'可靠消费事件',lead:'Agent 可复用，Session 把定义、环境与本次目标绑定。',points:[{label:'Agent',text:'模型、指令、工具和 Skill 等版本化定义'},{label:'Environment',text:'依赖、资源、启动配置与受控凭证'},{label:'Session',text:'一次执行关联业务 task_id'},{label:'Event',text:'输入、工具、状态和结果回传应用'}],takeaway:'保存业务 task_id 与云 session_id 映射，关联产物、审批和 Outcome。'},
      {title:'先订阅再发送，断线按游标恢复',anchor:'装配共享资源',lead:'事件流是过程事实，idle 只说明当前回合结束。',animated:true,points:[{label:'发起顺序',text:'确认 SSE 订阅建立，再发送任务消息'},{label:'恢复顺序',text:'处理后保存事件 ID，续接并去重'},{label:'补漏核对',text:'历史分页补读，提交超时先查服务端'},{label:'完成判断',text:'以产物、测试、扫描和业务状态验收'}],takeaway:'事件处理完成后才记游标；提交超时先查询服务端，避免重复执行。'},
    ],
  },
  {
    id:'ch03-platform',title:'3.5 云入口与多源平台',scene:'llm-ch03-platform',sourceUrl:source+'#_3-5-使用云产品快速构建-agent',
    steps:[
      {title:'云产品装配资源，也要从任务反推',anchor:'检查两道门禁',lead:'创建入口减少集成成本，但不替企业决定权限。',points:[{label:'组合资源',text:'模型、知识、工具、凭证和环境按需引用'},{label:'保留层次',text:'编排、执行基础与控制面职责分开'},{label:'版本核实',text:'地域、版本与隔离恢复能力逐项确认'}],takeaway:'按版本、地域和企业策略，逐项验证隔离、恢复与权限条件。'},
      {title:'发布可调用，与任务完成是两道门',anchor:'统一多源事实',lead:'版本准入验证定义，业务验收验证本次实际结果。',points:[{label:'发布之前',text:'固定定义、资源和策略版本，经评估准入'},{label:'运行之后',text:'关联 Task、Trace 和 Artifact，核对真实结果'},{label:'改版之后',text:'回归、安全检查、灰度与回滚约束上线'}],takeaway:'发布锁定定义与资源，Task 验收查询本次真实结果，两道门分别实现。'},
      {title:'平台纳管多种来源，不统一内部循环',anchor:'选择够用入口',lead:'Agent Platform 统一公共契约，不是第五类构建入口。',points:[{label:'接入来源',text:'原生定义、框架、SDK Worker 与远程服务'},{label:'公共对象',text:'租户身份、版本、Task、事件、产物与结果'},{label:'质量条件',text:'远程 Agent 也要交付可验收事实'},{label:'证据边界',text:'多源直连图是目标架构，不等于已发布连接'}],takeaway:'逐一验证接入协议、身份和证据契约，再把异构 Agent 纳入平台。'},
      {title:'选择最低充分入口，交出可追溯的责任清单',anchor:'进入任务契约',lead:'深度定制、数据边界和维护能力共同决定入口。',points:[{label:'代码控制',text:'需改 Loop 或 Context，优先评估框架'},{label:'成熟复用',text:'扩展点够用，复用产品化 Harness'},{label:'托管资源',text:'接受运行数据边界，评估服务或云入口'},{label:'共同交付',text:'模型、配置、环境、策略、评估共同版本化'}],takeaway:'锁定模型、行为、资源与评估版本，平台汇聚证据，业务方作最终验收。'},
    ],
  },
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="模型会写补丁，谁负责把它变成可信交付？" sub="先确定允许交付报告、补丁还是发布，再选择由谁实现工程保障"/>
    <ArtifactWindow x={50} y={108} w={700} h={99} title="payment-service · 修复契约" hue="paper">
      <SlotTape x={73} y={154} cells={[
        {text:'高危依赖',w:157,hue:'peach'},
        {text:'补丁与测试',w:165,hue:'blue'},
        {text:'安全扫描',w:165,hue:'sage'},
        {text:'禁止自行发布',w:165,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <Card x={50} y={242} w={220} h={75} title="提示词以外还缺哪些保障？" sub="3.1 把编排、承载、隔离拆开" hue="lavender" onClick={jump('ch03-boundaries')}/>
    <Card x={290} y={242} w={220} h={75} title="需要改循环，该由谁写？" sub="3.2 AgentScope 与代码控制" hue="blue" onClick={jump('ch03-framework')}/>
    <Card x={530} y={242} w={220} h={75} title="复用助手就不用管恢复？" sub="3.3 CLI、SDK 与工作区助手" hue="sage" onClick={jump('ch03-productized')}/>
    <Card x={170} y={357} w={220} h={75} title="交给云执行，还剩什么责任？" sub="3.4 托管对象与事件消费" hue="peach" onClick={jump('ch03-managed')}/>
    <Card x={410} y={357} w={220} h={75} title="不同来源怎样共同交付？" sub="3.5 云构建与多源平台" hue="yellow" onClick={jump('ch03-platform')}/>
    <Caption y={473}>四类入口分配实现责任，不是从低到高的升级阶梯</Caption>
  </>;
}

function PromptGap() {
  return <>
    <Heading title="一条“修复完成”，不能证明仓库发生了什么" sub="模型提出判断；Harness 把判断接到权威状态、受控动作和验收证据"/>
    <ArtifactWindow x={50} y={116} w={280} h={295} title="仅有模型调用" hue="lavender">
      <Caption x={190} y={180}>目标：修复高危依赖</Caption>
      <Card x={75} y={211} w={230} h={58} title="生成修改建议" hue="lavender"/>
      <Arrow points={[[190,273],[190,309]]}/>
      <VerdictBadge x={86} y={320} ok={false} text="没有变更或检查凭据"/>
      <Caption x={190} y={382}>停止输出只是停止生成</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={390} y={116} w={360} h={295} title="具备工程保障的任务" hue="sage">
      <SlotTape x={413} y={174} cells={[
        {text:'Task 状态',w:156,hue:'yellow'},
        {text:'当前 Context',w:156,hue:'blue'}
      ]}/>
      <Arrow points={[[569,220],[569,254]]}/>
      <SlotTape x={413} y={259} cells={[
        {text:'授权后执行',w:156,hue:'peach'},
        {text:'核验真实结果',w:156,hue:'sage'}
      ]}/>
      <Caption x={570} y={352}>补丁、测试、安全扫描有稳定引用</Caption>
      <Caption x={570} y={382}>缺少扫描证据 → 继续验证</Caption>
    </ArtifactWindow>
    <Arrow points={[[334,263],[385,263]]}/>
    <Caption y={467}>Prompt 表达规则，状态机、策略与 Verifier 负责落实规则</Caption>
  </>;
}

function Responsibility() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="逻辑边界不能被一个 SDK 名称吞掉" sub="编排决定下一步；运行时让任务持续；沙箱限定这一步的真实影响"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={239} unit={25} dx={2} dy={2} title="Harness" glyph="model" spec="组织 Context / 推进 Loop"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={239} unit={25} dx={2} dy={2} title="Runtime" glyph="server" tone="sage" spec="排队 / 等待 / 恢复"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={239} unit={25} dx={2} dy={2} title="Sandbox" glyph="shield" tone="peach" spec="文件 / 网络 / 凭据"/>
    <IsoFlow originY={280} unit={25} points={[point(202,253),point(352,253)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,253),point(597,253)]} active arrow paused/>
    <ArtifactWindow x={53} y={350} w={694} h={90} title="故障发生时要分别追问" hue="paper">
      <SlotTape x={75} y={394} cellH={31} cells={[
        {text:'选错动作？看编排',w:216,hue:'lavender'},
        {text:'中断丢进度？看运行',w:216,hue:'blue'},
        {text:'越界访问？看隔离',w:216,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Caption y={475}>一个产品可覆盖多层；数据位置、迁移成本与责任仍须逐层明确</Caption>
  </>;
}

function Contract() {
  return <>
    <Heading title="“修漏洞”只有三个字，授权范围却可以差很远" sub="输入、产物、禁止动作、审批和成功证据先落成任务契约"/>
    <StepBadge x={155} y={109} num={1}/>
    <StepBadge x={400} y={109} num={2}/>
    <StepBadge x={645} y={109} num={3}/>
    <ArtifactWindow x={50} y={145} w={210} h={270} title="只交分析报告" hue="blue">
      <SlotTape x={68} y={204} cells={[
        {text:'读依赖',w:87,hue:'blue'},
        {text:'写报告',w:87,hue:'sage'}
      ]}/>
      <Caption x={155} y={286}>风险与修复建议</Caption>
      <VerdictBadge x={79} y={321} ok={false} text="无代码写权限"/>
      <Caption x={155} y={385}>验收：结论与引用</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={295} y={145} w={210} h={270} title="形成可审批变更" hue="sage">
      <SlotTape x={313} y={204} cells={[
        {text:'隔离改动',w:87,hue:'yellow'},
        {text:'跑测试',w:87,hue:'sage'}
      ]}/>
      <Caption y={286}>补丁、测试、安全扫描</Caption>
      <VerdictBadge x={324} y={321} ok={false} text="不授予生产发布"/>
      <Caption y={385}>验收：变更与证据</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={540} y={145} w={210} h={270} title="目标包含生产发布" hue="peach">
      <SlotTape x={558} y={204} cells={[
        {text:'责任人批',w:87,hue:'yellow'},
        {text:'受控发布',w:87,hue:'peach'}
      ]}/>
      <Caption x={645} y={286}>对象、版本、窗口与回滚</Caption>
      <VerdictBadge x={569} y={321} ok text="核对真实部署状态"/>
      <Caption x={645} y={385}>验收：批准与生效</Caption>
    </ArtifactWindow>
    <Caption y={468}>三个合同分别够用，不允许模型自行把左侧目标扩张到右侧</Caption>
  </>;
}

function Framework() {
  return <>
    <Heading title="AgentScope 给构建材料，团队写自己的任务规则" sub="需要改变 Loop、Context 或状态语义时，代码级控制才体现价值"/>
    <ArtifactWindow x={52} y={115} w={330} h={296} title="HarnessAgent · 最小构造" hue="blue">
      <SlotTape x={74} y={171} cells={[
        {text:'Model',w:141,hue:'lavender'},
        {text:'Workspace',w:141,hue:'yellow'}
      ]}/>
      <Caption x={217} y={254}>RuntimeContext</Caption>
      <SlotTape x={74} y={278} cells={[
        {text:'userId',w:141,hue:'peach'},
        {text:'sessionId',w:141,hue:'blue'}
      ]}/>
      <Caption x={217} y={381}>这四项能起步，不能代替完整服务</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={115} w={318} h={296} title="团队实现的行为契约" hue="lavender">
      <Card x={450} y={167} w={278} h={50} title="扫描失败：重试、改补丁还是转人工？" hue="yellow"/>
      <Card x={450} y={244} w={278} h={50} title="计划未批准：拒绝编辑工具" hue="peach"/>
      <Card x={450} y={321} w={278} h={50} title="报告齐全：按业务成功标准验收" hue="sage"/>
    </ArtifactWindow>
    <Arrow points={[[386,260],[425,260]]}/>
    <Caption y={467}>高代码的代价是维护组合行为、安全、状态恢复与评估基线</Caption>
  </>;
}

function Compose() {
  return <>
    <Heading title="围绕一个缺口加能力，再验证它真的挡得住" sub="同一个漏洞修复任务：写前门禁、信息减负与执行隔离各补不同短板"/>
    <ArtifactWindow x={48} y={122} w={218} h={286} title="写前要计划" hue="yellow">
      <SlotTape x={65} y={180} cells={[
        {text:'只读',w:91,hue:'blue'},
        {text:'PLAN.md',w:91,hue:'yellow'}
      ]}/>
      <Arrow points={[[156,226],[156,263]]}/>
      <VerdictBadge x={76} y={271} ok={false} text="未批不能 Edit"/>
      <Caption x={157} y={351}>Plan Mode + Permission</Caption>
      <Caption x={157} y={383}>批准后才开放写工具</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={122} w={218} h={286} title="扫描结果太大" hue="blue">
      <BudgetBar x={308} y={182} w={182} segments={[{label:'长结果',ratio:100,hue:'peach'}]}/>
      <Arrow points={[[399,220],[399,263]]}/>
      <SlotTape x={308} y={270} cells={[
        {text:'摘要',w:91,hue:'sage'},
        {text:'文件引用',w:91,hue:'yellow'}
      ]}/>
      <Caption y={351}>Compaction + Eviction</Caption>
      <Caption y={383}>原件仍在外部可查</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={122} w={218} h={286} title="命令不能影响生产" hue="peach">
      <SlotTape x={551} y={180} cells={[
        {text:'隔离目录',w:91,hue:'blue'},
        {text:'测试命令',w:91,hue:'sage'}
      ]}/>
      <Arrow points={[[642,226],[642,263]]}/>
      <VerdictBadge x={561} y={271} ok={false} text="无生产 Secret"/>
      <Caption x={643} y={351}>Sandbox + 网络策略</Caption>
      <Caption x={643} y={383}>不靠提示词自觉守界</Caption>
    </ArtifactWindow>
    <Caption y={468}>稳定步骤变成 Tool、脚本或策略，模型保留需要权衡的判断</Caption>
  </>;
}

function Distributed() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'任务身份',value:'按租户绑定'},{label:'同时推进者',value:'持租约者',tone:'sage'},{label:'恢复依据',value:'外置状态',tone:'yellow'}]}/>
    <Caption y={103}>本地 Harness 服务化：补上接入、调度、共享事实与隔离环境</Caption>
    <IsoActorPlatform x={0} y={0} originX={140} originY={225} unit={22} count={3} label="多租户入口"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={218} unit={25} dx={2} dy={2} title="队列" glyph="queue" spec="Task / 租约" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={218} unit={25} dx={2} dy={2} title="Worker" glyph="server" spec="自建 Harness"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={387} unit={24} dx={2} dy={2} title="共享状态" glyph="db" spec="Plan / Session / Artifact" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={387} unit={24} dx={2} dy={2} title="工作区" glyph="shield" spec="租户独立可写层" tone="peach"/>
    <IsoFlow originY={280} unit={25} points={[point(205,243),point(352,243)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,243),point(597,243)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(400,272),point(400,325)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(645,272),point(645,325)]} active arrow paused/>
    <Caption x={162} y={377}>实例失效后先核对</Caption><Caption x={162} y={404}>安全点与外部结果</Caption>
    <Caption y={478}>Harness 定义恢复语义；Runtime 落实物理存储、调度与容灾</Caption>
  </>;
}

function Entrances() {
  return <>
    <Heading title="成熟 Harness 可以复用，应用入口并不相同" sub="判断谁发起、谁消费事件、哪份状态可跨入口延续"/>
    <ArtifactWindow x={48} y={123} w={218} h={285} title="Qoder CLI" hue="blue">
      <SlotTape x={66} y={178} cells={[
        {text:'开发者',w:90,hue:'blue'},
        {text:'项目目录',w:90,hue:'yellow'}
      ]}/>
      <Caption x={157} y={263}>终端直接发起任务</Caption>
      <Card x={67} y={307} w={180} h={56} title="在工作区查看并干预" hue="blue"/>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={123} w={218} h={285} title="Qoder Agent SDK" hue="lavender">
      <SlotTape x={309} y={178} cells={[
        {text:'宿主应用',w:90,hue:'lavender'},
        {text:'Session',w:90,hue:'blue'}
      ]}/>
      <Caption y={263}>应用提交目标与选项</Caption>
      <Card x={310} y={307} w={180} h={56} title="应用消费事件与权限回调" hue="lavender"/>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={123} w={218} h={285} title="QwenPaw 工作区助手" hue="sage">
      <SlotTape x={552} y={178} cells={[
        {text:'多 Channel',w:90,hue:'sage'},
        {text:'Workspace',w:90,hue:'yellow'}
      ]}/>
      <Caption x={643} y={263}>Memory、Skill 跨入口延续</Caption>
      <Card x={553} y={307} w={180} h={56} title="围绕持续工作区使用" hue="sage"/>
    </ArtifactWindow>
    <Caption y={470}>产品 Session 与运行结果，都不能自行替代企业 Task 与 Outcome</Caption>
  </>;
}

function Permission() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="权限回调必须挡在真实工具动作前" sub="tools 限制可用工具；allowedTools 只预授权读取和检索"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={225} unit={25} dx={2} dy={2} title="CLI Loop" glyph="model" spec="提出 Edit / Bash"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={225} unit={25} dx={2} dy={2} title="宿主审批" glyph="shield" tone="yellow" spec="canUseTool 实际输入"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={225} unit={25} dx={2} dy={2} title="受控目录" glyph="memory" tone="ghost" spec="未批准不可写"/>
    <IsoFlow originY={280} unit={25} points={[point(202,240),point(352,240)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,240),point(597,240)]} active arrow paused muted dashed/>
    <ArtifactWindow x={52} y={342} w={330} h={93} title="拒绝 / 取消 / 超时" hue="peach"><VerdictBadge x={91} y={391} ok={false} text="本次工具操作终止"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={342} w={318} h={93} title="即使获准，也不突破环境" hue="sage"><Caption x={589} y={397}>无生产凭证，发布网络不可达</Caption></ArtifactWindow>
    <Caption y={474}>result 先保存为运行结果，再依据 Diff、测试、安全扫描判断交付</Caption>
  </>;
}

function StateSplit() {
  return <>
    <Heading title="恢复 Session，只取回了任务世界的一部分" sub="Transcript 不包含认证、应用配置、文件快照和完整业务状态"/>
    <ArtifactWindow x={50} y={116} w={250} h={298} title="外部 Session Store" hue="blue">
      <SlotTape x={70} y={174} cells={[
        {text:'用户消息',w:105,hue:'blue'},
        {text:'工具记录',w:105,hue:'yellow'}
      ]}/>
      <Caption x={175} y={275}>按 session_id 续接历史</Caption>
      <Caption x={175} y={323}>租户键隔离、顺序追加</Caption>
      <Caption x={175} y={371}>幂等写入与并发控制</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={350} y={116} w={400} h={298} title="恢复前仍要读取的独立事实" hue="paper">
      <SlotTape x={371} y={174} cells={[
        {text:'Task / Plan',w:178,hue:'yellow'},
        {text:'文件快照 / 产物',w:178,hue:'sage'}
      ]}/>
      <SlotTape x={371} y={256} cells={[
        {text:'当前身份与凭据',w:178,hue:'peach'},
        {text:'外部副作用结果',w:178,hue:'blue'}
      ]}/>
      <Card x={371} y={339} w={356} h={47} title="核对后再选 Resume、Retry 或转人工" hue="sage"/>
    </ArtifactWindow>
    <Caption y={469}>“最后一次调用已提交但结果未知”需要查证，不能靠读到历史就重放</Caption>
  </>;
}

function Workspace() {
  return <>
    <Heading title="共享工作区让使用连续，企业隔离要另外建立" sub="QwenPaw 的多入口、Cron 与后台子任务，仍有各自恢复与隔离条件"/>
    <SlotTape x={77} y={113} cells={[
        {text:'Web / 桌面',w:215,hue:'blue'},
        {text:'CLI / TUI',w:215,hue:'lavender'},
        {text:'消息 Channel',w:215,hue:'sage'}
      ]}/>
    <Arrow points={[[400,159],[400,196]]}/>
    <ArtifactWindow x={52} y={201} w={425} h={218} title="同一个 Agent Workspace" hue="sage">
      <SlotTape x={73} y={255} cells={[
        {text:'配置 / Memory',w:190,hue:'yellow'},
        {text:'Skill / MCP / 历史',w:190,hue:'sage'}
      ]}/>
      <Caption x={264} y={338}>Cron 在独立 Session 推进定时任务</Caption>
      <Caption x={264} y={380}>后台 Subagent 中断后不可自动恢复</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={517} y={201} w={230} h={218} title="企业外围责任" hue="peach">
      <Caption x={632} y={263}>身份、Task 与审批</Caption>
      <Caption x={632} y={311}>独立凭据与沙箱策略</Caption>
      <Caption x={632} y={359}>业务 Verifier 与审计</Caption>
      <Caption x={632} y={395}>Hub 共享不等于强隔离</Caption>
    </ArtifactWindow>
    <Caption y={468}>沙箱约束要实际启用；可部署到云端，不表示具备企业托管服务语义</Caption>
  </>;
}

function Managed() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="Qoder Cloud Agents 承担执行，企业保留成功标准" sub="自建 Worker 维护减少；身份映射、业务任务、审批与验收不会消失"/>
    <IsoActorPlatform x={0} y={0} originX={135} originY={224} unit={22} count={2} label="企业应用"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={219} unit={25} dx={2} dy={2} title="托管 Loop" glyph="model" spec="Session 持续推进"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={219} unit={25} dx={2} dy={2} title="隔离环境" glyph="shield" spec="工具执行与运行资源" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(200,242),point(352,242)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,242),point(597,242)]} active arrow paused/>
    <ArtifactWindow x={65} y={347} w={670} h={90} title="交付到企业侧，再形成业务 Outcome" hue="paper">
      <SlotTape x={86} y={392} cellH={31} cells={[
        {text:'变更文件',w:156,hue:'blue'},
        {text:'测试与扫描',w:156,hue:'sage'},
        {text:'企业审批',w:156,hue:'yellow'},
        {text:'业务验收',w:156,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Caption y={475}>委派的是约定执行能力，不是让平台替企业批准生产发布</Caption>
  </>;
}

function Objects() {
  return <>
    <Heading title="把可复用定义，与这一次具体任务分开" sub="Agent 与 Environment 先存在，Session 绑定二者，Event 承载实时输入输出"/>
    <ArtifactWindow x={52} y={117} w={310} h={119} title="Agent · 版本化行为" hue="lavender"><SlotTape x={74} y={171} cells={[
        {text:'Model / 指令',w:132,hue:'lavender'},
        {text:'Tool / Skill',w:132,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={438} y={117} w={310} h={119} title="Environment · 环境模板" hue="peach"><SlotTape x={460} y={171} cells={[
        {text:'容器 / 依赖',w:132,hue:'blue'},
        {text:'资源 / 凭据',w:132,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[208,240],[208,290],[290,290]]}/>
    <Arrow points={[[593,240],[593,290],[510,290]]}/>
    <Card x={290} y={265} w={220} h={65} title="Session · 本次执行" sub="可复用定义 + 隔离环境" hue="blue"/>
    <ArtifactWindow x={52} y={371} w={310} h={79} title="企业 Task 映射" hue="yellow"><Caption x={207} y={427}>task_id ↔ cloud session_id</Caption></ArtifactWindow>
    <ArtifactWindow x={438} y={371} w={310} h={79} title="Event 通道" hue="sage"><Caption x={593} y={427}>输入、工具、状态与结果</Caption></ArtifactWindow>
    <Arrow points={[[330,334],[330,367]]}/>
    <Arrow points={[[470,334],[470,367]]}/>
    <Caption y={477}>同一个 Agent 可服务多个 Session；审批和产物关联到具体业务 Task</Caption>
  </>;
}

function Events({paused}:{paused:boolean}) {
  return <>
    <Heading title="先订阅，再发任务；处理成功以后再提交游标" sub="SSE 的当前回合结束，与企业任务验收完成是两类状态"/>
    <StepBadge x={156} y={111} num={1}/>
    <StepBadge x={400} y={111} num={2}/>
    <StepBadge x={644} y={111} num={3}/>
    <ArtifactWindow x={48} y={148} w={218} h={135} title="订阅已建连" hue="blue"><Caption x={157} y={207}>HTTP 200</Caption><Caption x={157} y={249}>text/event-stream</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={148} w={218} h={135} title="发送任务" hue="lavender"><Caption y={207}>user.message</Caption><Caption y={249}>关联当前 Session</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={148} w={218} h={135} title="消费事件" hue="sage"><Caption x={643} y={207}>工具、状态、Artifact</Caption><Caption x={643} y={249}>处理完成 → 保存 ID</Caption></ArtifactWindow>
    <Arrow points={[[270,213],[287,213]]}/>
    <Arrow points={[[513,213],[530,213]]}/>
    <Card x={291} y={358} w={218} h={65} title="Last-Event-ID 续接" sub="遗漏历史分页补读，按 ID 去重" hue="yellow"/>
    <Arrow points={[[643,287],[643,390],[513,390]]}/>
    <Arrow points={[[400,354],[400,317],[643,317],[643,287]]} animated paused={paused}/>
    <Caption x={157} y={373}>提交超时先查服务端</Caption><Caption x={157} y={408}>不直接重复启动任务</Caption>
    <Caption y={473}>idle 仅代表回合结束；补丁、测试与扫描仍要交给企业 Verifier</Caption>
  </>;
}

function CloudAssembly() {
  return <>
    <Heading title="AgentCore 把资源装配带入统一版本与身份体系" sub="云产品的创建入口，不等于取消架构层次和企业验收责任"/>
    <ArtifactWindow x={53} y={111} w={694} h={102} title="从任务契约反推 Agent 定义" hue="lavender"><SlotTape x={75} y={161} cells={[
        {text:'目标与边界',w:216,hue:'lavender'},
        {text:'资源引用与版本',w:216,hue:'yellow'},
        {text:'输入输出与验收',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[184,217],[184,260]]}/>
    <Arrow points={[[400,217],[400,260]]}/>
    <Arrow points={[[616,217],[616,260]]}/>
    <ArtifactWindow x={48} y={264} w={218} h={157} title="编排能力" hue="blue"><Caption x={157} y={323}>Model、Knowledge、Memory</Caption><SlotTape x={67} y={352} cells={[
        {text:'Tool',w:89,hue:'blue'},
        {text:'Skill',w:89,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={264} w={218} h={157} title="生产执行" hue="peach"><Caption y={323}>Runtime 与 Sandbox</Caption><SlotTape x={310} y={352} cells={[
        {text:'Workspace',w:89,hue:'yellow'},
        {text:'Channel',w:89,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={264} w={218} h={157} title="治理质量" hue="sage"><Caption x={643} y={323}>Identity 与 Credential</Caption><SlotTape x={553} y={352} cells={[
        {text:'Trace',w:89,hue:'blue'},
        {text:'Evaluation',w:89,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Caption y={474}>具体地域、版本、隔离与恢复条件逐项确认，不能由配置界面推定</Caption>
  </>;
}

function Gates() {
  return <>
    <Heading title="版本获准调用，不表示每个任务已经成功" sub="定义的发布准入与本次任务验收各守一道门"/>
    <ArtifactWindow x={52} y={121} w={310} h={291} title="Agent 定义准入" hue="blue">
      <SlotTape x={74} y={177} cells={[
        {text:'配置',w:88,hue:'lavender'},
        {text:'资源',w:88,hue:'yellow'},
        {text:'策略',w:88,hue:'peach'}
      ]}/>
      <Arrow points={[[206,224],[206,268]]}/>
      <Card x={74} y={273} w={264} h={52} title="评估 / 安全检查 / 发布门禁" hue="sage"/>
      <Caption x={207} y={380}>通过：该版本可进入业务入口</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={438} y={121} w={310} h={291} title="一次 Task 验收" hue="yellow">
      <SlotTape x={460} y={177} cells={[
        {text:'Event',w:88,hue:'blue'},
        {text:'Trace',w:88,hue:'lavender'},
        {text:'Artifact',w:88,hue:'sage'}
      ]}/>
      <Arrow points={[[592,224],[592,268]]}/>
      <Card x={460} y={273} w={264} h={52} title="Verifier 查询真实系统与产物" hue="sage"/>
      <Caption x={593} y={380}>通过：本次任务形成业务结果</Caption>
    </ArtifactWindow>
    <Arrow points={[[366,259],[433,259]]}/>
    <Caption y={470}>调优改变模型、配置或资源后，再回左侧发布链，不直接改写运行版本</Caption>
  </>;
}

function Federation() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="平台统一任务与质量事实，不强改每套内部循环" sub="原生、框架、SDK 与远程端点按公共契约接入；连接能力仍须逐项实现"/>
    <IsoCubeBlock x={0} y={0} originX={145} originY={215} unit={23} dx={2} dy={2} title="原生定义" glyph="model" spec="平台内资源装配" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={215} unit={23} dx={2} dy={2} title="框架 / SDK" glyph="server" spec="保留各自 Harness"/>
    <IsoCubeBlock x={0} y={0} originX={655} originY={215} unit={23} dx={2} dy={2} title="远程端点" glyph="cpu" spec="Agent API / SaaS" tone="yellow"/>
    <ArtifactWindow x={53} y={341} w={694} h={98} title="Agent Platform · 共用语义" hue="paper"><SlotTape x={75} y={389} cells={[
        {text:'Tenant / Identity',w:216,hue:'peach'},
        {text:'Version / Task',w:216,hue:'yellow'},
        {text:'Trace / Outcome',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(145,264),point(145,335)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(400,264),point(400,335)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(655,264),point(655,335)]} active arrow paused/>
    <Caption y={475}>资源、调度、协作、治理和评估可以共享；目的、授权与业务正确性各有归属</Caption>
  </>;
}

function Choice() {
  return <>
    <Heading title="选入口时比较责任，不比较“看起来多先进”" sub="四类方案可以组合，平台承接多种来源；共同交付物保持一致"/>
    <ArtifactWindow x={53} y={113} w={694} h={251} title="按真实限制选最低充分入口" hue="paper">
      <SlotTape x={75} y={160} cellH={38} cells={[
        {text:'需改 Loop / Context',w:270,hue:'lavender'},
        {text:'高代码框架：自己承担行为组合',w:378,hue:'blue'}
      ]}/>
      <SlotTape x={75} y={208} cellH={38} cells={[
        {text:'扩展点已满足任务',w:270,hue:'sage'},
        {text:'产品化 Harness：补企业服务边界',w:378,hue:'sage'}
      ]}/>
      <SlotTape x={75} y={256} cellH={38} cells={[
        {text:'愿意托管运行与数据',w:270,hue:'yellow'},
        {text:'Managed Agents：委派并验收成果',w:378,hue:'yellow'}
      ]}/>
      <SlotTape x={75} y={304} cellH={38} cells={[
        {text:'需要原生资源装配',w:270,hue:'peach'},
        {text:'云产品入口：定义版本与资源权限',w:378,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={398} w={694} h={63} title="所有入口最终交出" hue="sage"><Caption y={445}>任务、状态、环境、权限、事件、产物、Verifier 与评估基线</Caption></ArtifactWindow>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch03-overview':[{label:'漏洞修复的任务契约与构建入口追问',canvas:'2d',render:(_p,select)=><Overview select={select}/>}],
  'llm-ch03-boundaries':[
    {label:'模型口头结论与真实任务证据的对照',canvas:'2d',render:()=> <PromptGap/>},
    {label:'编排运行隔离三种逻辑责任',canvas:'iso',render:()=> <Responsibility/>},
    {label:'报告变更发布三种不同授权与验收',canvas:'2d',render:()=> <Contract/>},
  ],
  'llm-ch03-framework':[
    {label:'AgentScope构造参数与任务语义',canvas:'2d',render:()=> <Framework/>},
    {label:'计划权限压缩卸载沙箱各补明确缺口',canvas:'2d',render:()=> <Compose/>},
    {label:'自建Harness服务化的队列租约状态与工作区',canvas:'iso',render:()=> <Distributed/>},
  ],
  'llm-ch03-productized':[
    {label:'CLI SDK工作区助手的不同消费入口',canvas:'2d',render:()=> <Entrances/>},
    {label:'SDK真实动作前的权限回调与环境限制',canvas:'iso',render:()=> <Permission/>},
    {label:'Session续接与完整任务恢复材料拆分',canvas:'2d',render:()=> <StateSplit/>},
    {label:'QwenPaw持续工作区与企业外围控制',canvas:'2d',render:()=> <Workspace/>},
  ],
  'llm-ch03-managed':[
    {label:'托管循环与企业交付验收的责任',canvas:'iso',render:()=> <Managed/>},
    {label:'Agent Environment Session Event的绑定',canvas:'2d',render:()=> <Objects/>},
    {label:'SSE可靠消费与断线恢复',canvas:'2d',render:p=> <Events paused={p}/>},
  ],
  'llm-ch03-platform':[
    {label:'AgentCore从任务装配三类资源',canvas:'2d',render:()=> <CloudAssembly/>},
    {label:'定义发布门禁和Task业务验收双门禁',canvas:'2d',render:()=> <Gates/>},
    {label:'平台接入异构来源统一公共事实',canvas:'iso',render:()=> <Federation/>},
    {label:'四类入口按责任选择与共同交付物',canvas:'2d',render:()=> <Choice/>},
  ],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch03"><style>{`.golden-ch03 path[marker-end]{filter:none}.golden-ch03 text[font-size="10.5"],.golden-ch03 text[font-size="10.8"],.golden-ch03 text[font-size="11"],.golden-ch03 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
