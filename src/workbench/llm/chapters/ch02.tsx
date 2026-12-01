import type {Lesson} from '../../types';
import {Heading,Caption,Card,Arrow,ArtifactWindow,SlotTape,BudgetBar,MetricStrip,IsoCubeBlock,IsoFlow,StageLegend,DiagramZone,StepBadge,VerdictBadge,type IllustrationPages,type SelectLesson} from '../shared';

const source='https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html';
const guide='https://aliyun.github.io/ai-agent-handbook/architecture/';
export const sourceUrls:string[]=[source,guide];

export const lessons: Lesson[] = [
  {
    "id": "ch02-guide",
    "title": "本章导读",
    "scene": "llm-ch02-guide",
    "isOverview": true,
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/",
    "steps": [
      {
        "title": "组件都买齐了，为什么仍然不可靠？",
        "anchor": "先看三种视图",
        "lead": "架构先划清责任，再为自主性补齐保障。",
        "points": [
          {
            "label": "能力遗漏",
            "text": "组件图回答有什么，不能替代责任分工"
          },
          {
            "label": "责任混乱",
            "text": "平台图明确执行、资源和策略分别归谁"
          },
          {
            "label": "演示陷阱",
            "text": "生命周期图把发布、证据与改进连起来"
          }
        ],
        "takeaway": "按任务风险选择最低充分架构，不以组件数量判成熟。"
      }
    ]
  },
  {
    "id": "ch02-views",
    "title": "2.1 架构全景",
    "scene": "llm-ch02-views",
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html",
    "steps": [
      {
        "title": "同一个状态库，要回答三个不同问题",
        "anchor": "分层落位职责",
        "lead": "三个视图互补，不能由一个推导出另一个。",
        "points": [
          {
            "label": "组件视图",
            "text": "状态库保存任务事实，支持恢复"
          },
          {
            "label": "平台视图",
            "text": "资源方管理一致性、租户与保留期"
          },
          {
            "label": "生命周期",
            "text": "运行写入证据，调优读取并复现问题"
          }
        ],
        "takeaway": "组件齐全，不代表责任清楚或变更可控。"
      },
      {
        "title": "五个责任域围绕一次任务咬合",
        "anchor": "检查安全横切",
        "lead": "责任域表示分工，不是严格调用栈或建设顺序。",
        "points": [
          {
            "label": "业务与构建",
            "text": "业务定目标验收，编排组织模型和能力"
          },
          {
            "label": "运行与控制",
            "text": "运行承载任务，控制定义允许哪些动作"
          },
          {
            "label": "调优",
            "text": "分析生产证据，交回候选变更而非直改生产"
          }
        ],
        "takeaway": "业务与应用定义问题，不属于广义 Harness。"
      },
      {
        "title": "安全责任贯穿每一次边界交接",
        "anchor": "检验设计原则",
        "lead": "安全分析只是一个环节，无法包办系统安全。",
        "points": [
          {
            "label": "设计构建",
            "text": "先定义风险，再实现约束与验证"
          },
          {
            "label": "运行控制",
            "text": "隔离、身份、权限和审计共同约束行动"
          },
          {
            "label": "调优验证",
            "text": "用安全评估、红队和仿真检查措施有效性"
          }
        ],
        "takeaway": "增加工具和凭证时，同时检查影响范围与验证能力。"
      },
      {
        "title": "五项设计原则，把变化关在责任边界内",
        "lead": "解耦、外置事实与可验证约束，让系统能独立演进。",
        "points": [
          {
            "label": "两种解耦",
            "text": "模型与编排一起评估；编排不依赖运行实例内存"
          },
          {
            "label": "状态外置",
            "text": "事件、接点和工作区在实例之外保留"
          },
          {
            "label": "自主边界",
            "text": "权限、隔离和核验随影响范围一起补齐"
          },
          {
            "label": "运行前提",
            "text": "轨迹、安全与评估在上线之前接入"
          }
        ],
        "takeaway": "在架构评审里逐项演练换模型、换实例和权限扩大的影响。",
        "anchor": "按约束选模型"
      }
    ]
  },
  {
    "id": "ch02-core",
    "title": "2.2 构建与编排",
    "scene": "llm-ch02-core",
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html",
    "steps": [
      {
        "title": "模型可替换，整套任务行为仍要回归",
        "anchor": "拆开编排运行",
        "lead": "协议能兼容，不代表多步任务能力等价。",
        "points": [
          {
            "label": "路由依据",
            "text": "任务类型、预算、数据边界与负载"
          },
          {
            "label": "评估维度",
            "text": "任务能力、上下文、工具稳定性和运营边界"
          },
          {
            "label": "组合验证",
            "text": "模型与编排一起测，检查中间约束是否保留"
          }
        ],
        "takeaway": "降级与路由每条分支都跑完整任务回归，检查中间约束和交付结果。"
      },
      {
        "title": "编排持有任务语义，运行时保障持续执行",
        "anchor": "分开视野事实",
        "lead": "下一步做什么，与在哪个实例执行需要解耦。",
        "points": [
          {
            "label": "编排",
            "text": "重建上下文、判断动作、审批与终止"
          },
          {
            "label": "运行时",
            "text": "排队、分配实例、恢复检查点和回收配额"
          },
          {
            "label": "接口",
            "text": "通过任务与外部状态交接，避免绑定实例内存"
          }
        ],
        "takeaway": "模型变强后也应重新评估旧脚手架，必要时简化。",
        "animated": true
      },
      {
        "title": "当前所见与任务事实，不能混成一份聊天",
        "anchor": "区分三类资产",
        "lead": "上下文会重建，任务事实必须独立持久化。",
        "points": [
          {
            "label": "Context",
            "text": "为本次决策选择指令、摘要和相关结果"
          },
          {
            "label": "State",
            "text": "保存计划、工具状态与检查点，支撑恢复"
          },
          {
            "label": "压缩边界",
            "text": "摘要与截断不能改写已发生的任务事实"
          }
        ],
        "takeaway": "让实例和上下文可替换，让事实保持可追溯。"
      },
      {
        "title": "经验、知识、方法，三种资产分别治理",
        "anchor": "走完行动六关",
        "lead": "同放一个向量库，不能代替不同的治理规则。",
        "points": [
          {
            "label": "Memory",
            "text": "运行产生的经验，要设写入门槛和遗忘机制"
          },
          {
            "label": "Knowledge",
            "text": "组织既有知识，要跟随来源权限和更新周期"
          },
          {
            "label": "Skill",
            "text": "任务方法作为版本化资产，可验证与回滚"
          }
        ],
        "takeaway": "按需把有用资产送入上下文，而非整库塞入窗口。"
      },
      {
        "title": "发现能力，到真正执行之间有六道关",
        "anchor": "接收持久任务",
        "lead": "工具描述、连接协议和执行环境各负不同责任。",
        "points": [
          {
            "label": "请求前",
            "text": "选能力，再检查身份权限与参数"
          },
          {
            "label": "执行后",
            "text": "隔离执行后校验结果，记录状态与审计"
          },
          {
            "label": "协议",
            "text": "MCP 发现能力，A2A 交换委派与任务状态"
          }
        ],
        "takeaway": "知道工具、参数合法、命令成功，都不能替代授权验收。"
      }
    ]
  },
  {
    "id": "ch02-action",
    "title": "2.3 运行与治理",
    "scene": "llm-ch02-action",
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html",
    "steps": [
      {
        "title": "先接住任务，再安排它在哪个实例继续",
        "lead": "运行时把请求转成受身份、租户和资源约束的任务。",
        "points": [
          {
            "label": "绑定",
            "text": "将任务关联到编排版本、主体、租户、预算与环境"
          },
          {
            "label": "调度",
            "text": "管理排队、并发、超时、重试与环境回收"
          },
          {
            "label": "持续执行",
            "text": "支持暂停取消、检查点与恢复，进度独立于实例保存"
          }
        ],
        "takeaway": "任务状态持久化；实例故障后按接点恢复，并回收旧执行资源。",
        "anchor": "核对沙箱边界"
      },
      {
        "title": "沙箱控制可达范围，审批判断是否应做",
        "anchor": "取回持久接点",
        "lead": "技术隔离、动作授权、业务意图与结果正确需分别检查。",
        "points": [
          {
            "label": "技术隔离",
            "text": "控制文件、进程、网络、资源和凭证注入"
          },
          {
            "label": "动作授权",
            "text": "按身份资源判断，业务高风险处需要审批"
          },
          {
            "label": "结果验证",
            "text": "执行成功后核对交付与外部环境变化"
          }
        ],
        "takeaway": "按风险选择进程、容器或更强隔离，隔离不等于批准。"
      },
      {
        "title": "实例重启后，从持久事实恢复同一任务",
        "anchor": "落位平台三面",
        "lead": "不同持久对象需要不同的一致性和保留保证。",
        "points": [
          {
            "label": "事实与接点",
            "text": "事件日志和检查点需要顺序与一致性"
          },
          {
            "label": "工作与交付",
            "text": "工作区可快照回滚，制品可寻址保留"
          },
          {
            "label": "恢复",
            "text": "新实例读取进度，核对外部结果后继续"
          }
        ],
        "takeaway": "恢复先读事件、接点与工作区，再查询结果不明的外部动作。"
      },
      {
        "title": "执行、资源、控制，三面分工才能明确",
        "anchor": "区分网关粒度",
        "lead": "集中定义策略，分布执行判定，异步汇回审计。",
        "points": [
          {
            "label": "执行面",
            "text": "Worker、队列、沙箱和网关数据路径"
          },
          {
            "label": "数据资源",
            "text": "保存任务事实，并提供模型、工具和知识"
          },
          {
            "label": "控制面",
            "text": "管理版本、租户、身份、预算、评估与审计"
          }
        ],
        "takeaway": "执行实例可以失败，不能持有任务唯一真实状态。"
      },
      {
        "title": "三个网关粒度，别把成本和权限混成一条策略",
        "anchor": "比较部署拓扑",
        "lead": "网关能力可合并，治理对象仍须清楚区分。",
        "points": [
          {
            "label": "模型粒度",
            "text": "路由、协议适配、限流、容灾和 Token 成本"
          },
          {
            "label": "工具粒度",
            "text": "工具注册、凭证托管、访问控制和审计"
          },
          {
            "label": "任务粒度",
            "text": "Agent 路由、会话连续性、租户配额和预算"
          }
        ],
        "takeaway": "高风险撤权需补强刷新、短期凭证或集中校验。"
      },
      {
        "title": "把共享保障交给平台，把差异保留给业务",
        "anchor": "锁定发布组合",
        "lead": "部署形态取决于数据边界、定制需求和运营能力。",
        "points": [
          {
            "label": "轻量起步",
            "text": "内嵌 SDK 简单，但状态密钥与策略容易分散"
          },
          {
            "label": "托管组合",
            "text": "托管节省运营；私有执行面守住域内数据"
          },
          {
            "label": "自行运营",
            "text": "全自托管可控性强，需要长期平台团队投入"
          }
        ],
        "takeaway": "平台提供安全默认路径，应用保留业务组合选择权。"
      }
    ]
  },
  {
    "id": "ch02-platform",
    "title": "2.4 生命周期架构",
    "scene": "llm-ch02-platform",
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html",
    "steps": [
      {
        "title": "发布的不只是代码，而是一套可追溯组合",
        "anchor": "串起五个阶段",
        "lead": "Agent Release 绑定影响行为的六类要素。",
        "points": [
          {
            "label": "认知与编排",
            "text": "模型路由预算、编排代码配置和终止条件"
          },
          {
            "label": "信息与能力",
            "text": "提示词知识技能版本、工具权限与凭证范围"
          },
          {
            "label": "环境与验证",
            "text": "运行隔离配置、数据集、评估器与准入阈值"
          }
        ],
        "takeaway": "生产任务绑定发布版本，失败才有可复现的起点。"
      },
      {
        "title": "五阶段相互反馈，治理贯穿每个阶段",
        "anchor": "让证据回构建",
        "lead": "运行事实驱动下一版，边界错了要回到架构。",
        "points": [
          {
            "label": "架构构建",
            "text": "先定风险与边界，再形成可评估的候选版本"
          },
          {
            "label": "运行治理",
            "text": "产生状态轨迹成本，执行策略并发现风险"
          },
          {
            "label": "调优反馈",
            "text": "生成实验与补丁；结构风险返回架构决策"
          }
        ],
        "takeaway": "治理不是上线之后补流程，要落进策略、接口和数据。",
        "animated": true
      },
      {
        "title": "生产轨迹生成补丁，补丁重新过发布门禁",
        "anchor": "判断改动层级",
        "lead": "候选改进需评估、检查、版本化与可回滚发布。",
        "points": [
          {
            "label": "证据",
            "text": "轨迹、失败案例与反馈进入数据集和评估"
          },
          {
            "label": "变更",
            "text": "补丁回到构建，回归与安全检查后形成新版本"
          },
          {
            "label": "发布",
            "text": "经门禁灰度上线，观察并保留回滚能力"
          }
        ],
        "takeaway": "在线实验是取证通道，不能成为绕过门禁的发布捷径。",
        "animated": true
      },
      {
        "title": "是修一个提示词，还是必须重新定边界？",
        "anchor": "回看完整架构",
        "lead": "用风险来源判断改动层级，选择最低充分架构。",
        "points": [
          {
            "label": "局部失误",
            "text": "参数或上下文选择问题，形成可测的候选补丁"
          },
          {
            "label": "结构失误",
            "text": "形态或权限模型错误，返回架构评审"
          },
          {
            "label": "补齐条件",
            "text": "明确何时需要持久状态、隔离和共享治理"
          }
        ],
        "takeaway": "架构的价值是让每份自主性都有边界、证据与验证。"
      }
    ]
  },
  {
    "id": "ch02-lifecycle",
    "title": "2.5 本章小结",
    "scene": "llm-ch02-lifecycle",
    "sourceUrl": "https://aliyun.github.io/ai-agent-handbook/architecture/chapter-02.html",
    "steps": [
      {
        "title": "能力、责任和受控变更，缺一张图就漏一类问题",
        "lead": "同一任务同时放进三种视图，才看得见完整责任。",
        "points": [
          {
            "label": "组件",
            "text": "模型、编排、信息与受控行动相互配合"
          },
          {
            "label": "平台",
            "text": "执行实例可替换，持久事实和策略各有归属"
          },
          {
            "label": "生命周期",
            "text": "发布绑定版本，生产证据驱动受控的新变更"
          }
        ],
        "takeaway": "先选最低充分架构，为每份自主性列出责任人和验证办法。",
        "anchor": "进入任务组织"
      }
    ]
  }
];

function Overview({select}:{select?:SelectLesson}) {
  const jump=(id:string)=>select?()=>select(id):undefined;
  return <>
    <Heading title="演示能完成，换模型、换实例、扩租户就失控？" sub="不是继续堆组件，而是先把能力、责任与变更路径分清"/>
    <DiagramZone x={50} y={103} w={700} h={90} title="四种常被演示掩盖的边界错误" hue="peach">
      <Card x={145-150/2} y={148-15} w={150} h={30} title="模型 ≠ 全套系统"/>
      <Card x={315-150/2} y={148-15} w={150} h={30} title="编排 ≠ 运行实例"/>
      <Card x={485-150/2} y={148-15} w={150} h={30} title="上下文 ≠ 任务事实"/>
      <Card x={655-150/2} y={148-15} w={150} h={30} title="发现工具 ≠ 获准"/>
    </DiagramZone>
    <Card x={50} y={230} w={330} h={65} title="一座状态库，为什么要画三次？" sub="辨认能力、平台责任与生命周期位置" hue="blue" onClick={jump('ch02-views')}/>
    <Card x={420} y={230} w={330} h={65} title="模型判断怎样变成一次受控行动？" sub="2.2 编排、信息与行动的六个环节" hue="lavender" onClick={jump('ch02-core')}/>
    <Card x={50} y={325} w={330} h={65} title="实例会断，任务和规则由谁接住？" sub="2.3 沙箱、持久状态、三平面与部署" hue="peach" onClick={jump('ch02-action')}/>
    <Card x={420} y={325} w={330} h={65} title="调优补丁怎样变成可信的新版本？" sub="2.4 发布组合、证据回流与准入门禁" hue="sage" onClick={jump('ch02-platform')}/>
    <Card x={220} y={420} w={360} h={55} title="三张图检查完，架构到底留下什么？" sub="2.5 回收能力、责任与改进的判断" hue="yellow" onClick={jump('ch02-lifecycle')}/>
  </>;
}

function ThreeViews() {
  return <>
    <Heading title="同一个 State Store，三张图回答三种问题" sub="组件齐全 ≠ 责任明确 ≠ 变更可控"/>
    <DiagramZone x={45} y={115} w={220} h={310} title="组件 · 有什么用" hue="blue">
      <Card x={70} y={155} w={170} h={60} title="State Store" sub="任务事实的持久化能力" hue="yellow"/>
      <Arrow points={[[155,215],[155,285]]}/>
      <Card x={70} y={285} w={170} h={60} title="恢复任务" sub="读计划 / 工具状态 / 接点"/>
      <Caption x={155} y={395}>检查能力是否遗漏</Caption>
    </DiagramZone>
    <DiagramZone x={290} y={115} w={220} h={310} title="平台 · 谁来管" hue="sage">
      <DiagramZone x={310} y={165} w={180} h={190} title="数据与资源面" hue="paper">
        <Card x={325} y={205} w={150} h={55} title="State Store" hue="yellow"/>
        <Caption x={400} y={300}>一致性 / 租户 / 保留期</Caption>
        <Caption x={400} y={330}>明确资源方与责任人</Caption>
      </DiagramZone>
      <Caption x={400} y={395}>检查责任是否缺位</Caption>
    </DiagramZone>
    <DiagramZone x={535} y={115} w={220} h={310} title="生命周期 · 如何用" hue="lavender">
      <Card x={560} y={155} w={170} h={55} title="运行写入事实" sub="事件 / Checkpoint" hue="blue"/>
      <Arrow points={[[645,210],[645,280]]}/>
      <Card x={560} y={280} w={170} h={65} title="调优读取证据" sub="复现失败 / 对比新版本" hue="yellow"/>
      <Caption x={645} y={395}>检查改进能否被证明</Caption>
    </DiagramZone>
    <Caption y={465}>先说明当前在讨论哪张图，再讨论某个组件的位置</Caption>
  </>;
}

function Domains() {
  return <>
    <Heading title="业务在上层定目标，工程体系在下层承担交付" sub="五个责任域表达分工，不是严格调用栈；广义 Harness 覆盖模型之外的保障"/>
    <Card x={72} y={105} w={656} h={57} title="业务与应用：触发方式、任务形态、成功标准" sub="对话 / API / 消息 / 定时与业务事件" hue="sage"/>
    <DiagramZone x={48} y={209} w={704} h={231} title="Agent：Model + 广义 Harness" hue="paper">
      <Card x={72} y={244} w={390} h={62} title="构建与编排" sub="Model、任务循环、Context 与能力定义" hue="lavender"/>
      <Card x={72} y={359} w={390} h={59} title="生产运行" sub="调度、状态、工作区、隔离与恢复" hue="blue"/>
      <Card x={530} y={244} w={198} h={62} title="治理与控制" sub="身份、版本、策略与审计" hue="peach"/>
      <Card x={530} y={359} w={198} h={59} title="调优" sub="证据、评估与候选变更" hue="yellow"/>
      <Arrow points={[[267,310],[267,355]]}/>
      <Arrow points={[[466,388],[526,388]]}/>
      <Arrow points={[[526,373],[504,373],[504,329],[438,329],[438,310]]} dashed/>
      <Arrow points={[[526,275],[466,275]]} dashed/>
      <Arrow points={[[629,310],[629,355]]} dashed/>
    </DiagramZone>
    <Arrow points={[[438,166],[438,240]]}/>
    <Caption y={475}>调优的候选变更回到构建，经治理门禁后才允许进入运行</Caption>
  </>;
}

function Security() {
  const stages=[{name:'设计',field:'风险与验收边界',hue:'sage' as const},{name:'构建',field:'工具策略与验证',hue:'lavender' as const},{name:'运行',field:'隔离与在线拦截',hue:'blue' as const},{name:'治理',field:'身份策略与审计',hue:'peach' as const},{name:'调优',field:'红队仿真与回归',hue:'yellow' as const}];
  return <>
    <Heading title="安全约束沿着任务走，不只在上线后补一张表" sub="每个责任域产出自己的约束与证据，安全分析验证这些约束是否有效"/>
    <ArtifactWindow x={52} y={120} w={696} h={290} title="一项能力获得更多自主权时" hue="paper">
      {stages.map((r,i)=><g key={r.name}><StepBadge x={84} y={180+i*49} num={i+1}/><SlotTape x={111} y={161+i*49} cellH={36} cells={[{text:r.name,w:105,hue:r.hue},{text:r.field,w:230},{text:['定义允许影响的资源','把规则写进接口与钩子','每次调用执行已下发策略','关联批准人与实际动作','确认越权路径被阻断'][i],w:285,hue:r.hue}]}/></g>)}
    </ArtifactWindow>
    <Caption y={463}>Security 横跨五个责任域，调优侧的安全分析不能替代前面的工作</Caption>
  </>;
}
function Principles() {
  const rules=[['换模型','认知核心可替换，整套编排重新评估'],['换运行时','任务逻辑不绑定 Worker 内存结构'],['换执行实例','外置 State、检查点、工作区保持接续'],['增加工具权限','隔离、审批、预算与结果验证同步补齐'],['准备上线','轨迹、安全与评估在运行前就接上']];
  return <>
    <Heading title="五项设计原则，检查的是变化会不会冲垮边界" sub="暂时不需要的组件可以不建，但补齐它的触发条件要明确"/>
    <ArtifactWindow x={52} y={116} w={696} h={310} title="架构评审 · 逐项做一次边界检查" hue="sage">
      {rules.map(([change,boundary],i)=><g key={change}><StepBadge x={84} y={181+i*52} num={i+1}/><SlotTape x={111} y={161+i*52} cellH={38} cells={[{text:change,w:170,hue:'yellow'},{text:boundary,w:450,hue:i===2?'blue':'paper'}]}/></g>)}
    </ArtifactWindow>
    <Caption y={466}>组件的多少不是目标，故障与变更发生时仍守住责任才是目标</Caption>
  </>;
}

function ModelRouting() {
  const point=(x:number,y:number):[number,number,number]=>[(y-280)/25+(x-400)/(25*Math.sqrt(3)),(y-280)/25-(x-400)/(25*Math.sqrt(3)),0];
  return <>
    <MetricStrip x={48} items={[{label:'路由输入',value:'任务 / 预算'},{label:'数据边界',value:'按区域过滤',tone:'yellow'},{label:'准入条件',value:'整套行为回归',tone:'sage'}]}/>
    <Caption y={105}>规划、摘要、评审的能力要求不同；切换模型不是只换 URL</Caption>
    <IsoCubeBlock x={0} y={0} originX={175} originY={245} unit={25} dx={2} dy={2} title="路由" glyph="shield" spec="按任务和边界选择" tone="yellow"/>
    <IsoCubeBlock x={0} y={0} originX={430} originY={203} unit={25} dx={2} dy={2} title="规划" glyph="model" spec="多步约束与工具纠错"/>
    <IsoCubeBlock x={0} y={0} originX={650} originY={285} unit={25} dx={2} dy={2} title="摘要" glyph="model" spec="信息保留 / 成本权衡" tone="sage"/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-5.31073, 2.91073, 0], [-2.9926, -2.2074, 0]]}/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-4.71073, 3.51073, 0], [-2.67846, 1.47846, 0], [-1.15846, 2.99846, 0], [5.60808, -3.76808, 0]]}/>
    <ArtifactWindow x={72} y={363} w={654} h={79} title="降级路径的回归检查" hue="paper"><VerdictBadge x={92} y={407} ok={false} text="只测参数结构合法"/><VerdictBadge x={391} y={407} ok text="重测中间约束和最终结果"/></ArtifactWindow>
    <Caption y={478}>还要评估领域能力、上下文、工具稳定性、延迟成本及隐私运营边界</Caption>
  </>;
}

function Orchestration({paused}:{paused:boolean}) {
  return <>
    <Heading title="任务语义与物理执行，通过 Task 和 State 交接" sub="编排决定做什么、何时停止；运行时决定排在哪里、怎样恢复与回收"/>
    <DiagramZone x={48} y={123} w={426} h={283} title="Harness 编排层" hue="lavender">
      <Card x={70} y={157} w={158} h={57} title="构造当前视野" hue="blue"/>
      <Card x={292} y={157} w={158} h={57} title="模型选择动作" hue="lavender"/>
      <Card x={292} y={315} w={158} h={57} title="钩子与结果验证" hue="peach"/>
      <Card x={70} y={315} w={158} h={57} title="反馈更新计划" hue="yellow"/>
      <IsoFlow originY={280} unit={25} arrow points={[[-7.67979, 0.07979, 0], [-6.38653, -1.21347, 0]]}  active paused/><IsoFlow originY={280} unit={25} arrow points={[[-3.14973, -1.81027, 0], [0.57027, 1.90973, 0]]}  active paused/><IsoFlow originY={280} unit={25} arrow points={[[-0.02653, 5.14653, 0], [-1.31979, 6.43979, 0]]}  active paused/><IsoFlow originY={280} unit={25} arrow points={[[-4.5566, 7.0366, 0], [-8.2766, 3.3166, 0]]} active paused={paused}/>
      <Caption x={260} y={266}>重试、预算、压缩、引导与终止</Caption>
    </DiagramZone>
    <IsoCubeBlock x={0} y={0} originX={635} originY={214} dx={2} dy={2} unit={25} title="Runtime" glyph="server" tone="sage" spec="队列 / Worker / 并发"/>
    <ArtifactWindow x={526} y={315} w={222} h={92} title="外置任务接口" hue="yellow"><Caption x={637} y={369}>Task / State / 接点</Caption><Caption x={637} y={394}>暂停、恢复、取消与回收</Caption></ArtifactWindow>
    <IsoFlow originY={280} unit={25} arrow points={[[3.80708, 1.31292, 0], [5.37747, -0.25747, 0]]}  active paused/><IsoFlow originY={280} unit={25} arrow points={[[6.62709, -4.22709, 0], [5.06709, -5.78709, 0]]}  active paused/>
    <Caption y={466}>编排不是静态清单：模型升级、Trace 与评估都可能促使它简化或重构</Caption>
  </>;
}

function ContextState() {
  return <>
    <Heading title="视野可以压缩，已经发生的事实不能改写" sub="Context 在每次调用前重建；State 为任务保存可恢复进度"/>
    <ArtifactWindow x={52} y={121} w={696} h={155} title="这一次模型调用所见 · Context" hue="blue">
      <BudgetBar x={76} y={181} w={648} h={38} segments={[{label:'指令与目标',ratio:24,hue:'sage'},{label:'相关摘要',ratio:28,hue:'yellow'},{label:'工具与检索结果',ratio:48,hue:'blue'}]}/>
      <Caption y={252}>按需选择、摘要与结果卸载；窗口并不保存唯一事实</Caption>
    </ArtifactWindow>
    <Arrow points={[[400,330],[400,280]]}/>
    <ArtifactWindow x={52} y={331} w={696} h={105} title="任务持久事实 · State" hue="yellow">
      <SlotTape x={76} y={382} cells={[{text:'Plan / Todo',w:162,hue:'yellow'},{text:'工具调用状态',w:162,hue:'sage'},{text:'事件顺序',w:162,hue:'blue'},{text:'Checkpoint',w:162,hue:'yellow'}]}/>
    </ArtifactWindow>
    <Caption y={475}>换窗口和换实例，都从持久事实重新取得正确视野</Caption>
  </>;
}

function Assets() {
  return <>
    <Heading title="信息来源不同，进入上下文前的关口也不同" sub="经验、组织知识、任务方法不是同一种资产，存储可共用而治理不能合并"/>
    <ArtifactWindow x={48} y={125} w={216} h={234} title="Memory / 运行经验" hue="yellow"><Caption x={156} y={186}>用户偏好、历史决策</Caption><SlotTape x={67} y={210} cells={[{text:'验证写入',w:89,hue:'yellow'},{text:'更新遗忘',w:89}]}/><Caption x={156} y={295}>避免把一次错误永久复用</Caption><Caption x={156} y={329}>跨任务复用要守隐私边界</Caption></ArtifactWindow>
    <ArtifactWindow x={292} y={125} w={216} h={234} title="Knowledge / 组织内容" hue="blue"><Caption x={400} y={186}>规范、制度与产品资料</Caption><SlotTape x={311} y={210} cells={[{text:'权限过滤',w:89,hue:'blue'},{text:'版本同步',w:89}]}/><Caption y={295}>检索之前检查可见范围</Caption><Caption y={329}>文档更新时同步索引</Caption></ArtifactWindow>
    <ArtifactWindow x={536} y={125} w={216} h={234} title="Skill / 任务方法" hue="sage"><Caption x={644} y={186}>说明、脚本与检查清单</Caption><SlotTape x={555} y={210} cells={[{text:'版本验证',w:89,hue:'sage'},{text:'回滚复用',w:89}]}/><Caption x={644} y={295}>先披露用途，再按需加载</Caption><Caption x={644} y={329}>执行仍需工具授权</Caption></ArtifactWindow>
    <Arrow points={[[156,363],[156,390],[400,390],[400,415]]}/><Arrow points={[[644,363],[644,390],[400,390]]}/><Arrow points={[[400,363],[400,390]]}/>
    <BudgetBar x={194} y={421} w={412} segments={[{label:'本次决策只取必要部分',ratio:100,hue:'lavender'}]}/>
    <Caption y={476}>模型注意力留给当前决策，不靠整库塞入更长窗口</Caption>
  </>;
}

function SixGates() {
  return <>
    <Heading title="一次受控行动，走完六个环节才算闭合" sub="Tool 定能力；Protocol 定连接；Environment 承担真实影响"/>
    <StepBadge x={135} y={110} num={1}/><StepBadge x={400} y={110} num={2}/><StepBadge x={665} y={110} num={3}/>
    <Card x={55} y={140} w={160} h={65} title="选择能力" sub="Tool / MCP / A2A" hue="lavender"/>
    <Card x={320} y={140} w={160} h={65} title="身份与权限" sub="当前主体 / 资源 / 策略" hue="peach"/>
    <Card x={585} y={140} w={160} h={65} title="参数校验" sub="Schema / 范围 / 语义" hue="yellow"/>
    <Arrow points={[[215,172],[320,172]]}/><Arrow points={[[480,172],[585,172]]}/>
    <StepBadge x={135} y={300} num={4}/><StepBadge x={400} y={300} num={5}/><StepBadge x={665} y={300} num={6}/>
    <Card x={55} y={330} w={160} h={65} title="隔离环境执行" sub="浏览器 / Shell / API" hue="blue"/>
    <Card x={320} y={330} w={160} h={65} title="结果校验" sub="是否符合业务目标" hue="sage"/>
    <Card x={585} y={330} w={160} h={65} title="状态与审计" sub="事实 / 结果 / 责任追溯" hue="yellow"/>
    <Arrow points={[[665,205],[665,250],[180,250],[180,330]]}/>
    <Arrow points={[[215,362],[320,362]]}/><Arrow points={[[480,362],[585,362]]}/>
    <Caption y={450}>三类常见错认：发现当授权、参数合法当意图正确、成功当安全</Caption>
    <text x="400" y="478" textAnchor="middle" fontSize="11.5" fill="#776981">六环节来自本章受控行动边界</text>
  </>;
}

function RuntimeTask() {
  return <>
    <Heading title="Runtime 承接的是 Task，不是一个永不退出的进程" sub="任务绑定身份与运行边界，排队、超时、恢复和资源回收都由系统管理"/>
    <ArtifactWindow x={53} y={116} w={694} h={101} title="接收请求 → 建立任务及执行约束" hue="yellow"><SlotTape x={76} y={166} cells={[{text:'编排版本',w:129,hue:'lavender'},{text:'身份',w:129,hue:'peach'},{text:'租户',w:129,hue:'sage'},{text:'预算',w:129,hue:'yellow'},{text:'执行环境',w:129,hue:'blue'}]}/></ArtifactWindow>
    <IsoCubeBlock x={0} y={0} originX={155} originY={297} unit={25} dx={2} dy={2} title="队列" glyph="queue" tone="yellow" spec="接收 / 排队 / 限流"/>
    <IsoCubeBlock x={0} y={0} originX={400} originY={297} unit={25} dx={2} dy={2} title="Worker" glyph="server" tone="sage" spec="并发 / 超时 / 重试"/>
    <IsoCubeBlock x={0} y={0} originX={645} originY={297} unit={25} dx={2} dy={2} title="沙箱" glyph="shield" tone="accent" spec="环境创建与回收"/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-3.8188, 5.4188, 0], [-0.23923, 1.83923, 0]]}/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[1.83923, -0.23923, 0], [5.4188, -3.8188, 0]]}/>
    <ArtifactWindow x={53} y={389} w={694} h={58} title="任务生命周期策略" hue="paper"><text x={400} y={435} textAnchor="middle" fontSize={13}>暂停 / 取消 / 失败恢复 / 检查点 / 配额归还</text></ArtifactWindow>
    <Caption y={478}>任务可跨进程继续，唯一进度与工作文件必须留在实例之外</Caption>
  </>;
}

function Sandbox() {
  return <>
    <Heading title="环境负责隔离，批准与核验仍须另外完成" sub="一次高影响变更：先检查当前授权与业务批准，再在受限环境执行并验收"/>
    <IsoCubeBlock x={0} y={0} originX={180} originY={245} unit={27} dx={3} dy={2.4} title="沙箱" glyph="shield" spec="文件 / 网络 / 资源 / 凭据" tone="sage"/>
    <ArtifactWindow x={55} y={353} w={270} h={84} title="技术边界" hue="blue"><Caption x={190} y={408}>进程、容器或更强隔离按风险选择</Caption></ArtifactWindow>
    <ArtifactWindow x={388} y={121} w={360} h={316} title="另外三项业务与控制责任" hue="paper">
      <StepBadge x={417} y={185} num={1}/><Card x={445} y={159} w={278} h={54} title="授权：该身份能改该资源吗？" hue="peach"/>
      <StepBadge x={417} y={280} num={2}/><Card x={445} y={254} w={278} h={54} title="审批：这次变更符合业务目标吗？" hue="yellow"/>
      <StepBadge x={417} y={375} num={3}/><Card x={445} y={349} w={278} h={54} title="核验：环境与交付真的正确吗？" hue="sage"/>
    </ArtifactWindow>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[1.7293, -6.7693, 0], [3.0493, -5.4493, 0]]}/> <IsoFlow originY={280} unit={25} arrow active paused points={[[1.58685, -0.30685, 0], [-1.09205, 2.37205, 0], [-2.41205, 1.05205, 0], [-4.09791, 2.73791, 0]]}/> <IsoFlow originY={280} unit={25} arrow active paused points={[[-3.33427, 6.13427, 0], [0.2453, 2.5547, 0], [3.4453, 5.7547, 0], [5.54685, 3.65315, 0]]}/>
    <Caption y={476}>技术上可达、业务上获准、实际结果正确，要分别判断</Caption>
  </>;
}

function Recovery() {
  return <>
    <Heading title="执行实例可以替换，任务事实与工作产物不能消失" sub="Runtime 取回接点与文件，不把整个任务从头重放"/>
    <IsoCubeBlock x={0} y={0} originX={160} originY={219} dx={2} dy={2} unit={25} title="旧实例" glyph="server" spec="任意步骤可能中断" tone="ghost"/>
    <IsoCubeBlock x={0} y={0} originX={640} originY={219} dx={2} dy={2} unit={25} title="新实例" glyph="server" spec="恢复同一个 Task" tone="sage"/>
    <Card x={282} y={154} w={236} h={67} title="核对实际结果再确定续点" hue="yellow"/>
    <IsoFlow originY={280} unit={25} arrow points={[[-6.40509, -0.95491, 0], [-7.97549, 0.61549, 0]]} muted dashed active paused/><IsoFlow originY={280} unit={25} arrow points={[[-0.86253, -6.49747, 0], [0.59239, -7.95239, 0]]}  active paused/>
    <DiagramZone x={48} y={326} w={704} h={111} title="独立于实例的持久资源" hue="paper">
      <ArtifactWindow x={65} y={351} w={154} h={62} title="Event / 接点" hue="yellow"><text x={142} y={401} textAnchor="middle" fontSize={12}>一致性与事件顺序</text></ArtifactWindow>
      <ArtifactWindow x={235} y={351} w={154} h={62} title="Workspace" hue="blue"><text x={312} y={401} textAnchor="middle" fontSize={12}>快照与文件回滚</text></ArtifactWindow>
      <ArtifactWindow x={405} y={351} w={154} h={62} title="Artifact" hue="sage"><text x={482} y={401} textAnchor="middle" fontSize={12}>寻址与交付保留</text></ArtifactWindow>
      <ArtifactWindow x={575} y={351} w={154} h={62} title="经验与知识" hue="lavender"><text x={652} y={401} textAnchor="middle" fontSize={12}>检索与权限治理</text></ArtifactWindow>
    </DiagramZone>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-5.54256, 5.54256, 0], [-4.66256, 6.42256, 0], [-1.15227, 2.91227, 0], [0.64773, 4.71227, 0]]}/><IsoFlow originY={280} unit={25} arrow points={[[7.22256, -3.86256, 0], [5.54256, -5.54256, 0]]}  active paused/>
    <Caption y={476}>任务、租户与发布版本贯穿记录；不同存储对象各自定义保证</Caption>
  </>;
}

function Planes() {
  return <>
    <Heading title="策略集中定义，判定留在执行路径" sub="三平面划责任；控制面不必成为每一次模型与工具调用的强同步依赖"/>
    <ArtifactWindow x={53} y={113} w={694} h={103} title="控制面 · 发布、身份与治理责任" hue="peach"><SlotTape x={75} y={163} cells={[{text:'版本 / 租户 / IAM',w:216,hue:'peach'},{text:'Policy / Budget',w:216,hue:'yellow'},{text:'观测 / 评估 / Audit',w:216,hue:'sage'}]}/></ArtifactWindow>
    <IsoCubeBlock x={0} y={0} originX={190} originY={332} dx={2.7} dy={2.3} unit={25} title="执行面" glyph="server" tone="sage" spec="Worker / 网关 / Sandbox"/>
    <IsoCubeBlock x={0} y={0} originX={610} originY={332} dx={2.7} dy={2.3} unit={25} title="数据资源" glyph="db" tone="yellow" spec="State / 文件 / 模型工具"/>
    <IsoFlow originY={280} unit={25} arrow active paused dashed label="下发策略" points={[[-7.29593, 2.49593, 0], [-4.93593, 4.85593, 0]]}/>
    <IsoFlow originY={280} unit={25} arrow active paused points={[[-0.53791, 6.29791, 0], [6.48267, -0.72267, 0]]}/>
    <IsoFlow originY={280} unit={25} arrow active paused dashed label="异步审计" points={[[-1.01791, 5.81791, 0], [1.12983, 3.67017, 0], [-2.87017, -0.32983, 0], [3.24974, -6.44974, 0], [2.44974, -7.24974, 0]]}/>
    <Caption x={400} y={385}>读写持久事实与能力</Caption>

    <Caption y={439}>实例可以失败，不能持有唯一任务事实</Caption>
    <Caption y={476}>撤权传播有延迟时，用短期凭据、强制刷新或集中校验兜底</Caption>
  </>;
}

function Gateways() {
  return <>
    <Heading title="一项任务会发起很多调用，三种粒度不能混账" sub="可由同一网关实现不同能力，但预算、工具权限和模型成本要各有口径"/>
    <ArtifactWindow x={50} y={126} w={700} h={298} title="Agent 任务 → 工具动作 / 模型调用" hue="paper">
      <SlotTape x={77} y={180} cells={[{text:'Agent Gateway',w:190,hue:'sage'},{text:'Task / Session / Tenant',w:292},{text:'任务预算与配额',w:164,hue:'sage'}]}/>
      <Arrow points={[[167,226],[167,262]]}/><Arrow points={[[492,226],[492,262]]}/>
      <ArtifactWindow x={77} y={266} w={294} h={121} title="MCP Gateway · 每次工具调用" hue="blue"><Caption x={224} y={326}>能力注册、凭据托管、工具 ACL</Caption><Caption x={224} y={363}>工具执行留下审计记录</Caption></ArtifactWindow>
      <ArtifactWindow x={398} y={266} w={325} h={121} title="LLM Gateway · 每次模型调用" hue="lavender"><Caption x={560} y={326}>适配、路由、限流、降级与容灾</Caption><Caption x={560} y={363}>按调用核算 Token 成本</Caption></ArtifactWindow>
    </ArtifactWindow>
    <VerdictBadge x={104} y={455} ok text="高风险撤权补强：短期凭据、强制刷新或集中校验"/>
  </>;
}

function Deployment() {
  return <>
    <Heading title="四种拓扑，各自交换便利、边界与运营成本" sub="先判断差异化资产和数据边界，再决定平台化的范围"/>
    <DiagramZone x={40} y={110} w={340} h={140} title="① 应用内嵌 SDK" hue="blue">
      <Card x={60} y={142} w={110} h={47} title="应用 / SDK" hue="blue"/>
      <Card x={235} y={142} w={125} h={47} title="模型 / 工具"/>
      <Arrow points={[[170,165],[235,165]]}/>
      <Caption x={210} y={226}>起步快，状态密钥策略容易分散</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={110} w={340} h={140} title="② 托管 Harness + Runtime" hue="lavender">
      <Card x={440} y={142} w={110} h={47} title="业务应用"/>
      <Card x={615} y={142} w={125} h={47} title="托管执行" hue="lavender"/>
      <Arrow points={[[550,165],[615,165]]}/>
      <Caption x={590} y={226}>减运营，需核实扩展与数据边界</Caption>
    </DiagramZone>
    <DiagramZone x={40} y={295} w={340} h={140} title="③ 托管控制 + 私有执行" hue="sage">
      <Card x={60} y={327} w={110} h={47} title="托管控制" hue="peach"/>
      <Card x={235} y={327} w={125} h={47} title="域内执行" hue="sage"/>
      <Arrow points={[[170,350],[235,350]]} dashed/>
      <Caption x={210} y={411}>守住数据域，增加连通与兼容成本</Caption>
    </DiagramZone>
    <DiagramZone x={420} y={295} w={340} h={140} title="④ 自托管 / 混合云" hue="yellow">
      <Card x={440} y={327} w={300} h={47} title="自管控制、执行、资源与跨域连接" hue="yellow"/>
      <Caption x={590} y={411}>深度可控，需要专门平台运营团队</Caption>
    </DiagramZone>
    <Caption y={474}>业务保留 Prompt、Skill、Tool 与验收标准；平台共享通用保障</Caption>
  </>;
}

function Release() {
  const rows=[['模型与路由','模型版本 / 参数 / 推理预算 / 路由'],['编排实现','代码配置 / 循环 / 钩子 / 停止条件'],['信息策略','Prompt / Context / Memory / Skill / 知识'],['能力与权限','Tool / MCP / 能力清单 / 凭据范围'],['运行环境','Runtime / Sandbox / 资源 / 网络 / 保留'],['评估门禁','数据集 / Evaluator / 基线 / 阈值 / 风险']];
  return <>
    <Heading title="发布组合像锁定依赖一样，把六类行为要素钉住" sub="生产任务必须能追到采用的 Agent Release，才能复现和比较失败"/>
    <ArtifactWindow x={53} y={112} w={694} h={306} title="Agent Release · 可复现的发布清单" hue="lavender">
      {rows.map(([name,fields],i)=><SlotTape key={name} x={75} y={157+i*40} cellH={33} cells={[{text:name,w:136,hue:'lavender'},{text:fields,w:512,hue:i===2?'yellow':'paper'}]}/>)}
    </ArtifactWindow>
    <Arrow points={[[400,422],[400,446]]}/>
    <Caption y={475}>Task 绑定 Release ID；在线修改 Prompt 也必须留下可追踪版本</Caption>
  </>;
}

function Lifecycle({paused}:{paused:boolean}) {
  return <>
    <Heading title="五阶段是证据闭环，不是一次走完的瀑布" sub="治理贯穿全过程：设计边界、实现策略、运行判定、检测风险、验证变更"/>
    <StepBadge x={125} y={107} num={1}/><StepBadge x={400} y={107} num={2}/><StepBadge x={675} y={107} num={3}/>
    <Card x={45} y={137} w={160} h={70} title="架构设计" sub="形态 / 自主性 / 责任边界" hue="sage"/>
    <Card x={320} y={137} w={160} h={70} title="构建" sub="候选 Release / 评估门禁" hue="lavender"/>
    <Card x={595} y={137} w={160} h={70} title="运行" sub="任务 / 状态 / 轨迹 / 成本" hue="blue"/>
    <Arrow points={[[205,172],[320,172]]}/><Arrow points={[[480,172],[595,172]]}/>
    <StepBadge x={675} y={290} num={4}/><StepBadge x={400} y={290} num={5}/>
    <Card x={595} y={325} w={160} h={70} title="治理" sub="策略 / 审批 / 审计 / 风险" hue="peach"/>
    <Card x={320} y={325} w={160} h={70} title="调优" sub="数据集 / 实验 / 候选补丁" hue="yellow"/>
    <Arrow points={[[675,207],[735,207],[735,315],[675,315],[675,325]]}/><Arrow points={[[595,360],[480,360]]}/>
    <Arrow points={[[480,345],[525,345],[525,225],[400,225],[400,207]]} label="回构建验证" animated paused={paused}/>
    <Arrow points={[[320,360],[125,360],[125,207]]} label="边界问题重设计" dashed/>
    <Caption y={455}>治理和调优发现结构性风险时，显式回到架构决策</Caption>
    <Caption y={475}>不是运行之后才治理：每一阶段都必须有策略与验证产物</Caption>
  </>;
}

function EvidenceLoop({paused}:{paused:boolean}) {
  return <>
    <Heading title="调优产出候选补丁，不直接改写生产 Agent" sub="观测、评估、发布必须接成一条可回溯链路"/>
    <Card x={55} y={130} w={160} h={65} title="生产事实" sub="Trace / 失败 / 成本 / 反馈" hue="blue"/>
    <Card x={320} y={130} w={160} h={65} title="复现与实验" sub="Dataset + Evaluator" hue="yellow"/>
    <Card x={585} y={130} w={160} h={65} title="候选补丁" sub="Prompt / Skill / Harness" hue="lavender"/>
    <Arrow points={[[215,162],[320,162]]}/><Arrow points={[[480,162],[585,162]]}/>
    <Card x={55} y={335} w={160} h={65} title="灰度与回滚" sub="观察新版本实际表现" hue="sage"/>
    <Card x={320} y={335} w={160} h={65} title="准入门禁" sub="评估 / 安全 / 审批" hue="peach"/>
    <Card x={585} y={335} w={160} h={65} title="回构建新版本" sub="版本化绑定全部要素" hue="lavender"/>
    <Arrow points={[[665,195],[665,335]]}/><Arrow points={[[585,367],[480,367]]}/><Arrow points={[[320,367],[215,367]]}/>
    <Arrow points={[[135,335],[135,195]]} label="继续取证" animated paused={paused}/>
    <VerdictBadge x={258} y={242} ok={false} text="候选补丁绕过门禁直进生产"/>
    <Caption y={460}>在线对比实验可以取证，但观测通道不是发布通道</Caption>
  </>;
}

function Redesign() {
  return <>
    <Heading title="失败证据先归因，再决定改参数还是重划边界" sub="修复粒度取决于风险来自局部实现，还是来自任务形态和权限模型"/>
    <ArtifactWindow x={240} y={112} w={320} h={100} title="问题证据" hue="yellow"><Caption y={171}>Trace、环境结果与评估缺口</Caption><Caption y={198}>定位风险到底在哪一层产生</Caption></ArtifactWindow>
    <Arrow points={[[300,216],[300,260],[210,260],[210,306]]}/><Arrow points={[[500,216],[500,260],[590,260],[590,306]]}/>
    <ArtifactWindow x={53} y={310} w={315} h={123} title="局部实现问题" hue="lavender"><Caption x={210} y={370}>上下文选择 / 参数 / 验证逻辑</Caption><Card x={77} y={387} w={267} h={31} title="回构建，形成可测候选补丁" hue="lavender"/></ArtifactWindow>
    <ArtifactWindow x={432} y={310} w={315} h={123} title="结构边界问题" hue="peach"><Caption x={590} y={370}>任务形态 / 自主范围 / 权限模型</Caption><Card x={456} y={387} w={267} h={31} title="回架构，重新评审边界" hue="peach"/></ArtifactWindow>
    <Caption y={475}>给每份自主性配上执行、观测、安全和评估，不为复杂而复杂</Caption>
  </>;
}
function ChapterSummary() {
  return <>
    <Heading title="把同一个任务放回三张图，检查有没有责任缺口" sub="模型之外的保障属于广义 Harness；业务应用始终定义目标与验收"/>
    <ArtifactWindow x={54} y={123} w={692} h={278} title="参考架构 · 最低充分检查" hue="sage">
      <StepBadge x={88} y={197} num={1}/><SlotTape x={116} y={175} cells={[{text:'组件',w:130,hue:'blue'},{text:'认知 / 编排 / 信息 / 受控行动',w:466}]}/>
      <StepBadge x={88} y={277} num={2}/><SlotTape x={116} y={255} cells={[{text:'平台',w:130,hue:'yellow'},{text:'执行可替换 / 事实持久 / 策略可执行',w:466}]}/>
      <StepBadge x={88} y={357} num={3}/><SlotTape x={116} y={335} cells={[{text:'生命周期',w:130,hue:'sage'},{text:'版本 → 运行证据 → 验证变更 → 新版本',w:466}]}/>
    </ArtifactWindow>
    <Caption y={461}>能力避免遗漏，责任避免混乱，证据闭环避免把演示当运营</Caption>
  </>;
}

export const pages: IllustrationPages = {
  'llm-ch02-guide': [{label:'第02章责任边界追问入口',canvas:'2d',render:(_p,select)=><Overview select={select}/>}],
  'llm-ch02-views': [
    {label:'同一状态库在三个视图中的责任',canvas:'2d',render:()=> <ThreeViews/>},
    {label:'五个责任域与业务到执行的主线',canvas:'2d',render:()=> <Domains/>},
    {label:'贯穿五个责任域的安全约束',canvas:'2d',render:()=> <Security/>},
    {label:'模型运行状态权限观测五项架构原则',canvas:'2d',render:()=> <Principles/>},
  ],
  'llm-ch02-core': [
    {label:'模型路由与完整行为回归',canvas:'iso',render:()=> <ModelRouting/>},
    {label:'编排循环与运行时的外置任务接口',canvas:'iso',render:p=> <Orchestration paused={p}/>},
    {label:'当前上下文容量与持久任务状态分工',canvas:'2d',render:()=> <ContextState/>},
    {label:'记忆知识技能的来源与治理关口',canvas:'2d',render:()=> <Assets/>},
    {label:'从能力发现到状态审计的行动六关',canvas:'2d',render:()=> <SixGates/>},
  ],
  'llm-ch02-action': [
    {label:'请求转为Task并绑定版本身份租户预算环境',canvas:'iso',render:()=> <RuntimeTask/>},
    {label:'技术隔离与授权审批结果核验',canvas:'iso',render:()=> <Sandbox/>},
    {label:'新实例读取不同的持久资源恢复任务',canvas:'iso',render:()=> <Recovery/>},
    {label:'控制面策略分发与执行数据资源面',canvas:'iso',render:()=> <Planes/>},
    {label:'模型工具任务三种网关的治理粒度',canvas:'2d',render:()=> <Gateways/>},
    {label:'四种部署形态的责任与运营取舍',canvas:'2d',render:()=> <Deployment/>},
  ],
  'llm-ch02-platform': [
    {label:'Agent Release锁定六类行为要素',canvas:'2d',render:()=> <Release/>},
    {label:'架构构建运行治理调优的五阶段闭环',canvas:'2d',render:p=> <Lifecycle paused={p}/>},
    {label:'生产证据回构建再经准入门禁',canvas:'2d',render:p=> <EvidenceLoop paused={p}/>},
    {label:'局部补丁与架构重新评审的分叉',canvas:'2d',render:()=> <Redesign/>},
  ],
  'llm-ch02-lifecycle': [{label:'三个视图与最低充分架构回顾',canvas:'2d',render:()=> <ChapterSummary/>}],
};

for (const group of Object.values(pages)) for (const page of group) {
  const draw = page.render;
  page.render = (paused, select) => <g className="golden-ch02"><style>{`.golden-ch02 path[marker-end]{filter:none}.golden-ch02 text[font-size="10.5"],.golden-ch02 text[font-size="10.8"],.golden-ch02 text[font-size="11"],.golden-ch02 text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused, select)}</g>;
}
