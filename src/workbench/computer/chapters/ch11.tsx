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
import data from "./ch11.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="一次 load 变慢，是翻译没命中，还是数据根本不在内存？"
        sub="把地址翻译、驻留与访问权限分开看，不要把所有等待都叫缺页"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="同一个虚拟地址，三种不同处境"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "TLB 命中", w: 214, hue: "sage" },
            { text: "查页表能找到", w: 214, hue: "blue" },
            { text: "需要内核准备页", w: 214, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="快表找不到，为什么不一定读磁盘？"
        sub="11.1 TLB 与有效页表项"
        hue="blue"
        onClick={() => select?.("cs-ch11-tlb")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="48 位地址，怎么一层层找到数据页？"
        sub="11.2 四级索引与十二位偏移"
        hue="yellow"
        onClick={() => select?.("cs-ch11-address")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="load 被打断，恢复时会不会漏读一次？"
        sub="11.3 准备页面后重试原指令"
        hue="sage"
        onClick={() => select?.("cs-ch11-fault")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="刚换出的页，又马上要换回来？"
        sub="11.4 活跃集与换页风暴"
        hue="peach"
        onClick={() => select?.("cs-ch11-thrash")}
      />
      <Caption y={474}>
        缺页也可能只需准备清零页；非法映射和权限错误则要走不同的错误处理
      </Caption>
    </>
  );
}

function Translation({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="VA 0x12034：替换页号，保留同一页内的 0x034"
        sub="页大小 4 KiB，所以最低 12 位是页内偏移；当前页映射到物理页框 0x8A"
      />
      <SlotTape
        x={130}
        y={112}
        cells={[
          { text: "虚拟页号 VPN = 0x12", w: 330, hue: "blue" },
          { text: "偏移 = 0x034", w: 210, hue: "yellow" },
        ]}
      />
      <ArtifactWindow
        x={54}
        y={231}
        w={294}
        h={105}
        title="TLB · 翻译缓存"
        hue={step === 1 ? "paper" : "sage"}
      >
        <SlotTape
          x={78}
          y={282}
          cellH={32}
          cells={[
            {
              text: step === 1 ? "没有 VPN 0x12 的条目" : "VPN 0x12 → PFN 0x8A",
              w: 246,
              hue: step === 1 ? "paper" : "sage",
            },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={452}
        y={231}
        w={294}
        h={105}
        title="页表项 · 保存在内存"
        hue={step === 1 ? "yellow" : "paper"}
      >
        <SlotTape
          x={476}
          y={282}
          cellH={32}
          cells={[
            {
              text: "Present=1 · PFN 0x8A",
              w: 246,
              hue: step === 1 ? "yellow" : "paper",
            },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={
          step === 1
            ? [
                [400, 158],
                [400, 189],
                [599, 189],
                [599, 227],
              ]
            : [
                [260, 158],
                [260, 227],
              ]
        }
        label={step === 1 ? "未命中后查表" : "命中近路"}
      />
      {step === 2 && (
        <Arrow
          points={[
            [448, 290],
            [352, 290],
          ]}
          label="回填"
        />
      )}
      <Arrow
        points={
          step === 1
            ? [
                [599, 340],
                [599, 372],
                [400, 372],
                [400, 407],
              ]
            : [
                [201, 340],
                [201, 372],
                [400, 372],
                [400, 407],
              ]
        }
      />
      <Card
        x={160}
        y={411}
        w={480}
        h={48}
        title="PA = (0x8A × 0x1000) + 0x034 = 0x8A034"
        hue="sage"
      />
    </>
  );
}

function FourLevels({ step }: { step: number }) {
  const names = ["L4 · 根表", "L3 · 下级表", "L2 · 下级表", "L1 · 末级表"];
  return (
    <>
      <Heading
        title="48 位有效虚拟地址：9 + 9 + 9 + 9 + 12"
        sub="采用四级页表、4 KiB 小页；每张表 512 项 × 8 B，恰好占一页"
      />
      <SlotTape
        x={80}
        y={112}
        cells={[
          {
            text: "索引 1",
            sub: "47 … 39",
            w: 120,
            hue: step === 0 ? "yellow" : "blue",
          },
          {
            text: "索引 2",
            sub: "38 … 30",
            w: 120,
            hue: step === 1 ? "yellow" : "blue",
          },
          {
            text: "索引 3",
            sub: "29 … 21",
            w: 120,
            hue: step === 1 ? "yellow" : "blue",
          },
          {
            text: "索引 4",
            sub: "20 … 12",
            w: 120,
            hue: step === 2 ? "yellow" : "blue",
          },
          { text: "偏移 0x034", sub: "11 … 0", w: 160, hue: "sage" },
        ]}
      />
      {names.map((name, i) => (
        <g key={name}>
          <ArtifactWindow
            x={50 + i * 183}
            y={264}
            w={145}
            h={112}
            title={name}
            hue={
              (step === 0 && i === 0) ||
              (step === 1 && [1, 2].includes(i)) ||
              (step === 2 && i === 3)
                ? "yellow"
                : "paper"
            }
          >
            <Caption x={122 + i * 183} y={319}>
              页址 0x{(i + 1) * 1000}
            </Caption>
            <SlotTape
              x={64 + i * 183}
              y={337}
              cellH={29}
              cells={[
                {
                  text: `项 ${i + 1} → ${i === 3 ? "PFN 8A" : "下级表"}`,
                  w: 117,
                  hue: "blue",
                },
              ]}
            />
          </ArtifactWindow>
          {i < 3 && (
            <Arrow
              points={[
                [199 + i * 183, 320],
                [229 + i * 183, 320],
              ]}
            />
          )}
        </g>
      ))}
      {step === 2 ? (
        <>
          <Arrow
            points={[
              [671, 380],
              [671, 402],
              [400, 402],
              [400, 423],
            ]}
          />
          <Card
            x={185}
            y={427}
            w={430}
            h={41}
            title="物理页框 0x8A + 原偏移 → 0x8A034"
            hue="sage"
          />
        </>
      ) : (
        <Caption y={450}>
          {step === 0
            ? "页表根由当前地址空间指定，不从虚拟地址里猜根位置"
            : "每一级只在当前表里选一项；没用到的区域无需提前分配全部下级表"}
        </Caption>
      )}
    </>
  );
}

function PageFault({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="文件页尚未驻留：暂停的是这次访问，不是把指令跳过去"
        sub="读取合法映射的文件页；先处理异常，页面就绪以后从同一条 load 重试"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={109}
        title="线程 T1 · PC 0x80 · load [0x12034]"
        hue={step === 2 ? "sage" : "blue"}
      >
        <SlotTape
          x={78}
          y={164}
          cellH={34}
          cells={[
            {
              text: step === 2 ? "PTE Present=1" : "PTE Present=0",
              w: 214,
              hue: step === 2 ? "sage" : "peach",
            },
            {
              text: step === 2 ? "PFN 0x8A" : "映射合法，但页未驻留",
              w: 214,
              hue: "yellow",
            },
            {
              text: step === 2 ? "原指令读到 42" : "进入缺页异常入口",
              w: 214,
              hue: step === 2 ? "sage" : "peach",
            },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={
          step === 2
            ? [
                [550, 302],
                [550, 225],
              ]
            : [
                [250, 225],
                [250, 302],
              ]
        }
        label={step === 2 ? "重试同一 PC" : "内核处理缺页"}
      />
      <ArtifactWindow
        x={54}
        y={308}
        w={692}
        h={120}
        title={
          step === 0
            ? "检查虚拟区域与访问权限"
            : step === 1
              ? "分配页框，必要时等待后备文件 I/O"
              : "页到达，安装映射并重新就绪"
        }
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={360}
          cells={(step === 0
            ? ["合法区域", "读权限允许", "准备所需页面"]
            : step === 1
              ? ["T1 等待文件页", "页框 8A 接收内容", "CPU 可运行 T2"]
              : [
                  "更新 PTE 与翻译状态",
                  "T1 回到可运行集合",
                  "获调度后重试 load",
                ]
          ).map((text) => ({
            text,
            w: 214,
            hue: step === 2 ? "sage" : "yellow",
          }))}
        />
      </ArtifactWindow>
      <Caption y={474}>
        匿名首次触碰可只需清零页；若映射非法或权限不符，则不能靠读盘恢复
      </Caption>
    </>
  );
}

function Thrashing({ step }: { step: number }) {
  const sequence = (
    step === 0 ? "ABCABCABCABC" : step === 1 ? "ABCDABCDABCD" : "AAABBBCCCDDD"
  ).split("");
  const frames = step === 0 ? ["A", "B", "C"] : ["B", "C", "D"];
  return (
    <>
      <Heading
        title="三页容量：四页反复轮换，还是同一页用完再换？"
        sub="使用 LRU 置换；比较 12 次访问，不把分配总量误当成同时活跃的工作集"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={111}
        title="访问序列 · 从左到右"
        hue="blue"
      >
        <SlotTape
          x={82}
          y={162}
          cellH={35}
          cells={sequence.map((text) => ({
            text,
            w: 53,
            hue: step === 1 ? "peach" : "blue",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 226],
          [400, 285],
        ]}
        label={step === 1 ? "刚驱逐又要用" : "复用当前工作集"}
      />
      <ArtifactWindow
        x={170}
        y={291}
        w={460}
        h={132}
        title="结束时的三个驻留页框"
        hue={step === 1 ? "peach" : "sage"}
      >
        <SlotTape
          x={194}
          y={343}
          cells={frames.map((text) => ({
            text,
            w: 137,
            hue: step === 1 ? "peach" : "sage",
          }))}
        />
        <Caption y={410}>
          {step === 0
            ? "冷缺页 3 次，后续命中 9 次"
            : step === 1
              ? "循环四页，12 次都缺页：内存一直忙着换页"
              : "按块处理四页，缺页 4 次、命中 8 次"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        {step === 2
          ? "限制并发或重排工作顺序，让当前活跃集能驻留；接下来再处理另一批"
          : "换页风暴时，先缩小同时活跃的工作集，再评估增容"}
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch11-index": [
    {
      label: "翻译驻留与工作集的四个追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch11-tlb": [
    {
      label: "TLB命中并保留十二位页内偏移",
      render: () => <Translation step={0} />,
    },
    {
      label: "TLB未命中但页表项仍有效",
      render: () => <Translation step={1} />,
    },
    {
      label: "回填翻译并形成相同物理地址",
      render: () => <Translation step={2} />,
    },
  ],
  "cs-ch11-address": [
    {
      label: "四十八位地址的四级九位索引",
      render: () => <FourLevels step={0} />,
    },
    { label: "逐级表项指向下一张页表", render: () => <FourLevels step={1} /> },
    {
      label: "末级项携带页框与访问权限",
      render: () => <FourLevels step={2} />,
    },
  ],
  "cs-ch11-fault": [
    {
      label: "合法文件页缺席触发缺页异常",
      render: () => <PageFault step={0} />,
    },
    {
      label: "缺页线程等待后备内容其他线程运行",
      render: () => <PageFault step={1} />,
    },
    { label: "更新映射后重试同一条load", render: () => <PageFault step={2} /> },
  ],
  "cs-ch11-thrash": [
    {
      label: "三页工作集放入三个页框后稳定复用",
      render: () => <Thrashing step={0} />,
    },
    { label: "四页循环反复驱逐刚用的页", render: () => <Thrashing step={1} /> },
    {
      label: "分块降低同时活跃集减少缺页",
      render: () => <Thrashing step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs11">
        <style>{`.golden-cs11 path[marker-end]{filter:none}.golden-cs11 text[font-size="10.5"],.golden-cs11 text[font-size="10.8"],.golden-cs11 text[font-size="11"],.golden-cs11 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
