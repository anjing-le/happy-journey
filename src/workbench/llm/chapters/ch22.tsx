import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/optimization/chapter-22.html';
const guide='https://aliyun.github.io/ai-agent-handbook/optimization/';
export const sourceUrls:string[]=[source,guide];
export const lessons:Lesson[]=[
 {id:'ch22-guide',title:'本章导读',scene:'llm-ch22-guide',isOverview:true,sourceUrl:guide,steps:[
  {title:'低分就改 Prompt，为什么越改越不确定？',anchor:'建立判据',lead:'先校准评估判断，再让候选方案重新执行同一批题验证。',points:[{label:'两种动作',text:'评估检查已发生的执行，实验生成新回答和新轨迹'},{label:'可信判断',text:'完整输入、逐题标准与解释先经好坏样本校准'},{label:'受控采用',text:'看逐题退化、严重错误与成本，再进入发布流程'}],takeaway:'修复不能只追平均分，要能说明改了什么、改善在哪、谁受影响。'},
 ]},
 {id:'ch22-criteria',title:'22.1 判据与评估器',scene:'llm-ch22-criteria',sourceUrl:source,steps:[
  {title:'从一类具体投诉开始，让合格答案有明确条件',anchor:'选择方式',lead:'先写通用质量要求，再按题目意图补充评分细则。',points:[{label:'回应问题',text:'核对用户真正要概念、功能覆盖还是操作指导'},{label:'材料支持',text:'关键说法有依据，操作步骤足以让用户继续执行'},{label:'分档解释',text:'满足、部分满足、不满足分别定义并给扣分理由'}],takeaway:'涉及退款或权限变更时，还要检查业务结果，不能只评礼貌。'},
  {title:'确定规则用代码，语义质量与任务过程用对应评估',anchor:'分项得分',lead:'评估方式由判断对象决定，不由工具名称决定。',points:[{label:'Code',text:'JSON 格式、必填字段等确定条件先用规则检查'},{label:'LLM',text:'切题与遗漏判断要提供参考材料和评分细则'},{label:'Agent',text:'多步骤与工具结果一致性结合轨迹，按需加领域方法'}],takeaway:'先复用能覆盖目标的预置评估器，真正需要业务知识再自定义。'},
  {title:'回答质量和业务完成分开评，别让平均分掩盖严重错误',anchor:'历史试评',lead:'多个评估结果必须有明确汇总含义，不能随手取平均。',points:[{label:'输出定义',text:'分数、判断与解释对应需要，分项按真实分析需求增加'},{label:'关键门槛',text:'回答流畅但退款失败，业务完成项仍然不通过'},{label:'可追溯',text:'评估器版本、标准、输入变量与数据范围一起记录'}],takeaway:'总分只帮助排序，是否合格仍由业务关键条款判断。'},
 ]},
 {id:'ch22-history',title:'22.2 试评与历史评估',scene:'llm-ch22-history',sourceUrl:source,steps:[
  {title:'轨迹入口判断单多轮，Dataset 入口按已定义行语义映射',anchor:'字段校准',lead:'先明确一条样本包含什么，再配置范围、结束条件和采样。',points:[{label:'来源',text:'原轨迹与清洗后的数据集按任务需要选择'},{label:'多轮',text:'轨迹入口设置结束判断，预览为空检查是否已经结束'},{label:'规模',text:'演示最多 100 条只是候选上限，不保证有 100 条错误'}],takeaway:'先小到能逐条读完解释，再扩大；结果数据集创建后配置不可修改。'},
  {title:'让评估器看到的是最终回答，不是碰巧同名的工具输出',anchor:'样本试评',lead:'字段名称可以自定义，实际内容必须对应变量含义。',points:[{label:'输入',text:'映射真正发给 Agent 的用户问题'},{label:'输出',text:'最终回答，不能接某个工具返回或另一条记录'},{label:'过程',text:'要检查多步任务就传完整轨迹，附件判断需材料可读'}],takeaway:'先运行测试并读解释，再保存运行，单条预览不代表整批数据正确。'},
  {title:'好、坏、缺证三类样本，先把评估器本身试明白',anchor:'确认问题',lead:'扣分依据必须真的出现在这条样本里，缺证时应保留无法判断。',points:[{label:'好回答',text:'确认正确答案不会因标准过窄而被误伤'},{label:'坏回答',text:'泛泛提到关键词，不能冒充可执行操作说明'},{label:'缺材料',text:'检查附件与字段是否可读，不凭一句完成就判成功'}],takeaway:'修改条款后重评同一批，确认坏例改判同时保住原有好例。'},
 ]},
 {id:'ch22-badcase',title:'22.3 低分复核与留样',scene:'llm-ch22-badcase',sourceUrl:source,steps:[
  {title:'先读分项解释与原始证据，再判断低分是否真是 Agent 问题',anchor:'采样边界',lead:'低分可以来自真实遗漏，也可以来自映射、评估器或执行条件。',points:[{label:'真实遗漏',text:'条款要求操作步骤，答案确实缺少，纳入候选'},{label:'误判',text:'答案已有内容，检查输出截断、错标准和字段映射'},{label:'异常缺证',text:'先修调用、采集范围或材料可读性，再讨论质量'}],takeaway:'不要看到一个低分就马上改 Prompt；高分也要抽检防漏报。'},
  {title:'0.25 和 0.5 是当次回答的评分，不是通用能力排名',anchor:'持续发现',lead:'按同一评估器、数据范围与标准比较，解释才能对得上。',points:[{label:'演示数字',text:'功能覆盖和操作指导两题在一次回测中得到不同分数'},{label:'证据价值',text:'逐项遗漏解释帮助区分知识、回答组织或题目标准'},{label:'留样',text:'同类遗漏选代表例，也保留边界正常例和评估误判例'}],takeaway:'分数不自带原因，不能从两个数字直接推导模型不够强。'},
  {title:'历史判断稳定后，再让新数据持续发现候选问题',anchor:'重新生成',lead:'持续评估产出线索，人工确认的小组问题才进入实验。',animated:true,points:[{label:'持续配置',text:'按间隔与采样处理新数据，大流量下按预算调整'},{label:'日常关注',text:'关键指标下降、重复问题与新场景优先'},{label:'补查',text:'专项历史评估补重点，误判样本回流评估器校准'}],takeaway:'采样、候选总量和确认的 Badcase 数量是不同统计对象。'},
 ]},
 {id:'ch22-experiment',title:'22.4 新结果与对照',scene:'llm-ch22-experiment',sourceUrl:source,steps:[
  {title:'历史评估看旧行为，实验必须让候选重新生成结果',anchor:'固定条件',lead:'评分的新答案与新轨迹来自本次执行，不能继续拿旧回答打分。',points:[{label:'基准',text:'保存当前方案为 Baseline，第一轮只改有依据的一项'},{label:'新执行',text:'输入本次问题，得到本次答案和关联轨迹'},{label:'逐题细则',text:'参考与 Rubric 从同一题映射，功能题和操作题分开'}],takeaway:'平台在线实验是直接配置模型运行，不等于生产 A/B 流量分配。'},
  {title:'同题同标准同起点，变化才有可解释性',anchor:'管线衔接',lead:'本轮独立黄金集在比较期间冻结，版本与参数同步留档。',points:[{label:'固定数据',text:'使用独立 Dataset 最新数据，实验期间不再写入修改'},{label:'固定判据',text:'评估器和逐题 Rubric 一致，核对映射实际生效'},{label:'记录变化',text:'Agent、模型、Prompt、参数与实际服务版本可追踪'}],takeaway:'当前界面不能直接用历史版本发起实验，不能假定留档版本等于可选入口。'},
  {title:'过程评分可复用 Pipeline，但加工对象必须是实验新 Trace',anchor:'企业接入',lead:'线上样本和实验结果用一致加工规则，减少口径差异。',points:[{label:'新数据',text:'实验新执行产生追踪，进入选定加工规则'},{label:'字段',text:'提取工具状态、结构化业务结果或所需轨迹片段'},{label:'映射',text:'把 pipeline. 结果映射给评估器，核对对应本次运行'}],takeaway:'只比较最终回答时可先不接管线，避免无收益的额外复杂度。'},
 ]},
 {id:'ch22-connect',title:'22.5 企业 Agent 接入',scene:'llm-ch22-connect',sourceUrl:source,steps:[
  {title:'有会话的 Agent，不能用一次请求的受理响应代替答案',anchor:'单题验证',lead:'先适配创建会话、发送问题、等待最终输出，再谈质量。',points:[{label:'执行入口',text:'在可访问内网服务的环境按计划 SDK 指引接入'},{label:'会话适配',text:'创建 Session，再发问题并获取最终回答，受理后继续等待'},{label:'样本隔离',text:'独立题目用独立会话，避免前题上下文污染后题'}],takeaway:'服务地址相同不证明配置相同，实验记录必须关联实际版本。'},
  {title:'先跑通一道代表题，把连接适配与质量问题分开',anchor:'采用候选',lead:'问题确实发出、最终答案完整返回、轨迹正确关联，三项都读回。',points:[{label:'调用配置',text:'核对地址、请求头、问题组装、超时与本地逻辑'},{label:'记录对应',text:'实验记录能定位该题，需要过程评分时新轨迹可查'},{label:'再扩规模',text:'单题闭环后再小批，客户侧管理页面不是接入前提'}],takeaway:'工具、技能、流程或编排改动都可比较，但要确认目标服务已用新版本。'},
 ]},
 {id:'ch22-adopt',title:'22.6 逐题比较与回归',scene:'llm-ch22-adopt',sourceUrl:source,steps:[
  {title:'先看退化题，再看改善题，最后核对关键正常场景',anchor:'波动来源',lead:'平均分更高，不代表关键错误消失，也不代表新增内容有依据。',points:[{label:'对比入口',text:'概览看趋势，配置看改动，同题样本看输出与分项'},{label:'采用条件',text:'严重错误消失、正常场景不退化、时延消耗可接受'},{label:'独立验证',text:'小批通过后跑历史回归，再测未参与修改的独立样本'}],takeaway:'输出变长和低耗时都不是独立升级理由，关键条款不通过就不能采用。'},
  {title:'固定回答重复评分，与 Agent 重跑同一批题，测的是两种波动',anchor:'形成回归',lead:'分数变化先看答案和执行条件，不能一律怪评分细则。',points:[{label:'评估器',text:'同一固定回答反复打分，观察判断稳定性'},{label:'Agent',text:'重新执行同批题，包含答案工具和环境的变化'},{label:'失败口径',text:'质量或整服务交付比较先定义，不能结果出来后改统计'}],takeaway:'调用失败、额度不足和未拿到最终答案都要解释，不悄悄删除。'},
  {title:'回归集、校准集和未解决问题分别沉淀，发布后继续收集',anchor:'回到导读',lead:'发布流程采用候选，下一轮仍能复用同一套依据检查。',animated:true,points:[{label:'三类资产',text:'有效题进回归，误判进校准，未解决留下一轮'},{label:'调度',text:'验证脚本按业务发布频率预算运行，演示五分钟非通用要求'},{label:'运行反馈',text:'真实轨迹继续评估，关键题退化时回查版本再决定修复回退'}],takeaway:'保留数据范围、方案版本、标准与逐题结果，才说得清为什么采用这一版。'},
 ]},
];

function Guide({select}:{select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 return <>
  <Heading title="评分低就改提示词，分数涨了就能发布吗？" sub="评估查旧执行，实验跑新方案，采用必须经同题判据和真实结果核对"/>
  <DiagramZone x={45} y={105} w={710} h={80} title="先拆开三种常被混淆的对象" hue="peach">
   <Tiny x={165} y={150} w={190} label="候选量 ≠ 错误数量"/><Tiny x={400} y={150} w={190} label="低分 ≠ Agent 必然出错"/><Tiny x={635} y={150} w={190} label="均分涨 ≠ 可以安全升级"/>
  </DiagramZone>
  <Card x={45} y={220} w={335} h={65} title="功能题和操作题，能用同一把尺吗？" sub="从业务投诉建立分项标准与评估器" hue="yellow" onClick={jump('ch22-criteria')}/>
  <Card x={420} y={220} w={335} h={65} title="评估器真的看到了完整问题与回答吗？" sub="数据范围、字段映射与好坏缺证试评" hue="blue" onClick={jump('ch22-history')}/>
  <Card x={45} y={315} w={335} h={65} title="这是该修的错误，还是评分本身误判？" sub="低分复核、代表样本与持续发现" hue="peach" onClick={jump('ch22-badcase')}/>
  <Card x={420} y={315} w={335} h={65} title="改了方案，为什么分数仍在评旧答案？" sub="新结果、新轨迹和固定对照条件" hue="lavender" onClick={jump('ch22-experiment')}/>
  <Card x={45} y={410} w={335} h={65} title="企业接口返回受理，怎样等到最终回答？" sub="独立会话、单题适配和实验读回" hue="sage" onClick={jump('ch22-connect')}/>
  <Card x={420} y={410} w={335} h={65} title="改善一道题，其他题变差了怎么办？" sub="逐题比较、波动归因与长期回归" hue="yellow" onClick={jump('ch22-adopt')}/>
 </>;
}

function Criteria() {
 return <>
  <Heading title="先拿专家认可与明显有缺陷的答案，讨论差别在哪里" sub="产品客服：功能题要覆盖用途，操作题要能推进下一步，行动题还需核对实际结果"/>
  <Card x={45} y={120} w={210} h={70} title="是否回应实际问题？" sub="概念 / 功能 / 操作 / 执行" hue="peach"/>
  <Card x={295} y={120} w={210} h={70} title="关键说法是否有支持？" sub="参考材料 / 工具 / 业务事实" hue="blue"/>
  <Card x={545} y={120} w={210} h={70} title="步骤是否足以继续做？" sub="准备 / 配置 / 运行 / 结果" hue="sage"/>
  <DiagramZone x={45} y={295} w={710} h={130} title="每条标准定义三个档位，并要求解释" hue="paper">
   <Tiny x={165} y={360} w={190} label="满足：关键条件全部成立"/><Tiny x={400} y={360} w={190} label="部分满足：指出缺的条款"/><Tiny x={635} y={360} w={190} label="不满足：给具体扣分证据"/>
  </DiagramZone>
  <Caption y={470}>通用标准处理共性，逐题 Rubric 处理各题不同的关键能力与操作要求</Caption>
 </>;
}

function Evaluators() {
 return <>
  <Heading title="按判断问题选择评估方式，不让模型代替所有确定规则" sub="需要领域知识时再挂载方法；一个任务可以有多项评估，但不能随手平均"/>
  <DiagramZone x={40} y={115} w={220} h={285} title="Code · 确定条件" hue="blue">
   <Card x={60} y={155} w={180} h={70} title="JSON / 必填字段" sub="结构与确定规则检查" hue="blue"/>
   <Caption x={150} y={300}>先解决能确定判断的条件</Caption><Caption x={150} y={360}>给明确的规则失败原因</Caption>
  </DiagramZone>
  <DiagramZone x={290} y={115} w={220} h={285} title="LLM · 语义质量" hue="lavender">
   <Card x={310} y={155} w={180} h={70} title="切题 / 遗漏 / 材料支持" sub="参考与评分细则要给齐" hue="lavender"/>
   <Caption x={400} y={300}>检查实际问题与答案</Caption><Caption x={400} y={360}>解释必须对得上材料</Caption>
  </DiagramZone>
  <DiagramZone x={540} y={115} w={220} h={285} title="Agent · 多步过程" hue="sage">
   <Card x={560} y={155} w={180} h={70} title="工具结果与最终回复" sub="结合新轨迹与领域方法" hue="sage"/>
   <Caption x={650} y={300}>评价执行是否完成</Caption><Caption x={650} y={360}>不只评价回答礼貌</Caption>
  </DiagramZone>
  <Caption y={470}>预置评估器能覆盖就先复用，增加字段和自定义内容要服务真实判断需求</Caption>
 </>;
}

function SeparateScores() {
 return <>
  <Heading title="回答质量高，不会把业务失败平均成合格" sub="关键业务条款不能被语言流畅度平均，关键业务条款应单独设门槛"/>
  <Card x={45} y={120} w={710} h={65} title="退款任务：回答礼貌完整，但工具报错，业务系统没有申请记录" hue="peach"/>
  <DiagramZone x={45} y={270} w={330} h={145} title="回答质量" hue="blue">
   <Card x={65} y={310} w={290} h={65} title="语言与解释可以合格" sub="仍需依据材料检查事实是否准确" hue="blue"/>
  </DiagramZone>
  <DiagramZone x={425} y={270} w={330} h={145} title="业务完成" hue="peach">
   <Card x={445} y={310} w={290} h={65} title="关键结果未达成：不通过" sub="礼貌不能抵消错误成功声明" hue="peach"/>
  </DiagramZone>
  <Caption y={460}>分项展示能找到哪项下降；若要总分，必须先明确业务计算方式和关键门槛</Caption>
  <Caption y={488}>不要把两个评估器简单平均，就默认等同于业务质量</Caption>
 </>;
}

function Scope() {
 return <>
  <Heading title="评估范围先说清：什么才算一条待评价的完整数据" sub="原轨迹与 Dataset 的行语义不同，不能在错误入口寻找不存在的开关"/>
  <DiagramZone x={40} y={115} w={340} h={290} title="轨迹 / Trace 来源" hue="blue">
   <Card x={65} y={155} w={290} h={65} title="按入口选单轮或多轮" sub="多轮需要设置对话结束判断" hue="blue"/>
   <Caption x={210} y={300}>预览为空：检查窗口内是否已结束</Caption>
   <Caption x={210} y={365}>按应用、时间与意图核对范围</Caption>
  </DiagramZone>
  <DiagramZone x={420} y={115} w={340} h={290} title="Dataset 来源" hue="yellow">
   <Card x={445} y={155} w={290} h={65} title="一行含义由前面的加工确定" sub="选择集合并配置对应字段映射" hue="yellow"/>
   <Caption x={590} y={300}>无需再找单轮 / 多轮选择</Caption>
   <Caption x={590} y={365}>判断材料可能已聚合成业务行</Caption>
  </DiagramZone>
  <Caption y={465}>演示 100% 采样、最多 100 条，只约束候选上限；第一批小到可以逐条复核</Caption>
 </>;
}

function Mapping() {
 return <>
  <Heading title="测试之前，确认每个评分变量收到的是正确内容" sub="同名字段不保证同义；输出应接最终回答，而非某次工具结果"/>
  <DiagramZone x={45} y={110} w={300} h={280} title="真实预览样本" hue="blue">
   <Tiny x={195} y={165} w={230} label="用户问题"/><Tiny x={195} y={250} w={230} label="Agent 最终回答"/><Tiny x={195} y={335} w={230} label="完整轨迹 / 可读附件"/>
  </DiagramZone>
  <DiagramZone x={455} y={110} w={300} h={280} title="评估器声明变量" hue="sage">
   <Tiny x={605} y={165} w={230} label="input"/><Tiny x={605} y={250} w={230} label="output"/><Tiny x={605} y={335} w={230} label="agent_trajectory / 材料引用"/>
  </DiagramZone>
  <Arrow points={[[310,165],[490,165]]}/><Arrow points={[[310,250],[490,250]]}/><Arrow points={[[310,335],[490,335]]}/>
  <Caption y={440}>报销判断要看到票据与填报内容，只收到文件链接或一句完成不足以判断</Caption>
  <Caption y={480}>试评读解释，再确定透传字段和结果数据集；该输出配置在任务创建后不可修改</Caption>
 </>;
}

function Calibration() {
 return <>
  <Heading title="好例、坏例、缺证例，先检查评估器有没有用对依据" sub="如果只看有没有“评估器”三个字，就可能把概念介绍误判成操作指导"/>
  <Card x={45} y={130} w={210} h={85} title="已知好回答" sub="关键步骤齐全且材料支持" hue="sage"/>
  <Card x={295} y={130} w={210} h={85} title="已知坏回答" sub="只有概念，缺少运行与查看结果" hue="peach"/>
  <Card x={545} y={130} w={210} h={85} title="信息不完整" sub="缺票据、工具返回或关键字段" hue="yellow"/>
  <Arrow points={[[150,215],[150,260],[400,260],[400,305]]}/><Arrow points={[[400,215],[400,305]]}/><Arrow points={[[650,215],[650,305]]}/>
  <DiagramZone x={45} y={305} w={710} h={120} title="运行测试后逐条问" hue="paper">
   <Caption y={350}>解释引用的是这条回答吗？工具结果是否正确？扣分事实是否真的存在？</Caption>
   <Caption y={392}>缺证时说明无法判断；修标准后重评同批，不能把好回答一并误伤</Caption>
  </DiagramZone>
  <Caption y={475}>单条预览通过后，正式小批仍要检查实际处理数量、失败和缺字段记录</Caption>
 </>;
}

function Review() {
 return <>
  <Heading title="低分只是入口，四种原因对应四种动作" sub="把原问题、回答、分项解释和轨迹一起读，不直接把责任推给模型"/>
  <DiagramZone x={45} y={110} w={710} h={310} title="逐条复核后的分流" hue="paper">
   <Card x={65} y={150} w={300} h={80} title="真实遗漏：回答没有关键步骤" sub="确认标准与事实，纳入调优候选" hue="peach"/>
   <Card x={435} y={150} w={300} h={80} title="评估误判：答案有，解释说没有" sub="修映射、截断或评分标准，重评受影响记录" hue="yellow"/>
   <Card x={65} y={290} w={300} h={80} title="执行问题：工具失败却告知完成" sub="核对业务结果，交给负责该行为的团队" hue="blue"/>
   <Card x={435} y={290} w={300} h={80} title="条件不足：异常或材料不可读" sub="先修执行条件与采集，再判断质量" hue="muted"/>
  </DiagramZone>
  <Caption y={470}>高分也抽检，避免只盯低分而漏掉评估器未识别的严重问题</Caption>
 </>;
}

function Numbers() {
 return <>
  <Heading title="演示里的两个低分，作用是引出可复核的缺项" sub="分数绑定当次回答与当时的逐题 Rubric，不是模型的普遍能力排名"/>
  <DiagramZone x={45} y={115} w={330} h={270} title="有哪些功能" hue="blue">
   <text x={210} y={205} textAnchor="middle" fontSize={48} fontWeight={750} fill="#59446a">0.25</text>
   <Caption x={210} y={280}>逐项检查主要能力有没有覆盖</Caption>
   <Caption x={210} y={340}>缺的是知识，还是回答组织？</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={115} w={330} h={270} title="如何做评估" hue="yellow">
   <text x={590} y={205} textAnchor="middle" fontSize={48} fontWeight={750} fill="#59446a">0.5</text>
   <Caption x={590} y={280}>检查配置、运行、结果分析步骤</Caption>
   <Caption x={590} y={340}>还是题目标准和实际意图不匹配？</Caption>
  </DiagramZone>
  <Caption y={440}>代表失败例 + 边界正常例 + 人工发现的评估误判，分别留作后续材料</Caption>
  <text x="400" y="477" textAnchor="middle" fontSize="11.5" fill="#776981">数字来自单次实验回测演示，不作一般效果承诺</text>
 </>;
}

function Continuous({paused}:{paused:boolean}) {
 return <>
  <Heading title="历史试评稳定后，再开启新数据持续发现" sub="采样按流量与预算设定，重点场景可以用专项历史评估补查"/>
  <Card x={45} y={130} w={160} h={70} title="新轨迹 / 新数据" sub="按间隔与采样选候选" hue="blue"/>
  <Card x={320} y={130} w={160} h={70} title="稳定评估器判断" sub="分项结果与依据" hue="lavender"/>
  <Card x={595} y={130} w={160} h={70} title="监看趋势与新场景" sub="关键题下降 / 重复问题" hue="yellow"/>
  <Arrow points={[[205,165],[320,165]]}/><Arrow points={[[480,165],[595,165]]}/>
  <Card x={595} y={335} w={160} h={70} title="人工确认小组问题" sub="代表性、严重性与可修复方向" hue="peach"/>
  <Card x={320} y={335} w={160} h={70} title="送入实验题集" sub="明确期望行为与依据" hue="sage"/>
  <Card x={45} y={335} w={160} h={70} title="误判回评估器校准" sub="保留固定回答与判据" hue="yellow"/>
  <Arrow points={[[675,200],[675,335]]}/><Arrow points={[[595,370],[480,370]]}/>
  <Arrow points={[[135,335],[135,200]]} animated paused={paused}/>
  <Caption y={470}>历史窗口大小、采样总量与确认 Badcase 数分别记录，不互相替代</Caption>
 </>;
}

function NewOutput() {
 return <>
  <Heading title="评估旧执行，实验重新跑：输出与轨迹一定要换成新的" sub="先留 Baseline，再准备候选；第一轮只改变最有依据的一项，便于解释差异"/>
  <DiagramZone x={40} y={110} w={340} h={290} title="历史评估" hue="blue">
   <Card x={65} y={155} w={290} h={65} title="已发生的问题、回答与轨迹" sub="解释当前表现与错误样本" hue="blue"/>
   <Card x={65} y={295} w={290} h={60} title="按当题标准打分" sub="不重新调用 Agent" hue="yellow"/>
   <Arrow points={[[210,220],[210,295]]}/>
  </DiagramZone>
  <DiagramZone x={420} y={110} w={340} h={290} title="候选实验" hue="sage">
   <Card x={445} y={155} w={290} h={65} title="同题输入 → 候选 Agent 新执行" sub="生成新答案与新关联轨迹" hue="sage"/>
   <Card x={445} y={295} w={290} h={60} title="新输出 + 同题参考 + 同题 Rubric" sub="重新打分才是在验证候选" hue="lavender"/>
   <Arrow points={[[590,220],[590,295]]}/>
  </DiagramZone>
  <Caption y={470}>平台在线实验直接运行配置模型；它不是给生产用户做 A/B 流量分组</Caption>
 </>;
}

function Frozen() {
 return <>
  <Heading title="同一批题、同一套标准、可追踪起始条件" sub="本轮独立黄金 Dataset 用最新数据建立，比较期间不再修改；创建版本用于留档"/>
  <Card x={45} y={115} w={710} h={65} title="冻结本轮输入：题目、参考、Rubric、必要环境与评分器版本" hue="yellow"/>
  <Arrow points={[[210,180],[210,265]]}/><Arrow points={[[590,180],[590,265]]}/>
  <Card x={45} y={265} w={330} h={80} title="Baseline 方案" sub="记录模型、Prompt、Skill、参数与服务版本" hue="blue"/>
  <Card x={425} y={265} w={330} h={80} title="候选方案" sub="明确本轮只改变了什么，别只记相同 URL" hue="sage"/>
  <path d="M210 345V390H590V345" fill="none" stroke="#65596c" strokeWidth={2}/>
  <Tiny x={400} y={420} w={450} label="同题样本对比：输出差异 + 分项解释 + 时延与消耗"/>
  <Caption y={480}>当前界面不支持从历史数据版本直接发起实验，不能把留档能力当成可选执行入口</Caption>
 </>;
}

function Pipeline() {
 return <>
  <Heading title="同一加工规则，让线上样本和实验新结果使用一致口径" sub="要评工具状态、结构化业务结果或轨迹片段时，再选择实验 Pipeline"/>
  <Card x={45} y={140} w={165} h={80} title="实验新执行" sub="本次答案与新 Trace" hue="blue"/>
  <Card x={315} y={140} w={170} h={80} title="Pipeline 加工" sub="提取工具状态 / 过程字段" hue="yellow"/>
  <Card x={590} y={140} w={165} h={80} title="评估器字段映射" sub="pipeline. 开头的结果字段" hue="lavender"/>
  <Arrow points={[[210,180],[315,180]]}/><Arrow points={[[485,180],[590,180]]}/>
  <DiagramZone x={95} y={320} w={610} h={105} title="先两题试运行并读解释" hue="sage">
   <Caption y={360}>功能题真的在看功能覆盖，操作题真的在看步骤标准</Caption>
   <Caption y={400}>评分材料来自本次执行，不能仍接旧回答或共用不适用的 Rubric</Caption>
  </DiagramZone>
  <Caption y={475}>只需要最终答案比较时，可以先不接管线；新增机制应有明确判断收益</Caption>
 </>;
}

function Adapter() {
 return <>
  <Heading title="企业 Agent 有会话：先创建，再发送，再等最终响应" sub="在能访问内网依赖的执行环境里，按当前本地实验计划 SDK 指引适配调用"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={70} title="创建独立 Session" sub="每个相互独立样本独立上下文" hue="yellow"/>
  <Card x={320} y={140} w={160} h={70} title="向该会话发送问题" sub="实际问题组装成真实请求" hue="blue"/>
  <Card x={585} y={140} w={160} h={70} title="等待并获取最终回答" sub="不是第一条任务受理响应" hue="sage"/>
  <Arrow points={[[215,175],[320,175]]}/><Arrow points={[[480,175],[585,175]]}/>
  <DiagramZone x={55} y={320} w={690} h={105} title="按需要选择执行入口" hue="paper">
   <Tiny x={175} y={375} w={180} label="通过 HTTP 执行"/><Tiny x={400} y={375} w={180} label="执行本地命令"/><Tiny x={625} y={375} w={180} label="自定义调用逻辑"/>
  </DiagramZone>
  <Caption y={475}>先取回完整答案，再回传实验；连续复用同一会话会让前题污染后题</Caption>
 </>;
}

function SingleTest() {
 return <>
  <Heading title="一道题跑通完整调用，才能把适配错误与回答质量分开" sub="客户侧管理页面可管理多连接和调度，但首次接入可以直接使用已提供的 SDK"/>
  <Card x={45} y={130} w={210} h={85} title="问题确实发出" sub="地址 / 请求头 / 参数 / 超时" hue="blue"/>
  <Card x={295} y={130} w={210} h={85} title="最终回答完整返回" sub="受理后继续等待，核对终止条件" hue="sage"/>
  <Card x={545} y={130} w={210} h={85} title="实验记录准确对应题目" sub="过程评分还要关联本次新轨迹" hue="yellow"/>
  <path d="M150 215V275H650V215M400 215V275" fill="none" stroke="#65596c" strokeWidth={2}/>
  <Arrow points={[[400,275],[400,335]]}/>
  <Card x={200} y={335} w={400} h={65} title="单题通过 → 小批实验 → 再扩大范围" sub="记录实际 Agent 或工具技能编排版本" hue="lavender"/>
  <Caption y={465}>同一服务地址并不证明两次配置相同；先核对目标服务已经用上修改版本</Caption>
 </>;
}

function Compare() {
 return <>
  <Heading title="平均分提高之后，先打开退化题" sub="概览看总体，配置看实际改动，样本对比看同题输出与逐项解释"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={75} title="退化题" sub="是否把一种格式强加所有意图" hue="peach"/>
  <Card x={320} y={140} w={160} h={75} title="改善题" sub="补齐条款，是否编造新功能" hue="sage"/>
  <Card x={585} y={140} w={160} h={75} title="关键正常场景" sub="本来正确的行为有没有损失" hue="blue"/>
  <Arrow points={[[215,177],[320,177]]}/><Arrow points={[[480,177],[585,177]]}/>
  <DiagramZone x={55} y={320} w={690} h={105} title="采用前的三项底线" hue="yellow">
   <Caption y={360}>严重错误消失 + 原正常场景没有不可接受退化 + 时间和消耗可接受</Caption>
   <Caption y={400}>小批通过后扩大历史回归，再验证未参与这次修改的独立样本</Caption>
  </DiagramZone>
  <Caption y={475}>更长不必然更好；多一次状态查询可有业务价值，省掉必要确认则不是优化</Caption>
 </>;
}

function Variance() {
 return <>
  <Heading title="重复评分与重复执行，回答两个不同的稳定性问题" sub="分数波动先查对应答案、工具和环境，不一律归因于 Rubric"/>
  <DiagramZone x={40} y={115} w={340} h={290} title="评估器稳定性" hue="blue">
   <Card x={65} y={155} w={290} h={65} title="同一份固定回答" sub="输入材料不变" hue="blue"/>
   <Card x={65} y={295} w={290} h={60} title="重复评分与解释" sub="主要观察判断波动" hue="yellow"/>
   <Arrow points={[[210,220],[210,295]]}/>
  </DiagramZone>
  <DiagramZone x={420} y={115} w={340} h={290} title="Agent 交付稳定性" hue="sage">
   <Card x={445} y={155} w={290} h={65} title="同批题重新执行" sub="答案、工具与环境都可能变化" hue="sage"/>
   <Card x={445} y={295} w={290} h={60} title="新答案与新轨迹再评分" sub="观察整条执行变化" hue="lavender"/>
   <Arrow points={[[590,220],[590,295]]}/>
  </DiagramZone>
  <Caption y={465}>先定义质量还是整服务交付比较；调用失败、额度不足、无答案不能结果出来后改口径</Caption>
 </>;
}

function Regression({paused}:{paused:boolean}) {
 return <>
  <Heading title="采用候选之后，让同一套依据继续约束下一次修改" sub="发布按团队流程进行，实验记录留存范围、版本、标准与逐题结果"/>
  <Card x={45} y={130} w={160} h={75} title="真实轨迹持续评估" sub="新投诉 / 关键题退化" hue="blue"/>
  <Card x={320} y={130} w={160} h={75} title="小组确认问题并实验" sub="Baseline 对候选新执行" hue="yellow"/>
  <Card x={595} y={130} w={160} h={75} title="回归和独立样本验证" sub="达到采用标准再发布" hue="sage"/>
  <Arrow points={[[205,167],[320,167]]}/><Arrow points={[[480,167],[595,167]]}/>
  <DiagramZone x={45} y={315} w={710} h={110} title="沉淀三种材料，分别发挥作用" hue="paper">
   <Tiny x={165} y={375} w={190} label="有效题 → 回归集"/><Tiny x={400} y={375} w={190} label="误判 → 评估校准集"/><Tiny x={635} y={375} w={190} label="未解决 → 下一轮问题"/>
  </DiagramZone>
  <Arrow points={[[675,205],[675,315]]}/>
  <Arrow points={[[45,375],[25,375],[25,167],[45,167]]} animated paused={paused}/>
  <Caption y={475}>演示五分钟调度不是通用建议；按实际发布频率、流量与预算设定持续回归</Caption>
 </>;
}

export const pages:IllustrationPages={
 'llm-ch22-guide':[{label:'第22章从低分误判到受控新实验和回归工程导读',render:(_p,s)=><Guide select={s}/>}],
 'llm-ch22-criteria':[
  {label:'业务投诉分解回应问题材料支持操作推进与逐项评分判据',render:()=> <Criteria/>},
  {label:'Code LLM Agent按确定规则语义与多步过程选择评估方式',render:()=> <Evaluators/>},
  {label:'回答质量与业务完成单独判定关键条款不能用平均分抵消',render:()=> <SeparateScores/>},
 ],
 'llm-ch22-history':[
  {label:'轨迹单多轮结束判断与Dataset行语义数据范围和候选采样',render:()=> <Scope/>},
  {label:'真实问题最终回答完整轨迹附件到评估变量字段映射',render:()=> <Mapping/>},
  {label:'好例坏例缺证例试评阅读解释校准评估器机制',render:()=> <Calibration/>},
 ],
 'llm-ch22-badcase':[
  {label:'低分真实遗漏评估误判执行问题条件不足四类证据分流',render:()=> <Review/>},
  {label:'0.25与0.5回测分数的条件逐题解释与代表留样边界',render:()=> <Numbers/>},
  {label:'新数据持续采样评估人工确认实验与误判校准反馈',render:p=> <Continuous paused={p}/>},
 ],
 'llm-ch22-experiment':[
  {label:'历史评估旧行为与候选实验新回答新轨迹对照',render:()=> <NewOutput/>},
  {label:'冻结同题同标准同起始条件记录Baseline和候选真实版本',render:()=> <Frozen/>},
  {label:'实验新Trace经一致Pipeline提取再映射评估字段',render:()=> <Pipeline/>},
 ],
 'llm-ch22-connect':[
  {label:'企业有会话Agent创建Session发送问题等待最终回答适配',render:()=> <Adapter/>},
  {label:'单题问题发出最终回答完整新轨迹记录对应后扩大实验',render:()=> <SingleTest/>},
 ],
 'llm-ch22-adopt':[
  {label:'退化改善关键正常题逐项比较采用底线与独立样本验证',render:()=> <Compare/>},
  {label:'同固定答案重复评分与Agent重新执行的两类波动归因',render:()=> <Variance/>},
  {label:'发布后真实轨迹实验回归独立验证和三类材料沉淀闭环',render:p=> <Regression paused={p}/>},
 ],
};
