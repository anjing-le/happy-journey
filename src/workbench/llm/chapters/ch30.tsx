import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const source='https://aliyun.github.io/ai-agent-handbook/outlook/chapter-30.html';
export const sourceUrls=['https://aliyun.github.io/ai-agent-handbook/outlook/',source];
const s=(title:string,anchor:string,lead:string,points:[string,string][],
 takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
 {id:'ch30-overview',
  title:'本章导读',
  scene:'llm-ch30-overview',isOverview:true,
  sourceUrl:source,steps:[
  s(
   '每个团队都重造权限、恢复与审计，何时该下沉？','系统职责','Agentic OS讨论共享系统职责，尚非成熟通用品类。',[['组织痛点','多框架多租户重复实现，任务语义却各不相同'],
    ['下沉标准','可复用且需外部强制或独立验证'],
    ['保留边界','业务规则、终止条件与验收标准留在应用']],'不必换内核；先证明能力能强制、能验证、能维护。'),
 ]},
 {id:'ch30-descent',
  title:'30.1 什么应该下沉',
  scene:'llm-ch30-descent',
  sourceUrl:source,steps:[
  s(
   '六种重复工程，汇成同一个组织问题','重复代价','缺少共享层时，每个Agent都要重做边界与证据。',[['对象分散','Run语义不一，Context被当权威状态'],
    ['执行分散','环境闲置与峰值拥塞，能力副作用描述不足'],
    ['治理分散','委派撤销不完整，证据口径无法比较']],'任务外置、发现与授权分离、变更靠证据，是全书共同底线。'),
  s(
   '不是所有共性代码都值得变成系统服务','三条判据','下沉须可复用，并至少满足外部强制或独立验证。',[['复用性','重复实现差异不产生业务价值'],
    ['强制性','被约束Agent不配合时仍能执行限制'],
    ['可验证性','独立证据支撑结果与恢复判断']],'上下文压缩通用机制可复用，具体策展与验收语义不下沉。'),
  s(
   '叫操作系统，不代表必须重新发明内核','两条演进','平台能力下沉与宿主承载增强，会合于环境授权证据。',[['上层下沉','公共Run、能力接口、身份与治理'],
    ['底层上托','创建回收、隔离、压力观测与资源调节'],
    ['成熟度边界','现有工业探索多是服务增强与功能融合']],'原文列举预览、alpha与早期组件，不等于成熟通用实现。'),
 ]},
 {id:'ch30-objects',
  title:'30.2 运行对象与租约',
  scene:'llm-ch30-objects',
  sourceUrl:source,steps:[
  s(
   '系统管理什么，先把九类对象说清','对象边界','系统管理公共运行对象，不代替应用决定任务怎么做。',[['执行主体','身份与Run独立，Session不等同任务'],
    ['工作能力','Workspace、Skill、Tool与MCP各自版本化'],
    ['系统约束','Budget Lease、Policy与Evidence支撑控制']],'九个对象不是九个产品，更不是必须拆成九个服务。'),
  s(
   '终止主任务，所有子任务权限真的失效了吗？','预算租约','租约把资源、操作、期限与撤销方式绑定到Run。',[['授予时','限定资源量、操作集、有效期与父级来源'],
    ['派生时','子任务范围不能超过父租约'],
    ['终止时','级联撤销并验证旧凭证与后台调用不可用']],'模型足够聪明，不能成为放宽不可撤销权限的理由。'),
  s(
   '远程重启发出后进程崩溃，本地回滚不够','三态证据','恢复逻辑必须区分计划、已发出与已确认结果。',[['计划中','动作尚未发出，可按当前权限继续'],
    ['已发出','结果未知，先查远端而不是盲目重试'],
    ['已确认','按真实结果续行或显式补偿']],'工作区快照无法撤销数据库写入、邮件或远程重启。'),
 ]},
 {id:'ch30-layers',
  title:'30.3 三层怎样分工',
  scene:'llm-ch30-layers',
  sourceUrl:source,steps:[
  s(
   '应用之下三层职责，不是三步调用顺序','三层责任','公共运行、承载效率与治理证据分别解决不同约束。',[['运行服务','管理Run生命周期、状态接口与资源租约'],
    ['系统承载','创建、恢复、回收、共享与压力调节'],
    ['治理证据','身份策略、路径判定与独立因果记录']],'系统与应用之间最重要的红线是任务语义不下沉。'),
  s(
   '同样机器塞更多沙箱，不代表交付更划算','密度边界','有效密度必须受完成时间、尾延迟与相邻干扰约束。',[['节省资源','模板、按需加载、暂停与空闲回收'],
    ['新增代价','恢复开销、集中唤醒与共享争用'],
    ['验收口径','同负载同服务目标比较单位任务成本']],'不能只报告沙箱数量而忽略首次可用与恢复完成时间。'),
  s(
   '平台、宿主和应用，各自保留什么？','职责归位','放在哪层由强制收益与调用成本决定，不由名字决定。',[['平台控制面','组织身份、审批、版本、配额与评估基线'],
    ['宿主系统','进程网络隔离、回收和独立行为观测'],
    ['应用Harness','业务规则、上下文选择、终止与结果验收']],'ANOLISA是职责组织样本；单组件成熟度需另行核实。'),
 ]},
 {id:'ch30-interfaces',
  title:'30.4 替换要付出什么',
  scene:'llm-ch30-interfaces',
  sourceUrl:source,steps:[
  s(
   '接口没变，模型换了却开始漏掉中间约束','四个接口','协议兼容不能证明完整任务的行为等价。',[['模型与编排','工具调用合法仍可能做错多步任务'],
    ['编排与承载','Run语义不可绑定某进程内存布局'],
    ['能力与环境','副作用、幂等、恢复覆盖范围必须声明']],'模型、框架、协议与运行后端替换，都要完整Harness回归。'),
  s(
   '解耦不是复杂度消失，而是组合需要被维护','组合验证','交付不仅要有接口，还要有支持组合与升级证据。',[['版本矩阵','模型、框架、协议、运行时独立演进'],
    ['隐式改变','更新不改签名，也可能改变生成行为'],
    ['评估前提','同负载权限与目标验证替换可接受']],'无法说明支持周期、兼容组合与回归方式，解耦仍是风险。'),
  s(
   '标准化先约定什么，不该过早钉死什么？','语义标准','互通、语义一致与证据可比，是三个不同的门槛。',[['六类接口','对象、身份、能力、事件、评估、环境'],
    ['形成机制','上游贡献、多方实现与可复现测评'],
    ['当前缺口','副作用幂等声明与跨框架Run语义仍待收敛']],'先让差异可测量，再谈行为统一；别把一家实现固化成标准。'),
 ]},
 {id:'ch30-autonomy',
  title:'30.5 自治必须可收回',
  scene:'llm-ch30-autonomy',
  sourceUrl:source,steps:[
  s(
   '从建议到跨组织自治，每一步都要补边界与证据','自治阶梯','自主性上限由可撤销范围与可证明范围共同决定。',[['L1–L2','建议与单步批准，动作资源和授权一一对应'],
    ['L3–L4','预算租约与长任务，恢复记录可区分操作阶段'],
    ['L5','跨域委派链可验证，责任归属可审计']],'本章自治L1–L5与第01章运行成熟度L1–L4不是同一标尺。'),
  s(
   '观测到越权，和真正挡住越权，是两回事','强制检验','覆盖所有可用路径、失败拒绝并通过负向测试，才称强制。',[['覆盖路径','入口、凭证、网络、文件、原生工具与后台'],
    ['失败模式','判定服务不可用时也不能放行'],
    ['接入分级','外部强制、包装中介、仅观测、不支持']],'未观察到写入不等于只读，必须验证写路径不可达。'),
  s(
   '同一产品有安全钩子和eBPF，也不能整体称受控','逐项证据','按能力、路径和证据分别描述接入范围。',[['包装器中介','hook受运行时是否绕过影响，需测试覆盖'],
    ['仅观测','eBPF可以独立采集，但本身不负责阻断'],
    ['恢复边界','权限撤回、显式补偿、查询当前事实分别验证']],'日志、网页和工具输出是数据，不能成为扩权依据。'),
 ]},
 {id:'ch30-future',
  title:'30.6 怎样判断进展',
  scene:'llm-ch30-future',
  sourceUrl:source,steps:[
  s(
   '开放问题不能只听新名词，要看什么证据出现','可检验进展','Run语义、跨域授权与副作用声明都需要多实现验证。',[['统一运行','多个框架共享状态语义且宿主可观测约束'],
    ['委派身份','第三方可验证凭证与配套撤销机制'],
    ['动作语义','协议字段确实改变重试、补偿和风险分级']],'有字段定义与运行时真正按字段执行是两层证据。'),
  s(
   '隔离、共享与自进化，什么时候值得信任？','全书落点','共享系统职责是否成立，最终靠强制、独立证据和维护。',[['运行收益','同时公开创建吞吐、空载占用、恢复与隔离'],
    ['共享安全','默认分域与越权检测，同目标比较质量成本'],
    ['变更自治','分级准入、回滚与持续回归不能缺席']],'专用执行域研究有价值，但不能写成通用Agentic OS已落地。'),
 ]},
];


function Overview({select}:{select?:SelectLesson}){
 const q=[['descent','每个应用都做一遍，哪些该下沉？','复用、强制、验证三项判据'],['objects','任务停了，子任务凭证为什么还有效？','Run、租约与三态证据'],['layers','沙箱越多就越省钱吗？','三层分工与真实密度边界'],['interfaces','接口兼容，为什么换模型仍会出错？','支持组合与同条件回归'],['autonomy','能告警，为什么不能叫已经受控？','路径覆盖、失败拒绝与负向测试'],['future','未来怎么判断这是进展还是新名字？','七个开放问题的可核验标志']];
 return <>
  <Heading title="多团队、多框架、多租户，别把相同基础工程造三十次" sub="Agentic OS是正在形成的公共系统职责，不是必须更换内核的产品购买清单"/>
 <Card x={60} y={105} w={680} h={70} title="共享运行对象、可强制边界与统一证据；任务语义仍在应用侧" sub="回到第01章：可靠性不能寄托于模型本身，也不能只靠一个架构名词" hue="lavender"/>
 {q.map((a,i)=>
  <Card key={a[0]} x={i%2?420:55} y={215+Math.floor(i/2)*80} w={325} h={60} title={a[1]} sub={a[2]} active hue={i%2?'sage':'blue'} onClick={()=>select?.('ch30-'+a[0])}/>)}
 <Caption y={478}>往下沉的价值不是“更底层”，而是约束更真实、证据更独立、演进可维护</Caption>
  </>;
}

function Repetition(){return <>
  <Heading title="六种重复工程，跨团队就变成不一致的系统约束" sub="能力重复不是业务差异：计量、恢复、授权与质量验证需要公共语义"/>
 {[
 ['运行对象各不同','线程、进程、图执行都叫一次运行'],['环境成本失控','峰值预留浪费，按均值又集中拥塞'],['动作元数据缺失','副作用、幂等与安全重试靠口头约定'],['上下文冒充状态','摘要遗漏已发生事实与真实继续点'],['授权难以级联撤回','主任务停了，子任务仍持有效凭证'],['证据采集口径不一','跨应用成本与评估无法真正比较'],
 ].map((a,i)=>
  <Card key={a[0]} x={i%2?420:55} y={115+Math.floor(i/2)*110} w={325} h={75} title={a[0]} sub={a[1]} hue={i%2?'peach':'blue'}/>)}
 <Caption y={474}>把这些共性机制复制进每个Harness，只会让维护与证明成本不断累积</Caption>
  </>;}

function Criteria(){return <>
  <Heading title="复用性 AND（强制性 OR 可验证性）" sub="下沉判据不是三项任选一项；业务终止条件和验收标准不满足无价值差异的复用性"/>
 <DiagramZone x={55} y={115} w={260} h={270} title="必须满足：复用性" hue="blue">
  <Card x={80} y={155} w={210} h={80} title="工作区快照 / 创建沙箱" sub="多应用重复，实现差异无业务价值"/>
  <VerdictBadge x={75} y={315} ok={false} text="业务成功标准不下沉"/>
  </DiagramZone>
 <Arrow points={[[315,245],[415,245]]} label="并且"/>
  <DiagramZone x={415} y={115} w={330} h={270} title="至少满足其中一项" hue="sage">
  <Card x={445} y={155} w={270} h={75} title="外部强制" sub="Agent不配合仍受网络或预算限制"/>
  <Card x={445} y={280} w={270} h={75} title="独立验证" sub="外部采集证据而非仅听Agent自报"/>
  </DiagramZone>
  <Caption y={463}>放在平台、宿主服务、容器或内核，由强制收益与成本共同决定</Caption>
  </>;}

function Evolution(){return <>
  <Heading title="平台往下提供公共接口，宿主往上适配Agent负载" sub="两条演进会合于任务、环境、授权和证据；并不必然重构底层计算机制"/>
 <Card x={65} y={120} w={270} h={75} title="平台公共能力下沉" sub="Run / 身份 / 工具 / 治理接口" hue="lavender"/>
  <Card x={465} y={120} w={270} h={75} title="宿主系统承载增强" sub="预热 / 回收 / 隔离 / 压力反馈" hue="blue"/>
 <Arrow points={[[200,195],[200,295],[310,295]]}/>
  <Arrow points={[[600,195],[600,295],[490,295]]}/>
  <Card x={310} y={255} w={180} h={80} title="共享系统职责" sub="运行对象、边界与证据" hue="sage"/>
 <Caption y={403}>独立助手：通过既有OS接口使用系统</Caption>
  <Caption y={432}>服务增强与功能融合：已有工业探索；基础机制颠覆：仍以研究为主</Caption>
  <Caption y={470}>原书的早期组件、预览与alpha样本，是组织方式证据而非稳定能力承诺</Caption>
  </>;}

function Objects(){return <>
  <Heading title="九类对象分三组，但不需要拆成九个产品" sub="Run独立于进程存活，Session表达交互连续性，系统不持有业务成功的定义"/>
 {[
 ['谁在执行',['Agent身份','Run任务运行','Session交互']],['用什么工作',['Workspace','Skill方法资产','Tool / MCP端点']],['受什么约束',['Budget Lease','Policy策略','Evidence证据']],
 ].map(([title,rows],i)=>
  <DiagramZone key={String(title)} x={55+i*245} y={120} w={200} h={290} title={String(title)} hue={i===2?'sage':'blue'}>{(rows as string[]).map((t,j)=>
  <Card key={t} x={75+i*245} y={160+j*78} w={160} h={55} title={t}/>)}</DiagramZone>)}<Caption y={465}>对象有独立身份、生命周期与版本，避免把会话历史或进程状态当整个任务</Caption>
  </>;}

function Lease(){return <>
  <Heading title="一份任务租约，同时限定额度、操作、期限和撤销" sub="把授权与预算一起随任务派生；子任务不得获得超出父租约的影响范围"/>
 <Card x={225} y={110} w={350} h={80} title="Run父租约" sub="限定资源 / 操作集 / 到期时间 / 撤销方式" hue="lavender"/>
 <Arrow points={[[300,190],[300,260],[205,260],[205,300]]}/>
  <Arrow points={[[500,190],[500,260],[595,260],[595,300]]}/>
 <Card x={65} y={300} w={280} h={75} title="子任务A：只读检查" sub="较小范围、较短期限、受父级约束" hue="blue"/>
  <Card x={455} y={300} w={280} h={75} title="子任务B：隔离区修复" sub="限定工作区与预算，不含生产发布" hue="sage"/>
 <Caption y={97}>父任务终止 / 到期 → 级联收回全部派生授权</Caption>
  <Caption y={445}>负向验证：旧凭证、后台任务和子Agent不能继续调用</Caption>
  <Caption y={477}>任务状态结束与权限失效必须分别留下证据</Caption>
  </>;}

function Evidence(){return <>
  <Heading title="快照回退只覆盖文件，不会让远程服务自动恢复" sub="修改配置并重启服务：调用发出后进程崩溃，重跑可能再次影响生产"/>
 {[
 ['计划中','未发出，核对当前授权后可执行'],['已发出','结果未知，先查询远程状态'],['已确认','保留结果，按需要显式补偿'],
 ].map((a,i)=>
  <g key={a[0]}>
  <StepBadge x={155+i*245} y={125} num={i+1}/>
  <Card x={55+i*245} y={170} w={200} h={90} title={a[0]} sub={a[1]} hue={i===1?'peach':'blue'}/>{i<2&&<Arrow points={[[255+i*245,215],[300+i*245,215]]}/>}</g>)}
 <DiagramZone x={95} y={340} w={610} h={85} title="恢复需要的三项输入" hue="sage">
  <Tiny x={215} y={385} w={180} label="操作记录与真实结果"/>
  <Tiny x={430} y={385} w={180} label="幂等键与结果查询"/>
  <Tiny x={620} y={385} w={150} label="显式补偿动作"/>
  </DiagramZone>
  <Caption y={470}>本地回滚不能撤销数据库写入、工单、邮件或远端重启</Caption>
  </>;}

function Layers(){return <>
  <Heading title="三层是职责分工，不是模型运行的三个步骤" sub="虚线区保留在应用：做什么、看到什么、何时停止、凭什么算完成"/>
 <DiagramZone x={55} y={105} w={690} h={75} title="应用Harness：任务语义不下沉" hue="paper" dashed>
  <Tiny x={400} y={145} w={570} label="业务规则 / 上下文策展 / 终止条件 / 结果验收"/>
  </DiagramZone>
 {[
 ['Agent运行服务','Run生命周期 / Session / Workspace / 租约'],['系统承载','轻量创建 / 回收 / 恢复 / 缓存 / 压力反馈'],['治理与证据','身份策略 / 路径判定 / 独立观测 / 操作记录'],
 ].map((a,i)=>
  <DiagramZone key={a[0]} x={75} y={225+i*78} w={650} h={55} title={a[0]} hue={i===2?'sage':'blue'}>
  <text x={405} y={259+i*78} textAnchor="middle" fontSize={13}>{a[1]}</text>
  </DiagramZone>)}<Caption y={480}>上层解决复用，中层决定有效密度，下层保证强制与独立证据</Caption>
  </>;}

function Density(){return <>
  <Heading title="部署密度必须服从任务完成时间与隔离目标" sub="模板共享与暂停回收节省资源，也会引入恢复开销、集中唤醒和资源争用"/>
 <DiagramZone x={55} y={115} w={320} h={280} title="只数沙箱数量" hue="peach">{[0,1,2,3,4,5,6,7,8].map(i=>
  <rect key={i} x={95+(i%3)*83} y={155+Math.floor(i/3)*60} width={65} height={43} rx={7} fill="#f2d8c6" stroke="#65596c"/>)}<Caption x={215} y={367}>集中编译 / 测试 → 排队拥塞</Caption>
  </DiagramZone>
 <DiagramZone x={425} y={115} w={320} h={280} title="同服务目标比较成本" hue="sage">
  <Tiny x={585} y={165} w={270} label="首次可用 / 暂停与恢复时间"/>
  <Tiny x={585} y={235} w={270} label="任务完成 / 尾延迟 / 相邻干扰"/>
  <Tiny x={585} y={305} w={270} label="单位成功任务成本 / 创建吞吐"/>
  </DiagramZone>
  <Caption y={460}>空闲资源占用降低，若让恢复拖慢业务，仍可能是一次负优化</Caption>
  </>;}

function Owners(){return <>
  <Heading title="组织流程由平台定，真实隔离由宿主实施，任务由应用定义" sub="三层不要求都在OS里；跨层调用成本也要小于新增强制性收益"/>
 {[
 ['平台控制面','身份、审批、配额、版本与评估基线','跨多种宿主保持组织口径一致'],['宿主与系统机制','进程、网络、工作区、回收与独立采集','被约束方不配合时仍生效'],['应用Harness','上下文选择、业务规则、终止与验收','系统不决定你的任务怎样才算做完'],
 ].map((a,i)=>
  <DiagramZone key={a[0]} x={55+i*245} y={125} w={200} h={280} title={a[0]} hue={i===2?'lavender':'blue'}>
  <Card x={70+i*245} y={175} w={170} h={90} title={a[1].split('、')[0]} sub={a[1].split('、').slice(1).join(' / ')}/>
  <text x={155+i*245} y={345} textAnchor="middle" fontSize={10}>{a[2]}</text>
  </DiagramZone>)}<Caption y={467}>共享组件可以独立启用，引用早期样本时明确版本成熟度，不按产品整体担保</Caption>
  </>;}

function Interfaces(){return <>
  <Heading title="四个解耦面，都需要语义与证据，不只需要API" sub="不重写任务语义完成替换，再用同一套回归证明行为在可接受范围"/>
 {[
 ['模型 ↔ Harness','协议合法，仍可能漏中间约束'],['Harness ↔ Runtime','Run / Session / Checkpoint语义独立'],['能力 ↔ 协议','副作用、幂等、错误与授权分开'],['Runtime ↔ 环境','快照覆盖什么、不覆盖什么需声明'],
 ].map((a,i)=>
  <Card key={a[0]} x={i%2?425:55} y={125+Math.floor(i/2)*150} w={320} h={100} title={a[0]} sub={a[1]} hue={i%2?'sage':'blue'}/>)}<Caption y={465}>降级模型能返回合法工具调用，不表示完整任务的约束、恢复和结果仍正确</Caption>
  </>;}

function Matrix(){return <>
  <Heading title="可替换性把复杂度转成支持组合和验证责任" sub="模型输出行为也属于兼容范围，不能只测请求响应字段"/>
 <DiagramZone x={55} y={110} w={310} h={290} title="独立演进的版本" hue="lavender">{['模型A / 模型B','框架v1 / 框架v2','协议实现 / 运行后端','驱动 / 系统版本'].map((t,i)=>
  <Tiny key={t} x={210} y={155+i*65} w={255} label={t}/>)}</DiagramZone>
 <Arrow points={[[365,255],[445,255]]}/>
  <DiagramZone x={445} y={110} w={300} h={290} title="必须维护的交付证据" hue="sage">
  <Tiny x={595} y={165} w={250} label="可支持组合 / 生命周期 / 升级路径"/>
  <Tiny x={595} y={245} w={250} label="同负载、同权限、同服务目标"/>
  <Tiny x={595} y={325} w={250} label="完整Harness回归与回退方案"/>
  </DiagramZone>
  <Caption y={465}>没有可复现评估，解耦只是把风险从设计阶段推迟到生产阶段</Caption>
  </>;}

function Standards(){return <>
  <Heading title="能互相调用，只完成了互操作的第一关" sub="先约定可观测字段与声明格式，让差异可以被度量，再逐步收敛行为标准"/>
 {[
 ['协议兼容','请求能被另一实现接收'],['语义一致','错误、重试与状态影响一致'],['证据可比','同口径比较运行与评估结果'],
 ].map((a,i)=>
  <g key={a[0]}>
  <Card x={55+i*245} y={125} w={200} h={90} title={a[0]} sub={a[1]} hue={i===2?'sage':'blue'}/>{i<2&&<Arrow points={[[255+i*245,170],[300+i*245,170]]}/>}</g>)}
 <DiagramZone x={70} y={305} w={660} h={120} title="六类共同接口" hue="lavender">{['运行对象','身份授权','能力描述','事件因果','评估口径','环境契约'].map((t,i)=>
  <Tiny key={t} x={145+i*102} y={365} w={90} label={t}/>)}</DiagramZone>
  <Caption y={475}>上游贡献、多方共建、可复现测评，共同减少私有扩展与重复适配</Caption>
  </>;}

function Autonomy(){return <>
  <Heading title="自治不是越高越好，而是边界与证据同步增加" sub="本章L1–L5是自治标尺，区别于第01章L1–L4运行成熟度"/>
 {[
 ['L1 建议','人执行','建议可追溯'],['L2 单步','动作资源授权','每步批准记录'],['L3 有界','预算操作集','轨迹预算消耗'],['L4 长任务','暂停恢复撤销','操作三态证据'],['L5 跨组织','委派链可验证','跨域责任审计'],
 ].map((a,i)=>
  <g key={a[0]}>
  <rect x={55+i*145} y={225-i*25} width={130} height={175+i*25} rx={10} fill={i%2?'#e6dfef':'#e3ecd9'} stroke="#65596c" strokeWidth={2}/>{a.map((t,j)=>
  <text key={t} x={120+i*145} y={255-i*25+j*42} textAnchor="middle" fontSize={j===0?14:12} fontWeight={j===0?750:500}>{t}</text>)}</g>)}<Caption y={461}>不能撤销又不能证明结果的动作，缺少交给自主执行的工程依据</Caption>
  </>;}

function Enforce(){return <>
  <Heading title="日志能看见不代表系统能拦住：用负向测试拆穿假只读" sub="强制边界须覆盖全部可用路径；判定组件不可用时仍失败即拒绝"/>
 <DiagramZone x={55} y={115} w={320} h={285} title="观测边界" hue="peach">
  <Card x={80} y={155} w={270} h={75} title="采集到写操作 → 事后告警" sub="不能保证阻断实际副作用"/>
  <VerdictBadge x={80} y={310} ok={false} text="未观察到写入 ≠ 写不进去"/>
  </DiagramZone>
 <DiagramZone x={425} y={115} w={320} h={285} title="强制边界" hue="sage">
  <Tiny x={585} y={160} w={270} label="入口 / 凭证 / 网络与DNS"/>
  <Tiny x={585} y={220} w={270} label="文件 / IPC / 子进程 / 原生工具"/>
  <Tiny x={585} y={280} w={270} label="后台任务 / 子Agent / 控制台"/>
  <Tiny x={585} y={345} w={270} label="绕过测试被拒绝 + 判定失败拒绝"/>
  </DiagramZone>
  <Caption y={465}>每条已覆盖路径都要有独立策略来源与采集证据，不能用局部测试担保全部</Caption>
  </>;}

function ProductScope(){return <>
  <Heading title="同一产品的不同能力，也要分别标注控制边界" sub="原书以ANOLISA作样本：安全钩子与eBPF观测承担不同职责"/>
 <Card x={55} y={125} w={320} h={90} title="Agent Sec Core：hook中介" sub="依赖运行时是否绕过钩子，需负向测试" hue="lavender"/>
  <Card x={425} y={125} w={320} h={90} title="AgentSight：eBPF观测" sub="独立采集行为，本身不负责阻断" hue="blue"/>
 <DiagramZone x={85} y={315} w={630} h={110} title="逐项说明纳管范围" hue="sage">
  <Tiny x={190} y={368} w={160} label="属性：强制或观测"/>
  <Tiny x={405} y={368} w={230} label="操作语义 / 实际覆盖路径"/>
  <Tiny x={620} y={368} w={140} label="证据质量"/>
  </DiagramZone>
  <Caption y={466}>包装中介、外部强制、仅观测、不支持四类分清，不按产品名字整体宣称受控</Caption>
  </>;}

function Questions(){return <>
  <Heading title="未来进展先看：约定是否真的改变多个实现的行为" sub="原书开放问题没有公认答案，这里给的是判断信号，不是落地承诺"/>
 {[
 ['Run语义','多框架采用同一任务对象','宿主可观测且可约束非合作框架'],['跨组织身份','委派凭证独立可验证','撤销机制可以跨域生效'],['副作用元数据','幂等、风险与重试声明','运行时实际据此改变恢复行为'],
 ].map((a,i)=>
  <DiagramZone key={a[0]} x={55+i*245} y={125} w={200} h={280} title={a[0]} hue="blue">
  <Card x={70+i*245} y={170} w={170} h={85} title={a[1].slice(0,7)} sub={a[1].slice(7)}/>
  <text x={155+i*245} y={340} textAnchor="middle" fontSize={10.5}>{a[2]}</text>
  </DiagramZone>)}<Caption y={470}>有接口格式不等于已互操作，证据必须覆盖声明、执行与失败路径</Caption>
  </>;}

function Future(){return <>
  <Heading title="把剩余开放问题变成可检验的工程信号" sub="专用执行域可先验证基础机制研究，不能把局部原型描述成成熟通用操作系统"/>
 {[
 ['隔离成本最优点','创建吞吐、空载占用、恢复与隔离一起公开'],['共享状态安全','缓存、记忆、技能默认分域，并可检测越权'],['系统级评估','同负载权限与目标，同时比较质量成本安全'],['自进化变更','分级准入、回滚与持续回归都有可接受规则'],
 ].map((a,i)=>
  <Card key={a[0]} x={i%2?420:55} y={120+Math.floor(i/2)*130} w={325} h={85} title={a[0]} sub={a[1]} hue={i%2?'sage':'blue'}/>)}
 <Tiny x={400} y={440} w={660} label="全书落点：不配合仍能强制 / 效果有独立证据 / 版本演进可维护"/>
  </>;
}
export const pages:IllustrationPages={
 'llm-ch30-overview':[{label:'系统职责问题导读',render:(_,select)=>
  <Overview select={select}/>}],
 'llm-ch30-descent':[
  {label:'六类重复工程的组织矛盾',render:()=> <Repetition/>},
  {label:'系统能力下沉三判据',render:()=> <Criteria/>},
  {label:'平台下沉与宿主增强两条演进',render:()=> <Evolution/>},
 ],
 'llm-ch30-objects':[
  {label:'九类公共管理对象',render:()=> <Objects/>},
  {label:'随任务派生与撤销预算租约',render:()=> <Lease/>},
  {label:'计划发出确认三态恢复证据',render:()=> <Evidence/>},
 ],
 'llm-ch30-layers':[
  {label:'三层职责与应用任务语义边界',render:()=> <Layers/>},
  {label:'承载密度与成功任务成本',render:()=> <Density/>},
  {label:'平台宿主和应用职责归属',render:()=> <Owners/>},
 ],
 'llm-ch30-interfaces':[
  {label:'四个解耦面的行为兼容',render:()=> <Interfaces/>},
  {label:'独立版本组合和验证矩阵',render:()=> <Matrix/>},
  {label:'三层互操作与六类标准接口',render:()=> <Standards/>},
 ],
 'llm-ch30-autonomy':[
  {label:'自治阶梯与新增边界证据',render:()=> <Autonomy/>},
  {label:'强制观测边界负向测试',render:()=> <Enforce/>},
  {label:'同产品不同路径的纳管范围',render:()=> <ProductScope/>},
 ],
 'llm-ch30-future':[
  {label:'运行身份和动作语义开放信号',render:()=> <Questions/>},
  {label:'成本共享评估和自进化开放信号',render:()=> <Future/>},
 ],
};
