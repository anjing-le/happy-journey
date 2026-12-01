import type { Lesson } from "../types";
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
} from "./shared";

export const computerOverview: Lesson = {
  id: "cs-book-overview",
  title: "前言与学习地图",
  scene: "cs-book-overview",
  isOverview: true,
  steps: [
    {
      title: "业务代码能运行，资源账单却看不见",
      anchor: "贯通四层机制",
      lead: "慢查询、内存耗尽和连接积压，暴露的是不同层的限制。",
      points: [
        { label: "工作量", text: "输入放大，算法可能先把计算预算吃光" },
        { label: "等待", text: "缓存失效、缺页与网络往返使执行停下来" },
        { label: "排障", text: "先分清忙着计算，还是等资源与反馈" },
      ],
      takeaway: "先拆开计算、搬运与等待，再决定优化哪一层。",
    },
    {
      title: "一次请求，四类机制共同完成交付",
      anchor: "按问题选入口",
      lead: "算法组织数据，硬件执行，内核共享资源，网络交付字节。",
      points: [
        { label: "向下", text: "访问模式决定缓存搬运，指令最终由硬件执行" },
        { label: "向外", text: "内核安排 I/O，传输协议处理丢失与拥塞" },
        { label: "串起来", text: "上一层的选择，会放大或减轻下一层压力" },
      ],
      takeaway: "沿同一条数据路径理解机制，避免把四门课学成四堆名词。",
    },
    {
      title: "从手里的症状，进入最可能的机制",
      anchor: "观察规模增长",
      lead: "先选一个能验证的瓶颈假设，再逐层缩小范围。",
      points: [
        {
          label: "数据与内存",
          text: "输入增长查算法，工作集暴涨查布局与虚拟内存",
        },
        { label: "并发与网络", text: "线程卡住查调度锁，传输抖动查确认与窗口" },
        { label: "核验", text: "保持输入一致，对比改前改后的同一项指标" },
      ],
      takeaway: "不要同时改多层参数；用证据排除一个具体假设再继续。",
    },
  ],
};

function Opening() {
  return (
    <>
      <Heading
        title="代码跑通以后，真正的考题才开始"
        sub="一次查数据、一次分配、一次连接，都会碰到资源的边界"
      />
      <ArtifactWindow
        x={50}
        y={111}
        w={218}
        h={248}
        title="接口越来越慢"
        hue="peach"
      >
        <SlotTape
          x={68}
          y={165}
          cells={[
            { text: "1 千条", w: 90, hue: "sage" },
            { text: "10 万条", w: 90, hue: "peach" },
          ]}
        />
        <Caption x={159} y={248}>
          重复扫描，工作量暴涨
        </Caption>
        <Caption x={159} y={285}>
          加机器只延后规模墙
        </Caption>
        <Card
          x={68}
          y={311}
          w={180}
          h={32}
          title="先问：做了多少工作？"
          hue="yellow"
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={291}
        y={111}
        w={218}
        h={248}
        title="进程突然 OOM"
        hue="yellow"
      >
        <SlotTape
          x={309}
          y={165}
          cells={[
            { text: "活数据", w: 90, hue: "blue" },
            { text: "副本与缓存", w: 90, hue: "peach" },
          ]}
        />
        <Caption y={248}>对象活着，页也占着</Caption>
        <Caption y={285}>需要核对分配与回收</Caption>
        <Card
          x={309}
          y={311}
          w={180}
          h={32}
          title="先问：谁占着空间？"
          hue="yellow"
        />
      </ArtifactWindow>
      <ArtifactWindow
        x={532}
        y={111}
        w={218}
        h={248}
        title="连接端口耗尽"
        hue="blue"
      >
        <SlotTape
          x={550}
          y={165}
          cells={[
            { text: "短连接", w: 90, hue: "blue" },
            { text: "TIME_WAIT", w: 90, hue: "yellow" },
          ]}
        />
        <Caption x={641} y={248}>
          关闭后仍要保留状态
        </Caption>
        <Caption x={641} y={285}>
          协议时间影响资源周转
        </Caption>
        <Card
          x={550}
          y={311}
          w={180}
          h={32}
          title="先问：为何不能立刻复用？"
          hue="yellow"
        />
      </ArtifactWindow>
      <VerdictBadge
        x={111}
        y={415}
        ok
        text="把总耗时分成：计算 + 搬运 + 等待，再找最大的那一项"
      />
      <Caption y={476}>同样一个超时提示，下面可能是完全不同的机制</Caption>
    </>
  );
}

function Map({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="键 42，从程序里的值走到另一台机器"
        sub="四大件沿同一条路径咬合，点击任一层进入对应篇章"
      />
      <StepBadge x={75} y={135} num={1} />
      <Card
        x={108}
        y={107}
        w={255}
        h={72}
        title="算法：决定去哪里找"
        sub="键 42 → 哈希桶 → 对应记录"
        hue="sage"
        onClick={() => select?.("cs-ch01-guide")}
      />
      <Arrow
        points={[
          [368, 143],
          [436, 143],
        ]}
      />
      <StepBadge x={464} y={89} num={2} />
      <Card
        x={440}
        y={107}
        w={306}
        h={72}
        title="组成原理：把访问变成硬件动作"
        sub="load 地址 → 缓存行 → CPU 指令"
        hue="blue"
        onClick={() => select?.("cs-ch05-guide")}
      />
      <Arrow
        points={[
          [593, 183],
          [593, 268],
        ]}
      />
      <Card
        x={440}
        y={272}
        w={306}
        h={72}
        title="操作系统：共享并隔离资源"
        sub="地址映射 → 线程调度 → I/O"
        hue="yellow"
        onClick={() => select?.("cs-ch09-index")}
      />
      <StepBadge x={717} y={242} num={3} />
      <Arrow
        points={[
          [436, 308],
          [368, 308],
        ]}
      />
      <Card
        x={108}
        y={272}
        w={255}
        h={72}
        title="网络：交付有反馈的字节"
        sub="封装 → 发送 → 确认与重传"
        hue="peach"
        onClick={() => select?.("cs-ch13-index")}
      />
      <StepBadge x={75} y={300} num={4} />
      <ArtifactWindow
        x={77}
        y={405}
        w={646}
        h={66}
        title="性能问题往往跨层传播"
        hue="paper"
      >
        <Caption y={451}>
          一次多余全扫 → 更多缓存搬运 → 更长占用 → 请求排队 → 用户等待
        </Caption>
      </ArtifactWindow>
    </>
  );
}

function Routes({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="带着手里的问题进来，沿证据往下走"
        sub="四篇 · 十六章：可以顺着学，也可以先处理一个正在发生的困惑"
      />
      <Card
        x={55}
        y={115}
        w={690}
        h={66}
        title="接口越查越慢 → 先数比较，再查触页"
        sub="复杂度 → 数组与哈希 → B+ 页索引"
        hue="sage"
        onClick={() => select?.("cs-ch01-guide")}
      />
      <Card
        x={55}
        y={210}
        w={690}
        h={66}
        title="内存一路上涨 → 分清活数据、缓存与页映射"
        sub="存储层次 → 虚拟内存与缺页"
        hue="blue"
        onClick={() => select?.("cs-ch11-index")}
      />
      <Card
        x={55}
        y={305}
        w={690}
        h={66}
        title="并发增加却不出活 → 看谁在争、谁在切换"
        sub="进程线程 → 调度 → 锁竞争"
        hue="yellow"
        onClick={() => select?.("cs-ch10-index")}
      />
      <Card
        x={55}
        y={400}
        w={690}
        h={66}
        title="带宽还空着却传不快 → 看确认、窗口与丢包"
        sub="可靠传输 → 流量与拥塞控制"
        hue="peach"
        onClick={() => select?.("cs-ch15-index")}
      />
    </>
  );
}

export const pages: IllustrationPages = {
  "cs-book-overview": [
    { label: "业务代码的三类资源困境", render: () => <Opening /> },
    {
      label: "四大件的数据路径可点击学习地图",
      render: (_p, s) => <Map select={s} />,
    },
    {
      label: "按排障症状选择学习路线",
      render: (_p, s) => <Routes select={s} />,
    },
  ],
};
for (const group of Object.values(pages))
  for (const page of group) {
    const draw = page.render;
    page.render = (p, s) => (
      <g className="golden-cs-preface">
        <style>{`.golden-cs-preface path[marker-end]{filter:none}.golden-cs-preface text[font-size="10.5"],.golden-cs-preface text[font-size="10.8"],.golden-cs-preface text[font-size="11"],.golden-cs-preface text[font-size="11.2"]{font-size:11.5px}`}</style>
        {draw(p, s)}
      </g>
    );
  }
