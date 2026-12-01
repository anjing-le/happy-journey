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
import data from "./ch02.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="同样是 O(n) 遍历，为什么实际差出一截？"
        sub="沿字节地址看访问：布局、依赖、冲突与迁移各有成本"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="逻辑相邻，不等于物理相邻"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={152}
          cellH={31}
          cells={[
            { text: "数组：地址可计算", w: 322, hue: "sage" },
            { text: "链表：地址要先读回来", w: 322, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={242}
        w={325}
        h={74}
        title="读一个数，为什么顺便搬了 64B？"
        sub="2.1 连续寻址与整行复用"
        hue="blue"
        onClick={() => select?.("cs-ch02-1")}
      />
      <Card
        x={421}
        y={242}
        w={325}
        h={74}
        title="知道 next 之前，CPU 能先去哪？"
        sub="2.2 指针依赖与定位成本"
        hue="peach"
        onClick={() => select?.("cs-ch02-2")}
      />
      <Card
        x={54}
        y={362}
        w={325}
        h={74}
        title="扩容时为什么要同时养两张表？"
        sub="2.3 冲突、游标与读写迁移"
        hue="yellow"
        onClick={() => select?.("cs-ch02-3")}
      />
      <Card
        x={421}
        y={362}
        w={325}
        h={74}
        title="删掉一个键，为什么后面的键找不到？"
        sub="2.4 探测链与墓碑"
        hue="sage"
        onClick={() => select?.("cs-ch02-4")}
      />
      <Caption y={475}>选结构时数真实访问和搬运，不只看复杂度名称</Caption>
    </>
  );
}

function ArrayLayout({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="a[i] = base + i × 4：地址不需要逐项追问"
        sub="int32 元素 4B；首地址 0x100，按 64B 缓存行对齐"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={149}
        title="缓存行 0x100 … 0x13F · 共 16 个 int32"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={163}
          cells={["10", "20", "30", "40", "50", "60", "70", "80"].map(
            (text, i) => ({
              text,
              w: 80,
              sub: `0x${(0x100 + i * 4).toString(16)}`,
              hue:
                step === 0
                  ? i === 2
                    ? "yellow"
                    : "paper"
                  : i < 8
                    ? "sage"
                    : "paper",
            }),
          )}
        />
        <Caption y={244}>前 8 项画在上方；后 8 项同属这一行</Caption>
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <Arrow
            points={[
              [278, 335],
              [278, 225],
            ]}
            label="a[2]"
          />
          <Card
            x={430}
            y={320}
            w={280}
            h={73}
            title="0x100 + 2 × 4 = 0x108"
            sub="一个地址计算，直接定位"
            hue="yellow"
          />
        </>
      ) : step === 1 ? (
        <>
          <BudgetBar
            x={80}
            y={321}
            w={640}
            title="冷行第一次取回后，相邻元素复用已有字节"
            capLabel="64 B"
            segments={[
              { label: "已展示的 8 项 · 32 B", ratio: 50, hue: "sage" },
              { label: "其余 8 项 · 32 B", ratio: 50, hue: "blue" },
            ]}
          />
          <Caption y={414}>
            连续读不意味着每项都从主存重新取；跨行才可能再搬一批
          </Caption>
        </>
      ) : (
        <>
          <Arrow
            points={[
              [400, 265],
              [400, 304],
            ]}
            label="下标 2 插入 99"
          />
          <SlotTape
            x={78}
            y={315}
            cells={["10", "20", "99", "30", "40", "50", "60", "70"].map(
              (text, i) => ({
                text,
                w: 80,
                hue: i === 2 ? "yellow" : i > 2 ? "peach" : "paper",
              }),
            )}
          />
          <Caption y={410}>
            容量足够时仍要搬后缀；原值 80 移到未展示的第 9 格
          </Caption>
        </>
      )}
      <Caption y={475}>
        {step === 2
          ? "随机访问 O(1)，中间插入需移动 O(n) 项"
          : "64B 是这里采用的缓存行规格；元素大小、对齐会改变跨行次数"}
      </Caption>
    </>
  );
}

function PointerChain({ step }: { step: number }) {
  const nodes = [
    { x: 60, y: 120, addr: "0x100", value: "42", next: "0x280" },
    { x: 480, y: 230, addr: "0x280", value: "99", next: "0x190" },
    { x: 60, y: 340, addr: "0x190", value: "17", next: "null" },
  ];
  return (
    <>
      <Heading
        title="链表下一跳地址，藏在当前节点里"
        sub="三个节点故意放在不相邻地址；读回 next 才能发起下一次依赖访问"
      />
      {step > 0 && (
        <Arrow
          points={[
            [284, 178],
            [592, 178],
            [592, 226],
          ]}
          label="读到 0x280"
        />
      )}
      {step > 1 && (
        <Arrow
          points={[
            [476, 287],
            [365, 287],
            [365, 395],
            [284, 395],
          ]}
          label="再读 0x190"
        />
      )}
      {nodes.map((n, i) => (
        <g key={n.addr} opacity={i <= step ? 1 : 0.32}>
          <ArtifactWindow
            x={n.x}
            y={n.y}
            w={220}
            h={96}
            title={`节点 ${n.addr}`}
            hue={i === step ? "yellow" : "blue"}
          >
            <SlotTape
              x={n.x + 15}
              y={n.y + 46}
              cellH={32}
              cells={[
                { text: `值 ${n.value}`, w: 74, hue: "blue" },
                {
                  text: `next ${n.next}`,
                  w: 116,
                  hue: i === step ? "yellow" : "paper",
                },
              ]}
            />
          </ArtifactWindow>
          <StepBadge x={n.x + 14} y={n.y - 19} num={i + 1} />
        </g>
      ))}
      <ArtifactWindow
        x={478}
        y={365}
        w={264}
        h={71}
        title="查第 3 个节点"
        hue="peach"
      >
        <Caption x={610} y={418}>
          {step === 0
            ? "先取得第 1 个节点"
            : step === 1
              ? "第 2 次依赖访问"
              : "完成 3 次节点访问"}
        </Caption>
      </ArtifactWindow>
      <Caption y={478}>
        已持有插入位置时重连是 O(1)；从头寻找位置仍需逐节点走
      </Caption>
    </>
  );
}

function Rehash({ step }: { step: number }) {
  const migrated = step > 0;
  const finished = step === 2;
  const old = ["8 → 12 → 20", "5", "6", "7"];
  const next = finished
    ? ["8", "—", "6", "—", "12 → 20", "5", "—", "7"]
    : ["8", "—", "—", "—", "12 → 20", "—", "—", "—"];
  return (
    <>
      <Heading
        title="同一个散列值，扩容后可能分流到两个桶"
        sub="用 hash(k)=k 便于逐项核算：旧表 mod 4，新表 mod 8"
      />
      <DiagramZone
        x={49}
        y={110}
        w={270}
        h={297}
        title={finished ? "旧表可以退役" : "旧表 · 4 桶"}
        hue="paper"
        dimmed={finished}
      >
        {old.map((v, i) => (
          <SlotTape
            key={i}
            x={69}
            y={146 + i * 57}
            cellH={38}
            cells={[
              { text: `桶 ${i}`, w: 64, hue: "blue" },
              {
                text: finished || (migrated && i === 0) ? "已迁移" : v,
                w: 163,
                hue: migrated && i === 0 ? "sage" : "paper",
              },
            ]}
          />
        ))}
      </DiagramZone>
      <DiagramZone
        x={393}
        y={110}
        w={358}
        h={297}
        title="新表 · 8 桶"
        hue="sage"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <SlotTape
            key={i}
            x={411 + (i % 2) * 168}
            y={146 + Math.floor(i / 2) * 57}
            cellH={38}
            cells={[
              { text: `${i}`, w: 38, hue: "blue" },
              {
                text: migrated ? next[i] : "—",
                w: 118,
                hue: migrated && next[i] !== "—" ? "sage" : "paper",
              },
            ]}
          />
        ))}
      </DiagramZone>
      <Arrow
        points={[
          [323, 230],
          [389, 230],
        ]}
        label={step === 0 ? "分配" : "搬桶"}
      />
      <Card
        x={65}
        y={433}
        w={670}
        h={37}
        title={
          step === 0
            ? "8、12、20 同落桶 0：桶内仍要比较完整键"
            : step === 1
              ? "迁移游标 = 1；查询 5 仍要查旧表，新写入进新表"
              : "旧桶全部迁完再释放；迁移成本被摊开，峰值空间更大"
        }
        hue={step === 0 ? "yellow" : "sage"}
      />
    </>
  );
}

function Probing({ step }: { step: number }) {
  const deleted = step === 2;
  const values = [
    "空",
    "空",
    deleted ? "墓碑" : "10",
    step > 0 ? "18" : "空",
    step > 0 ? "26" : "空",
    "空",
    "空",
    "空",
  ];
  return (
    <>
      <Heading
        title="开放寻址：同一片数组，冲突就往后试"
        sub="容量 8，hash(k)=k mod 8；10、18、26 都从槽 2 开始"
      />
      <ArtifactWindow
        x={54}
        y={116}
        w={692}
        h={133}
        title="线性探测 · 逐槽比较完整键"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={165}
          cells={values.map((text, i) => ({
            text,
            sub: `槽 ${i}`,
            w: 80,
            hue:
              i === 2
                ? "yellow"
                : step > 0 && [3, 4].includes(i)
                  ? "sage"
                  : "paper",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={
          step === 0
            ? [
                [278, 327],
                [278, 230],
              ]
            : [
                [278, 327],
                [278, 290],
                [438, 290],
                [438, 230],
              ]
        }
        label={step === 0 ? "10 命中" : "查 26：2 → 3 → 4"}
      />
      <ArtifactWindow
        x={82}
        y={351}
        w={636}
        h={88}
        title={
          deleted ? "删除 10 后，探测路径不能断" : "键不同，落点仍然可能相同"
        }
        hue={deleted ? "yellow" : "sage"}
      >
        <Caption y={406}>
          {step === 0
            ? "槽 2 空时放入 10；遇到真正空槽，缺失查找才可停"
            : step === 1
              ? "18 放槽 3，26 放槽 4；聚簇会拉长后续探测"
              : "墓碑表示这里曾有键，查 26 仍须继续走到槽 4"}
        </Caption>
        <Caption y={430}>
          {deleted
            ? "直接把槽 2 设为空，会把 26 错判为不存在"
            : "水位升高后，平均探测距离往往也会增加"}
        </Caption>
      </ArtifactWindow>
      <Caption y={478}>删除用墓碑或回填；墓碑也会积累，必要时重建表</Caption>
    </>
  );
}

const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch02-guide": [
    {
      label: "数组链表哈希的访问路径追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch02-1": [
    { label: "连续数组的真实字节地址", render: () => <ArrayLayout step={0} /> },
    { label: "64字节缓存行的连续复用", render: () => <ArrayLayout step={1} /> },
    { label: "数组中间插入搬动后缀", render: () => <ArrayLayout step={2} /> },
  ],
  "cs-ch02-2": [
    {
      label: "第一节点读出下一跳地址",
      render: () => <PointerChain step={0} />,
    },
    { label: "第二节点的依赖访存", render: () => <PointerChain step={1} /> },
    {
      label: "第三节点与定位插入的总成本",
      render: () => <PointerChain step={2} />,
    },
  ],
  "cs-ch02-3": [
    { label: "四桶哈希冲突与八桶新表", render: () => <Rehash step={0} /> },
    { label: "游标推进和双表查询", render: () => <Rehash step={1} /> },
    { label: "全部桶迁移后释放旧表", render: () => <Rehash step={2} /> },
  ],
  "cs-ch02-4": [
    { label: "开放寻址从散列槽开始", render: () => <Probing step={0} /> },
    { label: "相同落点形成连续探测链", render: () => <Probing step={1} /> },
    { label: "墓碑保留删除后的查找路径", render: () => <Probing step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs02">
        <style>{`.golden-cs02 path[marker-end]{filter:none}.golden-cs02 text[font-size="10.5"],.golden-cs02 text[font-size="10.8"],.golden-cs02 text[font-size="11"],.golden-cs02 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
