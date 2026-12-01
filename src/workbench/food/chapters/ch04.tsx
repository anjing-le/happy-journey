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

function Bowl({ x, y, r = 86, dots = 8 }: { x: number; y: number; r?: number; dots?: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.43} fill="#e8c784" stroke="#69503c" strokeWidth={2.5} />
      <path
        d={`M${x - r} ${y} Q${x - r * 0.8} ${y + r * 0.8} ${x} ${y + r * 0.8} Q${x + r * 0.8} ${y + r * 0.8} ${x + r} ${y}`}
        fill="#fff8eb"
        stroke="#69503c"
        strokeWidth={2.5}
      />
      <ellipse cx={x} cy={y} rx={r - 6} ry={r * 0.36} fill="#e8c784" />
      {Array.from({ length: dots }, (_, i) => (
        <circle
          key={i}
          cx={x - r * 0.65 + (i % 5) * r * 0.31}
          cy={y - 12 + Math.floor(i / 5) * 14}
          r={3}
          fill="#69503c"
        />
      ))}
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="汤不够好喝，真的只是盐放少了吗？" sub="先分清舌头尝到的味、鼻子闻到的香，以及入口的温度与质地" />
      <Bowl x={400} y={184} r={123} />
      <path
        d="M360 129 Q343 108 366 87 M403 129 Q386 109 409 89 M448 133 Q433 108 452 91"
        fill="none"
        stroke="#a99a83"
        strokeWidth={3}
      />
      <Card
        x={54}
        y={342}
        w={212}
        h={66}
        title="鼻子也在参与吃饭？"
        hue="lavender"
        onClick={() => select?.("fd-flavor")}
      />
      <Card
        x={294}
        y={342}
        w={212}
        h={66}
        title="越收汁怎么越咸？"
        hue="blue"
        onClick={() => select?.("fd-concentration")}
      />
      <Card x={534} y={342} w={212} h={66} title="加什么才调得准？" hue="sage" onClick={() => select?.("fd-season")} />
      <Caption y={460}>先辨认缺的是哪种感觉，再选一个小动作修正</Caption>
    </>
  );
}
function Taste() {
  return (
    <>
      <Heading title="舌头识别基本味，不替鼻子辨认所有香气" sub="甜、酸、咸、苦、鲜能在舌头多处被感知，不是五块分区" />
      <DiagramZone x={62} y={115} w={385} h={298} title="舌面 · 多类感受分布" hue="peach">
        <path
          d="M207 160 C133 174 147 267 162 330 Q210 407 291 330 C312 267 328 173 253 160Z"
          fill="#f5c7ba"
          stroke="#a35a43"
          strokeWidth={2.5}
        />
        {Array.from({ length: 25 }, (_, i) => (
          <circle
            key={i}
            cx={177 + (i % 5) * 27}
            cy={203 + Math.floor(i / 5) * 30}
            r={4}
            fill={["#c99e32", "#6a9e67", "#5c93bf", "#886eb0", "#cf745c"][(i + Math.floor(i / 5) * 2) % 5]}
          />
        ))}
      </DiagramZone>
      {["甜", "酸", "咸", "苦", "鲜"].map((name, i) => (
        <g key={name}>
          <circle cx={525} cy={156 + i * 54} r={7} fill={["#c99e32", "#6a9e67", "#5c93bf", "#886eb0", "#cf745c"][i]} />
          <text x={553} y={161 + i * 54} fontSize={15} fill="#453326">
            {name}：多处可感知
          </text>
        </g>
      ))}
      <Caption y={458}>不要按“舌尖甜、舌根苦”的地图来安排调味</Caption>
    </>
  );
}
function Nose() {
  return (
    <>
      <Heading title="咀嚼释放的香气，会从口腔向上到鼻腔" sub="入口后闻到的香，与舌头的味觉一起组成食物的风味" />
      <DiagramZone x={60} y={115} w={680} h={300} title="头部通道 · 侧面简化剖面" hue="paper">
        <path
          d="M464 155 Q563 142 577 198 L616 238 L575 250 L585 283 L551 312 L548 378 M463 155 Q389 183 407 278 Q424 329 471 349 L466 378"
          fill="#fdede8"
          stroke="#69503c"
          strokeWidth={3}
        />
        <path
          d="M481 224 H565 V249 H506 V304 H456"
          fill="none"
          stroke="#d5c7ea"
          strokeWidth={19}
          strokeLinejoin="round"
        />
        <Arrow
          points={[
            [457, 304],
            [493, 304],
            [493, 236],
            [550, 236],
          ]}
        />
        <Caption x={247} y={211}>
          鼻腔感知挥发性分子
        </Caption>
        <Caption x={244} y={322}>
          口腔：咀嚼释放香气
        </Caption>
        <Arrow
          points={[
            [362, 314],
            [443, 314],
          ]}
        />
        <circle cx={534} cy={226} r={4} fill="#886eb0" />
        <circle cx={519} cy={241} r={4} fill="#886eb0" />
      </DiagramZone>
      <Caption y={460}>鼻子堵住时，基本味还在，辨认食物香气却会变困难</Caption>
    </>
  );
}
function Chili() {
  return (
    <>
      <Heading title="辣不是第六种基本味，脆也不是一种味" sub="化学刺激、温度和触感，与味觉、嗅觉共同参与一口体验" />
      <ArtifactWindow x={55} y={123} w={210} h={288} title="辣椒 · 化学刺激" hue="peach">
        <path
          d="M110 214 Q213 213 216 259 Q195 315 100 334 Q148 288 110 214Z"
          fill="#eaa390"
          stroke="#a35a43"
          strokeWidth={2.5}
        />
        <path d="M157 215 Q148 185 185 185" fill="none" stroke="#6a9e67" strokeWidth={7} />
        <Caption x={160} y={379}>
          灼热与刺激感
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={295} y={123} w={210} h={288} title="温汤 · 温度" hue="yellow">
        <Bowl x={400} y={259} r={70} />
        <Caption x={400} y={379}>
          热、温、凉的区别
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={535} y={123} w={210} h={288} title="脆片 · 触感" hue="sage">
        <path d="M576 207 L691 226 L706 294 L586 315Z" fill="#f5df98" stroke="#9b783b" strokeWidth={2.5} />
        <path d="M651 222 L636 251 L658 274 L642 305" fill="none" stroke="#9b783b" strokeWidth={2} />
        <Caption x={640} y={379}>
          咬断时的阻力
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>一口发腻或没精神时，先判断缺香、缺酸、太厚重还是温度不合适</Caption>
    </>
  );
}
function SaltWater() {
  return (
    <>
      <Heading
        title="同样一勺盐，放进不同水量里，感觉就变了"
        sub="先分清加入的总量与分布的体积；尝到的浓度不是盐勺数量"
      />
      <DiagramZone x={56} y={123} w={321} h={287} title="少量汤" hue="yellow">
        <Bowl x={216} y={246} r={86} dots={10} />
        <Caption x={216} y={379}>
          盐较集中
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={123} w={321} h={287} title="更多汤" hue="blue">
        <Bowl x={584} y={238} r={129} dots={10} />
        <Caption x={584} y={379}>
          同样盐量，分布更开
        </Caption>
      </DiagramZone>
      <Caption y={459}>深色小点代表盐量；碗的大小代表不同汤量</Caption>
    </>
  );
}
function Reduction() {
  return (
    <>
      <Heading title="收汁带走水，盐却大多还留在锅里" sub="汤变少时，已有盐分更集中；不能边收汁边照旧追加调料" />
      <DiagramZone x={66} y={118} w={668} h={295} title="同一锅汤 · 收汁前后" hue="blue">
        <Bowl x={238} y={241} r={124} dots={10} />
        <Arrow
          points={[
            [375, 268],
            [436, 268],
          ]}
        />
        <Bowl x={567} y={267} r={78} dots={10} />
        <Arrow
          points={[
            [517, 201],
            [517, 163],
          ]}
        />
        <Arrow
          points={[
            [584, 201],
            [584, 163],
          ]}
        />
        <Caption x={239} y={383}>
          水多，盐较分散
        </Caption>
        <Caption x={568} y={383}>
          水少，盐更集中
        </Caption>
      </DiagramZone>
      <Caption y={460}>准备大幅收汁时，前段轻调味，接近目标稠度再校准</Caption>
    </>
  );
}
function Dilution() {
  return (
    <>
      <Heading title="太咸时，补糖不会把盐从锅里拿走" sub="味道可以互相影响，但修正浓度仍要改变盐量与无盐基底的关系" />
      <ArtifactWindow x={61} y={126} w={300} h={283} title="只加糖" hue="peach">
        <Bowl x={211} y={247} r={86} dots={10} />
        <Caption x={211} y={376}>
          盐还在，又多了甜
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={431} y={126} w={308} h={283} title="分出一部分，补无盐基底" hue="sage">
        <Bowl x={585} y={238} r={120} dots={5} />
        <Caption x={585} y={376}>
          降低整体盐的浓度
        </Caption>
      </ArtifactWindow>
      <Caption y={459}>加水会同时稀释香味和稠度；补无盐原汤或食材更容易保住结构</Caption>
    </>
  );
}
function Diagnose() {
  return (
    <>
      <Heading title="先给问题取个具体名字，别只说不好吃" sub="同一碗汤，咸淡、香气、酸度与稠薄需要不同检查" />
      <Bowl x={400} y={255} r={106} />
      <DiagramZone x={58} y={122} w={216} h={111} title="舌头" hue="yellow">
        <Caption x={166} y={166}>
          咸淡是否合适？
        </Caption>
        <Caption x={166} y={203}>
          酸甜是否抢味？
        </Caption>
      </DiagramZone>
      <DiagramZone x={526} y={122} w={216} h={111} title="鼻子" hue="lavender">
        <Caption x={634} y={166}>
          有没有清晰香气？
        </Caption>
        <Caption x={634} y={203}>
          是否出现焦苦气味？
        </Caption>
      </DiagramZone>
      <DiagramZone x={58} y={301} w={216} h={111} title="口腔" hue="blue">
        <Caption x={166} y={345}>
          太稠还是太薄？
        </Caption>
        <Caption x={166} y={382}>
          入口温度如何？
        </Caption>
      </DiagramZone>
      <DiagramZone x={526} y={301} w={216} h={111} title="整口" hue="sage">
        <Caption x={634} y={345}>
          哪种感觉盖过别的？
        </Caption>
        <Caption x={634} y={382}>
          吃完后想再喝一口吗？
        </Caption>
      </DiagramZone>
      <Caption y={460}>把“没味”拆开，才不会用一勺盐解决所有问题</Caption>
    </>
  );
}
function SideTaste() {
  return (
    <>
      <Heading title="先分一小碗试调，比整锅下注容易判断" sub="保留原样作对照，只改变一个条件，尝到差别后再放大" />
      <DiagramZone x={59} y={125} w={302} h={286} title="保留原汤" hue="paper">
        <Bowl x={210} y={243} r={91} dots={6} />
        <Caption x={210} y={379}>
          作为比较基线
        </Caption>
      </DiagramZone>
      <DiagramZone x={431} y={125} w={308} h={286} title="小份试调" hue="sage">
        <Bowl x={585} y={243} r={91} dots={6} />
        <path
          d="M580 173 Q593 146 605 173 Q606 191 592 191 Q579 190 580 173Z"
          fill="#c2ddc0"
          stroke="#42533c"
          strokeWidth={1.5}
        />
        <Caption x={585} y={379}>
          例如只增加少量酸
        </Caption>
      </DiagramZone>
      <Caption y={460}>小份改善后再渐进调整整锅，避免盐、糖、酸、香料同时乱加</Caption>
    </>
  );
}
function Repeat() {
  return (
    <>
      <Heading title="让下一次也做得出来，记录条件比写好吃有用" sub="把前四章合成一条从操作到口感的因果链" />
      <ArtifactWindow x={65} y={116} w={670} h={304} title="一次试做的厨房记录" hue="sage">
        <StepBadge x={99} y={181} num={1} />
        <SlotTape
          x={127}
          y={158}
          cellH={42}
          cells={[
            { text: "起点", w: 112, hue: "yellow" },
            { text: "食材量 / 厚度 / 表面干湿", w: 465 },
          ]}
        />
        <StepBadge x={99} y={248} num={2} />
        <SlotTape
          x={127}
          y={225}
          cellH={42}
          cells={[
            { text: "操作", w: 112, hue: "peach" },
            { text: "锅具 / 装锅量 / 加热和调味顺序", w: 465 },
          ]}
        />
        <StepBadge x={99} y={315} num={3} />
        <SlotTape
          x={127}
          y={292}
          cellH={42}
          cells={[
            { text: "观察", w: 112, hue: "blue" },
            { text: "出水 / 上色 / 软硬 / 香气 / 咸淡", w: 465 },
          ]}
        />
        <StepBadge x={99} y={382} num={4} />
        <SlotTape
          x={127}
          y={359}
          cellH={42}
          cells={[
            { text: "下次", w: 112, hue: "sage" },
            { text: "只选一个最值得改的条件", w: 465 },
          ]}
        />
      </ArtifactWindow>
      <Caption y={460}>复现一道菜，是稳定地重建条件，而不是记住一句大火快炒</Caption>
    </>
  );
}

export const lessons: Lesson[] = [
  {
    id: "fd-ch04-guide",
    title: "本章导读",
    scene: "fd-ch04-guide",
    isOverview: true,
    steps: [
      {
        title: "加盐之前，先问缺的究竟是什么",
        lead: "风味来自多种感觉，调味要对准具体缺口。",
        anchor: "舌头尝什么",
        points: [
          { label: "感官", text: "分清基本味、香气与刺激触感" },
          { label: "浓度", text: "水量和收汁会改写咸淡" },
          { label: "修正", text: "先小份对照，再渐进调整整锅" },
        ],
        takeaway: "每次试味先说出一个具体问题，再选对应动作。",
      },
    ],
  },
  {
    id: "fd-flavor",
    title: "4.1 味觉、香气与口感",
    scene: "fd-flavor",
    steps: [
      {
        title: "基本味有分工，舌头却没有固定分区",
        lead: "甜酸咸苦鲜能在舌头多处被感知。",
        anchor: "香气走鼻腔",
        points: [
          { label: "基本味", text: "味觉细胞对不同味道作出响应" },
          { label: "分布", text: "同类味觉感受并非只在某一块舌面" },
        ],
        takeaway: "尝汤时关注各种味道的强弱，别用舌头分区解释差异。",
      },
      {
        title: "很多食物身份，是鼻子帮你认出来的",
        lead: "咀嚼香气经口腔后方进入鼻腔。",
        anchor: "再辨辣和脆",
        points: [
          { label: "鼻后嗅觉", text: "口中挥发性分子到达鼻腔参与辨香" },
          { label: "组合", text: "嗅觉与基本味共同构成风味" },
        ],
        takeaway: "咸淡已经合适却不够香时，检查香气和烹调，而非继续加盐。",
      },
      {
        title: "辣、温、脆，让整口体验继续变化",
        lead: "刺激感和触感参与风味，却不等于基本味。",
        anchor: "一勺盐两碗",
        points: [
          { label: "辣", text: "辣椒的灼热感属于化学刺激" },
          { label: "口感", text: "温度与质地改变食用体验" },
        ],
        takeaway: "试味尽量在接近上桌的温度和完整一口中判断。",
      },
    ],
  },
  {
    id: "fd-concentration",
    title: "4.2 水量与调味浓度",
    scene: "fd-concentration",
    steps: [
      {
        title: "一勺盐不能脱离汤量讨论",
        lead: "总量相同，分布在更多水中通常更淡。",
        anchor: "收汁水离开",
        points: [
          { label: "总量", text: "倒入几勺盐是加入量" },
          { label: "浓度", text: "盐与整锅液体的关系影响咸淡" },
        ],
        takeaway: "复现调味要记录汤量与盐量，不能只记盐勺数。",
      },
      {
        title: "水蒸发了，先前加的盐变得更集中",
        lead: "大幅收汁后，咸度可能比刚开始更高。",
        anchor: "太咸怎么调",
        points: [
          { label: "保留", text: "普通收汁中盐分大多留在锅里" },
          { label: "顺序", text: "终点水量决定最后该如何校味" },
        ],
        takeaway: "收汁前轻调，接近最终汤量时再少量补足。",
      },
      {
        title: "遮住咸感不等于降低盐量",
        lead: "加甜会改变平衡，却不会移除盐。",
        anchor: "先把问题命名",
        points: [
          { label: "浓度修正", text: "分出一部分后补无盐基底可降低浓度" },
          { label: "连带变化", text: "加水也会稀释香气并改变稠度" },
        ],
        takeaway: "过咸先停加调料，用无盐原汤或合适食材分次修正。",
      },
    ],
  },
  {
    id: "fd-season",
    title: "4.3 小份试调与复现",
    scene: "fd-season",
    steps: [
      {
        title: "把不好吃拆成可操作的观察",
        lead: "缺味、缺香、太腻和太稠，需要不同动作。",
        anchor: "分小份对照",
        points: [
          { label: "分辨", text: "先检查基本味、香气、温度和质地" },
          { label: "优先", text: "选择最影响整口体验的一个问题" },
        ],
        takeaway: "动调料瓶前，用一句话明确现在最想改善的感觉。",
      },
      {
        title: "小份对照，让判断更清楚",
        lead: "保留原样，只改一个条件再比较。",
        anchor: "记录可复现",
        points: [
          { label: "对照", text: "一份原汤与一份试调样同时比较" },
          { label: "放大", text: "改善明确后再分次调整整锅" },
        ],
        takeaway: "先分小份试调，使用干净取样工具，避免尝过的勺子回锅。",
      },
      {
        title: "下一次成功，需要保留原因",
        lead: "把条件与口感连起来，才能稳步改善。",
        anchor: "选择加热方法",
        points: [
          { label: "条件", text: "厚薄、装锅量和水分影响受热" },
          { label: "结构", text: "软硬、增稠与乳化各有不同机制" },
          { label: "风味", text: "在最终水量和上桌温度校准调味" },
        ],
        takeaway: "下次只改一个变量，并记录它怎样改变出水、质地和风味。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch04", title: "04 味觉、香气与调味", swatch: "#d5c7ea", lessons };
export const pages: IllustrationPages = {
  "fd-ch04-guide": [{ label: "一碗汤的感官浓度与调味问题入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-flavor": [
    { label: "基本味感受分布在舌面多处", render: () => <Taste /> },
    { label: "口腔咀嚼香气向鼻腔流动的侧剖面", render: () => <Nose /> },
    { label: "辣椒刺激温汤温度脆片触感三种感官", render: () => <Chili /> },
  ],
  "fd-concentration": [
    { label: "相同盐量分布在不同汤量", render: () => <SaltWater /> },
    { label: "收汁蒸发水分使盐更集中", render: () => <Reduction /> },
    { label: "加糖与增加无盐基底的区别", render: () => <Dilution /> },
  ],
  "fd-season": [
    { label: "基本味香气口感和整口四个检查视角", render: () => <Diagnose /> },
    { label: "原汤与小份单变量试调对照", render: () => <SideTaste /> },
    { label: "记录起点操作观察及下次变量", render: () => <Repeat /> },
  ],
};
