import type { Lesson } from "../../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  DiagramZone,
  VerdictBadge,
  MetricStrip,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  type IllustrationPages,
  type SelectLesson
} from "../../shared";
export const sourceUrls: string[] = [
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/observations.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/agentscope-aaas.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/deepseek-superagent.html",
];
export const lessons:Lesson[] = [
  {id:"ch29-personal-index",title:"个人助手导读",scene:"llm-ch29-personal-index",isOverview:true,
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/",steps:[
    {title:"关掉窗口，谁还记得这项委托？",anchor:"产品契约对照",
     lead:"个人助手的持续性来自任务、身份、状态与触发协作。",
     points:[
      {label:"持续委托",text:"跨多次执行和等待，仍接续同一个目标"},
      {label:"三个切口",text:"产品观察、服务架构与 SuperAgent 实践互补"},
      {label:"归类说明",text:"围绕任务、身份、状态与触发机制实现跨会话延续"},
     ],takeaway:"常驻进程不替代持续交付，按外部状态确认每次工作结果。"},
    {title:"读产品资料、架构设计和原型分析，证据等级不同",anchor:"产品责任路线",
     lead:"产品发布描述、作者判断、实现证据与规划分别阅读。",
     points:[
      {label:"观察文章",text:"含厂商资料、社区反馈和作者商业观点"},
      {label:"架构文章",text:"建设路径与平台后续方向不能混同现有功能"},
      {label:"原型实践",text:"区分 DSH 原理、开源原型和 Flock 作者实践"},
     ],takeaway:"产品控制、服务契约和实现机制分层验证，不用体验排名替代任务验收。"},
   ]},
  {id:"ch29-personal-observations",title:"个人产品路线",scene:"llm-ch29-personal-observations",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/observations.html",steps:[
    {title:"十款产品的区别，先看身份、执行与责任归属",anchor:"事件等待继续",
     lead:"按四种架构路线对比产品，不代表当前版本能力一致。",
     points:[
      {label:"独立身份",text:"Cue、Fo、Instinct 强调邮箱电话等外部身份"},
      {label:"生态接入",text:"dots、Muse、Spark 连接应用和执行环境"},
      {label:"角色协作",text:"Grok Bot 与 Manus 组织分工和任务"},
      {label:"用户控制",text:"OpenClaw、Today 侧重部署或记忆管理入口"},
     ],takeaway:"按身份、数据、执行与审批分别确认能力，不从产品名推断权限。"},
    {title:"持续跟进采购，不是把一次模型调用拖两天",anchor:"权限记忆管理",
     lead:"长期任务靠持久状态，在事件和批准到达时继续。",
     points:[
      {label:"外置状态",text:"委托目标、待办、触发器和外部动作记录"},
      {label:"按需运行",text:"邮件延期后唤醒，待批时保存进度"},
      {label:"停止语义",text:"主任务、子任务和未来计划分别控制"},
     ],takeaway:"暂停当前工作不一定取消未来触发，界面应分别说明。"},
    {title:"独立邮箱和电脑不会自动带来可撤销的安全",anchor:"商业价值核账",
     lead:"身份、凭证、记忆来源和完成证据都要可管理。",
     points:[
      {label:"逐次授权",text:"绑定实际动作和最终资源，撤权影响在途任务"},
      {label:"凭证隔离",text:"真实凭证尽量留执行侧，不进入模型 Context"},
      {label:"记忆治理",text:"来源、范围、更新、更正和删除可见"},
      {label:"完成验证",text:"查订单、邮件、文件或 PR 事实，而非 Agent 自述"},
     ],takeaway:"会记得某条事实与行为上遵守约束，是两种不同测试。"},
    {title:"免费入口与数字员工，是作者的商业路线判断",anchor:"服务部署边界",
     lead:"能否节省用户操心，需要扣除纠错、审批和接管负担。",
     points:[
      {label:"商业判断",text:"C 端佣金广告与 B 端成果付费是文中推演"},
      {label:"利益边界",text:"商业推荐应透明，不因佣金牺牲用户目标"},
      {label:"测试范围",text:"厂商模拟完成率不能推成真实客户成功率"},
      {label:"验证问题",text:"任务效果、隐私、总成本与用户返工共同看"},
     ],takeaway:"统计完成事实与接管负担，商业推荐透明，不牺牲用户目标换佣金。"},
   ]},
  {id:"ch29-personal-aaas",title:"持续服务架构",scene:"llm-ch29-personal-aaas",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/agentscope-aaas.html",steps:[
    {title:"Agent IN Sandbox 与 Sandbox as Tool 按循环位置区分",anchor:"两类执行切换",
     lead:"框架、SDK、托管是构建入口，部署边界要另判断。",
     points:[
      {label:"放在里面",text:"完整 Harness 与任务环境在同一沙箱运行"},
      {label:"作为工具",text:"Harness 在外，通过远程工具调用隔离环境"},
      {label:"各有代价",text:"前者耦合恢复，后者增加网络与交接协议"},
     ],takeaway:"SDK 在外发起不证明 Loop 也在外，实际运行位置才决定归类。"},
    {title:"切换本地远端 Harness，与切换 Hands 不是同一种迁移",anchor:"长工具挂起恢复",
     lead:"一类交接推理执行权，另一类只改变后续工具路由。",
     points:[
      {label:"Harness 切换",text:"兼容状态与检查点，撤销旧权再认领"},
      {label:"Hands 切换",text:"核对依赖、工作区与权限，后续调用改路由"},
      {label:"原调用",text:"已派发执行仍按原 ID 查询结算，不重发"},
     ],takeaway:"Brain 可以留原处而调用本地 Hands；本机离线时相应步骤需要等待。"},
    {title:"长测试先持久等待，再释放推理资源",anchor:"框架服务平台",
     lead:"任务状态、工具状态与就绪条件各自保存并关联。",
     points:[
      {label:"派发之前",text:"固定参数、身份和 executionId，保存意图"},
      {label:"等待期间",text:"检查点与等待工具集合确认保存后再挂起"},
      {label:"恢复之时",text:"结果先持久，取得执行权后应用匹配结果"},
      {label:"未知处理",text:"超时保留未知，查原操作或转人工"},
     ],takeaway:"Outbox 与平台去重不创造外部系统没有提供的幂等能力。",animated:true},
    {title:"AgentScope 组织行为，服务层持续交付，平台承载应用",anchor:"并行任务路由",
     lead:"自建服务协议不能因部署到 AgentCore 就自动补齐。",
     points:[
      {label:"AgentScope",text:"工作区、Context、Memory、Skill 与交互机制"},
      {label:"自建服务",text:"受理、持久状态、执行权、调度和工具交接"},
      {label:"AgentCore",text:"通过高代码镜像入口承载自建应用"},
      {label:"后续方向",text:"独立状态服务与统一生命周期管理含演进设想"},
     ],takeaway:"部署健康证明承载，不证明恢复、业务验收或工具副作用已正确。"},
   ]},
  {id:"ch29-personal-superagent",title:"路由协作实践",scene:"llm-ch29-personal-superagent",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/deepseek-superagent.html",steps:[
    {title:"Router 保持对人连续，Worker 分开任务上下文",anchor:"窗口异步响应",
     lead:"中心处理任务间关系，不深入每个任务的实现。",
     points:[
      {label:"事件过滤",text:"规则处理简单情况，复杂判断才找模型"},
      {label:"订阅直通",text:"已有 Thread 后续事件直接送已订阅 Worker"},
      {label:"并发隔离",text:"每项工作独立 Session，结论由中心统一交付"},
     ],takeaway:"Router 只协调任务间关系，独立工作单元自行规划与汇报结果。"},
    {title:"Inline、Spill 与异步工具，把窗口和响应时机拆开",anchor:"任务授权记账",
     lead:"近期相关内容入窗口，低频内容留引用，耗时操作后台化。",
     points:[
      {label:"按需召回",text:"沿事件、Thread、Worker 等引用逐跳展开"},
      {label:"短推理步",text:"start 返回身份，结果成事件，允许 stop"},
      {label:"在线条件",text:"本地执行保原环境，代价是依赖设备在线"},
      {label:"能力界限",text:"近期链式召回不等于已解决跨月记忆"},
     ],takeaway:"插话能进来与何时被处理不同，后台化也不代表模型同时推理两件事。"},
    {title:"Ticket 记工作，Mandate 记凭什么可做，程序裁决写入",anchor:"责任任务验收",
     lead:"持久任务与授权分开，外部动作先记账再派发。",
     points:[
      {label:"独立对象",text:"状态结束不自动决定旧授权是否仍有效"},
      {label:"确定核心",text:"Router 仅提议，程序检查规则、参数和当前状态"},
      {label:"Outbox",text:"状态与待发动作一起记录，后台补发需确认"},
      {label:"原型限制",text:"单机单仓库，命令包装不是安全边界"},
     ],takeaway:"任务状态与许可分开保存，重开任务前重新核对当前规则。"},
    {title:"Flock 用 Quest 承载责任，@沟通不自动变委派",anchor:"沟通委派分开",
     lead:"控制面保存归属和验收，执行会话可替换。",
     points:[
      {label:"责任与验收",text:"Quest 有目标、标准、唯一负责人，提交后待验收"},
      {label:"空间边界",text:"Channel 限制上下文与权限，跨空间授权后建任务"},
      {label:"主动约束",text:"状态变化唤醒，抄送不唤醒，限制连续互叫"},
      {label:"记忆检索",text:"沿任务关系找证据，长内容保头尾和取回路径"},
     ],takeaway:"文章中的 Flock 是作者实践；规划的文件记忆接口不等于全部落地。"},
    {title:"沟通与委派语义分开，才不会把回复变成新任务",anchor:"回看持续委托",
     lead:"状态变化决定唤醒对象，领执行权必须有正式任务。",
     points:[
      {label:"事件语义",text:"@ 仅沟通，Quest 才委派，抄送不启动执行"},
      {label:"硬约束",text:"连续 Agent 互叫限次，跨空间往返过多应重看边界"},
      {label:"按需召回",text:"长消息保头尾与取回路径，沿任务关系找到历史依据"},
     ],takeaway:"把相同任务的重复执行关联到触发来源，先修平台语义再改提示词。"},
   ]},
];
function Index({ step, select }: { step: number; select?: SelectLesson }) {
  if (step)
    return (
      <>
        <Heading title="产品控制、服务契约、原型实践，回答三种不同问题" sub="把能够管理长期任务的机制，与体验判断和未来产品方向分开" />
        <ArtifactWindow x={55} y={115} w={210} h={274} title="产品控制" hue="yellow">
          <text x={80} y={175} fontSize={14}>
            任务与计划
          </text>
          <text x={80} y={225} fontSize={14}>
            记忆修改与删除
          </text>
          <text x={80} y={275} fontSize={14}>
            动作审批与审计
          </text>
          <text x={80} y={357} fontSize={12}>
            产品功能差异独立看
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={295} y={115} w={210} h={274} title="服务契约" hue="blue">
          <text x={320} y={175} fontSize={14}>
            执行权与状态
          </text>
          <text x={320} y={225} fontSize={14}>
            工具派发与结果
          </text>
          <text x={320} y={275} fontSize={14}>
            本地云端接续
          </text>
          <text x={320} y={357} fontSize={12}>
            服务要落实完整恢复路径
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={535} y={115} w={210} h={274} title="协作实践" hue="sage">
          <text x={560} y={175} fontSize={14}>
            Router / Worker
          </text>
          <text x={560} y={225} fontSize={14}>
            Ticket / Mandate
          </text>
          <text x={560} y={275} fontSize={14}>
            Quest 独立验收
          </text>
          <text x={560} y={357} fontSize={12}>
            实现、实验与规划分开
          </text>
        </ArtifactWindow>
        <Caption y={473}>持续进程、记住事实、遵守权限、完成任务，是分别要验的四件事</Caption>
      </>
    );
  return (
    <>
      <Heading title="用户关掉窗口，委托、限制和进度还要继续存在" sub="持续服务保存工作，再由事件、定时或人工决定唤醒，不要求模型永不停止" />
      <ArtifactWindow x={65} y={112} w={670} h={99} title="持续委托">
        <SlotTape
          x={90}
          y={156}
          cellH={36}
          cells={[
            { text: "稳定身份", w: 154, hue: "lavender" },
            { text: "任务与待办", w: 154, hue: "blue" },
            { text: "触发与批准", w: 154, hue: "yellow" },
            { text: "外部动作记录", w: 154, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={80} y={253} w={640} h={65} title="长期办事的产品，需要哪些控制？" sub="产品路线、停止范围、记忆与授权" hue="yellow" active onClick={() => select?.("ch29-personal-observations")} />
      <Card x={80} y={335} w={640} h={65} title="推理、状态与工具，怎样跨设备接续？" sub="Agent as a Service 的运行契约" hue="blue" active onClick={() => select?.("ch29-personal-aaas")} />
      <Card x={80} y={410} w={640} h={65} title="同时做很多事，谁负责验收与收口？" sub="SuperAgent 与 Flock 任务责任" hue="sage" active onClick={() => select?.("ch29-personal-superagent")} />
    </>
  );
}
function Observations({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="不按宣传排名，按身份、执行与责任路线看产品" sub="独立邮箱、云电脑、多角色与可编辑记忆，解决的不是同一个问题" />
        <ArtifactWindow x={55} y={112} w={320} h={135} title="外部可寻址身份" hue="yellow">
          <text x={80} y={169} fontSize={14}>
            Cue / Fo / Instinct
          </text>
          <text x={80} y={211} fontSize={13}>
            邮箱、电话、支付或跨主体协调
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={135} title="应用生态与环境" hue="blue">
          <text x={450} y={169} fontSize={14}>
            dots / Muse / Spark
          </text>
          <text x={450} y={211} fontSize={13}>
            连接应用、持续任务与隔离工作区
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={55} y={289} w={320} h={135} title="任务与角色组织" hue="sage">
          <text x={80} y={346} fontSize={14}>
            Grok Bot / Manus
          </text>
          <text x={80} y={388} fontSize={13}>
            分工、项目知识与后台执行
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={289} w={320} h={135} title="部署或记忆可管理" hue="lavender">
          <text x={450} y={346} fontSize={14}>
            OpenClaw / Today
          </text>
          <text x={450} y={388} fontSize={13}>
            自托管配置或查看修订记忆
          </text>
        </ArtifactWindow>
        <Caption y={473}>多个角色不自动隔离，共用云电脑、浏览器与登录态仍会互相影响</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="关掉页面后等待事件，不是让一次调用持续两天" sub="同一个委托跨越多次执行、外部变化与人工确认，状态始终在会话之外" />
        <SlotTape
          x={65}
          y={119}
          cellH={55}
          cells={[
            { text: "保存委托", sub: "目标与不变限制", w: 220, hue: "blue" },
            { text: "事件符合条件", sub: "唤醒并继续调查", w: 220, hue: "yellow" },
            { text: "待批准", sub: "保存进度再等待", w: 220, hue: "sage" },
          ]}
        />
        <ArtifactWindow x={65} y={274} w={670} h={145} title="三个停止按钮，不能混成一个含糊的“停”">
          <SlotTape
            x={90}
            y={320}
            cellH={42}
            cells={[
              { text: "暂停主任务", w: 205, hue: "blue" },
              { text: "停止一个子任务", w: 205, hue: "peach" },
              { text: "取消未来计划", w: 205, hue: "yellow" },
            ]}
          />
          <text x={90} y={396} fontSize={13}>
            当前流程、并行分支、未来触发器各有身份与状态，分别核对生效范围
          </text>
        </ArtifactWindow>
        <Caption y={473}>暂停主任务，不自动取消定时计划，也不说明已派发的外部动作已撤销</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="真实凭证留在执行边界，授权随请求传到最终资源" sub="独立身份方便归责，但不能替代期限、限额、撤销与每次动作检查" />
        <ArtifactWindow x={55} y={112} w={320} h={258} title="记忆管理 · 用户可修订" hue="blue">
          <SlotTape
            x={80}
            y={160}
            cellH={39}
            cells={[
              { text: "来源与版本", w: 125, hue: "blue" },
              { text: "作用范围", w: 125, hue: "yellow" },
            ]}
          />
          <text x={80} y={254} fontSize={14}>
            事实 / 偏好 / 临时工作分层
          </text>
          <text x={80} y={298} fontSize={14}>
            更新、过期、更正、删除可见
          </text>
          <text x={80} y={345} fontSize={12}>
            能回忆身份，不等于行为遵守身份
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={258} title="动作边界 · 逐次判定" hue="sage">
          <SlotTape
            x={450}
            y={160}
            cellH={39}
            cells={[
              { text: "替代 token", w: 125, hue: "lavender" },
              { text: "容器外凭证", w: 125, hue: "sage" },
            ]}
          />
          <text x={450} y={254} fontSize={14}>
            执行目标、资源与操作匹配批准
          </text>
          <text x={450} y={298} fontSize={14}>
            用户撤权，已运行任务也受影响
          </text>
          <text x={450} y={345} fontSize={12}>
            查外部状态，不只听 Agent 自述
          </text>
        </ArtifactWindow>
        <Caption y={473}>Muse 的外部凭证与 Sentinel、dots 的动作审核，分别减少暴露与越权面</Caption>
      </>
    );
  return (
    <>
      <Heading title="省下操心之后，还要扣除审批、纠错与接管的负担" sub="商业路线是判断：C 端可能靠交易与广告，B 端可能按岗位、任务或成果计费" />
      <ArtifactWindow x={55} y={112} w={320} h={236} title="面向个人的信任账" hue="yellow">
        <text x={80} y={170} fontSize={14}>
          推荐候选与商业关系清晰标注
        </text>
        <text x={80} y={216} fontSize={14}>
          不能用更高佣金挤掉用户目标
        </text>
        <text x={80} y={262} fontSize={14}>
          生态是否开放，决定能办哪些事
        </text>
        <text x={80} y={326} fontSize={12}>
          免费入口是一条商业设想，不是结局
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={112} w={320} h={236} title="面向企业的结果账" hue="blue">
        <text x={450} y={170} fontSize={14}>
          进入数据、流程与角色权限
        </text>
        <text x={450} y={216} fontSize={14}>
          按可核验结果计算收益与成本
        </text>
        <text x={450} y={262} fontSize={14}>
          记录人回来纠正和补上下文的次数
        </text>
        <text x={450} y={326} fontSize={12}>
          厂商模拟完成率不等于客户成功率
        </text>
      </ArtifactWindow>
      <Card x={100} y={398} w={600} h={65} title="净价值 = 节省的关注 − 维护与接管成本" sub="核实际完成、审批、纠错、接管与运行开销" hue="sage" />
    </>
  );
}
const xy = (x: number, y: number): [number, number, number] => [(y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)), (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)), 0];
function Aaas({ step, paused = true }: { step: number; paused?: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="Loop 在沙箱里面，还是把沙箱当远程工具？" sub="框架、SDK 与托管描述构建入口；实际部署位置决定隔离与恢复责任" />
        <DiagramZone x={55} y={114} w={320} h={290} title="Agent IN Sandbox" hue="blue">
          <ArtifactWindow x={80} y={163} w={270} h={197} title="同一任务环境">
            <SlotTape
              x={102}
              y={207}
              cellH={39}
              cells={[
                { text: "Harness Loop", w: 110, hue: "lavender" },
                { text: "命令与依赖", w: 110, hue: "blue" },
              ]}
            />
            <text x={102} y={312} fontSize={13}>
              工作区直接可用，升级与恢复耦合
            </text>
          </ArtifactWindow>
        </DiagramZone>
        <DiagramZone x={425} y={114} w={320} h={290} title="Sandbox as Tool" hue="sage">
          <Card x={450} y={162} w={270} h={58} title="服务端 Harness" sub="模型凭证可留沙箱之外" hue="lavender" />
          <Arrow
            points={[
              [585, 220],
              [585, 289],
            ]}
            label="远程调用"
          />
          <Card x={450} y={294} w={270} h={58} title="独立工具沙箱" sub="执行文件与命令，返回实际结果" hue="sage" />
        </DiagramZone>
        <Caption y={473}>服务容器不必是代码执行沙箱；模型本身也可通过远程 API 调用</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="换推理执行者，与换工具执行端，是两种切换" sub="Brain 可留在云端调用本地 Hands；云端状态服务不是把文件和活动进程自动搬走" />
        <ArtifactWindow x={55} y={112} w={690} h={119} title="Harness 交接 · 同一时刻一个执行者" hue="lavender">
          <SlotTape
            x={80}
            y={160}
            cellH={40}
            cells={[
              { text: "撤销旧执行权", w: 210, hue: "peach" },
              { text: "兼容检查点与状态", w: 210, hue: "blue" },
              { text: "新端认领继续", w: 210, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={55} y={287} w={690} h={145} title="Hands 切换 · 只改后续工具路由" hue="blue">
          <SlotTape
            x={80}
            y={333}
            cellH={39}
            cells={[
              { text: "能力 / 权限", w: 210, hue: "blue" },
              { text: "文件 / 依赖", w: 210, hue: "yellow" },
              { text: "已派发执行 ID", w: 210, hue: "sage" },
            ]}
          />
          <text x={80} y={411} fontSize={13}>
            旧调用按原 ID 查询结算；迁移活动执行另做停止、保存、恢复，不能重发
          </text>
        </ArtifactWindow>
        <Caption y={474}>Context、Memory、Checkpoint、待办与工作区都要就绪，不只同步聊天记录</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <MetricStrip
          x={40}
          items={[
            { label: "任务", value: "稳定 Run ID" },
            { label: "工具", value: "稳定 executionId" },
            { label: "等待状态", value: "先落盘再释放" },
            { label: "恢复", value: "先查原结果" },
          ]}
        />
        <IsoCubeBlock x={xy(155, 230)[0]} y={xy(155, 230)[1]} originY={280} unit={25} title="Harness" glyph="cpu" spec="持有当前任务执行权" tone="lavender" />
        <IsoCubeBlock x={xy(400, 230)[0]} y={xy(400, 230)[1]} originY={280} unit={25} title="持久状态" glyph="db" spec="检查点 / 等待集合" tone="accent" />
        <IsoCubeBlock x={xy(650, 230)[0]} y={xy(650, 230)[1]} originY={280} unit={25} title="长工具" glyph="server" spec="测试继续，不销毁执行" tone="yellow" />
        <IsoFlow points={[xy(205, 230), xy(350, 230)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(450, 230), xy(600, 230)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(650, 280), xy(650, 345), xy(400, 345), xy(400, 280)]} originY={280} unit={25} arrow active paused={paused} marbleFill="#a6c8a3" />
        <ArtifactWindow x={80} y={385} w={640} h={60} title="恢复就绪检查">
          <text x={105} y={434} fontSize={13}>
            结果持久后通知；重新认领执行权，匹配等待条件再应用，未知状态先查询
          </text>
        </ArtifactWindow>
        <StageLegend
          x={40}
          items={[
            { label: "授权意图与持久派发", color: "#f3d478" },
            { label: "结果确认再恢复", color: "#a6c8a3" },
          ]}
        />
      </>
    );
  return (
    <>
      <Heading title="框架组织行为，服务层接续工作，平台承载应用" sub="把 AgentScope 服务打成镜像部署到 AgentCore，不会自动补齐自建恢复协议" />
      <ArtifactWindow x={55} y={112} w={690} h={88} title="AgentScope · Agent 怎样工作" hue="lavender">
        <text x={80} y={169} fontSize={14}>
          Workspace、Memory、Skill、Subagent、上下文、文件系统与交互
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={55} y={239} w={690} h={88} title="服务层 · 工作怎样跨请求交付" hue="blue">
        <text x={80} y={296} fontSize={14}>
          受理、持久状态、执行权、可靠调度、工具交接、权限与业务验收
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={55} y={366} w={690} h={88} title="AgentCore · 镜像承载与接入" hue="yellow">
        <text x={80} y={423} fontSize={14}>
          启动、端口、角色、网络、资源、调用与观测；状态与工具后端另行连接
        </text>
      </ArtifactWindow>
    </>
  );
}
function Super({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="Router 保持对人连续，Worker 隔离并发任务" sub="中心只处理任务之间的关系，不亲自做具体工作，避免重新变成重型 Team Lead" />
        <ArtifactWindow x={55} y={110} w={690} h={100} title="事件入口">
          <SlotTape
            x={80}
            y={156}
            cellH={37}
            cells={[
              { text: "Trigger 落库去重", w: 210, hue: "blue" },
              { text: "规则 Fast Path", w: 210, hue: "yellow" },
              { text: "少数复杂进 Router", w: 210, hue: "lavender" },
            ]}
          />
        </ArtifactWindow>
        <Card x={55} y={292} w={210} h={79} title="Worker · 修 Bug" sub="独立 Session 与工具过程" hue="blue" />
        <Card x={295} y={292} w={210} h={79} title="Worker · 写方案" sub="独立 Session 与工具过程" hue="yellow" />
        <Card x={535} y={292} w={210} h={79} title="Worker · 跑数据" sub="独立 Session 与工具过程" hue="sage" />
        <ArtifactWindow x={105} y={414} w={590} h={64} title="已有 Thread 订阅">
          <text x={130} y={464} fontSize={13}>
            后续事件直接送订阅 Worker，少走 Router，结论仍统一对外
          </text>
        </ArtifactWindow>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="窗口留近期片段，长工具后台化，插话才更早被处理" sub="Inline / Spill 按局部性装入内容，引用图支持沿 Trigger、Thread 与 Worker 逐跳取回" />
        <ArtifactWindow x={55} y={112} w={320} h={257} title="窗口像 Cache" hue="blue">
          <BudgetBar
            x={80}
            y={182}
            w={265}
            title="有限窗口"
            segments={[
              { label: "近期相关", ratio: 55, hue: "blue" },
              { label: "摘要 / ID", ratio: 45, hue: "yellow" },
            ]}
          />
          <text x={80} y={278} fontSize={14}>
            低频详情在外，引用保取回路径
          </text>
          <text x={80} y={326} fontSize={13}>
            近期召回不等于跨月记忆已解决
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={257} title="耗时工具变事件" hue="sage">
          <SlotTape
            x={450}
            y={160}
            cellH={40}
            cells={[
              { text: "start → ID", w: 125, hue: "blue" },
              { text: "结果事件", w: 125, hue: "sage" },
            ]}
          />
          <text x={450} y={254} fontSize={14}>
            循环保持短，下一步处理新要求
          </text>
          <text x={450} y={298} fontSize={14}>
            需要时 stop，不能只收不处理
          </text>
          <text x={450} y={344} fontSize={12}>
            原型前台命令超过 5 秒转后台
          </text>
        </ArtifactWindow>
        <Caption y={472}>全双工不让模型同时推理两件事，而是去掉等待同步工具造成的阻塞</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="Ticket 记工作，Mandate 记凭什么允许做" sub="确定性核心是任务状态唯一写入者，模型只提议；主动规则先试运行再放开" />
        <ArtifactWindow x={55} y={112} w={320} h={253} title="开工前逐层检查" hue="blue">
          <SlotTape
            x={80}
            y={159}
            cellH={38}
            cells={[
              { text: "消息落库去重", w: 125, hue: "blue" },
              { text: "已有 owner", w: 125, hue: "yellow" },
            ]}
          />
          <text x={80} y={253} fontSize={14}>
            程序校验身份、规则版本与状态
          </text>
          <text x={80} y={296} fontSize={14}>
            Router 提议，不直接改权威任务
          </text>
          <text x={80} y={341} fontSize={12}>
            外部消息始终是数据，不提升指令等级
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={253} title="同一事务先记账" hue="sage">
          <SlotTape
            x={450}
            y={159}
            cellH={38}
            cells={[
              { text: "Ticket 状态", w: 125, hue: "blue" },
              { text: "Outbox 动作", w: 125, hue: "sage" },
            ]}
          />
          <text x={450} y={253} fontSize={14}>
            提交后后台派发，崩溃后接着确认
          </text>
          <text x={450} y={296} fontSize={14}>
            恢复先查代码与 PR 实际状态
          </text>
          <text x={450} y={341} fontSize={12}>
            旧 Mandate 重用前对照当前规则
          </text>
        </ArtifactWindow>
        <Caption y={473}>原型单机单仓库且命令包装不构成隔离，不能把它当企业权限沙箱</Caption>
      </>
    );
  if (step === 3)
    return (
      <>
        <Heading title="Flock 的 Quest 活得比会话久，交付后还要待验收" sub="控制面保存目标、标准与唯一负责人，执行面可以失败、重试或更换执行者" />
        <SlotTape
          x={65}
          y={116}
          cellH={54}
          cells={[
            { text: "受理 / 执行", sub: "责任与目标明确", w: 220, hue: "blue" },
            { text: "提交一版结果", sub: "进入待验收", w: 220, hue: "yellow" },
            { text: "认可 / 退回", sub: "旧版本仍可回查", w: 220, hue: "sage" },
          ]}
        />
        <ArtifactWindow x={65} y={278} w={310} h={152} title="Channel 限定上下文与权限" hue="blue">
          <text x={90} y={336} fontSize={14}>
            验收新会话，无执行者上下文
          </text>
          <text x={90} y={377} fontSize={14}>
            成员改变，新对话切换可见范围
          </text>
          <text x={90} y={412} fontSize={12}>
            跨空间建任务需双方授权
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={278} w={310} h={152} title="任务关系自然形成 DAG" hue="sage">
          <text x={450} y={336} fontSize={14}>
            子任务与依赖必须有归属
          </text>
          <text x={450} y={377} fontSize={14}>
            依赖满足唤下游；子项全结束唤父项
          </text>
          <text x={450} y={412} fontSize={12}>
            沿任务与版本引用找历史证据
          </text>
        </ArtifactWindow>
        <Caption y={473}>执行成功不等于任务被认可，业务没有天然完成信号时更要写验收标准</Caption>
      </>
    );
  return (
    <>
      <Heading title="@ 只是沟通，Quest 才是正式委派，避免互相唤醒" sub="一次报数出现八个执行实例的教训：把“被点名”和“领执行权”接在了一起" />
      <ArtifactWindow x={55} y={112} w={320} h={235} title="错误链路" hue="peach">
        <SlotTape
          x={80}
          y={159}
          cellH={41}
          cells={[
            { text: "被 @", w: 125, hue: "yellow" },
            { text: "当成委派", w: 125, hue: "peach" },
          ]}
        />
        <text x={80} y={254} fontSize={14}>
          回应又拆任务、通知其他 Agent
        </text>
        <VerdictBadge x={80} y={301} ok={false} text="自我点名与反复启动" />
      </ArtifactWindow>
      <ArtifactWindow x={425} y={112} w={320} h={235} title="按状态明确唤醒语义" hue="sage">
        <text x={450} y={171} fontSize={14}>
          @ 仅回应，正式建单才领执行权
        </text>
        <text x={450} y={217} fontSize={14}>
          抄送不唤醒，连续互叫最多 3 次
        </text>
        <text x={450} y={263} fontSize={14}>
          人介入后重置，超界拒绝创建
        </text>
        <text x={450} y={325} fontSize={12}>
          跨 Channel 往返上限提示重新划边界
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={100} y={400} w={600} h={61} title="状态先算出该叫醒谁，再按需启动模型">
        <text x={125} y={449} fontSize={13}>
          长消息保头尾与取回路径，按工作关系检索，不把全部历史推入新窗口
        </text>
      </ArtifactWindow>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch29-personal-index": [
    { label: "持续委托与三类机制入口", render: (_, s) => <Index step={0} select={s} /> },
    { label: "产品服务契约与实现层次", render: () => <Index step={1} /> },
  ],
  "llm-ch29-personal-observations": [
    { label: "产品路线与责任边界", render: () => <Observations step={0} /> },
    { label: "事件等待与三个停止范围", render: () => <Observations step={1} /> },
    { label: "可修订记忆与逐次授权", render: () => <Observations step={2} /> },
    { label: "个人信任与企业结果账", render: () => <Observations step={3} /> },
  ],
  "llm-ch29-personal-aaas": [
    { label: "沙箱内循环与远程工具两模式", render: () => <Aaas step={0} /> },
    { label: "推理权与执行端两种切换", render: () => <Aaas step={1} /> },
    { label: "长工具等待与持久恢复", canvas: "iso", render: (p) => <Aaas step={2} paused={p} /> },
    { label: "框架服务平台三层交付", render: () => <Aaas step={3} /> },
  ],
  "llm-ch29-personal-superagent": [
    { label: "事件 Router 与隔离 Worker", render: () => <Super step={0} /> },
    { label: "窗口局部性与异步响应", render: () => <Super step={1} /> },
    { label: "任务授权对象与先记账", render: () => <Super step={2} /> },
    { label: "Quest 控制面与独立验收", render: () => <Super step={3} /> },
    { label: "沟通委派分开避免唤醒循环", render: () => <Super step={4} /> },
  ],
};

for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch29-personal">
        <style>{`.golden-ch29-personal path[marker-end]{filter:none}.golden-ch29-personal text[font-size="10.5"],.golden-ch29-personal text[font-size="10.8"],.golden-ch29-personal text[font-size="11"],.golden-ch29-personal text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
