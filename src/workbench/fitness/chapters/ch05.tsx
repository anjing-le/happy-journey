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
    id: "ft-ch05-guide",
    title: "本章导读",
    scene: "ft-ch05-guide",
    isOverview: true,
    steps: [
      {
        title: "完整计划与渐进",
        lead: "计划要匹配目标、可用时间与身体的反馈。",
        anchor: "先找真实空闲",
        points: [
          {
            label: "把训练排进生活",
            text: "活动类型分别安排，时间分配服从目标与生活",
          },
          {
            label: "找到渐进依据",
            text: "增加要求应建立在当前动作稳定完成的基础上",
          },
          {
            label: "让计划能调整",
            text: "出现中断或持续疲劳时，调整比追赶日程更重要",
          },
        ],
        takeaway: "先排能兑现的安排，再根据记录逐步推进。",
      },
    ],
  },
  {
    id: "ft-ch05-week",
    title: "5.1 把训练排进生活",
    scene: "ft-ch05-week",
    steps: [
      {
        title: "先找时间窗口，再往里装训练",
        lead: "能够反复兑现的安排，才有机会累积适应。",
        takeaway: "先圈出真实空闲时段，再选方便完成的活动。",
        anchor: "填入两类活动",
        points: [
          {
            label: "现实",
            text: "通勤、照护和睡眠都占用一天",
          },
          {
            label: "起点",
            text: "从当前能持续完成的少量活动开始",
          },
        ],
      },
      {
        title: "有氧与肌力，分别排进一周",
        lead: "不同目标需要的活动类型，不能互相自动抵账。",
        takeaway: "在周历分别标出有氧分钟和主要肌群训练日。",
        anchor: "检查一周覆盖",
        points: [
          {
            label: "有氧",
            text: "可分段积累，不要求每天一次做完",
          },
          {
            label: "肌力",
            text: "主要肌群强化另行安排，逐渐建立规律",
          },
        ],
      },
      {
        title: "把周历当作检查覆盖的工具",
        lead: "日程完整还要看动作覆盖、强度和恢复。",
        takeaway: "逐项检查安排是否符合自己的目标和可用精力。",
        anchor: "保留可比起点",
        points: [
          {
            label: "组合",
            text: "腿髋、推拉与躯干等需求避免长期遗漏",
          },
          {
            label: "调整",
            text: "具体分配随经验、能力和身体状况改变",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch05-advance",
    title: "5.2 找到渐进依据",
    scene: "ft-ch05-advance",
    steps: [
      {
        title: "先确定什么叫稳定完成",
        lead: "同一个动作，完成标准一致，记录才有比较意义。",
        takeaway: "写下动作、范围、重量、次数和停止条件。",
        anchor: "核对增加条件",
        points: [
          {
            label: "条件",
            text: "借力或缩短范围会改变任务本身",
          },
          {
            label: "记录",
            text: "每组实际完成数与用力感比计划数更有用",
          },
        ],
      },
      {
        title: "当前要求完成得稳，才考虑增加",
        lead: "日历翻到下一周，不代表身体已经准备好。",
        takeaway: "先比较几次完成质量，再决定维持还是增加。",
        anchor: "实施单项渐进",
        points: [
          {
            label: "观察",
            text: "动作与用力感在相近条件下是否稳定",
          },
          {
            label: "边界",
            text: "疼痛、状态变差时先处理原因，不照表加码",
          },
        ],
      },
      {
        title: "挑一个小变化，观察它的后果",
        lead: "每次改变越多，越难判断负担来自哪里。",
        takeaway: "优先调整一个要求，下一次再比较表现。",
        anchor: "计划遇到变化",
        points: [
          {
            label: "选项",
            text: "重量、次数、时间或难度都可以渐进",
          },
          {
            label: "反馈",
            text: "无法保持控制时，回到可完成的要求",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch05-adjust",
    title: "5.3 让计划能调整",
    scene: "ft-ch05-adjust",
    steps: [
      {
        title: "漏掉一次，不必把整周挤在明天",
        lead: "集中补课可能打乱恢复，也让下一次更难坚持。",
        takeaway: "重新安排剩余时段，必要时缩小这一周的任务。",
        anchor: "发现持续疲劳",
        points: [
          {
            label: "保留",
            text: "先保留最符合目标的核心活动",
          },
          {
            label: "恢复",
            text: "避免把原本分开的高负担练习突然叠加",
          },
        ],
      },
      {
        title: "持续掉表现时，计划要主动让步",
        lead: "减量可以降低总量、强度或复杂度，不必彻底停摆。",
        takeaway: "先减少最难恢复的要求，再看状态是否改善。",
        anchor: "恢复渐进节奏",
        points: [
          {
            label: "判断",
            text: "看训练表现与日常状态的持续变化",
          },
          {
            label: "区别",
            text: "异常症状需要停止并评估，不只靠减量解决",
          },
        ],
      },
      {
        title: "恢复稳定后，从能完成的位置接回去",
        lead: "调整后的计划仍要由真实表现来检验。",
        takeaway: "重建可控起点，再逐步回到先前要求。",
        anchor: "进入营养基础",
        points: [
          {
            label: "重返",
            text: "停练越久，越不宜直接照搬以前最高负担",
          },
          {
            label: "闭环",
            text: "周历安排、实际完成与反馈共同修订下一周",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch05",
  title: "05 完整计划与渐进",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="完整计划与渐进"
        sub="一张周历接住训练，也给生活变化留出口"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="每天都很忙，训练究竟放在哪里？"
        hue="blue"
        onClick={select ? () => select("ft-ch05-week") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="计划写了每周加重，就该照做吗？"
        hue="yellow"
        onClick={select ? () => select("ft-ch05-advance") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="漏练一回，第二天需要全部补上吗？"
        hue="sage"
        onClick={select ? () => select("ft-ch05-adjust") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="先把真实生活放进周历"
        sub="小林周二要晚归，周末有一段较完整的空闲"
      />
      <ArtifactWindow
        x={60}
        y={112}
        w={678}
        h={287}
        title="一周可用时间"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={168}
          cells={["一", "二", "三", "四", "五", "六", "日"].map((text) => ({
            text,
            w: 88,
            hue: "paper" as const,
          }))}
        />
        <SlotTape
          x={87}
          y={232}
          cells={[
            { text: "短时段", w: 88, hue: "sage" },
            { text: "晚归", w: 88, hue: "muted" },
            { text: "短时段", w: 88, hue: "sage" },
            { text: "可安排", w: 88, hue: "sage" },
            { text: "短时段", w: 88, hue: "sage" },
            { text: "较完整", w: 88, hue: "yellow" },
            { text: "可安排", w: 88, hue: "sage" },
          ]}
        />
        <Caption y={335}>先扣除睡眠、工作、照护和通勤</Caption>
        <Caption y={374}>没有空闲的格子，不强塞一个理想训练日</Caption>
      </ArtifactWindow>
      <Caption y={457}>
        活动地点与器材越方便，越容易让空闲时段变成实际行动
      </Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="同一周里，分开安排有氧和肌力"
        sub="一份组合示例：活动内容可以按条件更换"
      />
      <DiagramZone x={61} y={116} w={677} h={286} title="一周安排" hue="paper">
        <SlotTape
          x={87}
          y={166}
          cells={["一", "二", "三", "四", "五", "六", "日"].map((text) => ({
            text,
            w: 88,
          }))}
        />
        <SlotTape
          x={87}
          y={229}
          cells={[
            { text: "快走", w: 88, hue: "blue" },
            { text: "短时走", w: 88, hue: "blue" },
            { text: "快走", w: 88, hue: "blue" },
            { text: "骑车", w: 88, hue: "blue" },
            { text: "快走", w: 88, hue: "blue" },
            { text: "骑车", w: 88, hue: "blue" },
            { text: "轻松走", w: 88, hue: "blue" },
          ]}
        />
        <SlotTape
          x={87}
          y={292}
          cells={[
            { text: "肌力", w: 88, hue: "yellow" },
            { text: "—", w: 88 },
            { text: "—", w: 88 },
            { text: "肌力", w: 88, hue: "yellow" },
            { text: "—", w: 88 },
            { text: "—", w: 88 },
            { text: "—", w: 88 },
          ]}
        />
        <Caption y={377}>蓝色记活动分钟，黄色记主要肌群强化日</Caption>
      </DiagramZone>
      <Caption y={459}>
        只排日期还不够：每段活动的强度和总量也要适合当前能力
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="周历填满以后，检查有没有长期遗漏"
        sub="从活动名称继续往下，看实际练习覆盖什么"
      />
      <ArtifactWindow
        x={61}
        y={113}
        w={677}
        h={289}
        title="本周安排核对"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={166}
          cells={[
            { text: "活动类型", w: 176, hue: "blue" },
            { text: "有氧积累 + 主要肌群强化", w: 440 },
          ]}
        />
        <SlotTape
          x={87}
          y={231}
          cells={[
            { text: "身体任务", w: 176, hue: "yellow" },
            { text: "腿髋 / 推拉 / 躯干控制", w: 440 },
          ]}
        />
        <SlotTape
          x={87}
          y={296}
          cells={[
            { text: "生活与恢复", w: 176, hue: "sage" },
            { text: "能按时完成 / 下次质量能维持", w: 440 },
          ]}
        />
        <Caption y={378}>覆盖清楚之后，再为最重要的目标安排更多练习</Caption>
      </ArtifactWindow>
      <Caption y={459}>
        高龄者还需重视平衡与功能活动，慢性病者结合自身状况选择要求
      </Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="先锁定比较条件，再谈进步"
        sub="同一动作的两次记录，标准需要一致"
      />
      <DiagramZone
        x={61}
        y={115}
        w={677}
        h={287}
        title="一条可复查的记录"
        hue="yellow"
      >
        <SlotTape
          x={87}
          y={168}
          cells={[
            { text: "动作", w: 154 },
            { text: "范围", w: 154 },
            { text: "节奏", w: 154 },
            { text: "停止条件", w: 154, hue: "yellow" },
          ]}
        />
        <Arrow
          points={[
            [395, 219],
            [395, 259],
          ]}
        />
        <ArtifactWindow
          x={116}
          y={278}
          w={560}
          h={87}
          title="实际完成"
          hue="blue"
        >
          <Caption x={396} y={339}>
            重量 / 各组次数 / 用力感 / 动作是否维持
          </Caption>
        </ArtifactWindow>
      </DiagramZone>
      <Caption y={458}>
        次数增加却缩短了动作范围，不能直接当成同一任务的进步
      </Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="不是到了周一就自动加码"
        sub="先把最近几次相近条件的表现并排看"
      />
      <ArtifactWindow
        x={62}
        y={113}
        w={675}
        h={170}
        title="增加要求前的观察"
        hue="sage"
      >
        <SlotTape
          x={89}
          y={166}
          cells={[
            { text: "上次", w: 205 },
            { text: "本次", w: 205 },
            { text: "共同状态", w: 205, hue: "sage" },
          ]}
        />
        <Caption x={191} y={248}>
          稳定完成
        </Caption>
        <Caption x={396} y={248}>
          仍能控制
        </Caption>
        <Caption x={601} y={248}>
          日常状态良好
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [398, 289],
          [398, 327],
        ]}
      />
      <Card
        x={224}
        y={346}
        w={348}
        h={66}
        title="选择一个可控的新要求"
        hue="yellow"
      />
      <Caption y={460}>若有明显状态下降，先维持或减轻要求，别追赶表格</Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="保留大部分条件，只改变一项"
        sub="例如：本次先增加少量重复，不同时增加重量和组数"
      />
      <ArtifactWindow
        x={61}
        y={113}
        w={677}
        h={124}
        title="保持不变"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={169}
          cells={[
            { text: "同动作", w: 154, hue: "blue" },
            { text: "同范围", w: 154, hue: "blue" },
            { text: "同重量", w: 154, hue: "blue" },
            { text: "同组数", w: 154, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={61}
        y={293}
        w={677}
        h={109}
        title="这次只改变"
        hue="yellow"
      >
        <SlotTape
          x={87}
          y={346}
          cells={[
            { text: "增加少量次数", w: 308, hue: "yellow" },
            { text: "下次检查质量与恢复", w: 308, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [398, 243],
          [398, 286],
        ]}
      />
      <Caption y={459}>
        器材最小增量和个人状态不同，不用一个固定百分比替所有人做决定
      </Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="漏了一格，别把下一格挤爆"
        sub="临时取消一次训练，先重新看剩余日程"
      />
      <DiagramZone
        x={62}
        y={114}
        w={675}
        h={288}
        title="本周的变化"
        hue="paper"
      >
        <SlotTape
          x={89}
          y={166}
          cells={[
            { text: "原计划", w: 153 },
            { text: "周一肌力", w: 153, hue: "yellow" },
            { text: "周四肌力", w: 153, hue: "yellow" },
            { text: "其余活动", w: 153, hue: "blue" },
          ]}
        />
        <SlotTape
          x={89}
          y={232}
          cells={[
            { text: "临时变化", w: 153 },
            { text: "周一取消", w: 153, hue: "peach" },
            { text: "周四保留", w: 153, hue: "yellow" },
            { text: "能做的继续", w: 153, hue: "blue" },
          ]}
        />
        <Arrow
          points={[
            [396, 284],
            [396, 323],
          ]}
        />
        <Caption y={364}>按实际空闲重新安排，必要时缩小本周任务</Caption>
      </DiagramZone>
      <Caption y={460}>计划要帮助下一次继续，不用额外疲劳惩罚一次中断</Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="状态持续下滑，就给计划减负"
        sub="把训练表现与日常状态放在一起判断"
      />
      <DiagramZone
        x={61}
        y={114}
        w={295}
        h={286}
        title="观察到的变化"
        hue="peach"
      >
        <Caption x={208} y={190}>
          同样任务越来越难
        </Caption>
        <Caption x={208} y={254}>
          睡眠和精神也变差
        </Caption>
        <Caption x={208} y={332}>
          排除只看某一天的误判
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [362, 256],
          [431, 256],
        ]}
      />
      <ArtifactWindow
        x={438}
        y={144}
        w={299}
        h={226}
        title="选择一种减负方式"
        hue="sage"
      >
        <SlotTape
          x={461}
          y={197}
          cells={[{ text: "减少组数或时长", w: 250, hue: "sage" }]}
        />
        <SlotTape
          x={461}
          y={267}
          cells={[{ text: "降低强度或复杂度", w: 250, hue: "sage" }]}
        />
        <Caption x={587} y={343}>
          再观察状态能否回稳
        </Caption>
      </ArtifactWindow>
      <Caption y={458}>异常症状需要停止并评估，不能只把它当成普通疲劳</Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="重新接回训练，从可完成的位置开始"
        sub="停练或减量之后，不急着复制以前的最高要求"
      />
      <DiagramZone
        x={61}
        y={115}
        w={677}
        h={287}
        title="恢复训练的推进方向"
        hue="sage"
      >
        <path
          d="M 109 342 H 261 V 297 H 414 V 252 H 567 V 207 H 688"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={5}
        />
        <Caption x={183} y={373}>
          重新练熟
        </Caption>
        <Caption x={337} y={329}>
          稳定完成
        </Caption>
        <Caption x={490} y={284}>
          逐项增加
        </Caption>
        <Caption x={624} y={176}>
          目标要求
        </Caption>
        <Caption x={232} y={186}>
          每一级都要对照实际表现
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        推进速度由动作质量和恢复反应决定，计划随身体一起更新
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch05-guide": [
    {
      label: "完整计划与渐进问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch05-week": [
    { label: "先找时间窗口，再往里装训练", canvas: "2d", render: () => <A /> },
    { label: "有氧与肌力，分别排进一周", canvas: "2d", render: () => <B /> },
    { label: "把周历当作检查覆盖的工具", canvas: "2d", render: () => <C /> },
  ],
  "ft-ch05-advance": [
    { label: "先确定什么叫稳定完成", canvas: "2d", render: () => <D /> },
    {
      label: "当前要求完成得稳，才考虑增加",
      canvas: "2d",
      render: () => <E />,
    },
    { label: "挑一个小变化，观察它的后果", canvas: "2d", render: () => <F /> },
  ],
  "ft-ch05-adjust": [
    {
      label: "漏掉一次，不必把整周挤在明天",
      canvas: "2d",
      render: () => <G />,
    },
    {
      label: "持续掉表现时，计划要主动让步",
      canvas: "2d",
      render: () => <H />,
    },
    {
      label: "恢复稳定后，从能完成的位置接回去",
      canvas: "2d",
      render: () => <I />,
    },
  ],
};
