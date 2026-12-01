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
    id: "ft-ch02-guide",
    title: "本章导读",
    scene: "ft-ch02-guide",
    isOverview: true,
    steps: [
      {
        title: "动作与力学",
        lead: "先看关节与受力，再讨论某个姿势好不好。",
        anchor: "先认关节转动",
        points: [
          {
            label: "关节与动作",
            text: "多个关节协作，身体比例会改变动作外形",
          },
          {
            label: "力矩与重心",
            text: "力臂改变受力要求，支撑影响静态平衡",
          },
          {
            label: "控制与呼吸",
            text: "先保持路径可控，再让呼吸配合用力",
          },
        ],
        takeaway: "用轻负重观察动作，再增加难度。",
      },
    ],
  },
  {
    id: "ft-ch02-joint",
    title: "2.1 关节与动作",
    scene: "ft-ch02-joint",
    steps: [
      {
        title: "看动作，先找转动发生在哪里",
        lead: "肌肉跨过关节产生拉力，使骨段相对转动。",
        takeaway: "观察一个动作时，先标出主要活动关节。",
        anchor: "加入多关节",
        points: [
          {
            label: "结构",
            text: "骨段像杠杆，关节附近形成转动轴",
          },
          {
            label: "协作",
            text: "主动力肌与稳定肌一起完成任务",
          },
        ],
      },
      {
        title: "下蹲需要髋、膝、踝共同配合",
        lead: "一个外形相似的动作，可以采用不同的关节组合。",
        takeaway: "从舒适可控的范围练习，逐步增加活动幅度。",
        anchor: "寻找适合范围",
        points: [
          {
            label: "协同",
            text: "髋膝屈曲、踝背屈让身体下降",
          },
          {
            label: "个体",
            text: "肢段比例、活动度和任务会改变姿势",
          },
        ],
      },
      {
        title: "活动范围要和控制能力一起增长",
        lead: "更深不自动更好，能控制的范围才有练习价值。",
        takeaway: "先在无锐痛且能控制的范围重复动作。",
        anchor: "移动同一重物",
        points: [
          {
            label: "观察",
            text: "脚下支撑、关节路径和躯干控制一起看",
          },
          {
            label: "调整",
            text: "可降低负重或借助支撑重新练习",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch02-lever",
    title: "2.2 力矩与重心",
    scene: "ft-ch02-lever",
    steps: [
      {
        title: "重量没变，离关节更远就更吃力",
        lead: "外力矩取决于外力及其到转轴的垂直距离。",
        takeaway: "拿东西时先靠近物体，再平稳抬起。",
        anchor: "比较垂直距离",
        points: [
          {
            label: "力臂",
            text: "看转轴到力作用线的垂直距离",
          },
          {
            label: "限制",
            text: "外力矩只是分析之一，不能直接算出受伤概率",
          },
        ],
      },
      {
        title: "沿着力的方向移动，不一定改变力臂",
        lead: "决定外力矩的是垂直距离，不是手臂总长度。",
        takeaway: "画出重力竖线，再量它到关节的横向距离。",
        anchor: "接上支撑范围",
        points: [
          {
            label: "竖直",
            text: "重力方向向下",
          },
          {
            label: "距离",
            text: "同样重量，力臂越大，抵抗要求越高",
          },
        ],
      },
      {
        title: "静止平衡要看重心投影与支撑",
        lead: "重心投影接近支撑边缘时，维持平衡更困难。",
        takeaway: "感到不稳时减轻重量、调整站位或增加支撑。",
        anchor: "让轨迹可控",
        points: [
          {
            label: "静态",
            text: "缓慢或静止时，可先看重心投影",
          },
          {
            label: "动态",
            text: "快速运动还受惯性影响，不能只靠一条竖线判断",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch02-control",
    title: "2.3 控制与呼吸",
    scene: "ft-ch02-control",
    steps: [
      {
        title: "动作控制包括下放，也包括抬起",
        lead: "反弹和甩动会改变受力，掩盖当前控制能力。",
        takeaway: "先用能够主动控制的速度完成全程。",
        anchor: "让呼吸接续",
        points: [
          {
            label: "去程",
            text: "主动产生力量",
          },
          {
            label: "回程",
            text: "肌肉也能在被拉长时控制负重",
          },
        ],
      },
      {
        title: "一般力量练习，让呼吸跟上动作",
        lead: "初学时可在较费力阶段呼气，返回时吸气。",
        takeaway: "轻负重练习时保持呼吸流畅，避免长时间屏息。",
        anchor: "放回完整动作",
        points: [
          {
            label: "稳定",
            text: "躯干肌群共同维持姿态",
          },
          {
            label: "边界",
            text: "大重量屏息涉及血压变化，需要另行学习与评估",
          },
        ],
      },
      {
        title: "一次只纠正一个看得见的问题",
        lead: "先调整负重、范围或支撑，再观察动作是否改善。",
        takeaway: "录下侧面动作，用同条件比较一次调整前后。",
        anchor: "进入力量训练",
        points: [
          {
            label: "可验证",
            text: "选脚下稳定或下放可控等具体观察点",
          },
          {
            label: "警报",
            text: "锐痛、胸部不适或头晕时停止练习",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch02",
  title: "02 动作与力学",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="动作与力学"
        sub="动作是多个关节协作，不是一张标准姿势照片"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="看起来一样的下蹲，哪里在动？"
        hue="blue"
        onClick={select ? () => select("ft-ch02-joint") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="同一个重物，离身体远一点为何更难？"
        hue="yellow"
        onClick={select ? () => select("ft-ch02-lever") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="用力时憋住气，动作就一定更稳吗？"
        hue="sage"
        onClick={select ? () => select("ft-ch02-control") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="一条肌肉，怎样让前臂转起来？"
        sub="侧视弯举：拉力让前臂绕肘关节旋转"
      />
      <DiagramZone
        x={57}
        y={114}
        w={686}
        h={290}
        title="肘关节的简化切面"
        hue="blue"
      >
        <path
          d="M 242 183 L 242 312 L 474 312"
          stroke="#231f1d"
          strokeWidth={15}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 255 202 Q 300 230 287 303"
          stroke="#cf745c"
          strokeWidth={18}
          fill="none"
        />
        <circle
          cx={242}
          cy={312}
          r={13}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Arrow
          points={[
            [310, 294],
            [283, 251],
          ]}
        />
        <path
          d="M 399 305 A 156 156 0 0 0 354 202"
          stroke="#5c93bf"
          strokeWidth={3}
          fill="none"
          strokeDasharray="6 5"
        />
        <Caption x={555} y={185}>
          肌肉收缩产生拉力
        </Caption>
        <Caption x={555} y={246}>
          前臂绕肘转动
        </Caption>
        <Caption x={555} y={350}>
          其他肌群维持上臂位置
        </Caption>
      </DiagramZone>
      <Caption y={460}>图中圆点表示关节轴，红色表示跨关节的肌肉拉力</Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="下蹲不是只有膝盖在动"
        sub="侧视观察：髋、膝、踝改变角度，让身体下降"
      />
      <DiagramZone x={60} y={113} w={322} h={297} title="起始站立" hue="blue">
        <circle
          cx={216}
          cy={168}
          r={18}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 216 189 L 216 266 L 216 321 L 216 370 L 246 370"
          fill="none"
          stroke="#231f1d"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={216} cy={266} r={7} fill="#cf745c" />
        <circle cx={216} cy={321} r={7} fill="#c99e32" />
        <circle cx={216} cy={370} r={7} fill="#5c93bf" />
      </DiagramZone>
      <DiagramZone
        x={420}
        y={113}
        w={322}
        h={297}
        title="下降中的一个位置"
        hue="sage"
      >
        <circle
          cx={591}
          cy={200}
          r={18}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 585 221 L 541 290 L 616 321 L 588 370 L 621 370"
          fill="none"
          stroke="#231f1d"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cx={541} cy={290} r={8} fill="#cf745c" />
        <circle cx={616} cy={321} r={8} fill="#c99e32" />
        <circle cx={588} cy={370} r={8} fill="#5c93bf" />
      </DiagramZone>
      <Caption y={451}>红：髋关节　黄：膝关节　蓝：踝关节</Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="范围变大之前，先留下控制"
        sub="比较的是自己能否完成，不是与旁人的照片对齐"
      />
      <ArtifactWindow
        x={58}
        y={111}
        w={684}
        h={278}
        title="动作范围的选择"
        hue="sage"
      >
        <SlotTape
          x={83}
          y={164}
          cells={[
            { text: "当前范围", w: 195, hue: "blue" },
            { text: "能够稳定重复", w: 435, hue: "sage" },
          ]}
        />
        <SlotTape
          x={83}
          y={233}
          cells={[
            { text: "继续加深", w: 195, hue: "yellow" },
            { text: "失去平衡或失控", w: 435, hue: "peach" },
          ]}
        />
        <Arrow
          points={[
            [399, 281],
            [399, 312],
          ]}
        />
        <Caption y={345}>降低负重 / 缩小范围 / 增加支撑 → 再检查动作</Caption>
      </ArtifactWindow>
      <VerdictBadge x={240} y={424} ok={false} text="为追求深度强忍锐痛" />
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="箱子离腰更远，为什么明显更费力？"
        sub="只比较同一外力，观察它到髋部转轴的水平距离"
      />
      <DiagramZone
        x={56}
        y={117}
        w={688}
        h={287}
        title="重力向下，力臂横向量"
        hue="yellow"
      >
        <circle
          cx={159}
          cy={267}
          r={13}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 159 267 L 233 218 L 304 245"
          stroke="#231f1d"
          strokeWidth={9}
          fill="none"
        />
        <Card x={276} y={247} w={90} h={54} title="同一箱" hue="yellow" />
        <Arrow
          points={[
            [321, 307],
            [321, 357],
          ]}
        />
        <path
          d="M 159 344 V 330 H 321 V 344"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2}
        />
        <Caption x={237} y={379}>
          靠近：力臂短
        </Caption>
        <circle
          cx={463}
          cy={267}
          r={13}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 463 267 L 537 218 L 655 245"
          stroke="#231f1d"
          strokeWidth={9}
          fill="none"
        />
        <Card x={626} y={247} w={90} h={54} title="同一箱" hue="yellow" />
        <Arrow
          points={[
            [671, 307],
            [671, 357],
          ]}
        />
        <path
          d="M 463 344 V 330 H 671 V 344"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2}
        />
        <Caption x={567} y={379}>
          远离：力臂长
        </Caption>
      </DiagramZone>
      <Caption y={458}>同样的外力，较长的垂直力臂产生较大的外力矩</Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="量到作用线，别沿骨头量"
        sub="力矩 = 外力 × 转轴到力作用线的垂直距离"
      />
      <DiagramZone
        x={62}
        y={115}
        w={675}
        h={289}
        title="同一重量，竖直移动的位置比较"
        hue="blue"
      >
        <circle
          cx={223}
          cy={274}
          r={14}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 223 274 L 414 198 M 223 274 L 414 316"
          fill="none"
          stroke="#231f1d"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <circle cx={414} cy={198} r={12} fill="#f5c7ba" />
        <circle cx={414} cy={316} r={12} fill="#c2ddc0" />
        <Arrow
          points={[
            [414, 157],
            [414, 365],
          ]}
        />
        <path
          d="M 223 365 V 350 H 403"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2}
        />
        <Caption x={559} y={205}>
          重量的作用线相同
        </Caption>
        <Caption x={559} y={264}>
          到转轴的力臂相同
        </Caption>
        <Caption x={559} y={323}>
          斜线长度并非力臂
        </Caption>
      </DiagramZone>
      <Caption y={456}>
        这里只比较该重量的外力矩，身体各段的重量仍会参与受力
      </Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="支撑范围变窄，平衡余地也变小"
        sub="把身体重心向地面投影，观察它落在哪里"
      />
      <DiagramZone x={62} y={115} w={317} h={289} title="较宽支撑" hue="sage">
        <ellipse
          cx={220}
          cy={338}
          rx={105}
          ry={32}
          fill="#c2ddc0"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <circle
          cx={220}
          cy={207}
          r={19}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Arrow
          points={[
            [220, 233],
            [220, 338],
          ]}
          dashed
        />
        <Caption x={298} y={281}>
          重心投影
        </Caption>
        <circle cx={220} cy={338} r={5} fill="#231f1d" />
      </DiagramZone>
      <DiagramZone
        x={423}
        y={115}
        w={317}
        h={289}
        title="单脚支撑"
        hue="yellow"
      >
        <ellipse
          cx={583}
          cy={338}
          rx={35}
          ry={22}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <circle
          cx={610}
          cy={207}
          r={19}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Arrow
          points={[
            [610, 233],
            [610, 338],
          ]}
          dashed
        />
        <Caption x={568} y={281}>
          更靠近边缘
        </Caption>
        <circle cx={610} cy={338} r={5} fill="#231f1d" />
      </DiagramZone>
      <Caption y={459}>这是静态平衡视图；跑跳还要考虑速度和惯性</Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="抬起和放下，肌肉都在做事"
        sub="以弯举为例，同一肌群能在缩短和被拉长时发力"
      />
      <DiagramZone
        x={60}
        y={116}
        w={680}
        h={290}
        title="一轮动作的两个方向"
        hue="paper"
      >
        <ArtifactWindow
          x={85}
          y={160}
          w={265}
          h={164}
          title="抬起"
          hue="yellow"
        >
          <Arrow
            points={[
              [141, 285],
              [141, 224],
            ]}
          />
          <Caption x={244} y={233}>
            肌肉缩短
          </Caption>
          <Caption x={244} y={282}>
            产生上举力量
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={450} y={160} w={265} h={164} title="下放" hue="blue">
          <Arrow
            points={[
              [508, 224],
              [508, 285],
            ]}
          />
          <Caption x={611} y={233}>
            肌肉被拉长
          </Caption>
          <Caption x={611} y={282}>
            控制下降速度
          </Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [357, 245],
            [442, 245],
          ]}
        />
        <Caption y={377}>自由落下并没有练到同样的控制过程</Caption>
      </DiagramZone>
      <Caption y={459}>先让路径和速度可控，再讨论更快、更重或更复杂</Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="身体要稳定，呼吸也要接得上"
        sub="一般初学练习可以先把呼吸配合练熟"
      />
      <ArtifactWindow
        x={64}
        y={115}
        w={672}
        h={273}
        title="一次轻负重练习的呼吸配合"
        hue="sage"
      >
        <SlotTape
          x={91}
          y={178}
          cells={[
            { text: "较费力的阶段", w: 310, hue: "yellow" },
            { text: "返回较轻松的阶段", w: 310, hue: "blue" },
          ]}
        />
        <Arrow
          points={[
            [246, 228],
            [246, 266],
          ]}
        />
        <Arrow
          points={[
            [556, 228],
            [556, 266],
          ]}
        />
        <Caption x={246} y={303}>
          缓缓呼气
        </Caption>
        <Caption x={556} y={303}>
          自然吸气
        </Caption>
        <Caption y={357}>躯干保持支撑，呼吸持续流动</Caption>
      </ArtifactWindow>
      <Caption y={448}>
        需要长时间屏息才能完成时，先减轻负重或缩小任务要求
      </Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="让一次纠正变成可比较的小实验"
        sub="例如：下放总是失控，先改变重量这一项"
      />
      <ArtifactWindow
        x={65}
        y={117}
        w={670}
        h={278}
        title="相同动作范围、相同观察角度"
        hue="blue"
      >
        <SlotTape
          x={91}
          y={174}
          cells={[
            { text: "调整前", w: 150 },
            { text: "下放突然加速", w: 462, hue: "peach" },
          ]}
        />
        <Arrow
          points={[
            [399, 225],
            [399, 257],
          ]}
        />
        <SlotTape
          x={91}
          y={270}
          cells={[
            { text: "降低负重", w: 150, hue: "yellow" },
            { text: "下放能主动控制", w: 462, hue: "sage" },
          ]}
        />
        <Caption y={365}>若没有改善，再逐项检查范围、节奏或支撑</Caption>
      </ArtifactWindow>
      <Caption y={459}>动作比较帮助学习；持续疼痛需要评估原因</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch02-guide": [
    {
      label: "动作与力学问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch02-joint": [
    { label: "看动作，先找转动发生在哪里", canvas: "2d", render: () => <A /> },
    { label: "下蹲需要髋、膝、踝共同配合", canvas: "2d", render: () => <B /> },
    {
      label: "活动范围要和控制能力一起增长",
      canvas: "2d",
      render: () => <C />,
    },
  ],
  "ft-ch02-lever": [
    {
      label: "重量没变，离关节更远就更吃力",
      canvas: "2d",
      render: () => <D />,
    },
    {
      label: "沿着力的方向移动，不一定改变力臂",
      canvas: "2d",
      render: () => <E />,
    },
    { label: "静止平衡要看重心投影与支撑", canvas: "2d", render: () => <F /> },
  ],
  "ft-ch02-control": [
    {
      label: "动作控制包括下放，也包括抬起",
      canvas: "2d",
      render: () => <G />,
    },
    {
      label: "一般力量练习，让呼吸跟上动作",
      canvas: "2d",
      render: () => <H />,
    },
    { label: "一次只纠正一个看得见的问题", canvas: "2d", render: () => <I /> },
  ],
};
