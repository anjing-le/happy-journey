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
const source = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-21.html";
export const sourceUrls: string[] = ["https://aliyun.github.io/ai-agent-handbook/optimization/", source];
export const lessons: Lesson[] = [
  {
    id: "ch21-overview",
    title: "本章导读",
    scene: "llm-ch21-overview",
    isOverview: true,
    sourceUrl: source,
    steps: [
      {
        title: "这次补全了步骤，下次换问法还会漏吗？",
        anchor: "黄金标准",
        lead: "把业务确认的题目和完成判据保存下来，才能反复检验。",
        points: [
          { label: "可信标准", text: "黄金指题目和要求可信，不是 Agent 答得漂亮" },
          { label: "真实建设", text: "候选收集、字段补齐、人工复核与版本冻结" },
          { label: "进入使用", text: "校准评分、比较修改、长期回归与独立验证" },
        ],
        takeaway: "题库没有进入评估、实验或发布检查，就还没真正参与改进。",
      },
    ],
  },
  {
    id: "ch21-standard",
    title: "21.1 什么才是黄金样本",
    scene: "llm-ch21-standard",
    sourceUrl: source,
    steps: [
      {
        title: "黄金样本是一项可信任务，加上可判断的完成要求",
        anchor: "失败入库",
        lead: "问答看要点，操作看业务状态，代码看测试与验收。",
        points: [
          { label: "输入", text: "保存原题和必要前提，而不只存最终答案" },
          { label: "标准", text: "参考答案给示例，评分要求说明必须做到什么" },
          { label: "共同语言", text: "业务运营研发测试确认同一套可检查要求" },
        ],
        takeaway: "开放任务允许不同措辞，逐字匹配通常不能代表业务正确。",
      },
      {
        title: "答错的题可以变黄金，争议题暂时留候选",
        anchor: "选题覆盖",
        lead: "补清正确要求后，Badcase 才成为修复回归的依据。",
        points: [
          { label: "原材料", text: "保留旧回答与来源，说明到底缺哪项要求" },
          { label: "业务确认", text: "参考答案和 Rubric 写进约定字段，不能只在讨论里" },
          { label: "筛选", text: "来源证据不足或判断仍有分歧的题继续待复核" },
        ],
        takeaway: "历史失败值得长期保留，但原来的错误答案不能直接当标准。",
      },
      {
        title: "既收故障题，也保正常题，再补边界与问法变化",
        anchor: "候选收集",
        lead: "覆盖业务空缺比堆积近似题更有价值。",
        points: [
          { label: "高频正常", text: "检查日常体验，也发现修改带来的能力退化" },
          { label: "历史高风险", text: "保留投诉、关键流程、无权限和不存在能力等题" },
          { label: "变化条件", text: "简称、多轮、账号权限和产品版本影响正确要求" },
        ],
        takeaway: "文字相同但权限、版本或上下文不同，可能不是重复题。",
      },
    ],
  },
  {
    id: "ch21-build",
    title: "21.2 候选与人工复核",
    scene: "llm-ch21-build",
    sourceUrl: source,
    steps: [
      {
        title: "表格、轨迹、专家题，先汇到用途明确的候选集",
        anchor: "样本字段",
        lead: "先集中值得检查的问题，再筛成可信题库。",
        points: [
          { label: "文件", text: "CSV、Excel、JSONL 导入前预览列与内容，防串列" },
          { label: "运行", text: "按应用时间选 Trace 或轨迹，持续采集写候选工作集" },
          { label: "专家", text: "没流量时也可编常见难题与规则边界，注明来源" },
        ],
        takeaway: "先用两道代表题走通建设与使用，再补齐业务覆盖。",
      },
      {
        title: "用六个起步字段，把问题、旧答、标准和来源连起来",
        anchor: "复核流程",
        lead: "一行是一道任务，字段要能被后续评估器直接读取。",
        points: [
          { label: "题与回答", text: "input 保存任务，actual_output 保留旧答作分析" },
          { label: "标准", text: "参考答案给合格示例，rubric 给必须项" },
          { label: "管理", text: "场景与来源字段回到轨迹和适用文档版本" },
        ],
        takeaway: "字段名由团队定义，映射必须准确，标准不能只留在人脑里。",
      },
      {
        title: "先共同确认几条典型题，再让 AI 预标注帮助整理",
        anchor: "逐题判据",
        lead: "AI 分类和预筛节省工作，黄金标准仍由业务确认。",
        points: [
          { label: "先对齐", text: "用少量好坏边界题统一“完整”“可执行”等要求" },
          { label: "再预标", text: "选择关注字段与规则，补缺时跳过已有结果" },
          { label: "后复核", text: "查看代表样本和争议历史，确认后映射加入黄金集" },
        ],
        takeaway: "分类体系整体变化才考虑覆盖重标，不能顺手覆盖已有人工判断。",
      },
    ],
  },
  {
    id: "ch21-rubric",
    title: "21.3 逐题标准与起点",
    scene: "llm-ch21-rubric",
    sourceUrl: source,
    steps: [
      {
        title: "“有什么功能”和“怎么做评估”，不能共用一份遗漏清单",
        anchor: "评分与门槛",
        lead: "Rubric 随题保存，低分才能定位本题缺少的内容。",
        points: [
          { label: "功能题", text: "要求能力覆盖、用途解释和无不准确承诺" },
          { label: "操作题", text: "要求入口、准备、评估器、字段映射与结果处理" },
          { label: "可变表达", text: "参考答案给样例，Rubric 允许不同措辞完成要求" },
        ],
        takeaway: "把每题 Rubric 存进题库字段，让低分能对应具体遗漏。",
      },
      {
        title: "四项各计分，编造能力另判不通过",
        anchor: "任务初态",
        lead: "分项得分说明缺什么，关键错误不靠其他得分抵消。",
        points: [
          { label: "四项", text: "准备数据、选评估器、字段映射、运行与处理结果" },
          { label: "计分", text: "典型示例每项 0.25 分，逐项输出得分和缺失" },
          { label: "硬判断", text: "编造产品能力或入口另标不通过并解释" },
        ],
        takeaway: "先按业务影响分配权重，编造能力另设不通过门槛。",
      },
      {
        title: "操作任务先定初始状态，恢复题再复现失败检查点",
        anchor: "评分校准",
        lead: "旧轨迹错误用于分析，不能自动变成新任务的起点。",
        points: [
          { label: "普通任务", text: "给出订单条件等约定前提，从明确初态重新执行" },
          { label: "恢复任务", text: "专测失败恢复时，再设置相同错误与检查点" },
          { label: "结果判据", text: "操作看应达业务状态，不能只看回答是否说成功" },
        ],
        takeaway: "版本、权限、上下文与任务起点共同决定一道题到底在考什么。",
      },
    ],
  },
  {
    id: "ch21-use",
    title: "21.4 评估实验与回归",
    scene: "llm-ch21-use",
    sourceUrl: source,
    steps: [
      {
        title: "先让评分器判断人工确认的好、坏与边界回答",
        anchor: "方案对照",
        lead: "黄金题用于校准机器评分，发现不一致先查字段和要求。",
        points: [
          { label: "固定材料", text: "题目、旧回答、参考答案与 Rubric 映射给评估器" },
          { label: "核对", text: "机器结论对照业务判断，坏回答得高分要追原因" },
          { label: "修正", text: "修映射或标准后重评同批材料，不急着改 Agent" },
        ],
        takeaway: "评分不可信会制造无效 Badcase，先建立可校准的判断依据。",
      },
      {
        title: "实验让新旧 Agent 重新做题，旧回答不能冒充新输出",
        anchor: "长期回归",
        lead: "题目给被测 Agent，参考答案和要求给评估器。",
        points: [
          { label: "基线候选", text: "在同批题和同标准下分别运行当前版与改进版" },
          { label: "逐题", text: "先查目标题与正常题变化，再看总体、耗时和成本" },
          { label: "不抵消", text: "关键操作题仍失败，不能仅凭平均分更高就放过" },
        ],
        takeaway: "黄金集提供共同题与标准，实验负责重新执行和记录结果。",
      },
      {
        title: "同一道黄金题可以长期回归，不必为称呼反复复制",
        anchor: "版本冻结",
        lead: "黄金强调质量，回归强调用途，二者可以是同一份样本。",
        points: [
          { label: "触发", text: "模型、Prompt、Skill 或知识库升级前重复运行" },
          { label: "范围", text: "历史故障、重要流程加一部分正常题一起查退化" },
          { label: "定位", text: "按题目、要求与历史表现回看，必要时定时检查" },
        ],
        takeaway: "只有发布节奏或权限边界不同，才需要拆成不同数据集。",
      },
    ],
  },
  {
    id: "ch21-version",
    title: "21.5 版本与独立验证",
    scene: "llm-ch21-version",
    sourceUrl: source,
    steps: [
      {
        title: "历史版本能看，不代表控制台可直接在历史快照上开实验",
        anchor: "独立题库",
        lead: "部分评估控制台从最新数据发起评估实验，比较期间要冻结。",
        points: [
          { label: "留档", text: "创建版本记录题目、标准与当期文档依据" },
          { label: "比较", text: "独立准备本轮黄金集，确认后不追加不修改" },
          { label: "持续更新", text: "Pipeline 继续写候选，新题复核后进入下一版" },
        ],
        takeaway: "本轮黄金集冻结后再开实验，新题留给下一版。",
      },
      {
        title: "反复看验证题并据此修改，它就已经参与了调优",
        anchor: "持续更新",
        lead: "改提示、生成 Skill、提炼经验的题，与最终验证题分开。",
        points: [
          { label: "开发", text: "允许反复分析并用于改进，保留修复依据" },
          { label: "独立检查", text: "未参与优化的题用于判断真实改进" },
          { label: "污染处理", text: "已反复反馈到修改过程的验证题，另补新验证题" },
        ],
        takeaway: "未直接放进训练集，也可能因反复看分数和改方案产生间接过拟合。",
      },
      {
        title: "规则变了更新受影响条目，导出前确认到底交了哪些题",
        anchor: "回到问题",
        lead: "持续积累真实需求与正确要求，同时保留过去比较依据。",
        points: [
          { label: "变更", text: "业务版本变化修对应题与标准，再生成新版本" },
          { label: "来源", text: "文档注明适用版本，外部文件留稳定引用或可取副本" },
          { label: "交付", text: "核对导出当前筛选还是全量，防止只交一部分题" },
        ],
        takeaway: "业务确认要求，研发验证修改，测试运营跟回归，题库才进入改进循环。",
      },
    ],
  },
];

function Overview({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="补了一句提示，下一次换个问法还会漏吗？" sub="把问题与业务判据留成可重复使用的题库，而不是临时再问一次" />
      <ArtifactWindow x={48} y={96} w={700} h={107} title="产品客服 · 同一类投诉" hue="peach">
        <SlotTape
          x={65}
          y={145}
          cells={[
            { text: "概念解释齐全", w: 215, hue: "blue" },
            { text: "操作步骤漏了", w: 215, hue: "peach" },
            { text: "补完以后呢？", w: 232, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Card x={48} y={237} w={328} h={69} title="答错过的题，也能进黄金集？" sub="题可信与回答漂亮是两回事" hue="blue" onClick={() => select?.("ch21-standard")} />
      <Card x={420} y={237} w={328} h={69} title="候选怎样变成可用题库？" sub="字段、人工标准与来源" hue="yellow" onClick={() => select?.("ch21-build")} />
      <Card x={48} y={331} w={328} h={69} title="不同的问题，凭什么同样评分？" sub="逐题要求与业务初态" hue="lavender" onClick={() => select?.("ch21-rubric")} />
      <Card x={420} y={331} w={328} h={69} title="评旧答案，还是让新版本重做？" sub="校准、实验与长期回归" hue="sage" onClick={() => select?.("ch21-use")} />
      <Card x={210} y={425} w={380} h={51} title="题库天天变，怎样留下公平的一轮？" hue="peach" onClick={() => select?.("ch21-version")} />
    </>
  );
}
function GoldenContract() {
  return (
    <>
      <Heading title="题目相同，完成依据却不一定是一段参考答案" />
      <ArtifactWindow x={48} y={100} w={700} h={107} title="知识问答" hue="blue">
        <SlotTape
          x={65}
          y={149}
          cells={[
            { text: "产品有哪些功能？", w: 225, hue: "blue" },
            { text: "参考答案 + 必须要点", w: 437, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={232} w={700} h={107} title="业务操作" hue="yellow">
        <SlotTape
          x={65}
          y={281}
          cells={[
            { text: "满足条件的订单退款", w: 225, hue: "yellow" },
            { text: "初始状态 + 应达业务状态", w: 437, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={364} w={700} h={107} title="代码任务" hue="lavender">
        <SlotTape
          x={65}
          y={413}
          cells={[
            { text: "修复指定缺陷", w: 225, hue: "lavender" },
            { text: "测试要求 + 变更验收条件", w: 437, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
    </>
  );
}
function BadcaseGold() {
  return (
    <>
      <Heading title="旧回答漏了步骤，补齐正确要求才有回归价值" />
      <ArtifactWindow x={48} y={106} w={306} h={244} title="候选记录 · 保留失败事实" hue="peach">
        <text x={65} y={170} fontSize={15}>
          input：如何做评估？
        </text>
        <text x={65} y={217} fontSize={14}>
          actual_output：创建评估任务。
        </text>
        <text x={65} y={264} fontSize={14}>
          来源：这次客服执行轨迹
        </text>
        <VerdictBadge x={65} y={306} ok={false} text="不能把旧回答直接当标准" />
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 226],
          [430, 226],
        ]}
        label="业务复核"
      />
      <ArtifactWindow x={444} y={106} w={304} h={244} title="黄金记录 · 正确要求已确认" hue="sage">
        <text x={461} y={170} fontSize={14}>
          准备数据 → 选择评估器
        </text>
        <text x={461} y={217} fontSize={14}>
          字段映射 → 运行并看解释
        </text>
        <text x={461} y={264} fontSize={14}>
          修低分样本，再检查结果
        </text>
        <VerdictBadge x={461} y={306} ok text="允许换措辞，不能漏要求" />
      </ArtifactWindow>
      <DiagramZone x={48} y={394} w={700} h={80} title="证据不足 / 标准仍有分歧" hue="yellow">
        <Caption y={445}>继续留在候选集，补证以后再决定是否收入。</Caption>
      </DiagramZone>
    </>
  );
}
function Coverage() {
  return (
    <>
      <Heading title="只收故障题，可能看不到正常能力被改坏了" />
      <ArtifactWindow x={48} y={100} w={700} h={333} title="黄金集覆盖检查 · 不是近似问法堆数量" hue="blue">
        <SlotTape
          x={65}
          y={151}
          cells={[
            { text: "高频正常", w: 170, hue: "sage" },
            { text: "功能介绍 / 常用配置", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={204}
          cells={[
            { text: "历史故障", w: 170, hue: "peach" },
            { text: "漏步骤 / 引用过期功能", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={257}
          cells={[
            { text: "高风险边界", w: 170, hue: "yellow" },
            { text: "无权限 / 敏感信息 / 不存在能力", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={310}
          cells={[
            { text: "表述与多轮", w: 170, hue: "lavender" },
            { text: "简称 / 新增条件 / 上下文追问", w: 492, hue: "paper" },
          ]}
        />
        <text x={65} y={400} fontSize={14}>
          同一句话的账号、版本或上下文不同，可能就是不同测试条件。
        </text>
      </ArtifactWindow>
      <Caption y={470}>优先补没有代表题的类别，而不是把已有类别扩成几百种同义句。</Caption>
    </>
  );
}
function CandidateSources() {
  return (
    <>
      <Heading title="先让值得复核的问题集中起来，标准可以逐步补" />
      <ArtifactWindow x={48} y={104} w={306} h={309} title="候选入口" hue="blue">
        <SlotTape x={65} y={159} cells={[{ text: "CSV / Excel / JSONL", w: 270, hue: "yellow" }]} />
        <text x={65} y={221} fontSize={13}>
          预览列和内容，先防题目与回答串列
        </text>
        <SlotTape x={65} y={251} cells={[{ text: "Trace / 轨迹 / 专家题", w: 270, hue: "blue" }]} />
        <text x={65} y={314} fontSize={13}>
          核对应用、时间范围与人工编写来源
        </text>
        <text x={65} y={384} fontSize={13}>
          持续采集进入候选工作集，不直接变黄金
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 255],
          [430, 255],
        ]}
        label="字段映射"
      />
      <ArtifactWindow x={444} y={104} w={304} h={309} title="customer_service_candidates" hue="sage">
        <text x={461} y={169} fontSize={14}>
          题 1：有哪些功能？
        </text>
        <text x={461} y={221} fontSize={14}>
          题 2：如何做评估？
        </text>
        <SlotTape
          x={461}
          y={256}
          cells={[
            { text: "原回答", w: 132, hue: "peach" },
            { text: "来源引用", w: 132, hue: "yellow" },
          ]}
        />
        <text x={461} y={365} fontSize={13}>
          保留初始事实，再补参考答案和要求
        </text>
      </ArtifactWindow>
      <Caption y={470}>没有流量也能从专家题起步；来源性质需要一直保留。</Caption>
    </>
  );
}
function SampleFields() {
  return (
    <>
      <Heading title="每一行把原题、旧答、标准和来源接在一起" />
      <ArtifactWindow x={48} y={101} w={700} h={350} title="产品客服黄金样本 · 六个起步字段" hue="blue">
        <SlotTape
          x={65}
          y={150}
          cells={[
            { text: "input", w: 164, hue: "blue" },
            { text: "如何配置评估？", w: 498, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={198}
          cells={[
            { text: "actual_output", w: 164, hue: "peach" },
            { text: "创建评估任务。", w: 498, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={246}
          cells={[
            { text: "expected_output", w: 164, hue: "sage" },
            { text: "一份完整可执行的合格回答示例", w: 498, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={294}
          cells={[
            { text: "rubric", w: 164, hue: "yellow" },
            { text: "入口、准备、评估器、字段、结果处理", w: 498, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={342}
          cells={[
            { text: "scenario", w: 164, hue: "lavender" },
            { text: "操作指导", w: 498, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={390}
          cells={[
            { text: "source_ref", w: 164, hue: "blue" },
            { text: "对应轨迹 + 产品文档适用版本", w: 498, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={477}>参考答案展示一种合格表达，Rubric 则定义不能遗漏的要求。</Caption>
    </>
  );
}
function ReviewWorkflow() {
  return (
    <>
      <Heading title="AI 可以预分类，黄金标准仍要有人确认" />
      <ArtifactWindow x={48} y={105} w={700} h={111} title="先用少量典型题对齐判断" hue="yellow">
        <SlotTape
          x={65}
          y={156}
          cells={[
            { text: "原题 + 原回答", w: 215, hue: "blue" },
            { text: "参考材料 + 争议历史", w: 215, hue: "yellow" },
            { text: "共同确认要求", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={259} w={306} h={157} title="AI 预标与补缺" hue="blue">
        <text x={65} y={324} fontSize={14}>
          只补缺失标签 → 跳过已有结果
        </text>
        <text x={65} y={372} fontSize={13}>
          分类体系整体变化才考虑重新标注
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={444} y={259} w={304} h={157} title="人工复核与入库" hue="sage">
        <text x={461} y={324} fontSize={14}>
          逐题确认参考答案、Rubric 与来源
        </text>
        <text x={461} y={372} fontSize={13}>
          映射加入 gold_v1，再查新集合内容
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 336],
          [430, 336],
        ]}
        label="抽查与修订"
      />
      <Caption y={470}>只写在讨论里的要求，评估器读不到；确认后必须写入约定字段。</Caption>
    </>
  );
}
function PerQuestionRubric() {
  return (
    <>
      <Heading title="功能介绍与操作指导，缺的东西并不一样" />
      <ArtifactWindow x={48} y={106} w={328} h={303} title="题 1 · 有哪些功能？" hue="blue">
        <SlotTape x={65} y={160} cells={[{ text: "能力覆盖", w: 294, hue: "blue" }]} />
        <SlotTape x={65} y={222} cells={[{ text: "用途解释", w: 294, hue: "sage" }]} />
        <SlotTape x={65} y={284} cells={[{ text: "没有不准确承诺", w: 294, hue: "yellow" }]} />
        <text x={65} y={381} fontSize={13}>
          检查它是否把功能说清楚
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={106} w={328} h={303} title="题 2 · 如何做评估？" hue="lavender">
        <SlotTape x={437} y={160} cells={[{ text: "准备与评估器", w: 294, hue: "blue" }]} />
        <SlotTape x={437} y={222} cells={[{ text: "输入输出字段映射", w: 294, hue: "yellow" }]} />
        <SlotTape x={437} y={284} cells={[{ text: "运行、解释与低分处理", w: 294, hue: "sage" }]} />
        <text x={437} y={381} fontSize={13}>
          检查用户是否能继续执行
        </text>
      </ArtifactWindow>
      <Caption y={470}>同一个评估器按当前题的 rubric 评分，不套用另一题的遗漏清单。</Caption>
    </>
  );
}
function ScoresAndGates() {
  return (
    <>
      <Heading title="分项得分告诉你缺什么，严重错误另设底线" />
      <ArtifactWindow x={48} y={104} w={700} h={220} title="如何做评估 · 四项各 0.25 分的起步要求" hue="blue">
        <SlotTape
          x={65}
          y={164}
          cells={[
            { text: "数据准备", sub: "0.25", w: 165, hue: "sage" },
            { text: "选评估器", sub: "0.25", w: 165, hue: "sage" },
            { text: "字段映射", sub: "0.25", w: 165, hue: "sage" },
            { text: "结果处理", sub: "0.25", w: 167, hue: "sage" },
          ]}
        />
        <BudgetBar x={65} y={267} w={662} title="四项完整时：0.25 × 4 = 1" segments={[{ label: "完整步骤", ratio: 100, hue: "sage" }]} />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={369} w={700} h={105} title="独立判定 · 不能用得分抵消" hue="peach">
        <VerdictBadge x={65} y={426} ok={false} text="编造产品能力或操作入口 → 不通过，并写明错误" />
      </ArtifactWindow>
    </>
  );
}
function InitialState() {
  return (
    <>
      <Heading title="旧执行里的报错，不会自动变成新任务的起点" />
      <ArtifactWindow x={48} y={107} w={328} h={297} title="普通业务操作题" hue="blue">
        <SlotTape x={65} y={162} cells={[{ text: "订单满足退款条件", w: 294, hue: "yellow" }]} />
        <text x={65} y={239} fontSize={14}>
          账号、版本与业务前提已给定
        </text>
        <SlotTape x={65} y={280} cells={[{ text: "从约定初态重新执行", w: 294, hue: "sage" }]} />
        <text x={65} y={375} fontSize={13}>
          最后检查应达业务状态
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={107} w={328} h={297} title="专门测试失败恢复" hue="lavender">
        <SlotTape x={437} y={162} cells={[{ text: "设置同一个失败检查点", w: 294, hue: "peach" }]} />
        <text x={437} y={239} fontSize={14}>
          工具报错、文件与已完成动作一致
        </text>
        <SlotTape x={437} y={280} cells={[{ text: "从断点修正并继续", w: 294, hue: "sage" }]} />
        <text x={437} y={375} fontSize={13}>
          检查不重复外部操作、最终状态正确
        </text>
      </ArtifactWindow>
      <Caption y={470}>题目、权限、版本与初态共同决定它究竟在考哪项能力。</Caption>
    </>
  );
}
function EvaluatorCalibration() {
  return (
    <>
      <Heading title="坏回答被评高分，先把评分器收到的材料摊开" />
      <ArtifactWindow x={48} y={106} w={306} h={303} title="已经人工确认的固定样本" hue="blue">
        <text x={65} y={172} fontSize={14}>
          input：如何做评估？
        </text>
        <text x={65} y={222} fontSize={14}>
          output：创建评估任务。
        </text>
        <SlotTape x={65} y={266} cells={[{ text: "必须准备、映射、看结果", w: 270, hue: "yellow" }]} />
        <text x={65} y={377} fontSize={13}>
          人工结论：遗漏关键操作步骤
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 255],
          [430, 255],
        ]}
        label="核对映射"
      />
      <ArtifactWindow x={444} y={106} w={304} h={303} title="机器评分与人工判断对照" hue="sage">
        <text x={461} y={172} fontSize={14}>
          拿到的是完整最终回答吗？
        </text>
        <text x={461} y={222} fontSize={14}>
          条款是否只检查出现某个词？
        </text>
        <SlotTape x={461} y={266} cells={[{ text: "修映射 / 条款，再评同一批", w: 270, hue: "sage" }]} />
        <text x={461} y={377} fontSize={13}>
          先减少误判，再依据低分修改 Agent
        </text>
      </ArtifactWindow>
      <Caption y={470}>固定回答反复评分用于校准判断；它与让 Agent 重做任务不是同一种检查。</Caption>
    </>
  );
}
function ExperimentMapping() {
  return (
    <>
      <Heading title="新版本重新回答，旧 actual_output 只作历史材料" />
      <ArtifactWindow x={48} y={103} w={306} h={135} title="给被测 Agent" hue="blue">
        <SlotTape x={65} y={156} cells={[{ text: "input：如何做评估？", w: 270, hue: "blue" }]} />
      </ArtifactWindow>
      <ArtifactWindow x={444} y={103} w={304} h={135} title="给评估器" hue="yellow">
        <SlotTape x={461} y={156} cells={[{ text: "expected_output + rubric", w: 270, hue: "yellow" }]} />
      </ArtifactWindow>
      <Arrow
        points={[
          [200, 248],
          [200, 294],
        ]}
        label="分别运行"
      />
      <ArtifactWindow x={48} y={304} w={306} h={138} title="当前版 / 候选版的新执行" hue="lavender">
        <text x={65} y={370} fontSize={14}>
          新回答 + 新轨迹 + 实际配置版本
        </text>
        <text x={65} y={414} fontSize={13}>
          不能把历史旧答冒充候选的新输出
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 372],
          [430, 372],
        ]}
        label="被评对象"
      />
      <ArtifactWindow x={444} y={304} w={304} h={138} title="同题同标准逐项比较" hue="sage">
        <text x={461} y={370} fontSize={14}>
          先看退化题，再看目标题与正常题
        </text>
        <text x={461} y={414} fontSize={13}>
          最后联看整体变化、耗时与消耗
        </text>
      </ArtifactWindow>
    </>
  );
}
function RegressionUse() {
  return (
    <>
      <Heading title="同一条黄金题，可以在每次升级前反复使用" />
      <ArtifactWindow x={48} y={101} w={700} h={112} title="长期保留的检查范围" hue="blue">
        <SlotTape
          x={65}
          y={154}
          cells={[
            { text: "历史故障", w: 215, hue: "peach" },
            { text: "关键流程", w: 215, hue: "yellow" },
            { text: "正常场景", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={262} w={700} h={168} title="模型 / Prompt / Skill / 知识库升级" hue="lavender">
        <SlotTape
          x={65}
          y={316}
          cells={[
            { text: "哪道题变差？", w: 215, hue: "blue" },
            { text: "哪条要求没满足？", w: 215, hue: "yellow" },
            { text: "哪版曾正常？", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={405} fontSize={14}>
          黄金描述题与标准的质量；回归描述这道题的用途。
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 223],
          [400, 251],
        ]}
      />
      <Caption y={470}>发布节奏和权限边界相同，就不必仅为两个称呼机械复制数据集。</Caption>
    </>
  );
}
function FrozenComparison() {
  return (
    <>
      <Heading title="候选每天继续增加，本轮比较的题却不能暗中变化" />
      <ArtifactWindow x={48} y={107} w={328} h={303} title="持续工作集" hue="blue">
        <SlotTape x={65} y={163} cells={[{ text: "Pipeline 持续写入候选", w: 294, hue: "blue" }]} />
        <text x={65} y={243} fontSize={14}>
          新咨询、新投诉、新业务规则
        </text>
        <SlotTape x={65} y={287} cells={[{ text: "复核后进入下一版", w: 294, hue: "sage" }]} />
        <text x={65} y={382} fontSize={13}>
          更新不会挤进正在比较的那一轮
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={107} w={328} h={303} title="本轮独立黄金集" hue="yellow">
        <SlotTape x={437} y={163} cells={[{ text: "确认 → 创建版本留档", w: 294, hue: "yellow" }]} />
        <text x={437} y={243} fontSize={14}>
          最新数据冻结，不追加、不改要求
        </text>
        <SlotTape x={437} y={287} cells={[{ text: "A / B 使用完全同一份题", w: 294, hue: "sage" }]} />
        <text x={437} y={382} fontSize={13}>
          历史快照只读；实验从最新数据发起
        </text>
      </ArtifactWindow>
      <Caption y={470}>留档用于解释当时比较了什么；冻结用于保证这次比较的输入没变。</Caption>
    </>
  );
}
function IndependentHoldout() {
  return (
    <>
      <Heading title="反复看题、改提示，即使没训练也已经参与调优" />
      <ArtifactWindow x={48} y={107} w={328} h={303} title="开发题 · 可以反复分析" hue="blue">
        <SlotTape x={65} y={163} cells={[{ text: "低分 → 改 Prompt / Skill", w: 294, hue: "blue" }]} />
        <text x={65} y={246} fontSize={14}>
          生成经验、选候选、调整策略
        </text>
        <VerdictBadge x={65} y={329} ok={false} text="这批题不再是独立验证" />
      </ArtifactWindow>
      <ArtifactWindow x={420} y={107} w={328} h={303} title="独立检查题 · 尚未参与优化" hue="sage">
        <SlotTape x={437} y={163} cells={[{ text: "用未见题观察真实改进", w: 294, hue: "sage" }]} />
        <text x={437} y={246} fontSize={14}>
          最后核对新输入与关键业务边界
        </text>
        <VerdictBadge x={437} y={329} ok text="一旦反复反馈，再留新验证题" />
      </ArtifactWindow>
      <Caption y={470}>只从训练文件里排除题目，不足以阻止间接过拟合。</Caption>
    </>
  );
}
function EvolvingDataset() {
  return (
    <>
      <Heading title="业务变了，更新的是受影响条目，不是抹掉旧依据" />
      <ArtifactWindow x={48} y={103} w={700} h={153} title="下一版黄金集" hue="sage">
        <SlotTape
          x={65}
          y={159}
          cells={[
            { text: "业务规则变化", w: 215, hue: "yellow" },
            { text: "对应题与标准修订", w: 215, hue: "blue" },
            { text: "新版本 + 适用依据", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={232} fontSize={13}>
          文档适用版本与可重取引用一起保留，旧比较仍能回查。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={302} w={700} h={136} title="导出交付检查" hue="yellow">
        <SlotTape
          x={65}
          y={354}
          cells={[
            { text: "当前筛选还是全量？", w: 331, hue: "yellow" },
            { text: "题 / 答案 / 判据 / 来源齐全？", w: 331, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>接收方只拿到一部分样本，不能被记录为收到完整题库。</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch21-overview": [{ label: "修复能否保持的痛点与黄金集五个问题入口", render: (_paused, select) => <Overview select={select} /> }],
  "llm-ch21-standard": [
    { label: "问答业务操作代码任务不同完成依据的黄金样本契约", render: () => <GoldenContract /> },
    { label: "历史 Badcase 补正确要求复核后进入黄金集", render: () => <BadcaseGold /> },
    { label: "高频正常历史失败高风险与变化条件覆盖地图", render: () => <Coverage /> },
  ],
  "llm-ch21-build": [
    { label: "文件轨迹专家题收敛到候选工作集的来源链", render: () => <CandidateSources /> },
    { label: "题目旧回答参考答案评分场景来源六字段样本结构", render: () => <SampleFields /> },
    { label: "典型样本对齐 AI 预标人工复核与黄金映射流程", render: () => <ReviewWorkflow /> },
  ],
  "llm-ch21-rubric": [
    { label: "功能介绍与操作指导两题不同逐题评分要求", render: () => <PerQuestionRubric /> },
    { label: "四项四等份示例评分与编造能力独立不通过判断", render: () => <ScoresAndGates /> },
    { label: "普通任务约定初态与专测失败恢复检查点对照", render: () => <InitialState /> },
  ],
  "llm-ch21-use": [
    { label: "人工已确认好坏边界回答校准评估器与字段映射", render: () => <EvaluatorCalibration /> },
    { label: "题目交 Agent 标准交评估器新输出用于方案比较", render: () => <ExperimentMapping /> },
    { label: "黄金样本长期回归用途与退化定位依据", render: () => <RegressionUse /> },
  ],
  "llm-ch21-version": [
    { label: "历史快照只读限制下独立数据集冻结本轮比较", render: () => <FrozenComparison /> },
    { label: "开发题与独立检查题的用途隔离及间接污染处理", render: () => <IndependentHoldout /> },
    { label: "业务更新新版本来源留存与筛选全量导出核验", render: () => <EvolvingDataset /> },
  ],
};

for (const set of Object.values(pages))
  for (const page of set) {
    const draw = page.render;
    page.render = (paused, select) => (
      <g className="golden-ch21">
        <style>{`.golden-ch21 path[marker-end]{filter:none}.golden-ch21 text[font-size="10.5"],.golden-ch21 text[font-size="10.8"],.golden-ch21 text[font-size="11"],.golden-ch21 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(paused, select)}
      </g>
    );
  }
