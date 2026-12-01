import type {Lesson} from '../../types';

import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,StepBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[
 source,
 guide,
];

export const lessons: Lesson[] = [
  { id: "ch19-guide", title: "本章导读", scene: "llm-ch19-guide", isOverview: true,
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/",
    steps: [
      { title: "用户说没解决，是模型不行，还是根本没拿到材料？", anchor: "认出已知任务",
        lead: "先用轨迹核对实际过程，再把问题落到可验证的改进对象。",
        points: [
          {"label":"看过程","text":"输入、行动、工具反馈与最终输出放到同一条证据链"},
          {"label":"分对象","text":"排除采集和环境问题，再看信息、控制与模型能力"},
          {"label":"变样本","text":"有依据的记录先入候选集，确认判据后再做实验"},
        ], takeaway: "轨迹帮助解释发生了什么，不会自动证明任务成功或根因。" },
    ] },
  { id: "ch19-first", title: "19.1 先核对一条真任务", scene: "llm-ch19-first",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html",
    steps: [
      { title: "从自己执行过的一条任务，核对数据确实到达", anchor: "定位空白列表",
        lead: "开关已开不等于新执行已经进入轨迹中心。",
        points: [
          {"label":"记现场","text":"执行时间、原问题和回答，能取得时保存追踪标识"},
          {"label":"接入","text":"选择 AgentSpace，按处理费用提示配置观测与清洗"},
          {"label":"读回","text":"发新任务后核对输入输出，工具调用和返回确实可见"},
        ], takeaway: "先有自己认识的基准记录，才知道列表展示是否可信。" },
      { title: "列表为空，先查空间、时间与采集，不反复发业务请求", anchor: "补齐三类记录",
        lead: "没有记录可能是采集问题，不能直接说 Agent 没执行。",
        points: [
          {"label":"前端条件","text":"核对空间、时间窗口和筛选条件"},
          {"label":"采集链","text":"核对清洗采集状态，再看观测新请求是否上报"},
          {"label":"定位方法","text":"一次只改变一项条件，保留可复核的时间与标识"},
        ], takeaway: "反复重发有副作用的任务，既不能定位采集，还可能重复执行。" },
      { title: "正常、失败、多轮各核对一次，确认分析入口可用", anchor: "选择检索入口",
        lead: "第一条看对后，还要确认失败反馈和用户补充不会被丢掉。",
        points: [
          {"label":"正常记录","text":"问题原话与最终回答对应，工具入参结果可展开"},
          {"label":"失败记录","text":"错误与失败后的处理步骤保留，区别缺失返回"},
          {"label":"多轮记录","text":"补充的信息能在相关记录中找到，并有可靠关联"},
        ], takeaway: "记录完整度需要验证，不能只凭一个总步骤数判断。" },
    ] },
  { id: "ch19-search", title: "19.2 检索与样本分组", scene: "llm-ch19-search",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html",
    steps: [
      { title: "有标识先精确找，没有再逐步加筛选", anchor: "搜索相近意图",
        lead: "按问题选择范围，比同时堆满条件更容易定位。",
        points: [
          {"label":"单次执行","text":"已知追踪标识优先精确定位，投诉配合发生时间"},
          {"label":"连续交互","text":"会话标识查用户补充，应用工具时间查特定能力"},
          {"label":"为空","text":"撤回最近增加条件，而非同时改所有设置"},
        ], takeaway: "输入框查用户需求，输出框查回答，按调查目标选择。" },
      { title: "关键字找原话，语义搜索找相似意图", anchor: "分开验收标准",
        lead: "相似度只产生候选，不能当作回答质量分。",
        points: [
          {"label":"关键字","text":"原话、产品名称与特定错误表述更容易精确定位"},
          {"label":"语义","text":"不同措辞的操作指导意图可成为同一调查候选"},
          {"label":"确认","text":"先读代表记录，再判断是否同场景同难度同错误"},
        ], takeaway: "保留默认设置看结果，再依据真实匹配调整，不用分数替代阅读。" },
      { title: "问概念和要操作步骤，不能用同一完整性标准", anchor: "展开关键步骤",
        lead: "先分用户真正要什么，再比较答案是否充分。",
        points: [
          {"label":"概念理解","text":"简短定性可能已经满足需求"},
          {"label":"操作指导","text":"需要可执行步骤，泛泛介绍即使流畅也可能无用"},
          {"label":"分组","text":"分别保留样本和期望行为，避免混合评分误判"},
        ], takeaway: "同一评估关键词，不代表同一业务意图和验收标准。" },
    ] },
  { id: "ch19-read", title: "19.3 关键步骤", scene: "llm-ch19-read",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html",
    steps: [
      { title: "先看目标与答案，再展开真正影响结论的步骤", anchor: "记录相邻事实",
        lead: "从结果回到关键行动，比逐字翻全部记录更有方向。",
        points: [
          {"label":"概览","text":"用户最终要求、输出、步骤工具、耗时和用量"},
          {"label":"定位","text":"搜索工具名、内容或错误，展开入参和执行结果"},
          {"label":"委派","text":"沿关联子轨迹核对交出去的目标和收到的返回"},
        ], takeaway: "并行显示不证明先后依赖，子 Agent 结束也不证明主目标达成。" },
      { title: "把结论写成相邻事实，而不是一句质量不好", anchor: "分清三类对象",
        lead: "用户要求、检索内容与最终回答的差异，才能指向修改位置。",
        points: [
          {"label":"需求","text":"用户明确要求完整的操作流程"},
          {"label":"过程","text":"检索词针对流程，工具已返回完整步骤"},
          {"label":"结果","text":"最终答案只讲概念，说明材料没有被正确使用"},
        ], takeaway: "材料根本没有、检索没有找到、找到却未使用，是不同改进对象。" },
      { title: "Trace、Session 和 Trajectory 组织范围不同", anchor: "检查失败回复",
        lead: "记录边界不自动等于业务任务边界。",
        points: [
          {"label":"Trace","text":"追踪关联的一组调用，范围受实际采集限制"},
          {"label":"Session","text":"连续交互可含多条追踪，也可能包含多个任务"},
          {"label":"Trajectory","text":"整理行为步骤工具与指标，仍要核对覆盖了哪些任务部分"},
        ], takeaway: "ATIF 统一交换材料；可靠任务关联不能靠时间接近或措辞相似猜测。" },
    ] },
  { id: "ch19-diagnose", title: "19.4 归因到可执行改进", scene: "llm-ch19-diagnose",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html",
    steps: [
      { title: "工具说缺退款原因，Agent 为什么却说已提交？", anchor: "看反馈后动作",
        lead: "沿入参、失败反馈与后续动作，区分工具契约和编排错误。",
        points: [
          {"label":"工具入参","text":"确认哪个字段未传，用户是否已提供必要内容"},
          {"label":"失败反馈","text":"确认工具明确表达失败，Agent 实际收到什么"},
          {"label":"后续处理","text":"追问补参或修正调用，不能把错误回报写成成功"},
        ], takeaway: "实际退款申请是否产生，还要核对业务系统，不能只看轨迹输出。" },
      { title: "失败后修参成功，与原样重试三次不是同一种行为", anchor: "定位额外工作",
        lead: "保留真实重试过程，才能判断是否具备恢复能力。",
        points: [
          {"label":"有效恢复","text":"利用错误补齐参数，再次调用并核对结果"},
          {"label":"无效循环","text":"输入和错误未变却反复重试，需要停止或转人工"},
          {"label":"数据完整","text":"清洗压掉重复历史，不应抹去真实重复调用"},
        ], takeaway: "两条轨迹都有失败步骤，调优建议仍可能完全不同。" },
      { title: "高 Token 先找多出来的工作，不能先删必要验证", anchor: "分开完成信号",
        lead: "在相近任务间比较步骤、返回和结果，再提出节省候选。",
        points: [
          {"label":"分组比较","text":"同应用同意图，按耗时用量找偏高记录"},
          {"label":"重复价值","text":"后一次检索是否带来新信息，工具返回是否过量"},
          {"label":"实验","text":"复用结果、截短无关返回或限重试后，验证答案仍完整"},
        ], takeaway: "Token 不是金额；模型费率、质量、时延与返工都要一起看。" },
      { title: "回答完成、工具接收、执行结束与业务目标达成分别确认", anchor: "读回目标样本",
        lead: "质检需要产物或业务状态，材料不足先记待确认。",
        points: [
          {"label":"内容任务","text":"检查关键能力覆盖或操作流程是否真正可用"},
          {"label":"行动任务","text":"生成文件看最终制品，提交变更核对实际系统状态"},
          {"label":"数据问题","text":"缺失记录先补采集，不直接归为 Agent 的错误样本"},
        ], takeaway: "补知识、修工具、改策略或先补数据，下一步必须具体且可验证。" },
    ] },
  { id: "ch19-dataset", title: "19.5 留样与管线加工", scene: "llm-ch19-dataset",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-19.html",
    steps: [
      { title: "加入数据集后读回字段，别把答案和完整轨迹接反", anchor: "确认业务判据",
        lead: "详情单条加入或列表批量加入，都要核对实际入库内容。",
        points: [
          {"label":"最小字段","text":"用户输入、最终输出、轨迹内容，按需增加来源和消耗"},
          {"label":"映射","text":"写已有数据集时保持字段语义，长轨迹保留必要判断材料"},
          {"label":"读回","text":"题目、回答、过程在同一条目标记录中对应"},
        ], takeaway: "任务已创建只是后台受理，必须追踪运行并检查实际样本。" },
      { title: "轨迹先是候选样本，业务确认后才进入黄金集", anchor: "建立加工规则",
        lead: "确认问题、补期望行为，也保留正常例防止修一处坏一片。",
        points: [
          {"label":"明确问题","text":"按功能覆盖、操作指导等业务场景分别确认"},
          {"label":"期望行为","text":"保留证据和判据，说明正确动作或答案应该是什么"},
          {"label":"防退化","text":"失败例和正常例一起用于后续评估对比"},
        ], takeaway: "历史轨迹记录实际行为；重新实验还需要题目、入口、环境和评分标准。" },
      { title: "单条复盘发现规则，Pipeline 把规则重复应用到同类数据", anchor: "进入样本管线",
        lead: "带着明确业务目标和真实预览样本，建立可复用加工流程。", animated: true,
        points: [
          {"label":"范围","text":"确定应用、时间、意图条件与目标候选数据集"},
          {"label":"加工","text":"提取问题、检索内容、答案、工具状态与来源，去重分流"},
          {"label":"确认","text":"先预览代表样本，再提交后台任务并读回目标数据"},
        ], takeaway: "没有评估所需的过程材料，自动导入再多记录也无法判断问题。" },
    ] },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="用户说没解决，先查没材料、没检索到，还是没用上？" sub="沿真实输入、行动、返回与回答建立证据，再决定下一步改哪层" />
      <ArtifactWindow x={54} y={105} w={692} h={89} title="一条值得复盘的相邻事实" hue="peach">
        <SlotTape
          x={78}
          y={151}
          cellH={31}
          cells={[
            { text: "用户要操作步骤", w: 214, hue: "blue" },
            { text: "检索返回完整流程", w: 214, hue: "sage" },
            { text: "答复仍只讲概念", w: 214, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card x={54} y={235} w={325} h={72} title="刚执行的任务，列表里为何没有？" sub="19.1 核对已知执行与采集" hue="blue" onClick={() => select?.("ch19-first")} />
      <Card x={421} y={235} w={325} h={72} title="搜索相似，就代表犯了同一种错？" sub="19.2 找候选，再分业务意图" hue="yellow" onClick={() => select?.("ch19-search")} />
      <Card x={54} y={348} w={325} h={72} title="几十步执行，哪几步能支撑结论？" sub="19.3 目标、返回与身份边界" hue="sage" onClick={() => select?.("ch19-read")} />
      <Card x={421} y={348} w={325} h={72} title="失败与高消耗，下一步到底改哪里？" sub="19.4 恢复、额外工作与交付" hue="lavender" onClick={() => select?.("ch19-diagnose")} />
      <Card x={180} y={443} w={440} h={32} title="19.5 把这次复盘变成可重复使用的样本" hue="peach" onClick={() => select?.("ch19-dataset")} />
    </>
  );
}
function First({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={["先认出自己的那次执行，再信任轨迹列表", "列表没数据，沿条件和采集路径逐项定位", "正常、失败和多轮各看一次，才知道保留了什么"][step]}
        sub="客服问题：如何做评估？记录发生时间、用户原话与回答，有 TraceID / SessionID 就一起保留"
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={112} w={325} h={275} title="自己刚执行的任务" hue="blue">
            <Caption x={216} y={173}>
              问题：如何做评估？
            </Caption>
            <Caption x={216} y={222}>
              回答：先准备数据…
            </Caption>
            <Caption x={216} y={271}>
              调用过知识检索
            </Caption>
            <SlotTape x={77} y={322} cellH={35} cells={[{ text: "时间与标识留存", w: 278, hue: "yellow" }]} />
          </ArtifactWindow>
          <ArtifactWindow x={421} y={112} w={325} h={275} title="轨迹详情读回" hue="sage">
            <Caption x={583} y={173}>
              输入原话是否对应？
            </Caption>
            <Caption x={583} y={222}>
              最终回答是否对应？
            </Caption>
            <Caption x={583} y={271}>
              检索入参与返回能展开？
            </Caption>
            <SlotTape x={444} y={322} cellH={35} cells={[{ text: "发新请求，核对实际到达", w: 278, hue: "sage" }]} />
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={112} title="先查列表条件 · 一次只撤回最近加入的一项" hue="yellow">
            <SlotTape
              x={78}
              y={159}
              cellH={39}
              cells={[
                { text: "AgentSpace 是否对应", w: 214, hue: "blue" },
                { text: "时间是否覆盖本轮", w: 214, hue: "yellow" },
                { text: "应用 / 条件是否太窄", w: 214, hue: "lavender" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 232],
              [400, 279],
            ]}
            label="条件正确，继续查采集"
          />
          <ArtifactWindow x={54} y={299} w={692} h={121} title="沿数据路径检查，不重复触发有副作用的业务" hue="paper">
            <SlotTape
              x={78}
              y={345}
              cellH={37}
              cells={[
                { text: "新请求是否已上报", w: 214, hue: "blue" },
                { text: "采集 / 清洗是否生效", w: 214, hue: "yellow" },
                { text: "身份与记录是否关联", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={298} title="三条验收记录：同一行里有目标、过程和结尾" hue="paper">
            <SlotTape
              x={78}
              y={161}
              cellH={39}
              cells={[
                { text: "正常：提问", w: 214, hue: "blue" },
                { text: "调用与返回", w: 214, hue: "sage" },
                { text: "最终答复", w: 214, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={247}
              cellH={39}
              cells={[
                { text: "失败：工具报错", w: 214, hue: "peach" },
                { text: "错误反馈保留", w: 214, hue: "yellow" },
                { text: "后续怎样处理", w: 214, hue: "blue" },
              ]}
            />
            <SlotTape
              x={78}
              y={333}
              cellH={39}
              cells={[
                { text: "多轮：用户补充", w: 214, hue: "blue" },
                { text: "相关记录可找回", w: 214, hue: "yellow" },
                { text: "后续是否用上补充", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>先确认采集与记录对应，再分析 Agent 的执行；总步骤数不能替代内容检查</Caption>
    </>
  );
}
function Search({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={["有身份先精确找，没有身份再逐步加条件", "字面匹配找原话，语义匹配找不同说法的同一意图", "“评估是什么”与“怎样建任务”，合格答案并不一样"][step]}
        sub="输入侧查用户需求，输出侧查 Agent 回答；候选需要阅读确认，不能按搜索分数定质量"
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={278} title="按调查目标选一个最有辨识度的入口" hue="blue">
            <SlotTape
              x={78}
              y={164}
              cellH={40}
              cells={[
                { text: "某一次执行", w: 214, hue: "blue" },
                { text: "TraceID + 时间", w: 428, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={247}
              cellH={40}
              cells={[
                { text: "用户多轮补充", w: 214, hue: "yellow" },
                { text: "SessionID + 相关问答", w: 428, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={330}
              cellH={40}
              cells={[
                { text: "某工具耗时异常", w: 214, hue: "lavender" },
                { text: "应用 + 工具名 + 时间窗", w: 428, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={325} h={274} title="关键词 · 已知原话" hue="blue">
            <Caption x={216} y={176}>
              搜索：如何做评估
            </Caption>
            <SlotTape x={77} y={227} cellH={39} cells={[{ text: "如何做评估？", w: 278, hue: "sage" }]} />
            <Caption x={216} y={339}>
              产品名和确定错误码也适合
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={113} w={325} h={274} title="语义 · 已知调查意图" hue="lavender">
            <Caption x={583} y={176}>
              搜索：需要具体操作流程
            </Caption>
            <SlotTape x={444} y={227} cellH={39} cells={[{ text: "怎么给回答评分？", w: 278, hue: "sage" }]} />
            <SlotTape x={444} y={315} cellH={39} cells={[{ text: "怎样创建评测任务？", w: 278, hue: "sage" }]} />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={325} h={281} title="概念理解" hue="blue">
            <Caption x={216} y={175}>
              用户：评估有什么用途？
            </Caption>
            <SlotTape x={77} y={225} cellH={38} cells={[{ text: "定义准确 / 核心覆盖", w: 278, hue: "sage" }]} />
            <Caption x={216} y={339}>
              简洁说明可以满足需求
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={113} w={325} h={281} title="操作指导" hue="yellow">
            <Caption x={583} y={175}>
              用户：怎样创建评估任务？
            </Caption>
            <SlotTape x={444} y={225} cellH={38} cells={[{ text: "步骤 / 前置条件 / 结果查看", w: 278, hue: "sage" }]} />
            <Caption x={583} y={339}>
              只有概念介绍仍然不够
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>先读代表记录，分开场景、难度与期望行为，再建立各自的评分标准</Caption>
    </>
  );
}
function Read({ step }: { step: number }) {
  if (step === 1) return <>
    <Heading title="用户要什么、工具拿到什么、最终交了什么，按顺序对齐" sub="把三个相邻事实留下来，改进方向才有别人能够复核的证据" />
    <StepBadge x={52} y={153} num={1} />
    <ArtifactWindow x={80} y={112} w={666} h={85} title="用户目标" hue="blue">
      <Caption x={413} y={173}>怎样做评估？需要能照着完成的操作步骤</Caption>
    </ArtifactWindow>
    <Arrow points={[[413,204],[413,226]]} />
    <StepBadge x={52} y={275} num={2} />
    <ArtifactWindow x={80} y={234} w={666} h={85} title="检索结果确实包含完整流程" hue="sage">
      <SlotTape x={104} y={277} cellH={29} cells={[{text:'准备数据',w:154,hue:'sage'},{text:'选择裁判',w:154,hue:'sage'},{text:'配置映射',w:154,hue:'sage'},{text:'查看结果',w:154,hue:'sage'}]} />
    </ArtifactWindow>
    <Arrow points={[[413,326],[413,348]]} />
    <StepBadge x={52} y={397} num={3} />
    <ArtifactWindow x={80} y={356} w={666} h={85} title="最终输出却停留在概念介绍" hue="peach">
      <Caption x={413} y={417}>“评估用于衡量 Agent 质量”——没有把已取得的步骤交给用户</Caption>
    </ArtifactWindow>
    <Caption y={474}>材料已经到手，先验证回答组织与材料使用策略；不要误当成知识缺失</Caption>
  </>;

  if (step === 2)
    return (
      <>
        <Heading title="Trace、Session、Trajectory 是三种组织方式，不是三个成功等级" sub="同一会话可能有多个任务；异步、多轮和子 Agent 也可能跨多条 Trace" />
        <ArtifactWindow x={54} y={112} w={692} h={118} title="Session S · 连续交互记录" hue="yellow">
          <SlotTape
            x={78}
            y={159}
            cellH={39}
            cells={[
              { text: "Trace A · 首次提问", w: 214, hue: "blue" },
              { text: "Trace B · 补充条件", w: 214, hue: "blue" },
              { text: "Trace C · 另一任务", w: 214, hue: "lavender" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={54} y={294} w={692} h={129} title="Trajectory · 按可靠关联整理行为，ATIF 统一可交换结构" hue="sage">
          <SlotTape
            x={78}
            y={343}
            cellH={38}
            cells={[
              { text: "消息 / 步骤", w: 160, hue: "blue" },
              { text: "工具与观察", w: 160, hue: "yellow" },
              { text: "运行指标", w: 160, hue: "lavender" },
              { text: "来源与关联", w: 160, hue: "sage" },
            ]}
          />
          <Caption y={407}>减少反复携带的历史，不抹去真正发生的重试、错误或缺失返回</Caption>
        </ArtifactWindow>
        <Caption y={474}>身份和采集决定覆盖范围；时间接近、文字相似都不能证明属于同一任务</Caption>
      </>
    );
  return (
    <>
      <Heading title={step === 0 ? "先读目标与结尾，再沿关键工具展开中间证据" : "把“回答不好”落到三条别人可以逐项核对的事实"} sub="产品客服案例：用户明确要操作流程，检索返回已有步骤，最终回答却只解释概念" />
      <ArtifactWindow x={54} y={112} w={692} h={87} title="输入 / 输出概览" hue="blue">
        <SlotTape
          x={78}
          y={155}
          cellH={31}
          cells={[
            { text: "输入：怎样做评估？", w: 320, hue: "blue" },
            { text: "输出：评估用于衡量质量…", w: 320, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={257} w={692} h={166} title={step === 0 ? "展开：知识检索的入参与执行结果" : "相邻事实：已有材料没有进入最终回答"} hue={step === 0 ? "yellow" : "sage"}>
        <SlotTape
          x={78}
          y={306}
          cellH={37}
          cells={[
            { text: "query：评估操作步骤", w: 320, hue: "blue" },
            { text: "返回：数据、裁判、映射、结果", w: 320, hue: "sage" },
          ]}
        />
        <Caption y={392}>{step === 0 ? "搜索步骤中的工具名、关键内容与错误，展开实际参数和返回" : "材料已存在且已返回：先提出回答组织与材料使用策略的候选改进"}</Caption>
      </ArtifactWindow>
      <Caption y={474}>{step === 0 ? "多 Agent 要核对委派目标与主任务收到的结果，不只看子任务结束" : "知识里缺流程就补知识；检索偏题就修检索；按相邻事实选择下一步验证"}</Caption>
    </>
  );
}
function Diagnose({ step }: { step: number }) {
  if (step === 3)
    return (
      <>
        <Heading title="四层完成信号，对应四份不同的核验材料" sub="回答、受理、执行与业务目标分别查，缺材料时先记待确认并补数据" />
        <ArtifactWindow x={54} y={113} w={692} h={305} title="例如生成文件、提交表单或修改配置" hue="paper">
          {[
            ["Agent 输出", "答复文本：已经完成", "peach"],
            ["工具受理", "request_id / 已接收", "yellow"],
            ["执行结束", "运行状态 / 错误明细", "blue"],
            ["业务验收", "实际文件、表单或配置符合要求", "sage"],
          ].map(([a, b, h], i) => (
            <SlotTape
              key={a}
              x={78}
              y={160 + i * 62}
              cellH={36}
              cells={[
                { text: a, w: 160, hue: h as "blue" },
                { text: b, w: 480, hue: "paper" },
              ]}
            />
          ))}
        </ArtifactWindow>
        <Caption y={474}>拿最终产物和目标逐项比对；任务结束标记不替用户完成验收</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="高 Token 先找多出来的工作，再判断能不能删" sub="先筛同应用、同意图的相近任务；反复检索有时提供新证据，有时只是绕圈" />
        <ArtifactWindow x={54} y={113} w={692} h={136} title="展开重复检索 · 对照每次输入和结果" hue="blue">
          <SlotTape
            x={78}
            y={160}
            cellH={36}
            cells={[
              { text: "查询 1：评估操作", w: 320, hue: "blue" },
              { text: "返回 A：已有完整流程", w: 320, hue: "sage" },
            ]}
          />
          <SlotTape
            x={78}
            y={213}
            cellH={27}
            cells={[
              { text: "查询 2：同样关键词", w: 320, hue: "yellow" },
              { text: "返回仍是 A，无新增信息", w: 320, hue: "peach" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={54} y={309} w={325} h={114} title="有新增材料" hue="sage">
          <Caption x={216} y={370}>
            必要探索、测试和状态核对
          </Caption>
          <Caption x={216} y={407}>
            保留并检查最终质量
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={421} y={309} w={325} h={114} title="没有新增材料" hue="yellow">
          <Caption x={583} y={370}>
            试验复用、限重试或缩返回
          </Caption>
          <Caption x={583} y={407}>
            新方案重做同题验完整性
          </Caption>
        </ArtifactWindow>
        <Caption y={474}>费用还受模型和计费方式影响；不要把少 Token 直接当作更好的任务执行</Caption>
      </>
    );
  return (
    <>
      <Heading title={step === 0 ? "工具已说缺少原因，最终答复却宣称退款提交成功" : "相同错误之后，参数有没有改变，决定这是恢复还是绕圈"} sub="用户已给订单号；失败反馈必须保留，才能核对 Agent 下一步是否用了它" />
      <ArtifactWindow x={54} y={112} w={692} h={125} title="refund.create · 同一笔请求的工具交换" hue="peach">
        <SlotTape
          x={78}
          y={158}
          cellH={39}
          cells={[
            { text: "参数：order_id = 1001", w: 320, hue: "blue" },
            { text: "返回：缺少退款原因", w: 320, hue: "peach" },
          ]}
        />
        <Caption y={220}>reason 字段尚未提供，是否真正创建申请还要查业务状态</Caption>
      </ArtifactWindow>
      {step === 0 ? (
        <ArtifactWindow x={54} y={301} w={692} h={122} title="读取后续回答与动作" hue="yellow">
          <SlotTape
            x={78}
            y={349}
            cellH={37}
            cells={[
              { text: "没有追问或修参", w: 320, hue: "peach" },
              { text: "却回复“申请已提交”", w: 320, hue: "peach" },
            ]}
          />
        </ArtifactWindow>
      ) : (
        <>
          <ArtifactWindow x={54} y={301} w={325} h={122} title="有效恢复" hue="sage">
            <Caption x={216} y={360}>
              追问原因 → 补参 → 再调用
            </Caption>
            <Caption x={216} y={402}>
              成功后核对实际申请
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={301} w={325} h={122} title="无效循环" hue="peach">
            <Caption x={583} y={360}>
              原参数 → 同错误 → 原参数
            </Caption>
            <Caption x={583} y={402}>
              检查重试上限与停止条件
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>失败表达含混时也要修工具协议；不要把所有错误都归为模型能力不足</Caption>
    </>
  );
}
function Dataset({ step, paused }: { step: number; paused: boolean }) {
  return (
    <>
      <Heading
        title={["加入数据集后，用来源 ID 找回那一行逐项核对", "真实轨迹先作候选，期望行为要由业务确认", "把复盘得到的规则交给管线，持续产出可用样本"][step]}
        sub="单条加入与批量后台导入都保留输入、输出、过程和来源，避免下一次又去翻零散日志"
      />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={277} title="来源字段 → 同一条目标记录" hue="blue">
            {[
              ["用户原话", "input / 题目"],
              ["最终答复", "output / 回答"],
              ["完整过程与身份", "trajectory / metadata"],
            ].map(([a, b], i) => (
              <g key={a}>
                <SlotTape
                  x={78}
                  y={163 + i * 78}
                  cellH={38}
                  cells={[
                    { text: a, w: 260, hue: "blue" },
                    { text: b, w: 382, hue: "sage" },
                  ]}
                />
              </g>
            ))}
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={132} title="把失败说清楚，别人才能据此评分和重跑" hue="yellow">
            <SlotTape
              x={78}
              y={162}
              cellH={39}
              cells={[
                { text: "观察事实：操作步骤遗漏", w: 320, hue: "peach" },
                { text: "期望：包含四项操作与前提", w: 320, hue: "sage" },
              ]}
            />
            <Caption y={227}>业务确认问题成立，保留对应检索返回和最终回答</Caption>
          </ArtifactWindow>
          <ArtifactWindow x={54} y={309} w={692} h={114} title="候选集同时保留失败例与正常例" hue="sage">
            <SlotTape
              x={78}
              y={356}
              cellH={37}
              cells={[
                { text: "失败例：防止旧缺陷复发", w: 320, hue: "peach" },
                { text: "正常例：防止修后能力回退", w: 320, hue: "blue" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={109} title="明确一次加工任务的范围" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={38}
              cells={[
                { text: "应用与时间窗", w: 214, hue: "blue" },
                { text: "操作类问题", w: 214, hue: "yellow" },
                { text: "目标候选数据集", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 229],
              [400, 274],
            ]}
            label="提取 / 去重 / 分流 / 补字段"
            animated
            paused={paused}
          />
          <ArtifactWindow x={54} y={294} w={692} h={129} title="预览真实样本 → 后台执行 → 读回样本 → 评估与实验" hue="sage">
            <SlotTape
              x={78}
              y={342}
              cellH={38}
              cells={[
                { text: "问题 / 检索结果", w: 214, hue: "blue" },
                { text: "答案 / 工具状态", w: 214, hue: "yellow" },
                { text: "来源 ID / 业务判据", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={407}>使用者反馈缺了什么，再修加工规则，不必每天手工复制</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>长轨迹检查必要材料没被截断；重跑还需要题目、运行入口、环境和评分标准</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch19-guide": [{ label: "从用户投诉到证据入口", render: (_p, s) => <Guide select={s} /> }],
  "llm-ch19-first": [
    { label: "核对熟悉的真实任务", render: () => <First step={0} /> },
    { label: "空列表沿采集路径定位", render: () => <First step={1} /> },
    { label: "正常失败多轮三类记录", render: () => <First step={2} /> },
  ],
  "llm-ch19-search": [
    { label: "按身份和目标选择检索", render: () => <Search step={0} /> },
    { label: "关键词与语义候选", render: () => <Search step={1} /> },
    { label: "概念与操作意图区分", render: () => <Search step={2} /> },
  ],
  "llm-ch19-read": [
    { label: "概览到工具入参结果", render: () => <Read step={0} /> },
    { label: "相邻事实支撑修复方向", render: () => <Read step={1} /> },
    { label: "会话调用与轨迹结构", render: () => <Read step={2} /> },
  ],
  "llm-ch19-diagnose": [
    { label: "工具错误与假成功答复", render: () => <Diagnose step={0} /> },
    { label: "反馈恢复与原样重试", render: () => <Diagnose step={1} /> },
    { label: "重复检索的信息增量", render: () => <Diagnose step={2} /> },
    { label: "四层完成核验材料", render: () => <Diagnose step={3} /> },
  ],
  "llm-ch19-dataset": [
    { label: "来源字段与目标样本读回", render: () => <Dataset step={0} paused /> },
    { label: "候选与业务期望确认", render: () => <Dataset step={1} paused /> },
    { label: "可复用加工规则", render: (p) => <Dataset step={2} paused={p} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch19">
        <style>{`.golden-ch19 path[marker-end]{filter:none}.golden-ch19 text[font-size="10.5"],.golden-ch19 text[font-size="10.8"],.golden-ch19 text[font-size="11"],.golden-ch19 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
