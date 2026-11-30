import type { ComputerChapterModule } from '../registry';
import type { SelectLesson, IllustrationPages } from '../shared';
import {
  Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge,
  MetricStrip, IsoPrism, Tiny,
} from '../shared';
import { Cube, People, Wire, Ink, Slots, Tile, Tower, Legend } from './firstHalfSupport';

// Technical cross-check: IEEE754 via Goldberg/Oracle Numerical Computation Guide; RISC-V unprivileged integer instruction semantics.
const PREFIX = "cs-ch05";
const PROBLEM = "为什么机器算得快，却连 0.1 都存不准？";
const QUESTIONS = [["减法为什么能用加法？", "固定位宽中的补码环"], ["门怎样接成运算？", "异或求和，与门产生进位"], ["小数为什么有误差？", "有限尾数只能落在离散格点"], ["浮点位里是什么？", "符号、指数、尾数与特殊值"]];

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
  return <>
    <MetricStrip items={[
      {label:'示例位宽',value:'4 bit'},
      {label:'模数',value:'16'},
      {label:'计算',value:step===0?'3 + 2':step===1?'3 − 5':'7 + 1'},
      {label:'补码结果',value:step===0?'−8…7':step===1?'1110 = −2':'1000 溢出',tone:step===2?'peach':'sage'},
    ]}/>
    <People x={114} y={310} count={1} label="算术指令"/>
    <Cube x={350} y={254} title="共享加法器" glyph="cpu" spec={step===1?'B 取反 + Cin=1':'按固定位宽相加'} tone="yellow"/>
    <Wire points={[[156,315],[289,295]]} arrow active paused={paused}/>
    {['0011',step===0?'0010':'1011',step===0?'0101':step===2?'1000':'1110'].map((v,i)=><Tile key={i} x={550} y={191+i*88} value={step===2&&i===0?'0111':step===2&&i===1?'0001':v} width={2.5} tone={i===2&&step===2?'peach':i===2?'sage':'accent'} height={0.8}/>)}
    <Wire points={[[414,296],[504,359]]} arrow active failed={step===2} paused={paused}/>
    <Ink x={400} y={113}>{['同一位串有两种解释：1110 可以是14，也可以是−2','0011 + (0101取反+1) = 1110，截去第5位进位','正数加正数变负数：结果超出4位有符号范围'][step]}</Ink>
    <Legend failure={step===2} transfer="位串流转"/>
  </>;
}
function Scene2({step,paused}:{step:number;paused:boolean}) {
  return <>
    <MetricStrip items={[
      {label:'输入 A / B',value:'1 / 1'},
      {label:'输入进位 Cin',value:step?'1':'0'},
      {label:'和 / 输出进位',value:step?'1 / 1':'0 / 1',tone:'sage'},
      {label:'传播模型',value:step===2?'前缀并行':'串行接力'},
    ]}/>
    <Cube x={127} y={290} title="一位输入" spec={step ? "A=1 B=1 Cin=1" : "A=1 B=1 Cin=0"} glyph="memory" tone="accent"/>
    <Wire points={[[183,318],[235,318],[275,258]]} arrow active paused={paused}/>
    <Wire points={[[183,318],[235,318],[275,400]]} arrow active paused={paused}/>
    <Cube x={337} y={219} title="XOR 求和" spec={step?'A⊕B⊕Cin':'A⊕B'} glyph="cpu" tone="sage"/>
    <Cube x={337} y={364} title="进位逻辑" spec={step?'至少2个输入为1':'A AND B'} glyph="cpu" tone="yellow"/>
    <Wire points={[[400,252],[565,252]]} arrow active label={`Sum=${step?1:0}`} paused={paused}/>
    <Wire points={[[400,400],[565,400]]} arrow active label="Cout=1" paused={paused}/>
    <Tower x={632} y={338} count={step===2?4:2} tone="lavender" label={step===2?'多级进位网络':'下一位切片'}/>
    <Ink x={400} y={110}>{step===2?'生成/传播条件并行组合，缩短一位等一位的串行链':'和位与进位分开输出；全加器还要处理上一级 Cin'}</Ink>
    <Legend transfer="逻辑信号"/>
  </>;
}
function Scene3({step,paused}:{step:number;paused:boolean}) {
  return <>
    <MetricStrip items={[
      {label:'表示格式',value:step===2?'业务精度契约':'binary64'},
      {label:'输入',value:step===2?'10 分 + 20 分':'0.1 + 0.2'},
      {label:'结果',value:step===0?'邻近格点':step===1?'0.300000…04':'30 分',tone:step===1?'yellow':'sage'},
    ]}/>
    <People x={108} y={308} count={1} label="业务数值"/>
    <Cube x={330} y={230} title={step===2?'整数单位':'有限尾数'} glyph="memory" spec={step===2?'单位 · 0.01元':'无限展开 → 舍入'} tone="yellow"/>
    <Cube x={620} y={310} title="运算结果" glyph="cpu" spec={step===2?'检查范围与舍入':'再次舍入到可表示值'} tone="sage"/>
    <Wire points={[[151,315],[281,270]]} arrow active paused={paused}/>
    <Wire points={[[395,280],[467,300],[573,347]]} arrow active paused={paused}/>
    {Array.from({length:7},(_,i)=><Tile key={i} x={220+i*57} y={390} value={i===3?'近似值':'·'} tone={i===3?'peach':'neutral'} width={1}/>) }
    <Ink x={400} y={113}>{['实数无限，有限格式只能落在离散格点','输入与输出的舍入同时存在，误差可能继续传播','金额改为整数最小单位；比例分摊仍要定义舍入时机'][step]}</Ink>
    <Legend transfer="编码 / 运算"/>
  </>;
}
function Scene4({step}:{step:number;paused:boolean}) {
  const bits=(step===0?'00111101110011001100110011001101':step===1?'01001011100000000000000000000000':'01111111100000000000000000000000').split('');
  return <>
    <Heading title={['拆开 0.1 的 binary32 位串','2²⁴ 之后，向上的相邻值相差 2','全一指数保留给无穷与 NaN'][step]}/>
    <Ink x={400} y={98}>{['0x3DCCCCCD · 0.10000000149011612','16,777,216 + 1 无法精确落在下一个格点','sign=0，exp=255，fraction=0 → +∞'][step]}</Ink>
    <Slots x={80} y={157} values={bits} width={20} active={[]} colors={bits.map((_,i)=>i===0?'#f5c7ba':i<9?'#f5df98':'#c2ddc0')}/>
    <Ink x={90} y={133} size={12}>符号</Ink>
    <Ink x={180} y={133}>指数 · 8 位</Ink>
    <Ink x={490} y={133}>尾数字段 · 23 位</Ink>
    <DiagramZone x={100} y={273} w={600} h={133} title="位串的数值解释" hue="paper">
      <Ink x={400} y={315}>{step===0?'(−1)ˢ × 1.f × 2^(exp−127)':step===1?'24 位有效精度：不能精确覆盖任意大的整数':'exp=0：零/次正规；exp=255：∞/NaN'}</Ink>
      <Ink x={400} y={358} size={12}>{step===0?'正规数的最高有效1不占尾数字段，所以有效精度为24位':step===1?'指数升高后格点更疏；舍入方向与格式都影响结果':'判断 isFinite、NaN 与业务允许范围，避免把异常值交付出去'}</Ink>
    </DiagramZone>
    <Caption>这张图使用 binary32；常见 0.1+0.2 示例使用 binary64。</Caption>
  </>;
}

const lessons: ComputerChapterModule["lessons"] = [
  {
    "id": "cs-ch05-guide",
    "title": "本章导读",
    "scene": "cs-ch05-guide",
    "isOverview": true,
    "steps": [
      {
        "anchor": "学习地图",
        "title": "为什么机器算得快，却连 0.1 都存不准？",
        "lead": "为什么机器算得快，却连 0.1 都存不准？",
        "points": [
          {
            "label": "减法为什么能用加法？",
            "text": "固定位宽中的补码环"
          },
          {
            "label": "门怎样接成运算？",
            "text": "异或求和，与门产生进位"
          },
          {
            "label": "小数为什么有误差？",
            "text": "有限尾数只能落在离散格点"
          },
          {
            "label": "浮点位里是什么？",
            "text": "符号、指数、尾数与特殊值"
          }
        ],
        "takeaway": "先找到代价发生在哪里，再选择数据结构或机制。"
      }
    ]
  },
  {
    "id": "cs-ch05-1",
    "title": "5.1 补码与加减",
    "scene": "cs-ch05-1",
    "steps": [
      {
        "anchor": "固定位宽",
        "title": "固定位宽算术先在模数环里转圈",
        "lead": "相同位串按有符号或无符号解释，意义不同。",
        "points": [
          {
            "label": "示例",
            "text": "4 位共有 16 种位串，无符号范围0到15。"
          },
          {
            "label": "补码",
            "text": "有符号解释范围−8到7，最高位权重为−8。"
          }
        ],
        "takeaway": "位串与解释规则一起决定数值。",
        "animated": true
      },
      {
        "anchor": "取反加一",
        "title": "减去 x 可以换成加上它的补码",
        "lead": "取反加一得到模 2ⁿ 意义下的加法逆元。",
        "points": [
          {
            "label": "现场",
            "text": "4位：3−5 = 0011 + 1011 = 1110。"
          },
          {
            "label": "解释",
            "text": "1110 按补码解释是−2，最高溢出位丢弃。"
          },
          {
            "label": "电路",
            "text": "复用加法路径，控制信号选择是否取反与加1。"
          }
        ],
        "takeaway": "复用加法器不代表不需要减法控制逻辑。",
        "animated": true
      },
      {
        "anchor": "溢出检查",
        "title": "有符号溢出不能只看最高进位",
        "lead": "同号相加结果变号，才是有符号越界警报。",
        "points": [
          {
            "label": "现场",
            "text": "4位：7+1 得1000，解释为−8。"
          },
          {
            "label": "区别",
            "text": "无符号进位与有符号溢出是两种判断。"
          },
          {
            "label": "软件",
            "text": "语言可能截断、抛错或规定其他行为。"
          }
        ],
        "takeaway": "位宽、符号与语言规则必须一起检查。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch05-2",
    "title": "5.2 门到加法器",
    "scene": "cs-ch05-2",
    "steps": [
      {
        "anchor": "一位相加",
        "title": "一位加法同时产生和位与进位",
        "lead": "半加器用 XOR 求和、AND 生成进位。",
        "points": [
          {
            "label": "输入",
            "text": "A=1、B=1，和位0，进位1。"
          },
          {
            "label": "意义",
            "text": "二进制的1+1=10，不是单个位能装下。"
          }
        ],
        "takeaway": "和位与进位是两个独立输出。",
        "animated": true
      },
      {
        "anchor": "进位接力",
        "title": "全加器把上一级进位也纳入计算",
        "lead": "多位加法器由位切片连接，进位影响后续位。",
        "points": [
          {
            "label": "输入",
            "text": "A、B、Cin 共三个输入。"
          },
          {
            "label": "输出",
            "text": "Sum=A⊕B⊕Cin；Cout表示至少两个输入为1。"
          },
          {
            "label": "代价",
            "text": "串行传播进位会拉长关键路径。"
          }
        ],
        "takeaway": "位数增加，不只是复制门，还要处理传播延迟。",
        "animated": true
      },
      {
        "anchor": "并行优化",
        "title": "更快进位用更多电路换更短等待",
        "lead": "提前计算进位条件可以缩短串行依赖。",
        "points": [
          {
            "label": "生成",
            "text": "某位 A=B=1 时必然产生进位。"
          },
          {
            "label": "传播",
            "text": "某位只有一个1时，把输入进位传下去。"
          },
          {
            "label": "权衡",
            "text": "前缀结构减小逻辑深度，但面积与布线增加。"
          }
        ],
        "takeaway": "门数量、布线与时钟周期共同约束设计。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch05-3",
    "title": "5.3 有限精度与误差",
    "scene": "cs-ch05-3",
    "steps": [
      {
        "anchor": "离散落点",
        "title": "有限位数只能保存有限个离散数",
        "lead": "0.1 在二进制中无限循环，必须舍入。",
        "points": [
          {
            "label": "机制",
            "text": "有限尾数截断不了无限展开，选最近可表示值。"
          },
          {
            "label": "结果",
            "text": "存下的是邻近值，并非精确十进制0.1。"
          }
        ],
        "takeaway": "显示成0.1，不代表内部恰好等于十分之一。",
        "animated": true
      },
      {
        "anchor": "误差流转",
        "title": "每次运算后都可能再次舍入",
        "lead": "输入误差与运算舍入会沿计算链传播。",
        "points": [
          {
            "label": "binary64",
            "text": "常见示例0.1+0.2得到0.30000000000000004。"
          },
          {
            "label": "比较",
            "text": "不要把任意浮点相等判断都改成固定 epsilon。"
          },
          {
            "label": "尺度",
            "text": "误差容忍必须考虑绝对值、相对值和业务单位。"
          }
        ],
        "takeaway": "按问题条件选误差界，不靠一个万能阈值。",
        "animated": true
      },
      {
        "anchor": "业务选择",
        "title": "精确金额需要明确单位与舍入政策",
        "lead": "换表示方法能改变误差来源，也会引入新边界。",
        "points": [
          {
            "label": "整数",
            "text": "以分为单位存整数，检查范围与溢出。"
          },
          {
            "label": "十进制",
            "text": "十进制定点或 decimal 明确精度与舍入规则。"
          },
          {
            "label": "限制",
            "text": "除法、税率分摊仍需明确何时舍入。"
          }
        ],
        "takeaway": "金额精度是业务契约，不只是换一个类型。",
        "animated": true
      }
    ]
  },
  {
    "id": "cs-ch05-4",
    "title": "5.4 IEEE754 位域",
    "scene": "cs-ch05-4",
    "steps": [
      {
        "anchor": "位域拆开",
        "title": "binary32 的 32 位有三种职责",
        "lead": "符号1位、指数8位、尾数字段23位。",
        "points": [
          {
            "label": "正规数",
            "text": "隐含前导1，精度共24位有效二进制数。"
          },
          {
            "label": "指数",
            "text": "存储值减127形成实际指数。"
          },
          {
            "label": "示例",
            "text": "0.1 的最近 binary32 位串为0x3DCCCCCD。"
          }
        ],
        "takeaway": "先确认格式，binary32与binary64精度不同。"
      },
      {
        "anchor": "格点间距",
        "title": "指数越大，相邻浮点数的绝对间距越大",
        "lead": "有效位数固定，表示的范围越大，格点越疏。",
        "points": [
          {
            "label": "现场",
            "text": "binary32在1附近间距2⁻²³。"
          },
          {
            "label": "大数",
            "text": "到2²⁴附近，向上相邻值间隔2，不能精确加1。"
          },
          {
            "label": "限制",
            "text": "不是所有整数都能被大型浮点值精确表示。"
          }
        ],
        "takeaway": "大数加小数可能被舍掉，不是 CPU 漏算。"
      },
      {
        "anchor": "特殊编码",
        "title": "零、次正规数与无穷使用保留指数",
        "lead": "特殊值延续运算规则，但不能当正常业务结果。",
        "points": [
          {
            "label": "全零指数",
            "text": "表示零或次正规数，没有正规数的隐含前导1。"
          },
          {
            "label": "全一指数",
            "text": "尾数零为∞，尾数非零为NaN。"
          },
          {
            "label": "核验",
            "text": "输入与结果都要检查有限性及业务范围。"
          }
        ],
        "takeaway": "NaN比较与溢出行为要单独验证。"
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
  title: "05 · 数据表示与门电路",
  swatch: "#e5c891",
  lessons,
  pages,
};
