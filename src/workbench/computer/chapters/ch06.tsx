import type { ComputerChapterModule } from "../registry";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch06.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="频率更高了，为什么一条指令还在等？"
        sub="把指令放回具体部件和具体周期，区分执行延迟、吞吐与依赖"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="PC → 编码 → 操作数 → 结果 → 后续指令"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "硬件可以重叠忙", w: 322, hue: "sage" },
            { text: "依赖不能靠重叠消失", w: 322, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="lw 为什么先算地址，才读到 42？"
        sub="6.1 取指到写回的完整通路"
        hue="blue"
        onClick={() => select?.("cs-ch06-1")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="五段硬件，为什么不让下一条早进来？"
        sub="6.2 填充、重叠与排空"
        hue="sage"
        onClick={() => select?.("cs-ch06-2")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="结果没写回，下一条能先用吗？"
        sub="6.3 数据转发与错路冲刷"
        hue="yellow"
        onClick={() => select?.("cs-ch06-3")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="那个空白周期，究竟谁在停？"
        sub="6.4 逐周期画清 load-use"
        hue="peach"
        onClick={() => select?.("cs-ch06-4")}
      />
      <Caption y={474}>
        简单五级通路帮助看清依赖；现代多发射与乱序仍要维护正确的架构结果
      </Caption>
    </>
  );
}

function Datapath({ step }: { step: number }) {
  const active = step === 0 ? [0, 1] : step === 1 ? [2] : [3, 4];
  const stages = [
    ["IF 取指", "PC = 0x40"],
    ["ID 译码", "rs1 = x2"],
    ["EX 执行", "0x100 + 8"],
    ["MEM 访存", "读取 0x108"],
    ["WB 写回", "x1 ← 42"],
  ];
  return (
    <>
      <Heading
        title="lw x1, 8(x2)：地址先算出来，值才能被取回来"
        sub="x2 = 0x100；地址 0x108 的 32 位值为 42；按顺序执行，下一 PC 为 0x44"
      />
      {stages.map(([title, sub], i) => (
        <g key={title}>
          <StepBadge x={113 + i * 143} y={117} num={i + 1} />
          <Card
            x={50 + i * 143}
            y={151}
            w={126}
            h={75}
            title={title}
            sub={sub}
            hue={active.includes(i) ? "yellow" : "paper"}
          />
          {i < 4 && (
            <Arrow
              points={[
                [180 + i * 143, 188],
                [189 + i * 143, 188],
              ]}
            />
          )}
        </g>
      ))}
      <ArtifactWindow
        x={80}
        y={292}
        w={640}
        h={139}
        title={
          step === 0
            ? "取回机器编码，拆出字段"
            : step === 1
              ? "寄存器读口与 ALU 地址运算"
              : "数据存储返回，送入寄存器写口"
        }
        hue={step === 2 ? "sage" : "blue"}
      >
        <SlotTape
          x={104}
          y={343}
          cells={
            step === 0
              ? [
                  { text: "rd = x1", w: 197, hue: "sage" },
                  { text: "rs1 = x2", w: 197, hue: "blue" },
                  { text: "立即数 8", w: 198, hue: "yellow" },
                ]
              : step === 1
                ? [
                    { text: "读 x2：0x100", w: 197, hue: "blue" },
                    { text: "符号扩展立即数 8", w: 197, hue: "yellow" },
                    { text: "有效地址 0x108", w: 198, hue: "sage" },
                  ]
                : [
                    { text: "内存[0x108] = 42", w: 197, hue: "blue" },
                    { text: "选择装载结果", w: 197, hue: "yellow" },
                    { text: "写入 x1 = 42", w: 198, hue: "sage" },
                  ]
          }
        />
        <Caption y={412}>
          {step === 0
            ? "操作码决定装载宽度与数据通路，寄存器编号不等于寄存器里的值"
            : step === 1
              ? "此时只知道该去哪里读，还没有把地址误当成装载的值"
              : "普通加法可直接写 ALU 结果；装载指令还必须等待存储返回"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        这条指令经过五段，重叠多条指令不会把它的五段凭空删掉
      </Caption>
    </>
  );
}

function Pipeline({ step }: { step: number }) {
  const count = step === 0 ? 1 : step === 1 ? 3 : 5;
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  return (
    <>
      <Heading
        title="把五级通路沿时间展开，硬件空档才看得见"
        sub="五条相互独立的指令；纵向是指令，横向是连续时钟周期"
      />
      <SlotTape
        x={155}
        y={112}
        cellH={30}
        cells={Array.from({ length: 9 }, (_, i) => ({
          text: `C${i + 1}`,
          w: 62,
          hue: "paper",
        }))}
      />
      {Array.from({ length: count }, (_, r) => (
        <g key={r}>
          <Caption x={99} y={187 + r * 55}>{`I${r + 1}`}</Caption>
          <SlotTape
            x={155 + r * 62}
            y={160 + r * 55}
            cellH={42}
            cells={stages.map((text, c) => ({
              text,
              w: 62,
              hue: step === 2 && r + c === 4 ? "sage" : "blue",
            }))}
          />
        </g>
      ))}
      {step === 0 && (
        <ArtifactWindow
          x={155}
          y={292}
          w={560}
          h={126}
          title="第一条还没写回，前段已经空出来了"
          hue="yellow"
        >
          <Caption x={435} y={351}>
            I1 到 ID 时，IF 已经可以给 I2 取指
          </Caption>
          <Caption x={435} y={395}>
            只等 I1 走完再取 I2，会浪费这些空档
          </Caption>
        </ArtifactWindow>
      )}
      {step === 1 && (
        <Caption y={417}>每条错开一个周期进入；三条独立指令在 C7 完成</Caption>
      )}
      <Caption y={474}>
        {step === 2
          ? "C5 同时占满五段；五条共用 9 周期，单条仍走 5 段"
          : "N 条独立指令的理想五级流水：N + 4 周期，短序列要计入填充与排空"}
      </Caption>
    </>
  );
}

function Hazards({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="分支在 EX 才发现猜错，年轻指令必须撤销"
          sub="预测顺序取指，实际跳转到 0x80；错误路径不能留下寄存器或内存变更"
        />
        <ArtifactWindow
          x={54}
          y={112}
          w={692}
          h={156}
          title="纠正发生的这个周期"
          hue="peach"
        >
          <SlotTape
            x={78}
            y={166}
            cells={[
              { text: "较老指令 · MEM", w: 161, hue: "sage" },
              { text: "分支 · EX", w: 161, hue: "yellow" },
              { text: "错误路径 · ID", w: 161, hue: "peach" },
              { text: "错误路径 · IF", w: 161, hue: "peach" },
            ]}
          />
          <Caption y={244}>保留较老工作；IF / ID 的年轻指令清空成气泡</Caption>
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 272],
            [400, 321],
          ]}
          label="重设取指地址"
        />
        <ArtifactWindow
          x={155}
          y={327}
          w={490}
          h={105}
          title="下一周期从正确目标重新供给"
          hue="sage"
        >
          <SlotTape
            x={180}
            y={377}
            cells={[
              { text: "PC ← 0x80", w: 220, hue: "blue" },
              { text: "正确指令进入 IF", w: 220, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
        <Caption y={474}>
          恢复越晚，已经花在错误路径上的取指与执行资源就越多
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title="ADD 先产生 42，SUB 才能算出 40"
        sub="ADD x1,x2,x3；SUB x4,x1,x5；x2=17，x3=25，x5=2"
      />
      <ArtifactWindow
        x={54}
        y={117}
        w={294}
        h={134}
        title="前条 · ADD 执行完毕"
        hue="blue"
      >
        <Caption x={201} y={180}>
          ALU：17 + 25 = 42
        </Caption>
        <Caption x={201} y={224}>
          x1 写回前，旧寄存器值仍为 7
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={452}
        y={117}
        w={294}
        h={134}
        title="后条 · SUB 即将执行"
        hue={step === 0 ? "peach" : "sage"}
      >
        <Caption x={599} y={180}>
          {step === 0 ? "若误用旧值：7 − 2 = 5" : "正确使用：42 − 2 = 40"}
        </Caption>
        <Caption x={599} y={224}>
          {step === 0
            ? "执行重叠不能破坏数据依赖"
            : "优先选择最近且已就绪的结果"}
        </Caption>
      </ArtifactWindow>
      {step === 0 ? (
        <VerdictBadge
          x={199}
          y={303}
          ok={false}
          text="结果还没准备好时，不能直接消费旧寄存器值"
        />
      ) : (
        <Arrow
          points={[
            [201, 255],
            [201, 306],
            [599, 306],
            [599, 255],
          ]}
          label="EX/MEM 的 42 直接转发"
        />
      )}
      <ArtifactWindow
        x={106}
        y={365}
        w={588}
        h={78}
        title={step === 0 ? "两种合法处理方式" : "转发也有赶不上的时刻"}
        hue="yellow"
      >
        <Caption y={420}>
          {step === 0
            ? "等待写回，或从中间流水寄存器转发已经产生的值"
            : "load 的结果到 MEM 末才回来；紧邻消费者到 EX 时可能仍需停一拍"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        先标出产生与消费的时刻，才能判断转发路径是否真的来得及
      </Caption>
    </>
  );
}

function CycleTable({ step }: { step: number }) {
  const stages = ["IF", "ID", "EX", "MEM", "WB"];
  const serial = step === 0;
  const width = serial ? 40 : 70;
  const start = serial ? 127 : 155;
  const cycles = serial ? 15 : 8;
  const rows =
    step === 2
      ? [
          ["IF", "ID", "EX", "MEM", "WB"],
          ["IF", "ID", "ID停", "EX", "MEM", "WB"],
          ["IF", "IF停", "ID", "EX", "MEM", "WB"],
        ]
      : [stages, stages, stages];
  return (
    <>
      <Heading
        title={
          serial
            ? "先不重叠：三条指令各走完整五段"
            : step === 1
              ? "独立指令错开进入：十五拍缩成七拍"
              : "load-use：冻结前段，并给 EX 插一个气泡"
        }
        sub={
          step === 2
            ? "I1：LW x1；I2：ADD 使用 x1；I3：后续独立指令；这里有 MEM→EX 转发"
            : "I1、I2、I3 相互独立，五段硬件分别可用"
        }
      />
      <SlotTape
        x={start}
        y={115}
        cellH={30}
        cells={Array.from({ length: cycles }, (_, i) => ({
          text: `${i + 1}`,
          w: width,
          hue: "paper",
        }))}
      />
      {rows.map((row, r) => (
        <g key={r}>
          <Caption x={78} y={207 + r * 78}>
            I{r + 1}
          </Caption>
          <SlotTape
            x={start + (serial ? r * 5 : r) * width}
            y={177 + r * 78}
            cellH={43}
            cells={row.map((text) => ({
              text,
              w: width,
              hue: text.includes("停")
                ? "peach"
                : r === 0
                  ? "blue"
                  : r === 1
                    ? "yellow"
                    : "sage",
            }))}
          />
        </g>
      ))}
      <ArtifactWindow
        x={94}
        y={423}
        w={612}
        h={48}
        title={
          serial
            ? "合计 15 周期"
            : step === 1
              ? "合计 7 周期 = 3 + 4"
              : "合计 8 周期 = 7 + 1 个气泡"
        }
        hue={step === 2 ? "peach" : "sage"}
      />
    </>
  );
}

const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch06-guide": [
    {
      label: "CPU通路与等待的四个问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch06-1": [
    { label: "装载指令取指与译码字段", render: () => <Datapath step={0} /> },
    { label: "基址和立即数形成有效地址", render: () => <Datapath step={1} /> },
    { label: "装载数据返回再写入寄存器", render: () => <Datapath step={2} /> },
  ],
  "cs-ch06-2": [
    { label: "一条指令经过五段的空档", render: () => <Pipeline step={0} /> },
    { label: "三条独立指令错开占用阶段", render: () => <Pipeline step={1} /> },
    { label: "五条流水九周期与填充排空", render: () => <Pipeline step={2} /> },
  ],
  "cs-ch06-3": [
    { label: "未写回结果与旧寄存器依赖", render: () => <Hazards step={0} /> },
    { label: "EXMEM转发结果赶上后条执行", render: () => <Hazards step={1} /> },
    {
      label: "分支猜错清空年轻指令并重设PC",
      render: () => <Hazards step={2} />,
    },
  ],
  "cs-ch06-4": [
    { label: "三条指令串行十五周期", render: () => <CycleTable step={0} /> },
    { label: "独立指令流水七周期", render: () => <CycleTable step={1} /> },
    { label: "loaduse冻结前段多用一拍", render: () => <CycleTable step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs06">
        <style>{`.golden-cs06 path[marker-end]{filter:none}.golden-cs06 text[font-size="10.5"],.golden-cs06 text[font-size="10.8"],.golden-cs06 text[font-size="11"],.golden-cs06 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
