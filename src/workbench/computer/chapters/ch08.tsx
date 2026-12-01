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
import data from "./ch08.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="两个线程各写各的计数器，为什么加核反而变慢？"
        sub="程序按变量分工，硬件却按缓存行争写权限；先把这两个边界对齐"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="同一条 64 B 行：a 归线程 A，b 归线程 B"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "a · 8 B", w: 80.5, hue: "blue" },
            { text: "b · 8 B", w: 80.5, hue: "peach" },
            { text: "其余 48 B", w: 483, hue: "paper" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="改 8 B，为什么邻居也一起失效？"
        sub="8.1 搬运与一致性的整行粒度"
        hue="blue"
        onClick={() => select?.("cs-ch08-1")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="两个干净副本，谁先拿到写权限？"
        sub="8.2 MESI 的读共享与写独占"
        hue="yellow"
        onClick={() => select?.("cs-ch08-2")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="独立变量为什么也把行抢来抢去？"
        sub="8.3 伪共享、隔行与空间代价"
        hue="peach"
        onClick={() => select?.("cs-ch08-3")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="加了 padding，就一定已经隔开了吗？"
        sub="8.4 实际地址与跨行边界"
        hue="sage"
        onClick={() => select?.("cs-ch08-4")}
      />
      <Caption y={474}>
        一致性约束每条行的副本；跨变量业务规则仍然需要正确的同步
      </Caption>
    </>
  );
}

function LineGranularity({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="一条行的边界，不会因为字段只有 8 B 就变小"
        sub="64 B 对齐地址 0x1000 … 0x103F，a 和 b 各占 8 B"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={132}
        title="内存中的同一条行"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={164}
          cells={["a:8B", "b:8B", "8B", "8B", "8B", "8B", "8B", "8B"].map(
            (text, i) => ({
              text,
              w: 80,
              hue: i === 0 ? "blue" : i === 1 ? "peach" : "paper",
            }),
          )}
        />
        <Caption y={228}>
          偏移 0 … 7　　　8 … 15　　　　　　　　　其余字节
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [211, 248],
          [211, 304],
        ]}
        label={step === 2 ? "副本失效" : "整行取回"}
      />
      {step > 0 && (
        <Arrow
          points={[
            [589, 248],
            [589, 304],
          ]}
          label={step === 2 ? "获得写权" : "整行取回"}
        />
      )}
      <ArtifactWindow
        x={66}
        y={310}
        w={290}
        h={121}
        title="Core A · 本地行副本"
        hue={step === 2 ? "peach" : "blue"}
      >
        <SlotTape
          x={89}
          y={360}
          cellH={34}
          cells={[
            {
              text: step === 2 ? "I · 不可使用" : "a 与 b 都在副本里",
              w: 244,
              hue: step === 2 ? "peach" : "blue",
            },
          ]}
        />
        <Caption x={211} y={417}>
          {step === 0
            ? "只读 a，也连 b 一起搬进来"
            : step === 1
              ? "S · 允许共享读"
              : "不能拿旧副本继续读邻居 a"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={444}
        y={310}
        w={290}
        h={121}
        title="Core B · 本地行副本"
        hue={step === 2 ? "sage" : "paper"}
        dimmed={step === 0}
      >
        <SlotTape
          x={467}
          y={360}
          cellH={34}
          cells={[
            {
              text: step === 2 ? "M · 获得整行写权限" : "同一条行的另一个副本",
              w: 244,
              hue: step === 2 ? "sage" : "paper",
            },
          ]}
        />
        <Caption x={589} y={417}>
          {step === 0
            ? "尚未读取"
            : step === 1
              ? "S · 允许共享读"
              : "本次只更新 b 的 8 B"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        行粒度传输带来局部性收益，也把相邻字段绑进了同一权限单位
      </Caption>
    </>
  );
}

function Mesi({ step }: { step: number }) {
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
          {
            label: "Core A 副本",
            value:
              step === 0
                ? "E · 干净独占"
                : step === 1
                  ? "S · 干净共享"
                  : "I · 失效",
            tone: step === 2 ? "peach" : "accent",
          },
          {
            label: "Core B 副本",
            value:
              step === 0
                ? "I · 无副本"
                : step === 1
                  ? "S · 干净共享"
                  : "M · 修改为 2",
            tone: step === 2 ? "sage" : "neutral",
          },
          { label: "主存内容", value: "x = 1" },
        ]}
      />
      <Caption y={105}>
        {step === 0
          ? "A 先读取 x，其他核没有有效副本，所以可以保持 E"
          : step === 1
            ? "B 再读取，两个干净副本都转为 S"
            : "B 请求写权限，A 必须失效；写入后最新值在 B 的 M 行中"}
      </Caption>
      <IsoCubeBlock
        x={0}
        y={0}
        dx={2}
        dy={2}
        unit={25}
        originX={170}
        originY={212}
        title="Core A"
        glyph="cpu"
        tone={step === 2 ? "ghost" : "accent"}
        spec={
          step === 0
            ? "E · x = 1"
            : step === 1
              ? "S · x = 1"
              : "I · 旧副本不可读"
        }
      />
      <IsoCubeBlock
        x={0}
        y={0}
        dx={2}
        dy={2}
        unit={25}
        originX={630}
        originY={212}
        title="Core B"
        glyph="cpu"
        tone={step === 0 ? "ghost" : step === 1 ? "accent" : "sage"}
        spec={
          step === 0 ? "I · 尚未读取" : step === 1 ? "S · x = 1" : "M · x = 2"
        }
      />
      <IsoCubeBlock
        x={0}
        y={0}
        dx={2}
        dy={2}
        unit={25}
        originX={400}
        originY={332}
        title="主存"
        glyph="memory"
        tone="yellow"
        spec={step === 2 ? "x = 1 · 尚未写回" : "x = 1 · 干净数据"}
      />
      {step < 2 && (
        <IsoFlow
          originY={280}
          unit={25}
          points={
            step === 0
              ? [point(218, 235), point(352, 341)]
              : [point(582, 235), point(448, 341)]
          }
          arrow
          active
          paused
        />
      )}
      {step === 2 && (
        <IsoFlow
          originY={280}
          unit={25}
          points={[point(582, 235), point(218, 235)]}
          arrow
          active
          paused
          label="使 A 副本失效"
        />
      )}
      <Caption y={431}>
        {step === 2
          ? "主存此刻可落后；别的核再读时，协议必须找到或回写最新拥有者"
          : "E 可以本地升级为 M；S 想写则先取得其他副本的失效确认"}
      </Caption>
      <StageLegend
        x={48}
        y={473}
        items={[{ label: "行读取或所有权请求", color: "#f3d478" }]}
      />
      <Caption x={593} y={477}>
        M 修改 / E 独占 / S 共享 / I 无效
      </Caption>
    </>
  );
}

function FalseSharing({ step }: { step: number }) {
  const point = (x: number, y: number): [number, number, number] => [
    (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
    (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
    0,
  ];
  return (
    <>
      <Heading
        title={
          step === 2
            ? "把独立写者放到两条对齐的行"
            : "a++ 与 b++，争的其实是同一条行"
        }
        sub="Core A 只写 a，Core B 只写 b；两个变量没有业务依赖"
      />
      <IsoCubeBlock
        x={0}
        y={0}
        dx={2}
        dy={2}
        unit={25}
        originX={170}
        originY={195}
        title="Core A"
        glyph="cpu"
        tone={step === 1 ? "ghost" : "accent"}
        spec={step === 1 ? "旧行被 B 置为 I" : "a++ · 保持行的 M 状态"}
      />
      <IsoCubeBlock
        x={0}
        y={0}
        dx={2}
        dy={2}
        unit={25}
        originX={630}
        originY={195}
        title="Core B"
        glyph="cpu"
        tone={step === 0 ? "ghost" : "sage"}
        spec={step === 0 ? "下次写 b 要先抢行" : "b++ · 保持行的 M 状态"}
      />
      {step === 1 && (
        <IsoFlow
          originY={280}
          unit={25}
          active
          arrow
          paused
          points={[point(218, 217), point(582, 217)]}
          label="写权交给 B，A 失效"
        />
      )}
      {step < 2 ? (
        <ArtifactWindow
          x={80}
          y={314}
          w={640}
          h={107}
          title="行 0x1000 · a 和 b 一起参与所有权迁移"
          hue={step === 0 ? "blue" : "peach"}
        >
          <SlotTape
            x={104}
            y={364}
            cells={[
              { text: "a · 8 B", w: 74, hue: "blue" },
              { text: "b · 8 B", w: 74, hue: "peach" },
              { text: "余下 48 B", w: 444, hue: "paper" },
            ]}
          />
        </ArtifactWindow>
      ) : (
        <>
          <ArtifactWindow
            x={54}
            y={314}
            w={326}
            h={107}
            title="行 0x1000 · A 独立写"
            hue="blue"
          >
            <SlotTape
              x={77}
              y={364}
              cells={[
                { text: "a", w: 35, hue: "blue" },
                { text: "padding · 56 B", w: 245, hue: "paper" },
              ]}
            />
          </ArtifactWindow>
          <ArtifactWindow
            x={420}
            y={314}
            w={326}
            h={107}
            title="行 0x1040 · B 独立写"
            hue="sage"
          >
            <SlotTape
              x={443}
              y={364}
              cells={[
                { text: "b", w: 35, hue: "sage" },
                { text: "padding · 56 B", w: 245, hue: "paper" },
              ]}
            />
          </ArtifactWindow>
        </>
      )}
      <Caption y={470}>
        {step === 2
          ? "字段从 16 B 占用变成两条 64 B 行：用空间换掉无意义的交替失效"
          : step === 0
            ? "下一次 B 写 b，会使 A 连同 a 的副本一起失效"
            : "A 再写 a 又得反向抢行；互连流量消耗了并行收益"}
      </Caption>
    </>
  );
}

function Alignment({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="看绝对地址：声明顺序和 padding 长度都不能代替对齐"
        sub="以 64 B 行为界；同一个 uint64 字段若从偏移 60 开始，会跨两条行"
      />
      <ArtifactWindow
        x={54}
        y={110}
        w={692}
        h={103}
        title={
          step === 2
            ? "目标布局：两个字段分别落到对齐行首"
            : "对象起点没有按缓存行对齐"
        }
        hue={step === 2 ? "sage" : "yellow"}
      >
        <SlotTape
          x={78}
          y={162}
          cellH={34}
          cells={
            step === 2
              ? [
                  { text: "a 地址 0x1040", w: 322, hue: "blue" },
                  { text: "b 地址 0x1080", w: 322, hue: "sage" },
                ]
              : [
                  { text: "a 地址 0x103C · 8 B", w: 322, hue: "blue" },
                  { text: "b 地址 0x1044 · 8 B", w: 322, hue: "peach" },
                ]
          }
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={263}
        w={692}
        h={155}
        title="按地址展开两条物理行"
        hue="paper"
      >
        <SlotTape
          x={78}
          y={299}
          cellH={37}
          cells={
            step === 2
              ? [
                  { text: "a:8B", w: 80, hue: "blue" },
                  { text: "行 0x1040：填充 56 B", w: 560, hue: "paper" },
                ]
              : [
                  { text: "行 0x1000：其他 60 B", w: 600, hue: "paper" },
                  { text: "a前", w: 40, hue: "blue" },
                ]
          }
        />
        <SlotTape
          x={78}
          y={362}
          cellH={37}
          cells={
            step === 2
              ? [
                  { text: "b:8B", w: 80, hue: "sage" },
                  { text: "行 0x1080：填充 56 B", w: 560, hue: "paper" },
                ]
              : [
                  { text: "a后", w: 40, hue: "blue" },
                  {
                    text: "b:8B",
                    w: 80,
                    hue: step === 1 ? "peach" : "paper",
                  },
                  { text: "行 0x1040：余下 52 B", w: 520, hue: "paper" },
                ]
          }
        />
      </DiagramZone>
      <Caption y={467}>
        {step === 0
          ? "a 的一次访问可能涉及两条行；先消除跨界，再讨论把独立热点隔开"
          : step === 1
            ? "a 的后半部与 b 同处第二行，两个写者仍然会争夺这里"
            : "读回实际地址并检查 addr mod 64；同一变量的真实共享还要分片或同步"}
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch08-guide": [
    {
      label: "缓存行边界与写权争夺的问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch08-1": [
    {
      label: "小字段装入整条缓存行",
      render: () => <LineGranularity step={0} />,
    },
    {
      label: "同一行在两核心具有共享副本",
      render: () => <LineGranularity step={1} />,
    },
    {
      label: "写八字节导致另一核整行失效",
      render: () => <LineGranularity step={2} />,
    },
  ],
  "cs-ch08-2": [
    {
      canvas: "iso",
      label: "MESI独占干净行与无效副本",
      render: () => <Mesi step={0} />,
    },
    {
      canvas: "iso",
      label: "第二读者形成两个共享副本",
      render: () => <Mesi step={1} />,
    },
    {
      canvas: "iso",
      label: "写者使其他副本失效并保留最新脏行",
      render: () => <Mesi step={2} />,
    },
  ],
  "cs-ch08-3": [
    {
      canvas: "iso",
      label: "独立计数器处于同一缓存行",
      render: () => <FalseSharing step={0} />,
    },
    {
      canvas: "iso",
      label: "交替写入反复迁移所有权",
      render: () => <FalseSharing step={1} />,
    },
    {
      canvas: "iso",
      label: "对齐与填充拆成两个独立写权限单位",
      render: () => <FalseSharing step={2} />,
    },
  ],
  "cs-ch08-4": [
    { label: "未对齐八字节字段横跨两行", render: () => <Alignment step={0} /> },
    {
      label: "相邻写字段仍与跨行字段共处一行",
      render: () => <Alignment step={1} />,
    },
    {
      label: "读回实际地址验证两字段隔行",
      render: () => <Alignment step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs08">
        <style>{`.golden-cs08 path[marker-end]{filter:none}.golden-cs08 text[font-size="10.5"],.golden-cs08 text[font-size="10.8"],.golden-cs08 text[font-size="11"],.golden-cs08 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
