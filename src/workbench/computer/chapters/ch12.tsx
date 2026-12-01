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
import data from "./ch12.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="文件只是原样发出去，CPU 为什么还在反复搬字节？"
        sub="先追字节经过谁，再追事件通知谁；数据路径与等待方式分别优化"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="两本开销账"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "数据：设备、内核与用户缓冲", w: 322, hue: "blue" },
            { text: "连接：关注集合与就绪事件", w: 322, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="read 热了就快，write 返回就落盘了吗？"
        sub="12.1 缓存命中与脏页回写"
        hue="blue"
        onClick={() => select?.("cs-ch12-pagecache")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="一次文件转发，到底哪两次要 CPU 复制？"
        sub="12.2 逐段追踪四次搬运"
        hue="yellow"
        onClick={() => select?.("cs-ch12-copies")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="不改内容，能不能让文件绕开用户缓冲？"
        sub="12.3 页引用与 sendfile"
        hue="sage"
        onClick={() => select?.("cs-ch12-sendfile")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="一千连接只有两个有事，还要全问一遍？"
        sub="12.4 select、epoll 与边沿排空"
        hue="peach"
        onClick={() => select?.("cs-ch12-epoll")}
      />
      <Caption y={474}>
        少搬字节、少扫空连接，分别改善带宽与事件处理；都不能代替背压
      </Caption>
    </>
  );
}

function Cache({ step }: { step: number }) {
  return (
    <>
      <Heading
        title="文件页在内核内存里，不等于已经稳定写到设备"
        sub="普通缓冲 I/O；文件页初始字节 41 42 43 44，对应 ASCII 的 A B C D"
      />
      <ArtifactWindow
        x={54}
        y={122}
        w={210}
        h={133}
        title="存储设备 · 文件页"
        hue={step === 0 ? "yellow" : "paper"}
      >
        <SlotTape
          x={72}
          y={177}
          cellH={35}
          cells={["41", "42", "43", "44"].map((text) => ({
            text,
            w: 43,
            hue: "paper",
          }))}
        />
        <Caption x={159} y={239}>
          {step === 2 ? "旧内容仍可能在设备上" : "ABCD"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={294}
        y={122}
        w={210}
        h={133}
        title="Page Cache · 内核页"
        hue={step === 2 ? "peach" : "sage"}
      >
        <SlotTape
          x={312}
          y={177}
          cellH={35}
          cells={(step === 0
            ? ["空", "空", "空", "空"]
            : step === 1
              ? ["41", "42", "43", "44"]
              : ["58", "59", "43", "44"]
          ).map((text) => ({
            text,
            w: 43,
            hue: step === 2 ? "peach" : "sage",
          }))}
        />
        <Caption y={239}>
          {step === 0
            ? "冷读：等待文件页"
            : step === 1
              ? "热读：复用缓存页"
              : "XYCD · 标记 dirty"}
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={534}
        y={122}
        w={210}
        h={133}
        title="应用缓冲"
        hue="blue"
      >
        <SlotTape
          x={552}
          y={177}
          cellH={35}
          cells={(step === 0
            ? ["空", "空", "空", "空"]
            : step === 1
              ? ["41", "42", "43", "44"]
              : ["58", "59", "—", "—"]
          ).map((text) => ({ text, w: 43, hue: "blue" }))}
        />
        <Caption x={639} y={239}>
          {step === 2 ? "写入 XY · 2 字节" : "read 的目标内存"}
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={
          step === 0
            ? [
                [268, 187],
                [290, 187],
              ]
            : step === 1
              ? [
                  [508, 187],
                  [530, 187],
                ]
              : [
                  [530, 187],
                  [508, 187],
                ]
        }
      />
      <ArtifactWindow
        x={80}
        y={326}
        w={640}
        h={113}
        title={
          step === 0
            ? "第一次读取先准备缓存页"
            : step === 1
              ? "同页再次读取，不再需要重复读设备"
              : "从偏移 0 写入两字节后，先更新内核页"
        }
        hue="yellow"
      >
        <Caption y={386}>
          {step === 0
            ? "设备读入 Page Cache，页可供多个文件读者复用"
            : step === 1
              ? "普通 read 仍把缓存字节复制到用户 buf，热读不是零复制"
              : "缓冲写返回后，脏页可稍后回写；需要持久性时调用同步接口"}
        </Caption>
        <Caption y={421}>
          {step === 2
            ? "fsync / fdatasync 的返回错误也要处理，不能只看 write 已返回"
            : "先区分冷读等设备与热读花在复制上的时间"}
        </Caption>
      </ArtifactWindow>
    </>
  );
}

function Copies({ step }: { step: number }) {
  const parts = [
    { x: 55, y: 133, w: 145, name: "设备", text: "文件页" },
    { x: 250, y: 133, w: 145, name: "页缓存", text: "内核字节" },
    { x: 445, y: 133, w: 145, name: "用户 buf", text: "应用副本" },
    { x: 445, y: 324, w: 145, name: "socket", text: "发送字节" },
    { x: 640, y: 324, w: 105, name: "网卡", text: "DMA 读" },
  ];
  return (
    <>
      <Heading
        title="read + write 转发：两个 CPU 复制夹在两次 DMA 之间"
        sub="跟踪冷文件原样发送；暖缓存可以省掉设备读入，但用户态中转仍在"
      />
      {parts.map((p, i) => (
        <ArtifactWindow
          key={p.name}
          x={p.x}
          y={p.y}
          w={p.w}
          h={87}
          title={p.name}
          hue={
            step === 0 && i < 3
              ? "blue"
              : step === 1 && [2, 3].includes(i)
                ? "yellow"
                : step === 2 && i > 2
                  ? "sage"
                  : "paper"
          }
        >
          <text
            x={p.x + p.w / 2}
            y={p.y + 62}
            textAnchor="middle"
            fontSize={12.5}
            fill="#5e6770"
          >
            {p.text}
          </text>
        </ArtifactWindow>
      ))}
      <Arrow
        points={[
          [204, 177],
          [246, 177],
        ]}
        label="DMA"
        muted={step !== 0}
      />
      <Arrow
        points={[
          [399, 177],
          [441, 177],
        ]}
        label="CPU"
        muted={step !== 0}
      />
      <Arrow
        points={[
          [517, 224],
          [517, 320],
        ]}
        label="CPU"
        muted={step !== 1}
      />
      <Arrow
        points={[
          [594, 367],
          [636, 367],
        ]}
        label="DMA"
        muted={step !== 2}
      />
      <StepBadge x={225} y={124} num={1} />
      <StepBadge x={420} y={124} num={2} />
      <StepBadge x={553} y={270} num={3} />
      <StepBadge x={615} y={315} num={4} />
      <ArtifactWindow
        x={65}
        y={306}
        w={310}
        h={113}
        title={
          step === 0
            ? "read：先设备，再到用户"
            : step === 1
              ? "write：用户再回到内核"
              : "发送：网卡取出排队字节"
        }
        hue="paper"
      >
        <Caption x={220} y={366}>
          {step === 0
            ? "① DMA 入页缓存，② CPU 复制给应用"
            : step === 1
              ? "③ CPU 将应用 buf 复制进 socket"
              : "④ 网卡 DMA 读取发送缓冲"}
        </Caption>
        <Caption x={220} y={401}>
          {step === 2
            ? "字节上链路仍受接收速度限制"
            : "不是每过一个箭头都算 CPU 复制"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        原样转发多出的用户 buf 往返，是 sendfile 想省掉的部分
      </Caption>
    </>
  );
}

function Sendfile({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading
          title="应用只负责转发，却把同一批字节带进带出"
          sub="不改写文件内容时，应用副本没有增加业务价值，却消耗 CPU 与内存带宽"
        />
        <ArtifactWindow
          x={54}
          y={123}
          w={692}
          h={133}
          title="传统转发的额外往返"
          hue="peach"
        >
          <SlotTape
            x={78}
            y={178}
            cells={[
              { text: "页缓存", w: 214, hue: "blue" },
              { text: "用户缓冲", w: 214, hue: "peach" },
              { text: "socket 缓冲", w: 214, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [185, 260],
            [185, 314],
            [400, 314],
            [400, 358],
          ]}
          label="两次 CPU 字节复制"
        />
        <Card
          x={139}
          y={364}
          w={522}
          h={76}
          title="应用只需说：从哪页、哪一段、发多少"
          sub="让字节留在内核，交接页的引用与范围"
          hue="sage"
        />
      </>
    );
  return (
    <>
      <Heading
        title="sendfile：内核发送队列接页引用，不接应用副本"
        sub="网卡支持 scatter-gather DMA 时，可沿页引用直接读取文件缓存字节"
      />
      <ArtifactWindow
        x={55}
        y={125}
        w={250}
        h={103}
        title="Page Cache · 文件页"
        hue="blue"
      >
        <SlotTape
          x={79}
          y={177}
          cellH={33}
          cells={[{ text: "41 42 43 44 …", w: 202, hue: "blue" }]}
        />
      </ArtifactWindow>
      <Card
        x={327}
        y={143}
        w={145}
        h={65}
        title="用户 buf"
        sub="不经过这里"
        hue="paper"
        dimmed
      />
      <ArtifactWindow
        x={495}
        y={125}
        w={250}
        h={103}
        title="socket · 内核发送队列"
        hue="sage"
      >
        <SlotTape
          x={519}
          y={177}
          cellH={33}
          cells={[{ text: "page 引用 + offset / count", w: 202, hue: "sage" }]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [230, 232],
          [230, 285],
          [620, 285],
          [620, 232],
        ]}
        label="交接页引用与范围"
      />
      <ArtifactWindow
        x={495}
        y={355}
        w={250}
        h={81}
        title="网卡 · 发送文件字节"
        hue={step === 2 ? "sage" : "paper"}
        dimmed={step === 1}
      >
        <Caption x={620} y={411}>
          按页描述符读取，沿链路发送
        </Caption>
      </ArtifactWindow>
      {step === 2 && (
        <Arrow
          points={[
            [140, 232],
            [140, 396],
            [491, 396],
          ]}
          label="DMA 直接读取页字节"
        />
      )}
      <Caption y={474}>
        {step === 1
          ? "待发送区域不能提前改写；保留页引用，直到相应字节被消费"
          : "仍需处理短发送、EAGAIN 与接收背压，不能让积压页无限增长"}
      </Caption>
    </>
  );
}

function Readiness({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 0
            ? "一千个描述符，只有 17 与 83 有数据"
            : "epoll：注册关注集，按就绪事件批次推进"
        }
        sub={
          step === 0
            ? "select 接收本轮集合并扫描；应用再从返回集合找出谁就绪"
            : "关注集合持续存在；就绪通知表示可以尝试 I/O，并不表示业务已处理完"
        }
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={125}
        title={
          step === 0
            ? "本轮 fd 集合 · 0 … 999"
            : "持久关注集 · 已注册 1,000 个 fd"
        }
        hue="blue"
      >
        <SlotTape
          x={78}
          y={164}
          cells={[
            "fd 0",
            "fd 1",
            "…",
            "fd 17",
            "…",
            "fd 83",
            "…",
            "fd 999",
          ].map((text, i) => ({
            text,
            w: 80,
            hue: [3, 5].includes(i) ? "sage" : step === 0 ? "yellow" : "paper",
          }))}
        />
      </ArtifactWindow>
      {step === 0 ? (
        <>
          <Arrow
            points={[
              [90, 280],
              [710, 280],
            ]}
            label="逐个检查 0 … 999"
          />
          <Card
            x={141}
            y={350}
            w={518}
            h={73}
            title="大部分连接空闲，仍要反复处理大集合"
            sub="集合传递、内核检查、应用遍历都要计费"
            hue="yellow"
          />
        </>
      ) : (
        <>
          <Arrow
            points={[
              [400, 241],
              [400, 300],
            ]}
            label="事件进入就绪集合"
          />
          <ArtifactWindow
            x={105}
            y={306}
            w={590}
            h={125}
            title={
              step === 1
                ? "epoll_wait 返回两个就绪事件"
                : "边沿触发 · fd 17 设为非阻塞"
            }
            hue="sage"
          >
            <SlotTape
              x={129}
              y={357}
              cellH={34}
              cells={
                step === 1
                  ? [
                      { text: "fd 17", w: 270, hue: "sage" },
                      { text: "fd 83", w: 272, hue: "sage" },
                    ]
                  : [
                      { text: "read → 数据", w: 180, hue: "blue" },
                      { text: "继续 read → EAGAIN", w: 180, hue: "yellow" },
                      { text: "fd 83 仍待处理", w: 182, hue: "sage" },
                    ]
              }
            />
            <Caption y={416}>
              {step === 1
                ? "注册集可由树等结构管理，就绪列表避免每轮把全部空闲项交给应用"
                : "read(fd, buf, n > 0)：0 为接收 EOF，EAGAIN 为暂时无数据"}
            </Caption>
          </ArtifactWindow>
        </>
      )}
      <Caption y={474}>
        {step === 2
          ? "对端关写仍可能等响应；按协议处理半关闭与待发数据，再决定何时关闭连接"
          : "就绪回调里避免阻塞；忙业务交给受控工作队列，事件循环继续收发"}
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch12-index": [
    {
      label: "字节搬运与连接就绪的四个追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch12-pagecache": [
    { label: "冷文件读入内核页缓存", render: () => <Cache step={0} /> },
    { label: "热读复用页缓存仍复制到用户", render: () => <Cache step={1} /> },
    {
      label: "缓冲写先标脏后回写并检查同步错误",
      render: () => <Cache step={2} />,
    },
  ],
  "cs-ch12-copies": [
    { label: "设备DMA加CPU复制完成read", render: () => <Copies step={0} /> },
    { label: "用户到socket的第二次CPU复制", render: () => <Copies step={1} /> },
    { label: "网卡DMA完成传统四段搬运", render: () => <Copies step={2} /> },
  ],
  "cs-ch12-sendfile": [
    { label: "原样发送仍有用户缓冲往返", render: () => <Sendfile step={0} /> },
    { label: "发送队列接收页引用与范围", render: () => <Sendfile step={1} /> },
    { label: "支持的DMA路径直接读页缓存", render: () => <Sendfile step={2} /> },
  ],
  "cs-ch12-epoll": [
    { label: "select扫描一千描述符集合", render: () => <Readiness step={0} /> },
    {
      label: "持久关注集形成就绪事件批次",
      render: () => <Readiness step={1} />,
    },
    {
      label: "非阻塞边沿触发排空或自行续排",
      render: () => <Readiness step={2} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs12">
        <style>{`.golden-cs12 path[marker-end]{filter:none}.golden-cs12 text[font-size="10.5"],.golden-cs12 text[font-size="10.8"],.golden-cs12 text[font-size="11"],.golden-cs12 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
