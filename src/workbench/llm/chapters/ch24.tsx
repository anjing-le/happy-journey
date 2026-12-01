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
const source = "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-24.html";
export const sourceUrls: string[] = ["https://aliyun.github.io/ai-agent-handbook/optimization/", source];
export const lessons: Lesson[] = [
  {
    id: "ch24-overview",
    title: "本章导读",
    scene: "llm-ch24-overview",
    isOverview: true,
    sourceUrl: source,
    steps: [
      {
        title: "Region 里指标都过了，跨洋用户为什么仍觉得慢？",
        anchor: "分工边界",
        lead: "全球交付新增网络、缓存、内容与前置安全优化维度。",
        points: [
          { label: "分层", text: "边缘处理合适的前置请求，权威任务状态仍受控" },
          { label: "衡量", text: "分区域体验、全路径成本与 Region 任务结果联合看" },
          { label: "演进", text: "按真实全球化需求选最低充分阶段，先验证再扩大" },
        ],
        takeaway: "先查全球请求分布与数据驻留，再决定是否需要边缘层。",
      },
    ],
  },
  {
    id: "ch24-runtime",
    title: "24.1 边缘与中心分工",
    scene: "llm-ch24-runtime",
    sourceUrl: source,
    steps: [
      {
        title: "模型更快，补不了用户到 Region 的物理距离",
        anchor: "可就地条件",
        lead: "把端到端等待拆开，边缘主要改善网络接入与传输。",
        points: [
          { label: "Region 因素", text: "排队、环境、模型、工具、沙箱与人工等待" },
          { label: "网络因素", text: "就近接入、骨干选路、连接复用与流式转发" },
          { label: "边界", text: "边缘不替代任务正确性、复杂状态与深度执行" },
        ],
        takeaway: "先分段测等待，再把边缘投入放在网络瓶颈上。",
      },
      {
        title: "能在边缘算完，不代表应在边缘提交结果",
        anchor: "两级运行时",
        lead: "事实权威、授权、副作用、驻留和恢复语义共同决定位置。",
        points: [
          { label: "可就地", text: "公开幂等低风险、无需权威状态判定且驻留合规" },
          { label: "回源", text: "一致性、顺序、长任务、个性化或写副作用需受控执行" },
          { label: "路由", text: "多 Region 按延迟成本负载选择，但合规和身份先约束" },
        ],
        takeaway: "分流前先查权威、授权、副作用、驻留与恢复要求。",
      },
      {
        title: "近用户做前置，近源做有状态深度任务",
        anchor: "全球评估",
        lead: "两级运行时通过外置状态与明确版本契约协作。",
        points: [
          { label: "EdgeFunction", text: "鉴权、路由、预处理、缓存和初筛在第一跳完成" },
          { label: "RegionFunction", text: "上下文、工具编排、推理调度、记忆和沙箱接近源系统" },
          { label: "一致性", text: "权威源、版本钉扎、激活、并发控制与断网降级都要定义" },
        ],
        takeaway: "权威状态留在近源侧，并为两级运行时定义版本和降级契约。",
      },
    ],
  },
  {
    id: "ch24-measure",
    title: "24.2 全球质量与归因",
    scene: "llm-ch24-measure",
    sourceUrl: source,
    steps: [
      {
        title: "同一个总体平均数，会藏住某个地区的长尾体验",
        anchor: "全路径成本",
        lead: "分区域看首字、传输、长连接、完整输出和恢复。",
        points: [
          { label: "性能", text: "各区域 TTFT 分位数、边缘到源时延与建连时间" },
          { label: "体验安全", text: "流式完整性、断连恢复、拦截和识别质量" },
          { label: "联合准入", text: "Region 任务正确性与全球交付 SLO 一起验收" },
        ],
        takeaway: "按地区设交付 SLO，任务正确性和全球体验共同准入。",
      },
      {
        title: "Token 少了，如果多付边缘费用，最终账单仍可能更高",
        anchor: "区域归因",
        lead: "模型、回源带宽与边缘请求一起计量，比较总成本。",
        points: [
          { label: "节省", text: "缓存节省 Token、降低回源流量与重复处理" },
          { label: "新增", text: "边缘请求、计算、存储和治理运维也有成本" },
          { label: "对照", text: "固定请求分布，联看命中率、任务质量与时延" },
        ],
        takeaway: "把边缘新增费用一起结账；低收益场景保留直连方案。",
      },
      {
        title: "只有一个地区工具超时，先查网络与路由",
        anchor: "语义缓存",
        lead: "关联边缘外部环境和 Region 任务轨迹，避免失败就改 Prompt。",
        points: [
          { label: "差异信号", text: "区域延迟、网络、缓存、工具与威胁模式共同聚合" },
          { label: "责任", text: "边缘提供基础设施观测，平台团队做归因与修改" },
          { label: "改动验证", text: "模型 Skill 不变时小范围测路由补丁，成功率时延联合判" },
        ],
        takeaway: "同模型、同工具作跨区对照，再只改有证据的路由环节。",
      },
    ],
  },
  {
    id: "ch24-cache",
    title: "24.3 缓存键与失效边界",
    scene: "llm-ch24-cache",
    sourceUrl: source,
    steps: [
      {
        title: "问题语义相似，不代表答案可以跨用户直接共用",
        anchor: "缓存身份",
        lead: "语义缓存只用于允许复用的公开、幂等、低风险内容。",
        points: [
          { label: "可缓存", text: "地区和版本适用的公开政策等稳定问答" },
          { label: "不宜缓存", text: "个性化、权限敏感、实时状态和高正确性风险回答" },
          { label: "未命中", text: "受控回源推理；结果也需再检查是否具备入缓存条件" },
        ],
        takeaway: "公开政策与个人订单分路；后者回到权威系统查状态。",
      },
      {
        title: "缓存键不仅是问题向量，还包含身份与版本范围",
        anchor: "失效回源",
        lead: "租户、权限域、地区、模型、Prompt 和知识版本参与隔离。",
        points: [
          { label: "身份", text: "不同租户、权限域与地区不能错误复用同一答案" },
          { label: "版本", text: "模型、提示与知识变化时，旧答案适用范围重新判断" },
          { label: "时效", text: "TTL、来源标记与失效策略明确后才接受命中" },
        ],
        takeaway: "缓存键显式包含租户、权限、地区及模型和知识版本。",
      },
      {
        title: "政策改版、授权撤销或节点断网时，如何拒绝旧命中？",
        anchor: "资产分发",
        lead: "定义失效、版本激活与回源规则，安全降级比盲目命中重要。",
        points: [
          { label: "更新", text: "变更触发刷新，版本钉扎记录执行点生效状态" },
          { label: "异常", text: "拿不到有效版本时按策略回源或拒绝，不悄悄用旧权限" },
          { label: "衡量", text: "命中率趋势与回源比例、总成本和错误命中一起看" },
        ],
        takeaway: "政策更新与撤权触发失效，拿不到有效版本就回源或拒绝。",
      },
    ],
  },
  {
    id: "ch24-assets",
    title: "24.4 分发与安全",
    scene: "llm-ch24-assets",
    sourceUrl: source,
    steps: [
      {
        title: "治理流程全球一致，数据与 Context 按驻留要求分布",
        anchor: "内容转换",
        lead: "统一发布资产版本，区域变体保留当地语言知识与合规边界。",
        points: [
          { label: "版本", text: "能力资产分发到执行点，激活版本状态可核对" },
          { label: "区域", text: "语言、知识、分类脱敏、保留与删除按地区要求适配" },
          { label: "基线", text: "核心能力与治理统一，路由缓存等策略允许区域调整" },
        ],
        takeaway: "分发后读回各执行点的激活版本，再验证断网降级。",
      },
      {
        title: "HTML 转 Markdown 减少二次处理，结构化网站调用仍有实验边界",
        anchor: "安全分层",
        lead: "内容转换与工具调用是不同机制，权限不会因格式改变而放宽。",
        points: [
          { label: "格式转换", text: "HTML 转 Markdown 可在边缘节点直接完成" },
          { label: "参考实现", text: "摘要生成、向量索引与部分分发策略需企业实现" },
          { label: "实验技术", text: "WebMCP 由网站注册结构化能力，不能视为统一成熟授权规范" },
        ],
        takeaway: "试验接口先隔离验证，支付和删除沿各自授权路径执行。",
      },
      {
        title: "边缘筛直接风险，Region 结合完整上下文做深层判断",
        anchor: "爬虫与能力",
        lead: "DDoS、WAF/Bot 和语义护栏分层，但都不替代中心授权审计。",
        points: [
          { label: "前置过滤", text: "吸收攻击流量、传统请求防护、直接注入初筛" },
          { label: "中心判断", text: "间接注入、复杂权限与行为分析需要完整上下文" },
          { label: "联动", text: "安全事件双向共享，爬虫识别认证与访问策略分开" },
        ],
        takeaway: "直接风险在边缘先筛；工具和检索的间接注入在中心再查。",
      },
      {
        title: "识别了爬虫身份，仍要明确访问、控制与计费边界",
        anchor: "进入生产验证",
        lead: "爬虫治理、缓存策略与实验接口属于不同能力层。",
        points: [
          { label: "访问治理", text: "识别观察、身份认证、精细访问控制与计费按链路接续" },
          { label: "服务能力", text: "边缘加速、安全、格式转换与版本灰度各自提供基础能力" },
          { label: "自建部分", text: "缓存键、TTL、激活与命中条件仍由企业定义和核验" },
          { label: "试验能力", text: "WebMCP 尚在试验阶段，不能按成熟统一授权机制设计" },
        ],
        takeaway: "身份认证之后，再分别配置内容范围、访问控制与计费。",
      },
    ],
  },
  {
    id: "ch24-rollout",
    title: "24.5 验证灰度与演进",
    scene: "llm-ch24-rollout",
    sourceUrl: source,
    steps: [
      {
        title: "仿真问“如果发生”，真实边缘观测问“实际发生了什么”",
        anchor: "受控灰度",
        lead: "生产参数回流仿真，补齐上线前没有想到的网络与区域条件。",
        points: [
          { label: "仿真", text: "合成用户环境与回放覆盖边界、长尾和假设条件" },
          { label: "生产", text: "真实区域请求、断连、威胁与缓存反映实际分布" },
          { label: "回流", text: "实测弱网等参数加入新场景，重新验证恢复策略" },
        ],
        takeaway: "把实际弱网与断连参数回流仿真，再验恢复策略。",
      },
      {
        title: "策略由团队生成候选，经验证后才到区域灰度",
        anchor: "最低充分",
        lead: "开发、灰度、生产逐步提升，异常按版本回退。",
        points: [
          { label: "候选", text: "平台关联证据，团队生成路由缓存或安全补丁" },
          { label: "灰度", text: "小范围实流量观察成功率、质量、时延、成本和安全" },
          { label: "合规", text: "采集最小化、匿名化、访问控制与跨区要求贯穿闭环" },
        ],
        takeaway: "候选经审核或评测进入小流量，触发异常就切回上一版。",
      },
      {
        title: "不必为了全球化想象，先建一整套边缘原生 Agent",
        anchor: "看指标进决策",
        lead: "先加速保护，再迁合适能力，最后按规模评估两级运行时。",
        points: [
          { label: "阶段一", text: "网络接入、加速和安全增强，先做区域基线与效果验证" },
          { label: "阶段二", text: "缓存、路由与轻量预处理上边缘，核算卸载收益" },
          { label: "阶段三", text: "两级运行时按权威和副作用分工，容灾版本契约补齐" },
        ],
        takeaway: "用户集中单区或缓存收益不足时，停在最低充分阶段。",
      },
      {
        title: "节点铺得广，为什么优化仍可能只停在独立看板",
        anchor: "回看分层取舍",
        lead: "成熟度看指标怎样参与决策，不看边缘节点有多少。",
        points: [
          { label: "L1 与 L2", text: "直连或基础加速，边缘数据尚未进入任务发布准入" },
          { label: "L3 门禁", text: "任务正确性与地区性能、缓存、安全共同决定是否发布" },
          { label: "L4 反馈", text: "轨迹形成路由等候选，灰度验证后采用，异常可回滚" },
        ],
        takeaway: "先把指标接进发布门禁，再考虑策略自动调优。",
      },
    ],
  },
];

function Overview({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="Region 里全过关，跨洋用户为什么还是慢？" />
      <ArtifactWindow x={48} y={101} w={700} h={107} title="同一任务，新增了用户到服务之间的空间维度" hue="blue">
        <SlotTape
          x={65}
          y={152}
          cells={[
            { text: "全球用户", w: 215, hue: "blue" },
            { text: "网络、边缘与内容", w: 215, hue: "yellow" },
            { text: "Region 里的真实任务", w: 232, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={48} y={240} w={328} h={67} title="什么能近用户做，什么必须回源？" sub="七类等待与两级运行时" hue="blue" onClick={() => select?.("ch24-runtime")} />
      <Card x={420} y={240} w={328} h={67} title="总体正常，哪个地区在拖后腿？" sub="分区域质量、成本与归因" hue="yellow" onClick={() => select?.("ch24-measure")} />
      <Card x={48} y={333} w={328} h={67} title="问法相似，能直接还同一个答案？" sub="身份、版本、权限与失效" hue="lavender" onClick={() => select?.("ch24-cache")} />
      <Card x={420} y={333} w={328} h={67} title="全球分发，怎样避免旧版本和越权？" sub="资产治理与纵深安全" hue="peach" onClick={() => select?.("ch24-assets")} />
      <Card x={210} y={427} w={380} h={48} title="仿真通过，为什么还要看真实流量？" hue="sage" onClick={() => select?.("ch24-rollout")} />
    </>
  );
}
function LatencyDecomposition() {
  return (
    <>
      <Heading title="七段等待里，只有网络距离不在 Region 内" />
      <ArtifactWindow x={48} y={103} w={700} h={158} title="一次端到端任务的等待构成" hue="blue">
        <SlotTape
          x={65}
          y={157}
          cells={[
            { text: "排队", w: 94, hue: "blue" },
            { text: "环境", w: 94, hue: "lavender" },
            { text: "推理", w: 94, hue: "yellow" },
            { text: "工具", w: 94, hue: "sage" },
            { text: "网络", w: 98, hue: "peach" },
            { text: "沙箱", w: 94, hue: "lavender" },
            { text: "人工", w: 94, hue: "yellow" },
          ]}
        />
        <text x={65} y={236} fontSize={14}>
          先量各段真实耗时，不能把所有等待都归因于模型。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={304} w={700} h={138} title="边缘主要改善的路径" hue="sage">
        <SlotTape
          x={65}
          y={357}
          cells={[
            { text: "就近接入", w: 165, hue: "sage" },
            { text: "骨干选路", w: 165, hue: "blue" },
            { text: "连接复用", w: 165, hue: "yellow" },
            { text: "流式转发", w: 167, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>模型再快也不能消除物理往返；接入加速也不能修复错误的业务结果。</Caption>
    </>
  );
}
function PlacementBoundary() {
  return (
    <>
      <Heading title="算力够，不等于可以在边缘提交这项操作" />
      <ArtifactWindow x={48} y={104} w={700} h={153} title="分流前先过五项约束" hue="yellow">
        <SlotTape
          x={65}
          y={159}
          cells={[
            { text: "事实权威", w: 132, hue: "blue" },
            { text: "身份权限", w: 132, hue: "yellow" },
            { text: "写副作用", w: 132, hue: "peach" },
            { text: "数据驻留", w: 132, hue: "lavender" },
            { text: "恢复语义", w: 134, hue: "sage" },
          ]}
        />
        <text x={65} y={231} fontSize={14}>
          就近处理必须同时满足这些条件，而不是只看能否运行一段代码。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={302} w={328} h={140} title="可就地完成" hue="sage">
        <text x={65} y={365} fontSize={14}>
          公开、幂等、低风险且驻留合规
        </text>
        <text x={65} y={415} fontSize={13}>
          例如符合地区与版本的公开政策问答
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={302} w={328} h={140} title="回到 Region 受控执行" hue="peach">
        <text x={437} y={365} fontSize={14}>
          权威状态、个性化、写操作与长任务
        </text>
        <text x={437} y={415} fontSize={13}>
          一致性、顺序与恢复不能靠缓存代替
        </text>
      </ArtifactWindow>
    </>
  );
}
function TwoLevelRuntime() {
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          { label: "近用户", value: "前置处理", tone: "accent" },
          { label: "近源", value: "深度执行", tone: "sage" },
          { label: "权威状态", value: "Region", tone: "yellow" },
        ]}
      />
      <IsoActorPlatform x={0} y={0} originX={133} originY={250} count={3} label="全球用户" />
      <IsoCubeBlock x={0} y={0} originX={400} originY={220} title="边缘" glyph="server" spec="鉴权 / 路由 / 缓存" tone="accent" />
      <IsoCubeBlock x={0} y={0} originX={645} originY={250} title="中心" glyph="db" spec="状态 / 工具 / 沙箱" tone="sage" />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused
        points={[
          [-4.123109959700476, 4.283109959700476, 0],
          [-2.730392732195782, 0.4103927321957821, 0],
        ]}
      />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused
        points={[
          [0.4103927321957821, -2.730392732195782, 0],
          [4.150733916630136, -4.070733916630136, 0],
        ]}
      />
      <ArtifactWindow x={48} y={366} w={700} h={88} title="外置状态不是自动一致：还要定义权威源与激活契约" hue="yellow">
        <SlotTape
          x={65}
          y={411}
          cellH={29}
          cells={[
            { text: "版本钉扎 / 并发写控制", w: 331, hue: "yellow" },
            { text: "断网降级 / 故障转移 / 回滚", w: 331, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <StageLegend x={48} y={474} items={[{ color: "#c5b3df", label: "按权威与副作用分流的请求" }]} />
    </>
  );
}
function GlobalMetrics() {
  return (
    <>
      <Heading title="一个总体均值，会把一个地区的长尾体验藏起来" />
      <ArtifactWindow x={48} y={103} w={700} h={344} title="全球交付报告：保留地区维度，再关联任务结果" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "性能", w: 150, hue: "blue" },
            { text: "各地区 TTFT 的 P50 / P95 / P99、传输与建连", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={221}
          cells={[
            { text: "体验", w: 150, hue: "sage" },
            { text: "流式输出完整性、断连恢复与区域一致性", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={284}
          cells={[
            { text: "安全与成本", w: 150, hue: "yellow" },
            { text: "识别准确性、拦截、缓存与完整调用费用", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={347}
          cells={[
            { text: "联合准入", w: 150, hue: "lavender" },
            { text: "Region 任务正确 + 全球交付达到业务 SLO", w: 512, hue: "paper" },
          ]}
        />
        <text x={65} y={422} fontSize={13}>
          阈值由实际基线和业务要求决定，不能只在中心评估通过后忽略跨区体验。
        </text>
      </ArtifactWindow>
    </>
  );
}
function FullCost() {
  return (
    <>
      <Heading title="Token 少付了，完整账单却可能更贵" />
      <ArtifactWindow x={48} y={104} w={328} h={284} title="节省项" hue="sage">
        <SlotTape x={65} y={162} cells={[{ text: "缓存命中 → 少重复推理", w: 294, hue: "sage" }]} />
        <SlotTape x={65} y={235} cells={[{ text: "少回源 → 少带宽与处理", w: 294, hue: "blue" }]} />
        <text x={65} y={355} fontSize={14}>
          按实际命中与节省 Token 计量
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={104} w={328} h={284} title="新增项" hue="yellow">
        <SlotTape x={437} y={162} cells={[{ text: "边缘请求 + 计算 + 存储", w: 294, hue: "yellow" }]} />
        <SlotTape x={437} y={235} cells={[{ text: "运维 + 治理 + 失效处理", w: 294, hue: "peach" }]} />
        <text x={437} y={355} fontSize={14}>
          低命中、低流量时可能抵消收益
        </text>
      </ArtifactWindow>
      <Caption y={453}>固定请求分布，再比较任务质量、时延和全路径总成本；不优化也可能更划算。</Caption>
    </>
  );
}
function RegionalAttribution() {
  return (
    <>
      <Heading title="只有一个地区超时，先别把所有 Prompt 重写一遍" />
      <ArtifactWindow x={48} y={103} w={700} h={151} title="边缘与 Region 证据关联" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "地区 / 网络 / 路由", w: 331, hue: "blue" },
            { text: "模型 / Skill / 工具结果 / 任务", w: 331, hue: "lavender" },
          ]}
        />
        <text x={65} y={232} fontSize={14}>
          同一工具在多地区都失败，与只在一个地区失败，需要不同的归因路径。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={300} w={700} h={141} title="针对区域性网络问题的改动" hue="sage">
        <SlotTape
          x={65}
          y={354}
          cells={[
            { text: "保持模型与 Skill 不变", w: 215, hue: "blue" },
            { text: "小范围验证路由补丁", w: 215, hue: "yellow" },
            { text: "成功率 + 时延一起看", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={417} fontSize={13}>
          边缘提供观测，平台团队关联证据、生成候选并决定是否采用。
        </text>
      </ArtifactWindow>
    </>
  );
}
function CacheEligibility() {
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          { label: "问题", value: "公开政策", tone: "accent" },
          { label: "权限与版本", value: "均匹配", tone: "sage" },
          { label: "路径", value: "就近返回", tone: "sage" },
        ]}
      />
      <IsoActorPlatform x={0} y={0} originX={133} originY={250} count={3} label="政策问答" />
      <IsoCubeBlock x={0} y={0} originX={400} originY={220} title="缓存" glyph="cache" spec="地区 / 版本匹配" tone="sage" />
      <IsoCubeBlock x={0} y={0} originX={645} originY={250} title="中心" glyph="db" spec="本次无需推理" tone="ghost" />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused
        points={[
          [-4.123109959700476, 4.283109959700476, 0],
          [-2.730392732195782, 0.4103927321957821, 0],
        ]}
      />
      <ArtifactWindow x={48} y={366} w={700} h={88} title="相似度只是候选，命中还必须符合复用边界" hue="sage">
        <SlotTape
          x={65}
          y={411}
          cellH={29}
          cells={[
            { text: "公开 / 幂等 / 低风险", w: 331, hue: "sage" },
            { text: "不包含个性化订单状态", w: 331, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <StageLegend x={48} y={474} items={[{ color: "#a6c8a3", label: "符合复用条件的请求与返回" }]} />
    </>
  );
}
function CacheKey() {
  return (
    <>
      <Heading title="向量接近，还需要同一身份范围与内容版本" />
      <ArtifactWindow x={48} y={103} w={700} h={272} title="语义缓存的完整匹配条件" hue="blue">
        <SlotTape
          x={65}
          y={159}
          cells={[
            { text: "租户", w: 165, hue: "blue" },
            { text: "权限域", w: 165, hue: "yellow" },
            { text: "地区", w: 165, hue: "sage" },
            { text: "语义候选", w: 167, hue: "lavender" },
          ]}
        />
        <SlotTape
          x={65}
          y={235}
          cells={[
            { text: "模型版本", w: 220, hue: "blue" },
            { text: "Prompt 版本", w: 220, hue: "lavender" },
            { text: "知识版本", w: 222, hue: "yellow" },
          ]}
        />
        <text x={65} y={334} fontSize={14}>
          再核 TTL、来源标记与失效规则，不让同一句问题绕过权限隔离。
        </text>
      </ArtifactWindow>
      <VerdictBadge x={48} y={430} ok={false} text="其他租户、实时订单或权限敏感答案 → 不共用该缓存" />
    </>
  );
}
function CacheInvalidation() {
  return (
    <>
      <MetricStrip
        x={48}
        y={18}
        items={[
          { label: "政策版本", value: "已经更新", tone: "yellow" },
          { label: "旧缓存", value: "拒绝命中", tone: "peach" },
          { label: "路径", value: "受控回源", tone: "sage" },
        ]}
      />
      <IsoActorPlatform x={0} y={0} originX={133} originY={250} count={3} label="政策问答" />
      <IsoCubeBlock x={0} y={0} originX={400} originY={220} title="缓存" glyph="cache" spec="旧版本已失效" tone="peach" />
      <IsoCubeBlock x={0} y={0} originX={645} originY={250} title="中心" glyph="db" spec="核对当前权威" tone="sage" />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused
        points={[
          [-4.123109959700476, 4.283109959700476, 0],
          [-2.730392732195782, 0.4103927321957821, 0],
        ]}
      />
      <IsoFlow
        originY={280}
        unit={25}
        arrow
        active
        paused
        points={[
          [0.4103927321957821, -2.730392732195782, 0],
          [4.150733916630136, -4.070733916630136, 0],
        ]}
      />
      <ArtifactWindow x={48} y={366} w={700} h={88} title="政策变更、撤权与断网：刷新、钉扎、激活与降级一起设计" hue="yellow">
        <SlotTape
          x={65}
          y={411}
          cellH={29}
          cells={[
            { text: "拿不到有效版本 → 回源或拒绝", w: 331, hue: "yellow" },
            { text: "不能为了命中率悄悄使用旧权限", w: 331, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <StageLegend x={48} y={474} items={[{ color: "#f0c6ae", label: "旧缓存不能满足本次请求" }]} />
    </>
  );
}
function AssetDistribution() {
  return (
    <>
      <Heading title="治理规则统一，不等于把所有数据复制到所有地区" />
      <ArtifactWindow x={48} y={103} w={700} h={151} title="全球一致的治理基线" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "版本 / 评审 / 发布流程", w: 331, hue: "blue" },
            { text: "核心 Skill / 基础安全规则", w: 331, hue: "sage" },
          ]}
        />
        <text x={65} y={231} fontSize={14}>
          执行点要能查到已激活版本，不只知道文件已经分发。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={299} w={700} h={142} title="按区域适配的数据与策略" hue="yellow">
        <SlotTape
          x={65}
          y={354}
          cells={[
            { text: "语言 / 知识 / 数据驻留", w: 331, hue: "yellow" },
            { text: "路由 / 缓存 / 保留 / 删除", w: 331, hue: "lavender" },
          ]}
        />
        <text x={65} y={416} fontSize={13}>
          版本钉扎、并发控制、断网降级和回滚共同约束状态外置。
        </text>
      </ArtifactWindow>
    </>
  );
}
function ContentWebMcp() {
  return (
    <>
      <Heading title="把内容转换好，与网站开放操作接口，是两件事" />
      <ArtifactWindow x={48} y={101} w={700} h={153} title="边缘内容转换" hue="blue">
        <SlotTape
          x={65}
          y={156}
          cells={[
            { text: "HTML", w: 215, hue: "blue" },
            { text: "转换为 Markdown", w: 215, hue: "sage" },
            { text: "Agent 消费的上下文", w: 232, hue: "yellow" },
          ]}
        />
        <text x={65} y={230} fontSize={13}>
          HTML 转 Markdown 已发布；摘要与向量索引需要企业自己的实现。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={299} w={700} h={142} title="WebMCP · 早期提案与浏览器试验" hue="lavender">
        <SlotTape
          x={65}
          y={354}
          cells={[
            { text: "网站注册结构化工具", w: 331, hue: "lavender" },
            { text: "Agent 按接口调用网站功能", w: 331, hue: "yellow" },
          ]}
        />
        <text x={65} y={417} fontSize={13}>
          支付和删除仍受各自授权机制约束，不存在自动统一的确认保证。
        </text>
      </ArtifactWindow>
    </>
  );
}
function SecurityLayers() {
  return (
    <>
      <Heading title="边缘过滤先挡一层，中心仍要看完整上下文" />
      <ArtifactWindow x={48} y={101} w={700} h={248} title="到达 Region 前的三层过滤" hue="blue">
        <SlotTape
          x={65}
          y={157}
          cells={[
            { text: "网络层", w: 150, hue: "blue" },
            { text: "吸收清洗 DDoS 攻击流量", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={220}
          cells={[
            { text: "应用层", w: 150, hue: "yellow" },
            { text: "WAF / Bot：请求规则与恶意爬虫", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={283}
          cells={[
            { text: "语义层", w: 150, hue: "lavender" },
            { text: "AI 护栏：直接注入与明显风险初筛", w: 512, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={389} w={700} h={86} title="Region：间接注入、复杂权限、行为分析与审计" hue="sage">
        <text x={65} y={446} fontSize={14}>
          检索内容与工具返回中的攻击，不能靠边缘初筛独自识别。
        </text>
      </ArtifactWindow>
    </>
  );
}
function SimulationFeedback({ paused }: { paused: boolean }) {
  return (
    <>
      <Heading title="上线前问“如果发生”，上线后看“实际发生了什么”" />
      <ArtifactWindow x={48} y={102} w={700} h={153} title="把真实网络条件补进下一轮仿真" hue="blue">
        <SlotTape
          x={65}
          y={157}
          cells={[
            { text: "假设超时与弱网", w: 215, hue: "blue" },
            { text: "上线后的地区分布", w: 215, hue: "yellow" },
            { text: "新场景与恢复策略", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={231} fontSize={14}>
          合成场景覆盖长尾；全球请求揭示真实断连、威胁、缓存和长尾等待。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={301} w={700} h={140} title="边缘与 Region 的联合验证" hue="sage">
        <SlotTape
          x={65}
          y={355}
          cells={[
            { text: "任务正确与完整输出", w: 331, hue: "sage" },
            { text: "区域时延 / 成本 / 安全边界", w: 331, hue: "yellow" },
          ]}
        />
        <text x={65} y={417} fontSize={13}>
          任一关键准入项不满足，都不能只凭中心仿真过关就扩大上线。
        </text>
      </ArtifactWindow>
    </>
  );
}
function EdgeGrayRelease() {
  return (
    <>
      <Heading title="真实流量不是随便试，先限定策略版本与影响范围" />
      <ArtifactWindow x={48} y={103} w={700} h={154} title="边缘版本提升路径" hue="blue">
        <SlotTape
          x={65}
          y={158}
          cells={[
            { text: "开发：检查候选", w: 215, hue: "blue" },
            { text: "灰度：限定请求规则", w: 215, hue: "yellow" },
            { text: "生产：验证后提升", w: 232, hue: "sage" },
          ]}
        />
        <text x={65} y={232} fontSize={14}>
          路由、缓存与安全补丁经规则、审核或评测后，再进入真实小流量。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={301} w={700} h={141} title="观察与恢复" hue="yellow">
        <SlotTape
          x={65}
          y={356}
          cells={[
            { text: "成功 / 质量 / 时延 / 成本 / 安全", w: 331, hue: "yellow" },
            { text: "异常 → 切回上一配置版本", w: 331, hue: "peach" },
          ]}
        />
        <text x={65} y={417} fontSize={13}>
          采集最小化、匿名化、访问控制与数据驻留贯穿整个验证过程。
        </text>
      </ArtifactWindow>
    </>
  );
}
function MaturityStages() {
  return (
    <>
      <Heading title="先解决当前的全球化阻碍，不必一开始就边缘原生" />
      <ArtifactWindow x={48} y={103} w={700} h={249} title="部署的三阶段，不是强制升级路线" hue="blue">
        <SlotTape
          x={65}
          y={159}
          cells={[
            { text: "阶段一", w: 150, hue: "blue" },
            { text: "接入加速与安全 → 区域基线、效果与带宽", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={222}
          cells={[
            { text: "阶段二", w: 150, hue: "yellow" },
            { text: "迁适合的缓存与预处理 → 核算卸载与新增成本", w: 512, hue: "paper" },
          ]}
        />
        <SlotTape
          x={65}
          y={285}
          cells={[
            { text: "阶段三", w: 150, hue: "sage" },
            { text: "两级运行时 → 权威、状态、版本与容灾契约", w: 512, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={48} y={392} w={700} h={82} title="部署先回应当前业务的空间与资源约束" hue="lavender">
        <text x={65} y={446} fontSize={14}>
          先问用户在哪、瓶颈在哪，再决定需要哪一段部署。
        </text>
      </ArtifactWindow>
    </>
  );
}

function CapabilityBoundary() {
  return (
    <>
      <Heading title="爬虫从识别到付费，每一层都有独立的契约" />
      <ArtifactWindow x={48} y={102} w={700} h={152} title="AI 爬虫访问生命周期" hue="blue">
        <SlotTape
          x={65}
          y={157}
          cells={[
            { text: "识别 / 观察 / 拦截", w: 165, hue: "blue" },
            { text: "Bot Auth 身份认证", w: 165, hue: "yellow" },
            { text: "Crawl Control 控制", w: 165, hue: "sage" },
            { text: "Pay Per Crawl 计费", w: 167, hue: "lavender" },
          ]}
        />
        <text x={65} y={230} fontSize={14}>
          身份、可访问内容与商业约定分别核对，不把其中一个成功当成全部完成。
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={48} y={298} w={700} h={145} title="按能力成熟度划清实施范围" hue="yellow">
        <SlotTape
          x={65}
          y={350}
          cells={[
            { text: "平台基础能力", w: 215, hue: "blue" },
            { text: "企业缓存与版本策略", w: 215, hue: "yellow" },
            { text: "WebMCP 试验接口", w: 232, hue: "lavender" },
          ]}
        />
        <text x={65} y={417} fontSize={13}>
          加速、安全、转换与灰度可作基础；匹配规则与一致激活仍需单独实现。
        </text>
      </ArtifactWindow>
    </>
  );
}

function EdgeMaturity() {
  return (
    <>
      <Heading title="部署拓扑与优化成熟度，是两条独立的尺" sub="看边缘证据如何进入发布与策略决策，不把所有业务推向最高一级" />
      <DiagramZone x={48} y={345} w={162} h={125} title="L1 · 直连" hue="paper">
        <text x={64} y={393} fontSize={13}>
          Region 完成任务
        </text>
        <text x={64} y={422} fontSize={13}>
          用户主要在同区
        </text>
        <text x={64} y={451} fontSize={13}>
          暂不加边缘层
        </text>
      </DiagramZone>
      <DiagramZone x={228} y={295} w={162} h={175} title="L2 · 独立看板" hue="blue">
        <text x={244} y={343} fontSize={13}>
          接入加速与安全
        </text>
        <text x={244} y={375} fontSize={13}>
          单独观察边缘指标
        </text>
        <text x={244} y={407} fontSize={13}>
          尚未进入发布门禁
        </text>
        <text x={244} y={439} fontSize={13}>
          可观察，未强制
        </text>
      </DiagramZone>
      <DiagramZone x={408} y={245} w={162} h={225} title="L3 · 联合准入" hue="yellow">
        <text x={424} y={294} fontSize={13}>
          指标进入 Release
        </text>
        <text x={424} y={326} fontSize={13}>
          正确性 + 地区 P95
        </text>
        <text x={424} y={358} fontSize={13}>
          缓存与安全门槛
        </text>
        <text x={424} y={390} fontSize={13}>
          不达标就阻断提升
        </text>
        <text x={424} y={422} fontSize={13}>
          版本与策略绑定
        </text>
      </DiagramZone>
      <DiagramZone x={588} y={195} w={162} h={275} title="L4 · 受控反馈" hue="sage">
        <text x={604} y={252} fontSize={13}>
          轨迹驱动策略候选
        </text>
        <text x={604} y={294} fontSize={13}>
          路由、缓存与安全
        </text>
        <text x={604} y={336} fontSize={13}>
          灰度验证后采用
        </text>
        <text x={604} y={378} fontSize={13}>
          异常按版本回滚
        </text>
        <text x={604} y={420} fontSize={13}>
          全程保留采用依据
        </text>
      </DiagramZone>
    </>
  );
}

export const pages: IllustrationPages = {
  "llm-ch24-overview": [{ label: "跨洋体验与中心边缘协作五个可点击问题入口", render: (_paused, select) => <Overview select={select} /> }],
  "llm-ch24-runtime": [
    { label: "端到端七类等待与边缘主要改善的网络传输段", render: () => <LatencyDecomposition /> },
    { label: "事实权威授权副作用驻留恢复共同决定就地或回源", render: () => <PlacementBoundary /> },
    { canvas: "iso", label: "EdgeFunction 轻量前置与 RegionFunction 有状态深度分工", render: () => <TwoLevelRuntime /> },
  ],
  "llm-ch24-measure": [
    { label: "全球分区域时延完整性安全与 Region 任务联合准入", render: () => <GlobalMetrics /> },
    { label: "Token 带宽节省与边缘请求计算治理新增总成本", render: () => <FullCost /> },
    { label: "边缘区域外部环境关联 Region 轨迹后归因路由补丁", render: () => <RegionalAttribution /> },
  ],
  "llm-ch24-cache": [
    { canvas: "iso", label: "公开政策可缓存与个人订单实时事实必须回源对照", render: () => <CacheEligibility /> },
    { label: "语义候选结合租户权限地区模型提示知识版本缓存键", render: () => <CacheKey /> },
    { canvas: "iso", label: "政策更新撤权断网时缓存刷新激活失效和安全回源", render: () => <CacheInvalidation /> },
  ],
  "llm-ch24-assets": [
    { label: "全球统一资产治理版本激活与区域驻留 Context 变体", render: () => <AssetDistribution /> },
    { label: "HTML 转 Markdown 参考摘要索引与实验 WebMCP 边界", render: () => <ContentWebMcp /> },
    { label: "边缘 DDoS WAF 语义初筛与 Region 完整授权安全联动", render: () => <SecurityLayers /> },
    { label: "爬虫识别认证访问控制计费与平台企业试验能力分层", render: () => <CapabilityBoundary /> },
  ],
  "llm-ch24-rollout": [
    { label: "上线前仿真生产边缘真实观测与参数回流新场景", render: (paused) => <SimulationFeedback paused={paused} /> },
    { label: "开发灰度生产版本提升与任务质量全成本联合检查", render: () => <EdgeGrayRelease /> },
    { label: "边缘基础增强部分能力与两级运行时三个最低充分阶段", render: () => <MaturityStages /> },
    { label: "L1直连L2独立看板L3联合发布准入L4灰度验证反馈", render: () => <EdgeMaturity /> },
  ],
};

for (const set of Object.values(pages))
  for (const page of set) {
    const draw = page.render;
    page.render = (paused, select) => (
      <g className="golden-ch24">
        <style>{`.golden-ch24 path[marker-end]{filter:none}.golden-ch24 text[font-size="10.5"],.golden-ch24 text[font-size="10.8"],.golden-ch24 text[font-size="11"],.golden-ch24 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(paused, select)}
      </g>
    );
  }
