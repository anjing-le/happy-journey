import type { Lesson } from "../../types";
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
  IsoActorPlatform,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  type IllustrationPages,
  type SelectLesson
} from "../shared";
export const sourceUrls: string[] = [
  "https://aliyun.github.io/ai-agent-handbook/cases/",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/minimax.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/shinewing.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/bilibili.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/topsports.html",
];
export const lessons:Lesson[] = [
  {id:"ch28-overview",title:"本章导读",scene:"llm-ch28-overview",isOverview:true,
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/",steps:[
    {title:"客户、内容、办公与门店，四种约束不能用同一套答案",anchor:"海量对话写入",
     lead:"四种业务瓶颈，决定四种能力与完成证据。",
     points:[
      {label:"记忆数据",text:"MiniMax 聚焦对话数据存取与潮汐负载"},
      {label:"企业协同",text:"信永中和连接统一入口、专业 Agent 与系统"},
      {label:"内容零售",text:"B 站提取群体洞察，滔搏交付可执行经营动作"},
     ],takeaway:"按业务瓶颈选择机制，验收数据、专业任务、洞察和经营结果。"},
   ]},
  {id:"ch28-minimax",title:"28.1 长周期记忆底座",scene:"llm-ch28-minimax",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/minimax.html",steps:[
    {title:"多模态对话越存越多，单主写入与大字段同时承压",anchor:"共享存储扩展",
     lead:"MiniMax 案例先解决数据承载，不直接等于记忆推理质量。",
     points:[
      {label:"业务压力",text:"角色模板、对话、音视频等数据持续增长"},
      {label:"写入扩展",text:"PolarDB Limitless 多主把写入分散到 Shard"},
      {label:"在线迭代",text:"分布式 DDL 支持不停服的表结构演进"},
     ],takeaway:"先解除写入和大字段瓶颈，再评价记忆选择与召回。",animated:true},
    {title:"计算所有权变化，不必每次搬走物理数据",anchor:"大字段局部改",
     lead:"共享存储让弹性主要调整计算与分区所有权。",
     points:[
      {label:"峰谷矛盾",text:"峰值保障与低谷闲置成本需要同时处理"},
      {label:"解耦机制",text:"PolarStore 承载共享数据，计算节点按负载调整"},
      {label:"状态迁移",text:"保留元数据与事务边界，避免把扩容当零成本"},
     ],takeaway:"扩容要保事务与元数据一致，不把共享存储当零成本。",animated:true},
    {title:"大字段优化与冷热分层，处理两类不同瓶颈",anchor:"数据记忆分验",
     lead:"活跃对话要快，低频历史可用另一种成本与延迟。",
     points:[
      {label:"大字段",text:"列存布局、局部更新与网络优化减少处理开销"},
      {label:"高频点查",text:"按用户拉对话流依赖异步执行与缓存"},
      {label:"冷热区分",text:"热数据响应与冷历史检索不应混成一个 SLO"},
     ],takeaway:"热路径优化与历史分层分别定延迟、访问和成本目标。",animated:true},
    {title:"数据库吞吐提高，仍要另验记忆是否读对",anchor:"统一专业入口",
     lead:"数据性能与业务记忆正确性需要两套验收。",
     points:[
      {label:"数据基线",text:"同规模、同读写分布与同峰谷下比较延迟事务成本"},
      {label:"记忆质量",text:"另查选择、召回、理解与及时遗忘是否正确"},
     ],takeaway:"同数据、同峰谷比较数据库；记忆正确性另设题目。",animated:true},
   ]},
  {id:"ch28-shinewing",title:"28.2 办公多智能体",scene:"llm-ch28-shinewing",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/shinewing.html",steps:[
    {title:"专业服务员工需要统一入口，也需要专业能力分工",anchor:"工时读写边界",
     lead:"AgentCore 组织专业 Agent，业务方负责场景与集成。",
     points:[
      {label:"角色分工",text:"知识制度、OA、企业查询和文档辅助分别承担任务"},
      {label:"统一入口",text:"管理 Agent 识别任务，复杂时拆解和汇总"},
      {label:"责任边界",text:"企业规划知识与系统，平台方提供技术支持"},
     ],takeaway:"共享资产先配版本和岗位权限，再开放给专业 Agent。"},
    {title:"从制度问答到工时填报，读与写需要不同核验",anchor:"模型网关策略",
     lead:"系统通过 MCP 开放能力，动作仍在授权范围内发生。",
     points:[
      {label:"只读查询",text:"制度知识、工时和企业信息各有来源"},
      {label:"写入服务",text:"工时填报要关联员工身份、目标与操作记录"},
      {label:"实际验收",text:"读回 OA 结果，不能用对话回执代替成功"},
     ],takeaway:"企业身份必须传到具体调用，不能靠模型自称员工。"},
    {title:"AI 网关统一模型入口，集中处理稳定性与成本",anchor:"上线阶段分清",
     lead:"路由、认证、限流、敏感防护与用量归因共同实施。",
     points:[
      {label:"多模型",text:"主模型延迟或异常时按策略选择备用"},
      {label:"用量成本",text:"按部门、Agent 与模型统计调用和 Token"},
      {label:"安全审计",text:"身份权限、数据保护与过程记录关联"},
     ],takeaway:"备用模型先过业务回归，才进入自动切换策略。",animated:true},
    {title:"最后一周联调上线，不代表整个项目只花一周",anchor:"多模态实体化",
     lead:"实施时间与业务收益需分清前期准备与最终联调阶段。",
     points:[
      {label:"已报告",text:"一周指最终上线阶段的联调、配置与测试"},
      {label:"已有结果",text:"统一企业入口和多类办公能力逐步形成"},
      {label:"后续方向",text:"跨系统协同、经营分析等仍含探索计划"},
      {label:"指标范围",text:"缺少统一节时比例时，需按场景另验"},
     ],takeaway:"上线周期按阶段计，任务效果按场景验证。"},
   ]},
  {id:"ch28-bilibili",title:"28.3 全域内容洞察",scene:"llm-ch28-bilibili",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/bilibili.html",steps:[
    {title:"内容中的品牌反馈，不会自动变成标准商业实体",anchor:"大小模型分工",
     lead:"视频与互动先结构化，再形成群体层面的商业洞察。",
     points:[
      {label:"多模态",text:"ASR、关键帧 OCR 与多模态模型提取语义"},
      {label:"标签体系",text:"类目、属性、属性值和品牌 SPU 共同描述"},
      {label:"实体挂靠",text:"非标准名称对齐到标准产品库"},
     ],takeaway:"先做标准实体对齐，再看群体洞察是否支撑营销动作。"},
    {title:"大小模型分工：大模型探索语义，小模型处理高频任务",anchor:"评论过滤流水",
     lead:"按内容体裁与商业标签形成 M×N 洞察矩阵。",
     points:[
      {label:"大模型",text:"挖掘标签体系与处理复杂多模态语义"},
      {label:"小模型",text:"在实体抽取、过滤和匹配等任务控制成本延迟"},
      {label:"底座服务",text:"训练推理调度与数据库模型算子各有层次"},
     ],takeaway:"过滤、实体抽取与复杂语义分别验收，不设一个总准确率。"},
    {title:"评论先过滤，再关联实体，最后挖意图和属性",anchor:"库内实体挂靠",
     lead:"减少无关内容进入昂贵分析，把预算用到相关材料。",
     points:[
      {label:"商业过滤",text:"轻量 NLP 筛可能涉及品牌与产品的文本"},
      {label:"语义关联",text:"识别类目、品牌、SPU 及其关系"},
      {label:"高阶挖掘",text:"群体兴趣、购买意愿与关注属性结构化"},
      {label:"错误传播",text:"检查过滤漏召回与下游误识别"},
     ],takeaway:"轻筛漏召回会传到下游，阈值按真实相关评论验证。"},
    {title:"库内模型算子减少搬运，不代表整条链路无出域",anchor:"门店能力复用",
     lead:"标准实体对齐与群体洞察应分别验证。",
     points:[
      {label:"库内路径",text:"SQL 调用模型算子完成产品类目与实体挂靠"},
      {label:"外部协同",text:"同时联动通用大模型，需核实具体数据流"},
      {label:"落地应用",text:"哔哩指数、选 UP 主、洞察报告等使用此体系"},
     ],takeaway:"营销讨论不是成交记录，转化结论必须接业务事实。"},
   ]},
  {id:"ch28-topsports",title:"28.4 零售能力运营",scene:"llm-ch28-topsports",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-28/topsports.html",steps:[
    {title:"平台管资源与协作，零售经验决定专业能力",anchor:"先核训练原因",
     lead:"共享资产支撑岗位分工，门店授权保留边界。",
     points:[
      {label:"共用底座",text:"知识、数据、MCP 与 API 避免每项目重接"},
      {label:"岗位能力",text:"经营、商品、陪练、会员、营销各有职责"},
      {label:"资源边界",text:"Workspace、角色和凭证限定本店授权范围"},
      {label:"业务责任",text:"什么算合格、何时人确认仍由企业定义"},
     ],takeaway:"能力可跨场景复用，门店数据权限始终按角色限定。"},
    {title:"销量偏差不等于员工不会卖，练货前先核实原因",anchor:"店长确认行动",
     lead:"先确认真实训练需求，再让商品和陪练能力接力。",
     points:[
      {label:"分析提示",text:"经营 Agent 发现销售偏差，现场确认需求"},
      {label:"训练依据",text:"商品 Agent 提供资料、卖点与搭配"},
      {label:"练习反馈",text:"陪练互动后安排补练，并观察实际服务表现"},
      {label:"规模边界",text:"案例单月练货数与商品数只代表使用规模"},
     ],takeaway:"训练次数只代表使用，改善必须回到实际服务表现。"},
    {title:"线索与周末经营，交给店长的是准备好的行动",anchor:"能力经营双环",
     lead:"AI 串联分析准备，人确认并执行，业务反馈回到下一轮。",
     points:[
      {label:"线索准备",text:"经营会员筛顾客，商品匹配，营销备沟通"},
      {label:"门店计划",text:"结合经营、库存与会员，允许追问修改"},
      {label:"权限限制",text:"共享能力不等于跨门店共享数据"},
     ],takeaway:"店长确认客户维护动作，反馈再进入下一轮经营分析。"},
    {title:"AgentLoop 改能力，Business Loop 验证经营结果",anchor:"回看案例导读",
     lead:"业务、IT 与 AI 共同运营，低价值场景允许退出。",
     points:[
      {label:"业务",text:"定义目标、验收与长期场景负责人"},
      {label:"IT 与 AI",text:"系统权限稳定性、工程资产评测与版本优化"},
      {label:"能力沉淀",text:"SOP Skill 明确条件、工具、异常与人工点"},
      {label:"持续衡量",text:"采用、正确率、接管、耗时、成本与业务执行"},
     ],takeaway:"低价值场景退出，失败样本进入下一版能力评测。"},
   ]},
];
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="数据、专业责任、商业语义、门店行动，瓶颈各在哪？" sub="先找到业务真正卡住的一环，再决定共享什么、隔离什么、怎样验收" />
      <ArtifactWindow x={65} y={100} w={670} h={96} title="四家企业 · 四种首要约束">
        <SlotTape
          x={88}
          y={143}
          cellH={30}
          cells={[
            { text: "持续写入", w: 150, hue: "blue" },
            { text: "专业权限", w: 150, hue: "lavender" },
            { text: "语义挂靠", w: 150, hue: "yellow" },
            { text: "现场执行", w: 150, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={55} y={235} w={320} h={78} title="对话越多，怎样避免单写点卡住？" sub="MiniMax · 大字段与计算弹性" hue="blue" active onClick={() => select?.("ch28-minimax")} />
      <Card x={425} y={235} w={320} h={78} title="一个入口，能否仍守住专业权限？" sub="信永中和 · 资产与模型治理" hue="lavender" active onClick={() => select?.("ch28-shinewing")} />
      <Card x={55} y={350} w={320} h={78} title="一句“尼康 Z5”，怎样接到商品库？" sub="哔哩哔哩 · 多模态商业洞察" hue="yellow" active onClick={() => select?.("ch28-bilibili")} />
      <Card x={425} y={350} w={320} h={78} title="分析做完了，门店下一步做什么？" sub="滔搏 · 岗位协作与经营闭环" hue="sage" active onClick={() => select?.("ch28-topsports")} />
      <Caption y={472}>吞吐、问答、洞察、经营结果，分别需要不同的完成证据</Caption>
    </>
  );
}
const xy = (x: number, y: number): [number, number, number] => [(y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)), (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)), 0];
function MiniMax({ step, paused = true }: { step: number; paused?: boolean }) {
  const spread = step > 0;
  return (
    <>
      <MetricStrip
        x={40}
        items={[
          { label: "访问特征", value: step === 0 ? "单点写入承压" : "分区分摊写入", tone: step === 0 ? "peach" : "sage" },
          { label: "数据形态", value: "对话 + JSON / Blob" },
          { label: "弹性对象", value: spread ? "计算所有权" : "固定计算规模" },
          { label: "历史管理", value: step > 1 ? "冷热分层方向" : "活跃对话优先" },
        ]}
      />
      <text x={400} y={97} textAnchor="middle" fontSize={18} fontWeight={750}>
        {["大量用户同时写，对话表先卡在单主", "计算节点接手分区，共享物理数据仍在原处", "局部改字段，别让一小处修改搬运整个大对象", "同样的访问分布下，分别验收数据库与记忆"][step]}
      </text>
      <IsoActorPlatform x={xy(155, 228)[0]} y={xy(155, 228)[1]} originY={280} unit={25} count={5} label="对话用户" />
      <IsoFlow points={[xy(195, 222), xy(280, 222)]} originY={280} unit={25} arrow active paused={paused} />
      <IsoCubeBlock
        x={xy(345, 230)[0]}
        y={xy(345, 230)[1]}
        originY={280}
        unit={25}
        dx={2}
        dy={2}
        title={spread ? "分区计算 A" : "单主写入"}
        glyph="server"
        spec={spread ? "Shard 所有权 A" : "写入集中"}
        tone={spread ? "accent" : "peach"}
      />
      {spread && (
        <>
          <IsoCubeBlock x={xy(615, 230)[0]} y={xy(615, 230)[1]} originY={280} unit={25} dx={2} dy={2} title="分区计算 B" glyph="server" spec="新增计算，不复制全库" tone="sage" />
          <IsoFlow points={[xy(193, 214), xy(210, 150), xy(685, 150), xy(685, 230), xy(660, 230)]} originY={280} unit={25} arrow active paused={paused} />
        </>
      )}
      <IsoCubeBlock x={xy(480, 370)[0]} y={xy(480, 370)[1]} originY={280} unit={25} dx={3.6} dy={2} title="PolarStore" glyph="db" sub="共享物理存储" tone="lavender" />
      <IsoFlow points={[xy(345, 275), xy(345, 352), xy(405, 352)]} originY={280} unit={25} arrow active paused={paused} />
      {spread && <IsoFlow points={[xy(615, 275), xy(615, 352), xy(555, 352)]} originY={280} unit={25} arrow active paused={paused} />}
      {step === 0 && <VerdictBadge x={515} y={180} ok={false} text="峰值保障，低谷也付固定成本" />}
      {step === 1 && <VerdictBadge x={285} y={432} ok text="元数据与事务状态仍要协调" />}
      {step === 2 && (
        <ArtifactWindow x={60} y={310} w={245} h={122} title="JSON 局部更新" hue="yellow">
          <text x={80} y={363} fontSize={13}>
            角色模板 / 多模态引用不动
          </text>
          <text x={80} y={393} fontSize={13}>
            只更新当前对话字段
          </text>
          <text x={80} y={419} fontSize={12}>
            冷热分层另定访问与成本目标
          </text>
        </ArtifactWindow>
      )}
      {step === 3 && <>
        <IsoCubeBlock x={xy(155,370)[0]} y={xy(155,370)[1]} originY={280} unit={25} dx={2} dy={2} title="记忆使用" glyph="memory" spec="选择 / 召回 / 遗忘另验" tone="sage"/>
        <IsoFlow points={[xy(405,370),xy(220,370),xy(200,370)]} originY={280} unit={25} arrow active paused={paused} marbleFill="#a6c8a3"/>
      </>}
      <StageLegend
        x={42}
        items={[
          { label: "对话读写", color: "#f3d478" },
          { label: "共享存储不等于共享计算", color: "#c7b5dc" },
        ]}
      />
    </>
  );
}
function ShineWing({ step, paused = true }: { step: number; paused?: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="统一入口消除选助手的负担，专业边界仍在" sub="企业提供场景、知识与系统集成，平台提供 AgentCore 和统一模型入口" />
        <Card x={270} y={105} w={260} h={60} title="管理 Agent" sub="识别、拆解、分派、汇总" hue="lavender" />
        <Arrow
          points={[
            [400, 165],
            [400, 210],
          ]}
        />
        <SlotTape
          x={65}
          y={215}
          cellH={56}
          cells={[
            { text: "制度知识", sub: "企业制度库", w: 160, hue: "blue" },
            { text: "OA 服务", sub: "工时查填", w: 160, hue: "yellow" },
            { text: "企业信息", sub: "关联与风险", w: 160, hue: "sage" },
            { text: "文档辅助", sub: "总结与汇报", w: 160, hue: "lavender" },
          ]}
        />
        <ArtifactWindow x={100} y={345} w={600} h={88} title="同一份资产目录，按岗位授予可用部分">
          <text x={125} y={402} fontSize={14}>
            模型 / MCP Server / Skill / 模板：版本、审核、权限、分发
          </text>
        </ArtifactWindow>
        <Caption y={471}>“统一管理”不能变成“所有 Agent 共用全部数据与凭证”</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="查工时与填工时，凭同一套身份接到不同动作" sub="内部系统通过 MCP 暴露能力，动作范围不能由对话里的自称决定" />
        <ArtifactWindow x={55} y={112} w={310} h={275} title="工时服务 · 当前员工" hue="blue">
          <text x={80} y={169} fontSize={14}>
            身份：经过企业认证的员工
          </text>
          <SlotTape
            x={80}
            y={194}
            cellH={42}
            cells={[
              { text: "员工 ID", w: 125, hue: "blue" },
              { text: "日期范围", w: 125, hue: "yellow" },
            ]}
          />
          <Card x={80} y={290} w={250} h={64} title="只读查询" sub="返回本人获准查看的记录" hue="blue" />
        </ArtifactWindow>
        <ArtifactWindow x={435} y={112} w={310} h={275} title="填报动作 · 有状态写入" hue="peach">
          <text x={460} y={169} fontSize={14}>
            目标：员工、日期、项目、工时
          </text>
          <SlotTape
            x={460}
            y={194}
            cellH={42}
            cells={[
              { text: "限定字段", w: 125, hue: "peach" },
              { text: "授权操作", w: 125, hue: "yellow" },
            ]}
          />
          <Card x={460} y={290} w={250} h={64} title="身份随调用传递" sub="谁、何时、通过哪个 Agent 操作" hue="sage" />
        </ArtifactWindow>
        <VerdictBadge x={195} y={426} ok={false} text="会查，不代表能代任何人填报" />
        <Caption y={472}>专业知识与业务记录由企业维护，平台不接管专业判断责任</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <MetricStrip
          x={40}
          items={[
            { label: "模型入口", value: "认证与限流" },
            { label: "切换条件", value: "延迟 / 异常" },
            { label: "成本归属", value: "部门 · Agent · 模型" },
            { label: "备用能力", value: "单独验证" },
          ]}
        />
        <IsoCubeBlock x={xy(155, 245)[0]} y={xy(155, 245)[1]} originY={280} unit={25} title="专业 Agent" glyph="cpu" spec="任务与身份" tone="lavender" />
        <IsoCubeBlock x={xy(400, 245)[0]} y={xy(400, 245)[1]} originY={280} unit={25} title="AI 网关" glyph="shield" spec="认证 / 配额 / 敏感防护" tone="yellow" />
        <IsoCubeBlock x={xy(650, 220)[0]} y={xy(650, 220)[1]} originY={280} unit={25} title="主模型" glyph="model" spec="正常路径" tone="sage" />
        <IsoCubeBlock x={xy(650, 380)[0]} y={xy(650, 380)[1]} originY={280} unit={25} title="备用模型" glyph="model" spec="满足预定策略才切换" tone="accent" />
        <IsoFlow points={[xy(205, 245), xy(350, 245)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(450, 235), xy(595, 220)]} originY={280} unit={25} arrow active paused={paused} />
        <IsoFlow points={[xy(450, 265), xy(515, 330), xy(600, 380)]} originY={280} unit={25} arrow active paused={paused} dashed />
        <ArtifactWindow x={70} y={355} w={375} h={77} title="统一审计">
          <text x={90} y={408} fontSize={13}>
            调用记录与部门成本关联，不把 Token 当办公收益
          </text>
        </ArtifactWindow>
        <StageLegend
          x={40}
          items={[
            { label: "正常调用", color: "#f3d478" },
            { label: "策略允许的备用路径", color: "#a6c8a3" },
          ]}
        />
      </>
    );
  return (
    <>
      <Heading title="最后一周联调上线，前面的建设并没有消失" sub="知识梳理、技术验证与系统对接，和最后的配置、测试、上线是不同工作" />
      <SlotTape
        x={62}
        y={125}
        cellH={60}
        cells={[
          { text: "业务规划", sub: "需求与边界", w: 164, hue: "blue" },
          { text: "知识与系统", sub: "企业准备", w: 164, hue: "lavender" },
          { text: "联调配置", sub: "关键上线周", w: 164, hue: "yellow" },
          { text: "测试发布", sub: "上线核验", w: 164, hue: "sage" },
        ]}
      />
      <ArtifactWindow x={70} y={275} w={310} h={141} title="已上线的工作入口" hue="sage">
        <text x={95} y={333} fontSize={14}>
          统一企业入口与部分办公能力
        </text>
        <text x={95} y={373} fontSize={13}>
          知识查询、工时服务、企业信息
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={275} w={310} h={141} title="继续建设的方向" hue="yellow">
        <text x={450} y={333} fontSize={14}>
          更深的跨系统协同与经营分析
        </text>
        <text x={450} y={373} fontSize={13}>
          每项仍要定义专业验收与责任
        </text>
      </ArtifactWindow>
      <Caption y={472}>周期按阶段计，效果按任务计；上线不直接等于专业服务质量改善</Caption>
    </>
  );
}
function Bilibili({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="“尼康 Z5”先还原成实体，才可能汇成商业洞察" sub="公开视频与互动做去标识化的群体分析，讨论意向不是某个人真实购买" />
        <ArtifactWindow x={55} y={110} w={310} h={200} title="多模态内容" hue="blue">
          <text x={80} y={166} fontSize={14}>
            语音：这台尼康 Z5 防抖怎么样？
          </text>
          <SlotTape
            x={80}
            y={195}
            cellH={44}
            cells={[
              { text: "ASR 转写", w: 125, hue: "blue" },
              { text: "关键帧 OCR", w: 125, hue: "yellow" },
            ]}
          />
          <text x={80} y={283} fontSize={13}>
            视觉 / 音频语义补足文字线索
          </text>
        </ArtifactWindow>
        <Arrow
          points={[
            [365, 210],
            [435, 210],
          ]}
        />
        <ArtifactWindow x={435} y={110} w={310} h={200} title="CPV 与商品标准库" hue="sage">
          <text x={460} y={166} fontSize={14}>
            类目：相机　品牌：尼康
          </text>
          <text x={460} y={206} fontSize={14}>
            SPU：尼康 Z5 微单相机
          </text>
          <text x={460} y={246} fontSize={14}>
            属性：防抖　属性值：机身防抖
          </text>
          <text x={460} y={282} fontSize={12}>
            非标准表达 → 可聚合的标准实体
          </text>
        </ArtifactWindow>
        <SlotTape
          x={100}
          y={365}
          cellH={46}
          cells={[
            { text: "视频", w: 150, hue: "blue" },
            { text: "图文", w: 150, hue: "yellow" },
            { text: "直播", w: 150, hue: "sage" },
            { text: "音频", w: 150, hue: "lavender" },
          ]}
        />
        <Caption y={471}>商业标签维度 × 内容体裁，组成覆盖多种内容的洞察矩阵</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="大模型处理复杂语义，小模型接高频窄任务" sub="生成标签、提取实体、对齐标准库，各自需要不同训练与执行位置" />
        <DiagramZone x={55} y={115} w={320} h={294} title="复杂语义与标签探索" hue="lavender">
          <ArtifactWindow x={77} y={157} w={275} h={116} title="通用多模态模型">
            <text x={97} y={213} fontSize={13}>
              视频片段 + 文本 + 音频
            </text>
            <text x={97} y={248} fontSize={13}>
              推导标签维度与语义候选
            </text>
          </ArtifactWindow>
          <Card x={87} y={318} w={255} h={62} title="产出语义中间结果" sub="进入下一段标准化处理" hue="lavender" />
        </DiagramZone>
        <DiagramZone x={425} y={115} w={320} h={294} title="高频提取与标准实体挂靠" hue="sage">
          <ArtifactWindow x={447} y={157} w={275} h={116} title="领域小模型">
            <text x={467} y={213} fontSize={13}>
              BGE / RoBERTa 等按任务分工
            </text>
            <text x={467} y={248} fontSize={13}>
              实体识别、匹配与轻量过滤
            </text>
          </ArtifactWindow>
          <Card x={457} y={318} w={255} h={62} title="数据库模型算子" sub="SQL 就近处理已有数据" hue="sage" />
        </DiagramZone>
        <Caption y={472}>训练与推理调度是底座；数据库中的模型算子是具体任务执行位置</Caption>
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="大多数评论没有商业信息，先过滤再深入" sub="轻量筛选减少昂贵分析；漏掉相关评论会让后续洞察无从补救" />
        <ArtifactWindow x={55} y={112} w={690} h={100} title="原始评论流">
          <SlotTape
            x={78}
            y={156}
            cellH={32}
            cells={[
              { text: "哈哈哈", w: 124, hue: "muted" },
              { text: "好看", w: 124, hue: "muted" },
              { text: "续航多久", w: 124, hue: "yellow" },
              { text: "多少钱", w: 124, hue: "yellow" },
              { text: "路过", w: 124, hue: "muted" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 212],
            [400, 255],
          ]}
        />
        <Card x={260} y={260} w={280} h={58} title="BGE + BiLSTM 轻量筛选" sub="可能涉及品牌或产品才深入" hue="blue" />
        <Arrow
          points={[
            [400, 318],
            [400, 350],
          ]}
        />
        <SlotTape
          x={85}
          y={355}
          cellH={54}
          cells={[
            { text: "实体关系", sub: "类目 / 品牌 / SPU", w: 210, hue: "blue" },
            { text: "意图提取", sub: "关注 / 比较 / 购买意愿", w: 210, hue: "yellow" },
            { text: "属性归因", sub: "电池 / 价格等群体关注", w: 210, hue: "sage" },
          ]}
        />
        <Caption y={472}>过滤召回与下游识别分开评估；“无商业信息占多数”不是固定阈值</Caption>
      </>
    );
  return (
    <>
      <Heading title="库内挂靠缩短搬运路径，完整链路仍要核对数据去向" sub="PolarDB for AI 的 SQL 模型调用处理标准实体对齐，复杂语义仍可能联动外部模型" />
      <ArtifactWindow x={55} y={112} w={690} h={154} title="库内语义算子" hue="blue">
        <text x={80} y={170} fontFamily="monospace" fontSize={14}>
          PREDICT MODEL _polar4ai_cpv_agent
        </text>
        <text x={80} y={208} fontSize={14}>
          输入：非标准商品名称与内容语义
        </text>
        <text x={80} y={243} fontSize={14}>
          输出：可挂靠标准商品库的结构化结果
        </text>
      </ArtifactWindow>
      <Card x={65} y={326} w={205} h={78} title="哔哩指数 / 洞察报告" sub="看群体关注与品牌趋势" hue="yellow" />
      <Card x={300} y={326} w={205} h={78} title="AI 选 UP 主" sub="看内容与商业需求匹配" hue="sage" />
      <Card x={535} y={326} w={205} h={78} title="品牌搜索词与线索" sub="看可采取的营销动作" hue="lavender" />
      <VerdictBadge x={210} y={422} ok={false} text="讨论 → 意向，不自动推出成交" />
      <Caption y={474}>语义识别、营销触达、真实转化，应保留各自独立的证据链</Caption>
    </>
  );
}
function Topsports({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="岗位 Agent 复用零售能力，权限按门店和角色裁切" sub="数据与系统接一次，技能可复用，但本店授权范围不会随共享能力一起扩大" />
        <SlotTape
          x={70}
          y={112}
          cellH={44}
          cells={[
            { text: "知识 / 业务数据", w: 220, hue: "blue" },
            { text: "MCP / API", w: 220, hue: "blue" },
            { text: "凭证 / Workspace", w: 220, hue: "yellow" },
          ]}
        />
        <Arrow
          points={[
            [400, 156],
            [400, 205],
          ]}
        />
        <ArtifactWindow x={100} y={210} w={600} h={103} title="可复用 Skills" hue="sage">
          <SlotTape
            x={124}
            y={253}
            cellH={32}
            cells={[
              { text: "商品查询", w: 175, hue: "sage" },
              { text: "库存分析", w: 175, hue: "sage" },
              { text: "会员分群", w: 175, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 313],
            [400, 348],
          ]}
        />
        <SlotTape
          x={70}
          y={352}
          cellH={48}
          cells={[
            { text: "经营", w: 132, hue: "lavender" },
            { text: "商品", w: 132, hue: "yellow" },
            { text: "陪练", w: 132, hue: "peach" },
            { text: "会员", w: 132, hue: "blue" },
            { text: "营销", w: 132, hue: "sage" },
          ]}
        />
        <Caption y={469}>Team Leader 协调岗位能力，业务方仍定义什么合格、何时交人确认</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="销量落后先核原因，不要直接让员工反复练货" sub="库存、客流、商品匹配都可能导致偏差；一线确认训练需要后再组织陪练" />
        <ArtifactWindow x={55} y={110} w={310} h={265} title="经营 Agent 提示销售偏差" hue="yellow">
          <text x={80} y={168} fontSize={14}>
            现场核实：确实缺商品讲解能力？
          </text>
          <SlotTape
            x={80}
            y={205}
            cellH={40}
            cells={[
              { text: "库存问题", w: 83, hue: "muted" },
              { text: "客流问题", w: 83, hue: "muted" },
              { text: "卖点不清", w: 83, hue: "peach" },
            ]}
          />
          <VerdictBadge x={80} y={318} ok text="确认需要，再安排训练" />
        </ArtifactWindow>
        <Arrow
          points={[
            [365, 235],
            [435, 235],
          ]}
        />
        <ArtifactWindow x={435} y={110} w={310} h={265} title="商品与陪练能力接力" hue="sage">
          <text x={460} y={168} fontSize={14}>
            商品资料 → 卖点与搭配依据
          </text>
          <text x={460} y={212} fontSize={14}>
            互动练习 → 评分与具体改进
          </text>
          <text x={460} y={256} fontSize={14}>
            店长观察 → 必要时线下补练
          </text>
          <text x={460} y={326} fontSize={13}>
            再看实际服务表现是否改善
          </text>
        </ArtifactWindow>
        <BudgetBar x={105} y={423} w={590} h={24} title="训练次数只记录使用量，不是能力提升证明" segments={[{ label: "使用规模", ratio: 100, hue: "lavender" }]} />
      </>
    );
  if (step === 2)
    return (
      <>
        <Heading title="交给店长的是准备好的行动，不是一篇分析稿" sub="候选客户、商品匹配与沟通建议接力生成，店长修改、确认并跟进" />
        <SlotTape
          x={55}
          y={115}
          cellH={57}
          cells={[
            { text: "经营 / 会员", sub: "筛选维护线索", w: 172, hue: "blue" },
            { text: "商品能力", sub: "偏好 × 可用库存", w: 172, hue: "yellow" },
            { text: "营销能力", sub: "准备沟通内容", w: 172, hue: "lavender" },
            { text: "店长", sub: "确认并联系", w: 172, hue: "sage" },
          ]}
        />
        <ArtifactWindow x={75} y={270} w={650} h={151} title="周末经营计划 · 可追问修改" hue="sage">
          <text x={100} y={327} fontSize={14}>
            经营表现 + 库存 + 会员 → 当店行动建议
          </text>
          <text x={100} y={366} fontSize={14}>
            店长调整目标、确认客户维护与活动安排
          </text>
          <text x={100} y={401} fontSize={13}>
            实际到店、沟通与销售反馈进入下一轮分析
          </text>
        </ArtifactWindow>
        <Caption y={472}>分析耗时缩短，与顾客成交、利润提升，是不同层面的结果</Caption>
      </>
    );
  return (
    <>
      <Heading title="能力改进与经营反馈，是两条互相咬合的循环" sub="高频、必要、可衡量的场景先进入运营；低价值场景可以退出" />
      <ArtifactWindow x={55} y={115} w={320} h={242} title="AgentLoop · 改能力" hue="blue">
        <SlotTape
          x={79}
          y={160}
          cellH={38}
          cells={[
            { text: "失败样本", w: 90, hue: "peach" },
            { text: "修订 Skill", w: 90, hue: "yellow" },
            { text: "版本评测", w: 90, hue: "sage" },
          ]}
        />
        <text x={80} y={251} fontSize={14}>
          IT：权限、系统连接、稳定运行
        </text>
        <text x={80} y={294} fontSize={14}>
          AI：能力资产、评估、版本优化
        </text>
        <text x={80} y={332} fontSize={13}>
          SOP：条件、工具、异常、人工点
        </text>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={115} w={320} h={242} title="Business Loop · 验结果" hue="sage">
        <SlotTape
          x={449}
          y={160}
          cellH={38}
          cells={[
            { text: "采用", w: 90, hue: "blue" },
            { text: "执行", w: 90, hue: "yellow" },
            { text: "业务反馈", w: 90, hue: "sage" },
          ]}
        />
        <text x={450} y={251} fontSize={14}>
          业务：目标、验收、场景负责人
        </text>
        <text x={450} y={294} fontSize={14}>
          复核正确率、接管、时间与成本
        </text>
        <text x={450} y={332} fontSize={13}>
          按真实经营动作校正能力需求
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [375, 240],
          [425, 240],
        ]}
      />
      <Arrow
        points={[
          [585, 357],
          [585, 409],
          [215, 409],
          [215, 357],
        ]}
      />
      <Caption y={472}>调用增长不会自动产生进步；每次反馈都要落到可检验的能力与业务变化</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch28-overview": [{ label: "四类真实约束与可点击案例入口", render: (_, s) => <Guide select={s} /> }],
  "llm-ch28-minimax": [
    { label: "单主压力与共享存储", canvas: "iso", render: (p) => <MiniMax step={0} paused={p} /> },
    { label: "计算所有权弹性扩展", canvas: "iso", render: (p) => <MiniMax step={1} paused={p} /> },
    { label: "大字段与冷热方向", canvas: "iso", render: (p) => <MiniMax step={2} paused={p} /> },
    { label: "数据与记忆分别验收", canvas: "iso", render: (p) => <MiniMax step={3} paused={p} /> },
  ],
  "llm-ch28-shinewing": [
    { label: "统一入口与专业资产", render: () => <ShineWing step={0} /> },
    { label: "员工身份与读写范围", render: () => <ShineWing step={1} /> },
    { label: "网关策略与模型备用", canvas: "iso", render: (p) => <ShineWing step={2} paused={p} /> },
    { label: "建设阶段与上线范围", render: () => <ShineWing step={3} /> },
  ],
  "llm-ch28-bilibili": [
    { label: "多模态内容与 CPV 实体", render: () => <Bilibili step={0} /> },
    { label: "大小模型任务分工", render: () => <Bilibili step={1} /> },
    { label: "评论轻筛与意图提取", render: () => <Bilibili step={2} /> },
    { label: "库内模型与洞察交付", render: () => <Bilibili step={3} /> },
  ],
  "llm-ch28-topsports": [
    { label: "零售资产到岗位能力", render: () => <Topsports step={0} /> },
    { label: "原因核实与练货反馈", render: () => <Topsports step={1} /> },
    { label: "线索准备到店长行动", render: () => <Topsports step={2} /> },
    { label: "能力与经营双循环", render: () => <Topsports step={3} /> },
  ],
};

for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch28">
        <style>{`.golden-ch28 path[marker-end]{filter:none}.golden-ch28 text[font-size="10.5"],.golden-ch28 text[font-size="10.8"],.golden-ch28 text[font-size="11"],.golden-ch28 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
