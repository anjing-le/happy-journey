import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const base='https://aliyun.github.io/ai-agent-handbook/';
const guide=base+'cases/';
const source=base+'cases/chapter-25/';
const survey=base+'survey.html';
const fde=base+'cases/fde/ai-coding-lifecycle.html';
const caseUrl=(name:string)=>source+name+'.html';
export const sourceUrls:string[]=[guide,source,survey,base+'cases/fde/',fde,...['abaci','kitta','patchpilot','aiops-agent-evaluation','customer-support','agentic-soc-organization','polardb-x','cloud-communications','engineering-team','autowonder'].map(caseUrl)];
export const lessons:Lesson[]=[
 {id:'ch25-guide',title:'本章导读',scene:'llm-ch25-guide',isOverview:true,sourceUrl:source,steps:[
  {title:'生成代码快了，为什么审查、测试和值班反而更忙？',anchor:'组织协作',lead:'先看单项能力如何形成可验证产物，再看交付如何围绕结果组织。',points:[{label:'内核质量',text:'定向抵达、领域评审与补丁交付分别解决不同瓶颈'},{label:'运维答疑',text:'评测答案需要独立证据，诊断回复要能持续纠正'},{label:'阅读方法',text:'每例对照真实约束、具体机制和统计成立条件'}],takeaway:'案例报告的是各自阶段成果，不能用一个数字推导所有团队收益。'},
  {title:'多个 Agent 做完各自一步，谁来保证最后真的交付？',anchor:'调研起点',lead:'协作的核心是共享结果标准、版本交接和贯穿责任。',points:[{label:'组织案例',text:'安全、数据库、云通信与研发小队有不同接管边界'},{label:'工作项',text:'原问题、提交版本、评审意见与测试证据连续核对'},{label:'主题扩展',text:'结合行业调研背景与 FDE 规格驱动工程方法'}],takeaway:'角色数量、执行成功与工作项完成都不能替代业务签收。'},
 ]},
 {id:'ch25-survey',title:'25.0 调研背景',scene:'llm-ch25-survey',sourceUrl:survey,steps:[
  {title:'1906 份有效问卷里，投入与生产化仍有明显距离',anchor:'工程缺口',lead:'这是线下沙龙受访者的调查分布，不能直接当成全行业普查。',points:[{label:'对象',text:'北京深圳广州上海杭州等沙龙，技术与产品角色为主'},{label:'阶段',text:'已开发或开发中合计 46%，真正部署生产 18%'},{label:'架构',text:'单体40%、多体42%、人在回路15%，非替代链'}],takeaway:'问卷为描述性统计，不能据此证明工程配套是所有失败的唯一原因。'},
  {title:'上下文、路由成本与评估，构成可迁移的工程题目',anchor:'定向测试',lead:'数字指向受访群体的诉求，案例进一步展示不同机制如何落地。',points:[{label:'信息行动',text:'检索不准 54%、遗忘缺失 48%、工具难选 52%'},{label:'入口治理',text:'多模型路由与降级需求 63%，成本归因需求 50%'},{label:'评估',text:'人工抽查 55%，轨迹自动评估 6%，无系统评估 28%'}],takeaway:'有评估和高成功率相关，不等于调研已经建立因果实验。'},
 ]},
 {id:'ch25-abaci',title:'25.1 定向测试',scene:'llm-ch25-abaci',sourceUrl:caseUrl('abaci'),steps:[
  {title:'ABACI 不追覆盖总量，先让测试真正抵达本次变更',anchor:'对照条件',lead:'模型约束调用骨架，运行时方向反馈探索自由参数。',animated:true,points:[{label:'目标',text:'从变更反向推断可达路径，关键约束交模型判断'},{label:'收敛',text:'保留语义骨架，向目标靠近的用例优先深挖'},{label:'缺陷',text:'专家抽查后的历史模式给线索，隔离执行提供复现材料'}],takeaway:'抵达目标是必要条件，真实缺陷还需运行验证与工程确认。'},
  {title:'100 个真实 PR、同节点一小时，对比的是定向到达能力',anchor:'领域评审',lead:'目标函数到达率 54.1% 对 4.5%，结论受样本与测试预算约束。',points:[{label:'样本',text:'ANCK两版本各50个，按子系统分布采样'},{label:'时间',text:'分析构建30分钟、执行30分钟；对照执行1小时'},{label:'产出',text:'线上报告上百个可复现缺陷，并有上游补丁贡献'}],takeaway:'目标覆盖率提升不等于全部缺陷发现率，也不证明所有变更都被抵达。'},
 ]},
 {id:'ch25-kitta',title:'25.2 领域评审',scene:'llm-ch25-kitta',sourceUrl:caseUrl('kitta'),steps:[
  {title:'Kitta：流程决定看哪里，领域资产决定怎样判断',anchor:'评审证据',lead:'项目历史先变成可验证专家资产，再定制评审流程。',points:[{label:'资产',text:'真实评审缺陷经过关联去噪与隔离复现，沉淀标准和样本'},{label:'审查',text:'先分类，再规范、依赖完整性、语义一致性与代码质量'},{label:'校准',text:'离线验证与线上真实代码改动共同评价意见有效性'}],takeaway:'自研补丁不强跑回合完整性检查，Maintainer 保留最终决策。'},
  {title:'7 万补丁门禁数据，与已合入 PR 回溯数据的口径不同',anchor:'补丁交付',lead:'审查规模、门禁准确、合入比例和意见采纳不是同一个指标。',points:[{label:'总体报告',text:'审查 7 万+，门禁准确率 97%，代码合入率 62%'},{label:'回合回溯',text:'意见采纳70.4%，准确99.8%'},{label:'自研回溯',text:'意见采纳41.8%，准确73.6%'},{label:'跨域',text:'六领域报告审查质量提升 17.0% 至 31.6%'}],takeaway:'数据来自内部评测和生产统计，采纳、准确和交付效果不能混称。'},
 ]},
 {id:'ch25-patch',title:'25.3 补丁交付',scene:'llm-ch25-patch',sourceUrl:caseUrl('patchpilot'),steps:[
  {title:'PatchPilot：先分流可行性，再按代码状态找必要依赖',anchor:'交付回检',lead:'Git 无冲突不代表原补丁意图仍然保留。',points:[{label:'双层漏斗',text:'启发式快速筛，只有模糊任务再用模型精判'},{label:'状态优先',text:'检查函数、结构体和签名演化，不只补缺失符号'},{label:'事实约束',text:'依赖 SHA 由 Git 精确枚举，失败方案范围结构化保存'}],takeaway:'高风险与不确定任务升级工程师，不让模型凭直觉编前置提交。'},
  {title:'从入队到 PR 合入持续回检，才叫补丁交付闭环',anchor:'运维评测',lead:'冲突残留、代码漂移与语义偏差分别检查，任务状态外置可恢复。',points:[{label:'校验',text:'按 hunk 解冲突后核对残留、漂移和原始语义'},{label:'回检',text:'创建检测轮次，关联 PR、审查结论、日志与最终产物'},{label:'恢复',text:'去重、超时、调度与持久状态避免中间任务丢失'}],takeaway:'未建立基线对照前，不能编造自动成功率或节省时间。'},
 ]},
 {id:'ch25-aiops',title:'25.4 运维评测',scene:'llm-ch25-aiops',sourceUrl:caseUrl('aiops-agent-evaluation'),steps:[
  {title:'STAROps：注入成功不等于故障生效，标准答案必须有证据',anchor:'数据核验',lead:'场景、环境、构建与监督分工，人定目标、验收和最终准入。',points:[{label:'场景',text:'能力域乘难度找空白，线上问题先保全再等价重放'},{label:'构建',text:'干净基线、真实流量与观测，注入后核信号和因果链'},{label:'复核',text:'程序查数字与字段，独立取证复核后再由人终审'}],takeaway:'同窗混入其他故障使归因不清时，数据应作废而非强写答案。'},
  {title:'答案七字段和质量五维，约束评测集本身',anchor:'客服答疑',lead:'案例9月统计：838条有效根因数据不等于1400+总条目。',points:[{label:'答案',text:'实体、机制、因果链、鉴别点、告警锚点、数字查询和评分'},{label:'质量',text:'完整性、覆盖、区分度、规模、新鲜度按短板检查'},{label:'范围',text:'1400+含在建；838条有效根因；另有500+取数'}],takeaway:'新鲜度靠原样重跑，不只看年龄；环境与审核成本仍需持续投入。'},
 ]},
 {id:'ch25-support',title:'25.5 客服答疑',scene:'llm-ch25-support',sourceUrl:caseUrl('customer-support'),steps:[
  {title:'一个托管 Agent 支持八领域，领域方法与共享查询工具分层',anchor:'纠错沉淀',lead:'多入口共用诊断能力，后端保存会话与运行事实。',points:[{label:'能力',text:'领域技能与运行手册选查法，共享查询工具负责取证'},{label:'托管',text:'平台托管统一智能体，NAS存文件，包规则版本发布'},{label:'接入',text:'后端核验权限存快照，协议传事件，刷新与停止分开'}],takeaway:'生产默认只读；Ready、工具结束、运行结束都不能代替实际业务验证。'},
  {title:'复盘先选定一条业务答复，撤回错误解释，再形成知识候选',anchor:'安全协作',lead:'证据层级和仓库交付、部署生效、实际命中需要分别验收。',points:[{label:'证据纠错',text:'日志时间不等于接收时间，中间服务账号不等于发起者'},{label:'沉淀',text:'人工判定绑定具体答复，成功查询可复用，未知项仍保留'},{label:'发布',text:'候选经授权、评审、合并与发布，相似工单再验证收益'}],takeaway:'NLB案例两仓合并不证明部署或效果；未做前后对照统计前不能推定量化收益。'},
 ]},
 {id:'ch25-soc',title:'25.6 安全结果负责',scene:'llm-ch25-soc',sourceUrl:caseUrl('agentic-soc-organization'),steps:[
  {title:'A 攻击 B 却被写反：修共享判定，不只改一段报告',anchor:'组织责任',lead:'报告、时间线和处置建议复用同一结构化角色事实。',points:[{label:'修复',text:'统一生成攻击者、受害者与判定结果，三个模块读取'},{label:'验证',text:'原例角色与模块一致性复测，再跑独立题和灰度'},{label:'基线',text:'阶段题集含211真实任务、16类、9维、5阶段'}],takeaway:'单例86分43查询28分钟不等于全量平均，质量成本时间一起解释。'},
  {title:'一个结果负责人贯穿，验收前置后让专业工作并行',anchor:'数据库修复',lead:'责任不在交接中逐段转移，专家按风险进入关键决策。',points:[{label:'组织',text:'先统一客户结果与12条验收条件，再并行产品工程安全'},{label:'四边界',text:'目标、质量、权限与停止条件约束 Agent 自主空间'},{label:'阶段统计',text:'周期50.9至13.8天；吞吐63.9%至98.9%'}],takeaway:'该阶段报告周期缩短约72.9%，跨项目复制与稳定组织能力仍需验证。'},
 ]},
 {id:'ch25-db',title:'25.7 数据库修复',scene:'llm-ch25-db',sourceUrl:caseUrl('polardb-x'),steps:[
  {title:'PolarDB-X：把调试能力交给 Agent，让假设能被实际时序推翻',anchor:'复现门禁',lead:'从报警取证到稳定复现，先验证原因，再写修复。',animated:true,points:[{label:'现场',text:'统一日志监控拓扑 CLI，按版本与时间线形成原因假设'},{label:'工具',text:'后台调试会话支持线程断点，查询堆快照对象与引用'},{label:'关键发现',text:'MDL 问题需在语句执行前 KILL，并控制后续线程顺序'}],takeaway:'最初静态时序解释被人工推翻，漂亮报告不能代替实际运行证据。'},
  {title:'稳定复现固化测试：修复前触发，修复后通过，再审代码',anchor:'云通信契约',lead:'复现证据贯穿分析、修改与人工评审，不以偶然未触发作验收。',points:[{label:'环境',text:'简单问题用临时实例，历史拓扑并发问题建完整K8s环境'},{label:'交付',text:'复现用例、前后对照、完整回归与代码一起交研发审查'},{label:'半年范围',text:'上万报警识别200多个缺陷，超过70%稳定复现并修复入评审'}],takeaway:'进入评审不是全部合并上线；新功能设计仍由研发主导关键决策。'},
 ]},
 {id:'ch25-cloud',title:'25.8 云通信契约',scene:'llm-ch25-cloud',sourceUrl:caseUrl('cloud-communications'),steps:[
  {title:'九道工序由正式产物驱动，口头完成不能推进',anchor:'交叉质检',lead:'下游需要的要素写入上游交付契约，交接由运行时校验。',points:[{label:'链路',text:'门控、需求、方案、编码、自检、测试、质检、审计、人工放行'},{label:'产物',text:'规格、计划、任务、代码和报告缺失即未完成'},{label:'校验',text:'标签格式、修饰符与发送者身份同时检查，不合格打回'}],takeaway:'数字分身借人权限且责任锚定人，仍受平台权限和审批约束。'},
  {title:'四视角独立质检、风险能力门控，再把审计归因回灌物料',anchor:'研发小队',lead:'R不高于L才接单，连续失败要收紧边界，而非靠反复重试。',points:[{label:'独立检查',text:'产品研发测试安全独立会话工作区，仅载入必要依据'},{label:'收口',text:'技术负责人对声明检查点核验，通过或退回编码'},{label:'Loop',text:'数据、产物、过程审计分别归因到物料、工具链或知识'}],takeaway:'案例已跑通简单需求；待交付不等于人工合并上线，复杂扩展仍属方向。'},
 ]},
 {id:'ch25-team',title:'25.9 研发小队',scene:'llm-ch25-team',sourceUrl:caseUrl('engineering-team'),steps:[
  {title:'AgentTeam 两层回环：内层修实现，外层判方案',anchor:'阶段证据',lead:'参考锚定后并行候选，作者和验证者独立会话。',animated:true,points:[{label:'研究',text:'研究建立证据地图，探索同构实现与架构约束'},{label:'内循环',text:'独立分支同一代码会话续修，测试反馈驱动收敛'},{label:'外循环',text:'独立Judge验证语义和架构；方向错回研究，不收敛转人工'}],takeaway:'15角色是按需能力池，不是每个任务必须跑完15个 Agent。'},
  {title:'两单真实上线证明链路可用，19道新题盲测不等于生产通过率',anchor:'工作项接力',lead:'执行闭环与数据飞轮分别取证，规模收益仍需长期追踪。',points:[{label:'真实交付',text:'轨迹清洗修复与新增管线算子两项完成代码测试评审上线'},{label:'内部盲测',text:'24题中19道新题：10等价、5接近、4部分、0方向错'},{label:'局限',text:'少量Feature约一周观察，未按复杂度分组，不作普遍结论'}],takeaway:'后续看独立验收、人工Review、单位成本与上线缺陷，不只看流程跑通。'},
 ]},
 {id:'ch25-wonder',title:'25.10 工作项接力',scene:'llm-ch25-wonder',sourceUrl:caseUrl('autowonder'),steps:[
  {title:'AutoWonder 用同一工作项接住多次执行与返工',anchor:'人工门禁',lead:'接手者继承可核对任务包，不需要继承作者整段聊天。',points:[{label:'状态',text:'工作项管需求，调度管某步执行，执行成功非需求完成'},{label:'版本',text:'入队快照固定流程角色版本，普通恢复沿旧快照'},{label:'复审',text:'按完整基线到交付提交核对，阻塞编号逐条核销'}],takeaway:'显式按新流程重启仍保留旧回执，外部操作未知先查实际结果。'},
  {title:'问答、批准继续与真人接管，是三种不同状态迁移',anchor:'FDE扩展',lead:'审批绑定本次尝试与产物，产物变了旧批准不能复用。',points:[{label:'等待',text:'步骤内问答和人工审批都不自动更换原执行与负责人'},{label:'发布门禁',text:'发布安排在门禁之后，并在发布系统落实实际权限'},{label:'交回',text:'测试通过但部署失败保留结论，失败阶段与待办交真人'}],takeaway:'工作项已发布或节点升级通过，都不能替代业务签收或生产授权。'},
 ]},
 {id:'ch25-fde',title:'扩展 FDE交付',scene:'llm-ch25-fde',sourceUrl:fde,steps:[
  {title:'FDE 独立专题：以规格驱动把生成约束成可交付',anchor:'变更追溯',lead:'脱敏IPO项目以需求、设计、任务三产物和三闸门约束交付。',points:[{label:'规格驱动',text:'需求定义做什么，设计确定实现，任务每步都带验证'},{label:'事实锚点',text:'原材料、条件组、编码阈值与页码支撑业务规则'},{label:'人工边界',text:'AND/OR等复杂口径专家背书，未签认参数留白'}],takeaway:'规格、设计与任务三道闸门共同约束复杂项目交付。'},
  {title:'一次二元评分决议，沿单一基线联动约25处详设引用',anchor:'验证层级',lead:'先定位影响，再源头升版，再更新衍生物并用差异自证。',points:[{label:'追溯',text:'需求到设计任务测试双向编号，120条故事脚本清点'},{label:'写审分离',text:'方案前置审边界，只读独立复核，实际源码校验规范'},{label:'编码护栏',text:'验证模板壳固定骨架，逐任务验证，变更回灌规格'}],takeaway:'具体项目规范可迁移为方法，不把其视觉能力判断推广为所有工具上限。'},
  {title:'88.3%实现与97.4%整体水位，是作者项目复盘口径',anchor:'回到导读',lead:'静态核验、测试、联调、部署与签署分层报告，遗留项仍明确存在。',points:[{label:'质量前移',text:'评审7阻断16重要，联调前静态发现13接口缺陷'},{label:'验证',text:'静态、单元接口、浏览器跨角色状态验证分别留证据'},{label:'未完成',text:'正式评审签署、性能参数签认和两代基线关系仍有遗留'}],takeaway:'两人项目结果不能承诺普遍工期；一次性脚本与探索Demo不宜照搬重规格。'},
 ]},
];

function Guide({part,select}:{part:number;select?:SelectLesson}) {
 const jump=(id:string)=>select?()=>select(id):undefined;
 const entries=part===0?[
  ['ch25-abaci','测试一直跑，变更代码真的被执行了吗？','ABACI：语义骨架 + 定向运行反馈','blue'],
  ['ch25-kitta','通用模型看懂代码，为何仍看不懂项目？','Kitta：专家资产与定制审查流程','lavender'],
  ['ch25-patch','没有Git冲突，就能交付上游补丁吗？','PatchPilot：状态依赖、语义检查与回检','yellow'],
  ['ch25-aiops','标准答案看着很像，谁证明数字是真的？','STAROps：故障证据与评测集独立核验','sage'],
  ['ch25-support','值班答复说完成，为何还要继续追日志？','客服：同会话补证、纠正与知识发布','peach'],
  ['ch25-survey','投入很多，为什么生产化仍是少数？','背景扩展：1906份开发者调研问卷','blue'],
 ]:[
  ['ch25-soc','报告、时间线和处置，为什么会各说各话？','安全SOC：共享事实与一个结果负责人','peach'],
  ['ch25-db','五年未解锁泄漏，怎样从猜测走到稳定复现？','PolarDB-X：调试、内存与前后对照','blue'],
  ['ch25-cloud','上下游要的东西不同，Agent怎样可靠交接？','云通信：正式产物驱动九工序契约链','yellow'],
  ['ch25-team','代码测试绿了，方案方向错了由谁打回？','研发小队：独立验证与内外双回环','sage'],
  ['ch25-wonder','返工后评审的是哪版，还有哪些原问题？','AutoWonder：工作项、版本与编号核销','lavender'],
  ['ch25-fde','一个AND/OR错误，怎样不被放大到全系统？','规格驱动：三产物与三闸门','peach'],
 ];
 return <>
  <Heading title={part===0?'代码供给上来了，质量与诊断能力怎样跟上？':'多个角色各完成一步，离最终结果还差什么？'} sub={part===0?'先看五个专用智能体如何给出可验证的结果，再用调研理解工程缺口':'五个协作案例与规格驱动专题，各自对应不同的接管与验收边界扩展'}/>
  <DiagramZone x={45} y={100} w={710} h={75} title={part===0?'能力机制与证据要一起读':'共同标准、交付版本、结果责任必须连起来'} hue="paper">
   <Caption y={145}>{part===0?'跑过测试 ≠ 抵达变更；模型判对 ≠ 有证据；仓库合并 ≠ 部署生效':'多Agent不是升级目标：先找到真实交接瓶颈，再给每个角色定义输入、产物与停止边界'}</Caption>
  </DiagramZone>
  {entries.map(([id,title,sub,hue],i)=><Card key={id} x={45+(i%2)*375} y={215+Math.floor(i/2)*90} w={335} h={65} title={title} sub={sub} hue={hue as 'blue'} onClick={jump(id)}/>)}
  <text x="400" y="489" textAnchor="middle" fontSize="11.5" fill="#776981">实践篇案例是不同阶段的报告，不把单例、相关性与普遍因果混为一谈</text>
 </>;
}

function SurveyStage() {
 return <>
  <Heading title="调研：1906份有效问卷呈现投入与生产化之间的距离" sub="北京、深圳、广州、上海、杭州等开发者沙龙；技术决策、架构、工程与产品角色为主"/>
  <DiagramZone x={45} y={115} w={330} h={285} title="开发阶段 · 不是连续漏斗分母" hue="blue">
   <text x={210} y={190} textAnchor="middle" fontSize={42} fontWeight={750}>46%</text>
   <Caption x={210} y={225}>已开发完成或开发中合计</Caption>
   <text x={210} y={300} textAnchor="middle" fontSize={42} fontWeight={750}>18%</text>
   <Caption x={210} y={340}>真正部署到生产环节</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={115} w={330} h={285} title="形态选择 · 长期可共存" hue="sage">
   <Card x={445} y={150} w={290} h={55} title="单 Agent 为主：40%" hue="sage"/>
   <Card x={445} y={235} w={290} h={55} title="多 Agent 为主：42%" hue="blue"/>
   <Card x={445} y={320} w={290} h={55} title="人在回路作为架构原则：15%" hue="yellow"/>
  </DiagramZone>
  <Caption y={465}>受访者分布不等于随机全行业普查；投入与上线差距本身不能证明唯一根因</Caption>
 </>;
}

function SurveyGaps() {
 const items=[['检索不准',54],['更新与遗忘缺失',48],['工具过多难选',52],['多模型路由降级',63],['人工抽查评估',55],['轨迹自动评估',6]] as const;
 return <>
  <Heading title="工程诉求落在信息组织、入口治理和评估证据上" sub="各项来自不同问题的受访比例，不应相加或当作统一成本构成"/>
  {items.map(([label,value],i)=><g key={label}>
   <text x={220} y={130+i*45} textAnchor="end" fontSize={14}>{label}</text>
   <rect x={245} y={111+i*45} width={value*6.5} height={25} rx={6} fill={i===5?'#b9caa7':'#d8c7e9'} stroke="#776a80"/>
   <text x={260+value*6.5} y={130+i*45} fontSize={14} fontWeight={700}>{value}%</text>
  </g>)}
  <Caption y={430}>28%尚无系统评估；有评估群体的较高成功率是相关观察，不能直接当作因果实验</Caption>
  <text x="400" y="475" textAnchor="middle" fontSize="11.5" fill="#776981">调研提供背景与待验证问题，企业收益还需自身任务和一致口径验证</text>
 </>;
}

function AbaciMechanism({paused}:{paused:boolean}) {
 return <>
  <Heading title="ABACI：从变更目标反推有效路径，执行反馈再收敛" sub="广度覆盖可能一直增长，却没有真正抵达本次改动"/>
  <Card x={45} y={125} w={160} h={70} title="补丁变更位置" sub="定义测试目标与优先级" hue="peach"/>
  <Card x={320} y={125} w={160} h={70} title="模型语义骨架" sub="少数有效序列 / 关键约束" hue="lavender"/>
  <Card x={595} y={125} w={160} h={70} title="隔离环境实际执行" sub="自由参数可验证地探索" hue="blue"/>
  <Arrow points={[[205,160],[320,160]]}/><Arrow points={[[480,160],[595,160]]}/>
  <Card x={320} y={335} w={435} h={70} title="方向反馈：离目标更近的用例优先，骨架不乱改" sub="方向难区分时再辅以传统覆盖率，避免随机游走" hue="yellow"/>
  <Arrow points={[[675,195],[675,335]]}/>
  <Arrow points={[[320,370],[260,370],[260,250],[400,250],[400,195]]} animated paused={paused}/>
  <Tiny x={150} y={345} w={190} label="专家抽查历史缺陷模式"/>
  <Caption y={470}>静态可疑点需附触发状态，再由定向测试复现，工程师确认后进入修复</Caption>
 </>;
}

function AbaciEvidence() {
 return <>
  <Heading title="100个真实合入PR，同节点对照一小时预算" sub="ANCK devel-5.10与devel-6.6各50个，按子系统分布采样；内部同节点评测口径"/>
  <DiagramZone x={45} y={110} w={330} h={290} title="ABACI" hue="sage">
   <text x={210} y={190} textAnchor="middle" fontSize={42} fontWeight={750}>54.1%</text><Caption x={210} y={225}>目标函数到达率</Caption>
   <Tiny x={210} y={285} w={260} label="30分钟分析构建 + 30分钟测试"/>
   <Caption x={210} y={350}>变更行覆盖48.4%，目标函数覆盖66.8%</Caption>
  </DiagramZone>
  <DiagramZone x={425} y={110} w={330} h={290} title="Google Syzkaller" hue="paper">
   <text x={590} y={190} textAnchor="middle" fontSize={42} fontWeight={750}>4.5%</text><Caption x={590} y={225}>目标函数到达率</Caption>
   <Tiny x={590} y={285} w={260} label="同节点纯测试运行1小时"/>
   <Caption x={590} y={350}>前两项覆盖指标约为零，非精确零基线</Caption>
  </DiagramZone>
  <Caption y={445}>到达率约12倍；线上报告上百个可复现缺陷并有上游修复贡献</Caption>
  <Caption y={480}>不是“全部缺陷发现率提升12倍”；未抵达部分仍要用其他质量机制补足</Caption>
 </>;
}

function KittaFlow() {
 return <>
  <Heading title="Kitta：先知道这是什么补丁，再决定审查哪些风险" sub="专家资产来自真实评审和缺陷，隔离复现后的判断标准与验证样本分别保留"/>
  <Card x={45} y={115} w={160} h={65} title="PR分类" sub="自研 / 回合补丁" hue="yellow"/>
  <Card x={320} y={115} w={160} h={65} title="规范与依赖完整性" sub="PR说明 / 上游Fixes追踪" hue="blue"/>
  <Card x={595} y={115} w={160} h={65} title="上下游语义一致性" sub="文本 / 上下文 / 功能意图" hue="lavender"/>
  <Arrow points={[[205,147],[320,147]]}/><Arrow points={[[480,147],[595,147]]}/>
  <Card x={595} y={320} w={160} h={75} title="代码质量分级" sub="Critical阻断，其余克制提示" hue="peach"/>
  <Card x={320} y={320} w={160} h={75} title="专家与代码行为校准" sub="独立样本 / 后续实际修改" hue="sage"/>
  <Card x={45} y={320} w={160} h={75} title="Maintainer裁决" sub="保留最终责任与争议判断" hue="yellow"/>
  <Arrow points={[[675,180],[675,320]]}/><Arrow points={[[595,357],[480,357]]}/><Arrow points={[[320,357],[205,357]]}/>
  <Caption y={465}>流程定“看哪里”，子系统知识定“怎么看”；自研不强跑回合专有检查</Caption>
 </>;
}

function KittaEvidence() {
 return <>
  <Heading title="Kitta统计分三层，不能拿采纳率替代整体交付质量" sub="机制要点：数据来自内部评测与生产统计；已合入PR回溯有选择范围"/>
  <Tiny x={165} y={125} w={190} label="审查规模：7万+补丁"/><Tiny x={400} y={125} w={190} label="门禁准确率：97%"/><Tiny x={635} y={125} w={190} label="代码合入率：62%"/>
  <DiagramZone x={45} y={235} w={710} h={180} title="已合入PR的线上意见回溯统计" hue="paper">
   <text x={180} y={280} textAnchor="middle" fontSize={14} fontWeight={700}>场景</text><text x={430} y={280} textAnchor="middle" fontSize={14} fontWeight={700}>意见采纳率</text><text x={650} y={280} textAnchor="middle" fontSize={14} fontWeight={700}>意见准确率</text>
   <text x={180} y={335} textAnchor="middle" fontSize={15}>回合一致性</text><text x={430} y={335} textAnchor="middle" fontSize={19}>70.4%</text><text x={650} y={335} textAnchor="middle" fontSize={19}>99.8%</text>
   <text x={180} y={385} textAnchor="middle" fontSize={15}>自研PR</text><text x={430} y={385} textAnchor="middle" fontSize={19}>41.8%</text><text x={650} y={385} textAnchor="middle" fontSize={19}>73.6%</text>
  </DiagramZone>
  <Caption y={455}>六领域定制对比报告17.0%–31.6%质量提升，需结合各领域数据与评价定义理解</Caption>
  <Caption y={485}>沉默不是认可，后续真实代码变更才是意见有效性的证据来源之一</Caption>
 </>;
}

function PatchState() {
 return <>
  <Heading title="PatchPilot：状态偏离找依赖，工具事实约束模型推理" sub="函数重构、字段演化、签名变化都可能造成冲突，只补缺失符号会越补越多"/>
  <DiagramZone x={45} y={110} w={710} h={135} title="可行性双层漏斗" hue="yellow">
   <Card x={65} y={150} w={200} h={60} title="启发式快筛" sub="冲突规模 / 危险变更 / 缺失符号" hue="yellow"/>
   <Card x={320} y={150} w={160} h={60} title="模糊区模型精判" sub="只在需要时投入昂贵推理" hue="lavender"/>
   <Card x={585} y={150} w={150} h={60} title="高风险转工程师" sub="架构差异与语义取舍" hue="peach"/>
   <Arrow points={[[265,180],[320,180]]}/><Arrow points={[[480,180],[585,180]]}/>
  </DiagramZone>
  <Card x={65} y={335} w={300} h={70} title="State-First比较实际代码状态" sub="从功能意图和演化定位必要依赖" hue="blue"/>
  <Card x={435} y={335} w={300} h={70} title="Git精确枚举commit SHA" sub="模型不得凭经验补全不存在提交" hue="sage"/>
  <Arrow points={[[365,370],[435,370]]}/>
  <Caption y={470}>失败记忆保存方案、原因和改动范围，下一轮差异化尝试而非重复死路</Caption>
 </>;
}

function PatchDelivery() {
 return <>
  <Heading title="命令执行成功之后，还要跟到检测、PR和交付状态" sub="缺少端到端量化基线时，价值机制需从端到端记录核验"/>
  <Card x={45} y={130} w={160} h={75} title="按hunk解冲突" sub="保留本轮方案与失败记忆" hue="lavender"/>
  <Card x={320} y={130} w={160} h={75} title="质量守护" sub="残留冲突 / 漂移 / 语义偏差" hue="peach"/>
  <Card x={595} y={130} w={160} h={75} title="检测轮次与PR回检" sub="任务日志审查与产物关联" hue="sage"/>
  <Arrow points={[[205,167],[320,167]]}/><Arrow points={[[480,167],[595,167]]}/>
  <DiagramZone x={45} y={320} w={710} h={105} title="持久任务状态：从入队到合入持续可见" hue="blue">
   <Caption y={360}>去重 / 超时处置 / 调度恢复 / 失败可见 / 人工升级 / 外部结果核对</Caption>
   <Caption y={400}>中断换实例可接回进度，不把不可见中间状态当作完成</Caption>
  </DiagramZone>
  <Caption y={475}>可观察效率、成本、交付率、升级与返工；阶段性能力跑通不等于效率指标已达标</Caption>
 </>;
}

function AiopsBuild() {
 return <>
  <Heading title="STAROps评测构建：故障、信号、证据、答案都要能重查" sub="人定能力域与隔离边界；Agent做场景判断与构建，程序查确定条件，人终审"/>
  <Card x={45} y={120} w={160} h={75} title="Scenario / Environment" sub="能力空白 / 现场回流 / 干净基线" hue="blue"/>
  <Card x={320} y={120} w={160} h={75} title="Build注入并核信号" sub="真实流量 / 观测 / 告警锚点" hue="yellow"/>
  <Card x={595} y={120} w={160} h={75} title="取证生成标准答案" sub="注入点 / 根因 / 传播 / 影响" hue="lavender"/>
  <Arrow points={[[205,157],[320,157]]}/><Arrow points={[[480,157],[595,157]]}/>
  <Card x={45} y={330} w={300} h={75} title="独立复核 + 人工准入" sub="不沿用构建上下文，重新取证验证因果" hue="sage"/>
  <Card x={445} y={330} w={310} h={75} title="程序门禁：每个数字附可执行查询" sub="实体、时间窗、条数上限与基线长度都要核对" hue="peach"/>
  <Arrow points={[[675,195],[675,330]]}/><Arrow points={[[445,367],[345,367]]}/>
  <Caption y={470}>一次“错误率约25%”重查五个窗口均为零：写得合理不等于证据真实</Caption>
 </>;
}

function AiopsQuality() {
 return <>
  <Heading title="评测集也要被评估：无效数据会把正确诊断误判成能力不足" sub="阶段性样本统计：总条目含在建，已复核根因数据不含淘汰条目"/>
  <Tiny x={165} y={120} w={190} label="1400+：已复核与在建总量"/><Tiny x={400} y={120} w={190} label="838：有效根因数据"/><Tiny x={635} y={120} w={190} label="500+：取数任务数据"/>
  <DiagramZone x={45} y={225} w={710} h={100} title="标准答案七字段" hue="yellow">
   <Caption y={267}>根因实体 / 故障机制 / 因果链 / 鉴别点 / 告警锚点</Caption>
   <Caption y={307}>关键数字与查询 / 按字段评分规则</Caption>
  </DiagramZone>
  <DiagramZone x={45} y={375} w={710} h={75} title="质量按五项短板检查，不用平均分抵消" hue="sage">
   <Caption y={417}>质量完整 / 覆盖 / 区分度 / 规模 / 新鲜度：抽样原样重跑，失效则下架</Caption>
  </DiagramZone>
  <Caption y={485}>838条覆盖100多类故障；环境、模型与审核仍有投入，自动构建不等于总成本下降</Caption>
 </>;
}

function SupportArchitecture() {
 return <>
  <Heading title="一个QwenPaw Agent，按问题选择八领域的Skill与Runbook" sub="CloudLens、CMS1/2、告警、APM、云拨测、RUM、探针；生产诊断默认只读"/>
  <Card x={45} y={110} w={200} h={65} title="钉钉 / Web / OpenAPI" sub="专家仍沿原值班路线升级产研" hue="peach"/>
  <Card x={300} y={110} w={200} h={65} title="业务后端" sub="可信身份 / 会话权限 / 消息run快照" hue="blue"/>
  <Card x={555} y={110} w={200} h={65} title="AgentCore托管QwenPaw" sub="领域路由 / 证据 / 会话短账本" hue="lavender"/>
  <Arrow points={[[245,142],[300,142]]}/><Arrow points={[[500,142],[555,142]]}/>
  <DiagramZone x={45} y={285} w={710} h={140} title="方法、查询与文件承载分别管理" hue="paper">
   <Card x={65} y={325} w={200} h={65} title="Skill / Runbook" sub="适用边界 / 分页 / 时间窗 / 停止" hue="yellow"/>
   <Card x={300} y={325} w={200} h={65} title="共享工具与证据" sub="工单 / SOP / SLS / 网关 / 指标" hue="sage"/>
   <Card x={535} y={325} w={200} h={65} title="NAS持久文件" sub="代码 / 工具 / 临时文件" hue="blue"/>
  </DiagramZone>
  <Caption y={470}>AG-UI传结构事件：后端续收保存，前端刷新不等于主动停止；运行终态不等于业务判断成立</Caption>
 </>;
}

function SupportKnowledge() {
 return <>
  <Heading title="先纠正证据归因，再让知识候选经仓库交付与发布复测" sub="客服案例保留失败和未确认项：不能把最后答复正确压成整段历史都正确"/>
  <DiagramZone x={45} y={105} w={710} h={110} title="几条真实追问纠正了常见推断" hue="peach">
   <Caption y={145}>日志__time__不是接收时间；中间服务账号不是原始发起者</Caption>
   <Caption y={185}>Ready未检查指标；releases=0还需核对账号地域范围；抽样正常不代表全局正常</Caption>
  </DiagramZone>
  <Card x={45} y={310} w={160} h={80} title="选定具体业务答复" sub="人工判定 / 会话边界 / 授权范围" hue="yellow"/>
  <Card x={320} y={310} w={160} h={80} title="候选经验与规则" sub="剔除被推翻解释，保留未知项" hue="blue"/>
  <Card x={595} y={310} w={160} h={80} title="评审合并发布再复测" sub="分层读回交付与生效" hue="sage"/>
  <Arrow points={[[205,350],[320,350]]}/><Arrow points={[[480,350],[595,350]]}/>
  <Caption y={445}>NLB复盘完成两仓合并回读，脚本修复与部署后实际收益仍待验证</Caption>
  <Caption y={480}>缺少查询路径、时延与质量的前后对照时，不能编成“已节省百分比”</Caption>
 </>;
}

function SocFacts() {
 return <>
  <Heading title="SOC角色写反：先统一判定事实，再让三个模块共同读取" sub="原错误是A攻击B，报告把角色写反；只改报告文字会留下时间线与处置的冲突"/>
  <Card x={280} y={110} w={240} h={75} title="共享结构化角色判定" sub="攻击者=A / 受害者=B / 判定依据" hue="yellow"/>
  <Arrow points={[[330,185],[330,225],[150,225],[150,280]]}/><Arrow points={[[400,185],[400,280]]}/><Arrow points={[[470,185],[470,225],[650,225],[650,280]]}/>
  <Card x={45} y={280} w={210} h={65} title="调查报告" sub="复用同一角色字段" hue="blue"/>
  <Card x={295} y={280} w={210} h={65} title="事件时间线" sub="检查传播与因果叙述一致" hue="lavender"/>
  <Card x={545} y={280} w={210} h={65} title="处置建议" sub="影响对象与行动目标一致" hue="sage"/>
  <Tiny x={400} y={415} w={570} label="SOCBench阶段：211真实任务 / 16类事件 / 9维度 / 5调查阶段"/>
  <Caption y={470}>原例复测留下回归资产，再做独立题与灰度；单例得分、查询与耗时不能冒充平均效果</Caption>
 </>;
}

function SocOwner() {
 return <>
  <Heading title="一个Owner对客户结果负责，验收前置后减少岗位排队" sub="不是所有人承担所有专业工作：高风险、高歧义和不可逆环节仍需专家主导"/>
  <Card x={45} y={115} w={710} h={65} title="共同结果 + 12条验收条件 + 贯穿负责人" sub="目标、质量、权限与停止边界先明确" hue="yellow"/>
  <Card x={45} y={265} w={210} h={70} title="产品体验" sub="可运行结果验证真实问题" hue="peach"/>
  <Card x={295} y={265} w={210} h={70} title="工程交付" sub="Agent执行可测可回滚工作" hue="blue"/>
  <Card x={545} y={265} w={210} h={70} title="安全效果" sub="专业经验转判据与检查" hue="sage"/>
  <Arrow points={[[150,180],[150,265]]}/><Arrow points={[[400,180],[400,265]]}/><Arrow points={[[650,180],[650,265]]}/>
  <Tiny x={245} y={410} w={340} label="平均周期50.9→13.8天，约缩短72.9%"/>
  <Tiny x={605} y={410} w={310} label="窗口吞吐率63.9%→98.9%"/>
  <Caption y={475}>这是分享材料阶段统计；更多模块复制、稳定团队机制和日常结果评价仍需后续验证</Caption>
 </>;
}

function DbDebug({paused}:{paused:boolean}) {
 return <>
  <Heading title="MDL锁泄漏：静态推测被推翻后，让Agent自己控制真实时序" sub="不是看到可疑代码就确定根因；关键条件是在连接进入语句执行前发KILL"/>
  <Card x={45} y={125} w={160} h={75} title="现场取证与假设" sub="CLI查版本拓扑日志指标" hue="yellow"/>
  <Card x={320} y={125} w={160} h={75} title="JDI后台调试会话" sub="指定线程断点 / 逐线程恢复" hue="blue"/>
  <Card x={595} y={125} w={160} h={75} title="验证真实执行路径" sub="构造KILL与获取锁的顺序" hue="lavender"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <Card x={320} y={335} w={435} h={70} title="Heap Dump按需OQL查询对象字段与引用" sub="观察锁对象、记录集合与索引实际关系，而非只信静态报告" hue="sage"/>
  <Arrow points={[[675,200],[675,335]]}/>
  <Arrow points={[[320,370],[250,370],[250,250],[135,250],[135,200]]} animated paused={paused}/>
  <Caption y={470}>现场、工具和环境都可调用后，Agent才能用运行证据修正假设，而非让人逐个验证猜测</Caption>
 </>;
}

function DbEvidence() {
 return <>
  <Heading title="复现用例先证明原问题，再证明修复效果，最后人工审代码" sub="控制关键线程时序，避免“这次恰好没触发”被误判为修好了"/>
  <Card x={45} y={130} w={160} h={75} title="修复前稳定触发" sub="与原故障一致的锁泄漏和阻塞" hue="peach"/>
  <Card x={320} y={130} w={160} h={75} title="同条件修复后通过" sub="固化复现用例并跑完整回归" hue="sage"/>
  <Card x={595} y={130} w={160} h={75} title="研发先审复现证据" sub="再审修改，按既有流程合并" hue="blue"/>
  <Arrow points={[[205,167],[320,167]]}/><Arrow points={[[480,167],[595,167]]}/>
  <DiagramZone x={45} y={315} w={710} h={110} title="半年落地实践覆盖范围" hue="yellow">
   <Caption y={355}>所有报警先做首轮分析；上万次报警识别并记录200多个缺陷</Caption>
   <Caption y={397}>其中超过70%可稳定复现，由Agent修复后进入代码评审</Caption>
  </DiagramZone>
  <Caption y={475}>进入评审不等于全部已合入生产；复杂新功能与方案取舍仍由研发主导把关</Caption>
 </>;
}

function CloudContract() {
 const rows=[['门控','R≤L才接单'],['需求对焦','spec.md'],['技术方案','plan.md + 人确认'],['编码','tasks批次 + 代码'],['研发自检','四视角报告'],['测试','用例 + 执行报告'],['平台质检','质检报告'],['审计归档','数据产物过程'],['人工放行','负责人合并上线']];
 return <>
  <Heading title="云通信九工序：正式交付物是下一道工序的输入" sub="契约链用标签格式、修饰符与发送者身份校验交接，口头声明没有推进效力"/>
  {rows.map(([title,sub],i)=><g key={title}>
   <StepBadge x={78+(i%3)*250} y={128+Math.floor(i/3)*110} num={i+1}/>
   <Card x={105+(i%3)*250} y={100+Math.floor(i/3)*110} w={140} h={70} title={title} sub={sub} hue={i===8?'sage':'blue'}/>
  </g>)}
  <Caption y={455}>产物缺失或不合格即打回，坏半成品不流下游；技术方案确认前检查边界与回滚</Caption>
  <Caption y={485}>分身借用人的权限、责任锚定人，仍要通过现有平台权限和审批体系</Caption>
 </>;
}

function CloudReview() {
 return <>
  <Heading title="独立质检再统一收口，审计归因回灌物料与能力边界" sub="自审容易偏向接受：各视角独立会话工作区，只加载diff、spec、规则与知识"/>
  <Tiny x={140} y={125} w={160} label="产品：需求完成度"/><Tiny x={315} y={125} w={160} label="研发：健壮性"/><Tiny x={490} y={125} w={160} label="安全：合规风险"/><Tiny x={665} y={125} w={160} label="测试：执行验证"/>
  <Card x={245} y={235} w={310} h={70} title="技术负责人Agent逐项核验收口" sub="通过才前进，打回由编码分身返工" hue="lavender"/>
  <Arrow points={[[315,138],[315,235]]}/><Arrow points={[[490,138],[490,235]]}/>
  <Card x={45} y={375} w={210} h={60} title="规则模板缺陷 → 物料" hue="yellow"/>
  <Card x={295} y={375} w={210} h={60} title="技能工具问题 → 工具链" hue="blue"/>
  <Card x={545} y={375} w={210} h={60} title="知识缺口 → 知识台账" hue="sage"/>
  <Arrow points={[[400,305],[400,375]]}/>
  <Caption y={480}>R对照L渐进接单，失败收紧；简单需求待交付仍需人工放行，复杂扩展与成本优化是后续方向</Caption>
 </>;
}

function TeamLoops({paused}:{paused:boolean}) {
 return <>
  <Heading title="AgentTeam：内层解决实现能跑，外层检查方案是否正确" sub="15个工序角色按需调度；不同候选在独立分支和Code Session中探索"/>
  <Card x={45} y={120} w={160} h={75} title="Research / Explore" sub="问题证据地图 / 同构参考锚点" hue="yellow"/>
  <Card x={320} y={120} w={160} h={75} title="Code Worker" sub="同方案保留会话续修" hue="lavender"/>
  <Card x={595} y={120} w={160} h={75} title="Test / Harness" sub="编译测试端到端证据" hue="blue"/>
  <Arrow points={[[205,157],[320,157]]}/><Arrow points={[[480,157],[595,157]]}/>
  <Arrow points={[[675,195],[675,245],[400,245],[400,195]]} label="内层：失败修代码" animated paused={paused}/>
  <Card x={320} y={345} w={435} h={70} title="独立Judge / Verify：语义、架构与对抗检查" sub="边界问题增量修；方向错误回研究；持续不收敛触发Human Gate" hue="sage"/>
  <Arrow points={[[675,245],[675,345]]}/>
  <Arrow points={[[320,380],[125,380],[125,195]]} label="外层：方案级返工" dashed/>
  <Caption y={475}>作者与验证者分离，避免自己定义标准证明自己正确；失败反馈进入下一轮参考</Caption>
 </>;
}

function TeamEvidence() {
 return <>
  <Heading title="先证明链路跑通，再区分内部盲测与规模化收益" sub="两项真实交付：非标轨迹清洗修复、新增数据处理算子，均完成修改测试审查和上线"/>
  <DiagramZone x={45} y={115} w={710} h={175} title="24道内部基线中的19道新题盲测 · 对照专家代码" hue="yellow">
   <Tiny x={150} y={185} w={150} label="10道：等价"/><Tiny x={320} y={185} w={150} label="5道：接近"/><Tiny x={490} y={185} w={150} label="4道：部分完成"/><Tiny x={660} y={185} w={150} label="0道：方向错误"/>
   <Caption y={255}>该内部对照结果不等于生产环境通过率，也不表示未完成题已经交付</Caption>
  </DiagramZone>
  <Card x={65} y={365} w={300} h={65} title="离线Meta-Loop" sub="看不到专家答案独立解题，用同题和留出题回测" hue="blue"/>
  <Card x={435} y={365} w={300} h={65} title="在线Experience Loop" sub="真实轨迹提炼SOP，经边界与效果验证再召回" hue="sage"/>
  <Caption y={480}>少量Feature约一周节奏未分复杂度；独立验收、人工Review、成本与上线缺陷仍需追踪</Caption>
 </>;
}

function WonderHandoff() {
 return <>
  <Heading title="AutoWonder：工作项不换，交接的是可核对的版本和未结问题" sub="dispatch是一次角色调度；执行成功仅是这次运行的状态，不能代表需求完成"/>
  <DiagramZone x={45} y={110} w={710} h={100} title="同一工作项 · 正文、评论、前序结论摘要与筛选后的产物引用" hue="yellow">
   <Caption y={165}>入队固定流程、步骤和角色快照；普通重试与暂停恢复沿用原快照</Caption>
  </DiagramZone>
  <Card x={45} y={310} w={210} h={85} title="开发交付" sub="分支 / 基线 / 最后提交 / PR / 测试" hue="blue"/>
  <Card x={295} y={310} w={210} h={85} title="独立评审与返工" sub="完整变更范围 / 阻塞编号逐项核销" hue="lavender"/>
  <Card x={545} y={310} w={210} h={85} title="测试接棒" sub="核对本轮范围、版本和验收条件" hue="sage"/>
  <Arrow points={[[255,352],[295,352]]}/><Arrow points={[[505,352],[545,352]]}/>
  <Caption y={445}>复审不只看新提交，原有未解决问题仍在；模板约定不等于平台自动验证了结论</Caption>
  <Caption y={480}>按新流程显式重启也保留旧产物和回执，外部PR创建超时先查实际记录</Caption>
 </>;
}

function WonderHuman() {
 return <>
  <Heading title="问事实、批准继续、换人接管，三种动作不能互相替代" sub="人工门禁绑定本次步骤尝试和对应产物；产物变化，旧批准失效"/>
  <DiagramZone x={40} y={115} w={220} h={275} title="步骤内问答" hue="blue">
   <Card x={60} y={155} w={180} h={65} title="开发还是测试环境？" sub="取得事实输入" hue="blue"/>
   <Caption x={150} y={300}>负责人和原执行不变</Caption><Caption x={150} y={355}>回答不代表允许发布</Caption>
  </DiagramZone>
  <DiagramZone x={290} y={115} w={220} h={275} title="人工审批" hue="yellow">
   <Card x={310} y={155} w={180} h={65} title="是否按此产物继续？" sub="特定人对特定尝试决定" hue="yellow"/>
   <Caption x={400} y={300}>发布置于门禁之后</Caption><Caption x={400} y={355}>实际权限在发布系统落实</Caption>
  </DiagramZone>
  <DiagramZone x={540} y={115} w={220} h={275} title="真人接管" hue="peach">
   <Card x={560} y={155} w={180} h={65} title="换人接手未完成事项" sub="例如测试过但部署失败" hue="peach"/>
   <Caption x={650} y={300}>保留测试结论与失败阶段</Caption><Caption x={650} y={355}>不重猜前序版本和状态</Caption>
  </DiagramZone>
  <Caption y={465}>工作项“已发布”不是业务签收；节点服务升级通过也不能代替公网与关键业务链路验收</Caption>
 </>;
}

function FdeSdd() {
 return <>
  <Heading title="FDE扩展：一个脱敏IPO项目，用规格驱动把生成约束成可交付" sub="通过需求、设计与任务三层规格锚定业务规则与交付边界"/>
  <StepBadge x={135} y={105} num={1}/><StepBadge x={400} y={105} num={2}/><StepBadge x={665} y={105} num={3}/>
  <Card x={55} y={140} w={160} h={80} title="Requirement需求" sub="做什么 / 为谁 / 怎样算对" hue="blue"/>
  <Card x={320} y={140} w={160} h={80} title="Design设计" sub="架构 / 数据 / API / 决策" hue="sage"/>
  <Card x={585} y={140} w={160} h={80} title="Task任务" sub="影响文件 / 顺序 / 每步验证" hue="yellow"/>
  <Arrow points={[[215,180],[320,180]]} label="G1需求门"/><Arrow points={[[480,180],[585,180]]} label="G2设计门"/>
  <Card x={320} y={345} w={425} h={70} title="G3任务可执行 → 实现、验证、变更回灌" sub="带阻断项不编码；上游歧义回提，不在下游私自圆场" hue="lavender"/>
  <Arrow points={[[665,220],[665,345]]}/>
  <Tiny x={150} y={365} w={200} label="复杂AND/OR由领域专家背书"/>
  <Caption y={475}>参数须绑定需求条件组与明确依据；性能、并发、RPO/RTO未签认就留白，不能臆造</Caption>
 </>;
}

function FdeTrace() {
 return <>
  <Heading title="一个二元评分决议，先改源头再联动衍生物" sub="项目一次决议在详设中约25处引用，按全库清单与diff核对，不能靠“顺手改掉”"/>
  <Card x={45} y={125} w={160} h={75} title="全库定位影响清单" sub="原材料与权威要素表为锚点" hue="yellow"/>
  <Card x={320} y={125} w={160} h={75} title="SRS与故事先升版" sub="120条故事按脚本清点编号" hue="blue"/>
  <Card x={595} y={125} w={160} h={75} title="设计DDL接口前端测试" sub="衍生物明确自己的基线引用" hue="sage"/>
  <Arrow points={[[205,162],[320,162]]}/><Arrow points={[[480,162],[595,162]]}/>
  <DiagramZone x={45} y={320} w={710} h={110} title="变更边界与实现护栏" hue="paper">
   <Tiny x={165} y={380} w={190} label="Plan前置人工审范围"/><Tiny x={400} y={380} w={190} label="只读会话独立复核"/><Tiny x={635} y={380} w={190} label="模板壳 + 每任务验证"/>
  </DiagramZone>
  <Caption y={475}>规范与真实源码核对；需求→设计→任务→测试双向编号，越界或条件不齐就停止</Caption>
 </>;
}

function FdeEvidence() {
 return <>
  <Heading title="项目复盘的完成水位，不等于所有验收和签认已经结束" sub="作者报告：两人项目、实现率88.3%达到联调门槛，整体完成度97.4%为其全链口径"/>
  <Tiny x={165} y={120} w={190} label="SRS：V1.0→V1.5五轮升版"/><Tiny x={400} y={120} w={190} label="PRD评审：7阻断+16重要"/><Tiny x={635} y={120} w={190} label="静态拦截：13接口缺陷"/>
  <DiagramZone x={45} y={235} w={710} h={120} title="诚实区分验证层级：通过附证据，缺口说问题，未覆盖说原因" hue="sage">
   <Card x={65} y={270} w={200} h={55} title="静态 / 结构核验" sub="不是运行测试" hue="blue"/>
   <Card x={300} y={270} w={200} h={55} title="单元与接口回归" sub="不能代替全路由实操" hue="yellow"/>
   <Card x={535} y={270} w={200} h={55} title="跨角色跨状态验证" sub="真实SSO与性能参数仍另验" hue="peach"/>
  </DiagramZone>
  <Caption y={415}>遗留：正式评审签署、性能参数签认、两代产物基线关系确认</Caption>
  <Caption y={450}>重规格适合规则密集与强追溯项目，一次性脚本、探索Demo或极小变更不宜照搬</Caption>
  <text x="400" y="485" textAnchor="middle" fontSize="11.5" fill="#776981">单项目数字与作者复盘口径，不作为普遍交付效率或合规验收承诺</text>
 </>;
}

export const pages:IllustrationPages={
 'llm-ch25-guide':[
  {label:'五项专用智能体机制证据追问与开发者调研可点击导读',render:(_p,s)=><Guide part={0} select={s}/>},
  {label:'组织协作与规格驱动交付可点击导读',render:(_p,s)=><Guide part={1} select={s}/>},
 ],
 'llm-ch25-survey':[
  {label:'1906份沙龙调研的开发生产化与架构形态比例及样本边界',render:()=> <SurveyStage/>},
  {label:'调研信息工具路由评估诉求比例与相关性非因果边界',render:()=> <SurveyGaps/>},
 ],
 'llm-ch25-abaci':[
  {label:'ABACI语义骨架关键约束自由参数和定向运行反馈机制',render:p=> <AbaciMechanism paused={p}/>},
  {label:'ABACI100个ANCK真实PR同节点一小时对照覆盖到达率条件',render:()=> <AbaciEvidence/>},
 ],
 'llm-ch25-kitta':[
  {label:'Kitta项目专家资产分类规范依赖语义质量审查及人工边界',render:()=> <KittaFlow/>},
  {label:'Kitta总体门禁和已合入PR意见采纳准确率不同统计范围',render:()=> <KittaEvidence/>},
 ],
 'llm-ch25-patch':[
  {label:'PatchPilot双层可行性漏斗状态依赖与Git精确事实',render:()=> <PatchState/>},
  {label:'PatchPilot残留漂移语义校验检测PR回检与持久交付状态',render:()=> <PatchDelivery/>},
 ],
 'llm-ch25-aiops':[
  {label:'STAROps能力地图环境注入信号证据答案独立复核和人工准入',render:()=> <AiopsBuild/>},
  {label:'STAROps标准答案七字段五项质量检查及838和1400范围口径',render:()=> <AiopsQuality/>},
 ],
 'llm-ch25-support':[
  {label:'八领域统一客服托管Agent后端权限会话AGUI与NAS方法工具分层',render:()=> <SupportArchitecture/>},
  {label:'客服时间身份Ready证据纠错指定答复知识候选仓库发布复测边界',render:()=> <SupportKnowledge/>},
 ],
 'llm-ch25-soc':[
  {label:'SOC攻击者受害者结构化共享判定供报告时间线处置统一读取',render:()=> <SocFacts/>},
  {label:'SOC统一12验收条件结果Owner并行协作与阶段周期吞吐统计',render:()=> <SocOwner/>},
 ],
 'llm-ch25-db':[
  {label:'PolarDBX现场假设JDI线程断点HeapDump实际时序验证闭环',render:p=> <DbDebug paused={p}/>},
  {label:'PolarDBX稳定复现前后对照回归研发评审与半年样本范围',render:()=> <DbEvidence/>},
 ],
 'llm-ch25-cloud':[
  {label:'云通信九工序正式交付物与标签修饰符身份运行校验契约链',render:()=> <CloudContract/>},
  {label:'云通信四视角独立审查技术负责人收口风险能力门控及审计回灌',render:()=> <CloudReview/>},
 ],
 'llm-ch25-team':[
  {label:'AgentTeam研究参考锚定独立候选代码测试内环与Judge语义外环',render:p=> <TeamLoops paused={p}/>},
  {label:'AgentTeam两单真实交付19新题内部盲测与离线在线调优边界',render:()=> <TeamEvidence/>},
 ],
 'llm-ch25-wonder':[
  {label:'AutoWonder工作项多次dispatch版本快照交付提交阻塞编号复审核销',render:()=> <WonderHandoff/>},
  {label:'AutoWonder步骤问答特定产物批准真人接管与实际发布权限分界',render:()=> <WonderHuman/>},
 ],
 'llm-ch25-fde':[
  {label:'FDE规格驱动三阶段三产物三闸门与业务权威锚点',render:()=> <FdeSdd/>},
  {label:'FDE单一基线25处变更回灌双向编号Plan写审分离与模板壳',render:()=> <FdeTrace/>},
  {label:'FDE实现率完成水位项目条件与分层验证正式签认遗留边界',render:()=> <FdeEvidence/>},
 ],
};
