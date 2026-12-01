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
    id: "ft-ch06-guide",
    title: "本章导读",
    scene: "ft-ch06-guide",
    isOverview: true,
    steps: [
      {
        title: "营养与能量平衡",
        lead: "饮食同时提供能量、身体材料和必要营养。",
        anchor: "先看能量去向",
        points: [
          {
            label: "看懂能量去向",
            text: "能量差影响长期储备，单次体重不能独自说明脂肪变化",
          },
          {
            label: "搭好饮食基础",
            text: "完整饮食需要多类食物，单一营养素不能包办",
          },
          {
            label: "判断是否需要补充",
            text: "补充应对应具体目的，成分证据与产品质量分别核对",
          },
        ],
        takeaway: "先看一日饮食与训练状态，再决定改什么。",
      },
    ],
  },
  {
    id: "ft-ch06-balance",
    title: "6.1 看懂能量去向",
    scene: "ft-ch06-balance",
    steps: [
      {
        title: "身体消耗能量，不只发生在训练时",
        lead: "维持生命、消化食物和日常活动都会消耗能量。",
        takeaway: "回顾一天活动，不把运动手表数字当作全部消耗。",
        anchor: "观察长期差额",
        points: [
          {
            label: "摄入",
            text: "食物和含能量饮料都参与能量输入",
          },
          {
            label: "消耗",
            text: "训练只是全天消耗的一部分",
          },
        ],
      },
      {
        title: "持续差额会改变体内储备",
        lead: "体重变化是动态过程，消耗也会随身体与活动改变。",
        takeaway: "调整饮食后观察多次趋势，不承诺固定速度。",
        anchor: "拆开体重读数",
        points: [
          {
            label: "长期",
            text: "一餐的多或少不能代表长期平衡",
          },
          {
            label: "动态",
            text: "体重、活动和代谢变化会改变后续差额",
          },
        ],
      },
      {
        title: "秤读到的，不只是脂肪",
        lead: "体重包含水分、组织与消化道内容物等。",
        takeaway: "在相近条件下记录，再结合表现和饮食看趋势。",
        anchor: "组合一顿饭",
        points: [
          {
            label: "短期",
            text: "饮水、进食和排泄会改变读数",
          },
          {
            label: "误判",
            text: "一夜体重变化不能直接换算成脂肪变化",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch06-food",
    title: "6.2 搭好饮食基础",
    scene: "ft-ch06-food",
    steps: [
      {
        title: "一顿饭需要多种食物共同完成",
        lead: "蛋白质之外，碳水、脂肪和多种营养也有作用。",
        takeaway: "检查常吃的一餐是否有主食、蔬果和蛋白来源。",
        anchor: "替换食物来源",
        points: [
          {
            label: "能量",
            text: "碳水与脂肪都能参与供能",
          },
          {
            label: "材料",
            text: "蛋白质支持身体组织的维持与修复",
          },
        ],
      },
      {
        title: "用不同食物填同一类营养角色",
        lead: "多样化选择有助于覆盖不同营养需求。",
        takeaway: "在一周里轮换谷物、蔬果、豆类和适合的蛋白来源。",
        anchor: "让供给跟上训练",
        points: [
          {
            label: "蛋白",
            text: "豆类、蛋、鱼肉和奶等提供不同组合",
          },
          {
            label: "蔬果",
            text: "成人每日至少 400 g 蔬果可作为公共健康参照",
          },
        ],
      },
      {
        title: "训练增加时，也要回看吃得够不够",
        lead: "长期供给不足可能影响训练表现与恢复。",
        takeaway: "训练变多后，连同食欲、完成质量和恢复一起观察。",
        anchor: "先定位饮食缺口",
        points: [
          {
            label: "整体",
            text: "不能只靠增加蛋白质弥补所有供给问题",
          },
          {
            label: "差异",
            text: "个人需求随体型、训练与健康状况变化",
          },
        ],
      },
    ],
  },
  {
    id: "ft-ch06-supplement",
    title: "6.3 判断是否需要补充",
    scene: "ft-ch06-supplement",
    steps: [
      {
        title: "先说清楚要补什么，再谈产品",
        lead: "没有具体缺口，产品名称不能替你完成营养判断。",
        takeaway: "先记几天实际饮食，查清哪些食物经常缺席。",
        anchor: "核对产品证据",
        points: [
          {
            label: "基础",
            text: "先从可持续的食物组合改善",
          },
          {
            label: "补充",
            text: "补剂可能帮助特定目的，但不能代替完整饮食",
          },
        ],
      },
      {
        title: "研究有效，不等于每瓶产品都相同",
        lead: "成分证据、适用人群和具体产品质量要分别核对。",
        takeaway: "查看成分与含量、研究对象及产品质量信息。",
        anchor: "作出补充决定",
        points: [
          {
            label: "研究",
            text: "某成分对某目标有效，不代表适合所有人",
          },
          {
            label: "产品",
            text: "混合配方不能自动继承单一成分的证据",
          },
        ],
      },
      {
        title: "把补充放回整个训练生活里",
        lead: "先处理食物、规律训练和睡眠，补剂再按需要考虑。",
        takeaway: "有疾病或正在用药时，先确认相互作用与适用性。",
        anchor: "进入恢复判断",
        points: [
          {
            label: "选择",
            text: "目的不清、成分不明时，先不购买",
          },
          {
            label: "观察",
            text: "使用后有异常反应，停止并寻求专业帮助",
          },
        ],
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "ft-ch06",
  title: "06 营养与能量平衡",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="营养与能量平衡"
        sub="能量平衡看长期，饮食质量看组合，补充要有具体目的"
      />
      <StepBadge x={83} y={147} num={1} />
      <Card
        x={118}
        y={111}
        w={580}
        h={76}
        title="吃少一顿，第二天轻了就是减脂吗？"
        hue="blue"
        onClick={select ? () => select("ft-ch06-balance") : undefined}
      />
      <StepBadge x={83} y={255} num={2} />
      <Card
        x={118}
        y={219}
        w={580}
        h={76}
        title="只吃蛋白质，身体就有足够材料了吗？"
        hue="yellow"
        onClick={select ? () => select("ft-ch06-food") : undefined}
      />
      <StepBadge x={83} y={363} num={3} />
      <Card
        x={118}
        y={327}
        w={580}
        h={76}
        title="买了训练补剂，缺口就一定补上了吗？"
        hue="sage"
        onClick={select ? () => select("ft-ch06-supplement") : undefined}
      />
      <Caption y={466}>从一个问题出发，逐页看清训练条件怎样改变结果</Caption>
    </>
  );
}

function A() {
  return (
    <>
      <Heading
        title="食物进来以后，能量流向一整天"
        sub="运动只是日常消耗的一部分"
      />
      <ArtifactWindow
        x={61}
        y={155}
        w={224}
        h={177}
        title="一天摄入"
        hue="yellow"
      >
        <Caption x={173} y={226}>
          正餐与零食
        </Caption>
        <Caption x={173} y={281}>
          含能量的饮料
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [291, 242],
          [353, 242],
        ]}
      />
      <DiagramZone x={360} y={113} w={378} h={286} title="能量支出" hue="blue">
        <SlotTape
          x={385}
          y={165}
          cells={[{ text: "维持生命活动", w: 325, hue: "blue" }]}
        />
        <SlotTape
          x={385}
          y={231}
          cells={[{ text: "消化食物", w: 325, hue: "yellow" }]}
        />
        <SlotTape
          x={385}
          y={297}
          cells={[{ text: "日常移动与训练", w: 325, hue: "sage" }]}
        />
        <Caption x={548} y={377}>
          各部分随身体与生活变化
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        看一整天与一段时间，不能只把一顿饭与一次训练配对抵消
      </Caption>
    </>
  );
}
function B() {
  return (
    <>
      <Heading
        title="持续的能量差，会推动储备变化"
        sub="身体变化后，原来的摄入与活动也未必形成同样差额"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={287}
        title="从起点到新的状态"
        hue="sage"
      >
        <Arrow
          points={[
            [109, 344],
            [688, 344],
          ]}
        />
        <path
          d="M 113 194 C 255 196 294 278 424 296 S 578 308 684 308"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={5}
        />
        <Caption x={197} y={171}>
          持续改变摄入或活动
        </Caption>
        <Caption x={537} y={274}>
          变化速度可能放缓
        </Caption>
        <Caption x={174} y={375}>
          调整开始
        </Caption>
        <Caption x={621} y={375}>
          时间继续
        </Caption>
      </DiagramZone>
      <Caption y={458}>
        再次对照记录修订安排，不把热量差乘天数当作精确减重预报
      </Caption>
    </>
  );
}
function C() {
  return (
    <>
      <Heading
        title="秤上的数字，是好几类东西相加"
        sub="短期读数变化，不会自动告诉你哪部分变了"
      />
      <ArtifactWindow
        x={61}
        y={113}
        w={677}
        h={129}
        title="体重读数的组成"
        hue="blue"
      >
        <SlotTape
          x={87}
          y={167}
          cells={[
            { text: "水分", w: 154, hue: "blue" },
            { text: "脂肪组织", w: 154, hue: "yellow" },
            { text: "其他组织", w: 154, hue: "sage" },
            { text: "消化道内容", w: 154, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={61}
        y={295}
        w={677}
        h={107}
        title="一天里会发生的事"
        hue="paper"
      >
        <Caption x={205} y={342}>
          吃饭与喝水
        </Caption>
        <Caption x={573} y={342}>
          排泄与出汗
        </Caption>
        <Arrow
          points={[
            [294, 338],
            [479, 338],
          ]}
          dashed
        />
        <Caption y={382}>读数上下变动，不足以独自判断脂肪增减</Caption>
      </DiagramZone>
      <Caption y={459}>固定称重条件，把多个相近条件下的读数放在一起看</Caption>
    </>
  );
}
function D() {
  return (
    <>
      <Heading
        title="餐桌上，各种食物分工合作"
        sub="这顿饭展示组成，份量仍需结合个人需要"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={288}
        title="一顿饭的组合"
        hue="paper"
      >
        <circle
          cx={276}
          cy={265}
          r={105}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={3}
        />
        <ellipse
          cx={240}
          cy={243}
          rx={43}
          ry={31}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path
          d="M 277 310 Q 273 268 309 248 Q 352 250 346 294 Q 327 323 277 310 Z"
          fill="#c2ddc0"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <ellipse
          cx={240}
          cy={304}
          rx={29}
          ry={21}
          fill="#f5c7ba"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <circle
          cx={320}
          cy={216}
          r={20}
          fill="#f5df98"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <Caption x={526} y={192}>
          主食：供能与相关营养
        </Caption>
        <Caption x={526} y={249}>
          蔬果：纤维和多种微量营养
        </Caption>
        <Caption x={526} y={306}>
          蛋白来源：身体材料
        </Caption>
        <Caption x={526} y={363}>
          脂肪也参与整体饮食
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        先把经常遗漏的食物角色补全，再讨论某一种营养素的精细数字
      </Caption>
    </>
  );
}
function E() {
  return (
    <>
      <Heading
        title="同一个营养角色，可以有多种食物选择"
        sub="轮换食物，也让饮食更容易持续"
      />
      <ArtifactWindow
        x={61}
        y={113}
        w={677}
        h={288}
        title="一周食物选择"
        hue="sage"
      >
        <SlotTape
          x={87}
          y={166}
          cells={[
            { text: "蛋白来源", w: 156, hue: "peach" },
            { text: "豆类 / 蛋 / 鱼肉 / 奶", w: 460 },
          ]}
        />
        <SlotTape
          x={87}
          y={233}
          cells={[
            { text: "主食选择", w: 156, hue: "yellow" },
            { text: "谷物 / 全谷物 / 合适的薯类", w: 460 },
          ]}
        />
        <SlotTape
          x={87}
          y={300}
          cells={[
            { text: "蔬果选择", w: 156, hue: "sage" },
            { text: "不同种类与颜色，轮换搭配", w: 460 },
          ]}
        />
        <Caption y={379}>
          食物不是只含一种营养，各类选择共同组成完整饮食
        </Caption>
      </ArtifactWindow>
      <Caption y={458}>
        成人蔬果每日至少 400 g 是公共健康参照，具体选择结合身体状况
      </Caption>
    </>
  );
}
function F() {
  return (
    <>
      <Heading
        title="训练量增加，供给也要重新检查"
        sub="小林增加了练习，却同时不断删减正餐"
      />
      <DiagramZone
        x={62}
        y={114}
        w={674}
        h={287}
        title="两种变化叠在一起"
        hue="peach"
      >
        <SlotTape
          x={88}
          y={168}
          cells={[
            { text: "训练要求", w: 205, hue: "yellow" },
            { text: "原有活动", w: 205 },
            { text: "又加一段", w: 205, hue: "peach" },
          ]}
        />
        <SlotTape
          x={88}
          y={235}
          cells={[
            { text: "饮食供给", w: 205, hue: "blue" },
            { text: "删掉一餐", w: 205, hue: "peach" },
            { text: "再减少份量", w: 205, hue: "peach" },
          ]}
        />
        <Arrow
          points={[
            [397, 285],
            [397, 327],
          ]}
        />
        <Caption y={365}>若表现与恢复持续变差，不能只要求自己更有毅力</Caption>
      </DiagramZone>
      <Caption y={458}>
        回看整体进食与训练负担，必要时请营养和医疗专业人员协助
      </Caption>
    </>
  );
}
function G() {
  return (
    <>
      <Heading
        title="打开补剂之前，先打开饮食记录"
        sub="先看缺了什么，别从包装反推自己需要什么"
      />
      <ArtifactWindow
        x={62}
        y={114}
        w={674}
        h={287}
        title="小林的日常饮食回顾"
        hue="yellow"
      >
        <SlotTape
          x={88}
          y={166}
          cells={[
            { text: "早餐", w: 160 },
            { text: "只有一杯饮料", w: 456, hue: "peach" },
          ]}
        />
        <SlotTape
          x={88}
          y={231}
          cells={[
            { text: "午晚餐", w: 160 },
            { text: "蔬菜与蛋白来源经常缺席", w: 456, hue: "peach" },
          ]}
        />
        <Arrow
          points={[
            [396, 281],
            [396, 319],
          ]}
        />
        <Caption y={359}>
          先补全能长期做到的食物组合，再判断是否仍有具体缺口
        </Caption>
      </ArtifactWindow>
      <Caption y={458}>
        蛋白粉不能代替这一整天遗漏的蔬果、主食和其他必要营养
      </Caption>
    </>
  );
}
function H() {
  return (
    <>
      <Heading
        title="一条成分研究，不能直接替一瓶产品背书"
        sub="把证据逐层对到当前目的和手里的配方"
      />
      <DiagramZone
        x={61}
        y={114}
        w={677}
        h={288}
        title="三个需要接上的条件"
        hue="paper"
      >
        <StepBadge x={108} y={180} num={1} />
        <Caption x={379} y={185}>
          研究的人群与目标，是否接近当前需要
        </Caption>
        <StepBadge x={108} y={260} num={2} />
        <Caption x={379} y={265}>
          实际成分与含量，是否与证据对应
        </Caption>
        <StepBadge x={108} y={340} num={3} />
        <Caption x={379} y={345}>
          具体产品质量、相互作用与身体状况
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        配方多了几种成分，不代表效果能相加，风险也可能改变
      </Caption>
    </>
  );
}
function I() {
  return (
    <>
      <Heading
        title="补充决定，要放回完整生活里"
        sub="先确定问题，再选择最有依据的下一步"
      />
      <Card
        x={242}
        y={108}
        w={316}
        h={66}
        title="想改善的具体问题"
        hue="yellow"
      />
      <Arrow
        points={[
          [400, 180],
          [400, 224],
        ]}
      />
      <DiagramZone
        x={61}
        y={246}
        w={307}
        h={157}
        title="基础仍有缺口"
        hue="sage"
      >
        <Caption x={214} y={303}>
          饮食组合 / 训练安排 / 睡眠
        </Caption>
        <Caption x={214} y={365}>
          先改最明确的一项
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={430}
        y={246}
        w={307}
        h={157}
        title="确有特定补充目的"
        hue="blue"
      >
        <Caption x={583} y={303}>
          核对成分证据与个人适用性
        </Caption>
        <Caption x={583} y={365}>
          用药或患病时先确认相互作用
        </Caption>
      </DiagramZone>
      <Caption y={459}>
        目的不清楚、成分不明确，就先不购买；异常反应时停止并求助
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "ft-ch06-guide": [
    {
      label: "营养与能量平衡问题入口",
      canvas: "2d",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "ft-ch06-balance": [
    {
      label: "身体消耗能量，不只发生在训练时",
      canvas: "2d",
      render: () => <A />,
    },
    { label: "持续差额会改变体内储备", canvas: "2d", render: () => <B /> },
    { label: "秤读到的，不只是脂肪", canvas: "2d", render: () => <C /> },
  ],
  "ft-ch06-food": [
    { label: "一顿饭需要多种食物共同完成", canvas: "2d", render: () => <D /> },
    { label: "用不同食物填同一类营养角色", canvas: "2d", render: () => <E /> },
    {
      label: "训练增加时，也要回看吃得够不够",
      canvas: "2d",
      render: () => <F />,
    },
  ],
  "ft-ch06-supplement": [
    { label: "先说清楚要补什么，再谈产品", canvas: "2d", render: () => <G /> },
    {
      label: "研究有效，不等于每瓶产品都相同",
      canvas: "2d",
      render: () => <H />,
    },
    { label: "把补充放回整个训练生活里", canvas: "2d", render: () => <I /> },
  ],
};
