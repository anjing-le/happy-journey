import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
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
  '告警都红了，为什么买了 AI 还是找不到真正根因？','运维现场','智能运维先连接数据与责任，再把行动和反馈接上。',[['吉利','异构系统、跨云断点、账号混用挡住根因分析'],
    ['塔斯汀','四套告警统一成事件，诊断必须能被评价'],
    ['畅捷通','基础指标正常，用户体验可能已经故障']],'先治理业务数据，再把发现、研判、行动与结果连成可追踪链路。'),
 ]},
 {id:'ch27-geely',
  title:'27.1 吉利先治数据',
  scene:'llm-ch27-geely',
  sourceUrl:src('geely'),steps:[
  s(
  '报警风暴背后，Agent 连谁是谁都认不清','统一建模','缺少实体关联与数据归属，模型无法替代基础治理。',[['真实约束','多品牌整合，业务系统分布多云与跨机房'],
    ['故障断点','日志分散、调用链缺口、数据库账号混用'],
    ['补齐基础','统一观测数据，再补业务拓扑与责任主体']],'不能把数据根本未采到的问题解释成模型推理能力不足。'),
  s(
  '统一存储之后，还要让数据描述同一个世界','建立信任','UModel 连接实体、关系与观测，企业补齐自有业务。',[['统一数据','把异构日志、指标、调用链汇聚可查'],
    ['理解关系','基础设施自动建模与自有业务补充并行'],
    ['可核验诊断','从现象沿依赖找上游，证据与责任可追溯']],'阿里云基础设施建模能力，不等于企业业务关系已自动齐全。'),
  s(
  '先在测试环境赢得信任，再扩大到高风险现场','研发数据联接','工具上线只是起点，组织规范和共同解决问题才形成信任。',[['真实落地','低风险测试联调先使用，减少跨团队沟通'],
    ['效率目标','一五三零是建设目标，仍需绑定具体测量集'],
    ['未来区分','IDE 集成、代码闭环与全自动值守仍需分阶段确认']],'人员仍负责目标定义、持续优化与复杂情形最终决策。'),
  s('研发与运维打通，先区分已接入与仍在演进的能力','统一告警入口','版本与发布事实是根因定位的重要输入。',[['已接入','云效研发数据已与统一模型打通'],['继续扩展','GitLab、IDE 与 CI/CD 嵌入按计划推进'],['责任保留','一五三零作为目标，复杂取舍由人判断']],'把已存在的数据连接与下一步规划分别列清，按实际查询验证每个接点。'),
 ]},
 {id:'ch27-incidents',
  title:'27.2 塔斯汀告警归并',
  scene:'llm-ch27-incidents',
  sourceUrl:src('tastien'),steps:[
  s(
  '一次数据库故障，四个控制台各发一条消息','区分事件身份','统一事件入口先解决对象、等级与处置路径分散。',[['四套来源','ARMS、CMS、SLS、Prometheus 各有规则'],
    ['统一入口','Webhook 与存量转发汇入 CMS 事件中心'],
    ['通知策略','统一等级，按业务线和严重度订阅路由']],'日常告警链路跑通后，存量规则迁移仍在逐步推进。'),
  s(
  '同一组告警不是同一次故障，两个 ID 不能混','卡片状态演进','归并键决定分组，事件 ID 区分每一次发生。',[['归并条件','等级与资源标签相同，在收敛窗口内合并'],
    ['再次发生','全部恢复后再触发，生成新的 Incident ID'],
    ['等级边界','P1 与 P3 不合并，避免严重信号被稀释']],'归并必须保留等级、资源与发生窗口；恢复后再次发生创建新事件。'),
  s(
  '恢复了一条告警，为什么不能关闭整个事件？','生命周期','卡片原地更新与完整恢复判断，减少刷屏与误关。',[['首次触发','建事件、发卡片，认领人记录到状态'],
    ['持续部分恢复','更新活跃与恢复数量，仍可能有未决告警'],
    ['全部恢复','进入复盘窗口，业务恢复不等于复盘完成']],'活跃告警清零才转恢复；认领、诊断与复盘继续绑定同一事件。'),
 ]},
 {id:'ch27-feedback',
  title:'27.3 诊断反馈与巡检',
  scene:'llm-ch27-feedback',
  sourceUrl:src('tastien'),steps:[
  s(
  '同样问 P1 有多少，今天发生与当前活跃是不同查询','修正误判原因','事件 ID 关联事实快照，精确数字由结构化查询产生。',[['引用卡片','带入本次事件时间线、拓扑与历史根因'],
    ['统计查询','解析等级、状态、时间范围与业务线'],
    ['证据落点','API 参数决定口径，模型负责解释结果']],'不要让模型从零散告警明细自由心算关键统计。'),
  s(
  'AI 建议扩容，真实原因却是配置变更导致短暂重启','巡检技能编排','将上下文、人工根因和诊断评价绑定到同一次事件。',[['先给依据','AI 输出推测根因、证据与建议动作'],
    ['人工确认','记录实际根因，再评价准或不准'],
    ['针对性改进','按服务与告警类型统计，修上下文与策略']],'历史根因是带条件的参考，不能覆盖当前实时证据。'),
  s(
  '把资深 SRE 的步骤放进 Skill，再由 Mission 持续调度','巡检组合','Skill 封装排查路径，Mission 调度持续任务。',[['单项机制','采集、分支判断、结构化诊断与建议'],
    ['持续运行','按业务时段组合 Skill，报告突出异常'],
    ['结果复核','RCA 报告仍由值班确认，修正回流同一事件']],'先在核心交易链路验证，供应链扩展与发布前预判属后续方向。'),
 ]},
 {id:'ch27-observe',
  title:'27.4 畅捷通看用户',
  scene:'llm-ch27-observe',
  sourceUrl:src('chanjet'),steps:[
  s(
  'CPU 全绿，为什么客户已经打不开页面？','应用租户关联','资源健康不能代替多租户 SaaS 的用户体验。',[['原有盲区','域名、接口、页面卡顿常在投诉后才暴露'],
    ['五层观测','基础、中间件、应用、业务、用户体验'],
    ['分级覆盖','核心应用五层全覆盖，按应用等级逐步配置']],'验收先定义用户可用性，不只看基础设施指标。'),
  s(
  '同一应用故障影响哪些租户，必须沿关系找到','四阶段演进','应用、资源、租户三维拓扑将体验信号连回处置对象。',[['统一模型','UModel 把云资源、应用、业务扩展关联'],
    ['用户侧下钻','体验异常定位实例、资源与受影响租户'],
    ['事件归并','同源告警聚合，保留分级和升级机制']],'可见拓扑不等于已获修复权限，行动仍需独立审核。'),
  s(
  'SLA 提升不是换一个模型就多两个九','建设顺序','体系、平台、方法论与 AI 加持是持续工程演进。',[['先打基础','应用分级、多中心、灰度发布与技术债治理'],
    ['再固化方法','预防、感知、定位、止损分别定义时间口径'],
    ['后叠加 AI','巡检诊断与受控执行建立在既有能力之上']],'实验报告 99.9%到 99.995%，不能脱离统计范围与周期外推。'),
 ]},
 {id:'ch27-actions',
  title:'27.5 受控处置与验收',
  scene:'llm-ch27-actions',
  sourceUrl:src('chanjet'),steps:[
  s(
  '巡检发现风险，不应只生成一份没人处理的报告','审核恢复预案','风险发现要有责任团队、修复动作与独立验证。',[['三类巡检','运行风险、数据库红线与变更风险'],
    ['持续任务','按目标调度跨天巡检，保留进展与发现'],
    ['高风险门禁','需要人工确认，工单关闭仍要检查修复证据']],'结论进入工单只是受理层，不能宣称风险已经消除。'),
  s(
  'AI 识别异常，不代表可以直接切换中心','容量研发反馈','场景化预案经人工审核后执行，保留手动兜底。',[['可选动作','隔离租户、限流、降级、切换或扩容'],
    ['核对输入','动作针对当前对象、证据与影响范围'],
    ['执行之后','验证用户侧恢复，不能只看命令退出成功']],'案例现行模式是 AI 感知加人工审核，不是任意操作无人值守。'),
  s(
  '容量预测既要避免浪费，也要防止可用性退化','成本与质量','预测、资源生命周期与故障反馈要共用业务验收底线。',[['预测依据','周期规律、业务增长与突变事件共同输入'],
    ['成本链路','容量风险、生命周期、利用率和成本评分'],
    ['经验前置','复盘沉淀为规则，回到开发和发布检查']],'具体收益是案例报告；迁移时应另定统计口径与对照验证。'),
 ]},
];

function Overview({select}:{select?:SelectLesson}) {
  return <>
    <Heading title="屏幕都红了，先确定谁故障、谁受影响、谁负责" sub="多品牌汽车系统、万店连锁与多租户 SaaS，卡住闭环的位置并不相同"/>
    <ArtifactWindow x={48} y={111} w={704} h={100} title="三种业务约束" hue="peach">
      <SlotTape x={70} y={163} cells={[{text:'跨云数据与身份断点',w:220,hue:'blue'},{text:'四套告警反复刷屏',w:220,hue:'yellow'},{text:'资源绿灯、用户报错',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <Card x={48} y={252} w={332} h={60} title="系统连谁是谁都不知道，怎么归因？" sub="吉利：数据、模型与团队信任" hue="blue" onClick={()=>select?.('ch27-geely')}/>
    <Card x={420} y={252} w={332} h={60} title="四条消息，是四个故障还是一个？" sub="塔斯汀：归并键与发生身份" hue="yellow" onClick={()=>select?.('ch27-incidents')}/>
    <Card x={48} y={336} w={332} h={60} title="配置重启为什么被误判成容量不足？" sub="诊断反馈与专家技能" hue="lavender" onClick={()=>select?.('ch27-feedback')}/>
    <Card x={420} y={336} w={332} h={60} title="CPU 正常，用户为什么进不来？" sub="畅捷通：五层观测与租户影响" hue="peach" onClick={()=>select?.('ch27-observe')}/>
    <Card x={180} y={420} w={440} h={53} title="根因找到了，怎样安全地执行止损？" sub="审核预案、验证恢复、反馈下一次变更" hue="sage" onClick={()=>select?.('ch27-actions')}/>
  </>;
}
function GeelyGaps() {
  return <>
    <Heading title="吉利多品牌整合后，日志和账号都失去归属" sub="跨机房、跨云的数据断点，让同一故障无法沿真实依赖追踪"/>
    <ArtifactWindow x={48} y={117} w={332} h={270} title="品牌 A · 云环境 A" hue="blue">
      <SlotTape x={70} y={173} cells={[{text:'应用日志',w:140,hue:'blue'},{text:'本地 Trace',w:146}]}/>
      <text x={214} y={273} textAnchor="middle" fontSize={14}>缺少跨域调用关联</text>
      <SlotTape x={70} y={317} cells={[{text:'数据库账号 shared',w:286,hue:'peach'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={117} w={332} h={270} title="品牌 B · 云环境 B" hue="lavender">
      <SlotTape x={442} y={173} cells={[{text:'另一个日志平台',w:150,hue:'lavender'},{text:'另一套标签',w:136}]}/>
      <text x={586} y={273} textAnchor="middle" fontSize={14}>无法还原完整上下游</text>
      <SlotTape x={442} y={317} cells={[{text:'数据库账号 shared',w:286,hue:'peach'}]}/>
    </ArtifactWindow>
    <VerdictBadge x={140} y={435} ok={false} text="共享账号出错，却无法确认是哪个服务发起"/>
  </>;
}
function UModel() {
  return <>
    <Heading title="让观测数据指向明确的实体与依赖" sub="先统一查询，再补业务建模；自动识别基础设施不等于读懂全部企业业务"/>
    <ArtifactWindow x={48} y={113} w={704} h={95} title="统一观测入口" hue="blue">
      <SlotTape x={70} y={164} cells={[{text:'日志',w:164,hue:'blue'},{text:'指标',w:164,hue:'yellow'},{text:'调用链',w:164,hue:'sage'},{text:'事件',w:164,hue:'lavender'}]}/>
    </ArtifactWindow>
    <Arrow points={[[400,212],[400,259]]}/>
    <DiagramZone x={48} y={259} w={704} h={205} title="UModel · 实体 / 关系 / 观测" hue="paper">
      <Card x={70} y={299} w={170} h={64} title="业务服务" sub="身份 / Owner / 版本" hue="blue"/>
      <Card x={315} y={299} w={170} h={64} title="数据库资源" sub="账号与具体调用方" hue="yellow"/>
      <Card x={560} y={299} w={170} h={64} title="受影响系统" sub="按依赖追溯传播" hue="peach"/>
      <Arrow points={[[240,331],[315,331]]}/>
      <Arrow points={[[485,331],[560,331]]}/>
      <text x={400} y={422} textAnchor="middle" fontSize={14}>云基础设施自动建模 + 企业补充业务关系与责任</text>
    </DiagramZone>
  </>;
}
function GeelyTrust() {
  return <>
    <Heading title="先一起解决低风险问题，再谈扩大自主范围" sub="团队信任来自共同排障；一五三零是目标，不用目标冒充已达成绩"/>
    <ArtifactWindow x={48} y={119} w={305} h={212} title="测试环境联调" hue="blue">
      <SlotTape x={69} y={174} cells={[{text:'实际问题',w:130,hue:'peach'},{text:'共同排查',w:130,hue:'blue'}]}/>
      <text x={200} y={274} textAnchor="middle" fontSize={14}>开发看到证据与解决路径</text>
    </ArtifactWindow>
    <Arrow points={[[353,224],[447,224]]} label="逐步建信任"/>
    <ArtifactWindow x={447} y={119} w={305} h={212} title="扩大生产协作" hue="sage">
      <SlotTape x={469} y={174} cells={[{text:'受控建议',w:130,hue:'sage'},{text:'人做风险决定',w:130,hue:'yellow'}]}/>
      <text x={600} y={274} textAnchor="middle" fontSize={14}>运维从接工单转向运营环境</text>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={384} w={704} h={83} title="人的持续责任" hue="lavender">
      <SlotTape x={70} y={423} cellH={30} cells={[{text:'定义业务健康目标',w:220},{text:'共建规则与体系',w:220,hue:'lavender'},{text:'复杂情形最终决策',w:216,hue:'yellow'}]}/>
    </ArtifactWindow>
  </>;
}
function GeelyDelivery() {
  return <>
    <Heading title="从线上异常追到代码，先要有实际发布与仓库连接" sub="研发域与运维域通过同一模型关联，已打通的入口与未来扩展分别核验"/>
    <ArtifactWindow x={48} y={115} w={332} h={255} title="已有研发数据连接" hue="sage">
      <SlotTape x={70} y={172} cells={[{text:'云效 → UModel',w:286,hue:'sage'}]}/>
      <text x={70} y={277} fontSize={14}>用变更、机器与代码关联故障</text>
      <text x={70} y={330} fontSize={14}>按有效标识读取实际数据</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={115} w={332} h={255} title="后续集成方向" hue="yellow">
      <SlotTape x={442} y={172} cells={[{text:'GitLab / IDE / CI-CD',w:286,hue:'yellow'}]}/>
      <text x={442} y={277} fontSize={14}>更低门槛嵌入开发现场</text>
      <text x={442} y={330} fontSize={14}>经验沉淀与受确认的恢复命令</text>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={419} w={704} h={54} title="1 分钟发现 / 5 分钟定位 / 30 分钟恢复：作为目标持续量测，不当作已达结果" hue="blue"/>
  </>;
}
function Sources() {
  return <>
    <MetricStrip x={40} items={[{label:'门店规模',value:'10,000+',tone:'neutral'},{label:'SRE 团队',value:'不足 10 人',tone:'yellow'},{label:'独立来源',value:'4 套',tone:'peach'}]}/>
    <IsoCubeBlock x={0} y={0} originX={150} originY={193} dx={2.2} dy={2.1} unit={23} title="ARMS" glyph="server" tone="accent" spec="服务 P99 > 3s"/>
    <IsoCubeBlock x={0} y={0} originX={150} originY={355} dx={2.2} dy={2.1} unit={23} title="SLS" glyph="db" tone="lavender" spec="数据库连接超时"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={193} dx={2.2} dy={2.1} unit={23} title="CMS" glyph="server" tone="yellow" spec="RDS 活跃连接数"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={355} dx={2.2} dy={2.1} unit={23} title="Prom" glyph="cpu" tone="peach" spec="Pod restart > 3"/>
    <ArtifactWindow x={293} y={230} w={214} h={107} title="CMS 2.0 事件中心" hue="sage">
      <text x={400} y={284} textAnchor="middle" fontSize={14}>统一 P1–P4 与资源标签</text>
      <text x={400} y={315} textAnchor="middle" fontSize={12}>按业务线订阅与值班路由</text>
    </ArtifactWindow>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[325.08885599144213,84.91114400855786,0],[360.88457268119896,49.11542731880107,0],[415.88457268119896,104.11542731880107,0],[429.16362887256037,90.83637112743966,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[488.08885599144213,247.91114400855787,0],[523.884572681199,212.11542731880107,0],[465.88457268119896,154.11542731880107,0],[479.16362887256037,140.83637112743966,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[545.0593085526896,-135.05930855268957,0],[522.5426480542942,-112.54264805429415,0],[577.5426480542942,-57.54264805429415,0],[552.7165864791402,-32.71658647914023,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[708.0593085526896,27.940691447310428,0],[685.5426480542942,50.45735194570585,0],[627.5426480542942,-7.542648054294148,0],[602.7165864791402,17.283413520859767,0]]}/>
    <Caption y={442}>同一次慢查询沿连接池传播，四套来源看到不同切面</Caption>
  </>;
}
function GroupIncident() {
  return <>
    <Heading title="归并键相同，恢复后的下一次故障仍是新事件" sub="Group Key 决定哪些信号可以同组；Incident ID 保留一次发生的独立生命"/>
    <ArtifactWindow x={48} y={112} w={704} h={87} title="同一分组条件" hue="yellow">
      <SlotTape x={70} y={153} cellH={31} cells={[{text:'P1',w:100,hue:'peach'},{text:'交易服务',w:186},{text:'集群 / 命名空间',w:224,hue:'blue'},{text:'同收敛窗口',w:146,hue:'yellow'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={260} w={332} h={199} title="10:05 · Incident A" hue="blue">
      <SlotTape x={70} y={315} cells={[{text:'4 条关联告警',w:286,hue:'blue'}]}/>
      <text x={214} y={406} textAnchor="middle" fontSize={14}>全部恢复 → 关闭本次事件</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={260} w={332} h={199} title="14:30 · Incident B" hue="lavender">
      <SlotTape x={442} y={315} cells={[{text:'相同 Group Key 再次触发',w:286,hue:'lavender'}]}/>
      <text x={586} y={406} textAnchor="middle" fontSize={14}>新认领、新时间线、新复盘</text>
    </ArtifactWindow>
    <Arrow points={[[214,203],[214,260]]}/>
      <Arrow points={[[586,203],[586,260]]}/>
    <Caption y={238}>等级不同不归并；同组再次发生也不复用旧事件身份</Caption>
  </>;
}
function Lifecycle() {
  return <>
    <Heading title="一张卡持续更新，不把部分恢复当成全好" sub="一次数据库级联故障：17 条独立消息收束为一张显示 17 条活跃告警的卡片"/>
    <ArtifactWindow x={48} y={116} w={704} h={112} title="飞书事件卡 · 同一 Incident ID" hue="yellow">
      <SlotTape x={70} y={171} cells={[{text:'等级 / 服务 / 资源',w:220},{text:'活跃数 / 恢复数',w:220,hue:'yellow'},{text:'认领人 / 时间戳',w:216,hue:'blue'}]}/>
    </ArtifactWindow>
    <StepBadge x={130} y={283} num={1}/>
      <StepBadge x={310} y={283} num={2}/>
      <StepBadge x={490} y={283} num={3}/>
      <StepBadge x={670} y={283} num={4}/>
    <SlotTape x={48} y={316} cellH={55} cells={[{text:'首次触发',w:174,hue:'blue',sub:'新建事件与消息'},{text:'持续触发',w:174,hue:'yellow',sub:'原地更新活跃数'},{text:'部分恢复',w:174,hue:'peach',sub:'仍有告警未结束'},{text:'全部恢复',w:174,hue:'sage',sub:'进入 72h 复盘窗'}]}/>
    <VerdictBadge x={146} y={434} ok={false} text="恢复一条就关闭，剩余信号从处置视野消失"/>
  </>;
}
function ContextQuery() {
  return <>
    <Heading title="引用卡片取得本次事实，统计问题交给查询参数" sub="让事件身份选对上下文，让结构化接口确定数字的分母"/>
    <ArtifactWindow x={48} y={116} w={704} h={105} title="Reply 告警卡 → Incident ID" hue="blue">
      <SlotTape x={70} y={166} cells={[{text:'本次告警时间线',w:220,hue:'yellow'},{text:'最近 15 分钟拓扑',w:220,hue:'blue'},{text:'该服务历史根因',w:216,hue:'lavender'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={284} w={332} h={174} title="今天发生过的 P1" hue="yellow">
      <text x={70} y={344} fontSize={14}>level=P1 · time=今天</text>
      <SlotTape x={70} y={383} cells={[{text:'活跃',w:143,hue:'peach'},{text:'已恢复也计入',w:143,hue:'sage'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={284} w={332} h={174} title="当前活跃的 P1" hue="peach">
      <text x={442} y={344} fontSize={14}>level=P1 · state=active</text>
      <SlotTape x={442} y={383} cells={[{text:'只取尚未恢复事件',w:286,hue:'peach'}]}/>
    </ArtifactWindow>

    <Caption y={260}>接口返回精确计数，AI 解释查询条件与结果</Caption>
  </>;
}
function Feedback() {
  return <>
    <Heading title="Nacos 推送后重启，却被误判成应该扩容" sub="留下具体事件中的错误与证据，才能针对性修改诊断策略"/>
    <ArtifactWindow x={48} y={114} w={704} h={103} title="本次时间线" hue="blue">
      <SlotTape x={70} y={165} cells={[{text:'配置推送',w:220,hue:'yellow'},{text:'服务短暂重启',w:220,hue:'peach'},{text:'延迟上升',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={275} w={332} h={184} title="诊断输出" hue="peach">
      <text x={70} y={333} fontSize={14}>“实例数不足，建议扩容”</text>
      <VerdictBadge x={70} y={374} ok={false} text="忽略配置变更事件"/>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={275} w={332} h={184} title="反馈记录 · 同一事件" hue="sage">
      <text x={442} y={329} fontSize={13}>human_root_cause: 配置重启</text>
      <text x={442} y={365} fontSize={13}>ai_accuracy: 不准</text>
      <text x={442} y={401} fontSize={13}>service + alert_type: 按类聚合</text>
      <text x={442} y={437} fontSize={13}>修订上下文注入与上游流量判断</text>
    </ArtifactWindow>
    <Arrow points={[[380,360],[420,360]]}/>
  </>;
}
function Skills() {
  return <>
    <Heading title="Skill 写清怎样查，Mission 负责什么时候反复查" sub="连接池排查先区分慢 SQL 占连接，还是上游流量超过池配置"/>
    <ArtifactWindow x={48} y={116} w={332} h={307} title="数据库连接池诊断 Skill" hue="blue">
      <SlotTape x={70} y={171} cells={[{text:'慢 SQL / active / idle / pending',w:286,hue:'blue'}]}/>
      <Arrow points={[[214,217],[214,261]]}/>
      <SlotTape x={70} y={267} cells={[{text:'慢查询阻塞',w:143,hue:'peach'},{text:'上游突发流量',w:143,hue:'yellow'}]}/>
      <text x={214} y={381} textAnchor="middle" fontSize={14}>证据、根因与建议按分支输出</text>
    </ArtifactWindow>
    <ArtifactWindow x={420} y={116} w={332} h={307} title="交易巡检 Mission" hue="sage">
      <SlotTape x={442} y={171} cells={[{text:'Redis',w:94,hue:'sage'},{text:'连接池',w:96,hue:'blue'},{text:'Java / 支付',w:96,hue:'yellow'}]}/>
      <text x={442} y={265} fontSize={14}>11–13 / 17–21 时：每 15 分钟</text>
      <text x={442} y={308} fontSize={14}>其他时段：每小时</text>
      <text x={442} y={381} fontSize={14}>正常折叠，异常突出并由值班确认</text>
    </ArtifactWindow>
    <Caption y={473}>一键 RCA 按服务标签与告警类型匹配组合，修正结果回到同一事件</Caption>
  </>;
}
function FiveLayers() {
  return <>
    <Heading title="用户体验是最上层的真问题，不是 CPU 的别名" sub="畅捷通按业务等级覆盖五层；核心应用必须从机器一直看到终端"/>
    <ArtifactWindow x={48} y={112} w={704} h={350} title="五层采集切面 · 下层正常不能抵消上层故障" hue="blue">
      <SlotTape x={70} y={160} cellH={43} cells={[{text:'① 基础资源',w:170,hue:'sage'},{text:'CPU / 内存 / 磁盘 / 端口 / 网络',w:486}]}/>
      <SlotTape x={70} y={219} cellH={43} cells={[{text:'② 中间件',w:170,hue:'sage'},{text:'Redis / 数据库 / 队列与连接数',w:486}]}/>
      <SlotTape x={70} y={278} cellH={43} cells={[{text:'③ 应用性能',w:170,hue:'yellow'},{text:'GC / 线程 / Pod 时延 / 阻塞',w:486}]}/>
      <SlotTape x={70} y={337} cellH={43} cells={[{text:'④ 业务信号',w:170,hue:'peach'},{text:'数据库连接异常 / OOM / 服务限流',w:486}]}/>
      <SlotTape x={70} y={396} cellH={43} cells={[{text:'⑤ 用户体验',w:170,hue:'peach'},{text:'域名 / 核心接口 / 状态码 / 响应时延',w:486}]}/>
    </ArtifactWindow>
    <Caption y={476}>三类至少前三层，二类加业务层，一类核心应用覆盖全部五层</Caption>
  </>;
}
function Impact() {
  return <>
    <Heading title="从一条用户告警，连回实例、资源和租户" sub="统一图模型承接真实调用关系与业务标签，不靠单一指标猜影响面"/>
    <ArtifactWindow x={245} y={114} w={310} h={80} title="用户侧观察" hue="peach">
      <text x={400} y={169} textAnchor="middle" fontSize={14}>核心接口延迟或状态码异常</text></ArtifactWindow>
    <Arrow points={[[400,198],[400,254]]}/>
    <Card x={288} y={254} w={224} h={69} title="应用服务与实例" sub="调用链 / 变更 / 业务标签" hue="blue"/>
    <Card x={48} y={254} w={174} h={69} title="实际资源" sub="Pod / 数据库 / 网络" hue="yellow"/>
    <Card x={578} y={254} w={174} h={69} title="受影响租户" sub="按业务关系追溯" hue="peach"/>
    <Arrow points={[[288,288],[222,288]]}/>
      <Arrow points={[[512,288],[578,288]]}/>
    <ArtifactWindow x={94} y={387} w={612} h={80} title="关联判定的输入" hue="sage">
      <text x={400} y={442} textAnchor="middle" fontSize={14}>云资源、Kubernetes、应用调用 + CMDB / CI/CD / SOP 自定义关系</text></ArtifactWindow>
    <Arrow points={[[400,327],[400,387]]}/>
  </>;
}
function Stages() {
  return <>
    <Heading title="可用性跃迁，来自体系、平台、方法与 AI 的累积" sub="四阶段对应不同治理底座，不能把多年建设缩成一次换模型"/>
    <ArtifactWindow x={48} y={113} w={704} h={350} title="畅捷通演进记录" hue="lavender">
      <SlotTape x={70} y={164} cellH={48} cells={[{text:'体系建设',w:132,hue:'blue'},{text:'红线 / 多中心 / 灰度 / 人工主导',w:382},{text:'99.9%',w:142,hue:'yellow'}]}/>
      <SlotTape x={70} y={239} cellH={48} cells={[{text:'平台加持',w:132,hue:'blue'},{text:'云原生改造 / 技术债 / 生命周期',w:382},{text:'99.95%',w:142,hue:'yellow'}]}/>
      <SlotTape x={70} y={314} cellH={48} cells={[{text:'方法固化',w:132,hue:'sage'},{text:'0–2–5–10 应急工法 / 全员可执行',w:382},{text:'99.99%',w:142,hue:'sage'}]}/>
      <SlotTape x={70} y={389} cellH={48} cells={[{text:'AI 加持',w:132,hue:'lavender'},{text:'巡检 / 诊断 / 人工审核后执行',w:382},{text:'99.995%',w:142,hue:'sage'}]}/>
    </ArtifactWindow>
    <Caption y={476}>同步看用户可用性、定位与止损时间，保留业务范围和统计窗口</Caption>
  </>;
}
function Tickets() {
  return <>
    <Heading title="风险报告之后，还要有负责人和独立验证" sub="运维巡检、数据库红线与变更检查，都走发现到闭单的连续记录"/>
    <ArtifactWindow x={48} y={116} w={704} h={105} title="持续巡检任务" hue="blue">
      <SlotTape x={70} y={168} cells={[{text:'容量 / 配置 / 依赖',w:220,hue:'blue'},{text:'慢 SQL / 大表 / 连接池',w:220,hue:'yellow'},{text:'变更影响 / 租户行为',w:216,hue:'peach'}]}/>
    </ArtifactWindow>
    <StepBadge x={130} y={281} num={1}/>
      <StepBadge x={310} y={281} num={2}/>
      <StepBadge x={490} y={281} num={3}/>
      <StepBadge x={670} y={281} num={4}/>
    <SlotTape x={48} y={315} cellH={58} cells={[{text:'发现风险',w:174,hue:'peach',sub:'对象与证据'},{text:'工单流转',w:174,hue:'yellow',sub:'责任团队与期限'},{text:'修复执行',w:174,hue:'blue',sub:'动作与实际结果'},{text:'独立验证',w:174,hue:'sage',sub:'风险消除与用户影响'}]}/>
    <ArtifactWindow x={105} y={424} w={590} h={50} title="跨天任务保留目标、进展与发现，不用一条“已完成”覆盖全部过程" hue="paper"/>
  </>;
}
function Recovery() {
  return <>
    <MetricStrip x={40} items={[{label:'识别信号',value:'连接池异常',tone:'peach'},{label:'预案边界',value:'已知高频故障',tone:'yellow'},{label:'执行模式',value:'人工审核',tone:'sage'}]}/>
    <IsoCubeBlock x={0} y={0} originX={165} originY={235} dx={2.4} dy={2.2} unit={25} title="诊断" glyph="model" tone="lavender" spec="证据与租户影响"/>
    <IsoCubeBlock x={0} y={0} originX={635} originY={235} dx={2.4} dy={2.2} unit={25} title="审核" glyph="shield" tone="yellow" spec="对象 / 风险 / 预案"/>
    <ArtifactWindow x={235} y={325} w={330} h={105} title="作业执行与验证" hue="sage">
      <text x={400} y={378} textAnchor="middle" fontSize={14}>限流 / 隔离 / 切换 / 降级 / 扩容</text>
      <text x={400} y={411} textAnchor="middle" fontSize={13}>回查用户侧恢复，保留手动兜底</text>
    </ArtifactWindow>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[362.79056191361394,97.20943808638609,0],[559.0896534380867,-99.08965343808666,0]]}/>
    <IsoFlow originX={0} originY={0} unit={1} arrow active paused points={[[661.6174209354124,-71.61742093541233,0],[676.6174209354124,-56.617420935412326,0],[598.6751345948128,21.324865405187154,0],[613.6751345948128,36.324865405187154,0]]}/>
    <Caption y={477}>审核通过才触发恢复动作；新故障先建立可验证预案，再扩大自动化范围</Caption>
  </>;
}
function Capacity() {
  return <>
    <Heading title="容量预测不只看当前阈值，经验还要回到开发" sub="历史规律、业务增长与突变共同解释风险；资源节省不能牺牲用户可用性"/>
    <ArtifactWindow x={48} y={115} w={332} h={241} title="预测输入" hue="blue">
      <SlotTape x={70} y={168} cells={[{text:'周期峰谷',w:286,hue:'blue'}]}/>
      <SlotTape x={70} y={231} cells={[{text:'业务增长',w:286,hue:'yellow'}]}/>
      <SlotTape x={70} y={294} cells={[{text:'非周期性突变',w:286,hue:'peach'}]}/>
    </ArtifactWindow>
    <Arrow points={[[380,237],[420,237]]}/>
    <ArtifactWindow x={420} y={115} w={332} h={241} title="决策与持续反馈" hue="sage">
      <text x={442} y={180} fontSize={14}>每日容量报告与风险预警</text>
      <text x={442} y={238} fontSize={14}>资源生命周期与利用率</text>
      <text x={442} y={296} fontSize={14}>费用、资源评分和容量缺口</text>
    </ArtifactWindow>
    <ArtifactWindow x={48} y={406} w={704} h={66} title="从运维回到下一次变更" hue="lavender">
      <text x={400} y={455} textAnchor="middle" fontSize={14}>反复出现的慢 SQL → 数据库开发规范 → Code Review 与发布前拦截</text></ArtifactWindow>
  </>;
}
export const pages:IllustrationPages={
  'llm-ch27-overview':[{label:'三类企业运维困境与问题入口',canvas:'2d',render:(_,select)=><Overview select={select}/>}],
  'llm-ch27-geely':[
    {label:'跨品牌日志与共享账号归属断点',canvas:'2d',render:()=> <GeelyGaps/>},
    {label:'统一观测到实体关系与责任模型',canvas:'2d',render:()=> <UModel/>},
    {label:'测试联调建立信任与人的责任',canvas:'2d',render:()=> <GeelyTrust/>},
    {label:'研发数据已有连接与后续目标边界',canvas:'2d',render:()=> <GeelyDelivery/>},
  ],
  'llm-ch27-incidents':[
    {label:'四套告警汇入事件中心沙盘',canvas:'iso',render:()=> <Sources/>},
    {label:'同组不同发生事件身份',canvas:'2d',render:()=> <GroupIncident/>},
    {label:'事件卡四态演进与复盘窗口',canvas:'2d',render:()=> <Lifecycle/>},
  ],
  'llm-ch27-feedback':[
    {label:'事件事实快照与两个查询口径',canvas:'2d',render:()=> <ContextQuery/>},
    {label:'Nacos 重启误判的反馈记录',canvas:'2d',render:()=> <Feedback/>},
    {label:'连接池诊断分支与 Mission 调度',canvas:'2d',render:()=> <Skills/>},
  ],
  'llm-ch27-observe':[
    {label:'五层采集切片与应用分级',canvas:'2d',render:()=> <FiveLayers/>},
    {label:'用户告警到应用资源租户关联',canvas:'2d',render:()=> <Impact/>},
    {label:'四阶段治理能力与可用性记录',canvas:'2d',render:()=> <Stages/>},
  ],
  'llm-ch27-actions':[
    {label:'巡检到责任工单与验证',canvas:'2d',render:()=> <Tickets/>},
    {label:'人工审核后预案执行沙盘',canvas:'iso',render:()=> <Recovery/>},
    {label:'预测输入与容量研发双反馈',canvas:'2d',render:()=> <Capacity/>},
  ],
};
for(const group of Object.values(pages))for(const page of group){
  const draw=page.render;
  page.render=(paused,select)=><g className="golden-ch27"><style>{`.golden-ch27 path[marker-end]{filter:none}.golden-ch27 text[font-size="10.5"],.golden-ch27 text[font-size="10.8"],.golden-ch27 text[font-size="11"],.golden-ch27 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
