import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const base='https://aliyun.github.io/ai-agent-handbook/cases/';
const src=(name:string)=>base+'chapter-27/'+name+'.html';
export const sourceUrls=[base,base+'chapter-27/',...['geely','tastien','chanjet'].map(src)];
const s=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string):LessonStep=>({title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway});
export const lessons:Lesson[]=[
 {id:'ch27-overview',
  title:'本章导读',
  scene:'llm-ch27-overview',isOverview:true,
  sourceUrl:base+'chapter-27/',steps:[
  s(
  '告警都红了，为什么买了AI还是找不到真正根因？','运维现场','智能运维先连接数据与责任，再把行动和反馈接上。',[['吉利','异构系统、跨云断点、账号混用挡住根因分析'],
    ['塔斯汀','四套告警统一成事件，诊断必须能被评价'],
    ['畅捷通','基础指标正常，用户体验可能已经故障']],'三家公司提供具体实践，不构成全自动运维的通用承诺。'),
 ]},
 {id:'ch27-geely',
  title:'27.1 吉利先治数据',
  scene:'llm-ch27-geely',
  sourceUrl:src('geely'),steps:[
  s(
  '报警风暴背后，Agent连谁是谁都认不清','数据断点','缺少实体关联与数据归属，模型无法替代基础治理。',[['真实约束','多品牌整合，业务系统分布多云与跨机房'],
    ['故障断点','日志分散、调用链缺口、数据库账号混用'],
    ['补齐基础','统一观测数据，再补业务拓扑与责任主体']],'不能把数据根本未采到的问题解释成模型推理能力不足。'),
  s(
  '统一存储之后，还要让数据描述同一个世界','统一建模','UModel连接实体、关系与观测，企业补齐自有业务。',[['统一数据','把异构日志、指标、调用链汇聚可查'],
    ['理解关系','基础设施自动建模与自有业务补充并行'],
    ['可核验诊断','从现象沿依赖找上游，证据与责任可追溯']],'阿里云基础设施建模能力，不等于企业业务关系已自动齐全。'),
  s(
  '先在测试环境赢得信任，再扩大到高风险现场','信任边界','工具上线只是起点，组织规范和共同解决问题才形成信任。',[['真实落地','低风险测试联调先使用，减少跨团队沟通'],
    ['效率目标','一五三零是建设目标，仍需绑定具体测量集'],
    ['未来区分','IDE集成、代码闭环与全自动值守仍需分阶段确认']],'人员仍负责目标定义、持续优化与复杂情形最终决策。'),
 ]},
 {id:'ch27-incidents',
  title:'27.2 塔斯汀告警归并',
  scene:'llm-ch27-incidents',
  sourceUrl:src('tastien'),steps:[
  s(
  '一次数据库故障，四个控制台各发一条消息','告警汇入','统一事件入口先解决对象、等级与处置路径分散。',[['四套来源','ARMS、CMS、SLS、Prometheus各有规则'],
    ['统一入口','Webhook与存量转发汇入CMS事件中心'],
    ['通知策略','统一等级，按业务线和严重度订阅路由']],'日常告警链路跑通后，存量规则迁移仍在逐步推进。'),
  s(
  '同一组告警不是同一次故障，两个ID不能混','事件身份','归并键决定分组，事件ID区分每一次发生。',[['归并条件','等级与资源标签相同，在收敛窗口内合并'],
    ['再次发生','全部恢复后再触发，生成新的Incident ID'],
    ['等级边界','P1与P3不合并，避免严重信号被稀释']],'5 分钟聚合窗口仅为案例说明，不是所有事件的固定最佳值。'),
  s(
  '恢复了一条告警，为什么不能关闭整个事件？','生命周期','卡片原地更新与完整恢复判断，减少刷屏与误关。',[['首次触发','建事件、发卡片，认领人记录到状态'],
    ['持续部分恢复','更新活跃与恢复数量，仍可能有未决告警'],
    ['全部恢复','进入复盘窗口，业务恢复不等于复盘完成']],'案例保留 72 小时复盘窗口，时长应服从本业务要求。'),
 ]},
 {id:'ch27-feedback',
  title:'27.3 诊断反馈与巡检',
  scene:'llm-ch27-feedback',
  sourceUrl:src('tastien'),steps:[
  s(
  '同样问P1有多少，今天发生与当前活跃是不同查询','统计口径','事件ID关联事实快照，精确数字由结构化查询产生。',[['引用卡片','带入本次事件时间线、拓扑与历史根因'],
    ['统计查询','解析等级、状态、时间范围与业务线'],
    ['证据落点','API参数决定口径，模型负责解释结果']],'不要让模型从零散告警明细自由心算关键统计。'),
  s(
  'AI建议扩容，真实原因却是配置变更导致短暂重启','反馈三元','将上下文、人工根因和诊断评价绑定到同一次事件。',[['先给依据','AI输出推测根因、证据与建议动作'],
    ['人工确认','记录实际根因，再评价准或不准'],
    ['针对性改进','按服务与告警类型统计，修上下文与策略']],'历史根因是带条件的参考，不能覆盖当前实时证据。'),
  s(
  '把资深SRE的步骤放进Skill，再由Mission持续调度','巡检组合','Skill封装排查路径，Mission调度持续任务。',[['单项机制','采集、分支判断、结构化诊断与建议'],
    ['持续运行','按业务时段组合Skill，报告突出异常'],
    ['结果复核','RCA报告仍由值班确认，修正回流同一事件']],'先在核心交易链路验证，供应链扩展与发布前预判属后续方向。'),
 ]},
 {id:'ch27-observe',
  title:'27.4 畅捷通看用户',
  scene:'llm-ch27-observe',
  sourceUrl:src('chanjet'),steps:[
  s(
  'CPU全绿，为什么客户已经打不开页面？','体验盲区','资源健康不能代替多租户SaaS的用户体验。',[['原有盲区','域名、接口、页面卡顿常在投诉后才暴露'],
    ['五层观测','基础、中间件、应用、业务、用户体验'],
    ['分级覆盖','核心应用五层全覆盖，按应用等级逐步配置']],'验收先定义用户可用性，不只看基础设施指标。'),
  s(
  '同一应用故障影响哪些租户，必须沿关系找到','影响范围','应用、资源、租户三维拓扑将体验信号连回处置对象。',[['统一模型','UModel把云资源、应用、业务扩展关联'],
    ['用户侧下钻','体验异常定位实例、资源与受影响租户'],
    ['事件归并','同源告警聚合，保留分级和升级机制']],'可见拓扑不等于已获修复权限，行动仍需独立审核。'),
  s(
  'SLA提升不是换一个模型就多两个九','建设顺序','体系、平台、方法论与AI加持是持续工程演进。',[['先打基础','应用分级、多中心、灰度发布与技术债治理'],
    ['再固化方法','预防、感知、定位、止损分别定义时间口径'],
    ['后叠加AI','巡检诊断与受控执行建立在既有能力之上']],'实验报告99.9%到99.995%，不能脱离统计范围与周期外推。'),
 ]},
 {id:'ch27-actions',
  title:'27.5 受控处置与验收',
  scene:'llm-ch27-actions',
  sourceUrl:src('chanjet'),steps:[
  s(
  '巡检发现风险，不应只生成一份没人处理的报告','工单闭环','风险发现要有责任团队、修复动作与独立验证。',[['三类巡检','运行风险、数据库红线与变更风险'],
    ['持续任务','按目标调度跨天巡检，保留进展与发现'],
    ['高风险门禁','需要人工确认，工单关闭仍要检查修复证据']],'结论进入工单只是受理层，不能宣称风险已经消除。'),
  s(
  'AI识别异常，不代表可以直接切换中心','审核执行','场景化预案经人工审核后执行，保留手动兜底。',[['可选动作','隔离租户、限流、降级、切换或扩容'],
    ['核对输入','动作针对当前对象、证据与影响范围'],
    ['执行之后','验证用户侧恢复，不能只看命令退出成功']],'案例现行模式是AI感知加人工审核，不是任意操作无人值守。'),
  s(
  '容量预测既要避免浪费，也要防止可用性退化','成本与质量','预测、资源生命周期与故障反馈要共用业务验收底线。',[['预测依据','周期规律、业务增长与突变事件共同输入'],
    ['成本链路','容量风险、生命周期、利用率和成本评分'],
    ['经验前置','复盘沉淀为规则，回到开发和发布检查']],'具体收益是案例报告；迁移时应另定统计口径与对照验证。'),
 ]},
];

function Overview({select}:{select?:SelectLesson}){
 const q=[['geely','日志断、账号混，AI凭什么知道谁故障？','吉利：先治理数据，再建立团队信任'],['incidents','四条报警，是四个故障还是同一个？','塔斯汀：归并键与事件身份分开'],['feedback','AI误判了，下次怎么不再同样误判？','塔斯汀：真实根因、评价与Skill反馈'],['observe','底层全绿，为什么用户已经投诉？','畅捷通：五层观测与租户影响面'],['actions','找到根因，凭什么相信自动止损安全？','畅捷通：工单、审核、执行与验证']];
 return <>
  <Heading title="屏幕全红时先别让模型猜，先把事实与责任连起来" sub="汽车多云整合、万店连锁与多租户SaaS：约束不同，可靠闭环都不止一次诊断回答"/>
 <Card x={65} y={105} w={670} h={70} title="观测能看清 → 根因有依据 → 行动受控 → 恢复可核验 → 经验回流" sub="企业实践结果均有具体约束前提，未来规划与已经运行的能力分别标明" hue="lavender"/>
 {q.map((a,i)=>
  <Card key={a[0]} x={i<4?55+(i%2)*365:235} y={220+Math.floor(i/2)*85} w={330} h={60} title={a[1]} sub={a[2]} hue={i%2?'sage':'blue'} active onClick={()=>select?.('ch27-'+a[0])}/>)}
 <Caption y={480}>先理解每例的业务约束，再判断其中哪些机制适合你的系统</Caption>
  </>;
}

function GeelyGaps(){return <>
  <Heading title="吉利：整合多品牌系统，先遇到的不是模型问题" sub="多品牌整合常见痛点：跨云日志断点、调用关系不透明、数据库账号混用"/>
 <DiagramZone x={55} y={115} w={320} h={260} title="原有现场：信号多，关系断" hue="peach">
 <Card x={80} y={155} w={120} h={65} title="品牌A服务" sub="日志在云A"/>
  <Card x={225} y={155} w={120} h={65} title="品牌B服务" sub="日志在云B"/>
 <Arrow points={[[200,188],[225,188]]} dashed/>
  <Tiny x={215} y={290} w={270} label="数据库账号共用 → 无法归属调用方"/>
 </DiagramZone>
 <DiagramZone x={425} y={115} w={320} h={260} title="治理后才有可查的因果" hue="sage">
 <Tiny x={585} y={160} w={270} label="服务身份 / 资源归属 / 调用链补齐"/>
  <Arrow points={[[585,173],[585,235]]}/>
  <Card x={450} y={235} w={270} h={80} title="同一次故障的关联证据" sub="哪些上游、哪个资源、谁负责"/>
 </DiagramZone>
  <Caption y={460}>没有基础治理，无法可靠辨别根因与干扰信号；买工具不能跳过这一步</Caption>
  </>;}

function UModel(){return <>
  <Heading title="统一数据，再用实体与关系解释它们属于谁" sub="治理三步：统一数据、理解数据、持续共建；业务拓扑需要企业补充"/>
 <DiagramZone x={55} y={115} w={200} h={280} title="观测来源" hue="blue">{['日志','指标','调用链','业务数据'].map((t,i)=>
  <Tiny key={t} x={155} y={160+i*60} w={150} label={t}/>)}</DiagramZone>
 <Arrow points={[[255,245],[325,245]]}/>
  <DiagramZone x={325} y={115} w={420} h={280} title="统一模型：实体与依赖关系" hue="sage">
 <Card x={355} y={160} w={140} h={65} title="业务服务" sub="明确身份与责任"/>
  <Card x={575} y={160} w={140} h={65} title="数据库 / 中间件" sub="资源与运行指标"/>
  <Arrow points={[[495,192],[575,192]]}/>
 <Card x={355} y={295} w={140} h={65} title="代码与发布" sub="追溯相关变更"/>
  <Card x={575} y={295} w={140} h={65} title="告警与事件" sub="时间线与证据"/>
  <Arrow points={[[425,225],[425,295]]}/>
  <Arrow points={[[645,225],[645,295]]}/>
 </DiagramZone>
  <Caption y={462}>已打通云效研发数据；GitLab等扩展属于后续演进方向，不写成全部已接通</Caption>
  </>;}

function GeelyTrust(){return <>
  <Heading title="吉利：先在低风险联调中验证，再建立使用信任" sub="团队从接工单转向运营线上环境；不是上线当天就能把决策权整体交给Agent"/>
 <Card x={65} y={120} w={270} h={85} title="测试环境联调" sub="共同解决问题，减少跨团队沟通" hue="blue"/>
  <Arrow points={[[335,162],[465,162]]} label="形成信任"/>
  <Card x={465} y={120} w={270} h={85} title="逐步扩展生产协作" sub="规范、团队适配与受控处置" hue="sage"/>
 <DiagramZone x={80} y={310} w={640} h={110} title="仍由人承担的三项责任" hue="lavender">
  <Tiny x={195} y={365} w={180} label="定义业务健康目标"/>
  <Tiny x={410} y={365} w={180} label="持续优化组织与规则"/>
  <Tiny x={615} y={365} w={160} label="复杂现场最终决策"/>
  </DiagramZone>
 <Caption y={260}>一五三零：1分钟发现 / 5分钟定位 / 30分钟恢复，是目标而非已核实成绩</Caption>
  <Caption y={470}>IDE接入、经验自动沉淀与长期自治按规划评估，不把未来愿景混成当前交付</Caption>
  </>;}

function Sources(){return <>
  <Heading title="塔斯汀：先统一告警对象与等级，再谈AI根因分析" sub="原本四个平台各维护规则、通知与历史，值班者要反复跳控制台拼接时间线"/>
 {['ARMS应用链路','CMS基础资源','SLS业务日志','Prometheus容器'].map((t,i)=>
  <g key={t}>
  <Card x={55+i*180} y={115} w={145} h={65} title={t}/>
  <Arrow points={[[128+i*180,180],[128+i*180,215]]}/>
  </g>)}
 <path d="M128 215H668" fill="none" stroke="#231f1d" strokeWidth="2.1"/><Arrow points={[[668,215],[668,250]]}/>
  <DiagramZone x={55} y={250} w={685} h={115} title="CMS事件中心：等级与资源标签统一" hue="blue">
  <Tiny x={190} y={305} w={210} label="Webhook / 存量事件转发"/>
  <Tiny x={510} y={305} w={330} label="P1–P4分级 / 业务线订阅 / 值班路由"/>
  </DiagramZone>
 <Arrow points={[[400,365],[400,410]]}/>
  <Tiny x={400} y={430} w={360} label="一张事件卡，带身份、状态、资源与认领人"/>
  <Caption y={478}>统一链路已跑通，存量告警规则仍逐步迁移；不要宣称所有规则已集中管理</Caption>
  </>;}

function GroupIncident(){return <>
  <Heading title="归并键相同，不代表上午和下午是同一个故障" sub="Group Key按等级与资源标签决定能否归并，Incident ID标识一次发生"/>
 <Tiny x={400} y={105} w={500} label="示例Group Key：P1 + 交易服务 + 集群A + 命名空间"/>
 <DiagramZone x={55} y={170} w={320} h={220} title="上午10:05：Incident A" hue="blue">
  <Tiny x={215} y={215} w={270} label="同窗口：延迟 / 重启 / 日志 / 连接数"/>
  <Arrow points={[[215,228],[215,295]]}/>
  <Card x={80} y={295} w={270} h={60} title="归并为一次事件" sub="同等级与标签，全部恢复后关闭" hue="sage"/>
  </DiagramZone>
 <DiagramZone x={425} y={170} w={320} h={220} title="下午14:30：Incident B" hue="lavender">
  <Tiny x={585} y={215} w={270} label="同样的归并键，再次触发故障"/>
  <Arrow points={[[585,228],[585,295]]}/>
  <Card x={450} y={295} w={270} h={60} title="新的事件身份" sub="新的认领、处置与复盘时间线"/>
  </DiagramZone>
 <Caption y={452}>P1与P3不混为一个事件；同源归并条件与单次事件身份分开管理</Caption>
  </>;}

function Lifecycle(){return <>
  <Heading title="同一事件原地更新，全部恢复才进入复盘" sub="消息减少不是删除告警事实：卡片持续显示活跃和恢复数量"/>
 {[
 ['首次触发','建Incident并发卡片','认领人和时间写入状态'],['持续触发','同组新告警加入','原地更新，不重复刷屏'],['部分恢复','活跃数量仍大于零','继续处理，避免误关'],['全部恢复','事件转为已恢复','保留复盘入口与评价'],
 ].map((a,i)=>
  <g key={a[0]}>
  <StepBadge x={140+i*175} y={125} num={i+1}/>
  <DiagramZone x={65+i*175} y={180} w={150} h={215} title={a[0]} hue={i===3?'sage':'blue'}>
  <text x={140+i*175} y={235} textAnchor="middle" fontSize={12}>{a[1]}</text>
  <text x={140+i*175} y={315} textAnchor="middle" fontSize={10.5}>{a[2]}</text>
  </DiagramZone>{i<3&&<Arrow points={[[215+i*175,275],[240+i*175,275]]}/>}</g>)}
 <Caption y={460}>业务恢复 ≠ 复盘完成；72 小时窗口是该场景的过程约定</Caption>
  </>;}

function ContextQuery(){return <>
  <Heading title="让API参数决定统计口径，让事件ID决定诊断上下文" sub="“今天发生过的P1”包括已恢复，“当前活跃P1”只取当前未恢复事件"/>
 <Card x={55} y={120} w={240} h={70} title="值班人员引用事件卡片" sub="自动带入Incident ID" hue="blue"/>
  <Arrow points={[[295,155],[385,155]]}/>
  <Card x={385} y={120} w={360} h={70} title="事件事实快照" sub="告警时间线 / 近期拓扑指标 / 历史根因" hue="lavender"/>
 <DiagramZone x={70} y={300} w={660} h={115} title="精确统计走结构化查询" hue="sage">
  <Tiny x={230} y={355} w={275} label="意图 → 等级 / 状态 / 时间 / 业务线"/>
  <Arrow points={[[370,355],[440,355]]}/>
  <Tiny x={580} y={355} w={275} label="事件API真实计数 → 自然语言解释"/>
  </DiagramZone>
 <Caption y={255}>诊断结论引用本次证据；历史经验只能辅助，不应冒充当前事实</Caption>
  <Caption y={470}>查询字段、范围与接口结果可追溯，避免从一堆通知消息中估算业务统计</Caption>
  </>;}

function Feedback(){return <>
  <Heading title="配置推送触发短暂重启，不能靠扩容建议糊弄过去" sub="常见三类误判：上游流量被归到下游、配置抖动误当容量不足、多因素只说负载高"/>
 <Card x={55} y={130} w={205} h={85} title="AI诊断" sub="推测根因 + 引用依据 + 建议动作" hue="lavender"/>
  <Arrow points={[[260,172],[325,172]]}/>
  <Card x={325} y={130} w={205} h={85} title="人工确认实际根因" sub="说明真正发生了什么" hue="sage"/>
  <Arrow points={[[530,172],[595,172]]}/>
  <Card x={595} y={130} w={150} h={85} title="评价准 / 不准" sub="可补充误判说明" hue="peach"/>
 <DiagramZone x={85} y={305} w={630} h={115} title="绑定同一Incident的反馈资产" hue="blue">
  <Tiny x={240} y={360} w={270} label="上下文 / 实际根因 / 诊断评价"/>
  <Tiny x={565} y={360} w={255} label="按service + alert_type统计改进"/>
  </DiagramZone>
 <Caption y={260}>当前时间线里有Nacos变更，先核对重启事实，而不是看到延迟升高就扩容</Caption>
  <Caption y={470}>低可靠场景应留下具体误判样本，推动上下文注入与诊断策略修订</Caption>
  </>;}

function Skills(){return <>
  <Heading title="Skill把专家路径编码，Mission安排什么时候持续运行" sub="一键RCA按服务标签与告警类型选择Skill组合，不是让新人凭空知道每个查询入口"/>
 <DiagramZone x={55} y={115} w={320} h={280} title="Skill内部：连接池诊断例" hue="blue">
  <Tiny x={215} y={165} w={270} label="采集慢SQL与active / idle / pending"/>
  <Arrow points={[[215,178],[215,235]]}/>
  <Card x={80} y={235} w={270} h={85} title="区分慢查询阻塞与上游流量突增" sub="结构化结论、证据与建议操作"/>
  <Caption x={215} y={365}>触发条件、采集顺序与判断分支</Caption>
  </DiagramZone>
 <DiagramZone x={425} y={115} w={320} h={280} title="Mission / 一键RCA编排" hue="sage">
  <Tiny x={585} y={165} w={270} label="周期与时段 → 并行Skill组合"/>
  <Arrow points={[[585,178],[585,235]]}/>
  <Card x={450} y={235} w={270} h={85} title="正常项折叠，异常报告突出" sub="值班确认或修正，再回流反馈"/>
  <Caption x={585} y={365}>巡检长期调度与单次事件诊断分开</Caption>
  </DiagramZone>
  <Caption y={467}>先在交易链路完成验证；其他业务线与变更前预判按后续计划推进</Caption>
  </>;}

function FiveLayers(){return <>
  <Heading title="畅捷通：看见机器不够，还要看见用户正在经历什么" sub="多租户SaaS的指标陷阱：资源正常，域名、接口或页面已经异常"/>
 {[
 ['基础资源','CPU / 内存 / 磁盘 / 网络'],['中间件','Redis / 数据库 / 队列'],['应用性能','GC / 线程 / Pod延迟'],['业务信号','连接异常 / 限流 / 内存错误'],['用户体验','域名 / 核心接口 / 状态码与时延'],
 ].map((a,i)=>
  <g key={a[0]}>
  <rect x={90} y={110+i*63} width={620} height={47} rx={9} fill={i===4?'#dfead8':'#e5eaf3'} stroke="#65596c"/>
  <text x={190} y={139+i*63} textAnchor="middle" fontSize={14} fontWeight={750}>{a[0]}</text>
  <text x={470} y={139+i*63} textAnchor="middle" fontSize={13}>{a[1]}</text>
  </g>)}
 <Caption y={465}>三类应用至少前三层，二类加业务层，一类核心应用覆盖五层：来自案例分级约定</Caption>
  </>;}

function Impact(){return <>
  <Heading title="把用户侧异常连回应用、资源与受影响租户" sub="统一图模型容纳云产品、Kubernetes、应用与企业自定义业务关系"/>
 <Card x={285} y={110} w={230} h={65} title="核心接口错误率 / 延迟异常" sub="从用户视角发现问题" hue="peach"/>
  <Arrow points={[[400,175],[400,240]]}/>
 <Card x={285} y={240} w={230} h={75} title="应用服务与实例" sub="结合调用链、发布与业务上下文" hue="blue"/>
 <Arrow points={[[285,277],[215,277]]}/>
  <Card x={55} y={240} w={160} h={75} title="资源瓶颈" sub="Pod / 数据库 / 网络" hue="lavender"/>
 <Arrow points={[[515,277],[585,277]]}/>
  <Card x={585} y={240} w={160} h={75} title="受影响租户" sub="标签与业务关联" hue="sage"/>
 <Tiny x={400} y={400} w={600} label="同源事件归并 + 分级升级 + 根因证据 → 受控处置的输入"/>
  <Caption y={468}>应用、资源、租户可关联不等于有权执行修改；可观测性与行动权限分别验收</Caption>
  </>;}

function Stages(){return <>
  <Heading title="四个阶段，先把体系与方法做实，再叠加AI" sub="可用性数字来自案例报告，不意味着只升级模型就能复现其结果"/>
 {[
 ['体系建设','分级与红线','多中心与灰度','人工为主'],['平台加持','云原生改造','治理技术债','平台承载规则'],['方法固化','预防 / 感知','定位 / 止损','全员可执行'],['AI加持','巡检与诊断','审核后执行','反馈沉淀规则'],
 ].map((a,i)=>
  <g key={a[0]}>
  <rect x={60+i*175} y={210-i*25} width={155} height={195+i*25} rx={12} fill={i===3?'#dfead8':'#e5eaf3'} stroke="#65596c" strokeWidth={2}/>{a.map((t,j)=>
  <text key={t} x={138+i*175} y={244-i*25+j*39} textAnchor="middle" fontSize={j===0?14:12} fontWeight={j===0?750:500}>{t}</text>)}</g>)}
 <Caption y={465}>案例报告SLA从99.9%到99.995%；移植时必须明确业务范围、统计周期与停机口径</Caption>
  </>;}

function Tickets(){return <>
  <Heading title="巡检之后接工单、责任与验证，报告才不会石沉大海" sub="风险巡检、数据库红线扫描、变更风险识别，是案例的三类持续预防任务"/>
 {[
 ['发现风险','定时巡检 / 配置与趋势检查'],['流转工单','责任团队 / 对象 / 证据引用'],['修复处置','高风险先确认，记录真实执行'],['独立验证','风险消除与用户影响复核'],
 ].map((a,i)=>
  <g key={a[0]}>
  <StepBadge x={145+i*170} y={125} num={i+1}/>
  <Card x={65+i*170} y={180} w={155} h={95} title={a[0]} sub={a[1]} hue={i===3?'sage':'blue'}/>{i<3&&<Arrow points={[[220+i*170,227],[235+i*170,227]]}/>}</g>)}
 <DiagramZone x={95} y={350} w={610} h={75} title="验收分层" hue="lavender">
  <Caption x={400} y={395}>工单已建 ≠ 动作已执行 ≠ 风险已消除 ≠ 业务恢复</Caption>
  </DiagramZone>
  <Caption y={474}>跨天、跨周巡检要保留目标、进展与发现，不能只用一个“已完成”覆盖整个闭环</Caption>
  </>;}

function Recovery(){return <>
  <Heading title="AI感知加人工审核，不是任意场景都能无人切换" sub="案例将已识别高频故障映射为预定义预案，同时保留人工手动兜底"/>
 <Card x={55} y={120} w={200} h={75} title="异常事实与影响范围" sub="租户、连接池、节点或下游状态" hue="blue"/>
  <Arrow points={[[255,157],[325,157]]}/>
  <Card x={325} y={120} w={200} h={75} title="匹配受控预案" sub="隔离 / 限流 / 切换 / 降级 / 扩容" hue="lavender"/>
 <Arrow points={[[525,157],[595,157]]}/>
  <Card x={595} y={120} w={150} h={75} title="人工审核" sub="核对对象与实际影响" hue="yellow"/>
 <Arrow points={[[670,195],[670,330],[555,330]]}/>
  <Card x={305} y={290} w={250} h={80} title="执行并验证用户侧恢复" sub="命令成功只是动作层证据" hue="sage"/>
 <Caption x={170} y={315}>极端场景仍保留</Caption>
  <Caption x={170} y={355}>人工手动执行通道</Caption>
  <Caption y={465}>远期自愈目标需与现行人工审核边界分开，不扩张为全场景自动修复承诺</Caption>
  </>;}

function Capacity(){return <>
  <Heading title="从容量预判到研发规范，运维结果要回到下一次变更" sub="资源不足影响可用性，过量预留也浪费；两者必须共用业务服务目标"/>
 <DiagramZone x={55} y={115} w={300} h={280} title="预测输入" hue="blue">
  <Tiny x={205} y={165} w={250} label="历史周期峰谷"/>
  <Tiny x={205} y={235} w={250} label="业务增长趋势"/>
  <Tiny x={205} y={305} w={250} label="非周期性突变"/>
  </DiagramZone>
 <Arrow points={[[355,255],[445,255]]}/>
  <DiagramZone x={445} y={115} w={300} h={280} title="决策与反馈" hue="sage">
  <Tiny x={595} y={165} w={250} label="容量报表 / 风险预警"/>
  <Tiny x={595} y={235} w={250} label="生命周期 / 利用率 / FinOps"/>
  <Tiny x={595} y={305} w={250} label="故障模式 → 研发规则与发布检查"/>
  </DiagramZone>
 <Caption y={462}>单一企业的可用性数据受限于自身底座；迁移时另验资源浪费、容量缺口与用户可用性是否同时改善</Caption>
  </>;}

export const pages:IllustrationPages={
 'llm-ch27-overview':[{label:'三个运维现场的问题入口',render:(_,select)=>
  <Overview select={select}/>}],
 'llm-ch27-geely':[
  {label:'吉利异构观测与身份断点',render:()=> <GeelyGaps/>},
  {label:'吉利统一模型与业务共建',render:()=> <UModel/>},
  {label:'吉利低风险信任与目标边界',render:()=> <GeelyTrust/>},
 ],
 'llm-ch27-incidents':[
  {label:'塔斯汀四套告警统一入口',render:()=> <Sources/>},
  {label:'归并键和事件生命周期身份',render:()=> <GroupIncident/>},
  {label:'同一事件更新与恢复复盘',render:()=> <Lifecycle/>},
 ],
 'llm-ch27-feedback':[
  {label:'事件上下文和结构化统计口径',render:()=> <ContextQuery/>},
  {label:'真实根因与诊断评价反馈',render:()=> <Feedback/>},
  {label:'专家技能与长期巡检编排',render:()=> <Skills/>},
 ],
 'llm-ch27-observe':[
  {label:'畅捷通用户体验五层监测',render:()=> <FiveLayers/>},
  {label:'应用资源租户三维影响分析',render:()=> <Impact/>},
  {label:'体系平台方法与AI演进',render:()=> <Stages/>},
 ],
 'llm-ch27-actions':[
  {label:'巡检到工单与修复验证',render:()=> <Tickets/>},
  {label:'审核后执行预案与人工兜底',render:()=> <Recovery/>},
  {label:'容量预测成本与研发反馈',render:()=> <Capacity/>},
 ],
};
