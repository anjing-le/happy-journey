import type { Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  MetricStrip,
  IsoActorPlatform,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
const source = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-22.html";
const guide = "https://aliyun.github.io/ai-agent-handbook/optimization/";
export const sourceUrls: string[] = [source, guide];
export const lessons: Lesson[] = [
  {
    id: "ch22-guide",
    title: "本章导读",
    scene: "llm-ch22-guide",
    isOverview: true,
    sourceUrl: guide,
    steps: [
      {
        title: "低分就改 Prompt，为什么越改越不确定？",
        anchor: "建立判据",
        lead: "先校准评估判断，再让候选方案重新执行同一批题验证。",
        points: [
          { label: "两种动作", text: "评估检查已发生的执行，实验生成新回答和新轨迹" },
          { label: "可信判断", text: "完整输入、逐题标准与解释先经好坏样本校准" },
          { label: "受控采用", text: "看逐题退化、严重错误与成本，再进入发布流程" },
        ],
        takeaway: "修复不能只追平均分，要能说明改了什么、改善在哪、谁受影响。",
      },
    ],
  },
  {
    id: "ch22-criteria",
    title: "22.1 判据与评估器",
    scene: "llm-ch22-criteria",
    sourceUrl: source,
    steps: [
      {
        title: "从一类具体投诉开始，让合格答案有明确条件",
        anchor: "选择方式",
        lead: "先写通用质量要求，再按题目意图补充评分细则。",
        points: [
          { label: "回应问题", text: "核对用户真正要概念、功能覆盖还是操作指导" },
          { label: "材料支持", text: "关键说法有依据，操作步骤足以让用户继续执行" },
          { label: "分档解释", text: "满足、部分满足、不满足分别定义并给扣分理由" },
        ],
        takeaway: "涉及退款或权限变更时，还要检查业务结果，不能只评礼貌。",
      },
      {
        title: "确定规则用代码，语义质量与任务过程用对应评估",
        anchor: "分项得分",
        lead: "评估方式由判断对象决定，不由工具名称决定。",
        points: [
          { label: "Code", text: "JSON 格式、必填字段等确定条件先用规则检查" },
          { label: "LLM", text: "切题与遗漏判断要提供参考材料和评分细则" },
          { label: "Agent", text: "多步骤与工具结果一致性结合轨迹，按需加领域方法" },
        ],
        takeaway: "先复用能覆盖目标的预置评估器，真正需要业务知识再自定义。",
      },
      {
        title: "回答质量和业务完成分开评，别让平均分掩盖严重错误",
        anchor: "历史试评",
        lead: "多个评估结果必须有明确汇总含义，不能随手取平均。",
        points: [
          { label: "输出定义", text: "分数、判断与解释对应需要，分项按真实分析需求增加" },
          { label: "关键门槛", text: "回答流畅但退款失败，业务完成项仍然不通过" },
          { label: "可追溯", text: "评估器版本、标准、输入变量与数据范围一起记录" },
        ],
        takeaway: "总分只帮助排序，是否合格仍由业务关键条款判断。",
      },
    ],
  },
  {
    id: "ch22-history",
    title: "22.2 试评与历史评估",
    scene: "llm-ch22-history",
    sourceUrl: source,
    steps: [
      {
        title: "轨迹入口判断单多轮，Dataset 入口按已定义行语义映射",
        anchor: "字段校准",
        lead: "先明确一条样本包含什么，再配置范围、结束条件和采样。",
        points: [
          { label: "来源", text: "原轨迹与清洗后的数据集按任务需要选择" },
          { label: "多轮", text: "轨迹入口设置结束判断，预览为空检查是否已经结束" },
          { label: "规模", text: "演示最多 100 条只是候选上限，不保证有 100 条错误" },
        ],
        takeaway: "先小到能逐条读完解释，再扩大；结果数据集创建后配置不可修改。",
      },
      {
        title: "让评估器看到的是最终回答，不是碰巧同名的工具输出",
        anchor: "样本试评",
        lead: "字段名称可以自定义，实际内容必须对应变量含义。",
        points: [
          { label: "输入", text: "映射真正发给 Agent 的用户问题" },
          { label: "输出", text: "最终回答，不能接某个工具返回或另一条记录" },
          { label: "过程", text: "要检查多步任务就传完整轨迹，附件判断需材料可读" },
        ],
        takeaway: "先运行测试并读解释，再保存运行，单条预览不代表整批数据正确。",
      },
      {
        title: "好、坏、缺证三类样本，先把评估器本身试明白",
        anchor: "确认问题",
        lead: "扣分依据必须真的出现在这条样本里，缺证时应保留无法判断。",
        points: [
          { label: "好回答", text: "确认正确答案不会因标准过窄而被误伤" },
          { label: "坏回答", text: "泛泛提到关键词，不能冒充可执行操作说明" },
          { label: "缺材料", text: "检查附件与字段是否可读，不凭一句完成就判成功" },
        ],
        takeaway: "修改条款后重评同一批，确认坏例改判同时保住原有好例。",
      },
    ],
  },
  {
    id: "ch22-badcase",
    title: "22.3 低分复核与留样",
    scene: "llm-ch22-badcase",
    sourceUrl: source,
    steps: [
      {
        title: "先读分项解释与原始证据，再判断低分是否真是 Agent 问题",
        anchor: "采样边界",
        lead: "低分可以来自真实遗漏，也可以来自映射、评估器或执行条件。",
        points: [
          { label: "真实遗漏", text: "条款要求操作步骤，答案确实缺少，纳入候选" },
          { label: "误判", text: "答案已有内容，检查输出截断、错标准和字段映射" },
          { label: "异常缺证", text: "先修调用、采集范围或材料可读性，再讨论质量" },
        ],
        takeaway: "不要看到一个低分就马上改 Prompt；高分也要抽检防漏报。",
      },
      {
        title: "0.25 和 0.5 是当次回答的评分，不是通用能力排名",
        anchor: "持续发现",
        lead: "按同一评估器、数据范围与标准比较，解释才能对得上。",
        points: [
          { label: "演示数字", text: "功能覆盖和操作指导两题在一次回测中得到不同分数" },
          { label: "证据价值", text: "逐项遗漏解释帮助区分知识、回答组织或题目标准" },
          { label: "留样", text: "同类遗漏选代表例，也保留边界正常例和评估误判例" },
        ],
        takeaway: "分数不自带原因，不能从两个数字直接推导模型不够强。",
      },
      {
        title: "历史判断稳定后，再让新数据持续发现候选问题",
        anchor: "重新生成",
        lead: "持续评估产出线索，人工确认的小组问题才进入实验。",
        animated: true,
        points: [
          { label: "持续配置", text: "按间隔与采样处理新数据，大流量下按预算调整" },
          { label: "日常关注", text: "关键指标下降、重复问题与新场景优先" },
          { label: "补查", text: "专项历史评估补重点，误判样本回流评估器校准" },
        ],
        takeaway: "采样、候选总量和确认的 Badcase 数量是不同统计对象。",
      },
    ],
  },
  {
    id: "ch22-experiment",
    title: "22.4 新结果与对照",
    scene: "llm-ch22-experiment",
    sourceUrl: source,
    steps: [
      {
        title: "历史评估看旧行为，实验必须让候选重新生成结果",
        anchor: "固定条件",
        lead: "评分的新答案与新轨迹来自本次执行，不能继续拿旧回答打分。",
        points: [
          { label: "基准", text: "保存当前方案为 Baseline，第一轮只改有依据的一项" },
          { label: "新执行", text: "输入本次问题，得到本次答案和关联轨迹" },
          { label: "逐题细则", text: "参考与 Rubric 从同一题映射，功能题和操作题分开" },
        ],
        takeaway: "平台在线实验是直接配置模型运行，不等于生产 A/B 流量分配。",
      },
      {
        title: "同题同标准同起点，变化才有可解释性",
        anchor: "管线衔接",
        lead: "本轮独立黄金集在比较期间冻结，版本与参数同步留档。",
        points: [
          { label: "固定数据", text: "使用独立 Dataset 最新数据，实验期间不再写入修改" },
          { label: "固定判据", text: "评估器和逐题 Rubric 一致，核对映射实际生效" },
          { label: "记录变化", text: "Agent、模型、Prompt、参数与实际服务版本可追踪" },
        ],
        takeaway: "当前界面不能直接用历史版本发起实验，不能假定留档版本等于可选入口。",
      },
      {
        title: "过程评分可复用 Pipeline，但加工对象必须是实验新 Trace",
        anchor: "企业接入",
        lead: "线上样本和实验结果用一致加工规则，减少口径差异。",
        points: [
          { label: "新数据", text: "实验新执行产生追踪，进入选定加工规则" },
          { label: "字段", text: "提取工具状态、结构化业务结果或所需轨迹片段" },
          { label: "映射", text: "把 pipeline. 结果映射给评估器，核对对应本次运行" },
        ],
        takeaway: "只比较最终回答时可先不接管线，避免无收益的额外复杂度。",
      },
    ],
  },
  {
    id: "ch22-connect",
    title: "22.5 企业 Agent 接入",
    scene: "llm-ch22-connect",
    sourceUrl: source,
    steps: [
      {
        title: "有会话的 Agent，不能用一次请求的受理响应代替答案",
        anchor: "单题验证",
        lead: "先适配创建会话、发送问题、等待最终输出，再谈质量。",
        points: [
          { label: "执行入口", text: "在可访问内网服务的环境按计划 SDK 指引接入" },
          { label: "会话适配", text: "创建 Session，再发问题并获取最终回答，受理后继续等待" },
          { label: "样本隔离", text: "独立题目用独立会话，避免前题上下文污染后题" },
        ],
        takeaway: "服务地址相同不证明配置相同，实验记录必须关联实际版本。",
      },
      {
        title: "先跑通一道代表题，把连接适配与质量问题分开",
        anchor: "采用候选",
        lead: "问题确实发出、最终答案完整返回、轨迹正确关联，三项都读回。",
        points: [
          { label: "调用配置", text: "核对地址、请求头、问题组装、超时与本地逻辑" },
          { label: "记录对应", text: "实验记录能定位该题，需要过程评分时新轨迹可查" },
          { label: "再扩规模", text: "单题闭环后再小批，客户侧管理页面不是接入前提" },
        ],
        takeaway: "工具、技能、流程或编排改动都可比较，但要确认目标服务已用新版本。",
      },
    ],
  },
  {
    id: "ch22-adopt",
    title: "22.6 逐题比较与回归",
    scene: "llm-ch22-adopt",
    sourceUrl: source,
    steps: [
      {
        title: "先看退化题，再看改善题，最后核对关键正常场景",
        anchor: "波动来源",
        lead: "平均分更高，不代表关键错误消失，也不代表新增内容有依据。",
        points: [
          { label: "对比入口", text: "概览看趋势，配置看改动，同题样本看输出与分项" },
          { label: "采用条件", text: "严重错误消失、正常场景不退化、时延消耗可接受" },
          { label: "独立验证", text: "小批通过后跑历史回归，再测未参与修改的独立样本" },
        ],
        takeaway: "输出变长和低耗时都不是独立升级理由，关键条款不通过就不能采用。",
      },
      {
        title: "固定回答重复评分，与 Agent 重跑同一批题，测的是两种波动",
        anchor: "形成回归",
        lead: "分数变化先看答案和执行条件，不能一律怪评分细则。",
        points: [
          { label: "评估器", text: "同一固定回答反复打分，观察判断稳定性" },
          { label: "Agent", text: "重新执行同批题，包含答案工具和环境的变化" },
          { label: "失败口径", text: "质量或整服务交付比较先定义，不能结果出来后改统计" },
        ],
        takeaway: "调用失败、额度不足和未拿到最终答案都要解释，不悄悄删除。",
      },
      {
        title: "回归集、校准集和未解决问题分别沉淀，发布后继续收集",
        anchor: "回到导读",
        lead: "发布流程采用候选，下一轮仍能复用同一套依据检查。",
        points: [
          { label: "三类资产", text: "有效题进回归，误判进校准，未解决留下一轮" },
          { label: "调度", text: "验证脚本按业务发布频率预算运行，演示五分钟非通用要求" },
          { label: "运行反馈", text: "真实轨迹继续评估，关键题退化时回查版本再决定修复回退" },
        ],
        takeaway: "保留数据范围、方案版本、标准与逐题结果，才说得清为什么采用这一版。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="低分一出来就改提示，为什么越改越不确定？" sub="先辨别判断是否可信，再用同题新执行证明修改有效" />
      <ArtifactWindow x={48} y={101} w={700} h={104} title="两条不同的数据路径" hue="yellow">
        <SlotTape
          x={65}
          y={151}
          cells={[
            { text: "历史评估：已经发生的执行", w: 331, hue: "blue" },
            { text: "实验：候选重新产生结果", w: 331, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={48} y={237} w={328} h={62} title="评估器到底在判什么？" sub="标准、规则与严重错误" hue="blue" onClick={() => select?.("ch22-criteria")} />
      <Card x={420} y={237} w={328} h={62} title="它收到的是完整答案吗？" sub="范围、映射与样本试评" hue="yellow" onClick={() => select?.("ch22-history")} />
      <Card x={48} y={322} w={328} h={62} title="低分一定是 Agent 的错吗？" sub="复核真实遗漏与误判" hue="peach" onClick={() => select?.("ch22-badcase")} />
      <Card x={420} y={322} w={328} h={62} title="新输出真的来自新版本吗？" sub="同题同标准与新轨迹" hue="lavender" onClick={() => select?.("ch22-experiment")} />
      <Card x={48} y={407} w={328} h={62} title="受理成功，为什么还不能评分？" sub="企业会话与最终回答适配" hue="blue" onClick={() => select?.("ch22-connect")} />
      <Card x={420} y={407} w={328} h={62} title="总分涨了，就可以采用吗？" sub="退化、代价与独立回归" hue="sage" onClick={() => select?.("ch22-adopt")} />
    </>
  );
}
function Criteria() {
  return (
    <>
      <Heading title="同样回答了相关概念，为什么用户仍无法继续？" />
      <ArtifactWindow x={48} y={103} w={306} h={299} title="产品客服 · 用户问如何做评估" hue="blue">
        <text x={65} y={169} fontSize={14}>
          回答：评估器能给 Agent 打分。
        </text>
        <SlotTape x={65} y={213} cells={[{ text: "概念相关", w: 270, hue: "sage" }]} />
        <SlotTape x={65} y={279} cells={[{ text: "下一步操作缺失", w: 270, hue: "peach" }]} />
        <text x={65} y={374} fontSize={13}>
          出现关键词，不等于解决这道题
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={103} w={328} h={299} title="先定分档标准" hue="yellow">
        <SlotTape x={437} y={159} cells={[{ text: "回应真正问题", w: 294, hue: "blue" }]} />
        <SlotTape x={437} y={224} cells={[{ text: "关键说法有材料支持", w: 294, hue: "yellow" }]} />
        <SlotTape x={437} y={289} cells={[{ text: "步骤足以继续执行", w: 294, hue: "sage" }]} />
        <text x={437} y={374} fontSize={13}>
          满足 / 部分满足 / 不满足各写理由
        </text>
      </ArtifactWindow>
      <Caption y={470}>操作任务还检查实际业务状态；礼貌、长度与术语密度不代替完成。</Caption>
    </>
  );
}
function Evaluators() {
  return (
    <>
      <Heading title="先看要判的对象，再选 Code、LLM 或 Agent" />
      <ArtifactWindow x={48} y={99} w={700} h={109} title="Code · 可以确定判定的条件" hue="blue">
        <SlotTape
          x={65}
          y={151}
          cells={[
            { text: "返回 JSON", w: 215, hue: "blue" },
            { text: "必填字段存在", w: 215, hue: "yellow" },
            { text: "类型与范围正确", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={231} w={700} h={109} title="LLM · 内容是否切题与完整" hue="lavender">
        <SlotTape
          x={65}
          y={283}
          cells={[
            { text: "用户问题 + 最终回答", w: 331, hue: "blue" },
            { text: "参考材料 + 评分细则", w: 331, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={363} w={700} h={109} title="Agent · 多步过程是否完成" hue="sage">
        <SlotTape
          x={65}
          y={415}
          cells={[
            { text: "工具结果 + 轨迹证据", w: 331, hue: "sage" },
            { text: "领域 Skill + 业务判据", w: 331, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
    </>
  );
}
function SeparateScores() {
  return (
    <>
      <Heading title="回复说成功，工具却失败；平均以后不能变合格" />
      <ArtifactWindow x={48} y={105} w={700} h={153} title="同一条执行记录" hue="blue">
        <SlotTape
          x={65}
          y={161}
          cells={[
            { text: "最终回复：操作已完成", w: 331, hue: "blue" },
            { text: "工具回执：执行失败", w: 331, hue: "peach" },
          ]}
        />
        <text x={65} y={233} fontSize={14}>
          回答语气与业务结果，是两个独立评价对象。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={304} w={328} h={138} title="回答质量" hue="yellow">
        <text x={65} y={367} fontSize={14}>
          格式、切题与材料依据逐项评
        </text>
        <text x={65} y={412} fontSize={13}>
          分项用于定位，不掩盖业务硬条件
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={304} w={328} h={138} title="业务完成" hue="peach">
        <VerdictBadge x={437} y={367} ok={false} text="工具失败且状态未达到" />
        <text x={437} y={412} fontSize={13}>
          关键门槛不通过，不能靠其他项抵消
        </text>
      </ArtifactWindow>
    </>
  );
}
function Scope() {
  return (
    <>
      <Heading title="先弄清一行是什么，再谈采样比例与最大条数" />
      <ArtifactWindow x={48} y={107} w={328} h={275} title="轨迹 / Trace 来源" hue="blue">
        <SlotTape x={65} y={162} cells={[{ text: "单轮 / 多轮", w: 294, hue: "blue" }]} />
        <text x={65} y={244} fontSize={14}>
          多轮需要判断对话是否结束
        </text>
        <text x={65} y={291} fontSize={14}>
          预览为空：先查范围与结束条件
        </text>
        <text x={65} y={354} fontSize={13}>
          一段明确的已发生执行进入试评
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={107} w={328} h={275} title="Dataset 来源" hue="sage">
        <SlotTape x={437} y={162} cells={[{ text: "一行的语义已经由加工定义", w: 294, hue: "sage" }]} />
        <text x={437} y={244} fontSize={14}>
          按集合字段映射问题与答案
        </text>
        <text x={437} y={291} fontSize={14}>
          不再去找单轮、多轮开关
        </text>
        <text x={437} y={354} fontSize={13}>
          采样上限限制候选，不保证错误数
        </text>
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={432}
        cells={[
          { text: "100% 采样", w: 232, hue: "blue" },
          { text: "最多 100 条候选", w: 232, hue: "yellow" },
          { text: "≠ 100 条 Badcase", w: 236, hue: "peach" },
        ]}
      />
    </>
  );
}
function Mapping() {
  return (
    <>
      <Heading title="字段叫 output，不代表里面就是最终回答" />
      <ArtifactWindow x={48} y={103} w={328} h={303} title="这次样本实际保存的材料" hue="blue">
        <SlotTape x={65} y={157} cells={[{ text: "question：如何做评估？", w: 294, hue: "blue" }]} />
        <SlotTape x={65} y={222} cells={[{ text: "tool.output：读取配置成功", w: 294, hue: "yellow" }]} />
        <SlotTape x={65} y={287} cells={[{ text: "answer：完整最终回复", w: 294, hue: "sage" }]} />
        <text x={65} y={378} fontSize={13}>
          轨迹与附件还要检查内容是否可读
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={103} w={328} h={303} title="评估器变量应该接什么" hue="sage">
        <SlotTape x={437} y={157} cells={[{ text: "input ← question", w: 294, hue: "blue" }]} />
        <VerdictBadge x={437} y={238} ok={false} text="output ← tool.output" />
        <VerdictBadge x={437} y={301} ok text="output ← answer" />
        <text x={437} y={378} fontSize={13}>
          需要过程判断时再接完整 trajectory
        </text>
      </ArtifactWindow>
      <Caption y={470}>映射完先运行一条测试，再读取评分解释中实际引用的内容。</Caption>
    </>
  );
}
function Calibration() {
  return (
    <>
      <Heading title="不是先跑大批量，而是先让三类样本说得通" />
      <ArtifactWindow x={48} y={105} w={700} h={298} title="已知好、已知坏、材料不完整" hue="blue">
        <SlotTape
          x={65}
          y={163}
          cells={[
            { text: "好回答", w: 155, hue: "sage" },
            { text: "关键步骤完整，不能被窄标准误伤", w: 507, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={233}
          cells={[
            { text: "坏回答", w: 155, hue: "peach" },
            { text: "只说创建任务，不能因出现关键词得高分", w: 507, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={303}
          cells={[
            { text: "缺少证据", w: 155, hue: "yellow" },
            { text: "附件不可读或轨迹缺失，保留无法判断", w: 507, hue: "paper" },
          ]}
        />
        <text x={65} y={377} fontSize={14}>
          修改映射或条款以后，重评同一批固定材料。
        </text>
      </ArtifactWindow>
      <Caption y={470}>先查实际输入，再查评判要求，最后才把问题交给 Agent 维护者。</Caption>
    </>
  );
}
function Review() {
  return (
    <>
      <Heading title="同样是低分，下一步可能是三种完全不同的修复" />
      <ArtifactWindow x={48} y={103} w={700} h={343} title="分数 → 解释 → 原始回答 → 轨迹" hue="yellow">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "真实遗漏", w: 165, hue: "peach" },
            { text: "条款要求操作步骤，回答确实没有", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={211}
          cells={[
            { text: "评估误判", w: 165, hue: "yellow" },
            { text: "回答已有关键内容，映射或标准却接错", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={264}
          cells={[
            { text: "执行缺证", w: 165, hue: "blue" },
            { text: "调用异常、附件缺失或数据范围错误", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={343}
          cells={[
            { text: "确认的错误 → 实验样本", w: 331, hue: "sage" },
            { text: "误判 → 评估器校准集", w: 331, hue: "yellow" },
          ]}
        />
        <text x={65} y={419} fontSize={13}>
          高分也需要抽查，否则评估器漏掉的严重问题会一直藏着。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Numbers() {
  return (
    <>
      <Heading title="0.25 与 0.5 对应当次回答，不是模型能力排名" />
      <ArtifactWindow x={48} y={106} w={328} h={246} title="功能介绍 · 一次回测" hue="blue">
        <BudgetBar
          x={65}
          y={177}
          w={294}
          title="当次得分 0.25"
          segments={[
            { label: "0.25", ratio: 25, hue: "blue" },
            { label: "未满足部分", ratio: 75, hue: "muted" },
          ]}
        />
        <text x={65} y={273} fontSize={14}>
          查看哪些能力点没有覆盖
        </text>
        <text x={65} y={321} fontSize={13}>
          不从数字单独推断知识或组织缺陷
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={106} w={328} h={246} title="操作指导 · 同次回测" hue="yellow">
        <BudgetBar
          x={437}
          y={177}
          w={294}
          title="当次得分 0.5"
          segments={[
            { label: "0.5", ratio: 50, hue: "yellow" },
            { label: "未满足部分", ratio: 50, hue: "muted" },
          ]}
        />
        <text x={437} y={273} fontSize={14}>
          查看哪些操作步骤没有给出
        </text>
        <text x={437} y={321} fontSize={13}>
          同一标准、范围与版本才能解释变化
        </text>
      </ArtifactWindow>
      <Caption y={446}>选代表性遗漏，同时保留边界题、正常题与误判题，不把全部低分直接收入。</Caption>
    </>
  );
}
function Continuous({ paused }: { paused: boolean }) {
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          { label: "输入", value: "新轨迹", tone: "accent" },
          { label: "采样", value: "按预算", tone: "yellow" },
          { label: "输出", value: "候选问题", tone: "sage" },
        ]}
      />
      <IsoActorPlatform originX={158} originY={260} x={0} y={0} label="业务请求" count={4} />
      <IsoCubeBlock originX={390} originY={230} x={0} y={0} title="评估" glyph="cpu" spec="统一标准" tone="accent" />
      <IsoCubeBlock originX={620} originY={294} x={0} y={0} title="候选" glyph="db" spec="问题与解释" tone="yellow" />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused={paused}
        points={[
          [-3.9614518843273805, 4.121451884327381, 0],
          [-2.496580753730952, 0.7365807537309522, 0],
        ]}
      />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused={paused}
        points={[
          [0.9547005383792515, -1.3547005383792514, 0],
          [4.495041722813605, -2.8950417228136054, 0],
        ]}
      />{" "}
      <ArtifactWindow x={48} y={365} w={700} h={88} title="人工复核把三类反馈送回不同位置" hue="sage">
        <SlotTape
          x={65}
          y={410}
          cellH={29}
          cells={[
            { text: "Agent 错误 → 实验", w: 215, hue: "sage" },
            { text: "评估误判 → 校准", w: 215, hue: "yellow" },
            { text: "缺证 → 补采集", w: 232, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <StageLegend x={48} y={474} items={[{ color: "#c4b4de", label: "采样后进入评估的执行记录" }]} />
    </>
  );
}
function NewOutput() {
  return (
    <>
      <Heading title="历史评分看旧行为，实验的答案必须重新产生" />
      <ArtifactWindow x={48} y={105} w={328} h={290} title="固定 Dataset · 本轮两题" hue="blue">
        <SlotTape x={65} y={159} cells={[{ text: "有哪些功能？", w: 294, hue: "blue" }]} />
        <SlotTape x={65} y={220} cells={[{ text: "如何做评估？", w: 294, hue: "yellow" }]} />
        <text x={65} y={310} fontSize={14}>
          本题参考答案 + 本题 rubric
        </text>
        <text x={65} y={367} fontSize={13}>
          旧 actual_output 只保留作对照
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={105} w={328} h={290} title="当前版 / 候选版分别执行" hue="sage">
        <SlotTape x={437} y={159} cells={[{ text: "本次新回答", w: 294, hue: "sage" }]} />
        <SlotTape x={437} y={220} cells={[{ text: "本次新轨迹", w: 294, hue: "lavender" }]} />
        <text x={437} y={310} fontSize={14}>
          逐题映射到同一评估器
        </text>
        <text x={437} y={367} fontSize={13}>
          第一轮只改最有依据的一项
        </text>
      </ArtifactWindow>
      <Caption y={470}>平台配置模型的在线实验，不等于向生产用户做 A/B 分流。</Caption>
    </>
  );
}
function Frozen() {
  return (
    <>
      <Heading title="地址没有变，不证明两个实验跑的是同一个配置" />
      <ArtifactWindow x={48} y={102} w={700} h={315} title="本轮比较的固定清单" hue="yellow">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "题与起点", w: 165, hue: "blue" },
            { text: "独立黄金集最新数据冻结，任务初态一致", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "判据", w: 165, hue: "yellow" },
            { text: "同一评估器 + 逐题 Rubric + 实际映射", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "实际配置", w: 165, hue: "lavender" },
            { text: "模型 / Agent / Prompt / 参数 / Skill 版本", w: 497, hue: "paper" },
          ]}
        />
        <text x={65} y={383} fontSize={14}>
          历史版本用于留档；比较期间不追加、不改题、不改要求。
        </text>
      </ArtifactWindow>
      <Caption y={470}>服务端实际使用的版本要能查到，不能只在实验备注里写一个名字。</Caption>
    </>
  );
}
function Pipeline() {
  return (
    <>
      <Heading title="过程评分需要的字段，从这次新 Trace 中提取" />
      <ArtifactWindow x={48} y={105} w={700} h={111} title="本次实验执行产生的数据" hue="blue">
        <SlotTape
          x={65}
          y={159}
          cells={[
            { text: "新 Trace", w: 215, hue: "blue" },
            { text: "工具状态与业务结果", w: 215, hue: "yellow" },
            { text: "完整过程证据", w: 232, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 228],
          [400, 273],
        ]}
        label="选定 Pipeline"
      />
      <ArtifactWindow x={48} y={287} w={700} h={144} title="同一加工规则进入评估" hue="sage">
        <SlotTape
          x={65}
          y={342}
          cells={[
            { text: "pipeline.* 结果字段", w: 331, hue: "sage" },
            { text: "映射到评估器过程变量", w: 331, hue: "yellow" },
          ]}
        />
        <text x={65} y={407} fontSize={13}>
          确认字段关联本次运行；只比较最终回答时，可以先不接这段加工。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Adapter() {
  return (
    <>
      <Heading title="Session 建好了、任务受理了，最终答案还没有回来" />
      <ArtifactWindow x={48} y={102} w={700} h={122} title="企业 Agent 的一次题目执行" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "① 创建 Session", w: 215, hue: "blue" },
            { text: "② 向会话发问题", w: 215, hue: "yellow" },
            { text: "③ 等待最终输出", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={278} w={328} h={155} title="只收到 accepted / task-id" hue="peach">
        <VerdictBadge x={65} y={340} ok={false} text="不能把受理当作题目完成" />
        <text x={65} y={403} fontSize={13}>
          继续等待或按接口约定查询任务
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={278} w={328} h={155} title="收到完整答案与执行关联" hue="sage">
        <VerdictBadge x={437} y={340} ok text="本题结果进入实验记录" />
        <text x={437} y={403} fontSize={13}>
          相互独立的题使用独立会话
        </text>
      </ArtifactWindow>
      <Caption y={474}>在能调用内网服务的执行环境适配 HTTP、命令或自定义逻辑。</Caption>
    </>
  );
}
function SingleTest() {
  return (
    <>
      <Heading title="先跑通一道题，才知道后面的低分该交给谁" />
      <ArtifactWindow x={48} y={104} w={700} h={323} title="接入验收沿同一题读回" hue="blue">
        <SlotTape
          x={65}
          y={160}
          cells={[
            { text: "发送", w: 165, hue: "blue" },
            { text: "地址、请求头、问题组装与超时配置正确", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={229}
          cells={[
            { text: "返回", w: 165, hue: "sage" },
            { text: "最终回答完整，不只返回受理信息", w: 497, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={298}
          cells={[
            { text: "关联", w: 165, hue: "lavender" },
            { text: "实验记录对上这道题，新轨迹可用于过程评分", w: 497, hue: "paper" },
          ]}
        />
        <text x={65} y={400} fontSize={14}>
          单题闭环 → 小批检查 → 扩大范围；客户侧管理页面不是接入前提。
        </text>
      </ArtifactWindow>
      <Caption y={474}>Tool、Skill、Workflow 与 Harness 改动，都通过实际被调用的版本参与比较。</Caption>
    </>
  );
}
function Compare() {
  return (
    <>
      <Heading title="先看退化题，再看改善题；总分涨了也不能跳过" />
      <ArtifactWindow x={48} y={104} w={700} h={199} title="同题样本对照的阅读顺序" hue="blue">
        <SlotTape
          x={65}
          y={160}
          cells={[
            { text: "① 退化题", w: 215, hue: "peach" },
            { text: "② 目标题", w: 215, hue: "yellow" },
            { text: "③ 正常关键场景", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={267} fontSize={14}>
          概览看趋势，配置看改动，样本看实际输出与每项解释。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={347} w={700} h={124} title="采用门槛" hue="sage">
        <SlotTape
          x={65}
          y={401}
          cells={[
            { text: "严重错误消失", w: 215, hue: "sage" },
            { text: "原任务没有不可接受退化", w: 215, hue: "yellow" },
            { text: "额外成本可以接受", w: 232, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
    </>
  );
}
function Variance() {
  return (
    <>
      <Heading title="分数在动，先分清是评分在抖，还是执行在变" />
      <ArtifactWindow x={48} y={105} w={328} h={282} title="固定回答重复评分" hue="blue">
        <SlotTape x={65} y={163} cells={[{ text: "同一份答案", w: 294, hue: "blue" }]} />
        <text x={65} y={248} fontSize={14}>
          不重新调用被测 Agent
        </text>
        <SlotTape x={65} y={291} cells={[{ text: "观察判断稳定性", w: 294, hue: "yellow" }]} />
      </ArtifactWindow>
      <ArtifactWindow x={420} y={105} w={328} h={282} title="Agent 重新执行同一批题" hue="lavender">
        <SlotTape x={437} y={163} cells={[{ text: "重新生成答案与轨迹", w: 294, hue: "lavender" }]} />
        <text x={437} y={248} fontSize={14}>
          工具、环境与输出都可能变化
        </text>
        <SlotTape x={437} y={291} cells={[{ text: "观察整套任务稳定性", w: 294, hue: "sage" }]} />
      </ArtifactWindow>
      <Caption y={443}>调用失败、额度不足与缺最终答案如何统计，在看结果前就约定。</Caption>
    </>
  );
}
function Regression({ paused }: { paused: boolean }) {
  return (
    <>
      <Heading title="这一轮留下的不只有候选版本，还有下一轮能用的依据" />
      <ArtifactWindow x={48} y={105} w={700} h={114} title="实验完成后的三类资产" hue="sage">
        <SlotTape
          x={65}
          y={160}
          cells={[
            { text: "确认有效题 → 回归", w: 215, hue: "sage" },
            { text: "评估误判 → 校准", w: 215, hue: "yellow" },
            { text: "未解决题 → 下一轮", w: 232, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={270} w={328} h={157} title="发布前检查" hue="blue">
        <text x={65} y={334} fontSize={14}>
          历史回归 + 未参与修改的独立题
        </text>
        <text x={65} y={398} fontSize={13}>
          数据、版本、标准与逐题结果一起留档
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={270} w={328} h={157} title="发布后的真实执行" hue="lavender">
        <text x={437} y={334} fontSize={14}>
          按业务节奏、预算持续采样与评估
        </text>
        <text x={437} y={398} fontSize={13}>
          关键题退化时回查版本，修复或回退
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 347],
          [430, 347],
        ]}
      />
      <Caption y={474}>新 Badcase 进入下一轮题库，而不是每次投诉都从空白开始。</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch22-guide": [{ label: "第 22 章从低分误判到受控新实验和回归工程导读", render: (_p, s) => <Guide select={s} /> }],
  "llm-ch22-criteria": [
    { label: "业务投诉分解回应问题材料支持操作推进与逐项评分判据", render: () => <Criteria /> },
    { label: "Code LLM Agent 按确定规则语义与多步过程选择评估方式", render: () => <Evaluators /> },
    { label: "回答质量与业务完成单独判定关键条款不能用平均分抵消", render: () => <SeparateScores /> },
  ],
  "llm-ch22-history": [
    { label: "轨迹单多轮结束判断与 Dataset 行语义数据范围和候选采样", render: () => <Scope /> },
    { label: "真实问题最终回答完整轨迹附件到评估变量字段映射", render: () => <Mapping /> },
    { label: "好例坏例缺证例试评阅读解释校准评估器机制", render: () => <Calibration /> },
  ],
  "llm-ch22-badcase": [
    { label: "低分真实遗漏评估误判执行问题条件不足四类证据分流", render: () => <Review /> },
    { label: "0.25 与 0.5 回测分数的条件逐题解释与代表留样边界", render: () => <Numbers /> },
    {
      canvas: "iso",
      label: "新数据持续采样评估人工确认实验与误判校准反馈",
      render: (p) => <Continuous paused={p} />,
    },
  ],
  "llm-ch22-experiment": [
    { label: "历史评估旧行为与候选实验新回答新轨迹对照", render: () => <NewOutput /> },
    { label: "冻结同题同标准同起始条件记录 Baseline 和候选真实版本", render: () => <Frozen /> },
    { label: "实验新 Trace 经一致 Pipeline 提取再映射评估字段", render: () => <Pipeline /> },
  ],
  "llm-ch22-connect": [
    { label: "企业有会话 Agent 创建 Session 发送问题等待最终回答适配", render: () => <Adapter /> },
    { label: "单题问题发出最终回答完整新轨迹记录对应后扩大实验", render: () => <SingleTest /> },
  ],
  "llm-ch22-adopt": [
    { label: "退化改善关键正常题逐项比较采用底线与独立样本验证", render: () => <Compare /> },
    { label: "同固定答案重复评分与 Agent 重新执行的两类波动归因", render: () => <Variance /> },
    { label: "发布后真实轨迹实验回归独立验证和三类材料沉淀闭环", render: (p) => <Regression paused={p} /> },
  ],
};

for (const set of Object.values(pages))
  for (const page of set) {
    const draw = page.render;
    page.render = (paused, select) => (
      <g className="golden-ch22">
        <style>{`.golden-ch22 path[marker-end]{filter:none}.golden-ch22 text[font-size="10.5"],.golden-ch22 text[font-size="10.8"],.golden-ch22 text[font-size="11"],.golden-ch22 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(paused, select)}
      </g>
    );
  }
