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
  IsoActorPlatform,
  IsoCubeBlock,
  IsoFlow,
  StageLegend,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";
import data from "./ch16.data.json";
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="地址找到了、连接也通了，为什么系统还是撑不住？"
        sub="沿一次页面访问拆开定位、信任、计算、存储与渲染，扩容才不会把拥堵搬家"
      />
      <Card
        x={54}
        y={115}
        w={325}
        h={75}
        title="谁知道 example.com 的地址？"
        sub="16.1 递归查询与逐级委派"
        hue="blue"
        onClick={() => select?.("cs-ch16-dns")}
      />
      <Card
        x={421}
        y={115}
        w={325}
        h={75}
        title="怎么证明密钥属于我要找的服务器？"
        sub="16.2 TLS 1.3 的身份与密钥"
        hue="yellow"
        onClick={() => select?.("cs-ch16-tls")}
      />
      <Card
        x={54}
        y={230}
        w={325}
        h={75}
        title="一台机器到顶，加大还是加多？"
        sub="16.3 固定负载下的容量演进"
        hue="peach"
        onClick={() => select?.("cs-ch16-scale")}
      />
      <Card
        x={421}
        y={230}
        w={325}
        h={75}
        title="应用加了三台，数据库为何更堵？"
        sub="16.4 缓存、只读副本与静态分流"
        hue="sage"
        onClick={() => select?.("cs-ch16-storage")}
      />
      <Card
        x={170}
        y={354}
        w={460}
        h={75}
        title="响应回来以后，屏幕上的像素从哪来？"
        sub="16.5 连接复用、文档解析与布局绘制"
        hue="blue"
        onClick={() => select?.("cs-ch16-journey")}
      />
      <Caption y={474}>每层分别给出可核对的边界和预算，再把它们串成一条交付路径</Caption>
    </>
  );
}
function Dns({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "客户端把问题交给递归器，不自己追着每个区问",
            "根指向 com，com 再指向 example.com 的权威",
            "权威返回记录，递归器按剩余 TTL 缓存",
          ][step]
        }
        sub="无缓存时解析 A example.com；根与顶级域通常返回委派，不是最终业务地址"
      />
      <Card x={54} y={109} w={178} h={64} title="浏览器 / 系统" sub="请求 A example.com" hue="blue" />
      <Card
        x={312}
        y={109}
        w={178}
        h={64}
        title="递归解析器"
        sub={step === 2 ? "缓存 A · TTL 300 s" : "代替客户端继续查询"}
        hue="sage"
      />
      <Arrow
        points={[
          [235, 140],
          [304, 140],
        ]}
        label="递归请求"
      />
      <Card x={54} y={300} w={178} h={72} title="根区 ." sub="委派 com 的 NS" hue="yellow" />
      <Card x={312} y={300} w={178} h={72} title="顶级域 com" sub="委派 example.com" hue="yellow" dimmed={step === 0} />
      <Card x={568} y={300} w={178} h={72} title="权威服务器" sub="A 203.0.113.9" hue="blue" dimmed={step < 2} />
      <Arrow
        points={[
          [350, 180],
          [350, 223],
          [143, 223],
          [143, 292],
        ]}
        label="① 问根：com 去哪查？"
      />
      {step >= 1 && (
        <Arrow
          points={[
            [402, 180],
            [402, 292],
          ]}
          label="② 问 com"
        />
      )}
      {step === 2 && (
        <Arrow
          points={[
            [453, 180],
            [453, 223],
            [657, 223],
            [657, 292],
          ]}
          label="③ 问权威：A 记录？"
        />
      )}
      <ArtifactWindow
        x={54}
        y={403}
        w={692}
        h={48}
        title={
          step === 2
            ? "缓存命中后无需重走委派；TTL 到期再查，旧缓存不会同步消失"
            : "递归器保存委派线索，下一次查询可以从已有缓存继续"
        }
        hue="paper"
      />
      <Caption y={479}>地址修改先查权威，再查递归器剩余 TTL；别把缓存寿命当成全球同步开关</Caption>
    </>
  );
}
function Tls({ step }: { step: number }) {
  return (
    <>
      <Heading
        title={
          [
            "先交换密钥材料，双方独立算出共享秘密",
            "密钥协商不等于身份可信，还要证明证书私钥",
            "核对握手完整性，再交付受保护的 HTTP",
          ][step]
        }
        sub="TLS 1.3 完整握手；ServerHello 之后的服务器握手消息已加密"
      />
      <Card x={54} y={102} w={226} h={61} title="客户端" sub="目标主机 example.com" hue="blue" />
      <Card x={520} y={102} w={226} h={61} title="服务器" sub="证书绑定主机名与公钥" hue="sage" />
      <Arrow
        points={[
          [168, 199],
          [632, 222],
        ]}
        label="ClientHello · versions / key_share"
      />
      <Arrow
        points={[
          [632, 257],
          [168, 280],
        ]}
        label="ServerHello · 选择参数 / key_share"
      />
      {step === 0 ? (
        <ArtifactWindow x={54} y={324} w={692} h={107} title="两端通过密钥协商结果派生握手流量密钥" hue="yellow">
          <Caption y={383}>私钥不在网络传输；只拿到共享秘密，还不能证明对方身份</Caption>
        </ArtifactWindow>
      ) : step === 1 ? (
        <ArtifactWindow x={54} y={324} w={692} h={107} title="服务器 → 客户端 · 以下握手消息受握手密钥保护" hue="sage">
          <SlotTape
            x={78}
            y={371}
            cellH={38}
            cells={[
              { text: "Certificate", w: 214, hue: "blue" },
              { text: "CertificateVerify", w: 214, hue: "yellow" },
              { text: "Finished", w: 214, hue: "sage" },
            ]}
          />
        </ArtifactWindow>
      ) : (
        <ArtifactWindow x={54} y={324} w={692} h={107} title="客户端验证链、主机名、有效期、签名与 Finished" hue="sage">
          <SlotTape
            x={78}
            y={371}
            cellH={38}
            cells={[
              { text: "客户端 Finished", w: 320, hue: "sage" },
              { text: "加密的 HTTP 请求", w: 320, hue: "blue" },
            ]}
          />
        </ArtifactWindow>
      )}
      <Caption y={474}>
        {step === 1
          ? "CertificateVerify 证明持有证书私钥；Finished 绑定完整握手记录"
          : step === 2
            ? "0-RTT 早期数据可能被重放，不能直接用于扣款等不可重复操作"
            : "会话密钥来自协商与派生；HTTPS 不能以“能连上”替代证书校验"}
      </Caption>
    </>
  );
}
const point = (x: number, y: number): [number, number, number] => [
  (y - 280) / 25 + (x - 400) / (25 * Math.sqrt(3)),
  (y - 280) / 25 - (x - 400) / (25 * Math.sqrt(3)),
  0,
];
function Scaling({ step, paused }: { step: number; paused: boolean }) {
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          { label: "固定到达率", value: "3000 请求 / 秒" },
          {
            label: "计算预算",
            value: step === 0 ? "1200 / 秒" : step === 1 ? "2400 / 秒" : "3600 / 秒",
            tone: step === 2 ? "sage" : "yellow",
          },
          {
            label: "积压增长",
            value: step === 0 ? "+1800 / 秒" : step === 1 ? "+600 / 秒" : "0 / 秒",
            tone: step < 2 ? "peach" : "sage",
          },
        ]}
      />
      <Caption x={step === 2 ? 240 : 400} y={110}>
        {step === 0
          ? "设每台 4 vCPU 实例最多处理 1200 请求 / 秒"
          : step === 1
            ? "设 8 vCPU 达到 2400 / 秒，仍少于到达量"
            : "三台同规格实例，各分 1000 / 秒"}
      </Caption>
      <IsoActorPlatform
        x={0}
        y={0}
        originX={145}
        originY={270}
        unit={25}
        dx={2.4}
        dy={1.8}
        count={3}
        label="调用方 · 3000 / 秒"
      />
      {step < 2 ? (
        <>
          <IsoCubeBlock
            x={0}
            y={0}
            originX={550}
            originY={245}
            unit={25}
            dx={2}
            dy={2}
            dz={step === 0 ? 1.4 : 2.8}
            title="单个应用实例"
            glyph="cpu"
            spec={step === 0 ? "4 vCPU · 1200 / 秒" : "8 vCPU · 2400 / 秒"}
            loadPct={100}
            loadLabel="所设预算已满"
            tone="peach"
          />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(222, 294), point(502, 294)]}
            arrow
            active
            paused={paused}
            label="处理不及，等待不断积累"
          />
          <ArtifactWindow
            x={70}
            y={370}
            w={660}
            h={65}
            title={
              step === 0
                ? "排队 1 秒新增 1800；10 秒新增 18000（未设置拒绝与超时）"
                : "扩大单机只缓解部分差额；故障域与硬件天花板仍集中"
            }
            hue="peach"
          />
        </>
      ) : (
        <>
          <IsoCubeBlock
            x={0}
            y={0}
            originX={340}
            originY={250}
            unit={25}
            dx={2}
            dy={2}
            title="负载均衡"
            glyph="server"
            spec="健康检查 / 排空"
            tone="accent"
          />
          <IsoCubeBlock
            x={0}
            y={0}
            originX={650}
            originY={150}
            unit={25}
            dx={2}
            dy={2}
            title="应用 A"
            glyph="cpu"
            spec="1200 / 秒"
            loadPct={83}
            loadLabel="1000 / 1200"
            tone="sage"
          />
          <IsoCubeBlock
            x={0}
            y={0}
            originX={650}
            originY={280}
            unit={25}
            dx={2}
            dy={2}
            title="应用 B"
            glyph="cpu"
            spec="1200 / 秒"
            loadPct={83}
            loadLabel="1000 / 1200"
            tone="sage"
          />
          <IsoCubeBlock
            x={0}
            y={0}
            originX={650}
            originY={410}
            unit={25}
            dx={2}
            dy={2}
            title="应用 C"
            glyph="cpu"
            spec="1200 / 秒"
            loadPct={83}
            loadLabel="1000 / 1200"
            tone="sage"
          />
          <IsoFlow originY={280} unit={25} points={[point(222, 294), point(292, 294)]} arrow active paused={paused} />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(389, 269), point(490, 269), point(490, 175), point(602, 175)]}
            arrow
            active
            paused={paused}
          />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(389, 289), point(490, 289), point(490, 305), point(602, 305)]}
            arrow
            active
            paused={paused}
          />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(389, 309), point(475, 309), point(475, 435), point(602, 435)]}
            arrow
            active
            paused={paused}
          />
          <Caption x={230} y={411}>
            会话状态外置
          </Caption>
          <Caption x={230} y={439}>
            共享依赖另算预算
          </Caption>
        </>
      )}
      <StageLegend
        x={48}
        items={[
          { label: "请求流向", color: "#e9b176" },
          { label: "处理预算不是故障冗余", color: "#bdd2ab" },
        ]}
      />
    </>
  );
}
function Storage({ step, paused }: { step: number; paused: boolean }) {
  if (step === 3) return <StaticCache />;
  return (
    <>
      <MetricStrip
        x={48}
        items={[
          { label: "固定业务负载", value: "读 3000 + 写 100 / 秒" },
          {
            label: "主库需求",
            value: step === 0 ? "3100 次 / 秒" : step === 1 ? "400 次 / 秒" : "100 次 / 秒",
            tone: step === 0 ? "peach" : "sage",
          },
          { label: "数据库预算", value: "每实例 1000 次 / 秒" },
        ]}
      />
      <Caption y={109}>
        {step === 0
          ? "应用副本增加不改变总回源量；主库每秒多出 2100 次等待"
          : step === 1
            ? "缓存命中率设为 90%：2700 读命中，300 读未命中，100 写直达主库"
            : "300 次未命中读交给只读副本；100 次写仍留在主库"}
      </Caption>
      <IsoCubeBlock
        x={0}
        y={0}
        originX={160}
        originY={240}
        unit={25}
        dx={2}
        dy={2}
        title="应用副本群"
        glyph="server"
        spec="读 3000 / 写 100"
        tone="accent"
      />
      <IsoCubeBlock
        x={0}
        y={0}
        originX={640}
        originY={240}
        unit={25}
        dx={2}
        dy={2}
        title="主数据库"
        glyph="db"
        spec="写入 / 权威数据"
        loadPct={step === 0 ? 100 : step === 1 ? 40 : 10}
        loadLabel={step === 0 ? "需求 3100 > 1000" : step === 1 ? "400 / 1000" : "100 / 1000"}
        tone={step === 0 ? "peach" : "sage"}
      />
      {step === 0 ? (
        <IsoFlow
          originY={280}
          unit={25}
          points={[point(208, 266), point(592, 266)]}
          arrow
          active
          paused={paused}
          label="每个业务请求都回源"
        />
      ) : (
        <>
          <IsoCubeBlock
            x={0}
            y={0}
            originX={400}
            originY={170}
            unit={25}
            dx={2}
            dy={2}
            title="共享缓存"
            glyph="cache"
            spec="命中 2700 读 / 秒"
            tone="sage"
          />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(208, 235), point(282, 235), point(282, 195), point(352, 195)]}
            arrow
            active
            paused={paused}
            label="读先查缓存"
          />
          <IsoFlow
            originY={280}
            unit={25}
            points={[point(208, 273), point(592, 273)]}
            arrow
            active
            paused={paused}
            label="100 写 / 秒，直达主库"
          />
          {step === 1 ? (
            <IsoFlow
              originY={280}
              unit={25}
              points={[point(448, 195), point(532, 195), point(532, 236), point(592, 236)]}
              arrow
              active
              paused={paused}
              label="300 未命中读"
            />
          ) : (
            <>
              <IsoCubeBlock
                x={0}
                y={0}
                originX={400}
                originY={370}
                unit={25}
                dx={2}
                dy={2}
                title="只读副本"
                glyph="db"
                spec="读 300 / 秒"
                loadPct={30}
                loadLabel="300 / 1000"
                tone="sage"
              />
              <IsoFlow
                originY={280}
                unit={25}
                points={[point(448, 195), point(520, 195), point(520, 395), point(448, 395)]}
                arrow
                active
                paused={paused}
                label="未命中读"
              />
              <IsoFlow
                originY={280}
                unit={25}
                points={[point(640, 294), point(640, 406), point(448, 406)]}
                arrow
                active
                paused={paused}
                label="异步复制，有延迟"
              />
            </>
          )}
        </>
      )}
      {step < 2 && (
        <ArtifactWindow
          x={70}
          y={363}
          w={660}
          h={72}
          title={
            step === 0
              ? "分应用只能增加计算副本，不能自动增加共享数据库的处理量"
              : "写后更新 / 失效、热点并发回源与 TTL，必须一起设计"
          }
          hue={step === 0 ? "peach" : "yellow"}
        />
      )}
      <StageLegend
        x={48}
        items={[
          { label: "真实读写流量", color: "#e9b176" },
          { label: step === 2 ? "读后写一致性需另选路径" : "容量输入固定后比较机制", color: "#bdd2ab" },
        ]}
      />
    </>
  );
}
function StaticCache() {
  return (
    <>
      <Heading
        title="静态资源用版本 URL，把请求更早截在浏览器与边缘"
        sub="这一层分流的是 JS、CSS、图片；用户私有数据不能直接套公共缓存规则"
      />
      <Card x={54} y={112} w={178} h={64} title="浏览器缓存" sub="新鲜时不访问网络" hue="blue" />
      <Card x={312} y={112} w={178} h={64} title="CDN 边缘" sub="未命中才回源" hue="sage" />
      <Card x={568} y={112} w={178} h={64} title="资源源站" sub="提供版本化静态文件" hue="yellow" />
      <Arrow
        points={[
          [235, 143],
          [304, 143],
        ]}
        label="本地过期"
      />
      <Arrow
        points={[
          [493, 143],
          [560, 143],
        ]}
        label="边缘未命中"
      />
      <ArtifactWindow x={54} y={239} w={692} h={110} title="GET /app.a1b2.js · 内容变化时换 URL" hue="blue">
        <Caption y={304}>Cache-Control: public, max-age=31536000, immutable</Caption>
      </ArtifactWindow>
      <ArtifactWindow
        x={54}
        y={378}
        w={692}
        h={64}
        title="HTML 入口可用 no-cache + ETag 重新验证，以发现新的资源版本"
        hue="paper"
      />
      <Caption y={474}>缓存键、版本、失效与权限边界分别明确，才能避免“更快地返回旧内容”</Caption>
    </>
  );
}
function Journey({ step }: { step: number }) {
  if (step === 0)
    return (
      <>
        <Heading
          title="首个字节到达之前，先拆开每一段等待"
          sub="这里走 HTTPS over TCP；已有 DNS 缓存或连接时可以跳过相应阶段"
        />
        <ArtifactWindow
          x={54}
          y={111}
          w={692}
          h={123}
          title="浏览器网络面板 · 先看事件顺序，不给所有慢都贴后端标签"
          hue="blue"
        >
          <SlotTape
            x={78}
            y={159}
            cellH={42}
            cells={[
              { text: "① DNS", sub: "查地址", w: 128, hue: "blue" },
              { text: "② TCP", sub: "建字节流", w: 128, hue: "yellow" },
              { text: "③ TLS", sub: "身份与密钥", w: 128, hue: "sage" },
              { text: "④ 请求", sub: "发送 HTTP", w: 128, hue: "blue" },
              { text: "⑤ TTFB", sub: "等首字节", w: 128, hue: "peach" },
            ]}
          />
        </ArtifactWindow>
        <DiagramZone x={54} y={290} w={692} h={133} title="TTFB 也包含网络往返，不等于后端纯执行时间" hue="yellow">
          <SlotTape
            x={78}
            y={337}
            cellH={41}
            cells={[
              { text: "请求传播", w: 214, hue: "blue" },
              { text: "服务排队 / 执行", w: 214, hue: "peach" },
              { text: "首字节返回", w: 214, hue: "sage" },
            ]}
          />
        </DiagramZone>
        <Caption y={474}>按阶段找可避免的往返，再核对服务端 Trace，避免在错误的一层加机器</Caption>
      </>
    );
  if (step === 1)
    return (
      <>
        <Heading
          title="再次访问，省掉的可能是建连，也可能是整个响应正文"
          sub="连接复用、缓存新鲜命中和条件验证，是三个不同的节省位置"
        />
        <ArtifactWindow x={54} y={112} w={692} h={125} title="已有可用连接 · 不再重复 TCP / TLS 完整握手" hue="sage">
          <SlotTape
            x={78}
            y={160}
            cellH={43}
            cells={[
              { text: "现有 TLS 通道", w: 214, hue: "sage" },
              { text: "GET /page", w: 214, hue: "blue" },
              { text: 'If-None-Match: "v7"', w: 214, hue: "yellow" },
            ]}
          />
        </ArtifactWindow>
        <Arrow
          points={[
            [400, 250],
            [400, 288],
          ]}
          label="版本没变"
        />
        <ArtifactWindow x={54} y={310} w={692} h={112} title="304 Not Modified · 继续使用本地正文" hue="blue">
          <Caption y={372}>节省正文传输，不代表省掉了这次网络往返</Caption>
          <Caption y={403}>缓存仍新鲜时可直接命中，连条件请求也不必发送</Caption>
        </ArtifactWindow>
        <Caption y={474}>比较瀑布图时先分清首次访问与复用访问，否则会把缓存收益误当成服务器提速</Caption>
      </>
    );
  return (
    <>
      <Heading
        title="网络把字节交回来，浏览器还要把规则算成几何位置"
        sub="DOM 与样式共同决定布局；布局结果才继续进入绘制和合成"
      />
      <ArtifactWindow x={54} y={110} w={326} h={175} title="HTML · 文档结构" hue="blue">
        <Caption x={217} y={169}>
          &lt;main&gt;
        </Caption>
        <Caption x={217} y={207}>
          &lt;h1&gt;Hello&lt;/h1&gt;
        </Caption>
        <Caption x={217} y={245}>
          &lt;p&gt;网络之后还有渲染&lt;/p&gt;
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={420} y={110} w={326} h={175} title="CSS · 盒子规则" hue="yellow">
        <Caption x={583} y={169}>
          box-sizing: border-box
        </Caption>
        <Caption x={583} y={207}>
          width: 320px
        </Caption>
        <Caption x={583} y={245}>
          padding: 16px; border: 0
        </Caption>
      </ArtifactWindow>
      <Arrow
        points={[
          [217, 294],
          [217, 324],
        ]}
        label="构建 DOM"
      />
      <Arrow
        points={[
          [583, 294],
          [583, 324],
        ]}
        label="计算样式"
      />
      <DiagramZone x={54} y={346} w={692} h={97} title="布局：宽 320 px 的盒子，内容区宽 288 px" hue="sage">
        <SlotTape
          x={78}
          y={386}
          cellH={32}
          cells={[
            { text: "16", w: 52, hue: "yellow" },
            { text: "Hello · 内容宽 288 px", w: 536, hue: "sage" },
            { text: "16", w: 52, hue: "yellow" },
          ]}
        />
      </DiagramZone>
      <Caption y={474}>首字节快不等于首屏快；继续检查阻塞样式、脚本长任务、布局与绘制</Caption>
    </>
  );
}
const pages: IllustrationPages = {
  "cs-ch16-index": [{ label: "本章导读", canvas: "2d", render: (_p, s) => <Guide select={s} /> }],
  "cs-ch16-dns": [
    { label: "根区委派", canvas: "2d", render: () => <Dns step={0} /> },
    { label: "顶级域委派", canvas: "2d", render: () => <Dns step={1} /> },
    { label: "权威与缓存", canvas: "2d", render: () => <Dns step={2} /> },
  ],
  "cs-ch16-tls": [
    { label: "密钥协商", canvas: "2d", render: () => <Tls step={0} /> },
    { label: "证明身份", canvas: "2d", render: () => <Tls step={1} /> },
    { label: "握手确认", canvas: "2d", render: () => <Tls step={2} /> },
  ],
  "cs-ch16-scale": [
    { label: "单机积压", canvas: "iso", render: (p) => <Scaling step={0} paused={p} /> },
    { label: "垂直扩容", canvas: "iso", render: (p) => <Scaling step={1} paused={p} /> },
    { label: "水平分流", canvas: "iso", render: (p) => <Scaling step={2} paused={p} /> },
  ],
  "cs-ch16-storage": [
    { label: "共享瓶颈", canvas: "iso", render: (p) => <Storage step={0} paused={p} /> },
    { label: "热点缓存", canvas: "iso", render: (p) => <Storage step={1} paused={p} /> },
    { label: "读写分离", canvas: "iso", render: (p) => <Storage step={2} paused={p} /> },
    { label: "静态分流", canvas: "2d", render: () => <Storage step={3} paused /> },
  ],
  "cs-ch16-journey": [
    { label: "等待拆分", canvas: "2d", render: () => <Journey step={0} /> },
    { label: "复用与验证", canvas: "2d", render: () => <Journey step={1} /> },
    { label: "字节到像素", canvas: "2d", render: () => <Journey step={2} /> },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs16">
        <style>{`.golden-cs16 path[marker-end]{filter:none}.golden-cs16 text[font-size="10.5"],.golden-cs16 text[font-size="10.8"],.golden-cs16 text[font-size="11"],.golden-cs16 text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
export const chapter: ComputerChapterModule = { ...data, lessons: data.lessons, pages };
