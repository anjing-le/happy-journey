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
    id: "fn-ch06-guide",
    title: "本章导读",
    scene: "fn-ch06-guide",
    isOverview: true,
    steps: [
      {
        title: "平均收益一样，最后剩的钱和承受的风险却不同",
        lead: "收益路径、共同风险与持仓漂移要一起检查。",
        anchor: "沿收益路径算",
        points: [
          { label: "路径", text: "逐期收益相乘，回撤之后的恢复基数变小" },
          { label: "分散", text: "共同驱动因素比持有多少个名称更重要" },
          { label: "约束", text: "目标权重会漂移，调整也有成本与期限条件" },
        ],
        takeaway: "比较组合时，同时检查现金需求、风险来源与可能回撤。",
      },
    ],
  },
  {
    id: "fn-ch06-return",
    title: "6.1 收益路径与回撤",
    scene: "fn-ch06-return",
    steps: [
      {
        title: "第一期涨 50%，100 变成 150",
        lead: "收益率必须说明计算基数和观察期间。",
        anchor: "再跌同样百分",
        points: [
          { label: "基数", text: "这一期的 50% 是按期初 100 计算" },
          { label: "现金", text: "追加和提取要与资产自身收益分开" },
        ],
        takeaway: "保存每期起止金额及资金流，别只记录一个百分数。",
      },
      {
        title: "下一期跌 50%，150 只剩 75",
        lead: "涨跌相同百分点，不会把资金自动送回起点。",
        anchor: "算清回本幅度",
        points: [
          { label: "复合", text: "1.5 × 0.5 = 0.75，两期合计亏 25%" },
          { label: "均值", text: "算术平均为零，却不代表复合收益为零" },
        ],
        takeaway: "用连乘或可比总回报核对结果，不用平均涨跌替代最终金额。",
      },
      {
        title: "100 跌到 80 后，要涨 25% 才回到 100",
        lead: "损失与恢复使用不同的计算基数。",
        anchor: "风险会一起走",
        points: [
          { label: "回撤", text: "从此前高点到低点，损失为 20%" },
          { label: "恢复", text: "需要增加的 20，占剩余 80 的 25%" },
        ],
        takeaway: "预先把可承受回撤换算成金额、恢复要求和可等待时间。",
      },
    ],
  },
  {
    id: "fn-ch06-diversify",
    title: "6.2 相关性与分散",
    scene: "fn-ch06-diversify",
    steps: [
      {
        title: "只拿资产 A，结果完全跟着 A 的情景走",
        lead: "组合集中在一项来源时，单点变化直接冲击整体。",
        anchor: "加入第二来源",
        points: [
          { label: "集中", text: "公司、行业、地区或同一风险驱动都可能集中" },
          { label: "观察", text: "先画多种情景下资产会怎样一起变化" },
        ],
        takeaway: "列出主要共同风险，别仅凭持仓数量判断分散程度。",
      },
      {
        title: "两个方向相反的单期情景，等额组合可相互抵消",
        lead: "分散效果取决于资产之间怎样共同波动。",
        anchor: "让共同冲击来",
        points: [
          { label: "组合", text: "单期等权收益是各资产收益的加权和" },
          { label: "条件", text: "这里的互补来自给定的相反情景，而非名称不同" },
        ],
        takeaway: "检查相关结构和经济驱动，不把一次抵消当作永久保护。",
      },
      {
        title: "若共同冲击让两项都跌 20%，组合仍跌 20%",
        lead: "分散单点风险，不等于消除系统性风险。",
        anchor: "追踪持仓漂移",
        points: [
          {
            label: "共同因素",
            text: "融资收紧或共同需求冲击可同时影响多项资产",
          },
          { label: "变化", text: "相关关系会随环境变化，极端情景必须另验" },
        ],
        takeaway: "除了常态波动，还要检验所有持仓同时受压时的现金缺口。",
      },
    ],
  },
  {
    id: "fn-ch06-rebalance",
    title: "6.3 权重与再平衡",
    scene: "fn-ch06-rebalance",
    steps: [
      {
        title: "先定的是风险结构，不是押哪一项下月涨",
        lead: "资产配置把目标、期限和承受能力落成约束。",
        anchor: "看价格带偏移",
        points: [
          { label: "目标", text: "选择结构需服从资金用途和可等待时间" },
          { label: "口径", text: "这里用既定 60/40 目标观察权重变化" },
        ],
        takeaway: "先确认目标和可承担损失，再写持仓结构与调整规则。",
      },
      {
        title: "股票涨 50%、债券不变，权重漂到约 69/31",
        lead: "不交易也会改变风险结构。",
        anchor: "按规则调回来",
        points: [
          { label: "漂移", text: "金额从 60/40 变成 90/40，总值为 130" },
          { label: "暴露", text: "涨得更多的部分，在组合里占比也更大" },
        ],
        takeaway: "用当前金额重新计算权重，不把最初配置当作永远不变。",
      },
      {
        title: "以 130 为新总额，60/40 对应 78 与 52",
        lead: "再平衡恢复既定结构，并不保证提高收益。",
        anchor: "回到个人账本",
        points: [
          { label: "交易", text: "忽略成本时，卖出 12 并补入债券 12" },
          { label: "代价", text: "调整可能产生交易成本、税和流动性影响" },
          { label: "纪律", text: "事先约定阈值或时间复核，而非追逐近期赢家" },
        ],
        takeaway: "把费用、税与新增现金流纳入调整方式，避免无意义频繁交易。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="不是只问赚多少，还要问怎么走、跟谁一起跌"
        sub="把单期收益、相关结构与持仓漂移放在同一张组合账里"
      />
      <ArtifactWindow
        x={54}
        y={115}
        w={692}
        h={108}
        title="同样的资金，三种经常被忽略的变化"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={165}
          cells={[
            { text: "逐期基数变化", w: 214, hue: "peach" },
            { text: "资产共同变化", w: 214, hue: "blue" },
            { text: "持仓比例变化", w: 216, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={263}
        w={320}
        h={72}
        title="先涨一半再跌一半，怎么还亏钱？"
        hue="peach"
        onClick={() => select?.("fn-ch06-return")}
      />
      <Card
        x={425}
        y={263}
        w={320}
        h={72}
        title="买了很多项，为什么还是一起跌？"
        hue="blue"
        onClick={() => select?.("fn-ch06-diversify")}
      />
      <Card
        x={185}
        y={379}
        w={430}
        h={62}
        title="从没主动加仓，风险怎么自己变大？"
        hue="sage"
        onClick={() => select?.("fn-ch06-rebalance")}
      />
      <Caption y={477}>
        收益、波动、最大回撤与付款需求，共同决定能否持有这份组合
      </Caption>
    </>
  );
}

function Returns({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="同样是相差 20，损失率与回本涨幅的分母不同"
          sub="先用 100 跌至 80 的独立片段看清基数，再迁移到更长收益路径"
        />
        <SlotTape
          x={78}
          y={126}
          cells={[
            { text: "此前高点 100", w: 214, hue: "blue" },
            { text: "低点 80", w: 214, hue: "peach" },
            { text: "回到 100", w: 216, hue: "sage" },
          ]}
        />
        <ArtifactWindow
          x={54}
          y={239}
          w={318}
          h={175}
          title="下跌使用高点作分母"
          hue="peach"
        >
          <Caption x={213} y={312}>
            (100 − 80) ÷ 100 = 20%
          </Caption>
          <Caption x={213} y={368}>
            损失的金额为 20
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={239}
          w={318}
          h={175}
          title="恢复使用剩余作分母"
          hue="sage"
        >
          <Caption x={587} y={312}>
            (100 − 80) ÷ 80 = 25%
          </Caption>
          <Caption x={587} y={368}>
            同样补回 20，涨幅却更高
          </Caption>
        </ArtifactWindow>
        <Caption y={477}>
          最大回撤还要在完整路径中寻找高点与后续低点，不只比较起终点
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0 ? "第一期：100 × 1.50 = 150" : "第二期：150 × 0.50 = 75"
        }
        sub="无追加与提取，按两期真实的起止金额连乘"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={116}
        title="同一份资金的时间线"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={169}
          cells={[
            { text: "起点 100", w: 214, hue: "blue" },
            { text: "第一期 150", w: 214, hue: "sage" },
            {
              text: step === 0 ? "第二期待观察" : "第二期 75",
              w: 216,
              hue: step === 0 ? "paper" : "peach",
            },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [185, 235],
          [185, 303],
        ]}
      />
      <ArtifactWindow
        x={54}
        y={307}
        w={318}
        h={126}
        title="每期的变化"
        hue={step === 0 ? "sage" : "peach"}
      >
        <Caption x={213} y={368}>
          {step === 0 ? "第一期 +50%" : "先 +50%，再 −50%"}
        </Caption>
        <Caption x={213} y={409}>
          {step === 0 ? "增加 50" : "增加 50 后，损失了 75"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={307}
        w={318}
        h={126}
        title="从起点看当前结果"
        hue="blue"
      >
        <Caption x={587} y={368}>
          {step === 0 ? "150 ÷ 100 − 1 = +50%" : "75 ÷ 100 − 1 = −25%"}
        </Caption>
        <Caption x={587} y={409}>
          {step === 0
            ? "当期收益，不是未来承诺"
            : "(50% − 50%) ÷ 2 = 0 不能代替它"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>复合增长沿每期金额计算；波动会改变可复利的基数</Caption>
    </>
  );
}

function Diversification({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "单独持有 A，遇到两种情景会有不同结果",
            "在相同单期里，将 A 与 B 各持有一半",
            "再加入共同冲击：A 与 B 同时跌去 20%",
          ][step]
        }
        sub="假设两个互斥单期情景，以固定期初权重比较；第三页另加共同冲击"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={112}
        title="期初资金分配"
        hue="yellow"
      >
        <BudgetBar
          x={78}
          y={172}
          w={644}
          segments={
            step === 0
              ? [{ label: "A 100%", ratio: 100, hue: "blue" }]
              : [
                  { label: "A 50%", ratio: 50, hue: "blue" },
                  { label: "B 50%", ratio: 50, hue: "sage" },
                ]
          }
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={283}
        w={692}
        h={150}
        title={
          step === 2
            ? "共同冲击：风险驱动重新同向"
            : "两个情景分别看，不把它们当连续两期"
        }
        hue={step === 2 ? "peach" : "paper"}
      >
        <SlotTape
          x={78}
          y={331}
          cellH={33}
          cells={
            step === 2
              ? [
                  { text: "A：−20%", w: 214, hue: "peach" },
                  { text: "B：−20%", w: 214, hue: "peach" },
                  { text: "组合：−20%", w: 216, hue: "peach" },
                ]
              : [
                  { text: "情景一：A +20%", w: 214, hue: "blue" },
                  { text: "B −20%", w: 214, hue: "sage" },
                  {
                    text: step === 0 ? "只持 A：+20%" : "等额组合：0%",
                    w: 216,
                    hue: "yellow",
                  },
                ]
          }
        />
        <SlotTape
          x={78}
          y={384}
          cellH={30}
          cells={
            step === 2
              ? [
                  { text: "流动性收紧", w: 214 },
                  { text: "风险同时暴露", w: 214, hue: "peach" },
                  { text: "分散仍有边界", w: 216, hue: "yellow" },
                ]
              : [
                  { text: "情景二：A −20%", w: 214, hue: "blue" },
                  { text: "B +20%", w: 214, hue: "sage" },
                  {
                    text: step === 0 ? "只持 A：−20%" : "等额组合：0%",
                    w: 216,
                    hue: "yellow",
                  },
                ]
          }
        />
      </ArtifactWindow>
      <Caption y={477}>
        {step === 2
          ? "持仓名称很多，也可能共同依赖同一融资来源、市场或行业需求"
          : "组合单期收益 = A 权重 × A 收益 + B 权重 × B 收益"}
      </Caption>
    </>
  );
}

function Rebalance({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "假设已定目标 60/40，先对齐期初金额与权重",
            "只改变股票价格：股票从 60 涨到 90，债券仍是 40",
            "以当前总值 130 重新算目标：股票 78，债券 52",
          ][step]
        }
        sub="既定比例用来演算持仓漂移，实际目标还要服从资金用途、期限与风险承担"
      />
      <ArtifactWindow
        x={54}
        y={115}
        w={692}
        h={113}
        title="同一组合的当前金额与权重"
        hue="sage"
      >
        <BudgetBar
          x={78}
          y={172}
          w={644}
          segments={
            step === 0
              ? [
                  { label: "股票 60 · 60%", ratio: 60, hue: "blue" },
                  { label: "债券 40 · 40%", ratio: 40, hue: "sage" },
                ]
              : step === 1
                ? [
                    { label: "股票 90 · 69.23%", ratio: 69.23, hue: "blue" },
                    { label: "债券 40 · 30.77%", ratio: 30.77, hue: "sage" },
                  ]
                : [
                    { label: "股票 78 · 60%", ratio: 60, hue: "blue" },
                    { label: "债券 52 · 40%", ratio: 40, hue: "sage" },
                  ]
          }
        />
      </ArtifactWindow>
      {step < 2 ? (
        <>
          <ArtifactWindow
            x={54}
            y={290}
            w={318}
            h={141}
            title="原来的目标"
            hue="yellow"
          >
            <Caption x={213} y={354}>
              股票 60% / 债券 40%
            </Caption>
            <Caption x={213} y={405}>
              目标不因近期赢家而自动改写
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={290}
            w={318}
            h={141}
            title={step === 0 ? "安排资金用途与期限" : "未交易也产生的风险漂移"}
            hue="blue"
          >
            <Caption x={587} y={354}>
              {step === 0 ? "短期付款与长期目标分别安排" : "90 ÷ 130 ≈ 69.23%"}
            </Caption>
            <Caption x={587} y={405}>
              {step === 0
                ? "共同受目标与损失承受能力约束"
                : "更多风险暴露在涨过的股票上"}
            </Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={54}
            y={290}
            w={318}
            h={141}
            title="从股票卖出 12"
            hue="blue"
          >
            <Caption x={213} y={354}>
              90 − 12 = 78
            </Caption>
            <Caption x={213} y={405}>
              不是因为能预言它接下来要跌
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={290}
            w={318}
            h={141}
            title="给债券增加 12"
            hue="sage"
          >
            <Caption x={587} y={354}>
              40 + 12 = 52
            </Caption>
            <Caption x={587} y={405}>
              也可先用新流入补低配部分
            </Caption>
          </ArtifactWindow>
          <Arrow
            points={[
              [372, 360],
              [428, 360],
            ]}
          />
        </>
      )}
      <Caption y={477}>
        {step === 2
          ? "本页忽略交易费用与税；实际调整先算代价和流动性，再按事先规则执行"
          : "权重 = 该项当前金额 ÷ 组合当前总额，不是最初买入时的比例"}
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch06-guide": [
    {
      label: "收益路径分散与权重调整入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch06-return": [
    { label: "首期收益按期初本金计算", render: () => <Returns step={0} /> },
    { label: "第二期下跌后的复合损失", render: () => <Returns step={1} /> },
    { label: "回撤与恢复涨幅使用不同分母", render: () => <Returns step={2} /> },
  ],
  "fn-ch06-diversify": [
    {
      label: "单项集中暴露在不同单期情景中",
      render: () => <Diversification step={0} />,
    },
    {
      label: "等额配置在互补情景中抵消变化",
      render: () => <Diversification step={1} />,
    },
    {
      label: "共同冲击使分散组合也一起下跌",
      render: () => <Diversification step={2} />,
    },
  ],
  "fn-ch06-rebalance": [
    { label: "目标权重与期初金额对齐", render: () => <Rebalance step={0} /> },
    {
      label: "相对价格变化导致风险权重漂移",
      render: () => <Rebalance step={1} />,
    },
    { label: "按新总额交易恢复既定结构", render: () => <Rebalance step={2} /> },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch06",
  title: "06 · 收益、分散与组合",
  part: "市场与风险",
  swatch: "#99b8c9",
  lessons,
};
