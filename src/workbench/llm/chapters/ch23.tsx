import type { Lesson, LessonStep } from "../../types";
import { Heading, Caption, Card, Arrow, ArtifactWindow, SlotTape, BudgetBar, DiagramZone, StepBadge, VerdictBadge, type IllustrationPages, type SelectLesson } from "../shared";
const source = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-23.html";
const guide = "https://aliyun.github.io/ai-agent-handbook/optimization/";
export const sourceUrls: string[] = [guide, source];
const st = (title: string, anchor: string, lead: string, p: [string, string][], takeaway: string): LessonStep => ({
  title,
  anchor,
  lead,
  points: p.map(([label, text]) => ({ label, text })),
  takeaway,
});
export const lessons: Lesson[] = [
  {
    id: "ch23-overview",
    title: "本章导读",
    scene: "llm-ch23-overview",
    isOverview: true,
    sourceUrl: guide,
    steps: [
      st(
        "上次解决过的问题，下次为什么又从头试错？",
        "选对对象",
        "把验证过的方法沉淀成资产，再用任务证明实际采用。",
        [
          ["不是全自动", "业务定义目标，维护者审查候选和采用范围"],
          ["不只经验", "缺方法、重复计算、状态恢复分别修不同对象"],
          ["闭环要求", "改进、实验、实际使用与回滚记录关联"],
        ],
        "自进化的边界由可检查效果和采用规则决定，不由生成能力决定。",
      ),
    ],
  },
  {
    id: "ch23-experience",
    title: "23.1 选择方法与经验",
    scene: "llm-ch23-experience",
    sourceUrl: source,
    steps: [
      st(
        "先判断缺什么，再选经验、Skill 或运行机制",
        "建立经验",
        "重复探索、漏步骤和工具缺能力需要不同修改。",
        [
          ["缺场景方法", "用经验库按条件召回历史参考"],
          ["缺执行纪律", "修 Skill 中的前置检查和验收"],
          ["重复计算", "把稳定查询与分页交给模板或脚本"],
          ["状态机制", "重复提交和恢复不明应修 Harness"],
        ],
        "工具不支持时间过滤，不能只让 Skill 反复提醒缩小范围。",
      ),
      st(
        "经验库不是最终答案仓库，而是带条件的方法",
        "回查来源",
        "保留问题、建议动作、适用范围和来源。",
        [
          ["先看轨迹", "用户目标、关键工具调用和结果必须可见"],
          ["再选来源", "相近任务近期数据，包含成功失败和恢复"],
          ["检查内容", "避免“仔细分析”等泛化要求，核对真实动作"],
        ],
        "应用和起始范围提交前核对，过时规则不因条数多就值得纳入。",
      ),
      st(
        "查不到日志就扩大窗口，什么时候反而错？",
        "接入召回",
        "经验必须根据原始证据写清适用和不适用条件。",
        [
          ["窗口太短", "向前找首次异常，方法可能有用"],
          ["数据未接入", "先补采集，扩时间只会增加空查询"],
          ["人工核验", "业务人员看方法，维护者看工具条件与接入"],
        ],
        "一次现场处置不能直接变成所有任务的固定要求。",
      ),
    ],
  },
  {
    id: "ch23-recall",
    title: "23.2 接入与真实采用",
    scene: "llm-ch23-recall",
    sourceUrl: source,
    steps: [
      st(
        "装好召回能力，还要让目标 Agent 真正查一次",
        "分段排查",
        "安装、配置、权限、真实调用与完整任务分别核验。",
        [
          ["能力安装", "项目中可发现召回 Skill，不把经验固化进安装包"],
          ["配置生效", "核对工作目录、地址、库、开关与凭证"],
          ["必要权限", "按目标运行环境开放所需调用"],
          ["实际证据", "查看返回内容来源，再看后续动作受何影响"],
        ],
        "口头声称参考历史经验，需要真实调用、命中内容和行动记录支持。",
      ),
      st(
        "没调用、调用失败、空结果、命中未用是四类问题",
        "采用条件",
        "先定位链路断点，再调整相关性阈值。",
        [
          ["入口问题", "查 Skill 启用、触发说明与工具权限"],
          ["调用失败", "查地址、空间、库名和凭证"],
          ["空结果", "查库内容、查询表达与过滤范围"],
          ["命中未用", "查是否进入 Context，以及当前前提是否成立"],
        ],
        "经验内容可能正确但不适用于当前条件，未采用也可能是正确判断。",
      ),
      st(
        "历史经验只作参考，条件不符时应允许放弃",
        "公平实验",
        "召回发生在决策前，且内容要保留必要前提。",
        [
          ["触发时机", "规划前或相关失败后，避免每轮重复查"],
          ["返回数量", "从少量明确相关经验开始"],
          ["输入组织", "精简冗余，保留范围与使用说明"],
        ],
        "一条相关方法可能省多轮探索，一次额外召回也可能让短任务更贵。",
      ),
    ],
  },
  {
    id: "ch23-experiment",
    title: "23.3 用实验验证收益",
    scene: "llm-ch23-experiment",
    sourceUrl: source,
    steps: [
      st(
        "新会话还不够，任务依赖状态也要重置",
        "策略比较",
        "Baseline 和候选使用相同模型、工具与任务。",
        [
          ["基线条件", "先保留不用经验的一组运行"],
          ["防止泄漏", "新 Session，重置答案、文件和外部操作结果"],
          ["保留对照", "不要让上一轮产物把候选任务变容易"],
        ],
        "新会话之外，同时重置工作区文件和业务初态。",
      ),
      st(
        "一次只比较明确策略，别把所有参数同时改掉",
        "核对完整成本",
        "阈值、数量、触发时机和放置长度逐项试验。",
        [
          ["相关阈值", "更严格少噪声，也可能漏掉有效方法"],
          ["数量长度", "额外内容是否补关键条件，还是增加阅读"],
          ["触发位置", "决策前能否采用，失败后能否少走弯路"],
        ],
        "每轮只调一个召回因素，保留同条件基线。",
      ),
      st(
        "成功更稳之后，再核对新增的完整代价",
        "资产复用",
        "业务正确性、无效调用与总耗时费用一起比较。",
        [
          ["业务结果", "排障根因证据、代码测试、报告口径分别验收"],
          ["完整成本", "召回和阅读也计入 Token、工具、时间与费用"],
          ["额外负担", "重复测试，并包含不需要经验的任务"],
          ["外部验证", "采用前用未参与挖掘的同类任务验证"],
        ],
        "先验业务结果，再用重复运行核对完整成本。",
      ),
    ],
  },
  {
    id: "ch23-assets",
    title: "23.4 固化稳定方法",
    scene: "llm-ch23-assets",
    sourceUrl: source,
    steps: [
      st(
        "经验、Skill、模板、脚本、Workflow 各承载什么",
        "统计资产",
        "稳定部分越确定，越适合减少临场生成。",
        [
          ["经验与 Skill", "经验是条件参考，Skill 组织任务方法与检查"],
          ["模板与脚本", "固定查询口径、分页、解析与汇总"],
          ["Workflow", "固定步骤和异常分支足够稳定后再接入"],
        ],
        "最大开销在哪就先交哪项资产，不要求一次做全所有层。",
      ),
      st(
        "失败率统计：把现场查询改为可复用参数契约",
        "局部补丁",
        "口径先由业务确认，参数化之后还需换范围执行。",
        [
          ["SQL 模板", "去重、分组、计数固定，应用与时间变参数"],
          ["Script 工具", "结构化入参和结果，明确依赖与错误提示"],
          ["Skill 方法", "解释口径、模板选择、字段变化与验收"],
          ["使用验证", "新任务换参数，并检查空值重复和字段变化"],
        ],
        "用新任务换参数调用一次，再交付资产。",
      ),
      st(
        "写入工作表失败，用轨迹提出三条局部修订",
        "运行机制",
        "补丁逐项对应证据，不把 Skill 重写成长篇提醒。",
        [
          ["目标不存在", "写入前查询并确认目标工作表"],
          ["公式不完整", "提交前检查公式括号与格式"],
          ["新增验收", "完成后回读目标单元格"],
          ["验证范围", "原失败、原成功和不应触发任务一起检验"],
        ],
        "SkillForge 可生成候选，维护者仍需审查有效方法是否被保留。",
      ),
    ],
  },
  {
    id: "ch23-adoption",
    title: "23.5 采用规则与恢复",
    scene: "llm-ch23-adoption",
    sourceUrl: source,
    steps: [
      st(
        "重复提交是状态恢复问题，不只是一条坏提示词",
        "自动边界",
        "按真实中断点验证 Harness 代码或配置的修复。",
        [
          ["区分阶段", "尚未开始、已开始未知、已完成分别保存"],
          ["未知处理", "先查业务状态，再决定后续动作"],
          ["中断验证", "提交前、提交后未保存回执都要触发"],
          ["压缩验证", "长任务真正压缩后仍保留目标和关键限制"],
        ],
        "缺测试环境先修环境，未加载 Skill 先修接入，不能一律增加文字要求。",
      ),
      st(
        "自动化增多，目标和异常责任仍需明确",
        "采用回滚",
        "手动、半自动和受控自动是工作分配的不同方式。",
        [
          ["手动", "专家选问题，维护者改资产并验证"],
          ["半自动", "系统找模式生候选，人比较实验决定"],
          ["受控自动", "规定范围内自动检查，异常交负责人"],
          ["采用四问", "问题改善、原任务不退化、代价可接受、实际被用"],
        ],
        "把候选实验、采用范围和回滚接进现有发布流程。",
      ),
      st(
        "暂停挖掘，为什么旧经验仍然影响任务？",
        "回到导读",
        "经验生产、运行召回和实际采用，是三条独立控制链。",
        [
          ["保留关联", "原版本、候选差异、实验结果与采用范围"],
          ["及时止损", "出问题先缩范围或停止召回采用"],
          ["恢复办法", "保留回到原配置和资产版本的路径"],
          ["反馈回流", "反例回到 Dataset 与评估实验，继续验证"],
        ],
        "停止生产新经验不等于停止读取旧经验；回滚必须落到实际使用链路。",
      ),
    ],
  },
];

function Index({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="上次已经走通的方法，为什么下次还要从头试错？" />
      <ArtifactWindow x={48} y={101} w={700} h={104} title="留下最终答案，还没有留下可重复采用的方法" hue="yellow">
        <SlotTape
          x={65}
          y={151}
          cells={[
            { text: "问题与证据", w: 215, hue: "blue" },
            { text: "方法与适用条件", w: 215, hue: "yellow" },
            { text: "新任务实际采用", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={48} y={238} w={328} h={69} title="反复出错，究竟缺方法还是缺工具？" sub="先选对改进对象" hue="blue" onClick={() => select?.("ch23-experience")} />
      <Card x={420} y={238} w={328} h={69} title="装好召回，为什么仍没用上经验？" sub="配置、权限、命中与采用分开验" hue="yellow" onClick={() => select?.("ch23-recall")} />
      <Card x={48} y={332} w={328} h={69} title="少试几轮，值得多查一次吗？" sub="重置状态后比较完整任务收益" hue="sage" onClick={() => select?.("ch23-experiment")} />
      <Card x={420} y={332} w={328} h={69} title="什么时候该把方法变成代码？" sub="经验、Skill、模板与流程各司其职" hue="lavender" onClick={() => select?.("ch23-assets")} />
      <Card x={210} y={426} w={380} h={49} title="停止挖掘，旧经验为什么还在生效？" hue="peach" onClick={() => select?.("ch23-adoption")} />
    </>
  );
}
function Target() {
  return (
    <>
      <Heading title="不是所有反复出错，都适合再添一条提示词" />
      <ArtifactWindow x={48} y={103} w={700} h={344} title="从真实业务现象定位改动对象" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "相似故障重复探索", w: 250, hue: "blue" },
            { text: "经验库：按条件召回历史方法", w: 412, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "经常漏掉测试与验收", w: 250, hue: "yellow" },
            { text: "Skill：补前置检查和完成判据", w: 412, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "重复生成查询与分页代码", w: 250, hue: "lavender" },
            { text: "SQL / Script / 工具：复用稳定实现", w: 412, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={347}
          cells={[
            { text: "重复提交、恢复后状态未知", w: 250, hue: "peach" },
            { text: "Harness：修改执行与状态恢复", w: 412, hue: "paper" },
          ]}
        />
        <text x={65} y={422} fontSize={13}>
          工具没有时间过滤能力，先修工具，不能只让 Skill 一遍遍提醒缩范围。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Library() {
  return (
    <>
      <Heading title="经验不是最后的答案，而是带前提的处理方法" />
      <ArtifactWindow x={48} y={101} w={700} h={324} title="排障经验记录" hue="blue">
        <SlotTape
          x={65}
          y={157}
          cells={[
            { text: "问题", w: 150, hue: "blue" },
            { text: "当前日志只有连续重试，没看到首次异常", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={220}
          cells={[
            { text: "动作", w: 150, hue: "sage" },
            { text: "沿时间向前寻找首次失败，再解释重试链", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={283}
          cells={[
            { text: "适用条件", w: 150, hue: "yellow" },
            { text: "数据已采集，只是查询窗口没有覆盖首次异常", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={346}
          cells={[
            { text: "来源", w: 150, hue: "lavender" },
            { text: "真实 Trace：目标、关键工具调用与结果", w: 512, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>选相近任务的成功、失败与恢复过程，检查来源里的动作是否真的支持建议。</Caption>
    </>
  );
}
function Condition() {
  return (
    <>
      <Heading title="查不到日志就扩大窗口，有时只会多查几次空数据" />
      <ArtifactWindow x={48} y={105} w={328} h={300} title="窗口没有覆盖首次异常" hue="sage">
        <SlotTape
          x={65}
          y={163}
          cells={[
            { text: "首次异常", w: 147, hue: "peach" },
            { text: "当前重试", w: 147, hue: "blue" },
          ]}
        />
        <text x={65} y={250} fontSize={14}>
          数据已接入，时间范围偏晚
        </text>
        <VerdictBadge x={65} y={325} ok text="向前查有明确依据" />
      </ArtifactWindow>
      <ArtifactWindow x={420} y={105} w={328} h={300} title="该服务根本没有采集" hue="peach">
        <SlotTape
          x={437}
          y={163}
          cells={[
            { text: "扩大查询范围", w: 147, hue: "yellow" },
            { text: "仍无数据", w: 147, hue: "muted" },
          ]}
        />
        <text x={437} y={250} fontSize={14}>
          缺的是接入，不是更宽的时间窗
        </text>
        <VerdictBadge x={437} y={325} ok={false} text="先补采集再用经验" />
      </ArtifactWindow>
      <Caption y={474}>一次现场处置的成功，必须连同适用与不适用条件一起保留。</Caption>
    </>
  );
}
function Install() {
  return (
    <>
      <Heading title="安装召回能力，与某次任务真的取得经验，是两层事实" />
      <ArtifactWindow x={48} y={101} w={700} h={326} title="目标 Agent 的接入路径" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "① 安装", w: 150, hue: "blue" },
            { text: "项目可发现召回 Skill，经验在运行时查询", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "② 生效配置", w: 150, hue: "yellow" },
            { text: "实际工作目录、地址、空间、库与召回开关", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "③ 必要权限", w: 150, hue: "lavender" },
            { text: "Skill 与调用工具按运行环境允许", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={347}
          cells={[
            { text: "④ 真实查询", w: 150, hue: "sage" },
            { text: "检查返回内容、来源，再沿完整任务看后续动作", w: 512, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>凭证留在运行配置里；“参考了经验”的一句回复不能代替真实调用记录。</Caption>
    </>
  );
}
function Diagnose() {
  return (
    <>
      <Heading title="未调用、失败、空结果、命中未用，分别查不同断点" />
      <ArtifactWindow x={48} y={103} w={700} h={344} title="召回链路的四种现场" hue="yellow">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "没有发起调用", w: 190, hue: "blue" },
            { text: "Skill 启用、触发说明与工具权限", w: 472, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "调用返回失败", w: 190, hue: "peach" },
            { text: "地址、AgentSpace、库名与凭证", w: 472, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "调用成功但为空", w: 190, hue: "yellow" },
            { text: "库中材料、查询表达与过滤范围", w: 472, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={347}
          cells={[
            { text: "命中但没有采用", w: 190, hue: "lavender" },
            { text: "是否进入上下文？当前条件是否适用？", w: 472, hue: "paper" },
          ]}
        />
        <text x={65} y={422} fontSize={13}>
          条件不符时不采用，可能正是正确判断，不能为了命中率强塞历史方法。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Use() {
  return (
    <>
      <Heading title="历史方法要赶在决策之前出现，还要允许不采用" />
      <ArtifactWindow x={48} y={101} w={700} h={113} title="当前任务提供的条件" hue="blue">
        <SlotTape
          x={65}
          y={156}
          cells={[
            { text: "故障对象与时间", w: 215, hue: "blue" },
            { text: "已看到的重试现象", w: 215, hue: "yellow" },
            { text: "当前工具与权限", w: 232, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={261} w={328} h={168} title="少量相关经验" hue="sage">
        <text x={65} y={326} fontSize={14}>
          保留关键前提，去掉冗余叙述
        </text>
        <text x={65} y={391} fontSize={13}>
          规划前或遇到相关失败后查一次
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={261} w={328} h={168} title="当前决策" hue="yellow">
        <text x={437} y={326} fontSize={14}>
          比对适用条件，再决定是否沿用
        </text>
        <text x={437} y={391} fontSize={13}>
          条件不符就继续调查，不照搬参数
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [367, 345],
          [405, 345],
        ]}
      />
      <Caption y={474}>短任务可能不需要召回；复杂排障也可能因一条相关方法少走多轮弯路。</Caption>
    </>
  );
}
function Baseline() {
  return (
    <>
      <Heading title="新 Session 不够，上一轮留下的文件和结果也要重置" />
      <ArtifactWindow x={48} y={104} w={328} h={301} title="Baseline · 不使用经验" hue="blue">
        <SlotTape x={65} y={162} cells={[{ text: "同模型 / 同工具 / 同任务", w: 294, hue: "blue" }]} />
        <text x={65} y={247} fontSize={14}>
          独立会话 + 约定的原始外部状态
        </text>
        <SlotTape x={65} y={293} cells={[{ text: "完成结果、耗时、调用与费用", w: 294, hue: "yellow" }]} />
      </ArtifactWindow>
      <ArtifactWindow x={420} y={104} w={328} h={301} title="候选 · 加入召回策略" hue="sage">
        <SlotTape x={437} y={162} cells={[{ text: "同一条件，只改变经验策略", w: 294, hue: "sage" }]} />
        <text x={437} y={247} fontSize={14}>
          重新清理答案、文件与操作结果
        </text>
        <SlotTape x={437} y={293} cells={[{ text: "召回成本也算入完整任务", w: 294, hue: "yellow" }]} />
      </ArtifactWindow>
      <Caption y={474}>否则候选可能只是接着上一轮已经做完一半的任务继续，比较失去意义。</Caption>
    </>
  );
}
function Factors() {
  return (
    <>
      <Heading title="阈值更低、返回更多，不必然让任务更好" />
      <ArtifactWindow x={48} y={104} w={700} h={322} title="每轮只改变有依据的召回因素" hue="blue">
        <SlotTape
          x={65}
          y={160}
          cells={[
            { text: "相关性阈值", w: 170, hue: "blue" },
            { text: "无关内容少了？有用方法漏了？", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={223}
          cells={[
            { text: "返回数量", w: 170, hue: "yellow" },
            { text: "新增条件有帮助？还是只增加阅读？", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={286}
          cells={[
            { text: "时机与位置", w: 170, hue: "lavender" },
            { text: "决策前可见？是不是每轮重复查？", w: 492, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={349}
          cells={[
            { text: "输入长度", w: 170, hue: "sage" },
            { text: "精简冗余后，关键前提还在吗？", w: 492, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>保留不需要经验的任务，检查优化有没有给它们平白增加一次查询。</Caption>
    </>
  );
}
function Score() {
  return (
    <>
      <Heading title="先验业务结果，再把召回、阅读和执行成本一起结账" />
      <ArtifactWindow x={48} y={102} w={700} h={151} title="任务验收按工作类型分别落地" hue="sage">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "排障：根因与证据", w: 215, hue: "blue" },
            { text: "代码：需求与有效测试", w: 215, hue: "lavender" },
            { text: "报告：数字与统计口径", w: 232, hue: "yellow" },
          ]}
        />
        <text x={65} y={230} fontSize={13}>
          不要用“召回命中”代替任务正确。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={297} w={700} h={142} title="收益对照与独立检查" hue="yellow">
        <SlotTape
          x={65}
          y={352}
          cells={[
            { text: "完整耗时 / Token / 调用 / 费用", w: 331, hue: "yellow" },
            { text: "未参与挖掘的同类任务再验证", w: 331, hue: "sage" },
          ]}
        />
        <text x={65} y={414} fontSize={13}>
          重复测试观察波动；经验导致反复扩大范围时，先缩小或停止采用。
        </text>
      </ArtifactWindow>
    </>
  );
}
function AssetTypes() {
  return (
    <>
      <Heading title="稳定的方法，可以逐渐少依赖临场生成" />
      <ArtifactWindow x={48} y={103} w={700} h={344} title="同一套方法里的不同资产" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "经验", w: 150, hue: "yellow" },
            { text: "遇到什么条件，曾经怎样处理", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "Skill", w: 150, hue: "blue" },
            { text: "何时使用、先查什么、怎样验收", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "SQL / Script / 工具", w: 150, hue: "lavender" },
            { text: "固定口径、分页、解析和重复计算", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={347}
          cells={[
            { text: "Workflow", w: 150, hue: "sage" },
            { text: "固定步骤 + 稳定异常分支", w: 512, hue: "paper" },
          ]}
        />
        <text x={65} y={422} fontSize={13}>
          先解决最大的重复开销，不要求第一轮就把四种资产全部交齐。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Statistics() {
  return (
    <>
      <Heading title="失败率统计复用的是口径和实现，不是上次的现场值" />
      <ArtifactWindow x={48} y={101} w={700} h={165} title="参数化的统计契约" hue="blue">
        <SlotTape
          x={65}
          y={156}
          cells={[
            { text: "应用 + 时间范围 + 时区", w: 331, hue: "yellow" },
            { text: "去重、失败定义、分组计数", w: 331, hue: "blue" },
          ]}
        />
        <text x={65} y={237} fontSize={14}>
          模板固定口径，Script 处理分页与结构化结果，Skill 说明选择和验收。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={311} w={700} h={130} title="换一组参数，再从一个新任务验证" hue="sage">
        <SlotTape
          x={65}
          y={365}
          cells={[
            { text: "空数据 / 重复 / 字段变化", w: 331, hue: "peach" },
            { text: "能发现资产、选对入口并正确调用", w: 331, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>文件生成以后，还要用新参数核结果、用新任务核实际采用。</Caption>
    </>
  );
}
function SpreadsheetFailures() {
  return (
    <>
      <Heading title="两次表格写入失败，得到三条能逐项核对的补丁" />
      <ArtifactWindow x={48} y={103} w={700} h={344} title="表格 Agent · 两处已发生错误与新增验收" hue="peach">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "目标工作表不存在", w: 250, hue: "peach" },
            { text: "写入前查询并确认工作表", w: 412, hue: "sage" },
          ]}
        />
        <SlotTape
          x={65}
          y={224}
          cells={[
            { text: "公式括号不完整", w: 250, hue: "peach" },
            { text: "提交前检查公式与参数", w: 412, hue: "sage" },
          ]}
        />
        <SlotTape
          x={65}
          y={290}
          cells={[
            { text: "新增验收要求", w: 250, hue: "yellow" },
            { text: "完成后回读目标单元格", w: 412, hue: "sage" },
          ]}
        />
        <text x={65} y={383} fontSize={14}>
          SkillForge 生成候选，维护者审查它是否保留已有有效方法。
        </text>
        <text x={65} y={423} fontSize={13}>
          原失败、原成功、不该触发这份 Skill 的任务一起验。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Recovery() {
  return (
    <>
      <Heading title="提交已经发生，恢复时不能只靠一句“别重复”" />
      <ArtifactWindow x={48} y={103} w={700} h={154} title="Harness 保存的实际执行阶段" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "尚未开始", w: 215, hue: "blue" },
            { text: "已经开始，结果未知", w: 215, hue: "yellow" },
            { text: "已经完成", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={232} fontSize={14}>
          未知时先核对业务状态，再决定继续、恢复或人工处理。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={303} w={700} h={142} title="有针对性的故障验收" hue="peach">
        <SlotTape
          x={65}
          y={358}
          cells={[
            { text: "提交前中断", w: 215, hue: "blue" },
            { text: "提交后未存回执", w: 215, hue: "peach" },
            { text: "长任务实际触发压缩", w: 232, hue: "yellow" },
          ]}
        />
        <text x={65} y={422} fontSize={13}>
          恢复后不重复动作；压缩后目标、限制与未完成项仍被遵守。
        </text>
      </ArtifactWindow>
    </>
  );
}
function Automation() {
  return (
    <>
      <Heading title="自动化提高，业务目标和异常责任不会自动消失" />
      <ArtifactWindow x={48} y={102} w={700} h={253} title="逐步移动的是工作分配" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "手动", w: 150, hue: "blue" },
            { text: "专家选问题，维护者修改并验证", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={223}
          cells={[
            { text: "半自动", w: 150, hue: "yellow" },
            { text: "系统找模式、生成候选，人比较并决定", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={288}
          cells={[
            { text: "受控自动", w: 150, hue: "sage" },
            { text: "明确允许变更 → 自动验收 → 异常交接", w: 512, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <SlotTape
        x={48}
        y={421}
        cells={[
          { text: "问题改善", w: 175, hue: "sage" },
          { text: "原任务不退化", w: 175, hue: "yellow" },
          { text: "代价可接受", w: 175, hue: "blue" },
          { text: "实际用上了", w: 175, hue: "lavender" },
        ]}
      />
    </>
  );
}
function Rollback() {
  return (
    <>
      <Heading title="暂停生产新经验，不会切断读取旧经验的路径" />
      <ArtifactWindow x={48} y={103} w={700} h={151} title="三个独立的控制链" hue="yellow">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "挖掘新经验", w: 215, hue: "blue" },
            { text: "运行时召回旧经验", w: 215, hue: "yellow" },
            { text: "任务中决定采用", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={230} fontSize={14}>
          停止第一格，不会自动停掉后两格。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={298} w={700} h={143} title="退化时沿真实使用链路止损" hue="peach">
        <SlotTape
          x={65}
          y={353}
          cells={[
            { text: "缩范围 / 停召回采用", w: 331, hue: "peach" },
            { text: "恢复原资产与配置版本", w: 331, hue: "sage" },
          ]}
        />
        <text x={65} y={418} fontSize={13}>
          保留原版本、候选差异、实验结果与采用范围；反例回到题库和评估。
        </text>
      </ArtifactWindow>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch23-overview": [{ label: "历史成功方法到新任务实际采用的断层与问题入口", render: (_p, select) => <Index select={select} /> }],
  "llm-ch23-experience": [
    { label: "重复探索 漏步骤 重复代码 恢复错误的不同改动对象", render: () => <Target /> },
    { label: "问题 动作 条件 来源四项经验与轨迹选取范围", render: () => <Library /> },
    { label: "扩大日志窗口的适用条件与数据未接入反例", render: () => <Condition /> },
  ],
  "llm-ch23-recall": [
    { label: "召回 Skill 配置权限真实查询与完整任务行动验证", render: () => <Install /> },
    { label: "未调用 调用失败 空结果 命中未用的四段诊断", render: () => <Diagnose /> },
    { label: "当前任务条件与少量经验进入决策前的采用边界", render: () => <Use /> },
  ],
  "llm-ch23-experiment": [
    { label: "无经验 Baseline 与候选公平比较及跨会话状态清理", render: () => <Baseline /> },
    { label: "召回阈值 数量 触发时机 输入长度的逐项实验", render: () => <Factors /> },
    { label: "业务效果 全部成本 留出任务与无经验需求任务核验", render: () => <Score /> },
  ],
  "llm-ch23-assets": [
    { label: "经验 Skill SQL 脚本工具与 Workflow 的不同职责", render: () => <AssetTypes /> },
    { label: "失败率统计口径 参数化查询与新任务实际使用验证", render: () => <Statistics /> },
    { label: "表格失败对应目标确认 公式检查与写入回读三条补丁", render: () => <SpreadsheetFailures /> },
  ],
  "llm-ch23-adoption": [
    { label: "重复提交三状态与中断压缩真实触发验收", render: () => <Recovery /> },
    { label: "手动 半自动 受控自动的分工与采用四问", render: () => <Automation /> },
    { label: "挖掘 召回 实际采用三链独立控制与退化恢复", render: () => <Rollback /> },
  ],
};

for (const set of Object.values(pages))
  for (const page of set) {
    const draw = page.render;
    page.render = (paused, select) => (
      <g className="golden-ch23">
        <style>{`.golden-ch23 path[marker-end]{filter:none}.golden-ch23 text[font-size="10.5"],.golden-ch23 text[font-size="10.8"],.golden-ch23 text[font-size="11"],.golden-ch23 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(paused, select)}
      </g>
    );
  }
