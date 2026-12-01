import type {Lesson} from '../../types';
import {llmFrontMatterSources} from '../../llmIndex';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type SelectLesson,type IllustrationPages} from '../shared';

export const llmChapterSource = {
  title: '第 01 章 AI 原生应用的新阶段',
  url: 'https://aliyun.github.io/ai-agent-handbook/architecture/chapter-01.html',
  attribution: '阿里云与社区贡献者 · Apache-2.0',
};
const chapterGuide: Lesson = {
  id: 'llm-ch01-index', title: '本章导读', scene: 'llm-ch01-index', isOverview: true,
  sourceUrl: llmFrontMatterSources.architecture,
  steps: [{
    title: '既想让 AI 真干活，又怕把系统做失控', anchor: '看内容与变更',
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
        title: '交付对象变了，验收也要变', anchor: '让反馈回流',
        lead: '内容看回答，任务还要看真实变更。',
        points: [
          { label: '上一阶段', text: '问答、检索、辅助工具仍适合内容交付' },
          { label: '新要求', text: '同时检查工具、文件、环境与最终结果' },
          { label: '决策权', text: '执行路径由预设或人控制，走向受控动态判断' },
        ],
        takeaway: '验收代码任务时，同时查看 Diff、测试、构建与实际环境结果。',
      },
      {
        title: 'Coding Agent：执行结果回到判断里', anchor: '提取共同保障',
        lead: '读库、改文件、跑测试，靠反馈形成闭环。', animated: true,
        points: [
          { label: '先定位', text: '搜索相关代码，准备当前所需上下文' },
          { label: '再执行', text: '工具写文件、跑命令，失败后调整动作' },
          { label: '再验收', text: '用测试、构建和文件差异核对实际交付' },
          { label: '人参与', text: '目标、计划、高风险动作与验收需人引导' },
        ],
        takeaway: '把失败结果回送重判，在高风险动作和最终验收处请人介入。',
      },
      {
        title: '跨领域复用的是执行保障', anchor: '先看控制权',
        lead: '研究、分析与运维也需要同一套工程保障。',
        points: [
          { label: '信息', text: '筛选上下文、保留摘要，避免装入整个仓库' },
          { label: '进度', text: '计划、状态和检查点独立保存，支持续跑' },
          { label: '控制', text: '隔离、授权、审批与评估约束实际行动' },
          { label: '复用', text: '通用保障共享，业务目标和验收仍各自定义' },
        ],
        takeaway: '共享信息准备、进度保存与权限核验，业务目标和验收各自维护。',
      },
    ],
  },
  {
    id: 'ai-native-forms', title: '1.2 怎样选应用形态', scene: 'llm-forms',
    steps: [
      {
        title: '先看谁决定下一步', anchor: '进入单体循环',
        lead: '问答、工作流与辅助工具，都有适合的位置。',
        points: [
          { label: '问答检索', text: 'Chat/RAG 主要交付内容，由人阅读判断' },
          { label: '工作流', text: '步骤与分支预先确定，适合稳定的业务规则' },
          { label: '辅助工具', text: 'Copilot 辅助，人持续决定目标和下一步' },
        ],
        takeaway: '选型先列谁决定下一步、能改哪些环境、是否需要跨会话继续。',
      },
      {
        title: 'Single-Agent：一个受限的任务循环', anchor: '换实例续跑',
        lead: '一个 Agent 根据反馈，持续选择本任务的下一步。',
        points: [
          { label: '信息', text: '一个角色维护当前目标、相关文件和工具反馈' },
          { label: '行动', text: '在授权工具集内读文件、改代码和运行测试' },
          { label: '扩展条件', text: '需要跨会话持续推进时，再加持久接点与恢复调度' },
          { label: '何时分工', text: '上下文、权限或独立评审受限时再考虑协作' },
        ],
        takeaway: '先验证单个任务循环的上限，再为持续时间或职责限制追加机制。',
      },
      {
        title: 'Long-Horizon：让任务跨过一次会话', anchor: '拆开角色边界',
        lead: '长程把任务进度从单次会话和进程中独立出来。',
        points: [
          { label: '基准限制', text: '只存会话内的状态，会随实例结束而失去接点' },
          { label: '新增部件', text: '持久状态、检查点和恢复调度独立保存任务' },
          { label: '继续任务', text: '实例替换后读取进度，核对结果再恢复执行' },
          { label: '运行代价', text: '增加调度、隔离、恢复与成本控制的要求' },
        ],
        takeaway: '恢复须取回持久接点与工作区，并核对结果不明的动作。',
      },
      {
        title: 'Multi-Agent：分开信息、权限与评审权', anchor: '固定动态组合',
        lead: '协作的价值在角色隔离与检查，不在多调用模型。',
        points: [
          { label: '规划角色', text: '独立上下文，只读仓库，交付修改计划' },
          { label: '编写角色', text: '只接必要计划与文件，授权写入并提交证据' },
          { label: '评审角色', text: '独立读取要求与差异，可退回修改' },
          { label: '协作代价', text: '交接、共享状态和错误传播都需要额外管理' },
        ],
        takeaway: '独立评审保留退回权，角色交接只传必要信息。',
      },
      {
        title: 'Hybrid：固定骨架容纳动态判断', anchor: '拆开整体职责',
        lead: '固定流程、受限 Agent 和人工审批可以共存。',
        points: [
          { label: '固定部分', text: '校验与既定操作复用已测试流程' },
          { label: '动态部分', text: '异常调查交给受限 Agent，必要时调用可靠方法' },
          { label: '高影响', text: '执行前检查与审批，风险越高约束越明确' },
        ],
        takeaway: '固定规则用流程锁住，未知路径交给受限判断，高影响动作先审批。',
      },
    ],
  },
  {
    id: 'ai-native-agent', title: '1.3 组成与职责边界', scene: 'llm-agent',
    steps: [
      {
        title: 'Agent = Model + Harness', anchor: '看前三观察面',
        lead: '模型作判断，工程系统组织受控执行。',
        points: [
          { label: '模型', text: '理解、推理、生成和选择动作' },
          { label: '工程职责', text: '此处广义指模型外的工程职责集合' },
          { label: '信息分工', text: '上下文管当下，状态管进度，记忆管可复用经验' },
          { label: '行动分工', text: '工具负责执行，技能组织方法，协议约定连接' },
        ],
        takeaway: '业务定义目标与成功标准，组件和平台提供执行与核验能力。',
      },
      {
        title: '观察面 ①—③：目标、判断与外部行动', anchor: '补齐后三面',
        lead: '先看任务为什么做、怎样选步骤、是否真正行动。',
        points: [
          { label: '①目标', text: '给出结果合格标准，而不只是一句问题' },
          { label: '②调整', text: '根据工具结果改变下一步，不只走固定脚本' },
          { label: '③行动', text: '通过 API、文件或命令实际操作外部环境' },
        ],
        takeaway: '核对目标、决策记录与环境变更能否对应，再扩大自主范围。',
      },
      {
        title: '观察面 ④—⑥：状态、限制与改进', anchor: '分清应用平台',
        lead: '再看能否记住进度、强制约束并核验改进。',
        points: [
          { label: '④状态', text: '跨步骤保存任务，必要时支持暂停和恢复' },
          { label: '⑤限制', text: '权限、沙箱、预算与审批由系统强制执行' },
          { label: '⑥改进', text: '留下轨迹与评估，新版本经回归和灰度验证' },
        ],
        takeaway: '按任务风险补齐状态和约束，用轨迹、回归与灰度验证新版本。',
      },
      {
        title: '框架、应用、平台，边界各不相同', anchor: '按风险选层级',
        lead: '构建工具不等于业务应用，共享平台也不替业务验收。',
        points: [
          { label: '业务应用', text: '定义目标、成功标准并接入业务环境' },
          { label: '构建编排', text: '狭义 Harness 准备上下文并组织模型与工具' },
          { label: '共享平台', text: '提供调度、沙箱、持久化、预算与审计' },
          { label: '治理责任', text: '负责者定授权与发布策略，平台执行检查' },
        ],
        takeaway: '框架选型、业务验收和平台保障分开定责任，避免互相顶替。',
      },
    ],
  },
  {
    id: 'ai-native-production', title: '1.4 从演示到稳定运行', scene: 'llm-production',
    steps: [
      {
        title: '成熟度标尺：在够用的位置落脚', anchor: '先定责任边界',
        lead: 'L1–L4 用来找缺口，不是催着系统升级。',
        points: [
          { label: 'L1 生成', text: '内容与检索辅助，人负责后续执行和验收' },
          { label: 'L2 受控', text: '固定流程与审批，适合规则稳定的业务' },
          { label: 'L3 执行', text: '动态工具、持久状态与恢复，也要控成本风险' },
          { label: 'L4 运营', text: '共享资源、统一治理与持续优化，不是新形态' },
        ],
        takeaway: '长期停在够用级别，可靠性或规模出现缺口时才补组件。',
      },
      {
        title: '架构先定责任，工具再来填位', anchor: '核对恢复接点',
        lead: '先确定目标、风险与分工，再选择技术组件。',
        points: [
          { label: '架构构建', text: '定自主范围，再组合模型、信息、工具与循环' },
          { label: '运行', text: '排队调度、保存状态、隔离执行与恢复中断' },
          { label: '治理', text: '明确责任、身份、审批、审计和异常处理' },
          { label: '调优', text: '依据轨迹评估，回归、灰度，不合格可回滚' },
        ],
        takeaway: '架构评审先写自主范围、成功条件与审批点，再决定工具栈。',
      },
      {
        title: '容器健康，不等于任务恢复', anchor: '逐次检查授权',
        lead: '重启进程后，先核对进度与外部变更再续跑。',
        points: [
          { label: '错误重放', text: '盲目重跑可能再次修改已更新的外部系统' },
          { label: '正确续跑', text: '读取 Run 状态，核对已做动作与待审批项' },
          { label: '结果不明', text: '先查实际结果，再决定重试、撤销或补偿' },
          { label: '基础设施', text: '云与 Kubernetes 提供支撑，任务层保障仍需接上' },
        ],
        takeaway: '恢复前对账已执行、待审批与结果不明动作，禁止无条件重放。',
      },
      {
        title: '启动获准，不等于每次操作获准', anchor: '收拢选型判断',
        lead: '每次高影响动作，都要经过不可绕过的检查。',
        points: [
          { label: '逐次检查', text: '按当前身份、资源与策略判断本次动作' },
          { label: '人工介入', text: '需要时等待审批，权限和预算可收回' },
          { label: '共享保障', text: '运行与治理机制统一，业务决策仍归业务' },
          { label: '尚未定论', text: 'Agentic OS 的产品范围仍在探索' },
        ],
        takeaway: '校验放在模型不能绕过的执行路径，逐次检查高影响动作。',
      },
    ],
  },
  {
    id: 'ai-native-summary', title: '1.5 本章小结', scene: 'llm-summary',
    steps: [{
      title: '选对形态，补齐保障，核验交付', anchor: '进入参考架构',
      lead: '应用形态看任务组织，成熟度看运行与治理。',
      points: [
        { label: '任务', text: '模型与工程系统协作，交付可核验结果' },
        { label: '选型', text: '固定与动态可混合，持续与分工可独立' },
        { label: '工程', text: '补齐状态、权限、恢复、观测与评估' },
        { label: '下一章', text: '第 02 章再展开完整参考架构' },
      ],
      takeaway: '先验证简单方案能否可靠交付，再为明确限制增加运行或协作能力。',
    }],
  },
];

function Generations() {
  return <>
    <Heading title="同样一句完成，交付凭据却不同" sub="生成内容仍有价值；开始改变环境，就要接上另一套验收"/>
    <ArtifactWindow x={50} y={116} w={320} h={283} title="Chat / RAG · 回答窗口" hue="blue">
      <Caption x={210} y={179}>问题：怎样修复这个接口？</Caption>
      <Card x={78} y={213} w={264} h={69} title="建议增加输入校验" hue="blue"/>
      <SlotTape x={78} y={319} cells={[{text:'阅读',w:88},{text:'判断',w:88},{text:'人执行',w:88,hue:'yellow'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={116} w={320} h={283} title="Coding Agent · 交付记录" hue="sage">
      <Caption x={590} y={179}>目标：修复接口并通过检查</Caption>
      <SlotTape x={453} y={217} label="变更和检查逐项留下记录" cells={[{text:'Diff',w:90,hue:'blue'},{text:'测试',w:90,hue:'sage'},{text:'构建',w:90,hue:'sage'}]}/>
      <Caption x={590} y={306}>文件已经改变，命令有实际返回</Caption>
      <VerdictBadge x={468} y={342} ok text="审阅结果后再交付"/>
    </ArtifactWindow>
    <Caption x={210} y={437}>内容由人阅读判断，再决定行动</Caption>
    <Caption x={590} y={437}>过程、环境和结果一起核对</Caption>
    <Arrow points={[[375,259],[424,259]]}/>
  </>;
}

function CodingLoop({paused}: {paused:boolean}) {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'当前任务',value:'修复接口',tone:'neutral'},{label:'文件变更',value:'等待核验',tone:'yellow'},{label:'测试反馈',value:'回到判断',tone:'peach'}]}/>
    <Caption y={103}>搜索相关代码 → 受控写入 → 测试报错回流</Caption>
    <IsoFlow originY={280} unit={25} points={[point(227,257),point(353,207)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(447,211),point(588,265)]} active arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(635,314),point(635,380),point(515,380)]} active failed marbleFill="#e26b58" arrow paused={paused}/>
    <IsoFlow originY={280} unit={25} points={[point(282,380),point(180,380),point(180,309)]} active failed marbleFill="#e26b58" arrow paused={paused}/>
    <IsoCubeBlock x={0} y={0} originX={180} originY={255} unit={25} dx={2} dy={2} title="模型" glyph="model" spec="按反馈重选动作"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={195} unit={25} dx={2} dy={2} title="仓库" glyph="memory" tone="sage" spec="搜索 / 读取相关文件"/>
    <IsoCubeBlock x={0} y={0} originX={635} originY={260} unit={25} dx={2} dy={2} title="沙箱" glyph="cpu" tone="yellow" spec="改文件 / 执行测试"/>
    <StepBadge x={303} y={150} num={1}/><StepBadge x={565} y={216} num={2}/>
    <ArtifactWindow x={285} y={331} w={230} h={105} title="测试返回 / 文件差异" hue="peach">
      <Caption y={391}>FAIL：空参数未被拒绝</Caption>
      <Caption y={419}>修正后重跑测试，审阅 Diff</Caption>
    </ArtifactWindow>
    <StepBadge x={266} y={343} num={3}/>
    <StageLegend x={48} y={473} items={[{label:'工具请求',color:'#f3d478'},{label:'失败反馈',color:'#e26b58',failed:true}]}/>
    <Caption x={590} y={477}>人可在关键节点纠正方向</Caption>
  </>;
}

function SharedCapabilities() {
  return <>
    <Heading title="业务不同，执行保障却反复出现" sub="从编程延伸到研究、数据分析、运维与客服"/>
    <Card x={65} y={110} w={190} h={60} title="研究报告" sub="材料 / 引用 / 核对" hue="blue"/>
    <Card x={305} y={110} w={190} h={60} title="代码与数据" sub="文件 / 工具 / 测试" hue="lavender"/>
    <Card x={545} y={110} w={190} h={60} title="运维与工单" sub="方案 / 操作 / 确认" hue="sage"/>
    <Arrow points={[[160,174],[160,202],[400,202]]}/><Arrow points={[[640,174],[640,202],[400,202]]}/><Arrow points={[[400,174],[400,202]]}/>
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
    <text x="285" y="474" textAnchor="middle" fontSize="12.5" fill="#776981">边界拖到编码再定，后续运行治理容易失序</text>
    <Card x={560} y={440} w={185} h={32} title="1.5 回收本章判断" onClick={jump('ai-native-summary')}/>
  </>;
}

function HumanDirectedForms() {
  return <>
    <Heading title="三种控制权，长成三种执行路径" sub="同样接入模型，决定下一步的人或代码并不相同"/>
    <DiagramZone x={44} y={120} w={218} h={306} title="Chat / RAG" hue="blue">
      <Card x={64} y={156} w={178} h={55} title="人提出问题"/>
      <Arrow points={[[153,211],[153,255]]}/>
      <ArtifactWindow x={64} y={255} w={178} h={113} title="检索后的回答" hue="blue"><Caption x={153} y={319}>人阅读并判断</Caption><Caption x={153} y={348}>再决定如何使用</Caption></ArtifactWindow>
      <Caption x={153} y={404}>交付内容</Caption>
    </DiagramZone>
    <DiagramZone x={291} y={120} w={218} h={306} title="Workflow" hue="sage">
      <Card x={311} y={156} w={178} h={55} title="预先写好的规则" hue="sage"/>
      <Arrow points={[[400,211],[400,250]]}/>
      <Card x={311} y={250} w={178} h={52} title="校验是否通过？" hue="yellow"/>
      <Arrow points={[[350,302],[350,344]]}/><Arrow points={[[450,302],[450,344]]}/>
      <SlotTape x={311} y={347} cells={[{text:'是：流转',w:89,hue:'sage'},{text:'否：退回',w:89,hue:'peach'}]}/>
      <Caption x={400} y={411}>分支在设计时列明</Caption>
    </DiagramZone>
    <DiagramZone x={538} y={120} w={218} h={306} title="Copilot" hue="yellow">
      <Card x={558} y={156} w={178} h={55} title="人决定下一步" hue="yellow"/>
      <Card x={558} y={303} w={178} h={55} title="AI 完成局部工作"/>
      <Arrow points={[[595,211],[595,303]]}/><Arrow points={[[699,303],[699,211]]}/>
      <Caption x={647} y={262}>指挥 ↓　↑ 检查</Caption>
      <Caption x={647} y={404}>人持续掌握任务</Caption>
    </DiagramZone>
    <Caption y={468}>聊天外观相似，执行责任却可能完全不同</Caption>
  </>;
}

function SingleAgent() {
  return <>
    <Heading title="Single-Agent：在一个任务循环中观察与行动" sub="路径无法提前写全时，依据工具反馈重新选择下一步"/>
    <BudgetBar x={92} y={119} w={615} title="当前上下文按需要组装" segments={[{label:'目标',ratio:20,hue:'sage'},{label:'相关代码',ratio:40,hue:'blue'},{label:'工具反馈',ratio:40,hue:'yellow'}]}/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-4.43526, 3.55526, 0], [3.55526, -4.43526, 0]]}/>
    <IsoCubeBlock x={0} y={0} originX={180} originY={260} dx={2} dy={2} unit={25} title="模型" glyph="model" spec="判断下一步"/>
    <IsoCubeBlock x={0} y={0} originX={620} originY={260} dx={2} dy={2} unit={25} title="工具" glyph="cpu" spec="授权范围内执行" tone="sage"/>
    <ArtifactWindow x={280} y={340} w={240} h={100} title="一次行动后的反馈" hue="yellow"><Caption y={399}>结果 / 错误 / 环境变化</Caption><Caption y={425}>继续、重试、请人介入或停止</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[6.44068, -3.72068, 0], [9.44068, -0.72068, 0], [7.22366, 1.49634, 0]]}/><IsoFlow originY={280} unit={25} arrow active paused points={[[1.56562, 7.15438, 0], [-0.72068, 9.44068, 0], [-3.72068, 6.44068, 0]]}/>
    <Caption y={474}>跨会话持续与多角色分工，是按需求追加的两个方向</Caption>
  </>;
}

function LongHorizon() {
  return <>
    <Heading title="Long-Horizon：实例结束，任务接点还在" sub="持续执行依赖持久事实、外部工作区与恢复调度，不依赖进程永生"/>
    <ArtifactWindow x={278} y={115} w={244} h={114} title="独立持久化的检查点" hue="yellow">
      <SlotTape x={295} y={161} cells={[{text:'目标',w:70,hue:'sage'},{text:'已完成',w:70,hue:'blue'},{text:'待处理',w:70,hue:'yellow'}]}/>
    </ArtifactWindow>
    <IsoCubeBlock x={0} y={0} originX={160} originY={303} dx={2} dy={2} unit={25} title="实例 A" glyph="server" tone="ghost" spec="进程中断 / 会话结束"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={303} dx={2} dy={2} unit={25} title="实例 B" glyph="server" tone="sage" spec="重建上下文后继续"/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-3.05714, 5.85714, 0], [-1.99482, 4.79482, 0], [-6.63482, 0.15482, 0], [-6.14985, -0.33015, 0]]}/>
    <ArtifactWindow x={278} y={298} w={244} h={123} title="恢复调度" hue="sage"><Caption y={351}>取回计划与工作区快照</Caption><Caption y={382}>核对已发生动作，再定位续点</Caption><Caption y={409}>暂停与人工引导仍可介入</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-1.88, -1.88, 0], [0.56, 0.56, 0]]}/><IsoFlow originY={280} unit={25} arrow active paused points={[[6.34985, 0.53015, 0], [8.98256, -2.10256, 0], [8.62256, -2.46256, 0]]}/>
    <Caption y={470}>进度不是一段越来越长的对话；长任务也可以只有一个 Agent</Caption>
  </>;
}

function MultiAgent() {
  const roles=[{x:48,name:'规划角色',context:'目标与约束',tool:'只读代码',out:'必要的修改计划',hue:'blue' as const},{x:296,name:'编写角色',context:'计划与相关文件',tool:'写代码 / 跑测',out:'Diff 与测试记录',hue:'lavender' as const},{x:544,name:'评审角色',context:'要求与交付证据',tool:'只读 / 独立测试',out:'通过或退回修改',hue:'sage' as const}];
  return <>
    <Heading title="Multi-Agent：隔开信息、权限和评审责任" sub="角色是具体责任边界，协作不是把同一个提示词调用三次"/>
    {roles.map((r,i)=><g key={r.name}>
      <StepBadge x={r.x+102} y={105} num={i+1}/>
      <ArtifactWindow x={r.x} y={134} w={204} h={212} title={r.name} hue={r.hue}>
        <Caption x={r.x+102} y={195}>独立上下文</Caption>
        <BudgetBar x={r.x+16} y={213} w={172} segments={[{label:r.context,ratio:100,hue:r.hue}]}/>
        <Caption x={r.x+102} y={287}>工具集：{r.tool}</Caption>
        <Caption x={r.x+102} y={323}>仅交接下一角色所需信息</Caption>
      </ArtifactWindow>
      <Arrow points={[[r.x+102,350],[r.x+102,379]]}/>
      <Card x={r.x} y={380} w={204} h={53} title={r.out} hue={r.hue}/>
    </g>)}
    <Arrow points={[[256,406],[292,406]]}/><Arrow points={[[504,406],[540,406]]}/>
    <Arrow points={[[646,437],[646,464],[398,464],[398,437]]} dashed/>
    <Caption x={170} y={469}>权限由系统执行，评审可独立否决</Caption>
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
    <Heading title="认知核心之外，谁把行动组织起来？" sub="先拆开 Model 与 Harness，再接上业务、数据和交互"/>
    <DiagramZone x={40} y={108} w={716} h={325} title="Agentic Application：接上业务、数据与用户交互" hue="paper">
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
    <Heading title="先看任务怎样推进：目标、调整、外部行动" sub="用代码修改这类可核验任务，观察前三个方面"/>
    <StepBadge x={150} y={110} num={1}/><StepBadge x={400} y={110} num={2}/><StepBadge x={650} y={110} num={3}/>
    <ArtifactWindow x={45} y={148} w={210} h={249} title="目标与验收" hue="sage"><Caption x={150} y={211}>给接口增加输入校验</Caption><SlotTape x={64} y={245} cells={[{text:'空参数',w:86},{text:'明确错误',w:86,hue:'sage'}]}/><Caption x={150} y={341}>交付条件先说清</Caption><Caption x={150} y={375}>不是只问怎样修改</Caption></ArtifactWindow>
    <ArtifactWindow x={295} y={148} w={210} h={249} title="执行中的调整" hue="lavender"><Caption y={211}>测试返回未通过</Caption><Card x={315} y={245} w={170} h={53} title="定位实现或补测试" hue="yellow"/><Caption y={341}>读反馈，再选动作</Caption><Caption y={375}>不把错误原样重放</Caption></ArtifactWindow>
    <ArtifactWindow x={545} y={148} w={210} h={249} title="真实环境变化" hue="blue"><Caption x={650} y={211}>工具写入相关文件</Caption><SlotTape x={564} y={245} cells={[{text:'Diff',w:86,hue:'blue'},{text:'命令返回',w:86,hue:'sage'}]}/><Caption x={650} y={341}>对照工作区与检查结果</Caption><Caption x={650} y={375}>不是只生成操作建议</Caption></ArtifactWindow>
    <Arrow points={[[259,270],[291,270]]}/><Arrow points={[[509,270],[541,270]]}/>
    <Caption y={468}>同一个目标驱动下一步选择，行动必须能留下环境证据</Caption>
  </>;
}

function AssuranceLenses() {
  return <>
    <Heading title="再看任务怎样受控：状态、强制限制、持续改进" sub="不要求每个应用全开所有功能，但已授予的自主性必须有对应保障"/>
    <StepBadge x={150} y={110} num={4}/><StepBadge x={400} y={110} num={5}/><StepBadge x={650} y={110} num={6}/>
    <ArtifactWindow x={45} y={148} w={210} h={254} title="跨步骤的事实" hue="yellow"><SlotTape x={63} y={207} cells={[{text:'已完成',w:87,hue:'sage'},{text:'待处理',w:87,hue:'yellow'}]}/><Caption x={150} y={285}>计划、工具状态与接点</Caption><Caption x={150} y={325}>压缩窗口不改变事实</Caption><Caption x={150} y={371}>需要时支持暂停与恢复</Caption></ArtifactWindow>
    <ArtifactWindow x={295} y={148} w={210} h={254} title="不能绕过的规则" hue="peach"><Card x={315} y={200} w={170} h={48} title="请求到达策略钩子" hue="lavender"/><Arrow points={[[400,252],[400,286]]}/><VerdictBadge x={328} y={292} ok={false} text="拒绝越权动作"/><Caption y={346}>权限、预算、沙箱和审批</Caption><Caption y={377}>约束不靠提示词自觉</Caption></ArtifactWindow>
    <ArtifactWindow x={545} y={148} w={210} h={254} title="证据驱动的新版本" hue="blue"><SlotTape x={563} y={207} cells={[{text:'轨迹',w:87,hue:'blue'},{text:'评估',w:87,hue:'yellow'}]}/><Caption x={650} y={285}>记录调用、状态与反馈</Caption><Caption x={650} y={325}>回归后灰度验证</Caption><Caption x={650} y={371}>不合格版本可回滚</Caption></ArtifactWindow>
    <Caption y={468}>观察任务事实、实际拦截和版本验证，比看产品名称更有用</Caption>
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
    {x:56,y:296,h:136,name:'L1 · 辅助生成',scene:'知识助手',hue:'sage' as const,lines:['检索、生成内容','人完成后续任务']},
    {x:230,y:236,h:196,name:'L2 · 受控自动化',scene:'规则明确的审批',hue:'blue' as const,lines:['预设路径与分支','结构输出与审批','局部动态判断','未知异常转交']},
    {x:404,y:176,h:256,name:'L3 · 持续执行',scene:'研发、研究、运维',hue:'lavender' as const,lines:['动态规划与工具','状态保存与恢复','隔离、权限与核验','记录过程和成本','监测错误传播']},
    {x:578,y:116,h:316,name:'L4 · 规模运营',scene:'多任务、多租户',hue:'yellow' as const,lines:['共享资源与调度','统一策略和权限','观测与质量评估','回归、灰度、回滚','平台与组织治理']},
  ];
  return <>
    <Heading title="按缺口落脚，不沿台阶盲目向上" sub="应用成熟度看运行与管理能力，不能按 Agent 数量排高低"/>
    {levels.map(l=><g key={l.name}>
      <Caption x={l.x+78} y={l.y-15}>{l.scene}</Caption>
      <ArtifactWindow x={l.x} y={l.y} w={155} h={l.h} title={l.name} hue={l.hue}>
        {l.lines.map((line,i)=><Caption key={line} x={l.x+77} y={l.y+60+i*(l.h-82)/Math.max(1,l.lines.length-1)}>{line}</Caption>)}
      </ArtifactWindow>
    </g>)}
    <Caption y={466}>L4 不是新形态；单智能体也能达到 L3 或 L4</Caption>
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
    <Heading title="进程重启以后，先找到业务真正做到哪里" sub="基础设施恢复可用性；任务层必须识别已经发生的外部变更"/>
    <VerdictBadge x={59} y={102} ok={false} text="只看容器健康"/><VerdictBadge x={429} y={102} ok text="读取任务事实再续跑"/>
    <ArtifactWindow x={50} y={153} w={320} h={261} title="Worker · 重新启动" hue="peach">
      <SlotTape x={72} y={211} cells={[{text:'启动',w:90,hue:'sage'},{text:'Running',w:90,hue:'sage'},{text:'从头执行',w:90,hue:'peach'}]}/>
      <Caption x={210} y={293}>没有读取已做动作和待审批记录</Caption>
      <Arrow points={[[210,311],[210,340]]}/>
      <Card x={80} y={345} w={260} h={46} title="外部变更可能再次发生" hue="peach"/>
    </ArtifactWindow>
    <ArtifactWindow x={430} y={153} w={320} h={261} title="Task / Run · 持久记录" hue="sage">
      <SlotTape x={451} y={211} cells={[{text:'已执行',w:90,hue:'sage'},{text:'待审批',w:90,hue:'yellow'},{text:'未执行',w:90} ]}/>
      <Caption x={590} y={293}>结果不明的动作，先查询实际状态</Caption>
      <Arrow points={[[590,311],[590,340]]}/>
      <Card x={460} y={345} w={260} h={46} title="跳过已完成，恢复正确接点" hue="sage"/>
    </ArtifactWindow>
    <Caption y={466}>重试、撤销与补偿的选择，依据外部结果而不是进程状态</Caption>
  </>;
}

function Authorization() {
  return <>
    <Heading title="每一个高影响动作，都重新经过系统闸门" sub="启动时的许可可能已经过期或被撤回，模型不能决定绕过检查"/>
    <IsoCubeBlock x={0} y={0} originX={155} originY={216} dx={2} dy={2} unit={25} title="Agent" glyph="model" spec="提出本次工具操作"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={216} dx={2} dy={2} unit={25} title="策略" glyph="shield" tone="peach" spec="身份 / 资源 / 预算"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={216} dx={2} dy={2} unit={25} title="工具" glyph="cpu" tone="ghost" spec="未获得本次执行权"/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-6.37261, 2.77261, 0], [-2.88542, -0.71458, 0]]}/><IsoFlow originY={280} unit={25} arrow active paused muted dashed points={[[-0.71458, -2.88542, 0], [2.88808, -6.48808, 0]]}/>
    <ArtifactWindow x={65} y={330} w={310} h={100} title="当前策略判定" hue="peach"><Caption x={220} y={387}>凭据已撤销 → 拒绝本次操作</Caption><Caption x={220} y={416}>旧的启动许可不再放行</Caption></ArtifactWindow>
    <ArtifactWindow x={430} y={330} w={310} h={100} title="需要人判断的动作" hue="yellow"><Caption x={585} y={387}>高风险 → 等待审批，不先执行</Caption><Caption x={585} y={416}>授权者决定；平台执行约束</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-0.4, -0.4, 0], [0.96, 0.96, 0], [-3.19692, 5.11692, 0], [-2.31692, 5.99692, 0]]}/><IsoFlow originY={280} unit={25} arrow active paused points={[[0.96, 0.96, 0], [5.23239, -3.31239, 0], [6.11239, -2.43239, 0]]}/>
    <Caption y={470}>共享机制统一调度、隔离、撤权与审计；业务仍定义成功标准</Caption>
  </>;
}

function Summary() {
  return <>
    <Heading title="第一章的选型底线：够用、可控、能核验" sub="应用形态与成熟度分开判断"/>
    <Card x={330} y={105} w={140} h={60} title="业务目标" sub="成功标准 / 风险" hue="sage"/>
    <Arrow points={[[400,165],[400,195]]}/>
    <Card x={320} y={195} w={160} h={80} title="路径能提前写全？" hue="yellow"/>
    <Card x={95} y={345} w={145} h={65} title="Workflow" sub="预设步骤与分支" hue="blue"/>
    <Card x={555} y={345} w={145} h={65} title="Agent" sub="按反馈动态推进" hue="lavender"/>
    <Arrow points={[[320,235],[167,235],[167,345]]} label="能写清"/>
    <Arrow points={[[480,235],[627,235],[627,345]]} label="写不全"/>
    <Card x={330} y={345} w={140} h={65} title="Hybrid" sub="固定与动态组合" hue="sage"/>
    <Arrow points={[[240,378],[330,378]]} dashed/><Arrow points={[[555,378],[470,378]]} dashed/>
    <Caption y={457}>跨会话再加持久保障，多角色再加协作；不要为名称升级</Caption>
  </>;
}

export const pages:IllustrationPages={
'llm-ch01-index': [{label:'第一章可点击知识递进路线图',render:(_paused,select)=><ChapterIndex onSelectLesson={select}/>}],
'llm-tasks': [
    {label:'交付内容与执行任务的验收对照',render:()=> <Generations/>},
    {canvas:'iso',label:'Coding Agent 编号闭环流转图',render:paused=> <CodingLoop paused={paused}/>},
    {label:'跨业务复用的工程保障解剖图',render:()=> <SharedCapabilities/>},
  ],
'llm-forms': [
    {label:'问答检索 工作流 辅助工具的控制权区别',render:()=> <HumanDirectedForms/>},
    {canvas:'iso',label:'Single-Agent 的上下文 工具权限与反馈循环基准',render:()=> <SingleAgent/>},
    {canvas:'iso',label:'Long-Horizon 对照单次会话基准的持久状态 检查点与恢复调度',render:()=> <LongHorizon/>},
    {label:'Multi-Agent 的独立上下文 受限工具集与评审退回权',render:()=> <MultiAgent/>},
    {label:'固定流程与受限 Agent 的 Hybrid 结构',render:()=> <Hybrid/>},
  ],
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
    {canvas:'iso',label:'启动授权与逐次操作授权的正误对照',render:()=> <Authorization/>},
  ],
'llm-summary': [{label:'按任务选择最低充分架构的回顾图',render:()=> <Summary/>}]
};

// Apply the chapter's minimum readable type size without changing the shared SDK.
for (const group of Object.values(pages)) for (const page of group) {
  const draw = page.render;
  page.render = (paused, select) => <g className="golden-ch01"><style>{`.golden-ch01 path[marker-end]{filter:none}.golden-ch01 text[font-size="10.5"],.golden-ch01 text[font-size="10.8"],.golden-ch01 text[font-size="11"],.golden-ch01 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused, select)}</g>;
}
