import type { Lesson } from "../../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson
} from "../../shared";
export const sourceUrls: string[] = [
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/deep-dive.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/harness-decisions.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/agentcore-ticket-triage.html",
];
export const lessons:Lesson[] = [
  {id:"ch29-jev-index",title:"决策专题导读",scene:"llm-ch29-jev-index",isOverview:true,
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/",steps:[
    {title:"把“小而快的判断”从长篇生成中拆出来",anchor:"判断验证地图",
     lead:"决策模型给结构化判断，代码和 Harness 决定如何采用。",
     points:[
      {label:"输出",text:"分类、评分和是否判断适合程序分支"},
      {label:"控制",text:"候选、阈值、权限、执行和验收仍由系统负责"},
     ],takeaway:"类型正确不保证判断正确，概率与置信度也不是成功收据。"},
    {title:"从原子判断到完整业务，哪里需要哪种证据？",anchor:"三种决策类型",
     lead:"模型机制、接入、路由与评测分别验证，不相互替代。",
     points:[
      {label:"起步",text:"理解类型化输入与概率含义，先接一个明确用途"},
      {label:"应用",text:"工单、模型路由和运维各用自身业务样本验证"},
      {label:"验收",text:"阈值、概率校准、回退与完整任务效果分开核对"},
     ],takeaway:"结构正确、判断可用与完整业务受益，分别设置验收。"},
   ]},
  {id:"ch29-jev-primitives",title:"决策类型与概率",scene:"llm-ch29-jev-primitives",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/deep-dive.html",steps:[
    {title:"共享 state，独立问题，返回预定义答案空间内的判断",anchor:"概率置信边界",
     lead:"Choice 选项、Score 等级、Noul 命题对应不同语义。",
     points:[
      {label:"输入",text:"state 提供必要材料，问题 ID 关联标准和答案"},
      {label:"三类型",text:"单选给分布，分档给分数，是非给成立概率"},
      {label:"组合",text:"多题可一次请求，代码按各题含义组合"},
     ],takeaway:"明确规则与日期计算交给代码；不要把算术多跳推理塞给分类器。"},
    {title:"置信度高，是分布集中，不是“这题正确率就是这么高”",anchor:"原子问题拆开",
     lead:"校准谈大量预测与实际频率，单次仍可能选错。",
     points:[
      {label:"概率",text:"反映候选结果倾向，目标业务需检查实际频率"},
      {label:"置信度",text:"Choice 和 Score 概括分布集中度，不直接表示本题正确率"},
      {label:"结构",text:"选项内仍可能误判，不同原语问同题也可能不一致"},
     ],takeaway:"用自己的业务标注检查概率，不把分布集中度当单题正确率。"},
    {title:"原子问题与计算逻辑分开，降低一次判断跨度",anchor:"工具采用边界",
     lead:"明确命题与字段，让代码完成可确定的组合。",
     points:[
      {label:"拆问题",text:"分别问索要密码、奖励诱导与身份冲突"},
      {label:"写方向",text:"说明 P(true) 究竟代表命题成立还是不成立"},
      {label:"计算外置",text:"日期、金额与权限事实先交代码核对"},
     ],takeaway:"同一材料可多题，但题间独立读出不保证真实事件统计独立。"},
   ]},
  {id:"ch29-jev-harness",title:"Harness 决策接线",scene:"llm-ch29-jev-harness",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/harness-decisions.html",steps:[
    {title:"工具适用、调用放行、操作成功，是三个检查点",anchor:"归档证据修订",
     lead:"工具筛选只改变候选目录，不改变权限和业务事实。",
     points:[
      {label:"筛选",text:"逐工具可多选，不确定或服务失败回退原目录"},
      {label:"防护",text:"具体调用执行前检查，强制模式失败拒绝保护动作"},
      {label:"事实",text:"原权限参数幂等仍校验，成功还需业务系统收据"},
     ],takeaway:"路由先排不合格候选，阶段显式切换；语义通过不能当授权。"},
    {title:"压缩先归档，检索先 ACL，修订只改文字不重放工具",anchor:"四态失败策略",
     lead:"语义判断嵌入各位置，但每处保留原有安全与状态契约。",
     points:[
      {label:"信息",text:"不确定材料保留，归档失败不压缩，恢复不重执行"},
      {label:"证据",text:"先过滤权限，保留可纠正错误前提的事实"},
      {label:"输出",text:"最终稿有限次纯文本修订，不带工具，不重跑业务"},
     ],takeaway:"监督与轨迹评估只观察建议，不能自行停止任务或提交完成。"},
    {title:"影子模式先收样本，各用途失败时的回退方向不同",anchor:"工单分类接线",
     lead:"通过、失败、证据不足与调用故障不能混成一个低分。",
     points:[
      {label:"状态",text:"区分明确不通过、证据不足与接口故障"},
      {label:"模式",text:"默认关闭，SHADOW 记录建议，ENFORCE 按用途采用"},
      {label:"预算",text:"单次超时不等于总预算，重试退避也计算入判断耗时"},
     ],takeaway:"代码评审监督和在线轨迹评估仅 OFF/SHADOW，离线脚本不证明模型效果。"},
   ]},
  {id:"ch29-jev-ticket",title:"工单分诊与部署",scene:"llm-ch29-jev-ticket",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/agentcore-ticket-triage.html",steps:[
    {title:"分诊只定类别和优先级，诊断报告仍要查询业务依据",anchor:"服务发布交付",
     lead:"决策模型分类，生成模型结合工单和手册给复核建议。",
     points:[
      {label:"分类",text:"按影响范围和企业标准决定类别优先级，校验枚举"},
      {label:"资料",text:"工单查询与手册检索补事实和操作依据"},
      {label:"边界",text:"分类不是根因，报告需要人工核对资料与影响"},
     ],takeaway:"所有用户登录失败与发票补开分别处理，类别不是根因结论。"},
    {title:"代码包发布应用，Team 再接任务归属与报告审核",anchor:"阶段路由判断",
     lead:"平台就绪、服务调用与团队成果验收是不同证据层。",
     points:[
      {label:"打包",text:"应用运行依赖随 JAR 入 ZIP，平台按启动配置运行"},
      {label:"更新",text:"OSS 包覆盖不改运行快照，需显式更新 Agent"},
      {label:"协作",text:"可信任务上下文传给 Worker，Leader 审核后用户验收"},
     ],takeaway:"普通与流式调用都要验证，Team 高代码协作通常先按白名单受控开放。"},
   ]},
];
function Index({ step, select }: { step: number; select?: SelectLesson }) {
  const routes = step
    ? [
        ["ch29-jev-hiroute", "当前简单，为什么仍换强模型？", "类别、难度、胜任与证据"],
        ["ch29-jev-local", "本地决策，历史就不会上云吗？", "内网 d3 与工作模型"],
        ["ch29-jev-evals", "调阈值为何不能救一切？", "排序、校准与原子聚合"],
        ["ch29-jev-ops", "单题更快，整场排障更好吗？", "读出、回退与接入位置"],
      ]
    : [
        ["ch29-jev-primitives", "概率、置信度和类型分别是什么？", "Choice / Score / Noul"],
        ["ch29-jev-harness", "判断通过就能操作业务吗？", "候选、授权、执行、结果"],
        ["ch29-jev-ticket", "怎样把分诊判断变成可交付服务？", "工单、手册、报告与发布"],
      ];
  return (
    <>
      <Heading title={step ? "接口答对一题，到完整任务受益，还隔着采用策略" : "很多环节需要一个判断，不需要模型写一段解释"} sub="材料与答案范围写清，返回连续分数，由代码决定分支与动作" />
      <ArtifactWindow x={65} y={107} w={670} h={99} title="结构化决策链" hue="blue">
        <SlotTape
          x={90}
          y={151}
          cellH={36}
          cells={[
            { text: "相关 state", w: 205, hue: "blue" },
            { text: "独立问题与判据", w: 205, hue: "yellow" },
            { text: "答案分布 / 概率", w: 205, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      {routes.map((r, i) => (
        <Card
          key={r[0]}
          x={step ? (i % 2 ? 425 : 55) : 80}
          y={step ? 255 + Math.floor(i / 2) * 117 : 240 + i * 73}
          w={step ? 320 : 640}
          h={step ? 76 : 59}
          title={r[1]}
          sub={r[2]}
          hue={i % 2 ? "sage" : "blue"}
          active
          onClick={() => select?.(r[0])}
        />
      ))}
    </>
  );
}
function Types({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="一份 state，多道带 ID 的问题，答案由程序准确接回" sub="候选定义可输出的空间，不保证候选里一定存在正确选项" />
        <ArtifactWindow x={55} y={110} w={310} h={275} title="输入请求" hue="blue">
          <text x={80} y={166} fontFamily="monospace" fontSize={13}>
            state: 工单、事实、候选、判据
          </text>
          <SlotTape
            x={80}
            y={202}
            cellH={39}
            cells={[
              { text: "q_class", w: 125, hue: "blue" },
              { text: "Choice", w: 125, hue: "blue" },
            ]}
          />
          <SlotTape
            x={80}
            y={262}
            cellH={39}
            cells={[
              { text: "q_severity", w: 125, hue: "yellow" },
              { text: "Score", w: 125, hue: "yellow" },
            ]}
          />
          <text x={80} y={357} fontSize={13}>
            共享材料，不串接另一道题的答案
          </text>
        </ArtifactWindow>
        <Arrow
          points={[
            [365, 245],
            [435, 245],
          ]}
        />
        <ArtifactWindow x={435} y={110} w={310} h={275} title="类型化结果" hue="sage">
          <text x={460} y={166} fontSize={14}>
            Choice：选团队 + 选项分布
          </text>
          <text x={460} y={214} fontSize={14}>
            Score：有序档位 + 分数分布
          </text>
          <text x={460} y={262} fontSize={14}>
            Noul：命题成立的概率
          </text>
          <VerdictBadge x={460} y={328} ok={false} text="结构合法仍可能选错" />
        </ArtifactWindow>
        <Caption y={473}>互斥分类用 Choice；多工具可能同时适用时分别问命题，不强做单选</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="分布集中，不等于这一次肯定选对" sub="confidence 概括分布形状；概率校准要和大量样本的实际频率对照" />
        <ArtifactWindow x={55} y={113} w={320} h={261} title="一次选择 · 已定义候选" hue="blue">
          <BudgetBar
            x={80}
            y={181}
            w={265}
            title="候选分布"
            segments={[
              { label: "A · 0.90", ratio: 90, hue: "blue" },
              { label: "B", ratio: 10, hue: "yellow" },
            ]}
          />
          <text x={80} y={277} fontSize={14}>
            选项 A 明显集中
          </text>
          <VerdictBadge x={80} y={321} ok={false} text="不推出本题 90% 正确" />
        </ArtifactWindow>
        <ArtifactWindow x={425} y={113} w={320} h={261} title="一组预测 · 业务标注" hue="sage">
          <SlotTape
            x={450}
            y={161}
            cellH={40}
            cells={[
              { text: "约 0.80 分组", w: 125, hue: "blue" },
              { text: "实际错误比例", w: 125, hue: "yellow" },
            ]}
          />
          <text x={450} y={277} fontSize={14}>
            预测失败概率与失败频率对照
          </text>
          <text x={450} y={327} fontSize={13}>
            换领域、判据或版本后重新检查
          </text>
        </ArtifactWindow>
        <Caption y={473}>单次 Noul 的 P(true)、Choice 的分布集中度、总体正确率不是同一个量</Caption>
      </>
    );
  return (
    <>
      <Heading title="原子判断问清楚，算术与逻辑组合由代码承担" sub="少给无关上下文，显式定义字段路径、正反方向与可判定条件" />
      <ArtifactWindow x={55} y={112} w={320} h={269} title="分开判断，别塞一个宽泛问题" hue="blue">
        <SlotTape
          x={80}
          y={159}
          cellH={38}
          cells={[
            { text: "是否索要密码", w: 125, hue: "peach" },
            { text: "P(true)", w: 125, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={80}
          y={223}
          cellH={38}
          cells={[
            { text: "是否奖励诱导", w: 125, hue: "peach" },
            { text: "P(true)", w: 125, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={80}
          y={287}
          cellH={38}
          cells={[
            { text: "发件身份冲突", w: 125, hue: "peach" },
            { text: "P(true)", w: 125, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [375, 245],
          [425, 245],
        ]}
      />
      <ArtifactWindow x={425} y={112} w={320} h={269} title="代码采用层" hue="sage">
        <text x={450} y={171} fontSize={14}>
          按明确业务规则组合判断
        </text>
        <text x={450} y={219} fontSize={14}>
          日期差、金额与权限查代码事实
        </text>
        <text x={450} y={267} fontSize={14}>
          多跳推理保留生成或推理路径
        </text>
        <VerdictBadge x={450} y={325} ok={false} text="判断分数不直接执行动作" />
      </ArtifactWindow>
      <Caption y={473}>选项缺失、双重否定、注入与材料噪声，分别进入真实测试集</Caption>
    </>
  );
}
function Harness({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="筛目录、放行调用、确认成功，是三个独立挂点" sub="JevClient 提供判断，Harness 采用，业务系统与代码保留强制边界" />
        <ArtifactWindow x={55} y={111} w={690} h={102} title="推理之前 · 工具候选">
          <SlotTape
            x={80}
            y={157}
            cellH={37}
            cells={[
              { text: "必选工具保留", w: 210, hue: "blue" },
              { text: "可选工具逐项判断", w: 210, hue: "yellow" },
              { text: "故障回原目录", w: 210, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Card x={55} y={280} w={210} h={82} title="筛选仅改变可见目录" sub="不确定不能悄悄删能力" hue="blue" />
        <Arrow
          points={[
            [265, 321],
            [295, 321],
          ]}
        />
        <Card x={295} y={280} w={210} h={82} title="具体调用前检查" sub="权限、参数、幂等仍验证" hue="yellow" />
        <Arrow
          points={[
            [505, 321],
            [535, 321],
          ]}
        />
        <Card x={535} y={280} w={210} h={82} title="业务系统结果" sub="查询真实目标状态" hue="sage" />
        <VerdictBadge x={225} y={414} ok={false} text="工具适用 ≠ 获得权限 ≠ 动作成功" />
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="压缩前归档，证据先 ACL，修订不能重放业务动作" sub="语义判断放在不同位置，每处都保留自己的状态、安全与采用契约" />
        <ArtifactWindow x={55} y={112} w={320} h={145} title="上下文与记忆" hue="blue">
          <text x={80} y={169} fontSize={14}>
            保最近消息、系统约束与未完成调用
          </text>
          <text x={80} y={209} fontSize={14}>
            先归档再压缩，归档失败就保留
          </text>
          <text x={80} y={240} fontSize={12}>
            恢复读原消息，不再次执行旧工具
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={145} title="检索证据准入" hue="yellow">
          <text x={450} y={169} fontSize={14}>
            先做访问控制，再识别注入与相关性
          </text>
          <text x={450} y={209} fontSize={14}>
            保留能纠正用户错误前提的事实
          </text>
          <text x={450} y={240} fontSize={12}>
            Memory 准入另判价值与冲突
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={100} y={320} w={600} h={112} title="最终文本有限次修订" hue="sage">
          <SlotTape
            x={125}
            y={366}
            cellH={38}
            cells={[
              { text: "审核原稿", w: 180, hue: "blue" },
              { text: "无工具修订", w: 180, hue: "yellow" },
              { text: "重审通过再发", w: 180, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={473}>不确定、审核出错或次数耗尽，都不发布未经认可的草稿</Caption>
      </>
    );
  return (
    <>
      <Heading title="FAIL、证据不足与接口故障，不能都变成一个零分" sub="用途决定失败方向；先 SHADOW 收真实样本，再明确打开 ENFORCE" />
      <SlotTape
        x={55}
        y={113}
        cellH={53}
        cells={[
          { text: "PASS", sub: "满足判据", w: 172, hue: "sage" },
          { text: "FAIL", sub: "明确不满足", w: 172, hue: "peach" },
          { text: "INCONCLUSIVE", sub: "证据不够", w: 172, hue: "yellow" },
          { text: "ERROR", sub: "调用失败", w: 172, hue: "blue" },
        ]}
      />
      <ArtifactWindow x={55} y={275} w={320} h={155} title="可用性优先的候选判断" hue="blue">
        <text x={80} y={333} fontSize={14}>
          筛工具 / 模型路由出错
        </text>
        <text x={80} y={376} fontSize={14}>
          回原目录 / 原有模型路径
        </text>
        <text x={80} y={412} fontSize={12}>
          仍受原权限、上下文与配额限制
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={275} w={320} h={155} title="保护动作与发布判断" hue="peach">
        <text x={450} y={333} fontSize={14}>
          具体调用检查故障 → 不派发
        </text>
        <text x={450} y={376} fontSize={14}>
          最终审核故障 → 不发布
        </text>
        <text x={450} y={412} fontSize={12}>
          总判断预算包含重试与退避
        </text>
      </ArtifactWindow>
      <Caption y={474}>监督、轨迹评估、代码评审仍只观察建议；不能自行结束任务或合并代码</Caption>
    </>
  );
}
function Ticket({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="全用户登录 502 与补开发票，分诊结果不同但都不是根因" sub="百炼决策模型给类别与优先级，生成模型查工单与手册后组织建议" />
        <ArtifactWindow x={55} y={112} w={320} h={159} title="工单 A · 服务全部中断" hue="peach">
          <text x={80} y={170} fontSize={14}>
            全部用户登录 502，十分钟前开始
          </text>
          <SlotTape
            x={80}
            y={209}
            cellH={38}
            cells={[
              { text: "技术问题", w: 125, hue: "blue" },
              { text: "P1", w: 125, hue: "peach" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={159} title="工单 B · 无服务中断" hue="yellow">
          <text x={450} y={170} fontSize={14}>
            补开上期发票
          </text>
          <SlotTape
            x={450}
            y={209}
            cellH={38}
            cells={[
              { text: "账单问题", w: 125, hue: "yellow" },
              { text: "P3", w: 125, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={105} y={333} w={590} h={102} title="lookup_ticket + lookup_runbook → qwen-plus 报告">
          <text x={130} y={390} fontSize={14}>
            影响范围、日志、近期变更、处理依据与待确认项 → 人工复核
          </text>
        </ArtifactWindow>
        <Caption y={473}>枚举校验先过，资料查询再做；优先级不能代替生产根因确诊</Caption>
      </>
    );
  return (
    <>
      <Heading title="上传包不等于更新运行版本，就绪也不等于报告合格" sub="Java 应用与依赖打成 app.jar 放 ZIP 根目录，平台按启动与端口配置运行" />
      <ArtifactWindow x={55} y={113} w={320} h={255} title="代码包到运行快照" hue="blue">
        <SlotTape
          x={80}
          y={161}
          cellH={38}
          cells={[
            { text: "ZIP / app.jar", w: 125, hue: "blue" },
            { text: "显式更新 Agent", w: 125, hue: "yellow" },
          ]}
        />
        <text x={80} y={252} fontSize={14}>
          Java 17 · java -jar · 端口 8080
        </text>
        <VerdictBadge x={80} y={306} ok={false} text="OSS 覆盖不会自动更新快照" />
      </ArtifactWindow>
      <ArtifactWindow x={425} y={113} w={320} h={255} title="运行调用到团队交付" hue="sage">
        <text x={450} y={173} fontSize={14}>
          普通 / 流式调用核实际报告
        </text>
        <text x={450} y={221} fontSize={14}>
          可信任务上下文传给 Worker
        </text>
        <text x={450} y={269} fontSize={14}>
          report.md → Leader 审核
        </text>
        <text x={450} y={327} fontSize={13}>
          用户按工单事实与依据验收
        </text>
      </ArtifactWindow>
      <Caption y={473}>请求 ID、决策、工具、手册与耗时关联；部署健康与业务验收分别核对</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch29-jev-index": [
    { label: "决策类型与接入入口", render: (_, s) => <Index step={0} select={s} /> },
    { label: "阶段路由与效果验证入口", render: (_, s) => <Index step={1} select={s} /> },
  ],
  "llm-ch29-jev-primitives": [
    { label: "共享状态和三种输出类型", render: () => <Types step={0} /> },
    { label: "分布置信度与跨样本校准", render: () => <Types step={1} /> },
    { label: "原子问题与代码采用边界", render: () => <Types step={2} /> },
  ],
  "llm-ch29-jev-harness": [
    { label: "候选调用结果三挂点", render: () => <Harness step={0} /> },
    { label: "归档检索与有限文本修订", render: () => <Harness step={1} /> },
    { label: "四状态与用途决定回退", render: () => <Harness step={2} /> },
  ],
  "llm-ch29-jev-ticket": [
    { label: "工单真实条件分诊与资料生成", render: () => <Ticket step={0} /> },
    { label: "代码包快照与团队交付", render: () => <Ticket step={1} /> },
  ],
};

for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch29-jev-foundations">
        <style>{`.golden-ch29-jev-foundations path[marker-end]{filter:none}.golden-ch29-jev-foundations text[font-size="10.5"],.golden-ch29-jev-foundations text[font-size="10.8"],.golden-ch29-jev-foundations text[font-size="11"],.golden-ch29-jev-foundations text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
