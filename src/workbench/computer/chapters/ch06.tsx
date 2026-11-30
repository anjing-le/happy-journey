import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: RISC-V unprivileged ISA base integer specification; MIT 6.004 computation structures pipeline lectures; Intel optimization manual.
const PREFIX = "cs-ch06";
const PROBLEM = "一条指令怎样变成寄存器里的结果？";
const QUESTIONS = [["指令从哪来？", "PC、指令存储与译码控制"], ["五段怎样重叠？", "吞吐提升不等于单条延迟消失"], ["相关与分支怎么堵？", "转发、停顿与预测失败冲刷"], ["时间格里发生什么？", "逐周期检查占用与气泡"]];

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


const pipeline = ['取指 F','译码 D','执行 E','访存 M','写回 W'];
function Pipeline({step,paused,mode}:{step:number;paused:boolean;mode:number}) {
  const failed=mode===2&&step===2;
  return <>
    <MetricStrip items={[
      {label:'阶段模型',value:'教学五级'},
      {label:mode===0?'示例指令':'阶段状态',value:mode===0?'ADD x3,x1,x2':failed?'错误路径作废':mode===1&&step===2?'load-use 停顿':'依次推进'},
      {label:'结果 / 进度',value:mode===0?['等待取指','ALU = 11','x3 = 11'][step]:mode===1?['3条 / 15周期','3条 / 7周期','示例多1气泡'][step]:['旁路转发','预测待核验','重定向 PC'][step],tone:failed?'peach':'sage'},
    ]}/>
    <Ink x={400} y={105}>{mode===0?['PC → 指令编码 → 操作字段','x1=4 与 x2=7 进入ALU，计算11','结果写回x3；顺序PC推进或由分支重定向'][step]:mode===1?['串行基线：每条走完五段，才让下一条进入','重叠：每段处理不同指令，填满后每周期可完成一条','依赖尚未满足时暂停相关级，保留其他正确工作'][step]:['从执行后级把结果转发给下一条输入','预测先填充后续阶段，分支结果随后核验','错误路径的年轻指令作废，从正确地址重取'][step]}</Ink>
    {pipeline.map((name,i)=><g key={i}>
      {i<4&&<Wire points={[[145+i*145,305],[190+i*145,305]]} arrow active paused={paused} failed={failed&&i===0}/>}
      <Cube x={100+i*145} y={270} title={name} spec={mode===0?['PC=0x1000','ADD x3,x1,x2','4 + 7','无需数据访问','x3 ← 11'][i]:mode===1?step===0?(i===0?'I1 准备进入':'尚未占用'):step===1?(i<3?`指令 I${3-i}`:'尚未到达'):(i===2?'插入气泡':i<2?'等待 load 数据':'load 继续推进'):failed?['正确目标 0x1080','错误指令作废','分支已核验','较老指令继续','较老结果提交'][i]:mode===2&&step===0?(i===2?'下条输入 ← 11':i===3?'上条结果 · 11':'正常工作'):mode===2&&step===1?(i===0?'预测路径取指':i===2?'分支尚未判定':'推测 / 先前工作'):'正常工作'} glyph={i===3?'memory':'cpu'} tone={failed&&i===1||mode===1&&(step===0&&i>0||step===1&&i>2)?'ghost':mode===1&&step===2&&i===2?'peach':mode===0&&i<step*2+1?'sage':'accent'}/>
    </g>)}
    {mode===2&&<Wire points={step===0?[[535,355],[535,408],[390,408],[390,345]]:[[395,355],[395,408],[100,408],[100,342]]} arrow active label={step===0?'结果旁路至ALU输入':failed?'正确目标恢复':'预测目标 PC'} paused={paused}/>}
    {mode<2&&<People x={344} y={390} count={mode===1&&step>0?3:1} label={mode===0?'程序指令流':'独立指令 / 相关指令'}/>}
    <Legend failure={failed} transfer="指令 / 数据"/>
  </>;
}
function Scene1(p:{step:number;paused:boolean}) { return <Pipeline {...p} mode={0}/>; }
function Scene2(p:{step:number;paused:boolean}) { return <Pipeline {...p} mode={1}/>; }
function Scene3(p:{step:number;paused:boolean}) { return <Pipeline {...p} mode={2}/>; }
function Scene4({step}:{step:number;paused:boolean}) {
  const rows=step===0?['FDEMW..........','.....FDEMW.....','..........FDEMW']:step===1?['FDEMW...','.FDEMW..','..FDEMW.']:['FDEMW...','.FD·EMW.','..F·DEMW'];
  return <>
    <Heading title={['串行：三条指令要走 15 周期','重叠：三条独立指令 7 周期','load-use：插入一次气泡等待'][step]}/>
    <Ink x={400} y={100}>F取指 / D译码 / E执行 / M访存 / W写回；· 表示停顿</Ink>
    {Array.from({length:step===0?15:8},(_,i)=><Ink key={i} x={141+i*(step===0?39:74)} y={149} size={11}>T{i+1}</Ink>)}
    {rows.map((r,j)=><g key={j}>
      <Ink x={79} y={206+j*77}>I{j+1}</Ink>
      {r.split('').map((v,i)=><g key={i}>
        <rect x={122+i*(step===0?39:74)} y={179+j*77} width={step===0?35:69} height={48} rx={5} stroke="#aaa194" fill={v==='.'?'#f7f2e9':v==='·'?'#f5c7ba':'#c2ddc0'}/>
        {v!=='.'&&<Ink x={140+i*(step===0?39:74)} y={209+j*77}>{v}</Ink>}
      </g>)}
    </g>)}
    <Caption>理想化时序用于定位等待；真实 CPU 可有多发射、乱序与不同级数。</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch06-guide",
    "title": "本章导读",
    "scene": "cs-ch06-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "一条指令怎样变成寄存器里的结果？",
        "lead": "一条指令怎样变成寄存器里的结果？",
        "points": [
          {
            "label": "指令从哪来？",
            "text": "PC、指令存储与译码控制"
          },
          {
            "label": "五段怎样重叠？",
            "text": "吞吐提升不等于单条延迟消失"
          },
          {
            "label": "相关与分支怎么堵？",
            "text": "转发、停顿与预测失败冲刷"
          },
          {
            "label": "时间格里发生什么？",
            "text": "逐周期检查占用与气泡"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch06-1",
    "title": "6.1 一条指令的旅程",
    "scene": "cs-ch06-1",
    "steps": [
      {
        "anchor": "取指译码",
        "title": "PC 给出指令地址，译码决定要做什么",
        "lead": "机器不执行源码，而是执行编码后的指令。",
        "points": [
          {
            "label": "取指",
            "text": "PC 指向下一条机器指令，从指令存储取回。"
          },
          {
            "label": "译码",
            "text": "拆出操作码、寄存器编号与立即数。"
          }
        ],
        "takeaway": "这里是教学五级模型，不代表所有 CPU 内部结构。",
        "animated": true
      },
      {
        "anchor": "读取执行",
        "title": "执行阶段读取操作数并产生结果",
        "lead": "寄存器提供数据，ALU完成算术或地址计算。",
        "points": [
          {
            "label": "示例",
            "text": "ADD x3,x1,x2；读取x1=4、x2=7。"
          },
          {
            "label": "执行",
            "text": "ALU求出11，结果尚未写回目标寄存器。"
          },
          {
            "label": "访存",
            "text": "普通ADD不需数据读盘；load/store另走访存。"
          }
        ],
        "takeaway": "区分指令取回、数据访存与算术运算。",
        "animated": true
      },
      {
        "anchor": "写回推进",
        "title": "写回让结果成为后续指令可用的状态",
        "lead": "写回目标寄存器后，架构状态才包含该结果。",
        "points": [
          {
            "label": "交付",
            "text": "x3=11，下一条依赖指令才能使用正确数值。"
          },
          {
            "label": "PC",
            "text": "顺序执行推进到下一条；分支可改目标地址。"
          },
          {
            "label": "现代实现",
            "text": "乱序处理器还要按规则提交，避免错误路径生效。"
          }
        ],
        "takeaway": "教学模型与具体微架构细节要区分。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch06-2",
    "title": "6.2 流水线与吞吐",
    "scene": "cs-ch06-2",
    "steps": [
      {
        "anchor": "串行基线",
        "title": "不重叠时，下一条指令等全部阶段结束",
        "lead": "五个阶段串行占用，很多部件在等待。",
        "points": [
          {
            "label": "假设",
            "text": "每阶段1周期，单条指令需5周期。"
          },
          {
            "label": "三条",
            "text": "完全串行共需15周期，忽略其他开销。"
          }
        ],
        "takeaway": "这是理想计时模型，不是实机性能承诺。",
        "animated": true
      },
      {
        "anchor": "重叠执行",
        "title": "不同指令占不同阶段，让部件同时忙起来",
        "lead": "流水线改善稳定吞吐，未必缩短单条延迟。",
        "points": [
          {
            "label": "重叠",
            "text": "前条执行时，后条译码、更后条取指。"
          },
          {
            "label": "理想",
            "text": "五级流水线完成n条约n+4周期。"
          },
          {
            "label": "三条",
            "text": "由15周期变7周期，不是每条只耗1周期。"
          }
        ],
        "takeaway": "区分 latency、吞吐与启动排空成本。",
        "animated": true
      },
      {
        "anchor": "依赖停顿",
        "title": "理想每周期一条，遇到相关就要等",
        "lead": "后条等不到正确数据时，流水线不能硬往前推。",
        "points": [
          {
            "label": "数据相关",
            "text": "load结果尚未可用，后条却立即使用。"
          },
          {
            "label": "气泡",
            "text": "暂停相关阶段，插入无有效工作的周期。"
          },
          {
            "label": "边界",
            "text": "增加级数也会增加控制与相关处理成本。"
          }
        ],
        "takeaway": "IPC低要拆成供给、依赖、内存和分支原因。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch06-3",
    "title": "6.3 转发与分支恢复",
    "scene": "cs-ch06-3",
    "steps": [
      {
        "anchor": "转发数据",
        "title": "结果可从中间阶段直接供给后条使用",
        "lead": "转发绕过等待写回的部分延迟。",
        "points": [
          {
            "label": "路径",
            "text": "ALU结果从执行后级送到下一条ALU输入。"
          },
          {
            "label": "限制",
            "text": "load数据到达太晚时，仍可能需要气泡。"
          }
        ],
        "takeaway": "转发降低部分相关代价，不消灭所有等待。",
        "animated": true
      },
      {
        "anchor": "预测前进",
        "title": "分支还未判定时，先按预测方向取指",
        "lead": "预测用猜测换取连续供给，但结果必须核验。",
        "points": [
          {
            "label": "前进",
            "text": "预测跳转目标，继续填满后续阶段。"
          },
          {
            "label": "隔离",
            "text": "推测执行不能随意把错误结果提交为架构状态。"
          },
          {
            "label": "核验",
            "text": "分支真正算出条件后，检查方向与目标。"
          }
        ],
        "takeaway": "预测准确率与恢复成本必须一起看。",
        "animated": true
      },
      {
        "anchor": "冲刷重取",
        "title": "预测错了，丢掉年轻指令并重定向 PC",
        "lead": "冲刷损失已经做出的无效工作，还要重新填充。",
        "points": [
          {
            "label": "恢复",
            "text": "标记错误路径指令无效，从正确目标重新取指。"
          },
          {
            "label": "成本",
            "text": "罚时随流水线、判定位置与具体微架构变化。"
          },
          {
            "label": "优化",
            "text": "改善数据布局或分支可预测性前，先确认瓶颈。"
          }
        ],
        "takeaway": "不要把某个 CPU 的分支罚时写成通用常数。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch06-4",
    "title": "6.4 逐周期时间表",
    "scene": "cs-ch06-4",
    "steps": [
      {
        "anchor": "串行时间",
        "title": "先按周期画出每个阶段占用",
        "lead": "同样的工作，不重叠就会产生明显空闲。",
        "points": [
          {
            "label": "阶段",
            "text": "F取指、D译码、E执行、M访存、W写回。"
          },
          {
            "label": "基线",
            "text": "三条独立指令，教学模型共15周期。"
          }
        ],
        "takeaway": "时间格先明确每列代表一个周期。"
      },
      {
        "anchor": "对角重叠",
        "title": "流水线是沿时间错开的阶段对角线",
        "lead": "每个周期不同指令占不同阶段。",
        "points": [
          {
            "label": "三条",
            "text": "理想5级下，3条指令7周期完成。"
          },
          {
            "label": "判断",
            "text": "没有同周期争同资源、数据或控制冲突。"
          }
        ],
        "takeaway": "吞吐公式只在假设成立时适用。"
      },
      {
        "anchor": "插入气泡",
        "title": "依赖产生空白格，等待必须真实计入",
        "lead": "气泡不是少算一条指令，而是多用一个周期。",
        "points": [
          {
            "label": "示例",
            "text": "load-use相关插入一个等待周期。"
          },
          {
            "label": "结果",
            "text": "同样三条指令，示例由7变8周期。"
          },
          {
            "label": "核验",
            "text": "真实停顿数量取决于实际转发与时序设计。"
          }
        ],
        "takeaway": "用硬件计数器验证停顿来源，不只看总耗时。"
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
  title: "06 · CPU 与指令流水线",
  swatch: "#e5c891",
  lessons,
  pages,
};
