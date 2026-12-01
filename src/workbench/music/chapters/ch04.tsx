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
    id: "mu-04-guide",
    title: "本章导读",
    scene: "mu-04-guide",
    isOverview: true,
    steps: [
      {
        title: "和弦名字都一样，为什么伴奏听起来不同？",
        lead: "有哪些音、谁在底部、各声部怎样走，是三个问题。",
        points: [
          { label: "材料", text: "根音与音程结构决定和弦性质。" },
          { label: "排列", text: "转位看低音，配置看音区与间距。" },
          { label: "连接", text: "每条声部也是一条可以独立聆听的旋律。" },
        ],
        takeaway: "分析伴奏先找根音和性质，再找低音与各声部的去向。",
        anchor: "叠起三个和弦音",
      },
    ],
  },
  {
    id: "mu-04-chord",
    title: "4.1 三和弦与七和弦",
    scene: "mu-04-chord",
    steps: [
      {
        title: "三和弦先还原成三度叠置，再找根音",
        lead: "根音、三音、五音描述它们在结构中的位置。",
        points: [
          { label: "叠置", text: "C–E–G 是两个相邻三度叠成的三和弦。" },
          { label: "命名", text: "三音和五音都相对根音计算。" },
          { label: "范围", text: "三度叠置是一类常见和弦组织，不是唯一方式。" },
        ],
        takeaway: "辨认三和弦先按隔一个字母重新排列，再找根、三、五音。",
        anchor: "只换一个音",
      },
      {
        title: "改动一个音，和弦性质就可能改变",
        lead: "两个三度的大小组合，区分四种基本三和弦。",
        points: [
          { label: "大与小", text: "大三加小三是大三和弦，反过来是小三和弦。" },
          { label: "增与减", text: "两个大三是增三，两个小三是减三。" },
          { label: "听感", text: "和弦性质不直接等于快乐或悲伤。" },
        ],
        takeaway: "不要靠情绪词猜和弦；先核对三音、五音与根音的距离。",
        anchor: "再添一个七音",
      },
      {
        title: "多叠一个三度，七音加入关系网",
        lead: "七和弦名称同时说明底部三和弦与七度性质。",
        points: [
          { label: "Cmaj7", text: "C–E–G–B：大三和弦加大七度。" },
          { label: "C7", text: "C–E–G–B♭：大三和弦加小七度。" },
          { label: "记号", text: "字母后的 7 通常不表示大七度。" },
        ],
        takeaway: "看到 C7 和 Cmaj7，先检查七音差的那个半音，再决定指法。",
        anchor: "把最低音换掉",
      },
    ],
  },
  {
    id: "mu-04-voicing",
    title: "4.2 转位、低音与配置",
    scene: "mu-04-voicing",
    steps: [
      {
        title: "根音不变，最低音可以换",
        lead: "转位由实际最低音属于根、三、五哪一音决定。",
        points: [
          { label: "原位", text: "根音在最低处。" },
          { label: "转位", text: "三音最低是一转位，五音最低是二转位。" },
          { label: "区分", text: "低音是当下最低声部，根音是结构身份。" },
        ],
        takeaway: "找转位先听最低音，再把它与和弦根音对照。",
        anchor: "读斜线和弦",
      },
      {
        title: "斜线前说和弦，斜线后指定低音",
        lead: "C/E 要求 E 在底部，不等于换成 E 和弦。",
        points: [
          { label: "上部", text: "保留 C 和弦的根音与性质。" },
          { label: "底部", text: "E 指定实际最低音，可交给贝斯演奏。" },
          { label: "扩展", text: "斜线低音也可能不属于上方和弦。" },
        ],
        takeaway: "看到斜线和弦分两步读：先配上方和弦，再安排指定低音。",
        anchor: "拉开音域间距",
      },
      {
        title: "同一个和弦，可以挤在一起，也可以拉开",
        lead: "配置改变音区、排列与重复，不必改变和弦名称。",
        points: [
          { label: "密集", text: "相邻和弦音处在较近音区。" },
          { label: "开放", text: "把部分音移到另一八度，留出空间。" },
          { label: "实践", text: "低音区堆得太密，容易掩住细节。" },
        ],
        takeaway: "编配先留出低音空间，再按音色与音域调整上方间距。",
        anchor: "让声部接起来",
      },
    ],
  },
  {
    id: "mu-04-leading",
    title: "4.3 声部进行与独立性",
    scene: "mu-04-leading",
    steps: [
      {
        title: "换和弦时，每一条线都要走向下一个音",
        lead: "共同音留住，其余音就近移动，是一种有效起点。",
        points: [
          { label: "共同音", text: "C 和弦到 Am，C 与 E 可以保持。" },
          { label: "移动", text: "上方 G 走到 A，只需移动一个全音。" },
          { label: "低音", text: "最低声部可独立移动，不能漏听。" },
        ],
        takeaway: "写两个和弦先圈共同音，再为其他声部寻找可唱的路径。",
        anchor: "比较运动方向",
      },
      {
        title: "声部可以同向、反向，也可以一个留下",
        lead: "运动关系帮助控制融合感与独立感。",
        points: [
          { label: "反向", text: "一个上行，一个下行。" },
          { label: "斜向", text: "一个保持，另一个移动。" },
          { label: "同向", text: "同向且声部间度数保持是平行，大小性质可变。" },
        ],
        takeaway: "需要旋律更独立时，试着保留一条线或让两条线反向移动。",
        anchor: "分清风格规则",
      },
      {
        title: "写得是否合适，要回到声部目的与风格",
        lead: "合唱式独立声部与流行平行和弦，各有组织目标。",
        points: [
          { label: "独立性", text: "传统合唱写作常避免连续平行五度、八度。" },
          { label: "融合", text: "其他风格可以刻意使用平行，形成整体色彩。" },
          { label: "可演奏", text: "每条线都要检查音域、跳进、呼吸与指法。" },
        ],
        takeaway: "先确定要独立还是要融合，再逐条唱声部、检查跳进与交叉。",
        anchor: "回听声音关系",
      },
    ],
  },
];

export const chapter: Chapter = {
  id: "mu-ch04",
  title: "第 04 章 和弦与声部",
  swatch: "#d5c7ea",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="都写着 C，为什么一弹就不一样？"
        sub="先辨认和弦材料，再看最低处，最后跟着每一条线走"
      />
      <path
        d="M120 172 H680 M120 207 H680 M120 242 H680"
        fill="none"
        stroke="#b8a3d6"
        strokeWidth={3}
      />
      {[120, 400, 680].map((x) => (
        <g key={x}>
          {[172, 207, 242].map((y, i) => (
            <ellipse
              key={y}
              cx={x}
              cy={y}
              rx={12}
              ry={8}
              fill={["#886eb0", "#5c93bf", "#6a9e67"][i]}
            />
          ))}
        </g>
      ))}
      <Card
        x={58}
        y={314}
        w={208}
        h={94}
        title="三个音怎样决定性质？"
        hue="lavender"
        onClick={select ? () => select("mu-04-chord") : undefined}
      />
      <Card
        x={296}
        y={314}
        w={208}
        h={94}
        title="最低的音总是根音吗？"
        hue="blue"
        onClick={select ? () => select("mu-04-voicing") : undefined}
      />
      <Card
        x={534}
        y={314}
        w={208}
        h={94}
        title="换和弦时每条线去哪？"
        hue="sage"
        onClick={select ? () => select("mu-04-leading") : undefined}
      />
      <Caption y={463}>纵着读是一组和弦，横着读是各自继续的声部</Caption>
    </>
  );
}

function Stack() {
  return (
    <>
      <Heading
        title="把 C、E、G 竖着排，结构身份就显出来"
        sub="每次隔一个字母叠起：C 到 E，再由 E 到 G"
      />
      <SlotTape
        x={86}
        y={119}
        cellH={48}
        cells={["C", "D", "E", "F", "G"].map((text, i) => ({
          text,
          w: 95,
          hue: i % 2 === 0 ? ("lavender" as const) : ("paper" as const),
        }))}
      />
      <path
        d="M133 184 V218 H217 V255 M323 184 V218 H217 M513 184 V218 H217"
        fill="none"
        stroke="#9c9489"
        strokeDasharray="4 4"
      />
      <DiagramZone
        x={86}
        y={270}
        w={270}
        h={151}
        title="原位三度叠置"
        hue="lavender"
      >
        {[
          ["G", 304],
          ["E", 348],
          ["C", 392],
        ].map(([s, y]) => (
          <g key={s}>
            <ellipse cx={147} cy={Number(y)} rx={12} ry={8} fill="#886eb0" />
            <text x={190} y={Number(y) + 5} fontSize={17}>
              {s}
            </text>
          </g>
        ))}
        <text x={274} y={309} textAnchor="middle" fontSize={13}>
          五音
        </text>
        <text x={274} y={353} textAnchor="middle" fontSize={13}>
          三音
        </text>
        <text x={274} y={397} textAnchor="middle" fontSize={13}>
          根音
        </text>
      </DiagramZone>
      <ArtifactWindow
        x={416}
        y={270}
        w={298}
        h={151}
        title="C 大三和弦"
        hue="paper"
      >
        <text x={565} y={336} textAnchor="middle" fontSize={18}>
          C → E：大三度
        </text>
        <text x={565} y={381} textAnchor="middle" fontSize={18}>
          E → G：小三度
        </text>
      </ArtifactWindow>
      <Caption y={470}>
        结构身份相对根音确定；后面即使重新排列，这三个身份仍然保留
      </Caption>
    </>
  );
}

function Quality() {
  return (
    <>
      <Heading
        title="两段三度的组合，生成四种基本性质"
        sub="这里都从 C 出发，直接比较哪些音被改变"
      />
      {[
        {
          x: 58,
          title: "C · 大三",
          notes: ["G", "E", "C"],
          parts: ["小三", "大三"],
          hue: "blue" as const,
        },
        {
          x: 236,
          title: "Cm · 小三",
          notes: ["G", "E♭", "C"],
          parts: ["大三", "小三"],
          hue: "sage" as const,
        },
        {
          x: 414,
          title: "Cdim · 减三",
          notes: ["G♭", "E♭", "C"],
          parts: ["小三", "小三"],
          hue: "peach" as const,
        },
        {
          x: 592,
          title: "Caug · 增三",
          notes: ["G♯", "E", "C"],
          parts: ["大三", "大三"],
          hue: "lavender" as const,
        },
      ].map((c) => (
        <DiagramZone
          key={c.title}
          x={c.x}
          y={129}
          w={150}
          h={272}
          title={c.title}
          hue={c.hue}
        >
          {c.notes.map((s, i) => (
            <g key={i}>
              <ellipse
                cx={c.x + 33}
                cy={196 + i * 75}
                rx={10}
                ry={7}
                fill="#231f1d"
              />
              <text x={c.x + 62} y={201 + i * 75} fontSize={17}>
                {s}
              </text>
            </g>
          ))}
          <text x={c.x + 111} y={235} textAnchor="middle" fontSize={12}>
            {c.parts[0]}
          </text>
          <text x={c.x + 111} y={310} textAnchor="middle" fontSize={12}>
            {c.parts[1]}
          </text>
          <path
            d={`M${c.x + 97} 202 v56 M${c.x + 97} 277 v56`}
            stroke="#9c9489"
            strokeWidth={1.5}
          />
        </DiagramZone>
      ))}
      <Caption y={446}>
        根音相同，不代表性质相同；改变三音或五音就会重写内部间距
      </Caption>
      <Caption y={474}>情绪还受速度、音区、节奏、力度与上下文影响</Caption>
    </>
  );
}

function Seventh() {
  return (
    <>
      <Heading
        title="Cmaj7 与 C7，差别集中在最上面这个音"
        sub="底部都保留 C–E–G，七音却相隔一个半音"
      />
      <DiagramZone
        x={58}
        y={115}
        w={318}
        h={294}
        title="Cmaj7 · 大三加大七"
        hue="blue"
      >
        {["B", "G", "E", "C"].map((s, i) => (
          <g key={s}>
            <ellipse
              cx={139}
              cy={173 + i * 62}
              rx={12}
              ry={8}
              fill={i === 0 ? "#5c93bf" : "#231f1d"}
            />
            <text x={185} y={179 + i * 62} fontSize={18}>
              {s}
            </text>
          </g>
        ))}
        <path d="M280 177 v181" stroke="#5c93bf" strokeWidth={2} />
        <text x={303} y={269} textAnchor="middle" fontSize={14}>
          11
        </text>
        <text x={284} y={389} textAnchor="middle" fontSize={12}>
          根到七：半音数
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={115}
        w={318}
        h={294}
        title="C7 · 大三加小七"
        hue="peach"
      >
        {["B♭", "G", "E", "C"].map((s, i) => (
          <g key={s}>
            <ellipse
              cx={505}
              cy={173 + i * 62}
              rx={12}
              ry={8}
              fill={i === 0 ? "#cf745c" : "#231f1d"}
            />
            <text x={551} y={179 + i * 62} fontSize={18}>
              {s}
            </text>
          </g>
        ))}
        <path d="M646 177 v181" stroke="#cf745c" strokeWidth={2} />
        <text x={669} y={269} textAnchor="middle" fontSize={14}>
          10
        </text>
        <text x={650} y={389} textAnchor="middle" fontSize={12}>
          根到七：半音数
        </text>
      </DiagramZone>
      <Caption y={467}>再如 Cm7：先把 E 改成 E♭，再保留小七音 B♭</Caption>
    </>
  );
}

function Inversion() {
  return (
    <>
      <Heading
        title="三张名单相同，最底下的人却换了"
        sub="C 大三和弦不变；转位只检查实际最低音"
      />
      {[
        {
          x: 58,
          title: "原位",
          notes: ["G4", "E4", "C4"],
          low: "根音 C",
          hue: "blue" as const,
        },
        {
          x: 296,
          title: "第一转位",
          notes: ["C5", "G4", "E4"],
          low: "三音 E",
          hue: "sage" as const,
        },
        {
          x: 534,
          title: "第二转位",
          notes: ["E5", "C5", "G4"],
          low: "五音 G",
          hue: "lavender" as const,
        },
      ].map((c) => (
        <DiagramZone
          key={c.title}
          x={c.x}
          y={122}
          w={208}
          h={279}
          title={c.title}
          hue={c.hue}
        >
          {c.notes.map((s, i) => (
            <g key={s}>
              <ellipse
                cx={c.x + 54}
                cy={190 + i * 69}
                rx={12}
                ry={8}
                fill={i === 2 ? "#cf745c" : "#231f1d"}
              />
              <text x={c.x + 89} y={196 + i * 69} fontSize={18}>
                {s}
              </text>
            </g>
          ))}
          <path
            d={`M${c.x + 32} 351 H${c.x + 173}`}
            stroke="#cf745c"
            strokeWidth={2}
          />
          <text x={c.x + 104} y={383} textAnchor="middle" fontSize={14}>
            最低：{c.low}
          </text>
        </DiagramZone>
      ))}
      <Caption y={447}>三种排法的根音都仍然是 C，最低音并非总是根音</Caption>
      <Caption y={474}>
        上下的音区可以继续变化，只要最低和弦音身份不变，转位就不变
      </Caption>
    </>
  );
}

function Slash() {
  return (
    <>
      <Heading
        title="把 C/E 分成上方和弦与底部指定音"
        sub="钢琴或吉他负责上方，贝斯可以单独接住最低音"
      />
      <text x={400} y={139} textAnchor="middle" fontSize={51} fontWeight={750}>
        C / E
      </text>
      <Arrow
        points={[
          [348, 163],
          [224, 213],
        ]}
      />
      <Arrow
        points={[
          [452, 163],
          [576, 213],
        ]}
      />
      <ArtifactWindow
        x={58}
        y={225}
        w={318}
        h={185}
        title="上方 · C 大三和弦"
        hue="lavender"
      >
        <SlotTape
          x={86}
          y={287}
          cellH={53}
          cells={[
            { text: "C", w: 86, hue: "lavender" },
            { text: "E", w: 86, hue: "lavender" },
            { text: "G", w: 86, hue: "lavender" },
          ]}
        />
        <text x={217} y={380} textAnchor="middle" fontSize={14}>
          排列可选，性质保留
        </text>
      </ArtifactWindow>
      <ArtifactWindow
        x={424}
        y={225}
        w={318}
        h={185}
        title="低音 · E"
        hue="sage"
      >
        <ellipse cx={528} cy={318} rx={21} ry={14} fill="#6a9e67" />
        <path d="M548 317 V271" stroke="#231f1d" strokeWidth={2.5} />
        <text x={613} y={328} textAnchor="middle" fontSize={28}>
          E
        </text>
        <text x={583} y={380} textAnchor="middle" fontSize={14}>
          必须处在整体最低位置
        </text>
      </ArtifactWindow>
      <Caption y={470}>
        先读斜线前的性质，再安排斜线后的低音；别把 E 当成新的根音
      </Caption>
    </>
  );
}

function Spacing() {
  return (
    <>
      <Heading
        title="换八度、拉开间距，纵向颜色随之改变"
        sub="两边都是根音 C 在最低处的 C 大三和弦"
      />
      <DiagramZone x={58} y={116} w={318} h={289} title="较密的配置" hue="blue">
        <path
          d="M93 347 H341 M93 309 H341 M93 271 H341"
          stroke="#ded6c8"
          strokeWidth={1.5}
        />
        {["G3", "E3", "C3"].map((s, i) => (
          <g key={s}>
            <ellipse cx={153} cy={271 + i * 38} rx={12} ry={8} fill="#5c93bf" />
            <text x={195} y={277 + i * 38} fontSize={17}>
              {s}
            </text>
          </g>
        ))}
        <text x={217} y={180} textAnchor="middle" fontSize={14}>
          三个音挤在较低的音区
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={116}
        w={318}
        h={289}
        title="拉开的配置"
        hue="sage"
      >
        <path
          d="M459 347 H707 M459 252 H707 M459 176 H707"
          stroke="#ded6c8"
          strokeWidth={1.5}
        />
        {["E5", "G3", "C3"].map((s, i) => (
          <g key={s}>
            <ellipse
              cx={519}
              cy={[176, 252, 347][i]}
              rx={12}
              ry={8}
              fill="#6a9e67"
            />
            <text x={561} y={[182, 258, 353][i]} fontSize={17}>
              {s}
            </text>
          </g>
        ))}
        <text x={639} y={301} textAnchor="middle" fontSize={13}>
          E 移高
        </text>
        <text x={639} y={326} textAnchor="middle" fontSize={13}>
          两个八度
        </text>
      </DiagramZone>
      <Caption y={447}>低音仍为 C，根音与性质也没变；变的是音区与间距</Caption>
      <Caption y={474}>实际配器还要听乐器音色、音量与旋律所在的位置</Caption>
    </>
  );
}

function Connect() {
  return (
    <>
      <Heading
        title="C 到 Am：把共同音留住，只移动需要动的线"
        sub="上方三声部用 C4–E4–G4 接 C4–E4–A4；低音另走 C3–A2"
      />
      <text x={182} y={122} textAnchor="middle" fontSize={23}>
        C
      </text>
      <text x={618} y={122} textAnchor="middle" fontSize={23}>
        Am
      </text>
      <path d="M182 212 L618 172" stroke="#886eb0" strokeWidth={4} />
      <path d="M182 276 H618" stroke="#5c93bf" strokeWidth={4} />
      <path d="M182 332 H618" stroke="#6a9e67" strokeWidth={4} />
      <path d="M182 394 L618 423" stroke="#cf745c" strokeWidth={4} />
      {[
        { a: "G4", b: "A4", ya: 212, yb: 172, color: "#886eb0" },
        { a: "E4", b: "E4", ya: 276, yb: 276, color: "#5c93bf" },
        { a: "C4", b: "C4", ya: 332, yb: 332, color: "#6a9e67" },
        { a: "C3", b: "A2", ya: 394, yb: 423, color: "#cf745c" },
      ].map((v) => (
        <g key={v.a}>
          <circle cx={182} cy={v.ya} r={10} fill={v.color} />
          <circle cx={618} cy={v.yb} r={10} fill={v.color} />
          <text x={137} y={v.ya + 5} textAnchor="middle" fontSize={16}>
            {v.a}
          </text>
          <text x={663} y={v.yb + 5} textAnchor="middle" fontSize={16}>
            {v.b}
          </text>
        </g>
      ))}
      <text x={400} y={255} textAnchor="middle" fontSize={13}>
        E 留住
      </text>
      <text x={400} y={361} textAnchor="middle" fontSize={13}>
        C 留住
      </text>
      <Caption y={473}>纵向和弦换了，上方两个音却不用重新找位置</Caption>
    </>
  );
}

function Motion() {
  return (
    <>
      <Heading
        title="两条线怎样相处，看方向也看间距"
        sub="每个小图的横向都是先后时刻，纵向是音高"
      />
      {[
        {
          x: 58,
          title: "反向",
          a: [198, 249],
          b: [335, 284],
          label: "一个下降，一个上升",
          hue: "blue" as const,
        },
        {
          x: 296,
          title: "斜向",
          a: [198, 198],
          b: [335, 284],
          label: "一条停留，一条移动",
          hue: "sage" as const,
        },
        {
          x: 534,
          title: "平行",
          a: [249, 198],
          b: [335, 284],
          label: "同方向，度数保持",
          hue: "lavender" as const,
        },
      ].map((v) => (
        <DiagramZone
          key={v.title}
          x={v.x}
          y={126}
          w={208}
          h={278}
          title={v.title}
          hue={v.hue}
        >
          <path
            d={`M${v.x + 43} ${v.a[0]} L${v.x + 165} ${v.a[1]}`}
            stroke="#5c93bf"
            strokeWidth={4}
          />
          <path
            d={`M${v.x + 43} ${v.b[0]} L${v.x + 165} ${v.b[1]}`}
            stroke="#cf745c"
            strokeWidth={4}
          />
          {[0, 1].map((i) => (
            <g key={i}>
              <circle
                cx={v.x + 43 + i * 122}
                cy={v.a[i]}
                r={9}
                fill="#5c93bf"
              />
              <circle
                cx={v.x + 43 + i * 122}
                cy={v.b[i]}
                r={9}
                fill="#cf745c"
              />
            </g>
          ))}
          <text x={v.x + 104} y={378} textAnchor="middle" fontSize={13}>
            {v.label}
          </text>
        </DiagramZone>
      ))}
      <Caption y={445}>
        C–E → D–F 仍是平行三度：大三度变小三度，度数保持
      </Caption>
      <Caption y={474}>先选声部之间的关系，再决定每个声部具体走多远</Caption>
    </>
  );
}

function Style() {
  return (
    <>
      <Heading
        title="先问要独立的线条，还是一起移动的色块"
        sub="两种目的会给同一种平行关系不同的评价"
      />
      <DiagramZone
        x={58}
        y={116}
        w={318}
        h={272}
        title="传统合唱式写作 · 追求独立"
        hue="sage"
      >
        <path
          d="M95 198 L175 222 L255 185 L337 210"
          stroke="#5c93bf"
          strokeWidth={3}
          fill="none"
        />
        <path
          d="M95 300 L175 270 L255 290 L337 259"
          stroke="#cf745c"
          strokeWidth={3}
          fill="none"
        />
        <text x={217} y={341} textAnchor="middle" fontSize={14}>
          各唱各的，也能合在一起
        </text>
        <text x={217} y={371} textAnchor="middle" fontSize={12}>
          检查连续平行五度与八度
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={116}
        w={318}
        h={272}
        title="平行和弦 · 追求整体色彩"
        hue="lavender"
      >
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path
              d={`M463 ${220 + i * 35} L543 ${185 + i * 35} L623 ${205 + i * 35} L703 ${170 + i * 35}`}
              stroke={["#886eb0", "#5c93bf", "#6a9e67"][i]}
              strokeWidth={4}
              fill="none"
            />
          </g>
        ))}
        <text x={583} y={341} textAnchor="middle" fontSize={14}>
          让同一个形状整体移动
        </text>
        <text x={583} y={371} textAnchor="middle" fontSize={12}>
          融合的音色可以就是目标
        </text>
      </DiagramZone>
      <Caption y={435}>
        写完后逐条唱：是否超出音域、跳得难唱、与其他声部交叉？
      </Caption>
      <Caption y={473}>
        把规则放回具体风格，才能知道修改是在解决什么问题
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-04-guide": [
    {
      label: "和弦材料低音配置声部连接三个问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-04-chord": [
    { label: "C大三和弦的三度叠置与根三五音身份", render: () => <Stack /> },
    { label: "C大三小三减三增三的三度组合", render: () => <Quality /> },
    { label: "Cmaj7与C7的七音半音差别", render: () => <Seventh /> },
  ],
  "mu-04-voicing": [
    { label: "C和弦根三五音作为低音的三种转位", render: () => <Inversion /> },
    { label: "CE斜线和弦的上方结构与指定低音", render: () => <Slash /> },
    { label: "C和弦密集与开放音区配置", render: () => <Spacing /> },
  ],
  "mu-04-leading": [
    { label: "C到Am上方保留CE共同音低音单独移动", render: () => <Connect /> },
    { label: "双声部反向斜向平行运动对照", render: () => <Motion /> },
    { label: "合唱独立性与平行和弦融合目的对照", render: () => <Style /> },
  ],
};
