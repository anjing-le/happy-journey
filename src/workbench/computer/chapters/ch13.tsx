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
import data from "./ch13.data.json";

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="发给远端服务器的请求，为什么帧里却写着网关 MAC？"
        sub="端到端交付与当前这一跳，各自使用不同的地址和边界"
      />
      <ArtifactWindow
        x={54}
        y={105}
        w={692}
        h={94}
        title="同一份数据，同时带着三种定位信息"
        hue="blue"
      >
        <SlotTape
          x={78}
          y={151}
          cellH={32}
          cells={[
            { text: "端口：交给应用", w: 214, hue: "yellow" },
            { text: "IP：跨网找端点", w: 214, hue: "sage" },
            { text: "MAC：找到本跳邻居", w: 214, hue: "blue" },
          ]}
        />
      </ArtifactWindow>
      <Card
        x={54}
        y={240}
        w={325}
        h={75}
        title="HTTP 的一条消息，等于一个 TCP 段吗？"
        sub="13.1 应用字节到逐层封装"
        hue="blue"
        onClick={() => select?.("cs-ch13-encap")}
      />
      <Card
        x={421}
        y={240}
        w={325}
        h={75}
        title="端口、序号、TTL，分别藏在哪些位里？"
        sub="13.2 真正的 TCP / IP / 以太网头"
        hue="yellow"
        onClick={() => select?.("cs-ch13-headers")}
      />
      <Card
        x={54}
        y={360}
        w={325}
        h={75}
        title="过路由器以后，到底哪些字节要改？"
        sub="13.3 本跳重封装与 TTL"
        hue="sage"
        onClick={() => select?.("cs-ch13-route")}
      />
      <Card
        x={421}
        y={360}
        w={325}
        h={75}
        title="小请求正常，大传输为什么会卡住？"
        sub="13.4 MTU、MSS 与路径反馈"
        hue="peach"
        onClick={() => select?.("cs-ch13-mtu")}
      />
      <Caption y={474}>
        先认清抓包位置与协议层，再解释看见的地址、长度和序号
      </Caption>
    </>
  );
}

function Encapsulation({ step }: { step: number }) {
  if (step === 2)
    return (
      <>
        <Heading
          title="以太网帧里装着 IP，IP 里装着 TCP 的一段字节"
          sub="这里使用明文 HTTP / TCP / IPv4；帧外壳面向本跳，而应用最终仍在远端"
        />
        <DiagramZone
          x={54}
          y={112}
          w={692}
          h={306}
          title="Ethernet · 源 MAC 本机 → 目标 MAC 网关"
          hue="blue"
        >
          <DiagramZone
            x={79}
            y={157}
            w={642}
            h={237}
            title="IPv4 · 10.0.0.8 → 203.0.113.9"
            hue="sage"
          >
            <DiagramZone
              x={104}
              y={204}
              w={592}
              h={165}
              title="TCP · 51514 → 80 · SEQ 1001"
              hue="yellow"
            >
              <ArtifactWindow
                x={129}
                y={253}
                w={542}
                h={91}
                title="负载 · HTTP 字节的一部分或多条消息"
                hue="paper"
              >
                <Caption y={311}>GET /photo HTTP/1.1 …</Caption>
              </ArtifactWindow>
            </DiagramZone>
          </DiagramZone>
        </DiagramZone>
        <Caption y={474}>
          接收端按外层类型与长度逐层拆开；TCP 不替 HTTP 保留消息边界
        </Caption>
      </>
    );
  return (
    <>
      <Heading
        title="应用先约定语义，TCP 再承接连续字节"
        sub="HTTP/1.1 通过起始行、头部和消息长度规则解释内容"
      />
      <ArtifactWindow
        x={54}
        y={112}
        w={692}
        h={149}
        title="应用写入的 HTTP 请求"
        hue="blue"
      >
        <Caption y={177}>GET /photo HTTP/1.1</Caption>
        <Caption y={216}>Host: example.com</Caption>
        <Caption y={246}>请求头以空行结束；正文按协议规则定界</Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 265],
          [400, 309],
        ]}
        label={step === 0 ? "连续字节写入" : "选取一段进行传输"}
      />
      <ArtifactWindow
        x={80}
        y={315}
        w={640}
        h={115}
        title={
          step === 0
            ? "TCP 发送缓冲 · 没有 HTTP 消息边界"
            : "TCP 段 · 基本头 20 B，选项另计"
        }
        hue="yellow"
      >
        <SlotTape
          x={104}
          y={367}
          cells={
            step === 0
              ? [
                  { text: "请求一的前半段", w: 197, hue: "blue" },
                  { text: "请求一的后半段", w: 197, hue: "blue" },
                  { text: "下一条消息 …", w: 198, hue: "sage" },
                ]
              : [
                  { text: "端口 / SEQ / ACK", w: 246, hue: "yellow" },
                  { text: "本次选中的连续字节", w: 346, hue: "blue" },
                ]
          }
        />
      </ArtifactWindow>
      <Caption y={474}>
        一次应用 write 可以被拆成多个段，多次 write 也可能一起进入一段
      </Caption>
    </>
  );
}

function Headers({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 0
            ? "TCP 基本头：五行 32 位，共 20 B"
            : step === 1
              ? "IPv4 基本头：路由看地址，也要处理 TTL"
              : "以太网：前 14 B 只解决当前这一跳"
        }
        sub={
          step < 2
            ? "每行 32 位，格宽按字段位宽分配；本页没有可变长度选项"
            : "目标 MAC 48 位 + 源 MAC 48 位 + 类型 16 位，共 112 位"
        }
      />
      <ArtifactWindow
        x={54}
        y={107}
        w={692}
        h={280}
        title={
          step === 0
            ? "TCP · 端口 51514 → 80"
            : step === 1
              ? "IPv4 · IHL = 5，基本头长 20 B"
              : "Ethernet II · EtherType 0x0800 表示 IPv4"
        }
        hue={step === 0 ? "yellow" : step === 1 ? "sage" : "blue"}
      >
        {step === 0 ? (
          <>
            <SlotTape
              x={78}
              y={151}
              cellH={32}
              cells={[
                { text: "源端口 51514 · 16 位", w: 322, hue: "yellow" },
                { text: "目标端口 80 · 16 位", w: 322, hue: "yellow" },
              ]}
            />
            <SlotTape
              x={78}
              y={194}
              cellH={32}
              cells={[{ text: "SEQ = 1001 · 32 位", w: 644, hue: "blue" }]}
            />
            <SlotTape
              x={78}
              y={237}
              cellH={32}
              cells={[{ text: "ACK = 5001 · 32 位", w: 644, hue: "sage" }]}
            />
            <SlotTape
              x={78}
              y={280}
              cellH={32}
              cells={[
                { text: "DO=5", w: 80, hue: "yellow" },
                { text: "保留 4 位", w: 80 },
                { text: "ACK / PSH · 标志 8 位", w: 162, hue: "peach" },
                { text: "接收窗口 · 16 位", w: 322, hue: "blue" },
              ]}
            />
            <SlotTape
              x={78}
              y={323}
              cellH={32}
              cells={[
                { text: "校验和 · 16 位", w: 322, hue: "sage" },
                { text: "紧急指针 · 16 位", w: 322 },
              ]}
            />
          </>
        ) : step === 1 ? (
          <>
            <SlotTape
              x={78}
              y={151}
              cellH={32}
              cells={[
                { text: "V=4", w: 80 },
                { text: "IHL=5", w: 80 },
                { text: "DSCP 6 位", w: 120 },
                { text: "ECN", w: 40 },
                { text: "总长度 · 16 位", w: 324, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={194}
              cellH={32}
              cells={[
                { text: "标识 ID · 16 位", w: 322 },
                { text: "DF", w: 60, hue: "peach" },
                { text: "片偏移 · 13 位", w: 262 },
              ]}
            />
            <SlotTape
              x={78}
              y={237}
              cellH={32}
              cells={[
                { text: "TTL 64 · 8 位", w: 161, hue: "yellow" },
                { text: "协议 6 · TCP", w: 161, hue: "blue" },
                { text: "首部校验和 · 16 位", w: 322, hue: "sage" },
              ]}
            />
            <SlotTape
              x={78}
              y={280}
              cellH={32}
              cells={[{ text: "源 IP 10.0.0.8 · 32 位", w: 644, hue: "blue" }]}
            />
            <SlotTape
              x={78}
              y={323}
              cellH={32}
              cells={[
                { text: "目标 IP 203.0.113.9 · 32 位", w: 644, hue: "sage" },
              ]}
            />
          </>
        ) : (
          <>
            <SlotTape
              x={78}
              y={157}
              cellH={49}
              cells={[
                { text: "目标 MAC · 网关 · 48 位", w: 276, hue: "blue" },
                { text: "源 MAC · 本机 · 48 位", w: 276, hue: "sage" },
                { text: "0800", w: 92, hue: "yellow" },
              ]}
            />
            <SlotTape
              x={78}
              y={247}
              cellH={37}
              cells={[
                {
                  text: "负载：一个 IP 包，长度由链路 MTU 约束",
                  w: 644,
                  hue: "sage",
                },
              ]}
            />
            <SlotTape
              x={78}
              y={323}
              cellH={32}
              cells={[
                { text: "帧尾 FCS · 32 位，用于检错", w: 644, hue: "peach" },
              ]}
            />
          </>
        )}
      </ArtifactWindow>
      <Caption y={434}>
        {step === 0
          ? "序号按字节计数；DO=5 表示头长 5×4=20 B，不是负载长度"
          : step === 1
            ? "TTL 递减时，IPv4 首部校验和也要更新；IP 校验不覆盖 TCP 负载"
            : "MTU 1,500 B 不包含这 14 B 头和 4 B FCS；前导码与帧间隔另算"}
      </Caption>
      <Caption y={474}>
        {step === 2
          ? "经过路由器，本跳 MAC 外壳会更换；端点 IP 在普通转发中保留"
          : "长度、校验、权限与连接状态共同决定数据能否被上交"}
      </Caption>
    </>
  );
}

function Routing({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          step === 2
            ? "把探测包初始 TTL 设为 1：在第一跳就到期"
            : "跨网请求先交网关，不直接寻找远端主机的 MAC"
        }
        sub="主机 A = 10.0.0.8，远端 B = 203.0.113.9；这里没有 NAT 与隧道"
      />
      <Card
        x={54}
        y={117}
        w={206}
        h={82}
        title="主机 A"
        sub="本地判断：目标不在同网段"
        hue="blue"
      />
      <Card
        x={297}
        y={117}
        w={206}
        h={82}
        title="路由器 R"
        sub={step === 2 ? "TTL 到期，丢弃探测包" : "查路由，转发到下一条链路"}
        hue="yellow"
      />
      <Card
        x={540}
        y={117}
        w={206}
        h={82}
        title="主机 B"
        sub="接收目的端点"
        hue="sage"
        dimmed={step === 2}
      />
      <Arrow
        points={[
          [264, 158],
          [293, 158],
        ]}
      />
      <Arrow
        points={[
          [507, 158],
          [536, 158],
        ]}
        muted={step === 2}
      />
      <ArtifactWindow
        x={80}
        y={278}
        w={640}
        h={131}
        title={
          step === 0
            ? "A → R：ARP 先取得网关 MAC"
            : step === 1
              ? "R → B：去掉旧链路外壳，按新链路重封装"
              : "R：不能再继续转发 TTL=0 的包"
        }
        hue={step === 2 ? "peach" : "blue"}
      >
        <SlotTape
          x={104}
          y={330}
          cells={[
            {
              text:
                step === 0
                  ? "MAC A → MAC R"
                  : step === 1
                    ? "MAC R → MAC B"
                    : "TTL 1 → 0",
              w: 197,
              hue: "blue",
            },
            { text: "IP A → IP B", w: 197, hue: "sage" },
            {
              text:
                step === 0
                  ? "TTL = 64"
                  : step === 1
                    ? "TTL = 63"
                    : "返回 ICMP 差错",
              w: 198,
              hue: step === 2 ? "peach" : "yellow",
            },
          ]}
        />
        <Caption y={393}>
          {step === 2
            ? "traceroute 逐次增加探测寿命，借各跳差错了解路径"
            : "源目端口与 TCP 数据通常不变；更换 MAC 并不等于更换端点 IP"}
        </Caption>
      </ArtifactWindow>
      <Caption y={474}>
        中间节点可能过滤或限速 ICMP；单跳不答时还要结合后续跳与端到端结果
      </Caption>
    </>
  );
}

function Mtu({ step }: { step: number }) {
  const mss = step === 2 ? 1240 : 1460;
  return (
    <>
      <Heading
        title="先扣掉真实头部，再决定一段能装多少应用字节"
        sub="无选项 IPv4 20 B + TCP 20 B；应用这次连续写入 4,000 B"
      />
      <ArtifactWindow
        x={54}
        y={111}
        w={692}
        h={127}
        title={
          step === 2
            ? "路径反馈：IP MTU 从 1,500 降到 1,280 B"
            : "当前链路：IP MTU 1,500 B"
        }
        hue={step === 2 ? "peach" : "blue"}
      >
        <SlotTape
          x={78}
          y={163}
          cells={[
            { text: "IP 20 B", w: 128, hue: "sage" },
            { text: "TCP 20 B", w: 128, hue: "yellow" },
            {
              text: `有效 MSS = ${mss.toLocaleString()} B`,
              w: 388,
              hue: "blue",
            },
          ]}
        />
        <Caption y={220}>
          以太网头与 FCS 不从 IP MTU 里再扣一次；TCP 选项则会额外占空间
        </Caption>
      </ArtifactWindow>
      {step > 0 ? (
        <>
          <Arrow
            points={[
              [400, 242],
              [400, 295],
            ]}
            label="按有效 MSS 分段"
          />
          <ArtifactWindow
            x={54}
            y={301}
            w={692}
            h={115}
            title="同一条应用字节流，分段边界可以改变"
            hue="sage"
          >
            <SlotTape
              x={78}
              y={353}
              cells={(step === 2
                ? [1240, 1240, 1240, 280]
                : [1460, 1460, 1080]
              ).map((v) => ({
                text: `${v.toLocaleString()} B`,
                w: (v / 4000) * 644,
                hue: "sage",
              }))}
            />
          </ArtifactWindow>
        </>
      ) : (
        <Card
          x={116}
          y={317}
          w={568}
          h={86}
          title="1,500 − 20 − 20 = 1,460 B"
          sub="4,000 B 不应被误当作一个巨大的 TCP 段直接发出"
          hue="yellow"
        />
      )}
      <Caption y={474}>
        {step === 2
          ? "DF 报文过大需要处理路径反馈；ICMP 被过滤时，可能出现小包通、大包卡"
          : "MTU 与 MSS 不同；隧道和额外选项都要计入实际可用预算"}
      </Caption>
    </>
  );
}
const lessons = data.lessons;
const pages: IllustrationPages = {
  "cs-ch13-index": [
    {
      label: "网络分层与字节边界的四个追问",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "cs-ch13-encap": [
    {
      label: "HTTP消息进入TCP连续发送字节",
      render: () => <Encapsulation step={0} />,
    },
    {
      label: "TCP为选中的字节加传输头",
      render: () => <Encapsulation step={1} />,
    },
    {
      label: "EthernetIPv4TCPHTTP逐层封装",
      render: () => <Encapsulation step={2} />,
    },
  ],
  "cs-ch13-headers": [
    { label: "TCP真实二十字节基本头位域", render: () => <Headers step={0} /> },
    { label: "IPv4真实二十字节基本头位域", render: () => <Headers step={1} /> },
    { label: "以太网地址类型与FCS字段", render: () => <Headers step={2} /> },
  ],
  "cs-ch13-route": [
    { label: "本机ARP取得跨网网关MAC", render: () => <Routing step={0} /> },
    { label: "路由器更换MAC并递减TTL", render: () => <Routing step={1} /> },
    { label: "初始寿命一的探测触发ICMP", render: () => <Routing step={2} /> },
  ],
  "cs-ch13-mtu": [
    { label: "MTU扣除真实IPTCP头得到MSS", render: () => <Mtu step={0} /> },
    { label: "四千字节分成三段", render: () => <Mtu step={1} /> },
    { label: "路径MTU降低后重新切段", render: () => <Mtu step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs13">
        <style>{`.golden-cs13 path[marker-end]{filter:none}.golden-cs13 text[font-size="10.5"],.golden-cs13 text[font-size="10.8"],.golden-cs13 text[font-size="11"],.golden-cs13 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
