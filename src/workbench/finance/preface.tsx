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
        { label: "基础", text: "时间、购买力和统计口径，解释金钱的尺度" },
        { label: "系统", text: "资产权利与银行账本，解释资金如何分配" },
        { label: "市场", text: "订单、杠杆与共同驱动，解释风险如何承担" },
        { label: "选择", text: "缓冲、保障和证据，帮助持续复核生活安排" },
      ],
      takeaway: "把产品、市场与个人目标连起来，不把宏观词汇当择时按钮。",
    },
    {
      title: "先从你眼下最不明白的问题进入",
      lead: "学习路线由问题决定，不必先背完所有术语。",
      anchor: "先看本章导读",
      points: [
        { label: "现金", text: "先核对到期支出、可靠收入与保障缺口" },
        { label: "资产", text: "分清债权、剩余权益与组合份额" },
        { label: "组合", text: "检查共同风险驱动与可等待的期限" },
        { label: "证据", text: "按同一口径复核收益、费用与候选样本" },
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
        title="从金钱的日期，走到金融系统、市场与个人选择"
        sub="八章连成四段：理解尺度 → 对齐权利账本 → 检查风险 → 回到生活目标"
      />
      <Caption y={105}>理解金钱</Caption>
      <Card
        x={54}
        y={116}
        w={318}
        h={64}
        title="钱的日期与购买力，怎么比较？"
        hue="yellow"
        active
        onClick={() => select?.("fn-ch01-guide")}
      />
      <Card
        x={428}
        y={116}
        w={318}
        h={64}
        title="产出、物价和利率，怎么连起来？"
        hue="yellow"
        active
        onClick={() => select?.("fn-ch02-guide")}
      />
      <Caption y={191}>理解金融系统</Caption>
      <Card
        x={54}
        y={202}
        w={318}
        h={64}
        title="债券、股票与基金，究竟买了什么？"
        hue="sage"
        active
        onClick={() => select?.("fn-ch03-guide")}
      />
      <Card
        x={428}
        y={202}
        w={318}
        h={64}
        title="银行能造存款，为何还会缺资金？"
        hue="sage"
        active
        onClick={() => select?.("fn-ch04-guide")}
      />
      <Caption y={277}>市场与风险</Caption>
      <Card
        x={54}
        y={288}
        w={318}
        h={64}
        title="成交、借款与合约，责任有何不同？"
        hue="blue"
        active
        onClick={() => select?.("fn-ch05-guide")}
      />
      <Card
        x={428}
        y={288}
        w={318}
        h={64}
        title="持仓越多，就一定越分散吗？"
        hue="blue"
        active
        onClick={() => select?.("fn-ch06-guide")}
      />
      <Caption y={363}>回到个人选择</Caption>
      <Card
        x={54}
        y={374}
        w={318}
        h={64}
        title="付款、借债与保障，该怎样安排？"
        hue="lavender"
        active
        onClick={() => select?.("fn-ch07-guide")}
      />
      <Card
        x={428}
        y={374}
        w={318}
        h={64}
        title="成绩好看，证据和压力检验够吗？"
        hue="lavender"
        active
        onClick={() => select?.("fn-ch08-guide")}
      />
      <Caption y={477}>
        点击具体问题进入章节；同一套现金流、权利与风险边界贯穿全程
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
        title="收入中断以后，手边资金能撑多久？ → 家庭缓冲"
        hue="yellow"
        active
        onClick={() => select?.("fn-ch07-buffer")}
      />
      <Card
        x={54}
        y={210}
        w={692}
        h={66}
        title="票息明明没变，债券为什么会跌？ → 资产现金流"
        hue="peach"
        active
        onClick={() => select?.("fn-ch03-bond")}
      />
      <Card
        x={54}
        y={298}
        w={692}
        h={66}
        title="已经分散持仓，为什么还是一起跌？ → 共同风险"
        hue="blue"
        active
        onClick={() => select?.("fn-ch06-diversify")}
      />
      <Card
        x={54}
        y={386}
        w={692}
        h={66}
        title="宣称跑赢基准，净到手也一样领先吗？ → 比较口径"
        hue="sage"
        active
        onClick={() => select?.("fn-ch08-compare")}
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
