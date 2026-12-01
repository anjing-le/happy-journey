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
    id: "fn-ch01-guide",
    title: "本章导读",
    scene: "fn-ch01-guide",
    isOverview: true,
    steps: [
      {
        title: "收入不低，为什么月底仍会缺钱？",
        lead: "钱的数量、到达时间和可承担的风险要一起看。",
        anchor: "拆开现金存量",
        points: [
          { label: "账本", text: "区分某一刻拥有多少与一段时间流过多少" },
          { label: "时间", text: "把不同日期的钱换到同一个比较时点" },
          { label: "购买力", text: "复利、费用与物价共同改变实际结果" },
        ],
        takeaway: "先画现金进出的日期，再比较收益率。",
      },
    ],
  },
  {
    id: "fn-ch01-flow",
    title: "1.1 存量与现金流",
    scene: "fn-ch01-flow",
    steps: [
      {
        title: "余额是照片，现金流是这一月的录像",
        lead: "收入和支出解释余额怎样变化。",
        anchor: "挪动收支日期",
        points: [
          { label: "存量", text: "期初与期末余额属于具体时点" },
          { label: "流量", text: "本月收入减支出，才是这段时间的净流入" },
        ],
        takeaway: "对账先用期初余额加净流入核对期末余额。",
      },
      {
        title: "一个月能结余，月中也可能付不出账单",
        lead: "收支总额相同，到期顺序会改变资金缺口。",
        anchor: "分开资产现金",
        points: [
          { label: "到期", text: "账单先到、工资后到，期间仍可能透支" },
          { label: "安排", text: "调整支付日或预留缓冲，覆盖最低余额" },
        ],
        takeaway: "现金流表至少细到实际付账的周或日期。",
      },
      {
        title: "拥有资产，不等于今天有钱支付",
        lead: "净资产衡量家底，流动性解决眼前付款。",
        anchor: "比较不同日期",
        points: [
          { label: "家底", text: "资产减负债得到净资产" },
          { label: "兑现", text: "房屋等资产出售需要时间，价格也可能折让" },
          { label: "缓冲", text: "短期刚性支出对应容易支取的资金" },
        ],
        takeaway: "按到期支出留现金，别把全部家底当活期余额。",
      },
    ],
  },
  {
    id: "fn-ch01-time",
    title: "1.2 时间价值与贴现",
    scene: "fn-ch01-time",
    steps: [
      {
        title: "今天的 1,000 元和明年的 1,000 元不同",
        lead: "放弃今天可用的钱，就放弃了其他使用机会。",
        anchor: "把未来折回来",
        points: [
          { label: "机会", text: "今天的钱能消费、偿债或投入其他用途" },
          { label: "条件", text: "比较必须对齐期限、风险和可用性" },
        ],
        takeaway: "先问钱什么时候到账，再问总共给了多少。",
      },
      {
        title: "未来收 1,100 元，按 5% 折现值多少？",
        lead: "现值把未来现金换到同一个比较时点。",
        anchor: "再核查承诺",
        points: [
          { label: "计算", text: "一年现值为未来金额除以 1 加贴现率" },
          { label: "比较", text: "同风险按 5% 比较，现值约 1,047.62 元" },
        ],
        takeaway: "先固定可比风险与贴现假设，再比较现值。",
      },
      {
        title: "写进合同的金额，仍要穿过兑现这一关",
        lead: "预计收到的钱和合同承诺不能混成一个数。",
        anchor: "让利息再生息",
        points: [
          { label: "信用", text: "对方能否偿付会影响现金流判断" },
          { label: "流动性", text: "提前需要用钱时，可能无法按原价退出" },
          { label: "方法", text: "现金流与贴现率的风险处理保持一致" },
        ],
        takeaway: "核实偿付能力和退出条件，别只套现值公式。",
      },
    ],
  },
  {
    id: "fn-ch01-real",
    title: "1.3 复利与购买力",
    scene: "fn-ch01-real",
    steps: [
      {
        title: "第二年的利息，也会长在第一年的利息上",
        lead: "复利要求收益留在本金里继续参与计算。",
        anchor: "扣掉持续费用",
        points: [
          { label: "单利", text: "每期只按最初本金计息" },
          { label: "复利", text: "本息一起进入下一期，增长取决于路径" },
        ],
        takeaway: "把每次追加、提取和实际收益都放进时间线。",
      },
      {
        title: "每年少两个百分点，下一年的本金也变少",
        lead: "持续费用会同时减少当期收益和后续基数。",
        anchor: "换算实际购买",
        points: [
          {
            label: "费用",
            text: "固定假设下，10% 减去 2 个百分点后按 8% 增长",
          },
          { label: "基数", text: "第一年少留下的钱，第二年也不再产生收益" },
        ],
        takeaway: "对比产品时，用相同口径看费用后的长期结果。",
      },
      {
        title: "账户多了，能买到的东西未必同比增加",
        lead: "实际收益要把物价变化从名义增长中剥开。",
        anchor: "进入经济循环",
        points: [
          { label: "名义", text: "金额增长没有自动扣掉物价变化" },
          { label: "实际", text: "实际增长倍数等于名义倍数除以物价倍数" },
        ],
        takeaway: "用同一期间的收益与物价指数比较购买力。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="一张工资单，回答不了所有金钱问题"
        sub="金额、日期、兑现条件与购买力，是同一笔钱的不同侧面"
      />
      <ArtifactWindow
        x={54}
        y={107}
        w={692}
        h={101}
        title="本月账面 · 元"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={154}
          cells={[
            { text: "期初 1,000", w: 212 },
            { text: "收入 3,000", w: 212, hue: "sage" },
            { text: "支出 3,500", w: 220, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={249}
        w={320}
        h={72}
        title="月底有结余，月中怎么会透支？"
        hue="blue"
        onClick={() => select?.("fn-ch01-flow")}
      />
      <Card
        x={425}
        y={249}
        w={320}
        h={72}
        title="明年给更多，今天就该接受吗？"
        hue="yellow"
        onClick={() => select?.("fn-ch01-time")}
      />
      <Card
        x={185}
        y={365}
        w={430}
        h={72}
        title="账面涨了，购买力到底涨了多少？"
        hue="sage"
        onClick={() => select?.("fn-ch01-real")}
      />
      <Caption y={477}>先把钱放回具体时点，再谈收益与风险</Caption>
    </>
  );
}

function CashFlow({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="总资产 51,000 元，今天能支付的只有 1,000 元"
          sub="假设资产账面价值未变；卖出等待与折价会影响可用金额"
        />
        <ArtifactWindow
          x={54}
          y={116}
          w={692}
          h={121}
          title="同一时点的家庭资产负债表"
          hue="blue"
        >
          <SlotTape
            x={78}
            y={169}
            cells={[
              { text: "现金 1,000", w: 180, hue: "sage" },
              { text: "其他资产 50,000", w: 280, hue: "blue" },
              { text: "负债 20,000", w: 184, hue: "peach" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [257, 243],
            [257, 287],
          ]}
        />
        <Arrow
          points={[
            [583, 243],
            [583, 287],
          ]}
        />
        <ArtifactWindow
          x={54}
          y={294}
          w={318}
          h={126}
          title="今天到期的账单"
          hue="yellow"
        >
          <Caption x={213} y={352}>
            应付 1,500 元
          </Caption>
          <Caption x={213} y={390}>
            可支取 1,000 → 缺口 500
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={294}
          w={318}
          h={126}
          title="账面净资产"
          hue="sage"
        >
          <Caption x={587} y={352}>
            51,000 − 20,000 = 31,000
          </Caption>
          <Caption x={587} y={390}>
            不能直接拿这个数去付账
          </Caption>
        </ArtifactWindow>
        <Caption y={474}>偿债能力与即时支付能力，需要分别核对</Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "本月净流出 500 元，余额从 1,000 降到 500"
            : "同样的收支，把工资放到第 25 天才到账"
        }
        sub="同一个月、同样的收入与支出；第二页只改变到达顺序"
      />
      <ArtifactWindow
        x={54}
        y={113}
        w={692}
        h={99}
        title="期初 + 流入 − 流出 = 期末"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={161}
          cells={[
            { text: "1,000", w: 161 },
            { text: "+ 3,000", w: 161, hue: "sage" },
            { text: "− 3,500", w: 161, hue: "peach" },
            { text: "= 500", w: 161, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={254}
        w={692}
        h={166}
        title="把账本展开到付款日期"
        hue="paper"
      >
        <SlotTape
          x={78}
          y={288}
          cells={
            step === 0
              ? [
                  { text: "月初 1,000", w: 214 },
                  { text: "月中工资 +3,000", w: 214, hue: "sage" },
                  { text: "月底账单 −3,500", w: 216, hue: "peach" },
                ]
              : [
                  { text: "月初 1,000", w: 214 },
                  { text: "第 10 天付 −3,500", w: 214, hue: "peach" },
                  { text: "第 25 天收 +3,000", w: 216, hue: "sage" },
                ]
          }
        />
        <Caption y={388}>
          {step === 0
            ? "月内最低余额 500 元"
            : "第 10 天：1,000 − 3,500 = −2,500 元"}
        </Caption>
      </DiagramZone>
      {step === 1 ? (
        <VerdictBadge
          x={213}
          y={446}
          ok={false}
          text="月底仍剩 500，付款日却少 2,500"
        />
      ) : (
        <Caption y={474}>
          照片看余额；录像检查钱什么时候进来、什么时候离开
        </Caption>
      )}
    </>
  );
}

function TimeValue({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "今天可以使用的 1,000 元，要与一年后的金额分开",
            "把一年后的 1,100 元，沿时间线折回今天",
            "收款路径多了一道信用与退出条件",
          ][step]
        }
        sub={
          step === 2
            ? "现金流是否到账、能否提前变现，都会改变比较条件"
            : "假设期限一年、同等风险与流动性，可比年利率 5%"
        }
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={282}
        h={157}
        title="今天 · t = 0"
        hue="blue"
      >
        <Caption x={195} y={185}>
          {step === 1 ? "现值 ≈ 1,047.62 元" : "可用 1,000 元"}
        </Caption>
        <Caption x={195} y={232}>
          {step === 2 ? "此刻可支付 / 偿债" : "可以选择其他用途"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={464}
        y={116}
        w={282}
        h={157}
        title="一年后 · t = 1"
        hue="yellow"
      >
        <Caption x={605} y={185}>
          {step === 0 ? "同风险按 5% → 1,050 元" : "合同约定收 1,100 元"}
        </Caption>
        <Caption x={605} y={232}>
          {step === 2 ? "是否按期收到？" : "日期和比较条件对齐"}
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={
          step === 1
            ? [
                [464, 195],
                [336, 195],
              ]
            : [
                [336, 195],
                [464, 195],
              ]
        }
        label={step === 1 ? "除以 1.05" : "跨过一年"}
      />
      {step === 2 ? (
        <>
          <DiagramZone
            x={54}
            y={330}
            w={692}
            h={104}
            title="承诺变成可用资金之前"
            hue="peach"
          >
            <SlotTape
              x={78}
              y={367}
              cells={[
                { text: "对方履约", w: 214, hue: "peach" },
                { text: "按期到账", w: 214, hue: "yellow" },
                { text: "需要时可退出", w: 216, hue: "sage" },
              ]}
            />
          </DiagramZone>
        </>
      ) : (
        <ArtifactWindow
          x={151}
          y={348}
          w={498}
          h={85}
          title={
            step === 0
              ? "机会成本：被放弃的可比用途"
              : "现值 PV = 1,100 ÷ (1 + 5%)"
          }
          hue="sage"
        >
          <Caption y={405}>
            {step === 0
              ? "不是所有收益率都能作为同风险替代"
              : "PV ≈ 1,047.62，比今天 1,000 多 47.62 元"}
          </Caption>
        </ArtifactWindow>
      )}
      <Caption y={477}>
        {step === 2
          ? "先估计可兑现现金流，再选与它一致的贴现方法"
          : "未来金额与现值，是同一笔现金在两个时点的表示"}
      </Caption>
    </>
  );
}

function Compound({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "每期按固定 10% 算：1,000 → 1,100 → 1,210",
            "把每年净增长改成 8%，两年后剩 1,166.40",
            "两年物价各涨 5%，再把金额换成起点购买力",
          ][step]
        }
        sub="假设不追加、不提取、每年末计息；物价按同一期间复合变化"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={116}
        title="账户金额的时间带 · 元"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={168}
          cells={[
            { text: "起点 1,000", w: 214 },
            {
              text: step === 0 ? "一年 1,100" : "一年 1,080",
              w: 214,
              hue: "yellow",
            },
            {
              text: step === 0 ? "两年 1,210" : "两年 1,166.40",
              w: 216,
              hue: "sage",
            },
          ]}
        />
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <ArtifactWindow
            x={54}
            y={289}
            w={318}
            h={132}
            title="只按最初本金计算"
            hue="paper"
          >
            <Caption x={213} y={352}>
              1,000 + 100 + 100 = 1,200
            </Caption>
            <Caption x={213} y={393}>
              第一年的利息不并入第二年计息本金
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={289}
            w={318}
            h={132}
            title="上一期本息继续参与"
            hue="sage"
          >
            <Caption x={587} y={352}>
              1,100 × 1.10 = 1,210
            </Caption>
            <Caption x={587} y={393}>
              多出的 10 来自利息的利息
            </Caption>
          </ArtifactWindow>
        </>
      ) : step === 1 ? (
        <>
          <DiagramZone
            x={54}
            y={292}
            w={692}
            h={129}
            title="只改变同一个费用条件"
            hue="peach"
          >
            <SlotTape
              x={78}
              y={328}
              cells={[
                { text: "毛增长 10%", w: 214, hue: "sage" },
                { text: "减费用 2 个百分点", w: 214, hue: "peach" },
                { text: "净增长 8%", w: 216, hue: "yellow" },
              ]}
            />
            <Caption y={400}>两年差额：1,210 − 1,166.40 = 43.60 元</Caption>
          </DiagramZone>
        </>
      ) : (
        <>
          <Arrow
            points={[
              [400, 240],
              [400, 286],
            ]}
            label="除以物价倍数"
          />
          <ArtifactWindow
            x={112}
            y={296}
            w={576}
            h={125}
            title="相当于起点时能购买的金额"
            hue="sage"
          >
            <Caption y={355}>1,166.40 ÷ (1.05 × 1.05) ≈ 1,057.96 元</Caption>
            <Caption y={397}>两年实际增长约 5.80%，不是名义的 16.64%</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={477}>
        {step === 0
          ? "逐期变化的收益要逐期相乘，不能把平均数直接当固定复利率"
          : step === 1
            ? "净增长假设改变后，后续每一期的计息基数也改变"
            : "实际增长率 = (1 + 名义增长率) ÷ (1 + 物价涨幅) − 1"}
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch01-guide": [
    {
      label: "现金日期与购买力的三个入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch01-flow": [
    { label: "现金余额与月度流量对账", render: () => <CashFlow step={0} /> },
    { label: "月中付款先于工资形成缺口", render: () => <CashFlow step={1} /> },
    { label: "净资产与现金支付能力分开", render: () => <CashFlow step={2} /> },
  ],
  "fn-ch01-time": [
    {
      label: "今天和明天的现金与机会成本",
      render: () => <TimeValue step={0} />,
    },
    { label: "未来现金沿时间线折回现值", render: () => <TimeValue step={1} /> },
    {
      label: "承诺金额的信用与流动性条件",
      render: () => <TimeValue step={2} />,
    },
  ],
  "fn-ch01-real": [
    {
      label: "单利和复利的第二年基数差别",
      render: () => <Compound step={0} />,
    },
    { label: "持续费用改变后续复利本金", render: () => <Compound step={1} /> },
    { label: "以物价倍数换算实际购买力", render: () => <Compound step={2} /> },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch01",
  title: "01 · 钱、时间与选择",
  part: "理解金钱",
  swatch: "#c5ad62",
  lessons,
};
