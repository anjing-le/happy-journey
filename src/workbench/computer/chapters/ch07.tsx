import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Intel optimization reference manual memory hierarchy; MIT 6.004 caches; cacheline sizes are architecture-specific. Latencies illustrative orders only.
const PREFIX = "cs-ch07";
const PROBLEM = "CPU 很快，为什么大部分时间还在等数据？";
const QUESTIONS = [["数据要走多远？", "容量、延迟与价格形成阶梯"], ["热数据能留下吗？", "时间局部性与工作集容量"], ["为什么批量搬运？", "空间局部性与跨行步长"], ["命中到底查什么？", "标签、组索引与行内偏移"]];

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


function Scene1({step,paused}:{step:number;paused:boolean}) {
  const tiers=[['寄存器','≈ns量级',1],['L1/L2/L3','ns…几十ns',3],['主存','≈百ns量级',5],['SSD','几十…百μs',8]] as const;
  return <>
    <MetricStrip items={[
      {label:'示意口径',value:'数量级 / 非承诺'},
      {label:'近远跨度',value:step?'ns → μs':'小快 → 大慢',tone:'yellow'},
      {label:'当前路线',value:step===2?'命中后停止下探':'向下找数据'},
    ]}/>
    <People x={96} y={328} count={1} label="执行线程"/>
    {tiers.map(([name,latency,count],i)=><g key={name}>
      <Tower x={250+i*150} y={355} count={count} label={name} tone={i===3?'lavender':i===2?'yellow':'sage'}/>
      <Ink x={250+i*150} y={159} size={11}>{latency}</Ink>
      {i<3&&<Wire points={[[275+i*150,346],[355+i*150,346]]} arrow active={step!==2||i===0} paused={paused}/>}
    </g>)}
    <Wire points={[[140,337],[204,337]]} arrow active paused={paused}/>
    <Ink x={400} y={108}>{step===2?'近层命中就不继续下探，平均代价由访问分布决定':'层级越往右容量通常更大；堆高表示容量，不按延迟线性比例'}</Ink>
    <Ink x={400} y={435} size={12}>SSD经I/O进入主存；CPU常规load不直接寻址SSD文件</Ink>
    <Legend transfer="查找 / 搬运"/>
  </>;
}
function Scene2({step,paused}:{step:number;paused:boolean}) {
  return <>
    <MetricStrip items={[
      {label:'示例缓存预算',value:'8 块'},
      {label:'当前工作集',value:step===0?'4 块':step===1?'12 块':'4 块 / 批'},
      {label:'重复访问',value:step===1?'持续替换':'块内复用',tone:step===1?'peach':'sage'},
    ]}/>
    <People x={104} y={314} count={3} label="重复计算"/>
    <Cube x={342} y={230} title="近端缓存" glyph="cache" spec="工作预算 · 8 块" loadPct={step===1?100:50} tone={step===1?'peach':'sage'}/>
    <Cube x={630} y={296} title="主存工作集" glyph="memory" spec={step===1?'12 块轮转':'分块装入'} loadPct={step===1?95:35} tone="yellow"/>
    <Wire points={[[148,322],[290,272]]} arrow active paused={paused}/>
    <Wire points={[[404,274],[470,310],[580,336]]} arrow active failed={step===1} paused={paused}/>
    <Wire points={[[590,371],[465,412],[343,335]]} arrow active paused={paused} label={step===2?'完成当前块再换下一块':'填充 / 替换'}/>
    {[0,1,2,3].map(i=><Tile key={i} x={252+i*54} y={427} value={step===1?i+8:i+1} tone={step===1?'peach':'sage'} width={1.2}/>)}
    <Ink x={400} y={108}>{['反复使用同一小组数据，第一次填充被多次摊薄','活跃集超过预算，刚装入的块可能很快又被淘汰','分块重排访问顺序，在换块前把局部工作做完'][step]}</Ink>
    <Legend failure={step===1}/>
  </>;
}
function Scene3({step,paused}:{step:number;paused:boolean}) {
  return <>
    <MetricStrip items={[
      {label:'示例行大小',value:'64 B'},
      {label:'每次消费',value:'4 B'},
      {label:'每行有用字节',value:step===1?'4 / 64 B':'64 / 64 B',tone:step===1?'peach':'sage'},
      {label:'访问步长',value:step===1?'64 B':'4 B'},
    ]}/>
    <People x={100} y={324} count={1} label="扫描线程"/>
    <Cube x={297} y={214} title="缓存行" glyph="cache" spec="64 B 示例" loadPct={step===1?6:100} loadLabel={step===1?'利用6%':'利用100%'} tone={step===1?'peach':'sage'}/>
    <Wire points={[[143,330],[245,255]]} arrow active paused={paused}/>
    {Array.from({length:12},(_,i)=><Tile key={i} x={440+(i%4)*73} y={210+Math.floor(i/4)*85} value={step===1?i*64:i*4} tone={step===1&&i%4!==0?'ghost':'sage'} width={1.25}/>)}
    <Wire points={[[365,257],[402,257],[402,step===1?386:219]]} arrow active paused={paused}/>
    <Ink x={400} y={108}>{['相邻地址递增，一行内带回的字节大多被消费','每跨64B只取4B，其他字节付了搬运费却没被用上','按行遍历或分离热点字段，让相邻访问对准相邻数据'][step]}</Ink>
    <Ink x={400} y={432} size={12}>槽内数值为字节偏移示意；不能只用迭代次数估算内存流量</Ink>
    <Legend transfer="访问地址"/>
  </>;
}
function Scene4({step}:{step:number;paused:boolean}) {
  return <>
    <Heading title={['地址字段各管一件事','先定位组，再对有效位与标签','未命中要填充，脏受害行还要处理'][step]}/>
    <Slots x={104} y={130} values={['TAG 高位','组索引','offset 6bit']} width={198} active={[step===0?2:1]}/>
    <Arrow points={[[400,209],[400,265]]} label={step===0?'低6位选64字节行内位置':'同组候选逐路核验tag'}/>
    <DiagramZone x={90} y={281} w={620} h={136} title="示例组：2 路相联" hue="blue">
      <Slots x={120} y={312} values={step===2?['valid=1','tag=新','dirty=0','行数据']:['valid=1','tag=A','dirty=1','行数据']} width={141} active={step===1?[0,1]:step===2?[1,3]:[3]}/>
      <Ink x={400} y={397} size={12}>{step===2?'旧脏行完成写回/转交，再把新行与标签一起装入':'还有一路候选；有效且tag匹配才算命中，不只看组号'}</Ink>
    </DiagramZone>
    <Caption>示意字段宽度不按真实比例；具体索引方式以目标微架构为准。</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch07-guide",
    "title": "本章导读",
    "scene": "cs-ch07-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "CPU 很快，为什么大部分时间还在等数据？",
        "lead": "CPU 很快，为什么大部分时间还在等数据？",
        "points": [
          {
            "label": "数据要走多远？",
            "text": "容量、延迟与价格形成阶梯"
          },
          {
            "label": "热数据能留下吗？",
            "text": "时间局部性与工作集容量"
          },
          {
            "label": "为什么批量搬运？",
            "text": "空间局部性与跨行步长"
          },
          {
            "label": "命中到底查什么？",
            "text": "标签、组索引与行内偏移"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch07-1",
    "title": "7.1 存储延迟阶梯",
    "scene": "cs-ch07-1",
    "steps": [
      {
        "anchor": "快小近",
        "title": "越靠近执行单元，通常越快也越小",
        "lead": "容量与延迟无法在所有层级同时做到最好。",
        "points": [
          {
            "label": "近端",
            "text": "寄存器、L1/L2/L3 缓存服务活跃计算。"
          },
          {
            "label": "远端",
            "text": "主存存工作集，SSD承载更大持久数据。"
          },
          {
            "label": "限定",
            "text": "层级与共享方式因CPU而异。"
          }
        ],
        "takeaway": "用目标机器实测，别把量级示意当硬指标。",
        "animated": true
      },
      {
        "anchor": "远端等待",
        "title": "从纳秒到微秒，差的是多个数量级",
        "lead": "一次缓存未命中可能掩盖大量算术优化。",
        "points": [
          {
            "label": "量级",
            "text": "近端约ns，主存约百ns，SSD约几十到百μs。"
          },
          {
            "label": "假设",
            "text": "这里只说明数量级，设备、队列与访问模式均影响结果。"
          },
          {
            "label": "区别",
            "text": "延迟是一次要等多久，带宽是持续搬多少。"
          }
        ],
        "takeaway": "先分清延迟、带宽与并行度。",
        "animated": true
      },
      {
        "anchor": "层层命中",
        "title": "实际平均代价取决于每级命中率",
        "lead": "大部分访问留在近端，才能摊薄远端代价。",
        "points": [
          {
            "label": "路线",
            "text": "L1未命中再查下一层，不是每次都直达SSD。"
          },
          {
            "label": "平均",
            "text": "用各级命中与未命中代价加权。"
          },
          {
            "label": "边界",
            "text": "SSD数据需经I/O进入主存，不能当普通缓存指令直接读。"
          }
        ],
        "takeaway": "看哪一级未命中，以及未命中后去哪里。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch07-2",
    "title": "7.2 时间局部性",
    "scene": "cs-ch07-2",
    "steps": [
      {
        "anchor": "热键复用",
        "title": "刚读过的数据很可能很快再被读到",
        "lead": "缓存把短期重复访问留在更近的位置。",
        "points": [
          {
            "label": "示例",
            "text": "循环反复更新同一组计数器。"
          },
          {
            "label": "机制",
            "text": "第一次填充后，后续读取复用缓存副本。"
          }
        ],
        "takeaway": "热度来自访问序列，不来自数据结构名称。",
        "animated": true
      },
      {
        "anchor": "工作集溢出",
        "title": "热数据超过缓存，刚读进来又被挤出去",
        "lead": "命中率下降会把原先的算术循环变成搬运循环。",
        "points": [
          {
            "label": "现场",
            "text": "示例缓存容纳8块，活跃集扩大到12块。"
          },
          {
            "label": "结果",
            "text": "重复轮转可能不断替换，具体由映射与策略决定。"
          },
          {
            "label": "诊断",
            "text": "工作集、关联度冲突与容量问题分开看。"
          }
        ],
        "takeaway": "缓存容量是预算，不是越堆数据越快。",
        "animated": true
      },
      {
        "anchor": "分块重用",
        "title": "分块让当前活跃数据留在近端反复使用",
        "lead": "把大任务切成适合缓存的小块。",
        "points": [
          {
            "label": "改序",
            "text": "先完成一个块内的多次运算，再换下一块。"
          },
          {
            "label": "收益",
            "text": "减少相同数据在远近层反复往返。"
          },
          {
            "label": "代价",
            "text": "块太小增加循环管理，太大又溢出。"
          }
        ],
        "takeaway": "块大小要结合数据类型、缓存与算法验证。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch07-3",
    "title": "7.3 空间局部性",
    "scene": "cs-ch07-3",
    "steps": [
      {
        "anchor": "相邻复用",
        "title": "一次取行同时带回附近多个数据",
        "lead": "相邻访问能用上已经支付过搬运费的字节。",
        "points": [
          {
            "label": "示例",
            "text": "64B行包含16个4B整数。"
          },
          {
            "label": "收益",
            "text": "连续扫描能在一行内消费多个元素。"
          }
        ],
        "takeaway": "这里使用常见64B示例，不覆盖所有架构。",
        "animated": true
      },
      {
        "anchor": "大步跨行",
        "title": "大步长可能每次只用一小部分搬回的数据",
        "lead": "相同算术量，地址序列不同，流量就不同。",
        "points": [
          {
            "label": "步长",
            "text": "每隔64B取一个4B整数，示例有效利用仅1/16。"
          },
          {
            "label": "代价",
            "text": "缓存污染、TLB访问与带宽都可能上升。"
          },
          {
            "label": "限定",
            "text": "硬件预取可部分缓解，但不能制造未使用字节价值。"
          }
        ],
        "takeaway": "比较字节流量，不只比较循环迭代次数。",
        "animated": true
      },
      {
        "anchor": "改变布局",
        "title": "按实际消费顺序安排字段与遍历方向",
        "lead": "结构布局和循环顺序能提高有用字节比例。",
        "points": [
          {
            "label": "行优先",
            "text": "二维行优先数组按行遍历更连续。"
          },
          {
            "label": "字段分离",
            "text": "只扫描少数字段时，SoA可减少无用字段搬运。"
          },
          {
            "label": "取舍",
            "text": "若总是一起访问全部字段，AoS也可能更合适。"
          }
        ],
        "takeaway": "布局选择跟访问模式一起验证。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch07-4",
    "title": "7.4 缓存寻址剖面",
    "scene": "cs-ch07-4",
    "steps": [
      {
        "anchor": "地址拆分",
        "title": "地址不是只有一个编号，还分三段职责",
        "lead": "行内偏移找字节，组索引找候选组，标签确认身份。",
        "points": [
          {
            "label": "示例",
            "text": "教学地址：高位tag，中位index，低6位offset。"
          },
          {
            "label": "前提",
            "text": "64B示例缓存行，行内偏移需要6bit。"
          }
        ],
        "takeaway": "真实缓存索引与地址翻译细节由微架构决定。"
      },
      {
        "anchor": "比较标签",
        "title": "落到同一组，不代表就是同一行",
        "lead": "标签与有效位共同判断命中。",
        "points": [
          {
            "label": "槽位",
            "text": "相联缓存同组可有多路候选。"
          },
          {
            "label": "确认",
            "text": "有效位为1且tag匹配才可返回数据。"
          },
          {
            "label": "冲突",
            "text": "不同地址挤在同组，即使总容量未满也会替换。"
          }
        ],
        "takeaway": "容量未满也会未命中，检查组映射冲突。"
      },
      {
        "anchor": "替换填充",
        "title": "未命中后，填充整行并更新元数据",
        "lead": "缓存不是只搬一个请求字节。",
        "points": [
          {
            "label": "填充",
            "text": "从下一层取行，替换策略选择受害者。"
          },
          {
            "label": "脏行",
            "text": "修改过的行可能先要写回或转交所有者。"
          },
          {
            "label": "计费",
            "text": "填充和写回都会形成额外流量。"
          }
        ],
        "takeaway": "缓存命中率与字节流量要一起解释性能。"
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
  title: "07 · 存储金字塔与局部性",
  swatch: "#e5c891",
  lessons,
  pages,
};
