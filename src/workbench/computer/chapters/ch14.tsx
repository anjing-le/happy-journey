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
import data from "./ch14.data.json";
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="能连上，为什么还会丢进度、关不掉、耗光端口？"
        sub="TCP 的每个状态，都要解释它在保护哪一段未完成的责任"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={90}
        title="两个方向，分别维护自己的字节序列"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={149}
          cellH={30}
          cells={[
            { text: "客户端 SEQ 1000", w: 320, hue: "blue" },
            { text: "服务器 SEQ 5000", w: 320, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={235}
        w={325}
        h={78}
        title="为什么要来回确认三次？"
        sub="14.1 初始序号与双方状态"
        hue="blue"
        onClick={() => select?.("cs-ch14-handshake")}
      />
      <Card
        x={421}
        y={235}
        w={325}
        h={78}
        title="后面的包到了，为什么 ACK 不动？"
        sub="14.2 连续前缀与缺口重传"
        hue="yellow"
        onClick={() => select?.("cs-ch14-retrans")}
      />
      <Card
        x={54}
        y={355}
        w={325}
        h={78}
        title="已经关了，为什么还要等？"
        sub="14.3 半关闭与 TIME_WAIT"
        hue="sage"
        onClick={() => select?.("cs-ch14-close")}
      />
      <Card
        x={421}
        y={355}
        w={325}
        h={78}
        title="每秒千次请求，会留下多少连接？"
        sub="14.4 创建速率与资源预算"
        hue="peach"
        onClick={() => select?.("cs-ch14-capacity")}
      />
      <Caption y={474}>
        把建立、传输、关闭分开看，才能对准真正积压的状态
      </Caption>
    </>
  );
}
function Handshake({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "先交出一个起点，等待对方确认",
            "对方同时确认我，也交出自己的起点",
            "最后一次 ACK，让服务器确认双方都已知道",
          ][step]
        }
        sub="SYN 各消耗一个序号；纯 ACK 不消耗序号"
      />
      <Card
        x={54}
        y={103}
        w={246}
        h={65}
        title="客户端"
        sub={
          step === 0
            ? "SYN_SENT"
            : step === 1
              ? "核对服务器序号"
              : "ESTABLISHED"
        }
        hue="blue"
      />
      <Card
        x={500}
        y={103}
        w={246}
        h={65}
        title="服务器"
        sub={step < 2 ? "SYN_RCVD" : "ESTABLISHED"}
        hue="sage"
      />
      <Arrow
        points={[
          [178, 207],
          [622, 235],
        ]}
        label="① SYN · SEQ 1000"
      />
      {step >= 1 && (
        <Arrow
          points={[
            [622, 282],
            [178, 310],
          ]}
          label="② SYN + ACK · SEQ 5000 · ACK 1001"
        />
      )}
      {step === 2 && (
        <Arrow
          points={[
            [178, 357],
            [622, 385],
          ]}
          label="③ ACK · SEQ 1001 · ACK 5001"
        />
      )}
      <Caption x={178} y={427}>
        发送序列从 1001 开始
      </Caption>
      <Caption x={622} y={427}>
        发送序列从 5001 开始
      </Caption>
      <Caption y={474}>
        {step === 2
          ? "TCP 建立只解决可靠字节流，TLS 验证和业务就绪还在后面"
          : "箭头向下表示时间推进；两条发送序列独立计数"}
      </Caption>
    </>
  );
}
function Retransmission({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "收到连续的 100 B，就确认下一个字节",
            "缺口后面的字节到了，也不能提前交付",
            "补齐缺口，累计确认一次越过所有缓存字节",
          ][step]
        }
        sub="每段 100 B；接收端保留乱序数据，但应用只读连续字节"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={112}
        title="发送序列 · 区间两端都包含"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={155}
          cellH={44}
          cells={[
            { text: "1001…1100", sub: "已收到", w: 160, hue: "sage" },
            {
              text: "1101…1200",
              sub: step === 0 ? "待发送" : step === 1 ? "丢失" : "重传收到",
              w: 160,
              hue: step === 1 ? "peach" : step === 2 ? "sage" : "paper",
            },
            {
              text: "1201…1300",
              sub: step === 0 ? "待发送" : step === 1 ? "乱序暂存" : "连续可读",
              w: 160,
              hue: step === 0 ? "paper" : "blue",
            },
            {
              text: "1301…1400",
              sub: step === 0 ? "待发送" : step === 1 ? "乱序暂存" : "连续可读",
              w: 160,
              hue: step === 0 ? "paper" : "blue",
            },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 238],
          [400, 273],
        ]}
        label={step === 1 ? "缺口挡住交付" : "按连续前缀确认"}
      />
      <ArtifactWindow
        x={54}
        y={294}
        w={692}
        h={116}
        title="接收端给出的可核对证据"
        hue={step === 1 ? "yellow" : "sage"}
      >
        <Caption y={354}>
          累计 ACK = {step === 2 ? "1401" : "1101"} · 应用可读{" "}
          {step === 2 ? "400" : "100"} B
        </Caption>
        <Caption y={390}>
          {step === 1
            ? "SACK 可报告 [1201, 1401) 已收到；仍缺 [1101, 1201)"
            : "累计确认号 = 下一个尚未连续收到的字节"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        {step === 1
          ? "这里仅两段乱序到达，不能直接断言已满足三次重复 ACK 的快速重传门槛"
          : "发送端只释放已确认的重传副本；超时与快速重传负责修补缺口"}
      </Caption>
    </>
  );
}
function Closing({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "我不再发了，不等于你也必须停下",
            "对方的数据收尾后，再关闭另一方向",
            "最后确认可能丢失，所以主动关闭方留下来",
          ][step]
        }
        sub="此时客户端下一个序号 1101，服务器下一个序号 5201；两端分别结束发送"
      />
      <Card
        x={54}
        y={102}
        w={246}
        h={64}
        title="客户端 · 主动关闭"
        sub={
          step === 0
            ? "FIN_WAIT_2"
            : step === 1
              ? "收到对端 FIN"
              : "TIME_WAIT · 2MSL"
        }
        hue="blue"
      />
      <Card
        x={500}
        y={102}
        w={246}
        h={64}
        title="服务器"
        sub={step === 0 ? "CLOSE_WAIT" : step === 1 ? "LAST_ACK" : "CLOSED"}
        hue="sage"
      />
      <Arrow
        points={[
          [178, 201],
          [622, 223],
        ]}
        label="① FIN · SEQ 1101"
      />
      <Arrow
        points={[
          [622, 258],
          [178, 280],
        ]}
        label="② ACK 1102 · 服务器仍可发送"
      />
      {step >= 1 && (
        <Arrow
          points={[
            [622, 315],
            [178, 337],
          ]}
          label="③ FIN · SEQ 5201"
        />
      )}
      {step === 2 && (
        <Arrow
          points={[
            [178, 372],
            [622, 394],
          ]}
          label="④ ACK 5202 · 可再次确认重传的 FIN"
        />
      )}
      <Caption y={441}>
        {step === 0
          ? "FIN 只关闭客户端发送方向；服务器的剩余数据还要由应用读完"
          : step === 1
            ? "ACK 与 FIN 可以合并，实际抓包不保证恰好四个包"
            : "等待旧重复报文消失，也为最终 ACK 丢失留下补救机会"}
      </Caption>
      <Caption y={474}>
        CLOSE_WAIT 长期积压先查应用 close；TIME_WAIT 多先查短连接创建速率
      </Caption>
    </>
  );
}
function Capacity({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "短连接不是瞬时消失，会留下状态存量",
            "十次请求共用一次连接，创建速率降到十分之一",
            "复用也必须有上限，否则等待会转移到应用内",
          ][step]
        }
        sub="容量设定：1000 请求 / 秒；关闭后的平均状态停留时间设为 60 秒"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={130}
        title={step === 0 ? "每个请求新建连接" : "同一连接复用 10 次请求"}
        hue="blue"
      >
        <SlotTape
          x={78}
          y={158}
          cellH={40}
          cells={[
            { text: "请求 1000 / 秒", w: 214, hue: "blue" },
            {
              text: step === 0 ? "新连接 1000 / 秒" : "新连接 100 / 秒",
              w: 214,
              hue: "yellow",
            },
            {
              text: step === 0 ? "状态存量 60000" : "状态存量 6000",
              w: 214,
              hue: step === 0 ? "peach" : "sage",
            },
          ]}
        />
        <Caption y={226}>平均存量 = 创建速率 × 平均停留时间</Caption>
      </ArtifactWindow>
      {step < 2 ? (
        <>
          <BudgetBar
            x={80}
            y={310}
            w={640}
            h={43}
            title="按 60000 个状态槽位观察占用"
            capLabel={step === 0 ? "60000 / 60000" : "6000 / 60000"}
            segments={[
              {
                label: step === 0 ? "60000" : "6000",
                ratio: step === 0 ? 100 : 10,
                hue: step === 0 ? "peach" : "sage",
              },
              { label: "可用余量", ratio: step === 0 ? 0 : 90, hue: "muted" },
            ]}
          />
          <Caption y={418}>
            60 秒是这里的容量输入，不是所有系统固定的 TCP 等待配置
          </Caption>
        </>
      ) : (
        <>
          <DiagramZone
            x={54}
            y={284}
            w={692}
            h={135}
            title="连接池与等待队列分别受限"
            hue="sage"
          >
            <SlotTape
              x={78}
              y={322}
              cellH={39}
              cells={[
                { text: "池上限 200 连接", w: 214, hue: "blue" },
                { text: "队列上限 8 请求", w: 214, hue: "yellow" },
                { text: "最多等待 100 ms", w: 214, hue: "peach" },
              ]}
            />
            <Caption y={398}>满额就退避或拒绝，让调用方看到背压</Caption>
          </DiagramZone>
        </>
      )}
      <Caption y={474}>
        分别核对端口、文件描述符、连接状态与队列，定位先到顶的资源
      </Caption>
    </>
  );
}
const pages: IllustrationPages = {
  "cs-ch14-index": [
    {
      label: "本章导读",
      canvas: "2d",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch14-handshake": [
    { label: "客户端 SYN", canvas: "2d", render: () => <Handshake step={0} /> },
    { label: "服务器回应", canvas: "2d", render: () => <Handshake step={1} /> },
    { label: "第三次确认", canvas: "2d", render: () => <Handshake step={2} /> },
  ],
  "cs-ch14-retrans": [
    {
      label: "连续前缀",
      canvas: "2d",
      render: () => <Retransmission step={0} />,
    },
    {
      label: "乱序缺口",
      canvas: "2d",
      render: () => <Retransmission step={1} />,
    },
    {
      label: "重传修补",
      canvas: "2d",
      render: () => <Retransmission step={2} />,
    },
  ],
  "cs-ch14-close": [
    { label: "单向关闭", canvas: "2d", render: () => <Closing step={0} /> },
    { label: "对端收尾", canvas: "2d", render: () => <Closing step={1} /> },
    { label: "等待保护", canvas: "2d", render: () => <Closing step={2} /> },
  ],
  "cs-ch14-capacity": [
    { label: "连接存量", canvas: "2d", render: () => <Capacity step={0} /> },
    { label: "复用摊薄", canvas: "2d", render: () => <Capacity step={1} /> },
    { label: "有界等待", canvas: "2d", render: () => <Capacity step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs14">
        <style>{`.golden-cs14 path[marker-end]{filter:none}.golden-cs14 text[font-size="10.5"],.golden-cs14 text[font-size="10.8"],.golden-cs14 text[font-size="11"],.golden-cs14 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = {
  ...data,
  lessons: data.lessons,
  pages,
};
