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
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch03.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="已经建了索引，为什么还在反复等磁盘？"
        sub="先数搜索路径经过多少页，再看页里怎样分叉与比较"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="同样查找一个键"
        hue="peach"
      >
        <SlotTape
          x={78}
          y={152}
          cellH={31}
          cells={[
            { text: "二叉：一页只决定两条路", w: 322, hue: "yellow" },
            { text: "多叉：一页决定许多条路", w: 322, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={242}
        w={325}
        h={74}
        title="按顺序插入，树为什么越长越像链？"
        sub="3.1 退化与保持平衡"
        hue="peach"
        onClick={() => select?.("cs-ch03-1")}
      />
      <Card
        x={421}
        y={242}
        w={325}
        h={74}
        title="磁盘为什么偏爱矮胖的树？"
        sub="3.2 一页多分叉与缓存上层"
        hue="blue"
        onClick={() => select?.("cs-ch03-2")}
      />
      <Card
        x={54}
        y={362}
        w={325}
        h={74}
        title="扫一个范围，要为每条键重走树吗？"
        sub="3.3 叶页顺序与停止上界"
        hue="sage"
        onClick={() => select?.("cs-ch03-3")}
      />
      <Card
        x={421}
        y={362}
        w={325}
        h={74}
        title="进到一页以后，下一跳怎样算？"
        sub="3.4 分隔键、槽位与子页指针"
        hue="yellow"
        onClick={() => select?.("cs-ch03-4")}
      />
      <Caption y={475}>
        B+ 树擅长块存储上的有序访问；并非所有存储引擎都选它
      </Caption>
    </>
  );
}

function SearchTree({ step }: { step: number }) {
  const balanced = step === 2;
  const positions = balanced
    ? [
        [400, 145],
        [220, 250],
        [580, 250],
        [130, 355],
        [310, 355],
        [490, 355],
      ]
    : [
        [106, 135],
        [202, 184],
        [298, 233],
        [394, 282],
        [490, 331],
        [586, 380],
      ];
  const values = balanced ? [40, 20, 60, 10, 30, 50] : [10, 20, 30, 40, 50, 60];
  return (
    <>
      <Heading
        title={
          balanced
            ? "顺序不变，缩短最大搜索路径"
            : "普通 BST：有序输入把左右分叉挤到一边"
        }
        sub={
          balanced
            ? "平衡维护改变父子关系，但中序结果仍然递增"
            : "左子树小于当前键，右子树大于当前键；没有机制保证两边一样高"
        }
      />
      {positions.map(
        ([x, y], i) =>
          i > 0 && (
            <Arrow
              key={`edge-${i}`}
              points={
                balanced
                  ? [
                      [
                        positions[Math.floor((i - 1) / 2)][0],
                        positions[Math.floor((i - 1) / 2)][1] + 23,
                      ],
                      [x, y - 24],
                    ]
                  : [
                      [positions[i - 1][0] + 27, positions[i - 1][1] + 15],
                      [x - 28, y - 15],
                    ]
              }
            />
          ),
      )}
      {positions.map(([x, y], i) => (
        <Card
          key={i}
          x={x - 29}
          y={y - 23}
          w={58}
          h={46}
          title={String(values[i])}
          hue={
            balanced
              ? [0, 2, 5].includes(i)
                ? "sage"
                : "paper"
              : step === 1
                ? "peach"
                : i === 0
                  ? "yellow"
                  : "paper"
          }
        />
      ))}
      {step === 0 && (
        <ArtifactWindow
          x={420}
          y={105}
          w={294}
          h={98}
          title="按顺序插入 10 … 60"
          hue="yellow"
        >
          <Caption x={567} y={163}>
            每次新键都更大，只能走右边
          </Caption>
          <Caption x={567} y={188}>
            六个节点，最长路径六次访问
          </Caption>
        </ArtifactWindow>
      )}
      {step === 1 && (
        <ArtifactWindow
          x={420}
          y={105}
          w={294}
          h={98}
          title="查找 60 的路线"
          hue="peach"
        >
          <Caption x={567} y={163}>
            10 → 20 → 30 → 40 → 50 → 60
          </Caption>
          <Caption x={567} y={188}>
            最坏 O(n)，树的名字没有救场
          </Caption>
        </ArtifactWindow>
      )}
      <Caption y={446}>
        {balanced
          ? "查 50：40 → 60 → 50，只走三层；写入需要额外平衡维护"
          : "递增或递减输入，是普通搜索树必须面对的退化测试"}
      </Caption>
      {balanced && (
        <Caption y={474}>
          AVL、红黑树的具体平衡规则不同，但都约束高度为 O(log n)
        </Caption>
      )}
    </>
  );
}

function DiskPages({ step }: { step: number }) {
  const point = (x: number, y: number): [number, number, number] => [
    (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
    (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
    0,
  ];
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          { label: "索引层数", value: "3 层" },
          { label: "逻辑触页", value: "3 页", tone: "accent" },
          {
            label: "本次物理读",
            value: step === 2 ? "2 页" : "3 页",
            tone: step === 2 ? "sage" : "yellow",
          },
        ]}
      />
      <Caption y={104}>每个立体块是一张页；页内比较不等于再次读盘</Caption>
      <IsoFlow
        originY={280}
        unit={25}
        active
        arrow
        paused
        points={[point(207, 236), point(363, 182)]}
      />
      <IsoFlow
        originY={280}
        unit={25}
        active
        arrow
        paused
        points={[point(457, 183), point(603, 253)]}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={160}
        originY={225}
        unit={25}
        dx={2}
        dy={2}
        title="根页 P0"
        glyph={step === 2 ? "cache" : "db"}
        spec={step === 2 ? "命中缓存，不读盘" : "读取第 1 页"}
        tone={step === 2 ? "sage" : "accent"}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={410}
        originY={165}
        unit={25}
        dx={2}
        dy={2}
        title="中间页 P3"
        glyph="db"
        spec="读取第 2 层"
        tone="yellow"
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={650}
        originY={240}
        unit={25}
        dx={2}
        dy={2}
        title="叶页 P32"
        glyph="db"
        spec="定位键 640"
        tone="sage"
      />
      <ArtifactWindow
        x={54}
        y={355}
        w={692}
        h={87}
        title={step === 0 ? "为什么提高扇出" : "一张 16 KiB 页的预算"}
        hue="paper"
      >
        <SlotTape
          x={78}
          y={397}
          cellH={31}
          cells={
            step === 0
              ? [
                  {
                    text: "二分叉：20 层才能覆盖约百万节点",
                    w: 322,
                    hue: "peach",
                  },
                  { text: "多分叉：一页包含许多指针", w: 322, hue: "sage" },
                ]
              : [
                  {
                    text: "页头、槽位、键与指针都占字节",
                    w: 322,
                    hue: "yellow",
                  },
                  {
                    text: "100 叉 × 100 叉 × 100 条 ≈ 百万",
                    w: 322,
                    hue: "sage",
                  },
                ]
          }
        />
      </ArtifactWindow>
      <StageLegend
        x={48}
        y={473}
        items={[{ label: "沿分隔键选定的查找路径", color: "#f3d478" }]}
      />
      <Caption x={600} y={477}>
        {step === 2 ? "树高与读盘次数分开统计" : "扇出还受键宽与填充率限制"}
      </Caption>
    </>
  );
}

function LeafScan({ step }: { step: number }) {
  const blocks = [
    { x: 57, values: [12, 18, 20] },
    { x: 302, values: [25, 30, 40] },
    { x: 547, values: [48, 55, 60] },
  ];
  return (
    <>
      <Heading
        title="BETWEEN 18 AND 55：先定位一次，再沿叶链前进"
        sub="叶子按键顺序连接；内部页只用于路由，完整记录或记录引用留在叶层"
      />
      <Card
        x={245}
        y={108}
        w={310}
        h={62}
        title="根页：分隔键 20 | 40"
        sub="18 所在区间从左侧叶页开始"
        hue="blue"
      />
      <Arrow
        points={[
          [400, 174],
          [400, 205],
          [160, 205],
          [160, 259],
        ]}
      />
      {blocks.map((b, i) => (
        <ArtifactWindow
          key={i}
          x={b.x}
          y={263}
          w={198}
          h={112}
          title={`叶页 P${10 + i}`}
          hue={i <= step ? "sage" : "paper"}
          dimmed={i > step}
        >
          <SlotTape
            x={b.x + 12}
            y={314}
            cells={b.values.map((v) => ({
              text: String(v),
              w: 57,
              hue: i <= step && v >= 18 && v <= 55 ? "sage" : "paper",
            }))}
          />
        </ArtifactWindow>
      ))}
      <Arrow
        points={[
          [259, 319],
          [298, 319],
        ]}
      />
      <Arrow
        points={[
          [504, 319],
          [543, 319],
        ]}
      />
      <ArtifactWindow
        x={90}
        y={412}
        w={620}
        h={61}
        title="已确认的范围结果"
        hue="yellow"
      >
        <Caption y={457}>
          {step === 0
            ? "18、20：跳过起点之前的 12"
            : step === 1
              ? "18、20、25、30、40：直接跟随 next_leaf"
              : "18、20、25、30、40、48、55；读到 60 就停"}
        </Caption>
      </ArtifactWindow>
    </>
  );
}

function PageAnatomy({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="一页只读取一次，页内可以反复比较"
        sub="查键 640；分隔键规定孩子的区间，等号归属必须始终一致"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={255}
        title="内部索引页 P0 · 已在内存"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={159}
          cellH={34}
          cells={[
            { text: "page_id = 0", w: 210, hue: "blue" },
            { text: "key_count = 3", w: 210, hue: "yellow" },
            { text: "kind = internal", w: 224, hue: "sage" },
          ]}
        />
        <Caption y={227}>
          采用分隔规则：[−∞, 100)　[100, 500)　[500, 900)　[900, +∞)
        </Caption>
        <SlotTape
          x={78}
          y={259}
          cells={["P1", "P2", "P3", "P4"].map((text, i) => ({
            text,
            sub: ["< 100", "100 … 499", "500 … 899", "≥ 900"][i],
            w: 160,
            hue: step > 0 && i === 2 ? "yellow" : "paper",
          }))}
        />
        <Caption y={344}>
          {step === 0
            ? "分隔键 100、500、900，将孩子划成四个区间"
            : "500 ≤ 640 < 900，所以选择指向 P3 的页指针"}
        </Caption>
      </ArtifactWindow>
      {step === 2 ? (
        <>
          <Arrow
            points={[
              [478, 371],
              [478, 405],
            ]}
          />
          <Card
            x={280}
            y={409}
            w={400}
            h={46}
            title="P3 不在缓存 → 读取一张新页"
            hue="sage"
          />
        </>
      ) : (
        <Caption y={432}>
          在已取回的这一页里比较键，不会为每个键单独做 I/O
        </Caption>
      )}
      <Caption y={474}>
        叶页保存记录或记录引用及 next_leaf；内部页不把 next_leaf 当孩子指针
      </Caption>
    </>
  );
}

const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch03-guide": [
    {
      label: "搜索树与磁盘页的四个问题",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch03-1": [
    {
      label: "递增插入的二叉搜索树退化",
      render: () => <SearchTree step={0} />,
    },
    {
      label: "退化搜索树寻找最大键的路径",
      render: () => <SearchTree step={1} />,
    },
    {
      label: "平衡搜索树缩短路径并保持排序",
      render: () => <SearchTree step={2} />,
    },
  ],
  "cs-ch03-2": [
    {
      canvas: "iso",
      label: "索引高度与随机页读",
      render: () => <DiskPages step={0} />,
    },
    {
      canvas: "iso",
      label: "高扇出索引页覆盖大键空间",
      render: () => <DiskPages step={1} />,
    },
    {
      canvas: "iso",
      label: "缓存根页减少物理读盘",
      render: () => <DiskPages step={2} />,
    },
  ],
  "cs-ch03-3": [
    { label: "范围查找定位第一个叶页", render: () => <LeafScan step={0} /> },
    { label: "跟随叶子指针继续扫描", render: () => <LeafScan step={1} /> },
    { label: "范围上界停止无关扫描", render: () => <LeafScan step={2} /> },
  ],
  "cs-ch03-4": [
    {
      label: "索引内部页头与四个孩子区间",
      render: () => <PageAnatomy step={0} />,
    },
    { label: "页内比较选择子页指针", render: () => <PageAnatomy step={1} /> },
    {
      label: "缓存未命中才发起新的页读",
      render: () => <PageAnatomy step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs03">
        <style>{`.golden-cs03 path[marker-end]{filter:none}.golden-cs03 text[font-size="10.5"],.golden-cs03 text[font-size="10.8"],.golden-cs03 text[font-size="11"],.golden-cs03 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
