import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Open Data Structures binary search/heaps; ECMAScript tail-position semantics; independent arithmetic traces.
const PREFIX = "cs-ch04";
const PROBLEM = "如何让每一步都排除一批无用工作？";
const QUESTIONS = [["二分删掉哪半边？", "用不变式守住边界"], ["窗口为什么不回头？", "左右指针只向前移动"], ["怎样只保留前 K？", "小顶堆暴露淘汰门槛"], ["递归占用在哪里？", "每层调用都要保存未完成工作"]];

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
  const alive=step===0?[0,15]:step===1?[8,15]:[11,11];
  return <>
    <MetricStrip items={[
      {label:'查找目标',value:'23'},
      {label:'候选区间',value:step===0?'[0,16)':step===1?'[8,16)':'收敛到 11'},
      {label:'候选规模',value:step===0?'16':step===1?'8':'0',tone:'sage'},
    ]}/>
    <People x={100} y={320} count={1} label="比较线程"/>
    {Array.from({length:16},(_,i)=><Tile key={i} x={208+(i%8)*65} y={226+Math.floor(i/8)*116} value={i*2+1} tone={i>=alive[0]&&i<=alive[1]?'sage':'ghost'} width={1.25}/>)}
    <Wire points={step===0?[[145,327],[180,150],[725,150],[725,240],[700,240]]:[[145,327],[180,410],[403,410],[403,378]]} arrow active paused={paused}/>
    <Ink x={400} y={107}>{['只在有序区域中比较中点，候选区间先全部保留','a[7]=15 < 23，整段 [0,8) 已经不可能','lo=hi 后验证位置 11 的值是否等于23'][step]}</Ink>
    <Ink x={400} y={424} size={12}>立体槽只展示搜索区域；灰色槽保留位置，表示已排除</Ink>
    <Legend transfer="比较中点"/>
  </>;
}
function Scene2({step,paused}:{step:number;paused:boolean}) {
  const values=[2,3,1,2,4,3];
  return <>
    <MetricStrip items={[
      {label:'目标和',value:'≥ 7'},
      {label:'当前窗口',value:step===0?'[0,2)':step===1?'[0,4)':'[1,4)'},
      {label:'窗口和',value:['5','8','6'][step],tone:step===1?'sage':'yellow'},
      {label:'指针方向',value:'只向前'},
    ]}/>
    <People x={110} y={330} count={1} label="维护 sum"/>
    {values.map((v,i)=><Tile key={i} x={240+i*80} y={285} value={v} tone={i>=(step===2?1:0)&&i<(step===0?2:4)?'sage':'neutral'} width={1.65} height={0.85}/>)}
    <Wire points={[[265,375],[step===2?345:265,330]]} arrow active paused={paused} label="左边界"/>
    <Wire points={[[step===0?425:585,205],[step===0?425:585,265]]} arrow active paused={paused} label="右边界"/>
    <Ink x={400} y={113}>{['先记录2+3=5，不从下一个起点重新求和','纳入1和2，总和8，记录长度4','移出左侧2，总和6，停止收缩，等待右侧继续扩展'][step]}</Ink>
    <Ink x={400} y={424} size={12}>示例所有数非负，扩张与收缩才具有这套单调性</Ink>
    <Legend transfer="加入 / 移出"/>
  </>;
}
function Scene3({step,paused}:{step:number;paused:boolean}) {
  const vals=step===0?['4','8','9']:step===1?['8','10','9']:['10ms','30ms','20ms'];
  return <>
    <MetricStrip items={[
      {label:'用途',value:step===2?'最早定时器':'最大 Top-3'},
      {label:'根比较键',value:vals[0],tone:'sage'},
      {label:'保留空间',value:'O(K)'},
      {label:'更新路径',value:'O(log K)'},
    ]}/>
    <People x={128} y={324} count={2} label={step===2?'待到期任务':'输入流 · 新值10'}/>
    <Wire points={[[170,328],[344,232]]} arrow active paused={paused}/>
    <Wire points={[[375,245],[295,317]]} arrow active={step===1} paused={paused}/>
    <Wire points={[[435,245],[535,317]]} arrow active={step===2} paused={paused}/>
    <Cube x={400} y={186} title={vals[0]} spec={step===2?'最早 deadline':'当前淘汰门槛'} glyph="queue" tone="yellow"/>
    <Tile x={282} y={329} value={vals[1]} width={2.2} tone="sage" height={1}/>
    <Tile x={530} y={329} value={vals[2]} width={2.2} tone="sage" height={1}/>
    <Ink x={400} y={108}>{['小顶堆的根是集合内最小值，不是最大值','10替掉4，再与较小孩子8交换，门槛升为8','用到期时刻作键：根告诉调度器下一次应何时唤醒'][step]}</Ink>
    <Ink x={400} y={424} size={12}>父键 ≤ 孩子键；左右孩子之间无需有序</Ink>
    <Legend transfer="比较 / 修复"/>
  </>;
}
function Scene4({step}:{step:number;paused:boolean}) {
  return <>
    <Heading title={['每层递归都挂着尚未完成的工作','返回值从最深处逐层交还','尾调用把未完成工作转移进参数'][step]}/>
    <Ink x={400} y={99}>{step===2?'f(n,acc) → f(n−1,acc×n)，调用后不再做乘法':'factorial(4) = 4 × factorial(3)'}</Ink>
    {[0,1,2,3].map((i)=><g key={i}>
      <rect x={145} y={135+i*64} width={360} height={54} rx={8} fill={step===1&&i===3?'#c2ddc0':'#e7f1f9'} stroke="#423b33" strokeWidth={1.5}/>
      <Ink x={325} y={168+i*64}>{step===2?`n=${4-i} · acc=${[1,4,12,24][i]}`:`f(${4-i}) · 等待返回后 × ${4-i}`}</Ink>
      {i<3&&<Arrow points={[[540,158+i*64],[540,201+i*64]]}/>}
    </g>)}
    <Ink x={626} y={202}>栈向下增长</Ink>
    <Ink x={626} y={238} size={12}>示意方向</Ink>
    <VerdictBadge x={560} y={292} ok={step===2} text={step===2?'需运行时支持':'深度过大可能溢出'}/>
    <Caption>{step===2?'需要可靠空间边界时改用循环，不能盲信尾调用消栈。':'每层都有返回地址和必要状态，显式栈也要支付相应空间。'}</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch04-guide",
    "title": "本章导读",
    "scene": "cs-ch04-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "如何让每一步都排除一批无用工作？",
        "lead": "如何让每一步都排除一批无用工作？",
        "points": [
          {
            "label": "二分删掉哪半边？",
            "text": "用不变式守住边界"
          },
          {
            "label": "窗口为什么不回头？",
            "text": "左右指针只向前移动"
          },
          {
            "label": "怎样只保留前 K？",
            "text": "小顶堆暴露淘汰门槛"
          },
          {
            "label": "递归占用在哪里？",
            "text": "每层调用都要保存未完成工作"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch04-1",
    "title": "4.1 二分与不变式",
    "scene": "cs-ch04-1",
    "steps": [
      {
        "anchor": "守住区间",
        "title": "二分的第一件事是定义候选区间",
        "lead": "排序使一次比较能排除一半候选。",
        "points": [
          {
            "label": "前提",
            "text": "数组按目标比较关系有序。"
          },
          {
            "label": "约定",
            "text": "使用左闭右开区间 [lo, hi)，减少边界歧义。"
          }
        ],
        "takeaway": "先写不变式，再写 mid 与边界更新。",
        "animated": true
      },
      {
        "anchor": "砍掉半边",
        "title": "比较后只保留可能含答案的一半",
        "lead": "每步缩小区间，保证最终不会原地打转。",
        "points": [
          {
            "label": "现场",
            "text": "查找 23，mid 值 15 小于目标。"
          },
          {
            "label": "更新",
            "text": "lo=mid+1，已排除位置不再访问。"
          },
          {
            "label": "次数",
            "text": "候选规模从 16 → 8 → 4，最多对数量级。"
          }
        ],
        "takeaway": "区间必须严格收缩，尤其检查空数组和末尾。",
        "animated": true
      },
      {
        "anchor": "验证落点",
        "title": "收敛位置还要验证是否真有目标",
        "lead": "插入位置与找到目标是两个不同结果。",
        "points": [
          {
            "label": "终止",
            "text": "lo=hi，候选区间为空。"
          },
          {
            "label": "核验",
            "text": "下标未越界且 a[lo]==target 才是命中。"
          },
          {
            "label": "重复键",
            "text": "lower_bound 找首个不小于目标的位置。"
          }
        ],
        "takeaway": "“有序”与“单调判定”是二分的依据。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch04-2",
    "title": "4.2 双指针与窗口",
    "scene": "cs-ch04-2",
    "steps": [
      {
        "anchor": "维护状态",
        "title": "滑动窗口保存当前区间的可更新状态",
        "lead": "窗口避免每个起点都重新扫描一遍。",
        "points": [
          {
            "label": "场景",
            "text": "非负数组求和≥7 的最短连续子数组。"
          },
          {
            "label": "状态",
            "text": "左右边界与当前和一起维护。"
          }
        ],
        "takeaway": "只在条件可单调修复时使用这套移动规则。",
        "animated": true
      },
      {
        "anchor": "右移扩张",
        "title": "和不够时，右边界继续纳入元素",
        "lead": "每个元素只在进入窗口时累加一次。",
        "points": [
          {
            "label": "加入",
            "text": "窗口 [2,3] 的和为5，再加入1、2变为8。"
          },
          {
            "label": "判断",
            "text": "总和达到7，记录当前长度。"
          },
          {
            "label": "约束",
            "text": "若允许负数，简单收缩规则不再可靠。"
          }
        ],
        "takeaway": "别把非负数组的单调性套到任意输入。",
        "animated": true
      },
      {
        "anchor": "左移收缩",
        "title": "满足条件后，从左侧尝试缩短",
        "lead": "每个元素最多进入、离开一次，合计 O(n)。",
        "points": [
          {
            "label": "移出",
            "text": "从8移出2后变6，本次继续收缩会失去条件。"
          },
          {
            "label": "下一轮",
            "text": "右侧继续扩展，左侧不回头。"
          },
          {
            "label": "收益",
            "text": "把重复枚举区间的 O(n²) 降成 O(n)。"
          }
        ],
        "takeaway": "维护状态正确，指针只前进，才有线性总成本。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch04-3",
    "title": "4.3 堆与 Top-K",
    "scene": "cs-ch04-3",
    "steps": [
      {
        "anchor": "门槛暴露",
        "title": "保留最大 K 个值，用小顶堆暴露最弱者",
        "lead": "堆顶不是全局最大，而是保留集合的淘汰门槛。",
        "points": [
          {
            "label": "示例",
            "text": "K=3，堆中保留 4、8、9，根为4。"
          },
          {
            "label": "比较",
            "text": "新值只需先与根比，不必排序全部输入。"
          }
        ],
        "takeaway": "保留最大 K 用小顶堆，方向不要写反。",
        "animated": true
      },
      {
        "anchor": "替换下沉",
        "title": "新值超过门槛，替根后向下修复",
        "lead": "只沿一条树路径恢复父节点不大于孩子的约束。",
        "points": [
          {
            "label": "现场",
            "text": "新值10替换根4，再与较小孩子交换。"
          },
          {
            "label": "复杂度",
            "text": "每次更新 O(log K)，总 O(n log K)。"
          },
          {
            "label": "空间",
            "text": "仅保留 K 个候选，额外空间 O(K)。"
          }
        ],
        "takeaway": "堆保证局部父子顺序，不保证所有元素已排序。",
        "animated": true
      },
      {
        "anchor": "定时调度",
        "title": "最早到期任务也适合小顶堆",
        "lead": "把比较键换成到期时间，就能随时找到下一件事。",
        "points": [
          {
            "label": "根",
            "text": "最小 deadline 位于堆顶。"
          },
          {
            "label": "操作",
            "text": "新定时器入堆；弹出到期任务后修复。"
          },
          {
            "label": "边界",
            "text": "批量同刻到期仍有突发，需控制执行预算。"
          }
        ],
        "takeaway": "选堆还是时间轮，取决于精度、规模与更新频率。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch04-4",
    "title": "4.4 递归与栈帧",
    "scene": "cs-ch04-4",
    "steps": [
      {
        "anchor": "未完工作",
        "title": "递归的每一层都要保存返回后还做什么",
        "lead": "递归深度不仅影响时间，也占用调用栈。",
        "points": [
          {
            "label": "现场",
            "text": "factorial(4) 要等 factorial(3) 才能乘4。"
          },
          {
            "label": "帧",
            "text": "保存参数、返回地址与必要的局部状态。"
          }
        ],
        "takeaway": "最坏递归深度必须进入空间复杂度账单。"
      },
      {
        "anchor": "栈顶返回",
        "title": "返回值逐层交还，栈帧逐层退出",
        "lead": "深链输入可能耗尽栈，即使每层只做常数工作。",
        "points": [
          {
            "label": "回退",
            "text": "1 → 2 → 6 → 24，尚未完成的乘法逐层兑现。"
          },
          {
            "label": "风险",
            "text": "深度 O(n) 时，有限调用栈可能溢出。"
          },
          {
            "label": "替代",
            "text": "显式栈可控地放在堆上，但仍要存这些工作。"
          }
        ],
        "takeaway": "显式栈改变存放位置，不自动消除空间成本。"
      },
      {
        "anchor": "尾调用",
        "title": "尾调用没有返回后还要执行的计算",
        "lead": "只有实现支持时，尾调用才能复用栈帧。",
        "points": [
          {
            "label": "改写",
            "text": "把乘积放进 accumulator，调用后直接返回。"
          },
          {
            "label": "限制",
            "text": "Java、JavaScript 等环境不能普遍假设尾调用优化。"
          },
          {
            "label": "可靠",
            "text": "需要明确空间上限时，用循环或验证编译结果。"
          }
        ],
        "takeaway": "尾递归写法不等于运行时必定常数栈。"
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
  title: "04 · 高频算法思维",
  swatch: "#bed4b8",
  lessons,
  pages,
};
