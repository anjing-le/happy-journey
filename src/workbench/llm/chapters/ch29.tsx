import { lessons as foundationLessons, pages as foundationPages } from "./ch29/jev-foundations";
import { lessons as practiceLessons, pages as practicePages } from "./ch29/jev-practices";
import { lessons as personalLessons, pages as personalPages } from "./ch29/personal";
import type { Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  DiagramZone,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson
} from "../shared";
export const sourceUrls: string[] = [
  "https://aliyun.github.io/ai-agent-handbook/cases/",
  "https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/deep-dive.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/harness-decisions.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/agentcore-ticket-triage.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/hiroute-local-d3.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/decision-model-evals.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/jev/agenticops-decision-models.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/observations.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/agentscope-aaas.html",
  "https://aliyun.github.io/ai-agent-handbook/cases/personal-agent/deepseek-superagent.html",
];
const coreLessons:Lesson[] = [
  {id:"ch29-overview",title:"本章导读",scene:"llm-ch29-overview",isOverview:true,
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"多 Agent 能做高风险流程，但谁签字、什么才算成功？",anchor:"前沿专题地图",
     lead:"具体场景定义正确，分工、授权与证据让执行可控。",
     points:[
      {label:"作品范围",text:"15 项决赛作品，9 项展开具体设计"},
      {label:"正确性",text:"由精确计算、独立确认、角色裁决与真实结果定义"},
      {label:"责任边界",text:"高影响动作绑定目标、提案与人工决定"},
     ],takeaway:"先定义什么正确，再安排执行与验证角色，不用角色数量证明成熟。"},
    {title:"决策模型与 Personal Agent 前沿架构专题",anchor:"确定计算责任",
     lead:"小模型结构化判断与跨会话持续委托互补演进。",
     points:[
      {label:"高频判断",text:"决策类型、Harness 挂点、路由与评测各有采用策略"},
      {label:"持续委托",text:"产品控制、服务架构与协作任务跨会话延续"},
      {label:"核心分工",text:"模型给建议与分数，程序落实授权、调度和验收"},
     ],takeaway:"判断准确、执行获准与任务完成，分别保留证据。"},
   ]},
  {id:"ch29-goai-precision",title:"29.1 计算与语义准入",scene:"llm-ch29-goai-precision",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"EnergyMesh：Agent 组织调度，优化器负责算，设备保护仍独立",anchor:"计划过期拒绝",
     lead:"模型治理层不替代确定性优化和设备级安全控制。",
     points:[
      {label:"约束",text:"负荷、光伏、储能、电价与生产条件持续变化"},
      {label:"机制",text:"感知核状态，规划调优化器，独立审计和人工批准后模拟执行"},
      {label:"运行记录",text:"公开园区数据、数字孪生与模拟设备，基线对照和独立复算"},
     ],takeaway:"现场设备保护持续独立，计划失效就重新审计与批准。"},
    {title:"过期计划必须退回，设备保护不能被调度覆盖",anchor:"金融语义准入",
     lead:"审计先核当前状态，再让批准绑定具体计划版本。",
     points:[
      {label:"过期拒绝",text:"负荷与条件已变时，旧计划不继续执行"},
      {label:"重新批准",text:"新状态重新优化、复算和独立审计"},
      {label:"保护独立",text:"BMS 与 PCS 继续承担设备安全"},
     ],takeaway:"批准不能脱离计划与状态版本复用。"},
    {title:"FinFlux：结构没变，业务含义也可能已经漂移",anchor:"签署三路结论",
     lead:"数据准入需要证据、影响评估与签署，三条路径都说清依据。",
     points:[
      {label:"约束",text:"字段口径漂移沿血缘传入计算、风控与分析"},
      {label:"机制",text:"采证、影响评估、结论签署独立分工，复用画像和口径 Skill"},
      {label:"运行记录",text:"期货行情资产跑通放行、暂缓、拦截及人工签署回放"},
     ],takeaway:"暂缓和拦截不是流程失败，API 正常与 Schema 通过不能代替业务语义核验。"},
    {title:"三路准入结论都有证据，拦截不是流程失败",anchor:"跨专业同对象",
     lead:"准入签署解释能进入、在等什么或哪处漂移不可接受。",
     points:[
      {label:"证据固定",text:"画像、血缘与定义比对产物保留版本"},
      {label:"三条路径",text:"放行、暂缓、拦截都形成明确理由"},
      {label:"人工决定",text:"模型调用与签署记录关联到同次资产核验"},
     ],takeaway:"API 与 Schema 正常不替代业务含义核验。"},
   ]},
  {id:"ch29-goai-acceptance",title:"29.2 独立确认与裁决",scene:"llm-ch29-goai-acceptance",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"总工之眼：专业意见冲突，不做“平均答案”",anchor:"专业分歧裁决",
     lead:"多专业审查关联到同一工程对象，关键分歧交真人裁决。",
     points:[
      {label:"约束",text:"各专业各自合规，不代表跨专业条件能同时成立"},
      {label:"机制",text:"协调分派可追溯事实，专业会审后独立核验证据"},
      {label:"运行记录",text:"AgentTeams 运行记录关联意见、异常恢复与人工技术决定"},
     ],takeaway:"证据不足或不同专业冲突时保留依据，真人总工的技术责任不能被模型折中替代。"},
    {title:"专业意见互相冲突，不能平均成一个确定答案",anchor:"设备先停风险",
     lead:"保留条件与分歧，独立核验后交真人承担裁决。",
     points:[
      {label:"同一对象",text:"意见指向共同工程对象与事实版本"},
      {label:"冲突保留",text:"不抹去专业条件、不强行折中"},
      {label:"责任清晰",text:"总工决定和依据可回查"},
     ],takeaway:"证据不足或条件相斥时停住，不能让模型替人背技术责任。"},
    {title:"店巡 Agent：设备恢复了，商品安全还没有被证明",anchor:"商品独立确认",
     lead:"独立审计重新查询两条确认路径，均通过才复售和关事件。",
     points:[
      {label:"遏制",text:"冷柜异常先停售，再诊断维修，防止处理期间风险扩散"},
      {label:"独立核验",text:"设备状态与商品批次分开，联合工单和审批记录确认"},
      {label:"运行记录",text:"六类正常异常场景覆盖误报、审批超时与维修查询异常"},
     ],takeaway:"风险或证据缺口仍在，就保持停售并拒绝关闭，这本身是正确结果。"},
    {title:"设备恢复与商品安全，要分别重新查询",anchor:"资产受控修改",
     lead:"只有两路事实均通过，才允许复售并关闭事件。",
     points:[
      {label:"设备路径",text:"核状态与维修工单，不能只看维修者回执"},
      {label:"商品路径",text:"另查批次、风险与审批记录"},
      {label:"异常收口",text:"查询失败或证据缺口仍保持停售"},
     ],takeaway:"正确终态可以是继续停售，而非强行关单。"},
   ]},
  {id:"ch29-goai-controlled",title:"29.3 修复与金额边界",scene:"llm-ch29-goai-controlled",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"SceneGuard：原件只读，白名单修复，复验不过零发布",anchor:"失败回滚收口",
     lead:"可追溯受控修改优先于“总得发布一个结果”。",
     points:[
      {label:"约束",text:"格式、材质、网格和贴图缺陷影响导入渲染与性能"},
      {label:"机制",text:"协调、审计、计划、修复、回归分工，关键步留检查点"},
      {label:"运行记录",text:"代码层打通缺陷检出、受控修复、回归复验和发布证据主链"},
     ],takeaway:"高风险先暂停待批准，回归失败回滚并不发布，不能把修复者自述当复验。"},
    {title:"回归没过就回滚，不发布也算正确收口",anchor:"确定金额计算",
     lead:"复验结果决定发布，修复者不能自己给资产签字。",
     points:[
      {label:"版本关联",text:"内容寻址证据对应修复版本"},
      {label:"失败处理",text:"回到检查点并保留失败现场"},
      {label:"发布底线",text:"未通过复验时发布数量为零"},
     ],takeaway:"高风险修改先获批，回归失败不得拿“已经修复”替代验收。"},
    {title:"RevGuard：佣金金额由十进制规则引擎产生",anchor:"账目独立复核",
     lead:"模型匹配政策和组织流程，不能直接承担精确金额责任。",
     points:[
      {label:"约束",text:"政策版本、等级生效时间与激励组件比公式更容易错"},
      {label:"机制",text:"专用引擎精算，写台账绑定审批令牌，独立角色复核"},
      {label:"运行记录",text:"八标准用例覆盖典型异议，审批写入反向冲销和轨迹可查"},
     ],takeaway:"写入失败进入反向冲销，完成状态依据台账与独立验证，不是语言模型报出的数字。"},
    {title:"写账与冲销都要留下可核的授权和金额",anchor:"可复跑流水线",
     lead:"台账、政策、审批与独立复核共同决定完成。",
     points:[
      {label:"精确授权",text:"审批令牌绑定本次写入"},
      {label:"失败留痕",text:"写入失败按方案进入反向冲销"},
      {label:"独立确认",text:"验证角色核台账与原政策依据"},
     ],takeaway:"不能悄悄覆盖账目，也不能直接用模型输出作为精确金额。"},
   ]},
  {id:"ch29-goai-pipeline",title:"29.4 数据交付与共性",scene:"llm-ch29-goai-pipeline",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"DataFlow-Agent：不是给一段脚本，而是给能修改复跑的流水线",anchor:"共性边界对照",
     lead:"先复用已有算子，缺能力才生成新算子，围绕统一流水线状态协作。",
     points:[
      {label:"约束",text:"临时脚本难沉淀，依赖不透明，失败难定位"},
      {label:"机制",text:"需求解析、算子检索和执行分工，修改前后都校验"},
      {label:"运行记录",text:"展示生成、人工编辑、保存运行、结果追踪与再次执行"},
     ],takeaway:"可编辑流水线、运行记录和明确数据出口共同构成交付，聊天答案不是数据产物。"},
    {title:"哪些共同选择超出了赛题必选要求？",anchor:"安全提案批准",
     lead:"分工审批是赛题要求，独立验证与精确授权是作品进一步的设计。",
     points:[
      {label:"独立性",text:"作者、执行者不能自己为交付签字，拒绝是合法结果"},
      {label:"精确性",text:"授权绑定目标和动作，关键数值交确定性引擎"},
      {label:"可回放",text:"同次运行的角色调用、人工决定、产物和状态可关联"},
     ],takeaway:"独立验收、精确授权与可回放证据，各自落实到执行入口。"},
   ]},
  {id:"ch29-goai-operations",title:"29.5 精确授权与恢复",scene:"llm-ch29-goai-operations",
   sourceUrl:"https://aliyun.github.io/ai-agent-handbook/cases/chapter-29.html",steps:[
    {title:"CyberGuard：授权一次具体提案，独立复测还可以推翻结论",anchor:"目标修正重批",
     lead:"执行者不能扩大处置范围，目标修正后重走规划与授权。",
     points:[
      {label:"约束",text:"封禁隔离禁账号会影响生产，也可能污染证据"},
      {label:"机制",text:"分诊情报取证遏制验证恢复审计七职能，审批绑定提案和目标"},
      {label:"运行记录",text:"完整运行含服务异常恢复、目标修正、动作回滚与两轮复测"},
     ],takeaway:"发现处置目标有误就退回重新规划和批准，不能沿用旧许可继续动另一个对象。"},
    {title:"复测推翻了目标，就退回规划与授权",anchor:"四标识先匹配",
     lead:"纠正对象属于新处置决定，旧许可不能挪用。",
     points:[
      {label:"独立拒绝",text:"验证者可推翻处置者结论"},
      {label:"重新规划",text:"保留已执行动作并按需回滚"},
      {label:"重新批准",text:"新提案与目标对应新的人工决定"},
     ],takeaway:"更换目标或扩大范围时重新批准，不能边执行边补许可。"},
    {title:"OpsKeeper：工单、提案、目标和指令全部匹配才执行",anchor:"业务恢复确认",
     lead:"只读定位、精确授权修复、独立业务恢复验证相互分开。",
     points:[
      {label:"约束",text:"错误目标或命令成功，都可能掩盖真实生产风险"},
      {label:"机制",text:"插件接团队，控制与执行分离，四类标识逐项匹配"},
      {label:"运行记录",text:"连接池耗尽演示先拒错误目标，再批准正确目标并核探针"},
     ],takeaway:"拒错目标是明确验证结论；按新探针核查实际业务恢复。"},
    {title:"命令退出成功，还要看故障与新请求是否恢复",anchor:"结构决策导读",
     lead:"独立角色同时核原异常事实和新发起业务探针。",
     points:[
      {label:"原异常",text:"正确目标的异常连接已清理"},
      {label:"新探针",text:"新健康请求成功，验证服务可继续使用"},
      {label:"同次关联",text:"审批、执行、故障时间线与审计串起来"},
     ],takeaway:"排障完成依据业务恢复，不能只核一次命令返回值。"},
   ]},
];
function Guide({ page, select }: { page: number; select?: SelectLesson }) {
  if (page === 1)
    return (
      <>
        <Heading title="把判断拆小，把委托接长，系统还要守住采用边界" sub="决策模型给结构化信号，持续助手管理跨会话的身份、任务与执行" />
        <ArtifactWindow x={55} y={112} w={320} h={105} title="高频判断不是长篇生成" hue="blue">
          <SlotTape
            x={80}
            y={158}
            cellH={35}
            cells={[
              { text: "类别", w: 83, hue: "blue" },
              { text: "档位", w: 83, hue: "yellow" },
              { text: "命题概率", w: 83, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={425} y={112} w={320} h={105} title="长期委托不等于常驻推理" hue="lavender">
          <SlotTape
            x={450}
            y={158}
            cellH={35}
            cells={[
              { text: "身份", w: 83, hue: "lavender" },
              { text: "任务", w: 83, hue: "blue" },
              { text: "状态", w: 83, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Card x={55} y={270} w={320} h={70} title="概率与授权怎么分开？" sub="决策类型、Harness 与工单服务" hue="blue" active onClick={() => select?.("ch29-jev-index")} />
        <Card x={425} y={270} w={320} h={70} title="难度、回退与校准怎样使用？" sub="HiRoute、d3、自动评测、运维" hue="yellow" active onClick={() => select?.("ch29-jev-hiroute")} />
        <Card x={55} y={382} w={320} h={70} title="跨设备工作，谁保存状态？" sub="Personal Agent 与服务化边界" hue="lavender" active onClick={() => select?.("ch29-personal-index")} />
        <Card x={425} y={382} w={320} h={70} title="多个任务并行，谁负责验收？" sub="SuperAgent 与 Flock 协作" hue="sage" active onClick={() => select?.("ch29-personal-superagent")} />
      </>
    );
  return (
    <>
      <Heading title="有了多个 Agent，谁能证明高风险动作确实做对？" sub="15 项决赛作品中 9 项展开具体设计；共性不是角色越多，而是责任可核验" />
      <SlotTape
        x={65}
        y={108}
        cellH={44}
        cells={[
          { text: "语义与计划", w: 220, hue: "lavender" },
          { text: "受控动作", w: 220, hue: "yellow" },
          { text: "独立确认", w: 220, hue: "sage" },
        ]}
      />
      {[
        ["precision", "电价与金融口径，谁保证精确？", "EnergyMesh / FinFlux"],
        ["acceptance", "专业冲突与冷柜恢复，谁能关单？", "总工之眼 / 店巡 Agent"],
        ["controlled", "三维原件和佣金，怎样不被改坏？", "SceneGuard / RevGuard"],
        ["pipeline", "交付一段脚本，还是可复跑的数据流程？", "DataFlow-Agent / 可迁移共性"],
        ["operations", "授权后换了目标，还能继续执行吗？", "CyberGuard / OpsKeeper"],
      ].map((q, i) => (
        <Card
          key={q[0]}
          x={i === 4 ? 220 : i % 2 ? 425 : 55}
          y={210 + Math.floor(i / 2) * 85}
          w={i === 4 ? 360 : 320}
          h={65}
          title={q[1]}
          sub={q[2]}
          hue={i % 2 ? "sage" : "blue"}
          active
          onClick={() => select?.("ch29-goai-" + q[0])}
        />
      ))}
    </>
  );
}
function Energy({ step }: { step: number }) {
  if(step) return <>
    <Heading title="状态已变，旧计划停在执行之前，退回重新优化" sub="独立审计核对计划与当前快照，新的人工批准必须绑定新计划版本"/>
    <ArtifactWindow x={55} y={112} w={210} h={160} title="规划与确定性优化器" hue="blue"><text x={80} y={170} fontSize={13}>读取当前状态与约束</text><text x={80} y={214} fontSize={13}>重新计算功率与成本</text><text x={80} y={250} fontSize={12}>产出新的计划版本</text></ArtifactWindow>
    <Arrow points={[[265,192],[295,192]]}/>
    <ArtifactWindow x={295} y={112} w={210} h={160} title="独立审计" hue="peach"><text x={320} y={170} fontSize={13}>现场状态不再匹配旧计划</text><VerdictBadge x={315} y={216} ok={false} text="拒绝旧计划"/></ArtifactWindow>
    <ArtifactWindow x={535} y={112} w={210} h={160} title="执行端保持暂停" hue="yellow"><text x={560} y={170} fontSize={13}>没有新批准就不派发</text><SlotTape x={560} y={210} cellH={35} cells={[{text:'等待新计划批准',w:155,hue:'yellow'}]}/></ArtifactWindow>
    <Arrow points={[[400,272],[400,320],[160,320],[160,272]]} label="状态失效，退回重算"/>
    <DiagramZone x={80} y={382} w={640} h={61} title="现场设备保护始终独立" hue="paper"><SlotTape x={105} y={404} cellH={25} cells={[{text:'EMS 执行边界',w:197,hue:'blue'},{text:'BMS 保护',w:197,hue:'sage'},{text:'PCS 设备安全',w:197,hue:'sage'}]}/></DiagramZone>
    <Caption y={474}>旧批准不自动覆盖新状态；重新复算、审计与人工批准后，才可进入模拟执行</Caption>
  </>;
  return (
    <>
      <Heading title={step ? "计划被审计拒绝，就不能借旧许可继续" : "电力调度要精确计算，Agent 只组织治理链"} sub="公开园区数据、数字孪生与模拟设备形成可复算对照；现场设备保护独立存在" />
      <ArtifactWindow x={55} y={110} w={310} h={183} title={step ? "独立审计核对快照与计划" : "规划输入：状态与约束"} hue={step ? "peach" : "blue"}>
        <SlotTape
          x={80}
          y={156}
          cellH={40}
          cells={[
            { text: "负荷 / 光伏", w: 125, hue: "blue" },
            { text: "储能 / 电价", w: 125, hue: "yellow" },
          ]}
        />
        <text x={80} y={247} fontSize={14}>
          {step ? "状态已变 → 旧计划拒绝执行" : "确定性优化器计算功率与成本"}
        </text>
        <text x={80} y={278} fontSize={12}>
          {step ? "新方案重新复算、审计与批准" : "对比基线和优化结果，独立复算"}
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 205],
          [435, 205],
        ]}
        label={step ? "退回重算" : "计划与状态绑定"}
      />
      <ArtifactWindow x={435} y={110} w={310} h={183} title="执行采用已批准的计划版本" hue="sage">
        <text x={460} y={169} fontSize={14}>
          人工批准 → 模拟执行 → 回读
        </text>
        <SlotTape
          x={460}
          y={211}
          cellH={35}
          cells={[
            { text: "计划版本", w: 125, hue: "yellow" },
            { text: "模拟结果", w: 125, hue: "sage" },
          ]}
        />
        <text x={460} y={278} fontSize={12}>
          回退、结果与审计记录关联
        </text>
      </ArtifactWindow>
      <DiagramZone x={80} y={360} w={640} h={72} title="设备控制层不交给语言模型" hue="paper">
        <SlotTape
          x={105}
          y={385}
          cellH={27}
          cells={[
            { text: "EMS 执行边界", w: 197, hue: "blue" },
            { text: "BMS 保护", w: 197, hue: "sage" },
            { text: "PCS 设备安全", w: 197, hue: "sage" },
          ]}
        />
      </DiagramZone>
      <Caption y={473}>模型治理层、确定性优化与设备保护，承担不同的正确性责任</Caption>
    </>
  );
}
function FinFlux({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "放行、暂缓、拦截，都必须交付完整依据" : "字段没变，语义变了，Schema 校验依然会通过"} sub="金融数据口径沿血缘影响计算、风控与分析，准入必须有证据与角色签署" />
      <ArtifactWindow x={55} y={112} w={310} h={177} title="证据资产 · 不可变版本" hue="blue">
        <text x={80} y={168} fontSize={14}>
          资产画像 / 字段定义 / 统计口径
        </text>
        <SlotTape
          x={80}
          y={205}
          cellH={38}
          cells={[
            { text: "采证角色", w: 125, hue: "blue" },
            { text: "证据版本", w: 125, hue: "lavender" },
          ]}
        />
        <text x={80} y={273} fontSize={12}>
          每个结论回指实际材料
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 203],
          [435, 203],
        ]}
      />
      <ArtifactWindow x={435} y={112} w={310} h={177} title="影响评估与独立签署" hue="yellow">
        <text x={460} y={168} fontSize={14}>
          血缘下游 / 定义比对 / 风险说明
        </text>
        <SlotTape
          x={460}
          y={205}
          cellH={38}
          cells={[
            { text: "评估角色", w: 125, hue: "yellow" },
            { text: "签署角色", w: 125, hue: "sage" },
          ]}
        />
        <text x={460} y={273} fontSize={12}>
          模型调用、角色产物、人工决定关联
        </text>
      </ArtifactWindow>
      {step ? (
        <>
          <Card x={55} y={350} w={210} h={79} title="放行" sub="依据足够，说明准入理由" hue="sage" />
          <Card x={295} y={350} w={210} h={79} title="暂缓" sub="说明还在等待什么" hue="yellow" />
          <Card x={535} y={350} w={210} h={79} title="拦截" sub="指出哪处漂移不可接受" hue="peach" />
        </>
      ) : (
        <VerdictBadge x={185} y={360} ok={false} text="HTTP 正常、字段合法，不等于业务口径未变" />
      )}
      <Caption y={473}>期货行情资产跑通三种结论与人工签署；拒绝与等待是合法结果</Caption>
    </>
  );
}
function Chief({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "多专业冲突不能求平均，要保留分歧交人裁决" : "同一工程对象先有共同事实，再分别进行专业审查"} sub="协调角色组织会审，独立核验者检查依据，真人总工承担最终技术决定" />
      <ArtifactWindow x={55} y={112} w={690} h={91} title="可追溯事实与标准 · 同一对象版本">
        <SlotTape
          x={80}
          y={157}
          cellH={31}
          cells={[
            { text: "工程对象 ID", w: 210, hue: "blue" },
            { text: "事实证据引用", w: 210, hue: "yellow" },
            { text: "适用标准版本", w: 210, hue: "lavender" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 203],
          [400, 247],
        ]}
      />
      <Card x={65} y={250} w={200} h={73} title="专业意见 A" sub={step ? "要求与 B 的条件冲突" : "自己的证据与条件"} hue={step ? "peach" : "blue"} />
      <Card x={300} y={250} w={200} h={73} title="专业意见 B" sub="自己的证据与条件" hue="yellow" />
      <Card x={535} y={250} w={200} h={73} title="独立核验" sub="结论是否被证据支持" hue="sage" />
      {step ? (
        <ArtifactWindow x={120} y={374} w={560} h={75} title="真人总工复核">
          <text x={145} y={428} fontSize={14}>
            依据与不确定性保留，裁决、责任与异常恢复可回查
          </text>
        </ArtifactWindow>
      ) : (
        <Caption y={413}>各专业各自合规，仍可能无法同时满足同一对象的整体约束</Caption>
      )}
    </>
  );
}
function Patrol({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "维修工单完成，商品安全仍可能没有通过" : "冷柜异常先停售，再组织诊断与维修"} sub="独立 Auditor 重新查设备、商品批次、工单与审批，不让执行者自行关事件" />
      <Card x={270} y={105} w={260} h={60} title={step ? "进入独立核验" : "异常触发停售"} sub={step ? "不沿用维修者的一句“已修好”" : "先阻断风险继续扩散"} hue={step ? "yellow" : "peach"} />
      <Arrow
        points={[
          [335, 165],
          [335, 207],
          [215, 207],
          [215, 245],
        ]}
      />
      <Arrow
        points={[
          [465, 165],
          [465, 207],
          [585, 207],
          [585, 245],
        ]}
      />
      <ArtifactWindow x={55} y={250} w={320} h={137} title="设备恢复路径" hue="sage">
        <text x={80} y={307} fontSize={14}>
          设备状态 + 维修工单
        </text>
        <VerdictBadge x={80} y={342} ok text="设备事实确认" />
      </ArtifactWindow>
      <ArtifactWindow x={425} y={250} w={320} h={137} title="商品安全路径" hue={step ? "peach" : "yellow"}>
        <text x={450} y={307} fontSize={14}>
          批次状态 + 审批 + 风险证据
        </text>
        <VerdictBadge x={450} y={342} ok={!step} text={step ? "证据缺口，保持停售" : "独立检查，不用设备状态替代"} />
      </ArtifactWindow>
      <Caption y={438}>{step ? "任一路没通过，就拒绝复售和关闭；不是为了闭环而强行“成功”" : "覆盖误报、审批超时与维修查询异常等六类正常异常路径"}</Caption>
    </>
  );
}
function Scene({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "回归失败回滚，零发布比未验证发布更正确" : "三维原件只读，修复在白名单与检查点之内"} sub="格式、材质、网格和贴图缺陷影响导入、渲染与性能，改哪里必须有证据" />
      <ArtifactWindow x={55} y={112} w={310} h={192} title="资产修复工作区" hue="blue">
        <SlotTape
          x={80}
          y={157}
          cellH={40}
          cells={[
            { text: "原件只读", w: 125, hue: "muted" },
            { text: "修复副本", w: 125, hue: "blue" },
          ]}
        />
        <text x={80} y={249} fontSize={14}>
          审计缺陷 → 计划 → 白名单修改
        </text>
        <text x={80} y={285} fontSize={12}>
          高风险暂停，批准后从继续点恢复
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 208],
          [435, 208],
        ]}
      />
      <ArtifactWindow x={435} y={112} w={310} h={192} title="独立回归验证" hue={step ? "peach" : "sage"}>
        <text x={460} y={170} fontSize={14}>
          重新导入与检查资产质量
        </text>
        <SlotTape
          x={460}
          y={209}
          cellH={40}
          cells={[
            { text: "内容寻址", w: 125, hue: "lavender" },
            { text: "证据版本", w: 125, hue: "yellow" },
          ]}
        />
        <text x={460} y={285} fontSize={12}>
          修复者不能替复验者签字
        </text>
      </ArtifactWindow>
      <Card x={105} y={365} w={260} h={67} title={step ? "回滚到检查点" : "复验通过"} sub={step ? "保留失败现场与修复版本" : "发布对应内容与证据"} hue={step ? "yellow" : "sage"} />
      <Card x={435} y={365} w={260} h={67} title={step ? "发布数量 = 0" : "仍保留完整修复链"} sub={step ? "不交付未达到要求的资产" : "审计、修改、回归与批准关联"} hue={step ? "peach" : "blue"} />
      <Caption y={474}>代码主链把缺陷检出到发布证据连起来，动作边界由平台落实</Caption>
    </>
  );
}
function Rev({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "台账写入必须绑审批，失败保留反向冲销轨迹" : "佣金不是模型算出的数字，政策匹配后交十进制引擎"} sub="政策版本、等级生效时间与激励组件，都可能让看似正确的公式算错款" />
      <ArtifactWindow x={55} y={112} w={310} h={193} title="模型取证与政策匹配" hue="blue">
        <SlotTape
          x={80}
          y={160}
          cellH={35}
          cells={[
            { text: "订单 / 回款", w: 125, hue: "blue" },
            { text: "合同 / 政策", w: 125, hue: "yellow" },
          ]}
        />
        <text x={80} y={248} fontSize={14}>
          核对等级生效时点、激励组件
        </text>
        <text x={80} y={282} fontSize={12}>
          Leader 与专职 Worker 组织证据
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [365, 208],
          [435, 208],
        ]}
      />
      <ArtifactWindow x={435} y={112} w={310} h={193} title={step ? "授权台账动作" : "确定性精算"} hue={step ? "peach" : "sage"}>
        <text x={460} y={170} fontSize={14}>
          {step ? "审批令牌绑定本次账目写入" : "Decimal 规则引擎按政策计算"}
        </text>
        <SlotTape
          x={460}
          y={211}
          cellH={36}
          cells={[
            { text: step ? "写入失败" : "金额结果", w: 125, hue: step ? "peach" : "sage" },
            { text: step ? "反向冲销" : "政策版本", w: 125, hue: "yellow" },
          ]}
        />
        <text x={460} y={282} fontSize={12}>
          {step ? "原操作与冲销关联，不悄悄覆盖账" : "八个标准用例核对典型政策异议"}
        </text>
      </ArtifactWindow>
      {step===1&&<Arrow points={[[590,305],[590,335],[210,335],[210,365]]} label="失败保原账，走反向冲销"/>}
      <ArtifactWindow x={105} y={365} w={590} h={77} title="独立验证角色">
        <text x={130} y={419} fontSize={14}>
          按台账、政策、金额、审批与依据确认状态，不接受模型自报“结算成功”
        </text>
      </ArtifactWindow>
    </>
  );
}
function Pipeline({ step }: { step: number }) {
  if (step === 1)
    return (
      <>
        <Heading title="共同机制不是更多角色，而是独立确认与精确动作" sub="15 项作品的探索中，9 项展开了不同场景里的正确性要求" />
        <SlotTape
          x={55}
          y={115}
          cellH={52}
          cells={[
            { text: "执行与验证分权", w: 230, hue: "blue" },
            { text: "授权绑定目标动作", w: 230, hue: "yellow" },
            { text: "关键计算确定性", w: 230, hue: "sage" },
          ]}
        />
        <ArtifactWindow x={65} y={270} w={670} h={151} title="其余六项保留定位，不补造业务结果">
          <text x={90} y={328} fontSize={14}>
            CodeNotary / MergePilot：盲测隔离、风险阻断等设计
          </text>
          <text x={90} y={368} fontSize={14}>
            RepoMesh / DevOrbit：多仓交付与研发闭环
          </text>
          <text x={90} y={403} fontSize={14}>
            OrgRebase / OpenXnet：组织规则与跨平台恢复
          </text>
        </ArtifactWindow>
        <Caption y={472}>证据不足可拒绝；同次运行的调用、人工决定、产物与最终状态必须关联</Caption>
      </>
    );
  return (
    <>
      <Heading title="DataFlow 交付能编辑、能保存、能复跑的数据流水线" sub="优先检索已有算子，能力缺口才生成，修改前后都校验结构与依赖" />
      <SlotTape
        x={65}
        y={112}
        cellH={49}
        cells={[
          { text: "需求解析", w: 220, hue: "blue" },
          { text: "算子检索", w: 220, hue: "yellow" },
          { text: "实际执行", w: 220, hue: "sage" },
        ]}
      />
      <ArtifactWindow x={65} y={255} w={670} h={169} title="Agent、可视化界面、后端共享一份权威 Pipeline" hue="blue">
        <SlotTape
          x={90}
          y={301}
          cellH={40}
          cells={[
            { text: "读取输入", w: 150, hue: "blue" },
            { text: "清洗算子", w: 150, hue: "yellow" },
            { text: "转换算子", w: 150, hue: "lavender" },
            { text: "数据出口", w: 150, hue: "sage" },
          ]}
        />
        <text x={90} y={393} fontSize={14}>
          人工编辑同一流程 → 校验 → 保存 → 运行记录与输出 → 再次执行
        </text>
      </ArtifactWindow>
      <Caption y={473}>聊天里的一段脚本不是交付；依赖、结果数据与失败位置必须能查</Caption>
    </>
  );
}
function Cyber({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "复测修正了目标，旧许可不能移到新对象上" : "七类职能接力，处置提案与目标要精确授权"} sub="安全动作会影响生产并改变证据，分诊、情报、取证、遏制、验证、恢复、审计分权" />
      <ArtifactWindow x={55} y={112} w={690} h={103} title="处置许可">
        <SlotTape
          x={80}
          y={159}
          cellH={38}
          cells={[
            { text: "具体提案", w: 210, hue: "blue" },
            { text: step ? "原目标已被推翻" : "获准目标", w: 210, hue: step ? "peach" : "yellow" },
            { text: "人工批准记录", w: 210, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card x={55} y={285} w={210} h={85} title={step ? "独立复测拒绝结论" : "授权后执行遏制"} sub={step ? "指出目标错误与证据" : "只能处置批准范围"} hue={step ? "peach" : "blue"} />
      <Arrow
        points={[
          [265, 327],
          [295, 327],
        ]}
      />
      <Card x={295} y={285} w={210} h={85} title={step ? "退回重新规划" : "恢复与独立验证"} sub={step ? "原动作保留，按需回滚" : "复测可以推翻处置者"} hue="yellow" />
      <Arrow
        points={[
          [505, 327],
          [535, 327],
        ]}
      />
      <Card x={535} y={285} w={210} h={85} title={step ? "重新人工授权" : "审计角色收口"} sub={step ? "新目标获批后再派发" : "动作、批准、复测串联"} hue="sage" />
      <Caption y={447}>完整运行包含服务异常恢复、目标修正、动作回滚与两轮复测</Caption>
    </>
  );
}
function Ops({ step }: { step: number }) {
  return (
    <>
      <Heading title={step ? "命令成功以后，还要证明连接池与业务探针恢复" : "四类标识有一处不匹配，就不能执行修复"} sub="只读调查、精确获批的修复与独立恢复验证，各自保留角色和事实" />
      <ArtifactWindow x={55} y={112} w={690} h={123} title="执行入口 · 控制与动作分开" hue={step ? "sage" : "peach"}>
        <SlotTape
          x={80}
          y={160}
          cellH={40}
          cells={[
            { text: "故障工单", w: 158, hue: "blue" },
            { text: "处置提案", w: 158, hue: "lavender" },
            { text: step ? "正确目标" : "错误目标", w: 158, hue: step ? "sage" : "peach" },
            { text: "具体指令", w: 158, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      {step ? (
        <>
          <ArtifactWindow x={65} y={302} w={310} h={125} title="原故障事实" hue="sage">
            <text x={90} y={361} fontSize={14}>
              连接池异常连接已清理为 0
            </text>
            <text x={90} y={402} fontSize={13}>
              按正确目标重查，不只看 exit 0
            </text>
          </ArtifactWindow>
          <ArtifactWindow x={425} y={302} w={310} h={125} title="新发起的业务探针" hue="sage">
            <text x={450} y={361} fontSize={14}>
              新的健康请求成功
            </text>
            <text x={450} y={402} fontSize={13}>
              独立角色据此确认恢复并留审计
            </text>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <VerdictBadge x={210} y={302} ok={false} text="拒绝错误目标，不试着先执行" />
          <Card x={205} y={365} w={390} h={67} title="人工批准正确目标后重新派发" sub="不能把目标修改藏在已有批准之后" hue="yellow" />
        </>
      )}
      <Caption y={474}>连接池耗尽运行中的拒错与恢复事实，可沿故障时间线逐项核对</Caption>
    </>
  );
}
export const corePages: IllustrationPages = {
  "llm-ch29-overview": [
    { label: "九个设计的具体问题入口", render: (_, s) => <Guide page={0} select={s} /> },
    { label: "决策与持续委托专题入口", render: (_, s) => <Guide page={1} select={s} /> },
  ],
  "llm-ch29-goai-precision": [
    { label: "确定性能源优化与治理", render: () => <Energy step={0} /> },
    { label: "计划版本审计与独立保护", render: () => <Energy step={1} /> },
    { label: "金融字段语义漂移", render: () => <FinFlux step={0} /> },
    { label: "证据签署三条合法路径", render: () => <FinFlux step={1} /> },
  ],
  "llm-ch29-goai-acceptance": [
    { label: "同对象专业审查", render: () => <Chief step={0} /> },
    { label: "冲突保留与真人裁决", render: () => <Chief step={1} /> },
    { label: "冷柜异常先停售", render: () => <Patrol step={0} /> },
    { label: "设备商品独立双路核验", render: () => <Patrol step={1} /> },
  ],
  "llm-ch29-goai-controlled": [
    { label: "资产只读原件与受控修复", render: () => <Scene step={0} /> },
    { label: "回归失败回滚零发布", render: () => <Scene step={1} /> },
    { label: "政策匹配与十进制精算", render: () => <Rev step={0} /> },
    { label: "台账批准与冲销核验", render: () => <Rev step={1} /> },
  ],
  "llm-ch29-goai-pipeline": [
    { label: "可编辑权威流水线与数据出口", render: () => <Pipeline step={0} /> },
    { label: "共性边界与十五作品定位", render: () => <Pipeline step={1} /> },
  ],
  "llm-ch29-goai-operations": [
    { label: "安全提案与目标精确授权", render: () => <Cyber step={0} /> },
    { label: "目标修正与重新审批", render: () => <Cyber step={1} /> },
    { label: "四标识匹配与拒错", render: () => <Ops step={0} /> },
    { label: "连接与新探针独立确认", render: () => <Ops step={1} /> },
  ],
};

export const pages: IllustrationPages = { ...corePages, ...foundationPages, ...practicePages, ...personalPages };
export const lessons: Lesson[] = [...coreLessons, ...foundationLessons, ...practiceLessons, ...personalLessons];
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch29">
        <style>{`.golden-ch29 path[marker-end]{filter:none}.golden-ch29 text[font-size="10.5"],.golden-ch29 text[font-size="10.8"],.golden-ch29 text[font-size="11"],.golden-ch29 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
