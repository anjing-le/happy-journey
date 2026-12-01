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
    id: "ft-ch01-guide",
    title: "本章导读",
    scene: "ft-ch01-guide",
    isOverview: true,
    steps: [
      {
        title: "适应与训练剂量",
        lead: "身体会适应反复出现的要求。",
        anchor: "先看身体任务",
        points: [
          {
            label: "专项性",
            text: "训练适应跟着反复练习的任务走",
          },
          {
            label: "渐进刺激",
            text: "当前要求稳定完成后，再逐步增加挑战",
          },
          {
            label: "恢复与反馈",
            text: "恢复状态和后续表现共同决定下一步",
          },
        ],
        takeaway: "先写清想改善的任务，再选择训练。",
      },
    ],
  },
  {
    id: "ft-ch01-specific",
    title: "1.1 专项性",
    scene: "ft-ch01-specific",
    steps: [
      {
        title: "出汗很多，目标却没练到",
        lead: "训练效果取决于身体反复承担什么任务。",
        takeaway: "把目标写成可观察的动作或持续时间。",
        anchor: "对齐具体目标",
        points: [
          {
            label: "选择",
            text: "耐力、力量和动作熟练度彼此相关但不等同",
          },
          {
            label: "判断",
            text: "疲劳感不能替代目标能力的变化",
          },
        ],
      },
      {
        title: "把目标翻译成身体要做的事",
        lead: "专项性把训练内容和想要的能力对齐。",
        takeaway: "想搬物更稳，除了走路，也要练承重动作。",
        anchor: "保留共同基础",
        points: [
          {
            label: "匹配",
            text: "要更会完成某个任务，就练其中的重要要求",
          },
          {
            label: "转移",
            text: "相似动作有帮助，却不会完全替代目标练习",
          },
        ],
      },
      {
        title: "专项练习也需要基础托底",
        lead: "心肺、肌力和动作控制共同支持日常活动。",
        takeaway: "每周同时安排有氧与覆盖主要肌群的力量活动。",
        anchor: "观察适应发生",
        points: [
          {
            label: "组合",
            text: "不同训练共同完善身体能力",
          },
          {
            label: "取舍",
            text: "专项练习占多少，要随目标和时间调整",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch01-progress",
    title: "1.2 渐进刺激",
    scene: "ft-ch01-progress",
    steps: [
      {
        title: "原来的挑战慢慢变得轻松",
        lead: "适应后，同样的外部任务可能不再同样费力。",
        takeaway: "比较同一动作、范围与节奏下的训练记录。",
        anchor: "只改一个条件",
        points: [
          {
            label: "外部",
            text: "重量、次数和时间是任务要求",
          },
          {
            label: "内部",
            text: "呼吸、用力感与动作表现是身体反应",
          },
        ],
      },
      {
        title: "一次把四项都加上去",
        lead: "频率、时长、强度一起跳升，负担更难判断。",
        takeaway: "一次优先调整一个条件，再观察完成质量。",
        anchor: "增加可控挑战",
        points: [
          {
            label: "问题",
            text: "总量骤增后，很难知道哪项超出承受",
          },
          {
            label: "误判",
            text: "没有酸痛不等于没有训练效果",
          },
        ],
      },
      {
        title: "下一次只多一点要求",
        lead: "渐进可以增加重量、次数、时间或动作难度。",
        takeaway: "先稳定完成当前要求，再选择最小的可控增量。",
        anchor: "把恢复放进来",
        points: [
          {
            label: "前提",
            text: "动作范围与控制能维持",
          },
          {
            label: "反馈",
            text: "新要求下持续掉表现，就暂停加量",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch01-recover",
    title: "1.3 恢复与反馈",
    scene: "ft-ch01-recover",
    steps: [
      {
        title: "训练之后，疲劳暂时遮住能力",
        lead: "一次训练后的疲劳不等于长期能力倒退。",
        takeaway: "用多次相近条件的表现看趋势。",
        anchor: "连续硬练怎样",
        points: [
          {
            label: "时间",
            text: "当下疲劳和数周适应是不同时间尺度",
          },
          {
            label: "差异",
            text: "适应速度随训练经验与身体状态变化",
          },
        ],
      },
      {
        title: "疲劳没消就继续加码",
        lead: "恢复不足时，原来能做的任务也可能做不好。",
        takeaway: "连续出现动作变差、睡不好时先降低训练负担。",
        anchor: "形成反馈闭环",
        points: [
          {
            label: "信号",
            text: "看表现、睡眠与日常精神的共同变化",
          },
          {
            label: "边界",
            text: "疼痛、胸痛或晕厥不能当作有效刺激",
          },
        ],
      },
      {
        title: "用下一次表现修正这一次安排",
        lead: "训练是持续调整的循环，没有固定的万能恢复钟。",
        takeaway: "记录任务、用力感与下次表现，再决定维持或调整。",
        anchor: "进入动作力学",
        points: [
          {
            label: "可继续",
            text: "表现稳定、状态良好时逐渐推进",
          },
          {
            label: "需改变",
            text: "异常症状及时停止并寻求评估",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch01",
  title: "01 适应与训练剂量",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="适应与训练剂量"
        sub="目标、刺激、恢复和反馈必须连起来看"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="跑得更久，为什么搬箱子仍吃力？"
        hue="blue"
        onClick={select ? () => select("ft-ch01-specific") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="同一重量越练越轻松，还要怎么变？"
        hue="yellow"
        onClick={select ? () => select("ft-ch01-progress") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="今天很拼，明天一定就更强吗？"
        hue="sage"
        onClick={select ? () => select("ft-ch01-recover") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="同样流汗，身体接到的任务不同"
        sub="小林想轻松搬起一箱书，却只记录每天出了多少汗"
      />
      <DiagramZone
        x={54}
        y={116}
        w={310}
        h={275}
        title="现在反复做的事"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={166}
          cells={[
            { text: "步行", w: 130, hue: "blue" },
            { text: "持续 30 分钟", w: 130 },
          ]}
        />
        <path
          d="M 110 309 Q 180 230 290 309"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={5}
        />
        <Caption x={210} y={353}>
          长时间反复迈步
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={432}
        y={116}
        w={310}
        h={275}
        title="真正希望做好的事"
        hue="yellow"
      >
        <SlotTape
          x={456}
          y={166}
          cells={[
            { text: "搬箱", w: 130, hue: "yellow" },
            { text: "短时承重", w: 130 },
          ]}
        />
        <circle
          cx={540}
          cy={252}
          r={18}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 540 270 L 555 310 L 525 350 M 555 310 L 585 350 M 548 287 L 610 288"
          fill="none"
          stroke="#231f1d"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <Card x={604} y={267} w={93} h={55} title="书箱" hue="yellow" />
      </DiagramZone>
      <Arrow
        points={[
          [372, 250],
          [422, 250],
        ]}
        dashed
      />
      <Caption y={450}>
        汗水受温度和衣物影响，不能单独回答任务有没有进步
      </Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="把一箱书拆成三个训练要求"
        sub="任务需要什么，训练就应接近什么"
      />
      <ArtifactWindow
        x={219}
        y={106}
        w={362}
        h={72}
        title="目标：从地面拿起并搬运书箱"
        hue="yellow"
      />
      <Arrow
        points={[
          [400, 182],
          [400, 222],
        ]}
      />
      <DiagramZone x={52} y={246} w={214} h={168} title="离开地面" hue="blue">
        <path
          d="M 91 358 L 143 308 L 213 358"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={8}
        />
        <Caption x={159} y={389}>
          髋膝协同伸展
        </Caption>
      </DiagramZone>
      <DiagramZone x={294} y={246} w={214} h={168} title="抱住物体" hue="peach">
        <Card x={341} y={293} w={120} h={55} title="承重" hue="peach" />
        <Caption x={401} y={389}>
          上肢与躯干稳定
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={536}
        y={246}
        w={214}
        h={168}
        title="走到目的地"
        hue="sage"
      >
        <SlotTape
          x={556}
          y={302}
          cells={[
            { text: "左", w: 56, hue: "sage" },
            { text: "右", w: 56 },
            { text: "左", w: 56, hue: "sage" },
          ]}
        />
        <Caption x={643} y={389}>
          持物行走与平衡
        </Caption>
      </DiagramZone>
      <Caption y={460}>动作练习与目标相近，才更容易把能力用回生活</Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="专项不是只练一件事"
        sub="把日常活动需要的几种能力放在同一张地图"
      />
      <DiagramZone
        x={59}
        y={118}
        w={681}
        h={294}
        title="出门购物的一段路"
        hue="paper"
      >
        <SlotTape
          x={83}
          y={168}
          cells={[
            { text: "走到商店", w: 210, hue: "blue" },
            { text: "拿起物品", w: 210, hue: "yellow" },
            { text: "提袋回家", w: 210, hue: "sage" },
          ]}
        />
        <Caption x={188} y={267}>
          维持活动的能力
        </Caption>
        <Caption x={398} y={267}>
          产生力量的能力
        </Caption>
        <Caption x={608} y={267}>
          承重与稳定协同
        </Caption>
        <Arrow
          points={[
            [188, 287],
            [188, 327],
            [608, 327],
            [608, 287],
          ]}
          dashed
        />
        <Caption y={380}>活动之间有共同基础，也各自需要练习</Caption>
      </DiagramZone>
      <Caption y={461}>
        只走路容易漏掉主要肌群的抗阻训练；只举铁也不能包办心肺
      </Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="任务没变，身体的反应变了"
        sub="同一个人，在相近睡眠和动作条件下比较两次记录"
      />
      <ArtifactWindow
        x={65}
        y={123}
        w={670}
        h={253}
        title="同一动作记录"
        hue="blue"
      >
        <SlotTape
          x={91}
          y={176}
          cells={[
            { text: "训练时间", w: 158 },
            { text: "外部任务", w: 238, hue: "yellow" },
            { text: "完成后的感觉", w: 218 },
          ]}
        />
        <SlotTape
          x={91}
          y={242}
          cells={[
            { text: "起初", w: 158 },
            { text: "同重量 × 同次数", w: 238, hue: "yellow" },
            { text: "明显吃力", w: 218, hue: "peach" },
          ]}
        />
        <SlotTape
          x={91}
          y={308}
          cells={[
            { text: "练习一段时间", w: 158 },
            { text: "同重量 × 同次数", w: 238, hue: "yellow" },
            { text: "更从容", w: 218, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={440}>外部要求固定，主观用力感和动作稳定性可能改善</Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="把所有旋钮一起拧大，会发生什么？"
        sub="昨天还只练两天，今天开始突然增加每一种要求"
      />
      <DiagramZone
        x={54}
        y={124}
        w={692}
        h={201}
        title="同一次变更"
        hue="peach"
      >
        <SlotTape
          x={80}
          y={175}
          cells={[
            { text: "天数 ↑", w: 160, hue: "peach" },
            { text: "时长 ↑", w: 160, hue: "peach" },
            { text: "重量 ↑", w: 160, hue: "peach" },
            { text: "组数 ↑", w: 160, hue: "peach" },
          ]}
        />
        <Caption y={283}>完成不了时，分不清是哪项增加得太快</Caption>
      </DiagramZone>
      <Arrow
        points={[
          [400, 332],
          [400, 367],
        ]}
      />
      <VerdictBadge x={242} y={383} ok={false} text="用累瘫来确认训练有效" />
      <Caption y={458}>训练负担是多项要求叠加，不能只看某一个数字</Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="一次只推进一小步，变化才看得清"
        sub="以同一个动作的训练记录为例"
      />
      <ArtifactWindow
        x={63}
        y={115}
        w={673}
        h={299}
        title="逐步增加要求"
        hue="sage"
      >
        <SlotTape
          x={91}
          y={173}
          cells={[
            { text: "当前", w: 120 },
            { text: "重量固定", w: 180, hue: "blue" },
            { text: "次数稳定完成", w: 314, hue: "sage" },
          ]}
        />
        <Arrow
          points={[
            [398, 220],
            [398, 249],
          ]}
        />
        <SlotTape
          x={91}
          y={259}
          cells={[
            { text: "下一次", w: 120 },
            { text: "重量仍固定", w: 180, hue: "blue" },
            { text: "尝试增加少量次数", w: 314, hue: "yellow" },
          ]}
        />
        <Caption y={355}>范围、节奏和控制仍然保持 → 再考虑下一次推进</Caption>
        <Caption y={388}>若动作变形或状态明显下降 → 维持或减少要求</Caption>
      </ArtifactWindow>
      <Caption y={460}>
        不需要每次都加重量，先确保今天的挑战能被稳定完成
      </Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="疲劳的时间线，比一张自拍更有信息"
        sub="示意同一次训练后，感受和能力并非同步变化"
      />
      <DiagramZone
        x={59}
        y={117}
        w={681}
        h={285}
        title="训练后的不同时间尺度"
        hue="blue"
      >
        <Arrow
          points={[
            [102, 337],
            [693, 337],
          ]}
        />
        <path
          d="M 106 235 C 215 342 290 321 365 268 S 550 202 682 207"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        <Caption x={153} y={367}>
          刚练完
        </Caption>
        <Caption x={388} y={367}>
          恢复中
        </Caption>
        <Caption x={640} y={367}>
          后续训练
        </Caption>
        <Caption x={194} y={175}>
          表现暂时下降
        </Caption>
        <Caption x={570} y={175}>
          恢复后再看趋势
        </Caption>
      </DiagramZone>
      <Caption y={457}>
        曲线说明先疲劳再恢复的关系；每个人都没有同一张精确时刻表
      </Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="下一次训练，先检查身体带来了什么"
        sub="训练记录要把任务要求与恢复状态放在一起"
      />
      <ArtifactWindow
        x={62}
        y={113}
        w={675}
        h={276}
        title="连续几次出现的变化"
        hue="peach"
      >
        <SlotTape
          x={89}
          y={169}
          cells={[
            { text: "相同训练要求", w: 220, hue: "blue" },
            { text: "表现持续下滑", w: 400, hue: "peach" },
          ]}
        />
        <SlotTape
          x={89}
          y={235}
          cells={[
            { text: "睡眠与日常精神", w: 220 },
            { text: "比平常明显更差", w: 400, hue: "peach" },
          ]}
        />
        <SlotTape
          x={89}
          y={301}
          cells={[
            { text: "下一步", w: 220, hue: "sage" },
            { text: "减少负担并重新观察", w: 400, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <VerdictBadge
        x={190}
        y={423}
        ok={false}
        text="把胸痛、晕厥或锐痛当成突破信号"
      />
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="一次记录，接住下一次调整"
        sub="身体反馈决定下一步，而不是被日历强迫加码"
      />
      <Card
        x={74}
        y={125}
        w={234}
        h={70}
        title="安排可完成的刺激"
        hue="yellow"
      />
      <Card
        x={487}
        y={125}
        w={234}
        h={70}
        title="留出恢复与生活空间"
        hue="blue"
      />
      <Arrow
        points={[
          [312, 160],
          [480, 160],
        ]}
      />
      <Card
        x={487}
        y={327}
        w={234}
        h={70}
        title="对照下一次完成质量"
        hue="sage"
      />
      <Card
        x={74}
        y={327}
        w={234}
        h={70}
        title="维持、渐进或减量"
        hue="lavender"
      />
      <Arrow
        points={[
          [603, 200],
          [603, 320],
        ]}
      />
      <Arrow
        points={[
          [480, 362],
          [315, 362],
        ]}
      />
      <Arrow
        points={[
          [190, 320],
          [190, 201],
        ]}
      />
      <Caption y={263}>记录：做了什么 / 有多费力 / 下一次做得怎样</Caption>
      <Caption y={461}>有持续异常症状时停止活动，先把原因弄清楚</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch01-guide": [
    {
      label: "适应与训练剂量问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch01-specific": [
    { label: "出汗很多，目标却没练到", canvas: "2d", render: () => <A /> },
    { label: "把目标翻译成身体要做的事", canvas: "2d", render: () => <B /> },
    { label: "专项练习也需要基础托底", canvas: "2d", render: () => <C /> },
  ],
  "ft-ch01-progress": [
    { label: "原来的挑战慢慢变得轻松", canvas: "2d", render: () => <D /> },
    { label: "一次把四项都加上去", canvas: "2d", render: () => <E /> },
    { label: "下一次只多一点要求", canvas: "2d", render: () => <F /> },
  ],
  "ft-ch01-recover": [
    { label: "训练之后，疲劳暂时遮住能力", canvas: "2d", render: () => <G /> },
    { label: "疲劳没消就继续加码", canvas: "2d", render: () => <H /> },
    { label: "用下一次表现修正这一次安排", canvas: "2d", render: () => <I /> },
  ],
};
