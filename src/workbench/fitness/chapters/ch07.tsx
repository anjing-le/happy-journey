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
    id: "ft-ch07-guide",
    title: "本章导读",
    scene: "ft-ch07-guide",
    isOverview: true,
    steps: [
      {
        title: "恢复与常见风险",
        lead: "恢复要看生活状态，风险要看具体症状和环境。",
        anchor: "先看生活负担",
        points: [
          {
            label: "恢复从生活开始",
            text: "恢复反应受到睡眠和生活负担共同影响",
          },
          {
            label: "分清疲劳与警报",
            text: "酸痛不等于有效，异常症状优先于训练计划",
          },
          {
            label: "让环境进入计划",
            text: "环境会改变活动要求，预防与停止信号要提前知道",
          },
        ],
        takeaway: "每次活动前，先检查状态与今天的环境。",
      },
    ],
  },
  {
    id: "ft-ch07-rest",
    title: "7.1 恢复从生活开始",
    scene: "ft-ch07-rest",
    steps: [
      {
        title: "同一训练，也带着不同的生活负担",
        lead: "睡眠、工作与心理压力会影响当天能承担的要求。",
        takeaway: "计划加量前，先回顾最近睡眠和日常精神。",
        anchor: "留出睡眠空间",
        points: [
          {
            label: "总负担",
            text: "工作忙和训练增加可能同时发生",
          },
          {
            label: "调整",
            text: "状态明显变差时，先缩小任务再观察",
          },
        ],
      },
      {
        title: "睡眠要留时间，也要看质量",
        lead: "18–60 岁成人通常应规律地每晚睡至少 7 小时。",
        takeaway: "先固定可持续的起床与入睡时段。",
        anchor: "观察恢复表现",
        points: [
          {
            label: "时长",
            text: "建议因年龄与个人需要而异",
          },
          {
            label: "质量",
            text: "睡够时长仍持续困倦或睡不好，需要关注原因",
          },
        ],
      },
      {
        title: "恢复得怎样，回到下一次动作里看",
        lead: "睡眠记录、精神和完成质量要一起观察。",
        takeaway: "比较相近要求下的表现，再决定是否推进。",
        anchor: "酸痛何时出现",
        points: [
          {
            label: "可维持",
            text: "状态与完成质量稳定时，继续当前安排",
          },
          {
            label: "需让步",
            text: "多项状态持续变差时，先减少负担",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch07-signals",
    title: "7.2 分清疲劳与警报",
    scene: "ft-ch07-signals",
    steps: [
      {
        title: "陌生训练之后，酸痛可能晚些出现",
        lead: "延迟性酸痛常见于不熟悉或要求更高的练习之后。",
        takeaway: "酸痛时减少挑战，先看日常动作是否受影响。",
        anchor: "不要只靠酸痛",
        points: [
          {
            label: "时间",
            text: "可能在练完一段时间后出现",
          },
          {
            label: "区别",
            text: "出现时间不能独自证明它一定安全",
          },
        ],
      },
      {
        title: "酸不酸，不能替你验收训练",
        lead: "酸痛强弱与长期进步不是同一把尺。",
        takeaway: "用动作质量和多次表现看效果，不追求每次都酸。",
        anchor: "遇到异常信号",
        points: [
          {
            label: "适应",
            text: "熟悉训练后不太酸，仍可能继续进步",
          },
          {
            label: "警惕",
            text: "持续加重、肿胀或影响功能时需要评估",
          },
        ],
      },
      {
        title: "有些信号要停止，有些还要立即求助",
        lead: "持续胸部不适伴气短、冷汗等，应紧急寻求医疗帮助。",
        takeaway: "发生警报症状时停止活动，不先尝试再做一组。",
        anchor: "天气改变要求",
        points: [
          {
            label: "局部",
            text: "突发明显疼痛或无法正常使用肢体时停止并评估",
          },
          {
            label: "全身",
            text: "晕厥、意识异常或严重不适不能当作普通疲劳",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch07-heat",
    title: "7.3 让环境进入计划",
    scene: "ft-ch07-heat",
    steps: [
      {
        title: "热天改变了同一段活动的要求",
        lead: "高温环境下运动，更容易脱水和发生热相关疾病。",
        takeaway: "出门前看天气，调整时段、地点与活动要求。",
        anchor: "把降温放进来",
        points: [
          {
            label: "环境",
            text: "不能只复制平时的配速和时间",
          },
          {
            label: "选择",
            text: "避开最热时段，必要时转到凉爽室内",
          },
        ],
      },
      {
        title: "预防要发生在硬撑之前",
        lead: "放慢节奏、合理补水与凉爽环境共同降低风险。",
        takeaway: "热天主动留出休息和补水机会，与同伴互相留意。",
        anchor: "出现不适先停",
        points: [
          {
            label: "补水",
            text: "需要随出汗、环境、时长和健康状况变化",
          },
          {
            label: "边界",
            text: "不把固定杯数或越多越好作为通用规则",
          },
        ],
      },
      {
        title: "头晕或虚弱时，先停下来降温",
        lead: "热中出现不适，不靠意志完成原定任务。",
        takeaway: "立即停止活动、移到凉爽处，及时寻求医疗帮助。",
        anchor: "进入长期反馈",
        points: [
          {
            label: "紧急",
            text: "意识混乱、倒地等情况要立即呼叫当地急救",
          },
          {
            label: "保护",
            text: "意识不清时不要强行喂水，协助降温并等救援",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch07",
  title: "07 恢复与常见风险",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="恢复与常见风险"
        sub="从正常训练反应走到停止与求助的分界"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="昨晚只睡几小时，今天还能照表加码吗？"
        hue="blue"
        onClick={select ? () => select("ft-ch07-rest") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="练完酸痛，是不是就能证明练对了？"
        hue="yellow"
        onClick={select ? () => select("ft-ch07-signals") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="同样跑一段，热天为什么更难撑？"
        hue="sage"
        onClick={select ? () => select("ft-ch07-heat") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="日历上同一格，身体带来的条件不同"
        sub="小林这周训练没加，夜间加班却多了"
      />
      <ArtifactWindow
        x={61}
        y={112}
        w={677}
        h={288}
        title="同一训练日前的对照"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={166}
          cells={[
            { text: "平常的一周", w: 205 },
            { text: "正常睡眠", w: 205, hue: "sage" },
            { text: "工作安排稳定", w: 205, hue: "sage" },
          ]}
        />
        <SlotTape
          x={87}
          y={232}
          cells={[
            { text: "最近的一周", w: 205 },
            { text: "连续晚睡", w: 205, hue: "peach" },
            { text: "工作负担增加", w: 205, hue: "peach" },
          ]}
        />
        <Caption y={335}>训练要求没有变化，不代表当天的总负担没有变化</Caption>
        <Caption y={377}>先调整当次要求，再看状态是否回稳</Caption>
      </ArtifactWindow>
      <Caption y={459}>
        恢复安排要包含真实生活，不能只计算两次训练之间隔了多久
      </Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="先从一天里，给睡眠留出位置"
        sub="18–60 岁成人：规律每晚至少 7 小时，也关注睡眠质量"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={288}
        title="从临时挤时间到规律作息"
        hue="lavender"
      >
        <circle
          cx={242}
          cy={260}
          r={89}
          fill="#f2edf9"
          stroke="#231f1d"
          strokeWidth={3}
        />
        <path
          d="M 242 196 V 260 L 288 291"
          fill="none"
          stroke="#231f1d"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <Caption x={242} y={375}>
          保留足够的睡眠机会
        </Caption>
        <SlotTape
          x={399}
          y={175}
          cells={[{ text: "相对固定的起床时间", w: 303, hue: "lavender" }]}
        />
        <SlotTape
          x={399}
          y={248}
          cells={[{ text: "给入睡提前留空间", w: 303, hue: "lavender" }]}
        />
        <Caption x={550} y={341}>
          醒来是否恢复精神，也要记录
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        长期睡不好或睡够仍明显困倦时，先寻求评估，而非不断加训练
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="把恢复状态带回下一次训练"
        sub="不要只凭一个分数判断今天必须冲还是必须停"
      />
      <DiagramZone
        x={61}
        y={115}
        w={677}
        h={287}
        title="三类信息互相对照"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={167}
          cells={[
            { text: "睡眠", w: 205, hue: "lavender" },
            { text: "日常精神", w: 205, hue: "blue" },
            { text: "动作完成质量", w: 205, hue: "yellow" },
          ]}
        />
        <Arrow
          points={[
            [395, 218],
            [395, 263],
          ]}
        />
        <Card
          x={204}
          y={285}
          w={383}
          h={65}
          title="维持 / 减少要求 / 处理异常"
          hue="sage"
        />
        <Caption y={379}>多项状态持续变差，就先给计划减负</Caption>
      </DiagramZone>
      <Caption y={459}>完成质量与生活状态一起回稳后，再考虑继续增加</Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="陌生练习后的酸痛，有时不会立刻出现"
        sub="感受可能在训练之后才逐渐变明显"
      />
      <DiagramZone
        x={61}
        y={115}
        w={677}
        h={287}
        title="一次陌生练习后的感受"
        hue="yellow"
      >
        <Arrow
          points={[
            [108, 342],
            [688, 342],
          ]}
        />
        <path
          d="M 112 313 C 224 312 245 216 376 206 S 550 276 683 313"
          fill="none"
          stroke="#c99e32"
          strokeWidth={5}
        />
        <Caption x={156} y={375}>
          练习结束
        </Caption>
        <Caption x={390} y={375}>
          稍后更明显
        </Caption>
        <Caption x={626} y={375}>
          逐渐缓解
        </Caption>
        <Caption x={251} y={174}>
          不熟悉的动作或更高要求后可能出现
        </Caption>
      </DiagramZone>
      <Caption y={458}>
        酸痛出现与缓解的时间，因训练任务和个人反应而不同
      </Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="酸痛和进步，分别记录"
        sub="不能用今天更酸，推断以后一定更强"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={677}
        h={287}
        title="两种不同的观察"
        hue="paper"
      >
        <SlotTape
          x={87}
          y={168}
          cells={[
            { text: "训练后的感受", w: 205, hue: "yellow" },
            { text: "酸痛、僵硬或不明显", w: 410 },
          ]}
        />
        <SlotTape
          x={87}
          y={237}
          cells={[
            { text: "多次训练的表现", w: 205, hue: "sage" },
            { text: "相近要求下，控制和能力怎样变化", w: 410 },
          ]}
        />
        <Caption y={341}>
          感受可以提醒你调整要求，效果仍要回到目标能力看
        </Caption>
        <Caption y={380}>不适持续加重、明显肿胀或影响功能 → 停止并评估</Caption>
      </ArtifactWindow>
      <Caption y={458}>
        不要用额外酸痛，奖励一次本来已经完成得很好的训练
      </Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="出现警报，下一步是停止和求助"
        sub="症状比原定计划更值得优先处理"
      />
      <DiagramZone
        x={61}
        y={115}
        w={310}
        h={287}
        title="突发明显局部问题"
        hue="yellow"
      >
        <Caption x={216} y={190}>
          明显疼痛、无法正常使用肢体
        </Caption>
        <Arrow
          points={[
            [216, 216],
            [216, 269],
          ]}
        />
        <Caption x={216} y={310}>
          停止该活动，寻求评估
        </Caption>
        <Caption x={216} y={372}>
          不要反复试探疼痛
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={427}
        y={115}
        w={310}
        h={287}
        title="需要紧急帮助的信号"
        hue="peach"
      >
        <Caption x={582} y={185}>
          持续胸部不适并伴气短、冷汗
        </Caption>
        <Caption x={582} y={227}>
          或晕厥、意识异常等严重情况
        </Caption>
        <Arrow
          points={[
            [582, 248],
            [582, 295],
          ]}
        />
        <Caption x={582} y={336}>
          立即停止，呼叫当地急救
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        出现紧急信号时立即求助，不必先弄清病因再行动
      </Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="同一条路，热天不再是同一要求"
        sub="先改变环境条件，再决定今天怎么活动"
      />
      <DiagramZone x={61} y={115} w={310} h={287} title="凉爽时段" hue="blue">
        <circle
          cx={285}
          cy={176}
          r={20}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 102 328 Q 212 241 330 328"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={5}
        />
        <Caption x={216} y={376}>
          平常能稳定完成的路线
        </Caption>
      </DiagramZone>
      <DiagramZone x={427} y={115} w={310} h={287} title="炎热时段" hue="peach">
        <circle
          cx={651}
          cy={176}
          r={30}
          fill="#f5c7ba"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 468 328 Q 578 241 696 328"
          fill="none"
          stroke="#cf745c"
          strokeWidth={5}
        />
        <Caption x={582} y={376}>
          脱水与热相关疾病风险增加
        </Caption>
      </DiagramZone>
      <Caption y={459}>别用平时的配速和时长，硬套今天的天气</Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="热天预防，靠几个条件一起改变"
        sub="把降温与补水提前放进活动安排"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={677}
        h={287}
        title="出发前和进行中"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={166}
          cells={[
            { text: "时段与地点", w: 205, hue: "blue" },
            { text: "避开最热时段，选择凉爽环境", w: 410 },
          ]}
        />
        <SlotTape
          x={87}
          y={232}
          cells={[
            { text: "活动要求", w: 205, hue: "yellow" },
            { text: "放慢节奏，留出休息机会", w: 410 },
          ]}
        />
        <SlotTape
          x={87}
          y={298}
          cells={[
            { text: "补水与同伴", w: 205, hue: "sage" },
            { text: "准备饮水，互相留意异常状态", w: 410 },
          ]}
        />
        <Caption y={378}>
          喝水量结合环境、出汗与身体状况，不追求越多越好
        </Caption>
      </ArtifactWindow>
      <Caption y={459}>
        需要限水或有特殊健康情况的人，补水安排先结合医疗建议
      </Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="感觉头晕或虚弱，先结束这段活动"
        sub="迅速转向凉爽环境，不用剩余距离说服自己继续"
      />
      <Card
        x={213}
        y={110}
        w={374}
        h={65}
        title="热中出现头晕、虚弱等不适"
        hue="peach"
      />
      <Arrow
        points={[
          [400, 181],
          [400, 220],
        ]}
      />
      <ArtifactWindow
        x={61}
        y={239}
        w={677}
        h={164}
        title="马上改变下一步"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={294}
          cells={[
            { text: "停止活动", w: 205, hue: "peach" },
            { text: "移到凉爽处并降温", w: 205, hue: "blue" },
            { text: "寻求医疗帮助", w: 205, hue: "sage" },
          ]}
        />
        <Caption y={375}>
          意识混乱或倒地等紧急情况 → 呼叫当地急救，不强行喂水
        </Caption>
      </ArtifactWindow>
      <Caption y={459}>及时处理异常，比把今天剩下的任务做完更优先</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch07-guide": [
    {
      label: "恢复与常见风险问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch07-rest": [
    {
      label: "同一训练，也带着不同的生活负担",
      canvas: "2d",
      render: () => <A />,
    },
    { label: "睡眠要留时间，也要看质量", canvas: "2d", render: () => <B /> },
    {
      label: "恢复得怎样，回到下一次动作里看",
      canvas: "2d",
      render: () => <C />,
    },
  ],
  "ft-ch07-signals": [
    {
      label: "陌生训练之后，酸痛可能晚些出现",
      canvas: "2d",
      render: () => <D />,
    },
    { label: "酸不酸，不能替你验收训练", canvas: "2d", render: () => <E /> },
    {
      label: "有些信号要停止，有些还要立即求助",
      canvas: "2d",
      render: () => <F />,
    },
  ],
  "ft-ch07-heat": [
    { label: "热天改变了同一段活动的要求", canvas: "2d", render: () => <G /> },
    { label: "预防要发生在硬撑之前", canvas: "2d", render: () => <H /> },
    { label: "头晕或虚弱时，先停下来降温", canvas: "2d", render: () => <I /> },
  ],
};
