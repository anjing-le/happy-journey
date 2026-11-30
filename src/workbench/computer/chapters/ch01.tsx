import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Pat Morin, Open Data Structures, chapters 1, 2, 5; https://opendatastructures.org/
const PREFIX = "cs-ch01";
const PROBLEM = "数据翻十倍，服务为什么慢一百倍？";
const QUESTIONS = [["多扫一遍有多贵？", "看 n、n log n、n² 的增长"], ["加机器就能救吗？", "区分常数提速与增长斜率"], ["内存能换来什么？", "索引与缓存的预付成本"], ["一次慢等于一直慢？", "最坏、均摊与实测边界"]];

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
  const n = step === 0 ? 10 : 100;
  const costs = step === 0 ? [10, 34, 100] : [100, 665, 10000];
  return <>
    <MetricStrip items={[
      { label: '输入元素 n', value: `${n}` },
      { label: '线性访问', value: `${costs[0]} 次`, tone: 'sage' },
      { label: '平方访问', value: `${costs[2]} 次`, tone: step ? 'peach' : 'neutral' },
      { label: '当前执行', value: step === 2 ? '≈665 次比较' : `${costs[2]} 次比较`, tone: step === 2 ? 'sage' : 'neutral' },
    ]} />
    <Ink x={400} y={103}>同一块场地：只改变规模与工作量</Ink>
    <People x={128} y={280} count={3} label={`${n} 条输入`} />
    <Wire points={[[170, 280], [230, 280], [265, 246]]} arrow active paused={paused} />
    <Tower x={315} y={330} count={step === 0 ? 1 : 2} tone="sage" label={`n · ${costs[0]}`} />
    <Tower x={478} y={330} count={step === 0 ? 2 : 5} tone={step === 2 ? 'sage' : 'yellow'} label={`n log₂n · ≈${costs[1]}`} />
    <Tower x={645} y={330} count={step === 0 ? 3 : 14} tone={step === 2 ? 'ghost' : step ? 'peach' : 'accent'} label={`n² · ${costs[2]}`} />
    <Ink x={478} y={420} size={12}>{step === 2 ? '排序预处理 + 多次二分查询：一起算总成本' : '积木高度使用压缩刻度；精确次数看指标与标签'}</Ink>
    {step === 2 && <VerdictBadge x={300} y={125} ok text="用增长更缓的方案替换重复扫描" />}
    <Legend transfer="输入比较" />
  </>;
}
function Scene2({ step, paused }: { step: number; paused: boolean }) {
  const budget = step ? '100,000 次' : '10,000 次';
  return <>
    <MetricStrip items={[
      { label: '示例操作预算', value: budget },
      { label: '线性规模上限', value: step ? '100,000' : '10,000', tone: 'sage' },
      { label: '平方规模上限', value: step ? '≈316' : '100', tone: 'yellow' },
    ]} />
    <People x={140} y={295} count={step === 2 ? 5 : 2} label={step === 2 ? '峰值请求' : '相同请求'} />
    <Wire points={[[180, 305], [280, 305]]} arrow active failed={step === 2} paused={paused} />
    <Cube x={370} y={254} title="执行器" glyph="cpu" spec={step ? '算力预算 ×10' : '算力预算 ×1'} loadPct={step === 2 ? 97 : 55} tone={step === 2 ? 'peach' : 'accent'} />
    <Tower x={584} y={335} count={step === 2 ? 7 : 2} label="待执行请求" tone={step === 2 ? 'peach' : 'sage'} />
    <Wire points={[[438, 300], [535, 340]]} arrow active paused={paused} />
    <Ink x={400} y={420}>{step === 2 ? '接近满载后，新增请求先支付排队时间' : '平方规模 ∝ √预算；十倍机器 ≠ 十倍数据规模'}</Ink>
    <Legend failure={step === 2} />
  </>;
}
function Scene3({ step, paused }: { step: number; paused: boolean }) {
  return <>
    <MetricStrip items={[
      { label: '记录 / 查询', value: '10,000 / 100' },
      { label: '扫描比较上界', value: step ? '预建后免全扫' : '1,000,000', tone: step ? 'sage' : 'peach' },
      { label: '额外空间', value: step ? 'O(n)' : 'O(1)', tone: step ? 'yellow' : 'neutral' },
    ]} />
    <People x={115} y={300} count={3} label="重复查询" />
    <Cube x={345} y={240} title="哈希索引" glyph="cache" spec="键 → 桶" loadPct={step ? 45 : 0} tone={step ? 'sage' : 'ghost'} />
    <Cube x={635} y={285} title="主数据" glyph="db" spec="10,000 条" loadPct={step ? 15 : 95} tone={step ? 'accent' : 'peach'} />
    <Wire points={step ? [[160, 307], [245, 307], [300, 275]] : [[160, 307], [230, 380], [570, 380], [590, 335]]} arrow active paused={paused} />
    {step > 0 && <Wire points={[[412, 285], [470, 285], [590, 325]]} arrow active paused={paused} />}
    {step === 2 && <Wire points={[[630, 360], [465, 409], [345, 340]]} arrow active label="更新并失效旧值" paused={paused} />}
    <Ink x={400} y={120}>{['每次都从头找同一条记录', '先建索引，把查询工作转移到内存', '写入主数据后，还要维护额外结构'][step]}</Ink>
    <Legend />
  </>;
}
function Scene4({ step }: { step: number; paused: boolean }) {
  return <>
    <Heading title={['把输入规模与计数口径写清', '几何扩容：慢一次，不是慢每次', '用多组规模把模型落到实测'][step]} />
    <Ink x={400} y={100}>{step === 0 ? '同一 n，不同操作模型仍不能直接比较毫秒' : step === 1 ? '4 → 8：第 5 次追加先搬 4 个旧元素' : '记录 n、工作量、耗时与分配量，而不是一个跑分'}</Ink>
    <Slots x={104} y={152} values={step === 0 ? ['读', '比', '读', '比', '读', '比', '…', '停'] : [11, 21, 32, 40, step ? 55 : '', '', '', '']} active={step === 1 ? [0, 1, 2, 3, 4] : [1, 3, 5]} width={74} />
    <Arrow points={[[400, 223], [400, 278]]} label={step === 1 ? '迁移 O(n)' : '改变 n 后再运行'} />
    <DiagramZone x={80} y={298} w={640} h={114} title={step === 1 ? '一串操作的账单' : '明确要回答的问题'} hue="blue">
      <Ink x={400} y={338}>{step === 1 ? '搬迁 4 + 8 + 16 + … < 2n' : step === 0 ? '最坏上界 / 平均情形 / 均摊代价分别说明' : 'n 翻倍：工作量 ×2、×2 log n 或 ×4？'}</Ink>
      <Ink x={400} y={376} size={12}>{step === 1 ? '总追加与搬迁 O(n)，均摊每次 O(1)；单次仍可能尖峰' : '再单独测缓存、分支、分配与尾延迟，避免把模型当耗时'}</Ink>
    </DiagramZone>
    <Caption>计数模型解释趋势；真实耗时必须在目标环境验证。</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch01-guide",
    "title": "本章导读",
    "scene": "cs-ch01-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "数据翻十倍，服务为什么慢一百倍？",
        "lead": "数据翻十倍，服务为什么慢一百倍？",
        "points": [
          {
            "label": "多扫一遍有多贵？",
            "text": "看 n、n log n、n² 的增长"
          },
          {
            "label": "加机器就能救吗？",
            "text": "区分常数提速与增长斜率"
          },
          {
            "label": "内存能换来什么？",
            "text": "索引与缓存的预付成本"
          },
          {
            "label": "一次慢等于一直慢？",
            "text": "最坏、均摊与实测边界"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch01-1",
    "title": "1.1 规模怎样放大",
    "scene": "cs-ch01-1",
    "steps": [
      {
        "anchor": "小样本",
        "title": "十条数据掩盖了差距",
        "lead": "小样本跑得快，不能证明增长可控。",
        "points": [
          {
            "label": "基线",
            "text": "先固定每次比较成本，只数基本操作。"
          },
          {
            "label": "规模",
            "text": "n=10 时，线性 10 次、平方 100 次。"
          }
        ],
        "takeaway": "先问增长几倍，再问机器快几倍。",
        "animated": true
      },
      {
        "anchor": "放大十倍",
        "title": "平方级成本冲破预算",
        "lead": "输入扩大十倍，平方工作量扩大百倍。",
        "points": [
          {
            "label": "线性",
            "text": "10 → 100，工作量增十倍。"
          },
          {
            "label": "平方",
            "text": "100 → 10,000，工作量增百倍。"
          },
          {
            "label": "结果",
            "text": "并发不变时，单请求占用也可能撑爆队列。"
          }
        ],
        "takeaway": "先改算法斜率，再用硬件优化常数。",
        "animated": true
      },
      {
        "anchor": "换条斜率",
        "title": "排序再查找压住重复扫描",
        "lead": "避免重复扫描，比逐行微优化更能抗规模。",
        "points": [
          {
            "label": "重排",
            "text": "预先排序花 O(n log n)。"
          },
          {
            "label": "查找",
            "text": "之后每次二分缩为 O(log n)。"
          },
          {
            "label": "边界",
            "text": "只查一次时，预处理可能不划算。"
          }
        ],
        "takeaway": "把预处理和全部查询一起计费。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch01-2",
    "title": "1.2 机器与预算",
    "scene": "cs-ch01-2",
    "steps": [
      {
        "anchor": "预算基线",
        "title": "操作预算是一条具体的线",
        "lead": "同一预算下，增长曲线决定规模上限。",
        "points": [
          {
            "label": "假设",
            "text": "示例预算为每请求 1 万次基本操作。"
          },
          {
            "label": "意义",
            "text": "这里比较工作量，不冒充真实耗时。"
          }
        ],
        "takeaway": "操作次数模型与墙钟耗时分开看。",
        "animated": true
      },
      {
        "anchor": "十倍机器",
        "title": "机器提速没有改变指数",
        "lead": "十倍算力只把平方级可承受规模放大约 √10。",
        "points": [
          {
            "label": "线性",
            "text": "预算增十倍，规模可增十倍。"
          },
          {
            "label": "平方",
            "text": "预算增十倍，规模只约增 3.16 倍。"
          },
          {
            "label": "代价",
            "text": "容量、带宽与串行部分仍可能成为墙。"
          }
        ],
        "takeaway": "加机器缓解当前压力，未必改变长期增长。",
        "animated": true
      },
      {
        "anchor": "保留余量",
        "title": "容量规划必须留下峰值余量",
        "lead": "平均值贴着上限，突发请求就会排队。",
        "points": [
          {
            "label": "负载",
            "text": "同一算法在高峰接近满载。"
          },
          {
            "label": "排队",
            "text": "服务时间增长会拖长等待，不只是执行时间。"
          },
          {
            "label": "行动",
            "text": "用规模上限、峰值与延迟预算一起压测。"
          }
        ],
        "takeaway": "不要拿平均负载当峰值承诺。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch01-3",
    "title": "1.3 用空间换时间",
    "scene": "cs-ch01-3",
    "steps": [
      {
        "anchor": "反复扫描",
        "title": "同一个答案被重新算了百次",
        "lead": "重复查询是在重复支付相同工作量。",
        "points": [
          {
            "label": "场景",
            "text": "1 万条记录，连续做 100 次存在性查询。"
          },
          {
            "label": "成本",
            "text": "最坏扫描约 100 万次比较。"
          }
        ],
        "takeaway": "先证明重复足够多，再建立缓存。",
        "animated": true
      },
      {
        "anchor": "预建索引",
        "title": "哈希索引把比较换成额外内存",
        "lead": "预付一次建表成本，换来后续期望常数查询。",
        "points": [
          {
            "label": "投入",
            "text": "额外存键与桶，需要 O(n) 空间。"
          },
          {
            "label": "收益",
            "text": "负载与散列正常时，查询期望 O(1)。"
          },
          {
            "label": "隐藏项",
            "text": "扩容、冲突与内存分配也要计费。"
          }
        ],
        "takeaway": "时间换空间不是免费，只是改了付款方式。",
        "animated": true
      },
      {
        "anchor": "更新账单",
        "title": "快查找要承担更新与一致性成本",
        "lead": "索引失效时，快得到的也可能是错答案。",
        "points": [
          {
            "label": "写入",
            "text": "主数据变化时同步修改或失效索引。"
          },
          {
            "label": "容量",
            "text": "工作集超过内存，收益可能反转。"
          },
          {
            "label": "选择",
            "text": "读少写多时，简单扫描反而更经济。"
          }
        ],
        "takeaway": "看查询、更新和内存三本账。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch01-4",
    "title": "1.4 复杂度怎样读",
    "scene": "cs-ch01-4",
    "steps": [
      {
        "anchor": "计数模型",
        "title": "先定义 n 和一次操作是什么",
        "lead": "大 O 描述增长上界，不是毫秒保证。",
        "points": [
          {
            "label": "输入",
            "text": "n 是元素数、字节数还是边数，要先写清。"
          },
          {
            "label": "常数",
            "text": "同为 O(n)，缓存命中与分支仍影响耗时。"
          }
        ],
        "takeaway": "复杂度比较必须使用同一种计数口径。"
      },
      {
        "anchor": "均摊代价",
        "title": "一次昂贵扩容不等于每次都昂贵",
        "lead": "几何扩容把偶发搬迁均摊到一串追加中。",
        "points": [
          {
            "label": "现场",
            "text": "容量 4 满后，第 5 次追加触发搬迁。"
          },
          {
            "label": "序列",
            "text": "扩为 8、16…，总搬迁量仍是线性的。"
          },
          {
            "label": "区别",
            "text": "均摊是序列保证，不是随机期望。"
          }
        ],
        "takeaway": "延迟敏感请求仍需单独看扩容尖峰。"
      },
      {
        "anchor": "实测落地",
        "title": "模型筛方案，压测查真实瓶颈",
        "lead": "先排除差斜率，再实测常数、内存和尾延迟。",
        "points": [
          {
            "label": "规模",
            "text": "用多个 n 观察曲线，不只跑一次小样本。"
          },
          {
            "label": "指标",
            "text": "耗时、分配量、缓存未命中分别测。"
          },
          {
            "label": "约束",
            "text": "最坏输入与生产峰值也必须覆盖。"
          }
        ],
        "takeaway": "大 O 是地图，性能计数器是现场。"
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
  title: "01 · 复杂度与规模墙",
  swatch: "#bed4b8",
  lessons,
  pages,
};
