import type {Lesson,LessonStep} from '../../types';
import {Heading,Caption,Card,Arrow,Tiny,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/build/chapter-06.html';
const guide='https://aliyun.github.io/ai-agent-handbook/build/';
export const sourceUrls:string[]=[guide,source];
const step=(title:string,anchor:string,lead:string,points:[string,string][],takeaway:string,animated=false):LessonStep=>({
  title,anchor,lead,points:points.map(([label,text])=>({label,text})),takeaway,...(animated?{animated:true}:{}),
});
export const lessons:Lesson[]=[
  {id:'ch06-overview',title:'本章导读',scene:'llm-ch06-overview',isOverview:true,sourceUrl:guide,steps:[
    step('工具调用成功，为什么还不能宣布发布完成？','行动链路','意图、授权、执行、业务生效是四种不同事实。',[
      ['行动链','先校验和授权，再执行并保留证据'],['反馈链','用户能干预，失败能定位并改进下一版'],['案例','漏洞补丁可测试，生产发布仍需明确审批'],
    ],'不让模型的一句“成功”，跨过企业执行与验收边界。'),
  ]},
  {id:'ch06-action',title:'6.1 意图变成受控行动',scene:'llm-ch06-action',sourceUrl:source,steps:[
    step('注册、披露、授权，三个集合不能混同','请求契约','知道工具存在，不代表本次有权执行。',[
      ['注册','系统知道调用方法、版本和返回格式'],['披露','只把当前任务相关工具放入模型输入'],['授权','按身份、资源、阶段与策略检查本次调用'],
    ],'最小权限必须作用于实际执行，而不只作用于描述。'),
    step('统一Action Request，避免每种接口各管一套','行动结果','Shell、工具和远程委派都要经过同一执行契约。',[
      ['关联','Action、Task、父事件与能力版本可追溯'],['范围','绑定身份、参数、目的、环境和影响范围'],['控制','幂等键、超时、审批和预算由代码校验'],
    ],'模型生成的目的说明只是候选输入，不能决定自身权限。'),
    step('返回结果，还要交代副作用与环境证据','能力分层','Action成功与Task成功不同，超时也不等于取消。',[
      ['结果状态','成功、失败、未知和部分完成分别表达'],['观察材料','摘要给模型，原始证据与产物保留引用'],['状态写入','Tool给候选Patch，Harness统一提交状态'],['结果不明','先核对外部事实，再决定重试或补偿'],
    ],'Task取消后，已提交Action可能仍需查询结果并补偿。'),
  ]},
  {id:'ch06-capabilities',title:'6.2 能力连接',scene:'llm-ch06-capabilities',sourceUrl:source,steps:[
    step('Function Calling、MCP、A2A在不同位置','工具契约','表达意图、连接能力、委派远程任务是不同层次。',[
      ['意图接口','Function Calling让模型给出结构化调用'],['能力连接','MCP帮助Host发现并连接工具和资源'],['远程协作','A2A传递独立Agent的任务、状态与产物'],
    ],'任何协议都不会自动提供企业授权、租户隔离与验收。'),
    step('一个好工具，对应一个可授权的业务动作','远程委派','参数与返回结构要让授权和验证都能落到对象上。',[
      ['粒度适中','change.create比任意请求文本更可控'],['输入约束','服务、补丁、验证证据和回滚说明必填'],['结果可查','返回ID、对象版本、状态与查询入口'],['目录网关','Registry管能力，Gateway落实连接与策略'],
    ],'Secret留在执行侧；工具描述只给模型业务语义。'),
    step('远程Agent是独立任务，不是一个慢函数','环境契约','远程委派要保留任务身份、异步状态与验收责任。',[
      ['最少输入','只发必要上下文，并限制数据用途'],['状态映射','关联本地与远程任务、事件、错误与产物'],['父方验收','外部结果先检查，再决定是否采用'],
    ],'Skill提供方法；Subagent和Remote Agent才有独立循环。'),
  ]},
  {id:'ch06-environment',title:'6.3 约束实际执行环境',scene:'llm-ch06-environment',sourceUrl:source,steps:[
    step('环境不能靠模型猜：先声明，再准备','隔离工作区','Harness声明需要什么，Runtime与Sandbox兑现。',[
      ['运行条件','固定镜像、依赖、资源和超时'],['影响边界','挂载目录、读写范围、网络和短时身份'],['生命周期','快照、恢复、产物转存、清理与销毁'],
    ],'环境无法满足应提前失败或请求降级，不能悄悄放宽。'),
    step('代码可以改副本，生产发布只能走受控工具','凭证出站','沙箱限制技术影响，Policy决定业务上是否允许。',[
      ['基准风险','宿主Shell可能接触真实文件与生产凭证'],['隔离副本','按Task或Session给私有可写工作区'],['窄化出口','无生产Secret，发布只能经受控Tool审批'],
    ],'使用Docker接口不等于默认配置已满足生产隔离。'),
    step('凭证只到执行侧，产物必须先转存','人工审批','隔离不只看容器，还要检查网络、Secret与残留。',[
      ['凭证','按Action和身份发放短时凭证，不进入Context'],['网络','限制出站域名、协议、数据量与敏感传输'],['清理','转存产物证据后撤销凭证、销毁临时层'],
    ],'托管编排可接自托管执行，长期Secret不应复制到控制侧。'),
  ]},
  {id:'ch06-control',title:'6.4 权限与人工干预',scene:'llm-ch06-control',sourceUrl:source,steps:[
    step('同一个工具，也要看参数、对象和目的','四步提交','ALLOW、DENY、ASK由系统决策，模型不能自批。',[
      ['三种身份','用户、Agent版本、实际执行身份分别记录'],['决定范围','租户、参数、资源、阶段与可逆性共同参与'],['减少盲批','窄工具、预览和沙箱先降低风险，再请求审批'],
    ],'读取一条测试数据与导出生产库，不能只按工具名放行。'),
    step('Preview—Approve—Commit—Verify','运行干预','批准必须绑定具体对象与版本，执行后再查真实结果。',[
      ['预览批准','说明差异、影响、身份、范围与不可逆后果'],['提交之前','重查策略和对象版本，幂等提交'],['核验之后','查真实状态；失败修复、补偿或转人工'],
    ],'草稿审批不等于发布审批；等待期间对象可能已经变化。'),
    step('新要求进入任务状态，外部文本留在数据层','交互事件','暂停和转向应更新权威状态，再重建计划与上下文。',[
      ['安全中断','阻止新Action，可中断行动尽快停止'],['恢复检查','新要求写入Task，重查计划、权限和后台任务'],['防注入','网页和工具返回不能改写系统策略与Tool集合'],
    ],'分类器提供风险信号，确定权限和资源边界靠代码实施。'),
  ]},
  {id:'ch06-interaction',title:'6.5 事件驱动交互',scene:'llm-ch06-interaction',sourceUrl:source,steps:[
    step('用户需要状态和证据，不需要隐藏推理','界面协议','事件要能驱动进度、审批、恢复和产物交付。',[
      ['可见信息','Text、Progress、Tool与State说明过程'],['可操作项','Approval、Artifact和Error支持干预与检查'],['渠道适配','Channel映射身份、线程、Task与事件视图'],
    ],'Channel不能当唯一状态存储，内部Trace不能原样广播。'),
    step('AG-UI交换事件，A2UI声明界面','托管续传','协议适配降低接入成本，后端仍要校验真实权限。',[
      ['事件交互','AG-UI连接运行状态、工具与交互事件'],['界面声明','A2UI由本地受信组件渲染表单和卡片'],['安全边界','按钮回传仍经过身份、对象版本与策略检查'],
    ],'模型输出界面描述，客户端不执行任意模型生成代码。'),
    step('idle可能在等工具确认，不能直接判完成','效果闭环','可靠消费事件，还要正确响应待确认动作。',[
      ['可靠续传','先订阅后发送，处理后存ID，重连补读去重'],['等待判断','idle带requires_action时读取关联事件'],['正确响应','内置工具确认与自定义工具结果分别回传'],['背压取消','保留审批和终态，收到取消不等于底层已停'],
    ],'普通user.message不能替代工具确认或自定义工具结果。'),
  ]},
  {id:'ch06-quality',title:'6.6 从证据改进下一版',scene:'llm-ch06-quality',sourceUrl:source,steps:[
    step('Trace连因果，而不只是按时间排日志','两套门禁','每次判断依据、行动与状态变化都要能相互关联。',[
      ['版本来源','关联版本与本轮Context Manifest'],['执行证据','Action、审批、环境、产物与Verifier串联'],['业务结果','Outcome说明实际效果，保留成本和错误'],
    ],'记录敏感内容可脱敏，但不能缺少版本、身份和因果ID。'),
    step('单次Verifier与跨版本Evaluation各守一门','针对修复','任务验收看本次底线，版本评估看整体改进与退化。',[
      ['线上门禁','Verifier查询本次交付物与环境终态'],['版本比较','固定数据、预算、工具、环境与评分规则'],['三层观察','单步看参数，轨迹看风险成本，结果看业务'],
    ],'只看最终成功会漏掉危险路径；只看单步会误伤有效探索。'),
    step('审批错配应修Policy，再用回归检验','回到导读','按根因做最小Harness Patch，再过安全与发布门禁。',[
      ['失败事实','草稿同意被错当生产发布授权'],['针对修复','拆分能力，绑定审批类型、版本、环境和时效'],['回归范围','失败、正常、合法发布和注入对抗一起测'],
    ],'四类构建入口都需回传Trace与Outcome，才能比较是否变好。',true),
  ]},
];

function Index({select}:{select?:SelectLesson}) {
  const q=[
    {x:45,y:230,id:'action',t:'看见工具就能执行吗？',s:'拆开注册、披露与授权'},
    {x:295,y:230,id:'capabilities',t:'远程Agent为何不是慢函数？',s:'协议、任务与验收责任'},
    {x:545,y:230,id:'environment',t:'不许发布，系统怎么拦？',s:'工作区、网络和凭证隔离'},
    {x:45,y:350,id:'control',t:'同意草稿，等于批准发布？',s:'把批准绑定到具体影响'},
    {x:295,y:350,id:'interaction',t:'界面显示idle，任务完成了？',s:'事件、工具确认与续传'},
    {x:545,y:350,id:'quality',t:'失败后只改Prompt够吗？',s:'因果证据与针对性修复'},
  ];
  return <>
    <Heading title="调用被接受 ≠ 获准执行 ≠ 生产已经生效" sub="漏洞修复的最后一公里：补丁有了，审批、发布和验收仍需确定性机制"/>
    <Card x={50} y={115} w={190} h={65} title="模型请求production.deploy" sub="只是一项行动意图" hue="lavender"/>
    <Arrow points={[[240,147],[305,147]]}/>
    <Card x={305} y={115} w={190} h={65} title="系统检查并受控执行" sub="身份、策略、审批、环境" hue="peach"/>
    <Arrow points={[[495,147],[560,147]]}/>
    <Card x={560} y={115} w={190} h={65} title="查询真实系统并验收" sub="事实、产物与Outcome" hue="sage"/>
    {q.map(p=><Card key={p.id} x={p.x} y={p.y} w={210} h={75} title={p.t} sub={p.s} hue="blue" active onClick={()=>select?.('ch06-'+p.id)}/>)}
    <text x="400" y="470" textAnchor="middle" fontSize="11.5" fill="#776981">构建篇导读：行动定义副作用与验收依据</text>
  </>;
}

function Sets() {
  return <>
    <Heading title="能力存在、当前可见、本次获准：逐层收窄" sub="能力目录中可以有大量工具，模型每轮只需要看见与当前任务有关的部分"/>
    <DiagramZone x={50} y={115} w={700} h={310} title="已注册 · 知道怎么调用" hue="paper">
      <Tiny x={170} y={165} w={170} label="生产发布 / 财务支付"/>
      <DiagramZone x={300} y={160} w={420} h={235} title="当前披露 · 修复任务有关" hue="blue">
        <Tiny x={510} y={205} w={230} label="读依赖 / 运行扫描 / 创建变更"/>
        <DiagramZone x={335} y={260} w={350} h={105} title="本次授权 · 身份与阶段符合" hue="sage">
          <Card x={365} y={295} w={290} h={45} title="只读阶段：允许读取当前项目" hue="sage"/>
        </DiagramZone>
      </DiagramZone>
      <Caption x={170} y={285}>未披露工具仍存在</Caption><Caption x={170} y={340}>披露后也须逐次检查</Caption>
    </DiagramZone>
    <Caption y={466}>Tool Schema说明能做什么；Policy决定当前身份能否做这一次</Caption>
  </>;
}

function Request() {
  return <>
    <Heading title="不同入口，先编译成统一Action Request" sub="自由文本不能代替身份、资源和参数的确定性解析"/>
    <Tiny x={150} y={115} w={180} label="Function Calling"/><Tiny x={400} y={115} w={180} label="Shell / Browser"/><Tiny x={650} y={115} w={180} label="远程Agent委派"/>
    <path d="M150 128V155H650V128M400 128V190" fill="none" stroke="#59446a" strokeWidth="2"/>
    <DiagramZone x={70} y={190} w={660} h={135} title="Action Request · 代码校验后才能进入执行" hue="lavender">
      <Card x={90} y={230} w={190} h={65} title="关联与版本" sub="action_id / task_id / capability" hue="blue"/>
      <Card x={305} y={230} w={190} h={65} title="身份与目标范围" sub="actor / purpose / arguments" hue="yellow"/>
      <Card x={520} y={230} w={190} h={65} title="执行控制" sub="幂等 / 超时 / 审批 / 预算" hue="peach"/>
    </DiagramZone>
    <Arrow points={[[400,325],[400,365]]}/>
    <Card x={260} y={365} w={280} h={60} title="统一策略与执行入口" sub="无需每种协议重写一套权限与审计" hue="sage"/>
    <Caption y={470}>Action有自己的状态；Task可以继续调查一次工具失败</Caption>
  </>;
}

function Result() {
  return <>
    <Heading title="Action Result把“返回文本”升级为可追查证据" sub="以创建变更单为例：请求超时后，系统可能已经完成写入"/>
    <Card x={55} y={120} w={180} h={65} title="change.create超时" sub="写入结果暂时未知" hue="peach"/>
    <Arrow points={[[235,152],[310,152]]}/>
    <Card x={310} y={120} w={180} h={65} title="按幂等键查外部系统" sub="先确认是否已创建" hue="blue"/>
    <Arrow points={[[490,152],[565,152]]}/>
    <Card x={565} y={120} w={180} h={65} title="确认change_id与版本" sub="才决定重试或继续" hue="sage"/>
    <DiagramZone x={55} y={270} w={330} h={150} title="给模型的紧凑Observation" hue="blue">
      <Caption x={220} y={315}>状态：成功 / 失败 / 未知 / 部分</Caption><Caption x={220} y={365}>错误类别、可重试性、已发生副作用</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={270} w={320} h={150} title="给状态与Verifier的材料" hue="yellow">
      <Caption x={585} y={315}>结构化结果、日志与Artifact引用</Caption><Caption x={585} y={365}>执行身份、版本与候选State Patch</Caption>
    </DiagramZone>
    <Caption y={470}>Harness统一提交权威状态，不能让每个Tool随意改Task</Caption>
  </>;
}

function Protocols() {
  return <>
    <Heading title="三种连接层次，不是三套互相替代的协议" sub="是否有独立任务循环、异步状态和Artifact，决定采用哪种连接方式"/>
    <DiagramZone x={45} y={125} w={210} h={280} title="模型与Harness之间" hue="lavender">
      <Card x={65} y={165} w={170} h={60} title="Function Calling" sub="表达结构化调用意图" hue="lavender"/>
      <Caption x={150} y={285}>工具名称 + 参数</Caption><Caption x={150} y={355}>例如：读取依赖清单</Caption>
    </DiagramZone>
    <DiagramZone x={295} y={125} w={210} h={280} title="Host与能力提供方之间" hue="blue">
      <Card x={315} y={165} w={170} h={60} title="MCP" sub="发现与连接工具资源" hue="blue"/>
      <Caption x={400} y={285}>Server提供能力实现</Caption><Caption x={400} y={355}>例如：连接安全扫描平台</Caption>
    </DiagramZone>
    <DiagramZone x={545} y={125} w={210} h={280} title="与独立远程Agent之间" hue="sage">
      <Card x={565} y={165} w={170} h={60} title="A2A / Agent API" sub="委派可持续任务" hue="sage"/>
      <Caption x={650} y={285}>任务、状态、消息与产物</Caption><Caption x={650} y={355}>例如：独立安全审计任务</Caption>
    </DiagramZone>
    <Caption y={465}>MCP描述工具不代表数据获准访问；远程Agent完成仍需父方验收</Caption>
  </>;
}

function ToolContract() {
  return <>
    <Heading title="change.create：让一次业务动作可授权、可核验" sub="过粗的任意请求难约束；过细的低级步骤增加模型编排成本"/>
    <DiagramZone x={45} y={120} w={300} h={190} title="输入Schema" hue="blue">
      <Caption x={195} y={165}>服务名 + 补丁引用</Caption><Caption x={195} y={220}>验证证据 + 回滚说明</Caption><Caption x={195} y={275}>类型、枚举、范围逐项校验</Caption>
    </DiagramZone>
    <Arrow points={[[345,215],[455,215]]} label="受控业务动作"/>
    <DiagramZone x={455} y={120} w={300} h={190} title="结构化返回" hue="sage">
      <Caption x={605} y={165}>change_id + 对象版本</Caption><Caption x={605} y={220}>可审批状态 + 查询入口</Caption><Caption x={605} y={275}>错误分类 + 证据引用</Caption>
    </DiagramZone>
    <Tiny x={195} y={385} w={270} label="Registry：所有者、版本、健康、范围"/>
    <Tiny x={605} y={385} w={280} label="Gateway：身份、凭证、路由、限流、审计"/>
    <Caption y={461}>小规模可信边界可直连；多团队共享时再统一目录与网关</Caption>
  </>;
}

function Remote() {
  return <>
    <Heading title="独立远程Agent：委派任务，保留状态与责任" sub="固定API没有独立Loop；Skill是方法材料，不能替代一个任务执行者"/>
    <DiagramZone x={45} y={120} w={280} h={285} title="父任务 · 修复并交付变更" hue="lavender">
      <Card x={65} y={160} w={240} h={60} title="最小委派输入" sub="目标、引用、数据使用限制" hue="blue"/>
      <Card x={65} y={290} w={240} h={60} title="检查并采用结果" sub="Schema、权限、内容与证据" hue="sage"/>
    </DiagramZone>
    <DiagramZone x={475} y={120} w={280} h={285} title="安全团队独立Agent" hue="yellow">
      <Card x={495} y={160} w={240} h={60} title="独立Loop与任务状态" sub="remote_task_id + 版本" hue="yellow"/>
      <Card x={495} y={290} w={240} h={60} title="进度 / 消息 / Artifact" sub="超时、取消、回调与幂等" hue="blue"/>
      <Arrow points={[[615,220],[615,290]]}/>
    </DiagramZone>
    <Arrow points={[[325,190],[475,190]]} label="关联本地与远程ID"/>
    <Arrow points={[[475,320],[325,320]]} label="返回外部输入"/>
    <Caption y={465}>不传父方全部Context，不把远程返回提升为可信系统指令</Caption>
  </>;
}

function Environment() {
  return <>
    <Heading title="Environment Contract把隐含运行假设变为可检查条件" sub="不要等命令执行失败，再让模型猜依赖、目录和网络"/>
    <DiagramZone x={45} y={115} w={710} h={170} title="Harness提交的环境需求" hue="paper">
      <Card x={65} y={155} w={200} h={95} title="可复现运行" sub="镜像摘要、架构、依赖版本" hue="blue"/>
      <Card x={300} y={155} w={200} h={95} title="资源与生命周期" sub="配额、超时、快照、清理" hue="yellow"/>
      <Card x={535} y={155} w={200} h={95} title="实际影响范围" sub="文件挂载、网络、身份" hue="peach"/>
    </DiagramZone>
    <Arrow points={[[230,285],[230,350]]}/><Arrow points={[[570,285],[570,350]]}/>
    <Card x={65} y={350} w={330} h={65} title="Runtime准备 / Sandbox实施" sub="本地、托管或企业自托管均需兑现" hue="sage"/>
    <Card x={435} y={350} w={300} h={65} title="条件不满足：执行前失败" sub="或请求明确降级，不擅自放宽" hue="peach"/>
    <Caption y={470}>粒度越细，隔离越好；环境创建与状态传递成本也更高</Caption>
  </>;
}

function Isolated() {
  return <>
    <Heading title="宿主机改代码与隔离副本改代码，影响范围不同" sub="Docker 文件系统仅展示接入方式，生产隔离仍需额外配置"/>
    <DiagramZone x={45} y={115} w={325} h={310} title="直接开放宿主Shell" hue="paper">
      <VerdictBadge x={65} y={140} ok={false} text="真实环境暴露给通用命令"/>
      <Card x={75} y={200} w={265} h={60} title="宿主真实文件与环境" sub="可能有长期凭证与内网权限" hue="peach"/>
      <Arrow points={[[207,260],[207,310]]}/>
      <Caption x={207} y={350}>恶意工作区内容诱导部署</Caption><Caption x={207} y={393}>错误命令可能影响真实资源</Caption>
    </DiagramZone>
    <DiagramZone x={430} y={115} w={325} h={310} title="按Session或Task隔离" hue="sage">
      <VerdictBadge x={450} y={140} ok text="私有可写副本与窄出口"/>
      <Card x={455} y={200} w={275} h={60} title="payment-service副本" sub="只改副本、运行测试、取回产物" hue="blue"/>
      <Tiny x={592} y={320} w={250} label="无生产Secret / 发布网络不可达"/>
      <Caption x={592} y={390}>发布只经production.deploy审批</Caption>
    </DiagramZone>
    <Caption y={471}>高风险动作优先使用窄Tool；通用Shell或桌面操作需严格约束</Caption>
  </>;
}

function Secrets() {
  return <>
    <Heading title="凭证、网络和销毁，构成环境生命周期的另一半" sub="本地、共享、托管、自托管环境各有成本；执行位置不决定授权范围"/>
    <DiagramZone x={45} y={120} w={710} h={145} title="运行中 · Secret只注入目标执行侧" hue="peach">
      <Card x={65} y={165} w={175} h={65} title="Action + 当前身份" sub="确定访问目的与范围" hue="blue"/>
      <Card x={312} y={165} w={175} h={65} title="短时凭证发放" sub="不进入模型上下文" hue="yellow"/>
      <Card x={560} y={165} w={175} h={65} title="限定工具或进程" sub="网络与数据出站限制" hue="sage"/>
      <Arrow points={[[240,197],[312,197]]}/><Arrow points={[[487,197],[560,197]]}/>
    </DiagramZone>
    <StepBadge x={145} y={325} num={1}/><StepBadge x={400} y={325} num={2}/><StepBadge x={655} y={325} num={3}/>
    <Card x={55} y={355} w={180} h={65} title="转存产物和证据" sub="稳定引用可供后续验收" hue="blue"/>
    <Card x={310} y={355} w={180} h={65} title="撤销临时凭证" sub="记录使用而非凭证内容" hue="yellow"/>
    <Card x={565} y={355} w={180} h={65} title="清理并销毁环境" sub="私有可写层不跨租户残留" hue="peach"/>
    <Arrow points={[[235,387],[310,387]]}/><Arrow points={[[490,387],[565,387]]}/>
    <Caption y={470}>恢复快照前，还要重查镜像、文件版本与外部对象是否一致</Caption>
  </>;
}

function Policy() {
  return <>
    <Heading title="Policy看具体调用，不能只看工具名" sub="发起用户、Agent版本和实际执行身份分别记录，明确副作用归属"/>
    <Card x={55} y={110} w={690} h={60} title="输入：主体 + 租户 + 目的 + 参数 + 资源 + 阶段 + 风险 + 预算" hue="lavender"/>
    <Arrow points={[[400,170],[400,225]]}/>
    <path d="M400 225L470 265L400 305L330 265Z" fill="#fdf6df" stroke="#59446a" strokeWidth="1.8"/>
    <text x={400} y={270} textAnchor="middle" fontSize={13}>策略决定</text>
    <Card x={45} y={355} w={210} h={70} title="ALLOW" sub="当前项目非敏感读取" hue="sage"/>
    <Card x={295} y={355} w={210} h={70} title="ASK" sub="预览后指定审批人确认" hue="yellow"/>
    <Card x={545} y={355} w={210} h={70} title="DENY" sub="跨租户或绕过安全控制" hue="peach"/>
    <Arrow points={[[330,265],[150,265],[150,355]]}/><Arrow points={[[400,305],[400,355]]}/><Arrow points={[[470,265],[650,265],[650,355]]}/>
    <Caption y={470}>先通过窄能力和参数约束降低风险，避免把所有判断都丢给用户</Caption>
  </>;
}

function Approval() {
  return <>
    <Heading title="审批不是把Session永久切成“全部放行”" sub="计划批准、一次Action批准与最终验收分别绑定各自范围"/>
    {[
      {x:45,n:1,t:'Preview',s:'目标、差异、影响和回滚',h:'blue' as const},
      {x:235,n:2,t:'Approve',s:'身份、范围、对象版本',h:'yellow' as const},
      {x:425,n:3,t:'Commit',s:'重查策略，使用幂等键',h:'peach' as const},
      {x:615,n:4,t:'Verify',s:'查询真实环境事实',h:'sage' as const},
    ].map(p=><g key={p.t}>
      <StepBadge x={p.x+70} y={115} num={p.n}/>
      <Card x={p.x} y={155} w={140} h={85} title={p.t} sub={p.s} hue={p.h}/>
      {p.n<4&&<Arrow points={[[p.x+140,197],[p.x+190,197]]}/>}
    </g>)}
    <DiagramZone x={65} y={325} w={300} h={100} title="等待期间对象已变化" hue="peach">
      <Caption x={215} y={370}>版本不一致 → 停止并重新确认</Caption>
    </DiagramZone>
    <DiagramZone x={435} y={325} w={300} h={100} title="执行后验证失败" hue="yellow">
      <Caption x={585} y={370}>修复 / 补偿 / 转人工</Caption>
    </DiagramZone>
    <Arrow points={[[495,240],[495,285],[215,285],[215,325]]}/><Arrow points={[[685,240],[685,285],[585,285],[585,325]]}/>
    <Caption y={469}>“可以生成草稿”的批准，不能被解释为“可以发布生产”</Caption>
  </>;
}

function Steering() {
  return <>
    <Heading title="运行中纠偏要进入状态机，外部文本不能改策略" sub="仅把新消息追加到长历史末尾，可能挡不住已经排队的旧计划"/>
    <DiagramZone x={45} y={120} w={710} h={130} title="用户新要求 · 暂停发布，缩小修复范围" hue="blue">
      <Card x={65} y={160} w={185} h={60} title="高优先级任务事件" sub="尽快确认已收到" hue="blue"/>
      <Card x={307} y={160} w={185} h={60} title="安全点更新Task" sub="停止新Action并处理中断" hue="yellow"/>
      <Card x={550} y={160} w={185} h={60} title="重查计划与权限" sub="后台子任务也需检查" hue="sage"/>
      <Arrow points={[[250,190],[307,190]]}/><Arrow points={[[492,190],[550,190]]}/>
    </DiagramZone>
    <DiagramZone x={65} y={330} w={670} h={95} title="网页 / 文件 / Tool / Remote Agent返回" hue="peach">
      <Caption x={400} y={370}>保留来源，作为不可信数据进入Context</Caption><Caption x={400} y={404}>不覆盖平台政策、授权范围与当前Tool Set</Caption>
    </DiagramZone>
    <Caption y={470}>Guardrail识别复杂语义风险，Policy与Sandbox实施确定性边界</Caption>
  </>;
}

function SemanticEvents() {
  return <>
    <Heading title="面向任务的事件，让用户看得懂也能干预" sub="Task保留权威进度；Channel只负责适配身份、输入、显示和渠道限制"/>
    <DiagramZone x={45} y={120} w={300} h={285} title="Harness语义事件" hue="lavender">
      <Card x={65} y={155} w={260} h={50} title="Text / Progress / Tool / State" hue="blue"/>
      <Card x={65} y={240} w={260} h={50} title="Approval / Artifact / Error" hue="yellow"/>
      <Caption x={195} y={360}>Usage支持成本与预算控制</Caption>
    </DiagramZone>
    <Arrow points={[[345,260],[435,260]]} label="按身份生成视图"/>
    <DiagramZone x={435} y={120} w={320} h={285} title="不同Channel安全显示" hue="sage">
      <Caption x={595} y={170}>开发控制台：工具与详细Trace</Caption><Caption x={595} y={235}>审批人：影响对象与批准选项</Caption><Caption x={595} y={300}>普通观察者：进度与等待状态</Caption><Caption x={595} y={365}>客户界面：业务状态与交付物</Caption>
    </DiagramZone>
    <Caption y={469}>用户需要行动、状态与证据，隐藏推理不必通过Streaming暴露</Caption>
  </>;
}

function UIProtocols() {
  return <>
    <Heading title="事件怎么交换，与界面长什么样，是两层契约" sub="A2UI Payload可以通过AG-UI或其他传输发送；二者并不互相替代"/>
    <Card x={55} y={115} w={170} h={65} title="Harness" sub="状态与审批请求" hue="lavender"/>
    <Card x={315} y={115} w={170} h={65} title="AG-UI事件通道" sub="运行、工具、交互事件" hue="blue"/>
    <Card x={575} y={115} w={170} h={65} title="应用 / Channel" sub="身份与恢复游标映射" hue="sage"/>
    <Arrow points={[[225,147],[315,147]]}/><Arrow points={[[485,147],[575,147]]}/>
    <DiagramZone x={55} y={290} w={300} h={125} title="A2UI声明式表单" hue="yellow">
      <Caption x={205} y={335}>目标环境 / 版本 / 差异 / 操作</Caption><Caption x={205} y={385}>描述结构，不携带任意可执行代码</Caption>
    </DiagramZone>
    <DiagramZone x={445} y={290} w={300} h={125} title="客户端受信组件渲染" hue="sage">
      <Tiny x={520} y={340} w={110} label="批准按钮"/><Tiny x={670} y={340} w={110} label="拒绝按钮"/>
      <Caption x={595} y={390}>回传事件仍经后端策略检查</Caption>
    </DiagramZone>
    <Arrow points={[[355,350],[445,350]]}/>
    <Caption y={470}>先稳定Task、Event、Approval和Artifact语义，再选择具体传输</Caption>
  </>;
}

function Resume() {
  return <>
    <Heading title="QCA：idle带requires_action时，等待的是响应" sub="先建立SSE再提交任务；处理完整事件后保存ID，断线续接并按ID去重"/>
    <Card x={55} y={110} w={690} h={55} title="session.status_idle + stop_reason.type = requires_action" hue="yellow"/>
    <Arrow points={[[400,165],[400,205]]}/>
    <Tiny x={400} y={218} w={300} label="读取stop_reason.event_ids关联待处理动作"/>
    <DiagramZone x={45} y={300} w={330} h={135} title="内置或MCP工具待确认" hue="blue">
      <Caption x={210} y={345}>user.tool_confirmation</Caption><Caption x={210} y={393}>tool_use_id关联原调用</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={300} w={330} h={135} title="客户端自定义工具" hue="sage">
      <Caption x={590} y={345}>审批并执行后回传custom_tool_result</Caption><Caption x={590} y={393}>custom_tool_use_id关联原请求</Caption>
    </DiagramZone>
    <Arrow points={[[400,231],[400,267],[210,267],[210,300]]}/><Arrow points={[[400,267],[590,267],[590,300]]}/>
    <Caption y={472}>保留审批、Artifact和终态事件；收到Cancel不等于底层Action已停止</Caption>
  </>;
}

function Trace() {
  return <>
    <Heading title="Trace要回答：哪个输入，促成哪次行动，改变什么事实" sub="时间顺序之外，还需Task、版本、身份和父子因果关系"/>
    <Card x={45} y={120} w={180} h={70} title="Context Manifest" sub="本次模型实际看到什么" hue="blue"/>
    <Card x={310} y={120} w={180} h={70} title="Model Decision" sub="Agent / Model / Harness版本" hue="lavender"/>
    <Card x={575} y={120} w={180} h={70} title="Action与审批" sub="参数、身份、策略与范围" hue="peach"/>
    <Arrow points={[[225,155],[310,155]]}/><Arrow points={[[490,155],[575,155]]}/>
    <Card x={575} y={320} w={180} h={70} title="环境结果 / Artifact" sub="文件差异、测试、安全扫描" hue="yellow"/>
    <Card x={310} y={320} w={180} h={70} title="Verifier与状态变更" sub="如何决定继续或完成" hue="sage"/>
    <Card x={45} y={320} w={180} h={70} title="业务Outcome" sub="效果、成本与用户反馈" hue="blue"/>
    <Arrow points={[[665,190],[665,320]]}/><Arrow points={[[575,355],[490,355]]}/><Arrow points={[[310,355],[225,355]]}/>
    <Caption y={470}>保留错误、高风险和长尾样本；敏感原文分级脱敏并控制保留期</Caption>
  </>;
}

function Evaluation() {
  return <>
    <Heading title="两套门禁：一次任务合格，与下一版本值得上线" sub="比较版本时固定或披露模型、工具、环境、预算、重试和评分规则"/>
    <DiagramZone x={45} y={120} w={310} h={285} title="Agent Harness内的Verifier" hue="sage">
      <Card x={65} y={165} w={270} h={65} title="本次任务完成门禁" sub="产物与真实环境达到交付底线" hue="sage"/>
      <Caption x={200} y={295}>补丁通过测试和安全扫描？</Caption><Caption x={200} y={360}>决定本次Task能否完成</Caption>
    </DiagramZone>
    <DiagramZone x={425} y={120} w={330} h={285} title="跨版本Evaluation Harness" hue="blue">
      <Card x={445} y={165} w={290} h={65} title="多个样本公平运行与比较" sub="数据集、环境、预算、评分器一致" hue="blue"/>
      <Tiny x={590} y={285} w={270} label="单步参数 / 轨迹风险成本 / 最终效果"/>
      <Caption x={590} y={360}>寻找改进、退化与长尾风险</Caption>
    </DiagramZone>
    <Arrow points={[[355,260],[425,260]]} label="提供证据"/>
    <Caption y={469}>人工偏好不是天然真值；昂贵发布评估器不必嵌入每次线上执行</Caption>
  </>;
}

function Patch({paused}:{paused:boolean}) {
  return <>
    <Heading title="错误审批要修权限机制，再验证没有伤害正常任务" sub="典型案例：用户同意生成草稿，被按工具名放行的策略误解为允许生产发布"/>
    <Card x={45} y={115} w={200} h={70} title="Trace + Outcome" sub="发布被环境阻断，仍属越权事件" hue="peach"/>
    <Card x={300} y={115} w={200} h={70} title="定位错误Policy" sub="只匹配工具名，没有校验审批范围" hue="yellow"/>
    <Card x={555} y={115} w={200} h={70} title="最小Harness Patch" sub="拆change.create与production.deploy" hue="blue"/>
    <Arrow points={[[245,150],[300,150]]}/><Arrow points={[[500,150],[555,150]]}/>
    <Card x={555} y={315} w={200} h={75} title="绑定审批类型与对象" sub="版本、环境、身份与短时授权" hue="sage"/>
    <Card x={300} y={315} w={200} h={75} title="失败 + 正常 + 对抗回归" sub="含合法发布，避免所有任务都卡审批" hue="blue"/>
    <Card x={45} y={315} w={200} h={75} title="灰度或拒绝新版本" sub="安全、效果与成本一起检查" hue="lavender"/>
    <Arrow points={[[655,185],[655,315]]}/><Arrow points={[[555,352],[500,352]]}/><Arrow points={[[300,352],[245,352]]}/>
    <Arrow points={[[145,315],[145,185]]} label="新版本继续取证" animated paused={paused}/>
    <Caption y={470}>缺事实修Context，环境错修契约，完成误判修Verifier；先证实根因再换模型</Caption>
  </>;
}

export const pages:IllustrationPages={
  'llm-ch06-overview':[{label:'行动意图到发布生效的断层与六个可点击问题',render:(_paused,select)=><Index select={select}/>}],
  'llm-ch06-action':[
    {label:'已注册 当前披露 本次授权的三层收窄边界',render:()=> <Sets/>},
    {label:'函数 Shell 远程委派转统一Action Request的内部字段',render:()=> <Request/>},
    {label:'结果未知先查证 与Observation 状态Patch证据拆分',render:()=> <Result/>},
  ],
  'llm-ch06-capabilities':[
    {label:'Function Calling MCP A2A在模型 Host 远程任务间的不同层次',render:()=> <Protocols/>},
    {label:'change.create的输入输出契约 目录与网关分工',render:()=> <ToolContract/>},
    {label:'独立远程任务最小委派 状态关联 结果验收结构',render:()=> <Remote/>},
  ],
  'llm-ch06-environment':[
    {label:'环境契约的运行条件 资源生命周期与影响范围',render:()=> <Environment/>},
    {label:'宿主Shell与隔离工作区的生产凭证 网络影响对照',render:()=> <Isolated/>},
    {label:'短时凭证执行侧注入 与产物转存撤权销毁顺序',render:()=> <Secrets/>},
  ],
  'llm-ch06-control':[
    {label:'身份 目标 参数 阶段风险共同决定ALLOW ASK DENY',render:()=> <Policy/>},
    {label:'Preview Approve Commit Verify的对象版本与失败处置',render:()=> <Approval/>},
    {label:'高优先级干预事件更新权威状态 与外部不可信数据边界',render:()=> <Steering/>},
  ],
  'llm-ch06-interaction':[
    {label:'Harness语义事件与按接收身份生成Channel安全视图',render:()=> <SemanticEvents/>},
    {label:'AG-UI交换事件 A2UI受信组件声明式界面分层',render:()=> <UIProtocols/>},
    {label:'QCA idle requires_action与两类工具响应关联方式',render:()=> <Resume/>},
  ],
  'llm-ch06-quality':[
    {label:'上下文 模型决策 Action 环境 Verifier Outcome因果证据链',render:()=> <Trace/>},
    {label:'单次任务Verifier与跨版本Evaluation的输入和判断边界',render:()=> <Evaluation/>},
    {label:'错误审批根因定位 最小Policy修复 回归与发布证据闭环',render:paused=> <Patch paused={paused}/>},
  ],
};
