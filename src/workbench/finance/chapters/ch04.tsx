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
    id: "fn-ch04-guide",
    title: "本章导读",
    scene: "fn-ch04-guide",
    isOverview: true,
    steps: [
      {
        title: "银行能记出存款，为什么仍会缺钱甚至倒闭？",
        lead: "信用创造、支付结算和损失吸收是三种约束。",
        anchor: "同时记出两笔",
        points: [
          { label: "信用", text: "商业银行放贷同时形成贷款资产与存款负债" },
          { label: "支付", text: "存款跨行流动，还需要银行间结算资金" },
          { label: "资本", text: "资产损失先侵蚀权益，不能只靠借钱修复" },
        ],
        takeaway:
          "分析银行先拆资产、负债、流动性与资本，不用一根资金管解释全部。",
      },
    ],
  },
  {
    id: "fn-ch04-credit",
    title: "4.1 贷款与存款创造",
    scene: "fn-ch04-credit",
    steps: [
      {
        title: "银行放一笔 100 的新贷款，同时增加一笔存款",
        lead: "商业银行信用创造同时扩张资产与负债。",
        anchor: "让付款跨家行",
        points: [
          { label: "银行", text: "贷款是银行的资产，客户存款是它的负债" },
          { label: "借款人", text: "得到存款资产，也同时背上还款义务" },
        ],
        takeaway: "创造的是一对相互对应的债权债务，不是社会无成本多出财富。",
      },
      {
        title: "客户把 80 付到另一家银行，结算压力随之出现",
        lead: "存款能转走，原银行却仍持有那笔贷款。",
        anchor: "归还本金销账",
        points: [
          { label: "跨行", text: "银行 A 的存款减少，B 的存款增加" },
          { label: "结算", text: "A 向 B 转移准备金等结算资产" },
          { label: "约束", text: "信用、资本、融资和监管共同限制继续放贷" },
        ],
        takeaway: "放贷时能记账，不代表银行不用管理后续支付与资金成本。",
      },
      {
        title: "归还贷款本金，会同时缩减贷款和存款",
        lead: "本金偿还逆转相应的信用创造。",
        anchor: "分开现金资本",
        points: [
          { label: "本金", text: "贷款资产与存款负债相应减少" },
          { label: "利息", text: "利息是收入转移，不能直接当同样的本金销账" },
          { label: "边界", text: "非银行相互借款，不等同商业银行创造存款" },
        ],
        takeaway: "区分新增贷款、归还本金与利息支付，才能读懂信用变化。",
      },
    ],
  },
  {
    id: "fn-ch04-balance",
    title: "4.2 流动性与偿付能力",
    scene: "fn-ch04-balance",
    steps: [
      {
        title: "总资产 1,000，也只有 100 能立即支付",
        lead: "长期贷款与随时可取的存款存在期限错配。",
        anchor: "提款先到门口",
        points: [
          { label: "结构", text: "贷款 900 与现金结算资产 100，流动性不同" },
          { label: "缓冲", text: "存款 950 之外，权益 50 先吸收损失" },
        ],
        takeaway: "资产总额够大，不代表任何时点都能按面值迅速变现。",
      },
      {
        title: "提款需求 150，手边只有 100：先缺的是流动性",
        lead: "暂时付不出，与资产价值不足不能混为一谈。",
        anchor: "换成真实损失",
        points: [
          { label: "缺口", text: "立即可用的资金比付款需求少 50" },
          { label: "应对", text: "融资或变现可补流动性，成本和抵押条件要另查" },
          { label: "反馈", text: "急售折价若损及权益，问题可能继续恶化" },
        ],
        takeaway: "先核到账期限、可变现资产与融资条件，再判断是否资不抵债。",
      },
      {
        title: "另一条冲击：贷款真实损失 100，权益 50 已不够",
        lead: "借来现金增加负债，不能自动抹掉资产损失。",
        anchor: "看央行结算层",
        points: [
          { label: "损失", text: "资产从 1,000 减到 900，而原有负债仍是 950" },
          { label: "资本", text: "原来 50 的权益被吃掉后，还差 50" },
          { label: "处理", text: "需要资本补充、损失分担或有序处置等机制" },
        ],
        takeaway: "流动性支持解决支付时间；真实亏损要有人承担。",
      },
    ],
  },
  {
    id: "fn-ch04-central",
    title: "4.3 准备金与央行操作",
    scene: "fn-ch04-central",
    steps: [
      {
        title: "公众用银行存款支付，银行用结算资产彼此清偿",
        lead: "客户存款与银行准备金属于不同层级的负债。",
        anchor: "买入非银债券",
        points: [
          { label: "公众", text: "存款是对商业银行的债权" },
          { label: "银行", text: "准备金是银行对央行的债权，可用于银行间结算" },
        ],
        takeaway: "别把银行准备金余额直接当作家庭能消费的余额。",
      },
      {
        title: "央行向非银行买债：卖方把债券换成存款",
        lead: "购债经银行结算，同时改变多方资产负债。",
        anchor: "换成银行卖券",
        points: [
          { label: "央行", text: "增加债券资产与准备金负债" },
          { label: "银行", text: "增加准备金资产与客户存款负债" },
          {
            label: "卖方",
            text: "债券换成存款，按交易价格不是凭空多赚同额财富",
          },
        ],
        takeaway: "分析购债时先看卖方是谁，再追踪每一方的对手科目。",
      },
      {
        title: "如果卖方就是银行，公众存款不必随之增加",
        lead: "同样叫购债，交易对手不同，记账结果也不同。",
        anchor: "进入市场交易",
        points: [
          { label: "银行", text: "用债券资产换准备金资产" },
          { label: "公众", text: "没有非银行卖方收款，这一步不直接增记其存款" },
          { label: "传导", text: "融资和资产价格影响仍需沿后续行为追踪" },
        ],
        takeaway: "准备金增加、信贷增加与物价上涨，不能直接画成必然同步。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="能创造存款，为什么银行还得找资金、留资本？"
        sub="同一家银行的三本账：新放贷、跨行付款、资产损失"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={106}
        title="先把镜头对准约束，而不是一根存款水管"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={161}
          cells={[
            { text: "债权与债务成对", w: 214, hue: "blue" },
            { text: "支付需要结算", w: 214, hue: "yellow" },
            { text: "损失要有缓冲", w: 216, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={259}
        w={320}
        h={73}
        title="贷款到账时，两边各多记了什么？"
        hue="blue"
        onClick={() => select?.("fn-ch04-credit")}
      />
      <Card
        x={425}
        y={259}
        w={320}
        h={73}
        title="一时付不出和真正亏空，差在哪？"
        hue="peach"
        onClick={() => select?.("fn-ch04-balance")}
      />
      <Card
        x={185}
        y={375}
        w={430}
        h={66}
        title="央行买债后，谁的账户增加了什么？"
        hue="sage"
        onClick={() => select?.("fn-ch04-central")}
      />
      <Caption y={477}>
        一项金融资产通常对应另一方的义务，不能只画到账的一面
      </Caption>
    </>
  );
}

function Credit({ step }: { step: number }) {
  if (step === 1)
    return (
      <>
        <Heading
          title="从 A 行客户付 80，到 B 行客户到账"
          sub="只画这次交易的增减；银行间准备金由 A 转给 B，贷款并未转手"
        />
        <ArtifactWindow
          x={54}
          y={119}
          w={282}
          h={156}
          title="银行 A · 付款方银行"
          hue="blue"
        >
          <Caption x={195} y={181}>
            客户存款 −80
          </Caption>
          <Caption x={195} y={232}>
            准备金资产 −80
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={464}
          y={119}
          w={282}
          h={156}
          title="银行 B · 收款方银行"
          hue="sage"
        >
          <Caption x={605} y={181}>
            客户存款 +80
          </Caption>
          <Caption x={605} y={232}>
            准备金资产 +80
          </Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [336, 199],
            [464, 199],
          ]}
          label="跨行结算 80"
        />
        <ArtifactWindow
          x={113}
          y={334}
          w={574}
          h={103}
          title="付款后，原贷款还在 A 的资产端"
          hue="yellow"
        >
          <Caption y={392}>
            A 继续承担信用风险，却已经失去一部分存款与结算资产
          </Caption>
          <Caption y={423}>利率、资本、融资和风险限制它能继续放多少贷</Caption>
        </ArtifactWindow>
        <Caption y={477}>
          银行之间转的是结算资产，不是把原贷款一起寄给收款银行
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "新贷款 100：两边同时增加，不是只多一笔可花的钱"
            : "看合并银行部门：归还本金 100 时，两边一起缩减"
        }
        sub={
          step === 0
            ? "以下是新增业务的增量账，不是银行完整资产负债表"
            : "本金与利息分开记；这里仅观察偿还银行贷款本金的对应变化"
        }
      />
      <ArtifactWindow
        x={54}
        y={120}
        w={318}
        h={183}
        title="商业银行的账"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={175}
          cells={[
            { text: "贷款资产", w: 135, hue: "blue" },
            {
              text: step === 0 ? "+100" : "−100",
              w: 135,
              hue: step === 0 ? "sage" : "peach",
            },
          ]}
        />
        <SlotTape
          x={78}
          y={239}
          cells={[
            { text: "存款负债", w: 135, hue: "yellow" },
            {
              text: step === 0 ? "+100" : "−100",
              w: 135,
              hue: step === 0 ? "sage" : "peach",
            },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={120}
        w={318}
        h={183}
        title="借款人的账"
        hue="yellow"
      >
        <SlotTape
          x={452}
          y={175}
          cells={[
            { text: "存款资产", w: 135, hue: "sage" },
            { text: step === 0 ? "+100" : "−100", w: 135 },
          ]}
        />
        <SlotTape
          x={452}
          y={239}
          cells={[
            { text: "借款负债", w: 135, hue: "peach" },
            { text: step === 0 ? "+100" : "−100", w: 135 },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={353}
        w={692}
        h={85}
        title={
          step === 0
            ? "新增信用不是无成本净财富"
            : "对应本金消失，不代表利息也这样处理"
        }
        hue="paper"
      >
        <Caption y={402}>
          {step === 0
            ? "银行承担违约与支付风险；借款人承担还款和资金使用责任"
            : "利息支付会影响收入与费用；不能从本金销账直接推导全部货币变化"}
        </Caption>
      </DiagramZone>
      <Caption y={477}>
        信用创造与本金偿还，分别扩张与收缩这一对债权债务
      </Caption>
    </>
  );
}

function BankBalance({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "资产 1,000 的银行，立即可支付的只有 100",
            "从相同起点出发：客户此刻申请取走 150",
            "从相同起点改看信用损失：900 贷款损失了 100",
          ][step]
        }
        sub="假设只有贷款、可立即结算资产、存款和权益；两种冲击分别从第一页基线出发"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={111}
        title="资产端 · 同一金额尺度"
        hue="blue"
      >
        <BudgetBar
          x={78}
          y={172}
          w={644}
          segments={
            step === 2
              ? [
                  { label: "剩余贷款 800", ratio: 80, hue: "blue" },
                  { label: "结算 100", ratio: 10, hue: "sage" },
                  { label: "损失", ratio: 10, hue: "peach" },
                ]
              : [
                  { label: "长期贷款 900", ratio: 90, hue: "blue" },
                  { label: "可用 100", ratio: 10, hue: "sage" },
                ]
          }
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={278}
        w={692}
        h={111}
        title="原有资金来源 · 存款与损失缓冲"
        hue="yellow"
      >
        <BudgetBar
          x={78}
          y={334}
          w={644}
          segments={[
            { label: "存款负债 950", ratio: 95, hue: "yellow" },
            { label: "", ratio: 5, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Caption x={697} y={414}>
        原权益 50
      </Caption>
      {step === 0 ? (
        <Caption y={470}>
          贷款有未来回款，但不能假定随时按面值换成付款资金
        </Caption>
      ) : step === 1 ? (
        <VerdictBadge
          x={176}
          y={446}
          ok={false}
          text="即时付款缺口 50；还不能据此断言资不抵债"
        />
      ) : (
        <VerdictBadge
          x={187}
          y={446}
          ok={false}
          text="资产 900 < 负债 950；原权益被损失穿透"
        />
      )}
    </>
  );
}

function CentralBank({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading
          title="客户存款在商业银行账上，准备金在央行账上"
          sub="两层支付承诺，不能把两种余额放进同一个家庭钱包"
        />
        <ArtifactWindow
          x={54}
          y={127}
          w={196}
          h={189}
          title="公众"
          hue="yellow"
        >
          <Caption x={152} y={194}>
            持有银行存款
          </Caption>
          <Caption x={152} y={244}>
            可用于日常支付
          </Caption>
          <Caption x={152} y={291}>
            是公众的资产
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={302}
          y={127}
          w={196}
          h={189}
          title="商业银行"
          hue="blue"
        >
          <Caption x={400} y={194}>
            欠客户存款
          </Caption>
          <Caption x={400} y={244}>
            持有央行准备金
          </Caption>
          <Caption x={400} y={291}>
            用于银行间结算
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow x={550} y={127} w={196} h={189} title="央行" hue="sage">
          <Caption x={648} y={194}>
            记录银行准备金
          </Caption>
          <Caption x={648} y={244}>
            是央行的负债
          </Caption>
          <Caption x={648} y={291}>
            不是公众活期存款
          </Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [250, 217],
            [302, 217],
          ]}
        />
        <Arrow
          points={[
            [498, 217],
            [550, 217],
          ]}
        />
        <Card
          x={151}
          y={374}
          w={498}
          h={65}
          title="同样叫钱，要先问它是谁欠谁的"
          hue="yellow"
        />
        <Caption y={477}>
          银行存款、现金与银行准备金的发行方、持有人和用途各不相同
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 1
            ? "购债 100：非银行卖方把债券换成银行存款"
            : "仍购债 100，但这次债券原本属于银行自己"
        }
        sub="假设按交易时的市场价值成交，只列这次交易的增量"
      />
      <ArtifactWindow
        x={54}
        y={120}
        w={318}
        h={185}
        title="央行增量账"
        hue="sage"
      >
        <SlotTape
          x={78}
          y={174}
          cells={[
            { text: "债券资产", w: 135, hue: "blue" },
            { text: "+100", w: 135, hue: "sage" },
          ]}
        />
        <SlotTape
          x={78}
          y={239}
          cells={[
            { text: "准备金负债", w: 135, hue: "yellow" },
            { text: "+100", w: 135 },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={120}
        w={318}
        h={185}
        title="商业银行增量账"
        hue="blue"
      >
        <SlotTape
          x={452}
          y={174}
          cells={[
            { text: "准备金资产", w: 135, hue: "sage" },
            { text: "+100", w: 135 },
          ]}
        />
        <SlotTape
          x={452}
          y={239}
          cells={[
            {
              text: step === 1 ? "客户存款负债" : "自有债券资产",
              w: 135,
              hue: step === 1 ? "yellow" : "peach",
            },
            { text: step === 1 ? "+100" : "−100", w: 135 },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={113}
        y={357}
        w={574}
        h={83}
        title={
          step === 1 ? "非银行卖方的资产替换" : "公众存款在这一步没有对应增加"
        }
        hue="yellow"
      >
        <Caption y={411}>
          {step === 1
            ? "债券 −100，银行存款 +100；不是净财富凭空多了 100"
            : "银行把债券换成准备金，后续是否放贷仍取决于约束和需求"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        操作名称相同不代表对手科目相同；先找交易双方，再追后续传导
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch04-guide": [
    {
      label: "银行信用支付与资本的三个入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch04-credit": [
    {
      label: "新发贷款对应新增存款与借款义务",
      render: () => <Credit step={0} />,
    },
    { label: "跨行付款伴随准备金结算转移", render: () => <Credit step={1} /> },
    { label: "归还本金同时销减贷款与存款", render: () => <Credit step={2} /> },
  ],
  "fn-ch04-balance": [
    {
      label: "银行资产流动性与权益缓冲分层",
      render: () => <BankBalance step={0} />,
    },
    {
      label: "提款到期形成即时支付缺口",
      render: () => <BankBalance step={1} />,
    },
    {
      label: "信用损失穿透权益形成负资本",
      render: () => <BankBalance step={2} />,
    },
  ],
  "fn-ch04-central": [
    {
      label: "公众存款和银行准备金的两层账户",
      render: () => <CentralBank step={0} />,
    },
    {
      label: "央行向非银行购债的三方增量账",
      render: () => <CentralBank step={1} />,
    },
    {
      label: "央行向银行购债的资产置换",
      render: () => <CentralBank step={2} />,
    },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch04",
  title: "04 · 银行、信用与结算",
  part: "理解金融系统",
  swatch: "#a4bd94",
  lessons,
};
