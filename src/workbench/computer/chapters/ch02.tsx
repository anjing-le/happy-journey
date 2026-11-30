import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Open Data Structures ch2/3/5; Redis dict.c incremental rehash; Intel SDM cache organization.
const PREFIX = "cs-ch02";
const PROBLEM = "同样 O(n)，为什么遍历速度差很多？";
const QUESTIONS = [["连续为什么更快？", "一条缓存行带回多个相邻元素"], ["链表省了什么？", "改指针快，但找到节点并不免费"], ["哈希怎样找桶？", "散列、冲突与负载共同决定代价"], ["扩容怎样不长停？", "双表并存，逐桶搬迁"]];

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


function Scene1({ step, paused }: { step: number; paused: boolean }) {
  return <>
    <MetricStrip items={[
      { label: '元素大小', value: '4 B' },
      { label: '示例缓存行', value: '64 B' },
      { label: '相邻元素复用', value: step ? '16 / 行' : '首次取回', tone: 'sage' },
      { label: '中间插入', value: step === 2 ? '搬移 6 项' : '未发生', tone: step === 2 ? 'yellow' : 'neutral' },
    ]} />
    <People x={112} y={310} count={1} label="遍历线程" />
    <Cube x={318} y={233} title="L1 缓存" glyph="cache" spec="示例 · 64B 行" loadPct={step ? 6 : 100} loadLabel={step ? "未命中6%" : "首次未命中"} tone="sage" />
    <Wire points={[[155, 316], [240, 288], [275, 275]]} arrow active paused={paused} />
    {Array.from({ length: 8 }, (_, i) => <Tile key={i} x={435 + i * 34} y={300 + i * 9} value={step === 2 && i > 1 ? i === 2 ? '新' : i - 1 : i} tone={step === 2 && i > 1 ? 'yellow' : step > 0 ? 'sage' : 'accent'} />)}
    <Wire points={[[450, 283], [398, 240]]} arrow active label={step === 2 ? '后缀搬移' : '整行填充'} paused={paused} />
    <Ink x={400} y={108}>{['先取一个元素，缓存带回附近的一整行', '后续访问落在同一行，减少主存往返', '插入 a[2]：连续性要求后缀腾出位置'][step]}</Ink>
    <Ink x={566} y={418} size={12}>下标依次递增；立体槽代表连续字节区域</Ink>
    <Legend />
  </>;
}
function Scene2({ step, paused }: { step: number; paused: boolean }) {
  const nodes = [[292, 230], [494, 321], [638, 190]];
  return <>
    <MetricStrip items={[
      { label: '逻辑访问', value: 'A → B → C' },
      { label: '地址依赖', value: '逐跳获取', tone: 'yellow' },
      { label: '额外指针', value: '每节点 1 个' },
      { label: '插入前提', value: step === 2 ? '持有前驱' : '需查找' },
    ]} />
    <People x={113} y={306} count={1} label="追踪指针" />
    <Wire points={[[155, 305], [245, 263]]} arrow active paused={paused} />
    {step < 2 ? <Wire points={[[328, 271], [380, 313], [450, 350]]} arrow active paused={paused} /> : <><Wire points={[[328, 271], [357, 319], [379, 378]]} arrow active paused={paused}/><Wire points={[[413, 402], [450, 365]]} arrow active paused={paused}/></>}
    <Wire points={[[536, 340], [585, 280], [605, 234]]} arrow active paused={paused} />
    {nodes.map(([x, y], i) => <Cube key={i} x={x} y={y} title={[step===2?'A · next=新':'A · next=B', 'B · next=C', 'C · null'][i]} spec={['0x1200', '0xA800', '0x3400'][i]} glyph="memory" tone={step === 1 ? 'peach' : 'accent'} />)}
    {step === 2 && <><Tile x={379} y={392} value="新节点" tone="sage" width={2} /><Ink x={400} y={126}>已知 A：把 A.next 指向新节点，新节点.next 指向 B</Ink></>}
    {step < 2 && <Ink x={400} y={124}>{step === 0 ? '先读 A 才知道 B 在哪里，不能按下标直接算出' : '内存分配分散：三次逻辑相邻访问，可能三次不同缓存行'}</Ink>}
    <Legend transfer="指针解引用" />
  </>;
}
function Scene3({ step, paused }: { step: number; paused: boolean }) {
  return <>
    <MetricStrip items={[
      { label: '旧 / 新容量', value: step ? '4 / 8' : '4 / —' },
      { label: '迁移游标', value: step === 0 ? '未启动' : step === 1 ? '2 / 4' : '4 / 4', tone: 'sage' },
      { label: '桶冲突', value: step === 0 ? '5 与 13' : '重新分布' },
    ]} />
    <People x={112} y={300} count={2} label="键查询" />
    <Cube x={325} y={207} title="hash(key)" glyph="cpu" spec="按容量取桶号" tone="yellow" />
    <Cube x={565} y={229} title="旧表" glyph="memory" spec="容量 · 4" loadPct={step === 2 ? 0 : step === 1 ? 50 : 100} tone={step === 2 ? 'ghost' : 'accent'} />
    <Cube x={565} y={383} title="新表" glyph="memory" spec="容量 · 8" loadPct={step === 2 ? 50 : step === 1 ? 25 : 0} tone={step ? 'sage' : 'ghost'} />
    <Wire points={[[155, 303], [234, 303], [280, 248]]} arrow active paused={paused} />
    <Wire points={[[370, 244], [423, 244], [520, step === 2 ? 404 : 270]]} arrow active paused={paused} />
    {step > 0 && <Wire points={[[637, 272], [699, 312], [637, 402]]} arrow active label={step === 1 ? '每次迁少量桶' : '迁完释放旧表'} paused={paused} />}
    <Ink x={400} y={112}>{['桶只缩小候选集，必须继续比完整键', '迁移期间读新旧表，新写入进新表', '旧桶全部清空后，旧容量与双表读取逻辑退出'][step]}</Ink>
    <Legend transfer="查找 / 迁移" />
  </>;
}
function Scene4({ step }: { step: number; paused: boolean }) {
  return <>
    <Heading title={['地址 = 基址 + 下标 × 元素大小', '同一个桶里，还存在多个不同的键', '增量迁移必须暴露已完成的边界'][step]} />
    <Ink x={400} y={104}>{['base=1000，元素4B：1000、1004、1008、1012', 'capacity=8：5 mod 8 = 13 mod 8 = 5', '旧表游标 = 2；0、1 已迁完，2、3 还需查询'][step]}</Ink>
    <Slots x={113} y={156} values={step === 0 ? ['a[0]', 'a[1]', 'a[2]', 'a[3]', 'a[4]', 'a[5]', 'a[6]', 'a[7]'] : step === 1 ? ['空', '空', '空', '空', '空', '5→13', '空', '空'] : ['已搬', '已搬', '键A', '键B', '', '', '', '']} active={step === 0 ? [3] : step === 1 ? [5] : [0, 1]} width={72} />
    <Arrow points={[[400, 232], [400, 286]]} label={step === 0 ? 'a[3] = 1000 + 3 × 4' : step === 1 ? '逐个比完整键' : '搬迁后重新计算桶号'} />
    <Slots x={113} y={308} values={step === 0 ? [1000, 1004, 1008, 1012, 1016, 1020, 1024, 1028] : step === 1 ? ['请求13', '≠5', '=13', '返回值', '', '', '', ''] : ['', '新写', '', '', '已搬A', '', '已搬B', '']} active={step === 0 ? [3] : step === 1 ? [2, 3] : [1, 4, 6]} width={72} />
    <Caption>{step === 2 ? '读新旧表与写入规则保持一致，迁移前后键集合必须相同。' : '把真实的偏移、完整键与候选槽位画出来，才能检查边界。'}</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch02-guide",
    "title": "本章导读",
    "scene": "cs-ch02-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "同样 O(n)，为什么遍历速度差很多？",
        "lead": "同样 O(n)，为什么遍历速度差很多？",
        "points": [
          {
            "label": "连续为什么更快？",
            "text": "一条缓存行带回多个相邻元素"
          },
          {
            "label": "链表省了什么？",
            "text": "改指针快，但找到节点并不免费"
          },
          {
            "label": "哈希怎样找桶？",
            "text": "散列、冲突与负载共同决定代价"
          },
          {
            "label": "扩容怎样不长停？",
            "text": "双表并存，逐桶搬迁"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch02-1",
    "title": "2.1 数组与缓存行",
    "scene": "cs-ch02-1",
    "steps": [
      {
        "anchor": "连续读",
        "title": "数组把相邻元素放进同一批搬运",
        "lead": "顺序遍历能复用已经搬进缓存的数据。",
        "points": [
          {
            "label": "布局",
            "text": "示例 int32 每个 4B，16 个占 64B。"
          },
          {
            "label": "搬运",
            "text": "以常见 64B 缓存行为例，一次读回一批。"
          }
        ],
        "takeaway": "64B 是示例架构参数，实际以目标 CPU 为准。",
        "animated": true
      },
      {
        "anchor": "批量复用",
        "title": "一次未命中服务后面多个访问",
        "lead": "读到第一个元素后，相邻读取可直接命中。",
        "points": [
          {
            "label": "空间局部性",
            "text": "接下来访问的地址就在附近。"
          },
          {
            "label": "预取",
            "text": "可预测的步长有利于硬件提前搬运。"
          },
          {
            "label": "边界",
            "text": "跨缓存行、对齐和数据大小都会改变次数。"
          }
        ],
        "takeaway": "不只数元素访问，还要数缓存行搬运。",
        "animated": true
      },
      {
        "anchor": "插入搬移",
        "title": "随机读快，不代表中间插入也快",
        "lead": "连续存储的代价是在中间腾位置要搬家。",
        "points": [
          {
            "label": "现场",
            "text": "在下标 2 插入一个值，后缀整体后移。"
          },
          {
            "label": "代价",
            "text": "随机寻址 O(1)，中间插入通常 O(n)。"
          },
          {
            "label": "选择",
            "text": "读多、尾部追加多时连续布局很合适。"
          }
        ],
        "takeaway": "按操作比例选结构，不给数组贴万能标签。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch02-2",
    "title": "2.2 链表追指针",
    "scene": "cs-ch02-2",
    "steps": [
      {
        "anchor": "依赖地址",
        "title": "下一跳地址要等当前节点读完",
        "lead": "链表把寻址变成了一串地址依赖。",
        "points": [
          {
            "label": "节点",
            "text": "数据旁边还存 next 指针。"
          },
          {
            "label": "等待",
            "text": "下一地址未返回前，很难并行发起后续访问。"
          }
        ],
        "takeaway": "O(n) 的 n 次追指针不等于 n 次连续读。",
        "animated": true
      },
      {
        "anchor": "离散分配",
        "title": "分散节点把内存延迟放大",
        "lead": "节点分散时，遍历容易反复缓存未命中。",
        "points": [
          {
            "label": "布局",
            "text": "相邻逻辑节点不保证相邻物理地址。"
          },
          {
            "label": "代价",
            "text": "额外指针、分配器元数据与碎片占空间。"
          },
          {
            "label": "变量",
            "text": "内存池可改善局部性，但不是自动发生。"
          }
        ],
        "takeaway": "局部性是实际布局性质，不是容器名称。",
        "animated": true
      },
      {
        "anchor": "已知位置",
        "title": "链表插入的 O(1) 有前置条件",
        "lead": "已持有位置时，改少量指针即可插入。",
        "points": [
          {
            "label": "前提",
            "text": "单链表须持有前驱，双链表通常可就地操作。"
          },
          {
            "label": "区别",
            "text": "先按值查找位置仍需 O(n)。"
          },
          {
            "label": "边界",
            "text": "并发修改还要处理同步与内存回收。"
          }
        ],
        "takeaway": "把找位置和改结构分开计费。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch02-3",
    "title": "2.3 哈希冲突与扩容",
    "scene": "cs-ch02-3",
    "steps": [
      {
        "anchor": "定位桶",
        "title": "散列值选桶，完整键负责确认身份",
        "lead": "哈希相同不代表键相同，冲突必须处理。",
        "points": [
          {
            "label": "路由",
            "text": "示例 index = hash(key) mod capacity。"
          },
          {
            "label": "冲突",
            "text": "同桶用链或探测继续比完整键。"
          },
          {
            "label": "期望",
            "text": "分布与负载合理时才有期望 O(1)。"
          }
        ],
        "takeaway": "坏散列、攻击键或高负载会拉长查找。",
        "animated": true
      },
      {
        "anchor": "双表搬迁",
        "title": "渐进迁移用双表换掉单次大停顿",
        "lead": "扩容不一次搬完，而是把迁移切成小批次。",
        "points": [
          {
            "label": "状态",
            "text": "旧表容量 4，新表容量 8，同时可见。"
          },
          {
            "label": "迁移",
            "text": "每次操作顺带搬少量桶，并记录游标。"
          },
          {
            "label": "读取",
            "text": "迁移期间按实现规则查新旧表。"
          }
        ],
        "takeaway": "延迟更平滑，峰值内存与逻辑复杂度会上升。",
        "animated": true
      },
      {
        "anchor": "收尾释放",
        "title": "迁完旧桶后才能释放旧表",
        "lead": "搬迁完成必须同时保证读写没有丢失。",
        "points": [
          {
            "label": "写入",
            "text": "新写入进入新表，避免不断回填旧结构。"
          },
          {
            "label": "收尾",
            "text": "游标越过所有桶，旧表才可退役。"
          },
          {
            "label": "限制",
            "text": "增量搬迁仍需预算，单个超长桶也可能卡顿。"
          }
        ],
        "takeaway": "渐进 rehash 降低尖峰，不承诺硬实时。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch02-4",
    "title": "2.4 地址与桶的剖面",
    "scene": "cs-ch02-4",
    "steps": [
      {
        "anchor": "地址公式",
        "title": "数组下标直接变成字节偏移",
        "lead": "连续布局的寻址只需基址加固定步长。",
        "points": [
          {
            "label": "示例",
            "text": "base=1000，int32 的 a[3] 位于 1012。"
          },
          {
            "label": "前提",
            "text": "元素定长；对象引用数组只连续存引用。"
          }
        ],
        "takeaway": "引用数组连续，不等于引用指向的对象连续。"
      },
      {
        "anchor": "冲突剖面",
        "title": "桶位相同，仍要逐个比较键",
        "lead": "桶定位只是缩小范围，不是最终命中。",
        "points": [
          {
            "label": "示例",
            "text": "key=5、13 对容量 8 都落在桶 5。"
          },
          {
            "label": "核验",
            "text": "先比散列与完整键，再返回对应值。"
          },
          {
            "label": "策略",
            "text": "链式与开放寻址的局部性和删除方式不同。"
          }
        ],
        "takeaway": "散列不承担相等性证明。"
      },
      {
        "anchor": "迁移游标",
        "title": "一个游标说明哪些桶已搬完",
        "lead": "迁移协议必须让读取知道去哪里找。",
        "points": [
          {
            "label": "旧表",
            "text": "游标前的桶已空，后方仍可能有键。"
          },
          {
            "label": "新表",
            "text": "接收搬迁键与新写入。"
          },
          {
            "label": "核验",
            "text": "迁移前后键集合和查询结果必须一致。"
          }
        ],
        "takeaway": "游标、双表读取与写入规则要成套设计。"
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
  part: "数据结构与算法",
  title: "02 · 连续内存与指针跳转",
  swatch: "#bed4b8",
  lessons,
  pages,
};
