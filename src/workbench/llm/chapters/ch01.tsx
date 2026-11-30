import {isoScenes,ApplicationPlatform} from './ch01/stages';
import type {Lesson} from '../../types';
import {llmFrontMatterSources} from '../../llmIndex';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type SelectLesson,type IllustrationPages} from '../shared';

export const llmChapterSource = {
  title: '第 01 章 AI 原生应用的新阶段',
  url: 'https://aliyun.github.io/ai-agent-handbook/architecture/chapter-01.html',
  attribution: '阿里云与社区贡献者 · Apache-2.0',
};
const chapterGuide: Lesson = {
  id: 'llm-ch01-index', title: '本章导读', scene: 'llm-ch01-index', isOverview: true,

  steps: [{
    title: '既想让 AI 真干活，又怕把系统做失控', anchor: '内容到任务',
    lead: '自主性每增加一分，就要有对应的执行与控制能力。',
    points: [
      { label: '验收凭据', text: '从建议到实际变更，什么结果才算真正完成' },
      { label: '形态取舍', text: '六种形态怎么适配，何时才需要持续与分工' },
      { label: '职责边界', text: '模型、工程系统、业务应用和平台各负什么责' },
      { label: '够用可靠', text: '选择最低充分架构，防重放与操作越权' },
    ],
    takeaway: '边界别拖到编码时再定，否则运行、治理与调优都会失序。',
  }],
};
export const lessons: Lesson[] = [
  chapterGuide,
  {
    id: 'ai-native-tasks', title: '1.1 从内容到任务', scene: 'llm-tasks',
    steps: [
      {
        title: '交付对象变了，验收也要变', anchor: '执行闭环',
        lead: '内容看回答，任务还要看真实变更。',
        points: [
          { label: '上一阶段', text: '问答、检索、辅助工具仍适合内容交付' },
          { label: '新要求', text: '同时检查工具、文件、环境与最终结果' },
          { label: '决策权', text: '执行路径由预设或人控制，走向受控动态判断' },
        ],
        takeaway: '回答“完成了”，不能代替任务完成的证据。',
      },
      {
        title: 'Coding Agent：执行结果回到判断里', anchor: '执行保障',
        lead: '读库、改文件、跑测试，靠反馈形成闭环。', animated: true,
        points: [
          { label: '先定位', text: '搜索相关代码，准备当前所需上下文' },
          { label: '再执行', text: '工具写文件、跑命令，失败后调整动作' },
          { label: '再验收', text: '用测试、构建和文件差异核对实际交付' },
          { label: '人参与', text: '目标、计划、高风险动作与验收需人引导' },
        ],
        takeaway: '一段越来越长的对话，承担不了完整执行系统。',
      },
      {
        title: '跨领域复用的是执行保障', anchor: '应用形态',
        lead: '研究、分析与运维也需要同一套工程保障。',
        points: [
          { label: '信息', text: '筛选上下文、保留摘要，避免装入整个仓库' },
          { label: '进度', text: '计划、状态和检查点独立保存，支持续跑' },
          { label: '控制', text: '隔离、授权、审批与评估约束实际行动' },
          { label: '复用', text: '通用保障共享，业务目标和验收仍各自定义' },
        ],
        takeaway: '提取共同能力，不把所有业务做成同一个 Agent。',
      },
    ],
  },
  {
    id: 'ai-native-forms', title: '1.2 怎样选应用形态', scene: 'llm-forms',
    steps: [
      {
        title: '先看谁决定下一步', anchor: '单智能体',
        lead: '问答、工作流与辅助工具，都有适合的位置。',
        points: [
          { label: '问答检索', text: 'Chat/RAG 主要交付内容，由人阅读判断' },
          { label: '工作流', text: '步骤与分支预先确定，适合稳定的业务规则' },
          { label: '辅助工具', text: 'Copilot 辅助，人持续决定目标和下一步' },
        ],
        takeaway: '不是看聊天界面，而是看谁掌握执行路径。',
      },
      {
        title: 'Single-Agent：一个受限的任务循环', anchor: '长程机制',
        lead: '一个 Agent 根据反馈，持续选择本任务的下一步。',
        points: [
          { label: '信息', text: '一个角色维护当前目标、相关文件和工具反馈' },
          { label: '行动', text: '在授权工具集内读文件、改代码和运行测试' },
          { label: '基准局限', text: '只存会话内的进度，换会话后无法可靠接续' },
          { label: '何时分工', text: '上下文、权限或独立评审受限时再考虑协作' },
        ],
        takeaway: '单智能体是基准；长程解决持续，协作解决分工。',
      },
      {
        title: 'Long-Horizon：让任务跨过一次会话', anchor: '协作机制',
        lead: '长程把任务进度从单次会话和进程中独立出来。',
        points: [
          { label: '基准限制', text: '只存会话内的状态，会随实例结束而失去接点' },
          { label: '新增部件', text: '持久状态、检查点和恢复调度独立保存任务' },
          { label: '具体动作', text: '研究报告暂停后，读取进度并核对结果再继续' },
          { label: '运行代价', text: '增加调度、隔离、恢复与成本控制的要求' },
        ],
        takeaway: '不是单次调用更久，而是换实例后仍能正确续跑。',
      },
      {
        title: 'Multi-Agent：分开信息、权限与评审权', anchor: '混合使用',
        lead: '协作的价值在角色隔离与检查，不在多调用模型。',
        points: [
          { label: '规划角色', text: '独立上下文，只读仓库，交付修改计划' },
          { label: '编写角色', text: '只接必要计划与文件，授权写入并提交证据' },
          { label: '评审角色', text: '独立读取要求与差异，可退回修改' },
          { label: '协作代价', text: '交接、共享状态和错误传播都需要额外管理' },
        ],
        takeaway: '这是代码协作示例；一个 Agent 也能做长任务。',
      },
      {
        title: 'Hybrid：固定骨架容纳动态判断', anchor: '组成边界',
        lead: '固定流程、受限 Agent 和人工审批可以共存。',
        points: [
          { label: '固定部分', text: '校验与既定操作复用已测试流程' },
          { label: '动态部分', text: '异常调查交给受限 Agent，必要时调用可靠方法' },
          { label: '高影响', text: '执行前检查与审批，风险越高约束越明确' },
        ],
        takeaway: '六种形态不是替代链；持续和分工可分别采用。',
      },
    ],
  },
  {
    id: 'ai-native-agent', title: '1.3 组成与职责边界', scene: 'llm-agent',
    steps: [
      {
        title: 'Agent = Model + Harness', anchor: '任务三面',
        lead: '模型作判断，工程系统组织受控执行。',
        points: [
          { label: '模型', text: '理解、推理、生成和选择动作' },
          { label: '工程职责', text: '此处广义指模型外的工程职责集合' },
          { label: '信息分工', text: '上下文管当下，状态管进度，记忆管可复用经验' },
          { label: '行动分工', text: '工具负责执行，技能组织方法，协议约定连接' },
        ],
        takeaway: '接上业务、数据与交互，才是完整 Agent 应用。',
      },
      {
        title: '观察面 ①—③：目标、判断与外部行动', anchor: '保障三面',
        lead: '先看任务为什么做、怎样选步骤、是否真正行动。',
        points: [
          { label: '①目标', text: '给出结果合格标准，而不只是一句问题' },
          { label: '②调整', text: '根据工具结果改变下一步，不只走固定脚本' },
          { label: '③行动', text: '通过 API、文件或命令实际操作外部环境' },
        ],
        takeaway: '这三项看任务怎么推进，下一页看推进时怎样受控。',
      },
      {
        title: '观察面 ④—⑥：状态、限制与改进', anchor: '应用平台',
        lead: '再看能否记住进度、强制约束并核验改进。',
        points: [
          { label: '④状态', text: '跨步骤保存任务，必要时支持暂停和恢复' },
          { label: '⑤限制', text: '权限、沙箱、预算与审批由系统强制执行' },
          { label: '⑥改进', text: '留下轨迹与评估，新版本经回归和灰度验证' },
        ],
        takeaway: '六个观察面用于判断，不是要求全部开启所有功能。',
      },
      {
        title: '框架、应用、平台，边界各不相同', anchor: '运行保障',
        lead: '构建工具不等于业务应用，共享平台也不替业务验收。',
        points: [
          { label: '业务应用', text: '定义目标、成功标准并接入业务环境' },
          { label: '构建编排', text: '狭义 Harness 准备上下文并组织模型与工具' },
          { label: '共享平台', text: '提供调度、沙箱、持久化、预算与审计' },
          { label: '治理责任', text: '负责者定授权与发布策略，平台执行检查' },
        ],
        takeaway: '平台能力更强，不代表应用必须改成多智能体。',
      },
    ],
  },
  {
    id: 'ai-native-production', title: '1.4 从演示到稳定运行', scene: 'llm-production',
    steps: [
      {
        title: '成熟度标尺：在够用的位置落脚', anchor: '构建责任',
        lead: 'L1–L4 用来找缺口，不是催着系统升级。',
        points: [
          { label: 'L1 生成', text: '内容与检索辅助，人负责后续执行和验收' },
          { label: 'L2 受控', text: '固定流程与审批，适合规则稳定的业务' },
          { label: 'L3 执行', text: '动态工具、持久状态与恢复，也要控成本风险' },
          { label: 'L4 运营', text: '共享资源、统一治理与持续优化，不是新形态' },
        ],
        takeaway: '用目标、成本与风险都能接受的最低充分架构。',
      },
      {
        title: '架构先定责任，工具再来填位', anchor: '恢复任务',
        lead: '先确定目标、风险与分工，再选择技术组件。',
        points: [
          { label: '架构构建', text: '定自主范围，再组合模型、信息、工具与循环' },
          { label: '运行', text: '排队调度、保存状态、隔离执行与恢复中断' },
          { label: '治理', text: '明确责任、身份、审批、审计和异常处理' },
          { label: '调优', text: '依据轨迹评估，回归、灰度，不合格可回滚' },
        ],
        takeaway: '架构先划边界，构建、运行、治理与调优持续迭代。',
      },
      {
        title: '容器健康，不等于任务恢复', anchor: '操作授权',
        lead: '重启进程后，先核对进度与外部变更再续跑。',
        points: [
          { label: '错误重放', text: '盲目重跑可能再次修改已更新的外部系统' },
          { label: '正确续跑', text: '读取 Run 状态，核对已做动作与待审批项' },
          { label: '结果不明', text: '先查实际结果，再决定重试、撤销或补偿' },
          { label: '基础设施', text: '云与 Kubernetes 提供支撑，任务层保障仍需接上' },
        ],
        takeaway: '执行实例可更换，任务进度不能跟着丢失。',
      },
      {
        title: '启动获准，不等于每次操作获准', anchor: '本章小结',
        lead: '每次高影响动作，都要经过不可绕过的检查。',
        points: [
          { label: '逐次检查', text: '按当前身份、资源与策略判断本次动作' },
          { label: '人工介入', text: '需要时等待审批，权限和预算可收回' },
          { label: '共享保障', text: '运行与治理机制统一，业务决策仍归业务' },
          { label: '尚未定论', text: 'Agentic OS 的产品范围仍在探索' },
        ],
        takeaway: 'Agent 提出操作，系统强制约束，治理方负责授权。',
      },
    ],
  },
  {
    id: 'ai-native-summary', title: '1.5 本章小结', scene: 'llm-summary',
    steps: [{
      title: '选对形态，补齐保障，核验交付', anchor: '回到导读',
      lead: '应用形态看任务组织，成熟度看运行与治理。',
      points: [
        { label: '任务', text: '模型与工程系统协作，交付可核验结果' },
        { label: '选型', text: '固定与动态可混合，持续与分工可独立' },
        { label: '工程', text: '补齐状态、权限、恢复、观测与评估' },
        { label: '下一章', text: '第 02 章再展开完整参考架构' },
      ],
      takeaway: '先把简单方案做可靠，再为明确限制增加复杂度。',
    }],
  },
];

function Generations() {
  return <>
    <Heading title="从交付内容，到交付可核验的任务结果" sub="旧形态仍有价值；变化发生在执行责任与验收对象"/>
    <DiagramZone x={40} y={110} w={340} h={310} title="主要交付内容" hue="paper">
      <VerdictBadge x={61} y={134} ok={false} text="把一句完成当作交付"/>
      <Card x={65} y={200} w={115} h={62} title="人的问题" hue="sage"/>
      <Card x={225} y={200} w={130} h={62} title="模型 / 检索" hue="lavender"/>
      <Arrow points={[[180,231],[225,231]]}/>
      <Arrow points={[[290,262],[290,286],[212,286],[212,310]]}/>
      <Card x={90} y={310} w={245} h={55} title="生成回答" sub="人继续判断与执行"/>
      <Caption x={210} y={397}>文件和业务数据可能根本没变</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={110} w={340} h={310} title="实际执行任务" hue="sage">
      <VerdictBadge x={441} y={134} ok text="用变更和记录验收"/>
      <Card x={445} y={200} w={110} h={62} title="业务目标" hue="sage"/>
      <Card x={610} y={200} w={125} h={62} title="受控执行" hue="lavender"/>
      <Arrow points={[[555,231],[610,231]]}/>
      <Arrow points={[[672,262],[672,286],[590,286],[590,310]]}/>
      <Card x={470} y={310} w={240} h={55} title="实际变更 + 验证记录" sub="核对过程、环境与结果" hue="blue"/>
      <Caption x={590} y={397}>不是回答更长，而是承担更多责任</Caption>
    </DiagramZone>
  </>;
}

function CodingLoop({paused}: {paused:boolean}) {
  return <>
    <Heading title="Coding Agent：行动之后，反馈回来" sub="一次修改跨越模型判断、工具执行与人的验收"/>
    <StepBadge x={155} y={116} num={1}/><StepBadge x={395} y={116} num={2}/><StepBadge x={635} y={116} num={3}/>
    <Card x={90} y={145} w={130} h={65} title="读仓库" sub="搜索 / 筛选代码" hue="blue"/>
    <Card x={330} y={145} w={130} h={65} title="改文件" sub="工具实际写入" hue="yellow"/>
    <Card x={570} y={145} w={130} h={65} title="跑测试" sub="命令返回结果" hue="sage"/>
    <Arrow points={[[220,177],[330,177]]}/><Arrow points={[[460,177],[570,177]]}/>
    <Card x={330} y={330} w={130} h={65} title="模型再判断" sub="读取错误 / 调整动作" hue="lavender"/>
    <Arrow points={[[635,210],[635,272],[440,272],[440,330]]} label="失败反馈" animated paused={paused}/>
    <Arrow points={[[350,330],[350,210]]} label="继续修改"/>
    <Arrow points={[[330,363],[155,363],[155,210]]} label="补充上下文" dashed/>
    <StepBadge x={635} y={328} num={4}/>
    <Card x={570} y={355} w={130} h={65} title="交付证据" sub="文件差异 / 测试 / 构建" hue="sage"/>
    <Arrow points={[[700,177],[741,177],[741,387],[700,387]]} label="通过"/>
    <Caption y={465}>人在目标、计划、高风险操作与最终验收处引导</Caption>
  </>;
}

function SharedCapabilities() {
  return <>
    <Heading title="业务不同，执行保障却反复出现" sub="从编程延伸到研究、数据分析、运维与客服"/>
    <Card x={65} y={110} w={190} h={60} title="研究报告" sub="材料 / 引用 / 核对" hue="blue"/>
    <Card x={305} y={110} w={190} h={60} title="代码与数据" sub="文件 / 工具 / 测试" hue="lavender"/>
    <Card x={545} y={110} w={190} h={60} title="运维与工单" sub="方案 / 操作 / 确认" hue="sage"/>
    <path d="M160 170V202H640V170M400 170V202" fill="none" stroke="#231f1d" strokeWidth="2.1"/>
    <Arrow points={[[400,202],[400,235]]}/>
    <DiagramZone x={40} y={235} w={720} h={185} title="可复用的执行保障" hue="paper">
      <Card x={65} y={278} w={190} h={85} title="准备信息" sub="筛选文件 / 保留摘要" hue="blue"/>
      <Card x={305} y={278} w={190} h={85} title="保存任务" sub="计划 / 进度 / 检查点" hue="yellow"/>
      <Card x={545} y={278} w={190} h={85} title="控制与核验" sub="隔离 / 权限 / 记录 / 评估" hue="sage"/>
      <Caption y={398}>业务目标各自定义，通用保障不必重复建设</Caption>
    </DiagramZone>
    <Caption y={460}>长任务不能只存在一段不断变长的对话里</Caption>
  </>;
}

function ChapterIndex({onSelectLesson}:{onSelectLesson?:SelectLesson}) {
  const jump=(id:string)=>onSelectLesson?()=>onSelectLesson(id):undefined;
  return <>
    <Heading title="既想让 AI 真干活，又怕把简单问题做复杂？" sub="从聊天给建议，走向读库、改文件、跑测试：架构要先回答什么？"/>
    <DiagramZone x={55} y={104} w={690} h={105} title="先定自主性与责任边界，别等写代码时再补" hue="paper">
      <Card x={80} y={132} w={230} h={54} title="聊天 / 工作流 / 辅助工具" sub="主要由人或预设路径推进" hue="blue"/>
      <Card x={490} y={132} w={230} h={54} title="实际执行任务的 Agent" sub="根据结果选择工具与下一步" hue="lavender"/>
      <Arrow points={[[310,159],[490,159]]} label="真实改变环境"/>
    </DiagramZone>
    <Card x={55} y={260} w={310} h={70} title="从给回答到真干活，凭什么信它？" sub="1.1 看实际变更与验收证据" hue="blue" onClick={jump('ai-native-tasks')}/>
    <Card x={435} y={260} w={310} h={70} title="6 种形态怎么选，才不杀鸡用牛刀？" sub="1.2 固定、动态、长程与协作的取舍" hue="lavender" onClick={jump('ai-native-forms')}/>
    <Card x={55} y={378} w={310} h={70} title="模型、工程系统、应用与平台各管哪摊？" sub="1.3 Model + Harness 与职责边界" hue="sage" onClick={jump('ai-native-agent')}/>
    <Card x={435} y={378} w={310} h={70} title="L1–L4 哪级够用，如何防重放与越权？" sub="1.4 最低充分架构、恢复与操作授权" hue="peach" onClick={jump('ai-native-production')}/>
    <Arrow points={[[155,209],[155,234],[210,234],[210,260]]}/>
    <Arrow points={[[365,295],[435,295]]}/>
    <Arrow points={[[590,330],[590,353],[210,353],[210,378]]}/>
    <Arrow points={[[365,413],[435,413]]}/>
    <text x="285" y="482" textAnchor="middle" fontSize="12.5" fill="#776981">边界拖到编码再定，后续运行治理容易失序</text>
    <Card x={560} y={467} w={185} h={28} title="1.5 回收本章判断" onClick={jump('ai-native-summary')}/>
  </>;
}

function HumanDirectedForms() {
  return <>
    <Heading title="先分清：内容、固定流程，还是人在指挥" sub="这三种方式仍然适用，不因 Agent 出现而失去价值"/>
    <DiagramZone x={40} y={115} w={220} h={310} title="Chat / RAG · 给内容" hue="blue">
      <Card x={65} y={165} w={170} h={55} title="人提出问题"/>
      <Card x={65} y={265} w={170} h={55} title="检索并生成回答" sub="例如：查询公司知识" hue="blue"/>
      <Arrow points={[[150,220],[150,265]]}/>
      <Caption x={150} y={395}>人阅读、判断并决定怎么做</Caption>
    </DiagramZone>
    <DiagramZone x={290} y={115} w={220} h={310} title="Workflow · 固定路径" hue="sage">
      <Card x={315} y={158} w={170} h={50} title="收到审批材料"/>
      <Arrow points={[[400,208],[400,244]]}/>
      <path d="M400 244L477 282L400 320L323 282Z" fill="#eaf3e8" stroke="#65596c" strokeWidth="1.5" data-symbol-label="规则校验通过？"/>
      <text x="400" y="287" textAnchor="middle" fontSize="12">规则校验通过？</text>
      <Tiny x={337} y={371} w={64} label="是：流转"/><Tiny x={462} y={371} w={64} label="否：退回"/>
      <Arrow points={[[360,301],[337,327],[337,358]]}/><Arrow points={[[440,301],[462,327],[462,358]]}/>
      <Caption x={400} y={410}>规则和分支提前确定</Caption>
    </DiagramZone>
    <DiagramZone x={540} y={115} w={220} h={310} title="Copilot · 人定下一步" hue="yellow">
      <Card x={565} y={165} w={170} h={55} title="人决定目标与动作"/>
      <Card x={565} y={290} w={170} h={55} title="AI 完成局部工作" sub="例如：补一段代码" hue="yellow"/>
      <Arrow points={[[620,220],[620,290]]} label="指挥"/>
      <Arrow points={[[700,290],[700,220]]} label="检查"/>
      <Caption x={650} y={395}>整个任务仍由人负责</Caption>
    </DiagramZone>
  </>;
}

function SingleAgent() {
  return <>
    <Heading title="Single-Agent：一个角色维护一个任务循环" sub="示例：修复接口错误；先建立基准，再看长程与协作新增什么"/>
    <DiagramZone x={40} y={115} w={265} h={310} title="当前任务的信息" hue="paper">
      <Card x={65} y={150} w={215} h={48} title="目标：修好接口并通过测试" hue="sage"/>
      <DiagramZone x={65} y={235} w={215} h={103} title="同一个上下文窗口" hue="blue">
        <Caption x={172} y={267}>目标 / 相关函数 / 测试报错</Caption>
        <Caption x={172} y={311}>信息变多，需要筛选与压缩</Caption>
      </DiagramZone>
      <Caption x={172} y={392}>本例只把进度保存在会话内</Caption>
    </DiagramZone>
    <DiagramZone x={335} y={115} w={425} h={310} title="一个 Agent，在明确授权范围内行动" hue="lavender">
      <Card x={365} y={160} w={150} h={65} title="模型判断" sub="选读库、修改或重试" hue="lavender"/>
      <Card x={565} y={160} w={170} h={65} title="受限工具集" sub="读文件 / 写代码 / 跑测试" hue="blue"/>
      <Arrow points={[[515,192],[565,192]]}/>
      <Card x={565} y={310} w={170} h={55} title="实际执行结果" sub="例如：哪条测试没通过" hue="sage"/>
      <Arrow points={[[650,225],[650,310]]}/>
      <Arrow points={[[565,337],[440,337],[440,225]]} label="据反馈再判断"/>
      <Caption x={547} y={400}>信息、职责或权限受限时，再考虑增加分工</Caption>
    </DiagramZone>
    <Arrow points={[[305,270],[330,270],[330,192],[365,192]]}/>
    <Caption y={466}>只存会话内的进度难以跨实例接续；独立评审也需要另设责任边界</Caption>
  </>;
}

function LongHorizon() {
  return <>
    <Heading title="Long-Horizon：会话结束，任务仍然存在" sub="以单次会话内的 Single-Agent 为参照；示例是跨天完成研究报告"/>
    <DiagramZone x={40} y={115} w={235} h={310} title="基准：单次会话内执行" hue="paper">
      <Card x={60} y={155} w={195} h={60} title="Single-Agent" sub="进度只存本次会话" hue="lavender"/>
      <Arrow points={[[157,215],[157,278]]} label="会话结束"/>
      <Card x={60} y={278} w={195} h={65} title="上下文不再可用" sub="下一实例不知道做到哪里" hue="peach"/>
      <Caption x={157} y={397}>缺少独立记录，难以可靠接续</Caption>
    </DiagramZone>
    <DiagramZone x={305} y={115} w={455} h={310} title="长程：任务记录独立于实例存在" hue="yellow">
      <Card x={330} y={155} w={165} h={60} title="实例 A" sub="研究资料，保存检查点" hue="blue"/>
      <Card x={565} y={155} w={170} h={60} title="实例 B" sub="取回进度，继续写报告" hue="sage"/>
      <path d="M495 185H565" stroke="#8c7d70" strokeWidth="1.8" strokeDasharray="4 4"/>
      <Tiny x={530} y={185} w={56} label="✕ 断开" hue="#fde4db"/>
      <Caption x={530} y={228}>进程重启 / 换新会话</Caption>
      <Card x={330} y={308} w={215} h={70} title="持久任务状态与检查点" sub="目标 / 进度 / 记录 / 工作区" hue="yellow"/>
      <Card x={590} y={308} w={145} h={70} title="恢复调度" sub="核对结果，确定续跑点" hue="peach"/>
      <Arrow points={[[412,215],[412,308]]}/><Arrow points={[[545,343],[590,343]]}/><Arrow points={[[662,308],[662,215]]}/>
      <Caption x={532} y={407}>任务可以暂停、恢复或换实例继续</Caption>
    </DiagramZone>
    <Caption y={466}>不是把一次调用拖得更久；长程任务也可以只由一个 Agent 推进</Caption>
  </>;
}

function MultiAgent() {
  const roles=[
    {x:40,title:'规划角色',context:'目标 / 业务约束',tools:'只读仓库',output:'修改计划',sub:'只交必要的计划',hue:'blue' as const},
    {x:290,title:'编写角色',context:'计划 / 相关代码',tools:'读写文件 / 本地测试',output:'差异 + 测试记录',sub:'用变更证据交付',hue:'lavender' as const},
    {x:540,title:'评审角色',context:'要求 / 差异 / 测试记录',tools:'只读文件 / 独立测试',output:'通过或退回',sub:'可否决本次交付',hue:'sage' as const},
  ];
  return <>
    <Heading title="Multi-Agent：分开上下文、工具权限与评审权" sub="单个角色同时写代码又自审，容易缺少独立检查；分工必须有真实边界"/>
    {roles.map(r=><g key={r.title}>
      <DiagramZone x={r.x} y={115} w={220} h={235} title={r.title} hue={r.hue}>
        <DiagramZone x={r.x+20} y={156} w={180} h={62} title="独立上下文" hue="paper"><Caption x={r.x+110} y={193}>{r.context}</Caption></DiagramZone>
        <DiagramZone x={r.x+20} y={263} w={180} h={62} title="受限工具集" hue="paper"><Caption x={r.x+110} y={300}>{r.tools}</Caption></DiagramZone>
      </DiagramZone>
      <Card x={r.x+30} y={385} w={160} h={55} title={r.output} sub={r.sub} hue={r.hue}/>
      <Arrow points={[[r.x+110,350],[r.x+110,385]]}/>
    </g>)}
    <Arrow points={[[230,412],[320,412]]} label="交计划"/><Arrow points={[[480,412],[570,412]]} label="交证据"/>
    <Arrow points={[[650,440],[650,466],[400,466],[400,440]]} label="退回修改" dashed/>
    <text x="400" y="494" textAnchor="middle" fontSize="12" fill="#776981">代码协作示例：权限由系统实施，评审者拥有独立退回权</text>
  </>;
}

function Hybrid() {
  return <>
    <Heading title="Hybrid：固定骨架，局部动态判断" sub="Agent 可以嵌入工作流，也可以复用经过验证的工作流或 Skill"/>
    <DiagramZone x={265} y={146} w={205} h={145} title="受限的 Agent 步骤" hue="lavender" dashed/>
    <Card x={55} y={202} w={135} h={65} title="规则校验" sub="固定流程" hue="blue"/>
    <Card x={290} y={202} w={155} h={65} title="异常调查" sub="Agent 动态判断" hue="lavender"/>
    <Card x={565} y={202} w={150} h={65} title="人工审批" sub="高影响动作先确认" hue="peach"/>
    <Arrow points={[[190,234],[290,234]]}/><Arrow points={[[445,234],[565,234]]}/>
    <Card x={290} y={368} w={155} h={58} title="可靠方法" sub="Workflow / Skill" hue="yellow"/>
    <Card x={565} y={368} w={150} h={58} title="既定操作" sub="按授权执行" hue="sage"/>
    <Arrow points={[[368,267],[368,368]]} label="调用"/>
    <Arrow points={[[640,267],[640,368]]} label="批准"/>
    <Caption y={464}>低风险可多给自主权，高风险要收紧检查与审批</Caption>
  </>;
}

function Anatomy() {
  return <>
    <Heading title="Agent = Model + Harness" sub="先看整体，再分清模型之外的工程职责"/>
    <DiagramZone x={35} y={108} w={730} h={325} title="Agentic Application：接上业务、数据与用户交互" hue="paper">
      <DiagramZone x={60} y={151} w={680} h={240} title="Agent" hue="lavender">
        <Card x={85} y={233} w={130} h={75} title="Model" sub="理解 / 推理 / 决策" hue="lavender"/>
        <Arrow points={[[215,270],[250,270]]}/>
        <DiagramZone x={250} y={184} w={465} h={183} title="广义 Harness：工程职责集合" hue="paper">
          <Card x={270} y={217} w={130} h={52} title="Context" sub="当下需要的信息" hue="blue"/>
          <Card x={415} y={217} w={130} h={52} title="State / Memory" sub="进度 / 可复用经验" hue="yellow"/>
          <Card x={560} y={217} w={135} h={52} title="Tool / Skill / 协议" sub="操作 / 方法 / 连接" hue="sage"/>
          <Card x={270} y={294} w={130} h={52} title="任务循环" sub="模型与工具的调用" hue="lavender"/>
          <Card x={415} y={294} w={130} h={52} title="运行与隔离" sub="调度 / 沙箱 / 恢复" hue="peach"/>
          <Card x={560} y={294} w={135} h={52} title="控制与检查" sub="权限 / 记录 / 评估" hue="blue"/>
        </DiagramZone>
      </DiagramZone>
      <Caption y={417}>业务定义成功标准，通用组件不能替代业务验收</Caption>
    </DiagramZone>
    <Caption y={467}>这里的 Harness 是广义用法，不是一个包办所有工作的组件</Caption>
  </>;
}

function TaskLenses() {
  return <>
    <Heading title="六个观察面 · ①目标 ②调整 ③行动" sub="先看任务为什么做、依据什么改变步骤，以及有没有真正改变环境"/>
    <StepBadge x={145} y={113} num={1}/><StepBadge x={400} y={113} num={2}/><StepBadge x={655} y={113} num={3}/>
    <DiagramZone x={40} y={150} w={210} h={270} hue="sage">
      <Card x={60} y={180} w={170} h={65} title="验收目标" sub="给接口增加输入校验" hue="sage"/>
      <Caption x={145} y={310}>成功标准</Caption><Caption x={145} y={350}>空参数 → 返回明确错误</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={150} w={210} h={270} hue="lavender">
      <Card x={315} y={180} w={170} h={65} title="动态调整" sub="测试失败后选择下一步" hue="lavender"/>
      <Tiny x={400} y={325} w={160} label="改实现 / 补测试"/>
      <Arrow points={[[400,245],[400,312]]}/>
      <Caption x={400} y={387}>按反馈调整，而非固定重放</Caption>
    </DiagramZone>
    <DiagramZone x={550} y={150} w={210} h={270} hue="blue">
      <Card x={570} y={180} w={170} h={65} title="外部行动" sub="写文件 / 调 API / 跑命令" hue="blue"/>
      <Card x={575} y={315} w={160} h={55} title="实际变更证据" sub="Diff / 测试返回"/>
      <Arrow points={[[655,245],[655,315]]}/>
    </DiagramZone>
    <Arrow points={[[230,212],[315,212]]}/><Arrow points={[[485,212],[570,212]]}/>
    <Caption y={464}>右栏逐项对齐本页三面；下一页补齐状态、限制与改进</Caption>
  </>;
}

function AssuranceLenses() {
  return <>
    <Heading title="六个观察面 · ④状态 ⑤限制 ⑥改进" sub="任务推进后，进度留在哪里、约束谁来执行、改好没有如何确认？"/>
    <StepBadge x={145} y={113} num={4}/><StepBadge x={400} y={113} num={5}/><StepBadge x={655} y={113} num={6}/>
    <DiagramZone x={40} y={150} w={210} h={270} hue="yellow">
      <Tiny x={92} y={200} w={65} label="实例 A"/><Tiny x={200} y={200} w={65} label="实例 B"/>
      <Card x={60} y={295} w={170} h={65} title="持久任务记录" sub="跨步骤保存目标与进度" hue="yellow"/>
      <Arrow points={[[92,213],[92,295]]}/><Arrow points={[[200,295],[200,213]]}/>
      <Caption x={145} y={392}>执行实例换了，记录仍在</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={150} w={210} h={270} hue="peach">
      <Card x={315} y={180} w={170} h={55} title="模型提出操作" hue="lavender"/>
      <Card x={315} y={300} w={170} h={65} title="系统强制策略" sub="权限 / 沙箱 / 预算 / 审批" hue="peach"/>
      <Arrow points={[[400,235],[400,300]]}/>
      <Caption x={400} y={399}>允许 / 等待审批 / 拒绝</Caption>
    </DiagramZone>
    <DiagramZone x={550} y={150} w={210} h={270} hue="blue">
      <Card x={570} y={180} w={170} h={55} title="执行轨迹" sub="调用 / 状态 / 资源 / 反馈" hue="blue"/>
      <Card x={570} y={300} w={170} h={65} title="评估新版本" sub="回归 / 灰度 / 不合格回滚" hue="sage"/>
      <Arrow points={[[655,235],[655,300]]}/>
      <Caption x={655} y={399}>依据证据改进，不凭印象</Caption>
    </DiagramZone>
    <Caption y={464}>六项用于判断，不是要求每个应用全开所有功能</Caption>
  </>;
}

function ApplicationAndPlatform() {
  return <>
    <Heading title="框架提供零件，应用负责业务，平台共享保障" sub="应用形态与平台能力是两条轴，不用捆绑升级"/>
    <DiagramZone x={45} y={115} w={335} h={155} title="业务应用 A · 单智能体" hue="blue">
      <Card x={65} y={156} w={125} h={60} title="目标与验收" sub="业务方定义" hue="sage"/>
      <Card x={225} y={156} w={130} h={60} title="构建与编排" sub="狭义 Harness" hue="lavender"/>
      <Arrow points={[[190,186],[225,186]]}/>
      <Caption x={212} y={250}>框架 / SDK 不等于完整应用</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={115} w={335} h={155} title="业务应用 B · 可独立选择形态" hue="peach">
      <Card x={440} y={156} w={125} h={60} title="目标与验收" sub="业务方定义" hue="sage"/>
      <Card x={600} y={156} w={130} h={60} title="构建与编排" sub="循环 / 工具 / 停止" hue="lavender"/>
      <Arrow points={[[565,186],[600,186]]}/>
      <Caption x={587} y={250}>共享平台不替业务决定怎么做</Caption>
    </DiagramZone>
    <Arrow points={[[290,270],[290,335]]} label="按需复用"/>
    <Arrow points={[[665,270],[665,335]]} label="按需复用"/>
    <DiagramZone x={45} y={335} w={710} h={95} title="共享平台：执行治理方的权限与发布策略" hue="paper">
      <Card x={65} y={363} w={145} h={46} title="调度 / 沙箱" hue="blue"/>
      <Card x={240} y={363} w={145} h={46} title="工作区 / 记忆" hue="yellow"/>
      <Card x={415} y={363} w={145} h={46} title="预算 / 权限" hue="peach"/>
      <Card x={590} y={363} w={145} h={46} title="记录 / 审计" hue="sage"/>
    </DiagramZone>
    <Caption y={465}>共享的是通用运行保障，业务目标与授权责任仍有归属</Caption>
  </>;
}

function Maturity() {
  const levels=[
    {x:65,y:300,h:140,fill:'#eaf3e8',level:'L1',name:'辅助生成',scene:'知识助手',lines:['生成内容 / 检索','人负责执行与验收']},
    {x:235,y:240,h:200,fill:'#e7f1f9',level:'L2',name:'受控自动化',scene:'交易审批',lines:['固定步骤与分支','结构化输出 / 审批','可局部嵌入 Agent','未知异常需转交']},
    {x:405,y:180,h:260,fill:'#f2edf9',level:'L3',name:'Agent 执行',scene:'研发 / 研究',lines:['动态选择工具','保存进度 / 中断恢复','隔离、权限与核验','记录过程并控制成本','警惕错误传播']},
    {x:575,y:120,h:320,fill:'#fdf6df',level:'L4',name:'规模运营',scene:'多任务 / 多租户',lines:['多任务 / 多租户资源','统一策略 / 权限预算','可观测与质量评估','回归 / 灰度 / 回滚','平台与组织共同治理']},
  ];
  return <>
    <Heading title="最低充分架构：在够用的台阶落脚" sub="分析应用成熟度的参考标尺，不是企业评级，也不是必经关卡"/>
    {levels.map(l=><g key={l.level}>
      <path d={`M${l.x} ${l.y}h150v${l.h}h-150Z`} fill={l.fill} stroke="#594d40" strokeWidth="1.8"/>
      <text x={l.x+75} y={l.y+26} textAnchor="middle" fontSize="21" fontWeight="750" fill="#59446a">{l.level}</text>
      <text x={l.x+75} y={l.y+51} textAnchor="middle" fontSize="14" fill="#655b50">{l.name}</text>
      {l.lines.map((line,i)=><text key={line} x={l.x+75} y={l.y+83+i*(l.h-108)/Math.max(1,l.lines.length-1)} textAnchor="middle" fontSize="12.5" fill="#655b50">{line}</text>)}
      <text x={l.x+75} y={l.y-16} textAnchor="middle" fontSize="14" fontWeight="650" fill="#665675">{l.scene}</text>
    </g>)}
    <Caption y={465}>L4 不是新形态；单智能体也可以处于 L3 或 L4</Caption>
    <text x="400" y="488" textAnchor="middle" fontSize="12.5" fill="#776981">够用即停：任务目标、成本与风险可接受，再谈增加复杂度</text>
  </>;
}

function Responsibilities() {
  return <>
    <Heading title="先定任务与责任，再填技术组件" sub="架构先划边界，构建、运行、治理和调优持续发生"/>
    <DiagramZone x={45} y={120} w={255} h={300} title="架构：明确任务契约" hue="paper">
      <Card x={70} y={158} w={205} h={55} title="目标 / 验收标准" hue="sage"/>
      <Card x={70} y={243} w={205} h={55} title="风险 / 自主范围" hue="peach"/>
      <Card x={70} y={328} w={205} h={55} title="人机分工 / 检查点" hue="blue"/>
    </DiagramZone>
    <DiagramZone x={345} y={112} w={410} h={308} title="实现：在约定边界内运行" hue="paper">
      <DiagramZone x={365} y={153} w={365} h={105} title="构建：组合能力" hue="lavender">
        <Card x={381} y={190} w={98} h={45} title="模型 / 循环" hue="lavender"/>
        <Card x={496} y={190} w={98} h={45} title="信息 / 状态" hue="yellow"/>
        <Card x={611} y={190} w={98} h={45} title="工具 / 方法" hue="sage"/>
      </DiagramZone>
      <Card x={382} y={340} w={130} h={55} title="运行与治理" sub="调度 / 隔离 / 授权" hue="peach"/>
      <Card x={599} y={340} w={130} h={55} title="评估与调优" sub="轨迹 / 回归 / 灰度" hue="blue"/>
      <Arrow points={[[545,258],[545,287],[447,287],[447,340]]}/>
      <Arrow points={[[512,367],[599,367]]}/>
      <Arrow points={[[664,340],[664,300],[740,300],[740,212],[730,212]]} dashed/>
    </DiagramZone>
    <Arrow points={[[300,270],[329,270],[329,212],[365,212]]}/>
    <Caption y={461}>先定身份与审批责任；评估不合格，新版本应能回滚</Caption>
  </>;
}

function Recovery() {
  return <>
    <Heading title="容器健康 ≠ 任务已正确恢复" sub="外部系统可能已经改变，进程重启不会自动补齐业务判断"/>
    <DiagramZone x={40} y={110} w={340} h={315} title="只盯执行进程" hue="paper">
      <VerdictBadge x={61} y={134} ok={false} text="把重启当恢复"/>
      <Card x={65} y={195} w={135} h={55} title="容器重启" sub="实例恢复健康" hue="blue"/>
      <Card x={65} y={298} w={135} h={55} title="从头重放" sub="不知道已做过什么" hue="peach"/>
      <Arrow points={[[132,250],[132,298]]}/>
      <Card x={245} y={287} w={110} h={75} title="外部系统" sub="此前已变更" hue="yellow"/>
      <Arrow points={[[200,325],[245,325]]}/>
      <text x="300" y="395" textAnchor="middle" fontSize="19" fontWeight="750" fill="#b46e57">变更 × 2</text>
    </DiagramZone>
    <DiagramZone x={420} y={110} w={340} h={315} title="恢复任务与操作" hue="sage">
      <VerdictBadge x={441} y={134} ok text="先核对进度，再继续"/>
      <Card x={445} y={195} w={120} h={55} title="新执行实例" hue="blue"/>
      <Card x={615} y={195} w={120} h={55} title="Run 状态" sub="已做动作 / 待审批" hue="yellow"/>
      <Arrow points={[[565,222],[615,222]]}/>
      <Card x={445} y={295} w={120} h={55} title="核对外部" sub="确认动作是否生效" hue="sage"/>
      <Arrow points={[[675,250],[675,273],[505,273],[505,295]]}/>
      <Card x={615} y={353} w={120} h={55} title="精确续跑" sub="跳过已完成动作" hue="sage"/>
      <Arrow points={[[505,350],[505,380],[615,380]]}/>
    </DiagramZone>
    <Caption y={463}>结果不明先查证，再决定重试、撤销或补偿</Caption>
  </>;
}

function Authorization() {
  return <>
    <Heading title="启动有权限 ≠ 每次操作都获准" sub="检查放在模型不能绕过的位置，且依据当前身份与策略"/>
    <DiagramZone x={40} y={110} w={340} h={315} title="只检查启动时的凭据" hue="paper">
      <VerdictBadge x={61} y={134} ok={false} text="后续动作直接放行"/>
      <Card x={65} y={200} w={115} h={55} title="启动授权" hue="yellow"/>
      <Card x={235} y={200} w={120} h={55} title="读取数据" hue="blue"/>
      <Arrow points={[[180,227],[235,227]]}/>
      <Card x={235} y={335} w={120} h={55} title="高影响操作" sub="沿用旧授权" hue="peach"/>
      <Arrow points={[[295,255],[295,335]]} label="不再检查"/>
      <Caption x={145} y={390}>撤权后仍可能执行</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={110} w={340} h={315} title="每次调用都经过策略闸门" hue="sage">
      <VerdictBadge x={441} y={134} ok text="逐次校验，可撤销"/>
      <Card x={445} y={200} w={110} h={55} title="提出操作" hue="lavender"/>
      <Card x={610} y={200} w={125} h={55} title="策略闸门" sub="身份 / 资源 / 预算" hue="peach"/>
      <Arrow points={[[555,227],[610,227]]}/>
      <Card x={445} y={345} w={110} h={55} title="允许的工具" hue="blue"/>
      <Card x={620} y={345} w={110} h={55} title="等待审批" sub="高风险动作" hue="yellow"/>
      <Arrow points={[[635,255],[635,288],[500,288],[500,345]]} label="放行"/>
      <Arrow points={[[700,255],[700,345]]} label="暂停"/>
    </DiagramZone>
    <Caption y={463}>Agent 提议，系统强制检查；授权和发布由治理负责者决定</Caption>
  </>;
}

function Summary() {
  return <>
    <Heading title="第一章的选型底线：够用、可控、能核验" sub="应用形态与成熟度分开判断"/>
    <Card x={330} y={105} w={140} h={60} title="业务目标" sub="成功标准 / 风险" hue="sage"/>
    <Arrow points={[[400,165],[400,195]]}/>
    <path d="M400 195L465 235L400 275L335 235Z" fill="#fdf6df" stroke="#594d40" strokeWidth="1.8"/>
    <text x="400" y="239" textAnchor="middle" fontSize="14" fontWeight="650">路径固定？</text>
    <Card x={95} y={345} w={145} h={65} title="Workflow" sub="预设步骤与分支" hue="blue"/>
    <Card x={555} y={345} w={145} h={65} title="Agent" sub="按反馈动态推进" hue="lavender"/>
    <Arrow points={[[335,235],[167,235],[167,345]]} label="能写清"/>
    <Arrow points={[[465,235],[627,235],[627,345]]} label="写不全"/>
    <Card x={330} y={345} w={140} h={65} title="Hybrid" sub="固定与动态组合" hue="sage"/>
    <Arrow points={[[240,378],[330,378]]} dashed/><Arrow points={[[555,378],[470,378]]} dashed/>
    <Caption y={457}>跨会话再加持久保障，多角色再加协作；不要为名称升级</Caption>
  </>;
}

const flatPages:IllustrationPages={
'llm-ch01-index': [{label:'第一章可点击知识递进路线图',render:(_paused,select)=><ChapterIndex onSelectLesson={select}/>}],
'llm-agent': [
    {label:'Agent Model Harness 全景职责解剖图',render:()=> <Anatomy/>},
    {label:'六个观察面之一至三 目标 调整 外部行动',render:()=> <TaskLenses/>},
    {label:'六个观察面之四至六 状态 限制 改进',render:()=> <AssuranceLenses/>},
    {label:'业务应用 构建框架 共享平台的职责边界',render:()=> <ApplicationAndPlatform/>},
  ],
'llm-production': [
    {label:'L1 至 L4 各级内部能力与适用边界阶梯图',render:()=> <Maturity/>},
    {label:'先定架构责任 再组合构建运行治理调优',render:()=> <Responsibilities/>},
    {label:'容器重启与任务恢复的正误对照',render:()=> <Recovery/>},
    {label:'启动授权与逐次操作授权的正误对照',render:()=> <Authorization/>},
  ],
'llm-summary': [{label:'按任务选择最低充分架构的回顾图',render:()=> <Summary/>}]
};

// Chapter-local isometric stages preserve the lesson's spatial identities.
export const pages:IllustrationPages={...flatPages};
for (const lesson of lessons) {
 const renderStage=isoScenes[lesson.scene];
 if (!renderStage) continue;
 lesson.steps.forEach(step=>{step.animated=true;step.anchor=step.anchor.slice(0,6);});
 pages[lesson.scene]=lesson.steps.map((step,index)=>({
  label:step.title,canvas:'iso' as const,render:paused=>renderStage(index,paused),
 }));
}

// Capability anatomy and the L1–L4 ruler remain concrete 2D explanations.
// The responsibility page instead follows one application's shared execution path.
pages['llm-production'][0]=flatPages['llm-production'][0];
const maturityLesson=lessons.find(lesson=>lesson.scene==='llm-production');
if(maturityLesson) maturityLesson.steps[0].animated=false;
pages['llm-agent'][3]={label:'业务、框架与共享平台的运行责任',canvas:'iso',render:paused=><ApplicationPlatform paused={paused}/>};
const applicationLesson=lessons.find(lesson=>lesson.scene==='llm-agent');
if(applicationLesson) applicationLesson.steps[3].animated=true;
