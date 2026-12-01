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

function Slice({ x, y, wet = false }: { x: number; y: number; wet?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={100} ry={58} fill={wet ? "#f8e9b7" : "#d9a06c"} stroke="#69503c" strokeWidth={3} />
      <ellipse cx={x} cy={y} rx={81} ry={43} fill="#f8e9b7" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={x - 49 + i * 32} cy={y + (i % 2) * 19 - 8} r={4} fill="#c9aa6d" />
      ))}
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="煎、烤、煮、蒸，选的到底是什么？" sub="别先从菜名挑方法，先说清这一口要干香、软烂还是湿润" />
      <Slice x={216} y={212} />
      <Slice x={584} y={212} wet />
      <Caption x={216} y={302}>
        希望外层干香
      </Caption>
      <Caption x={584} y={302}>
        希望整体柔软
      </Caption>
      <Card
        x={54}
        y={353}
        w={212}
        h={64}
        title="从目标怎样选热源？"
        hue="yellow"
        onClick={() => select?.("fd-method-goal")}
      />
      <Card
        x={294}
        y={353}
        w={212}
        h={64}
        title="水煮和清蒸有何不同？"
        hue="blue"
        onClick={() => select?.("fd-wet-heat")}
      />
      <Card
        x={534}
        y={353}
        w={212}
        h={64}
        title="一道菜能否换两种法？"
        hue="sage"
        onClick={() => select?.("fd-combine")}
      />
      <Caption y={460}>方法是为目标服务的环境组合，不是食材永远固定的归宿</Caption>
    </>
  );
}
function SurfaceTarget() {
  return (
    <>
      <Heading title="先写出终点：外层想脆，还是整块想软" sub="同一块土豆的两种目标，要求表面走向相反的水分状态" />
      <DiagramZone x={56} y={125} w={321} h={285} title="煎烤目标" hue="yellow">
        <Slice x={216} y={251} />
        <path d="M121 268 Q214 317 311 268" stroke="#916039" strokeWidth={9} fill="none" />
        <Caption x={216} y={379}>
          表层失水、形成外壳
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={125} w={321} h={285} title="煮炖目标" hue="blue">
        <path d="M445 208 Q584 190 722 208 V372 H445Z" fill="#bad6ec" opacity={0.7} />
        <Slice x={584} y={263} wet />
        <Caption x={584} y={379}>
          水参与熟化、保留湿润
        </Caption>
      </DiagramZone>
      <Caption y={459}>希望表面干香时，别让食物一直泡在流出的水里</Caption>
    </>
  );
}
function PanOven() {
  return (
    <>
      <Heading
        title="煎与烤，都能收干表面，受热位置却不同"
        sub="锅面接触集中在底部，烤箱则把空气、辐射与烤盘一起用上"
      />
      <ArtifactWindow x={56} y={126} w={320} h={284} title="煎 · 接触面优先" hue="peach">
        <Slice x={216} y={253} />
        <SlotTape x={105} y={327} cellH={30} cells={[{ text: "锅底", w: 222, hue: "peach" }]} />
        <Arrow
          points={[
            [165, 325],
            [165, 296],
          ]}
        />
        <Arrow
          points={[
            [265, 325],
            [265, 296],
          ]}
        />
        <Caption x={216} y={390}>
          翻面改变主受热面
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={424} y={126} w={320} h={284} title="烤 · 四周共同作用" hue="yellow">
        <Slice x={584} y={268} />
        <Arrow
          points={[
            [528, 186],
            [545, 218],
          ]}
        />
        <Arrow
          points={[
            [640, 186],
            [623, 218],
          ]}
        />
        <Arrow
          points={[
            [465, 270],
            [480, 270],
          ]}
        />
        <Arrow
          points={[
            [703, 270],
            [688, 270],
          ]}
        />
        <Caption x={584} y={390}>
          层位与烤盘仍影响上色
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>选择煎还是烤，先看接触面、体积和能否方便翻面</Caption>
    </>
  );
}
function SurfaceRoom() {
  return (
    <>
      <Heading
        title="翻炒让表面轮流接触锅，也给水汽让路"
        sub="适合切成小份、需要快速均匀处理的食材；不是不停搅就一定熟得快"
      />
      <DiagramZone x={62} y={119} w={676} h={294} title="锅面俯视 · 食材分散移动" hue="yellow">
        <ellipse cx={400} cy={263} rx={250} ry={111} fill="#eee3d3" stroke="#69503c" strokeWidth={3} />
        {[
          [263, 235],
          [392, 310],
          [545, 243],
          [404, 206],
        ].map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={45}
            ry={25}
            fill={i % 2 ? "#c2ddc0" : "#e9c587"}
            stroke="#69503c"
            strokeWidth={2}
          />
        ))}
        <Arrow
          points={[
            [250, 295],
            [292, 325],
            [325, 325],
          ]}
        />
        <Arrow
          points={[
            [553, 302],
            [591, 281],
            [591, 251],
          ]}
        />
        <Arrow
          points={[
            [392, 167],
            [344, 169],
            [323, 190],
          ]}
        />
      </DiagramZone>
      <Caption y={460}>切得接近、单批适量，再用翻动轮换接触面</Caption>
    </>
  );
}
function WaterContact() {
  return (
    <>
      <Heading
        title="水煮把食材浸在液体里，水还会带走可溶物"
        sub="同样是湿热，汤汁是否要喝，会改变你对风味流失的判断"
      />
      <DiagramZone x={67} y={118} w={666} h={294} title="液体包围食材的剖面" hue="blue">
        <path d="M91 201 Q400 178 710 201 V388 H91Z" fill="#bad6ec" opacity={0.8} />
        <Slice x={400} y={281} wet />
        {[
          [255, 249],
          [548, 272],
          [324, 365],
          [491, 193],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5} fill="#c99e32" />
        ))}
        <Arrow
          points={[
            [298, 264],
            [260, 249],
          ]}
        />
        <Arrow
          points={[
            [500, 279],
            [540, 275],
          ]}
        />
        <Caption y={161}>热进入食材，可溶成分也可能进入汤中</Caption>
      </DiagramZone>
      <Caption y={460}>保留汤汁与倒掉煮水，是两种不同的风味去向</Caption>
    </>
  );
}
function Gentle() {
  return (
    <>
      <Heading title="滚得猛烈，不等于细嫩食材就会更好吃" sub="翻滚增加机械冲击，鱼片、蛋液等细嫩结构可能因此破碎" />
      <DiagramZone x={55} y={126} w={322} h={284} title="剧烈翻滚" hue="peach">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={106 + i * 53}
            cy={227 + (i % 2) * 73}
            r={14 + (i % 3) * 4}
            fill="#e7f1f9"
            stroke="#5c93bf"
            strokeWidth={2}
          />
        ))}
        <path
          d="M133 273 L180 252 L201 279 L179 300Z M238 311 L276 288 L296 312 L267 333Z"
          fill="#f8e9b7"
          stroke="#69503c"
          strokeWidth={2}
        />
        <Caption x={216} y={382}>
          碰撞、碎裂增多
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={126} w={322} h={284} title="温和保持湿热" hue="blue">
        <path d="M464 273 Q580 225 699 273 Q581 319 464 273Z" fill="#f8e9b7" stroke="#69503c" strokeWidth={2} />
        <circle cx={464} cy={347} r={6} fill="#e7f1f9" stroke="#5c93bf" />
        <circle cx={699} cy={197} r={5} fill="#e7f1f9" stroke="#5c93bf" />
        <Caption x={584} y={382}>
          减少不必要的翻动
        </Caption>
      </DiagramZone>
      <Caption y={460}>保形与安全熟化分开检查，温和加热也要达到相应内部要求</Caption>
    </>
  );
}
function Steam() {
  return (
    <>
      <Heading
        title="清蒸不让食材浸水，蒸汽在表面凝结放热"
        sub="蒸不是无水加热；食物表面会接触凝结水，也会流出自身汁液"
      />
      <DiagramZone x={75} y={118} w={650} h={294} title="蒸屉纵剖面" hue="blue">
        <Slice x={400} y={239} wet />
        <SlotTape x={171} y={313} cellH={28} cells={[{ text: "带孔蒸架：食物高于水面", w: 458, hue: "sage" }]} />
        <path d="M99 376 Q400 355 701 376" fill="none" stroke="#8eb8db" strokeWidth={15} />
        <Arrow
          points={[
            [206, 302],
            [206, 242],
            [287, 242],
          ]}
        />
        <Arrow
          points={[
            [594, 302],
            [594, 242],
            [513, 242],
          ]}
        />
        <circle cx={328} cy={239} r={4} fill="#5c93bf" />
        <circle cx={473} cy={238} r={4} fill="#5c93bf" />
      </DiagramZone>
      <Caption y={459}>摆放时保留蒸汽通路，厚块仍需检查中心</Caption>
    </>
  );
}
function SearFirst() {
  return (
    <>
      <Heading
        title="一块适合炖的肉，可以先处理香，再处理软"
        sub="先煎出表面褐变，再加入液体湿热熟化，两步解决不同问题"
      />
      <DiagramZone x={59} y={126} w={303} h={283} title="阶段一 · 表面褐变" hue="peach">
        <path d="M115 215 L282 199 L310 301 L133 320Z" fill="#b87952" stroke="#69503c" strokeWidth={3} />
        <path d="M139 234 L269 222 M147 262 L280 250 M155 289 L287 277" stroke="#d9a06c" strokeWidth={7} />
        <Caption x={210} y={380}>
          生成焦香，仍会失水
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [375, 267],
          [426, 267],
        ]}
      />
      <DiagramZone x={439} y={126} w={303} h={283} title="阶段二 · 湿热与时间" hue="blue">
        <path d="M462 249 Q589 233 719 249 V357 H462Z" fill="#bad6ec" />
        <path d="M493 246 L650 235 L675 305 L506 319Z" fill="#b87952" stroke="#69503c" strokeWidth={3} />
        <Caption x={590} y={380}>
          结缔组织逐渐软化
        </Caption>
      </DiagramZone>
      <Caption y={460}>煎香没有封住肉汁；是否适合久炖，仍由部位结构决定</Caption>
    </>
  );
}
function FinishDry() {
  return (
    <>
      <Heading title="煮软后再烤香，让厚块不必全程承受猛火" sub="先用湿热推进内部变化，沥干表面后再创造干热外层" />
      <Slice x={200} y={248} wet />
      <Caption x={200} y={366}>
        内部已接近目标软度
      </Caption>
      <Arrow
        points={[
          [312, 247],
          [369, 247],
        ]}
      />
      <DiagramZone x={389} y={126} w={354} h={285} title="沥干 → 干热收尾" hue="yellow">
        <Slice x={566} y={258} />
        <Arrow
          points={[
            [516, 187],
            [516, 162],
          ]}
        />
        <Arrow
          points={[
            [612, 187],
            [612, 162],
          ]}
        />
        <Caption x={566} y={381}>
          外层变干，颜色加深
        </Caption>
      </DiagramZone>
      <Caption y={460}>熟化后若表面仍裹满水，先沥干，再进入上色阶段</Caption>
    </>
  );
}
function StopByGoal() {
  return (
    <>
      <Heading title="停手看三个结果，不只盯钟表" sub="方法选对以后，还要知道当前阶段怎样算完成" />
      <ArtifactWindow x={65} y={119} w={670} h={294} title="分开验收每个目标" hue="sage">
        <StepBadge x={99} y={192} num={1} />
        <SlotTape
          x={128}
          y={169}
          cellH={44}
          cells={[
            { text: "外层", w: 110, hue: "yellow" },
            { text: "干湿 / 颜色 / 香气是否到位", w: 462 },
          ]}
        />
        <StepBadge x={99} y={283} num={2} />
        <SlotTape
          x={128}
          y={260}
          cellH={44}
          cells={[
            { text: "内部", w: 110, hue: "blue" },
            { text: "软硬与结构是否符合目标", w: 462 },
          ]}
        />
        <StepBadge x={99} y={374} num={3} />
        <SlotTape
          x={128}
          y={351}
          cellH={44}
          cells={[
            { text: "安全", w: 110, hue: "peach" },
            { text: "按食材测温，并执行所需时间要求", w: 462 },
          ]}
        />
      </ArtifactWindow>
      <Caption y={460}>香、软、安全不是同一个信号，逐项检查再离火</Caption>
    </>
  );
}
export const lessons: Lesson[] = [
  {
    id: "fd-ch05-guide",
    title: "本章导读",
    scene: "fd-ch05-guide",
    isOverview: true,
    steps: [
      {
        title: "一种食材，为什么不只对应一种做法？",
        lead: "选择方法，就是选择热与水接触食材的方式。",
        anchor: "先画出终点",
        points: [
          { label: "目标", text: "先确定表面与内部各想变成什么样" },
          { label: "环境", text: "再比较接触、干热和湿热的差异" },
          { label: "组合", text: "必要时用两个阶段完成不同目标" },
        ],
        takeaway: "开始加热前，写出希望获得的外层和内部状态。",
      },
    ],
  },
  {
    id: "fd-method-goal",
    title: "5.1 从目标选择干热",
    scene: "fd-method-goal",
    steps: [
      {
        title: "方法从终点倒推",
        lead: "干香外层与整体软化，要求不同水分环境。",
        anchor: "比较煎和烤",
        points: [
          { label: "外层", text: "干热更便于蒸发表面水和上色" },
          { label: "内部", text: "湿热可帮助吸水熟化与结构软化" },
        ],
        takeaway: "选做法先说清口感目标，不把菜名当成唯一答案。",
      },
      {
        title: "同是干热，接触分布也不同",
        lead: "煎偏重接触面，烤同时接收周围多路热。",
        anchor: "转动锅中菜",
        points: [
          { label: "煎", text: "接触面先上色，常需翻面" },
          { label: "烤", text: "体积、层位与烤盘影响各面受热" },
        ],
        takeaway: "平整薄片可煎，较大体积可考虑烤，均需检查内部。",
      },
      {
        title: "翻炒轮换接触，不负责消除过量装锅",
        lead: "切小与分散，是快炒均匀受热的前提。",
        anchor: "食材浸入水",
        points: [
          { label: "大小", text: "近似厚薄更容易同时到达目标" },
          { label: "运动", text: "翻动更换接触面，也帮助水汽离开" },
        ],
        takeaway: "先控制单批量和厚薄，再用翻炒调整受热。",
      },
    ],
  },
  {
    id: "fd-wet-heat",
    title: "5.2 水煮、温煮与蒸",
    scene: "fd-wet-heat",
    steps: [
      {
        title: "湿热会同时搬热和搬味",
        lead: "浸在液体中，热与可溶成分会发生交换。",
        anchor: "调小翻滚度",
        points: [
          { label: "传热", text: "流动的液体包围食材各面" },
          { label: "风味", text: "部分可溶成分会进入周围汤汁" },
        ],
        takeaway: "煮制前决定要保留汤汁还是倒水，避免误判风味去向。",
      },
      {
        title: "细嫩结构不需要无休止翻滚",
        lead: "猛烈沸腾会增加食材间的机械碰撞。",
        anchor: "离开水面蒸",
        points: [
          { label: "保形", text: "细嫩鱼片等需减少不必要的冲击" },
          { label: "熟化", text: "温和环境也仍需足够加热时间" },
        ],
        takeaway: "需要保形时调低翻滚强度，并按食材要求检查内部。",
      },
      {
        title: "蒸汽的水，也在参与传热",
        lead: "蒸汽到达较冷表面，凝结时释放热。",
        anchor: "先煎后炖看",
        points: [
          { label: "位置", text: "食物高于水面，避免浸没" },
          { label: "通路", text: "堆得太密会妨碍蒸汽接触" },
        ],
        takeaway: "蒸屉留通道，厚块检查中心，别只按蒸汽多少判断。",
      },
    ],
  },
  {
    id: "fd-combine",
    title: "5.3 组合方法与停手",
    scene: "fd-combine",
    steps: [
      {
        title: "先煎后炖，各自完成一个目标",
        lead: "褐变负责添香，湿热负责后续结构变化。",
        anchor: "先软再烤香",
        points: [
          { label: "前段", text: "干表面有利于褐变形成风味" },
          { label: "后段", text: "适合炖的部位用湿热与时间软化" },
        ],
        takeaway: "选富含结缔组织的部位做炖菜，煎香后再加液体。",
      },
      {
        title: "内部和外层，可以分阶段完成",
        lead: "先熟化再收干，能减少厚块外焦内硬。",
        anchor: "核对三种结果",
        points: [
          { label: "内部", text: "先用适合的湿热达到目标软度" },
          { label: "外层", text: "沥干后再用干热形成外壳" },
        ],
        takeaway: "组合做法切换时先检查干湿状态，不带满表面水直接求焦香。",
      },
      {
        title: "计时器提醒检查，不代替验收",
        lead: "外层、内部和安全，各自有检查办法。",
        anchor: "切好才好炒",
        points: [
          { label: "感官", text: "看颜色香气，检查软硬与汁液状态" },
          { label: "安全", text: "按食材类别使用食品温度计和所需时间" },
        ],
        takeaway: "一次完成三项检查，再决定离火、续煮或只收表面。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch05", title: "05 煎炒烤煮蒸的方法选择", swatch: "#e9c587", lessons };
export const pages: IllustrationPages = {
  "fd-ch05-guide": [{ label: "同一食材干香或湿软的选择入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-method-goal": [
    { label: "干香外壳和湿软内部的目标对照", render: () => <SurfaceTarget /> },
    { label: "煎的底部接触与烤的多路受热", render: () => <PanOven /> },
    { label: "锅面上食材轮换接触的翻炒路径", render: () => <SurfaceRoom /> },
  ],
  "fd-wet-heat": [
    { label: "浸水加热与可溶风味进入汤汁", render: () => <WaterContact /> },
    { label: "剧烈翻滚碎片与温和受热保形对比", render: () => <Gentle /> },
    { label: "蒸屉上食物与蒸汽凝结传热", render: () => <Steam /> },
  ],
  "fd-combine": [
    { label: "炖肉先煎香再湿热软化两个阶段", render: () => <SearFirst /> },
    { label: "土豆湿热熟化沥干后干热上色", render: () => <FinishDry /> },
    { label: "外层内部食品安全三项离火检查", render: () => <StopByGoal /> },
  ],
};
