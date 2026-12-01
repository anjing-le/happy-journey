import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,IsoCubeBlock,IsoFlow,DiagramZone,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';
const base='https://aliyun.github.io/ai-agent-handbook/optimization/';
const src=(slug:string)=>base+'chapter-18/'+slug+'.html';
export const sourceUrls=[base,base+'chapter-18.html',...['overview','flywheel-platform','agentloop-overview','agentloop-ingestion','agentloop-evaluation','agentloop-experiment','agentloop-experience'].map(src)];
// 文案结构与每页图解逐项配对，来源链接指向具体子专题。
export const lessons: Lesson[] = [
  { id: "ch18-overview", title: "本章导读", scene: "llm-ch18-overview", isOverview: true,
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/overview.html",
    steps: [
      { title: "不是又改了一版 Prompt，而是证明改动值得采用", anchor: "核验业务结果",
        lead: "飞轮连接事实、标准、候选与实际生效的版本。",
        points: [
          {"label":"真实困境","text":"工具都成功，用户却仍收到错误结果"},
          {"label":"两条反馈","text":"既改 Agent，也要校准数据与评判标准"},
          {"label":"最小起步","text":"选一个能核验的业务问题跑完一轮"},
        ], takeaway: "经验入库、实验得分、线上生效是不同阶段。" },
    ] },
  { id: "ch18-loop", title: "18.1 调优先闭一轮", scene: "llm-ch18-loop",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/agentloop-overview.html",
    steps: [
      { title: "退款接口没报错，任务为何还是办错了？", anchor: "沿任务转一轮",
        lead: "技术成功不等于目标达成，结果与代价要一起核验。",
        points: [
          {"label":"结果问题","text":"是否识别正确订单、满足规则并实际退款"},
          {"label":"过程问题","text":"是否重复查询、重复提交或省掉必要验证"},
          {"label":"归因顺序","text":"先排环境与供给控制，再判断模型能力"},
        ], takeaway: "部分步骤完成不能换算为完整任务成功。" },
      { title: "同一次任务，如何从运行记录连到有效改动？", anchor: "先补操作步骤",
        lead: "Pipeline 生产样本，实验执行候选，发布确认生效。", animated: true,
        points: [
          {"label":"数据主干","text":"Trace 组织成轨迹，再加工成可复用样本"},
          {"label":"评判标准","text":"业务复核与评估器校准形成另一条反馈"},
          {"label":"版本闭环","text":"候选经同条件实验，再进入应用发布"},
        ], takeaway: "保存一个版本不意味着运行中的 Agent 已经使用它。" },
      { title: "先补齐客服漏掉的操作步骤，不先造大平台", anchor: "核对采集入口",
        lead: "一次闭环应留下题库、标准、实验结果与采集管线。",
        points: [
          {"label":"找真实题","text":"从用户追问与轨迹确认遗漏步骤"},
          {"label":"固定判据","text":"业务人员把必需操作写成题目级标准"},
          {"label":"比较再用","text":"新版重做同批题，同时检查正常题退化"},
        ], takeaway: "别只留下改过的 Prompt，下一次升级还得重新验收。" },
    ] },
  { id: "ch18-ingestion", title: "18.2 采集到完整事实", scene: "llm-ch18-ingestion",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/agentloop-ingestion.html",
    steps: [
      { title: "接入方式不同，都要验收关键因果链", anchor: "检查旁路上报",
        lead: "按 Agent 形态选择采集成本，别把标准协议当完整保证。",
        points: [
          {"label":"已有集成","text":"通用 Agent 与框架可利用已有语义埋点"},
          {"label":"自研存量","text":"高代码注解或 eBPF 按条件补充采集"},
          {"label":"共同验收","text":"模型、工具、异步父子关系与输出齐全"},
        ], takeaway: "可见细节取决于框架暴露与实际采集，不是模型内心。" },
      { title: "客服正常回答，但控制台没有数据", anchor: "隔离追踪上下文",
        lead: "Pilot 旁路上报，hooks 必须在实际 Agent 目录生效。", animated: true,
        points: [
          {"label":"实际链路","text":"Claude Code hooks 发送到 Pilot 再上报"},
          {"label":"归属鉴权","text":"Service Name 区分应用，License Key 鉴权"},
          {"label":"验证方法","text":"测试新请求，展开模型与工具链路核对"},
        ], takeaway: "核对实际配置目录与本轮新请求，逐项展开模型、工具和异步关系。" },
      { title: "有一条 Trace，不代表异步子任务没有断链", anchor: "写清评分细项",
        lead: "环境标识、父子关系和业务染色必须一起验收。",
        points: [
          {"label":"环境隔离","text":"生产预发区分应用标识或 workspace"},
          {"label":"双链路冲突","text":"上下文键独立恢复，两种 TraceId 显式关联"},
          {"label":"业务染色","text":"需跨异步检索时捕获上下文并传播标识"},
        ], takeaway: "宙斯实践按需收敛插桩范围，避免基础 Span 淹没任务。" },
    ] },
  { id: "ch18-evaluation", title: "18.3 把好坏变成标准", scene: "llm-ch18-evaluation",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/agentloop-evaluation.html",
    steps: [
      { title: "答案听起来很好，如何指出具体缺了什么？", anchor: "分开定义执行",
        lead: "Rubric 把业务要求变成逐项可检查的判据。",
        points: [
          {"label":"结果与过程","text":"任务完成和路径质量都要覆盖"},
          {"label":"规则来源","text":"AI 可起草，业务人员仍需确认要求"},
          {"label":"单列底线","text":"隐私等硬门禁不能淹没在加权总分中"},
        ], takeaway: "分数须关联解释、证据与 Rubric 版本。" },
      { title: "评分定义可复用，运行任务决定评哪些数据", anchor: "低分先做复核",
        lead: "裁判定义怎么评，评估任务决定何时评谁。",
        points: [
          {"label":"选择裁判","text":"规则用 Code，语义用 LLM，查证用 Agent"},
          {"label":"变量映射","text":"输入、输出与轨迹对应正确字段"},
          {"label":"执行配置","text":"历史或持续评估，明确采样比例与数量上限"},
        ], takeaway: "百分百采样同时设上限，不代表全量历史都已覆盖。" },
      { title: "低分是调查线索，不能直接算线上事故", anchor: "适配内网调用",
        lead: "评估结果要回到证据与人工复核，再沉淀失败题。",
        points: [
          {"label":"分数解释","text":"检查 decision、原因与证据是否一致"},
          {"label":"波动诊断","text":"重复试评观察稳定性，先校准评分标准"},
          {"label":"样本回流","text":"确认问题后进入测试与回归，不只记总分"},
        ], takeaway: "评估器也会误判，样本与判据都可以被修订。" },
    ] },
  { id: "ch18-experiment", title: "18.4 同条件验证改动", scene: "llm-ch18-experiment",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/agentloop-experiment.html",
    steps: [
      { title: "云端调度，内网执行，不等于所有数据都不出网", anchor: "逐题映射判据",
        lead: "本地平台调用 Agent，云端仍接收配置与实验记录。",
        points: [
          {"label":"控制执行分离","text":"云端管理实验，本地适配有状态 Agent"},
          {"label":"调用适配","text":"先建 Session，再发消息并获取最终响应"},
          {"label":"数据边界","text":"明确哪些记录上报、鉴权和脱敏由谁落实"},
        ], takeaway: "内网执行位置不能证明评估数据完全留在内网。" },
      { title: "功能介绍题与操作教程题，不该共用一张细则", anchor: "新旧重新执行",
        lead: "题目级 Rubric 让低分对应到具体能力缺口。",
        points: [
          {"label":"数据集加列","text":"每道题写自己的 rubric 和参考答案"},
          {"label":"裁判变量","text":"评估器接收 rubric 并输出结构化明细"},
          {"label":"实验绑定","text":"映射新输出与本题标准，绑定明确版本"},
        ], takeaway: "先固定尺子，再比较版本；不要只给旧回答重新打分。" },
      { title: "均分升高，关键题退化仍应挡住发布", anchor: "核验经验召回",
        lead: "同题、同标准比较新执行，兼顾质量、成本和延迟。",
        points: [
          {"label":"固定条件","text":"数据集、评估器、映射与业务条件可追溯"},
          {"label":"逐题下钻","text":"观察版本趋势与正常题是否退化"},
          {"label":"准出后验","text":"关键题通过后灰度，并确认新版本实际生效"},
        ], takeaway: "定时触发记录只证明回测启动，不能替代执行与验收。" },
    ] },
  { id: "ch18-experience", title: "18.5 经验注入先消融", scene: "llm-ch18-experience",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/agentloop-experience.html",
    steps: [
      { title: "历史经验来自哪里，怎样才真进了本轮输入？", anchor: "拆因素做消融",
        lead: "经验可自动挖掘，但召回仍要来源、权限与相关条件。",
        points: [
          {"label":"挖掘资产","text":"从成功失败轨迹提取经验，保留来源 Trace"},
          {"label":"运行接入","text":"Skill 白名单、凭证与会话工具权限需满足"},
          {"label":"宁缺毋滥","text":"无相关经验就不注入，不盲目扩大权限"},
        ], takeaway: "自动生成经验不等于经验已生效，更不等于一定有益。" },
      { title: "少走几步只是线索，要拆因素证明收益", anchor: "质量代价对照",
        lead: "以无经验为基线，分别检验召回、数量、位置与护栏。",
        points: [
          {"label":"参数因素","text":"阈值与 top 数量影响漏召回和噪声"},
          {"label":"表达因素","text":"摘要、条件、结论限长，历史经验不是指令"},
          {"label":"验收结果","text":"先看任务质量不退，再比耗时与成本"},
        ], takeaway: "阈值、条数、位置和摘要逐项试验，用本业务同题对照选组合。" },
      { title: "经验减少探索以后，必要的核验仍要保留", anchor: "核对本轮读取",
        lead: "同题质量不退，节省的耗时和成本才值得采用。",
        points: [
          {"label":"固定条件","text":"无经验基线与候选使用同任务、同版本、同判据。"},
          {"label":"一起核对","text":"答案与证据完整，再看耗时、Token、调用与成本。"},
          {"label":"实践边界","text":"客服实验验证经验注入；宙斯当前先落地观测评估回归。"},
        ], takeaway: "保留逐题对照和拒绝退化的门槛，过时或不相关的经验不注入。" },
    ] },
  { id: "ch18-zeus", title: "18.6 宙斯一线复盘", scene: "llm-ch18-zeus",
    sourceUrl: "https://aliyun.github.io/ai-agent-handbook/optimization/chapter-18/flywheel-platform.html",
    steps: [
      { title: "要求重新读文档，却拿旧上下文冒充最新", anchor: "消费六项返回",
        lead: "最新结论必须关联本轮读取或明确有效版本。",
        points: [
          {"label":"错误现场","text":"有请求和回答，没有新的文档读取记录"},
          {"label":"改进机制","text":"刷新要求触发读取，答案绑定本次证据"},
          {"label":"核验方法","text":"读取失败要明说，回归覆盖更新与失败场景"},
        ], takeaway: "回答可信不代表已重新读取权威来源。" },
      { title: "六次工具查询成功，交付却说六项都没找到", anchor: "留下长期资产",
        lead: "委派结束后核对结构化结果，不能只相信子任务摘要。",
        points: [
          {"label":"真实经过","text":"子任务已查 6 项，摘要却自相矛盾"},
          {"label":"交付缺口","text":"主任务没汇总标题、状态与负责人"},
          {"label":"补齐机制","text":"逐项比对数量字段，失败清单只收真实失败"},
        ], takeaway: "完成状态、工具成功与用户拿到完整结果要分别验收。" },
      { title: "一次修复留下哪些长期质量资产？", anchor: "沿轨迹找证据",
        lead: "测试、回归、基准与后训练数据承担不同责任。",
        points: [
          {"label":"先复现","text":"问题进入测试集，修复确认后进入回归集"},
          {"label":"再稳定","text":"代表性人工审核样本形成长期基准"},
          {"label":"后训练","text":"适合提升能力的高质量样本另行加工"},
        ], takeaway: "修复完成后加入回归，带来源、判据与版本，持续阻止相同缺陷复发。" },
    ] },
];

function Overview({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="这次改了 Prompt，下一版还会把同一个坑踩一遍吗？" sub="客服实践与 1688 宙斯：把事实、标准、候选实验与实际采用接成闭环" />
      <ArtifactWindow x={54} y={105} w={692} h={88} title="两个反馈对象都要改进" hue="yellow">
        <SlotTape
          x={78}
          y={151}
          cellH={31}
          cells={[
            { text: "Agent：答案 / 工具 / 行为", w: 320, hue: "blue" },
            { text: "判断方法：数据 / Rubric / 评估器", w: 320, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Card x={54} y={231} w={325} h={61} title="工具成功，为什么用户还没拿到结果？" sub="18.1 从一个问题转完一轮" hue="blue" onClick={() => select?.("ch18-loop")} />
      <Card x={421} y={231} w={325} h={61} title="有 Trace，为什么异步子任务仍会断？" sub="18.2 采集与因果关联验收" hue="yellow" onClick={() => select?.("ch18-ingestion")} />
      <Card x={54} y={319} w={325} h={61} title="这个低分，到底漏了哪一项要求？" sub="18.3 标准、变量与复核" hue="sage" onClick={() => select?.("ch18-evaluation")} />
      <Card x={421} y={319} w={325} h={61} title="换版本后，怎样排除尺子变松了？" sub="18.4 同题同标准的新执行" hue="lavender" onClick={() => select?.("ch18-experiment")} />
      <Card x={54} y={407} w={325} h={61} title="经验加进去，真的省事还是带偏？" sub="18.5 召回与消融实验" hue="peach" onClick={() => select?.("ch18-experience")} />
      <Card x={421} y={407} w={325} h={61} title="文档没刷新、六项结果丢失怎么查？" sub="18.6 宙斯真实交付漏洞" hue="blue" onClick={() => select?.("ch18-zeus")} />
    </>
  );
}
function Loop({ step, paused }: { step: number; paused: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="接口返回成功，还没有回答退对哪笔、退了多少" sub="业务目标与实际状态必须对应；过程里省掉必要核验也会得到看似顺利的回答" />
        <ArtifactWindow x={54} y={113} w={325} h={280} title="只看技术结束" hue="peach">
          <SlotTape
            x={77}
            y={163}
            cellH={39}
            cells={[
              { text: "调用已完成", w: 139, hue: "sage" },
              { text: "HTTP 返回正常", w: 139, hue: "sage" },
            ]}
          />
          <Caption x={216} y={271}>
            订单是否正确？
          </Caption>
          <Caption x={216} y={314}>
            政策是否满足？
          </Caption>
          <Caption x={216} y={357}>
            这些仍然未知
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={421} y={113} w={325} h={280} title="把目标逐项对上实际结果" hue="sage">
          <SlotTape
            x={444}
            y={163}
            cellH={39}
            cells={[
              { text: "用户目标", w: 139, hue: "blue" },
              { text: "订单与金额", w: 139, hue: "yellow" },
            ]}
          />
          <Caption x={583} y={271}>
            查订单 → 核政策
          </Caption>
          <Caption x={583} y={314}>
            核金额 → 查退款状态
          </Caption>
          <Caption x={583} y={357}>
            证据支持最终答复
          </Caption>
        </ArtifactWindow>
        <Caption y={474}>结果和代价一起看：重复查询、重复提交与缺少验证，是不同的问题</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="一次运行留下事实，下一次改动必须带着新证据回来" sub="同一任务身份贯穿轨迹、样本、评分、实验输出与版本记录" />
        <ArtifactWindow x={54} y={112} w={294} h={116} title="执行事实 → 样本" hue="blue">
          <Caption x={201} y={171}>
            input / output / trajectory
          </Caption>
          <Caption x={201} y={207}>
            Pipeline 保留来源与业务字段
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={452} y={112} w={294} h={116} title="样本 → 判据" hue="yellow">
          <Caption x={599} y={171}>
            rubric / evidence / decision
          </Caption>
          <Caption x={599} y={207}>
            人工可以修正材料与尺子
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={452} y={321} w={294} h={116} title="候选 → 重新执行" hue="lavender">
          <Caption x={599} y={380}>
            同题比较新旧输出与过程
          </Caption>
          <Caption x={599} y={416}>
            质量、耗时、成本一起检查
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={54} y={321} w={294} h={116} title="发布 → 新任务事实" hue="sage">
          <Caption x={201} y={380}>
            版本真正进入运行环境
          </Caption>
          <Caption x={201} y={416}>
            新反馈继续流入同一条链
          </Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [352, 170],
            [444, 170],
          ]}
          animated
          paused={paused}
        />
        <Arrow
          points={[
            [599, 232],
            [599, 313],
          ]}
          animated
          paused={paused}
        />
        <Arrow
          points={[
            [444, 379],
            [352, 379],
          ]}
          animated
          paused={paused}
        />
        <Arrow
          points={[
            [201, 313],
            [201, 232],
          ]}
          animated
          paused={paused}
        />
        <Caption y={477}>评估结果可反馈数据与标准，实验不通过的候选不进入应用发布</Caption>
      </>
    );
  return (
    <>
      <Heading title="客服能解释评估，却没教会用户把任务建起来" sub="先用一个可核验问题完成闭环，再扩场景、周期任务和自动化" />
      <ArtifactWindow x={54} y={111} w={692} h={105} title="用户：如何做评估？　旧答复：评估用于衡量 Agent 质量" hue="peach">
        <Caption y={176}>缺少操作：准备数据、选择评估器、配置映射、查看结果</Caption>
      </ArtifactWindow>
      <SlotTape
        x={78}
        y={277}
        cellH={43}
        cells={[
          { text: "业务确认必需步骤", w: 214, hue: "yellow" },
          { text: "补 Skill / 知识 / Prompt", w: 214, hue: "lavender" },
          { text: "新旧版本同题再做", w: 214, hue: "sage" },
        ]}
      />
      <ArtifactWindow x={54} y={365} w={692} h={69} title="这轮留下：真实题库 + 评分规则 + 对照结果 + 持续采集管线" hue="sage">
        <Caption y={420}>也测试“有哪些功能”等正常题，防止只修投诉题却伤到常规回答</Caption>
      </ArtifactWindow>
      <Caption y={474}>业务人员确认要求，应用团队修改，测试运营持续检查新版本</Caption>
    </>
  );
}
const point = (x: number, y: number): [number, number, number] => [(y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)), (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)), 0];
function Ingestion({ step, paused }: { step: number; paused: boolean }) {
  if (step === 0)
    return (
      <>
        <Heading title="接入点跟着 Agent 形态选，采到的细节仍要逐项验收" sub="OTel 关联模型、工具与调用；协议统一不能补出没有暴露或没有采集的内容" />
        <ArtifactWindow x={54} y={113} w={325} h={125} title="通用 Agent / 框架" hue="blue">
          <SlotTape
            x={77}
            y={162}
            cellH={38}
            cells={[
              { text: "已有专用集成", w: 139, hue: "blue" },
              { text: "SDK 关键位置采集", w: 139, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <ArtifactWindow x={421} y={113} w={325} h={125} title="高代码 / 存量组件" hue="yellow">
          <SlotTape
            x={444}
            y={162}
            cellH={38}
            cells={[
              { text: "注解关键逻辑", w: 139, hue: "yellow" },
              { text: "eBPF 按条件观测", w: 139, hue: "lavender" },
            ]}
          />
        </ArtifactWindow>
        <DiagramZone x={54} y={305} w={692} h={116} title="本轮验收：同一执行的完整因果主干" hue="sage">
          <SlotTape
            x={78}
            y={350}
            cellH={38}
            cells={[
              { text: "输入与最终输出", w: 214, hue: "blue" },
              { text: "模型 / 工具入参与返回", w: 214, hue: "yellow" },
              { text: "异步父子与来源标识", w: 214, hue: "sage" },
            ]}
          />
        </DiagramZone>
        <Caption y={474}>先用一条已知任务验收模型和工具记录，再扩到失败、多轮与子任务</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="业务链路继续响应，hooks 把事件送到旁路 Pilot" sub="客服实践采用 Claude Code hooks；Service Name 标应用，License Key 负责上报鉴权" />
        <IsoCubeBlock x={0} y={0} originX={170} originY={225} unit={25} dx={2} dy={2} title="客服 Agent" glyph="model" spec="实际配置目录的 hooks" />
        <IsoCubeBlock x={0} y={0} originX={620} originY={225} unit={25} dx={2} dy={2} title="业务工具" glyph="server" spec="照常执行与返回" tone="sage" />
        <IsoCubeBlock x={0} y={0} originX={170} originY={390} unit={25} dx={2} dy={2} title="Pilot" glyph="server" spec="旁路采集与上报" tone="accent" />
        <IsoCubeBlock x={0} y={0} originX={620} originY={390} unit={25} dx={2} dy={2} title="轨迹空间" glyph="db" spec="按应用接收新记录" tone="lavender" />
        <IsoFlow originY={280} unit={25} points={[point(218, 250), point(572, 250)]} arrow active paused={paused} label="业务执行" />
        <IsoFlow originY={280} unit={25} points={[point(125, 270), point(86, 270), point(86, 415), point(122, 415)]} arrow active paused={paused} />
        <IsoFlow originY={280} unit={25} points={[point(218, 415), point(572, 415)]} arrow active paused={paused} label="鉴权后的事件上报" />
        <Caption y={474}>核对 settings 生效后发新请求，展开模型与工具记录；采集故障也要监测</Caption>
      </>
    );
  return (
    <>
      <Heading title="双套追踪上下文互相覆盖，会把子任务接到错误父级" sub="宙斯的条件：内部 Tracing 与 ARMS 同时基于 OTel；异步传播和跨系统 ID 要明确" />
      <ArtifactWindow x={54} y={112} w={325} h={256} title="冲突现场" hue="peach">
        <SlotTape
          x={77}
          y={160}
          cellH={36}
          cells={[
            { text: "内部父 Span", w: 139, hue: "blue" },
            { text: "ARMS 父 Span", w: 139, hue: "yellow" },
          ]}
        />
        <Arrow
          points={[
            [216, 207],
            [216, 251],
          ]}
          label="共用恢复键"
        />
        <Card x={77} y={275} w={279} h={62} title="子任务挂错父级 / 出现断链" hue="peach" />
      </ArtifactWindow>
      <ArtifactWindow x={421} y={112} w={325} h={256} title="独立捕获与恢复" hue="sage">
        <SlotTape
          x={444}
          y={160}
          cellH={36}
          cells={[
            { text: "内部 Context key", w: 139, hue: "blue" },
            { text: "ARMS Context key", w: 139, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={444}
          y={275}
          cellH={36}
          cells={[
            { text: "恢复自己的父链", w: 139, hue: "sage" },
            { text: "日志映射两套 TraceID", w: 139, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={420}>生产 / 预发标识隔开；按需传播 Baggage，并在异步切换前捕获上下文</Caption>
      <Caption y={474}>收敛非必要插桩范围，检查步骤齐全、嵌套正确、业务染色不丢失</Caption>
    </>
  );
}
function Evaluation({ step }: { step: number }) {
  return (
    <>
      <Heading title={["“回答得好”要拆到本题能检查的具体动作", "裁判定义可以复用，评估任务决定这次评谁", "低分先回到证据复核，再判断该改 Agent 还是尺子"][step]} sub="同一份输入、输出、轨迹与 Rubric 版本，支撑可解释的评分" />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={116} title="题目：AgentLoop 如何做评估？" hue="blue">
            <SlotTape
              x={78}
              y={159}
              cellH={39}
              cells={[
                { text: "准备数据", w: 160, hue: "sage" },
                { text: "选择评估器", w: 160, hue: "sage" },
                { text: "配置变量映射", w: 160, hue: "peach" },
                { text: "查看评估结果", w: 160, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={290} w={692} h={129} title="逐项输出：命中 / 缺失 + 证据 + 理由" hue="yellow">
            <Caption y={349}>结果质量：操作能否照着执行？　过程质量：依据是否来自真实材料？</Caption>
            <Caption y={392}>隐私、安全等硬门槛单独判，不被加权平均冲淡</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={325} h={274} title="Evaluator · 怎么评" hue="lavender">
            <SlotTape x={77} y={163} cellH={34} cells={[{ text: "Code / LLM / Agent", w: 278, hue: "lavender" }]} />
            <Caption x={216} y={252}>
              Rubric + 输出 schema
            </Caption>
            <Caption x={216} y={304}>
              score / reason / evidence
            </Caption>
            <Caption x={216} y={353}>
              裁判与规则版本固定
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={113} w={325} h={274} title="Task · 何时评哪些记录" hue="blue">
            <SlotTape x={444} y={163} cellH={34} cells={[{ text: "应用 / 环境 / 时间窗", w: 278, hue: "blue" }]} />
            <Caption x={583} y={252}>
              历史一次 / 持续新增
            </Caption>
            <Caption x={583} y={304}>
              采样比例 + 数量上限
            </Caption>
            <Caption x={583} y={353}>
              input / output / trajectory 映射
            </Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={105} title="宙斯线上巡检 · 任务完成度不高于 0.6 的候选" hue="yellow">
            <SlotTape
              x={78}
              y={158}
              cellH={37}
              cells={[
                { text: "72 条待复核", w: 214, hue: "yellow" },
                { text: "31 个有效问题", w: 214, hue: "peach" },
                { text: "26 个修复后通过回归", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 225],
              [400, 271],
            ]}
            label="人工对照实际过程与判据"
          />
          <ArtifactWindow x={54} y={290} w={692} h={127} title="分流处理，而非把每条低分都登记成故障" hue="paper">
            <SlotTape
              x={78}
              y={340}
              cellH={40}
              cells={[
                { text: "真实缺口 → 测试集", w: 214, hue: "peach" },
                { text: "记录缺失 → 补数据", w: 214, hue: "blue" },
                { text: "裁判误判 → 校准", w: 214, hue: "yellow" },
              ]}
            />
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>{step === 2 ? "同一版本反复评分波动，先检查歧义和证据；不要让均值掩盖系统性误判" : "业务确认黄金要求，AI 可起草；Code 处理明确规则，复杂核验再引入 Agent"}</Caption>
    </>
  );
}
function Experiment({ step }: { step: number }) {
  return (
    <>
      <Heading title={["内网调用 Agent，实验记录仍按配置回传云端", "不同题目需要不同的判据，字段要一路映射到裁判", "新旧版本重新做同一批题，才有可比较的新结果"][step]} sub="实验把候选真正执行一遍；评估定义、数据版本和业务条件一起固定" />
      {step === 0 ? (
        <>
          <DiagramZone x={54} y={113} w={250} h={310} title="云端控制" hue="lavender">
            <ArtifactWindow x={77} y={160} w={204} h={111} title="实验计划 / 大盘" hue="lavender">
              <Caption x={179} y={220}>
                Dataset 与版本记录
              </Caption>
              <Caption x={179} y={252}>
                指定空间与 region
              </Caption>
            </ArtifactWindow>
            <Caption x={179} y={355}>
              专用凭证与最小访问范围
            </Caption>
          </DiagramZone>
          <DiagramZone x={426} y={113} w={320} h={310} title="内网执行" hue="blue">
            <ArtifactWindow x={449} y={160} w={274} h={111} title="本地实验执行器" hue="blue">
              <Caption x={586} y={220}>
                建 Session → 发消息
              </Caption>
              <Caption x={586} y={252}>
                等待并取得最终响应
              </Caption>
            </ArtifactWindow>
            <Caption x={586} y={355}>
              先单题验证有状态适配
            </Caption>
          </DiagramZone>
          <Arrow
            points={[
              [307, 200],
              [418, 200],
            ]}
            label="取计划"
          />
          <Arrow
            points={[
              [418, 380],
              [307, 380],
            ]}
            label="提交实验记录"
          />
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={113} w={692} h={153} title="Dataset 新增 rubric 列 · 两题分别保存评分细项" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={34}
              cells={[
                { text: "有哪些功能？", w: 214, hue: "blue" },
                { text: "功能覆盖 / 概念边界", w: 428, hue: "yellow" },
              ]}
            />
            <SlotTape
              x={78}
              y={215}
              cellH={34}
              cells={[
                { text: "如何做评估？", w: 214, hue: "blue" },
                { text: "数据 / 裁判 / 映射 / 结果", w: 428, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 273],
              [400, 315],
            ]}
            label="dataset.rubric → evaluator.rubric"
          />
          <ArtifactWindow x={54} y={336} w={692} h={87} title="裁判输出 · 本题规则绑定新版本输出" hue="lavender">
            <SlotTape
              x={78}
              y={379}
              cellH={29}
              cells={[
                { text: "rubric_id", w: 160, hue: "lavender" },
                { text: "score", w: 160, hue: "yellow" },
                { text: "reason", w: 160, hue: "blue" },
                { text: "item_scores", w: 160, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={111} w={692} h={85} title="固定：题目集版本、判据版本、映射与业务条件" hue="paper">
            <SlotTape
              x={78}
              y={153}
              cellH={30}
              cells={[
                { text: "输入题目相同", w: 214, hue: "blue" },
                { text: "标准不因候选改变", w: 214, hue: "yellow" },
                { text: "正常题与失败题都保留", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={253} w={325} h={159} title="基线新执行" hue="blue">
            <Caption x={216} y={313}>
              输出 + 本次轨迹
            </Caption>
            <Caption x={216} y={355}>
              逐题分数 / 延迟 / 成本
            </Caption>
            <Caption x={216} y={390}>
              保留运行身份与版本
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={253} w={325} h={159} title="候选新执行" hue="lavender">
            <Caption x={583} y={313}>
              输出 + 本次轨迹
            </Caption>
            <Caption x={583} y={355}>
              同尺比较，查关键题退化
            </Caption>
            <Caption x={583} y={390}>
              通过准出后再灰度采用
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>{step === 0 ? "执行位置和数据边界分别约定：核对提交字段、凭证、脱敏与访问范围" : "Launch History 查触发，实验记录查运行与结果；低分先查标准，再比版本"}</Caption>
    </>
  );
}
function Experience({ step }: { step: number }) {
  return (
    <>
      <Heading title={["经验从历史轨迹来，还要真正进入本轮上下文", "只改一个因素，才能知道哪种注入在帮忙", "先保质量与业务边界，再比较节省了多少工作"][step]} sub="客服实践通过 Skill 召回经验；1688 宙斯的经验库与记忆库仍属于后续计划" />
      {step === 0 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={110} title="经验资产 · 每条带内容、适用条件和来源 Trace" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={39}
              cells={[
                { text: "成功 / 失败执行", w: 214, hue: "blue" },
                { text: "提炼可复用方法", w: 214, hue: "lavender" },
                { text: "按当前问题检索", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [400, 230],
              [400, 276],
            ]}
            label="相关才召回，没有匹配则留空"
          />
          <ArtifactWindow x={54} y={296} w={692} h={127} title="本轮输入实际出现经验，才算运行接入生效" hue="sage">
            <SlotTape
              x={78}
              y={342}
              cellH={37}
              cells={[
                { text: "目标库与 API Key", w: 214, hue: "lavender" },
                { text: "Skill 白名单", w: 214, hue: "yellow" },
                { text: "本会话受限工具授权", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={407}>召回失败检查权限与调用，不扩大为无约束 Shell 访问</Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <ArtifactWindow x={54} y={112} w={692} h={114} title="固定基线 · 无经验；固定任务、Agent 版本和评分规则" hue="blue">
            <SlotTape
              x={78}
              y={158}
              cellH={37}
              cells={[
                { text: "阈值：漏召回 ↔ 噪声", w: 214, hue: "yellow" },
                { text: "条数：top1 / 更多", w: 214, hue: "lavender" },
                { text: "摘要：条件 + 结论", w: 214, hue: "sage" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow x={54} y={291} w={692} h={131} title="选定策略的一次上下文切片" hue="yellow">
            <SlotTape
              x={78}
              y={337}
              cellH={36}
              cells={[
                { text: "用户当前问题", w: 214, hue: "blue" },
                { text: "历史经验使用规则", w: 214, hue: "yellow" },
                { text: "最相关经验的精简内容", w: 214, hue: "sage" },
              ]}
            />
            <Caption y={407}>经验有适用条件；当前事实冲突时不能机械照办历史建议</Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow x={54} y={113} w={325} h={253} title="没有经验的基线执行" hue="blue">
            <SlotTape x={77} y={162} cellH={36} cells={[{ text: "检索 / 探索 / 核验", w: 278, hue: "blue" }]} />
            <Caption x={216} y={264}>
              完整答案与必要证据
            </Caption>
            <Caption x={216} y={312}>
              记录耗时、Token 与调用数
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow x={421} y={113} w={325} h={253} title="注入经验的同题执行" hue="sage">
            <SlotTape x={444} y={162} cellH={36} cells={[{ text: "复用方法 / 必要核验", w: 278, hue: "sage" }]} />
            <Caption x={583} y={264}>
              不能省掉关键核验换速度
            </Caption>
            <Caption x={583} y={312}>
              逐题质量不退才比较代价
            </Caption>
          </ArtifactWindow>
          <VerdictBadge x={171} y={413} ok text="保留对照、版本与拒绝退化的门槛" />
        </>
      )}
      <Caption y={474}>{step === 1 ? "客服实验选了阈值 0.6 与 top1；其他任务需用自己的对照选参数" : "少走几步是调查线索，用同题消融确认收益，持续检查过时与错误经验"}</Caption>
    </>
  );
}
function Zeus({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading title="用户说“重新读取”，但本轮根本没有新的文档调用" sub="宙斯 Case A：旧上下文被包装成最新结论，问题出在证据链而不只是措辞" />
        <ArtifactWindow x={54} y={113} w={325} h={274} title="失败轨迹" hue="peach">
          <SlotTape x={77} y={160} cellH={36} cells={[{ text: "用户：请刷新文档", w: 278, hue: "blue" }]} />
          <SlotTape x={77} y={239} cellH={36} cells={[{ text: "没有新的读取记录", w: 278, hue: "peach" }]} />
          <Caption x={216} y={350}>
            直接给出“最新变化”
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={421} y={113} w={325} h={274} title="修复后的回归要求" hue="sage">
          <SlotTape x={444} y={160} cellH={36} cells={[{ text: "本轮发起文档读取", w: 278, hue: "sage" }]} />
          <SlotTape x={444} y={239} cellH={36} cells={[{ text: "取得内容与版本依据", w: 278, hue: "blue" }]} />
          <Caption x={583} y={350}>
            答案绑定本次结果；失败则说明
          </Caption>
        </ArtifactWindow>
        <Caption y={474}>回归覆盖文档更新、读取失败与旧缓存，不能只检查文字看起来像最新</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading title="六次查询都已返回，主流程却说“六项都没找到”" sub="宙斯 Case B：子摘要前后矛盾；主 Agent 要消费结构化返回，不能只信完成标记" />
        <ArtifactWindow x={54} y={112} w={692} h={151} title="子 Agent 实际执行 · 只读查询 6 个工作项" hue="blue">
          <SlotTape x={78} y={161} cellH={43} cells={[1, 2, 3, 4, 5, 6].map((n) => ({ text: `项 ${n} ✓`, sub: "查询成功", w: 107, hue: "sage" }))} />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 271],
            [400, 311],
          ]}
          label="核对数量并提取字段"
        />
        <ArtifactWindow x={54} y={331} w={692} h={100} title="主任务交付应有的字段" hue="sage">
          <SlotTape
            x={78}
            y={376}
            cellH={34}
            cells={[
              { text: "ID 对应 6 项", w: 160, hue: "blue" },
              { text: "标题 / 状态", w: 160, hue: "sage" },
              { text: "负责人", w: 160, hue: "sage" },
              { text: "真实失败清单", w: 160, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={474}>摘要与工具返回冲突时标记冲突，用真实返回汇总，不重复派发已经成功的查询</Caption>
      </>
    );
  return (
    <>
      <Heading title="修复一个失败，让它成为下一次发布前会再做的一道题" sub="宙斯把线上巡检、人工复核、实验验证与发布准出连起来" />
      <ArtifactWindow x={54} y={111} w={692} h={118} title="同一个 Case 的资产状态推进" hue="blue">
        <SlotTape
          x={78}
          y={158}
          cellH={40}
          cells={[
            { text: "测试集：复现与试修", w: 214, hue: "blue" },
            { text: "回归集：修后防再犯", w: 214, hue: "sage" },
            { text: "基准集：稳定代表题", w: 214, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow x={54} y={293} w={692} h={130} title="按用途继续加工，不把所有保存记录都当训练标签" hue="lavender">
        <Caption y={354}>高质量轨迹、人工标注、偏好与奖励 → 另行构建后训练数据</Caption>
        <Caption y={397}>实验冻结切片用于本次比较，不另造一种长期数据集</Caption>
      </ArtifactWindow>
      <Caption y={474}>来源、判据、版本与回归结果一起保留，才能跨模型、Prompt 和工具变更复用</Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "llm-ch18-overview": [{ label: "飞轮与真实交付漏洞入口", render: (_p, s) => <Overview select={s} /> }],
  "llm-ch18-loop": [
    { label: "技术成功与业务核验", render: () => <Loop step={0} paused /> },
    { label: "围绕任务的双反馈闭环", render: (p) => <Loop step={1} paused={p} /> },
    { label: "客服操作缺项的一轮改进", render: () => <Loop step={2} paused /> },
  ],
  "llm-ch18-ingestion": [
    { label: "四类接入与共同验收", render: () => <Ingestion step={0} paused /> },
    { label: "客服 hooks 与 Pilot 旁路", canvas: "iso", render: (p) => <Ingestion step={1} paused={p} /> },
    { label: "宙斯双链路上下文隔离", render: () => <Ingestion step={2} paused /> },
  ],
  "llm-ch18-evaluation": [
    { label: "操作题逐项评分证据", render: () => <Evaluation step={0} /> },
    { label: "评估定义与执行范围", render: () => <Evaluation step={1} /> },
    { label: "低分人工分流复核", render: () => <Evaluation step={2} /> },
  ],
  "llm-ch18-experiment": [
    { label: "内网实验调用与回传边界", render: () => <Experiment step={0} /> },
    { label: "题目级 rubric 字段映射", render: () => <Experiment step={1} /> },
    { label: "同条件重执行版本对照", render: () => <Experiment step={2} /> },
  ],
  "llm-ch18-experience": [
    { label: "经验资产召回与权限", render: () => <Experience step={0} /> },
    { label: "注入策略逐因素消融", render: () => <Experience step={1} /> },
    { label: "质量与代价共同验收", render: () => <Experience step={2} /> },
  ],
  "llm-ch18-zeus": [
    { label: "真实案例文档未刷新", render: () => <Zeus step={0} /> },
    { label: "真实案例六项结果未消费", render: () => <Zeus step={1} /> },
    { label: "测试回归基准训练资产分工", render: () => <Zeus step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-ch18">
        <style>{`.golden-ch18 path[marker-end]{filter:none}.golden-ch18 text[font-size="10.5"],.golden-ch18 text[font-size="10.8"],.golden-ch18 text[font-size="11"],.golden-ch18 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
