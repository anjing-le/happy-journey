import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: Pat Morin Open Data Structures ch6/9/14; PostgreSQL B-tree implementation and index-only scan documentation.
const PREFIX = "cs-ch03";
const PROBLEM = "为什么少几次比较，仍可能慢在读盘？";
const QUESTIONS = [["树为什么变成链？", "插入顺序影响搜索深度"], ["平衡解决什么？", "用维护成本换受控树高"], ["索引为何矮而胖？", "让一次读页提供更多分叉"], ["范围查询怎么走？", "叶页有序串联，减少重复下探"]];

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
  const layout = step === 1 ? [[240, 150], [330, 200], [420, 250], [510, 300], [600, 350]] : [[400, 155], [260, 250], [540, 250], [190, 350], [610, 350]];
  const values = step === 1 ? [1, 2, 3, 4, 5] : [3, 2, 4, 1, 5];
  return <>
    <MetricStrip items={[
      { label: '键数量', value: '5' },
      { label: '查 5 路径', value: step === 1 ? '5 节点' : '3 节点', tone: step === 1 ? 'peach' : 'sage' },
      { label: '中序遍历', value: '1 2 3 4 5' },
    ]} />
    <Ink x={400} y={100}>{['有序规则帮助选择方向，但不约束树高', '递增插入普通 BST，右孩子一路延长', '旋转后顺序不变，最大路径重新缩短'][step]}</Ink>
    {(step === 1 ? [[0,1],[1,2],[2,3],[3,4]] : [[0,1],[0,2],[1,3],[2,4]]).map(([a,b], i) => <Wire key={i} points={[[layout[a][0],layout[a][1]+18],[layout[b][0],layout[b][1]-10]]} arrow active={step === 1 || b === 2 || b === 4} paused={paused} />)}
    {layout.map(([x,y],i)=><Tile key={i} x={x} y={y} value={values[i]} tone={step===1?'peach':'sage'} width={1.8} />)}
    <People x={105} y={346} count={1} label="查找 key=5" />
    <Legend transfer="比较后选子树" />
  </>;
}
function Scene2({ step, paused }: { step: number; paused: boolean }) {
  return <>
    <MetricStrip items={[
      { label: '索引模型', value: step ? '页内多路' : '二叉指针' },
      { label: '示例分叉', value: step ? '100' : '2' },
      { label: '百万条目', value: step ? '≈3 层量级' : '≈20 层量级', tone: step ? 'sage' : 'yellow' },
      { label: '根页缓存', value: step===2?'命中':'冷页' },
    ]} />
    <Cube x={400} y={190} title="根索引页" glyph="memory" spec={step ? '多键 + 多指针' : '1 键 + 2 指针'} loadPct={step===2?0:100} loadLabel={step===2?'命中':'需读'} tone={step===2?'sage':'accent'} />
    <Cube x={230} y={338} title="子页 A" glyph="db" spec="范围 < 40" tone="neutral" />
    <Cube x={560} y={338} title="子页 B" glyph="db" spec="范围 ≥ 40" tone="yellow" />
    <Wire points={[[355,235],[270,296]]} arrow muted />
    <Wire points={[[445,235],[515,296]]} arrow active paused={paused} />
    {step>0 && Array.from({length:5},(_,i)=><Tile key={i} x={315+i*43} y={310} value={i===4?'…':i*20} width={1.1} tone="sage" />)}
    <Ink x={400} y={107}>{step===2?'缓存省去物理页读；逻辑导航层数保持不变':'示意只展开一条路径，实际每页可拥有很多孩子'}</Ink>
    <Ink x={400} y={435} size={12}>数量级示例：键宽、填充率、页容量共同决定树高</Ink>
    <Legend transfer="选中子页" />
  </>;
}
function Scene3({ step, paused }: { step: number; paused: boolean }) {
  return <>
    <MetricStrip items={[
      {label:'查询范围',value:'[20, 39]'},
      {label:'根下探次数',value:'1'},
      {label:'后续动作',value:step===0?'定位首键':step===1?'沿叶前进':'分裂并更新父页',tone:step===2?'yellow':'sage'},
    ]}/>
    <Cube x={400} y={190} title="内部导航" spec="分隔键 · 20 / 40" glyph="memory" tone="accent" />
    <Wire points={[[400,245],[400,295]]} arrow active paused={paused}/>
    {[190,400,610].map((x,i)=><Cube key={i} x={x} y={342} title={`叶页 ${i+1}`} spec={['10…19','20…29','30…39'][i]} glyph="db" tone={i===0?'neutral':'sage'}/>)}
    <Wire points={[[250,380],[345,380]]} arrow muted paused={paused}/>
    <Wire points={[[460,380],[555,380]]} arrow active={step>0} paused={paused}/>
    {step===2 && <><Tile x={672} y={252} value="新页" tone="yellow" width={2}/><Wire points={[[650,323],[704,300],[704,183],[463,183]]} arrow active label="分隔键上推" paused={paused}/></>}
    <Ink x={400} y={108}>{['先沿树下降找到区间起点','叶链横向承接扫描，不必每个键都返回根','满页拆分增加维护工作，读快要支付写代价'][step]}</Ink>
    <Legend transfer="定位 / 叶链扫描"/>
  </>;
}
function Scene4({ step }: { step: number; paused: boolean }) {
  return <>
    <Heading title={['一个索引页怎样划分键空间','范围扫描沿相邻叶页向前','覆盖索引决定是否还需要回表'][step]}/>
    <DiagramZone x={65} y={112} w={670} h={125} title={step===0?'内部页：键与指针交错':'叶页：有序条目'} hue="blue">
      <Slots x={92} y={143} values={step===0?['P0','20','P1','40','P2','60','P3']:['10','15','20','25','30','35','40']} width={89} active={step===0?[4]:[2,3,4,5]}/>
    </DiagramZone>
    <Arrow points={[[400,248],[400,302]]} label={step===0?'key=53 → P2':step===1?'20≤key<40':'需要 name 列？'}/>
    <DiagramZone x={100} y={320} w={600} h={105} title="实际下一步" hue="sage">
      <Ink x={400} y={358}>{step===0?'P2 负责 40 ≤ key < 60 的孩子页':step===1?'叶页 A · 20,25 → 叶页 B · 30,35':'索引已有 name → 直接返回；缺失 name → 访问数据页'}</Ink>
      <Ink x={400} y={394} size={12}>{step===0?'一页读出多个分隔键，减少昂贵的跨页往返':'索引页、数据页、缓存命中分别计数，避免只看树高'}</Ink>
    </DiagramZone>
    <Caption>范围、页内槽位与数据定位信息都能直接核查。</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch03-guide",
    "title": "本章导读",
    "scene": "cs-ch03-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "为什么少几次比较，仍可能慢在读盘？",
        "lead": "为什么少几次比较，仍可能慢在读盘？",
        "points": [
          {
            "label": "树为什么变成链？",
            "text": "插入顺序影响搜索深度"
          },
          {
            "label": "平衡解决什么？",
            "text": "用维护成本换受控树高"
          },
          {
            "label": "索引为何矮而胖？",
            "text": "让一次读页提供更多分叉"
          },
          {
            "label": "范围查询怎么走？",
            "text": "叶页有序串联，减少重复下探"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch03-1",
    "title": "3.1 搜索树与退化",
    "scene": "cs-ch03-1",
    "steps": [
      {
        "anchor": "分支搜索",
        "title": "搜索树用大小关系排除一半方向",
        "lead": "二叉搜索树只保证有序，不自动保证平衡。",
        "points": [
          {
            "label": "规则",
            "text": "左侧键小于节点，右侧键大于节点。"
          },
          {
            "label": "路径",
            "text": "一次比较只选择一个子树继续搜索。"
          }
        ],
        "takeaway": "高度受控时快；有序规则本身不保证高度。",
        "animated": true
      },
      {
        "anchor": "顺序插入",
        "title": "递增插入能把搜索树拉成一条链",
        "lead": "最坏搜索需要经过几乎所有节点。",
        "points": [
          {
            "label": "输入",
            "text": "按 1、2、3、4、5 依次插入普通 BST。"
          },
          {
            "label": "结果",
            "text": "树高从对数级退化到线性。"
          },
          {
            "label": "代价",
            "text": "查最大值要做 n 次节点访问。"
          }
        ],
        "takeaway": "别把二叉搜索树的平均表现当最坏保证。",
        "animated": true
      },
      {
        "anchor": "恢复平衡",
        "title": "旋转保留排序，却重建较短路径",
        "lead": "平衡树通过插入后的维护限制高度。",
        "points": [
          {
            "label": "机制",
            "text": "旋转改变父子关系，不改变中序顺序。"
          },
          {
            "label": "收益",
            "text": "AVL、红黑树等维持 O(log n) 高度。"
          },
          {
            "label": "代价",
            "text": "写入需额外更新高度、颜色或指针。"
          }
        ],
        "takeaway": "读路径变短，是用写入维护换来的。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch03-2",
    "title": "3.2 页与分叉",
    "scene": "cs-ch03-2",
    "steps": [
      {
        "anchor": "逐节点读",
        "title": "树高背后是潜在的随机页读取",
        "lead": "节点落在不同页时，每走一级都可能等 I/O。",
        "points": [
          {
            "label": "现场",
            "text": "冷缓存中，指针追逐触发多次随机页读。"
          },
          {
            "label": "比较",
            "text": "CPU 比较很快，读盘等待可能占主导。"
          }
        ],
        "takeaway": "先数触碰的页，不只数键比较。",
        "animated": true
      },
      {
        "anchor": "一页多键",
        "title": "一个索引页装下许多分隔键与子指针",
        "lead": "提高分叉数，让有限页读覆盖更大键空间。",
        "points": [
          {
            "label": "结构",
            "text": "页内有多个有序分隔键和孩子指针。"
          },
          {
            "label": "模型",
            "text": "示例分叉100，三层孩子分支可覆盖约百万条目。"
          },
          {
            "label": "限制",
            "text": "真实高度还受填充率、键宽和页大小影响。"
          }
        ],
        "takeaway": "页越宽不总越好，还要考虑页内搜索与写放大。",
        "animated": true
      },
      {
        "anchor": "上层缓存",
        "title": "热根页让物理读次数小于逻辑层数",
        "lead": "树高固定，不代表每次都要同样次数读盘。",
        "points": [
          {
            "label": "命中",
            "text": "根与上层页常驻缓存时可省掉物理 I/O。"
          },
          {
            "label": "指标",
            "text": "区分逻辑页访问与实际读盘。"
          },
          {
            "label": "边界",
            "text": "B+ 常用于块存储范围访问，LSM 等也有适用场景。"
          }
        ],
        "takeaway": "不把 B+ 当所有数据库唯一答案。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch03-3",
    "title": "3.3 叶页与范围",
    "scene": "cs-ch03-3",
    "steps": [
      {
        "anchor": "点查落叶",
        "title": "内部节点导航，记录落在叶页",
        "lead": "B+ 树把导航层与有序数据层分开。",
        "points": [
          {
            "label": "内部",
            "text": "存分隔键和孩子指针，尽量提高分叉。"
          },
          {
            "label": "叶页",
            "text": "存索引条目或记录定位信息。"
          }
        ],
        "takeaway": "索引命中后是否回表，取决于索引是否覆盖。",
        "animated": true
      },
      {
        "anchor": "顺着叶走",
        "title": "范围查询先定位，再顺着叶页扫描",
        "lead": "只下探一次，后续连续经过有序叶页。",
        "points": [
          {
            "label": "查询",
            "text": "查找 20≤key≤39，先定位首条匹配。"
          },
          {
            "label": "路径",
            "text": "沿叶页链接继续，不为每个键重新找根。"
          },
          {
            "label": "收益",
            "text": "对范围扫描与顺序输出尤其合适。"
          }
        ],
        "takeaway": "范围越宽，页数和回表次数仍会上升。",
        "animated": true
      },
      {
        "anchor": "分裂维护",
        "title": "叶页满了，要拆页并向父层传播",
        "lead": "稳定查找背后存在页分裂与写入维护。",
        "points": [
          {
            "label": "局部",
            "text": "插入导致叶页容量不足，分成两个页。"
          },
          {
            "label": "向上",
            "text": "新分隔键进入父页，父满还会继续分裂。"
          },
          {
            "label": "代价",
            "text": "锁、日志、页写与空间利用率一起计费。"
          }
        ],
        "takeaway": "读路径很浅，也不能忽略写路径的尖峰。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch03-4",
    "title": "3.4 索引页内部",
    "scene": "cs-ch03-4",
    "steps": [
      {
        "anchor": "页槽结构",
        "title": "页里装的是有序键和明确的孩子区间",
        "lead": "页内比较把查找导向一个地址槽。",
        "points": [
          {
            "label": "分隔",
            "text": "示例页包含分隔键 20、40、60。"
          },
          {
            "label": "指针",
            "text": "四个孩子分别负责四段键范围。"
          }
        ],
        "takeaway": "键宽与指针大小决定实际能装多少分叉。"
      },
      {
        "anchor": "叶页排序",
        "title": "有序叶槽把范围扫描变成连续前进",
        "lead": "跨页链接承接相邻范围，不是另一次根搜索。",
        "points": [
          {
            "label": "现场",
            "text": "从键 22 扫到 35，跨越两个相邻叶页。"
          },
          {
            "label": "检查",
            "text": "注意边界条件是否包含端点。"
          }
        ],
        "takeaway": "页内槽位顺序与物理字节位置未必相同。"
      },
      {
        "anchor": "覆盖与回表",
        "title": "拿到索引键，不一定拿到了所有列",
        "lead": "非覆盖查询还得按定位信息访问数据页。",
        "points": [
          {
            "label": "覆盖",
            "text": "所需列都在索引里，可减少数据页访问。"
          },
          {
            "label": "回表",
            "text": "缺少列时还需额外随机读或缓存访问。"
          },
          {
            "label": "核验",
            "text": "用执行计划与实际页读验证，不凭索引名判断。"
          }
        ],
        "takeaway": "索引层数小，不代表总 I/O 一定少。"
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
  title: "03 · 树与磁盘索引",
  swatch: "#bed4b8",
  lessons,
  pages,
};
