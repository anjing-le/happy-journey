import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  DiagramZone,
  ArtifactWindow,
  StepBadge,
  SlotTape,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

// These are physical cross-sections, not diagram containers.
function Potato({ x, y, hot = 0, wide = false }: { x: number; y: number; hot?: number; wide?: boolean }) {
  const rx = wide ? 142 : 88;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={65} fill="#e9c587" stroke="#453326" strokeWidth={2.5} />
      <ellipse cx={x} cy={y} rx={rx - 8} ry={57} fill={hot ? "#efb278" : "#f8e9b7"} />
      {hot > 0 && <ellipse cx={x} cy={y} rx={rx - 26} ry={40} fill={hot === 1 ? "#f8e9b7" : "#f4d598"} />}
      {hot === 1 && <ellipse cx={x} cy={y} rx={rx - 48} ry={23} fill="#e4edf2" />}
      {[
        [-43, -20],
        [16, 24],
        [50, -18],
        [-28, 29],
      ].map(([dx, dy], i) => (
        <circle key={i} cx={x + dx} cy={y + dy} r={3} fill="#b48c52" />
      ))}
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="外面焦了，里面怎么还硬着？" sub="先跟着一块土豆，看热往哪里走、水又从哪里离开" />
      <Potato x={400} y={186} hot={1} wide />
      <Caption y={285}>锅底已很烫，中心仍在追赶</Caption>
      <Card x={54} y={332} w={212} h={68} title="热从哪条路进来？" hue="peach" onClick={() => select?.("fd-heat")} />
      <Card
        x={294}
        y={332}
        w={212}
        h={68}
        title="锅里为何变成水汪汪？"
        hue="blue"
        onClick={() => select?.("fd-water")}
      />
      <Card
        x={534}
        y={332}
        w={212}
        h={68}
        title="焦香和熟透怎么兼顾？"
        hue="yellow"
        onClick={() => select?.("fd-brown")}
      />
      <Caption y={457}>把火力、厚薄、表面干湿当成三个能调的条件</Caption>
    </>
  );
}
function Contact() {
  return (
    <>
      <Heading title="先碰到锅底的那一面先热起来" sub="热从较热处传向较冷处，食物内部也要逐层传递" />
      <DiagramZone x={56} y={113} w={688} h={284} title="平底锅 · 接触切面" hue="paper">
        <Potato x={309} y={234} hot={1} wide />
        <SlotTape x={101} y={311} cellH={39} cells={[{ text: "热锅底", w: 416, hue: "peach" }]} />
        <Arrow
          points={[
            [245, 309],
            [245, 279],
          ]}
        />
        <Arrow
          points={[
            [308, 309],
            [308, 279],
          ]}
        />
        <Arrow
          points={[
            [371, 309],
            [371, 279],
          ]}
        />
        <Caption x={622} y={208}>
          表层先升温
        </Caption>
        <Caption x={622} y={245}>
          中心后升温
        </Caption>
        <Arrow
          points={[
            [540, 256],
            [450, 256],
          ]}
        />
      </DiagramZone>
      <Caption y={449}>接触传热叫传导：锅 → 表面 → 内部</Caption>
    </>
  );
}
function MovingWater() {
  return (
    <>
      <Heading title="换成水煮，流动的水包围每一面" sub="水的整体运动搬运热，热再从土豆表面向内部传导" />
      <DiagramZone x={72} y={122} w={470} h={300} title="煮锅纵剖面" hue="blue">
        <path d="M95 204 Q180 190 260 204 T520 204 L520 399 L95 399Z" fill="#bad6ec" opacity={0.6} />
        <Potato x={310} y={276} hot={1} />
        <Arrow
          points={[
            [145, 355],
            [145, 244],
            [186, 244],
          ]}
        />
        <Arrow
          points={[
            [468, 238],
            [468, 354],
            [428, 354],
          ]}
        />
        <circle cx={190} cy={367} r={8} fill="#e7f1f9" stroke="#7896a8" />
        <circle cx={435} cy={380} r={6} fill="#e7f1f9" stroke="#7896a8" />
      </DiagramZone>
      <StepBadge x={604} y={194} num={1} />
      <Caption x={650} y={232}>
        水流带热
      </Caption>
      <StepBadge x={604} y={295} num={2} />
      <Caption x={650} y={333}>
        内部传导
      </Caption>
      <Caption y={460}>搅动改变周围流动，切小则缩短通往中心的路</Caption>
    </>
  );
}
function Oven() {
  return (
    <>
      <Heading title="烤箱里，同时有几条送热路线" sub="热空气、发热部件与烤盘共同作用，旋钮显示的不是食物中心温度" />
      <ArtifactWindow x={64} y={106} w={672} h={314} title="烤箱内部剖面" hue="peach">
        <SlotTape x={164} y={158} cellH={32} cells={[{ text: "发热部件与热壁面", w: 472, hue: "peach" }]} />
        <Potato x={400} y={291} hot={1} wide />
        <Arrow
          points={[
            [289, 195],
            [310, 229],
          ]}
        />
        <Arrow
          points={[
            [510, 195],
            [490, 229],
          ]}
        />
        <Arrow
          points={[
            [139, 309],
            [139, 230],
            [218, 230],
          ]}
        />
        <Caption x={167} y={349}>
          热空气流动
        </Caption>
        <SlotTape x={229} y={364} cellH={28} cells={[{ text: "烤盘接触底面", w: 342, hue: "yellow" }]} />
        <Caption x={400} y={211}>
          辐射
        </Caption>
      </ArtifactWindow>
      <Caption y={461}>换热方式会变；表面先响应、中心慢追赶的矛盾仍在</Caption>
    </>
  );
}
function WetSurface() {
  return (
    <>
      <Heading title="一层水膜，先把热用在蒸发上" sub="同样一块食材，湿表面和擦干表面进入锅后走上不同路线" />
      <DiagramZone x={54} y={128} w={320} h={283} title="刚洗完就下锅" hue="blue">
        <Potato x={214} y={269} />
        <path d="M127 288 Q212 312 300 288" fill="none" stroke="#79a9c9" strokeWidth={9} />
        <Arrow
          points={[
            [169, 195],
            [169, 155],
          ]}
        />
        <Arrow
          points={[
            [248, 194],
            [248, 155],
          ]}
        />
        <Caption x={214} y={369}>
          持续冒汽，表面仍湿
        </Caption>
      </DiagramZone>
      <DiagramZone x={426} y={128} w={320} h={283} title="厨房纸吸走水膜" hue="yellow">
        <Potato x={586} y={269} hot={2} />
        <path d="M503 289 Q586 321 669 289" fill="none" stroke="#946033" strokeWidth={6} />
        <Caption x={586} y={369}>
          水膜少，较快形成干表层
        </Caption>
      </DiagramZone>
      <Caption y={458}>想要煎香，先处理表面水；想要软嫩，可利用水保持湿润</Caption>
    </>
  );
}
function CrowdedPan() {
  return (
    <>
      <Heading title="多塞一盘菜，锅就变成小蒸锅" sub="食材降温、不断出水、彼此遮挡，都会让表面迟迟干不了" />
      <DiagramZone x={66} y={116} w={668} h={303} title="同一口锅 · 一次装得太满" hue="blue">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <ellipse
              cx={158 + i * 116}
              cy={257 + (i % 2) * 27}
              rx={63}
              ry={40}
              fill="#c2ddc0"
              stroke="#42533c"
              strokeWidth={2}
            />
            <path
              d={`M${135 + i * 116} 224 Q${143 + i * 116} 197 ${134 + i * 116} 176`}
              fill="none"
              stroke="#7896a8"
              strokeWidth={3}
            />
          </g>
        ))}
        <path d="M100 327 Q225 305 360 326 T700 326" fill="none" stroke="#79a9c9" strokeWidth={13} />
        <Caption y={378}>流出的水积在锅底，蒸汽挤在食材间</Caption>
      </DiagramZone>
      <Caption y={458}>一锅太满时，先减少每批数量，比继续拧大火更可控</Caption>
    </>
  );
}
function BatchPan() {
  return (
    <>
      <Heading title="分成两批，给水汽留出离开的路" sub="减少单次装锅量，让热接触和蒸发重新跟上" />
      <DiagramZone x={54} y={130} w={422} h={280} title="正在煎 · 彼此留隙" hue="yellow">
        <Potato x={176} y={262} hot={2} />
        <Potato x={366} y={262} hot={2} />
        <Arrow
          points={[
            [271, 247],
            [271, 176],
          ]}
        />
        <Caption x={265} y={370}>
          裸露锅面与空隙增加
        </Caption>
      </DiagramZone>
      <DiagramZone x={524} y={179} w={220} h={231} title="下一批先等待" hue="sage">
        <ellipse cx={634} cy={278} rx={71} ry={38} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
        <Caption x={634} y={367}>
          先处理表面水
        </Caption>
      </DiagramZone>
      <Caption y={458}>若目标本来就是焖软，留水、加盖反而能帮助形成湿热环境</Caption>
    </>
  );
}
function Crust() {
  return (
    <>
      <Heading title="褐色外壳，是表面发生了新反应" sub="还原糖与氨基化合物参与美拉德反应，生成褐色与多样香气" />
      <DiagramZone x={60} y={115} w={680} h={302} title="一片吐司的放大切面" hue="yellow">
        <path
          d="M134 240 Q130 181 195 191 H491 Q557 181 553 240 V350 H134Z"
          fill="#f5df98"
          stroke="#6d472b"
          strokeWidth={3}
        />
        <path d="M134 240 Q130 181 195 191 H491 Q557 181 553 240" fill="none" stroke="#9d6035" strokeWidth={17} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx={178 + i * 64} cy={278 + (i % 2) * 20} rx={17} ry={12} fill="#fff2ce" />
        ))}
        <Caption x={638} y={226}>
          表面更干
        </Caption>
        <Caption x={638} y={272}>
          颜色加深
        </Caption>
        <Caption x={638} y={318}>
          香气改变
        </Caption>
      </DiagramZone>
      <Caption y={457}>焦糖化主要涉及糖本身的转化；两种褐变不要混成一个名词</Caption>
    </>
  );
}
function ThickCenter() {
  return (
    <>
      <Heading title="颜色好看，中心也可能还没追上" sub="表面反应快，厚块内部传热慢；继续猛火只会扩大两边差距" />
      <Potato x={248} y={251} hot={1} wide />
      <path d="M107 270 Q248 332 389 270" fill="none" stroke="#7d482b" strokeWidth={11} />
      <Caption x={248} y={359}>
        外壳已深，中心仍硬
      </Caption>
      <Arrow
        points={[
          [399, 251],
          [451, 251],
        ]}
      />
      <DiagramZone x={464} y={143} w={274} h={254} title="把两个目标拆开" hue="sage">
        <StepBadge x={498} y={209} num={1} />
        <Caption x={610} y={214}>
          先控制表面褐变
        </Caption>
        <StepBadge x={498} y={283} num={2} />
        <Caption x={610} y={288}>
          再用较温和热熟透
        </Caption>
        <Caption x={602} y={359}>
          或先把食材切薄
        </Caption>
      </DiagramZone>
      <Caption y={459}>中心熟度靠中心检查；外壳颜色不能替代食品温度计</Caption>
    </>
  );
}
function MatchHeat() {
  return (
    <>
      <Heading title="换厚薄和干湿，就能改写热的路线" sub="煎香、煮软、烤透不是互斥口号，而是不同阶段的目标" />
      <DiagramZone x={53} y={125} w={326} h={286} title="薄片：短路程 + 干表面" hue="yellow">
        <ellipse cx={216} cy={245} rx={118} ry={23} fill="#efb278" stroke="#8e5736" strokeWidth={3} />
        <Arrow
          points={[
            [216, 315],
            [216, 272],
          ]}
        />
        <Caption x={216} y={370}>
          热量较快到达中心
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={125} w={326} h={286} title="厚块：湿热熟化后再收干" hue="blue">
        <Potato x={586} y={254} hot={2} />
        <Arrow
          points={[
            [525, 327],
            [525, 310],
          ]}
        />
        <Arrow
          points={[
            [647, 327],
            [647, 310],
          ]}
        />
        <Caption x={586} y={370}>
          先完成内部，再照顾外层
        </Caption>
      </DiagramZone>
      <SlotTape
        x={107}
        y={438}
        cellH={31}
        cells={[
          { text: "看厚薄", w: 195, hue: "yellow" },
          { text: "看表面水", w: 195, hue: "blue" },
          { text: "按目标调热", w: 195, hue: "sage" },
        ]}
      />
    </>
  );
}

export const lessons: Lesson[] = [
  {
    id: "fd-ch01-guide",
    title: "本章导读",
    scene: "fd-ch01-guide",
    isOverview: true,
    steps: [
      {
        title: "为什么照着火候做，结果还是差很多？",
        lead: "火力只给出热源，厚薄与水分决定结果。",
        anchor: "追踪锅底热",
        points: [
          { label: "路径", text: "先看热如何从锅、水或空气到达食物" },
          { label: "去向", text: "再看水分蒸发如何改变表面状态" },
          { label: "目标", text: "把表面焦香与内部熟化分别控制" },
        ],
        takeaway: "下锅前先说清：这一步想让表面变干，还是让内部变软。",
      },
    ],
  },
  {
    id: "fd-heat",
    title: "1.1 热怎样到达中心",
    scene: "fd-heat",
    steps: [
      {
        title: "火开得大，中心也不会立刻热",
        lead: "传热需要时间，表面与中心并不同步。",
        anchor: "换成水包围",
        points: [
          { label: "接触", text: "锅与食物相接的区域先获得热" },
          { label: "厚度", text: "通往中心的路越长，温差越难追平" },
        ],
        takeaway: "厚块外层过火时，先降低表面加热强度或改变厚度。",
      },
      {
        title: "流动让受热面从底面扩展到四周",
        lead: "对流搬运周围的热，内部仍靠传导。",
        anchor: "再进烤箱看",
        points: [
          { label: "周围", text: "水或空气的整体运动把热带到表面" },
          { label: "内部", text: "食材内部不会因为锅水翻滚就瞬间熟透" },
        ],
        takeaway: "煮大块食材时检查中心，别把水开当作已经煮熟。",
      },
      {
        title: "一种做法常有多种传热同时发生",
        lead: "烤箱旋钮与食物温度是两回事。",
        anchor: "看看表面水",
        points: [
          { label: "热空气", text: "循环影响食材周围的受热" },
          { label: "辐射", text: "热壁面和发热部件向食物传能" },
          { label: "烤盘", text: "底面接触也改变上色速度" },
        ],
        takeaway: "底部先焦时检查烤盘、层位与接触，而非只改总时长。",
      },
    ],
  },
  {
    id: "fd-water",
    title: "1.2 水分改变锅中现场",
    scene: "fd-water",
    steps: [
      {
        title: "蒸发会带走一部分热",
        lead: "湿表面要先失水，才更容易升温上色。",
        anchor: "装满一口锅",
        points: [
          { label: "水膜", text: "持续蒸发让表面升温受到牵制" },
          { label: "目标", text: "煎香需要干表层，焖软需要湿环境" },
        ],
        takeaway: "煎制前吸干表面水，入锅后观察积水和蒸汽。",
      },
      {
        title: "装锅量改变的不只是份量",
        lead: "一锅太满，会同时拖慢升温和排水。",
        anchor: "分批留空隙",
        points: [
          { label: "降温", text: "大量冷食材进入后，锅要重新供热" },
          { label: "积水", text: "食材出水与蒸发速度失去平衡" },
        ],
        takeaway: "出现明显积水又想炒香时，减少每批食材量。",
      },
      {
        title: "让蒸汽离开，锅才回到煎的状态",
        lead: "分批与留隙，能改变水汽排出的条件。",
        anchor: "看褐色外壳",
        points: [
          { label: "空隙", text: "暴露面积增加，有利于蒸发" },
          { label: "供热", text: "较少食材使锅更容易维持受热" },
        ],
        takeaway: "同一锅菜想复现，除了火力也记录单批装锅量。",
      },
    ],
  },
  {
    id: "fd-brown",
    title: "1.3 焦香与熟透分开管",
    scene: "fd-brown",
    steps: [
      {
        title: "褐变会创造香气，也会继续走向焦苦",
        lead: "上色取决于原料、干湿、温度和时间。",
        anchor: "切开看中心",
        points: [
          { label: "美拉德", text: "还原糖和氨基化合物参与反应" },
          { label: "焦糖化", text: "糖的受热转化有另一条路线" },
        ],
        takeaway: "观察颜色和气味的变化趋势，及时离火而非等到冒浓烟。",
      },
      {
        title: "外壳熟得快，中心熟得慢",
        lead: "更大的火可能只让外层更早焦。",
        anchor: "改厚薄干湿",
        points: [
          { label: "温差", text: "厚块表面和内部的状态可以差很远" },
          { label: "检查", text: "食品安全按食材要求检查中心温度与时间" },
        ],
        takeaway: "判断安全用食品温度计，判断焦香看表面，两项分别检查。",
      },
      {
        title: "先选目标，再组织加热顺序",
        lead: "厚薄与干湿，是比死背火候更稳的旋钮。",
        anchor: "拆开食物结构",
        points: [
          { label: "薄片", text: "内部路程短，适合快速处理表面" },
          { label: "厚块", text: "可组合温和熟化与表面收干两个阶段" },
        ],
        takeaway: "同道菜失败时一次只改一个条件：厚度、表面水或装锅量。",
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "fd-ch01",
  title: "01 热与水分",
  swatch: "#eaa390",
  lessons,
};
export const pages: IllustrationPages = {
  "fd-ch01-guide": [{ label: "土豆外焦内硬的三条问题入口", canvas: "2d", render: (_p, s) => <Guide select={s} /> }],
  "fd-heat": [
    { label: "锅底接触传热与土豆中心滞后", render: () => <Contact /> },
    { label: "水流对流与食物内部传导的分工", render: () => <MovingWater /> },
    { label: "烤箱空气辐射烤盘三条热路", render: () => <Oven /> },
  ],
  "fd-water": [
    { label: "表面水膜与干表层的煎制对照", render: () => <WetSurface /> },
    { label: "过量装锅造成降温出水与水汽聚集", render: () => <CrowdedPan /> },
    { label: "分批留隙恢复蒸发条件", render: () => <BatchPan /> },
  ],
  "fd-brown": [
    { label: "吐司表皮褐变与内部气孔切面", render: () => <Crust /> },
    { label: "厚块外焦内硬与拆分热目标", render: () => <ThickCenter /> },
    { label: "薄片干煎与厚块湿热熟化的选择", render: () => <MatchHeat /> },
  ],
};
