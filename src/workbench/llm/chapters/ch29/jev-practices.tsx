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
  type IllustrationPages
} from "../../shared";
export const sourceUrls: string[] = [
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute-local-d3.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/decision-model-evals.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/agenticops-decision-models.html",
];
export const lessons:Lesson[] = [
  {id:"ch29-jev-hiroute",title:"HiRoute 阶段路由",scene:"llm-ch29-jev-hiroute",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute.html",steps:[
    {title:"当前做什么、有多难、上阶段怎样，分成独立问题",anchor:"原目标证据核对",
     lead:"分类找分支，程度选能力，历史评价触发接力。",
     points:[
      {label:"当前",text:"Choice 区分类别，类内 Score 评估需要多强能力"},
      {label:"历史",text:"独立评上阶段目标与产出，新增要求不倒扣旧分"},
      {label:"采用",text:"一次请求多题，返回后由 HiRoute 按阈值选择模型组"},
     ],takeaway:"同轮工具续接通常沿用模型以保缓存，新消息等决策点再判断。"},
    {title:"“没做好”和“看不清”，不能都拿来触发低分保护",anchor:"扩展协议采用",
     lead:"评分要绑定完整的目标阶段与当时标准，证据不足时弃用评分。",
     points:[
      {label:"定位",text:"stage、branch、turn 和原目标标明评哪段工作"},
      {label:"证据",text:"目标记录完整与整体历史有缺口分别记录"},
      {label:"接力",text:"有效低分且问题仍相关时，简单工作也可升级主力"},
     ],takeaway:"completed 只表示一轮结束，粗粒度工具状态不等于测试或任务验收。"},
    {title:"节约成本与无人执行演示，要分别保留任务和对照范围",anchor:"本地决策边界",
     lead:"公开实验支持具体路由组合，不承诺任意任务同样收益。",
     points:[
      {label:"实操",text:"先测连接，再发布绑定决策版本的计划，观察实际模型"},
      {label:"扩展",text:"自定义服务转换决策格式，阈值选组仍归 HiRoute"},
      {label:"验证",text:"对照质量成本耗时，计入决策调用重试与最终执行"},
     ],takeaway:"版本发布后读回实际模型、选择原因、产物验收与全成本。"},
   ]},
  {id:"ch29-jev-local",title:"本地云端接力",scene:"llm-ch29-jev-local",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute-local-d3.html",steps:[
    {title:"路由也留在内网，避免为问“要不要上云”先把内容上云",anchor:"低分保护接手",
     lead:"本地决策与工作模型分开部署，困难轮次才调云端主力。",
     points:[
      {label:"拓扑",text:"HiRoute 调用本地 d3，常规 Qwen 本地，主力在云端"},
      {label:"边界",text:"一旦升级，发送的历史可包含此前本地内容"},
      {label:"成本",text:"决策模型常驻显存与工作模型分别占资源，不是免费判断"},
     ],takeaway:"升级前核对完整请求的数据范围；内网决策不会替历史建立出网隔离。"},
    {title:"门禁失败看起来简单，历史低分仍可以触发升级",anchor:"十一轮门禁验收",
     lead:"小规模脚本演示跑通逐轮接力，不等同无人值守系统评测。",
     points:[
      {label:"触发",text:"简单概率与上阶段胜任分独立，低分保护优先补不足"},
      {label:"证据范围",text:"十一轮演示由人工逐条消息推进，最终测试和诊断门禁通过"},
      {label:"缺口",text:"部分升级缺记录原因，d3-mini 只测接口未测会话路由"},
     ],takeaway:"只有历史目标可核且问题仍相关，才让低分保护影响下一轮。"},
    {title:"十一轮接力之后，用测试和诊断两道门禁验收",anchor:"分数阈值拆开",
     lead:"路由能降回本地，完成仍以实际验收结果为准。",
     points:[
      {label:"逐轮接力",text:"人工推进 11 轮，7 轮内网、4 轮云端"},
      {label:"完成条件",text:"14 项测试通过，诊断 healthy 等五项为真"},
      {label:"记录缺口",text:"第 4、10 轮缺明确原因，mini 只过端点连接检查"},
     ],takeaway:"新增模型与计划版本后，重跑同任务的路由与验收，不只测连接。"},
   ]},
  {id:"ch29-jev-evals",title:"阈值与概率校准",scene:"llm-ch29-jev-evals",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/decision-model-evals.html",steps:[
    {title:"默认 0.5 阈值，不代表业务误报漏报的最优平衡",anchor:"五折阈值验证",
     lead:"先定查准率和召回率底线，再用独立折验证工作点。",
     points:[
      {label:"业务",text:"查准率控误报，召回率控漏报，权重随风险选择"},
      {label:"交叉验证",text:"训练折选阈值，未参与选择的验证折报告结果"},
      {label:"不达标",text:"整条曲线达不到双门槛就报告无解，不偷偷放宽"},
     ],takeaway:"P/R 都达到某百分比，不等于把单题概率阈值设为该百分比。"},
    {title:"五折选择阈值，验证折不能再参与调参",anchor:"排序概率分开",
     lead:"先守查准召回底线，再在未见样本上报告得失。",
     points:[
      {label:"相同分折",text:"所有模型使用同一划分与已保存分数"},
      {label:"训练选择",text:"仅在满足双门槛的阈值中优化目标"},
      {label:"验证报告",text:"报告 P、R、F1、无解折与验证未达标折"},
     ],takeaway:"无阈值达标就停止采用，不能偷偷降低业务底线。"},
    {title:"概率数字准，与把坏样本排在前面，是不同能力",anchor:"训练校准目标",
     lead:"单调校准改读数，不改善样本顺序或整条 PR 曲线。",
     points:[
      {label:"排序",text:"看 PR 与业务工作点，区分好坏能否拉开"},
      {label:"校准",text:"分桶对照真实频率，交叉验证校准后看 Brier 是否改善"},
      {label:"训练",text:"正常评分规则有理想条件，有限容量和数据漂移仍需验证"},
     ],takeaway:"Platt 并不总改善；标签平滑、极端奖励和归一化可改变校准目标。"},
    {title:"训练奖励与损失，决定概率是否被推向极端",anchor:"原子相关聚合",
     lead:"校准目标要写进训练，阈值附近加权仍要验总体后果。",
     points:[
      {label:"正常评分",text:"Brier 与交叉熵在理想条件下以真实概率为最优点"},
      {label:"目标改变",text:"标签平滑、只奖对错、组内归一化可能改变校准目标"},
      {label:"有限容量",text:"阈值加权把拟合预算移到边界，不能保证 P/R 达标"},
     ],takeaway:"完整标签优先直接监督；概率刻度、区分能力与业务门槛分别验证。"},
    {title:"原子问题分别读出，不意味着真实错误事件相互独立",anchor:"运维读出规则",
     lead:"多项错误相关时，不能直接用独立乘积当总失败概率。",
     points:[
      {label:"拆细",text:"分别检查漏转人工、漏预订和报价冲突等失效模式"},
      {label:"告警",text:"各自校准阈值后，在轨迹级验收整体 P/R"},
      {label:"总风险",text:"保留全部子分数用带标签聚合校准，防止漏掉未知错误类型"},
     ],takeaway:"共享前缀降开销是架构条件，不从一次多问自动推导具体成本收益。"},
   ]},
  {id:"ch29-jev-ops",title:"运维接入实测",scene:"llm-ch29-jev-ops",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/jev/agenticops-decision-models.html",steps:[
    {title:"先拆判断，再测输入与读出，别把一个平均排名套所有任务",anchor:"回退净增收益",
     lead:"筛对象、读信息、选行动、留上下文、查结果各有合适模型。",
     points:[
      {label:"材料",text:"长度分组题型不同，同题补证据删噪声更能说明影响"},
      {label:"读出",text:"分档取最高概率档，与连续 score 取整可能得出不同结论"},
      {label:"误判方向",text:"低估可能删有用证据，高估可能误停回读，后果不同"},
     ],takeaway:"单题总耗时包含网络与外部服务等待，不是纯推理速度的硬件公平对照。"},
    {title:"回退价值看修正减改错，还要超过较强单模型",anchor:"完整排障验证",
     lead:"置信度分组验证有互补的题，更多回退不必然更准。",
     points:[
      {label:"选择",text:"按案例分折，训练折选阈值，测试折核净增正确"},
      {label:"基准",text:"同时比较原模型与两者较强者，防把转交当组合优势"},
      {label:"代价",text:"分任务阈值多一层策略，核额外调用、时间与 Token"},
     ],takeaway:"错误不重合且信号能识别才有组合收益；部分任务应保留单模型。"},
    {title:"选型单位是“模型加接入位置”，单题优势仍要回到完整调查",anchor:"持续委托导读",
     lead:"固定主调查模型，每次只改一个位置，比较同批 RCA 质量与开销。",
     points:[
      {label:"位置",text:"对象、分派、进展、上下文、根因校验分别试，不整包替换"},
      {label:"逐题",text:"平均增分可能由单个案例拉动，也要查退步题"},
      {label:"证据缺口",text:"异常需追到发起工作负载，机制查清不等于对象已定位"},
     ],takeaway:"先保留基线，再按逐题证据、耗时与 Token 选择模型和挂点。"},
   ]},
];
function Routing({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="做什么、有多难、上一段做得怎样，分三道题" sub="同一 state 下独立返回答案，HiRoute 只采用选中分支的程度判断" />
        <ArtifactWindow x={55} y={111} w={690} h={100} title="当前工作与历史阶段">
          <SlotTape
            x={80}
            y={157}
            cellH={36}
            cells={[
              { text: "latest_user", w: 210, hue: "blue" },
              { text: "visible_conversation", w: 210, hue: "yellow" },
              { text: "assessment_target", w: 210, hue: "lavender" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={55} y={275} w={210} h={144} title="Choice · 类别" hue="blue">
          <text x={80} y={333} fontSize={14}>
            写稿 / 审稿
          </text>
          <text x={80} y={379} fontSize={13}>
            选中审稿分支
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={295} y={275} w={210} h={144} title="Score · 当前程度" hue="yellow">
          <text x={320} y={333} fontSize={14}>
            P(simple) = 0.91
          </text>
          <text x={320} y={379} fontSize={13}>
            大于计划阈值 0.80
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={535} y={275} w={210} h={144} title="历史胜任度" hue="peach">
          <text x={560} y={333} fontSize={14}>
            0.96 / 2 = 0.48
          </text>
          <text x={560} y={379} fontSize={13}>
            低于下限 0.50
          </text>
        </ArtifactWindow>
        <Caption y={473}>当前看似简单，相关的历史低分仍可触发主力组接手</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="证据不足不是没做好，新要求也不能倒扣旧阶段" sub="stage、branch、turn 与计划版本锁定原目标，历史裁剪后 ID 仍然稳定" />
        <ArtifactWindow x={55} y={112} w={320} h={258} title="assessment_target · 原定审稿" hue="blue">
          <SlotTape
            x={80}
            y={160}
            cellH={38}
            cells={[
              { text: "正常路径", w: 83, hue: "sage" },
              { text: "事务回滚", w: 83, hue: "sage" },
              { text: "提交后发信", w: 83, hue: "peach" },
            ]}
          />
          <text x={80} y={252} fontSize={14}>
            审稿只核两项，遗漏已可确认
          </text>
          <text x={80} y={298} fontSize={14}>
            另问材料是否充分
          </text>
          <text x={80} y={347} fontSize={12}>
            不把写稿内容当成审稿完成证据
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={258} title="HiRoute 采用条件" hue="sage">
          <Card x={450} y={166} w={265} h={62} title="完整且可核对 → 采用评分" sub="同分支、同目标与评分标准" hue="sage" />
          <Card x={450} y={278} w={265} h={62} title="缺证据 → 弃用本次评分" sub="仍按当前任务决定路由" hue="yellow" />
        </ArtifactWindow>
        <Caption y={472}>工具活动 failed 只说明状态，不能单独证明失败原因或模型不胜任</Caption>
      </>
    );
  return (
    <>
      <Heading title="自定义扩展改判断材料，阈值与派发仍由网关掌握" sub="参考扩展把 HiRoute 输入转换为 System One 请求，再转回 decision 与 assessment" />
      <ArtifactWindow x={55} y={112} w={310} h={225} title="扩展请求" hue="blue">
        <text x={80} y={170} fontSize={14}>
          决策定义、当前输入、可见历史
        </text>
        <text x={80} y={212} fontSize={14}>
          原评分目标与团队术语说明
        </text>
        <SlotTape
          x={80}
          y={251}
          cellH={42}
          cells={[
            { text: "/v1/decisions", w: 125, hue: "blue" },
            { text: "/systemone", w: 125, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 225],
          [435, 225],
        ]}
      />
      <ArtifactWindow x={435} y={112} w={310} h={225} title="计划采用" hue="sage">
        <text x={460} y={170} fontSize={14}>
          返回类别 / 有序概率 / 可选评分
        </text>
        <text x={460} y={212} fontSize={14}>
          发布时固定连接与计划版本
        </text>
        <text x={460} y={254} fontSize={14}>
          HiRoute 决定模型组与实际派发
        </text>
        <text x={460} y={307} fontSize={12}>
          同轮工具续接复用本次选择
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={105} y={390} w={590} h={64} title="完整任务对照">
        <text x={130} y={440} fontSize={13}>
          同时核产物、验收断言、总时间与包括决策重试在内的成本
        </text>
      </ArtifactWindow>
    </>
  );
}
function Local({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="决策也在内网，但升级请求可能携带整段历史" sub="这套组合直接接 d3 决策模型，不经过 Semantic Router 服务本身" />
        <DiagramZone x={55} y={114} w={440} h={292} title="内网 GPU 节点与客户端" hue="blue">
          <Card x={80} y={160} w={170} h={62} title="Codex → HiRoute" sub="Agent 只见一个模型名" hue="lavender" />
          <Card x={300} y={160} w={170} h={62} title="本地 d3" sub="独立权重与显存资源" hue="yellow" />
          <Arrow
            points={[
              [250, 191],
              [300, 191],
            ]}
          />
          <Card x={180} y={310} w={290} h={62} title="本地 Qwen3.8-27B" sub="常规工作模型，与 d3 分开占资源" hue="sage" />
          <Arrow points={[[385,160],[385,135],[165,135],[165,160]]} label="返回判断"/>
          <Arrow points={[[165,222],[165,341],[180,341]]}/>
        </DiagramZone>
        <Card x={560} y={240} w={185} h={87} title="云端 Qwen4-Max" sub="难度或低分保护触发" hue="lavender" />
        <Arrow points={[[250,210],[275,210],[275,280],[525,280],[525,283],[560,283]]}/>
        <VerdictBadge x={155} y={440} ok={false} text="本地决策 ≠ 先前内容永远不出网" />
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="P(simple) = 0.89，为什么仍交给云端？" sub="上阶段胜任 0.44 小于下限 0.50，且问题仍延续，低分保护优先" />
        <ArtifactWindow x={55} y={112} w={320} h={245} title="上一轮 · 限流修复" hue="peach">
          <SlotTape
            x={80}
            y={160}
            cellH={40}
            cells={[
              { text: "本地执行", w: 125, hue: "blue" },
              { text: "胜任 0.44", w: 125, hue: "peach" },
            ]}
          />
          <text x={80} y={253} fontSize={14}>
            pytest 仍失败，需要继续同一任务
          </text>
          <text x={80} y={303} fontSize={13}>
            门禁消息由人按流水线口吻输入
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={245} title="下一轮 · 主力接手" hue="sage">
          <BudgetBar
            x={450}
            y={182}
            w={265}
            title="P(simple) = 0.89 ≥ 0.80"
            segments={[
              { label: "0.89", ratio: 89, hue: "blue" },
              { label: "", ratio: 11, hue: "muted" },
            ]}
          />
          <text x={450} y={278} fontSize={14}>
            当前简单，不抹去既有失败
          </text>
          <text x={450} y={324} fontSize={13}>
            历史保护满足条件 → 云端主力
          </text>
        </ArtifactWindow>
        <Caption y={430}>难度是事前预判，胜任是事后回看，不能当作同一个分数</Caption>
      </>
    );
  return (
    <>
      <Heading title="十一轮能来回接力，最终以两道门禁一起通过收口" sub="逐条消息由人工推进；七轮留内网，四轮到云端，未把整夜无人执行测一遍" />
      <SlotTape
        x={65}
        y={125}
        cellH={46}
        cells={["本", "本", "本", "云", "本", "云", "本", "云", "本", "云", "本"].map((t, i) => ({ text: t, sub: String(i + 1), w: 60, hue: t === "云" ? "lavender" : "sage" }))}
      />
      <ArtifactWindow x={65} y={265} w={310} h={153} title="完成验收" hue="sage">
        <text x={90} y={323} fontSize={14}>
          pytest：14 passed
        </text>
        <text x={90} y={363} fontSize={14}>
          diagnose：五项均为 true
        </text>
        <text x={90} y={400} fontSize={12}>
          不修改 fixtures，五个故障文件修复
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={265} w={310} h={153} title="记录中的未知" hue="yellow">
        <text x={450} y={323} fontSize={14}>
          第 4、10 轮缺明确选择原因
        </text>
        <text x={450} y={363} fontSize={14}>
          d3-mini 仅完成端点与连接检查
        </text>
        <text x={450} y={400} fontSize={12}>
          同一轮多请求不重复切换模型
        </text>
      </ArtifactWindow>
      <Caption y={473}>常驻决策模型显存也要计费，短输入端点耗时不是长任务整体速度</Caption>
    </>
  );
}
function Evals({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="坏轨迹全报 0.40，默认阈值 0.50 会一条也抓不到" sub="构造一组能完全分开的分数：正常为 0.10，含错为 0.40，阈值改为 0.30" />
        <ArtifactWindow x={55} y={113} w={690} h={132} title="相同分数，不同分类切点">
          <SlotTape
            x={80}
            y={160}
            cellH={43}
            cells={[
              { text: "正常 0.10", w: 158, hue: "sage" },
              { text: "阈值 0.30", w: 158, hue: "yellow" },
              { text: "含错 0.40", w: 158, hue: "peach" },
              { text: "默认 0.50", w: 158, hue: "muted" },
            ]}
          />
        </ArtifactWindow>
        <Card x={65} y={307} w={300} h={98} title="查准率 Precision" sub="告警中真错误 / 所有告警" hue="blue" />
        <Card x={435} y={307} w={300} h={98} title="召回率 Recall" sub="抓到的错误 / 所有真实错误" hue="yellow" />
        <Caption y={473}>双 80% 是总体指标约束，绝不等于把每题概率阈值设为 0.80</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="业务底线先定，训练折找阈值，验证折只报告" sub="所有候选沿用相同分层五折，复用已保存分数与人工真值，不在测试答案上调参" />
        <SlotTape
          x={65}
          y={122}
          cellH={52}
          cells={[
            { text: "折 1", w: 132, hue: "blue" },
            { text: "折 2", w: 132, hue: "blue" },
            { text: "折 3", w: 132, hue: "blue" },
            { text: "折 4", w: 132, hue: "blue" },
            { text: "折 5", w: 132, hue: "yellow" },
          ]}
        />
        <ArtifactWindow x={65} y={270} w={310} h={157} title="四折：选择阈值" hue="blue">
          <text x={90} y={327} fontSize={14}>
            只在 P ≥ 80%、R ≥ 80% 中选
          </text>
          <text x={90} y={367} fontSize={14}>
            没有达标点就记录无解
          </text>
          <text x={90} y={405} fontSize={12}>
            F1 等权只是一个目标，可按代价调整
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={270} w={310} h={157} title="一折：独立检验" hue="yellow">
          <text x={450} y={327} fontSize={14}>
            报告 P / R / F1 与未达标折
          </text>
          <text x={450} y={367} fontSize={14}>
            轮流留出每一折，汇总结果
          </text>
          <text x={450} y={405} fontSize={12}>
            整条 PR 曲线不达标，调阈值也无解
          </text>
        </ArtifactWindow>
        <Caption y={473}>误报与漏报代价不等时，已校准概率的阈值为 C_FP / (C_FP + C_FN)</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="校准修读数，严格单调变换不会重排好坏样本" sub="同一批数据遍历所有阈值，排序不变，整条 PR 曲线与最优 F1 就不变" />
        <ArtifactWindow x={55} y={112} w={320} h={253} title="排序与区分" hue="blue">
          <SlotTape
            x={80}
            y={160}
            cellH={40}
            cells={[
              { text: "低风险", w: 83, hue: "sage" },
              { text: "灰区", w: 83, hue: "yellow" },
              { text: "高风险", w: 83, hue: "peach" },
            ]}
          />
          <text x={80} y={253} fontSize={14}>
            能否把真实错误放在前面？
          </text>
          <text x={80} y={299} fontSize={13}>
            看 PR 与业务可达工作点
          </text>
          <text x={80} y={341} fontSize={12}>
            所有题报基率，也可校准却没区分力
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={253} title="概率刻度与观察频率" hue="sage">
          <SlotTape
            x={450}
            y={160}
            cellH={40}
            cells={[
              { text: "预测约 0.08", w: 125, hue: "blue" },
              { text: "实际失败 0.60", w: 125, hue: "peach" },
            ]}
          />
          <text x={450} y={253} fontSize={14}>
            分桶显示模型低估真实失败风险
          </text>
          <text x={450} y={299} fontSize={13}>
            交叉验证拟合 Platt，再看 Brier
          </text>
          <text x={450} y={341} fontSize={12}>
            若指标反而变差，不采用该映射
          </text>
        </ArtifactWindow>
        <Caption y={473}>Prompt、错误基率或任务分布改变后，旧阈值与旧校准映射都要重验</Caption>
      </>
    );
  if (step === 3)
    return (
      <>
        <Heading title="训练只奖答对会推向极端，校准目标需要保住" sub="Brier 与交叉熵在理想条件下以真实概率为最优点，有限容量仍有取舍" />
        <ArtifactWindow x={55} y={112} w={320} h={268} title="目标怎样改变概率" hue="blue">
          <text x={80} y={169} fontSize={14}>
            Brier / CE：最优 s = q
          </text>
          <text x={80} y={218} fontSize={14}>
            标签平滑：概率向 0.50 收缩
          </text>
          <text x={80} y={267} fontSize={14}>
            只奖对错：概率被推到 0 或 1
          </text>
          <text x={80} y={344} fontSize={12}>
            完整标签可直接监督，无需增加采样方差
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={268} title="边界附近的梯度预算" hue="yellow">
          <BudgetBar
            x={450}
            y={187}
            w={265}
            title="非负阈值权重 + 正基础权重"
            segments={[
              { label: "基础", ratio: 30, hue: "blue" },
              { label: "阈值附近", ratio: 40, hue: "yellow" },
              { label: "基础", ratio: 30, hue: "blue" },
            ]}
          />
          <text x={450} y={279} fontSize={14}>
            加权正常评分保留最优点
          </text>
          <text x={450} y={322} fontSize={13}>
            有限容量可能把误差搬到其他区域
          </text>
          <text x={450} y={358} fontSize={12}>
            不保证 PR 门槛自动达标
          </text>
        </ArtifactWindow>
        <Caption y={473}>RLCD 奖励里的校准因子，可能被组内标准差归一化抵消；目标与验证须一致</Caption>
      </>
    );
  return (
    <>
      <Heading title="两项错误都为 0.30，总风险可能是 0.30、0.51 或 0.60" sub="分别问原子失效模式，不等于它们在真实轨迹里统计独立" />
      <SlotTape
        x={65}
        y={118}
        cellH={58}
        cells={[
          { text: "完全重合", sub: "并集 0.30", w: 220, hue: "blue" },
          { text: "相互独立", sub: "1 − 0.7² = 0.51", w: 220, hue: "yellow" },
          { text: "互斥出现", sub: "并集 0.60", w: 220, hue: "peach" },
        ]}
      />
      <ArtifactWindow x={65} y={278} w={310} h={151} title="只告警：按原子问题设阈值" hue="blue">
        <text x={90} y={336} fontSize={14}>
          各失效模式独立校准采用点
        </text>
        <text x={90} y={376} fontSize={14}>
          任一触发就附对应错因
        </text>
        <text x={90} y={410} fontSize={12}>
          轨迹级再次验收整体 P / R
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={278} w={310} h={151} title="要总风险：保留全部子分数" hue="sage">
        <text x={450} y={336} fontSize={14}>
          带轨迹真值训练正则化聚合器
        </text>
        <text x={450} y={376} fontSize={14}>
          独立验证，避免固定公式丢结构
        </text>
        <text x={450} y={410} fontSize={12}>
          未建模错误仍要补成新的原子问题
        </text>
      </ArtifactWindow>
      <Caption y={474}>未知相关性时：max(p_j) ≤ P(至少一种错) ≤ min(1, Σp_j)</Caption>
    </>
  );
}
function Ops({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="同一响应：score 取整得档 2，最高概率却是档 3" sub="摘要价值题的读出规则会改变采用动作，必须和模型一起验证" />
        <ArtifactWindow x={55} y={112} w={690} h={121} title="保留响应，不重新调用模型">
          <SlotTape
            x={80}
            y={160}
            cellH={42}
            cells={[
              { text: "档 3 · 0.37", w: 210, hue: "sage" },
              { text: "档 2 · 0.35", w: 210, hue: "yellow" },
              { text: "score · 2.2", w: 210, hue: "blue" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={65} y={295} w={310} h={142} title="题目要求选择档位" hue="sage">
          <text x={90} y={352} fontSize={14}>
            argmax 概率 → 档 3
          </text>
          <text x={90} y={393} fontSize={13}>
            保留重要机制、传播事实与数值
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={295} w={310} h={142} title="把连续分数取整" hue="peach">
          <text x={450} y={352} fontSize={14}>
            round(2.2) → 档 2
          </text>
          <text x={450} y={393} fontSize={13}>
            低估可能删有用证据，高估会少回读
          </text>
        </ArtifactWindow>
        <Caption y={474}>筛对象、读信息、选行动、留上下文、查结果，分别选型与测误判方向</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="回退阈值放宽，可能把原来答对的题也改错" sub="Pilot 对象筛选与 Flash 的组合，按案例五折验证，核修正减改错" />
        <ArtifactWindow x={55} y={113} w={320} h={270} title="只交低于 0.56 的题" hue="sage">
          <SlotTape
            x={80}
            y={160}
            cellH={43}
            cells={[
              { text: "修正 195", w: 125, hue: "sage" },
              { text: "改错 108", w: 125, hue: "peach" },
            ]}
          />
          <text x={80} y={258} fontSize={20} fontWeight={750}>
            净增 87 题
          </text>
          <text x={80} y={306} fontSize={14}>
            只回退 6.92% 的题
          </text>
          <text x={80} y={355} fontSize={12}>
            测试折上的改进才用于判断是否采用
          </text>
        </ArtifactWindow>
        <ArtifactWindow x={425} y={113} w={320} h={270} title="额外放开 0.56～0.70 区间" hue="peach">
          <SlotTape
            x={450}
            y={160}
            cellH={43}
            cells={[
              { text: "修正 185", w: 125, hue: "sage" },
              { text: "改错 382", w: 125, hue: "peach" },
            ]}
          />
          <text x={450} y={258} fontSize={20} fontWeight={750}>
            净损失 197 题
          </text>
          <text x={450} y={306} fontSize={14}>
            更多交出，不等于组合更好
          </text>
          <text x={450} y={355} fontSize={12}>
            还要超过两者中更强的单模型
          </text>
        </ArtifactWindow>
        <Caption y={474}>55 组里 38 组超过较强单模型；按任务拆阈值仍要核额外调用与时间</Caption>
      </>
    );
  return (
    <>
      <Heading title="选型单位是模型加接入位置，不能只拿离线排名" sub="同批十个 RCA 题固定主调查模型，每次只改一个位置，分别比较质量与开销" />
      <SlotTape
        x={65}
        y={113}
        cellH={46}
        cells={[
          { text: "对象与数据", w: 132, hue: "blue" },
          { text: "任务分派", w: 132, hue: "yellow" },
          { text: "进展判断", w: 132, hue: "lavender" },
          { text: "上下文", w: 132, hue: "sage" },
          { text: "根因校验", w: 132, hue: "peach" },
        ]}
      />
      <ArtifactWindow x={55} y={265} w={210} h={157} title="Decision 1 · 分派" hue="yellow">
        <text x={80} y={324} fontSize={17}>
          +6.40 分
        </text>
        <text x={80} y={366} fontSize={14}>
          耗时 +9.6%
        </text>
        <text x={80} y={403} fontSize={12}>
          逐题检查退步与证据增量
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={295} y={265} w={210} h={157} title="27B · 进展配置" hue="lavender">
        <text x={320} y={324} fontSize={17}>
          +7.20 分
        </text>
        <text x={320} y={366} fontSize={14}>
          耗时 +3.5%
        </text>
        <text x={320} y={403} fontSize={12}>
          大部分增分由一题拉动
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={535} y={265} w={210} h={157} title="Pilot · 根因校验" hue="sage">
        <text x={560} y={324} fontSize={17}>
          +2.40 分
        </text>
        <text x={560} y={366} fontSize={14}>
          耗时 −4.0%
        </text>
        <text x={560} y={403} fontSize={12}>
          机制仍须追到发起 Pod / Job
        </text>
      </ArtifactWindow>
      <Caption y={474}>对象筛选三配置均未胜基线；运行配置增分不能归因于并未触发的重规划动作</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch29-jev-hiroute": [
    { label: "当前分类难度与历史胜任", render: () => <Routing step={0} /> },
    { label: "原目标与证据充分性", render: () => <Routing step={1} /> },
    { label: "扩展协议与计划采用", render: () => <Routing step={2} /> },
  ],
  "llm-ch29-jev-local": [
    { label: "内网决策与历史出网边界", render: () => <Local step={0} /> },
    { label: "低分保护优先于当前简单", render: () => <Local step={1} /> },
    { label: "十一轮接力与两道门禁", render: () => <Local step={2} /> },
  ],
  "llm-ch29-jev-evals": [
    { label: "分数阈值与查准召回", render: () => <Evals step={0} /> },
    { label: "同折选择阈值独立验证", render: () => <Evals step={1} /> },
    { label: "排序与校准的不同能力", render: () => <Evals step={2} /> },
    { label: "训练目标与概率校准", render: () => <Evals step={3} /> },
    { label: "相关原子错误与总风险聚合", render: () => <Evals step={4} /> },
  ],
  "llm-ch29-jev-ops": [
    { label: "连续分数和最高概率读出", render: () => <Ops step={0} /> },
    { label: "回退修正减改错净收益", render: () => <Ops step={1} /> },
    { label: "模型与接入位置完整 RCA", render: () => <Ops step={2} /> },
  ],
};

for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch29-jev-practices">
        <style>{`.golden-ch29-jev-practices path[marker-end]{filter:none}.golden-ch29-jev-practices text[font-size="10.5"],.golden-ch29-jev-practices text[font-size="10.8"],.golden-ch29-jev-practices text[font-size="11"],.golden-ch29-jev-practices text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
