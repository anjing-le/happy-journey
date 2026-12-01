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
import data from "./ch10.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="大家都在等，是排队公平，还是已经谁也走不了？"
        sub="调度决定谁拿到核心；锁和资源依赖决定拿到以后能不能继续"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="把等待拆成两类"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "就绪：缺一个执行机会", w: 322, hue: "blue" },
            { text: "阻塞：缺一个事件或资源", w: 322, hue: "peach" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="长任务没跑完，短任务能先得到机会吗？"
        sub="10.1 时间片轮转的完整账单"
        hue="blue"
        onClick={() => select?.("cs-ch10-round")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="没见过的任务，凭什么先判它优先级？"
        sub="10.2 行为反馈、配额与防饿死"
        hue="sage"
        onClick={() => select?.("cs-ch10-mlfq")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="等锁时一直转，还是把核心让出去？"
        sub="10.3 自旋、睡眠与慢临界区"
        hue="yellow"
        onClick={() => select?.("cs-ch10-locks")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="两把锁，怎么让两条线程永久等对方？"
        sub="10.4 持有边、请求边与环路"
        hue="peach"
        onClick={() => select?.("cs-ch10-deadlock")}
      />
      <Caption y={474}>
        先查线程在等什么，再判断该调时间片、缩临界区，还是拆掉等待环
      </Caption>
    </>
  );
}

function RoundRobin({ step }: { step: number }) {
  const blocks = [
    ["A · 4 ms", 160],
    ["B · 2 ms", 80],
    ["C · 4 ms", 160],
    ["A · 4 ms", 160],
    ["A · 2 ms", 80],
  ] as const;
  return (
    <>
      <Heading
        title="4 ms 时间片：A 要 10 ms，B 要 2 ms，C 要 4 ms"
        sub="三个计算任务同时到达，初始队列 A → B → C；横向长度按实际运行时间分配"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={145}
        title="CPU 时间轴 · 总工作量 16 ms"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={164}
          cells={blocks.map(([text, w], i) => ({
            text,
            w,
            hue:
              step === 0
                ? i === 0
                  ? "yellow"
                  : "paper"
                : step === 1
                  ? [1, 2].includes(i)
                    ? "sage"
                    : "paper"
                  : i > 2
                    ? "sage"
                    : "paper",
          }))}
        />
        <SlotTape
          x={78}
          y={223}
          cellH={24}
          cells={["0–4", "4–6", "6–10", "10–14", "14–16"].map((text, i) => ({
            text,
            w: blocks[i][1],
            hue: "paper",
          }))}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 261],
          [400, 311],
        ]}
        label={
          step === 0
            ? "片用完入队尾"
            : step === 1
              ? "短任务先结束"
              : "剩余工作继续轮转"
        }
      />
      <ArtifactWindow
        x={105}
        y={317}
        w={590}
        h={116}
        title={
          step === 0
            ? "t = 4 ms · A 还剩 6 ms"
            : step === 1
              ? "t = 10 ms · B、C 已完成"
              : "t = 16 ms · A 也完成"
        }
        hue="sage"
      >
        <SlotTape
          x={129}
          y={368}
          cells={(step === 0
            ? ["B", "C", "A 剩 6 ms"]
            : step === 1
              ? ["A 剩 6 ms", "再跑 4 ms", "最后 2 ms"]
              : ["B 在 6 ms 完成", "C 在 10 ms 完成", "A 在 16 ms 完成"]
          ).map((text) => ({ text, w: 180, hue: "sage" }))}
        />
      </ArtifactWindow>
      <Caption y={474}>
        缩短时间片可降低首次响应等待，也会提高切换频率；真实耗时还要加上切换成本
      </Caption>
    </>
  );
}

function Feedback({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="先给一次快速机会，再用实际 CPU 消耗调整队列"
        sub="Q0 配额 2 ms、Q1 配额 4 ms、Q2 配额 8 ms；优先运行更高的就绪队列"
      />
      {["Q0 · 高 · 2 ms", "Q1 · 中 · 4 ms", "Q2 · 低 · 8 ms"].map((name, i) => (
        <ArtifactWindow
          key={i}
          x={66}
          y={111 + i * 100}
          w={668}
          h={78}
          title={name}
          hue={i === 0 ? "sage" : i === 1 ? "yellow" : "paper"}
        >
          <SlotTape
            x={230}
            y={146 + i * 100}
            cellH={31}
            cells={[
              {
                text: i === (step === 1 ? 1 : 0) ? "A · 计算任务" : "空",
                w: 236,
                hue: i === (step === 1 ? 1 : 0) ? "yellow" : "paper",
              },
              {
                text:
                  i === 0 && step === 0
                    ? "B · 短交互"
                    : i === 0 && step === 2
                      ? "C · 周期提升"
                      : i === 2 && step < 2
                        ? "C · 久等任务"
                        : "空",
                w: 236,
                hue: i === 0 ? "blue" : "paper",
              },
            ]}
          />
        </ArtifactWindow>
      ))}
      {step === 1 && (
        <Arrow
          points={[
            [182, 193],
            [182, 207],
          ]}
          label="A 用满 2 ms"
        />
      )}
      <ArtifactWindow
        x={86}
        y={425}
        w={628}
        h={48}
        title={
          step === 0
            ? "新任务先进入高队列；B 跑 1 ms 后可因 I/O 阻塞"
            : step === 1
              ? "A 累计用满 Q0 配额后降级；临时让出不重置预算"
              : "周期提升或等待老化，让低队列任务重新获得竞争机会"
        }
        hue={step === 2 ? "sage" : "paper"}
      />
    </>
  );
}

function Locks({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 0
            ? "持锁者在运行，等待者却把另一颗核用来反复读锁"
            : step === 1
              ? "把等待者挂起，另一颗核可以跑无关工作"
              : "持锁者自己等磁盘，排队线程也一起被拖住"
        }
        sub="两颗核，T1 先持锁，T2 需要同一临界区；锁的正确性与等待方式是两层问题"
      />
      <ArtifactWindow
        x={54}
        y={115}
        w={294}
        h={128}
        title="T1 · 持有锁 L"
        hue={step === 2 ? "peach" : "sage"}
      >
        <SlotTape
          x={78}
          y={167}
          cellH={35}
          cells={[
            {
              text: step === 2 ? "锁内等待 I/O · 5 ms" : "正在更新短小共享状态",
              w: 246,
              hue: step === 2 ? "peach" : "sage",
            },
          ]}
        />
        <Caption x={201} y={226}>
          {step === 2
            ? "不在 CPU 上运行，但锁还没释放"
            : "释放前，其他线程不能进入临界区"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={452}
        y={115}
        w={294}
        h={128}
        title="T2 · 申请锁 L"
        hue={step === 0 ? "yellow" : "blue"}
      >
        <SlotTape
          x={476}
          y={167}
          cellH={35}
          cells={[
            {
              text: step === 0 ? "自旋：重复检查 L" : "睡眠：加入锁等待队列",
              w: 246,
              hue: step === 0 ? "yellow" : "blue",
            },
          ]}
        />
        <Caption x={599} y={226}>
          {step === 0 ? "仍然占着 Core 1" : "释放时唤醒，醒来还要重新竞争"}
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [448, 178],
          [352, 178],
        ]}
        label="等待 L"
      />
      <ArtifactWindow
        x={80}
        y={315}
        w={640}
        h={118}
        title="同一段时间，核心拿来做什么"
        hue="paper"
      >
        <SlotTape
          x={104}
          y={367}
          cells={(step === 0
            ? ["Core 0：T1", "Core 1：T2 自旋", "等待越久浪费越多"]
            : step === 1
              ? ["Core 0：T1", "Core 1：T3 干活", "T2 被唤醒后再抢锁"]
              : ["T1：等待 I/O", "T2 / T4：等锁", "把慢 I/O 移到锁外"]
          ).map((text, i) => ({
            text,
            w: 197,
            hue: (step === 0 && i === 1) || step === 2 ? "peach" : "sage",
          }))}
        />
      </ArtifactWindow>
      <Caption y={474}>
        极短等待可能适合自旋；预计要阻塞时让出 CPU，并优先缩短持锁路径
      </Caption>
    </>
  );
}

function Deadlock({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 2
            ? "同一加锁顺序，禁止出现反向占有"
            : "T1 拿 A 等 B，T2 拿 B 还要 A"
        }
        sub="箭头从线程指向锁表示请求；从锁指向线程表示当前持有者"
      />
      <Card
        x={55}
        y={116}
        w={210}
        h={68}
        title="T1"
        sub={step === 2 ? "先 A，再 B" : "已拿 A，申请 B"}
        hue="blue"
      />
      <Card
        x={535}
        y={116}
        w={210}
        h={68}
        title="锁 B"
        sub={step === 2 ? "现在由 T1 持有" : "现在由 T2 持有"}
        hue="yellow"
      />
      <Card
        x={535}
        y={312}
        w={210}
        h={68}
        title="T2"
        sub={
          step === 2
            ? "没拿 B，只能先等 A"
            : step === 1
              ? "已拿 B，正在等待 A"
              : "已拿 B，准备申请 A"
        }
        hue="peach"
      />
      <Card
        x={55}
        y={312}
        w={210}
        h={68}
        title="锁 A"
        sub="现在由 T1 持有"
        hue="sage"
      />
      <Arrow
        points={[
          [160, 308],
          [160, 188],
        ]}
        label="持有"
      />
      <Arrow
        points={
          step === 2
            ? [
                [531, 150],
                [269, 150],
              ]
            : [
                [269, 150],
                [531, 150],
              ]
        }
        label={step === 2 ? "持有" : "请求 B"}
      />
      {step < 2 && (
        <Arrow
          points={[
            [640, 188],
            [640, 308],
          ]}
          label="持有"
        />
      )}
      {step > 0 && (
        <Arrow
          points={[
            [531, 346],
            [269, 346],
          ]}
          label="请求 A"
        />
      )}
      <ArtifactWindow
        x={66}
        y={425}
        w={668}
        h={49}
        title={
          step === 0
            ? "互斥占有 + 持有再等待，已有死锁所需的部分条件"
            : step === 1
              ? "再加不可强行剥夺与循环等待：形成谁也无法先释放的环"
              : "统一 A → B 申请顺序，破坏循环等待；拿不齐时也可释放后有限重试"
        }
        hue={step === 1 ? "peach" : "sage"}
      />
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch10-index": [
    {
      label: "调度与锁等待的可点击追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch10-round": [
    {
      label: "长任务耗尽四毫秒时间片回队尾",
      render: () => <RoundRobin step={0} />,
    },
    {
      label: "短任务完成后轮到后续任务",
      render: () => <RoundRobin step={1} />,
    },
    {
      label: "长任务完成剩余时间片的总账",
      render: () => <RoundRobin step={2} />,
    },
  ],
  "cs-ch10-mlfq": [
    { label: "新任务高队列与交互阻塞", render: () => <Feedback step={0} /> },
    {
      label: "累计配额耗尽后计算任务下降",
      render: () => <Feedback step={1} />,
    },
    { label: "周期提升防止低优先级饿死", render: () => <Feedback step={2} /> },
  ],
  "cs-ch10-locks": [
    { label: "等待锁的线程消耗另一核心自旋", render: () => <Locks step={0} /> },
    { label: "睡眠队列让核心运行其他工作", render: () => <Locks step={1} /> },
    { label: "锁内慢IO拖长所有等待者", render: () => <Locks step={2} /> },
  ],
  "cs-ch10-deadlock": [
    { label: "两个线程的持有与请求边", render: () => <Deadlock step={0} /> },
    { label: "反向请求形成完整死锁环", render: () => <Deadlock step={1} /> },
    { label: "统一加锁顺序消除反向占有", render: () => <Deadlock step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs10">
        <style>{`.golden-cs10 path[marker-end]{filter:none}.golden-cs10 text[font-size="10.5"],.golden-cs10 text[font-size="10.8"],.golden-cs10 text[font-size="11"],.golden-cs10 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
