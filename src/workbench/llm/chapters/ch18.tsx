import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const base='https://aliyun.github.io/ai-agent-handbook/optimization/';
const src=(slug:string)=>base+'chapter-18/'+slug+'.html';
export const sourceUrls=[base,base+'chapter-18.html',...['overview','flywheel-platform','agentloop-overview','agentloop-ingestion','agentloop-evaluation','agentloop-experiment','agentloop-experience'].map(src)];
// 文案结构与每页图解逐项配对，来源链接指向具体子专题。
const step=(title:string,anchor:string,lead:string,points:[string,string][],
 takeaway?:string,animated?:boolean):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway,animated});
export const lessons:Lesson[]=[
 {id:'ch18-overview',title:'本章导读',scene:'llm-ch18-overview',isOverview:true,sourceUrl:src('overview'),steps:[step(
  '不是又改了一版Prompt，而是证明改动值得采用','改进闭环','飞轮连接事实、标准、候选与实际生效的版本。',[['真实困境','工具都成功，用户却仍收到错误结果'],['两条反馈','既改Agent，也要校准数据与评判标准'],['最小起步','选一个能核验的业务问题跑完一轮']],'经验入库、实验得分、线上生效是不同阶段。')]},
 {id:'ch18-loop',title:'18.1 调优先闭一轮',scene:'llm-ch18-loop',sourceUrl:src('agentloop-overview'),steps:[
  step(
  '退款接口没报错，任务为何还是办错了？','业务结果','技术成功不等于目标达成，结果与代价要一起核验。',[['结果问题','是否识别正确订单、满足规则并实际退款'],['过程问题','是否重复查询、重复提交或省掉必要验证'],['归因顺序','先排环境与供给控制，再判断模型能力']],'部分步骤完成不能换算为完整任务成功。'),
  step(
  '同一次任务，如何从运行记录连到有效改动？','双重反馈','Pipeline生产样本，实验执行候选，发布确认生效。',[['数据主干','Trace组织成轨迹，再加工成可复用样本'],['评判标准','业务复核与评估器校准形成另一条反馈'],['版本闭环','候选经同条件实验，再进入应用发布']],'保存一个版本不意味着运行中的Agent已经使用它。',true),
  step(
  '先补齐客服漏掉的操作步骤，不先造大平台','一轮交付','一次闭环应留下题库、标准、实验结果与采集管线。',[['找真实题','从用户追问与轨迹确认遗漏步骤'],['固定判据','业务人员把必需操作写成题目级标准'],['比较再用','新版重做同批题，同时检查正常题退化']],'别只留下改过的Prompt，下一次升级还得重新验收。'),
 ]},
 {id:'ch18-ingestion',title:'18.2 采集到完整事实',scene:'llm-ch18-ingestion',sourceUrl:src('agentloop-ingestion'),steps:[
  step(
  '接入方式不同，都要验收关键因果链','四类接入','按Agent形态选择采集成本，别把标准协议当完整保证。',[['已有集成','通用Agent与框架可利用已有语义埋点'],['自研存量','高代码注解或eBPF按条件补充采集'],['共同验收','模型、工具、异步父子关系与输出齐全']],'可见细节取决于框架暴露与实际采集，不是模型内心。'),
  step(
  '客服正常回答，但控制台没有数据','旁路采集','Pilot旁路上报，hooks必须在实际Agent目录生效。',[['实际链路','Claude Code hooks发送到Pilot再上报'],['归属鉴权','Service Name区分应用，License Key鉴权'],['验证方法','测试新请求，展开模型与工具链路核对']],'实验演示需复制settings并重启；安装成功不算验收。'),
  step(
  '有一条Trace，不代表异步子任务没有断链','上下文验收','环境标识、父子关系和业务染色必须一起验收。',[['环境隔离','生产预发区分应用标识或workspace'],['双链路冲突','上下文键独立恢复，两种TraceId显式关联'],['业务染色','需跨异步检索时捕获上下文并传播标识']],'宙斯实践按需收敛插桩范围，避免基础Span淹没任务。'),
 ]},
 {id:'ch18-evaluation',title:'18.3 把好坏变成标准',scene:'llm-ch18-evaluation',sourceUrl:src('agentloop-evaluation'),steps:[
  step(
  '答案听起来很好，如何指出具体缺了什么？','评分细则','Rubric把业务要求变成逐项可检查的判据。',[['结果与过程','任务完成和路径质量都要覆盖'],['规则来源','AI可起草，业务人员仍需确认要求'],['单列底线','隐私等硬门禁不能淹没在加权总分中']],'分数须关联解释、证据与Rubric版本。'),
  step(
  '评分定义可复用，运行任务决定评哪些数据','定义与执行','裁判定义怎么评，评估任务决定何时评谁。',[['选择裁判','规则用Code，语义用LLM，查证用Agent'],['变量映射','输入、输出与轨迹对应正确字段'],['执行配置','历史或持续评估，明确采样比例与数量上限']],'百分百采样同时设上限，不代表全量历史都已覆盖。'),
  step(
  '低分是调查线索，不能直接算线上事故','复核回流','评估结果要回到证据与人工复核，再沉淀失败题。',[['分数解释','检查decision、原因与证据是否一致'],['波动诊断','重复试评观察稳定性，先校准评分标准'],['样本回流','确认问题后进入测试与回归，不只记总分']],'评估器也会误判，样本与判据都可以被修订。'),
 ]},
 {id:'ch18-experiment',title:'18.4 同条件验证改动',scene:'llm-ch18-experiment',sourceUrl:src('agentloop-experiment'),steps:[
  step(
  '云端调度，内网执行，不等于所有数据都不出网','内网执行','本地平台调用Agent，云端仍接收配置与实验记录。',[['控制执行分离','云端管理实验，本地适配有状态Agent'],['调用适配','先建Session，再发消息并获取最终响应'],['数据边界','明确哪些记录上报、鉴权和脱敏由谁落实']],'内网执行位置不能证明评估数据完全留在内网。'),
  step(
  '功能介绍题与操作教程题，不该共用一张细则','逐题判据','题目级Rubric让低分对应到具体能力缺口。',[['数据集加列','每道题写自己的rubric和参考答案'],['裁判变量','评估器接收rubric并输出结构化明细'],['实验绑定','映射新输出与本题标准，绑定明确版本']],'先固定尺子，再比较版本；不要只给旧回答重新打分。'),
  step(
  '均分升高，关键题退化仍应挡住发布','版本对照','同题、同标准比较新执行，兼顾质量、成本和延迟。',[['固定条件','数据集、评估器、映射与业务条件可追溯'],['逐题下钻','观察版本趋势与正常题是否退化'],['准出后验','关键题通过后灰度，并确认新版本实际生效']],'定时触发记录只证明回测启动，不能替代执行与验收。'),
 ]},
 {id:'ch18-experience',title:'18.5 经验注入先消融',scene:'llm-ch18-experience',sourceUrl:src('agentloop-experience'),steps:[
  step(
  '历史经验来自哪里，怎样才真进了本轮输入？','召回链路','经验可自动挖掘，但召回仍要来源、权限与相关条件。',[['挖掘资产','从成功失败轨迹提取经验，保留来源Trace'],['运行接入','Skill白名单、凭证与会话工具权限需满足'],['宁缺毋滥','无相关经验就不注入，不盲目扩大权限']],'自动生成经验不等于经验已生效，更不等于一定有益。'),
  step(
  '少走几步只是线索，要拆因素证明收益','控制变量','以无经验为基线，分别检验召回、数量、位置与护栏。',[['参数因素','阈值与top数量影响漏召回和噪声'],['表达因素','摘要、条件、结论限长，历史经验不是指令'],['验收结果','先看任务质量不退，再比耗时与成本']],'阈值 0.6、top1 仅为特定实验参数，不是所有业务默认值。'),
  step(
  '别把演示降本写成接入平台的收益保证','收益边界','自进化必须留下可核验对照与拒绝退化的门禁。',[['演示结果','实验报告耗时降30%–40%、成本降20%–47%'],['适用边界','特定客服演示与注入策略，不能外推'],['采用条件','本业务复测后才采纳，并持续检查污染与退化']],'宙斯尚未接入经验库；不能把演示能力说成它已上线。'),
 ]},
 {id:'ch18-zeus',title:'18.6 宙斯一线复盘',scene:'llm-ch18-zeus',sourceUrl:src('flywheel-platform'),steps:[
  step(
  '要求重新读文档，却拿旧上下文冒充最新','文档刷新','最新结论必须关联本轮读取或明确有效版本。',[['错误现场','有请求和回答，没有新的文档读取记录'],['改进机制','刷新要求触发读取，答案绑定本次证据'],['核验方法','读取失败要明说，回归覆盖更新与失败场景']],'回答可信不代表已重新读取权威来源。'),
  step(
  '六次工具查询成功，交付却说六项都没找到','结果核对','委派结束后核对结构化结果，不能只相信子任务摘要。',[['真实经过','子任务已查6项，摘要却自相矛盾'],['交付缺口','主任务没汇总标题、状态与负责人'],['补齐机制','逐项比对数量字段，失败清单只收真实失败']],'完成状态、工具成功与用户拿到完整结果要分别验收。'),
  step(
  '一次修复留下哪些长期质量资产？','沉淀验收','测试、回归、基准与后训练数据承担不同责任。',[['先复现','问题进入测试集，修复确认后进入回归集'],['再稳定','代表性人工审核样本形成长期基准'],['后训练','适合提升能力的高质量样本另行加工']],'宙斯报告的特定固定集收益，不是其他团队预期收益。'),
 ]},
];

function Overview({select}:{select?:SelectLesson}){
 const q=[['loop','工具成功，为什么用户仍没拿到结果？','先把业务要求与过程事实接起来'],['ingestion','控制台有Trace，就算接入完成吗？','验收模型、工具、异步与环境标识'],['evaluation','这个0.4分，到底该改哪里？','让判据、解释与证据对得上'],['experiment','换了Prompt，如何证明整体变好？','同题、同尺、新执行与准出门禁'],['experience','有经验就少试错，还是会误导？','召回生效与消融实验分开验'],['zeus','真实团队踩过哪些交付漏洞？','文档未刷新与六项结果丢失']];
 return <>
  <Heading title="每次改Prompt都像猜题，下一次还会踩同一个坑" sub="先排执行环境，再查信息供给与控制；归因指向模型能力时再考虑模型调优"/>
  <Card x={60} y={100} w={680} h={75} title="不只产出分数：让失败变成能复现、能比较、能拦住发布的题" sub="客服演示 + 1688宙斯：同一条任务链，追到原因，再验证改动" hue="lavender"/>
  {q.map((a,i)=>
  <Card key={a[0]} x={i%2?420:55} y={215+Math.floor(i/2)*82} w={325} h={60} title={a[1]} sub={a[2]} hue={i%2?'sage':'blue'} active onClick={()=>select?.('ch18-'+a[0])}/>)}
  <Caption y={481}>两个反馈对象：Agent行为是否变好，以及我们判断好坏的尺子是否准确</Caption>
  </>;
}

function Refund(){return <>
  <Heading title="工具返回成功，不代表退对了订单" sub="同一退款任务还要确认意图、适用规则、外部状态与完整交付"/>
 <DiagramZone x={50} y={115} w={310} h={285} title="只看技术状态" hue="peach">
  <Card x={80} y={155} w={250} h={70} title="退款接口：成功" sub="请求正常返回"/>
  <Arrow points={[[205,225],[205,290]]}/>
  <VerdictBadge x={85} y={315} ok={false} text="给错订单退款也可能不报错"/>
  </DiagramZone>
 <DiagramZone x={440} y={115} w={310} h={285} title="核验业务交付" hue="sage">
  <Tiny x={595} y={160} w={250} label="用户指的是订单17？"/>
  <Tiny x={595} y={220} w={250} label="政策允许？是否重复提交？"/>
  <Tiny x={595} y={280} w={250} label="外部记录已退款且金额正确？"/>
  <Tiny x={595} y={340} w={250} label="成本、延迟与证据是否可接受？"/>
  </DiagramZone>
  <Caption y={460}>一次成功与反复稳定交付不同，公开Benchmark也不能替业务验收</Caption>
  </>;}

function Flywheel({paused}:{paused:boolean}){return <>
  <Heading title="围绕同一任务ID，连起事实、标准与新执行" sub="退款超时后别立即重提：关联业务状态，再决定改工具、Skill还是重试机制"/>
 {[
  [55,120,'真实任务 / Trace','关联用户目标与外部结果'],[315,120,'轨迹 → Pipeline','加工为可复用的业务样本'],[575,120,'数据集 / 业务复核','确认题目、证据与正确要求'],
  [575,315,'评估 → 候选实验','同题比较质量、延迟与成本'],[315,315,'应用发布 / 验证生效','版本入库不等于线上采用'],[55,315,'新任务 / 新反馈','检验正常题与未知场景'],
 ].map(([x,y,t,s])=>
  <Card key={String(t)} x={+x} y={+y} w={170} h={75} title={String(t)} sub={String(s)} hue="blue"/>)}
 <Arrow points={[[225,157],[315,157]]} animated paused={paused}/>
  <Arrow points={[[485,157],[575,157]]} animated paused={paused}/>
  <Arrow points={[[660,195],[660,315]]} label="评判与候选" animated paused={paused}/>
  <Arrow points={[[575,352],[485,352]]} animated paused={paused}/>
  <Arrow points={[[315,352],[225,352]]} animated paused={paused}/>
  <Arrow points={[[140,315],[140,195]]} animated paused={paused}/>
 <Tiny x={400} y={255} w={310} label="人工可修订样本与评估器，不只改Agent"/>
  <Caption y={461}>轨迹无法凭空补出业务事实；实验要重新运行候选，发布后仍需观测</Caption>
  </>;}

function FirstRound(){return <>
  <Heading title="先解决一个真实问题：客服能讲概念却漏了操作步骤" sub="不要等所有平台能力建完，先用少量真实题完成“发现—标准—比较—采用”"/>
 {['用户追问 → 找到原轨迹','业务确认 → 写清必需步骤','固定题库 → 新旧版本重做','发布核验 → 继续收新问题'].map((t,i)=>
  <g key={t}>
  <StepBadge x={145+i*170} y={120} num={i+1}/>
  <Card x={65+i*170} y={165} w={155} h={90} title={t.split(' → ')[0]} sub={t.split(' → ')[1]} hue={i===3?'sage':'blue'}/>{i<3&&<Arrow points={[[220+i*170,210],[235+i*170,210]]}/>}</g>)}
 <DiagramZone x={85} y={330} w={630} h={95} title="这一轮留下四项可复用资产" hue="lavender">
  <Tiny x={170} y={380} w={130} label="真实题库"/>
  <Tiny x={325} y={380} w={130} label="评分标准"/>
  <Tiny x={480} y={380} w={130} label="对照结果"/>
  <Tiny x={635} y={380} w={130} label="采集管线"/>
  </DiagramZone>
  <Caption y={468}>业务定目标与要求，应用团队改动，测试运营持续检查</Caption>
  </>;}

function Ingestion(){return <>
  <Heading title="四种采集入口，最终都要还原可检查的执行事实" sub="OTel提供协议基础；“接入容易”与“所有关键语义都采到”要分开验收"/>
 {[
 ['通用Agent','专业化埋点 / 一键接入'],['框架构建','SDK在模型与工具点采集'],['高代码自研','开发者注解关键执行位置'],['存量或闭源','eBPF按实际环境能力采集'],
 ].map((a,i)=>
  <Card key={a[0]} x={55+(i%2)*365} y={115+Math.floor(i/2)*125} w={325} h={70} title={a[0]} sub={a[1]} hue={i%2?'lavender':'blue'}/>)}
 <Arrow points={[[218,310],[218,380],[325,380]]}/>
  <Arrow points={[[583,310],[583,380],[475,380]]}/>
  <Tiny x={400} y={380} w={150} label="同一任务因果链"/>
  <Caption y={460}>框架没有暴露或探针没有采集的细节，不能靠界面凭空补全</Caption>
  </>;}

function Pilot(){return <>
  <Heading title="执行通路与采集旁路分开，验收仍要看真实新请求" sub="演示使用Claude Code hooks → LoongSuite Pilot；采集故障也应被监测"/>
 <Card x={60} y={125} w={260} h={75} title="客服Agent正常响应" sub="业务执行通路" hue="sage"/>
 <Arrow points={[[190,200],[190,300]]} label="hooks"/>
  <Card x={60} y={300} w={260} h={75} title="Pilot旁路进程" sub="接收事件，再上报云端" hue="blue"/>
 <Arrow points={[[320,337],[445,337]]} label="鉴权上报"/>
  <Card x={445} y={300} w={300} h={75} title="AgentSpace内的应用轨迹" sub="Service Name归属 / License Key鉴权" hue="lavender"/>
 <DiagramZone x={425} y={110} w={320} h={125} title="容易漏掉的安装步骤" hue="peach">
  <Caption x={585} y={160}>settings要在实际Agent目录生效</Caption>
  <Caption x={585} y={195}>实验演示复制配置后重启验证</Caption>
  </DiagramZone>
  <Caption y={460}>安装命令成功不是数据接入成功；展开本轮模型与工具记录逐项验收</Caption>
  </>;}

function Tracing(){return <>
  <Heading title="宙斯踩坑：双套链路上下文互相覆盖，子任务挂错父级" sub="仅双Tracing共存时需要处理该冲突；不同TraceId也要留下跨系统关联"/>
 <VerdictBadge x={55} y={100} ok={false} text="共用恢复键"/>
  <Card x={55} y={150} w={300} h={70} title="内部Tracing / ARMS互相恢复" sub="子任务挂错父Span，或异步断链" hue="peach"/>
 <VerdictBadge x={440} y={100} ok text="独立上下文与ID映射"/>
  <Card x={440} y={150} w={300} h={70} title="各自捕获与恢复上下文" sub="日志保留两套TraceId关联" hue="sage"/>
 <DiagramZone x={65} y={300} w={670} h={120} title="接入验收缺一不可" hue="blue">
  <Tiny x={180} y={355} w={180} label="步骤齐：模型 / 工具"/>
  <Tiny x={400} y={355} w={180} label="嵌套对：异步父子"/>
  <Tiny x={620} y={355} w={180} label="归属对：环境 / 业务"/>
  </DiagramZone>
  <Caption y={465}>user.id不自动继承到新Span；确需按员工检索时再传播相应业务标识</Caption>
  </>;}

function Rubric(){return <>
  <Heading title="把“客服回答得好”拆成能判断、能解释的标准" sub="AI可以帮忙拟定Rubric，业务负责人必须确认是否符合真实要求"/>
 <Card x={55} y={125} w={190} h={70} title="用户问：如何做评估？" sub="不是只介绍评估是什么" hue="blue"/>
  <Arrow points={[[245,160],[335,160]]}/>
 <DiagramZone x={335} y={110} w={410} h={250} title="本题必须覆盖的操作" hue="sage">
  <Tiny x={540} y={155} w={340} label="准备数据 → 选择评估器"/>
  <Tiny x={540} y={215} w={340} label="配置变量映射 → 查看结果"/>
  <Tiny x={540} y={275} w={340} label="每项：命中 / 缺失 / 证据 / 扣分"/>
  </DiagramZone>
 <Tiny x={200} y={325} w={270} label="结果正确 + 执行过程合理"/>
  <VerdictBadge x={100} y={405} ok={false} text="总分高，隐私泄漏仍不准出"/>
  <Caption y={468}>裁判输出解释、证据、判定与Rubric版本，分数才可处理</Caption>
  </>;}

function Evaluators(){return <>
  <Heading title="先定义怎么评，再配置这一轮评谁、何时评" sub="Code检查确定规则，LLM理解语义，Agent可挂知识与工具主动查证"/>
 <DiagramZone x={55} y={115} w={290} h={280} title="Evaluator定义" hue="lavender">
  <Tiny x={200} y={165} w={240} label="类型：Code / LLM / Agent"/>
  <Tiny x={200} y={225} w={240} label="Rubric / 输出Schema / 版本"/>
  <Tiny x={200} y={285} w={240} label="input / output / trajectory"/>
  <Caption x={200} y={365}>可被多次任务复用</Caption>
  </DiagramZone>
 <Arrow points={[[345,255],[440,255]]}/>
  <DiagramZone x={440} y={115} w={305} h={280} title="Evaluation Task执行" hue="blue">
  <Tiny x={593} y={165} w={255} label="指定应用、环境、时间范围"/>
  <Tiny x={593} y={225} w={255} label="持续 / 历史 · 比例 / 数量上限"/>
  <Tiny x={593} y={285} w={255} label="trace字段 → 裁判输入变量"/>
  <Caption x={593} y={365}>核对实际评估数量与映射</Caption>
  </DiagramZone>
  <Caption y={460}>Agent裁判更耗资源；明确规则可优先用Code，复杂语义仍需校准</Caption>
  </>;}

function Review(){return <>
  <Heading title="宙斯：低分候选先复核，不把每条记录都算故障" sub="线上评估是发现问题的入口，错误数据或错误裁判也会制造低分"/>
 <Card x={65} y={120} w={200} h={70} title="低分 + 解释 + 证据" sub="并非孤立的0.4分" hue="lavender"/>
  <Arrow points={[[265,155],[350,155]]}/>
  <Card x={350} y={120} w={365} h={70} title="人工核对轨迹、业务事实与判据" sub="分类：真缺口 / 数据问题 / 评估误判" hue="blue"/>
 <Arrow points={[[445,190],[445,280]]}/>
  <Card x={330} y={280} w={230} h={80} title="真实问题 → 测试集" sub="带上下文、预期与证据" hue="sage"/>
 <Arrow points={[[630,190],[630,250],[715,250],[715,400],[590,400]]}/>
  <Tiny x={420} y={400} w={340} label="必要时修数据或评分标准，再做试评"/>
 <Caption y={470}>同一版本多次评分不稳，先查标准歧义；均值也不能掩盖系统性误判</Caption>
  </>;}

function LocalExperiment(){return <>
  <Heading title="执行留在内网，记录上报边界仍要明确" sub="方案采用云端管理实验、本地执行调用；不能据此推断所有数据都不离开内网"/>
 <DiagramZone x={50} y={115} w={235} h={290} title="云端控制台" hue="lavender">
  <Card x={75} y={155} w={185} h={70} title="实验计划 / 记录大盘" sub="AgentSpace与region"/>
  <Tiny x={168} y={315} w={185} label="专用凭证与访问权限"/>
  </DiagramZone>
 <DiagramZone x={405} y={115} w={345} h={290} title="客户内网执行面" hue="blue">
  <Card x={435} y={155} w={285} h={70} title="本地实验平台" sub="取计划，执行后提交实验记录"/>
  <Arrow points={[[578,225],[578,295]]}/>
  <Card x={435} y={295} w={285} h={70} title="有状态Agent适配器" sub="建Session → 发消息 → 取最终响应" hue="sage"/>
  </DiagramZone>
 <Arrow points={[[285,190],[405,190]]} label="计划"/>
  <Arrow points={[[405,335],[285,335]]} label="记录上报"/>
  <Caption y={460}>先单题验证调用，再配置定时回测；提交哪些字段、如何脱敏要逐项确认</Caption>
  </>;}

function PerQuestion(){return <>
  <Heading title="两道题，两份Rubric；不要把所有要求揉成一个Prompt" sub="“有哪些功能”与“如何操作”要求不同，实验必须知道本题该命中哪些点"/>
 <DiagramZone x={55} y={115} w={315} h={265} title="Dataset题目版本" hue="blue">
  <Card x={80} y={155} w={265} h={70} title="题A：有哪些功能？" sub="rubric：功能覆盖 / 概念边界"/>
  <Card x={80} y={265} w={265} h={70} title="题B：如何做评估？" sub="rubric：步骤 / 映射 / 查看结果"/>
  </DiagramZone>
 <Arrow points={[[370,245],[460,245]]} label="逐题映射"/>
  <DiagramZone x={460} y={115} w={285} h={265} title="统一裁判执行器" hue="sage">
  <Tiny x={603} y={165} w={235} label="接收本题rubric与新输出"/>
  <Tiny x={603} y={235} w={235} label="rubric_id / score / reason"/>
  <Tiny x={603} y={305} w={235} label="item_scores：逐项证据"/>
  </DiagramZone>
  <Caption y={460}>先加dataset.rubric列，再改裁判变量，最后改实验映射，三处必须一致</Caption>
  </>;}

function Compare(){return <>
  <Heading title="固定题和尺子，新旧版本都重新做一遍" sub="重复执行保留实验记录、版本和条件；不能只拿旧输出套一个更宽松的评估器"/>
 <Tiny x={400} y={105} w={380} label="固定：Dataset版本 / Evaluator版本 / 业务条件"/>
 <Card x={75} y={180} w={250} h={75} title="基线Agent → 新执行输出" sub="逐题质量 / 耗时 / 成本" hue="blue"/>
  <Card x={475} y={180} w={250} h={75} title="候选Agent → 新执行输出" sub="同一输入与同一判据" hue="lavender"/>
 <Arrow points={[[200,255],[200,340],[325,340]]}/>
  <Arrow points={[[600,255],[600,340],[475,340]]}/>
  <Tiny x={400} y={340} w={150} label="逐题对照与准出"/>
 <VerdictBadge x={95} y={410} ok={false} text="关键题退化：拒绝采用"/>
  <VerdictBadge x={465} y={410} ok text="通过后灰度并核验生效"/>
  <Caption y={478}>Launch History证明触发；运行结果、门禁判断和线上采用另留证据</Caption>
  </>;}

function Recall(){return <>
  <Heading title="经验挖出来了，还要验证它真的被本轮调用" sub="经验内容、适用场景与来源Trace可追溯；相关才召回，无匹配时宁缺毋滥"/>
 <Card x={55} y={125} w={200} h={75} title="历史成功 / 失败轨迹" sub="按应用与时间范围挖掘" hue="blue"/>
  <Arrow points={[[255,162],[335,162]]}/>
  <Card x={335} y={125} w={200} h={75} title="经验资产库" sub="内容 / 条件 / 来源Trace" hue="lavender"/>
  <Arrow points={[[535,162],[600,162]]}/>
  <Card x={600} y={125} w={145} h={75} title="召回Skill" sub="相关性筛选" hue="sage"/>
 <Arrow points={[[673,200],[673,320],[575,320]]}/>
  <DiagramZone x={80} y={285} w={495} h={125} title="执行条件一起满足" hue="yellow">
  <Tiny x={200} y={340} w={190} label="配置目标库 / API Key"/>
  <Tiny x={435} y={340} w={230} label="Skill白名单 / 当前会话工具授权"/>
  </DiagramZone>
  <Caption y={467}>典型示例通过Shell召回，不代表应向所有Agent开放无约束Shell权限</Caption>
  </>;}

function Ablation(){return <>
  <Heading title="把因素拆开试，不用“加经验后感觉快了”来证明收益" sub="同一任务集以无经验为基线，改变一个因素或明确记录组合，先守住质量底线"/>
 <Card x={65} y={110} w={670} h={60} title="基线：无经验注入" sub="固定任务、Agent版本与评判标准" hue="blue"/>
 {[
 ['召回阈值','太高漏匹配，太低混噪声'],['注入条数','top越多不一定越有用'],['位置与瘦身','保留条件、结论并控制长度'],['使用护栏','历史参考不能覆盖当前事实'],
 ].map((a,i)=>
  <Card key={a[0]} x={65+(i%2)*350} y={220+Math.floor(i/2)*95} w={320} h={65} title={a[0]} sub={a[1]} hue="lavender"/>)}
 <Caption y={445}>实验演示选择阈值0.6、top1；它是实验结果，不是通用配置</Caption>
  <Caption y={477}>检查质量无退化后，再比较耗时、成本、Token与工具调用</Caption>
  </>;}

function Boundaries(){return <>
  <Heading title="两份一线材料，成熟度和收益边界要分开说" sub="AgentLoop客服演示验证经验注入；1688宙斯报告观测、评估与发布回归实践"/>
 <DiagramZone x={55} y={115} w={320} h={285} title="客服演示：特定消融实验" hue="sage">
  <Card x={80} y={155} w={270} h={75} title="耗时下降30%–40%" sub="成本下降20%–47%：实验演示报告"/>
  <Caption x={215} y={290}>依赖当时任务与注入策略</Caption>
  <Caption x={215} y={345}>你的业务必须重新验证</Caption>
  </DiagramZone>
 <DiagramZone x={425} y={115} w={320} h={285} title="宙斯：已有与计划分开" hue="blue">
  <Card x={450} y={155} w={270} h={75} title="已跑观测 / 评估 / 回归" sub="固定集与指定口径的结果"/>
  <Caption x={585} y={290}>经验库、记忆库尚未接入</Caption>
  <Caption x={585} y={345}>后续计划不是已实现能力</Caption>
  </DiagramZone>
  <Caption y={465}>每一次“变好了”都要问：哪个场景、什么条件、如何比较、是否线上生效</Caption>
  </>;}

function Refresh(){return <>
  <Heading title="宙斯Case A：用户要最新文档，Agent没真的重新读" sub="回答内容看似合理，Trace却只有请求与回答，缺少本轮文档读取"/>
 <VerdictBadge x={65} y={100} ok={false} text="把旧上下文当新证据"/>
  <Card x={65} y={155} w={300} h={80} title="用户：请刷新后说明变化" sub="旧摘要 → 直接生成“最新结论”" hue="peach"/>
 <VerdictBadge x={435} y={100} ok text="本轮读取并绑定版本"/>
  <Card x={435} y={155} w={300} h={80} title="识别重新读取要求" sub="发起本轮读取，核对时间 / 版本" hue="sage"/>
 <Arrow points={[[585,235],[585,315]]}/>
  <Card x={435} y={315} w={300} h={75} title="成功才引用当前文档" sub="失败则明说：未获取最新内容" hue="blue"/>
 <Caption x={215} y={330}>验收缺口不在措辞</Caption>
  <Caption x={215} y={370}>而在证据根本没产生</Caption>
  <Caption y={467}>回归同时覆盖文档更新、读取失败和缓存旧内容，不只检查答案是否流畅</Caption>
  </>;}

function SubResults(){return <>
  <Heading title="宙斯Case B：查到了6项，主Agent却交付“全部没查到”" sub="子Agent摘要自相矛盾，底层6次查询已成功；任务完成度仅判 0.25"/>
 <DiagramZone x={55} y={115} w={320} h={260} title="真实返回" hue="blue">{[0,1,2,3,4,5].map(i=>
  <Tiny key={i} x={i%2?290:140} y={165+Math.floor(i/2)*70} w={125} label={`工作项${i+1}：有详情`}/>)}</DiagramZone>
 <Arrow points={[[375,245],[440,245]]}/>
  <DiagramZone x={440} y={115} w={305} h={260} title="主任务必须做的汇总" hue="sage">
  <Tiny x={593} y={165} w={255} label="核对6个ID与返回数量"/>
  <Tiny x={593} y={235} w={255} label="逐项：标题 / 状态 / 负责人"/>
  <Tiny x={593} y={305} w={255} label="失败清单只记录真实失败"/>
  </DiagramZone>
  <Caption y={425}>摘要与执行记录冲突时，采用可核验事实并明确标记冲突</Caption>
  <Caption y={470}>子任务结束 ≠ 结果被消费 ≠ 用户获得完整交付</Caption>
  </>;}

function Datasets(){return <>
  <Heading title="把这次失败变成以后能挡住回归的一道题" sub="宙斯以线上巡检、实验验证、发布准出连接样本用途；冻结切片不是第五类长期集"/>
 {[
 [65,130,'测试集','复现真实失败 / 人工补低频题'],[465,130,'回归集','修复已确认 / 防止历史再犯'],[65,325,'基准集','稳定、代表性、人工审核黄金样本'],[465,325,'后训练数据','高质量轨迹 / 偏好 / 奖励信号'],
 ].map(([x,y,t,s])=>
  <Card key={String(t)} x={+x} y={+y} w={270} h={85} title={String(t)} sub={String(s)} hue={t==='回归集'?'sage':'blue'}/>)}
 <Arrow points={[[335,172],[465,172]]} label="修复确认"/>
  <Arrow points={[[600,215],[600,270],[200,270],[200,325]]} label="长期验证"/>
  <Arrow points={[[335,367],[465,367]]} label="按用途加工"/>
  <Caption y={470}>样本复用要保留来源、判据和版本，不能把一次实验切片当所有场景的质量保证</Caption>
  </>;}
export const pages:IllustrationPages={
 'llm-ch18-overview':[{label:'数据飞轮的问题入口',render:(_,select)=>
  <Overview select={select}/>}],
 'llm-ch18-loop':[
  {label:'退款技术状态与业务结果',render:()=> <Refund/>},
  {label:'围绕任务的数据飞轮双反馈',render:paused=>
  <Flywheel paused={paused}/>},
  {label:'一个业务问题的第一轮闭环',render:()=> <FirstRound/>},
 ],
 'llm-ch18-ingestion':[
  {label:'四种采集入口与完整性验收',render:()=> <Ingestion/>},
  {label:'客服hooks和Pilot旁路采集',render:()=> <Pilot/>},
  {label:'宙斯异步父子链路验收',render:()=> <Tracing/>},
 ],
 'llm-ch18-evaluation':[
  {label:'业务要求与评分细则',render:()=> <Rubric/>},
  {label:'裁判定义与评估执行任务',render:()=> <Evaluators/>},
  {label:'低分人工复核与判据校准',render:()=> <Review/>},
 ],
 'llm-ch18-experiment':[
  {label:'云端管理和内网实验边界',render:()=> <LocalExperiment/>},
  {label:'题目级评分标准与变量映射',render:()=> <PerQuestion/>},
  {label:'同题同标准的新旧版本实验',render:()=> <Compare/>},
 ],
 'llm-ch18-experience':[
  {label:'经验资产召回与权限验证',render:()=> <Recall/>},
  {label:'注入策略的控制变量实验',render:()=> <Ablation/>},
  {label:'演示收益和宙斯实践边界',render:()=> <Boundaries/>},
 ],
 'llm-ch18-zeus':[
  {label:'文档刷新缺少本轮证据',render:()=> <Refresh/>},
  {label:'子任务结果结构化消费',render:()=> <SubResults/>},
  {label:'测试回归基准后训练数据用途',render:()=> <Datasets/>},
 ],
};
