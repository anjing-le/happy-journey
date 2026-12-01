import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "ft-ch08-guide",
    title: "本章导读",
    scene: "ft-ch08-guide",
    isOverview: true,
    steps: [
      {
        title: "测量反馈与长期坚持",
        lead: "可靠反馈来自可比记录，长期行动来自可行安排。",
        anchor: "先查测量条件",
        points: [
          {
            label: "让记录能够比较",
            text: "固定工具和任务条件，才有依据解释数字变化",
          },
          {
            label: "选择真正有用的指标",
            text: "过程与结果分别记录，指标要回答目标问题",
          },
          {
            label: "把坚持做得容易一些",
            text: "缩小门槛并准备替代方案，让中断后仍能继续",
          },
        ],
        takeaway: "保留少量有用指标，每次只调整一个主要问题。",
      },
    ],
  },
  {
    id: "ft-ch08-measure",
    title: "8.1 让记录能够比较",
    scene: "ft-ch08-measure",
    steps: [
      {
        title: "工具和条件变了，数字也可能变",
        lead: "比较前，先确认测量时机、工具和任务一致。",
        takeaway: "称重尽量固定同一秤、地点、时间与相近衣着。",
        anchor: "排成多次记录",
        points: [
          {
            label: "身体",
            text: "进食、饮水与排泄会影响短期体重",
          },
          {
            label: "训练",
            text: "动作范围与节奏改变，也会改变成绩",
          },
        ],
      },
      {
        title: "把多次记录排开，再看方向",
        lead: "单次上下跳动和长期变化，需要分开观察。",
        takeaway: "在相近条件下规律记录，避免追着一天的读数改计划。",
        anchor: "检查变化条件",
        points: [
          {
            label: "趋势",
            text: "多次相近条件的数据更能反映变化方向",
          },
          {
            label: "频率",
            text: "选择适合目标与情绪负担的记录节奏",
          },
        ],
      },
      {
        title: "变化出现后，先看比较条件",
        lead: "成绩增加可能来自能力，也可能来自任务变简单。",
        takeaway: "先核对器械、范围、节奏和用力程度，再判断进步。",
        anchor: "拆开过程结果",
        points: [
          {
            label: "可比",
            text: "同条件记录更值得比较",
          },
          {
            label: "边界",
            text: "没有足够记录时先保留判断，不急着宣布有效或无效",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch08-metrics",
    title: "8.2 选择真正有用的指标",
    scene: "ft-ch08-metrics",
    steps: [
      {
        title: "有没有照做，与目标有没有变好，分别看",
        lead: "行为记录说明执行，表现指标说明目标能力变化。",
        takeaway: "同时留下一项执行记录和一项对应目标的表现记录。",
        anchor: "让指标贴目标",
        points: [
          {
            label: "过程",
            text: "训练天数、实际活动分钟等帮助检查执行",
          },
          {
            label: "结果",
            text: "同任务的控制、承重或持续能力帮助检查效果",
          },
        ],
      },
      {
        title: "目标不同，值得追踪的指标也不同",
        lead: "肌力、心肺与生活体验不能被体重一个数字包办。",
        takeaway: "每个主要目标只选少量相关、能重复观察的指标。",
        anchor: "根据证据调整",
        points: [
          {
            label: "力量",
            text: "相同动作条件下的完成表现",
          },
          {
            label: "耐力",
            text: "相同路线或持续任务下的呼吸与用力感",
          },
        ],
      },
      {
        title: "先判断问题在哪，再改变计划",
        lead: "执行困难与已经执行却没改善，需要不同调整。",
        takeaway: "先检查实际完成情况，再检查剂量、恢复和观察条件。",
        anchor: "缩小启动门槛",
        points: [
          {
            label: "未执行",
            text: "减少门槛，调整时段与任务大小",
          },
          {
            label: "已执行",
            text: "用相近条件的多次表现判断是否需要调整刺激",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch08-habit",
    title: "8.3 把坚持做得容易一些",
    scene: "ft-ch08-habit",
    steps: [
      {
        title: "任务太大，开始就变得很难",
        lead: "先做一个能重复完成的版本，比等待完美条件更有用。",
        takeaway: "把下一次行动写成具体时段、地点和小任务。",
        anchor: "让环境帮一把",
        points: [
          {
            label: "明确",
            text: "模糊的多运动，很难接到真实日程",
          },
          {
            label: "起点",
            text: "缩小任务仍保留与目标有关的行动",
          },
        ],
      },
      {
        title: "把常见障碍的替代方案提前准备",
        lead: "方便的环境和喜欢的活动，能降低持续行动的阻力。",
        takeaway: "为天气、加班等常见变化各准备一个可行替代。",
        anchor: "中断之后重启",
        points: [
          {
            label: "环境",
            text: "器材与活动地点越容易接近，启动越方便",
          },
          {
            label: "选择",
            text: "替代活动也要匹配当前能力与身体状态",
          },
        ],
      },
      {
        title: "中断以后，重启也是长期计划的一部分",
        lead: "长期坚持允许调整，不要求从不漏练。",
        takeaway: "回到可完成的小任务，重新记录，再逐渐推进。",
        anchor: "回到训练起点",
        points: [
          {
            label: "复盘",
            text: "先找实际障碍，不把一次中断解释成个人失败",
          },
          {
            label: "循环",
            text: "目标、安排、行动与反馈会随着生活持续更新",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch08",
  title: "08 测量反馈与长期坚持",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="测量反馈与长期坚持"
        sub="记录不是用来评分自己，而是帮助选择下一步"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="数字每天变，究竟有没有进步？"
        hue="blue"
        onClick={select ? () => select("ft-ch08-measure") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="体重没变，就等于这周白练了吗？"
        hue="yellow"
        onClick={select ? () => select("ft-ch08-metrics") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="计划总被打断，是不是只能更自律？"
        hue="sage"
        onClick={select ? () => select("ft-ch08-habit") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="两个读数，先确认是不是同一种测量"
        sub="小林用不同条件的结果，判断自己一夜之间变重了"
      />
      <DiagramZone x={61} y={114} w={310} h={288} title="第一次" hue="blue">
        <SlotTape
          x={85}
          y={169}
          cells={[
            { text: "早晨", w: 130, hue: "blue" },
            { text: "同一台秤", w: 130 },
          ]}
        />
        <Caption x={216} y={282}>
          相近衣着与测量条件
        </Caption>
        <Caption x={216} y={367}>
          保留这个条件作为起点
        </Caption>
      </DiagramZone>
      <DiagramZone x={427} y={114} w={310} h={288} title="第二次" hue="peach">
        <SlotTape
          x={451}
          y={169}
          cells={[
            { text: "晚餐之后", w: 130, hue: "peach" },
            { text: "换一台秤", w: 130 },
          ]}
        />
        <Caption x={582} y={282}>
          时机和工具同时改变
        </Caption>
        <Caption x={582} y={367}>
          不能直接归因于脂肪增加
        </Caption>
      </DiagramZone>
      <Caption y={459}>先让工具与条件接近，再解释数字的差异</Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="让多个记录，替一次波动补上上下文"
        sub="小林在相近条件下，连续几次留下的体重记录"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={288}
        title="按时间排列的读数"
        hue="blue"
      >
        <Arrow
          points={[
            [113, 342],
            [688, 342],
          ]}
        />
        <Arrow
          points={[
            [113, 342],
            [113, 166],
          ]}
        />
        <path
          d="M 158 214 L 254 250 L 350 223 L 446 284 L 542 269 L 638 307"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        {[
          [158, 214],
          [254, 250],
          [350, 223],
          [446, 284],
          [542, 269],
          [638, 307],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r={6}
              fill="#bad6ec"
              stroke="#231f1d"
              strokeWidth={2}
            />
            <text x={x} y={y - 17} textAnchor="middle" fontSize={13}>
              {["70.4", "70.1", "70.3", "69.8", "69.9", "69.6"][i]}
            </text>
          </g>
        ))}
        <Caption x={160} y={178}>
          kg
        </Caption>
        <Caption x={399} y={377}>
          第 1 次 → 第 6 次
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        观察相近条件下的方向，不为一个反弹读数立即加练或少吃
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="次数变多，先检查任务有没有变"
        sub="一个看起来进步的成绩，也可能换了完成方式"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={677}
        h={287}
        title="同一动作的记录回查"
        hue="yellow"
      >
        <SlotTape
          x={87}
          y={168}
          cells={[
            { text: "之前", w: 150 },
            { text: "8 次", w: 125, hue: "blue" },
            { text: "完整且可控", w: 340, hue: "sage" },
          ]}
        />
        <SlotTape
          x={87}
          y={235}
          cells={[
            { text: "这次", w: 150 },
            { text: "12 次", w: 125, hue: "yellow" },
            { text: "范围明显缩短", w: 340, hue: "peach" },
          ]}
        />
        <Caption y={339}>先恢复相同完成标准，再比较次数与用力感</Caption>
        <Caption y={378}>器械、范围、节奏与停止条件，都可能影响成绩</Caption>
      </ArtifactWindow>
      <Caption y={459}>
        条件不同的成绩仍可记录，但不要直接当成同一任务的能力提升
      </Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="一份记录，分别回答做了没有与变好没有"
        sub="小林的目标是更轻松地走完回家坡路"
      />
      <DiagramZone x={61} y={114} w={310} h={288} title="执行记录" hue="yellow">
        <SlotTape
          x={85}
          y={170}
          cells={[
            { text: "计划活动", w: 130 },
            { text: "实际完成", w: 130, hue: "yellow" },
          ]}
        />
        <Caption x={216} y={280}>
          活动分钟与练习日期
        </Caption>
        <Caption x={216} y={366}>
          回答：安排有没有落地
        </Caption>
      </DiagramZone>
      <DiagramZone x={427} y={114} w={310} h={288} title="表现记录" hue="sage">
        <SlotTape
          x={451}
          y={170}
          cells={[
            { text: "同一路线", w: 130 },
            { text: "相近节奏", w: 130, hue: "sage" },
          ]}
        />
        <Caption x={582} y={280}>
          呼吸与全身用力感
        </Caption>
        <Caption x={582} y={366}>
          回答：目标任务是否更从容
        </Caption>
      </DiagramZone>
      <Caption y={459}>按时完成值得保留，但目标能力的变化仍要另外观察</Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="只留和当前目标有关的几个指标"
        sub="健身不必把每个能测的数字都变成任务"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={677}
        h={287}
        title="目标与观察点对应"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={167}
          cells={[
            { text: "想搬物更稳", w: 205, hue: "yellow" },
            { text: "相同动作条件下的控制与承重", w: 410 },
          ]}
        />
        <SlotTape
          x={87}
          y={234}
          cells={[
            { text: "想走坡不那么累", w: 205, hue: "blue" },
            { text: "相同路线节奏下的呼吸与用力感", w: 410 },
          ]}
        />
        <SlotTape
          x={87}
          y={301}
          cells={[
            { text: "想建立活动规律", w: 205, hue: "sage" },
            { text: "实际完成与中断的具体原因", w: 410 },
          ]}
        />
        <Caption y={379}>体重是其中一种信息，不是所有目标的总成绩</Caption>
      </ArtifactWindow>
      <Caption y={459}>指标少一些、相关一些，比较更容易保持一致</Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="没有改善，先分清卡在执行还是安排"
        sub="相似的结果，可能需要不同的下一步"
      />
      <Card
        x={224}
        y={108}
        w={352}
        h={65}
        title="目标暂时没有明显改善"
        hue="yellow"
      />
      <Arrow
        points={[
          [285, 179],
          [285, 219],
          [216, 219],
          [216, 247],
        ]}
      />
      <Arrow
        points={[
          [515, 179],
          [515, 219],
          [582, 219],
          [582, 247],
        ]}
      />
      <DiagramZone
        x={61}
        y={266}
        w={310}
        h={137}
        title="多数安排没有完成"
        hue="peach"
      >
        <Caption x={216} y={317}>
          先找时间与启动障碍
        </Caption>
        <Caption x={216} y={375}>
          缩小任务，增加可执行性
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={427}
        y={266}
        w={310}
        h={137}
        title="安排已稳定完成"
        hue="sage"
      >
        <Caption x={582} y={317}>
          先核对条件、刺激与恢复
        </Caption>
        <Caption x={582} y={375}>
          再选一项最有依据的调整
        </Caption>
      </DiagramZone>
      <Caption y={459}>记录不足或观察条件变化大时，先补齐比较依据</Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="让下一次行动，小到能接进真实日程"
        sub="从模糊愿望走到一个能开始的任务"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={677}
        h={126}
        title="原来的愿望"
        hue="yellow"
      >
        <Caption y={191}>以后要多运动，有空再去健身</Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 246],
          [400, 285],
        ]}
      />
      <ArtifactWindow
        x={61}
        y={301}
        w={677}
        h={101}
        title="下一次具体行动"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={348}
          cells={[
            { text: "明天午饭后", w: 205, hue: "blue" },
            { text: "楼下方便的步道", w: 205, hue: "sage" },
            { text: "先走一小段", w: 205, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={459}>开始后再逐渐扩展，不必等有整块空闲才算行动</Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="把障碍的替代方案，提前放在旁边"
        sub="方案跟着条件变化，目标仍然保留"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={288}
        title="常见变化与可行替代"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={169}
          cells={[
            { text: "下雨或炎热", w: 205, hue: "peach" },
            { text: "凉爽室内的合适活动", w: 410, hue: "sage" },
          ]}
        />
        <SlotTape
          x={87}
          y={236}
          cells={[
            { text: "临时加班", w: 205, hue: "peach" },
            { text: "缩短任务，另选真实空闲时段", w: 410, hue: "sage" },
          ]}
        />
        <SlotTape
          x={87}
          y={303}
          cells={[
            { text: "出门准备麻烦", w: 205, hue: "peach" },
            { text: "提前备好用品，选方便的地点", w: 410, hue: "sage" },
          ]}
        />
        <Caption y={380}>更方便、更喜欢、当前能做到，才更容易重复发生</Caption>
      </DiagramZone>
      <Caption y={459}>身体异常需要停止与处理，不能用替代活动继续硬撑</Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="中断以后，也能从这里继续"
        sub="让记录帮你调整，不把一次漏练变成放弃整段计划"
      />
      <Card
        x={73}
        y={118}
        w={240}
        h={70}
        title="看清这次真实障碍"
        hue="peach"
      />
      <Card
        x={485}
        y={118}
        w={240}
        h={70}
        title="选择能兑现的小任务"
        hue="yellow"
      />
      <Arrow
        points={[
          [319, 153],
          [479, 153],
        ]}
      />
      <Card
        x={485}
        y={329}
        w={240}
        h={70}
        title="重新行动并留下记录"
        hue="sage"
      />
      <Card x={73} y={329} w={240} h={70} title="根据反馈逐渐调整" hue="blue" />
      <Arrow
        points={[
          [605, 194],
          [605, 323],
        ]}
      />
      <Arrow
        points={[
          [479, 364],
          [319, 364],
        ]}
      />
      <Arrow
        points={[
          [193, 323],
          [193, 194],
        ]}
      />
      <Caption y={264}>从目标出发，经过行动与反馈，再回到下一轮安排</Caption>
      <Caption y={459}>
        长期规律由许多次继续组成，不需要一段从不中断的完美记录
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch08-guide": [
    {
      label: "测量反馈与长期坚持问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch08-measure": [
    {
      label: "工具和条件变了，数字也可能变",
      canvas: "2d",
      render: () => <A />,
    },
    { label: "把多次记录排开，再看方向", canvas: "2d", render: () => <B /> },
    { label: "变化出现后，先看比较条件", canvas: "2d", render: () => <C /> },
  ],
  "ft-ch08-metrics": [
    {
      label: "有没有照做，与目标有没有变好，分别看",
      canvas: "2d",
      render: () => <D />,
    },
    {
      label: "目标不同，值得追踪的指标也不同",
      canvas: "2d",
      render: () => <E />,
    },
    { label: "先判断问题在哪，再改变计划", canvas: "2d", render: () => <F /> },
  ],
  "ft-ch08-habit": [
    { label: "任务太大，开始就变得很难", canvas: "2d", render: () => <G /> },
    {
      label: "把常见障碍的替代方案提前准备",
      canvas: "2d",
      render: () => <H />,
    },
    {
      label: "中断以后，重启也是长期计划的一部分",
      canvas: "2d",
      render: () => <I />,
    },
  ],
};
