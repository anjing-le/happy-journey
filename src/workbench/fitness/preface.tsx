import type { Lesson } from "../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  SlotTape,
  DiagramZone,
  type IllustrationPages,
  type SelectLesson,
} from "./shared";
export const lesson: Lesson = {
  id: "ft-preface",
  title: "前言与学习地图",
  scene: "ft-preface",
  isOverview: true,
  steps: [
    {
      title: "练得很累，却说不出哪里变好了",
      lead: "把目标、刺激和反馈连起来，才知道下一步怎么练。",
      anchor: "贯通训练过程",
      points: [
        { label: "目标", text: "先明确想改善的日常任务或身体能力" },
        { label: "过程", text: "动作、训练量与费力程度要分别看" },
        { label: "反馈", text: "用可比较的表现判断是否适应" },
      ],
      takeaway: "选一个可观察的目标，留下相近条件下的起点记录。",
    },
    {
      title: "从一轮训练，看到身体怎样适应",
      lead: "动作传递力量，剂量产生刺激，恢复后再看表现。",
      anchor: "选择当前问题",
      points: [
        { label: "当次", text: "控制动作与负担，完成当前能承担的任务" },
        { label: "后续", text: "恢复状态影响下一次能否稳定完成" },
        { label: "长期", text: "反复比较，再逐步增加合适的要求" },
      ],
      takeaway: "记录做了什么、有多费力、下一次表现如何。",
    },
    {
      title: "从眼前的问题，找到第一张机制图",
      lead: "可以从头阅读，也可以先解决当前最困惑的一件事。",
      anchor: "看训练专项性",
      points: [
        { label: "训练逻辑", text: "练什么会适应什么，何时才该增加要求" },
        { label: "动作与力量", text: "受力怎样改变，训练组怎样组织" },
        { label: "有氧", text: "如何识别强度，怎样积累一周活动" },
      ],
      takeaway: "先选一个问题，连续看完一个小节，再回到自己的记录。",
    },
  ],
};
function Start() {
  return (
    <>
      <Heading
        title="同样是健身，想解决的事可能完全不同"
        sub="先把一个愿望，换成一项能观察的任务"
      />
      <DiagramZone
        x={58}
        y={115}
        w={684}
        h={286}
        title="从感受走向可比较的目标"
        hue="paper"
      >
        <SlotTape
          x={84}
          y={168}
          cells={[
            { text: "想有劲", w: 190, hue: "yellow" },
            { text: "搬同一箱物品", w: 433, hue: "sage" },
          ]}
        />
        <SlotTape
          x={84}
          y={244}
          cells={[
            { text: "想不喘", w: 190, hue: "blue" },
            { text: "走同一段坡路", w: 433, hue: "sage" },
          ]}
        />
        <SlotTape
          x={84}
          y={320}
          cells={[
            { text: "想练得稳", w: 190, hue: "peach" },
            { text: "同一动作能控制全程", w: 433, hue: "sage" },
          ]}
        />
      </DiagramZone>
      <Caption y={460}>
        汗量、酸痛和一次体重变化，都不能独自替你验收这些目标
      </Caption>
    </>
  );
}
function Loop() {
  return (
    <>
      <Heading
        title="训练不是一个孤立的小时"
        sub="每次练习都接着生活状态，也影响下一次表现"
      />
      <Card
        x={72}
        y={116}
        w={238}
        h={79}
        title="选择想改善的任务"
        hue="yellow"
      />
      <Card
        x={487}
        y={116}
        w={238}
        h={79}
        title="安排动作与训练剂量"
        hue="blue"
      />
      <Arrow
        points={[
          [316, 155],
          [481, 155],
        ]}
      />
      <Card
        x={487}
        y={326}
        w={238}
        h={79}
        title="恢复与下一次表现"
        hue="sage"
      />
      <Card
        x={72}
        y={326}
        w={238}
        h={79}
        title="比较记录，调整安排"
        hue="lavender"
      />
      <Arrow
        points={[
          [606, 200],
          [606, 319],
        ]}
      />
      <Arrow
        points={[
          [480, 365],
          [317, 365],
        ]}
      />
      <Arrow
        points={[
          [191, 320],
          [191, 201],
        ]}
      />
      <Caption y={265}>目标决定选择，反馈决定下一次变化</Caption>
      <Caption y={461}>先建立规律和可完成的挑战，再考虑更复杂的技巧</Caption>
    </>
  );
}
function Map({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="带着手里的问题进入"
        sub="每张问题卡都通向一段完整的图解"
      />
      <Card
        x={58}
        y={116}
        w={324}
        h={112}
        title="越练越累，怎样才会进步？"
        hue="sage"
        onClick={select ? () => select("ft-ch01-specific") : undefined}
      />
      <Card
        x={418}
        y={116}
        w={324}
        h={112}
        title="同一重物，为什么换个位置更难？"
        hue="yellow"
        onClick={select ? () => select("ft-ch02-lever") : undefined}
      />
      <Card
        x={58}
        y={280}
        w={324}
        h={112}
        title="动作、组数和余力怎么区分？"
        hue="peach"
        onClick={select ? () => select("ft-ch03-patterns") : undefined}
      />
      <Card
        x={418}
        y={280}
        w={324}
        h={112}
        title="走多快、走多久，怎样判断？"
        hue="blue"
        onClick={select ? () => select("ft-ch04-intensity") : undefined}
      />
      <Caption y={461}>
        把一个小节读透，再选择一项能在下次练习中观察的变化
      </Caption>
    </>
  );
}
export const pages: IllustrationPages = {
  "ft-preface": [
    {
      label: "健身目标从感受变成可观察任务",
      canvas: "2d",
      render: () => <Start />,
    },
    { label: "目标训练恢复与反馈闭环", canvas: "2d", render: () => <Loop /> },
    {
      label: "四个训练问题的可点击入口",
      canvas: "2d",
      render: (_p, select) => <Map select={select} />,
    },
  ],
};
