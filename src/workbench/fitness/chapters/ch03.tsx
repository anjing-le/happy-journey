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
    id: "ft-ch03-guide",
    title: "本章导读",
    scene: "ft-ch03-guide",
    isOverview: true,
    steps: [
      {
        title: "力量训练",
        lead: "把动作、训练量和用力程度分开记录。",
        anchor: "先认下肢模式",
        points: [
          {
            label: "动作模式",
            text: "动作名字很多，怎样看出练了哪些能力？",
          },
          {
            label: "组、次数与总量",
            text: "三组十次和一组三十次，能直接画等号吗？",
          },
          {
            label: "强度与余力",
            text: "最后一下一定举不起来，训练才有效吗？",
          },
        ],
        takeaway: "先选能控制的动作，再组织可持续的练习。",
      },
    ],
  },
  {
    id: "ft-ch03-patterns",
    title: "3.1 动作模式",
    scene: "ft-ch03-patterns",
    steps: [
      {
        title: "先认动作模式，再挑具体动作",
        lead: "下肢训练常见蹲、髋主导和单腿模式。",
        takeaway: "检查自己的下肢练习是否覆盖不同任务。",
        anchor: "加入上肢动作",
        points: [
          {
            label: "蹲",
            text: "髋膝共同屈伸，让身体下降再站起",
          },
          {
            label: "髋主导",
            text: "更多通过髋部折叠与伸展完成任务",
          },
        ],
      },
      {
        title: "上肢要看推和拉两个方向",
        lead: "推与拉涉及不同的关节协作，不能互相包办。",
        takeaway: "选择适合当前能力的推与拉动作。",
        anchor: "连成全身任务",
        points: [
          {
            label: "推",
            text: "把身体或物体推离",
          },
          {
            label: "拉",
            text: "把身体或物体拉近",
          },
        ],
      },
      {
        title: "持物和稳定把分散的力量接起来",
        lead: "躯干控制与负重移动，帮助力量用于完整任务。",
        takeaway: "用动作模式检查主要肌群覆盖，别只数动作名称。",
        anchor: "拆开一组次数",
        points: [
          {
            label: "稳定",
            text: "抵抗身体不需要的弯曲或旋转",
          },
          {
            label: "组合",
            text: "一种动作可跨多个模式，不需要机械凑清单",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch03-sets",
    title: "3.2 组、次数与总量",
    scene: "ft-ch03-sets",
    steps: [
      {
        title: "一次重复与一组不是同一单位",
        lead: "连续完成若干次动作是一组，组间留出恢复。",
        takeaway: "记录每组实际完成次数，而非只记计划次数。",
        anchor: "改变组间恢复",
        points: [
          {
            label: "重复",
            text: "完成一次去程与回程",
          },
          {
            label: "训练组",
            text: "连续重复到预定停止点",
          },
        ],
      },
      {
        title: "把重复拆成组，改变了疲劳分布",
        lead: "相同总次数，休息结构不同，完成质量也会不同。",
        takeaway: "后续组明显失控时，检查休息与负重。",
        anchor: "核对总量口径",
        points: [
          {
            label: "恢复",
            text: "组间恢复帮助维持后续输出",
          },
          {
            label: "比较",
            text: "不能只凭总次数判断两种安排等效",
          },
        ],
      },
      {
        title: "总量是记录工具，不是效果的全部",
        lead: "组数、次数与重量能描述工作量的一部分。",
        takeaway: "比较进步时先保持动作、范围和用力程度相近。",
        anchor: "换个强度视角",
        points: [
          {
            label: "相乘",
            text: "同一动作可用组数×次数×重量粗记总量",
          },
          {
            label: "不可混算",
            text: "不同动作与器械之间不能靠吨位直接排名",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch03-effort",
    title: "3.3 强度与余力",
    scene: "ft-ch03-effort",
    steps: [
      {
        title: "同一重量，对不同的人难度不同",
        lead: "重量大小和接近极限的程度，是两个维度。",
        takeaway: "重量、次数与用力感一起记录。",
        anchor: "估计还能几次",
        points: [
          {
            label: "相对负荷",
            text: "同一动作下，相对个人最大能力有多重",
          },
          {
            label: "努力程度",
            text: "这一组距离无法继续还有多远",
          },
        ],
      },
      {
        title: "余力是对还能完成几次的估计",
        lead: "剩余次数要以相同动作质量继续为前提。",
        takeaway: "动作开始失控时就停止，不靠借力凑次数。",
        anchor: "停止点的取舍",
        points: [
          {
            label: "估计",
            text: "初学者对余力的判断可能不准",
          },
          {
            label: "用途",
            text: "结合动作质量、速度变化与记录逐渐校准",
          },
        ],
      },
      {
        title: "不必每组都练到无法完成",
        lead: "力竭不是一般健康成人进步的必需条件。",
        takeaway: "优先稳定动作与规律训练，再调整每组停止点。",
        anchor: "进入有氧训练",
        points: [
          {
            label: "收益",
            text: "足够有挑战的抗阻练习可以产生适应",
          },
          {
            label: "代价",
            text: "频繁追求极限会增加疲劳和保护需求",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch03",
  title: "03 力量训练",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="力量训练"
        sub="一张训练记录，要同时看做了什么、做了多少和有多难"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="动作名字很多，怎样看出练了哪些能力？"
        hue="blue"
        onClick={select ? () => select("ft-ch03-patterns") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="三组十次和一组三十次，能直接画等号吗？"
        hue="yellow"
        onClick={select ? () => select("ft-ch03-sets") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="最后一下一定举不起来，训练才有效吗？"
        hue="sage"
        onClick={select ? () => select("ft-ch03-effort") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="蹲与髋折叠，身体从不同位置发力"
        sub="侧视简图：观察髋与膝的相对变化"
      />
      <DiagramZone
        x={59}
        y={115}
        w={320}
        h={290}
        title="蹲：髋膝共同屈伸"
        hue="blue"
      >
        <circle
          cx={237}
          cy={190}
          r={17}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 231 210 L 190 281 L 261 312 L 235 367 L 264 367"
          fill="none"
          stroke="#231f1d"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={190} cy={281} r={8} fill="#cf745c" />
        <circle cx={261} cy={312} r={8} fill="#c99e32" />
        <Caption x={219} y={389}>
          身体向下，再向上
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={422}
        y={115}
        w={320}
        h={290}
        title="髋主导：髋部更多折叠"
        hue="yellow"
      >
        <circle
          cx={634}
          cy={222}
          r={17}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 614 234 L 538 276 L 574 322 L 565 367 L 594 367"
          fill="none"
          stroke="#231f1d"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={538} cy={276} r={8} fill="#cf745c" />
        <circle cx={574} cy={322} r={8} fill="#c99e32" />
        <Caption x={582} y={389}>
          臀部向后，再伸髋
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        动作可有重叠，分类帮助识别主要要求，不是姿势评分标准
      </Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="推开墙与拉近弹力带，方向相反"
        sub="上肢训练不能只剩一种方向"
      />
      <DiagramZone x={60} y={115} w={319} h={290} title="推" hue="peach">
        <path
          d="M 307 169 V 355 M 187 211 L 163 288 L 139 354 M 180 235 L 260 258 L 301 239"
          fill="none"
          stroke="#231f1d"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <circle
          cx={193}
          cy={188}
          r={17}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Arrow
          points={[
            [205, 307],
            [283, 307],
          ]}
        />
        <Caption x={219} y={385}>
          把支撑面推远
        </Caption>
      </DiagramZone>
      <DiagramZone x={421} y={115} w={319} h={290} title="拉" hue="blue">
        <path
          d="M 670 183 V 350 M 539 211 L 539 283 L 515 352 M 539 283 L 562 352 M 543 237 L 584 267 L 607 237"
          fill="none"
          stroke="#231f1d"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <circle
          cx={539}
          cy={188}
          r={17}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path d="M 607 237 L 670 220" stroke="#5c93bf" strokeWidth={4} />
        <Arrow
          points={[
            [642, 307],
            [566, 307],
          ]}
        />
        <Caption x={580} y={385}>
          把阻力拉近身体
        </Caption>
      </DiagramZone>
      <Caption y={458}>
        角度、器械与支撑能改变难度，先找当前能控制的版本
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="一只购物袋，把全身连成一个任务"
        sub="手臂承重、躯干抵抗侧倾、双腿交替支撑"
      />
      <DiagramZone
        x={63}
        y={113}
        w={674}
        h={295}
        title="负重行走的协同"
        hue="sage"
      >
        <circle
          cx={297}
          cy={180}
          r={19}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 297 203 L 297 287 M 297 287 L 263 367 M 297 287 L 333 359 M 297 223 L 243 271 M 297 223 L 349 270"
          fill="none"
          stroke="#231f1d"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <Card x={337} y={273} w={74} h={62} title="购物袋" hue="yellow" />
        <Arrow
          points={[
            [440, 190],
            [348, 224],
          ]}
        />
        <Caption x={550} y={178}>
          抵抗不需要的侧倾
        </Caption>
        <Arrow
          points={[
            [440, 348],
            [355, 348],
          ]}
        />
        <Caption x={550} y={334}>
          每一步都重新建立支撑
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        覆盖腿、髋、背、腹、胸、肩、臂，才能看见训练有没有长期遗漏
      </Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="从一次动作到一组，再到一次训练"
        sub="一次重复包含受控抬起与返回"
      />
      <ArtifactWindow
        x={62}
        y={114}
        w={675}
        h={125}
        title="一组 6 次：同一动作连续完成"
        hue="yellow"
      >
        <SlotTape
          x={89}
          y={170}
          cells={[1, 2, 3, 4, 5, 6].map((n) => ({
            text: String(n),
            w: 103,
            hue: "yellow" as const,
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 245],
          [400, 279],
        ]}
      />
      <DiagramZone x={62} y={300} w={675} h={111} title="训练片段" hue="blue">
        <SlotTape
          x={89}
          y={337}
          cells={[
            { text: "第一组", w: 150, hue: "yellow" },
            { text: "组间休息", w: 150, hue: "blue" },
            { text: "第二组", w: 150, hue: "yellow" },
            { text: "再休息", w: 150, hue: "blue" },
          ]}
        />
      </DiagramZone>
      <Caption y={461}>
        数字在这里说明如何记账，具体次数应结合目标和当前能力选择
      </Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="同样 18 次，为什么体验不一样？"
        sub="连续做完与分组完成，恢复发生在不同位置"
      />
      <ArtifactWindow
        x={60}
        y={117}
        w={680}
        h={120}
        title="连续完成"
        hue="peach"
      >
        <SlotTape
          x={87}
          y={174}
          cells={[
            { text: "第 1–6 次", w: 205, hue: "yellow" },
            { text: "第 7–12 次", w: 205, hue: "peach" },
            { text: "第 13–18 次", w: 205, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={60}
        y={284}
        w={680}
        h={120}
        title="分成三组"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={341}
          cells={[
            { text: "6 次", w: 123, hue: "yellow" },
            { text: "休息", w: 123, hue: "blue" },
            { text: "6 次", w: 123, hue: "yellow" },
            { text: "休息", w: 123, hue: "blue" },
            { text: "6 次", w: 123, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={458}>
        休息改变后续组能保持的输出，不能把相同次数直接当作同样刺激
      </Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="总量能相同，任务却可能完全不同"
        sub="仅在同一动作和相近条件下，用总量辅助比较"
      />
      <ArtifactWindow
        x={65}
        y={118}
        w={670}
        h={265}
        title="同一动作的两种记录"
        hue="blue"
      >
        <SlotTape
          x={91}
          y={174}
          cells={[
            { text: "3 组 × 8 次 × 10 kg", w: 402, hue: "blue" },
            { text: "240 kg", w: 210, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={91}
          y={241}
          cells={[
            { text: "3 组 × 4 次 × 20 kg", w: 402, hue: "peach" },
            { text: "240 kg", w: 210, hue: "yellow" },
          ]}
        />
        <Caption y={344}>合计重量相同，单次负荷与每组持续时间已经改变</Caption>
      </ArtifactWindow>
      <Caption y={449}>
        不同器械的结构也不同，不能用屏幕上的吨位直接比较训练效果
      </Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="重量与费力程度，用两根坐标看"
        sub="同一个动作里，把外部要求和这一组的状态分开"
      />
      <DiagramZone
        x={65}
        y={114}
        w={670}
        h={293}
        title="强度的两个观察角度"
        hue="paper"
      >
        <Arrow
          points={[
            [174, 345],
            [655, 345],
          ]}
        />
        <Arrow
          points={[
            [174, 345],
            [174, 166],
          ]}
        />
        <Caption x={440} y={379}>
          相对个人最大能力的负荷 →
        </Caption>
        <Caption x={285} y={158}>
          离无法继续更近 ↑
        </Caption>
        <circle
          cx={307}
          cy={211}
          r={10}
          fill="#f5c7ba"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <circle
          cx={565}
          cy={284}
          r={10}
          fill="#bad6ec"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Caption x={393} y={216}>
          轻一些，做很多次
        </Caption>
        <Caption x={550} y={322}>
          较重，但提前停止
        </Caption>
      </DiagramZone>
      <Caption y={461}>
        两种情况都可能存在，不能只凭重量判断这一组有多接近极限
      </Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="停止以后，估计还剩几次好动作"
        sub="余力只计算同样范围、同样控制下还能完成的次数"
      />
      <ArtifactWindow
        x={63}
        y={116}
        w={674}
        h={135}
        title="一组训练的停止点"
        hue="sage"
      >
        <SlotTape
          x={90}
          y={176}
          cells={[
            { text: "已完成的动作", w: 360, hue: "sage" },
            { text: "停止", w: 100, hue: "yellow" },
            { text: "可能余力", w: 160, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [539, 256],
          [539, 292],
        ]}
      />
      <DiagramZone
        x={251}
        y={312}
        w={486}
        h={98}
        title="余力估计的条件"
        hue="yellow"
      >
        <Caption x={494} y={354}>
          没有缩短范围、摆动身体或他人帮助
        </Caption>
        <Caption x={494} y={386}>
          能做更多，不等于必须全做完
        </Caption>
      </DiagramZone>
      <Caption x={144} y={352}>
        不是精密仪表
      </Caption>
      <Caption y={459}>
        初学者先练识别动作质量，再逐渐校准自己对余力的估计
      </Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="停止点向后移动，也会带来更多代价"
        sub="挑战需要够用，恢复和动作保护也要跟上"
      />
      <DiagramZone
        x={63}
        y={116}
        w={674}
        h={291}
        title="一组后半程的选择"
        hue="paper"
      >
        <SlotTape
          x={90}
          y={174}
          cells={[
            { text: "还能控制", w: 300, hue: "sage" },
            { text: "勉强完成", w: 160, hue: "yellow" },
            { text: "无法完成", w: 160, hue: "peach" },
          ]}
        />
        <Arrow
          points={[
            [240, 229],
            [240, 278],
          ]}
        />
        <Arrow
          points={[
            [628, 229],
            [628, 278],
          ]}
        />
        <Caption x={240} y={315}>
          可以在这里结束
        </Caption>
        <Caption x={610} y={315}>
          需要更多保护
        </Caption>
        <Caption y={375}>
          规律练习、覆盖肌群和渐进安排，比每组追极限更值得先落实
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        无人保护时，不在可能被重量困住的动作上试探无法完成的位置
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch03-guide": [
    {
      label: "力量训练问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch03-patterns": [
    { label: "先认动作模式，再挑具体动作", canvas: "2d", render: () => <A /> },
    { label: "上肢要看推和拉两个方向", canvas: "2d", render: () => <B /> },
    {
      label: "持物和稳定把分散的力量接起来",
      canvas: "2d",
      render: () => <C />,
    },
  ],
  "ft-ch03-sets": [
    { label: "一次重复与一组不是同一单位", canvas: "2d", render: () => <D /> },
    {
      label: "把重复拆成组，改变了疲劳分布",
      canvas: "2d",
      render: () => <E />,
    },
    {
      label: "总量是记录工具，不是效果的全部",
      canvas: "2d",
      render: () => <F />,
    },
  ],
  "ft-ch03-effort": [
    {
      label: "同一重量，对不同的人难度不同",
      canvas: "2d",
      render: () => <G />,
    },
    { label: "余力是对还能完成几次的估计", canvas: "2d", render: () => <H /> },
    { label: "不必每组都练到无法完成", canvas: "2d", render: () => <I /> },
  ],
};
