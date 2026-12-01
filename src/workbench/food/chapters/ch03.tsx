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

// A droplet with an interfacial coating; the heads face surrounding water.
function CoatedDrop({ x, y, r = 33 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#f5df98" stroke="#c99e32" strokeWidth={1.5} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <g key={i}>
            <line
              x1={x + (r - 9) * Math.cos(a)}
              y1={y + (r - 9) * Math.sin(a)}
              x2={x + (r + 2) * Math.cos(a)}
              y2={y + (r + 2) * Math.sin(a)}
              stroke="#6a9e67"
              strokeWidth={2.5}
            />
            <circle
              cx={x + (r + 5) * Math.cos(a)}
              cy={y + (r + 5) * Math.sin(a)}
              r={4}
              fill="#bad6ec"
              stroke="#234763"
            />
          </g>
        );
      })}
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="同样是油和水，为什么有的酱顺滑，有的分层？"
        sub="先打散油滴，再看界面、连续相和温度怎样共同撑起口感"
      />
      <DiagramZone x={64} y={118} w={304} h={164} title="静置后的油醋汁" hue="blue">
        <path d="M88 171 H344 V218 H88Z" fill="#f5df98" />
        <path d="M88 220 H344 V258 H88Z" fill="#bad6ec" />
      </DiagramZone>
      <DiagramZone x={432} y={118} w={304} h={164} title="有界面保护的油滴" hue="sage">
        <CoatedDrop x={505} y={204} />
        <CoatedDrop x={601} y={218} />
        <CoatedDrop x={683} y={190} r={23} />
      </DiagramZone>
      <Card
        x={54}
        y={341}
        w={212}
        h={65}
        title="搅匀为什么又分开？"
        hue="yellow"
        onClick={() => select?.("fd-emulsion")}
      />
      <Card
        x={294}
        y={341}
        w={212}
        h={65}
        title="乳化剂站在哪里？"
        hue="sage"
        onClick={() => select?.("fd-interface")}
      />
      <Card
        x={534}
        y={341}
        w={212}
        h={65}
        title="稠了就是乳化好吗？"
        hue="peach"
        onClick={() => select?.("fd-fat-texture")}
      />
      <Caption y={459}>稠、稳、顺滑是不同问题，需要分别观察</Caption>
    </>
  );
}
function Layers() {
  return (
    <>
      <Heading title="先看静置时的两层：谁都没有消失" sub="油和水不容易互溶，倒进同一碗并不会自动变成均一液体" />
      <ArtifactWindow x={113} y={114} w={574} h={302} title="油醋汁 · 侧面放大" hue="paper">
        <path d="M140 170 H660 V256 H140Z" fill="#f5df98" />
        <path d="M140 259 H660 V388 H140Z" fill="#bad6ec" />
        <Caption y={219}>上层油</Caption>
        <Caption y={331}>下层含水液体</Caption>
      </ArtifactWindow>
      <Caption y={459}>要得到均匀入口的酱汁，先把其中一相打成许多小滴</Caption>
    </>
  );
}
function Shaken() {
  return (
    <>
      <Heading title="摇匀的瞬间，大油层碎成了小滴" sub="机械搅打创造新界面；油仍是油，只是分散进了水里" />
      <DiagramZone x={65} y={117} w={670} h={297} title="刚刚搅打后的局部" hue="blue">
        {Array.from({ length: 20 }, (_, i) => (
          <circle
            key={i}
            cx={115 + (i % 7) * 89}
            cy={177 + Math.floor(i / 7) * 84}
            r={12 + (i % 3) * 5}
            fill="#f5df98"
            stroke="#c99e32"
            strokeWidth={1.5}
          />
        ))}
        <Arrow
          points={[
            [162, 380],
            [327, 380],
          ]}
        />
        <Caption x={499} y={385}>
          连续的水相流过油滴之间
        </Caption>
      </DiagramZone>
      <Caption y={458}>分散成液滴叫乳化；它不同于把盐溶解进水里</Caption>
    </>
  );
}
function JoinAgain() {
  return (
    <>
      <Heading title="没有足够保护，小滴相遇又会合大" sub="暂时乳化不等于稳定；静置后液滴聚并，最终出现可见分层" />
      <DiagramZone x={58} y={128} w={282} h={275} title="碰撞前" hue="blue">
        <circle cx={151} cy={245} r={35} fill="#f5df98" stroke="#c99e32" strokeWidth={2} />
        <circle cx={251} cy={285} r={42} fill="#f5df98" stroke="#c99e32" strokeWidth={2} />
        <Arrow
          points={[
            [187, 259],
            [209, 269],
          ]}
        />
      </DiagramZone>
      <Arrow
        points={[
          [352, 268],
          [434, 268],
        ]}
      />
      <DiagramZone x={448} y={128} w={294} h={275} title="相遇后" hue="yellow">
        <ellipse cx={595} cy={261} rx={87} ry={67} fill="#f5df98" stroke="#c99e32" strokeWidth={2} />
        <Caption x={595} y={376}>
          油滴合并，重新分离
        </Caption>
      </DiagramZone>
      <Caption y={459}>普通油醋汁可以现摇现吃；想久放均匀，要改变稳定条件</Caption>
    </>
  );
}
function Interface() {
  return (
    <>
      <Heading title="乳化剂守在油和水相遇的边界" sub="一端偏爱水，一端偏爱油，于是能围住分散的小油滴" />
      <DiagramZone x={72} y={116} w={425} h={299} title="油滴的界面放大" hue="blue">
        <CoatedDrop x={284} y={266} r={91} />
        <Caption x={284} y={270}>
          油滴内部
        </Caption>
      </DiagramZone>
      <Caption x={622} y={181}>
        蓝色头：朝水
      </Caption>
      <Caption x={622} y={228}>
        绿色尾：朝油
      </Caption>
      <Arrow
        points={[
          [528, 274],
          [384, 274],
        ]}
      />
      <Caption x={622} y={334}>
        水在外侧连续分布
      </Caption>
      <Caption y={459}>蛋黄等食材提供乳化成分，帮助降低油滴合并的机会</Caption>
    </>
  );
}
function Stabilized() {
  return (
    <>
      <Heading title="搅打负责变小，界面保护负责别合回去" sub="一个动作创造液滴，另一种条件帮助液滴继续分开" />
      <DiagramZone x={64} y={118} w={672} h={294} title="稳定性较好的水包油乳化体系" hue="blue">
        {[
          [151, 214],
          [301, 202],
          [460, 222],
          [638, 199],
          [222, 337],
          [401, 332],
          [597, 340],
        ].map(([x, y], i) => (
          <CoatedDrop key={i} x={x} y={y} r={29 + (i % 2) * 7} />
        ))}
        <Arrow
          points={[
            [173, 274],
            [315, 274],
          ]}
        />
        <Caption x={510} y={279}>
          油滴仍各自存在
        </Caption>
      </DiagramZone>
      <Caption y={460}>顺滑来自微观分散；眼睛看不见油滴，不等于油溶解了</Caption>
    </>
  );
}
function Gradual() {
  return (
    <>
      <Heading title="一次倒太多油，新增界面可能来不及稳定" sub="先按配方建立乳化底，再边搅打边逐步加入油相" />
      <ArtifactWindow x={61} y={118} w={295} h={293} title="整杯倒入" hue="peach">
        <path d="M151 174 L251 174 L230 245 L174 245Z" fill="#f5df98" stroke="#9b783b" strokeWidth={2} />
        <path d="M195 251 V327" stroke="#f5df98" strokeWidth={24} />
        <ellipse cx={208} cy={352} rx={100} ry={25} fill="#f5df98" stroke="#c99e32" strokeWidth={2} />
      </ArtifactWindow>
      <ArtifactWindow x={430} y={118} w={307} h={293} title="分次细流加入" hue="sage">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={583} cy={175 + i * 32} rx={5} ry={10} fill="#f5df98" stroke="#c99e32" />
        ))}
        <CoatedDrop x={504} y={341} r={27} />
        <CoatedDrop x={584} y={338} r={27} />
        <CoatedDrop x={666} y={341} r={27} />
      </ArtifactWindow>
      <Caption y={459}>出现游离油时先停加，检查配比和搅打状态，再决定是否重建乳化</Caption>
    </>
  );
}
function Phase() {
  return (
    <>
      <Heading title="谁围着谁，会改变酱汁的性质" sub="看连续相：小油滴泡在水里，和小水滴泡在油里，是两种结构" />
      <DiagramZone x={54} y={126} w={321} h={286} title="水包油 · 水相连续" hue="blue">
        {[
          [135, 215],
          [280, 229],
          [201, 330],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={35} fill="#f5df98" stroke="#c99e32" strokeWidth={2} />
        ))}
        <Caption x={214} y={388}>
          如蛋黄酱中的油滴
        </Caption>
      </DiagramZone>
      <DiagramZone x={425} y={126} w={321} h={286} title="油包水 · 油脂相连续" hue="yellow">
        {[
          [505, 215],
          [650, 229],
          [571, 330],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={35} fill="#bad6ec" stroke="#5c93bf" strokeWidth={2} />
        ))}
        <Caption x={585} y={388}>
          如黄油中的水滴
        </Caption>
      </DiagramZone>
      <Caption y={459}>加水、加油或换食材之前，先判断自己想维持哪种连续相</Caption>
    </>
  );
}
function WarmFat() {
  return (
    <>
      <Heading
        title="温度改变油脂的固液比例，也改变口感"
        sub="一块黄油不是单一纯物质；随温度变化，硬挺、可塑和流动会转换"
      />
      <DiagramZone x={59} y={126} w={206} h={283} title="冷硬" hue="yellow">
        <path d="M100 227 L214 211 L227 306 L108 323Z" fill="#f5df98" stroke="#9b783b" strokeWidth={3} />
        <Caption x={162} y={376}>
          较能保持形状
        </Caption>
      </DiagramZone>
      <DiagramZone x={296} y={126} w={206} h={283} title="软化" hue="yellow">
        <path
          d="M334 252 Q388 215 461 248 L465 307 Q395 334 337 312Z"
          fill="#f5df98"
          stroke="#9b783b"
          strokeWidth={3}
        />
        <Caption x={399} y={376}>
          容易涂抹
        </Caption>
      </DiagramZone>
      <DiagramZone x={533} y={126} w={206} h={283} title="融化" hue="yellow">
        <ellipse cx={636} cy={291} rx={76} ry={25} fill="#f5df98" stroke="#9b783b" strokeWidth={3} />
        <Caption x={636} y={376}>
          更易流动
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [267, 267],
          [291, 267],
        ]}
      />
      <Arrow
        points={[
          [504, 267],
          [528, 267],
        ]}
      />
      <Caption y={459}>软化黄油与融化黄油的结构不同，配方中的状态要求要照着做</Caption>
    </>
  );
}
function ThreeTextures() {
  return (
    <>
      <Heading title="都能变稠，背后的结构却不一样" sub="先观察分层、颗粒和温度响应，再决定补救方式" />
      <ArtifactWindow x={55} y={122} w={209} h={290} title="淀粉增稠" hue="yellow">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx={107 + i * 53}
            cy={240 + (i % 2) * 63}
            rx={21}
            ry={34}
            fill="#f5df98"
            stroke="#9b783b"
            strokeWidth={2}
          />
        ))}
        <Caption x={159} y={370}>
          膨胀颗粒阻碍流动
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={296} y={122} w={209} h={290} title="乳化酱汁" hue="blue">
        <CoatedDrop x={356} y={239} r={25} />
        <CoatedDrop x={445} y={276} r={25} />
        <Caption x={400} y={370}>
          分散小油滴
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={537} y={122} w={209} h={290} title="冷却油脂" hue="yellow">
        <path d="M570 209 L703 228 L691 311 L574 294Z" fill="#f5df98" stroke="#9b783b" strokeWidth={3} />
        <Caption x={641} y={370}>
          固液状态改变
        </Caption>
      </ArtifactWindow>
      <Caption y={459}>芡汁、蛋黄酱、黄油都稠，却不能用同一个补救动作</Caption>
    </>
  );
}

export const lessons: Lesson[] = [
  {
    id: "fd-ch03-guide",
    title: "本章导读",
    scene: "fd-ch03-guide",
    isOverview: true,
    steps: [
      {
        title: "油水怎样变成顺滑的一口？",
        lead: "搅打、界面保护和温度分别影响质地。",
        anchor: "静置看两层",
        points: [
          { label: "分散", text: "先看一层油怎样被打成小液滴" },
          { label: "稳定", text: "再看乳化剂怎样站在油水边界" },
          { label: "质地", text: "分清乳化、糊化与油脂软化" },
        ],
        takeaway: "先判断酱汁是分层、结团还是温度不对，再选择修正动作。",
      },
    ],
  },
  {
    id: "fd-emulsion",
    title: "3.1 从分层到小液滴",
    scene: "fd-emulsion",
    steps: [
      {
        title: "油水相遇，起点是两种液体",
        lead: "不互溶的两相，并不会因混在一起就消失。",
        anchor: "把油层打散",
        points: [
          { label: "油相", text: "普通油醋汁静置后会形成油层" },
          { label: "水相", text: "醋中的含水液体构成另一层" },
        ],
        takeaway: "做油醋汁先按配方量取两相，食用前充分摇匀。",
      },
      {
        title: "乳化先靠机械作用创造小滴",
        lead: "搅打让油分散，水在液滴间连续分布。",
        anchor: "静置再观察",
        points: [
          { label: "乳化", text: "把一种液体分散为另一液体中的小滴" },
          { label: "溶解", text: "分子混匀的溶解与乳滴分散不同" },
        ],
        takeaway: "观察酱汁是否均匀细腻，别把短暂混合当成已经稳定。",
      },
      {
        title: "小滴重新合并，就会逐渐分层",
        lead: "暂时均匀与长期稳定是两种要求。",
        anchor: "看油水边界",
        points: [
          { label: "聚并", text: "液滴碰撞后可能合为更大液滴" },
          { label: "使用", text: "短时油醋汁可现摇现用" },
        ],
        takeaway: "需要均匀久放的酱汁，选择带稳定设计的配方。",
      },
    ],
  },
  {
    id: "fd-interface",
    title: "3.2 乳化剂与加入顺序",
    scene: "fd-interface",
    steps: [
      {
        title: "乳化剂站在两相之间",
        lead: "亲水部分朝水，亲油部分朝油。",
        anchor: "围住小油滴",
        points: [
          { label: "界面", text: "两种液体接触的边界是关键位置" },
          { label: "食材", text: "蛋黄含有帮助乳化的成分" },
        ],
        takeaway: "按配方使用乳化食材，单靠更多油不能修复界面保护不足。",
      },
      {
        title: "小滴需要持续保持分开",
        lead: "搅打和稳定液滴是相互配合的两件事。",
        anchor: "比较加油法",
        points: [
          { label: "机械作用", text: "将大液滴打散并创造新界面" },
          { label: "界面保护", text: "降低分散液滴再次合并的机会" },
        ],
        takeaway: "乳化初期先建立均一底液，再逐步加入分散相。",
      },
      {
        title: "加得太快，酱汁可能跟不上",
        lead: "加入速度要与搅打和配比相匹配。",
        anchor: "换个连续相",
        points: [
          { label: "细流", text: "便于将新增油相及时打散" },
          { label: "游离油", text: "表面出现油层时先暂停继续加油" },
        ],
        takeaway: "做蛋黄酱优先用巴氏杀菌蛋制品，并按配方细流加油。",
      },
    ],
  },
  {
    id: "fd-fat-texture",
    title: "3.3 连续相与油脂状态",
    scene: "fd-fat-texture",
    steps: [
      {
        title: "水包油与油包水，谁连续很关键",
        lead: "小滴是什么、周围是什么，要分开看。",
        anchor: "升温看黄油",
        points: [
          { label: "水包油", text: "油滴分散在连续水相中" },
          { label: "油包水", text: "水滴分散在连续油脂相中" },
        ],
        takeaway: "换配方时别只按油水总量替换，还要核对乳化结构。",
      },
      {
        title: "软化与融化，不是同一种状态",
        lead: "油脂的固液比例会改变形状与流动性。",
        anchor: "辨认三种稠",
        points: [
          { label: "冷硬", text: "固态结构更能支撑形状" },
          { label: "升温", text: "软化后可涂抹，融化后更易流动" },
        ],
        takeaway: "烘焙配方写软化黄油时，不要直接用一碗融化黄油替代。",
      },
      {
        title: "只看稠不稠，找不到真正问题",
        lead: "相似黏度可以由不同微观结构产生。",
        anchor: "追踪一口风味",
        points: [
          { label: "芡汁", text: "主要看淀粉分散和糊化" },
          { label: "乳化酱", text: "主要看液滴、配比与稳定性" },
          { label: "油脂", text: "还要检查温度与固液状态" },
        ],
        takeaway: "补救前先做结构判断：重新乳化、继续糊化与温和回温各有用途。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch03", title: "03 油脂、乳化与质地", swatch: "#c2ddc0", lessons };
export const pages: IllustrationPages = {
  "fd-ch03-guide": [{ label: "分层油醋汁与保护油滴的问题入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-emulsion": [
    { label: "静置油水两相分层剖面", render: () => <Layers /> },
    { label: "机械搅打把油层变成分散小滴", render: () => <Shaken /> },
    { label: "无保护液滴碰撞合并", render: () => <JoinAgain /> },
  ],
  "fd-interface": [
    { label: "乳化剂亲水头亲油尾界面方向", render: () => <Interface /> },
    { label: "多颗包覆油滴分散在连续水相", render: () => <Stabilized /> },
    { label: "整杯倒油与细流加入对照", render: () => <Gradual /> },
  ],
  "fd-fat-texture": [
    { label: "水包油与油包水连续相对照", render: () => <Phase /> },
    { label: "黄油冷硬软化融化状态变化", render: () => <WarmFat /> },
    { label: "淀粉乳化冷油脂三种稠度的结构差异", render: () => <ThreeTextures /> },
  ],
};
