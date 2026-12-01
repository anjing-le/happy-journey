import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,DiagramZone,StepBadge,VerdictBadge,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,type IllustrationPages,type SelectLesson} from '../shared';
const base='https://aliyun.github.io/ai-agent-handbook/';
const source=base+'cases/chapter-25/';
const survey=base+'survey.html';
const fde=base+'cases/fde/ai-coding-lifecycle.html';
const caseUrl=(name:string)=>source+name+'.html';
export const sourceUrls=[base+'cases/',source,survey,base+'cases/fde/',fde,...['abaci','kitta','patchpilot','aiops-agent-evaluation','customer-support','agentic-soc-organization','polardb-x','cloud-communications','engineering-team','autowonder'].map(caseUrl)];
const st=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
  {id:'ch25-guide',title:'本章导读',scene:'llm-ch25-guide',isOverview:true,sourceUrl:source,steps:[
    st('代码更快产出，质量保障怎样跟上？','组织交付边界','不同工具解决不同瓶颈，交付必须有具体证据。',[['测试与评审','抵达变更、项目语义和补丁依赖各自核验'],['诊断与评测','用现场证据检验结论，也检验标准答案'],['共同底线','产物可复现、失败可追踪、风险可交人']],'先找拖慢交付的环节，再决定增加哪一种 Agent 能力。'),
    st('多个角色都结束了，客户的问题真的解决了吗？','调研投入落差','统一结果标准、版本交接和责任，才能收束交付。',[['协作','安全、数据库与云通信各有验收边界'],['接力','同一工作项连接开发、评审、测试和真人'],['规格','复杂业务先钉住事实口径，再让生成加速']],'把验收前置，并指定从目标到结果始终负责的人。'),
  ]},
  {id:'ch25-survey',title:'25.0 调研背景',scene:'llm-ch25-survey',sourceUrl:survey,steps:[
    st('开发投入增加，生产化为什么没有同步追上？','集中工程缺口','1,906 份沙龙问卷呈现开发与生产之间的落差。',[['投入','已开发或开发中合计 46%，部署生产 18%'],['形态','单 Agent 40%、多 Agent 42%、人在回路 15%'],['选择','自主性取决于容错与任务，混合形态长期共存']],'用可迁移的状态、工具与验收抽象组织系统，避免绑死单一框架。'),
    st('窗口扩大了，检索、遗忘和工具选择仍是难点','定向测试现场','高频诉求集中在信息组织、统一入口与评估。',[['信息','检索不准 54%，遗忘更新缺失 48%'],['行动','工具难选 52%，幻觉调用 50%'],['治理','路由降级需求 63%，轨迹自动评估仅 6%']],'先建立可回归的评测和成本归因，再扩大自主执行范围。'),
  ]},
  {id:'ch25-abaci',title:'25.1 定向测试',scene:'llm-ch25-abaci',sourceUrl:caseUrl('abaci'),steps:[
    st('测试跑满一小时，目标分支却一次没走到','固定语义骨架','定向测试先保证变更可达，再扩大附近探索。',[['目标','一行网络状态判断变更，反向寻找必要路径'],['前提','先建状态对象，再触发删除，标识必须匹配'],['反馈','覆盖新区域不代表接近本次变更']],'合入门禁同时报告目标是否真实执行，不只报告测试是否跑过。'),
    {...st('模型守住语义，运行反馈探索剩余自由度','对照到达指标','固定正确骨架，方向反馈把预算投向更接近目标的用例。',[['模型','识别少数关键约束，避免生成全部精细参数'],['执行','隔离环境反复运行，优先深挖靠近目标的候选'],['模式库','历史缺陷经专家抽查后提供触发线索']],'用例变异不要破坏已确认的语义前提，疑点必须附复现材料。'),animated:true},
    st('相同节点与预算，比较的是目标到达能力','领域评审资产','100 个真实 PR 的目标函数到达率为 54.1% 对 4.5%。',[['样本','ANCK 两版本各 50 个，按子系统分布采样'],['预算','ABACI 分析构建 30 分钟、运行 30 分钟'],['对照','Syzkaller 获得同节点完整 1 小时运行']],'目标到达、变更行覆盖与缺陷发现分别统计，不能互相替代。'),
  ]},
  {id:'ch25-kitta',title:'25.2 领域评审',scene:'llm-ch25-kitta',sourceUrl:caseUrl('kitta'),steps:[
    st('看懂语法，不代表看懂项目的真实惯例','分流回合补丁','Kitta 将项目历史变成评判标准和验证样本。',[['来源','真实评审与缺陷记录，关联、去噪、隔离复现'],['两类资产','标准回答怎么判，样本验证判得对不对'],['双轮','流程决定看哪里，子系统知识决定怎样判断']],'缺陷模式入库先复现，再用于指导后续审查。'),
    st('回合补丁先核上游，纯自研不强跑依赖链','校准评审意见','分类决定检查范围，语义与完整性分别取证。',[['完整性','找 Fixes，查 PR 是否带入、下游是否已有'],['一致性','文件块、上下文符号和整体功能三层对比'],['风险','严重问题拦截，其余分级呈现，争议交维护者']],'无文本冲突仍要核对整体意图，遗漏修复会重新引入已知问题。'),
    st('开发者说不错，不如看他究竟改了什么','补丁迁移分流','线上代码行为与离线样本共同校准审查质量。',[['总体','审查 7 万+，门禁准确率 97%，合入率 62%'],['回合回溯','意见采纳 70.4%，准确率 99.8%'],['自研回溯','意见采纳 41.8%，准确率 73.6%']],'采纳、准确和合入率保持独立分母，按真实代码动作校准意见。'),
  ]},
  {id:'ch25-patch',title:'25.3 补丁交付',scene:'llm-ch25-patch',sourceUrl:caseUrl('patchpilot'),steps:[
    st('同一份上游补丁，下游失败不只因为 Git 冲突','依赖状态取证','先快筛可行性，再把模糊问题交给模型精判。',[['规则','检查冲突规模、缺失符号、危险变更'],['模型','只处理规则难区分的模糊区间'],['出口','架构差异、高风险与不确定任务交工程师']],'在自动修改前定义升级条件，把昂贵推理留给真正复杂任务。'),
    st('符号都存在，函数语义也可能已经变了','持续交付回检','依赖分析比较代码状态，而不是盲目补缺失名字。',[['状态','函数实现、结构体字段和签名演化一起检查'],['事实','Git 精确枚举提交 SHA，避免编造前置补丁'],['失败记忆','记录方案、失败原因与改动范围，下一轮换路径']],'保留失败尝试与作用范围，重试不再重复已验证无效的方案。'),
    st('命令返回成功，交付仍可能卡在后续 PR','评测答案取证','持久任务贯穿质量检查、检测轮次与最终回检。',[['检查','残留标记、代码漂移与语义偏差分别核验'],['回检','关联任务、PR、审查结论、日志与产物'],['恢复','去重、超时与调度基于外置任务状态']],'以完成交付衡量结果，同时跟踪人工升级、返工与单位成本。'),
  ]},
  {id:'ch25-aiops',title:'25.4 运维评测',scene:'llm-ch25-aiops',sourceUrl:caseUrl('aiops-agent-evaluation'),steps:[
    st('注入命令成功，不代表故障真的发生','七字段答案','标准答案先通过现场信号证明自己有效。',[['准备','干净基线、真实流量与完整观测先就位'],['验证','核告警源、变更、指标、调用链、影响与噪音'],['分工','人定目标终审，Agent 建题与取证，程序核字段数字']],'同窗混入其他故障导致归因不清，这条评测数据直接作废。'),
    st('“错误率约 25%”看着合理，重跑却全是零','质量持续检查','每个数字带查询、实体和时间窗，才能独立重算。',[['七字段','实体、类型、因果链、鉴别点、锚点、数字、评分'],['独立复核','重新取证，不继承构建答案的结论'],['评分','根因与传播链分别判，允许部分正确']],'返回条数有上限时不能当总量，不同时长窗口也不能直接相除。'),
    st('题库也会过期，高分可能只是题目太容易','统一诊断入口','按质量、覆盖、区分度、规模和新鲜度检查短板。',[['规模','9 月有 838 条有效根因数据、100+ 故障类'],['范围','1,400+ 总条目含在建，另有 500+ 取数条目'],['演进','原样重跑保新鲜，强弱分差缩小时补高难度']],'环境与观测配置更新后抽样重跑，失效题先下架再评 Agent。'),
  ]},
  {id:'ch25-support',title:'25.5 客服答疑',scene:'llm-ch25-support',sourceUrl:caseUrl('customer-support'),steps:[
    st('同一个入口，如何选中八领域的正确查法？','会话事件边界','领域方法选路径，共享工具取证，平台托管运行。',[['路由','资源、地域、时间窗与领域信号选 Skill / Runbook'],['存储','NAS 留 SOP、源码与 CLI，行为规则按包发布'],['接入','钉钉、Web 和 OpenAPI 共用一个 QwenPaw Agent']],'生产诊断默认只读；流程补齐分页、授权范围、查询预算与停止条件。'),
    st('刷新页面与主动停止，为什么必须走两条路？','答案纠错发布','后端保存 run 与消息快照，浏览器负责事件展示。',[['标识','会话、运行、消息各有 ID，续问不复用 run'],['断流','没有终态保留错误或待核对，不能推断成功'],['停止','主动停止带会话与 run；页面断连不自动终止后台']],'TOOL_CALL_END 只是参数描述结束，要看实际结果再判断查询。'),
    st('答复改对了，怎样避免把旧错误一并存成知识？','安全共享事实','复盘绑定具体答复，剔除撤回解释，再发布可验证查法。',[['纠错','中间服务账号不是发起者，日志时间不是接收时间'],['候选','成功查询可复用，客户数据参数化，未知仍保留'],['交付','知识候选与跨仓 PR 分别授权，合并后发布再复测']],'相似工单检查新 Runbook 是否实际命中，再比较查询路径与回答质量。'),
  ]},
  {id:'ch25-soc',title:'25.6 安全结果负责',scene:'llm-ch25-soc',sourceUrl:caseUrl('agentic-soc-organization'),steps:[
    st('A 攻击 B，却在三个模块被写成不同角色','独立回归检查','统一角色字段，让报告、时间线与处置建议复用同一事实。',[['错误根因','三个模块各自判断，改报告仍可能留下旧角色'],['修复','统一生成攻击者、受害者与判定字段'],['验收','原场景角色正确，还要检查三个消费者一致']],'修复要触及共享判定机制，并留下同一缺陷的持续回归样本。'),
    st('原来的错例过了，新版本也可能伤到其他场景','贯穿结果责任','候选修改经过同基线比较、独立测试和灰度。',[['SOCBench','211 个真实任务、16 类事件、9 维、5 阶段'],['长任务','同时看调查质量、查询量与耗时'],['单例','Latest 86 分、43 次查询、28 分钟']],'统一版本化题集、执行配置与评分规范，避免换题换判据掩盖退化。'),
    st('岗位分别提速，不如让验收与负责人贯穿全程','数据库真实复现','结果标准前置后，专业工作可以并行而不丢责任。',[['起点','先约定客户结果与 12 条验收条件'],['自主范围','目标、质量、权限与停止四类边界'],['阶段统计','平均周期 50.9→13.8 天，吞吐 63.9%→98.9%']],'高风险、歧义与不可逆动作由专家主导，其余按共同标准并行。'),
  ]},
  {id:'ch25-db',title:'25.7 数据库修复',scene:'llm-ch25-db',sourceUrl:caseUrl('polardb-x'),steps:[
    st('五年低概率锁泄漏，静态报告为什么被推翻？','控制真实时序','PolarDB-X 把调试与内存查询交给 Agent 验证假设。',[['现场','日志、版本、拓扑与源码由统一 CLI 按需查询'],['偏差','连接关闭状态与多处释放路径不能靠静态想象'],['工具','后台 JDB 会话、指定线程断点与 Heap Dump 查询']],'让提出假设的 Agent 能实际执行和检查内存，减少人工接力验证。'),
    {...st('在语句执行前 KILL，才能构造遗漏的关键条件','前后对照门禁','指定线程断点把偶然交错转成可重复的操作顺序。',[['关键时点','连接进入语句执行状态之前发起 KILL'],['观察','逐线程恢复，核对锁记录、引用与后续 DDL 阻塞'],['环境','历史版本或并发时序用完整 K8s 复现环境']],'触发条件、操作步骤和实际现象一致后，再进入修改阶段。'),animated:true},
    st('先看修复前能失败，再看修复后能通过','正式产物交接','稳定复现用例是代码进入评审的必要门禁。',[['测试','特殊 Hint 控制关键延迟，固定复现原始问题'],['交付','代码、用例、前后对照与完整回归一起提交'],['半年结果','上万报警识别 200+ 缺陷，70%+ 稳定复现修复入审']],'研发先审复现证据再审代码，新功能方案仍由研发主导关键决策。'),
  ]},
  {id:'ch25-cloud',title:'25.8 云通信契约',scene:'llm-ch25-cloud',sourceUrl:caseUrl('cloud-communications'),steps:[
    st('上游说完成，下游却找不到自己需要的信息','独立四视角','九工序通过正式产物推进，口头声明不能越过校验。',[['契约','spec、plan、tasks、代码和报告明确每棒输入输出'],['校验','标签格式、修饰符、发送者身份三重核对'],['案例返工','一处修改超出 tasks 范围，在自检环节被打回']],'下游所需内容写进上游交付契约，缺产物就停在当前工序。'),
    st('自查天然偏向通过，用独立视角拆掉盲区','门控审计回流','四个会话与工作区只加载依据，负责人再按检查点收口。',[['四视角','产品完成度、研发健壮性、测试功能、安全合规'],['收口','技术负责人逐项核验，失败回到编码'],['权限','数字分身借人的权限，受既有审批与平台约束']],'共享 diff 与规格，不共享作者的自证结论；发布仍经过人工放行。'),
    st('连续失败不能靠重试，把风险门禁收回来','研发小队双环','需求风险 R 不高于能力 L 才进入自动交付。',[['能力依据','应用规则、宪法、架构、经验与规范物料'],['审计','数据、产物、过程三层扫描后做归因'],['修订','分别进入物料、工具链与知识台账，验证后生效']],'先跑稳简单需求，连续不达标就降低能力等级并修补具体短板。'),
  ]},
  {id:'ch25-team',title:'25.9 研发小队',scene:'llm-ch25-team',sourceUrl:caseUrl('engineering-team'),steps:[
    st('编码从两天降到零点二天，总工期只少一点','独立判断方案','AgentTeam 针对端到端等待，而不只增加代码产出。',[['估算','20 天任务中编码占 2 天，十倍提速后仍需 18.2 天'],['参考','Research 建证据，Explore 找同构实现和约束'],['组织','15 角色是按需能力池，不是固定跑满的流水线']],'先给任务建立共同状态与验收标准，再按瓶颈调度专业角色。'),
    {...st('测试失败修实现，方案错误则带证据回研究','执行经验调优','内环续接同一代码会话，外环由独立 Judge 验方向。',[['内环','每方案独立分支与会话，测试失败继续修'],['外环','查语义、架构和安全，方案错回 Research / Explore'],['停止','连续不收敛触发 Human Gate']],'作者与验证者分开，保留失败记忆；绿灯测试不能代替需求语义验收。'),animated:true},
    st('真实交付与离线盲测，各自回答不同问题','版本工作项','执行闭环产出代码，数据飞轮改进下一次交付。',[['真实任务','轨迹清洗修复、新增管线算子两项完成上线'],['盲测','19 道新题：10 等价、5 接近、4 部分完成'],['调优','历史 Commit 留出验证，在线经验经边界与效果检查']],'长期追踪独立验收、人工 Review、单位成本和上线缺陷，不只统计流程跑通。'),
  ]},
  {id:'ch25-wonder',title:'25.10 工作项接力',scene:'llm-ch25-wonder',sourceUrl:caseUrl('autowonder'),steps:[
    st('一次 dispatch 成功，为什么工作项还没有完成？','阻塞问题核销','工作项承接交付，dispatch 只描述某一步执行。',[['上下文','正文、评论、前序摘要与筛选产物组成任务包'],['快照','流程、步骤、角色版本入队固定，普通恢复沿用'],['重启','显式换新流程仍保留旧产物和外部操作回执']],'创建 PR 超时先查询代码平台，不因换轮就重新创建外部对象。'),
    st('返工后不能只看新增提交，原来的阻塞也要核销','人工状态区别','按完整基线到交付提交审查，用稳定编号跟踪旧问题。',[['交付版本','开发报告实际分支、起止提交、MR 与测试'],['复审','同分支返工，原编号逐条核销，再查直接回归'],['测试','核对本轮范围、验收提交和验证环境']],'每一份评审和测试结论都绑定精确提交，防止拿旧绿灯放行新代码。'),
    st('回答事实、批准产物、交回真人是三种动作','规格业务锚点','审批绑定尝试与产物，接管才会改变负责角色。',[['问答','补环境等事实，不自动给予继续授权'],['批准','产物变了旧批准失效，发布排在门禁之后'],['接管','测试通过但部署失败时保留测试结论交回真人']],'应用模板的组织写权限必须检查，角色名字本身没有最小权限保证。'),
  ]},
  {id:'ch25-fde',title:'扩展 FDE 交付',scene:'llm-ch25-fde',sourceUrl:fde,steps:[
    st('一个 AND/OR 之差，会让上市资格判定完全相反','三道规格闸门','复杂业务先用结构化锚点锁定含义，再让 AI 产出。',[['项目','IPO 板块符合性对标，四板块与多层条件组'],['事实源','56 财务、27 上行要素收敛为 43 内置指标'],['约束','权威要素表保留条件与出处，未签认参数留白']],'业务逻辑由领域专家背书，下游发现歧义回提基线，不能自行圆场。'),
    st('需求、设计、任务，每一层都定义过关条件','全链变更追溯','三产物三闸门让生成变成可追溯、可验收的工作。',[['需求','EARS 故事与验收，120 条脚本清点校准'],['设计','真实源码校验规范，独立只读复核业务规则'],['任务','关联需求、设计、文件与验证，未验证不勾完成']],'重规格优先用于复杂可追溯项目，一次性脚本和探索 Demo 直接保持轻量。'),
    st('二元评分改一次，详设却有约 25 处需要联动','验证交付水位','全库定位后先源头升版，再改衍生物并用 diff 核范围。',[['变更链','SRS 与故事先改，再详设、DDL、API、界面和测试'],['编码护栏','Plan 前置审范围，模板壳固定依赖与目录'],['真实教训','误删核心页签后，禁止无计划的大范围修改']],'保留旧版与差异，检查所有依赖落点，避免实现和需求静默分叉。'),
    st('实现率高，仍要把测试与遗留签署逐层列清','回到章节导读','交付度量既看产出，也看提前拦住了什么问题。',[['前置拦截','评审 7 阻断、16 重要，联调前发现 13 接口缺陷'],['阶段水位','代码实现 88.3%，整体完成 97.4%'],['遗留','评审签署、性能参数签认、两代基线关系仍待处理']],'静态、单元接口、浏览器与真实联调分别留证；未跑的层级保持未覆盖。'),
  ]},
];
function Guide({part,select}:{part:number;select?:SelectLesson}) {
  const entries=part===0?[
    ['ch25-abaci','测试跑了，变更代码真的走到吗？','ABACI · 目标路径'],
    ['ch25-kitta','看懂代码，为什么仍看不懂项目？','Kitta · 领域审查'],
    ['ch25-patch','Git 无冲突，就能交付上游补丁？','PatchPilot · 状态依赖'],
    ['ch25-aiops','答案里的 25% 错误率是真的吗？','STAROps · 标准答案取证'],
    ['ch25-support','“查到了”之后，为何还要追入口？','客服 · 证据纠正与发布'],
    ['ch25-survey','投入上去了，为什么生产化仍少？','1,906 份开发者问卷'],
  ]:[
    ['ch25-soc','A 攻击 B，三个模块为何各说各话？','SOC · 共享判定与结果责任'],
    ['ch25-db','五年锁泄漏，怎样逼出真实时序？','PolarDB-X · 可控制的复现'],
    ['ch25-cloud','上下游需要不同，怎样交接不丢事？','云通信 · 产物契约'],
    ['ch25-team','测试绿了，谁负责把错误方案打回？','AgentTeam · 内外双回环'],
    ['ch25-wonder','返工改了版，评审跟的是哪一份？','AutoWonder · 工作项接力'],
    ['ch25-fde','一个 OR，怎样不被误写成 AND？','FDE · 规格与业务锚点'],
  ];
  return <>
    <Heading title={part===0?'提交越多，验证能力越要指向具体的改动':'交接不是转发聊天，而是把可核对的结果交给下一棒'} sub={part===0?'从定向测试、领域评审到诊断与评测，分别拆开五个真实现场':'专业角色可以并行，版本、标准、风险与最终责任必须连续'}/>
    <ArtifactWindow x={48} y={110} w={704} h={76} title={part===0?'质量的三个不同问题':'交付的三个不同问题'} hue="yellow">
      <SlotTape x={70} y={150} cellH={25} cells={part===0?[{text:'执行到哪里',w:220,hue:'blue'},{text:'判断凭什么',w:220,hue:'yellow'},{text:'结果怎么复查',w:216,hue:'sage'}]:[{text:'做的是哪一版',w:220,hue:'blue'},{text:'哪些问题没解决',w:220,hue:'peach'},{text:'谁决定最终放行',w:216,hue:'sage'}]}/>
    </ArtifactWindow>
    {entries.map(([id,title,sub],i)=><Card key={id} x={48+(i%2)*372} y={222+Math.floor(i/2)*85} w={332} h={60} title={title} sub={sub} hue={i%2?'sage':'blue'} onClick={()=>select?.(id)}/>)}
    <Caption y={478}>沿具体约束读机制：测试、代码审查、任务结束与实际交付分别验收</Caption>
  </>;
}
function SurveyStage() {
  return <>
    <Heading title="投入与生产之间，还有工程配套的距离" sub="北京、深圳、广州、上海、杭州等线下沙龙，技术与产品角色为主"/>
    <ArtifactWindow x={48} y={117} w={332} h={312} title="1,906 份有效问卷" hue="blue">
      <BudgetBar x={70} y={186} w={286} title="已开发或开发中" capLabel="46%" segments={[{label:'46%',ratio:46,hue:'blue'}]}/>
      <BudgetBar x={70} y={284} w={286} title="已部署生产" capLabel="18%" segments={[{label:'18%',ratio:18,hue:'sage'}]}/>
      <text x={214} y={390} textAnchor="middle" fontSize={13}>两项调查口径，不当作连续漏斗</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={117} w={332} h={312} title="主要形态 · 选择并存" hue="lavender">
      <SlotTape x={442} y={176} cells={[{text:'单 Agent',w:160,hue:'blue'},{text:'40%',w:126}]}/>
      <SlotTape x={442} y={256} cells={[{text:'多 Agent',w:160,hue:'lavender'},{text:'42%',w:126}]}/>
      <SlotTape x={442} y={336} cells={[{text:'人在回路',w:160,hue:'yellow'},{text:'15%',w:126}]}/>
    </ArtifactWindow>
    <Caption y={476}>形态由任务确定性与容错空间选择，不排成新旧替代链</Caption>
  </>;
}
function SurveyGaps() {
  return <>
    <Heading title="难点已经从“有没有模型”，移到组织与治理" sub="信息要能更新，行动要能选择，任务要能回归评价"/>
    <ArtifactWindow x={48} y={119} w={704} h={104} title="信息与行动的失败入口" hue="peach">
      <SlotTape x={70} y={172} cells={[{text:'检索不准 54%',w:220,hue:'blue'},{text:'遗忘更新缺失 48%',w:220,hue:'yellow'},{text:'工具难选 52%',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={280} w={332} h={174} title="统一流量入口" hue="blue">
      <BudgetBar x={70} y={347} w={286} title="路由与自动降级诉求" capLabel="63%" segments={[{label:'63%',ratio:63,hue:'blue'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={280} w={332} h={174} title="评估仍以人为主" hue="yellow">
      <SlotTape x={442} y={339} cells={[{text:'人工抽查 55%',w:143,hue:'yellow'},{text:'轨迹自动 6%',w:143,hue:'sage'}]}/>
      <text x={586} y={422} textAnchor="middle" fontSize={13}>另有 28% 尚无系统评估</text>
    </ArtifactWindow>
    <Arrow points={[[400,227],[400,264]]}/>
  </>;
}
function AbaciTarget() {
  return <>
    <Heading title="网络子系统一行改动，先建对象才能进入删除路径" sub="状态对象标识对不上，测试会在到达目标之前提前返回"/>
    <ArtifactWindow x={48} y={116} w={704} h={121} title="目标相关系统调用序列" hue="blue">
      <SlotTape x={70} y={172} cells={[{text:'建立状态对象',w:220,hue:'blue'},{text:'删除请求携带标识',w:220,hue:'yellow'},{text:'变更的状态判断',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={296} w={332} h={162} title="首轮执行" hue="peach">
      <text x={70} y={354} fontSize={14}>建立完成 → 删除标识不匹配</text>
      <VerdictBadge x={70} y={398} ok={false} text="提前返回，未抵达目标"/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={296} w={332} h={162} title="错误的优化方向" hue="yellow">
      <text x={442} y={354} fontSize={14}>其他区域覆盖率继续增长</text>
      <text x={442} y={407} fontSize={14}>本次变更仍没有执行证据</text>
    </ArtifactWindow>
    <Arrow points={[[400,241],[400,276]]}/>
  </>;
}
function AbaciLoop({paused}:{paused:boolean}) {
  return <>
    <MetricStrip x={40} items={[{label:'输入',value:'单次代码变更',tone:'neutral'},{label:'稳定部分',value:'序列与关键约束',tone:'sage'},{label:'变化部分',value:'自由参数',tone:'yellow'}]}/>
    <IsoCubeBlock x={0} y={0} originX={170} originY={235} dx={2.4} dy={2.2} unit={25} title="分析" glyph="model" spec="反向定位可达路径" tone="lavender"/>
    <IsoCubeBlock x={0} y={0} originX={630} originY={235} dx={2.4} dy={2.2} unit={25} title="执行" glyph="server" spec="隔离环境探索参数" tone="sage"/>
    <ArtifactWindow x={235} y={325} w={330} h={109} title="方向性反馈" hue="yellow">
      <text x={400} y={378} textAnchor="middle" fontSize={14}>靠近目标 → 优先深挖</text>
      <text x={400} y={413} textAnchor="middle" fontSize={14}>长期停滞 → 降级或淘汰</text>
    </ArtifactWindow>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused={paused} points={[[363.94526245199313,96.05473754800684,0],[556.7802523613282,-96.78025236132817,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused={paused} points={[[657.7306695894642,-69.73066958946418,0],[673.7306695894642,-53.730669589464185,0],[598.6751345948128,21.324865405187154,0],[613.6751345948128,36.324865405187154,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused={paused} points={[[512.6773132595621,241.32268674043794,0],[475.14954576223636,278.85045423776364,0],[393.14954576223636,196.85045423776364,0]]}/>
    <Caption y={454}>历史缺陷经归纳与专家抽查，再提供线索；最终保留复现材料</Caption>
    <StageLegend x={48} y={474} items={[{label:"用例与方向反馈",color:"#f3d478"}]}/>
  </>;
}
function AbaciCompare() {
  return <>
    <Heading title="100 个真实 PR：同节点、同一小时预算" sub="ANCK devel-5.10 与 devel-6.6 各 50 个，按子系统分布采样"/>
    <ArtifactWindow x={48} y={116} w={704} h={107} title="资源分配口径" hue="blue">
      <SlotTape x={70} y={169} cells={[{text:'ABACI：分析构建 30 分',w:328,hue:'lavender'},{text:'定向运行 30 分',w:328,hue:'sage'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={276} w={332} h={178} title="目标函数到达率" hue="sage">
      <BudgetBar x={70} y={343} w={286} title="ABACI" capLabel="54.1%" segments={[{label:'54.1%',ratio:54.1,hue:'sage'}]}/>
      <text x={214} y={425} textAnchor="middle" fontSize={13}>变更行覆盖率 48.4%</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={276} w={332} h={178} title="完整 1 小时运行对照" hue="yellow">
      <BudgetBar x={442} y={343} w={286} title="Syzkaller" capLabel="4.5%" segments={[{label:'',ratio:4.5,hue:'yellow'}]}/>
      <text x={586} y={425} textAnchor="middle" fontSize={13}>先区分到达目标与发现缺陷</text>
    </ArtifactWindow>
  </>;
}
function KittaAssets() {
  return <>
    <Heading title="项目真实历史，变成两类可验证的专家资产" sub="相同代码习惯在不同子系统可能意义不同，领域知识不能只靠通用建议"/>
    <ArtifactWindow x={48} y={114} w={704} h={101} title="历史采集管线" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'评审 / 缺陷 / Git',w:164,hue:'blue'},{text:'关联与去噪',w:164},{text:'语义解析',w:164,hue:'yellow'},{text:'隔离复现',w:164,hue:'sage'}]}/>
    </ArtifactWindow>
    <Arrow points={[[214,219],[214,280]]}/>
      <Arrow points={[[586,219],[586,280]]}/>
    <ArtifactWindow x={48} y={280} w={332} h={180} title="评判标准 · 怎样判" hue="lavender">
      <text x={70} y={344} fontSize={14}>评审原则 / 典型缺陷 / 项目惯例</text>
      <text x={70} y={407} fontSize={14}>按子系统形成不同审查视角</text></ArtifactWindow>
    <ArtifactWindow x={420} y={280} w={332} h={180} title="验证样本 · 判得对吗" hue="sage">
      <SlotTape x={442} y={337} cells={[{text:'问题样本',w:143,hue:'peach'},{text:'正常样本',w:143,hue:'sage'}]}/>
      <text x={586} y={426} textAnchor="middle" fontSize={14}>配套预期结论与可重跑环境</text></ArtifactWindow>
  </>;
}
function KittaFlow() {
  return <>
    <Heading title="先分类，再决定是否追上游 Fixes 与语义一致性" sub="纯自研跳过不适用的回合检查，减少无效开销与误报"/>
    <ArtifactWindow x={48} y={112} w={704} h={88} title="PR 来源识别" hue="blue">
      <SlotTape x={70} y={155} cellH={31} cells={[{text:'存在 commit … upstream 声明',w:370,hue:'blue'},{text:'回合补丁',w:286,hue:'yellow'}]}/></ArtifactWindow>
    <Arrow points={[[400,204],[400,253]]}/>
    <ArtifactWindow x={48} y={253} w={332} h={209} title="完整性 · 修复是否遗漏" hue="yellow">
      <SlotTape x={70} y={306} cellH={36} cells={[{text:'找上游 Fixes',w:143,hue:'yellow'},{text:'查 PR 与下游',w:143}]}/>
      <text x={70} y={393} fontSize={14}>遗漏 → 补充；已存在 → 不重复引入</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={253} w={332} h={209} title="一致性 · 行为是否保留" hue="lavender">
      <SlotTape x={442} y={306} cellH={36} cells={[{text:'文件块',w:94},{text:'上下文',w:96,hue:'blue'},{text:'整体语义',w:96,hue:'lavender'}]}/>
      <text x={442} y={393} fontSize={14}>逐行适配正确，也要核整体功能</text>
    </ArtifactWindow>
    <Caption y={476}>规范检查与代码质量覆盖两类 PR；严重风险门禁拦截，争议留给 Maintainer</Caption>
  </>;
}
function KittaMetrics() {
  return <>
    <Heading title="用后续代码改动校准意见，不把沉默当采纳" sub="离线样本反复评测，线上追踪意见之后的真实代码行为"/>
    <ArtifactWindow x={48} y={115} w={704} h={100} title="生产总体统计" hue="blue">
      <SlotTape x={70} y={166} cells={[{text:'审查 7 万+',w:220,hue:'blue'},{text:'门禁准确率 97%',w:220,hue:'sage'},{text:'合入率 62%',w:216,hue:'yellow'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={275} w={332} h={184} title="已合入 PR · 回合回溯" hue="sage">
      <SlotTape x={70} y={330} cells={[{text:'采纳 70.4%',w:143,hue:'sage'},{text:'准确 99.8%',w:143,hue:'blue'}]}/>
      <text x={214} y={422} textAnchor="middle" fontSize={13}>一致性检查意见的具体分母</text></ArtifactWindow>
    <ArtifactWindow x={420} y={275} w={332} h={184} title="已合入 PR · 自研回溯" hue="yellow">
      <SlotTape x={442} y={330} cells={[{text:'采纳 41.8%',w:143,hue:'yellow'},{text:'准确 73.6%',w:143,hue:'blue'}]}/>
      <text x={586} y={422} textAnchor="middle" fontSize={13}>审查意见不要和合入率混算</text></ArtifactWindow>
  </>;
}
function PatchTriage() {
  return <>
    <Heading title="补丁失败先分流，别把每个冲突都交给深度推理" sub="缺依赖、代码状态变化、危险变更可能需要不同处理与责任人"/>
    <ArtifactWindow x={48} y={114} w={704} h={103} title="启发式快筛" hue="blue">
      <SlotTape x={70} y={167} cells={[{text:'冲突规模',w:164,hue:'blue'},{text:'缺失符号',w:164},{text:'危险变更',w:164,hue:'peach'},{text:'补丁复杂度',w:164,hue:'yellow'}]}/></ArtifactWindow>
    <Arrow points={[[167,221],[167,281]]}/>
      <Arrow points={[[400,221],[400,281]]}/>
      <Arrow points={[[633,221],[633,281]]}/>
    <ArtifactWindow x={48} y={281} w={220} h={175} title="明确可处理" hue="sage">
      <text x={158} y={347} textAnchor="middle" fontSize={14}>进入确定流程</text>
      <text x={158} y={412} textAnchor="middle" fontSize={13}>少消耗无效推理</text></ArtifactWindow>
    <ArtifactWindow x={290} y={281} w={220} h={175} title="模糊区间" hue="yellow">
      <text x={400} y={347} textAnchor="middle" fontSize={14}>LLM 再精判</text>
      <text x={400} y={412} textAnchor="middle" fontSize={13}>先确认意图和可行性</text></ArtifactWindow>
    <ArtifactWindow x={532} y={281} w={220} h={175} title="高风险 / 不确定" hue="peach">
      <text x={642} y={347} textAnchor="middle" fontSize={14}>升级内核工程师</text>
      <text x={642} y={412} textAnchor="middle" fontSize={13}>保留架构与语义决策</text></ArtifactWindow>
  </>;
}
function PatchState() {
  return <>
    <Heading title="函数名没变，实现、字段和签名却可能都变了" sub="State-First 先比较所需代码状态，再用 Git 找到必要前置提交"/>
    <ArtifactWindow x={48} y={116} w={332} h={249} title="上游意图与前提" hue="blue">
      <SlotTape x={70} y={170} cells={[{text:'函数实现',w:143,hue:'blue'},{text:'版本状态',w:143}]}/>
      <SlotTape x={70} y={251} cells={[{text:'结构字段',w:143,hue:'yellow'},{text:'函数签名',w:143,hue:'yellow'}]}/>
      <text x={214} y={335} textAnchor="middle" fontSize={13}>推断必要状态，不无限补符号</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={116} w={332} h={249} title="下游实际代码" hue="lavender">
      <text x={442} y={179} fontSize={14}>Git 查询 → 精确 commit SHA</text>
      <SlotTape x={442} y={251} cells={[{text:'存在',w:94,hue:'sage'},{text:'缺失',w:96,hue:'peach'},{text:'已演化',w:96,hue:'yellow'}]}/>
      <text x={586} y={335} textAnchor="middle" fontSize={13}>依赖清单以工具返回事实为准</text>
    </ArtifactWindow>
    <Arrow points={[[380,230],[420,230]]}/>
    <ArtifactWindow x={98} y={416} w={604} h={56} title="失败记忆：尝试方案 / 失败原因 / 改动范围 → 下一轮避开同一死路" hue="peach"/>
  </>;
}
function PatchDelivery() {
  return <>
    <Heading title="一次解冲突之后，还要跨过质量与交付回检" sub="外置任务状态把入队、执行、PR 与审查连续接住"/>
    <ArtifactWindow x={48} y={115} w={704} h={119} title="hunk 处理后 · 三类检查各自负责" hue="yellow">
      <SlotTape x={70} y={173} cells={[{text:'残留冲突标记',w:220,hue:'peach'},{text:'代码漂移',w:220,hue:'yellow'},{text:'原意语义偏差',w:216,hue:'lavender'}]}/></ArtifactWindow>
    <Arrow points={[[400,238],[400,286]]}/>
    <ArtifactWindow x={48} y={286} w={704} h={169} title="持久任务回检" hue="sage">
      <SlotTape x={70} y={339} cells={[{text:'检测轮次',w:164,hue:'blue'},{text:'PR / 审查结论',w:164,hue:'yellow'},{text:'日志 / 产物',w:164},{text:'最终合入状态',w:164,hue:'sage'}]}/>
      <text x={400} y={425} textAnchor="middle" fontSize={14}>超时、去重与恢复由任务系统处理，不让失败停在不可见中间态</text>
    </ArtifactWindow>
  </>;
}
function AIOpsBuild() {
  return <>
    <Heading title="故障注入之后，先证明信号与因果链确实发生" sub="场景、环境、构建与监督分工，人保留目标、验收和最终准入"/>
    <ArtifactWindow x={48} y={112} w={704} h={93} title="未注入基线" hue="sage">
      <SlotTape x={70} y={157} cellH={34} cells={[{text:'常态流量在跑',w:220,hue:'sage'},{text:'观测与告警可查',w:220,hue:'blue'},{text:'没有混入其他异常',w:216,hue:'sage'}]}/></ArtifactWindow>
    <Arrow points={[[400,209],[400,253]]}/>
    <ArtifactWindow x={48} y={253} w={704} h={210} title="注入后的六项核对" hue="yellow">
      <SlotTape x={70} y={306} cells={[{text:'告警源头',w:220,hue:'yellow'},{text:'同期变更',w:220},{text:'根因指标',w:216,hue:'blue'}]}/>
      <SlotTape x={70} y={384} cells={[{text:'调用链传播',w:220,hue:'blue'},{text:'影响范围',w:220,hue:'peach'},{text:'其他故障噪音',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <Caption y={476}>信号说不清属于谁，就作废本题；注入命令退出码不是标准答案</Caption>
  </>;
}
function AIOpsAnswer() {
  return <>
    <Heading title="答案里的每个数字，都带着可以重跑的查询" sub="曾写错误率约 25%，连续五个窗口重查错误数却为零"/>
    <ArtifactWindow x={48} y={113} w={704} h={113} title="程序门禁 · 数字必须可重算" hue="peach">
      <SlotTape x={70} y={169} cells={[{text:'实体 + 时间窗',w:220,hue:'blue'},{text:'可执行查询',w:220,hue:'yellow'},{text:'重跑值对照答案',w:216,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={282} w={332} h={177} title="答案结构 · 因果可拆查" hue="blue">
      <text x={70} y={340} fontSize={14}>根因实体 / 故障类型 / 因果链</text>
      <text x={70} y={383} fontSize={14}>鉴别点 / 告警锚点</text>
      <text x={70} y={426} fontSize={14}>关键数字与查询 / 分字段评分</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={282} w={332} h={177} title="独立准入复核" hue="sage">
      <text x={442} y={340} fontSize={14}>重新查证据，不沿用构建答案</text>
      <text x={442} y={383} fontSize={14}>排除相似候选，再由人终审</text>
      <text x={442} y={426} fontSize={14}>根因对、传播错，可分别评分</text>
    </ArtifactWindow>
  </>;
}
function AIOpsQuality() {
  return <>
    <Heading title="评测集也要被持续评测，五项不能互相抵消" sub="新鲜度看原样重跑，区分度看强弱分差，不把所有高分都当能力提升"/>
    <ArtifactWindow x={48} y={114} w={704} h={128} title="五项质量检查" hue="lavender">
      <SlotTape x={70} y={168} cells={[{text:'质量',w:130,hue:'blue'},{text:'覆盖',w:130,hue:'yellow'},{text:'区分度',w:132,hue:'lavender'},{text:'规模',w:132,hue:'sage'},{text:'新鲜度',w:132,hue:'peach'}]}/>
      <text x={400} y={226} textAnchor="middle" fontSize={13}>失效下架 / 有效题复测 / 分数饱和则增加传播链与干扰</text>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={302} w={704} h={154} title="9 月数据范围" hue="blue">
      <SlotTape x={70} y={356} cells={[{text:'1,400+ 总条目',w:220,hue:'yellow'},{text:'838 有效根因题',w:220,hue:'sage'},{text:'500+ 取数题',w:216,hue:'blue'}]}/>
      <text x={400} y={430} textAnchor="middle" fontSize={13}>总条目含在建；有效根因题覆盖 100+ 故障类；环境与审核持续投入</text>
    </ArtifactWindow>
  </>;
}
function SupportArchitecture() {
  return <>
    <Heading title="八个领域共用一个 Agent，靠方法与工具分层" sub="生产默认只读，按资源、地域、时间窗和领域信号选择最短排查路径"/>
    <ArtifactWindow x={48} y={113} w={704} h={82} title="三类入口 → 同一托管 QwenPaw Agent" hue="blue">
      <SlotTape x={70} y={155} cellH={28} cells={[{text:'钉钉',w:220,hue:'blue'},{text:'Web 工作台',w:220,hue:'yellow'},{text:'OpenAPI / TAM / AES',w:216,hue:'sage'}]}/></ArtifactWindow>
    <Arrow points={[[400,199],[400,246]]}/>
    <ArtifactWindow x={48} y={246} w={704} h={99} title="Skill / Runbook · 负责选查法" hue="lavender">
      <SlotTape x={70} y={297} cellH={31} cells={[{text:'CloudLens / CMS 1.0 / 2.0',w:328,hue:'lavender'},{text:'告警 / APM / 拨测 / RUM / 探针',w:328,hue:'blue'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={399} w={704} h={72} title="共享查询与持久文件" hue="sage">
      <text x={400} y={450} textAnchor="middle" fontSize={14}>工单 / SOP / 日志 / 指标工具；NAS 保存知识、源码、CLI，Agent 包按版本发布</text></ArtifactWindow>
    <Arrow points={[[400,349],[400,399]]}/>
  </>;
}
function SupportEvents() {
  return <>
    <Heading title="后端持续存快照，浏览器刷新不重跑整次诊断" sub="threadId 管会话，runId 管本轮，messageId 与 toolCallId 分别关联消息与工具"/>
    <ArtifactWindow x={48} y={114} w={704} h={105} title="AG-UI 事件流" hue="blue">
      <SlotTape x={70} y={167} cells={[{text:'RUN_STARTED',w:164,hue:'blue'},{text:'TEXT 增量',w:164},{text:'TOOL 参数 / 结果',w:164,hue:'yellow'},{text:'终态或错误',w:164,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={278} w={332} h={182} title="页面断连 / 刷新" hue="yellow">
      <text x={70} y={339} fontSize={14}>后端仍接收上游并保存快照</text>
      <text x={70} y={385} fontSize={14}>回来读取已有 run 与历史</text>
      <text x={70} y={431} fontSize={13}>断流没终态 → 标为待核对</text></ArtifactWindow>
    <ArtifactWindow x={420} y={278} w={332} h={182} title="用户主动停止" hue="peach">
      <text x={442} y={339} fontSize={14}>后端校验本次请求权限</text>
      <text x={442} y={385} fontSize={14}>携带会话与 run 调 Stop</text>
      <text x={442} y={431} fontSize={13}>回查后台结束，再验会话可续问</text></ArtifactWindow>
    <Caption y={476}>TOOL_CALL_END 是调用描述结束；TOOL_CALL_RESULT 才提供结果材料</Caption>
  </>;
}
function SupportKnowledge() {
  return <>
    <Heading title="Redis 调用追到服务账号，还没追到真正发起者" sub="从 Redis Request ID → SLS trace → CMS POP 入口审计，逐层修正身份归因"/>
    <ArtifactWindow x={48} y={112} w={704} h={103} title="同一会话中的证据推进" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'Redis 直接 SLR',w:220,hue:'yellow'},{text:'中间 callerUid',w:220,hue:'peach'},{text:'入口请求主体',w:216,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={274} w={332} h={184} title="复盘选定具体答复" hue="yellow">
      <text x={70} y={333} fontSize={14}>判定绑定答复与会话截止边界</text>
      <text x={70} y={377} fontSize={14}>撤回服务账号等错误解释</text>
      <text x={70} y={421} fontSize={14}>保留成功查询与未确定项</text></ArtifactWindow>
    <ArtifactWindow x={420} y={274} w={332} h={184} title="从候选到正式知识" hue="sage">
      <SlotTape x={442} y={329} cellH={35} cells={[{text:'候选',w:71,hue:'yellow'},{text:'评审',w:71},{text:'发布',w:72,hue:'blue'},{text:'复测',w:72,hue:'sage'}]}/>
      <text x={586} y={418} textAnchor="middle" fontSize={13}>NLB 两仓合并后仍需验部署与命中</text></ArtifactWindow>
    <Arrow points={[[380,365],[420,365]]}/>
  </>;
}
function SocRoles() {
  return <>
    <Heading title="不是修一段表述，而是让三个模块读取同一角色事实" sub="真实调查里 A 攻击 B，报告、时间线和处置建议曾独立判断而不一致"/>
    <ArtifactWindow x={240} y={113} w={320} h={109} title="结构化共享判定" hue="sage">
      <SlotTape x={260} y={166} cells={[{text:'attacker: A',w:138,hue:'peach'},{text:'victim: B',w:138,hue:'blue'}]}/></ArtifactWindow>
    <Arrow points={[[290,226],[290,265],[165,265],[165,315]]}/>
      <Arrow points={[[400,226],[400,315]]}/>
      <Arrow points={[[510,226],[510,265],[635,265],[635,315]]}/>
    <ArtifactWindow x={48} y={315} w={220} h={135} title="分析报告" hue="blue">
      <text x={158} y={379} textAnchor="middle" fontSize={14}>A → B 的攻击结论</text>
      <text x={158} y={425} textAnchor="middle" fontSize={13}>读取相同角色字段</text></ArtifactWindow>
    <ArtifactWindow x={290} y={315} w={220} h={135} title="事件时间线" hue="yellow">
      <text x={400} y={379} textAnchor="middle" fontSize={14}>A 发起，B 受影响</text>
      <text x={400} y={425} textAnchor="middle" fontSize={13}>角色和先后统一</text></ArtifactWindow>
    <ArtifactWindow x={532} y={315} w={220} h={135} title="处置建议" hue="peach">
      <text x={642} y={379} textAnchor="middle" fontSize={14}>针对正确对象处置</text>
      <text x={642} y={425} textAnchor="middle" fontSize={13}>避免把受害方当攻击方</text></ArtifactWindow>
  </>;
}
function SocRegression() {
  return <>
    <Heading title="修正角色错例之后，仍要看别的能力是否退化" sub="SOCBench 统一题集、配置与评分版本，把改进放回同一基线比较"/>
    <ArtifactWindow x={48} y={115} w={704} h={103} title="评测覆盖" hue="lavender">
      <SlotTape x={70} y={168} cells={[{text:'211 真实任务',w:164,hue:'blue'},{text:'16 类事件',w:164,hue:'yellow'},{text:'9 个维度',w:164,hue:'lavender'},{text:'5 个阶段',w:164,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={277} w={332} h={180} title="候选修改的放行链" hue="sage">
      <SlotTape x={70} y={331} cells={[{text:'原例复测',w:94,hue:'sage'},{text:'独立题集',w:96,hue:'blue'},{text:'灰度',w:96,hue:'yellow'}]}/>
      <text x={214} y={422} textAnchor="middle" fontSize={13}>未通过退回，失败样本成为回归资产</text></ArtifactWindow>
    <ArtifactWindow x={420} y={277} w={332} h={180} title="单个长任务的三项读数" hue="yellow">
      <SlotTape x={442} y={331} cells={[{text:'86 分',w:94,hue:'sage'},{text:'43 次查询',w:96,hue:'blue'},{text:'28 分钟',w:96,hue:'yellow'}]}/>
      <text x={586} y={422} textAnchor="middle" fontSize={13}>质量、调用与时间放在一起比较</text></ArtifactWindow>
  </>;
}
function SocOwner() {
  return <>
    <Heading title="先确定 12 条验收条件，再让专业工作并行" sub="结果负责人不随文档交接转移，从客户目标一直跟到真实验证"/>
    <ArtifactWindow x={48} y={112} w={704} h={90} title="共同结果与贯穿责任" hue="sage">
      <SlotTape x={70} y={158} cellH={32} cells={[{text:'客户要什么',w:220,hue:'blue'},{text:'12 条验收条件',w:220,hue:'yellow'},{text:'同一个结果 Owner',w:216,hue:'sage'}]}/></ArtifactWindow>
    <Arrow points={[[400,206],[400,250]]}/>
    <ArtifactWindow x={48} y={250} w={704} h={109} title="目标 / 质量 / 权限 / 停止边界之内" hue="lavender">
      <SlotTape x={70} y={305} cells={[{text:'产品体验',w:220,hue:'blue'},{text:'工程交付',w:220,hue:'lavender'},{text:'安全效果',w:216,hue:'peach'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={410} w={704} h={61} title="阶段统计：平均周期 50.9 → 13.8 天；窗口内吞吐 63.9% → 98.9%" hue="yellow"/>
    <Arrow points={[[400,363],[400,410]]}/>
  </>;
}
function DbHypothesis() {
  return <>
    <Heading title="报告推演的线程交错，真实程序未必会那样执行" sub="连接关闭状态与多处释放路径曾使静态 MDL 锁泄漏解释被实际验证推翻"/>
    <ArtifactWindow x={48} y={114} w={332} h={311} title="只有静态材料时" hue="peach">
      <SlotTape x={70} y={170} cells={[{text:'日志片段',w:143},{text:'源码推测',w:143,hue:'yellow'}]}/>
      <text x={70} y={271} fontSize={14}>Agent 提假设 → 人准备环境验证</text>
      <VerdictBadge x={70} y={343} ok={false} text="多份报告仍未逼出真实条件"/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={114} w={332} h={311} title="把运行能力交给 Agent" hue="blue">
      <SlotTape x={442} y={170} cells={[{text:'后台 JDB 会话',w:286,hue:'blue'}]}/>
      <SlotTape x={442} y={247} cells={[{text:'指定线程断点 / 恢复',w:286,hue:'yellow'}]}/>
      <SlotTape x={442} y={324} cells={[{text:'Heap Dump 对象 / 引用查询',w:286,hue:'sage'}]}/>
    </ArtifactWindow>
    <Caption y={475}>CLI 查询统一日志、版本与拓扑；简单问题临时实例，复杂时序完整 K8s 环境</Caption>
  </>;
}
function DbTiming({paused}:{paused:boolean}) {
  return <>
    <Heading title="KILL 要发生在连接进入语句执行之前" sub="指定线程断点控制先后，结合锁记录与引用检查，重复构造泄漏及 DDL 阻塞"/>
    <ArtifactWindow x={48} y={113} w={704} h={99} title="关键前提" hue="yellow">
      <SlotTape x={70} y={163} cells={[{text:'连接尚未进入语句执行',w:328,hue:'blue'},{text:'此时发起 KILL',w:328,hue:'peach'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={268} w={332} h={191} title="调试控制面" hue="blue">
      <StepBadge x={80} y={329} num={1}/>
      <text x={105} y={334} fontSize={14}>目标线程停在关键断点</text>
      <StepBadge x={80} y={401} num={2}/>
      <text x={105} y={406} fontSize={14}>按需恢复关闭与获取锁线程</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={268} w={332} h={191} title="运行观察面" hue="sage">
      <SlotTape x={442} y={321} cells={[{text:'锁记录',w:94,hue:'yellow'},{text:'对象引用',w:96,hue:'blue'},{text:'DDL 阻塞',w:96,hue:'peach'}]}/>
      <text x={586} y={418} textAnchor="middle" fontSize={13}>与真实故障一致，再固定操作步骤</text>
    </ArtifactWindow>
    <Arrow points={[[380,363],[420,363]]} animated paused={paused}/>
  </>;
}
function DbGate() {
  return <>
    <Heading title="同一个复现用例，修复前后必须出现相反结果" sub="用特殊 Hint 控制关键延迟，把偶然并发变成可持续回归的验证资产"/>
    <ArtifactWindow x={48} y={116} w={332} h={213} title="修复之前" hue="peach">
      <SlotTape x={70} y={172} cells={[{text:'固定触发条件与操作',w:286,hue:'yellow'}]}/>
      <VerdictBadge x={70} y={258} ok={false} text="稳定触发原来的锁泄漏"/></ArtifactWindow>
    <ArtifactWindow x={420} y={116} w={332} h={213} title="修复之后" hue="sage">
      <SlotTape x={442} y={172} cells={[{text:'相同用例与相同条件',w:286,hue:'yellow'}]}/>
      <VerdictBadge x={442} y={258} ok text="原问题消失且回归通过"/></ArtifactWindow>
    <ArtifactWindow x={48} y={389} w={704} h={82} title="进入研发审查的包" hue="blue">
      <SlotTape x={70} y={431} cellH={27} cells={[{text:'代码改动',w:164,hue:'blue'},{text:'复现用例',w:164,hue:'yellow'},{text:'前后对照',w:164,hue:'sage'},{text:'完整回归',w:164,hue:'sage'}]}/></ArtifactWindow>

    <Caption y={364}>半年从上万报警记录 200+ 缺陷，70%+ 稳定复现并修复后进入评审</Caption>
  </>;
}
function CloudContracts() {
  return <>
    <Heading title="每道工序拿正式产物交接，不能一句“已完成”就放行" sub="真实简单需求在自检中因超出 tasks 范围被打回，修正后才继续推进"/>
    <ArtifactWindow x={48} y={113} w={704} h={101} title="九工序 · 前半段" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'门控',w:130,hue:'yellow'},{text:'需求对焦',w:130,hue:'blue'},{text:'技术方案',w:132,hue:'lavender'},{text:'编码',w:132,hue:'blue'},{text:'研发自检',w:132,hue:'peach'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={266} w={704} h={101} title="九工序 · 后半段" hue="sage">
      <SlotTape x={70} y={317} cells={[{text:'测试',w:164,hue:'blue'},{text:'平台质检',w:164,hue:'lavender'},{text:'审计归档',w:164,hue:'yellow'},{text:'人工放行',w:164,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={415} w={704} h={56} title="交接三重校验：标签格式 / 修饰符 / 发送者身份；spec、plan、报告缺一就停止" hue="yellow"/>
    <Arrow points={[[400,218],[400,266]]}/>
      <Arrow points={[[400,371],[400,415]]}/>
  </>;
}
function CloudReview() {
  return <>
    <Heading title="四个视角独立审，技术负责人按检查点收口" sub="独立会话与工作区只加载 diff、spec、规则与知识，不继承作者的自证结论"/>
    <ArtifactWindow x={48} y={115} w={332} h={122} title="产品分身" hue="blue">
      <SlotTape x={70} y={170} cells={[{text:'需求完成度 / 场景覆盖',w:286,hue:'blue'}]}/></ArtifactWindow>
    <ArtifactWindow x={420} y={115} w={332} h={122} title="研发分身" hue="lavender">
      <SlotTape x={442} y={170} cells={[{text:'代码健壮性 / 架构约束',w:286,hue:'lavender'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={276} w={332} h={122} title="测试分身" hue="yellow">
      <SlotTape x={70} y={331} cells={[{text:'自动用例 / 实际执行',w:286,hue:'yellow'}]}/></ArtifactWindow>
    <ArtifactWindow x={420} y={276} w={332} h={122} title="安全分身" hue="peach">
      <SlotTape x={442} y={331} cells={[{text:'权限 / 合规 / 真实风险',w:286,hue:'peach'}]}/></ArtifactWindow>
    <ArtifactWindow x={175} y={436} w={450} h={37} title="负责人统一核验：通过进入下步，打回则由编码分身返工" hue="sage"/>
  </>;
}
function CloudLoop() {
  return <>
    <Heading title="风险 R 与能力 L 比较，失败后要修具体短板" sub="数字分身沿用人的组织权限与责任，能力范围随受控交付逐步扩展"/>
    <ArtifactWindow x={48} y={114} w={704} h={103} title="需求门控" hue="yellow">
      <SlotTape x={70} y={168} cells={[{text:'R ≤ L：自动流水线',w:328,hue:'sage'},{text:'R > L：转负责人',w:328,hue:'peach'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={272} w={332} h={187} title="审计三层扫描" hue="blue">
      <SlotTape x={70} y={326} cellH={38} cells={[{text:'数据齐全',w:94,hue:'blue'},{text:'产物配合',w:96,hue:'yellow'},{text:'过程轨迹',w:96,hue:'lavender'}]}/>
      <text x={214} y={417} textAnchor="middle" fontSize={13}>Token、返工与人工介入用于归因</text></ArtifactWindow>
    <ArtifactWindow x={420} y={272} w={332} h={187} title="归因路由与再验证" hue="sage">
      <text x={442} y={330} fontSize={14}>规则模板缺陷 → 应用物料</text>
      <text x={442} y={373} fontSize={14}>技能工具问题 → 工具链</text>
      <text x={442} y={416} fontSize={14}>知识缺口 → 知识台账</text></ArtifactWindow>
    <Arrow points={[[380,363],[420,363]]}/>
    <Caption y={476}>连续不达标就收紧门禁；补好物料、验证回归，再考虑扩大自主范围</Caption>
  </>;
}
function TeamBottleneck() {
  return <>
    <Heading title="20 天里只有 2 天在编码，继续加速编码能省多少？" sub="研发小队把目标转向研究、方案、验证、联调和发布之间的等待"/>
    <ArtifactWindow x={48} y={116} w={704} h={124} title="典型 Feature 链路估算" hue="blue">
      <BudgetBar x={70} y={179} w={656} title="20 个工作日" segments={[{label:'其他流程 18 天',ratio:90,hue:'blue'},{label:'编码 2 天',ratio:10,hue:'yellow'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={295} w={704} h={163} title="编码十倍提速后" hue="yellow">
      <BudgetBar x={70} y={357} w={656} title="仍需约 18.2 天" segments={[{label:'研究 / 方案 / 评审 / 验证 / 发布',ratio:98.9,hue:'blue'},{label:'',ratio:1.1,hue:'yellow'}]}/>
      <text x={400} y={430} textAnchor="middle" fontSize={14}>15 角色按需调度，先有证据地图与参考实现，再形成独立候选</text></ArtifactWindow>
  </>;
}
function TeamLoops({paused}:{paused:boolean}) {
  return <>
    <Heading title="实现错误留在内环，方向错误返回外环" sub="每个候选独立分支和代码会话；独立 Judge 不被作者的上下文带偏"/>
    <Card x={48} y={117} w={190} h={67} title="Research / Explore" sub="证据地图与 Reference Anchor" hue="blue"/>
    <Card x={325} y={117} w={190} h={67} title="Code Worker" sub="独立分支 / 同会话续修" hue="lavender"/>
    <Card x={602} y={117} w={150} h={67} title="Test / Harness" sub="编译与执行证据" hue="yellow"/>
    <Arrow points={[[238,150],[325,150]]}/>
      <Arrow points={[[515,150],[602,150]]}/>
    <Arrow points={[[680,188],[680,248],[420,248],[420,188]]} label="测试失败续修" animated paused={paused}/>
    <ArtifactWindow x={310} y={327} w={306} h={116} title="Judge / Verify · 独立会话" hue="sage">
      <text x={463} y={384} textAnchor="middle" fontSize={14}>需求语义 / 架构 / 对抗审查</text>
      <text x={463} y={418} textAnchor="middle" fontSize={13}>通过交 PR，持续不收敛交人</text></ArtifactWindow>
    <Arrow points={[[728,188],[728,385],[616,385]]}/>
    <Arrow points={[[310,385],[143,385],[143,184]]} label="方案错误重研究" dashed/>
  </>;
}
function TeamEvidence() {
  return <>
    <Heading title="一次交付留下代码，一次调优留下可回测的经验" sub="AgentCore 组织执行，AgentLoop 采集真实轨迹并做离线与在线迭代"/>
    <ArtifactWindow x={48} y={113} w={332} h={252} title="真实上线两项任务" hue="sage">
      <SlotTape x={70} y={170} cells={[{text:'Trace2Trajectory 非标清洗修复',w:286,hue:'sage'}]}/>
      <SlotTape x={70} y={251} cells={[{text:'数据处理管线新增算子',w:286,hue:'blue'}]}/>
      <text x={214} y={336} textAnchor="middle" fontSize={13}>代码 / 测试 / 审查 / 发布证据</text></ArtifactWindow>
    <ArtifactWindow x={420} y={113} w={332} h={252} title="19 道未参与调优的新题" hue="yellow">
      <SlotTape x={442} y={170} cells={[{text:'等价 10',w:94,hue:'sage'},{text:'接近 5',w:96,hue:'yellow'},{text:'部分 4',w:96,hue:'peach'}]}/>
      <text x={442} y={278} fontSize={14}>历史 Commit 反向出题，不露答案</text>
      <text x={442} y={325} fontSize={14}>专家 Diff 与轨迹定位结构问题</text></ArtifactWindow>
    <ArtifactWindow x={90} y={418} w={620} h={54} title="在线经验保留来源与边界，效果验证后按语义召回到研究或执行上下文" hue="lavender"/>
  </>;
}
function WonderItem() {
  return <>
    <Heading title="一项需求，串起多个 dispatch 与不同角色的接棒" sub="工作项身份不变；接手人读取可核对任务包，不继承上一位的整段聊天"/>
    <ArtifactWindow x={48} y={112} w={704} h={104} title="稳定工作项" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'正文 / 评论',w:220,hue:'blue'},{text:'直接前序结论摘要',w:220,hue:'yellow'},{text:'筛选后的产物引用',w:216,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={275} w={332} h={184} title="多次调度执行" hue="lavender">
      <SlotTape x={70} y={330} cells={[{text:'开发',w:94,hue:'blue'},{text:'评审',w:96,hue:'yellow'},{text:'测试',w:96,hue:'sage'}]}/>
      <text x={214} y={423} textAnchor="middle" fontSize={13}>每次执行状态不同，仍围绕原工作项</text></ArtifactWindow>
    <ArtifactWindow x={420} y={275} w={332} h={184} title="入队流程快照" hue="yellow">
      <text x={442} y={334} fontSize={14}>流程 / 步骤 / 角色版本固定</text>
      <text x={442} y={377} fontSize={14}>普通重试与恢复沿原快照</text>
      <text x={442} y={420} fontSize={14}>换新流程保留旧回执，先对账</text></ArtifactWindow>
  </>;
}
function WonderReview() {
  return <>
    <Heading title="复审核销旧阻塞，不把新提交误当完整交付范围" sub="同一分支、同一合并请求返工；先核对交付提交，再检查全部基线差异"/>
    <ArtifactWindow x={48} y={113} w={704} h={117} title="版本切片" hue="blue">
      <SlotTape x={70} y={169} cells={[{text:'基线提交',w:164,hue:'blue'},{text:'首轮交付',w:164,hue:'yellow'},{text:'返工提交',w:164,hue:'lavender'},{text:'验收版本',w:164,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={285} w={332} h={174} title="阻塞编号不变" hue="peach">
      <SlotTape x={70} y={340} cells={[{text:'R1 已修复',w:143,hue:'sage'},{text:'R2 未解决',w:143,hue:'peach'}]}/>
      <text x={214} y={425} textAnchor="middle" fontSize={13}>逐项核销，再查修复引入的回归</text></ArtifactWindow>
    <ArtifactWindow x={420} y={285} w={332} h={174} title="下一棒测试核对" hue="sage">
      <text x={442} y={345} fontSize={14}>实际分支与起止提交</text>
      <text x={442} y={386} fontSize={14}>本轮验收版本与环境</text>
      <text x={442} y={427} fontSize={14}>测试结论带具体检查范围</text></ArtifactWindow>
  </>;
}
function WonderHuman() {
  return <>
    <Heading title="同样等待人，背后是三种不同的状态迁移" sub="回答环境问题不代表批准产物；测试通过也可能仍需真人接住部署失败"/>
    <ArtifactWindow x={48} y={118} w={220} h={303} title="步骤内问答" hue="blue">
      <SlotTape x={69} y={174} cells={[{text:'开发还是测试环境？',w:176,hue:'blue'}]}/>
      <text x={158} y={280} textAnchor="middle" fontSize={14}>补充事实</text>
      <text x={158} y={341} textAnchor="middle" fontSize={13}>原执行与负责人不变</text>
      <text x={158} y={392} textAnchor="middle" fontSize={13}>不自动授予继续权限</text></ArtifactWindow>
    <ArtifactWindow x={290} y={118} w={220} h={303} title="人工审批" hue="yellow">
      <SlotTape x={311} y={174} cells={[{text:'同意这版产物继续？',w:176,hue:'yellow'}]}/>
      <text x={400} y={280} textAnchor="middle" fontSize={14}>绑定本次尝试和产物</text>
      <text x={400} y={341} textAnchor="middle" fontSize={13}>产物变更需重新批准</text>
      <text x={400} y={392} textAnchor="middle" fontSize={13}>发布放在门禁之后</text></ArtifactWindow>
    <ArtifactWindow x={532} y={118} w={220} h={303} title="真人接管" hue="peach">
      <SlotTape x={553} y={174} cells={[{text:'测试通过，部署失败',w:176,hue:'peach'}]}/>
      <text x={642} y={280} textAnchor="middle" fontSize={14}>保留已取得的结论</text>
      <text x={642} y={341} textAnchor="middle" fontSize={13}>交接失败阶段与待办</text>
      <text x={642} y={392} textAnchor="middle" fontSize={13}>负责角色发生改变</text></ArtifactWindow>
    <Caption y={475}>工作项完成、节点升级通过与业务签收分开检查，实际发布权限由发布系统落实</Caption>
  </>;
}
function FdeFacts() {
  return <>
    <Heading title="IPO 资格判定：一个连接词，改变整个结论" sub="四个上市板块、多套财务与创新标准；复杂条件先钉住真实业务口径"/>
    <ArtifactWindow x={48} y={116} w={332} h={237} title="曾经的误读" hue="peach">
      <SlotTape x={70} y={171} cells={[{text:'条件 A',w:110},{text:'AND',w:66,hue:'peach'},{text:'条件 B',w:110}]}/>
      <VerdictBadge x={70} y={269} ok={false} text="门槛被错误收紧"/></ArtifactWindow>
    <ArtifactWindow x={420} y={116} w={332} h={237} title="领域材料核定" hue="sage">
      <SlotTape x={442} y={171} cells={[{text:'条件 A',w:110},{text:'OR',w:66,hue:'sage'},{text:'条件 B',w:110}]}/>
      <VerdictBadge x={442} y={269} ok text="满足任一分支即可"/></ArtifactWindow>
    <ArtifactWindow x={48} y={409} w={704} h={63} title="权威要素表：56 财务要素 + 27 上行要素 → 43 内置指标；未签认参数留白" hue="blue"/>
  </>;
}
function FdeGates() {
  return <>
    <Heading title="三份产物各自过门，编号把需求与验证连起来" sub="120 条 EARS 用户故事脚本清点，纠正旧汇总少计 5 条的问题"/>
    <ArtifactWindow x={48} y={117} w={220} h={282} title="Requirement" hue="blue">
      <SlotTape x={69} y={173} cells={[{text:'故事 / 验收标准',w:176,hue:'blue'}]}/>
      <text x={158} y={270} textAnchor="middle" fontSize={14}>做什么 / 为谁 / 怎样算对</text>
      <VerdictBadge x={69} y={334} ok text="G1 需求评审"/></ArtifactWindow>
    <ArtifactWindow x={290} y={117} w={220} h={282} title="Design" hue="lavender">
      <SlotTape x={311} y={173} cells={[{text:'架构 / 模型 / API',w:176,hue:'lavender'}]}/>
      <text x={400} y={270} textAnchor="middle" fontSize={14}>按真实源码校验开发规范</text>
      <VerdictBadge x={311} y={334} ok text="G2 设计评审"/></ArtifactWindow>
    <ArtifactWindow x={532} y={117} w={220} h={282} title="Task" hue="yellow">
      <SlotTape x={553} y={173} cells={[{text:'文件 / 依赖 / 验证',w:176,hue:'yellow'}]}/>
      <text x={642} y={270} textAnchor="middle" fontSize={14}>每项任务独立提交并验收</text>
      <VerdictBadge x={553} y={334} ok text="G3 可执行性"/></ArtifactWindow>
    <Caption y={470}>FR / BR / US → 设计决策 → 任务 → AC / TC 双向追溯，阻断未关闭不进入编码</Caption>
  </>;
}
function FdeChange() {
  return <>
    <Heading title="评分二元化改一次，约 25 处详设引用要一起跟上" sub="先全库定位影响，再升权威基线，衍生物按依赖顺序更新"/>
    <ArtifactWindow x={48} y={113} w={704} h={113} title="变更路径" hue="blue">
      <SlotTape x={70} y={168} cells={[{text:'SRS / 故事',w:164,hue:'blue'},{text:'详设 / DDL',w:164,hue:'lavender'},{text:'API / 界面',w:164,hue:'yellow'},{text:'测试 / 原型',w:164,hue:'sage'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={282} w={332} h={177} title="修改前的 Plan" hue="yellow">
      <text x={70} y={340} fontSize={14}>每个文件改什么、范围到哪里</text>
      <text x={70} y={385} fontSize={14}>人工审核变更边界再执行</text>
      <text x={70} y={430} fontSize={13}>源于误删核心页签的真实教训</text></ArtifactWindow>
    <ArtifactWindow x={420} y={282} w={332} h={177} title="修改后的 diff" hue="sage">
      <SlotTape x={442} y={337} cells={[{text:'保留旧版',w:143,hue:'blue'},{text:'范围自证',w:143,hue:'sage'}]}/>
      <text x={586} y={426} textAnchor="middle" fontSize={13}>按影响清单检查每一个衍生落点</text></ArtifactWindow>
  </>;
}
function FdeVerification() {
  return <>
    <Heading title="把完成水位与验证证据放在一起，遗留项不会消失" sub="两人项目的过程度量：产出之外，提前拦截了哪些风险同样重要"/>
    <ArtifactWindow x={48} y={113} w={704} h={106} title="质量前移" hue="yellow">
      <SlotTape x={70} y={167} cells={[{text:'7 项评审阻断',w:220,hue:'peach'},{text:'16 项重要问题',w:220,hue:'yellow'},{text:'13 个接口静态缺陷',w:216,hue:'blue'}]}/></ArtifactWindow>
    <ArtifactWindow x={48} y={276} w={332} h={182} title="阶段水位" hue="sage">
      <BudgetBar x={70} y={338} w={286} title="代码实现" capLabel="88.3%" segments={[{label:'88.3%',ratio:88.3,hue:'sage'}]}/>
      <text x={214} y={427} textAnchor="middle" fontSize={14}>整体完成度 97.4%</text></ArtifactWindow>
    <ArtifactWindow x={420} y={276} w={332} h={182} title="仍待闭合的责任" hue="peach">
      <text x={442} y={337} fontSize={14}>正式评审签署</text>
      <text x={442} y={382} fontSize={14}>性能 / 并发参数签认</text>
      <text x={442} y={427} fontSize={14}>两代产物基线关系确认</text></ArtifactWindow>
    <Caption y={476}>静态核对、实际测试、去 Mock 联调与 UAT 部署分层留证，不能互换绿灯</Caption>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch25-guide':[
    {label:'五种专用智能体问题入口',canvas:'2d',render:(_,s)=><Guide part={0} select={s}/>},
    {label:'协作交付与规格驱动问题入口',canvas:'2d',render:(_,s)=><Guide part={1} select={s}/>},
  ],
  'llm-ch25-survey':[
    {label:'开发阶段与主要架构分布',canvas:'2d',render:()=> <SurveyStage/>},
    {label:'信息行动与治理诉求',canvas:'2d',render:()=> <SurveyGaps/>},
  ],
  'llm-ch25-abaci':[
    {label:'网络状态对象删除目标的提前返回',canvas:'2d',render:()=> <AbaciTarget/>},
    {label:'语义分析隔离执行与方向反馈沙盘',canvas:'iso',render:p=> <AbaciLoop paused={p}/>},
    {label:'两版本一百 PR 同节点预算与到达率',canvas:'2d',render:()=> <AbaciCompare/>},
  ],
  'llm-ch25-kitta':[
    {label:'历史评审提炼标准与验证样本',canvas:'2d',render:()=> <KittaAssets/>},
    {label:'回合补丁完整性与语义分层检查',canvas:'2d',render:()=> <KittaFlow/>},
    {label:'生产统计与两种回溯分母',canvas:'2d',render:()=> <KittaMetrics/>},
  ],
  'llm-ch25-patch':[
    {label:'启发式与模型精判分流',canvas:'2d',render:()=> <PatchTriage/>},
    {label:'代码状态依赖与 Git 事实',canvas:'2d',render:()=> <PatchState/>},
    {label:'质量三查与持久交付回检',canvas:'2d',render:()=> <PatchDelivery/>},
  ],
  'llm-ch25-aiops':[
    {label:'干净基线与注入六项信号',canvas:'2d',render:()=> <AIOpsBuild/>},
    {label:'答案七字段数字重跑与独立复核',canvas:'2d',render:()=> <AIOpsAnswer/>},
    {label:'五项题库检查与规模范围',canvas:'2d',render:()=> <AIOpsQuality/>},
  ],
  'llm-ch25-support':[
    {label:'八领域方法工具与托管分层',canvas:'2d',render:()=> <SupportArchitecture/>},
    {label:'AGUI 事件流刷新与停止边界',canvas:'2d',render:()=> <SupportEvents/>},
    {label:'Redis 入口归因与具体答复知识发布',canvas:'2d',render:()=> <SupportKnowledge/>},
  ],
  'llm-ch25-soc':[
    {label:'共享攻击角色事实三个消费者',canvas:'2d',render:()=> <SocRoles/>},
    {label:'SOCBench 覆盖与独立回归',canvas:'2d',render:()=> <SocRegression/>},
    {label:'前置验收并行工作贯穿结果责任',canvas:'2d',render:()=> <SocOwner/>},
  ],
  'llm-ch25-db':[
    {label:'静态锁假设与可调用调试工具',canvas:'2d',render:()=> <DbHypothesis/>},
    {label:'KILL 关键时点与可控制线程恢复',canvas:'2d',render:p=> <DbTiming paused={p}/>},
    {label:'修复前后相同复现用例与审查包',canvas:'2d',render:()=> <DbGate/>},
  ],
  'llm-ch25-cloud':[
    {label:'九工序正式产物驱动与校验',canvas:'2d',render:()=> <CloudContracts/>},
    {label:'四视角独立审与技术负责人收口',canvas:'2d',render:()=> <CloudReview/>},
    {label:'风险能力门控与审计归因路由',canvas:'2d',render:()=> <CloudLoop/>},
  ],
  'llm-ch25-team':[
    {label:'编码十倍提速对整体周期的有限贡献',canvas:'2d',render:()=> <TeamBottleneck/>},
    {label:'实现续修与方案独立判断双回环',canvas:'2d',render:p=> <TeamLoops paused={p}/>},
    {label:'两个真实上线与十九新题留出验证',canvas:'2d',render:()=> <TeamEvidence/>},
  ],
  'llm-ch25-wonder':[
    {label:'稳定工作项与多次调度快照',canvas:'2d',render:()=> <WonderItem/>},
    {label:'完整基线差异与稳定阻塞编号核销',canvas:'2d',render:()=> <WonderReview/>},
    {label:'问答批准接管三种迁移',canvas:'2d',render:()=> <WonderHuman/>},
  ],
  'llm-ch25-fde':[
    {label:'IPO 资格条件 AND 与 OR 真实口径错误',canvas:'2d',render:()=> <FdeFacts/>},
    {label:'规格三产物三闸门与编号追溯',canvas:'2d',render:()=> <FdeGates/>},
    {label:'二元化评分变更影响与 Plan 护栏',canvas:'2d',render:()=> <FdeChange/>},
    {label:'过程拦截实现水位与签认遗留',canvas:'2d',render:()=> <FdeVerification/>},
  ],
};
for(const group of Object.values(pages))for(const page of group){
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch25"><style>{`.golden-ch25 path[marker-end]{filter:none}.golden-ch25 text[font-size="10.5"],.golden-ch25 text[font-size="10.8"],.golden-ch25 text[font-size="11"],.golden-ch25 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
