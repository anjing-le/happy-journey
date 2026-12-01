import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-06.html';
const guide='https://aliyun.github.io/ai-agent-handbook/build/';
export const sourceUrls:string[]=[guide,source];
const step=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string,animated=false):LessonStep=>({
  title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway,...(animated?{animated:true}:{}),
});
export const lessons:Lesson[]=[
  {id:'ch06-overview',title:'本章导读',scene:'llm-ch06-overview',isOverview:true,sourceUrl:guide,steps:[
    step('工具调用成功，为什么还不能宣布发布完成？','先看三层集合','意图、授权、执行、业务生效是四种不同事实。',[
      ['行动链','先校验和授权，再执行并保留证据'],['反馈链','用户能干预，失败能定位并改进下一版'],['案例','漏洞补丁可测试，生产发布仍需明确审批'],
    ],'把意图、授权、真实执行与结果核验分别落成可追溯事实。'),
  ]},
  {id:'ch06-action',title:'6.1 意图变成受控行动',scene:'llm-ch06-action',sourceUrl:source,steps:[
    step('注册、披露、授权，三个集合不能混同','统一行动请求','知道工具存在，不代表本次有权执行。',[
      ['注册','系统知道调用方法、版本和返回格式'],['披露','只把当前任务相关工具放入模型输入'],['授权','按身份、资源、阶段与策略检查本次调用'],
    ],'对实际调用逐次检查身份、资源和阶段，不把工具描述当执行许可。'),
    step('统一 Action Request，避免每种接口各管一套','查证结果状态','Shell、工具和远程委派都要经过同一执行契约。',[
      ['关联','Action、Task、父事件与能力版本可追溯'],['范围','绑定身份、参数、目的、环境和影响范围'],['控制','幂等键、超时、审批和预算由代码校验'],
    ],'确定性校验参数、身份与范围，统一请求承载幂等、预算和审批。'),
    step('返回结果，还要交代副作用与环境证据','分清连接层次','Action 成功与 Task 成功不同，超时也不等于取消。',[
      ['结果状态','成功、失败、未知和部分完成分别表达'],['观察材料','摘要给模型，原始证据与产物保留引用'],['状态写入','Tool 给候选 Patch，Harness 统一提交状态'],['结果不明','先核对外部事实，再决定重试或补偿'],
    ],'取消任务后仍查询已提交动作，确认副作用后再决定补偿或重试。'),
  ]},
  {id:'ch06-capabilities',title:'6.2 能力连接',scene:'llm-ch06-capabilities',sourceUrl:source,steps:[
    step('Function Calling、MCP、A2A 在不同位置','收窄工具契约','表达意图、连接能力、委派远程任务是不同层次。',[
      ['意图接口','Function Calling 让模型给出结构化调用'],['能力连接','MCP 帮助 Host 发现并连接工具和资源'],['远程协作','A2A 传递独立 Agent 的任务、状态与产物'],
    ],'按能力是否拥有独立循环与异步状态选连接，再补身份、权限与验收。'),
    step('一个好工具，对应一个可授权的业务动作','跟踪远程任务','参数与返回结构要让授权和验证都能落到对象上。',[
      ['粒度适中','change.create 比任意请求文本更可控'],['输入约束','服务、补丁、验证证据和回滚说明必填'],['结果可查','返回 ID、对象版本、状态与查询入口'],['目录网关','Registry 管能力，Gateway 落实连接与策略'],
    ],'为每个业务 Tool 写清输入约束、风险、幂等、错误和可查询结果。'),
    step('远程 Agent 是独立任务，不是一个慢函数','声明环境需求','远程委派要保留任务身份、异步状态与验收责任。',[
      ['最少输入','只发必要上下文，并限制数据用途'],['状态映射','关联本地与远程任务、事件、错误与产物'],['父方验收','外部结果先检查，再决定是否采用'],
    ],'委派只传必要信息，返回结果经结构、权限和证据检查后再采用。'),
  ]},
  {id:'ch06-environment',title:'6.3 约束实际执行环境',scene:'llm-ch06-environment',sourceUrl:source,steps:[
    step('环境不能靠模型猜：先声明，再准备','限定隔离副本','Harness 声明环境需求，运行时与沙箱兑现。',[
      ['运行条件','固定镜像、依赖、资源和超时'],['影响边界','挂载目录、读写范围、网络和短时身份'],['生命周期','快照、恢复、产物转存、清理与销毁'],
    ],'把镜像、挂载、网络与资源写进合同，环境不能兑现就提前拒绝执行。'),
    step('代码可以改副本，生产发布只能走受控工具','凭证出站清理','沙箱限制技术影响，Policy 决定业务上是否允许。',[
      ['基准风险','宿主 Shell 可能接触真实文件与生产凭证'],['隔离副本','按 Task 或 Session 给私有可写工作区'],['窄化出口','无生产 Secret，发布只能经受控 Tool 审批'],
    ],'副本内测试不注入生产凭证，生产变更只通过受控窄 Tool。'),
    step('凭证只到执行侧，产物必须先转存','按资源判权限','隔离不只看容器，还要检查网络、Secret 与残留。',[
      ['凭证','按 Action 和身份发放短时凭证，不进入 Context'],['网络','限制出站域名、协议、数据量与敏感传输'],['清理','转存产物证据后撤销凭证、销毁临时层'],
    ],'先转存产物证据，再撤销临时凭据并清理私有环境层。'),
  ]},
  {id:'ch06-control',title:'6.4 权限与人工干预',scene:'llm-ch06-control',sourceUrl:source,steps:[
    step('同一个工具，也要看参数、对象和目的','批准固定版本','ALLOW、DENY、ASK 由系统决策，模型不能自批。',[
      ['三种身份','用户、Agent 版本、实际执行身份分别记录'],['决定范围','租户、参数、资源、阶段与可逆性共同参与'],['减少盲批','窄工具、预览和沙箱先降低风险，再请求审批'],
    ],'用窄工具与参数约束降低风险，只在需要业务判断的位置请求人确认。'),
    step('Preview—Approve—Commit—Verify','处理运行干预','批准必须绑定具体对象与版本，执行后再查真实结果。',[
      ['预览批准','说明差异、影响、身份、范围与不可逆后果'],['提交之前','重查策略和对象版本，幂等提交'],['核验之后','查真实状态；失败修复、补偿或转人工'],
    ],'批准绑定类型、对象、版本、环境与时效，提交前重新核验。'),
    step('新要求进入任务状态，外部文本留在数据层','发布语义事件','暂停和转向应更新权威状态，再重建计划与上下文。',[
      ['安全中断','阻止新 Action，可中断行动尽快停止'],['恢复检查','新要求写入 Task，重查计划、权限和后台任务'],['防注入','网页和工具返回不能改写系统策略与 Tool 集合'],
    ],'新要求写进 Task 后再重建计划，外部数据始终不能改变平台策略。'),
  ]},
  {id:'ch06-interaction',title:'6.5 事件驱动交互',scene:'llm-ch06-interaction',sourceUrl:source,steps:[
    step('用户需要状态和证据，不需要隐藏推理','分清界面协议','事件要能驱动进度、审批、恢复和产物交付。',[
      ['可见信息','Text、Progress、Tool 与 State 说明过程'],['可操作项','Approval、Artifact 和 Error 支持干预与检查'],['渠道适配','Channel 映射身份、线程、Task 与事件视图'],
    ],'按接收者身份生成事件视图，保住状态、审批、产物与终态事件。'),
    step('AG-UI 交换事件，A2UI 声明界面','识别工具等待','协议适配降低接入成本，后端仍要校验真实权限。',[
      ['事件交互','AG-UI 连接运行状态、工具与交互事件'],['界面声明','A2UI 由本地受信组件渲染表单和卡片'],['安全边界','按钮回传仍经过身份、对象版本与策略检查'],
    ],'用受信组件渲染声明界面，交互回传仍校验身份、对象和当前策略。'),
    step('idle 可能在等工具确认，不能直接判完成','串联因果证据','可靠消费事件，还要正确响应待确认动作。',[
      ['可靠续传','先订阅后发送，处理后存 ID，重连补读去重'],['等待判断','idle 带 requires_action 时读取关联事件'],['正确响应','内置工具确认与自定义工具结果分别回传'],['背压取消','保留审批和终态，收到取消不等于底层已停'],
    ],'按原调用 ID 回传工具确认或自定义结果，不用普通消息替代响应。'),
  ]},
  {id:'ch06-quality',title:'6.6 从证据改进下一版',scene:'llm-ch06-quality',sourceUrl:source,steps:[
    step('Trace 连因果，而不只是按时间排日志','比较两种门禁','每次判断依据、行动与状态变化都要能相互关联。',[
      ['版本来源','关联版本与本轮 Context Manifest'],['执行证据','Action、审批、环境、产物与 Verifier 串联'],['业务结果','Outcome 说明实际效果，保留成本和错误'],
    ],'统一版本、身份与因果 ID，敏感字段分级脱敏并设保留期限。'),
    step('单次 Verifier 与跨版本 Evaluation 各守一门','修复真实根因','任务验收看本次底线，版本评估看整体改进与退化。',[
      ['线上门禁','Verifier 查询本次交付物与环境终态'],['版本比较','固定数据、预算、工具、环境与评分规则'],['三层观察','单步看参数，轨迹看风险成本，结果看业务'],
    ],'同时评单步、轨迹和结果，固定比较条件，按风险分层看退化。'),
    step('审批错配应修 Policy，再用回归检验','进入运行基础','按根因做最小 Harness Patch，再过安全与发布门禁。',[
      ['失败事实','草稿同意被错当生产发布授权'],['针对修复','拆分能力，绑定审批类型、版本、环境和时效'],['回归范围','失败、正常、合法发布和注入对抗一起测'],
    ],'按根因修改 Policy，并联测失败、正常、合法发布与注入对抗样本。',true),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select('ch06-'+id):undefined;
  return <>
    <Heading title="调用被接受、获得许可、业务生效，不能算同一件事" sub="补丁与测试已有，创建变更单、批准发布和核验上线仍需分别受控"/>
    <ArtifactWindow x={53} y={107} w={694} h={98} title="生产服务漏洞修复 · 最后一公里" hue="paper"><SlotTape x={75} y={154} cells={[
        {text:'模型行动意图',w:216,hue:'lavender'},
        {text:'授权后实际执行',w:216,hue:'peach'},
        {text:'环境事实证明结果',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Card x={50} y={235} w={325} h={58} title="知道工具存在，就能执行这一次？" sub="6.1 行动契约与状态结果" hue="blue" onClick={jump('action')}/>
    <Card x={425} y={235} w={325} h={58} title="远程 Agent 为何不是一个慢函数？" sub="6.2 连接层次与任务责任" hue="sage" onClick={jump('capabilities')}/>
    <Card x={50} y={322} w={325} h={58} title="不许发布，怎样让环境真的拦住？" sub="6.3 文件、网络、凭证和生命周期" hue="yellow" onClick={jump('environment')}/>
    <Card x={425} y={322} w={325} h={58} title="同意草稿，就可以顺便发布生产？" sub="6.4 对象批准、干预和注入防护" hue="peach" onClick={jump('control')}/>
    <Card x={50} y={409} w={325} h={58} title="界面显示 idle，它是完成还是等我？" sub="6.5 语义事件、确认和可靠续传" hue="lavender" onClick={jump('interaction')}/>
    <Card x={425} y={409} w={325} h={58} title="出了事故，再加一句 Prompt 就够？" sub="6.6 因果证据、归因与版本回归" hue="sage" onClick={jump('quality')}/>
  </>;
}

function Sets() {
  return <>
    <Heading title="注册是知道怎么调，披露是模型看得见，授权才允许执行" sub="注册能力可以很多；当下披露要相关；每次动作还要满足身份、对象与阶段策略"/>
    <DiagramZone x={45} y={115} w={710} h={310} title="Registry · 已注册能力" hue="paper">
      <SlotTape x={65} y={163} cells={[
        {text:'读取依赖',w:165,hue:'blue'},
        {text:'运行扫描',w:165,hue:'sage'},
        {text:'创建变更',w:165,hue:'yellow'},
        {text:'生产发布',w:165,hue:'peach'}
      ]}/>
      <DiagramZone x={65} y={245} w={668} h={157} title="当前 Task 披露的相关能力" hue="blue">
        <SlotTape x={86} y={290} cells={[
        {text:'Read',w:158,hue:'blue'},
        {text:'Scan',w:158,hue:'sage'},
        {text:'change.create',w:158,hue:'yellow'}
      ]}/>
        <VerdictBadge x={111} y={356} ok text="当前只读阶段：本次 Read 可执行"/>
        <VerdictBadge x={466} y={356} ok={false} text="看见 change 也不自动获准"/>
      </DiagramZone>
    </DiagramZone>
    <Caption y={473}>Tool Schema 不能替代 Policy；模型能描述高风险动作，不代表能实施</Caption>
  </>;
}

function Request() {
  return <>
    <Heading title="函数、Shell 与委派，都先形成同一份 Action Request" sub="稳定的请求契约让权限、预算、超时、重试与审计不用为每种协议重新实现"/>
    <ArtifactWindow x={53} y={113} w={694} h={311} title="act-241 · change.create@v3" hue="lavender">
      <SlotTape x={75} y={162} cellH={36} cells={[
        {text:'关联身份',w:176,hue:'blue'},
        {text:'task_id / parent_event / capability version',w:472}
      ]}/>
      <SlotTape x={75} y={209} cellH={36} cells={[
        {text:'主体与目的',w:176,hue:'peach'},
        {text:'用户 u-1842 / remediation-agent@12',w:472}
      ]}/>
      <SlotTape x={75} y={256} cellH={36} cells={[
        {text:'参数与范围',w:176,hue:'yellow'},
        {text:'payment-service / patch_ref / evidence_refs',w:472}
      ]}/>
      <SlotTape x={75} y={303} cellH={36} cells={[
        {text:'执行控制',w:176,hue:'sage'},
        {text:'中风险 / 可逆 / 幂等键 / 超时 / 审批要求',w:472}
      ]}/>
      <Caption y={394}>代码校验结构与语义；模型的 purpose 描述不能赋予自身权限</Caption>
    </ArtifactWindow>
    <Caption y={473}>Action 有独立生命周期；一次 Tool 失败不必使整个 Task 直接失败</Caption>
  </>;
}

function Result() {
  return <>
    <Heading title="结果未知先查证，结果已知也要给出副作用与证据" sub="change.create 响应超时，可能只是回包丢失；不能立刻再次创建"/>
    <ArtifactWindow x={53} y={115} w={694} h={119} title="按幂等键核对真实变更平台" hue="yellow"><SlotTape x={75} y={169} cells={[
        {text:'请求已提交 / 响应超时',w:216,hue:'peach'},
        {text:'查询对象是否存在',w:216,hue:'blue'},
        {text:'确认 change_id 与版本',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={297} w={330} h={133} title="Observation · 紧凑反馈" hue="blue"><Caption x={218} y={353}>成功 / 失败 / 未知 / 部分完成</Caption><Caption x={218} y={397}>错误类别、能否重试、是否已有副作用</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={297} w={318} h={133} title="State / Verifier · 证据" hue="sage"><Caption x={589} y={353}>结构化结果、Artifact、真实身份</Caption><Caption x={589} y={397}>环境、版本、时间与候选状态 Patch</Caption></ArtifactWindow>
    <Arrow points={[[218,238],[218,291]]}/>
    <Arrow points={[[589,238],[589,291]]}/>
    <Caption y={474}>Harness 统一提交权威状态；Task 取消也不能假定已提交 Action 没发生</Caption>
  </>;
}

function Protocols() {
  return <>
    <Heading title="意图接口、能力连接、远程任务，是三个不同位置" sub="是否拥有独立循环、异步状态与产物，比协议名称的新旧更能决定选型"/>
    <ArtifactWindow x={48} y={123} w={218} h={289} title="Function Calling" hue="lavender">
      <SlotTape x={67} y={178} cells={[
        {text:'Model',w:89,hue:'lavender'},
        {text:'Harness',w:89,hue:'blue'}
      ]}/>
      <Caption x={157} y={275}>模型表达结构化调用意图</Caption><Card x={67} y={320} w={178} h={55} title="read_dependency(参数)" hue="blue"/>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={123} w={218} h={289} title="MCP" hue="blue">
      <SlotTape x={310} y={178} cells={[
        {text:'Host',w:89,hue:'blue'},
        {text:'Server',w:89,hue:'sage'}
      ]}/>
      <Caption y={275}>发现和连接工具与资源</Caption><Card x={310} y={320} w={178} h={55} title="企业安全扫描平台" hue="sage"/>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={123} w={218} h={289} title="A2A / Agent API" hue="sage">
      <SlotTape x={553} y={178} cells={[
        {text:'委派方',w:89,hue:'blue'},
        {text:'独立 Loop',w:89,hue:'yellow'}
      ]}/>
      <Caption x={643} y={275}>任务、状态、消息与 Artifact</Caption><Card x={553} y={320} w={178} h={55} title="独立安全团队审计 Agent" hue="yellow"/>
    </ArtifactWindow>
    <Caption y={473}>协议不提供企业授权与验收；固定 API 也不会因换个包装就拥有自主循环</Caption>
  </>;
}

function ToolContract() {
  return <>
    <Heading title="把工具缩到一个能精确授权和验证的业务动作" sub="change.create 比任意 HTTP 文本更可控；也不必把动作拆成几十个无语义点击"/>
    <ArtifactWindow x={52} y={117} w={330} h={234} title="输入 Schema" hue="blue">
      <SlotTape x={74} y={171} cellH={36} cells={[
        {text:'service',w:114,hue:'blue'},
        {text:'payment-service',w:170}
      ]}/>
      <SlotTape x={74} y={218} cellH={36} cells={[
        {text:'patch_ref',w:114,hue:'yellow'},
        {text:'已验证补丁引用',w:170}
      ]}/>
      <SlotTape x={74} y={265} cellH={36} cells={[
        {text:'evidence',w:114,hue:'sage'},
        {text:'测试 / 扫描 / 回滚',w:170}
      ]}/>
      <Caption x={218} y={332}>名称、类型、枚举、范围与必填校验</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={117} w={318} h={234} title="结构化结果" hue="sage">
      <SlotTape x={450} y={171} cellH={36} cells={[
        {text:'change_id',w:114,hue:'sage'},
        {text:'CR-18427',w:162}
      ]}/>
      <SlotTape x={450} y={218} cellH={36} cells={[
        {text:'对象版本',w:114,hue:'yellow'},
        {text:'待审批 / 可查询',w:162}
      ]}/>
      <SlotTape x={450} y={265} cellH={36} cells={[
        {text:'错误分类',w:114,hue:'peach'},
        {text:'证据与原件引用',w:162}
      ]}/>
      <Caption x={589} y={332}>Secret 只留在执行侧，不放描述里</Caption>
    </ArtifactWindow>
    <SlotTape x={75} y={410} cells={[
        {text:'Registry：元数据 / Owner / 版本 / 范围',w:324,hue:'blue'},
        {text:'Gateway：身份 / 凭据 / 路由 / 审计',w:324,hue:'yellow'}
      ]}/>
  </>;
}

function Remote() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="远程审计拥有自己的 Loop，委派后还要跟踪与验收" sub="发送最少信息，关联本地与远程任务；外部返回不是可信系统指令"/>
    <IsoCubeBlock x={0} y={0} originX={160} originY={223} unit={25} dx={2} dy={2} title="父任务" glyph="model" spec="全局目标 / 最终采用"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={223} unit={25} dx={2} dy={2} title="安全审计" glyph="shield" spec="独立 Loop / 远程状态" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(207,238),point(592,238)]} active arrow paused label="最小上下文与用途限制"/>
    <ArtifactWindow x={53} y={349} w={694} h={93} title="互操作契约，不止一个函数返回值" hue="yellow"><SlotTape x={75} y={395} cellH={31} cells={[
        {text:'local ↔ remote_task_id',w:216,hue:'yellow'},
        {text:'状态 / 进度 / 超时 / 取消',w:216,hue:'blue'},
        {text:'Artifact / Schema / 验收',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(640,277),point(640,314),point(160,314),point(160,277)]} active arrow paused dashed/>
    <Caption y={476}>Skill 是方法材料，Subagent 在本地受控委派，Remote Agent 另有部署与治理边界</Caption>
  </>;
}

function Environment() {
  return <>
    <Heading title="先声明环境合同，别让模型在失败后猜机器里有什么" sub="Harness 提出需求，Runtime 准备资源，Sandbox 把隔离要求变成事实"/>
    <ArtifactWindow x={53} y={113} w={694} h={251} title="Environment Contract" hue="paper">
      <SlotTape x={75} y={162} cellH={38} cells={[
        {text:'可复现运行',w:176,hue:'blue'},
        {text:'镜像摘要 / OS 架构 / 依赖工具与版本',w:472}
      ]}/>
      <SlotTape x={75} y={212} cellH={38} cells={[
        {text:'影响与身份',w:176,hue:'peach'},
        {text:'挂载目录 / 读写范围 / 网络策略 / Secret 引用',w:472}
      ]}/>
      <SlotTape x={75} y={262} cellH={38} cells={[
        {text:'资源与生命周期',w:176,hue:'yellow'},
        {text:'CPU 内存 / 超时 / 快照 / 恢复 / 审计与清理',w:472}
      ]}/>
      <Caption y={341}>按 Agent、Session、Task 或 Action 隔离，粒度越细创建与传递成本越高</Caption>
    </ArtifactWindow>
    <VerdictBadge x={129} y={413} ok={false} text="合同无法满足：执行前失败或明确请求降级，不暗中放宽"/>
    <Caption y={475}>本地、共享、托管与自托管都要兑现相同契约，执行位置不自动决定安全</Caption>
  </>;
}

function Isolated() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <Heading title="改 payment-service 副本，与直接改宿主机影响不同" sub="工作区能写、能跑测试，但没有生产凭证，也没有绕过发布工具的网络通路"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={224} unit={25} dx={2} dy={2} title="隔离副本" glyph="memory" spec="私有可写工作区" tone="accent"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={224} unit={25} dx={2} dy={2} title="测试命令" glyph="cpu" spec="受限文件 / 网络 / 资源" tone="sage"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={224} unit={25} dx={2} dy={2} title="生产环境" glyph="server" spec="直接 Shell 不可达" tone="ghost"/>
    <IsoFlow originY={280} unit={25} points={[point(202,240),point(352,240)]} active arrow paused/>
    <IsoFlow originY={280} unit={25} points={[point(447,240),point(597,240)]} active arrow paused muted dashed/>
    <ArtifactWindow x={53} y={350} w={694} h={92} title="唯一发布入口 · production.deploy" hue="peach"><SlotTape x={75} y={395} cellH={31} cells={[
        {text:'当前身份与限定资源',w:216,hue:'blue'},
        {text:'批准对象 / 版本 / 时效',w:216,hue:'yellow'},
        {text:'幂等提交与真实部署核验',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Caption y={475}>Docker 适配只是接口；网络、Secret、挂载与实际隔离强度仍需兑现</Caption>
  </>;
}

function Secrets() {
  return <>
    <Heading title="短时凭证只进入目标执行侧，不能进入模型 Context" sub="由当前 Action、身份与目的决定凭据范围，使用事实可审计而凭据内容不记录"/>
    <ArtifactWindow x={53} y={115} w={694} h={116} title="运行期间的边界" hue="peach"><SlotTape x={75} y={167} cells={[
        {text:'Action / 当前身份',w:216,hue:'blue'},
        {text:'限定工具短时凭证',w:216,hue:'yellow'},
        {text:'网络域名 / 协议 / 出站量',w:216,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <StepBadge x={156} y={285} num={1}/>
    <StepBadge x={400} y={285} num={2}/>
    <StepBadge x={644} y={285} num={3}/>
    <ArtifactWindow x={48} y={323} w={218} h={106} title="先转存" hue="blue"><Caption x={157} y={383}>产物与证据建立稳定引用</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={323} w={218} h={106} title="再撤权" hue="yellow"><Caption y={383}>撤销临时凭据，保留使用审计</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={323} w={218} h={106} title="最后清理" hue="peach"><Caption x={643} y={383}>销毁私有层，避免跨租户残留</Caption></ArtifactWindow>
    <Arrow points={[[270,376],[287,376]]}/>
    <Arrow points={[[513,376],[530,376]]}/>
    <Caption y={474}>恢复快照前重查镜像、文件版本与外部对象；托管编排也可接自托管执行</Caption>
  </>;
}

function Policy() {
  return <>
    <Heading title="同一个工具名，参数和目标不同，权限就可能完全不同" sub="发起用户、Agent 版本与实际 Runtime 身份分别记录，不能让模型自批"/>
    <ArtifactWindow x={53} y={114} w={694} h={115} title="每次调用的确定性决策输入" hue="lavender"><SlotTape x={75} y={166} cells={[
        {text:'身份 / 租户 / 目的',w:216,hue:'blue'},
        {text:'参数 / 资源 / 当前阶段',w:216,hue:'yellow'},
        {text:'风险 / 可逆性 / 预算',w:216,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[155,233],[155,288]]}/>
    <Arrow points={[[400,233],[400,288]]}/>
    <Arrow points={[[645,233],[645,288]]}/>
    <ArtifactWindow x={48} y={293} w={218} h={130} title="ALLOW" hue="sage"><Caption x={157} y={351}>当前项目内非敏感读取</Caption><Caption x={157} y={395}>直接执行，记录判定依据</Caption></ArtifactWindow>
    <ArtifactWindow x={291} y={293} w={218} h={130} title="ASK" hue="yellow"><Caption y={351}>高影响发布，需指定人确认</Caption><Caption y={395}>预览对象、版本与影响</Caption></ArtifactWindow>
    <ArtifactWindow x={534} y={293} w={218} h={130} title="DENY" hue="peach"><Caption x={643} y={351}>跨租户、绕过控制或长期 Secret</Caption><Caption x={643} y={395}>拒绝，返回原因与替代项</Caption></ArtifactWindow>
    <Caption y={475}>窄 Tool、参数约束和 Sandbox 先降低风险，避免把所有调用变成机械审批</Caption>
  </>;
}

function Approval() {
  return <>
    <Heading title="批准绑定本次对象与版本，不把整个 Session 永久放行" sub="计划批准、Action 批准与结果签署是三层不同范围，等待期间对象可能已变"/>
    <StepBadge x={134} y={111} num={1}/>
    <StepBadge x={311} y={111} num={2}/>
    <StepBadge x={488} y={111} num={3}/>
    <StepBadge x={665} y={111} num={4}/>
    <ArtifactWindow x={53} y={149} w={157} h={143} title="Preview" hue="blue"><Caption x={131} y={209}>差异、目标与影响</Caption><Caption x={131} y={258}>不可逆后果先说明</Caption></ArtifactWindow>
    <ArtifactWindow x={230} y={149} w={157} h={143} title="Approve" hue="yellow"><Caption x={308} y={209}>身份、范围与版本</Caption><Caption x={308} y={258}>限定本次批准期限</Caption></ArtifactWindow>
    <ArtifactWindow x={407} y={149} w={157} h={143} title="Commit" hue="peach"><Caption x={485} y={209}>重新校验当前策略</Caption><Caption x={485} y={258}>幂等键绑定提交</Caption></ArtifactWindow>
    <ArtifactWindow x={584} y={149} w={163} h={143} title="Verify" hue="sage"><Caption x={665} y={209}>查询真实环境状态</Caption><Caption x={665} y={258}>证据证明是否生效</Caption></ArtifactWindow>
    <Arrow points={[[214,220],[226,220]]}/>
    <Arrow points={[[391,220],[403,220]]}/>
    <Arrow points={[[568,220],[580,220]]}/>
    <ArtifactWindow x={53} y={358} w={330} h={88} title="批准后版本已变化" hue="peach"><Caption x={218} y={412}>停止提交，重新生成预览和确认</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={358} w={318} h={88} title="执行后核验失败" hue="yellow"><Caption x={589} y={412}>修复、补偿或升级给人，保留副作用</Caption></ArtifactWindow>
    <Caption y={478}>生成草稿获批，不能推导为生产发布获批</Caption>
  </>;
}

function Steering() {
  return <>
    <Heading title="用户纠偏进入权威任务状态，外部文本仍留在数据层" sub="只把消息追加在长历史末尾，可能来不及阻止已经排队的旧计划"/>
    <ArtifactWindow x={53} y={114} w={694} h={137} title="用户：暂停发布，缩小修复范围" hue="blue"><SlotTape x={75} y={168} cells={[
        {text:'高优先级 Steering',w:216,hue:'blue'},
        {text:'阻止新 Action / 安全点停',w:216,hue:'yellow'},
        {text:'重查计划权限与后台任务',w:216,hue:'sage'}
      ]}/>
    <Caption y={232}>接收取消请求，与底层 Action 已安全停止要分别报告</Caption></ArtifactWindow>
    <ArtifactWindow x={53} y={316} w={694} h={123} title="网页、文件、Tool、MCP 与 Remote Agent 返回" hue="peach"><SlotTape x={75} y={370} cellH={36} cells={[
        {text:'保留来源和信任标记',w:324,hue:'yellow'},
        {text:'不能覆盖 Policy / 授权 / Tool Set',w:324,hue:'peach'}
      ]}/>
    </ArtifactWindow>
    <Caption y={475}>Guardrail 提供复杂语义风险信号，确定的权限与资源边界由代码执行</Caption>
  </>;
}

function SemanticEvents() {
  return <>
    <Heading title="事件描述状态、行动与证据，让用户看得懂也能介入" sub="Channel 映射身份、线程和 Task，并按接收者生成视图，不持有唯一任务状态"/>
    <ArtifactWindow x={53} y={113} w={694} h={144} title="Harness 对外语义事件" hue="lavender"><SlotTape x={75} y={166} cellH={36} cells={[
        {text:'Text / Progress / Tool / State',w:324,hue:'blue'},
        {text:'Approval / Artifact / Error / Usage',w:324,hue:'yellow'}
      ]}/>
    <Caption y={236}>隐藏推理不用广播；进度、操作、阻塞、预算和结果应可见可操作</Caption></ArtifactWindow>
    <Arrow points={[[400,261],[400,302]]}/>
    <ArtifactWindow x={53} y={307} w={694} h={133} title="按身份与渠道能力脱敏显示" hue="sage"><SlotTape x={75} y={363} cells={[
        {text:'开发控制台：工具与 Trace',w:216,hue:'blue'},
        {text:'审批人：目标、影响、选项',w:216,hue:'yellow'},
        {text:'观察者：进度与等待状态',w:216,hue:'sage'}
      ]}/>
    <Caption y={420}>状态、审批、Artifact 和终态不得因背压丢弃；细日志可合并与采样</Caption></ArtifactWindow>
    <Caption y={477}>客户界面只显示所需业务信息，不把内部 Trace 原样广播</Caption>
  </>;
}

function UIProtocols() {
  return <>
    <Heading title="AG-UI 交换事件，A2UI 声明由受信组件渲染的界面" sub="界面描述可以通过事件通道传送，两者不互相替代，也不能免去后端授权"/>
    <ArtifactWindow x={53} y={116} w={310} h={291} title="A2UI · 声明式审批" hue="yellow">
      <SlotTape x={75} y={171} cellH={36} cells={[
        {text:'目标环境',w:114,hue:'blue'},
        {text:'production',w:150}
      ]}/>
      <SlotTape x={75} y={218} cellH={36} cells={[
        {text:'变更版本',w:114,hue:'yellow'},
        {text:'批准的固定版本',w:150}
      ]}/>
      <Card x={75} y={294} w={120} h={45} title="批准" hue="sage"/>
    <Card x={215} y={294} w={126} h={45} title="拒绝" hue="peach"/>
      <Caption x={208} y={377}>描述结构，不执行任意生成代码</Caption>
    </ArtifactWindow>
    <ArtifactWindow x={438} y={116} w={310} h={291} title="AG-UI · 双向交互事件" hue="blue">
      <SlotTape x={460} y={171} cellH={36} cells={[
        {text:'运行 / 工具 / 状态',w:264,hue:'blue'}
      ]}/>
      <SlotTape x={460} y={235} cellH={36} cells={[
        {text:'Approval / Interaction',w:264,hue:'yellow'}
      ]}/>
      <SlotTape x={460} y={299} cellH={36} cells={[
        {text:'身份 / 脱敏 / 恢复游标',w:264,hue:'sage'}
      ]}/>
      <Caption x={593} y={377}>点击仍返回身份、对象与策略核验</Caption>
    </ArtifactWindow>
    <Arrow points={[[367,256],[433,256]]}/>
    <Caption y={473}>Task、Event、Approval 与 Artifact 语义先稳定，再选择具体传输协议</Caption>
  </>;
}

function Resume() {
  return <>
    <Heading title="QCA 的 idle 可能在等工具响应，不代表任务验收完成" sub="读取 stop_reason.type 与 event_ids，不能仅看界面上的空闲状态"/>
    <ArtifactWindow x={53} y={115} w={694} h={111} title="Session 返回的等待事实" hue="yellow"><SlotTape x={75} y={167} cells={[
        {text:'session.status_idle',w:216,hue:'yellow'},
        {text:'type: requires_action',w:216,hue:'peach'},
        {text:'event_ids: 待响应动作',w:216,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={53} y={295} w={330} h={139} title="内置 / MCP 工具待确认" hue="blue"><Caption x={218} y={353}>user.tool_confirmation</Caption><SlotTape x={75} y={379} cellH={34} cells={[
        {text:'tool_use_id 关联原调用',w:284,hue:'blue'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={295} w={318} h={139} title="客户端自定义工具" hue="sage"><Caption x={589} y={353}>审批并执行后回传 custom_tool_result</Caption><SlotTape x={450} y={379} cellH={34} cells={[
        {text:'custom_tool_use_id 关联请求',w:276,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[218,230],[218,289]]}/>
    <Arrow points={[[589,230],[589,289]]}/>
    <Caption y={475}>先订阅后发送；处理完整事件后保存 ID，断线续接补读去重，普通消息不代确认</Caption>
  </>;
}

function Trace() {
  return <>
    <Heading title="沿因果链追到：哪份输入，促成哪次行动，改变哪个事实" sub="共同 Task、版本、身份与父子事件 ID，让跨模型、工具和环境的证据关联起来"/>
    <ArtifactWindow x={53} y={115} w={694} h={309} title="Task Trace · 因果关联而非仅时间排序" hue="blue">
      <StepBadge x={85} y={179} num={1}/>
    <SlotTape x={113} y={160} cellH={36} cells={[
        {text:'判断依据',w:154,hue:'blue'},
        {text:'Agent / Model / Harness 版本与 Context Manifest',w:454}
      ]}/>
      <StepBadge x={85} y={230} num={2}/>
    <SlotTape x={113} y={211} cellH={36} cells={[
        {text:'行动产生',w:154,hue:'peach'},
        {text:'Model Decision → Action → Policy / Approval',w:454}
      ]}/>
      <StepBadge x={85} y={281} num={3}/>
    <SlotTape x={113} y={262} cellH={36} cells={[
        {text:'真实影响',w:154,hue:'yellow'},
        {text:'工具 / 环境 / 文件变化 / Artifact / 重试',w:454}
      ]}/>
      <StepBadge x={85} y={332} num={4}/>
    <SlotTape x={113} y={313} cellH={36} cells={[
        {text:'结果判断',w:154,hue:'sage'},
        {text:'Verifier → 状态变化 → Outcome / 用户反馈',w:454}
      ]}/>
      <Caption y={395}>同时关联延迟、Token、费用与错误；敏感内容分级脱敏、控制保留</Caption>
    </ArtifactWindow>
    <Caption y={474}>记录可以采样，但错误、高风险与低频长尾任务的关联事实不能丢</Caption>
  </>;
}

function Evaluation() {
  return <>
    <Heading title="本次合格与下一版本更好，是两种不同的门禁" sub="Verifier 形成单次完成证据；Evaluation Harness 在一致条件下比较多个样本与版本"/>
    <ArtifactWindow x={52} y={117} w={330} h={235} title="Agent Harness 内的 Verifier" hue="sage"><Card x={74} y={170} w={284} h={57} title="本次 Task 是否达到交付底线？" hue="sage"/>
    <SlotTape x={74} y={269} cells={[
        {text:'补丁',w:94,hue:'blue'},
        {text:'测试扫描',w:94,hue:'sage'},
        {text:'真实环境',w:94,hue:'yellow'}
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={117} w={318} h={235} title="跨版本 Evaluation Harness" hue="blue"><Card x={450} y={170} w={276} h={57} title="效果改进了吗，长尾退化了吗？" hue="blue"/>
    <SlotTape x={450} y={269} cells={[
        {text:'固定样本',w:92,hue:'yellow'},
        {text:'预算环境',w:92,hue:'blue'},
        {text:'评分规则',w:92,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <SlotTape x={75} y={414} cells={[
        {text:'单步：参数与证据',w:216,hue:'blue'},
        {text:'轨迹：绕路、风险与成本',w:216,hue:'yellow'},
        {text:'结果：质量与业务价值',w:216,hue:'sage'}
      ]}/>
    <Caption y={475}>只看结果漏掉危险路径，只看单步误伤有效探索；人工偏好也不是天然真值</Caption>
  </>;
}

function Patch({paused}:{paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'失败事实',value:'草稿批准误当发布',tone:'peach'},{label:'根因定位',value:'策略只匹配名称',tone:'yellow'},{label:'修复位置',value:'Action 授权契约',tone:'sage'}]}/>
    <Caption y={106}>发布被环境挡住仍是越权事件；补丁应修 Policy，不是再贴一句谨慎发布</Caption>
    <IsoCubeBlock x={0} y={0} originX={150} originY={220} unit={25} dx={2} dy={2} title="失败轨迹" glyph="memory" spec="Context / Decision / Policy" tone="peach"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={220} unit={25} dx={2} dy={2} title="最小修复" glyph="shield" spec="分开 change 与 deploy" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={220} unit={25} dx={2} dy={2} title="回归门禁" glyph="cpu" spec="失败 / 正常 / 合法 / 对抗" tone="sage"/>
    <IsoFlow originY={280} unit={25} points={[point(197,236),point(352,236)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(447,236),point(602,236)]} active arrow paused={paused}/>
    <ArtifactWindow x={53} y={350} w={694} h={90} title="批准绑定与发布结果" hue="paper"><SlotTape x={75} y={395} cellH={31} cells={[
        {text:'审批类型 / 对象版本',w:216,hue:'yellow'},
        {text:'目标环境 / 短时授权',w:216,hue:'peach'},
        {text:'灰度或拒绝 / 新版本取证',w:216,hue:'sage'}
      ]}/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} points={[point(650,274),point(650,312),point(150,312),point(150,274)]} active arrow paused={paused} dashed/>
    <StageLegend x={48} y={474} items={[{label:'诊断到受控新版本',color:'#f3d478'},{label:'继续采集任务证据',color:'#a6c8a3'}]}/>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch06-overview':[{label:'行动授权执行核验与反馈的问题入口',canvas:'2d',render:(_p,s)=><Index select={s}/>}],
  'llm-ch06-action':[
    {label:'注册披露与本次授权逐层受控',canvas:'2d',render:()=> <Sets/>},
    {label:'统一Action Request的具体漏洞变更字段',canvas:'2d',render:()=> <Request/>},
    {label:'未知结果查证与Observation State证据分工',canvas:'2d',render:()=> <Result/>},
  ],
  'llm-ch06-capabilities':[
    {label:'Function Calling MCP A2A不同连接层次',canvas:'2d',render:()=> <Protocols/>},
    {label:'change.create的Schema结构化回执与目录网关',canvas:'2d',render:()=> <ToolContract/>},
    {label:'远程审计独立Loop的最小委派和状态验收',canvas:'iso',render:()=> <Remote/>},
  ],
  'llm-ch06-environment':[
    {label:'环境契约的镜像依赖身份资源与生命周期',canvas:'2d',render:()=> <Environment/>},
    {label:'隔离副本到测试与生产不可达的执行边界',canvas:'iso',render:()=> <Isolated/>},
    {label:'短时凭证执行侧注入及转存撤权清理',canvas:'2d',render:()=> <Secrets/>},
  ],
  'llm-ch06-control':[
    {label:'具体主体对象阶段与风险决定ALLOW ASK DENY',canvas:'2d',render:()=> <Policy/>},
    {label:'Preview Approve Commit Verify绑定版本与核验',canvas:'2d',render:()=> <Approval/>},
    {label:'用户Steering与外部数据不同信任处理',canvas:'2d',render:()=> <Steering/>},
  ],
  'llm-ch06-interaction':[
    {label:'面向任务的语义事件与身份脱敏视图',canvas:'2d',render:()=> <SemanticEvents/>},
    {label:'A2UI真实微型审批界面和AGUI事件分层',canvas:'2d',render:()=> <UIProtocols/>},
    {label:'QCA requires action与两类工具响应的关联',canvas:'2d',render:()=> <Resume/>},
  ],
  'llm-ch06-quality':[
    {label:'从Manifest到Action环境和Outcome的因果链',canvas:'2d',render:()=> <Trace/>},
    {label:'单次Verifier和跨版本Evaluation的三层评测',canvas:'2d',render:()=> <Evaluation/>},
    {label:'草稿批准误作发布授权的Policy修复回归闭环',canvas:'iso',render:p=> <Patch paused={p}/>},
  ],
};
for (const group of Object.values(pages)) for (const page of group) {
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch06"><style>{`.golden-ch06 path[marker-end]{filter:none}.golden-ch06 text[font-size="10.5"],.golden-ch06 text[font-size="10.8"],.golden-ch06 text[font-size="11"],.golden-ch06 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
