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
    id: "fn-ch02-guide",
    title: "本章导读",
    scene: "fn-ch02-guide",
    isOverview: true,
    steps: [
      {
        title: "经济增长、物价与利率，究竟在量什么？",
        lead: "三个数字对应产出、价格与跨期资金条件。",
        anchor: "先拆增加价值",
        points: [
          { label: "产出", text: "区分最终产品与中间投入，避免重复计数" },
          { label: "物价", text: "比较一篮子消费，而不是盯一种商品" },
          { label: "利率", text: "追踪合同重定价、融资需求与传导时滞" },
        ],
        takeaway: "看宏观数字前，先核对口径、期间与传导对象。",
      },
    ],
  },
  {
    id: "fn-ch02-output",
    title: "2.1 产出与增加值",
    scene: "fn-ch02-output",
    steps: [
      {
        title: "同一条面包供应链，为什么不能把销售额都加起来？",
        lead: "中间投入会在下一道产品价格中再次出现。",
        anchor: "改用增加价值",
        points: [
          { label: "重复", text: "面粉包含小麦，面包又包含面粉" },
          { label: "边界", text: "这条链的最终产品只在末端计一次" },
        ],
        takeaway: "核对统计范围，别把上下游全部收入当新增产出。",
      },
      {
        title: "每一环只留下自己新增的那一份",
        lead: "增加值等于产出价值减去中间投入。",
        anchor: "把价格分出去",
        points: [
          { label: "核算", text: "这条简化链增加值合计与最终产品一致" },
          { label: "分配", text: "增加值用于劳动报酬、折旧、税和经营盈余等" },
        ],
        takeaway: "比较行业规模时，先分清营业额与增加值。",
      },
      {
        title: "面包数量没变，涨价也能推高名义产出",
        lead: "真实产出变化需要剔除价格变化。",
        anchor: "换到消费篮子",
        points: [
          { label: "名义", text: "用当期价格计算当前产出" },
          { label: "实际", text: "用价格调整后的数量变化观察增长" },
          { label: "范围", text: "GDP 不是资产总额，也不等于家庭幸福感" },
        ],
        takeaway: "读增长率时注明名义或实际，别用财富存量替代产出。",
      },
    ],
  },
  {
    id: "fn-ch02-prices",
    title: "2.2 物价与通胀",
    scene: "fn-ch02-prices",
    steps: [
      {
        title: "一袋米涨价，不代表所有消费都同比涨价",
        lead: "消费价格指数按篮子的项目和权重加总。",
        anchor: "换个消费权重",
        points: [
          { label: "篮子", text: "先固定比较的消费量，再算购买成本" },
          { label: "比例", text: "篮子成本从 30 到 32，涨幅约 6.67%" },
        ],
        takeaway: "看总体通胀之外，再检查自己主要支出的价格。",
      },
      {
        title: "买米更多的人，会感受到不同的涨价",
        lead: "相同价格变化，对不同支出结构影响不同。",
        anchor: "区分速度水平",
        points: [
          { label: "权重", text: "受涨价项目影响更大的家庭，实际压力更大" },
          { label: "口径", text: "总体指数反映代表性篮子，不复制每个家庭" },
        ],
        takeaway: "用个人支出权重复核生活成本，别把总体均值当个体账单。",
      },
      {
        title: "通胀降了，价格可以仍然继续上涨",
        lead: "价格水平与价格上涨速度是两个量。",
        anchor: "利率怎样传导",
        points: [
          { label: "降速", text: "从 30 到 32，再到 33，涨幅下降而价格更高" },
          { label: "下降", text: "整体价格水平持续下降，才是在说通缩" },
        ],
        takeaway: "听到通胀回落，先判断是在说涨得慢还是价格降。",
      },
    ],
  },
  {
    id: "fn-ch02-rate",
    title: "2.3 利率与传导",
    scene: "fn-ch02-rate",
    steps: [
      {
        title: "借同样 10,000 元，更高利率先改变融资账单",
        lead: "资金价格改变跨期支付和融资可承受性。",
        anchor: "沿合同向下传",
        points: [
          { label: "成本", text: "只计单利息，年利率 6% 对应每月 50 元" },
          { label: "重定价", text: "升到 7% 后，月利息约 58.33 元" },
        ],
        takeaway: "对比贷款时，合并利率、收费、期限和还款方式。",
      },
      {
        title: "同一次调息，不会让所有合同当晚一起改变",
        lead: "利率传导取决于合同、银行条件与预期。",
        anchor: "加入供需冲击",
        points: [
          { label: "合同", text: "固定利率存量合同通常等到续借才重定价" },
          { label: "行为", text: "融资需求和支出调整需要时间，不是机械同步" },
        ],
        takeaway: "检查重定价日期与传导时滞，再评估现金流影响。",
      },
      {
        title: "涨价可能来自需求，也可能来自生产受阻",
        lead: "同一个通胀结果，可能由不同冲击推动。",
        anchor: "看懂金融资产",
        points: [
          { label: "需求", text: "购买意愿超过产能时，价格承压" },
          { label: "供给", text: "能源或运输受阻，也会推高成本" },
          { label: "政策", text: "利率能影响需求，却不能立即修好供给链" },
        ],
        takeaway: "先判断冲击来自哪里，别用一个利率推断所有价格。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="面包涨价、工资涨了、贷款也贵了：三件事怎么连起来？"
        sub="先把统计口径拆开，再沿具体合同追踪影响"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={104}
        title="同一经济现场的三把尺"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={161}
          cells={[
            { text: "生产了多少", w: 214, hue: "sage" },
            { text: "篮子贵了多少", w: 214, hue: "peach" },
            { text: "借钱条件怎样", w: 216, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={260}
        w={320}
        h={72}
        title="供应链卖了三次，产出该算几次？"
        hue="sage"
        onClick={() => select?.("fn-ch02-output")}
      />
      <Card
        x={425}
        y={260}
        w={320}
        h={72}
        title="通胀降了，账单怎么还更贵？"
        hue="peach"
        onClick={() => select?.("fn-ch02-prices")}
      />
      <Card
        x={185}
        y={376}
        w={430}
        h={65}
        title="调息以后，谁的支出先发生变化？"
        hue="blue"
        onClick={() => select?.("fn-ch02-rate")}
      />
      <Caption y={477}>
        一条新闻里的数字，不一定使用同一种时间、单位和边界
      </Caption>
    </>
  );
}

function Production({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "小麦卖 100，面粉卖 180，面包最终卖 300",
            "把中间投入扣掉：100 + 80 + 120 = 300",
            "数量不变、所有价格涨 10%：名义值从 300 到 330",
          ][step]
        }
        sub="假设同一期间、同一经济体内，只有这条链，末端面包卖给最终消费者"
      />
      <ArtifactWindow x={54} y={119} w={196} h={161} title="小麦" hue="sage">
        <Caption x={152} y={180}>
          {step === 2 ? "销售 110" : "销售 100"}
        </Caption>
        <Caption x={152} y={226}>
          {step === 0 ? "投入已在下一环" : "中间投入 0"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={302} y={119} w={196} h={161} title="面粉" hue="yellow">
        <Caption x={400} y={180}>
          {step === 2 ? "销售 198" : "销售 180"}
        </Caption>
        <Caption x={400} y={226}>
          {step === 0
            ? "其中含小麦价值"
            : step === 2
              ? "购小麦 110"
              : "购小麦 100"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={550} y={119} w={196} h={161} title="面包" hue="peach">
        <Caption x={648} y={180}>
          {step === 2 ? "销售 330" : "销售 300"}
        </Caption>
        <Caption x={648} y={226}>
          {step === 0
            ? "其中含面粉价值"
            : step === 2
              ? "购面粉 198"
              : "购面粉 180"}
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [250, 198],
          [302, 198],
        ]}
      />
      <Arrow
        points={[
          [498, 198],
          [550, 198],
        ]}
      />
      {step === 0 ? (
        <>
          <VerdictBadge
            x={166}
            y={327}
            ok={false}
            text="100 + 180 + 300 = 580，重复包含投入"
          />
          <Card
            x={185}
            y={379}
            w={430}
            h={55}
            title="只计最终面包：300"
            hue="sage"
          />
        </>
      ) : step === 1 ? (
        <>
          <SlotTape
            x={78}
            y={337}
            cells={[
              { text: "增加 100", w: 214, hue: "sage" },
              { text: "增加 80", w: 214, hue: "yellow" },
              { text: "增加 120", w: 216, hue: "peach" },
            ]}
          />
          <Caption y={425}>
            销售总额不同，最终产品与增加值的边界却能对上
          </Caption>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={113}
            y={324}
            w={574}
            h={111}
            title="换回基期价格的数量尺度"
            hue="blue"
          >
            <Caption y={382}>名义 330 ÷ 价格倍数 1.10 = 实际 300</Caption>
            <Caption y={415}>产出的面包数没有随货币标价一起增加</Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={477}>
        GDP 按期间计算新增产出；已有房屋或股票的转手不是同额新增生产
      </Caption>
    </>
  );
}

function Prices({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="篮子从 30 到 32，再到 33：更贵，但涨得更慢"
          sub="同一个固定篮子，以相邻期间计算涨幅"
        />
        <SlotTape
          x={78}
          y={129}
          cells={[
            { text: "第 0 期：30", w: 214, hue: "blue" },
            { text: "第 1 期：32", w: 214, hue: "yellow" },
            { text: "第 2 期：33", w: 216, hue: "peach" },
          ]}
        />
        <ArtifactWindow
          x={54}
          y={234}
          w={318}
          h={148}
          title="第一段上涨速度"
          hue="yellow"
        >
          <Caption x={213} y={302}>
            (32 ÷ 30 − 1) × 100%
          </Caption>
          <Caption x={213} y={350}>
            ≈ 6.67%
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={234}
          w={318}
          h={148}
          title="第二段上涨速度"
          hue="sage"
        >
          <Caption x={587} y={302}>
            (33 ÷ 32 − 1) × 100%
          </Caption>
          <Caption x={587} y={350}>
            = 3.125%
          </Caption>
        </ArtifactWindow>
        <VerdictBadge
          x={233}
          y={429}
          ok={false}
          text="涨幅变小，不代表回到 30 元"
        />
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "固定一篮子消费，再比较前后要花多少钱"
            : "价格仍是同一组，只把米的消费量从 2 改成 4"
        }
        sub="假设只消费米和公交；用于看清权重，不对应实际地区的 CPI 篮子"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={111}
        title="单位价格 · 元"
        hue="peach"
      >
        <SlotTape
          x={78}
          y={167}
          cells={[
            { text: "米：5 → 6", w: 322, hue: "yellow" },
            { text: "公交：2 → 2", w: 322, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={275}
        w={692}
        h={145}
        title={
          step === 0
            ? "篮子 A：2 份米 + 10 次公交"
            : "篮子 B：4 份米 + 10 次公交"
        }
        hue="paper"
      >
        <Caption y={321}>
          {step === 0
            ? "旧成本：2 × 5 + 10 × 2 = 30"
            : "旧成本：4 × 5 + 10 × 2 = 40"}
        </Caption>
        <Caption y={361}>
          {step === 0
            ? "新成本：2 × 6 + 10 × 2 = 32"
            : "新成本：4 × 6 + 10 × 2 = 44"}
        </Caption>
        <Caption y={401}>
          {step === 0
            ? "成本涨幅 ≈ 6.67%，米的涨幅则为 20%"
            : "成本涨幅 = 10%，因为米在支出中的权重更大"}
        </Caption>
      </DiagramZone>
      <Caption y={477}>
        指数方法还会处理质量与篮子更新，不能简单等同每个家庭的生活账单
      </Caption>
    </>
  );
}

function Rates({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="同一张涨价标签，可能连着两条不同的来路"
          sub="供需与预期常常一起变化；这里把两条因果路径拆开观察"
        />
        <ArtifactWindow
          x={54}
          y={121}
          w={318}
          h={192}
          title="购买需求增强"
          hue="yellow"
        >
          <Caption x={213} y={184}>
            更多支出追逐有限产能
          </Caption>
          <Caption x={213} y={230}>
            订单增加 → 排队或提价
          </Caption>
          <Caption x={213} y={277}>
            融资成本可能约束部分需求
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={121}
          w={318}
          h={192}
          title="生产或运输受阻"
          hue="peach"
        >
          <Caption x={587} y={184}>
            能源、材料或物流变贵
          </Caption>
          <Caption x={587} y={230}>
            可供给的数量减少
          </Caption>
          <Caption x={587} y={277}>
            更高利率不能立即修复运输
          </Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [213, 319],
            [213, 351],
            [400, 351],
            [400, 374],
          ]}
        />
        <Arrow
          points={[
            [587, 319],
            [587, 351],
            [400, 351],
          ]}
        />
        <Card
          x={211}
          y={380}
          w={378}
          h={59}
          title="最终价格还受预期与议价条件影响"
          hue="blue"
        />
        <Caption y={477}>
          价格、产出和就业一起看，才能判断变化来自哪条路径
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "只算一笔单利息：10,000 元 × 年利率 ÷ 12"
            : "政策信号先进入资金市场，再沿合同慢慢传导"
        }
        sub={
          step === 0
            ? "假设本金不变、无其他收费；这不是含本金摊还的月供"
            : "银行竞争、融资结构与风险溢价也会影响客户拿到的价格"
        }
      />
      {step === 0 ? (
        <>
          <ArtifactWindow
            x={54}
            y={127}
            w={318}
            h={175}
            title="年利率 6%"
            hue="blue"
          >
            <Caption x={213} y={201}>
              每月利息 = 50.00 元
            </Caption>
            <Caption x={213} y={264}>
              本金仍是 10,000 元
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={127}
            w={318}
            h={175}
            title="重定价到年利率 7%"
            hue="peach"
          >
            <Caption x={587} y={201}>
              每月利息 ≈ 58.33 元
            </Caption>
            <Caption x={587} y={264}>
              每月增加约 8.33 元
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={151}
            y={358}
            w={498}
            h={78}
            title="若还款中还含本金，要另列摊还表"
            hue="yellow"
          >
            <Caption y={412}>利息账单与完整月供不能混用</Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <ArtifactWindow
            x={54}
            y={115}
            w={692}
            h={98}
            title="先改变边际融资与价格预期"
            hue="blue"
          >
            <SlotTape
              x={78}
              y={160}
              cells={[
                { text: "政策利率信号", w: 214, hue: "blue" },
                { text: "市场资金条件", w: 214, hue: "yellow" },
                { text: "新的融资报价", w: 216, hue: "peach" },
              ]}
            />
          </ArtifactWindow>
          <Arrow
            points={[
              [257, 219],
              [257, 271],
            ]}
          />
          <Arrow
            points={[
              [583, 219],
              [583, 271],
            ]}
          />
          <ArtifactWindow
            x={54}
            y={282}
            w={318}
            h={149}
            title="浮动利率 / 新贷款"
            hue="yellow"
          >
            <Caption x={213} y={345}>
              按合同重定价日期调整
            </Caption>
            <Caption x={213} y={395}>
              新的支出决策逐渐变化
            </Caption>
          </ArtifactWindow>
          <ArtifactWindow
            x={428}
            y={282}
            w={318}
            h={149}
            title="现存固定利率合同"
            hue="sage"
          >
            <Caption x={587} y={345}>
              不因政策信号立即改价
            </Caption>
            <Caption x={587} y={395}>
              续借、转贷时再遇新条件
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={477}>
        政策利率不是每笔贷款的报价；调息到支出变化之间存在时滞
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch02-guide": [
    {
      label: "产出物价与利率的口径入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch02-output": [
    {
      label: "供应链中间投入的重复计算",
      render: () => <Production step={0} />,
    },
    {
      label: "增加值与最终产品价格对账",
      render: () => <Production step={1} />,
    },
    {
      label: "同数量涨价的名义与实际产出",
      render: () => <Production step={2} />,
    },
  ],
  "fn-ch02-prices": [
    { label: "固定消费篮子的前后成本", render: () => <Prices step={0} /> },
    { label: "消费权重变化后的个人成本", render: () => <Prices step={1} /> },
    { label: "价格水平与通胀速度分别比较", render: () => <Prices step={2} /> },
  ],
  "fn-ch02-rate": [
    { label: "固定本金下利率与单月利息", render: () => <Rates step={0} /> },
    { label: "存量合同与融资需求的传导时滞", render: () => <Rates step={1} /> },
    { label: "需求冲击与供给冲击的两条路径", render: () => <Rates step={2} /> },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch02",
  title: "02 · 产出、物价与利率",
  part: "理解金钱",
  swatch: "#c5ad62",
  lessons,
};
