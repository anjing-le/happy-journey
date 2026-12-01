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
import data from "./ch09.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="线程都还活着，为什么 CPU 只顾切来切去？"
        sub="先分清地址归谁、当前跑谁，以及谁只是正在等待"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="两种经常混淆的切换"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "系统调用：改变执行权限", w: 322, hue: "blue" },
            { text: "调度切换：换一份线程现场", w: 322, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="两个 0x4000，会写到同一块内存吗？"
        sub="9.1 进程映射与线程共享"
        hue="blue"
        onClick={() => select?.("cs-ch09-process")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="read 进入内核，是不是换了进程？"
        sub="9.2 受控入口、换栈与短读"
        hue="yellow"
        onClick={() => select?.("cs-ch09-syscall")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="暂停的线程凭什么还能接着算？"
        sub="9.3 PC、SP 与寄存器保存恢复"
        hue="sage"
        onClick={() => select?.("cs-ch09-switch")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="两颗核配八个计算线程，谁在排队？"
        sub="9.4 执行者、任务与有界队列"
        hue="peach"
        onClick={() => select?.("cs-ch09-threads")}
      />
      <Caption y={474}>
        状态切换、权限切换和地址空间切换，相关但不是同一件事
      </Caption>
    </>
  );
}

function AddressSpaces({ step }: { step: number }) {
  const kind = ["代码", "堆", "线程栈"][step],
    va = ["0x4000", "0x6000", "0x7F000"][step];
  return (
    <>
      <Heading
        title="虚拟地址的解释，先问当前属于哪个进程"
        sub="两份页表决定映射与访问权限；相同虚拟地址不自动构成共享"
      />
      {[0, 1].map((i) => (
        <ArtifactWindow
          key={i}
          x={54 + i * 372}
          y={112}
          w={320}
          h={141}
          title={`进程 ${i ? "B" : "A"} · PID ${i ? 202 : 101}`}
          hue={i ? "sage" : "blue"}
        >
          <SlotTape
            x={76 + i * 372}
            y={163}
            cells={["代码 RX", "堆 RW", "栈 RW"].map((text, j) => ({
              text,
              w: 92,
              hue: j === step ? "yellow" : "paper",
            }))}
          />
          <Caption x={214 + i * 372} y={236}>
            {kind}地址：{va}
          </Caption>
        </ArtifactWindow>
      ))}
      <Arrow
        points={[
          [214, 257],
          [214, 306],
        ]}
        label="页表 A"
      />
      <Arrow
        points={[
          [586, 257],
          [586, 306],
        ]}
        label="页表 B"
      />
      <ArtifactWindow
        x={54}
        y={312}
        w={320}
        h={111}
        title="物理内存中的落点"
        hue="blue"
      >
        <SlotTape
          x={76}
          y={363}
          cellH={35}
          cells={[
            {
              text: `页框 ${["0x12", "0x34", "0x56"][step]}`,
              w: 276,
              hue: "blue",
            },
          ]}
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={426}
        y={312}
        w={320}
        h={111}
        title="另一份实际存储"
        hue="sage"
      >
        <SlotTape
          x={448}
          y={363}
          cellH={35}
          cells={[
            {
              text: `页框 ${["0xA8", "0xB2", "0xC4"][step]}`,
              w: 276,
              hue: "sage",
            },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>
        {step === 2
          ? "同进程线程共享映射，各有执行栈；栈不是阻止同进程其他线程访问的隔离墙"
          : step === 1
            ? "想共享数据，需要建立共享映射，并另外约定同步"
            : "读、写、执行权限也由表项约束，地址能翻译不表示可以任意写入"}
      </Caption>
    </>
  );
}

function Syscall({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="read(3, 0x7F00, 4)：同一线程跨过权限边界"
        sub="用户态不能直接访问内核和设备；通过受控入口，交给内核校验与处理"
      />
      <DiagramZone
        x={50}
        y={110}
        w={700}
        h={136}
        title="用户空间 · T1"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={153}
          cells={[
            { text: "fd = 3", w: 161 },
            { text: "buf = 0x7F00", w: 161, hue: "blue" },
            { text: "count = 4", w: 161 },
            { text: "返回位置 PC 0x88", w: 161, hue: "yellow" },
          ]}
        />
        <Caption y={229}>
          {step === 2
            ? "用户缓冲得到 41 42，返回值 2；后两个字节不能当成本次新数据"
            : "用户栈上保留 main → read 的调用关系"}
        </Caption>
      </DiagramZone>
      {step > 0 && (
        <Arrow
          points={
            step === 1
              ? [
                  [250, 250],
                  [250, 306],
                ]
              : [
                  [550, 306],
                  [550, 250],
                ]
          }
          label={step === 1 ? "受控入口" : "恢复用户现场"}
        />
      )}
      <DiagramZone
        x={50}
        y={312}
        w={700}
        h={122}
        title="内核空间 · T1 的内核栈"
        hue="yellow"
        dimmed={step === 0}
      >
        <SlotTape
          x={78}
          y={355}
          cellH={34}
          cells={[
            { text: "保存用户 PC / SP / 标志", w: 322, hue: "blue" },
            {
              text:
                step === 2
                  ? "已读取 2 字节，准备返回"
                  : "校验 fd、用户指针与可写范围",
              w: 322,
              hue: step === 2 ? "sage" : "yellow",
            },
          ]}
        />
        <Caption y={419}>
          {step === 1
            ? "入口代码保存现场并使用内核栈；阻塞时才可能触发调度"
            : "返回受保护的用户执行位置，应用按实际字节数继续处理"}
        </Caption>
      </DiagramZone>
      <Caption y={474}>
        进入内核不等于换进程；read 请求 4 字节，也可以合法地只返回 2 字节
      </Caption>
    </>
  );
}

function Switch({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="暂停 T1，恢复 T2：先保存再装入另一份执行现场"
        sub="T1 与 T2 属于同一进程，地址空间共享；各自的 PC、SP 与寄存器现场不同"
      />
      <ArtifactWindow
        x={168}
        y={111}
        w={464}
        h={104}
        title={
          step === 0
            ? "CPU 正在执行 T1"
            : step === 1
              ? "入口保留的 T1 待存现场"
              : "CPU 恢复 T2 的执行现场"
        }
        hue={step === 1 ? "yellow" : "sage"}
      >
        <SlotTape
          x={191}
          y={163}
          cellH={33}
          cells={[
            { text: step === 2 ? "PC 0xB0" : "PC 0x80", w: 139, hue: "blue" },
            {
              text: step === 2 ? "SP 0x9F00" : "SP 0x7F00",
              w: 139,
              hue: "yellow",
            },
            { text: step === 2 ? "r1 = 17" : "r1 = 42", w: 140, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      {step === 1 && (
        <Arrow
          points={[
            [270, 219],
            [270, 265],
            [215, 265],
            [215, 307],
          ]}
          label="保存 T1"
        />
      )}
      {step === 2 && (
        <Arrow
          points={[
            [585, 307],
            [585, 265],
            [530, 265],
            [530, 219],
          ]}
          label="装入 T2"
        />
      )}
      <ArtifactWindow
        x={54}
        y={312}
        w={320}
        h={121}
        title="T1 · 内核任务结构 / 栈现场"
        hue="blue"
      >
        <Caption x={214} y={374}>
          {step === 0 ? "现场还在 CPU 中运行" : "PC 0x80 / SP 0x7F00 / r1 42"}
        </Caption>
        <Caption x={214} y={413}>
          {step === 0 ? "尚未暂停" : "从这里恢复时，接着 T1 的位置运行"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={426}
        y={312}
        w={320}
        h={121}
        title="T2 · 已保存的另一份现场"
        hue="sage"
      >
        <Caption x={586} y={374}>
          PC 0xB0 / SP 0x9F00 / r1 17
        </Caption>
        <Caption x={586} y={413}>
          {step === 2
            ? "已就绪并获调度，开始继续执行"
            : "只有进入可运行集合，才有机会被选择"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        跨进程还要切地址空间；地址空间标签可减少快表刷新，但切换后的缓存仍可能变冷
      </Caption>
    </>
  );
}

function Threads({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 2
            ? "把业务任务和执行线程分开，给等待明确上限"
            : "两个执行核心，不会因为多建线程就变成八个"
        }
        sub={
          step === 2
            ? "2 个 Worker 执行，8 个任务等待；再来的任务必须背压或拒绝"
            : "只比较可运行的计算线程，阻塞等待的线程此刻不占执行槽"
        }
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={105}
        title={
          step === 2
            ? "任务队列 · 容量 8"
            : step === 0
              ? "可运行线程 · 2 个"
              : "可运行线程 · 8 个"
        }
        hue={step === 1 ? "peach" : "blue"}
      >
        <SlotTape
          x={78}
          y={163}
          cellH={33}
          cells={Array.from({ length: step === 0 ? 2 : 8 }, (_, i) => ({
            text: `T${i + (step === 2 ? 3 : 1)}`,
            w: step === 0 ? 322 : 80,
            hue: step === 1 && i < 2 ? "yellow" : "blue",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [250, 220],
          [250, 294],
        ]}
      />
      <Arrow
        points={[
          [550, 220],
          [550, 294],
        ]}
      />
      <Card
        x={126}
        y={300}
        w={248}
        h={90}
        title={`Core 0 · ${step === 2 ? "Worker 1" : "T1"}`}
        sub={step === 2 ? "正在执行任务 T1" : "正在运行"}
        hue="sage"
      />
      <Card
        x={426}
        y={300}
        w={248}
        h={90}
        title={`Core 1 · ${step === 2 ? "Worker 2" : "T2"}`}
        sub={step === 2 ? "正在执行任务 T2" : "正在运行"}
        hue="sage"
      />
      {step === 2 ? (
        <VerdictBadge
          x={193}
          y={431}
          ok={false}
          text="新任务 T11：队列已满，入口返回明确过载反馈"
        />
      ) : (
        <Caption y={440}>
          {step === 0
            ? "两个核心各执行一条，暂无争核队列"
            : "其余六条只能等；轮转还会增加调度、缓存与栈空间成本"}
        </Caption>
      )}
      <Caption y={474}>
        线程池与任务队列分别设上限；把 I/O 等待与纯计算并发分开定额
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch09-index": [
    {
      label: "进程线程与执行切换的四个追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch09-process": [
    {
      label: "同虚拟代码地址的不同页框",
      render: () => <AddressSpaces step={0} />,
    },
    {
      label: "堆地址按进程页表独立映射",
      render: () => <AddressSpaces step={1} />,
    },
    {
      label: "线程栈与进程地址空间的真实边界",
      render: () => <AddressSpaces step={2} />,
    },
  ],
  "cs-ch09-syscall": [
    {
      label: "用户态准备read参数与返回位置",
      render: () => <Syscall step={0} />,
    },
    {
      label: "受控入口保存现场并使用内核栈",
      render: () => <Syscall step={1} />,
    },
    { label: "恢复用户态并按短读长度处理", render: () => <Syscall step={2} /> },
  ],
  "cs-ch09-switch": [
    { label: "CPU运行线程一的PCSP与寄存器", render: () => <Switch step={0} /> },
    { label: "保存暂停线程现场到内核结构", render: () => <Switch step={1} /> },
    { label: "恢复另一线程独立现场继续", render: () => <Switch step={2} /> },
  ],
  "cs-ch09-threads": [
    { label: "两条计算线程匹配两个执行槽", render: () => <Threads step={0} /> },
    { label: "八条可运行线程争两个核", render: () => <Threads step={1} /> },
    {
      label: "有界任务队列与固定执行者背压",
      render: () => <Threads step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs09">
        <style>{`.golden-cs09 path[marker-end]{filter:none}.golden-cs09 text[font-size="10.5"],.golden-cs09 text[font-size="10.8"],.golden-cs09 text[font-size="11"],.golden-cs09 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
