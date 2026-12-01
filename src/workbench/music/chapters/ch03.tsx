import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  DiagramZone,
  ArtifactWindow,
  SlotTape,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "mu-03-guide",
    title: "本章导读",
    scene: "mu-03-guide",
    isOverview: true,
    steps: [
      {
        title: "换个高度唱，还能认出原来的旋律吗？",
        lead: "旋律靠相邻关系与时间组织，不只靠绝对音名。",
        points: [
          { label: "距离", text: "音程描述两个音怎样相隔。" },
          { label: "中心", text: "音列相同，也可能围绕不同的中心组织。" },
          { label: "句子", text: "短动机经过重复、变化与停顿成为乐句。" },
        ],
        takeaway: "学旋律时，先唱轮廓和节奏，再找具体音名。",
        anchor: "从半音找距离",
      },
    ],
  },
  {
    id: "mu-03-interval",
    title: "3.1 音名、半音与音程",
    scene: "mu-03-interval",
    steps: [
      {
        title: "白键相邻，不保证距离相同",
        lead: "在十二平均律中，最近的相邻键相隔一个半音。",
        points: [
          { label: "半音", text: "E–F、B–C 之间没有黑键，已经是半音。" },
          { label: "全音", text: "C–D 中间还有 C♯，相隔两个半音。" },
          { label: "音名", text: "升号与降号改变音高，字母仍有拼写作用。" },
        ],
        takeaway: "数键盘距离时把黑键算进去，别只数白键。",
        anchor: "给距离命名",
      },
      {
        title: "音程名字，要同时看度数与性质",
        lead: "字母定度数，半音数量帮助确定大小或纯增减。",
        points: [
          { label: "度数", text: "C–E 包含 C、D、E，按三度命名。" },
          { label: "性质", text: "C–E 四个半音为大三度，C–E♭ 为小三度。" },
          { label: "拼写", text: "C–D♯ 即使键位相同，名称仍是增二度。" },
        ],
        takeaway: "先数包含两端的字母跨度，再核对升降号与半音数。",
        anchor: "整体移动旋律",
      },
      {
        title: "移调把所有音一起移动，关系仍能保住",
        lead: "每个音上移同样音程，旋律轮廓与节奏不变。",
        points: [
          { label: "保留", text: "相邻音的距离关系与时值比例继续存在。" },
          { label: "改变", text: "绝对音高、音区与演唱难度会改变。" },
          { label: "拼写", text: "按音程移动，不能简单把所有白键挪一格。" },
        ],
        takeaway: "给人声移调先找最高最低音，再检查全段是否都能舒服唱出。",
        anchor: "把音排成音阶",
      },
    ],
  },
  {
    id: "mu-03-mode",
    title: "3.2 音阶、调式与中心",
    scene: "mu-03-mode",
    steps: [
      {
        title: "音阶的特征，藏在相邻距离的排列里",
        lead: "大调音阶遵循特定的全音、半音顺序。",
        points: [
          { label: "结构", text: "全、全、半、全、全、全、半连接八度。" },
          { label: "换起点", text: "移到 G 起音时，要用 F♯ 保持同样距离。" },
          { label: "语境", text: "这是一种常见音阶结构，不包办所有音乐。" },
        ],
        takeaway: "写新调的音阶先保留字母顺序，再用升降号校准间距。",
        anchor: "同音列换中心",
      },
      {
        title: "使用同一组音，不代表听到同一个调",
        lead: "停留、重音与句尾共同帮助建立中心。",
        points: [
          { label: "音列", text: "C 大调与 A 自然小调使用相同七个音名。" },
          { label: "组织", text: "同样的材料围绕不同中心，距离感随之变化。" },
          { label: "判断", text: "开头或最后一个音，只是线索的一部分。" },
        ],
        takeaway: "找中心要听反复停靠的位置，再结合低音、和声与上下文。",
        anchor: "打开五声音列",
      },
      {
        title: "五个音可以成系统，中心与用法仍要继续听",
        lead: "宫商角徵羽是重要的五声组织，不是全部中国音乐。",
        points: [
          {
            label: "关系",
            text: "以 C 为宫时，可用 C、D、E、G、A 对照基本音列。",
          },
          { label: "归属", text: "同一音列可形成不同调式，需看主音与旋法。" },
          { label: "扩展", text: "实际传统还包含变音、七声与滑音等组织。" },
        ],
        takeaway:
          "遇到五声音列，别只凭五个音就下调式结论；继续听落音和惯用走向。",
        anchor: "用短句长旋律",
      },
    ],
  },
  {
    id: "mu-03-melody",
    title: "3.3 动机、轮廓与乐句",
    scene: "mu-03-melody",
    steps: [
      {
        title: "先抓一个短动机，旋律就有可辨认的种子",
        lead: "节奏与音程共同留下辨认线索。",
        points: [
          { label: "轮廓", text: "重复、上行、下行与跳进给出整体走向。" },
          { label: "节奏", text: "长短关系常比某个绝对音高更易辨认。" },
          { label: "动机", text: "能继续发展的小材料，不必是一整句。" },
        ],
        takeaway: "记旋律先拍节奏，再用手势画高低，最后补音名。",
        anchor: "保留又改变",
      },
      {
        title: "重复让人认得，变化让音乐往前走",
        lead: "只改一个维度，更容易听清变化来自哪里。",
        points: [
          { label: "移位", text: "保留节奏与走向，把动机放到另一高度。" },
          { label: "扩展", text: "把时值按比例拉长，或延长尾部。" },
          { label: "取舍", text: "改得太多会失去联系，太少又可能停滞。" },
        ],
        takeaway: "发展一段旋律时，先保留节奏，只改变音程或落点之一。",
        anchor: "把短句接完整",
      },
      {
        title: "乐句需要呼吸，停顿的力量也有轻重",
        lead: "句尾由旋律、节奏与和声一起塑造。",
        points: [
          { label: "开放", text: "停在未稳定的位置，会引出后面的期待。" },
          { label: "收束", text: "更稳定的落点与较长时值能增强结束感。" },
          { label: "长度", text: "乐句不必固定四小节，也不只由休止符划分。" },
        ],
        takeaway: "练旋律先标换气与落点，再检查每个音是否朝句尾前进。",
        anchor: "进入和弦声部",
      },
    ],
  },
];

export const chapter: Chapter = {
  id: "mu-ch03",
  title: "第 03 章 音程调式与旋律",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="一句旋律换个人唱，为什么还认得出来？"
        sub="声音可以整体换高度，内部的距离和句法却保留下来"
      />
      <path
        d="M105 213 L220 176 L335 190 L450 133 L565 176 L680 213"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={4}
      />
      {[
        [105, 213],
        [220, 176],
        [335, 190],
        [450, 133],
        [565, 176],
        [680, 213],
      ].map(([x, y]) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={9}
          fill="#c2ddc0"
          stroke="#231f1d"
          strokeWidth={2}
        />
      ))}
      <Card
        x={58}
        y={302}
        w={208}
        h={94}
        title="相邻白键都一样远吗？"
        hue="blue"
        onClick={select ? () => select("mu-03-interval") : undefined}
      />
      <Card
        x={296}
        y={302}
        w={208}
        h={94}
        title="同样七个音就是同调？"
        hue="sage"
        onClick={select ? () => select("mu-03-mode") : undefined}
      />
      <Card
        x={534}
        y={302}
        w={208}
        h={94}
        title="四个音能长成一句吗？"
        hue="lavender"
        onClick={select ? () => select("mu-03-melody") : undefined}
      />
      <Caption y={456}>先看音与音的关系，再看这段话往哪里去</Caption>
    </>
  );
}

function Semitones() {
  return (
    <>
      <Heading
        title="C 到 D 跨两格，E 到 F 只跨一格"
        sub="把一个八度摊成十二平均律的半音格，黑键也在其中"
      />
      <ArtifactWindow
        x={58}
        y={113}
        w={684}
        h={266}
        title="每一个相邻槽位 = 一个半音"
        hue="paper"
      >
        <SlotTape
          x={84}
          y={179}
          cellH={72}
          cells={[
            { text: "C", w: 48, hue: "yellow" },
            { text: "C♯", w: 48, hue: "muted" },
            { text: "D", w: 48 },
            { text: "D♯", w: 48, hue: "muted" },
            { text: "E", w: 48, hue: "sage" },
            { text: "F", w: 48, hue: "sage" },
            { text: "F♯", w: 48, hue: "muted" },
            { text: "G", w: 48 },
            { text: "G♯", w: 48, hue: "muted" },
            { text: "A", w: 48 },
            { text: "A♯", w: 48, hue: "muted" },
            { text: "B", w: 48, hue: "yellow" },
            { text: "C", w: 48, hue: "yellow" },
          ]}
        />
        <path
          d="M108 275 v10 H204 v-10 M300 275 v10 H348 v-10 M660 275 v10 H708 v-10"
          fill="none"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <text x={156} y={320} textAnchor="middle" fontSize={14}>
          全音
        </text>
        <text x={324} y={320} textAnchor="middle" fontSize={14}>
          半音
        </text>
        <text x={684} y={320} textAnchor="middle" fontSize={14}>
          半音
        </text>
      </ArtifactWindow>
      <Caption y={433}>
        升 C 与降 D 在这套律制中对应同一键位，但拼写角色不同
      </Caption>
      <Caption y={473}>
        十二平均律让相邻半音的频率比相同，不是相差相同的 Hz
      </Caption>
    </>
  );
}

function Intervals() {
  return (
    <>
      <Heading
        title="同样从 C 出发，三度还分大与小"
        sub="先数音名字母，再数半音；两个步骤不能互相替代"
      />
      <DiagramZone x={58} y={113} w={318} h={281} title="C → E" hue="blue">
        <SlotTape
          x={86}
          y={168}
          cellH={50}
          cells={[
            { text: "C", w: 86, hue: "blue" },
            { text: "D", w: 86 },
            { text: "E", w: 86, hue: "blue" },
          ]}
        />
        <text x={217} y={267} textAnchor="middle" fontSize={18}>
          包含两端：三度
        </text>
        <text x={217} y={308} textAnchor="middle" fontSize={18}>
          4 个半音：大三度
        </text>
        <text x={217} y={365} textAnchor="middle" fontSize={13}>
          C–C♯–D–D♯–E
        </text>
      </DiagramZone>
      <DiagramZone x={424} y={113} w={318} h={281} title="C → E♭" hue="peach">
        <SlotTape
          x={452}
          y={168}
          cellH={50}
          cells={[
            { text: "C", w: 86, hue: "peach" },
            { text: "D", w: 86 },
            { text: "E♭", w: 86, hue: "peach" },
          ]}
        />
        <text x={583} y={267} textAnchor="middle" fontSize={18}>
          字母仍然：三度
        </text>
        <text x={583} y={308} textAnchor="middle" fontSize={18}>
          3 个半音：小三度
        </text>
        <text x={583} y={365} textAnchor="middle" fontSize={13}>
          C–C♯–D–E♭
        </text>
      </DiagramZone>
      <Caption y={447}>而 C → D♯：字母只跨 C、D，名称是增二度</Caption>
      <Caption y={474}>音程可以先后响成旋律，也可以同时响成和声音程</Caption>
    </>
  );
}

function Transpose() {
  return (
    <>
      <Heading
        title="把每一个音同移大二度，形状仍然对应"
        sub="C–D–E–G 变成 D–E–F♯–A，不能把 E 机械挪成 F"
      />
      <text x={72} y={148} fontSize={14}>
        原句
      </text>
      <text x={72} y={316} fontSize={14}>
        移调
      </text>
      <path
        d="M170 212 L330 192 L490 172 L650 142"
        stroke="#5c93bf"
        strokeWidth={3}
        fill="none"
      />
      <path
        d="M170 380 L330 360 L490 340 L650 310"
        stroke="#6a9e67"
        strokeWidth={3}
        fill="none"
      />
      {["C", "D", "E", "G"].map((s, i) => (
        <g key={s}>
          <circle
            cx={170 + i * 160}
            cy={212 - [0, 20, 40, 70][i]}
            r={10}
            fill="#bad6ec"
            stroke="#231f1d"
          />
          <text x={170 + i * 160} y={119} textAnchor="middle" fontSize={17}>
            {s}
          </text>
          <Arrow
            points={[
              [170 + i * 160, 239],
              [170 + i * 160, 278],
            ]}
          />
          <circle
            cx={170 + i * 160}
            cy={380 - [0, 20, 40, 70][i]}
            r={10}
            fill="#c2ddc0"
            stroke="#231f1d"
          />
          <text x={170 + i * 160} y={423} textAnchor="middle" fontSize={17}>
            {["D", "E", "F♯", "A"][i]}
          </text>
        </g>
      ))}
      <Caption y={470}>
        相邻距离仍为全音、全音、小三度；整句到了新的音区
      </Caption>
    </>
  );
}

function Major() {
  return (
    <>
      <Heading
        title="距离顺序不变，起点换了就需要升降号"
        sub="上面 C 大调，下面 G 大调；相邻距离按同一个次序排列"
      />
      <SlotTape
        x={80}
        y={130}
        cellH={49}
        cells={["C", "D", "E", "F", "G", "A", "B", "C"].map((text) => ({
          text,
          w: 80,
          hue: "blue" as const,
        }))}
      />
      {["全", "全", "半", "全", "全", "全", "半"].map((s, i) => (
        <text
          key={i}
          x={160 + i * 80}
          y={220}
          textAnchor="middle"
          fontSize={14}
          fill={s === "半" ? "#cf745c" : "#5e6770"}
        >
          {s}
        </text>
      ))}
      <Arrow
        points={[
          [400, 245],
          [400, 278],
        ]}
      />
      <SlotTape
        x={80}
        y={305}
        cellH={49}
        cells={["G", "A", "B", "C", "D", "E", "F♯", "G"].map((text, i) => ({
          text,
          w: 80,
          hue: i === 6 ? ("yellow" as const) : ("sage" as const),
        }))}
      />
      {["全", "全", "半", "全", "全", "全", "半"].map((s, i) => (
        <text
          key={i}
          x={160 + i * 80}
          y={395}
          textAnchor="middle"
          fontSize={14}
          fill={s === "半" ? "#cf745c" : "#5e6770"}
        >
          {s}
        </text>
      ))}
      <Caption y={469}>
        若保留 F 自然音，最后两步会变成半音、全音，结构就变了
      </Caption>
    </>
  );
}

function Center() {
  return (
    <>
      <Heading
        title="材料相同，停靠的重心可以不同"
        sub="C、D、E、F、G、A、B 都出现过，仍不足以单独判调"
      />
      <SlotTape
        x={90}
        y={108}
        cellH={46}
        cells={["C", "D", "E", "F", "G", "A", "B"].map((text) => ({
          text,
          w: 88,
        }))}
      />
      <DiagramZone
        x={58}
        y={209}
        w={318}
        h={205}
        title="围绕 C 的旋律示意"
        hue="blue"
      >
        <path
          d="M98 318 L155 284 L212 301 L269 266 L330 318"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        {["C", "E", "D", "G", "C"].map((s, i) => (
          <text
            key={i}
            x={98 + i * 58}
            y={[343, 269, 286, 251, 343][i]}
            textAnchor="middle"
            fontSize={16}
          >
            {s}
          </text>
        ))}
        <circle cx={330} cy={318} r={15} fill="#bad6ec" stroke="#231f1d" />
        <text x={217} y={389} textAnchor="middle" fontSize={13}>
          停留、低音与句尾一起支持 C
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={209}
        w={318}
        h={205}
        title="围绕 A 的旋律示意"
        hue="lavender"
      >
        <path
          d="M464 318 L521 284 L578 301 L635 266 L696 318"
          fill="none"
          stroke="#886eb0"
          strokeWidth={3}
        />
        {["A", "C", "B", "E", "A"].map((s, i) => (
          <text
            key={i}
            x={464 + i * 58}
            y={[343, 269, 286, 251, 343][i]}
            textAnchor="middle"
            fontSize={16}
          >
            {s}
          </text>
        ))}
        <circle cx={696} cy={318} r={15} fill="#d5c7ea" stroke="#231f1d" />
        <text x={583} y={389} textAnchor="middle" fontSize={13}>
          同一音列也能听向 A 自然小调
        </text>
      </DiagramZone>
      <Caption y={470}>
        并非「从哪个音开始就是什么调」：需要整段组织的证据
      </Caption>
    </>
  );
}

function Pentatonic() {
  return (
    <>
      <Heading
        title="宫、商、角、徵、羽：先看基本关系"
        sub="以 C 为宫，对照一个常用的无半音五声音列"
      />
      <SlotTape
        x={90}
        y={127}
        cellH={61}
        cells={[
          { text: "宫 · C", w: 124, hue: "yellow" },
          { text: "商 · D", w: 124, hue: "blue" },
          { text: "角 · E", w: 124, hue: "sage" },
          { text: "徵 · G", w: 124, hue: "lavender" },
          { text: "羽 · A", w: 124, hue: "peach" },
        ]}
      />
      <path
        d="M152 232 L276 212 L400 192 L524 232 L648 212"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={3}
      />
      <text x={214} y={264} textAnchor="middle" fontSize={13}>
        全音
      </text>
      <text x={338} y={264} textAnchor="middle" fontSize={13}>
        全音
      </text>
      <text x={462} y={264} textAnchor="middle" fontSize={13}>
        小三度
      </text>
      <text x={586} y={264} textAnchor="middle" fontSize={13}>
        全音
      </text>
      <ArtifactWindow
        x={90}
        y={323}
        w={620}
        h={94}
        title="五个音是材料，调式还要看组织"
        hue="sage"
      >
        <text x={400} y={382} textAnchor="middle" fontSize={16}>
          主音停靠　＋　骨干音　＋　惯用旋法
        </text>
      </ArtifactWindow>
      <Caption y={471}>
        同一音列可有不同主音；加上变音与润腔，实际音乐比音阶更丰富
      </Caption>
    </>
  );
}

function Motif() {
  return (
    <>
      <Heading
        title="四个音，先留下节奏和方向的指纹"
        sub="一个短材料：两个短音上行，一个短音回落，长音停住"
      />
      <DiagramZone
        x={58}
        y={117}
        w={684}
        h={269}
        title="动机 · C–D–E–C"
        hue="sage"
      >
        <path
          d="M123 295 L263 255 L403 215 L543 295"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={4}
        />
        {["C", "D", "E", "C"].map((s, i) => (
          <g key={i}>
            <circle
              cx={123 + i * 140}
              cy={[295, 255, 215, 295][i]}
              r={11}
              fill="#c2ddc0"
              stroke="#231f1d"
              strokeWidth={2}
            />
            <text
              x={123 + i * 140}
              y={[272, 232, 192, 272][i]}
              textAnchor="middle"
              fontSize={17}
            >
              {s}
            </text>
          </g>
        ))}
        <path
          d="M123 344 H193 M263 344 H333 M403 344 H473 M543 344 H703"
          stroke="#5c93bf"
          strokeWidth={9}
        />
        <text x={543} y={365} fontSize={12}>
          尾音更长
        </text>
      </DiagramZone>
      <Caption y={434}>
        先唱「短、短、短、长」，再用手指跟住上、上、下的走向
      </Caption>
      <Caption y={472}>没有绝对音高，也能先保留这段材料的重要辨认线索</Caption>
    </>
  );
}

function Develop() {
  return (
    <>
      <Heading
        title="让熟悉的材料继续变化，而不失去联系"
        sub="两次发展各保留一些线索，让耳朵认得来处"
      />
      <DiagramZone x={58} y={112} w={684} h={92} title="原动机" hue="sage">
        <path
          d="M130 165 L210 145 L290 125 L370 165"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        <text x={532} y={169} textAnchor="middle" fontSize={16}>
          C–D–E–C
        </text>
      </DiagramZone>
      <DiagramZone
        x={58}
        y={249}
        w={318}
        h={143}
        title="换高度 · 节奏留住"
        hue="blue"
      >
        <path
          d="M98 349 L167 329 L236 309 L305 349"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        <text x={216} y={292} textAnchor="middle" fontSize={15}>
          D–E–F♯–D
        </text>
        <path
          d="M98 371 h30 M167 371 h30 M236 371 h30 M305 371 h45"
          stroke="#5c93bf"
          strokeWidth={5}
        />
      </DiagramZone>
      <DiagramZone
        x={424}
        y={249}
        w={318}
        h={143}
        title="拉长时值 · 走向留住"
        hue="lavender"
      >
        <path
          d="M457 349 L527 329 L597 309 L667 349"
          fill="none"
          stroke="#886eb0"
          strokeWidth={3}
        />
        <text x={583} y={292} textAnchor="middle" fontSize={15}>
          C–D–E–C，整体放慢
        </text>
        <path
          d="M457 371 h47 M527 371 h47 M597 371 h47 M667 371 h55"
          stroke="#886eb0"
          strokeWidth={8}
        />
      </DiagramZone>
      <Arrow
        points={[
          [215, 209],
          [215, 231],
        ]}
      />
      <Arrow
        points={[
          [583, 209],
          [583, 231],
        ]}
      />
      <Caption y={438}>先只改一种条件，再比较听起来还剩下哪些相似处</Caption>
      <Caption y={473}>
        动机发展不是无休止复制，而是在可辨认的联系中前进
      </Caption>
    </>
  );
}

function Phrase() {
  return (
    <>
      <Heading
        title="同一个开头，先留悬念，再给出落点"
        sub="在 C 调性语境中，用尾部与时长对照两种句尾"
      />
      <ArtifactWindow
        x={58}
        y={112}
        w={684}
        h={125}
        title="前句 · 暂停但仍想继续"
        hue="yellow"
      >
        <path
          d="M105 190 L205 167 L305 144 L405 190 L505 167 L635 156"
          fill="none"
          stroke="#c99e32"
          strokeWidth={3}
        />
        {["C", "D", "E", "C", "D", "G"].map((s, i) => (
          <text
            key={i}
            x={105 + i * 100}
            y={216}
            textAnchor="middle"
            fontSize={15}
          >
            {s}
          </text>
        ))}
        <text x={700} y={184} textAnchor="middle" fontSize={21}>
          ？
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 249],
          [400, 277],
        ]}
      />
      <ArtifactWindow
        x={58}
        y={291}
        w={684}
        h={125}
        title="后句 · 回到更稳定的位置"
        hue="sage"
      >
        <path
          d="M105 369 L205 346 L305 323 L405 369 L505 346 L635 390"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        {["C", "D", "E", "C", "D", "C"].map((s, i) => (
          <text
            key={i}
            x={105 + i * 100}
            y={405}
            textAnchor="middle"
            fontSize={15}
          >
            {s}
          </text>
        ))}
        <path d="M635 390 H695" stroke="#6a9e67" strokeWidth={7} />
      </ArtifactWindow>
      <Caption y={471}>
        句尾的安定感还受低音、和声与时长影响，不能仅凭最后音名判定
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-03-guide": [
    {
      label: "从音程中心动机进入旋律学习",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-03-interval": [
    { label: "一个八度十二半音中白键距离不同", render: () => <Semitones /> },
    { label: "C到E与降E的三度名称与半音计数", render: () => <Intervals /> },
    { label: "整句上移大二度保留相邻关系", render: () => <Transpose /> },
  ],
  "mu-03-mode": [
    { label: "C与G大调保留全全半全全全半", render: () => <Major /> },
    { label: "相同七音材料分别围绕C与A组织", render: () => <Center /> },
    { label: "宫商角徵羽音列与主音旋法分工", render: () => <Pentatonic /> },
  ],
  "mu-03-melody": [
    { label: "四音动机的节奏与轮廓指纹", render: () => <Motif /> },
    { label: "动机换高度与拉长时值的两种发展", render: () => <Develop /> },
    { label: "同开头前后乐句的开放与收束", render: () => <Phrase /> },
  ],
};
