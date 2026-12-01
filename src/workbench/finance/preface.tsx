import type { Lesson } from "../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  DiagramZone,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "./shared";

export const lesson: Lesson = {
  id: "fn-preface",
  title: "前言与学习地图",
  scene: "fn-preface",
  isOverview: true,
  steps: [
    {
      title: "金融先学会问钱的来路与条件",
      lead: "金融把今天的资源，换成有条件的未来现金流。",
      anchor: "串起资金旅程",
      points: [
        { label: "对象", text: "先问买到的是债权、所有权还是组合份额" },
        { label: "条件", text: "再看日期、兑现能力、流动性与承担的损失" },
        { label: "工具", text: "用账本、现值和情景比较，替代只看涨跌" },
      ],
      takeaway: "每次遇到金融产品，先画钱从谁来、何时到、坏结果谁承担。",
    },
    {
      title: "从个人账本走进金融系统，再回到具体选择",
      lead: "金融知识要在同一笔资金的旅程中互相接上。",
      anchor: "按真实问题切",
      points: [
        { label: "起点", text: "现金流与购买力，解释为什么日期和币值重要" },
        { label: "系统", text: "资产、银行与市场，解释资金如何分配与结算" },
        { label: "决策", text: "风险、保障与评估，让选择对应真实生活目标" },
      ],
      takeaway: "把产品、市场与个人目标连起来，不把宏观词汇当择时按钮。",
    },
    {
      title: "先从你眼下最不明白的问题进入",
      lead: "学习路线由问题决定，不必先背完所有术语。",
      anchor: "先看本章导读",
      points: [
        { label: "现金", text: "钱不少却付不出账，先看存量与现金流" },
        { label: "价格", text: "通胀、利率与估值，先统一比较口径" },
        { label: "系统", text: "银行记账与结算，先把资产负债两边对齐" },
      ],
      takeaway: "先用一个具体账本算对，再将同一原则迁移到更复杂的产品。",
    },
  ],
};

function Start() {
  return (
    <>
      <Heading
        title="看到“年化 8%”，先别急着问划不划算"
        sub="同一个回报数字，可以对应完全不同的期限、现金流与风险"
      />
      <ArtifactWindow
        x={54}
        y={115}
        w={692}
        h={112}
        title="一笔资金需要补齐的条件"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={167}
          cells={[
            { text: "谁付钱", w: 161, hue: "blue" },
            { text: "什么时候付", w: 161, hue: "yellow" },
            { text: "怎么兑现", w: 161, hue: "sage" },
            { text: "谁承担损失", w: 161, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={279}
        w={318}
        h={151}
        title="只看一个数字"
        hue="peach"
      >
        <Caption x={213} y={339}>
          比较产品的表面收益率
        </Caption>
        <Caption x={213} y={384}>
          忽略期限、费用与本金风险
        </Caption>
      </DiagramZone>
      <DiagramZone
        x={428}
        y={279}
        w={318}
        h={151}
        title="把条件放回合同与账本"
        hue="sage"
      >
        <Caption x={587} y={339}>
          核对真实现金流与退出路径
        </Caption>
        <Caption x={587} y={384}>
          比较最坏情景还能否生活
        </Caption>
      </DiagramZone>
      <Caption y={477}>
        核心学习对象是资金的配置与约束，不是一组保证获利的操作口令
      </Caption>
    </>
  );
}

function Map({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="同一笔钱，先跨时间，再进入资产与银行的账本"
        sub="先把四类基础机制连起来，再讨论交易、保障与长期选择"
      />
      <Card
        x={54}
        y={115}
        w={318}
        h={77}
        title="日期不同的钱，怎么比较？"
        hue="yellow"
        active
        onClick={() => select?.("fn-ch01-guide")}
      />
      <Card
        x={428}
        y={115}
        w={318}
        h={77}
        title="产出、物价、利率在量什么？"
        hue="blue"
        active
        onClick={() => select?.("fn-ch02-guide")}
      />
      <Arrow
        points={[
          [372, 153],
          [428, 153],
        ]}
      />
      <Arrow
        points={[
          [587, 198],
          [587, 259],
        ]}
      />
      <Card
        x={428}
        y={269}
        w={318}
        h={77}
        title="资产是谁的承诺，价格怎么来？"
        hue="sage"
        active
        onClick={() => select?.("fn-ch03-guide")}
      />
      <Card
        x={54}
        y={269}
        w={318}
        h={77}
        title="信用怎样创造，付款怎样结清？"
        hue="peach"
        active
        onClick={() => select?.("fn-ch04-guide")}
      />
      <Arrow
        points={[
          [428, 307],
          [372, 307],
        ]}
      />
      <ArtifactWindow
        x={113}
        y={398}
        w={574}
        h={41}
        title="回到目标：付款能力、风险承担与长期购买力"
        hue="paper"
      />
      <Caption y={477}>
        点击问题卡进入具体章节；不同机制要用同一套现金流与权利边界对账
      </Caption>
    </>
  );
}

function Routes({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="把最想问的问题，落到可计算的结构上"
        sub="每条路线都从具体困惑开始，沿着图把因果补齐"
      />
      <Card
        x={54}
        y={122}
        w={692}
        h={66}
        title="月底有余钱，为什么月中还会缺口？ → 现金流"
        hue="yellow"
        active
        onClick={() => select?.("fn-ch01-flow")}
      />
      <Card
        x={54}
        y={210}
        w={692}
        h={66}
        title="通胀降了，生活账单为什么还更贵？ → 物价口径"
        hue="peach"
        active
        onClick={() => select?.("fn-ch02-prices")}
      />
      <Card
        x={54}
        y={298}
        w={692}
        h={66}
        title="票息明明没变，债券为什么会跌？ → 折现"
        hue="blue"
        active
        onClick={() => select?.("fn-ch03-bond")}
      />
      <Card
        x={54}
        y={386}
        w={692}
        h={66}
        title="银行拥有很多资产，为什么仍付不出？ → 流动性"
        hue="sage"
        active
        onClick={() => select?.("fn-ch04-balance")}
      />
      <Caption y={477}>沿着问题走，最后用自己的话解释账本里发生了什么</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-preface": [
    { label: "金融产品背后的现金时间与风险条件", render: () => <Start /> },
    {
      label: "家庭资金与金融系统的学习路线",
      render: (_p, s) => <Map select={s} />,
    },
    {
      label: "按现金物价资产与流动性问题切入",
      render: (_p, s) => <Routes select={s} />,
    },
  ],
};
