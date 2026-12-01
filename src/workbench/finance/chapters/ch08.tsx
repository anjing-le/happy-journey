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
    id: "fn-ch08-guide",
    title: "本章导读",
    scene: "fn-ch08-guide",
    isOverview: true,
    steps: [
      {
        title: "一张漂亮收益图，离一个可靠判断还缺什么？",
        lead: "先统一比较条件，再检查选择偏差与压力反馈。",
        anchor: "把比较口径齐",
        points: [
          { label: "口径", text: "币种、分配、费用、期间和风险需要对齐" },
          {
            label: "证据",
            text: "只看留下的赢家和反复试出的最好结果会高估能力",
          },
          { label: "压力", text: "共同融资约束会让原本独立的选择相互放大" },
        ],
        takeaway: "决策前留下条件和失败标准，事后按同一口径检查。",
      },
    ],
  },
  {
    id: "fn-ch08-compare",
    title: "8.1 基准、费用与币种",
    scene: "fn-ch08-compare",
    steps: [
      {
        title: "策略赚 12%，基准赚 10%，先确认是不是同一把尺",
        lead: "收益差只有在可比条件下才有解释力。",
        anchor: "再扣全部费用",
        points: [
          { label: "期间", text: "起止日期和分红处理必须一致" },
          { label: "风险", text: "更大杠杆、回撤或更差流动性不能藏在收益背后" },
        ],
        takeaway: "把比较期间、币种、风险和总回报口径一并写出。",
      },
      {
        title: "同样从 100 出发，费用会改变谁最终留下更多",
        lead: "毛收益领先，未必能转化为净收益领先。",
        anchor: "换算回本币",
        points: [
          { label: "策略", text: "期末毛值 112，收取费用 3，净剩 109" },
          { label: "基准", text: "毛值 110，费用 0.5，净剩 109.5" },
        ],
        takeaway: "比较扣除全部费用后的结果，并对齐税和资金进出条件。",
      },
      {
        title: "外币资产涨 10%，汇率变动后本币结果仍可能为负",
        lead: "跨币种收益同时来自资产变化与汇率变化。",
        anchor: "检查样本挑选",
        points: [
          { label: "换算", text: "100 外币按 7 换入，初值为本币 700" },
          { label: "结果", text: "资产变 110，按 6.3 换回仅得 693，亏 1%" },
        ],
        takeaway: "以最终使用资金的币种核算，并检查汇兑成本与对冲条件。",
      },
    ],
  },
  {
    id: "fn-ch08-evidence",
    title: "8.2 样本与行为偏差",
    scene: "fn-ch08-evidence",
    steps: [
      {
        title: "六个结果里只留下两个赢家，平均数就换了一副面孔",
        lead: "只看幸存或被挑选的对象，会高估整体结果。",
        anchor: "冻结再看新段",
        points: [
          { label: "全体", text: "六项平均为 −5%，只选前两项则成 +15%" },
          { label: "偏差", text: "退出、失败和被删除的记录也属于候选总体" },
        ],
        takeaway: "检查样本怎样进入、退出和被展示，先把失败记录补回来。",
      },
      {
        title: "在同一段历史里试很多次，最好的一次未必能复现",
        lead: "反复调规则会把历史噪声误当成可用信号。",
        anchor: "先写反证条件",
        points: [
          { label: "挑选", text: "训练期里选参数，本就会抬高这段的表观成绩" },
          { label: "验证", text: "先冻结规则，再看未参与挑选的新数据" },
        ],
        takeaway:
          "保留试验次数和完整版本，验证失败后也不能反复偷看同一测试段。",
      },
      {
        title: "看涨后只搜利好，亏损后不断更换解释，判断便失去边界",
        lead: "反证条件要在知道结果之前写下。",
        anchor: "加入融资反馈",
        points: [
          {
            label: "事前",
            text: "明确理由、风险预算、证据和何种变化使判断失效",
          },
          { label: "事后", text: "区分信息变化、执行偏差与随机结果" },
        ],
        takeaway: "用可核对的条件复盘，别把一次赚亏直接等同能力好坏。",
      },
    ],
  },
  {
    id: "fn-ch08-stress",
    title: "8.3 信用与流动性反馈",
    scene: "fn-ch08-stress",
    steps: [
      {
        title: "资产 100 借入 80，资金方只容许借到抵押值的 80%",
        lead: "短期融资把持仓持续绑定在抵押和续借条件上。",
        anchor: "抵押价值下跌",
        points: [
          { label: "约束", text: "借款上限随抵押资产的当前价值变化" },
          { label: "期限", text: "长期资产依赖短期资金时，需要不断续接" },
        ],
        takeaway: "压力测试把抵押规则、付款日期和可融资来源一并写进账本。",
      },
      {
        title: "资产跌到 90，上限变成 72，现有借款仍是 80",
        lead: "价格下跌会同时压低权益和可用融资。",
        anchor: "卖出之后再算",
        points: [
          { label: "追加", text: "需要补足抵押或减少借款，眼前差额为 8" },
          { label: "共振", text: "多家机构受同类约束时，可能同时出售资产" },
        ],
        takeaway: "资产损失和追加资金需求要同时算，不能只看账面净值。",
      },
      {
        title: "卖 8 还 8 后，抵押物也少了，新的缺口仍有 6.4",
        lead: "去杠杆本身可能缩小融资基础，形成反馈。",
        anchor: "回看学习地图",
        points: [
          { label: "重算", text: "资产变 82、借款变 72，上限却为 65.6" },
          { label: "放大", text: "若集中抛售再压低市场价，下一轮约束会更紧" },
          {
            label: "边界",
            text: "更稳定融资缓解时间压力，真实损失仍需资本承担",
          },
        ],
        takeaway:
          "联合检验跌价、追加与急售，别把单一市场条件下的流动性当永久保障。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="看到好成绩，先检查尺子、样本和承受它的资金结构"
        sub="同一条原则贯穿全课：把条件放回账本，让结论经得起反证"
      />
      <ArtifactWindow
        x={54}
        y={114}
        w={692}
        h={108}
        title="把判断从结果截图还原成完整过程"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={165}
          cells={[
            { text: "同口径比较", w: 214, hue: "blue" },
            { text: "完整候选记录", w: 214, hue: "sage" },
            { text: "共同压力情景", w: 216, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={264}
        w={320}
        h={73}
        title="看起来赢过基准，净到手也赢了吗？"
        hue="blue"
        onClick={() => select?.("fn-ch08-compare")}
      />
      <Card
        x={425}
        y={264}
        w={320}
        h={73}
        title="如果失败者没被展示，成绩还可信吗？"
        hue="sage"
        onClick={() => select?.("fn-ch08-evidence")}
      />
      <Card
        x={185}
        y={379}
        w={430}
        h={62}
        title="还了借款，为什么抵押缺口又出现了？"
        hue="peach"
        onClick={() => select?.("fn-ch08-stress")}
      />
      <Caption y={477}>金融知识最后要落回可比较、能承担、可追溯的选择</Caption>
    </>
  );
}

function Compare({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="外币资产从 100 到 110，但每单位外币从 7 到 6.3 本币"
          sub="假设没有中途分配、费用与对冲，仅拆开资产和汇率两段变化"
        />
        <ArtifactWindow
          x={54}
          y={118}
          w={318}
          h={181}
          title="买入时的换算"
          hue="blue"
        >
          <Caption x={213} y={188}>
            100 外币 × 7 = 700 本币
          </Caption>
          <Caption x={213} y={253}>
            资产涨幅单看为 +10%
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={118}
          w={318}
          h={181}
          title="卖出时的换算"
          hue="peach"
        >
          <Caption x={587} y={188}>
            110 外币 × 6.3 = 693 本币
          </Caption>
          <Caption x={587} y={253}>
            本币回报为 693 ÷ 700 − 1 = −1%
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={113}
          y={359}
          w={574}
          h={80}
          title="两段变化按倍数相乘"
          hue="yellow"
        >
          <Caption y={412}>1.10 × 0.90 − 1 = −1%</Caption>
        </ArtifactWindow>
        <Caption y={477}>
          报价方向要一致；若写成每单位本币兑换多少外币，就需要相应取倒数
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "同为一年、同币种，从本金 100 比较策略与基准"
            : "只增加期末费用：策略扣 3，基准扣 0.5"
        }
        sub="假设无中途现金流，收益已包含分配；还需另行对齐风险与流动性"
      />
      <ArtifactWindow x={54} y={118} w={318} h={185} title="策略" hue="blue">
        <SlotTape
          x={78}
          y={175}
          cells={[
            { text: "期初", w: 135 },
            { text: "100", w: 135 },
          ]}
        />
        <SlotTape
          x={78}
          y={241}
          cells={[
            { text: step === 0 ? "期末毛值" : "期末净值", w: 135, hue: "blue" },
            { text: step === 0 ? "112" : "109", w: 135, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={118}
        w={318}
        h={185}
        title="可比基准"
        hue="sage"
      >
        <SlotTape
          x={452}
          y={175}
          cells={[
            { text: "期初", w: 135 },
            { text: "100", w: 135 },
          ]}
        />
        <SlotTape
          x={452}
          y={241}
          cells={[
            { text: step === 0 ? "期末毛值" : "期末净值", w: 135, hue: "sage" },
            { text: step === 0 ? "110" : "109.5", w: 135, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={113}
        y={359}
        w={574}
        h={80}
        title={
          step === 0 ? "毛收益相差 2 个百分点" : "扣费后的资金才是能留下的结果"
        }
        hue="yellow"
      >
        <Caption y={412}>
          {step === 0
            ? "12% 对 10%；杠杆、回撤和现金可用性仍须对齐"
            : "112 − 3 = 109；110 − 0.5 = 109.5，领先关系已改变"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        基准要匹配币种、期间、分配和风险；一个漂亮区间不能证明稳定能力
      </Caption>
    </>
  );
}

function Evidence({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="让判断在结果出现以前，就留下可核对的边界"
          sub="检验的是决策条件与执行过程，不用事后故事替代原先理由"
        />
        <ArtifactWindow
          x={54}
          y={117}
          w={692}
          h={121}
          title="决策前的记录"
          hue="blue"
        >
          <SlotTape
            x={78}
            y={169}
            cells={[
              { text: "理由与证据", w: 161, hue: "blue" },
              { text: "可承担损失", w: 161, hue: "peach" },
              { text: "何时失效", w: 161, hue: "yellow" },
              { text: "复核时间", w: 161, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 244],
            [400, 286],
          ]}
        />
        <ArtifactWindow
          x={54}
          y={297}
          w={692}
          h={136}
          title="结果出现后按相同条件核对"
          hue="sage"
        >
          <SlotTape
            x={78}
            y={347}
            cells={[
              { text: "信息是否改变", w: 214, hue: "blue" },
              { text: "是否按计划执行", w: 214, hue: "yellow" },
              { text: "仍有哪些不确定", w: 216, hue: "sage" },
            ]}
          />
          <Caption y={413}>
            没有触发既定条件，却临时换一套说法，会让判断无法被证伪
          </Caption>
        </ArtifactWindow>
        <Caption y={477}>
          确认偏误与损失厌恶会影响取证和执行，事前记录给复盘留下参照
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "同一候选总体：六项回报，完整平均为 −5%"
            : "在过去试出最佳参数，下一段要保持规则冻结"
        }
        sub={
          step === 0
            ? "假设等权、同期间、费用口径一致；只展示前两项会改变样本"
            : "时间先后必须固定，不能把未来信息偷放进过去的决策"
        }
      />
      {step === 0 ? (
        <>
          <ArtifactWindow
            x={54}
            y={116}
            w={692}
            h={113}
            title="六个最初候选的完整结果"
            hue="blue"
          >
            <SlotTape
              x={78}
              y={170}
              cellH={36}
              cells={[
                { text: "A +20%", w: 107, hue: "sage" },
                { text: "B +10%", w: 107, hue: "sage" },
                { text: "C 0%", w: 107 },
                { text: "D −10%", w: 107, hue: "peach" },
                { text: "E −20%", w: 107, hue: "peach" },
                { text: "F −30%", w: 109, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow
            x={54}
            y={293}
            w={318}
            h={139}
            title="完整总体"
            hue="blue"
          >
            <Caption x={213} y={355}>
              合计 −30% ÷ 6 = −5%
            </Caption>
            <Caption x={213} y={402}>
              包括失败、退出与被删除的对象
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={293}
            w={318}
            h={139}
            title="只选展示 A 与 B"
            hue="yellow"
          >
            <Caption x={587} y={355}>
              (20% + 10%) ÷ 2 = +15%
            </Caption>
            <Caption x={587} y={402}>
              这不是原来总体的平均结果
            </Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <SlotTape
            x={78}
            y={128}
            cells={[
              { text: "过去：尝试规则", w: 214, hue: "yellow" },
              { text: "边界：冻结版本", w: 214, hue: "blue" },
              { text: "未来：独立观察", w: 216, hue: "sage" },
            ]}
          />
          <ArtifactWindow
            x={54}
            y={251}
            w={318}
            h={181}
            title="候选试验区"
            hue="yellow"
          >
            <Caption x={213} y={316}>
              尝试 20 组参数
            </Caption>
            <Caption x={213} y={365}>
              挑出过去成绩最好的一组
            </Caption>
            <Caption x={213} y={407}>
              保留试过的全部版本
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={251}
            w={318}
            h={181}
            title="新数据观察区"
            hue="sage"
          >
            <Caption x={587} y={316}>
              使用冻结的规则和成本口径
            </Caption>
            <Caption x={587} y={365}>
              不能看了结果再当作未见数据
            </Caption>
            <Caption x={587} y={407}>
              失败也要进入记录
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={477}>
        只有赢家进入视野，或反复挑选同一段历史，都可能把运气包装成能力
      </Caption>
    </>
  );
}

function Stress({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "资产 100，短期借款 80，权益缓冲只有 20",
            "抵押资产跌到 90，最多可融资 90 × 80% = 72",
            "卖掉资产 8 并还款 8 后，资产剩 82、借款剩 72",
          ][step]
        }
        sub="假设融资上限固定为当前抵押物市值的 80%，无额外抵押品，交易先按当前价格成交"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={112}
        title="在同一抵押规则下不断重算"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={168}
          cells={[
            {
              text:
                step === 0
                  ? "抵押物 100"
                  : step === 1
                    ? "抵押物 90"
                    : "抵押物 82",
              w: 214,
              hue: "blue",
            },
            {
              text: step < 2 ? "现有借款 80" : "现有借款 72",
              w: 214,
              hue: "peach",
            },
            {
              text:
                step === 0 ? "上限 80" : step === 1 ? "上限 72" : "上限 65.6",
              w: 216,
              hue: "yellow",
            },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={289}
        w={318}
        h={143}
        title="资金方按规则核算"
        hue="peach"
      >
        <Caption x={213} y={354}>
          {step === 0
            ? "100 × 0.80 = 80"
            : step === 1
              ? "80 − 72 = 缺口 8"
              : "72 − 65.6 = 仍缺 6.4"}
        </Caption>
        <Caption x={213} y={404}>
          {step === 0
            ? "当前恰好满足融资上限"
            : step === 1
              ? "要求增抵押品或减少借款"
              : "出售也缩小了下一轮可融资基础"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={289}
        w={318}
        h={143}
        title={step === 0 ? "投资者的资金结构" : "资金压力传回市场"}
        hue={step === 0 ? "sage" : "yellow"}
      >
        <Caption x={587} y={354}>
          {step === 0
            ? "100 − 80 = 权益 20"
            : step === 1
              ? "为还款而出售所持资产"
              : "多方同时抛售，可能再压低价格"}
        </Caption>
        <Caption x={587} y={404}>
          {step === 0
            ? "长期资产依赖短期资金续接"
            : step === 1
              ? "若很多机构同受约束，出售会集中"
              : "价格继续跌，抵押约束会再次收紧"}
        </Caption>
      </ArtifactWindow>
      {step > 0 && (
        <Arrow
          points={[
            [587, 436],
            [587, 451],
            [213, 451],
            [213, 436],
          ]}
          label="重估再约束"
        />
      )}
      <Caption y={477}>
        {step === 0
          ? "同样的总资产，借款期限与抵押约束不同，压力结果也可能不同"
          : "平时能融资，不代表压力下能按同样价格和条件立即补足资金"}
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch08-guide": [
    {
      label: "比较口径证据偏差与融资反馈入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch08-compare": [
    {
      label: "相同期间与分配口径下比较毛收益",
      render: () => <Compare step={0} />,
    },
    {
      label: "扣费之后的净结果改变领先关系",
      render: () => <Compare step={1} />,
    },
    {
      label: "跨币种资产增长与汇率变动复合",
      render: () => <Compare step={2} />,
    },
  ],
  "fn-ch08-evidence": [
    {
      label: "完整候选与仅留赢家的选择偏差",
      render: () => <Evidence step={0} />,
    },
    {
      label: "历史调参与未来独立验证的时间边界",
      render: () => <Evidence step={1} />,
    },
    {
      label: "事前条件与事后复核抑制解释漂移",
      render: () => <Evidence step={2} />,
    },
  ],
  "fn-ch08-stress": [
    {
      label: "短期借款与抵押价值构成融资约束",
      render: () => <Stress step={0} />,
    },
    {
      label: "抵押价值下跌同时引发追加资金",
      render: () => <Stress step={1} />,
    },
    {
      label: "出售抵押物缩小融资基础产生反馈",
      render: () => <Stress step={2} />,
    },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch08",
  title: "08 · 判断、证据与压力",
  part: "回到个人选择",
  swatch: "#c3add4",
  lessons,
};
