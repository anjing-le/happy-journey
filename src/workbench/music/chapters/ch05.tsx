import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  DiagramZone,
  SlotTape,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "mu-05-guide",
    title: "本章导读",
    scene: "mu-05-guide",
    isOverview: true,
    steps: [
      {
        title: "为什么这一下响完，耳朵还在等后面？",
        lead: "期待来自前后关系，不能只看一个孤立和弦。",
        points: [
          { label: "去向", text: "在调性语境里，一些进行有熟悉的停靠方向。" },
          { label: "延迟", text: "旋律暂时留住旧音，可以把到达推后。" },
          { label: "语境", text: "循环、持续低音与力度也能组织期待。" },
        ],
        takeaway: "听到张力时，分别追踪低音、旋律去向、换和弦时机与力度。",
        anchor: "把和弦放回调",
      },
    ],
  },
  {
    id: "mu-05-function",
    title: "5.1 功能与终止",
    scene: "mu-05-function",
    steps: [
      {
        title: "和弦性质告诉你是什么，级数告诉你在调里哪里",
        lead: "先确定中心，才能谈主、下属与属的去向。",
        points: [
          {
            label: "参照",
            text: "在 C 大调中，C、F、G 的根音是第 1、4、5 级。",
          },
          {
            label: "作用",
            text: "常见调性进行可由稳定处出发，经准备走向属和弦。",
          },
          { label: "迁移", text: "移到别的调，具体音名改变，关系仍可保留。" },
        ],
        takeaway: "分析和声先确认调与中心，再写级数，不把固定音名当固定功能。",
        anchor: "跟住两条半音",
      },
      {
        title: "G7 回到 C，内部两条线有很近的去处",
        lead: "导音上行与七音下行，能支持到达感。",
        points: [
          { label: "B 到 C", text: "导音向上走半音，接近主音。" },
          { label: "F 到 E", text: "属七和弦的七音下行，进入主和弦三音。" },
          { label: "合看", text: "低音与乐句位置也参与塑造结束感。" },
        ],
        takeaway: "写属七到主和弦时，先听三音与七音的走向，再安排其他声部。",
        anchor: "比较三种句尾",
      },
      {
        title: "停在属、回到主、转去别处，句尾力量不同",
        lead: "终止是乐句中的到达，不是任意相邻两个和弦。",
        points: [
          {
            label: "正格",
            text: "句尾 V–I 常有明确归属，具体强度仍看声部与位置。",
          },
          { label: "半终止", text: "句尾停在 V，常保留继续的期待。" },
          { label: "阻碍", text: "本可回主的属和弦转向 vi，会改变预期。" },
        ],
        takeaway: "找终止要把和弦、旋律、低音与乐句边界放在一起听。",
        anchor: "给旋律添经过",
      },
    ],
  },
  {
    id: "mu-05-delay",
    title: "5.2 装饰与和声节奏",
    scene: "mu-05-delay",
    steps: [
      {
        title: "旋律多走一步，下面可以暂时不换和弦",
        lead: "经过音用级进连接两个和弦音。",
        points: [
          { label: "骨架", text: "C 和弦上的 C 与 E 都属于和弦。" },
          { label: "连接", text: "中间的 D 让旋律沿级进经过。" },
          { label: "辨认", text: "非和弦音要结合位置、时值与前后走向判断。" },
        ],
        takeaway: "先简唱和弦音骨架，再把中间的经过音加回，听清装饰与支撑。",
        anchor: "旧音延到新处",
      },
      {
        title: "和弦已经换了，旋律却晚一步才落下",
        lead: "延留先准备同音，再产生摩擦，最后下行解决。",
        points: [
          { label: "准备", text: "F 在前一个 F 和弦中是稳定成员。" },
          { label: "延留", text: "换到 C 和弦后仍留 F，形成四度位置。" },
          { label: "解决", text: "F 下行到 E，进入新和弦的三音。" },
        ],
        takeaway: "写延留先核对准备音，再把和弦变化与旋律解决错开。",
        anchor: "改变换和弦速度",
      },
      {
        title: "旋律没变，换和弦的频率也能改变推进感",
        lead: "和声节奏描述每个和弦保持多久。",
        points: [
          { label: "区别", text: "音符可以很密，和弦却很久才换一次。" },
          { label: "加快", text: "每小节一换变成每两拍一换，和声活动更密。" },
          { label: "配合", text: "变化应支持乐句，不能只追求更频繁。" },
        ],
        takeaway:
          "编伴奏先标和弦切换点，再考虑每拍如何分解，别把两者混为一谈。",
        anchor: "把进行接成环",
      },
    ],
  },
  {
    id: "mu-05-context",
    title: "5.3 循环与张力",
    scene: "mu-05-context",
    steps: [
      {
        title: "一组和弦反复循环，不一定每轮都像句号",
        lead: "循环可以维持状态，旋律与重拍帮助建立中心。",
        points: [
          { label: "循环", text: "C–G–Am–F 可不停接回，边界未必是终止。" },
          { label: "重心", text: "起点、时长、低音和旋律落点共同影响听感。" },
          { label: "判断", text: "功能分析是视角之一，要结合实际组织。" },
        ],
        takeaway: "分析循环先听整轮的重心，别只截取两个和弦就强判句尾。",
        anchor: "保留一个低音",
      },
      {
        title: "下面留住一个音，上面的旋律仍能远行",
        lead: "持续音能提供参照，不必每一步都换功能和弦。",
        points: [
          { label: "支撑", text: "持续或反复的低音把中心留在听觉里。" },
          { label: "变化", text: "旋律改变与支撑音的距离，形成新的色彩。" },
          { label: "语境", text: "调式、音列与旋法要按实际音乐辨认。" },
        ],
        takeaway: "给旋律配伴奏前，试试只留一个支撑音，听哪些关系已足够清楚。",
        anchor: "把张力分层听",
      },
      {
        title: "和弦没换，音乐也能越推越紧",
        lead: "密度、音区、力度与停顿都能塑造期待。",
        points: [
          { label: "叠加", text: "更密的起音、更高音区与渐强可共同推进。" },
          { label: "反例", text: "不协和音也可被当成稳定色彩反复维持。" },
          { label: "目的", text: "张力不是单一数值，需要回到风格与听觉。" },
        ],
        takeaway: "想增强推进感时，先只改力度、密度或音区之一，再比较效果。",
        anchor: "把乐句长成段",
      },
    ],
  },
];

export const chapter: Chapter = {
  id: "mu-ch05",
  title: "第 05 章 和声进行与张力",
  swatch: "#f5c7ba",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="听到这里，为什么总觉得还没说完？"
        sub="从具体声部的去向，看到音乐怎样延迟、循环与推进"
      />
      <SlotTape
        x={90}
        y={127}
        cellH={58}
        cells={[
          { text: "C", w: 155, hue: "sage" },
          { text: "F", w: 155, hue: "blue" },
          { text: "G7", w: 155, hue: "peach" },
          { text: "？", w: 155, hue: "yellow" },
        ]}
      />
      <path
        d="M166 229 L321 209 L476 189 L631 229"
        fill="none"
        stroke="#cf745c"
        strokeWidth={3}
      />
      <Card
        x={58}
        y={309}
        w={208}
        h={100}
        title="为什么常想回到 C？"
        hue="sage"
        onClick={select ? () => select("mu-05-function") : undefined}
      />
      <Card
        x={296}
        y={309}
        w={208}
        h={100}
        title="晚落一个音会怎样？"
        hue="peach"
        onClick={select ? () => select("mu-05-delay") : undefined}
      />
      <Card
        x={534}
        y={309}
        w={208}
        h={100}
        title="一直循环也会有方向？"
        hue="lavender"
        onClick={select ? () => select("mu-05-context") : undefined}
      />
      <Caption y={466}>先听到前后的关系，再用名称说明那种期待来自哪里</Caption>
    </>
  );
}

function FunctionInKey() {
  return (
    <>
      <Heading
        title="同一条关系，换到 G 调依然能认出来"
        sub="上行是 C 大调，下行是 G 大调；级数以各自的主音为起点"
      />
      <SlotTape
        x={90}
        y={117}
        cellH={48}
        cells={[
          { text: "C · I", w: 155, hue: "sage" },
          { text: "F · IV", w: 155, hue: "blue" },
          { text: "G7 · V7", w: 155, hue: "peach" },
          { text: "C · I", w: 155, hue: "sage" },
        ]}
      />
      <Arrow
        points={[
          [169, 192],
          [324, 192],
        ]}
      />
      <Arrow
        points={[
          [324, 225],
          [479, 225],
        ]}
      />
      <Arrow
        points={[
          [479, 258],
          [634, 258],
        ]}
      />
      <text x={246} y={220} textAnchor="middle" fontSize={13}>
        离开稳定处
      </text>
      <text x={402} y={253} textAnchor="middle" fontSize={13}>
        准备去向
      </text>
      <text x={556} y={286} textAnchor="middle" fontSize={13}>
        回到中心
      </text>
      <SlotTape
        x={90}
        y={330}
        cellH={48}
        cells={[
          { text: "G · I", w: 155, hue: "sage" },
          { text: "C · IV", w: 155, hue: "blue" },
          { text: "D7 · V7", w: 155, hue: "peach" },
          { text: "G · I", w: 155, hue: "sage" },
        ]}
      />
      <Caption y={432}>C 在上面是 I，在下面却是 IV：身份取决于所在的调</Caption>
      <Caption y={472}>罗马数字保留关系，音名字母给出演奏时的具体材料</Caption>
    </>
  );
}

function Resolve() {
  return (
    <>
      <Heading
        title="两条半音，一条走向 C，一条走向 E"
        sub="在 C 大调句尾，把 G7 的内部声部接到 C 和弦"
      />
      <text x={169} y={120} textAnchor="middle" fontSize={24}>
        G7
      </text>
      <text x={631} y={120} textAnchor="middle" fontSize={24}>
        C
      </text>
      <path
        d="M170 187 L630 223"
        fill="none"
        stroke="#cf745c"
        strokeWidth={4}
      />
      <path
        d="M170 303 L630 267"
        fill="none"
        stroke="#5c93bf"
        strokeWidth={4}
      />
      <path
        d="M170 378 L630 411"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={4}
      />
      {[
        { a: "F4", b: "E4", ya: 187, yb: 223, c: "#cf745c" },
        { a: "B3", b: "C4", ya: 303, yb: 267, c: "#5c93bf" },
        { a: "G2", b: "C2", ya: 378, yb: 411, c: "#6a9e67" },
      ].map((v) => (
        <g key={v.a}>
          <circle cx={170} cy={v.ya} r={10} fill={v.c} />
          <circle cx={630} cy={v.yb} r={10} fill={v.c} />
          <text x={117} y={v.ya + 5} textAnchor="middle" fontSize={17}>
            {v.a}
          </text>
          <text x={684} y={v.yb + 5} textAnchor="middle" fontSize={17}>
            {v.b}
          </text>
        </g>
      ))}
      <text x={400} y={185} textAnchor="middle" fontSize={14}>
        七音下行半音
      </text>
      <text x={400} y={322} textAnchor="middle" fontSize={14}>
        导音上行半音
      </text>
      <text x={400} y={432} textAnchor="middle" fontSize={13}>
        低音从属音到主音
      </text>
      <Caption y={474}>
        先跟住这两条线，再把省去的其他和弦音补回完整配置
      </Caption>
    </>
  );
}

function Cadence() {
  return (
    <>
      <Heading
        title="句尾停在哪里，下一句的期待就不一样"
        sub="下面都放在 C 大调乐句边界，比较和声的到达位置"
      />
      <DiagramZone x={58} y={113} w={208} h={292} title="正格终止" hue="sage">
        <text x={162} y={178} textAnchor="middle" fontSize={23}>
          G → C
        </text>
        <path
          d="M98 241 L225 302"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        <circle cx={225} cy={302} r={13} fill="#c2ddc0" stroke="#231f1d" />
        <text x={162} y={361} textAnchor="middle" fontSize={14}>
          V → I
        </text>
        <text x={162} y={387} textAnchor="middle" fontSize={13}>
          回到主和弦
        </text>
      </DiagramZone>
      <DiagramZone x={296} y={113} w={208} h={292} title="半终止" hue="yellow">
        <text x={400} y={178} textAnchor="middle" fontSize={23}>
          Dm → G
        </text>
        <path
          d="M336 302 L463 241"
          fill="none"
          stroke="#c99e32"
          strokeWidth={3}
        />
        <circle cx={463} cy={241} r={13} fill="#f5df98" stroke="#231f1d" />
        <text x={400} y={361} textAnchor="middle" fontSize={14}>
          ii → V
        </text>
        <text x={400} y={387} textAnchor="middle" fontSize={13}>
          停在属和弦
        </text>
      </DiagramZone>
      <DiagramZone x={534} y={113} w={208} h={292} title="阻碍终止" hue="peach">
        <text x={638} y={178} textAnchor="middle" fontSize={23}>
          G → Am
        </text>
        <path
          d="M574 241 L701 280"
          fill="none"
          stroke="#cf745c"
          strokeWidth={3}
        />
        <circle cx={701} cy={280} r={13} fill="#f5c7ba" stroke="#231f1d" />
        <text x={638} y={361} textAnchor="middle" fontSize={14}>
          V → vi
        </text>
        <text x={638} y={387} textAnchor="middle" fontSize={13}>
          绕开预期的 I
        </text>
      </DiagramZone>
      <Caption y={468}>
        相同的两个和弦若在句中经过，未必构成这里所说的终止
      </Caption>
    </>
  );
}

function Passing() {
  return (
    <>
      <Heading
        title="C 和 E 中间，D 把跳进接成级进"
        sub="低下的和弦不换，旋律增加一个经过的位置"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={278}
        title="旋律：C4–D4–E4；和声：保持 C"
        hue="blue"
      >
        <path
          d="M148 287 L400 237 L652 187"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        {[
          { x: 148, y: 287, s: "C4", c: "#6a9e67" },
          { x: 400, y: 237, s: "D4", c: "#cf745c" },
          { x: 652, y: 187, s: "E4", c: "#6a9e67" },
        ].map((v) => (
          <g key={v.s}>
            <ellipse cx={v.x} cy={v.y} rx={13} ry={9} fill={v.c} />
            <text x={v.x} y={v.y - 25} textAnchor="middle" fontSize={18}>
              {v.s}
            </text>
          </g>
        ))}
        <path
          d="M148 342 H652"
          stroke="#c2ddc0"
          strokeWidth={18}
          strokeLinecap="round"
        />
        <text x={400} y={348} textAnchor="middle" fontSize={14}>
          C–E–G 继续支撑
        </text>
      </DiagramZone>
      <Caption y={434}>
        两端属于 C 和弦，中间的 D 是经过音；它的作用靠前后连接说明
      </Caption>
      <Caption y={473}>旋律每出现一个新音，并不都要求重新配一个和弦</Caption>
    </>
  );
}

function Suspension() {
  return (
    <>
      <Heading
        title="F 留下来，等背景变了才显出新的摩擦"
        sub="先在 F 和弦准备，换到 C 后延留，再下行解决到 E"
      />
      <SlotTape
        x={90}
        y={116}
        cellH={53}
        cells={[
          { text: "准备 · F 和弦", w: 206, hue: "sage" },
          { text: "延留 · C 和弦", w: 206, hue: "peach" },
          { text: "解决 · C 和弦", w: 206, hue: "blue" },
        ]}
      />
      <path
        d="M174 239 H400 L626 278"
        fill="none"
        stroke="#886eb0"
        strokeWidth={4}
      />
      <path
        d="M174 214 Q287 178 400 214"
        fill="none"
        stroke="#231f1d"
        strokeWidth={2}
      />
      <circle cx={174} cy={239} r={12} fill="#6a9e67" />
      <circle cx={400} cy={239} r={12} fill="#cf745c" />
      <circle cx={626} cy={278} r={12} fill="#5c93bf" />
      <text x={174} y={280} textAnchor="middle" fontSize={18}>
        F4
      </text>
      <text x={400} y={280} textAnchor="middle" fontSize={18}>
        F4
      </text>
      <text x={626} y={319} textAnchor="middle" fontSize={18}>
        E4
      </text>
      <path
        d="M174 354 L400 390 H626"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={4}
      />
      <text x={174} y={338} textAnchor="middle" fontSize={14}>
        低音 F3
      </text>
      <text x={400} y={425} textAnchor="middle" fontSize={14}>
        低音 C3
      </text>
      <text x={626} y={425} textAnchor="middle" fontSize={14}>
        低音 C3
      </text>
      <Caption y={473}>
        新低音 C 下，F 到 E 是四度到三度；延迟的是旋律的到达
      </Caption>
    </>
  );
}

function HarmonicRhythm() {
  return (
    <>
      <Heading
        title="手指可以一直很忙，和声却保持不动"
        sub="同样八拍，分别观察起音细分与和弦切换"
      />
      <text x={74} y={124} fontSize={14}>
        旋律细分
      </text>
      <path d="M100 168 H712" stroke="#c7beb0" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={108 + i * 40} cy={168} r={5} fill="#886eb0" />
      ))}
      <text x={74} y={227} fontSize={14}>
        每四拍一换
      </text>
      <SlotTape
        x={90}
        y={253}
        cellH={48}
        cells={[
          { text: "C · 4 拍", w: 310, hue: "sage" },
          { text: "G · 4 拍", w: 310, hue: "blue" },
        ]}
      />
      <text x={74} y={348} fontSize={14}>
        每两拍一换
      </text>
      <SlotTape
        x={90}
        y={374}
        cellH={48}
        cells={[
          { text: "C · 2 拍", w: 155, hue: "sage" },
          { text: "F · 2 拍", w: 155, hue: "yellow" },
          { text: "G · 2 拍", w: 155, hue: "blue" },
          { text: "C · 2 拍", w: 155, hue: "sage" },
        ]}
      />
      <Caption y={474}>上面的起音密度一样，下面的和声推进速度却改变了</Caption>
    </>
  );
}

function Loop() {
  return (
    <>
      <Heading
        title="每轮接回开头，和声像一个能继续转的环"
        sub="C–G–Am–F 的每一个位置都连着前面和后面"
      />
      <Card x={123} y={121} w={170} h={61} title="C" hue="sage" />
      <Card x={507} y={121} w={170} h={61} title="G" hue="blue" />
      <Card x={507} y={332} w={170} h={61} title="Am" hue="lavender" />
      <Card x={123} y={332} w={170} h={61} title="F" hue="yellow" />
      <Arrow
        points={[
          [298, 151],
          [500, 151],
        ]}
      />
      <Arrow
        points={[
          [592, 188],
          [592, 325],
        ]}
      />
      <Arrow
        points={[
          [500, 362],
          [298, 362],
        ]}
      />
      <Arrow
        points={[
          [208, 325],
          [208, 188],
        ]}
      />
      <text x={400} y={240} textAnchor="middle" fontSize={19}>
        循环重来
      </text>
      <text x={400} y={278} textAnchor="middle" fontSize={14}>
        旋律、时长与重拍决定重心
      </text>
      <Caption y={457}>
        连接回开头，可以是继续，不必每轮都安排一个强句号
      </Caption>
    </>
  );
}

function Pedal() {
  return (
    <>
      <Heading
        title="下面的 C 留着，上面慢慢展开一条五声旋律"
        sub="支撑音提供稳定参照，变化来自旋律与它形成的距离"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={294}
        title="旋律与持续低音"
        hue="sage"
      >
        <path
          d="M105 289 L177 267 L249 245 L321 212 L393 190 L465 212 L537 245 L609 267 L681 289"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        {["C", "D", "E", "G", "A", "G", "E", "D", "C"].map((s, i) => (
          <g key={i}>
            <circle
              cx={105 + i * 72}
              cy={[289, 267, 245, 212, 190, 212, 245, 267, 289][i]}
              r={7}
              fill="#5c93bf"
            />
            <text
              x={105 + i * 72}
              y={[270, 248, 226, 193, 171, 193, 226, 248, 270][i]}
              textAnchor="middle"
              fontSize={14}
            >
              {s}
            </text>
          </g>
        ))}
        <path
          d="M105 355 H692"
          stroke="#6a9e67"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <text x={400} y={386} textAnchor="middle" fontSize={16}>
          低音 C 持续
        </text>
      </DiagramZone>
      <Caption y={450}>
        这里先听旋律相对 C 的关系；不把每个旋律音都换成新的功能和弦
      </Caption>
      <Caption y={474}>
        同一种支撑方式可进入不同风格，调式仍要结合整段音乐判断
      </Caption>
    </>
  );
}

function LayersOfTension() {
  return (
    <>
      <Heading
        title="和弦都留在 C，起音、音区与力度继续变化"
        sub="每组横向是时间，纵向标出不同音区"
      />
      <DiagramZone
        x={58}
        y={116}
        w={208}
        h={267}
        title="稀疏 · 中音区"
        hue="blue"
      >
        {[112, 210].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={266} rx={10} ry={7} fill="#5c93bf" />
            <path d={`M${x + 9} 266 v-44`} stroke="#231f1d" strokeWidth={2} />
          </g>
        ))}
        <text x={162} y={341} textAnchor="middle" fontSize={16}>
          C 和弦
        </text>
      </DiagramZone>
      <DiagramZone
        x={296}
        y={116}
        w={208}
        h={267}
        title="更密 · 向上展开"
        hue="yellow"
      >
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <ellipse
              cx={333 + i * 44}
              cy={280 - i * 22}
              rx={9}
              ry={6}
              fill="#c99e32"
            />
            <path
              d={`M${342 + i * 44} ${280 - i * 22} v-40`}
              stroke="#231f1d"
              strokeWidth={2}
            />
          </g>
        ))}
        <text x={400} y={341} textAnchor="middle" fontSize={16}>
          仍是 C 和弦
        </text>
      </DiagramZone>
      <DiagramZone
        x={534}
        y={116}
        w={208}
        h={267}
        title="更密 · 高音区"
        hue="peach"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <ellipse
              cx={560 + i * 23}
              cy={209 - (i % 3) * 17}
              rx={7}
              ry={5}
              fill="#cf745c"
            />
            <path
              d={`M${566 + i * 23} ${209 - (i % 3) * 17} v-34`}
              stroke="#231f1d"
              strokeWidth={1.8}
            />
          </g>
        ))}
        <text x={638} y={341} textAnchor="middle" fontSize={16}>
          仍是 C 和弦
        </text>
      </DiagramZone>
      <path
        d="M91 416 L709 400 M91 416 L709 438"
        fill="none"
        stroke="#cf745c"
        strokeWidth={2.3}
      />
      <text x={400} y={471} textAnchor="middle" fontSize={13}>
        渐强与密度变化叠加；推进不只靠和弦名称
      </text>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-05-guide": [
    {
      label: "和声去向延迟与语境三个问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-05-function": [
    {
      label: "C调与G调中I IV V7 I功能关系移调",
      render: () => <FunctionInKey />,
    },
    { label: "G7到C的B到C与F到E两条半音解决", render: () => <Resolve /> },
    {
      label: "乐句边界正格半终止阻碍终止的不同去向",
      render: () => <Cadence />,
    },
  ],
  "mu-05-delay": [
    { label: "C和弦上C D E级进经过音与和弦音骨架", render: () => <Passing /> },
    { label: "F到C和声中准备延留解决的四三延留", render: () => <Suspension /> },
    {
      label: "相同起音细分下四拍与两拍和声节奏",
      render: () => <HarmonicRhythm />,
    },
  ],
  "mu-05-context": [
    { label: "C G Am F和弦循环与继续的边界", render: () => <Loop /> },
    { label: "持续低音C上方五声旋律与参照关系", render: () => <Pedal /> },
    {
      label: "和弦不变时密度音区渐强三层推进",
      render: () => <LayersOfTension />,
    },
  ],
};
