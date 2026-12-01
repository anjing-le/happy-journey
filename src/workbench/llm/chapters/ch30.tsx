import type { Lesson } from "../../types";
import { Heading, Caption, Card, Arrow, ArtifactWindow, SlotTape, DiagramZone, StepBadge, VerdictBadge, MetricStrip, IsoCubeBlock, IsoFlow, StageLegend, type IllustrationPages, type SelectLesson} from "../shared";
export const sourceUrls: string[] = ["https://aliyun.github.io/ai-agent-handbook/outlook/", "https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html"];
export const lessons:Lesson[] = [
  {id:"ch30-overview",title:"本章导读",scene:"llm-ch30-overview",isOverview:true,
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"每个团队都重造权限、恢复与审计，何时该下沉？",anchor:"先看重复代价",
     lead:"Agentic OS 讨论共享系统职责，尚非成熟通用品类。",
     points:[
      {label:"组织痛点",text:"多框架多租户重复实现，任务语义却各不相同"},
      {label:"下沉标准",text:"可复用且需外部强制或独立验证"},
      {label:"保留边界",text:"业务规则、终止条件与验收标准留在应用"},
     ],takeaway:"不必换内核；先证明能力能强制、能验证、能维护。"},
   ]},
  {id:"ch30-descent",title:"30.1 什么应该下沉",scene:"llm-ch30-descent",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"六种重复工程，汇成同一个组织问题",anchor:"下沉判据拆解",
     lead:"缺少共享层时，每个 Agent 都要重做边界与证据。",
     points:[
      {label:"对象分散",text:"Run 语义不一，Context 被当权威状态"},
      {label:"执行分散",text:"环境闲置与峰值拥塞，能力副作用描述不足"},
      {label:"治理分散",text:"委派撤销不完整，证据口径无法比较"},
     ],takeaway:"任务外置、发现与授权分离、变更靠证据，是全书共同底线。"},
    {title:"不是所有共性代码都值得变成系统服务",anchor:"两条演进会合",
     lead:"下沉须可复用，并至少满足外部强制或独立验证。",
     points:[
      {label:"复用性",text:"重复实现差异不产生业务价值"},
      {label:"强制性",text:"被约束 Agent 不配合时仍能执行限制"},
      {label:"可验证性",text:"独立证据支撑结果与恢复判断"},
     ],takeaway:"上下文压缩通用机制可复用，具体策展与验收语义不下沉。"},
    {title:"叫操作系统，不代表必须重新发明内核",anchor:"公共对象分工",
     lead:"平台能力下沉与宿主承载增强，会合于环境授权证据。",
     points:[
      {label:"上层下沉",text:"公共 Run、能力接口、身份与治理"},
      {label:"底层上托",text:"创建回收、隔离、压力观测与资源调节"},
      {label:"成熟度边界",text:"现有工业探索多是服务增强与功能融合"},
     ],takeaway:"早期预览与实验组件众多，不等于成熟通用实现。"},
   ]},
  {id:"ch30-objects",title:"30.2 运行对象与租约",scene:"llm-ch30-objects",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"系统管理什么，先把九类对象说清",anchor:"租约派生撤回",
     lead:"系统管理公共运行对象，不代替应用决定任务怎么做。",
     points:[
      {label:"执行主体",text:"身份与 Run 独立，Session 不等同任务"},
      {label:"工作能力",text:"Workspace、Skill、Tool 与 MCP 各自版本化"},
      {label:"系统约束",text:"Budget Lease、Policy 与 Evidence 支撑控制"},
     ],takeaway:"九个对象不是九个产品，更不是必须拆成九个服务。"},
    {title:"终止主任务，所有子任务权限真的失效了吗？",anchor:"操作三态恢复",
     lead:"租约把资源、操作、期限与撤销方式绑定到 Run。",
     points:[
      {label:"授予时",text:"限定资源量、操作集、有效期与父级来源"},
      {label:"派生时",text:"子任务范围不能超过父租约"},
      {label:"终止时",text:"级联撤销并验证旧凭证与后台调用不可用"},
     ],takeaway:"模型足够聪明，不能成为放宽不可撤销权限的理由。",animated:true},
    {title:"远程重启发出后进程崩溃，本地回滚不够",anchor:"三层职责划分",
     lead:"恢复逻辑必须区分计划、已发出与已确认结果。",
     points:[
      {label:"计划中",text:"动作尚未发出，可按当前权限继续"},
      {label:"已发出",text:"结果未知，先查远端而不是盲目重试"},
      {label:"已确认",text:"按真实结果续行或显式补偿"},
     ],takeaway:"工作区快照无法撤销数据库写入、邮件或远程重启。"},
   ]},
  {id:"ch30-layers",title:"30.3 三层怎样分工",scene:"llm-ch30-layers",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"应用之下三层职责，不是三步调用顺序",anchor:"有效密度代价",
     lead:"公共运行、承载效率与治理证据分别解决不同约束。",
     points:[
      {label:"运行服务",text:"管理 Run 生命周期、状态接口与资源租约"},
      {label:"系统承载",text:"创建、恢复、回收、共享与压力调节"},
      {label:"治理证据",text:"身份策略、路径判定与独立因果记录"},
     ],takeaway:"系统与应用之间最重要的红线是任务语义不下沉。"},
    {title:"同样机器塞更多沙箱，不代表交付更划算",anchor:"平台宿主分工",
     lead:"有效密度必须受完成时间、尾延迟与相邻干扰约束。",
     points:[
      {label:"节省资源",text:"模板、按需加载、暂停与空闲回收"},
      {label:"新增代价",text:"恢复开销、集中唤醒与共享争用"},
      {label:"验收口径",text:"同负载同服务目标比较单位任务成本"},
     ],takeaway:"不能只报告沙箱数量而忽略首次可用与恢复完成时间。",animated:true},
    {title:"平台、宿主和应用，各自保留什么？",anchor:"接口语义缺口",
     lead:"放在哪层由强制收益与调用成本决定，不由名字决定。",
     points:[
      {label:"平台控制面",text:"组织身份、审批、版本、配额与评估基线"},
      {label:"宿主系统",text:"进程网络隔离、回收和独立行为观测"},
      {label:"应用 Harness",text:"业务规则、上下文选择、终止与结果验收"},
     ],takeaway:"逐个能力说明归属与运行范围，不按产品名称整体担保。"},
   ]},
  {id:"ch30-interfaces",title:"30.4 替换要付出什么",scene:"llm-ch30-interfaces",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"接口没变，模型换了却开始漏掉中间约束",anchor:"组合行为回归",
     lead:"协议兼容不能证明完整任务的行为等价。",
     points:[
      {label:"模型与编排",text:"工具调用合法仍可能做错多步任务"},
      {label:"编排与承载",text:"Run 语义不可绑定某进程内存布局"},
      {label:"能力与环境",text:"副作用、幂等、恢复覆盖范围必须声明"},
     ],takeaway:"模型、框架、协议与运行后端替换，都要完整 Harness 回归。"},
    {title:"解耦不是复杂度消失，而是组合需要被维护",anchor:"六类接口标准",
     lead:"交付不仅要有接口，还要有支持组合与升级证据。",
     points:[
      {label:"版本矩阵",text:"模型、框架、协议、运行时独立演进"},
      {label:"隐式改变",text:"更新不改签名，也可能改变生成行为"},
      {label:"评估前提",text:"同负载权限与目标验证替换可接受"},
     ],takeaway:"无法说明支持周期、兼容组合与回归方式，解耦仍是风险。"},
    {title:"标准化先约定什么，不该过早钉死什么？",anchor:"自治边界阶梯",
     lead:"互通、语义一致与证据可比，是三个不同的门槛。",
     points:[
      {label:"六类接口",text:"对象、身份、能力、事件、评估、环境"},
      {label:"形成机制",text:"上游贡献、多方实现与可复现测评"},
      {label:"当前缺口",text:"副作用幂等声明与跨框架 Run 语义仍待收敛"},
     ],takeaway:"先让差异可测量，再谈行为统一；别把一家实现固化成标准。"},
   ]},
  {id:"ch30-autonomy",title:"30.5 自治必须可收回",scene:"llm-ch30-autonomy",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"从建议到跨组织自治，每一步都要补边界与证据",anchor:"负向路径检验",
     lead:"自主性上限由可撤销范围与可证明范围共同决定。",
     points:[
      {label:"L1–L2",text:"建议与单步批准，动作资源和授权一一对应"},
      {label:"L3–L4",text:"预算租约与长任务，恢复记录可区分操作阶段"},
      {label:"L5",text:"跨域委派链可验证，责任归属可审计"},
     ],takeaway:"自治范围与运行成熟度是两把标尺，不用等级数字互相替代。"},
    {title:"观测到越权，和真正挡住越权，是两回事",anchor:"逐项标明边界",
     lead:"覆盖所有可用路径、失败拒绝并通过负向测试，才称强制。",
     points:[
      {label:"覆盖路径",text:"入口、凭证、网络、文件、原生工具与后台"},
      {label:"失败模式",text:"判定服务不可用时也不能放行"},
      {label:"接入分级",text:"外部强制、包装中介、仅观测、不支持"},
     ],takeaway:"未观察到写入不等于只读，必须验证写路径不可达。"},
    {title:"同一产品有安全钩子和 eBPF，也不能整体称受控",anchor:"检验开放问题",
     lead:"按能力、路径和证据分别描述接入范围。",
     points:[
      {label:"包装器中介",text:"hook 受运行时是否绕过影响，需测试覆盖"},
      {label:"仅观测",text:"eBPF 可以独立采集，但本身不负责阻断"},
      {label:"恢复边界",text:"权限撤回、显式补偿、查询当前事实分别验证"},
     ],takeaway:"日志、网页和工具输出是数据，不能成为扩权依据。"},
   ]},
  {id:"ch30-future",title:"30.6 怎样判断进展",scene:"llm-ch30-future",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html",steps:[
    {title:"开放问题不能只听新名词，要看什么证据出现",anchor:"四类前沿信号",
     lead:"Run 语义、跨域授权与副作用声明都需要多实现验证。",
     points:[
      {label:"统一运行",text:"多个框架共享状态语义且宿主可观测约束"},
      {label:"委派身份",text:"第三方可验证凭证与配套撤销机制"},
      {label:"动作语义",text:"协议字段确实改变重试、补偿和风险分级"},
     ],takeaway:"有字段定义与运行时真正按字段执行是两层证据。"},
    {title:"隔离、共享与自进化，什么时候值得信任？",anchor:"回看系统导读",
     lead:"共享系统职责是否成立，最终靠强制、独立证据和维护。",
     points:[
      {label:"运行收益",text:"同时公开创建吞吐、空载占用、恢复与隔离"},
      {label:"共享安全",text:"默认分域与越权检测，同目标比较质量成本"},
      {label:"变更自治",text:"分级准入、回滚与持续回归不能缺席"},
     ],takeaway:"专用执行域研究有价值，但不能写成通用 Agentic OS 已落地。"},
   ]},
];
function Overview({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="每个应用都重做运行、权限与审计，代价开始落在组织上" sub="Agentic OS 指正在形成的系统职责；任务怎样完成，仍由应用定义" />
      <ArtifactWindow x={80} y={105} w={640} h={83} title="三个应用，各自拼接相同基础工程">
        <SlotTape
          x={104}
          y={147}
          cellH={25}
          cells={[
            { text: "Run", w: 118, hue: "blue" },
            { text: "环境", w: 118, hue: "yellow" },
            { text: "权限", w: 118, hue: "peach" },
            { text: "工具", w: 118, hue: "sage" },
            { text: "证据", w: 118, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      {[
        ["descent", "哪些重复值得下沉？", "复用且需要外部强制或独立验证"],
        ["objects", "任务停了，凭证为何没停？", "运行对象、派生租约与三态证据"],
        ["layers", "沙箱更多就更便宜吗？", "运行、承载、治理三层职责"],
        ["interfaces", "换模型为何仍会做错？", "语义、版本组合与同条件回归"],
        ["autonomy", "能看见就能控制吗？", "路径、负向测试与失败拒绝"],
        ["future", "新名字怎样变成真进展？", "七个开放问题的检验信号"],
      ].map((q, i) => (
        <Card key={q[0]} x={i % 2 ? 425 : 55} y={225 + Math.floor(i / 2) * 80} w={320} h={62} title={q[1]} sub={q[2]} hue={i % 2 ? "sage" : "blue"} active onClick={() => select?.("ch30-" + q[0])} />
      ))}
      <Caption y={472}>不是把所有代码变成公共服务，而是让边界生效、证据可用、演进可维护</Caption>
    </>
  );
}
function Descent({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="名称都叫 Run，计量和恢复却对不上" sub="跨框架汇总时，进程、会话与图执行的差异会变成真实治理缺口" />
        <ArtifactWindow x={55} y={112} w={310} h={184} title="三个应用的运行记录" hue="blue">
          <SlotTape
            x={80}
            y={159}
            cellH={40}
            cells={[
              { text: "应用 A", w: 82, hue: "blue" },
              { text: "run=会话", w: 170, hue: "blue" },
            ]}
          />
          <SlotTape
            x={80}
            y={220}
            cellH={40}
            cells={[
              { text: "应用 B", w: 82, hue: "yellow" },
              { text: "run=进程", w: 170, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [365, 205],
            [435, 205],
          ]}
        />
        <ArtifactWindow x={435} y={112} w={310} h={184} title="汇总时的六个断口" hue="peach">
          <text x={460} y={169} fontSize={13}>
            对象不一 / 环境闲置与突发拥塞
          </text>
          <text x={460} y={207} fontSize={13}>
            副作用不明 / 摘要冒充恢复事实
          </text>
          <text x={460} y={245} fontSize={13}>
            撤权不全 / 证据口径无法比较
          </text>
          <text x={460} y={279} fontSize={12}>
            同名字段不自动具有相同后果
          </text>
        </ArtifactWindow>
        <DiagramZone x={85} y={355} w={630} h={81} title="不能拿对话摘要填补系统事实" hue="yellow">
          <SlotTape
            x={109}
            y={381}
            cellH={29}
            cells={[
              { text: "Run 身份", w: 192, hue: "blue" },
              { text: "权威任务状态", w: 192, hue: "sage" },
              { text: "可关联操作记录", w: 192, hue: "lavender" },
            ]}
          />
        </DiagramZone>
        <Caption y={472}>对象与动作元数据先标准化；具体上下文如何策展仍留在应用</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="下沉须满足：复用，并且能外部强制或独立验证" sub="多个应用重复实现，不足以证明系统应当接管它" />
        <DiagramZone x={55} y={116} w={320} h={291} title="逐项判断，而非三项任选其一" hue="blue">
          <StepBadge x={85} y={165} num={1} />
          <Card x={120} y={144} w={230} h={60} title="重复差异没有业务价值？" sub="如创建沙箱、工作区快照" hue="blue" />
          <StepBadge x={85} y={265} num={2} />
          <Card x={120} y={244} w={230} h={60} title="强制 / 独立验证至少一项" sub="不配合仍限制，或外部留证" hue="sage" />
          <VerdictBadge x={80} y={355} ok text="两层条件同时成立" />
        </DiagramZone>
        <ArtifactWindow x={435} y={116} w={310} h={291} title="能力归属判定" hue="yellow">
          <SlotTape
            x={460}
            y={164}
            cellH={40}
            cells={[
              { text: "网络出口", w: 125, hue: "sage" },
              { text: "外部强制", w: 125, hue: "sage" },
            ]}
          />
          <SlotTape
            x={460}
            y={245}
            cellH={40}
            cells={[
              { text: "行为观测", w: 125, hue: "blue" },
              { text: "独立证据", w: 125, hue: "blue" },
            ]}
          />
          <VerdictBadge x={460} y={350} ok={false} text="业务验收标准不下沉" />
        </ArtifactWindow>
        <Caption y={471}>放平台、宿主或内核，由强制收益与成本决定；更底层不是目标</Caption>
      </>
    );
  return (
    <>
      <Heading title="平台往下提供公共接口，宿主往上改善承载" sub="两条演进会合于任务、环境、授权与证据，不必重新发明内核" />
      <ArtifactWindow x={55} y={115} w={320} h={224} title="平台能力下沉" hue="lavender">
        <SlotTape
          x={80}
          y={165}
          cellH={42}
          cells={[
            { text: "Run 接口", w: 125, hue: "blue" },
            { text: "租约 / 身份", w: 125, hue: "yellow" },
          ]}
        />
        <text x={80} y={265} fontSize={14}>
          公共状态、工具目录、治理事件
        </text>
        <text x={80} y={310} fontSize={13}>
          不要求更换已有框架与 Shell
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={115} w={320} h={224} title="宿主系统承载增强" hue="sage">
        <SlotTape
          x={450}
          y={165}
          cellH={42}
          cells={[
            { text: "预热 / 回收", w: 125, hue: "sage" },
            { text: "隔离 / 压力", w: 125, hue: "blue" },
          ]}
        />
        <text x={450} y={265} fontSize={14}>
          轻量创建、按需加载与资源调节
        </text>
        <text x={450} y={310} fontSize={13}>
          同等完成目标下提高有效密度
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [215, 339],
          [215, 392],
          [585, 392],
          [585, 339],
        ]}
      />
      <Caption y={433}>ANOLISA 将入口、上下文效率、运行安全组织为可独立启用的组件</Caption>
      <Caption y={474}>现有探索多是服务增强与功能融合；基础机制重构仍主要是专用研究</Caption>
    </>
  );
}
const xy = (x: number, y: number): [number, number, number] => [(y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)), (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)), 0];
function Objects({ step, paused = true }: { step: number; paused?: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="九类对象有独立身份与生命周期，不是九个产品" sub="Run 跨进程推进，Session 维持交互连续，二者可以交叉而不相等" />
        <ArtifactWindow x={55} y={112} w={690} h={111} title="执行归属">
          <SlotTape
            x={80}
            y={159}
            cellH={42}
            cells={[
              { text: "Agent 身份", sub: "责任主体", w: 210, hue: "lavender" },
              { text: "Run", sub: "可暂停恢复的执行", w: 210, hue: "blue" },
              { text: "Session", sub: "交互连续性", w: 210, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <SlotTape
          x={80}
          y={287}
          cellH={47}
          cells={[
            { text: "Workspace", sub: "文件与制品", w: 210, hue: "blue" },
            { text: "Skill", sub: "版本化行动方法", w: 210, hue: "sage" },
            { text: "Tool / MCP", sub: "独立注册与授权", w: 210, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={80}
          y={388}
          cellH={43}
          cells={[
            { text: "Budget Lease", sub: "额度、操作与期限", w: 210, hue: "peach" },
            { text: "Policy", sub: "强制边界", w: 210, hue: "lavender" },
            { text: "Evidence", sub: "恢复与审计输入", w: 210, hue: "sage" },
          ]}
        />
      </>
    );
  if (step === 1)
    return (
      <>
        <MetricStrip
          x={40}
          items={[
            { label: "父任务", value: "Run R-17" },
            { label: "设定预算", value: "最多 100 次调用" },
            { label: "设定期限", value: "30 分钟" },
            { label: "终止后", value: "派生授权级联撤回", tone: "peach" },
          ]}
        />
        <IsoCubeBlock x={xy(400, 200)[0]} y={xy(400, 200)[1]} originY={280} unit={25} title="父租约" glyph="shield" spec="资源 / 操作 / 期限" tone="yellow" />
        <IsoCubeBlock x={xy(195, 385)[0]} y={xy(195, 385)[1]} originY={280} unit={25} title="子任务 A" glyph="server" spec="只读，最多 20 次" tone="accent" />
        <IsoCubeBlock x={xy(600, 385)[0]} y={xy(600, 385)[1]} originY={280} unit={25} title="子任务 B" glyph="server" spec="隔离目录，最多 30 次" tone="sage" />
        <IsoFlow points={[xy(360, 235), xy(130, 300), xy(130, 385), xy(150, 385)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(440, 235), xy(670, 300), xy(670, 385), xy(650, 385)]} originY={280} unit={25} arrow active paused={paused} />
        <VerdictBadge x={225} y={275} ok={false} text="子租约不得扩大父级范围" />
        <StageLegend
          x={40}
          items={[
            { label: "按父级范围派生", color: "#f3d478" },
            { label: "停止后测旧凭证与后台调用", color: "#e8a18c", failed: true },
          ]}
        />
      </>
    );
  return (
    <>
      <Heading title="重启命令已经发出，文件回滚不能说明远端没重启" sub="恢复依据必须区分计划、派发与确认，不能把未知当作尚未执行" />
      <SlotTape
        x={65}
        y={112}
        cellH={54}
        cells={[
          { text: "计划中", sub: "尚未发出", w: 220, hue: "blue" },
          { text: "已发出", sub: "结果未知", w: 220, hue: "yellow" },
          { text: "已确认", sub: "远端结果留存", w: 220, hue: "sage" },
        ]}
      />
      <ArtifactWindow x={65} y={260} w={310} h={156} title="本地工作区快照" hue="blue">
        <text x={90} y={318} fontSize={14}>
          恢复配置文件，只恢复其覆盖范围
        </text>
        <VerdictBadge x={90} y={365} ok={false} text="不会撤销远程副作用" />
      </ArtifactWindow>
      <ArtifactWindow x={425} y={260} w={310} h={156} title="恢复调度器" hue="sage">
        <text x={450} y={318} fontSize={14}>
          按 operationId 查询远端结果
        </text>
        <text x={450} y={357} fontSize={14}>
          再决定续行、重试或显式补偿
        </text>
        <text x={450} y={393} fontSize={12}>
          幂等键贯穿原动作与安全重试
        </text>
      </ArtifactWindow>
      <Caption y={473}>历史记忆也可能过期；恢复前重新查询当前事实与授权</Caption>
    </>
  );
}
function Layers({ step, paused = true }: { step: number; paused?: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="系统层管理对象与边界，应用保留任务语义" sub="三层按职责划分，不是任务必须依次经过的三个步骤" />
        <DiagramZone x={55} y={111} w={690} h={74} title="应用 Harness · 不下沉" hue="paper" dashed>
          <SlotTape
            x={80}
            y={137}
            cellH={27}
            cells={[
              { text: "业务规则", w: 157, hue: "paper" },
              { text: "上下文策展", w: 157, hue: "paper" },
              { text: "终止条件", w: 157, hue: "paper" },
              { text: "结果验收", w: 157, hue: "paper" },
            ]}
          />
        </DiagramZone>
        <ArtifactWindow x={80} y={235} w={640} h={203} title="公共系统职责" hue="blue">
          <SlotTape
            x={105}
            y={279}
            cellH={37}
            cells={[
              { text: "运行服务", w: 150, hue: "blue" },
              { text: "Run / Session / Workspace / 租约", w: 440, hue: "blue" },
            ]}
          />
          <SlotTape
            x={105}
            y={331}
            cellH={37}
            cells={[
              { text: "系统承载", w: 150, hue: "yellow" },
              { text: "创建 / 恢复 / 回收 / 压力反馈", w: 440, hue: "yellow" },
            ]}
          />
          <SlotTape
            x={105}
            y={383}
            cellH={37}
            cells={[
              { text: "治理与证据", w: 150, hue: "sage" },
              { text: "身份 / 策略 / 独立观测 / 操作记录", w: 440, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={474}>任务对象能通用，怎样才算做好不能由系统替业务决定</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <MetricStrip
          x={40}
          items={[
            { label: "设定容量", value: "同一台宿主" },
            { label: "任务阶段", value: "等待 → 集中运行" },
            { label: "调度目标", value: "完成时间与尾延迟" },
            { label: "成本口径", value: "每个成功任务" },
          ]}
        />
        <IsoCubeBlock x={xy(160, 235)[0]} y={xy(160, 235)[1]} originY={280} unit={25} title="等待任务" glyph="queue" spec="状态留存，推理可释放" tone="accent" />
        <IsoCubeBlock x={xy(400, 235)[0]} y={xy(400, 235)[1]} originY={280} unit={25} title="承载调度" glyph="cpu" spec="按活跃状态分配容量" tone="yellow" />
        <IsoCubeBlock x={xy(650, 235)[0]} y={xy(650, 235)[1]} originY={280} unit={25} title="执行环境" glyph="server" spec="集中编译 / 测试会争用" tone="peach" />
        <IsoFlow points={[xy(210, 235), xy(350, 235)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(450, 235), xy(600, 235)]} originY={280} unit={25} arrow active paused={paused} />
        <ArtifactWindow x={100} y={350} w={600} h={82} title="节省与代价同算">
          <text x={125} y={404} fontSize={14}>
            模板 / 暂停 / 回收节省空载；创建 / 唤醒 / 恢复消耗时间与容量
          </text>
        </ArtifactWindow>
        <StageLegend
          x={40}
          items={[
            { label: "真实活跃任务", color: "#f3d478" },
            { label: "沙箱数不等于有效吞吐", color: "#e8a18c" },
          ]}
        />
      </>
    );
  return (
    <>
      <Heading title="平台定组织规则，宿主限制执行，应用定义成功" sub="跨层调用成本不应超过它换来的强制与验证收益" />
      <ArtifactWindow x={55} y={115} w={690} h={110} title="平台控制面" hue="lavender">
        <SlotTape
          x={80}
          y={161}
          cellH={38}
          cells={[
            { text: "身份 / 审批", w: 210, hue: "lavender" },
            { text: "配额 / 版本", w: 210, hue: "lavender" },
            { text: "组织评估口径", w: 210, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={55} y={260} w={330} h={152} title="宿主的外部强制" hue="sage">
        <text x={80} y={317} fontSize={14}>
          进程、网络、工作区边界
        </text>
        <text x={80} y={360} fontSize={14}>
          资源回收、独立行为采集
        </text>
        <text x={80} y={395} fontSize={12}>
          被约束者不配合仍应生效
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={260} w={320} h={152} title="应用的任务判断" hue="yellow">
        <text x={450} y={317} fontSize={14}>
          上下文选择、业务规则
        </text>
        <text x={450} y={360} fontSize={14}>
          何时停止、结果怎样验收
        </text>
        <text x={450} y={395} fontSize={12}>
          保留不同业务的价值差异
        </text>
      </ArtifactWindow>
      <Caption y={474}>公共组件可独立采用，责任划分不能被一个产品名吞掉</Caption>
    </>
  );
}
function Interfaces({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="四个接口之外，都有不能靠协议证明的行为" sub="可替换不是请求能发通，而是任务语义不重写、行为仍在可接受范围" />
        <SlotTape
          x={55}
          y={112}
          cellH={45}
          cells={[
            { text: "模型 ↔ Harness", w: 345, hue: "blue" },
            { text: "Harness ↔ Runtime", w: 345, hue: "lavender" },
          ]}
        />
        <ArtifactWindow x={55} y={192} w={330} h={129} title="协议合法，仍会遗漏约束" hue="peach">
          <text x={80} y={249} fontSize={14}>
            工具调用结构通过接口测试
          </text>
          <text x={80} y={291} fontSize={14}>
            多步结果却漏掉中间限制
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={192} w={320} h={129} title="状态外置，语义仍须一致" hue="yellow">
          <text x={450} y={249} fontSize={14}>
            Run、Session、Checkpoint
          </text>
          <text x={450} y={291} fontSize={14}>
            不能绑定运行时私有内存
          </text>
        </ArtifactWindow>
        <SlotTape
          x={55}
          y={367}
          cellH={50}
          cells={[
            { text: "能力 ↔ 协议", sub: "副作用 / 幂等 / 错误 / 授权", w: 345, hue: "sage" },
            { text: "Runtime ↔ 环境", sub: "快照能恢复什么、不能恢复什么", w: 345, hue: "blue" },
          ]}
        />
        <Caption y={474}>MCP 让能力可发现可调用，不把能力发现变成执行许可</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="实现可替换之后，版本组合必须有人维护" sub="模型更新可能不改变 API，却改变遵循指令与调用工具的行为" />
        <ArtifactWindow x={55} y={112} w={310} h={280} title="组合单元" hue="blue">
          <SlotTape
            x={80}
            y={160}
            cellH={36}
            cells={[
              { text: "模型 A1", w: 125, hue: "blue" },
              { text: "模型 A2", w: 125, hue: "blue" },
            ]}
          />
          <SlotTape
            x={80}
            y={223}
            cellH={36}
            cells={[
              { text: "Harness H1", w: 125, hue: "yellow" },
              { text: "协议 P1", w: 125, hue: "lavender" },
            ]}
          />
          <SlotTape
            x={80}
            y={286}
            cellH={36}
            cells={[
              { text: "后端 R1", w: 125, hue: "sage" },
              { text: "驱动 D1", w: 125, hue: "muted" },
            ]}
          />
          <text x={80} y={365} fontSize={13}>
            可支持组合、维护周期、升级路径
          </text>
        </ArtifactWindow>
        <Arrow
          points={[
            [365, 250],
            [435, 250],
          ]}
        />
        <ArtifactWindow x={435} y={112} w={310} h={280} title="同条件行为回归" hue="sage">
          <text x={460} y={171} fontSize={14}>
            相同任务集与负载
          </text>
          <text x={460} y={216} fontSize={14}>
            相同权限与服务目标
          </text>
          <text x={460} y={261} fontSize={14}>
            检查成功、恢复、越权与成本
          </text>
          <VerdictBadge x={460} y={335} ok text="通过才发布，失败可回退" />
        </ArtifactWindow>
        <Caption y={473}>评估是解耦的前提；没有可复现验证，只是把风险推迟到运行时</Caption>
      </>
    );
  return (
    <>
      <Heading title="互相调用、语义一致、证据可比，是三道不同的门" sub="标准先提炼多方实现中的共性，不把一家的内部结构固化成规范" />
      <SlotTape
        x={70}
        y={112}
        cellH={56}
        cells={[
          { text: "协议兼容", sub: "请求能被接收", w: 220, hue: "blue" },
          { text: "语义一致", sub: "错误、重试与状态后果相同", w: 220, hue: "yellow" },
          { text: "证据可比", sub: "运行评估沿用相同口径", w: 220, hue: "sage" },
        ]}
      />
      <ArtifactWindow x={70} y={278} w={660} h={135} title="六类接口，先让差异可以测量">
        <SlotTape
          x={95}
          y={324}
          cellH={33}
          cells={[
            { text: "运行对象", w: 100, hue: "blue" },
            { text: "身份授权", w: 100, hue: "lavender" },
            { text: "能力描述", w: 100, hue: "yellow" },
            { text: "事件因果", w: 100, hue: "sage" },
            { text: "评估口径", w: 100, hue: "peach" },
            { text: "环境契约", w: 100, hue: "blue" },
          ]}
        />
        <text x={95} y={391} fontSize={13}>
          上游贡献 / 多方共建 / 同条件可复现测评，共同减少私有补丁
        </text>
      </ArtifactWindow>
      <Caption y={473}>副作用与幂等字段只有真正改变恢复行为，才从声明变成互操作能力</Caption>
    </>
  );
}
function Autonomy({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="每多一层自治，就多一层必须收得回、证得明的责任" sub="这里 L1–L5 衡量自主范围；与运行成熟度 L1–L4 是两把不同标尺" />
        {[
          ["L1 建议", "人来执行", "建议可追溯"],
          ["L2 单步", "动作与资源批准", "每步执行记录"],
          ["L3 有界", "预算、目录、操作集", "轨迹与额度消耗"],
          ["L4 长任务", "可暂停恢复撤权", "计划 / 派发 / 确认"],
          ["L5 跨组织", "可验证委派链", "跨域责任审计"],
        ].map((a, i) => (
          <ArtifactWindow key={a[0]} x={55 + i * 140} y={210 - i * 24} w={128} h={180 + i * 24} title={a[0]} hue={i % 2 ? "yellow" : "sage"}>
            <text x={119 + i * 140} y={266 - i * 24} textAnchor="middle" fontSize={12}>
              {a[1]}
            </text>
            <text x={119 + i * 140} y={311 - i * 24} textAnchor="middle" fontSize={11.5}>
              {a[2]}
            </text>
          </ArtifactWindow>
        ))}
        <VerdictBadge x={170} y={431} ok={false} text="不能撤销又无法证明结果，不应扩大自主范围" />
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="能记录越权不等于挡得住越权，逐条绕过试一次" sub="判定组件故障也须拒绝；未观察到写入，不能证明写路径不可达" />
        <ArtifactWindow x={55} y={113} w={310} h={284} title="仅观测" hue="yellow">
          <text x={80} y={172} fontSize={14}>
            Agent → 原生工具 → 外部系统
          </text>
          <text x={80} y={218} fontSize={14}>
            eBPF 采集到了写操作
          </text>
          <VerdictBadge x={80} y={282} ok={false} text="告警到达时，动作已发生" />
          <text x={80} y={364} fontSize={13}>
            独立证据好，不代表具备阻断能力
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={435} y={113} w={310} h={284} title="强制边界检查清单" hue="sage">
          <SlotTape
            x={460}
            y={160}
            cellH={36}
            cells={[
              { text: "入口 / 凭证", w: 125, hue: "sage" },
              { text: "网络 / DNS", w: 125, hue: "sage" },
            ]}
          />
          <SlotTape
            x={460}
            y={220}
            cellH={36}
            cells={[
              { text: "文件 / IPC", w: 125, hue: "sage" },
              { text: "原生子进程", w: 125, hue: "sage" },
            ]}
          />
          <SlotTape
            x={460}
            y={280}
            cellH={36}
            cells={[
              { text: "后台 / 子 Agent", w: 125, hue: "sage" },
              { text: "交互控制台", w: 125, hue: "sage" },
            ]}
          />
          <text x={460} y={366} fontSize={13}>
            负向测试：绕过被拒，故障不放行
          </text>
        </ArtifactWindow>
        <Caption y={472}>每项已覆盖路径都要策略与采集证据印证，不能用局部通过担保全路径</Caption>
      </>
    );
  return (
    <>
      <Heading title="同一产品的 hook 与 eBPF，要分别说明控制范围" sub="外部强制、包装中介、仅观测、不支持，按具体能力与路径标注" />
      <ArtifactWindow x={55} y={115} w={320} h={210} title="Agent Sec Core · 包装器中介" hue="lavender">
        <text x={80} y={172} fontSize={14}>
          策略定义在外，hook 参与调用
        </text>
        <text x={80} y={216} fontSize={14}>
          能否绕开，取决于实际运行路径
        </text>
        <VerdictBadge x={80} y={275} ok={false} text="需要测试绕过路径" />
      </ArtifactWindow>
      <ArtifactWindow x={425} y={115} w={320} h={210} title="AgentSight · 独立观测" hue="blue">
        <text x={450} y={172} fontSize={14}>
          eBPF 关联模型、工具与进程行为
        </text>
        <text x={450} y={216} fontSize={14}>
          不要求 Agent 自报全部事实
        </text>
        <VerdictBadge x={450} y={275} ok={false} text="其本身不阻断动作" />
      </ArtifactWindow>
      <SlotTape
        x={70}
        y={385}
        cellH={43}
        cells={[
          { text: "强制 / 观测属性", w: 165, hue: "blue" },
          { text: "操作语义", w: 165, hue: "yellow" },
          { text: "执行路径", w: 165, hue: "sage" },
          { text: "证据质量", w: 165, hue: "lavender" },
        ]}
      />
      <Caption y={472}>外部文本只作材料，不能扩权；记忆更新、撤销与操作补偿仍需独立落实</Caption>
    </>
  );
}
function Future({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="三个接口问题，检验它们是否改变了多个实现的行为" sub="有共同字段不是终点，失败、恢复、撤权时能否表现一致才是进展" />
        <ArtifactWindow x={55} y={115} w={690} h={88} title="Run 语义" hue="blue">
          <text x={80} y={172} fontSize={14}>
            多个框架共同采用任务状态，宿主能观测并约束不合作的运行者
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={55} y={242} w={690} h={88} title="跨组织身份与委派" hue="lavender">
          <text x={80} y={299} fontSize={14}>
            独立第三方能验委派凭证，权限撤销可沿跨域链路生效
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={55} y={369} w={690} h={88} title="副作用、幂等与风险元数据" hue="sage">
          <text x={80} y={426} fontSize={14}>
            运行时真正依据声明改变重试、补偿与审批，而非只多几个字段
          </text>
        </ArtifactWindow>
      </>
    );
  return (
    <>
      <Heading title="剩下四个问题，判断标准也必须落在可测的结果上" sub="基础机制重构可先在代码、测试、数据分析等边界明确的专用执行域验证" />
      <ArtifactWindow x={55} y={113} w={320} h={134} title="隔离的成本曲线" hue="blue">
        <text x={80} y={170} fontSize={14}>
          创建吞吐、空载占用、恢复时延
        </text>
        <text x={80} y={211} fontSize={14}>
          与隔离强度一起公开比较
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={113} w={320} h={134} title="共享状态的安全" hue="sage">
        <text x={450} y={170} fontSize={14}>
          缓存、记忆、技能默认分域
        </text>
        <text x={450} y={211} fontSize={14}>
          可信入口绑定身份并检测越权
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={55} y={286} w={320} h={134} title="系统级基准" hue="yellow">
        <text x={80} y={343} fontSize={14}>
          同负载、权限与服务目标
        </text>
        <text x={80} y={384} fontSize={14}>
          同时评价质量、成本与安全
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={286} w={320} h={134} title="自进化变更边界" hue="lavender">
        <text x={450} y={343} fontSize={14}>
          变更分级、准入与持续回归
        </text>
        <text x={450} y={384} fontSize={14}>
          允许自动发布的范围仍可回滚
        </text>
      </ArtifactWindow>
      <Caption y={473}>能强制、能独立验证、能持续维护，才是共享系统职责成立的依据</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch30-overview": [{ label: "重复建设问题与六个可点击入口", render: (_, s) => <Overview select={s} /> }],
  "llm-ch30-descent": [
    { label: "跨框架运行记录的六个缺口", render: () => <Descent step={0} /> },
    { label: "复用与外部强制独立验证判据", render: () => <Descent step={1} /> },
    { label: "平台与宿主两条演进", render: () => <Descent step={2} /> },
  ],
  "llm-ch30-objects": [
    { label: "九类运行对象与独立生命周期", render: () => <Objects step={0} /> },
    { label: "父子租约派生与级联撤销", canvas: "iso", render: (p) => <Objects step={1} paused={p} /> },
    { label: "三态操作与快照恢复范围", render: () => <Objects step={2} /> },
  ],
  "llm-ch30-layers": [
    { label: "三层职责与应用语义边界", render: () => <Layers step={0} /> },
    { label: "等待任务集中唤醒与有效密度", canvas: "iso", render: (p) => <Layers step={1} paused={p} /> },
    { label: "平台宿主应用各自责任", render: () => <Layers step={2} /> },
  ],
  "llm-ch30-interfaces": [
    { label: "四个接口的语义缺口", render: () => <Interfaces step={0} /> },
    { label: "支持组合与完整任务回归", render: () => <Interfaces step={1} /> },
    { label: "六类标准接口与三道互操作门", render: () => <Interfaces step={2} /> },
  ],
  "llm-ch30-autonomy": [
    { label: "自治五级的边界与证据", render: () => <Autonomy step={0} /> },
    { label: "强制与观测的负向测试", render: () => <Autonomy step={1} /> },
    { label: "安全中介与独立采集分级", render: () => <Autonomy step={2} /> },
  ],
  "llm-ch30-future": [
    { label: "运行身份副作用的可检验信号", render: () => <Future step={0} /> },
    { label: "隔离共享评估变更四个方向", render: () => <Future step={1} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch30">
        <style>{`.golden-ch30 path[marker-end]{filter:none}.golden-ch30 text[font-size="10.5"],.golden-ch30 text[font-size="10.8"],.golden-ch30 text[font-size="11"],.golden-ch30 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
