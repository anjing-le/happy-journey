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

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="同样是加热，蛋变硬，米却变软？" sub="把食物放大，看看蛋白质网络和淀粉颗粒经历的不同变化" />
      <DiagramZone x={62} y={119} w={306} h={167} title="蛋羹：细网留住水" hue="peach">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M90 ${166 + i * 26} Q160 ${144 + i * 26} 220 ${169 + i * 26} T340 ${163 + i * 26}`}
            fill="none"
            stroke="#b86e58"
            strokeWidth={3}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={105 + i * 53} cy={206} r={7} fill="#bad6ec" />
        ))}
      </DiagramZone>
      <DiagramZone x={428} y={119} w={306} h={167} title="米粒：颗粒吸水膨胀" hue="yellow">
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={489 + i * 91} cy={205} rx={30} ry={43} fill="#f5df98" stroke="#9b783b" strokeWidth={2} />
        ))}
      </DiagramZone>
      <Card x={54} y={340} w={212} h={66} title="蛋羹为何会出水？" hue="peach" onClick={() => select?.("fd-protein")} />
      <Card
        x={294}
        y={340}
        w={212}
        h={66}
        title="勾芡为何总有粉团？"
        hue="yellow"
        onClick={() => select?.("fd-starch")}
      />
      <Card
        x={534}
        y={340}
        w={212}
        h={66}
        title="肉该快煎还是慢炖？"
        hue="sage"
        onClick={() => select?.("fd-texture")}
      />
      <Caption y={458}>温度改变结构；结构再决定水去哪、咬起来怎样</Caption>
    </>
  );
}
function Folded() {
  return (
    <>
      <Heading title="生蛋清中的蛋白质，原来折叠着" sub="用线团表示一条蛋白质链；水分布在这些分子之间" />
      <DiagramZone x={66} y={115} w={668} h={299} title="生蛋清的分子放大" hue="blue">
        {[
          [187, 223],
          [395, 211],
          [593, 239],
          [302, 335],
          [518, 338],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path
              d="M-37 6 C-58-28-9-44 13-16 C45-45 60 4 31 21 C14 49-32 37-20 5 C0-25 31 13 6 22"
              fill="none"
              stroke="#b86e58"
              strokeWidth={5}
            />
          </g>
        ))}
        {[
          [124, 312],
          [273, 174],
          [459, 272],
          [656, 346],
          [377, 372],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={8} fill="#8eb8db" />
        ))}
      </DiagramZone>
      <Caption y={457}>“蛋白质”不是硬块；折叠形态会因受热而改变</Caption>
    </>
  );
}
function Network() {
  return (
    <>
      <Heading title="加热后展开、连接，织出能留水的网" sub="变性是形态改变；凝固是进一步连成网络，两件事相关但不同" />
      <DiagramZone x={67} y={116} w={666} h={298} title="柔软蛋羹的放大切面" hue="peach">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M98 ${160 + i * 48} C220 ${133 + i * 48} 328 ${193 + i * 48} 454 ${160 + i * 48} S620 ${175 + i * 48} 700 ${153 + i * 48}`}
            stroke="#b86e58"
            strokeWidth={4}
            fill="none"
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${155 + i * 117} 151 Q${120 + i * 117} 271 ${166 + i * 117} 393`}
            stroke="#b86e58"
            strokeWidth={3}
            fill="none"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse key={i} cx={132 + i * 84} cy={248 + (i % 2) * 50} rx={13} ry={9} fill="#bad6ec" />
        ))}
      </DiagramZone>
      <Caption y={456}>细密、适度的网络形成柔嫩口感，水仍留在网络之间</Caption>
    </>
  );
}
function Squeezed() {
  return (
    <>
      <Heading title="继续猛热，网络收紧，把水挤了出去" sub="同一条结构变化继续推进，柔嫩就可能变成粗糙" />
      <DiagramZone x={64} y={121} w={431} h={292} title="过度凝固的局部" hue="peach">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M103 ${190 + i * 22} Q200 ${169 + i * 22} 285 ${191 + i * 22} T451 ${184 + i * 22}`}
            stroke="#a35a43"
            strokeWidth={6}
            fill="none"
          />
        ))}
        <Caption x={279} y={365}>
          紧密蛋白质团块
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [499, 234],
          [548, 234],
        ]}
      />
      <Arrow
        points={[
          [499, 295],
          [548, 295],
        ]}
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={590 + (i % 2) * 75} cy={192 + i * 38} rx={16} ry={10} fill="#8eb8db" />
      ))}
      <Caption x={632} y={411}>
        游离水
      </Caption>
      <Caption y={458}>蛋羹出现孔洞和渗水时，下一次先减小加热强度</Caption>
    </>
  );
}
function DryStarch() {
  return (
    <>
      <Heading title="淀粉不是一团胶，而是许多小颗粒" sub="先分散在冷水中，颗粒暂时仍完整，尚未形成稠汁" />
      <ArtifactWindow x={70} y={117} w={660} h={295} title="一小碗淀粉水 · 放大" hue="blue">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <g key={i}>
            <ellipse
              cx={134 + (i % 6) * 105}
              cy={221 + Math.floor(i / 6) * 104}
              rx={19}
              ry={27}
              fill="#f5df98"
              stroke="#9b783b"
              strokeWidth={1.8}
            />
            <ellipse
              cx={134 + (i % 6) * 105}
              cy={221 + Math.floor(i / 6) * 104}
              rx={9}
              ry={16}
              fill="none"
              stroke="#c99e32"
            />
          </g>
        ))}
        <Arrow
          points={[
            [165, 375],
            [276, 375],
          ]}
        />
        <Caption x={464} y={380}>
          水仍容易流动
        </Caption>
      </ArtifactWindow>
      <Caption y={457}>先搅匀再入锅，别把干粉直接撒进滚烫汤汁</Caption>
    </>
  );
}
function Swollen() {
  return (
    <>
      <Heading title="有水又有热，颗粒膨胀让流动变慢" sub="淀粉吸水、内部有序结构被破坏，部分分子进入周围液体" />
      <DiagramZone x={64} y={116} w={672} h={299} title="糊化中的芡汁" hue="yellow">
        {[
          [155, 224],
          [330, 292],
          [520, 222],
          [638, 333],
        ].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={49} ry={61} fill="#f5df98" stroke="#9b783b" strokeWidth={2} />
            <path
              d={`M${x - 18} ${y - 27} Q${x + 16} ${y - 6} ${x - 10} ${y + 28}`}
              stroke="#c99e32"
              strokeWidth={3}
              fill="none"
            />
          </g>
        ))}
        <path
          d="M207 200 Q243 171 278 219 T410 201 M378 349 Q431 318 475 351 T581 362"
          fill="none"
          stroke="#b99a54"
          strokeWidth={3}
        />
        <Arrow
          points={[
            [95, 371],
            [192, 371],
          ]}
        />
        <Caption x={327} y={385}>
          更难流动
        </Caption>
      </DiagramZone>
      <Caption y={459}>芡汁的稠度来自结构变化，不只是把水煮掉</Caption>
    </>
  );
}
function Lump() {
  return (
    <>
      <Heading title="干粉直接进热汤，外层先糊化结成壳" sub="壳内还没散开的干粉得不到足够水，于是留下粉心" />
      <DiagramZone x={64} y={129} w={320} h={276} title="粉团剖面" hue="peach">
        <circle cx={224} cy={260} r={91} fill="#d5b875" stroke="#9b783b" strokeWidth={3} />
        <circle cx={224} cy={260} r={65} fill="#fff1c8" />
        <Caption x={224} y={265}>
          干粉心
        </Caption>
        <Caption x={224} y={380}>
          外层已经变黏
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [395, 270],
          [437, 270],
        ]}
      />
      <DiagramZone x={450} y={129} w={286} h={276} title="先冷分散，再加热" hue="sage">
        <StepBadge x={484} y={190} num={1} />
        <Caption x={608} y={195}>
          冷水搅开颗粒
        </Caption>
        <StepBadge x={484} y={268} num={2} />
        <Caption x={608} y={273}>
          边搅边加入热汤
        </Caption>
        <StepBadge x={484} y={346} num={3} />
        <Caption x={608} y={351}>
          充分加热看稠度
        </Caption>
      </DiagramZone>
      <Caption y={458}>芡汁会继续变化；按配方分次加，避免一口气倒得过稠</Caption>
    </>
  );
}
function MeatBundle() {
  return (
    <>
      <Heading title="一块肉里，既有肌纤维，也有结缔组织" sub="两种结构对时间和热的反应不同，不能共用一个嫩肉秘诀" />
      <DiagramZone x={66} y={117} w={668} h={295} title="肉的束状结构 · 顺纤维方向" hue="peach">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path
              d={`M115 ${181 + i * 41} Q330 ${169 + i * 41} 668 ${186 + i * 41}`}
              stroke="#b86e58"
              strokeWidth={25}
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={`M118 ${178 + i * 41} Q330 ${166 + i * 41} 666 ${183 + i * 41}`}
              stroke="#eaa390"
              strokeWidth={7}
              fill="none"
            />
          </g>
        ))}
        <path d="M212 158 Q250 265 216 382 M482 157 Q448 266 486 383" fill="none" stroke="#f5df98" strokeWidth={12} />
      </DiagramZone>
      <Caption x={257} y={455}>
        粉红束：肌纤维
      </Caption>
      <Caption x={565} y={455}>
        浅黄带：结缔组织
      </Caption>
    </>
  );
}
function TwoClocks() {
  return (
    <>
      <Heading title="久炖并不是让所有蛋白质都越来越嫩" sub="肌纤维会失水变紧；富含胶原的组织则可在湿热中逐渐软化" />
      <ArtifactWindow x={55} y={125} w={320} h={282} title="肌纤维 · 加热继续" hue="peach">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M92 ${207 + i * 31} H337`} stroke="#b86e58" strokeWidth={17} strokeLinecap="round" />
        ))}
        <Arrow
          points={[
            [190, 338],
            [190, 365],
          ]}
        />
        <Caption x={262} y={374}>
          水流失
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={425} y={125} w={320} h={282} title="胶原丰富 · 湿热与时间" hue="yellow">
        <path
          d="M469 186 Q530 223 481 262 T494 345 M540 187 Q601 223 552 262 T565 345 M611 186 Q672 223 623 262 T636 345"
          fill="none"
          stroke="#d5b875"
          strokeWidth={9}
        />
        <path d="M465 367 Q503 348 543 370 T646 367" fill="none" stroke="#c99e32" strokeWidth={4} />
        <Caption x={585} y={391}>
          结构逐渐松开
        </Caption>
      </ArtifactWindow>
      <Caption y={457}>久炖适合某些部位；瘦嫩部位久炖反而可能干柴</Caption>
    </>
  );
}
function ChooseStructure() {
  return (
    <>
      <Heading title="从想要的口感倒推，该改变哪种结构" sub="同样的热，遇到不同组织会带来不同后果" />
      <DiagramZone x={56} y={119} w={688} h={298} title="三条厨房判断路线" hue="paper">
        <StepBadge x={90} y={188} num={1} />
        <SlotTape
          x={118}
          y={165}
          cellH={43}
          cells={[
            { text: "蛋羹粗糙", w: 153, hue: "peach" },
            { text: "蛋白质网太紧", w: 217 },
            { text: "改温和加热", w: 217, hue: "sage" },
          ]}
        />
        <StepBadge x={90} y={278} num={2} />
        <SlotTape
          x={118}
          y={255}
          cellH={43}
          cells={[
            { text: "芡汁有粉心", w: 153, hue: "yellow" },
            { text: "颗粒未充分分散", w: 217 },
            { text: "先冷水调匀", w: 217, hue: "sage" },
          ]}
        />
        <StepBadge x={90} y={368} num={3} />
        <SlotTape
          x={118}
          y={345}
          cellH={43}
          cells={[
            { text: "炖肉仍有筋", w: 153, hue: "peach" },
            { text: "结缔组织未软化", w: 217 },
            { text: "按部位留湿热时间", w: 217, hue: "sage" },
          ]}
        />
      </DiagramZone>
      <Caption y={458}>不要把“没熟、没散开、过度凝固”都叫成火候不对</Caption>
    </>
  );
}

export const lessons: Lesson[] = [
  {
    id: "fd-ch02-guide",
    title: "本章导读",
    scene: "fd-ch02-guide",
    isOverview: true,
    steps: [
      {
        title: "食物软硬变化，背后是哪种结构？",
        lead: "蛋白质连网，淀粉吸水，各自改变口感。",
        anchor: "放大生蛋清",
        points: [
          { label: "蛋白质", text: "看展开连网如何从柔嫩走到紧缩" },
          { label: "淀粉", text: "看颗粒怎样从分散走到吸水增稠" },
          { label: "肉组织", text: "分清肌纤维与结缔组织的不同反应" },
        ],
        takeaway: "排查口感先认清主要结构，再决定改热、改水还是改时间。",
      },
    ],
  },
  {
    id: "fd-protein",
    title: "2.1 蛋白质如何连成网",
    scene: "fd-protein",
    steps: [
      {
        title: "蛋白质有形状，也有改变形状的条件",
        lead: "受热会改变折叠，随后可能互相连接。",
        anchor: "把线团展开",
        points: [
          { label: "初态", text: "蛋清里许多蛋白质处在折叠状态" },
          { label: "变化", text: "不同蛋白质、配方和加热条件响应不同" },
        ],
        takeaway: "同一蛋羹配方先固定蛋液与水比例，再比较加热方式。",
      },
      {
        title: "柔嫩来自适度的网络",
        lead: "凝固网络能留住液体，形成柔软凝胶。",
        anchor: "继续加热看",
        points: [
          { label: "变性", text: "蛋白质原有折叠结构发生改变" },
          { label: "凝固", text: "链条互相连接，逐渐组成网络" },
        ],
        takeaway: "做嫩蛋羹时用温和、均匀的加热，避免局部急剧凝固。",
      },
      {
        title: "同一张网收得太紧，就会出水",
        lead: "继续加热可能让网络紧缩、质地变粗。",
        anchor: "换看淀粉粒",
        points: [
          { label: "紧缩", text: "蛋白质聚集更紧密，口感变韧" },
          { label: "析水", text: "网络留不住的水从团块间分离" },
        ],
        takeaway: "蛋羹已经粗糙时，继续加热无法把它变回柔嫩。",
      },
    ],
  },
  {
    id: "fd-starch",
    title: "2.2 淀粉怎样变稠",
    scene: "fd-starch",
    steps: [
      {
        title: "先分开颗粒，才能均匀吸水",
        lead: "冷水分散先解决结团，再交给热完成糊化。",
        anchor: "吸水变大粒",
        points: [
          { label: "分散", text: "让颗粒在液体中分开，减少干粉团" },
          { label: "沉降", text: "静置后可能沉底，使用前再搅匀" },
        ],
        takeaway: "淀粉水临入锅前再搅匀，分次加入并持续搅动。",
      },
      {
        title: "糊化把自由流动的水变成稠汁",
        lead: "水与热共同让颗粒膨胀、内部结构改变。",
        anchor: "切开一个团",
        points: [
          { label: "吸水", text: "颗粒膨胀使液体流动受阻" },
          { label: "配方", text: "淀粉种类、糖酸比例和加热会影响稠度" },
        ],
        takeaway: "不要套用统一糊化温度，按淀粉种类和配方观察实际增稠。",
      },
      {
        title: "粉心不是再搅两下就一定消失",
        lead: "外层先变黏，会阻碍团内继续接触水。",
        anchor: "再看一块肉",
        points: [
          { label: "成团", text: "热液体使粉团外层迅速糊化" },
          { label: "预防", text: "冷分散或按配方先与油脂分散" },
        ],
        takeaway: "先用冷水调成均匀浆，再边搅拌边倒入热汤。",
      },
    ],
  },
  {
    id: "fd-texture",
    title: "2.3 结构决定烹调路径",
    scene: "fd-texture",
    steps: [
      {
        title: "部位差异藏在组织里",
        lead: "肌纤维与结缔组织的比例影响烹调选择。",
        anchor: "并排看变化",
        points: [
          { label: "肌纤维", text: "构成肌肉束，受热后会发生收缩" },
          { label: "结缔组织", text: "富含胶原的组织需要合适条件逐渐软化" },
        ],
        takeaway: "买肉先问部位和用途，别只按肥瘦决定快煎或久炖。",
      },
      {
        title: "时间同时推动两种不同变化",
        lead: "结缔组织软化时，肌肉也可能继续失水。",
        anchor: "按口感找因",
        points: [
          { label: "嫩部位", text: "过度加热容易失去多汁感" },
          { label: "筋多部位", text: "合适湿热与时间可逐渐改变胶原结构" },
        ],
        takeaway: "慢炖选择适合的部位，并检查筋的软化与肉的失水程度。",
      },
      {
        title: "修正口感，先把故障分清",
        lead: "相似的口感问题，可能来自不同结构。",
        anchor: "油水为何分开",
        points: [
          { label: "粗糙", text: "蛋白质网络过紧时应改加热强度" },
          { label: "粉心", text: "淀粉没分散时应先改加入方式" },
          { label: "韧筋", text: "要检查部位与结缔组织软化程度" },
        ],
        takeaway: "记录看到的结构问题，用一个具体变量重做对照。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch02", title: "02 蛋白质与淀粉结构", swatch: "#f5df98", lessons };
export const pages: IllustrationPages = {
  "fd-ch02-guide": [{ label: "蛋羹淀粉肉组织三个结构问题入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-protein": [
    { label: "生蛋清折叠蛋白质与水的放大分布", render: () => <Folded /> },
    { label: "展开的蛋白质连接成留水网络", render: () => <Network /> },
    { label: "过度凝固网络收缩与析水", render: () => <Squeezed /> },
  ],
  "fd-starch": [
    { label: "冷水中的分散淀粉颗粒", render: () => <DryStarch /> },
    { label: "颗粒吸水膨胀糊化与分子释放", render: () => <Swollen /> },
    { label: "粉团外层糊化与内部干粉心", render: () => <Lump /> },
  ],
  "fd-texture": [
    { label: "肌纤维束与结缔组织结构", render: () => <MeatBundle /> },
    { label: "肌纤维失水与胶原软化的两条变化", render: () => <TwoClocks /> },
    { label: "蛋羹芡汁炖肉口感问题对应结构修正", render: () => <ChooseStructure /> },
  ],
};
