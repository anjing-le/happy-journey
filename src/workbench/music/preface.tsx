import type { Lesson } from "../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "./shared";

export const lesson: Lesson = {
  id: "mu-preface",
  title: "前言 · 把音乐拆开再听",
  scene: "mu-preface",
  isOverview: true,
  steps: [
    {
      title: "会听一首歌，已经是理解音乐的起点",
      lead: "先抓住能感受到的变化，再给它们准确的名字。",
      points: [
        { label: "声音", text: "高低、强弱、长短与音色可以分别观察。" },
        { label: "时间", text: "拍点、细分和分组让声音有了共同坐标。" },
        { label: "关系", text: "旋律横着走，和弦与声部一起组织纵深。" },
      ],
      takeaway: "重听熟悉的一段，每次只追踪一种变化，听清后再合起来。",
      anchor: "把两种维度接上",
    },
    {
      title: "横着跟时间，竖着听同时发生的关系",
      lead: "同一段音乐，可以在旋律和声部之间来回切换。",
      points: [
        { label: "横向", text: "追一条线的高低、节奏、重复与句尾。" },
        { label: "纵向", text: "在同一时刻听低音、和弦与旋律怎样搭配。" },
        { label: "回听", text: "一次只改一个条件，才容易听出机制。" },
      ],
      takeaway: "先哼最高声部，再哼低音，最后听两条线如何合在一起。",
      anchor: "带问题进入",
    },
    {
      title: "从现在最困惑的一件事开始",
      lead: "每条路线都先看具体结构，再把规律带回耳朵。",
      points: [
        { label: "认声音", text: "从波形和频谱分清高低、强弱与音色。" },
        { label: "稳时间", text: "从身体拍点接到谱面的时值与分组。" },
        { label: "听关系", text: "从音程与中心，走到和弦配置和声部。" },
      ],
      takeaway: "挑一条问题路线连读三页，再用一段熟悉旋律尝试复述。",
      anchor: "开始声音之旅",
    },
  ],
};

function Listen() {
  return (
    <>
      <Heading
        title="一段熟悉的旋律，藏着好几层同时发生的事"
        sub="先把注意力分别放到声音、时间与关系上"
      />
      <path
        d="M85 224 Q120 140 155 224 T225 224 T295 224 T365 224 T435 224 T505 224 T575 224 T645 224 T715 224"
        fill="none"
        stroke="#886eb0"
        strokeWidth={3}
      />
      {[105, 225, 345, 465, 585, 705].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={285}
            r={i % 3 === 0 ? 13 : 8}
            fill="#f5df98"
            stroke="#231f1d"
            strokeWidth={1.5}
          />
        </g>
      ))}
      <ArtifactWindow
        x={58}
        y={342}
        w={208}
        h={69}
        title="声音 · 是什么在响？"
        hue="blue"
      />
      <ArtifactWindow
        x={296}
        y={342}
        w={208}
        h={69}
        title="时间 · 何时开始结束？"
        hue="yellow"
      />
      <ArtifactWindow
        x={534}
        y={342}
        w={208}
        h={69}
        title="关系 · 朝哪里走？"
        hue="sage"
      />
      <Caption y={463}>不必先背完名词；从你已经能听到的区别开始</Caption>
    </>
  );
}

function Dimensions() {
  return (
    <>
      <Heading
        title="纵着是同时发声，横着是各自的去向"
        sub="三条不同颜色的线，在四个时刻组合成不同的和声"
      />
      {[140, 310, 480, 650].map((x, i) => (
        <g key={x}>
          <path
            d={`M${x} 128 V382`}
            stroke="#c5bdaf"
            strokeDasharray="5 6"
            strokeWidth={1.5}
          />
          <StepBadge x={x} y={109} num={i + 1} />
        </g>
      ))}
      <path
        d="M140 199 L310 174 L480 202 L650 161"
        fill="none"
        stroke="#5c93bf"
        strokeWidth={4}
      />
      <path
        d="M140 266 L310 266 L480 242 L650 266"
        fill="none"
        stroke="#886eb0"
        strokeWidth={4}
      />
      <path
        d="M140 329 L310 353 L480 329 L650 377"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={4}
      />
      {[199, 266, 329].map((y) => (
        <circle
          key={y}
          cx={140}
          cy={y}
          r={10}
          fill="#f5df98"
          stroke="#231f1d"
        />
      ))}
      <Arrow
        points={[
          [92, 187],
          [92, 340],
        ]}
      />
      <Arrow
        points={[
          [218, 410],
          [647, 410],
        ]}
      />
      <text x={176} y={448} fontSize={13}>
        先后：每条线怎样继续
      </text>
      <text x={400} y={474} textAnchor="middle" fontSize={13}>
        同一时刻的音，与前后时刻的连接，必须一起听
      </text>
    </>
  );
}

function Routes({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="带着你真正想听明白的问题进去"
        sub="四条入口互相连接，也可以随时从左侧目录换路线"
      />
      <Card
        x={58}
        y={118}
        w={318}
        h={104}
        title="为什么同一个音名有不同音色？"
        hue="blue"
        onClick={select ? () => select("mu-01-pitch") : undefined}
      />
      <Card
        x={424}
        y={118}
        w={318}
        h={104}
        title="音都对了，为什么总是合不齐？"
        hue="yellow"
        onClick={select ? () => select("mu-02-beat") : undefined}
      />
      <Card
        x={58}
        y={290}
        w={318}
        h={104}
        title="换个高度唱，还能认出原曲吗？"
        hue="sage"
        onClick={select ? () => select("mu-03-interval") : undefined}
      />
      <Card
        x={424}
        y={290}
        w={318}
        h={104}
        title="和弦相同，为什么伴奏差很多？"
        hue="lavender"
        onClick={select ? () => select("mu-04-chord") : undefined}
      />
      <Arrow
        points={[
          [380, 171],
          [419, 171],
        ]}
      />
      <Arrow
        points={[
          [217, 227],
          [217, 283],
        ]}
      />
      <Arrow
        points={[
          [583, 227],
          [583, 283],
        ]}
      />
      <Arrow
        points={[
          [380, 342],
          [419, 342],
        ]}
      />
      <Caption y={461}>先分开看见机制，再把声音放回连续的音乐里</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-preface": [
    { label: "从听觉直觉拆出声音时间与关系三层", render: () => <Listen /> },
    { label: "音乐横向声部与纵向同时关系的坐标", render: () => <Dimensions /> },
    {
      label: "四条真实可跳转的音乐学习路线",
      render: (_p, s) => <Routes select={s} />,
    },
  ],
};
