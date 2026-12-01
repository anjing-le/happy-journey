import type { ComputerChapterModule } from "../registry";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  MetricStrip,
  IsoPrism,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch01.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="十条数据很快，一万条为什么突然排队？"
        sub="先数工作量，再谈机器、内存和响应时间"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={92}
        title="同一段两层循环"
        hue="peach"
      >
        <SlotTape
          x={78}
          y={150}
          cellH={32}
          cells={[
            { text: "n = 10", w: 210, hue: "sage" },
            { text: "n = 100", w: 210, hue: "yellow" },
            { text: "n = 10,000", w: 224, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={238}
        w={325}
        h={75}
        title="多一位用户，要多做几份工作？"
        sub="1.1 线性、排序与平方的增长"
        hue="sage"
        onClick={() => select?.("cs-ch01-1")}
      />
      <Card
        x={421}
        y={238}
        w={325}
        h={75}
        title="机器快十倍，能多接十倍数据吗？"
        sub="1.2 操作预算与积压"
        hue="peach"
        onClick={() => select?.("cs-ch01-2")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="反复找同一批数据，能先付一次钱吗？"
        sub="1.3 索引的空间与维护账单"
        hue="blue"
        onClick={() => select?.("cs-ch01-3")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="一次追加很慢，为什么仍叫均摊常数？"
        sub="1.4 扩容尖峰与总成本"
        hue="yellow"
        onClick={() => select?.("cs-ch01-4")}
      />
      <Caption y={476}>
        增长率决定远处的墙，常数和真实访问方式决定眼前的时间
      </Caption>
    </>
  );
}

function Growth({ step }: { step: number }) {
  const large = step > 0;
  const n = large ? 100 : 10;
  const values = large ? ["100", "≈664", "10,000"] : ["10", "≈33", "100"];
  // A logarithmic height scale keeps all three positive workloads legible.
  const heights = large ? [2, 2.82, 4] : [1, 1.52, 2];
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          { label: "输入条数", value: `n = ${n}` },
          {
            label: "放大倍数",
            value: large ? "×10" : "基线",
            tone: large ? "yellow" : "neutral",
          },
          {
            label: "平方工作量",
            value: large ? "×100" : "100 次",
            tone: large ? "peach" : "neutral",
          },
        ]}
      />
      <Caption y={105}>相同单次操作成本，先比较 n、n log₂ n、n²</Caption>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <IsoPrism
            x={0}
            y={0}
            dx={2.6}
            dy={2.6}
            dz={heights[i]}
            unit={38}
            originX={150 + i * 245}
            originY={285}
            tone={i === 0 ? "sage" : i === 1 ? "yellow" : "peach"}
          />
          <Caption x={150 + i * 245} y={126}>
            {["n", "n log₂ n", "n²"][i]}
          </Caption>
          <Card
            x={75 + i * 245}
            y={393}
            w={150}
            h={40}
            title={`${values[i]} 次`}
            hue={i === 0 ? "sage" : i === 1 ? "yellow" : "peach"}
          />
        </g>
      ))}
      <StageLegend
        x={48}
        y={473}
        items={[
          { label: "立柱高度按 log₁₀(次数)，数值看底牌", color: "#f3d478" },
        ]}
      />
    </>
  );
}

function SortThenSearch() {
  return (
    <>
      <Heading
        title="把重复全扫，改成一次排序、多次二分"
        sub="100 条固定数据反复查询 100 次，预处理才有机会被复用"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={130}
        title="预先排好顺序 · O(n log n) 工作量"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={162}
          cells={[
            { text: "2", w: 107 },
            { text: "5", w: 107 },
            { text: "8", w: 107 },
            { text: "…", w: 107 },
            { text: "96", w: 107 },
            { text: "99", w: 107 },
          ]}
        />
        <Caption y={225}>建立的顺序，在后续查询之间保持有效</Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 246],
          [400, 283],
        ]}
        label="复用排序结果"
      />
      <ArtifactWindow
        x={54}
        y={288}
        w={692}
        h={125}
        title="每次查询 · 候选区间折半"
        hue="sage"
      >
        <SlotTape
          x={78}
          y={338}
          cells={[
            { text: "最多 7 次比较 / 查询", w: 322, hue: "sage" },
            { text: "100 次最多 700 次比较", w: 322, hue: "blue" },
          ]}
        />
        <Caption y={396}>
          对比：每次线性查找最多 100 次，100 次合计最多 10,000 次
        </Caption>
      </ArtifactWindow>
      <Caption y={466}>
        只查一次不一定值得排序；数据变动后，还要支付维护顺序的成本
      </Caption>
    </>
  );
}

function Budget({ step }: { step: number }) {
  const point = (x: number, y: number): [number, number, number] => [
    (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
    (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
    0,
  ];
  const fast = step > 0;
  const overloaded = step === 2;
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          {
            label: "每秒操作预算",
            value: fast ? "100,000" : "10,000",
            tone: "accent",
          },
          {
            label: "平方规模上限",
            value: fast ? "316 条" : "100 条",
            tone: "yellow",
          },
          {
            label: "每秒到达",
            value: overloaded ? "12 个" : fast ? "8 个" : "0.8 个",
            tone: overloaded ? "peach" : "neutral",
          },
        ]}
      />
      <Caption y={104}>每个请求固定做 10,000 次操作；先忽略其他等待</Caption>
      <IsoCubeBlock
        x={0}
        y={0}
        originX={165}
        originY={238}
        unit={29}
        title="请求队列"
        glyph="queue"
        tone={overloaded ? "peach" : "yellow"}
        spec={overloaded ? "每秒净增 2 个" : "低于处理能力"}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={610}
        originY={238}
        unit={29}
        title="执行器"
        glyph="cpu"
        tone="accent"
        spec={fast ? "每秒完成 10 个" : "每秒完成 1 个"}
        loadPct={overloaded ? 100 : 80}
      />
      <IsoFlow
        originY={280}
        unit={25}
        points={[point(225, 264), point(551, 264)]}
        arrow
        active
        paused
      />
      <ArtifactWindow
        x={55}
        y={355}
        w={690}
        h={85}
        title="预算提升与可承受规模，不是一回事"
        hue="paper"
      >
        <SlotTape
          x={77}
          y={397}
          cellH={30}
          cells={[
            {
              text: overloaded
                ? "12 − 10 = 2 个/秒积压"
                : fast
                  ? "线性：n ≤ 100,000"
                  : "线性：n ≤ 10,000",
              w: 320,
              hue: overloaded ? "peach" : "sage",
            },
            {
              text: overloaded
                ? "等得更久，还要限队列"
                : fast
                  ? "平方：n ≤ ⌊√100,000⌋ = 316"
                  : "平方：n ≤ √10,000 = 100",
              w: 326,
              hue: "yellow",
            },
          ]}
        />
      </ArtifactWindow>
      <Caption y={476}>
        增加算力改变预算，不改变 n² 的增长；队列要有上限
      </Caption>
    </>
  );
}

function IndexTradeoff({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="100 次查询，是否值得先建一次表？"
        sub="n = 10,000；比较查询、建表、写入与占用空间的完整账单"
      />
      <ArtifactWindow
        x={54}
        y={109}
        w={692}
        h={115}
        title="主数据 · 10,000 条记录"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={163}
          cells={[
            { text: "键 17", w: 129 },
            {
              text: step === 2 ? "键 43" : "键 42",
              w: 129,
              hue: step === 2 ? "yellow" : "blue",
            },
            { text: "键 63", w: 129 },
            { text: "…", w: 129 },
            { text: "键 9,999", w: 128 },
          ]}
        />
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <Arrow
            points={[
              [96, 252],
              [704, 252],
            ]}
            label="每次最多扫描 10,000 项"
          />
          <BudgetBar
            x={80}
            y={311}
            w={640}
            title="100 次扫描的最坏比较次数"
            capLabel="1,000,000 次"
            segments={[{ label: "100 × 10,000", ratio: 100, hue: "peach" }]}
          />
          <Caption y={410}>重复支付定位成本，不保存额外查询结构</Caption>
        </>
      ) : (
        <>
          <Arrow
            points={[
              [400, 228],
              [400, 265],
            ]}
          />
          <ArtifactWindow
            x={100}
            y={271}
            w={600}
            h={124}
            title="额外索引 · O(n) 空间"
            hue="sage"
          >
            <SlotTape
              x={124}
              y={323}
              cells={[
                {
                  text: step === 2 ? "删除旧键 42" : "键 42",
                  w: 180,
                  hue: step === 2 ? "peach" : "blue",
                },
                {
                  text: step === 2 ? "插入新键 43" : "散列到桶",
                  w: 180,
                  hue: "yellow",
                },
                { text: "定位对应记录", w: 192, hue: "sage" },
              ]}
            />
            <Caption y={380}>
              {step === 2
                ? "修改主数据时，索引跟着变；两个结构都要付维护费"
                : "建表 O(n)；分布与负载合理时，每次查询期望 O(1)"}
            </Caption>
          </ArtifactWindow>
          <VerdictBadge
            x={171}
            y={429}
            ok={step === 1}
            text={
              step === 2
                ? "只改数据不改索引，会返回过期答案"
                : "100 次查找复用同一份预处理结果"
            }
          />
        </>
      )}
    </>
  );
}

function Amortized({ step }: { step: number }) {
  const values =
    step === 0
      ? ["11", "21", "32", "40"]
      : ["11", "21", "32", "40", "55", "空", "空", "空"];
  return (
    <>
      <Heading
        title="第 5 次 append，为什么突然要做 5 份工作？"
        sub="动态数组容量翻倍：偶尔的搬家，和一整段追加的总账"
      />
      <ArtifactWindow
        x={55}
        y={109}
        w={690}
        h={step === 0 ? 128 : 260}
        title="容量 4 → 容量 8"
        hue="blue"
      >
        <SlotTape
          x={80}
          y={163}
          cells={["11", "21", "32", "40"].map((text) => ({
            text,
            w: 80,
            hue: "blue" as const,
          }))}
        />
        <Caption x={560} y={189}>
          旧区：4 个元素
        </Caption>
        {step > 0 && (
          <>
            <Arrow
              points={[
                [240, 210],
                [240, 265],
              ]}
              label="复制 4 项"
            />
            <SlotTape
              x={80}
              y={275}
              cells={values.map((text, i) => ({
                text,
                w: 80,
                hue: i === 4 ? "yellow" : i < 4 ? "sage" : "paper",
              }))}
            />
            <Caption y={348}>再写新值 55：这一次追加做了 4 + 1 次写入</Caption>
          </>
        )}
      </ArtifactWindow>
      {step === 0 && (
        <>
          <Card
            x={170}
            y={300}
            w={460}
            h={69}
            title="容量已满，无法原地多出第 5 格"
            sub="申请新空间，搬旧元素，再写新值"
            hue="yellow"
          />
          <Arrow
            points={[
              [400, 242],
              [400, 296],
            ]}
          />
        </>
      )}
      {step === 2 ? (
        <>
          <SlotTape
            x={80}
            y={402}
            cellH={35}
            cells={[
              { text: "4 + 8 + 16 + … < 2n", w: 320, hue: "sage" },
              { text: "n 次写入 + O(n) 次复制", w: 320, hue: "blue" },
            ]}
          />
          <Caption y={476}>
            均摊 O(1) 不保证每次延迟；reserve 把已知搬迁提前
          </Caption>
        </>
      ) : (
        <Caption y={440}>
          平均账单看一段操作；尾延迟还得单独看这一次搬迁
        </Caption>
      )}
    </>
  );
}

const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch01-guide": [
    {
      label: "复杂度与规模墙的四个可点击追问",
      render: (_p, select) => <Guide select={select} />,
    },
  ],
  "cs-ch01-1": [
    {
      canvas: "iso",
      label: "十条数据的三类工作量立柱",
      render: () => <Growth step={0} />,
    },
    {
      canvas: "iso",
      label: "规模扩大十倍后平方工作量百倍",
      render: () => <Growth step={1} />,
    },
    {
      label: "改变重复扫描组织方式",
      render: () => <SortThenSearch />,
    },
  ],
  "cs-ch01-2": [
    {
      canvas: "iso",
      label: "固定操作预算下的处理能力",
      render: () => <Budget step={0} />,
    },
    {
      canvas: "iso",
      label: "机器提速与平方规模上限",
      render: () => <Budget step={1} />,
    },
    {
      canvas: "iso",
      label: "到达超过处理能力时队列净增",
      render: () => <Budget step={2} />,
    },
  ],
  "cs-ch01-3": [
    { label: "重复查询全扫描账单", render: () => <IndexTradeoff step={0} /> },
    {
      label: "额外索引换期望常数查询",
      render: () => <IndexTradeoff step={1} />,
    },
    {
      label: "更新主数据必须维护索引",
      render: () => <IndexTradeoff step={2} />,
    },
  ],
  "cs-ch01-4": [
    { label: "满容量动态数组等待扩容", render: () => <Amortized step={0} /> },
    { label: "翻倍扩容复制旧元素再写入", render: () => <Amortized step={1} /> },
    { label: "几何搬迁总和与尾延迟区别", render: () => <Amortized step={2} /> },
  ],
};

for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (paused, select) => (
      <g className="golden-cs01">
        <style>{`.golden-cs01 path[marker-end]{filter:none}.golden-cs01 text[font-size="10.5"],.golden-cs01 text[font-size="10.8"],.golden-cs01 text[font-size="11"],.golden-cs01 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(paused, select)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
