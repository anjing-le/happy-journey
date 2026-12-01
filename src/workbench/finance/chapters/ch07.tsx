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
    id: "fn-ch07-guide",
    title: "本章导读",
    scene: "fn-ch07-guide",
    isOverview: true,
    steps: [
      {
        title: "投资之外，哪些安排能避免一次意外打断整个生活？",
        lead: "家庭财务先处理付款、债务与大额损失承受。",
        anchor: "按到期留缓冲",
        points: [
          { label: "缓冲", text: "用实际账单和收入稳定性估计现金需要" },
          { label: "债务", text: "比较真实到账、全部费用与还款时间" },
          { label: "保障", text: "用合同转移难以独自承受的特定风险" },
        ],
        takeaway: "先使现金流能扛住可预见冲击，再讨论额外风险敞口。",
      },
    ],
  },
  {
    id: "fn-ch07-buffer",
    title: "7.1 家庭账本与缓冲",
    scene: "fn-ch07-buffer",
    steps: [
      {
        title: "净资产为正，仍需专门核算收入中断的支出",
        lead: "缓冲取决于付款义务，不只取决于资产总额。",
        anchor: "收入突然中断",
        points: [
          { label: "账本", text: "净资产与可立即使用现金分别记录" },
          { label: "用途", text: "刚性支出、已知大额付款和长期目标分开" },
        ],
        takeaway: "先列不可推迟的账单与日期，再决定需要多少随时可用的资金。",
      },
      {
        title: "收入暂停，现金 3,000 在每月 1,500 支出下只能撑两期",
        lead: "现金可覆盖多久，要沿实际支出逐期计算。",
        anchor: "改变恢复期限",
        points: [
          { label: "计算", text: "忽略其他收支，现金按 3,000→1,500→0 变化" },
          { label: "条件", text: "可延后支出和其他可靠收入会改变结果" },
        ],
        takeaway: "用压力情景算付款缺口，别直接套所有人相同的储蓄月数。",
      },
      {
        title: "再加一笔已知到期款，原来的两期覆盖就不够",
        lead: "已知大额付款不能假装不存在或混进应急额度。",
        anchor: "把借款算全价",
        points: [
          { label: "时间", text: "第二期还需另付 1,000，现金会出现缺口" },
          { label: "相关", text: "失业与持仓下跌可能同时发生，不能重复算保障" },
        ],
        takeaway:
          "分别预留已知支出与意外缓冲，并核查收入和持仓是否同受一个风险影响。",
      },
    ],
  },
  {
    id: "fn-ch07-debt",
    title: "7.2 借款成本与偿还",
    scene: "fn-ch07-debt",
    steps: [
      {
        title: "标价 6% 的贷款，真实到账可能只有 950",
        lead: "费用与到账时间会改变借款的真实现金流成本。",
        anchor: "统一可用本金",
        points: [
          { label: "到账", text: "面额 1,000，期初扣 50，实际可用 950" },
          { label: "偿还", text: "一年后仍按合同归还 1,060" },
        ],
        takeaway: "对比借款先列每次实际到账和还款，利率与总成本不能混用。",
      },
      {
        title: "实际用到 950，却要还 1,060，一年成本约 11.58%",
        lead: "同期限比较要使用实际可用的资金作基数。",
        anchor: "分期看还本金",
        points: [
          { label: "换算", text: "单期成本为 1,060÷950−1，约 11.58%" },
          {
            label: "对比",
            text: "无额外费用、同为一年且利率 8%，这一口径为 8%",
          },
        ],
        takeaway:
          "分期与多笔费用按实际日期折现；法定披露口径再按当地规则核对。",
      },
      {
        title: "每月还 20，其中只有扣掉利息后才是在减本金",
        lead: "支付额和归还本金是两个不同数字。",
        anchor: "再看保险转移",
        points: [
          { label: "拆分", text: "余额 1,000、月利率 1%，首月利息 10" },
          { label: "偿还", text: "付 20 只减少本金 10，余额仍为 990" },
          { label: "持续", text: "下一期利息继续按剩余余额计算" },
        ],
        takeaway: "逐期核本金、利息、费用和剩余余额，避免只看每月付款很小。",
      },
    ],
  },
  {
    id: "fn-ch07-insurance",
    title: "7.3 保险与风险转移",
    scene: "fn-ch07-insurance",
    steps: [
      {
        title: "纯保障型保险把多人的特定损失放进共同资金安排",
        lead: "保费购买合同约定的保障，不是必然返还的存款。",
        anchor: "拆开免赔限额",
        points: [
          { label: "分担", text: "多个投保人的保费支持符合合同的赔付" },
          { label: "约束", text: "保险人还需支付成本、准备资本和管理集中风险" },
        ],
        takeaway: "先识别难以自行承担的大额损失，再比较保障范围和价格。",
      },
      {
        title: "损失 1,000，免赔 200、赔付上限 500，谁付剩下的？",
        lead: "可赔损失还要经过免赔与限额。",
        anchor: "核查承保条件",
        points: [
          { label: "免赔", text: "先由投保人承担合同约定的 200" },
          { label: "上限", text: "余下 800 中赔 500，超限 300 仍需自行承担" },
        ],
        takeaway: "核算自付能力，不能只看宣传页上的最高保额。",
      },
      {
        title: "损失在除外责任内，金额再大也不自动赔付",
        lead: "是否承保、何时发生和如何触发同样重要。",
        anchor: "评估证据质量",
        points: [
          { label: "范围", text: "承保事件、保险期间和除外责任要逐项核对" },
          { label: "程序", text: "告知、资料、等待期等具体条件按合同检查" },
          { label: "自留", text: "未覆盖和免赔部分仍要有自己的承担安排" },
        ],
        takeaway: "把保障缺口、触发条件和自付额写进家庭风险账本。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="回报还没发生，房租、还款和意外却可能先来"
        sub="先处理会打断生活的现金流，再安排不能轻易退出的风险"
      />
      <ArtifactWindow
        x={54}
        y={115}
        w={692}
        h={110}
        title="同一家庭需要分开的三笔账"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={167}
          cells={[
            { text: "到期付款与缓冲", w: 214, hue: "sage" },
            { text: "借款全成本", w: 214, hue: "peach" },
            { text: "可自留与需转移", w: 216, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={266}
        w={320}
        h={72}
        title="现金能撑多久，要按什么来算？"
        hue="sage"
        onClick={() => select?.("fn-ch07-buffer")}
      />
      <Card
        x={425}
        y={266}
        w={320}
        h={72}
        title="标出的利率低，借款就一定便宜？"
        hue="peach"
        onClick={() => select?.("fn-ch07-debt")}
      />
      <Card
        x={185}
        y={380}
        w={430}
        h={61}
        title="损失一千，保单为什么只付五百？"
        hue="blue"
        onClick={() => select?.("fn-ch07-insurance")}
      />
      <Caption y={477}>
        净资产、付款能力与风险转移，是相互关联但不能互相替代的安排
      </Caption>
    </>
  );
}

function Buffer({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "现金 3,000 与长期资产 20,000，不按同一种用途使用",
            "假设收入暂停两期，每期不可推迟支出 1,500",
            "还是同一家庭，但第二期另有到期款 1,000",
          ][step]
        }
        sub="金额为一组家庭账本算例；覆盖期取决于支出、可靠收入、退出条件和恢复时间"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={112}
        title="当前家底与义务 · 元"
        hue="sage"
      >
        <SlotTape
          x={78}
          y={167}
          cells={[
            { text: "现金 3,000", w: 214, hue: "sage" },
            { text: "长期资产 20,000", w: 214, hue: "blue" },
            { text: "已有负债 5,000", w: 216, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <ArtifactWindow
            x={54}
            y={290}
            w={318}
            h={143}
            title="账面净资产"
            hue="blue"
          >
            <Caption x={213} y={354}>
              23,000 − 5,000 = 18,000
            </Caption>
            <Caption x={213} y={403}>
              还需检查长期资产能否兑现
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={290}
            w={318}
            h={143}
            title="单独核对到期支出"
            hue="yellow"
          >
            <Caption x={587} y={354}>
              每期刚性支出 1,500
            </Caption>
            <Caption x={587} y={403}>
              不把未来收入当成已到账现金
            </Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <DiagramZone
            x={54}
            y={287}
            w={692}
            h={146}
            title="不卖长期资产时的现金路径"
            hue="paper"
          >
            <SlotTape
              x={78}
              y={331}
              cells={[
                { text: "起点 3,000", w: 214, hue: "sage" },
                { text: "一期后 1,500", w: 214, hue: "yellow" },
                {
                  text: step === 1 ? "两期后 0" : "两期末缺 1,000",
                  w: 216,
                  hue: "peach",
                },
              ]}
            />
            <Caption y={409}>
              {step === 1
                ? "两期累计支出 3,000，现金被用完"
                : "第二期支出变成 1,500 + 1,000，须提前安排资金"}
            </Caption>
          </DiagramZone>
        </>
      )}
      <Caption y={477}>
        这里算的是既定条件下的付款覆盖，不是人人通用的应急储蓄月数
      </Caption>
    </>
  );
}

function Debt({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="余额 1,000、月利率 1%，每月只付 20"
          sub="假设无额外费用、不再借入新本金，每期末付息与还本"
        />
        <ArtifactWindow
          x={54}
          y={116}
          w={692}
          h={112}
          title="首期付款怎么拆"
          hue="peach"
        >
          <SlotTape
            x={78}
            y={168}
            cells={[
              { text: "月初本金 1,000", w: 214 },
              { text: "当月利息 10", w: 214, hue: "peach" },
              { text: "支付金额 20", w: 216, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 235],
            [400, 282],
          ]}
        />
        <ArtifactWindow
          x={54}
          y={294}
          w={318}
          h={139}
          title="首期还掉的本金"
          hue="sage"
        >
          <Caption x={213} y={355}>
            20 − 10 = 10
          </Caption>
          <Caption x={213} y={403}>
            剩余本金 1,000 − 10 = 990
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={294}
          w={318}
          h={139}
          title="下一期继续计息"
          hue="yellow"
        >
          <Caption x={587} y={355}>
            990 × 1% = 9.90
          </Caption>
          <Caption x={587} y={403}>
            再付 20，本金仅减少 10.10
          </Caption>
        </ArtifactWindow>
        <Caption y={477}>
          小额付款可能让余额下降很慢，迟付费和新借款会进一步改变路径
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "面额相同，实际到账与到期偿还却不一样"
            : "把全部收付款换到同一期限与实际到账基数上"
        }
        sub="均为一年后一次还本付息；费用在期初从面额中扣除，忽略其他收支"
      />
      <ArtifactWindow
        x={54}
        y={118}
        w={318}
        h={194}
        title="贷款 A · 标价 6%"
        hue="peach"
      >
        <SlotTape
          x={78}
          y={174}
          cells={[
            { text: "期初实收", w: 135 },
            { text: "950", w: 135, hue: "sage" },
          ]}
        />
        <SlotTape
          x={78}
          y={240}
          cells={[
            { text: "一年还款", w: 135 },
            { text: "1,060", w: 135, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={118}
        w={318}
        h={194}
        title="贷款 B · 标价 8%，无额外费用"
        hue="blue"
      >
        <SlotTape
          x={452}
          y={174}
          cells={[
            { text: "期初实收", w: 135 },
            { text: "1,000", w: 135, hue: "sage" },
          ]}
        />
        <SlotTape
          x={452}
          y={240}
          cells={[
            { text: "一年还款", w: 135 },
            { text: "1,080", w: 135, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={113}
        y={363}
        w={574}
        h={78}
        title={
          step === 0
            ? "A 的面额 1,000 中，先扣掉费用 50"
            : "单期等价成本：还款金额 ÷ 实际到账 − 1"
        }
        hue="yellow"
      >
        <Caption y={415}>
          {step === 0
            ? "可用的本金只有 950，利息却仍按合同面额计算"
            : "A ≈ 11.58%；B = 8%；不能只比较写在标题上的 6% 与 8%"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        多期贷款需按每个日期核算，不能把总利息简单除以最初本金再当年化
      </Caption>
    </>
  );
}

function Insurance({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading
          title="假设 20 人各付保费 50，这一期形成 1,000 的保费收入"
          sub="纯保障型合约的简化本期收支；赔付资格按合同认定"
        />
        <ArtifactWindow
          x={54}
          y={119}
          w={692}
          h={111}
          title="多人的保费进入共同安排"
          hue="blue"
        >
          <SlotTape
            x={78}
            y={169}
            cells={[
              { text: "20 名投保人", w: 214, hue: "blue" },
              { text: "各付 50", w: 214, hue: "yellow" },
              { text: "合计 1,000", w: 216, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 237],
            [400, 283],
          ]}
          label="按合同赔付"
        />
        <ArtifactWindow
          x={54}
          y={295}
          w={318}
          h={138}
          title="本期一件符合条件的损失"
          hue="peach"
        >
          <Caption x={213} y={355}>
            假设赔付 800
          </Caption>
          <Caption x={213} y={404}>
            不是所有人都在本期领取同额返还
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={295}
          w={318}
          h={138}
          title="剩余不自动等于利润"
          hue="sage"
        >
          <Caption x={587} y={355}>
            1,000 − 800 = 200
          </Caption>
          <Caption x={587} y={404}>
            仍有运营费用与未来赔付义务
          </Caption>
        </ArtifactWindow>
        <Caption y={477}>
          重大灾害可能同时影响很多人，保险人也需要资本和分散安排
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 1
            ? "承保损失 1,000，减免赔并受赔付限额约束"
            : "同样损失 1,000，但事件落在合同的除外范围"
        }
        sub="假设每次事故免赔 200、该项赔付限额 500；保费属于另外的支出"
      />
      <ArtifactWindow
        x={54}
        y={118}
        w={692}
        h={112}
        title="先经过合同范围，再进入金额计算"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={169}
          cells={[
            {
              text: step === 1 ? "属于承保事件" : "不属于承保事件",
              w: 214,
              hue: step === 1 ? "sage" : "peach",
            },
            { text: "免赔 200", w: 214, hue: "yellow" },
            { text: "赔付限额 500", w: 216, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={291}
        w={318}
        h={141}
        title="保险人赔付"
        hue={step === 1 ? "sage" : "peach"}
      >
        <Caption x={213} y={354}>
          {step === 1 ? "min(1,000 − 200, 500) = 500" : "0"}
        </Caption>
        <Caption x={213} y={403}>
          {step === 1
            ? "余下 800 中，最多赔 500"
            : "金额大，不会自动改变承保边界"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={291}
        w={318}
        h={141}
        title="自己仍承担的损失"
        hue="peach"
      >
        <Caption x={587} y={354}>
          {step === 1 ? "1,000 − 500 = 500" : "1,000"}
        </Caption>
        <Caption x={587} y={403}>
          {step === 1
            ? "免赔 200 + 超限 300"
            : "另已付保费不在这笔损失中重复扣算"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        不同保单还可能有比例分担、期间限额和等待条件，必须按实际条款逐项核对
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch07-guide": [
    {
      label: "家庭缓冲借款全价与保险范围入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch07-buffer": [
    {
      label: "家庭资产负债与现金支付分开记录",
      render: () => <Buffer step={0} />,
    },
    { label: "收入中断两期的现金消耗路径", render: () => <Buffer step={1} /> },
    {
      label: "增加已知到期款之后的付款缺口",
      render: () => <Buffer step={2} />,
    },
  ],
  "fn-ch07-debt": [
    {
      label: "名义利率背后的净到账与还款金额",
      render: () => <Debt step={0} />,
    },
    {
      label: "统一期限与实收基数后的现金流成本",
      render: () => <Debt step={1} />,
    },
    {
      label: "小额分期付款中本金与利息的分解",
      render: () => <Debt step={2} />,
    },
  ],
  "fn-ch07-insurance": [
    {
      label: "纯保障保费汇集与合同赔付分担",
      render: () => <Insurance step={0} />,
    },
    {
      label: "免赔额与赔付限额决定自付损失",
      render: () => <Insurance step={1} />,
    },
    {
      label: "除外事件先于赔付金额计算拦住索赔",
      render: () => <Insurance step={2} />,
    },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch07",
  title: "07 · 家庭账本、债务与保障",
  part: "回到个人选择",
  swatch: "#c3add4",
  lessons,
};
