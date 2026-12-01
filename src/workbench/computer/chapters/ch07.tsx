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
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch07.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="CPU 没做多少运算，时间为什么还是花光了？"
        sub="把数据搬到哪里、能重复用几次，常比少写一条算术指令更重要"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="同一份数据的不同距离"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "缓存：纳秒", w: 214, hue: "sage" },
            { text: "主存：百纳秒量级", w: 214, hue: "blue" },
            { text: "SSD：微秒", w: 214, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="100 μs 到底够 CPU 等多久？"
        sub="7.1 先建立同单位的延迟直觉"
        hue="yellow"
        onClick={() => select?.("cs-ch07-1")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="刚用过的数据，为什么马上又要搬？"
        sub="7.2 复用距离与热工作集"
        hue="sage"
        onClick={() => select?.("cs-ch07-2")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="读的都是整数，换方向为何流量暴涨？"
        sub="7.3 地址连续性与有用字节"
        hue="blue"
        onClick={() => select?.("cs-ch07-3")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="容量还没满，为什么两块数据互相赶？"
        sub="7.4 组索引、标签与行内偏移"
        hue="peach"
        onClick={() => select?.("cs-ch07-4")}
      />
      <Caption y={474}>
        命中率、传输字节、带宽和并行度要一起看，不能只盯一个耗时数字
      </Caption>
    </>
  );
}

function Hierarchy({ step }: { step: number }) {
  const levels = [
    {
      name: "寄存器",
      capacity: "指令直接命名的少量值",
      latency: "几个执行周期",
      w: 300,
    },
    {
      name: "L1 Cache",
      capacity: "每核几十 KiB 量级",
      latency: "约 1 ns 量级",
      w: 380,
    },
    {
      name: "L2 / L3",
      capacity: "MiB 到数十 MiB 量级",
      latency: "数 ns 到数十 ns",
      w: 460,
    },
    { name: "DRAM", capacity: "GiB 级主存", latency: "约 100 ns 量级", w: 540 },
    {
      name: "SSD",
      capacity: "持久化设备存储",
      latency: "约 100 μs 量级",
      w: 640,
    },
  ];
  return (
    <>
      <Heading
        title="越靠近执行单元，越快，也越放不下全部数据"
        sub="先用典型数量级建立直觉；具体延迟与容量取决于硬件和访问方式"
      />
      {levels.map((l, i) => (
        <ArtifactWindow
          key={l.name}
          x={400 - l.w / 2}
          y={97 + i * 64}
          w={l.w}
          h={53}
          title={`${l.name} · ${l.latency}`}
          hue={
            step === 0 && i < 2
              ? "sage"
              : step === 1 && i === 3
                ? "yellow"
                : step === 2 && i === 4
                  ? "peach"
                  : "paper"
          }
        >
          <text
            x={400}
            y={140 + i * 64}
            textAnchor="middle"
            fontSize={11.5}
            fill="#5e6770"
          >
            {l.capacity}
          </text>
        </ArtifactWindow>
      ))}
      <Caption y={462}>
        {step === 0
          ? "缓存用有限空间保留热点，寄存器由指令选择，二者不是同一种寻址方式"
          : step === 1
            ? "100 ns 是 1 ns 的 100 倍；一次未命中可能跨过许多运算周期"
            : "100 μs = 100,000 ns，是 100 ns 的 1,000 倍"}
      </Caption>
    </>
  );
}

function Temporal({ step }: { step: number }) {
  const sequence =
    step === 0
      ? ["A"]
      : step === 1
        ? ["A", "B", "A"]
        : ["A", "A", "A", "B", "B", "B", "C", "C", "C"];
  return (
    <>
      <Heading
        title="两条缓存行，怎样用好反复出现的 A、B、C？"
        sub="每个字母占一行；两槽缓存采用 LRU，最近使用的行排在右边"
      />
      <ArtifactWindow
        x={54}
        y={108}
        w={692}
        h={115}
        title="从左到右依次访问"
        hue="blue"
      >
        <SlotTape
          x={80}
          y={159}
          cells={sequence.map((text, i) => ({
            text,
            w: step === 2 ? 71 : 213,
            hue: i === sequence.length - 1 ? "yellow" : "blue",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 227],
          [400, 283],
        ]}
        label={step === 0 ? "首次缺失" : "消费当前工作集"}
      />
      <ArtifactWindow
        x={174}
        y={289}
        w={452}
        h={130}
        title="两槽缓存 · LRU → MRU"
        hue="sage"
      >
        <SlotTape
          x={200}
          y={342}
          cells={(step === 0
            ? ["空", "A"]
            : step === 1
              ? ["B", "A"]
              : ["B", "C"]
          ).map((text, i) => ({
            text,
            w: 200,
            hue: i === 1 ? "sage" : "paper",
          }))}
        />
        <Caption y={405}>
          {step === 0
            ? "1 次缺失，先从主存把 A 搬进来"
            : step === 1
              ? "A、B 首次缺失；第三次访问 A 命中"
              : "按块访问 9 次：3 次缺失，6 次命中"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        {step === 2
          ? "若换成 ABCABCABC，两槽容不下复用距离，每次访问都被前面逐出"
          : "数据必须在再次使用之前仍留在缓存里，才有时间局部性的收益"}
      </Caption>
    </>
  );
}

function Spatial({ step }: { step: number }) {
  const labels = ["0x1000", "0x1040", "0x1080", "0x10C0"];
  return (
    <>
      <Heading
        title="同一个 4×16 矩阵，遍历方向改变搬运利用率"
        sub="行主序 int32，每行 64 B 并对齐；前两页只比较四次冷访问"
      />
      {labels.map((addr, r) => (
        <g key={addr}>
          <text
            x={68}
            y={166 + r * 65}
            textAnchor="middle"
            fontSize={11.5}
            fill="#5e6770"
          >
            {addr}
          </text>
          <SlotTape
            x={112}
            y={138 + r * 65}
            cellH={40}
            cells={Array.from({ length: 16 }, (_, c) => ({
              text: String(r * 16 + c),
              w: 38,
              hue:
                step === 0
                  ? r === 0 && c < 4
                    ? "sage"
                    : "paper"
                  : step === 1
                    ? c === 0
                      ? "peach"
                      : "paper"
                    : r === 0
                      ? "sage"
                      : "paper",
            }))}
          />
        </g>
      ))}
      <ArtifactWindow
        x={80}
        y={411}
        w={640}
        h={62}
        title={
          step === 0
            ? "先读第 0 行的前四项"
            : step === 1
              ? "再看第 0 列的四项"
              : "改成按行消费当前缓存行"
        }
        hue={step === 1 ? "peach" : "sage"}
      >
        <Caption y={455}>
          {step === 0
            ? "读 0、1、2、3：冷缓存取 1 行，使用其中 16 B"
            : step === 1
              ? "读 0、16、32、48：冷缓存取 4 行，用 16 B，却搬 256 B"
              : "先处理 0 … 15，再换下一行；每条行里的 64 B 都参与运算"}
        </Caption>
      </ArtifactWindow>
    </>
  );
}

function CacheAddress({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="0x94D8：先选组，再验身份，最后挑字节"
        sub="32 位地址、64 B 行、8 组、每组 2 路：容量 1 KiB 的两路组相联缓存"
      />
      <SlotTape
        x={80}
        y={117}
        cellH={48}
        cells={[
          {
            text: "Tag = 0x4A",
            sub: "23 位 · 地址 31 … 9",
            w: 460,
            hue: step === 1 ? "yellow" : "blue",
          },
          {
            text: "011",
            sub: "3 位",
            w: 60,
            hue: step === 0 ? "yellow" : "paper",
          },
          {
            text: "011000",
            sub: "6 位",
            w: 120,
            hue: step === 2 ? "yellow" : "paper",
          },
        ]}
      />
      <Arrow
        points={[
          [570, 191],
          [570, 227],
          [400, 227],
          [400, 264],
        ]}
        label="组索引 3"
      />
      <ArtifactWindow
        x={80}
        y={269}
        w={640}
        h={134}
        title="组 3 的两个候选路"
        hue="paper"
      >
        <SlotTape
          x={104}
          y={321}
          cells={[
            { text: "路 0 · Valid=1 · Tag=0x19", w: 296, hue: "paper" },
            {
              text: "路 1 · Valid=1 · Tag=0x4A",
              w: 296,
              hue: step > 0 ? "sage" : "paper",
            },
          ]}
        />
        <Caption y={389}>
          {step === 0
            ? "同组只代表候选位置，还没确认缓存中是哪一条地址"
            : step === 1
              ? "有效位为 1 且 Tag 相同，路 1 命中；偏移仍没参与标签比较"
              : "命中行首地址 0x94C0，加偏移 0x18，选中地址 0x94D8 的 4 B"}
        </Caption>
      </ArtifactWindow>
      {step === 2 ? (
        <SlotTape
          x={173}
          y={425}
          cellH={36}
          cells={[
            { text: "行首 + 24 B", w: 227, hue: "blue" },
            { text: "返回目标 4 B", w: 227, hue: "sage" },
          ]}
        />
      ) : (
        <Caption y={448}>
          两条热点行若不断挤进同一组，即使其他组空着也可能相互驱逐
        </Caption>
      )}
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch07-guide": [
    {
      label: "存储层次和局部性的四个问题",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch07-1": [
    { label: "寄存器与近端缓存容量延迟", render: () => <Hierarchy step={0} /> },
    { label: "百纳秒主存与缓存等待差距", render: () => <Hierarchy step={1} /> },
    { label: "微秒设备访问统一换算纳秒", render: () => <Hierarchy step={2} /> },
  ],
  "cs-ch07-2": [
    { label: "首次读取A产生缺失并装入", render: () => <Temporal step={0} /> },
    { label: "两槽LRU重复读取A命中", render: () => <Temporal step={1} /> },
    {
      label: "分块减少三行工作集的复用距离",
      render: () => <Temporal step={2} />,
    },
  ],
  "cs-ch07-3": [
    {
      label: "行主序矩阵连续四整数只取一行",
      render: () => <Spatial step={0} />,
    },
    { label: "同一列跨四行只利用十六字节", render: () => <Spatial step={1} /> },
    { label: "按行消费全部缓存行字节", render: () => <Spatial step={2} /> },
  ],
  "cs-ch07-4": [
    {
      label: "真实地址拆成标签组索引偏移",
      render: () => <CacheAddress step={0} />,
    },
    {
      label: "比较两路有效标签选择命中路",
      render: () => <CacheAddress step={1} />,
    },
    {
      label: "行首加偏移取出目标四字节",
      render: () => <CacheAddress step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs07">
        <style>{`.golden-cs07 path[marker-end]{filter:none}.golden-cs07 text[font-size="10.5"],.golden-cs07 text[font-size="10.8"],.golden-cs07 text[font-size="11"],.golden-cs07 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
