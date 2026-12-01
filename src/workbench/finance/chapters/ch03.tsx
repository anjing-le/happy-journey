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
    id: "fn-ch03-guide",
    title: "本章导读",
    scene: "fn-ch03-guide",
    isOverview: true,
    steps: [
      {
        title: "买到的到底是一笔债、一份剩余权益，还是一篮子资产？",
        lead: "先识别现金流和索取顺序，再谈价格贵不贵。",
        anchor: "追踪债券现金",
        points: [
          { label: "债券", text: "合同现金流受利率与信用条件影响" },
          { label: "股票", text: "经营结果扣除优先义务后，才轮到股东" },
          { label: "基金", text: "组合份额不改变底层资产的风险来源" },
        ],
        takeaway: "把产品名称翻译成现金从哪里来、何时到账、谁先拿。",
      },
    ],
  },
  {
    id: "fn-ch03-bond",
    title: "3.1 债券与利率风险",
    scene: "fn-ch03-bond",
    steps: [
      {
        title: "票面 1,000 元，不代表市场永远出价 1,000",
        lead: "债券价格是未来现金流的折现结果。",
        anchor: "抬高贴现利率",
        points: [
          { label: "合同", text: "两年、年付息 50，到期另还本金 1,000" },
          { label: "估值", text: "以同风险 5% 折现，这组现金流现值为 1,000" },
        ],
        takeaway: "分清票面本金、票息、市场价格与到期收益率。",
      },
      {
        title: "新要求变成 10%，旧债的固定现金流没跟着涨",
        lead: "同一组固定现金流，贴现率越高现值越低。",
        anchor: "加入违约分支",
        points: [
          { label: "重定价", text: "两年现金流按 10% 折现，约值 913.22" },
          { label: "期限", text: "其他条件相同，更远现金流通常更敏感" },
        ],
        takeaway: "买固定利率债前，核对持有期限和利率变动下的价格敏感度。",
      },
      {
        title: "到期兑付依赖偿付能力，不是无条件返本",
        lead: "信用损失会改变真正收到的现金流。",
        anchor: "改看股东权益",
        points: [
          { label: "违约", text: "发行人可能延迟或减少偿付" },
          { label: "次序", text: "担保、优先级与处置回收影响最终金额" },
        ],
        takeaway: "不要把持有到期当作消除信用风险的方法。",
      },
    ],
  },
  {
    id: "fn-ch03-equity",
    title: "3.2 股票与剩余权益",
    scene: "fn-ch03-equity",
    steps: [
      {
        title: "同一家公司，债权人与股东拿钱的次序不同",
        lead: "股东承担经营结果的剩余变化。",
        anchor: "让资产值下跌",
        points: [
          { label: "次序", text: "先满足债务等优先义务，剩余才属于股东" },
          { label: "上限", text: "普通有限责任持股的损失通常以投入为限" },
        ],
        takeaway: "读公司资产负债与现金流，别只看股价变化。",
      },
      {
        title: "资产从 120 跌到 70，股东的 40 可以先归零",
        lead: "负债固定时，股东权益对资产变化更敏感。",
        anchor: "检查价格倍数",
        points: [
          { label: "杠杆", text: "资产下跌会先侵蚀股东的剩余份额" },
          { label: "破产", text: "资产不足覆盖债务，债权人也可能受损" },
        ],
        takeaway: "比较公司时，连同债务、偿付期限与资产质量一起看。",
      },
      {
        title: "同样每股赚 2 元，20 倍与 30 倍对应不同预期",
        lead: "估值倍数压缩了增长、风险与资本回报假设。",
        anchor: "拆开基金份额",
        points: [
          { label: "倍数", text: "市盈率等于股价除以每股盈利" },
          { label: "陷阱", text: "一次性收益或周期高点会让倍数看起来很低" },
          { label: "现金", text: "账面利润还要经过回款、再投资与分配" },
        ],
        takeaway: "低市盈率只是一个比值，先追问盈利能持续多久。",
      },
    ],
  },
  {
    id: "fn-ch03-fund",
    title: "3.3 基金与份额净值",
    scene: "fn-ch03-fund",
    steps: [
      {
        title: "基金份额把一篮子资产拆成可计量的小份",
        lead: "单位净值是净资产除以总份额。",
        anchor: "观察份额申购",
        points: [
          { label: "净资产", text: "总资产先减去费用等负债" },
          { label: "单位", text: "净资产 99,000，9,900 份，每份净值为 10" },
        ],
        takeaway: "比较基金不能只看净值高低，要看资产、份额与收益口径。",
      },
      {
        title: "新资金按净值进入，老份额不会凭空变富",
        lead: "现金和新份额同时增加，单位价值可保持不变。",
        anchor: "区分市价净值",
        points: [
          { label: "申购", text: "忽略收费时，1,000 元以净值 10 换来 100 份" },
          { label: "对账", text: "净资产增到 100,000，总份额增到 10,000" },
        ],
        takeaway: "份额数量与净值一起核对，别把申购流入误当投资收益。",
      },
      {
        title: "ETF 交易价可以暂时偏离其份额净值",
        lead: "二级市场报价与组合净值是两条价格线。",
        anchor: "进入银行信用",
        points: [
          { label: "溢折价", text: "交易价 10.20、净值 10，对应 2% 溢价" },
          { label: "成本", text: "费用降低净收益；与基准的偏离可正可负" },
          { label: "底层", text: "基金包装不消除市场波动或集中持仓风险" },
        ],
        takeaway: "核对底层持仓、总费用、流动性与溢折价，再比较基金。",
      },
    ],
  },
];

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="三个产品都叫投资，背后的钱却从不同地方来"
        sub="债务承诺、经营剩余与组合份额，先分开再比较"
      />
      <ArtifactWindow
        x={54}
        y={109}
        w={692}
        h={99}
        title="同一笔资金的三种法律与现金流关系"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={156}
          cells={[
            { text: "借出：合同偿付", w: 214, hue: "blue" },
            { text: "拥有：经营剩余", w: 214, hue: "peach" },
            { text: "集合：组合份额", w: 216, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={55}
        y={252}
        w={320}
        h={74}
        title="票息没变，债券怎么会跌价？"
        hue="blue"
        onClick={() => select?.("fn-ch03-bond")}
      />
      <Card
        x={425}
        y={252}
        w={320}
        h={74}
        title="企业小幅亏损，权益怎么跌得更多？"
        hue="peach"
        onClick={() => select?.("fn-ch03-equity")}
      />
      <Card
        x={185}
        y={370}
        w={430}
        h={69}
        title="基金新增资金，老持有人就赚了吗？"
        hue="sage"
        onClick={() => select?.("fn-ch03-fund")}
      />
      <Caption y={477}>
        收益来自底层现金流或价格变化，名称本身不提供保护
      </Caption>
    </>
  );
}

function Bond({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "两年固定利率债：一年收 50，两年收 1,050",
            "贴现率从 5% 到 10%，现金流承诺保持原样",
            "发行人付不出钱，原来的时间线就出现缺口",
          ][step]
        }
        sub="假设年末付息；价格计算忽略税费与应计利息，贴现率与信用条件保持可比"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={110}
        title="合同现金流 · 元"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={165}
          cells={[
            { text: "今天：买入", w: 214 },
            { text: "一年后：50", w: 214, hue: "yellow" },
            { text: "两年后：1,050", w: 216, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      {step < 2 ? (
        <>
          <Arrow
            points={[
              [400, 234],
              [400, 283],
            ]}
            label="逐期折现相加"
          />
          <ArtifactWindow
            x={93}
            y={295}
            w={614}
            h={136}
            title={step === 0 ? "收益率 5% 时" : "收益率 10% 时"}
            hue={step === 0 ? "sage" : "peach"}
          >
            <Caption y={355}>
              {step === 0
                ? "50 ÷ 1.05 + 1,050 ÷ 1.05² = 1,000"
                : "50 ÷ 1.10 + 1,050 ÷ 1.10² ≈ 913.22"}
            </Caption>
            <Caption y={404}>
              {step === 0
                ? "市场要求的回报与票息率相同，价格等于票面"
                : "同样票息与面值，市场用更低价格买入以满足更高回报要求"}
            </Caption>
          </ArtifactWindow>
        </>
      ) : (
        <>
          <DiagramZone
            x={54}
            y={283}
            w={318}
            h={146}
            title="合同写着什么"
            hue="blue"
          >
            <Caption x={213} y={341}>
              票息与还本日期不变
            </Caption>
            <Caption x={213} y={390}>
              债权仍存在
            </Caption>
          </DiagramZone>
          <DiagramZone
            x={428}
            y={283}
            w={318}
            h={146}
            title="实际可能收到什么"
            hue="peach"
          >
            <Caption x={587} y={341}>
              延迟、重组或部分回收
            </Caption>
            <Caption x={587} y={390}>
              回收金额受优先级与资产影响
            </Caption>
          </DiagramZone>
        </>
      )}
      <Caption y={477}>
        {step === 2
          ? "利率风险与信用风险不同：前者重定价，后者改变可兑现现金流"
          : "固定利率债的市场价格与同风险市场收益率，通常反向变化"}
      </Caption>
    </>
  );
}

function Equity({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="每股盈利 2 元，股价 40 与 60 对应不同的价格倍数"
          sub="同样的当期盈利，市场可能给出不同的增长、风险与持续性预期"
        />
        <ArtifactWindow
          x={54}
          y={118}
          w={318}
          h={146}
          title="公司 A"
          hue="blue"
        >
          <Caption x={213} y={181}>
            40 ÷ 2 = 20 倍
          </Caption>
          <Caption x={213} y={229}>
            盈利能否稳定产生现金？
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={428}
          y={118}
          w={318}
          h={146}
          title="公司 B"
          hue="yellow"
        >
          <Caption x={587} y={181}>
            60 ÷ 2 = 30 倍
          </Caption>
          <Caption x={587} y={229}>
            更高增长是否足够支持价格？
          </Caption>
        </ArtifactWindow>
        <ArtifactWindow
          x={54}
          y={321}
          w={692}
          h={111}
          title="盈利还要经过三道现金检查"
          hue="sage"
        >
          <SlotTape
            x={78}
            y={371}
            cells={[
              { text: "销售能否收款", w: 214 },
              { text: "维持经营的再投资", w: 214, hue: "yellow" },
              { text: "能否分配给股东", w: 216, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={477}>
          分母若处于周期高点或含一次性收益，低倍数也可能很贵
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title={
          step === 0
            ? "资产 120，债务 80，股东剩余权益为 40"
            : "资产跌到 70，债权人的 80 也无法全部覆盖"
        }
        sub="用同一张简化清算切片观察顺序；真实破产还需按法律、担保和费用细分"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={692}
        h={111}
        title="可分配资产的金额 · 同一单位"
        hue="yellow"
      >
        <BudgetBar
          x={78}
          y={174}
          w={644}
          segments={
            step === 0
              ? [
                  { label: "优先满足债务 80", ratio: 66.6667, hue: "blue" },
                  { label: "股东剩余 40", ratio: 33.3333, hue: "sage" },
                ]
              : [{ label: "可回收资产仅 70", ratio: 100, hue: "peach" }]
          }
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [257, 235],
          [257, 284],
        ]}
      />
      <Arrow
        points={[
          [583, 235],
          [583, 284],
        ]}
      />
      <ArtifactWindow x={54} y={296} w={318} h={135} title="债权" hue="blue">
        <Caption x={213} y={358}>
          {step === 0 ? "按约定获得 80" : "待偿 80，资产只有 70"}
        </Caption>
        <Caption x={213} y={405}>
          {step === 0 ? "不自动分享全部增长" : "还存在 10 的缺口"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={296}
        w={318}
        h={135}
        title="普通股剩余"
        hue={step === 0 ? "sage" : "peach"}
      >
        <Caption x={587} y={358}>
          {step === 0 ? "120 − 80 = 40" : "max(70 − 80, 0) = 0"}
        </Caption>
        <Caption x={587} y={405}>
          {step === 0 ? "承担经营剩余的起伏" : "股东权益先被损失吃掉"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        公司资产价值、会计净资产与股票市值，不是同一口径
      </Caption>
    </>
  );
}

function Fund({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "资产 100,000 减负债 1,000，分给 9,900 份",
            "申购 1,000 元，同时新增现金与 100 份",
            "组合每份值 10，交易市场有人报价 10.20",
          ][step]
        }
        sub={
          step === 1
            ? "假设按净值成交且忽略申购费用，其他资产价格不变"
            : "基金净值来自资产负债对账；ETF 交易报价另由市场买卖形成"
        }
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={115}
        title="组合账本 · 元与份"
        hue="sage"
      >
        <SlotTape
          x={78}
          y={167}
          cells={[
            {
              text: step === 1 ? "资产 101,000" : "资产 100,000",
              w: 214,
              hue: "blue",
            },
            { text: "负债 1,000", w: 214, hue: "peach" },
            {
              text: step === 1 ? "总份额 10,000" : "总份额 9,900",
              w: 216,
              hue: "yellow",
            },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 238],
          [400, 281],
        ]}
        label="净资产 ÷ 份额"
      />
      <ArtifactWindow
        x={54}
        y={294}
        w={318}
        h={137}
        title="每份净值 NAV"
        hue="sage"
      >
        <Caption x={213} y={354}>
          {step === 1 ? "100,000 ÷ 10,000" : "99,000 ÷ 9,900"}
        </Caption>
        <Caption x={213} y={402}>
          = 10 元
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={428}
        y={294}
        w={318}
        h={137}
        title={
          step === 0
            ? "份额代表什么"
            : step === 1
              ? "申购者得到什么"
              : "二级市场报价"
        }
        hue={step === 2 ? "peach" : "yellow"}
      >
        <Caption x={587} y={354}>
          {step === 0
            ? "组合净资产的一部分"
            : step === 1
              ? "1,000 ÷ 10 = 100 份"
              : "交易价 10.20 元"}
        </Caption>
        <Caption x={587} y={402}>
          {step === 0
            ? "不是承诺固定利息"
            : step === 1
              ? "老份额的净值仍为 10"
              : "溢价 = 10.20 ÷ 10 − 1 = 2%"}
        </Caption>
      </ArtifactWindow>
      <Caption y={477}>
        {step === 2
          ? "基金费用、集中度与底层波动要另查；价格贴近净值也不等于低风险"
          : "新资金进入与投资收益，是两种不同的净资产变化来源"}
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "fn-ch03-guide": [
    {
      label: "债务权益与组合份额入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "fn-ch03-bond": [
    { label: "两年债券的合同现金流与现值", render: () => <Bond step={0} /> },
    { label: "同现金流在更高收益率下重定价", render: () => <Bond step={1} /> },
    { label: "信用事件改变实际可回收金额", render: () => <Bond step={2} /> },
  ],
  "fn-ch03-equity": [
    { label: "债权之后股东享有剩余权益", render: () => <Equity step={0} /> },
    {
      label: "资产下跌先侵蚀权益再影响债权",
      render: () => <Equity step={1} />,
    },
    { label: "价格盈利倍数与现金质量检查", render: () => <Equity step={2} /> },
  ],
  "fn-ch03-fund": [
    { label: "基金净资产与单位净值计算", render: () => <Fund step={0} /> },
    { label: "现金与份额同步增加的申购账本", render: () => <Fund step={1} /> },
    { label: "ETF市场报价偏离份额净值", render: () => <Fund step={2} /> },
  ],
};
export const chapter: Chapter = {
  id: "fn-ch03",
  title: "03 · 金融资产与价格",
  part: "理解金融系统",
  swatch: "#a4bd94",
  lessons,
};
