import type { Lesson } from "../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  DiagramZone,
  StepBadge,
  SlotTape,
  type IllustrationPages,
  type SelectLesson,
} from "./shared";
function Dinner() {
  return (
    <>
      <Heading title="做饭最难的，不是又缺了一张菜谱" sub="同样写着炒香、煮软、调味适量，锅里的结果却常常不同" />
      <DiagramZone x={55} y={125} w={213} h={282} title="外焦内硬" hue="peach">
        <ellipse cx={161} cy={250} rx={71} ry={57} fill="#a35a43" stroke="#69503c" strokeWidth={3} />
        <ellipse cx={161} cy={250} rx={52} ry={38} fill="#f8e9b7" />
        <Caption x={161} y={375}>
          表面与中心不同步
        </Caption>
      </DiagramZone>
      <DiagramZone x={294} y={125} w={213} h={282} title="一锅菜变成汤" hue="blue">
        <path d="M320 258 Q399 234 480 258 V327 H320Z" fill="#bad6ec" />
        <ellipse cx={365} cy={243} rx={31} ry={17} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
        <ellipse cx={432} cy={256} rx={31} ry={17} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
        <Caption x={400} y={375}>
          出水赶过了蒸发
        </Caption>
      </DiagramZone>
      <DiagramZone x={533} y={125} w={213} h={282} title="酱汁油水分开" hue="yellow">
        <path d="M563 205 H716 V252 H563Z" fill="#f5df98" />
        <path d="M563 254 H716 V327 H563Z" fill="#bad6ec" />
        <Caption x={639} y={375}>
          小滴没有保持分散
        </Caption>
      </DiagramZone>
      <Caption y={460}>看懂锅里的变化，才知道下一步应该调哪个条件</Caption>
    </>
  );
}
function Chain() {
  return (
    <>
      <Heading
        title="从一团食材，到一口好吃，中间发生了什么"
        sub="加热、搅打与调味改变不同的部分，最后汇成完整的入口体验"
      />
      <Card x={67} y={117} w={180} h={64} title="热与水分" hue="peach" />
      <Card x={310} y={117} w={180} h={64} title="搅打与油水比" hue="sage" />
      <Card x={553} y={117} w={180} h={64} title="调味与挥发" hue="lavender" />
      <Arrow
        points={[
          [157, 181],
          [157, 246],
        ]}
      />
      <Arrow
        points={[
          [400, 181],
          [400, 246],
        ]}
      />
      <Arrow
        points={[
          [643, 181],
          [643, 246],
        ]}
      />
      <Card x={67} y={246} w={180} h={64} title="蛋白质 / 淀粉结构" hue="yellow" />
      <Card x={310} y={246} w={180} h={64} title="乳滴分散与稳定" hue="blue" />
      <Card x={553} y={246} w={180} h={64} title="基本味 / 香气" hue="lavender" />
      <Arrow
        points={[
          [157, 310],
          [157, 355],
          [326, 355],
          [326, 388],
        ]}
      />
      <Arrow
        points={[
          [400, 310],
          [400, 388],
        ]}
      />
      <Arrow
        points={[
          [643, 310],
          [643, 355],
          [474, 355],
          [474, 388],
        ]}
      />
      <Card x={259} y={388} w={282} h={62} title="整口：质地、香气和味道" hue="sage" />
      <Caption y={478}>用入口反馈倒查条件：下一次只改一个主要变量</Caption>
    </>
  );
}
function Doors({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading title="带着一个厨房困惑开始读" sub="从熟悉的失手进入，逐步把八种厨房判断连成日常本领" />
      <StepBadge x={56} y={143} num={1} />
      <Card
        x={78}
        y={111}
        w={300}
        h={64}
        title="外焦内硬：热怎样到中心？"
        hue="peach"
        onClick={() => select?.("fd-heat")}
      />
      <StepBadge x={420} y={143} num={2} />
      <Card
        x={442}
        y={111}
        w={300}
        h={64}
        title="蛋羹出水：哪种结构变了？"
        hue="yellow"
        onClick={() => select?.("fd-protein")}
      />
      <StepBadge x={56} y={237} num={3} />
      <Card
        x={78}
        y={205}
        w={300}
        h={64}
        title="油水分开：怎样稳住小滴？"
        hue="sage"
        onClick={() => select?.("fd-emulsion")}
      />
      <StepBadge x={420} y={237} num={4} />
      <Card
        x={442}
        y={205}
        w={300}
        h={64}
        title="汤不好喝：缺味还是缺香？"
        hue="lavender"
        onClick={() => select?.("fd-flavor")}
      />
      <StepBadge x={56} y={331} num={5} />
      <Card
        x={78}
        y={299}
        w={300}
        h={64}
        title="想脆想软：该煎烤还是煮蒸？"
        hue="yellow"
        onClick={() => select?.("fd-method-goal")}
      />
      <StepBadge x={420} y={331} num={6} />
      <Card
        x={442}
        y={299}
        w={300}
        h={64}
        title="手忙脚乱：先切什么、做什么？"
        hue="sage"
        onClick={() => select?.("fd-cut-size")}
      />
      <StepBadge x={56} y={425} num={7} />
      <Card
        x={78}
        y={393}
        w={300}
        h={64}
        title="生熟交接：安全吗、怎么存？"
        hue="blue"
        onClick={() => select?.("fd-cross")}
      />
      <StepBadge x={420} y={425} num={8} />
      <Card
        x={442}
        y={393}
        w={300}
        h={64}
        title="整餐怎么搭，下次怎么重做？"
        hue="lavender"
        onClick={() => select?.("fd-meal")}
      />
    </>
  );
}
export const lesson: Lesson = {
  id: "fd-preface",
  title: "前言 · 看懂锅里的变化",
  scene: "fd-preface",
  isOverview: true,
  steps: [
    {
      title: "用机制解释厨房里的反复失手",
      lead: "看见热、水与结构，才能更准确地改动作。",
      anchor: "连起变化链",
      points: [
        { label: "观察", text: "把外焦内硬、出水、分层说具体" },
        { label: "解释", text: "找出哪种物理或结构变化在主导" },
      ],
      takeaway: "下一次失败先记下现场状态，别只写火候不对。",
    },
    {
      title: "把操作和入口体验连成因果链",
      lead: "受热先改变结构，入口再给出反馈。",
      anchor: "选择厨房问题",
      points: [
        { label: "条件", text: "厚薄、装锅量和水量都能控制" },
        { label: "反馈", text: "出水、上色、软硬与香气值得分别记录" },
      ],
      takeaway: "一次试做只调整一个主要变量，更容易判断原因。",
    },
    {
      title: "从一个困惑，建立能迁移的判断",
      lead: "不背固定菜谱，也能看懂下一道菜。",
      anchor: "追踪一块土豆",
      points: [
        { label: "入口", text: "先解决最熟悉的一类厨房问题" },
        { label: "连读", text: "再把机制、方法、安全与整餐搭配连起来" },
      ],
      takeaway: "用同一道简单菜做对照，逐次验证读到的机制。",
    },
  ],
};
export const pages: IllustrationPages = {
  "fd-preface": [
    { label: "外焦出水与分层三个真实厨房困惑", render: () => <Dinner /> },
    { label: "热水结构口感与试味反馈因果链", render: () => <Chain /> },
    { label: "八个完整章节的可点击厨房问题入口", render: (_p, s) => <Doors select={s} /> },
  ],
};
