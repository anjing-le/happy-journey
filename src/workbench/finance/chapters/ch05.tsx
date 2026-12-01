import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  DiagramZone,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "fn-ch05-guide",
    title: "本章导读",
    scene: "fn-ch05-guide",
    isOverview: true,
    steps: [
      {
        title: "屏幕上看见的价格，怎样变成自己的成交和风险？",
        lead: "订单约束、融资结构与合约义务决定实际结果。",
        anchor: "展开真实盘口",
        points: [
          { label: "成交", text: "数量、报价和优先顺序共同约束成交" },
          { label: "融资", text: "借入资金放大权益变化，也带来追加和清算" },
          { label: "合约", text: "期货的义务与期权的权利不能混在一起" },
        ],
        takeaway: "下单前写清最差成交、最大资金需求与履约责任。",
      },
    ],
  },
  {
    id: "fn-ch05-order",
    title: "5.1 盘口与订单",
    scene: "fn-ch05-order",
    steps: [
      {
        title: "最新成交价，不等于现在还能买到的价格",
        lead: "买卖两侧的报价与数量决定可成交的价格。",
        anchor: "一次买入更多",
        points: [
          { label: "价差", text: "买方最高出价与卖方最低要价之间有间隔" },
          { label: "深度", text: "每个价位只有有限可成交数量" },
        ],
        takeaway: "先看买卖方向、数量和市场深度，再理解一个报价。",
      },
      {
        title: "市价买 150 股，会依次吃掉不止一档卖单",
        lead: "优先成交不能同时保证每一股的价格。",
        anchor: "给订单设限价",
        points: [
          { label: "拆单", text: "先买 100 股 10 元，再买 50 股 10.10 元" },
          { label: "均价", text: "总额 1,505，均价约 10.0333 元" },
        ],
        takeaway: "大单或薄盘口下，成交均价可能偏离看到的第一档。",
      },
      {
        title: "限价 10 元，只成交 100 股，余下部分等待",
        lead: "限价保护价格，却可能只成交部分甚至不成交。",
        anchor: "借钱后的权益",
        points: [
          { label: "价格", text: "买入限价阻止以高于指定价格成交" },
          { label: "数量", text: "价位内数量不足时，未成交部分按指令处理" },
        ],
        takeaway: "限价和止损都要核对触发、成交及剩余订单规则。",
      },
    ],
  },
  {
    id: "fn-ch05-leverage",
    title: "5.2 杠杆与保证金",
    scene: "fn-ch05-leverage",
    steps: [
      {
        title: "自有 50 加借款 50，持有总值 100 的资产",
        lead: "杠杆让资产变化集中作用在更薄的权益上。",
        anchor: "资产跌去一成",
        points: [
          { label: "结构", text: "资产价值减借款，才是自己的剩余权益" },
          { label: "成本", text: "借款利息和交易费用另行侵蚀权益" },
        ],
        takeaway: "把总敞口和自有资金分开计算，别用本金掩盖真实风险规模。",
      },
      {
        title: "资产只跌 10%，自有权益却从 50 变成 40",
        lead: "负债未变时，资产损失先由自有权益承担。",
        anchor: "遇到清算约束",
        points: [
          { label: "放大", text: "资产损失 10，权益损失 20%" },
          { label: "资金", text: "维持要求可能在权益归零前就触发追加" },
        ],
        takeaway: "先算权益能承受的资产跌幅，再检查追加资金的来源。",
      },
      {
        title: "市场跳跌时，强平也可能来不及覆盖借款",
        lead: "追索型融资的损失可能超过最初投入。",
        anchor: "拆开期货期权",
        points: [
          { label: "清算", text: "平仓价格可能跳过预期的保护位置" },
          { label: "缺口", text: "资产若只剩 40、借款仍为 50，另欠 10" },
          { label: "责任", text: "追索、抵押和追加要求取决于具体合同" },
        ],
        takeaway: "核对清算权和追索条款，别把强平当作本金损失上限。",
      },
    ],
  },
  {
    id: "fn-ch05-contract",
    title: "5.3 期货与期权义务",
    scene: "fn-ch05-contract",
    steps: [
      {
        title: "期货按 100 约定价格，跌到 80 时多方亏 20",
        lead: "期货双方承担对称履约义务，而非买方可随意退出。",
        anchor: "改成买入权利",
        points: [
          { label: "损益", text: "每单位多方损益随结算价格相对约定价变化" },
          { label: "保证金", text: "押金不是合约总价，也不是最大可能损失" },
        ],
        takeaway: "先区分合约名义敞口、保证金和逐日结算资金。",
      },
      {
        title: "看涨期权付 5 买一项权利，跌到 80 可以不行权",
        lead: "买方用权利金换来约定条件下的选择权。",
        anchor: "价格涨过行权",
        points: [
          { label: "权利", text: "行权价 100，低于行权价时到期价值为零" },
          { label: "损益", text: "这一单独买入头寸损失已付权利金 5" },
        ],
        takeaway: "区分权利金、到期价值与净损益，别只看行权价。",
      },
      {
        title: "涨到 120，买方净赚 15，卖方承担对应义务",
        lead: "期权买卖双方的风险上限并不对称。",
        anchor: "进入组合风险",
        points: [
          { label: "买方", text: "到期价值 20，减权利金 5，净额为 15" },
          {
            label: "卖方",
            text: "收过 5 后仍需履约，裸卖看涨的损失可持续扩大",
          },
        ],
        takeaway: "看清持有还是卖出、是否有覆盖，以及行权后新增的头寸风险。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="点下买入之前，还有三层条件没有出现在价格上"
        sub="怎么成交、谁提供资金、合约让谁承担什么义务"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={107}
        title="同一笔交易的三个检查面"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={162}
          cells={[
            { text: "订单与数量", w: 214, hue: "blue" },
            { text: "权益与借款", w: 214, hue: "peach" },
            { text: "权利与履约", w: 216, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={260}
        w={320}
        h={72}
        title="看到 10 元，150 股都能买到 10 元？"
        hue="blue"
        onClick={() => select?.("fn-ch05-order")}
      />
      <Card
        x={425}
        y={260}
        w={320}
        h={72}
        title="资产跌一成，为什么本金损失两成？"
        hue="peach"
        onClick={() => select?.("fn-ch05-leverage")}
      />
      <Card
        x={185}
        y={376}
        w={430}
        h={65}
        title="交过保证金或权利金，责任就封顶了吗？"
        hue="sage"
        onClick={() => select?.("fn-ch05-contract")}
      />
      <Caption y={477}>
        交易机制解释会发生什么，不提供某个方向一定赚钱的结论
      </Caption>
    </>
  );
}

function Orders({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "最新成交为 10，当前买卖报价分别是 9.90 与 10",
            "市价买 150 股：第一档 100 股不够，继续向上成交",
            "同样买 150 股，但这次限定最多付 10 元",
          ][step]
        }
        sub="假设订单到达时盘口不再变化、无其他更早订单及费用"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={318}
        h={193}
        title="买方报价 · 价格 / 股数"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={173}
          cells={[
            { text: "9.90", w: 135, hue: "blue" },
            { text: "200 股", w: 135 },
          ]}
        />
        <SlotTape
          x={78}
          y={239}
          cells={[
            { text: "9.80", w: 135 },
            { text: "300 股", w: 135 },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={117}
        w={318}
        h={193}
        title="卖方报价 · 价格 / 股数"
        hue="peach"
      >
        <SlotTape
          x={452}
          y={173}
          cells={[
            { text: "10.00", w: 135, hue: "yellow" },
            {
              text: step === 0 ? "100 股" : "成交 100 股",
              w: 135,
              hue: step > 0 ? "sage" : "paper",
            },
          ]}
        />
        <SlotTape
          x={452}
          y={239}
          cells={[
            { text: "10.10", w: 135 },
            {
              text: step === 1 ? "成交 50 / 原 200" : "200 股",
              w: 135,
              hue: step === 1 ? "sage" : "paper",
            },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={113}
        y={357}
        w={574}
        h={83}
        title={
          step === 0
            ? "跨过价差才可能立即成交"
            : step === 1
              ? "订单回执：已成交 150 股"
              : "订单回执：已成交 100，剩余 50"
        }
        hue={step === 2 ? "yellow" : "sage"}
      >
        <Caption y={411}>
          {step === 0
            ? "最高买价与最低卖价的间隔为 0.10 元"
            : step === 1
              ? "100 × 10 + 50 × 10.10 = 1,505，均价约 10.0333"
              : "剩余部分未获更高价格授权，不会自动改成市价追买"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        {step === 2
          ? "限价内仍有队列、时间与流动性约束，触及价格也不保证全部成交"
          : "屏幕上的最近一笔成交，不等于现在这一笔的可执行价格"}
      </Caption>
    </>
  );
}

function Leverage({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "资产敞口 100，由自有 50 与借入 50 组成",
            "资产跌到 90，但借款不会跟着自动减到 45",
            "跳跌后只剩 40，先还借款 50 仍差 10",
          ][step]
        }
        sub="假设借款可追索；先忽略利息和费用，观察权益与清算缺口"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={112}
        title="按最初资产 100 的同一金额尺度观察"
        hue="blue"
      >
        <BudgetBar
          x={78}
          y={173}
          w={644}
          segments={
            step === 0
              ? [
                  { label: "借款 50", ratio: 50, hue: "blue" },
                  { label: "自有权益 50", ratio: 50, hue: "sage" },
                ]
              : step === 1
                ? [
                    { label: "借款 50", ratio: 50, hue: "blue" },
                    { label: "剩余权益 40", ratio: 40, hue: "sage" },
                    { label: "损失 10", ratio: 10, hue: "peach" },
                  ]
                : [
                    { label: "残余资产 40", ratio: 40, hue: "yellow" },
                    { label: "资产损失 60", ratio: 60, hue: "peach" },
                  ]
          }
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={289}
        w={318}
        h={143}
        title="资产一侧"
        hue="yellow"
      >
        <Caption x={213} y={355}>
          {step === 0
            ? "价值 100"
            : step === 1
              ? "100 → 90，跌幅 10%"
              : "100 → 40，跌幅 60%"}
        </Caption>
        <Caption x={213} y={402}>
          {step === 0
            ? "不是只暴露自有的 50"
            : step === 1
              ? "损失 10 先侵蚀自有部分"
              : "清算能拿到的金额也会变化"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={289}
        w={318}
        h={143}
        title="自己真正拥有或负担的部分"
        hue={step === 2 ? "peach" : "sage"}
      >
        <Caption x={587} y={355}>
          {step === 0
            ? "100 − 50 = 50"
            : step === 1
              ? "90 − 50 = 40"
              : "40 − 50 = −10"}
        </Caption>
        <Caption x={587} y={402}>
          {step === 0
            ? "还要承担借款成本"
            : step === 1
              ? "自有部分已经损失 20%"
              : "失去原来的 50 后，还欠 10"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        {step === 2
          ? "强制平仓无法保证价格连续，也不一定把追索责任限制在初始本金内"
          : "维持要求与清算权写在合同里，可能在权益归零之前就触发"}
      </Caption>
    </>
  );
}

function Contracts({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "期货多方：约定 100，结算时标的为 80",
            "单独买入看涨期权：行权价 100，权利金 5",
            "同一项期权：标的涨到 120，履约义务落在卖方",
          ][step]
        }
        sub="按每单位标的计算到期损益，采用现金结算视角，忽略费用"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={111}
        title="合约中固定的条件"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={168}
          cells={
            step === 0
              ? [
                  { text: "约定价格 100", w: 214, hue: "yellow" },
                  { text: "到期价格 80", w: 214, hue: "peach" },
                  { text: "双方承担义务", w: 216, hue: "blue" },
                ]
              : [
                  { text: "行权价 100", w: 214, hue: "yellow" },
                  { text: "已付权利金 5", w: 214, hue: "peach" },
                  {
                    text: step === 1 ? "到期标的 80" : "到期标的 120",
                    w: 216,
                    hue: "blue",
                  },
                ]
          }
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={288}
        w={318}
        h={144}
        title={step === 0 ? "多方" : "期权买方"}
        hue="blue"
      >
        <Caption x={213} y={353}>
          {step === 0
            ? "80 − 100 = −20"
            : step === 1
              ? "max(80 − 100, 0) = 0"
              : "max(120 − 100, 0) = 20"}
        </Caption>
        <Caption x={213} y={401}>
          {step === 0
            ? "有按约定结算的义务"
            : step === 1
              ? "不行权，净损益 −5"
              : "20 − 已付 5 = 净收益 15"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={288}
        w={318}
        h={144}
        title={step === 0 ? "空方" : "期权卖方"}
        hue={step === 2 ? "peach" : "sage"}
      >
        <Caption x={587} y={353}>
          {step === 0
            ? "100 − 80 = +20"
            : step === 1
              ? "收到权利金 5"
              : "收到 5，履约支付 20"}
        </Caption>
        <Caption x={587} y={401}>
          {step === 0
            ? "与多方的方向相反"
            : step === 1
              ? "但仍承担合同中的潜在义务"
              : "净损益 −15，裸卖损失可继续扩大"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        {step === 0
          ? "保证金只是履约保障，逐日结算仍可能不断要求补充资金"
          : "单看期权头寸的损益；实物行权后新增的标的头寸风险要另外计算"}
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch05-guide": [
    {
      label: "订单融资与衍生品责任入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch05-order": [
    { label: "双边盘口报价与有限交易深度", render: () => <Orders step={0} /> },
    {
      label: "市价订单跨两档成交的平均价格",
      render: () => <Orders step={1} />,
    },
    { label: "限价约束导致订单部分成交", render: () => <Orders step={2} /> },
  ],
  "fn-ch05-leverage": [
    {
      label: "借款与权益共同支持总资产敞口",
      render: () => <Leverage step={0} />,
    },
    { label: "资产小幅下跌放大权益损失", render: () => <Leverage step={1} /> },
    {
      label: "跳跌清算后的负权益与追索缺口",
      render: () => <Leverage step={2} />,
    },
  ],
  "fn-ch05-contract": [
    {
      label: "期货多空对称义务与保证金区别",
      render: () => <Contracts step={0} />,
    },
    {
      label: "看涨期权买方放弃行权和权利金损失",
      render: () => <Contracts step={1} />,
    },
    {
      label: "标的上涨后的看涨期权双方净损益",
      render: () => <Contracts step={2} />,
    },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch05",
  title: "05 · 交易、杠杆与合约",
  part: "市场与风险",
  swatch: "#99b8c9",
  lessons,
};
