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
    id: "ft-ch04-guide",
    title: "本章导读",
    scene: "ft-ch04-guide",
    isOverview: true,
    steps: [
      {
        title: "有氧与能量系统",
        lead: "有氧训练要同时看强度、持续时间与恢复。",
        anchor: "先看共同供能",
        points: [
          {
            label: "共同供能",
            text: "供能途径共同参与，活动要求改变各自侧重",
          },
          {
            label: "辨认强度",
            text: "用自己的呼吸和感受判断相对强度",
          },
          {
            label: "持续与间歇",
            text: "持续与间歇都要匹配当前能力和恢复",
          },
        ],
        takeaway: "先找到能稳定维持的强度，再组织一周活动。",
      },
    ],
  },
  {
    id: "ft-ch04-energy",
    title: "4.1 共同供能",
    scene: "ft-ch04-energy",
    steps: [
      {
        title: "肌肉每次收缩都要使用 ATP",
        lead: "不同供能途径共同补充肌肉消耗的 ATP。",
        takeaway: "先用共同供能理解运动，不按项目贴纯有氧标签。",
        anchor: "提高供能要求",
        points: [
          {
            label: "共同点",
            text: "力量练习和跑步都要持续补充 ATP",
          },
          {
            label: "途径",
            text: "磷酸原、糖酵解与氧化途径协同参与",
          },
        ],
      },
      {
        title: "突然加速，供能的侧重改变",
        lead: "强度提高时，快速供能途径的要求会增加。",
        takeaway: "冲刺后留出恢复，不把每段活动都做成全力。",
        anchor: "持续维持活动",
        points: [
          {
            label: "并行",
            text: "某条途径更突出，不代表其他途径关闭",
          },
          {
            label: "代价",
            text: "高功率难以长时间维持",
          },
        ],
      },
      {
        title: "活动持续，氧化供能承担重要角色",
        lead: "身体依活动强度与持续时间调整供能组合。",
        takeaway: "不要等待某个燃脂起点才开始计算活动价值。",
        anchor: "比较相对强度",
        points: [
          {
            label: "参与",
            text: "氧化供能从活动开始就参与",
          },
          {
            label: "误区",
            text: "不存在统一的几分钟后才开始燃脂开关",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch04-intensity",
    title: "4.2 辨认强度",
    scene: "ft-ch04-intensity",
    steps: [
      {
        title: "同一速度，身体感受可能不同",
        lead: "相对强度取决于任务对这个人有多难。",
        takeaway: "选择速度时同时观察呼吸与全身用力感。",
        anchor: "听听能说几句",
        points: [
          {
            label: "个体",
            text: "体能、环境和当天状态影响感受",
          },
          {
            label: "比较",
            text: "别人能轻松维持的速度，未必适合自己",
          },
        ],
      },
      {
        title: "谈话法把强度变成能听见的线索",
        lead: "中等强度通常能说话，唱歌却比较困难。",
        takeaway: "活动时试说一句完整的话，观察是否需要频繁换气。",
        anchor: "加上用力刻度",
        points: [
          {
            label: "中等",
            text: "可以交谈但难唱歌",
          },
          {
            label: "较高",
            text: "往往说不了几个字就要换气",
          },
        ],
      },
      {
        title: "用 0–10 分刻度对照呼吸",
        lead: "中等强度常约 5–6 分，较高强度常从 7–8 分起。",
        takeaway: "把感受分数与谈话表现一起记录。",
        anchor: "拉成长时间段",
        points: [
          {
            label: "端点",
            text: "0 是坐着的用力程度，10 是最大努力",
          },
          {
            label: "校验",
            text: "刻度是主观工具，药物与疾病也可能影响反应",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch04-structure",
    title: "4.3 持续与间歇",
    scene: "ft-ch04-structure",
    steps: [
      {
        title: "持续训练把要求保持在可维持范围",
        lead: "连续活动便于练习稳定配速与呼吸。",
        takeaway: "从能舒适完成的时间开始，再逐步延长。",
        anchor: "插入恢复间隔",
        points: [
          {
            label: "选择",
            text: "快走、骑车或游泳都可组织成持续活动",
          },
          {
            label: "条件",
            text: "动作与强度需适合关节状态和当前能力",
          },
        ],
      },
      {
        title: "间歇把较难的段落与恢复交替",
        lead: "恢复段让身体有机会重复较高要求的活动。",
        takeaway: "先保证恢复段能缓下来，再增加较难段落。",
        anchor: "汇总一周活动",
        points: [
          {
            label: "结构",
            text: "快与慢都在同一段活动里",
          },
          {
            label: "边界",
            text: "间歇不等于全力冲刺，也不天然优于持续训练",
          },
        ],
      },
      {
        title: "把一周活动算清楚，再逐步增加",
        lead: "一般成人可朝每周 150–300 分钟中等强度活动积累。",
        takeaway: "先累计本周可完成的活动，再逐步向建议范围靠近。",
        anchor: "安排一周训练",
        points: [
          {
            label: "替代",
            text: "也可选 75–150 分钟较高强度，或等量组合",
          },
          {
            label: "补全",
            text: "另安排至少每周 2 天主要肌群强化；少量活动也有益",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch04",
  title: "04 有氧与能量系统",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="有氧与能量系统"
        sub="供能途径共同工作，呼吸与感受帮助判断当下要求"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="开始跑步，身体何时才打开有氧？"
        hue="blue"
        onClick={select ? () => select("ft-ch04-energy") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="同样速度，为什么有人聊天有人喘？"
        hue="yellow"
        onClick={select ? () => select("ft-ch04-intensity") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="是一次走很久，还是快慢交替？"
        hue="sage"
        onClick={select ? () => select("ft-ch04-structure") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="肌肉收缩，三条途径共同补充 ATP"
        sub="线条表示同时参与，不表示固定供能比例"
      />
      <ArtifactWindow
        x={60}
        y={113}
        w={273}
        h={278}
        title="补充 ATP 的途径"
        hue="blue"
      >
        <SlotTape
          x={82}
          y={169}
          cells={[{ text: "磷酸原途径", w: 225, hue: "yellow" }]}
        />
        <SlotTape
          x={82}
          y={245}
          cells={[{ text: "糖酵解途径", w: 225, hue: "peach" }]}
        />
        <SlotTape
          x={82}
          y={321}
          cells={[{ text: "氧化途径", w: 225, hue: "sage" }]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [340, 189],
          [408, 189],
          [408, 263],
          [474, 263],
        ]}
      />
      <Arrow
        points={[
          [340, 266],
          [474, 266],
        ]}
      />
      <Arrow
        points={[
          [340, 342],
          [408, 342],
          [408, 269],
        ]}
      />
      <ArtifactWindow
        x={478}
        y={197}
        w={256}
        h={136}
        title="共同补充 ATP"
        hue="yellow"
      >
        <Caption x={606} y={259}>
          肌肉持续使用
        </Caption>
        <Caption x={606} y={304}>
          完成收缩与运动
        </Caption>
      </ArtifactWindow>
      <Caption y={456}>这些是供能途径，不是三个互斥的运动模式</Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="从平缓移动到突然加速，配合发生变化"
        sub="要求变大时，快速补充 ATP 的需求上升"
      />
      <DiagramZone x={61} y={114} w={677} h={291} title="突然加速" hue="yellow">
        <SlotTape
          x={86}
          y={167}
          cells={[
            { text: "慢走", w: 200, hue: "blue" },
            { text: "加速上坡", w: 220, hue: "peach" },
            { text: "减速恢复", w: 200, hue: "sage" },
          ]}
        />
        <path
          d="M 110 328 L 274 328 L 325 261 L 465 261 L 523 328 L 690 328"
          stroke="#cf745c"
          strokeWidth={5}
          fill="none"
        />
        <Caption x={397} y={243}>
          短时功率要求提高
        </Caption>
        <Caption x={397} y={378}>
          三条途径仍然共同参与，身体并没有切断氧化供能
        </Caption>
      </DiagramZone>
      <Caption y={460}>
        能量供给与疲劳相互牵制，所以很高的输出难以一直持续
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="从第一步起，氧化供能就在参与"
        sub="持续活动改变参与侧重，没有统一的开启时刻"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={290}
        title="一段持续步行"
        hue="sage"
      >
        <Arrow
          points={[
            [109, 340],
            [689, 340],
          ]}
        />
        <path
          d="M 111 291 C 184 279 214 224 296 213 L 680 213"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={5}
        />
        <path
          d="M 111 238 C 169 247 211 281 296 288 L 680 288"
          fill="none"
          stroke="#cf745c"
          strokeWidth={3}
        />
        <Caption x={187} y={374}>
          开始活动
        </Caption>
        <Caption x={608} y={374}>
          持续进行
        </Caption>
        <Caption x={506} y={186}>
          氧化供能持续参与
        </Caption>
        <Caption x={506} y={263}>
          快速途径仍参与
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        绿色表示氧化途径，红色合并表示快速供能途径
      </Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="同一段坡路，两个人的任务并不一样"
        sub="相同速度不等于相同的相对强度"
      />
      <ArtifactWindow
        x={65}
        y={116}
        w={670}
        h={100}
        title="相同条件：同一坡度、相同前进速度"
        hue="blue"
      >
        <Caption y={179}>外部任务一致</Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [271, 221],
          [271, 267],
        ]}
      />
      <Arrow
        points={[
          [564, 221],
          [564, 267],
        ]}
      />
      <DiagramZone
        x={65}
        y={291}
        w={313}
        h={114}
        title="经常运动的小林"
        hue="sage"
      >
        <Caption x={221} y={337}>
          呼吸变快，仍能交谈
        </Caption>
        <Caption x={221} y={379}>
          相对要求较低
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={422}
        y={291}
        w={313}
        h={114}
        title="刚开始锻炼的小周"
        hue="peach"
      >
        <Caption x={578} y={337}>
          明显喘气，难说整句
        </Caption>
        <Caption x={578} y={379}>
          相对要求较高
        </Caption>
      </DiagramZone>
      <Caption y={460}>选择自己的活动速度，要看自己的反应</Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="不用先看手表，先听自己能说多少"
        sub="用活动中的交谈表现，粗略辨认有氧强度"
      />
      <ArtifactWindow
        x={61}
        y={114}
        w={678}
        h={129}
        title="中等强度时常见的表现"
        hue="sage"
      >
        <SlotTape
          x={88}
          y={169}
          cells={[
            { text: "可以", w: 100, hue: "sage" },
            { text: "完整", w: 100, hue: "sage" },
            { text: "说完", w: 100, hue: "sage" },
            { text: "一句话", w: 130, hue: "sage" },
            { text: "但难唱歌", w: 190, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={61}
        y={286}
        w={678}
        h={119}
        title="较高强度时常见的表现"
        hue="peach"
      >
        <SlotTape
          x={88}
          y={340}
          cells={[
            { text: "几个字", w: 170, hue: "peach" },
            { text: "换气", w: 140, hue: "blue" },
            { text: "几个字", w: 170, hue: "peach" },
            { text: "换气", w: 140, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={459}>谈话法是实用线索，不能取代身体异常症状的判断</Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="主观用力感，也能形成统一刻度"
        sub="用 0–10 分描述有氧活动当下的全身努力程度"
      />
      <DiagramZone
        x={61}
        y={114}
        w={678}
        h={291}
        title="相对强度尺"
        hue="paper"
      >
        <SlotTape
          x={88}
          y={177}
          cells={Array.from({ length: 11 }, (_, n) => ({
            text: String(n),
            w: 56,
            hue:
              n >= 7
                ? ("peach" as const)
                : n >= 5
                  ? ("yellow" as const)
                  : ("paper" as const),
          }))}
        />
        <Caption x={125} y={260}>
          坐着：0
        </Caption>
        <Caption x={663} y={260}>
          最大：10
        </Caption>
        <Arrow
          points={[
            [396, 228],
            [396, 289],
          ]}
        />
        <Arrow
          points={[
            [508, 228],
            [508, 289],
          ]}
        />
        <Caption x={338} y={326}>
          5–6：中等
        </Caption>
        <Caption x={572} y={326}>
          7–8 起：较高
        </Caption>
        <Caption y={378}>同时对照呼吸、谈话表现和当天身体状态</Caption>
      </DiagramZone>
      <Caption y={459}>不要把有氧用力刻度直接等同于力量训练的剩余次数</Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="持续训练：把一段时间走得稳定"
        sub="例如在平路上，找能维持交谈的步行节奏"
      />
      <DiagramZone
        x={61}
        y={114}
        w={678}
        h={292}
        title="一段活动的组织方式"
        hue="sage"
      >
        <SlotTape
          x={88}
          y={167}
          cells={[
            { text: "慢慢进入", w: 150, hue: "blue" },
            { text: "稳定维持", w: 320, hue: "sage" },
            { text: "逐渐放缓", w: 150, hue: "blue" },
          ]}
        />
        <path
          d="M 111 337 L 238 278 L 558 278 L 686 337"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={5}
        />
        <Caption y={258}>可持续的活动要求</Caption>
        <Caption y={377}>先稳住呼吸和动作，再考虑延长时间</Caption>
      </DiagramZone>
      <Caption y={459}>
        时间少也可以分段活动，每一段活动都能计入日常积累
      </Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="间歇：把恢复真正放进活动里"
        sub="较难段落与较轻松段落交替，不要求每段全力"
      />
      <DiagramZone
        x={61}
        y={114}
        w={678}
        h={292}
        title="快慢交替的一段活动"
        hue="yellow"
      >
        <SlotTape
          x={88}
          y={168}
          cells={[
            { text: "较快", w: 103, hue: "peach" },
            { text: "放缓", w: 103, hue: "blue" },
            { text: "较快", w: 103, hue: "peach" },
            { text: "放缓", w: 103, hue: "blue" },
            { text: "较快", w: 103, hue: "peach" },
            { text: "放缓", w: 103, hue: "blue" },
          ]}
        />
        <path
          d="M 111 326 L 111 265 H 191 V 326 H 294 V 265 H 397 V 326 H 500 V 265 H 603 V 326 H 688"
          fill="none"
          stroke="#cf745c"
          strokeWidth={4}
        />
        <Caption y={377}>后面段落越来越失控 → 检查快段要求与恢复安排</Caption>
      </DiagramZone>
      <Caption y={459}>
        有胸痛、头晕等异常症状时停止，不把恢复段用来硬撑下一轮
      </Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="一周总量，有氧和肌力分别记账"
        sub="一般 18–64 岁成人：从少量开始，逐步积累"
      />
      <ArtifactWindow
        x={61}
        y={112}
        w={678}
        h={133}
        title="有氧活动的一种安排"
        hue="sage"
      >
        <SlotTape
          x={88}
          y={166}
          cells={["一", "二", "三", "四", "五"].map((day) => ({
            text: day + " · 30 分",
            w: 123,
            hue: "sage" as const,
          }))}
        />
        <Caption y={226}>每次中等强度 → 合计 150 分钟</Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={61}
        y={286}
        w={678}
        h={117}
        title="肌力强化另行覆盖主要肌群"
        hue="yellow"
      >
        <SlotTape
          x={88}
          y={341}
          cells={[
            { text: "每周至少 2 天", w: 310, hue: "yellow" },
            { text: "不由步行分钟数自动替代", w: 310 },
          ]}
        />
      </ArtifactWindow>
      <Caption y={458}>
        高龄者还应安排平衡与多种功能活动；有慢性病时结合个人状况调整
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch04-guide": [
    {
      label: "有氧与能量系统问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch04-energy": [
    { label: "肌肉每次收缩都要使用 ATP", canvas: "2d", render: () => <A /> },
    { label: "突然加速，供能的侧重改变", canvas: "2d", render: () => <B /> },
    {
      label: "活动持续，氧化供能承担重要角色",
      canvas: "2d",
      render: () => <C />,
    },
  ],
  "ft-ch04-intensity": [
    { label: "同一速度，身体感受可能不同", canvas: "2d", render: () => <D /> },
    {
      label: "谈话法把强度变成能听见的线索",
      canvas: "2d",
      render: () => <E />,
    },
    { label: "用 0–10 分刻度对照呼吸", canvas: "2d", render: () => <F /> },
  ],
  "ft-ch04-structure": [
    {
      label: "持续训练把要求保持在可维持范围",
      canvas: "2d",
      render: () => <G />,
    },
    { label: "间歇把较难的段落与恢复交替", canvas: "2d", render: () => <H /> },
    {
      label: "把一周活动算清楚，再逐步增加",
      canvas: "2d",
      render: () => <I />,
    },
  ],
};
