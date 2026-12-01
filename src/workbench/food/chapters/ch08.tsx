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

function Leaf({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 27} ${y + 22} Q${x - 43} ${y - 31} ${x + 30} ${y - 32} Q${x + 42} ${y + 19} ${x - 27} ${y + 22}Z`}
        fill="#c2ddc0"
        stroke="#42533c"
        strokeWidth={2}
      />
      <path d={`M${x - 25} ${y + 20} L${x + 19} ${y - 22}`} stroke="#6a9e67" strokeWidth={2} />
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="偶尔做成一道菜，怎样变成稳定做好一顿饭？"
        sub="从一盘食物看到整餐搭配，再把条件、观察和改进记成能重做的配方"
      />
      <ellipse cx={400} cy={214} rx={216} ry={85} fill="#fff8eb" stroke="#69503c" strokeWidth={3} />
      <Leaf x={281} y={215} />
      <Leaf x={339} y={204} />
      <ellipse cx={457} cy={215} rx={58} ry={33} fill="#f8e9b7" stroke="#9b783b" strokeWidth={2} />
      <path d="M506 212 L564 193 L584 231 L526 247Z" fill="#d9a06c" stroke="#69503c" strokeWidth={2} />
      <Card x={54} y={351} w={212} h={65} title="一餐还缺哪种食物？" hue="sage" onClick={() => select?.("fd-meal")} />
      <Card
        x={294}
        y={351}
        w={212}
        h={65}
        title="配方要记录到多细？"
        hue="yellow"
        onClick={() => select?.("fd-recipe")}
      />
      <Card
        x={534}
        y={351}
        w={212}
        h={65}
        title="下次到底只改什么？"
        hue="blue"
        onClick={() => select?.("fd-repeat")}
      />
      <Caption y={460}>让机制服务于每天的一餐：吃得多样、做得从容、结果可复现</Caption>
    </>
  );
}
function OneDish() {
  return (
    <>
      <Heading
        title="一大盘吃饱了，不代表食物种类就齐了"
        sub="先看整餐有哪些食物，再看份量和个人食量；不靠菜名判断搭配"
      />
      <DiagramZone x={60} y={119} w={680} h={294} title="一餐观察 · 只有一大盘精白米饭" hue="yellow">
        <ellipse cx={400} cy={265} rx={215} ry={91} fill="#fff8eb" stroke="#69503c" strokeWidth={3} />
        <ellipse cx={400} cy={255} rx={165} ry={67} fill="#f8e9b7" />
        {Array.from({ length: 20 }, (_, i) => (
          <ellipse
            key={i}
            cx={279 + (i % 7) * 40}
            cy={224 + Math.floor(i / 7) * 28}
            rx={8}
            ry={3}
            fill="#fffdf9"
            transform={`rotate(-25 ${279 + (i % 7) * 40} ${224 + Math.floor(i / 7) * 28})`}
          />
        ))}
        <Caption y={387}>主食在场；蔬菜、蛋白质来源与其他食物还没安排</Caption>
      </DiagramZone>
      <Caption y={460}>先问少了哪类食物，再增加相应搭配，不用更大一碗饭补齐所有缺口</Caption>
    </>
  );
}
function AddGroups() {
  return (
    <>
      <Heading
        title="把整餐补完整，不必每样都另炒一大盘"
        sub="主食、蔬菜和蛋白质来源可以同盘，也可以用几道菜共同组成"
      />
      <DiagramZone x={59} y={122} w={682} h={291} title="同桌组合 · 按食量取用" hue="sage">
        <ellipse cx={213} cy={254} rx={108} ry={58} fill="#fff8eb" stroke="#69503c" strokeWidth={2} />
        <Leaf x={182} y={254} />
        <Leaf x={242} y={252} />
        <ellipse cx={446} cy={254} rx={87} ry={57} fill="#f8e9b7" stroke="#9b783b" strokeWidth={2} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={403 + i * 28} cy={253 + (i % 2) * 15} r={5} fill="#c9aa6d" />
        ))}
        <path d="M587 222 L675 207 L696 280 L604 293Z" fill="#e9d7b2" stroke="#69503c" strokeWidth={2} />
        <Caption x={213} y={378}>
          一份蔬菜
        </Caption>
        <Caption x={446} y={378}>
          含全谷的主食
        </Caption>
        <Caption x={641} y={378}>
          如豆腐、鱼或蛋
        </Caption>
      </DiagramZone>
      <Caption y={460}>这是一种搭配思路；具体食量还要看个人需要与一整天的饮食</Caption>
    </>
  );
}
function WholeDay() {
  return (
    <>
      <Heading
        title="把视野放到一天与一周，避免总吃同一组"
        sub="食物多样来自不同类别与类别内的变化，不是给同一菜换三种调料"
      />
      <ArtifactWindow x={64} y={118} w={672} h={296} title="日常选择轮换" hue="sage">
        <SlotTape
          x={89}
          y={172}
          cellH={43}
          cells={[
            { text: "主食", w: 112, hue: "yellow" },
            { text: "米饭、面食中逐步搭配全谷杂豆", w: 510 },
          ]}
        />
        <SlotTape
          x={89}
          y={237}
          cellH={43}
          cells={[
            { text: "蔬果", w: 112, hue: "sage" },
            { text: "换颜色和种类，水果不靠果汁替代", w: 510 },
          ]}
        />
        <SlotTape
          x={89}
          y={302}
          cellH={43}
          cells={[
            { text: "蛋白来源", w: 112, hue: "peach" },
            { text: "豆制品、鱼、禽、蛋等轮换搭配", w: 510 },
          ]}
        />
        <Caption y={390}>同时安排奶类等食物与白水，少靠高盐调料和含糖饮料补满足感</Caption>
      </ArtifactWindow>
      <Caption y={460}>先从每餐补一份蔬菜、主食加入一种全谷开始建立习惯</Caption>
    </>
  );
}
function VagueRecipe() {
  return (
    <>
      <Heading title="少许、一会儿、差不多，留下了太多猜测" sub="能复现的配方要描述条件，不只记录最后加了哪种调料" />
      <ArtifactWindow x={60} y={125} w={303} h={284} title="第一次的记忆" hue="paper">
        <Caption x={211} y={199}>
          一把菜
        </Caption>
        <Caption x={211} y={252}>
          一点油
        </Caption>
        <Caption x={211} y={305}>
          大火炒一会儿
        </Caption>
        <Caption x={211} y={378}>
          这次碰巧好吃
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [374, 267],
          [425, 267],
        ]}
      />
      <ArtifactWindow x={438} y={125} w={303} h={284} title="第二次遇到的差异" hue="peach">
        <Caption x={589} y={199}>
          换了更大的把
        </Caption>
        <Caption x={589} y={252}>
          换了更薄的锅
        </Caption>
        <Caption x={589} y={305}>
          食材刚从冰箱取出
        </Caption>
        <Caption x={589} y={378}>
          同样计时却水多不香
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>把容易波动的条件写出来，别让下一次继续猜你的手势</Caption>
    </>
  );
}
function Measured() {
  return (
    <>
      <Heading
        title="记录的重点，是能改变结果的条件"
        sub="拿一份快炒蔬菜做例子：份量、厚度、表面水和单批量都值得留下"
      />
      <ArtifactWindow x={64} y={119} w={672} h={294} title="厨房配方卡 · 条件与停手信号" hue="yellow">
        <StepBadge x={98} y={182} num={1} />
        <SlotTape
          x={127}
          y={160}
          cellH={42}
          cells={[
            { text: "原料条件", w: 125, hue: "sage" },
            { text: "食材称重、切法、表面沥干程度", w: 447 },
          ]}
        />
        <StepBadge x={98} y={247} num={2} />
        <SlotTape
          x={127}
          y={225}
          cellH={42}
          cells={[
            { text: "设备与用量", w: 125, hue: "yellow" },
            { text: "锅具、单批份量、油盐实测量", w: 447 },
          ]}
        />
        <StepBadge x={98} y={312} num={3} />
        <SlotTape
          x={127}
          y={290}
          cellH={42}
          cells={[
            { text: "操作顺序", w: 125, hue: "peach" },
            { text: "先下什么、何时翻动、何时校味", w: 447 },
          ]}
        />
        <StepBadge x={98} y={377} num={4} />
        <SlotTape
          x={127}
          y={355}
          cellH={36}
          cells={[
            { text: "观察终点", w: 125, hue: "blue" },
            { text: "出水、上色、软硬与香气", w: 447 },
          ]}
        />
      </ArtifactWindow>
      <Caption y={460}>同时记大致时长和可见变化，让下一次知道何时开始检查</Caption>
    </>
  );
}
function DoubleBatch() {
  return (
    <>
      <Heading
        title="份量翻倍，不代表同一锅照样装满就行"
        sub="总配方可以按人数换算，但锅的接触面积和蒸发空间没有同时翻倍"
      />
      <DiagramZone x={57} y={126} w={321} h={284} title="原来一批" hue="yellow">
        <ellipse cx={217} cy={263} rx={122} ry={75} fill="#eee3d3" stroke="#69503c" strokeWidth={2} />
        <Leaf x={173} y={266} />
        <Leaf x={256} y={267} />
        <Caption x={217} y={379}>
          可用锅面与空隙足够
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={126} w={321} h={284} title="翻倍后分两批" hue="sage">
        <SlotTape x={455} y={188} cellH={49} cells={[{ text: "第一批", w: 256, hue: "yellow" }]} />
        <Arrow
          points={[
            [583, 242],
            [583, 281],
          ]}
        />
        <SlotTape x={455} y={286} cellH={49} cells={[{ text: "第二批", w: 256, hue: "sage" }]} />
        <Caption x={583} y={379}>
          保留相近的单批条件
        </Caption>
      </DiagramZone>
      <Caption y={460}>人数变化时，分别调整总食材量与单次装锅量</Caption>
    </>
  );
}
function Compare() {
  return (
    <>
      <Heading
        title="把失败现场放回机制里，先选最可能的一项"
        sub="例如同一锅蔬菜总出水：先核对表面干湿、装锅量和锅的恢复速度"
      />
      <DiagramZone x={61} y={123} w={678} h={290} title="这次记录：下锅后大量积水" hue="blue">
        <Leaf x={214} y={250} />
        <Leaf x={311} y={263} />
        <Leaf x={407} y={246} />
        <path d="M109 323 Q284 294 458 323" fill="none" stroke="#8eb8db" strokeWidth={16} />
        <Caption x={285} y={379}>
          目标是炒香，现场却持续水汪汪
        </Caption>
        <Card x={510} y={185} w={199} h={52} title="先核对沥干程度" hue="blue" />
        <Card x={510} y={264} w={199} h={52} title="再核对单批份量" hue="yellow" />
        <Caption x={609} y={379}>
          选一个主要变量
        </Caption>
      </DiagramZone>
      <Caption y={460}>先读现场，再改动作；不要同时换锅、加油、切薄、少装而失去判断</Caption>
    </>
  );
}
function OneVariable() {
  return (
    <>
      <Heading title="下一次只减少单批量，其余尽量保持一致" sub="做一轮清楚的对照，才能判断改变是否帮助了当前问题" />
      <ArtifactWindow x={58} y={126} w={320} h={283} title="原条件" hue="paper">
        <SlotTape x={82} y={183} cellH={42} cells={[{ text: "同样食材与锅", w: 272 }]} />
        <SlotTape x={82} y={249} cellH={42} cells={[{ text: "较大单批量", w: 272, hue: "peach" }]} />
        <Caption x={218} y={378}>
          记录积水与上色
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={423} y={126} w={320} h={283} title="下次对照" hue="sage">
        <SlotTape x={447} y={183} cellH={42} cells={[{ text: "同样切法、干湿与火力", w: 272 }]} />
        <SlotTape x={447} y={249} cellH={42} cells={[{ text: "较小单批量", w: 272, hue: "yellow" }]} />
        <Caption x={583} y={378}>
          比较是否更快收干
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>一次对照只能帮助判断这一组条件；稳定重做后再扩大份量或换锅</Caption>
    </>
  );
}
function Transfer() {
  return (
    <>
      <Heading
        title="从一道菜带走一条规律，下道菜就少猜一点"
        sub="把整本书收成四个厨房问题：热怎么到、水怎么走、结构怎么变、入口缺什么"
      />
      <ArtifactWindow x={64} y={118} w={672} h={296} title="每次开火前后，都能重新问的四件事" hue="sage">
        <SlotTape
          x={89}
          y={168}
          cellH={42}
          cells={[
            { text: "热", w: 92, hue: "peach" },
            { text: "厚薄、接触面与内部检查", w: 530 },
          ]}
        />
        <SlotTape
          x={89}
          y={228}
          cellH={42}
          cells={[
            { text: "水", w: 92, hue: "blue" },
            { text: "沥干、蒸发、留汤与分批", w: 530 },
          ]}
        />
        <SlotTape
          x={89}
          y={288}
          cellH={42}
          cells={[
            { text: "结构", w: 92, hue: "yellow" },
            { text: "蛋白质、淀粉、纤维与乳滴", w: 530 },
          ]}
        />
        <SlotTape
          x={89}
          y={348}
          cellH={42}
          cells={[
            { text: "入口", w: 92, hue: "sage" },
            { text: "整餐搭配、香味口感与安全处理", w: 530 },
          ]}
        />
      </ArtifactWindow>
      <Caption y={460}>先用机制找到该改的条件，再靠记录让改变留得下来</Caption>
    </>
  );
}
export const lessons: Lesson[] = [
  {
    id: "fd-ch08-guide",
    title: "本章导读",
    scene: "fd-ch08-guide",
    isOverview: true,
    steps: [
      {
        title: "把厨房机制变成每天能用的本领",
        lead: "搭配、记录与对照，让偶然成功更可复现。",
        anchor: "看看整餐缺什么",
        points: [
          { label: "整餐", text: "从食物类别与日常多样性检查搭配" },
          { label: "配方", text: "把会影响结果的条件写清楚" },
          { label: "改进", text: "一次只改一个主要变量" },
        ],
        takeaway: "选一道常做的简单菜，记录条件、现场变化和最终一口。",
      },
    ],
  },
  {
    id: "fd-meal",
    title: "8.1 从一道菜看到整餐",
    scene: "fd-meal",
    steps: [
      {
        title: "吃饱与搭配完整，是两件相关的事",
        lead: "先检查整餐类别，再按个人需要安排食量。",
        anchor: "补上缺少类别",
        points: [
          { label: "观察", text: "一大盘单类食物不等于多样搭配" },
          { label: "整体", text: "还要看一整天与长期的饮食模式" },
        ],
        takeaway: "摆饭时先检查主食、蔬菜和蛋白质来源是否已安排。",
      },
      {
        title: "同盘同桌，都可以把整餐补完整",
        lead: "不同类别互相搭配，不必每类都做一大盘。",
        anchor: "把一天连起来",
        points: [
          { label: "主食", text: "适当搭配全谷杂豆" },
          { label: "搭配", text: "增加蔬菜，并安排豆制品鱼蛋等来源" },
        ],
        takeaway: "从现有食物补缺口，按食量取用，避免为凑菜数做太多。",
      },
      {
        title: "多样性来自长期轮换",
        lead: "不同类别与类别内变化，共同组成日常饮食。",
        anchor: "把模糊配方摊开",
        points: [
          { label: "日常", text: "蔬果、全谷大豆、奶类等都要安排" },
          { label: "选择", text: "少盐少油，少含糖饮料，多用白水" },
        ],
        takeaway: "先建立餐餐有蔬菜的习惯，再逐步丰富全谷和蛋白质来源。",
      },
    ],
  },
  {
    id: "fd-recipe",
    title: "8.2 把菜谱变成可复现条件",
    scene: "fd-recipe",
    steps: [
      {
        title: "模糊动作藏着许多未写出的条件",
        lead: "同一句大火快炒，可能对应不同锅与份量。",
        anchor: "记录关键条件",
        points: [
          { label: "起点", text: "食材厚度、初温、干湿都可能变化" },
          { label: "设备", text: "同样火力档位不代表同样受热" },
        ],
        takeaway: "先记会变的条件，不把手势和记忆当完整配方。",
      },
      {
        title: "记录条件，也记录检查终点",
        lead: "原料、设备、顺序与现场变化要连在一起。",
        anchor: "人数翻倍怎么办",
        points: [
          { label: "可量", text: "食材量、油盐量与单批量尽量明确" },
          { label: "可看", text: "把上色、出水、软硬和香气写具体" },
        ],
        takeaway: "用大致时长提醒检查，用实际状态决定何时结束这一阶段。",
      },
      {
        title: "放大配方，先保留单批烹调条件",
        lead: "食材翻倍时，锅面和蒸发空间没有翻倍。",
        anchor: "从现场找变量",
        points: [
          { label: "总量", text: "按人数调整整顿饭的食材" },
          { label: "单批", text: "分批维持相近接触和排水条件" },
        ],
        takeaway: "加人数先考虑分批，别把全部食材一起塞进原来的锅。",
      },
    ],
  },
  {
    id: "fd-repeat",
    title: "8.3 单变量复盘与迁移",
    scene: "fd-repeat",
    steps: [
      {
        title: "先观察，再选择一个主要解释",
        lead: "把出水、焦糊或分层映射回具体机制。",
        anchor: "只改一次装锅量",
        points: [
          { label: "现场", text: "用可见变化描述问题" },
          { label: "候选", text: "列出干湿、份量等可能影响条件" },
        ],
        takeaway: "这次只挑一个最可能影响结果、又容易控制的变量。",
      },
      {
        title: "清楚的对照，比一口气全改更能学到东西",
        lead: "保留其余条件，观察一个改变带来的差别。",
        anchor: "带走四个问题",
        points: [
          { label: "保持", text: "食材、锅、切法、干湿与火力尽量接近" },
          { label: "比较", text: "看积水、上色和最终口感是否改善" },
        ],
        takeaway: "稳定重做后再扩份量、换锅或换食材，避免一次跨太多条件。",
      },
      {
        title: "让每次下厨都积累一条可迁移的判断",
        lead: "理解机制再记录条件，经验才容易带到下一道菜。",
        anchor: "回看厨房起点",
        points: [
          { label: "做之前", text: "检查目标、搭配、工具和安全流程" },
          { label: "做之后", text: "记录热水结构与入口体验的对应变化" },
        ],
        takeaway: "用一条具体的下次改动结束复盘，再带着它重做同一道菜。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch08", title: "08 配餐与复现一道菜", swatch: "#d5c7ea", lessons };
export const pages: IllustrationPages = {
  "fd-ch08-guide": [{ label: "整餐搭配配方记录与单变量对照入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-meal": [
    { label: "只有大盘米饭的整餐类别缺口", render: () => <OneDish /> },
    { label: "蔬菜含全谷主食与豆腐等蛋白来源的同桌搭配", render: () => <AddGroups /> },
    { label: "主食蔬果蛋白来源长期轮换", render: () => <WholeDay /> },
  ],
  "fd-recipe": [
    { label: "模糊手势与第二次不同条件对照", render: () => <VagueRecipe /> },
    { label: "记录食材设备操作与终点的厨房配方", render: () => <Measured /> },
    { label: "配方翻倍后保留单批条件分两锅", render: () => <DoubleBatch /> },
  ],
  "fd-repeat": [
    { label: "蔬菜出水现场与干湿装锅量候选解释", render: () => <Compare /> },
    { label: "保持锅具切法干湿只减少单批量的对照", render: () => <OneVariable /> },
    { label: "热水结构入口四个可迁移厨房问题", render: () => <Transfer /> },
  ],
};
