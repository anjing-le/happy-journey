import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,DiagramZone,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[guide,source];
export const lessons: Lesson[] = [
  { id: "ch20-overview", title: "本章导读", scene: "llm-ch20-overview", isOverview: true,
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/",
    steps: [
      { title: "工具报错却回复“办好了”，怎样每天找出这些案例？", anchor: "确定样本边界",
        lead: "Pipeline 把轨迹整理成业务能读、评估能用的样本。",
        points: [
          {"label":"先有材料","text":"运行记录已经接入，过程可回查"},
          {"label":"再定结构","text":"问题、答复、轨迹和来源 ID 组成一行"},
          {"label":"后成日常","text":"预览确认后运行，抽样评估与周期补充"},
        ], takeaway: "先交付一批有人使用的数据，再按明确需求加处理模块。" },
    ] },
  { id: "ch20-shape", title: "20.1 定义样本与来源", scene: "llm-ch20-shape",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html",
    steps: [
      { title: "一行代表一次任务，还是多轮交互？", anchor: "按用途选来源",
        lead: "先固定分析单位，再决定怎样组装和采样。",
        points: [
          {"label":"退款质检","text":"一次任务一行，保留成功和失败记录"},
          {"label":"连续交互","text":"研究补充信息时保留多轮过程"},
          {"label":"并行协作","text":"分别保留 Agent 路径，不把分支强拼成一句话"},
        ], takeaway: "组装以已确认的任务或会话身份为依据，不凭内容相似认同一次执行。" },
      { title: "轨迹、Trace 和纯问答，入口按用途选", anchor: "接对核心字段",
        lead: "检查工具与恢复需要过程，只看内容才用纯问答。",
        points: [
          {"label":"轨迹入口","text":"已有标准 Agent 轨迹，直接提取完整样本"},
          {"label":"Trace 入口","text":"从日志字段开始投影，必要时实例构建"},
          {"label":"来源范围","text":"核对当前空间、应用与真实可用时间窗"},
        ], takeaway: "同一来源可派生多份 Dataset，基础字段共用，用途保持明确。" },
      { title: "问题、回答、过程和身份，分别承担一种用途", anchor: "预览真实样本",
        lead: "人读问题答复，评估读过程，开发者沿 ID 回查。",
        points: [
          {"label":"业务正文","text":"input 与 output 应来自真实业务入口和最终答复"},
          {"label":"完整过程","text":"完整轨迹映射为 agent_trajectory"},
          {"label":"来源身份","text":"保留轨迹、Trace 与 Session 的来源 ID"},
        ], takeaway: "渠道和订单类型另成列；不能拿系统包装问题冒充用户原话。" },
    ] },
  { id: "ch20-first", title: "20.2 首批交付与核对", scene: "llm-ch20-first",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html",
    steps: [
      { title: "Loopie 生成的是处理草稿，真实预览才证明字段", anchor: "保留失败反差",
        lead: "围绕实际数据收敛提取位置与输出形态。",
        points: [
          {"label":"提出目标","text":"一次任务一行，保留无最终答复任务"},
          {"label":"检查普通","text":"输入、输出与过程能否连贯读懂"},
          {"label":"检查异常","text":"工具失败、中断和缺答复记录是否仍存在"},
        ], takeaway: "智能生成不替代来源核验，开发者维护字段，业务方确认可用性。" },
      { title: "不要在加工中把想研究的失败删掉", anchor: "正式运行读回",
        lead: "失败记录是质量问题的材料，不是天然脏数据。",
        points: [
          {"label":"保留反差","text":"工具缺退款原因，最终却说已经提交"},
          {"label":"避免误滤","text":"只保留成功工具会让问题从 Dataset 消失"},
          {"label":"展示形态","text":"长轨迹结构化保存，列表先看问题与回答"},
        ], takeaway: "首轮保留同题成功与失败，先让使用者看清真实差异。" },
      { title: "预览不是正式执行，运行完成也要到 Dataset 查一行", anchor: "安排有限选样",
        lead: "正式窗口、输出集合与真实字段读回共同确认交付。",
        points: [
          {"label":"明确窗口","text":"选择单次执行，时间明确为昨天"},
          {"label":"确认运行","text":"运行历史核对窗口、状态、行数与耗时"},
          {"label":"读回结果","text":"在输出 Dataset 按已知 trace_id 找到样本"},
          {"label":"排查空值","text":"空集合先查时段应用，字段空查提取位置"},
        ], takeaway: "预览所选时间不一定就是创建并启动时的正式执行范围。" },
    ] },
  { id: "ch20-sampling", title: "20.3 抽样与去重", scene: "llm-ch20-sampling",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html",
    steps: [
      { title: "人力预算只有一百条，怎样分配阅读量？", anchor: "区分覆盖统计",
        lead: "条数是工作量约束，抽样方式由问题决定。",
        points: [
          {"label":"随机采样","text":"设每日复核预算 100 条，随机选样控制阅读总量。"},
          {"label":"分组采样","text":"按已存在的类别让各类都有机会"},
          {"label":"语义聚类","text":"未知类别先聚主题，再选代表扩充题库"},
        ], takeaway: "选择覆盖题型的样本，不自然代表线上总体失败率。" },
      { title: "找问题类型，与估计失败率，不能混用抽样口径", anchor: "保留关键差异",
        lead: "覆盖抽样让少见类可见，总体估计需要代表性。",
        points: [
          {"label":"探索用途","text":"按组或聚类选样，增加场景多样性"},
          {"label":"统计用途","text":"保留能代表线上分布的抽样口径"},
          {"label":"用途标记","text":"把样本粒度、字段含义、数据用途固定下来"},
        ], takeaway: "比例经过人为调整后，不直接把样本失败占比当线上失败率。" },
      { title: "按问题去重，别把成功与失败合并掉", anchor: "生成候选标签",
        lead: "精确、近似、语义去重只处理明确的重复定义。",
        points: [
          {"label":"精确去重","text":"消除相同文字，适合题库维护"},
          {"label":"近似语义","text":"改写或相同含义可合并候选题型"},
          {"label":"关键差异","text":"结果、权限、边界条件与轨迹差异仍需保留"},
        ], takeaway: "为了复现失败，同一个输入的不同执行结果可能都是必要样本。" },
    ] },
  { id: "ch20-ai", title: "20.4 AI 加工与成本", scene: "llm-ch20-ai",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html",
    steps: [
      { title: "没有分类标签，让模型先提出候选", anchor: "保留合成身份",
        lead: "类别基于用户输入，不根据猜测办理结果分类。",
        points: [
          {"label":"提示约束","text":"申请、进度查询、被拒或其他，给出依据"},
          {"label":"结构输出","text":"JSON 包含 category 与 reason 两字段"},
          {"label":"预览校准","text":"近似表达错误时补类别解释和样例"},
          {"label":"列式使用","text":"需要筛选时把 category 提取为独立列"},
        ], takeaway: "候选标签先供筛选和人工复核，正式评分仍交可校准评估器。" },
      { title: "数据增强是补表达和边界，不伪装真实任务", anchor: "依赖决定顺序",
        lead: "合成样本先进入候选材料，确认后再用于评估。",
        points: [
          {"label":"保留事实","text":"固定业务事实，明确允许变化的部分"},
          {"label":"增加变体","text":"可生成先问进度再改退款的多轮要求"},
          {"label":"记录来源","text":"保留种子样本与合成身份，区别真实任务"},
        ], takeaway: "需要检索或工具分析才选 Agent 调用，不把所有加工都交模型。" },
      { title: "先筛选还是先分类，按依赖和成本排序", anchor: "接上日常窗口",
        lead: "不依赖模型的步骤先做，依赖模型的采样另排。",
        points: [
          {"label":"常规路径","text":"字段筛选和条数采样后再调用模型"},
          {"label":"依赖例外","text":"要按模型类别抽样，必须先分类再采样"},
          {"label":"加步依据","text":"每个模块应减少哪项人工或增加什么信息"},
        ], takeaway: "简单管线输出被持续消费，比堆满复杂模块更有价值。" },
    ] },
  { id: "ch20-daily", title: "20.5 日常质检与回归", scene: "llm-ch20-daily",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-20.html",
    steps: [
      { title: "历史补数与日常增量，要衔接处理时间窗", anchor: "接到评估变量",
        lead: "字段可用之后，再沿用规则创建周期任务。",
        points: [
          {"label":"先历史","text":"明确单次窗口产出 refund_review_samples"},
          {"label":"再周期","text":"按小时或天写入 refund_review_daily"},
          {"label":"查持续性","text":"检查运行历史，并抽查新增样本"},
          {"label":"跟随变化","text":"新增渠道和回复方式后更新提取规则"},
        ], takeaway: "历史与周期窗口明确衔接，定期抽查新增记录和字段，跟随业务变化修订规则。" },
      { title: "评估器需要的变量，逐一映射到已有字段", anchor: "新版本重新做",
        lead: "材料能支持评价问题，评分与证据才有依据。",
        points: [
          {"label":"变量映射","text":"问题、回答、过程分别接 input 等字段"},
          {"label":"读评估结果","text":"检查分数、理由与引用轨迹是否一致"},
          {"label":"逐题标准","text":"不同问法可补逐题 Rubric，再调整映射"},
        ], takeaway: "介绍功能与解释评估流程不一定适用同一评分细项。" },
      { title: "业务确认问题，开发定位同一次执行，再做新版本对比", anchor: "确认黄金样本",
        lead: "Pipeline 负责重复加工，修复效果由回归实验验证。",
        points: [
          {"label":"业务负责人","text":"确认质检用途、字段和问题场景"},
          {"label":"应用开发者","text":"维护真实来源与提取规则，沿 ID 定位"},
          {"label":"评估人员","text":"确认失败进入回归，比较新版本结果"},
          {"label":"交付标志","text":"一行能读懂，能回查，能启动有依据的评估"},
        ], takeaway: "先保证质检能读、开发能回查、评估有依据，再扩自动化与复杂处理。" },
    ] },
];

function Index({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="每天找“工具失败却说成功”的记录，还要手工导日志吗？" sub="用 Pipeline 保存整理规则，让业务能读、评估能用、开发能沿 ID 找回同一次执行" />
      <ArtifactWindow x={54} y={105} w={692} h={100} title="退款质检要保留的矛盾" hue="peach">
        <SlotTape
          x={78}
          y={152}
          cellH={36}
          cells={[
            { text: "工具：缺少退款原因", w: 320, hue: "peach" },
            { text: "答复：申请已提交", w: 320, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Card x={54} y={247} w={325} h={74} title="只存问答，怎么查办没办成？" sub="20.1 一行的粒度、过程与来源" hue="blue" onClick={() => select?.("ch20-shape")} />
      <Card x={421} y={247} w={325} h={74} title="预览正常，正式集合为何还是空？" sub="20.2 首批字段与正式运行" hue="yellow" onClick={() => select?.("ch20-first")} />
      <Card x={54} y={363} w={325} h={74} title="去完重，最想看的失败怎么消失了？" sub="20.3 抽样目的与重复定义" hue="sage" onClick={() => select?.("ch20-sampling")} />
      <Card x={421} y={363} w={325} h={74} title="模型给的标签，可以直接当评分吗？" sub="20.4 候选标注、合成与处理依赖" hue="lavender" onClick={() => select?.("ch20-ai")} />
      <Card x={180} y={455} w={440} h={26} title="20.5 把每天新增的样本接入评估与回归" hue="peach" onClick={() => select?.("ch20-daily")} />
    </>
  );
}
function Shape({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="同一批运行记录，换一种分析单位就会得到不同的行" sub="退款质检从一次任务一行开始；分析补充条件或并行协作时保留相应关联" />
        <ArtifactWindow x={54} y={113} w={692} h={284} title="一行的边界先写清楚，后续组装、采样与评分继承它" hue="paper">
          <SlotTape
            x={78}
            y={163}
            cellH={40}
            cells={[
              { text: "任务粒度", w: 160, hue: "blue" },
              { text: "用户输入 + 行动 / 反馈 + 最终答复", w: 480, hue: "blue" },
            ]}
          />
          <SlotTape
            x={78}
            y={249}
            cellH={40}
            cells={[
              { text: "多轮交互", w: 160, hue: "yellow" },
              { text: "首次提问 + 用户补充 + 后续行动", w: 480, hue: "yellow" },
            ]}
          />
          <SlotTape
            x={78}
            y={335}
            cellH={40}
            cells={[
              { text: "并行分支", w: 160, hue: "lavender" },
              { text: "Agent A 的路径 ｜ Agent B 的路径", w: 480, hue: "lavender" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={474}>按已确认身份组装，不凭文字相似或时间靠近把不同任务拼成一行</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="入口跟着用途选，检查工具和恢复就留下完整过程" sub="已有标准轨迹从样本提取开始；只有 Span 和调用日志时再配置投影与实例构建" />
        <ArtifactWindow x={54} y={113} w={325} h={201} title="轨迹数据入口" hue="blue">
          <Caption x={216} y={177}>
            input / output / atif_content
          </Caption>
          <SlotTape x={77} y={230} cellH={39} cells={[{ text: "已有可读的行为步骤", w: 278, hue: "sage" }]} />
        </ArtifactWindow>
        <ArtifactWindow x={421} y={113} w={325} h={201} title="Trace 数据入口" hue="yellow">
          <Caption x={583} y={177}>
            Span / 消息 / 业务字段
          </Caption>
          <SlotTape x={444} y={230} cellH={39} cells={[{ text: "投影字段，按身份组装", w: 278, hue: "yellow" }]} />
        </ArtifactWindow>
        <SlotTape
          x={78}
          y={377}
          cellH={40}
          cells={[
            { text: "核对 AgentSpace", w: 214, hue: "blue" },
            { text: "圈定目标应用", w: 214, hue: "yellow" },
            { text: "选择真实有数据时间窗", w: 214, hue: "sage" },
          ]}
        />
        <Caption y={474}>只需内容检查可提取问答；研究“失败后如何处理”则保留工具交换和后续步骤</Caption>
      </>
    );
  return (
    <>
      <Heading title="同一条样本，业务读正文，评估读过程，开发读身份" sub="模板把 atif_content 映射为 agent_trajectory；业务扩展字段从实际来源核对" />
      <ArtifactWindow x={54} y={112} w={692} h={308} title="refund_review_samples · 一条记录" hue="paper">
        <SlotTape
          x={78}
          y={158}
          cellH={37}
          cells={[
            { text: "input", w: 160, hue: "blue" },
            { text: "订单 1001 需要退款", w: 480, hue: "paper" },
          ]}
        />
        <SlotTape
          x={78}
          y={222}
          cellH={37}
          cells={[
            { text: "output", w: 160, hue: "yellow" },
            { text: "退款申请已经提交", w: 480, hue: "paper" },
          ]}
        />
        <SlotTape
          x={78}
          y={286}
          cellH={37}
          cells={[
            { text: "agent_trajectory", w: 160, hue: "sage" },
            { text: "调用参数 → 缺少原因 → 最终答复", w: 480, hue: "paper" },
          ]}
        />
        <SlotTape
          x={78}
          y={350}
          cellH={37}
          cells={[
            { text: "来源身份", w: 160, hue: "lavender" },
            { text: "trajectory_id / trace_id / session_id", w: 480, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>渠道、订单类型等另成列；不要把系统包装后的问题当成用户原话</Caption>
    </>
  );
}
function First({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={["草稿配置有了，拿真实样本验证取出的究竟是哪段文字", "只保留成功调用，会把想找的问题从数据里删掉", "正式处理窗口与预览窗口分开确认，完成后读回一行"][step]}
        sub="首批整理昨天的退款轨迹，输出 refund_review_samples；先确认普通、失败与中断记录"
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={114} title="业务要求 → Loopie 草稿 / 手动配置 → 输出预览" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "一次任务一行", w: 214, hue: "blue" },
                { text: "保留原问题与完整过程", w: 214, hue: "yellow" },
                { text: "没有最终答复也保留", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={293} w={692} h={128} title="预览当场修订：字段语义要与用途一致" hue="yellow">
            <SlotTape
              x={78}
              y={339}
              cellH={37}
              cells={[
                { text: "取到了系统包装提问", w: 320, hue: "peach" },
                { text: "改为真实业务入口提问", w: 320, hue: "sage" },
              ]}
            />
            <Caption y={404}>需要渠道列，就从真实来源加字段，再换一批样本预览</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={122} title="必须留下来的失败轨迹" hue="peach">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "refund.create 失败", w: 214, hue: "peach" },
                { text: "缺少退款原因", w: 214, hue: "yellow" },
                { text: "最终却说申请已提交", w: 214, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <DiagramZone x={54} y={296} w={325} h={125} title="错误过滤：工具状态必须成功" hue="peach">
            <VerdictBadge x={78} y={332} ok={false} text="整条矛盾样本消失" />
            <Caption x={216} y={399}>
              数据更干净，问题反而看不见
            </Caption>
          </DiagramZone>
          <DiagramZone x={421} y={296} w={325} h={125} title="按质检目的保留异常" hue="sage">
            <VerdictBadge x={445} y={332} ok text="过程与空答复保留" />
            <Caption x={583} y={399}>
              长过程在结构化列中展开
            </Caption>
          </DiagramZone>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={109} title="正式运行配置 · 明确时间与输出" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={36}
              cells={[
                { text: "单次执行：昨天", w: 214, hue: "blue" },
                { text: "refund_review_samples", w: 214, hue: "sage" },
                { text: "不是沿用预览默认时间", w: 214, hue: "yellow" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={287} w={692} h={134} title="运行历史 → Dataset 按已知 trace_id 读回" hue="sage">
            <SlotTape
              x={78}
              y={334}
              cellH={36}
              cells={[
                { text: "数据窗口 / 状态", w: 214, hue: "blue" },
                { text: "输出行数 / 耗时", w: 214, hue: "yellow" },
                { text: "输入 / 输出 / 过程对应", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={403}>空集合先查时段与应用；大面积字段空值先查提取位置</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>开发者维护字段来源，业务人员用真实预览确认“这张表是否已经能开工”</Caption>
    </>
  );
}
function Sampling({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading title="按 input 去重，可能恰好删除了那条失败执行" sub="重复定义先确定：完全相同文字、近似表达和相同语义，不等于相同结果与场景" />
        <ArtifactWindow x={54} y={112} w={692} h={94} title="两条记录的 input 相同：订单 1001 需要退款" hue="blue">
          <Caption y={175}>输入相同，关键业务状态和执行过程却不一样</Caption>
        </ArtifactWindow>
        <ArtifactWindow x={54} y={271} w={325} h={151} title="记录 A" hue="sage">
          <Caption x={216} y={331}>
            追问原因 → 补参数
          </Caption>
          <Caption x={216} y={371}>
            工具成功，答复与回执一致
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={421} y={271} w={325} h={151} title="记录 B" hue="peach">
          <Caption x={583} y={331}>
            缺少原因 → 工具失败
          </Caption>
          <Caption x={583} y={371}>
            最终却回复已经办理
          </Caption>
        </ArtifactWindow>
        <Caption y={474}>题库合并相似表达前，保留结果、权限、边界条件与恢复路径的必要差异</Caption>
      </>
    );
  return (
    <>
      <Heading
        title={step === 0 ? "一天最多认真看 100 条，先决定想用它回答什么问题" : "为了看见少见类改了比例，就不能再把样本当作线上分布"}
        sub={step === 0 ? "设人工复核预算 100 条；随机、按组与聚类代表分别服务不同用途" : "设样本池 1000 条：进度查询 900，其他场景 100；覆盖选样主动提高少见类比例"}
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={299} title="有限阅读量的三种安排" hue="paper">
            <SlotTape
              x={78}
              y={160}
              cellH={40}
              cells={[
                { text: "随机抽 100 条", w: 214, hue: "blue" },
                { text: "控制阅读总量", w: 428, hue: "paper" },
              ]}
            />
            <SlotTape
              x={78}
              y={246}
              cellH={40}
              cells={[
                { text: "按已有类别分组抽", w: 214, hue: "yellow" },
                { text: "各类别都有机会被读", w: 428, hue: "paper" },
              ]}
            />
            <SlotTape
              x={78}
              y={332}
              cellH={40}
              cells={[
                { text: "向量聚类再选代表", w: 214, hue: "lavender" },
                { text: "未知类别先找主题，再扩题库", w: 428, hue: "paper" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <BudgetBar
            x={80}
            y={161}
            w={640}
            h={46}
            title="样本池：1000 条"
            segments={[
              { label: "进度查询 900", ratio: 90, hue: "blue" },
              { label: "其他 100", ratio: 10, hue: "yellow" },
            ]}
          />
          <BudgetBar
            x={80}
            y={292}
            w={640}
            h={46}
            title="覆盖选样：100 条，按组各取 50"
            segments={[
              { label: "进度查询 50", ratio: 50, hue: "blue" },
              { label: "其他场景 50", ratio: 50, hue: "yellow" },
            ]}
          />
          <ArtifactWindow x={54} y={385} w={692} h={53} title="用途：发现少见问题 / 扩充回归题，而非直接估计线上总体失败率" hue="sage" />
        </>
      )}
      <Caption y={474}>样本粒度、关键字段和用途一起标明；抽样方式先服从要回答的问题</Caption>
    </>
  );
}
function Ai({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={["按用户真实意图补候选标签，不猜工具是否办成功", "固定事实再变化表达，合成材料保留自己的来源", "模型处理贵，能先缩小范围就先做，但别破坏依赖"][step]}
        sub="AI 加工补分类、摘要与提取；正式质量评分仍用可校准、可比较的评估器"
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={101} title="input：已经申请三天了，怎么还没到账？" hue="blue">
            <SlotTape x={78} y={158} cellH={33} cells={[{ text: "类别候选：申请 / 进度 / 被拒 / 其他", w: 642, hue: "yellow" }]} />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 221],
              [400, 269],
            ]}
            label="只根据 input 分类"
          />
          <ArtifactWindow x={54} y={290} w={692} h={131} title="scenario_label · JSON 候选输出" hue="sage">
            <Caption y={348}>{'{ "category": "查询进度", "reason": "询问到账时间" }'}</Caption>
            <Caption y={398}>按类别筛选时，再把 category 提取为独立列</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={112} w={325} h={272} title="真实种子" hue="blue">
            <Caption x={216} y={174}>
              用户直接申请退款
            </Caption>
            <SlotTape x={77} y={227} cellH={38} cells={[{ text: "订单 / 金额 / 业务条件固定", w: 278, hue: "blue" }]} />
            <Caption x={216} y={340}>
              保留真实任务身份
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={112} w={325} h={272} title="合成变体" hue="yellow">
            <Caption x={583} y={174}>
              先问进度，随后改为退款
            </Caption>
            <SlotTape x={444} y={227} cellH={38} cells={[{ text: "只变化允许的表达和轮次", w: 278, hue: "yellow" }]} />
            <Caption x={583} y={340}>
              保留种子关联与合成标识
            </Caption>
          </ArtifactWindow>
          <Caption y={427}>先进入候选材料，经人工确认再使用，不伪装成真实用户执行</Caption>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={113} title="采样不依赖模型类别" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "已有字段先过滤", w: 214, hue: "blue" },
                { text: "先采到 100 条", w: 214, hue: "yellow" },
                { text: "只给入选样本做 AI 加工", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={292} w={692} h={129} title="采样依赖模型类别" hue="yellow">
            <SlotTape
              x={78}
              y={338}
              cellH={39}
              cells={[
                { text: "已有字段先过滤", w: 214, hue: "blue" },
                { text: "先生成分类列", w: 214, hue: "lavender" },
                { text: "再按 category 分组抽样", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={405}>后一步需要的列不存在，就不能为了省成本把它提前</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>预览类别与理由，纠正相近表达；只有需要检索或工具分析时才引入 Agent 调用</Caption>
    </>
  );
}
function Daily({ step }: { step: number }) {
  return (
    <>
      <Heading title={["历史补数到哪里结束，周期增量就从哪里接上", "数据集三类字段，逐一接到评估器需要的变量", "业务看问题，开发查同次执行，实验比较新版本"][step]} sub="先交付可用的首批，再把确认过的字段、筛选与抽样规则用于日常生产" />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={281} title="处理窗口按时间衔接 · 单次与周期分开命名" hue="blue">
            <SlotTape
              x={78}
              y={163}
              cellH={42}
              cells={[
                { text: "昨天 00:00", w: 160, hue: "blue" },
                { text: "历史窗口 [昨天, 今天)", w: 320, hue: "blue" },
                { text: "今天 00:00", w: 160, hue: "yellow" },
              ]}
            />
            <Caption y={251}>历史输出：refund_review_samples</Caption>
            <SlotTape
              x={78}
              y={302}
              cellH={39}
              cells={[
                { text: "今天起 · 第 1 窗口", w: 214, hue: "sage" },
                { text: "第 2 窗口", w: 214, hue: "sage" },
                { text: "后续周期…", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={376}>日常输出：refund_review_daily，逐次查运行历史和新增样本</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={288} title="Dataset → 评估器输入变量" hue="paper">
            {[
              ["input", "用户目标变量"],
              ["output", "被评价的最终回答"],
              ["agent_trajectory", "工具与过程证据变量"],
            ].map(([a, b], i) => (
              <SlotTape
                key={a}
                x={78}
                y={164 + i * 80}
                cellH={40}
                cells={[
                  { text: a, w: 260, hue: "blue" },
                  { text: b, w: 382, hue: "sage" },
                ]}
              />
            ))}
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={113} title="同一个 trace_id 把使用者和开发者接起来" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "业务：确认工具失败假成功", w: 320, hue: "peach" },
                { text: "开发：查参数、返回和后续回复", w: 320, hue: "blue" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 234],
              [400, 279],
            ]}
            label="修改后重新执行同一批题"
          />
          <ArtifactWindow x={54} y={299} w={692} h={123} title="回归实验 → 新运行记录 → 相同加工规则" hue="sage">
            <SlotTape
              x={78}
              y={345}
              cellH={37}
              cells={[
                { text: "新输出与新轨迹", w: 214, hue: "blue" },
                { text: "同题标准比较", w: 214, hue: "yellow" },
                { text: "新增失败继续入候选", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>新渠道和新表达出现时更新规则；不同题目需要不同判据，就补逐题 Rubric</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch20-overview": [{ label: "退款质检管线问题入口", render: (_p, s) => <Index select={s} /> }],
  "llm-ch20-shape": [
    { label: "一行样本的分析粒度", render: () => <Shape step={0} /> },
    { label: "轨迹与日志入口", render: () => <Shape step={1} /> },
    { label: "业务正文过程身份字段", render: () => <Shape step={2} /> },
  ],
  "llm-ch20-first": [
    { label: "草稿与真实样本预览", render: () => <First step={0} /> },
    { label: "保留失败矛盾与中断", render: () => <First step={1} /> },
    { label: "正式窗口运行与读回", render: () => <First step={2} /> },
  ],
  "llm-ch20-sampling": [
    { label: "人力预算与三种选样", render: () => <Sampling step={0} /> },
    { label: "覆盖比例与统计目的", render: () => <Sampling step={1} /> },
    { label: "同问题成功失败的去重边界", render: () => <Sampling step={2} /> },
  ],
  "llm-ch20-ai": [
    { label: "候选分类 JSON 与理由", render: () => <Ai step={0} /> },
    { label: "固定事实与合成身份", render: () => <Ai step={1} /> },
    { label: "处理成本与字段依赖", render: () => <Ai step={2} /> },
  ],
  "llm-ch20-daily": [
    { label: "历史周期窗口衔接", render: () => <Daily step={0} /> },
    { label: "数据字段到评估变量", render: () => <Daily step={1} /> },
    { label: "业务开发实验反馈", render: () => <Daily step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch20">
        <style>{`.golden-ch20 path[marker-end]{filter:none}.golden-ch20 text[font-size="10.5"],.golden-ch20 text[font-size="10.8"],.golden-ch20 text[font-size="11"],.golden-ch20 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
