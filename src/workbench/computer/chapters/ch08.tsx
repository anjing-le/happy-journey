import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Intel SDM vol3 cache control protocol; Intel Optimization Manual vol1 false sharing; MIT 6.004 cache coherence.
const PREFIX = "cs-ch08";
const PROBLEM = "线程各写各的变量，为什么还是互相拖慢？";
const QUESTIONS = [["搬运单位到底多大？", "数据以缓存行为单位进入缓存"], ["多核副本怎样不打架？", "MESI控制读副本与写所有权"], ["各写各的为何争抢？", "不同变量落在同一行"], ["怎样隔开热点？", "按实际行边界对齐与填充"]];

function Guide({ select }: { select?: SelectLesson }) {
  return <>
    <Heading title={PROBLEM} sub="点击一个工程问题，拆开观察内部机制" />
    <DiagramZone x={50} y={106} w={700} h={296} title="四个切入口" hue="paper">
      {QUESTIONS.map(([question, hint], i) => <Card
        key={question}
        x={76 + (i % 2) * 334}
        y={132 + Math.floor(i / 2) * 132}
        w={314}
        h={100}
        title={question}
        sub={hint}
        hue={i % 2 === 0 ? 'blue' : 'sage'}
        active
        onClick={() => select?.(`${PREFIX}-${i + 1}`)}
      />)}
    </DiagramZone>
    <Caption>定量看增长、搬运和等待，避免靠名称选技术。</Caption>
  </>;
}


function Dual({step,paused,mode}:{step:number;paused:boolean;mode:number}) {
  const failure=mode===2&&step===1;
  const split=mode===2&&step===2;
  const states=mode===1?[['S','S'],['M','I'],['S','S']][step]:mode===0?[['E','I'],['S','S'],['M','I']][step]:step===2?['M(a)','M(b)']:['M','I'];
  return <>
    <MetricStrip items={[
      {label:'一致性粒度',value:'64B 示例'},
      {label:'核0 行状态',value:states[0],tone:'sage'},
      {label:'核1 行状态',value:states[1],tone:failure?'peach':'neutral'},
      {label:'所有权变化',value:split?'各自保持':failure?'反复往返':mode===0?['首次读入','只读共享','获取独占'][step]:mode===1?['共享读入','获取独占','获取最新值'][step]:'首次写入'},
    ]}/>
    <People x={110} y={335} count={1} label={mode===2||step===2&&mode===0||step===1&&mode===1?"线程0 · 写a":"线程0 · 读取"}/>
    <People x={666} y={335} count={1} label={mode===2?'线程1 · 写b':mode===0&&step===0?'线程1 · 待命':step===2&&mode===1?'线程1 · 再次读取':step===1&&mode===1?'线程1 · 副本失效':'线程1 · 读取'}/>
    <Cube x={250} y={222} title={`核0 · ${states[0]}`} glyph="cpu" spec={split?'独立行L':'缓存行L副本'} loadPct={failure?96:35} tone={failure?'peach':'sage'}/>
    <Cube x={550} y={222} title={`核1 · ${states[1]}`} glyph="cpu" spec={split?'独立行L+1':'缓存行L副本'} loadPct={failure?96:35} tone={failure?'peach':'accent'}/>
    <Wire points={[[153,340],[207,267]]} arrow active paused={paused}/>
    <Wire points={[[663,340],[596,267]]} arrow active paused={paused}/>
    <Cube x={400} y={380} title={split?'分行主存':'共享行L'} glyph="memory" spec={split?'a 与 b 隔离':'a / b / 其余字节'} tone="yellow"/>
    <Wire points={[[278,275],[355,366]]} arrow active paused={paused}/>
    <Wire points={[[522,275],[445,366]]} arrow active paused={paused}/>
    {!split&&<Wire points={[[305,223],[493,223]]} arrow active bidirectional={failure} failed={failure} label={failure?'写权限乒乓':'所有权 / 最新副本'} paused={paused}/>}
    <Ink x={400} y={109}>{mode===0?['读小变量也会填充整行','两核读可共享干净副本','核0写入前，核1的整行副本失效'][step]:mode===1?['当前两核均S；M已改 / E独占干净 / I无效','核0获得写所有权，修改后为M','核1再次读，向最新所有者取数据，形成共享'][step]:['a和b逻辑独立，却仍争同一条行的写所有权','交替写造成整行反复失效与重新获取','隔离到两个对齐行，各线程保持自己的写权限'][step]}</Ink>
    <Legend failure={failure} transfer="读写 / 所有权"/>
  </>;
}
function Scene1(p:{step:number;paused:boolean}) {return <Dual {...p} mode={0}/>;}
function Scene2(p:{step:number;paused:boolean}) {return <Dual {...p} mode={1}/>;}
function Scene3(p:{step:number;paused:boolean}) {return <Dual {...p} mode={2}/>;}
function Scene4({step}:{step:number;paused:boolean}) {
  return <>
    <Heading title={['不同变量，可以落在同一缓存行','按行边界隔离两个独立热点','真正共享同一变量，要改变更新模式'][step]}/>
    <Ink x={400} y={102}>{step===0?'行L：base对齐64B；a偏移0，b偏移8':step===1?'行L与行L+1各自对齐，检查实际对象地址':'每线程先写自己的分片，允许时再汇总'}</Ink>
    <DiagramZone x={72} y={135} w={656} h={111} title="行 L · 64B 示例" hue="blue">
      <Slots x={94} y={164} width={77} values={step===0?['a','b','空','空','空','空','空','空']:['a','填充','填充','填充','填充','填充','填充','填充']} active={[0,...(step===0?[1]:[])]}/>
    </DiagramZone>
    <Arrow points={[[400,256],[400,291]]} label={step===0?'核0写a / 核1写b':'分开布局；分片后按需合并'}/>
    <DiagramZone x={72} y={310} w={656} h={111} title={step===0?'硬件看到的是整行':'行 L+1 · 64B 示例'} hue="sage">
      <Slots x={94} y={338} width={77} values={step===0?['整行','独占','请求','使其他','副本','失效','','']:['b','填充','填充','填充','填充','填充','填充','填充']} active={step===0?[0,1]:[0]}/>
    </DiagramZone>
    <Caption>{step===2?'分片改变“何时得到全局值”的语义；发布与汇总仍需同步。':'内存占用、缓存容量与TLB成本随填充一起增加，必须测量权衡。'}</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch08-guide",
    "title": "本章导读",
    "scene": "cs-ch08-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "线程各写各的变量，为什么还是互相拖慢？",
        "lead": "线程各写各的变量，为什么还是互相拖慢？",
        "points": [
          {
            "label": "搬运单位到底多大？",
            "text": "数据以缓存行为单位进入缓存"
          },
          {
            "label": "多核副本怎样不打架？",
            "text": "MESI控制读副本与写所有权"
          },
          {
            "label": "各写各的为何争抢？",
            "text": "不同变量落在同一行"
          },
          {
            "label": "怎样隔开热点？",
            "text": "按实际行边界对齐与填充"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch08-1",
    "title": "8.1 行粒度搬运",
    "scene": "cs-ch08-1",
    "steps": [
      {
        "anchor": "取回整行",
        "title": "一个小变量会带回同一行的其他字节",
        "lead": "缓存以行粒度保存与传递数据。",
        "points": [
          {
            "label": "示例",
            "text": "常见64B行，内含8个8B计数器。"
          },
          {
            "label": "意义",
            "text": "读其中一个计数器，附近字节也可能一并进入缓存。"
          },
          {
            "label": "限定",
            "text": "实际行大小由架构决定，应查询目标硬件。"
          }
        ],
        "takeaway": "不要把变量大小误当硬件搬运单位。",
        "animated": true
      },
      {
        "anchor": "共享副本",
        "title": "两个核可以同时持有干净的读副本",
        "lead": "只读共享通常不需要反复争抢写所有权。",
        "points": [
          {
            "label": "现场",
            "text": "两核读取同一数据，缓存可同时为Shared。"
          },
          {
            "label": "好处",
            "text": "读命中直接使用本地有效副本。"
          },
          {
            "label": "边界",
            "text": "多个副本是否有效由一致性协议维护。"
          }
        ],
        "takeaway": "共享读和共享写的成本不同。",
        "animated": true
      },
      {
        "anchor": "整行权限",
        "title": "写入先获得这一整行的独占写权限",
        "lead": "硬件无法仅凭变量语义判断是否互不干扰。",
        "points": [
          {
            "label": "动作",
            "text": "写者获取行所有权，其他共享副本失效。"
          },
          {
            "label": "粒度",
            "text": "同一行里其他变量也受影响。"
          },
          {
            "label": "后果",
            "text": "对方下一次访问需要重新获取有效副本。"
          }
        ],
        "takeaway": "一致性粒度决定了并发数据布局的边界。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch08-2",
    "title": "8.2 MESI 所有权",
    "scene": "cs-ch08-2",
    "steps": [
      {
        "anchor": "读入状态",
        "title": "MESI把每行副本分成四种基本状态",
        "lead": "状态说明副本是否有效、是否脏、是否可独占。",
        "points": [
          {
            "label": "M / E",
            "text": "M为独占且已修改；E为独占且干净。"
          },
          {
            "label": "S / I",
            "text": "S为可共享干净副本；I为无效。"
          },
          {
            "label": "限定",
            "text": "用MESI解释基础行为，实机可使用扩展协议。"
          }
        ],
        "takeaway": "状态属于缓存行，不是整个核或整个缓存。",
        "animated": true
      },
      {
        "anchor": "共享转写",
        "title": "Shared副本要先让其他副本失效才能写",
        "lead": "写者获取独占所有权后，才可本地修改。",
        "points": [
          {
            "label": "现场",
            "text": "两核原本都是S，核0准备写入。"
          },
          {
            "label": "转换",
            "text": "其他核的该行转I，写者转M。"
          },
          {
            "label": "代价",
            "text": "失效确认、互连流量与等待被计入写成本。"
          }
        ],
        "takeaway": "写共享数据不只是执行一条加法。",
        "animated": true
      },
      {
        "anchor": "再次取读",
        "title": "另一核要读已修改行，需找到最新所有者",
        "lead": "最新值可能仍在其他核缓存，并未立刻写回主存。",
        "points": [
          {
            "label": "获取",
            "text": "一致性系统定位持有最新数据的缓存或下层。"
          },
          {
            "label": "转换",
            "text": "基础MESI模型下，恢复共享的干净副本。"
          },
          {
            "label": "边界",
            "text": "缓存一致性不等于跨变量的程序内存顺序。"
          }
        ],
        "takeaway": "线程同步还需要语言内存模型与正确的原子操作。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch08-3",
    "title": "8.3 伪共享与填充",
    "scene": "cs-ch08-3",
    "steps": [
      {
        "anchor": "逻辑独立",
        "title": "两个计数器不同，却挤在同一行里",
        "lead": "业务变量不共享，不代表硬件权限不共享。",
        "points": [
          {
            "label": "布局",
            "text": "核0写a、核1写b，a和b都落在行L。"
          },
          {
            "label": "结果",
            "text": "每次交替写都可能抢走整行所有权。"
          }
        ],
        "takeaway": "不同变量也要检查是否共用一条缓存行。",
        "animated": true
      },
      {
        "anchor": "所有权往返",
        "title": "频繁交替写把行变成乒乓球",
        "lead": "核数增加后，互连争用可能吞掉并行收益。",
        "points": [
          {
            "label": "现场",
            "text": "核0写a令核1副本失效；核1写b又反过来。"
          },
          {
            "label": "指标",
            "text": "观察缓存间传输、HITM或对应架构计数器。"
          },
          {
            "label": "限定",
            "text": "示意往返次数不是固定延迟或性能倍率。"
          }
        ],
        "takeaway": "先确认伪共享，别把所有扩展性差都归因给它。",
        "animated": true
      },
      {
        "anchor": "分行隔离",
        "title": "把独立热点放进不同缓存行",
        "lead": "对齐与填充减少无意义争夺，但会占更多空间。",
        "points": [
          {
            "label": "布局",
            "text": "a与b放入各自对齐的行；同一变量仍需同步。"
          },
          {
            "label": "收益",
            "text": "独立写能保持各自行的所有权。"
          },
          {
            "label": "代价",
            "text": "内存、缓存容量与TLB压力可能增加。"
          }
        ],
        "takeaway": "填充后验证真实地址、吞吐与内存成本。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch08-4",
    "title": "8.4 布局与边界",
    "scene": "cs-ch08-4",
    "steps": [
      {
        "anchor": "共行剖面",
        "title": "8个8B槽组成一条64B示例缓存行",
        "lead": "变量名字不同，仍可能共用同一硬件权限单元。",
        "points": [
          {
            "label": "示例",
            "text": "a在偏移0，b在偏移8，都属于行L。"
          },
          {
            "label": "对齐",
            "text": "只有知道起始地址与实际行大小，才能判断边界。"
          }
        ],
        "takeaway": "对象自身对齐与字段间距都要核对。"
      },
      {
        "anchor": "隔行布局",
        "title": "填充要跨过实际行边界，不是随便加字节",
        "lead": "只增大结构大小，未必把两个热点真正隔开。",
        "points": [
          {
            "label": "示例",
            "text": "a占行L，b从下一个对齐的64B边界开始。"
          },
          {
            "label": "语言",
            "text": "检查布局注解、分配器及编译器是否遵守预期。"
          }
        ],
        "takeaway": "使用平台提供的干扰间隔信息，并实测地址。"
      },
      {
        "anchor": "真正共享",
        "title": "如果两个线程写同一计数器，填充也无效",
        "lead": "真共享需要减少争用或改变汇总方式。",
        "points": [
          {
            "label": "分片",
            "text": "每线程本地累计，按周期或结束时汇总。"
          },
          {
            "label": "代价",
            "text": "即时全局值变成延迟汇总，语义必须允许。"
          },
          {
            "label": "同步",
            "text": "最终合并与发布仍需正确同步。"
          }
        ],
        "takeaway": "填充解决伪共享，分片改变真共享模式。"
      }
    ]
  }
];

const pages: IllustrationPages = {
  [PREFIX + "-guide"]: [{label: PROBLEM, canvas: "2d", render: (_paused, select) => <Guide select={select} />}],
  [PREFIX + "-1"]: [0, 1, 2].map((step) => ({
    label: lessons[1].steps[step].title,
    canvas: "iso",
    render: (paused) => <Scene1 step={step} paused={paused} />,
  })),
  [PREFIX + "-2"]: [0, 1, 2].map((step) => ({
    label: lessons[2].steps[step].title,
    canvas: "iso",
    render: (paused) => <Scene2 step={step} paused={paused} />,
  })),
  [PREFIX + "-3"]: [0, 1, 2].map((step) => ({
    label: lessons[3].steps[step].title,
    canvas: "iso",
    render: (paused) => <Scene3 step={step} paused={paused} />,
  })),
  [PREFIX + "-4"]: [0, 1, 2].map((step) => ({
    label: lessons[4].steps[step].title,
    canvas: "2d",
    render: (paused) => <Scene4 step={step} paused={paused} />,
  })),
};

export const chapter: ComputerChapterModule = {
  id: PREFIX,
  part: "计算机组成原理",
  title: "08 · 缓存行与多核一致性",
  swatch: "#e5c891",
  lessons,
  pages,
};
