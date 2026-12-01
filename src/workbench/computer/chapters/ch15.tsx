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
  VerdictBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch15.data.json";
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="带宽够大，为什么还是慢？"
        sub="发送窗口、接收能力和共享链路，三个预算必须同时满足"
      />
      <ArtifactWindow
        x={54}
        y={107}
        w={692}
        h={88}
        title="新数据可发送量还要扣掉已经在途的字节"
        hue="blue"
      >
        <Caption y={166}>
          允许在途上限 = min（接收窗口 rwnd，拥塞窗口 cwnd）
        </Caption>
      </ArtifactWindow>
      <Card
        x={54}
        y={236}
        w={325}
        h={77}
        title="ACK 来了，哪一格才能重新使用？"
        sub="15.1 发送窗口与在途字节"
        hue="blue"
        onClick={() => select?.("cs-ch15-window")}
      />
      <Card
        x={421}
        y={236}
        w={325}
        h={77}
        title="应用读得慢，如何叫发送方停一停？"
        sub="15.2 接收缓存与零窗口"
        hue="yellow"
        onClick={() => select?.("cs-ch15-flowcontrol")}
      />
      <Card
        x={54}
        y={355}
        w={325}
        h={77}
        title="不知道链路多宽，怎样试着加速？"
        sub="15.3 慢启动与拥塞恢复"
        hue="sage"
        onClick={() => select?.("cs-ch15-congestion")}
      />
      <Card
        x={421}
        y={355}
        w={325}
        h={77}
        title="跨洋链路要放多少字节才能跑满？"
        sub="15.4 带宽时延积"
        hue="peach"
        onClick={() => select?.("cs-ch15-recovery")}
      />
      <Caption y={474}>
        接收方说“我装不下”，和网络说“路堵了”，需要完全不同的排查
      </Caption>
    </>
  );
}
function Window({ step }: { step: number }) {
  const start = step === 0 ? 100 : 200;
  return (
    <>
      <Heading
        title={
          [
            "400 B 窗口中，已有 300 B 在路上",
            "ACK 200 释放前一格，右边同时开放一格",
            "把新开放的两格填上，400 B 全部在途",
          ][step]
        }
        sub="每格 100 B；区间右端不包含在窗口内，ACK 指向下一个期望字节"
      />
      <DiagramZone
        x={step === 0 ? 160 : 240}
        y={126}
        w={320}
        h={119}
        title={`允许在途 [${start}, ${start + 400})`}
        hue="blue"
      />
      <SlotTape
        x={80}
        y={164}
        cellH={42}
        cells={Array.from({ length: 8 }, (_, i) => ({
          text: `${i * 100}…${i * 100 + 99}`,
          w: 80,
          hue:
            i < (step === 0 ? 1 : 2)
              ? "sage"
              : i < 4
                ? "blue"
                : i < (step === 0 ? 5 : 6)
                  ? step === 2
                    ? "blue"
                    : "yellow"
                  : "paper",
        }))}
      />
      <Caption y={277}>
        绿色：已确认　蓝色：已发送未确认　黄色：可发未发　白色：窗外
      </Caption>
      <ArtifactWindow
        x={54}
        y={310}
        w={692}
        h={109}
        title="同一发送缓冲区上的三个游标"
        hue="paper"
      >
        <SlotTape
          x={78}
          y={354}
          cellH={37}
          cells={[
            { text: `SND.UNA = ${start}`, w: 214, hue: "sage" },
            {
              text: `在途 ${step === 0 ? 300 : step === 1 ? 200 : 400} B`,
              w: 214,
              hue: "blue",
            },
            {
              text: `还能发 ${step === 0 ? 100 : step === 1 ? 200 : 0} B`,
              w: 214,
              hue: "yellow",
            },
          ]}
        />
      </ArtifactWindow>
      <Caption y={474}>
        ACK 推进左边界；确认前必须保留字节副本，不能把“已发”当作“已交付”
      </Caption>
    </>
  );
}
function Receiver({ step }: { step: number }) {
  const used = [2, 8, 3][step];
  return (
    <>
      <Heading
        title={
          [
            "缓存剩多少，就向发送方通告多少",
            "应用停止读取，八格最终全部占满",
            "应用读走 500 B，窗口才重新打开",
          ][step]
        }
        sub="接收缓存容量设为 800 B；每格 100 B，忽略额外协议管理开销"
      />
      <ArtifactWindow
        x={54}
        y={114}
        w={692}
        h={133}
        title="接收端缓存 · 内核已收、应用尚未读取"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={164}
          cellH={48}
          cells={Array.from({ length: 8 }, (_, i) => ({
            text: i < used ? "100 B" : "空位",
            w: 80,
            hue: i < used ? (step === 1 ? "peach" : "blue") : "paper",
          }))}
        />
      </ArtifactWindow>
      <BudgetBar
        x={80}
        y={307}
        w={640}
        h={42}
        title="接收窗口 rwnd"
        capLabel={`${800 - used * 100} B 可接收`}
        segments={[
          {
            label: "已占用",
            ratio: used * 12.5,
            hue: step === 1 ? "peach" : "blue",
          },
          { label: "可用空间", ratio: 100 - used * 12.5, hue: "sage" },
        ]}
      />
      <Card
        x={175}
        y={383}
        w={450}
        h={52}
        title={
          step === 1
            ? "rwnd = 0：暂停发送新数据，定期做窗口探测"
            : step === 2
              ? "应用 read → 空间释放 → 通告 rwnd = 500 B"
              : "rwnd = 600 B：接收方还能容纳六格"
        }
        hue={step === 1 ? "peach" : "sage"}
      />
      <Caption y={474}>
        零窗口先查接收端消费速度；它不等于链路拥塞，也不代表连接已经断开
      </Caption>
    </>
  );
}
function Congestion({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading
          title="还不知道网络能承受多少，先按反馈翻倍试探"
          sub="经典 Reno 推演：初始 cwnd 设为 1 MSS，慢启动阈值设为 8 MSS"
        />
        <DiagramZone
          x={54}
          y={114}
          w={692}
          h={308}
          title="每轮收到充分的新确认后，再发下一轮"
          hue="blue"
        >
          <BudgetBar
            x={90}
            y={166}
            w={620}
            h={32}
            title="RTT 1 · cwnd 1 MSS"
            segments={[
              { label: "1", ratio: 12.5, hue: "blue" },
              { label: "未开放", ratio: 87.5, hue: "muted" },
            ]}
          />
          <BudgetBar
            x={90}
            y={235}
            w={620}
            h={32}
            title="RTT 2 · cwnd 2 MSS"
            segments={[
              { label: "2", ratio: 25, hue: "blue" },
              { label: "未开放", ratio: 75, hue: "muted" },
            ]}
          />
          <BudgetBar
            x={90}
            y={304}
            w={620}
            h={32}
            title="RTT 3 · cwnd 4 MSS"
            segments={[
              { label: "4", ratio: 50, hue: "blue" },
              { label: "未开放", ratio: 50, hue: "muted" },
            ]}
          />
          <BudgetBar
            x={90}
            y={373}
            w={620}
            h={32}
            title="RTT 4 · cwnd 8 MSS，抵达阈值"
            segments={[{ label: "8 MSS", ratio: 100, hue: "yellow" }]}
          />
        </DiagramZone>
        <Caption y={474}>
          这里的初始值用于观察算法；实际初始窗口由协议约束与系统实现共同确定
        </Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading
          title="达到阈值后，增长从翻倍改为缓慢探路"
          sub="拥塞避免阶段：每个 RTT 约增加 1 MSS，而非每收到一个 ACK 就加 1 MSS"
        />
        <ArtifactWindow
          x={54}
          y={119}
          w={692}
          h={122}
          title="连续五轮充分确认，没有检测到拥塞"
          hue="sage"
        >
          <SlotTape
            x={78}
            y={166}
            cellH={46}
            cells={[8, 9, 10, 11, 12].map((n, i) => ({
              text: `${n} MSS`,
              sub: `RTT ${i + 4}`,
              w: 128,
              hue: i === 4 ? "yellow" : "sage",
            }))}
          />
        </ArtifactWindow>
        <BudgetBar
          x={80}
          y={315}
          w={640}
          h={43}
          title="当前 cwnd 12 MSS"
          capLabel="还必须受 rwnd 约束"
          segments={[{ label: "允许在途 12 MSS", ratio: 100, hue: "sage" }]}
        />
        <Caption y={423}>
          更快的发送必须由新的交付反馈支持，不能只按本地写入速度放量
        </Caption>
        <Caption y={474}>
          慢启动负责快速找到量级，拥塞避免负责接近共享链路的可用边界
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title="丢失反馈让窗口收敛，超时比重复确认更严厉"
        sub="设丢失前 FlightSize = 12 MSS，经典 Reno 收到三次重复 ACK"
      />
      <ArtifactWindow
        x={54}
        y={119}
        w={692}
        h={127}
        title="快速重传与快速恢复 · 按顺序观察窗口"
        hue="yellow"
      >
        <SlotTape
          x={78}
          y={168}
          cellH={44}
          cells={[
            { text: "ssthresh = 6", sub: "12 / 2", w: 214, hue: "yellow" },
            {
              text: "临时 cwnd = 9",
              sub: "阈值 + 3 MSS",
              w: 214,
              hue: "peach",
            },
            { text: "新 ACK 后 = 6", sub: "退出快速恢复", w: 214, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <DiagramZone
        x={54}
        y={296}
        w={692}
        h={126}
        title="重传超时 RTO 是另一条恢复路径"
        hue="peach"
      >
        <VerdictBadge
          x={85}
          y={330}
          ok={false}
          text="不能把所有丢包都画成窗口直接减半"
        />
        <Caption y={389}>
          超时后 cwnd 降为 1 MSS，重新慢启动；ssthresh 仍按在途量收敛
        </Caption>
      </DiagramZone>
      <Caption y={474}>
        区分三次重复 ACK 与 RTO；恢复动作不同，排查的链路信号也不同
      </Caption>
    </>
  );
}
function Pipe({ step }: { step: number }) {
  const bytes = [65536, 262144, 1250000][step],
    rate = (bytes * 8) / 0.1 / 1e6;
  return (
    <>
      <Heading
        title={
          [
            "链路很宽，窗口却只放得下 64 KiB",
            "窗口扩大四倍，在途字节增加四倍",
            "窗口装够一个 RTT 的数据，才有机会填满管道",
          ][step]
        }
        sub="设瓶颈 100 Mbit/s、RTT 100 ms、无丢包；忽略协议开销"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={107}
        title="带宽时延积 · 带宽先换成字节 / 秒"
        hue="blue"
      >
        <Caption y={173}>
          100000000 bit/s ÷ 8 × 0.1 s = 1250000 B = 1.25 MB
        </Caption>
      </ArtifactWindow>
      <BudgetBar
        x={80}
        y={288}
        w={640}
        h={52}
        title="一个 RTT 内需要持续在途的字节预算"
        capLabel={`${bytes.toLocaleString("en-US")} / 1250000 B`}
        segments={[
          {
            label: step === 2 ? "在途 1.25 MB" : "窗口可覆盖",
            ratio: bytes / 12500,
            hue: "blue",
          },
          { label: "未填满的管道", ratio: 100 - bytes / 12500, hue: "muted" },
        ]}
      />
      <Card
        x={144}
        y={383}
        w={512}
        h={56}
        title={`窗口 / RTT = ${rate.toFixed(2)} Mbit/s`}
        sub={
          step === 2
            ? "达到所设瓶颈；再加窗口不再提高该链路容量"
            : "带宽还有余量，却必须等待下一轮确认"
        }
        hue={step === 2 ? "sage" : "yellow"}
      />
      <Caption y={474}>
        MB 为十进制，KiB 为 1024 B；高时延链路还要检查窗口扩展与丢包
      </Caption>
    </>
  );
}
const pages: IllustrationPages = {
  "cs-ch15-index": [
    {
      label: "本章导读",
      canvas: "2d",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch15-window": [
    { label: "窗口边界", canvas: "2d", render: () => <Window step={0} /> },
    { label: "确认前移", canvas: "2d", render: () => <Window step={1} /> },
    { label: "填满在途", canvas: "2d", render: () => <Window step={2} /> },
  ],
  "cs-ch15-flowcontrol": [
    { label: "剩余容量", canvas: "2d", render: () => <Receiver step={0} /> },
    { label: "零窗口", canvas: "2d", render: () => <Receiver step={1} /> },
    { label: "读取重开", canvas: "2d", render: () => <Receiver step={2} /> },
  ],
  "cs-ch15-congestion": [
    { label: "慢启动", canvas: "2d", render: () => <Congestion step={0} /> },
    { label: "拥塞避免", canvas: "2d", render: () => <Congestion step={1} /> },
    { label: "快速恢复", canvas: "2d", render: () => <Congestion step={2} /> },
  ],
  "cs-ch15-recovery": [
    { label: "窗口不足", canvas: "2d", render: () => <Pipe step={0} /> },
    { label: "增加在途", canvas: "2d", render: () => <Pipe step={1} /> },
    { label: "填满管道", canvas: "2d", render: () => <Pipe step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs15">
        <style>{`.golden-cs15 path[marker-end]{filter:none}.golden-cs15 text[font-size="10.5"],.golden-cs15 text[font-size="10.8"],.golden-cs15 text[font-size="11"],.golden-cs15 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = {
  ...data,
  lessons: data.lessons,
  pages,
};
