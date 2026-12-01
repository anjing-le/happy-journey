import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  ArtifactWindow,
  DiagramZone,
  SlotTape,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "mu-07-guide",
    title: "本章导读",
    scene: "mu-07-guide",
    isOverview: true,
    steps: [
      {
        title: "看懂谱以后，怎样让耳朵与手跟上？",
        lead: "先建立想要的声音，再把读谱与动作分层练准。",
        points: [
          { label: "内听", text: "先在心里预想走向，再用实际声音核对。" },
          { label: "读谱", text: "音高、节奏与表达可先分开，再重新合起来。" },
          { label: "练习", text: "每轮设具体目标，用结果决定下一次怎么练。" },
        ],
        takeaway: "开始前先说清这轮要听准哪一件事，结束后核对它是否改善。",
        anchor: "先在心里唱",
      },
    ],
  },
  {
    id: "mu-07-aural",
    title: "7.1 内听与视唱",
    scene: "mu-07-aural",
    steps: [
      {
        title: "先在心里接下一个音，再真正唱出来",
        lead: "内听让音符先变成预期声音，而不只是一串指法。",
        points: [
          { label: "准备", text: "确定起音、速度与中心，默看旋律走向。" },
          { label: "预想", text: "跟着拍点在心里唱，停在指定位置仍继续计数。" },
          { label: "核对", text: "再唱或演奏，比较实际声音与预想是否相符。" },
        ],
        takeaway: "先用很短的一句做默唱与实唱交替，别一开始就追求整曲。",
        anchor: "给跳进搭参照",
      },
      {
        title: "跳进找不到时，先借熟悉的音阶关系搭桥",
        lead: "在调性练习中，音级可帮助把音程放回中心。",
        points: [
          { label: "桥梁", text: "从 C 到 G，可先唱 C–D–E–F–G 再省去中间音。" },
          { label: "落点", text: "保留对 G 的预想，再直接唱 C–G。" },
          { label: "迁移", text: "换调后关系可以保留，起音需要重新定位。" },
        ],
        takeaway: "难唱的跳进先用已知音级连到目标，再逐步去掉辅助音。",
        anchor: "把听到的写下",
      },
      {
        title: "听记先抓时间与轮廓，再把音高补具体",
        lead: "几轮各抓一层，比一边听一边猜所有音更清楚。",
        points: [
          { label: "节奏", text: "先记起音位置、长短与休止。" },
          { label: "轮廓", text: "标上行、下行、重复与明显跳进。" },
          {
            label: "校准",
            text: "借中心、骨干音与已知音程细化，最后整体回听。",
          },
        ],
        takeaway: "短句听记先画细分点阵与高低线，再逐个落到音名或音级。",
        anchor: "读谱先看全局",
      },
    ],
  },
  {
    id: "mu-07-reading",
    title: "7.2 分层读谱",
    scene: "mu-07-reading",
    steps: [
      {
        title: "先看规则和难处，再开始第一个音",
        lead: "谱号、调号、拍号与速度先给出阅读坐标。",
        points: [
          { label: "定位", text: "认谱号与调号，确定起音和音域。" },
          { label: "时间", text: "读拍号、速度单位与弱起位置。" },
          { label: "预读", text: "先找休止、延音、大跳与临时升降号。" },
        ],
        takeaway: "视奏前用几秒找出最容易失去拍点的位置，并选能维持的速度。",
        anchor: "把节奏单独读",
      },
      {
        title: "先只留一个音，把节奏读均匀",
        lead: "暂时减少音高任务，保留拍点与休止的完整时间。",
        points: [
          { label: "分离", text: "用同一音或拍手，先读出时值。" },
          { label: "细分", text: "短音之间与休止内部都继续计数。" },
          { label: "目标", text: "起音准确、空隙完整、速度不被难处拉走。" },
        ],
        takeaway: "遇到一边换音一边丢拍，先用单音读节奏，再恢复旋律。",
        anchor: "把两层合起来",
      },
      {
        title: "节奏和音高各自清楚，再合成连续的一句",
        lead: "合起来之后，还要提前看后面的材料。",
        points: [
          { label: "合成", text: "以能保持拍点的速度，把音高放回节奏。" },
          { label: "预读", text: "眼睛适度看向下一组，不只盯住刚弹的音。" },
          { label: "完整", text: "连贯读谱时先维持脉搏，事后再回查局部。" },
        ],
        takeaway:
          "视奏练连续，精练修细节；两种目标分开安排，别每错一音就重来。",
        anchor: "锁定一个难点",
      },
    ],
  },
  {
    id: "mu-07-practice",
    title: "7.3 练习与反馈",
    scene: "mu-07-practice",
    steps: [
      {
        title: "不要只说不熟，指出哪次转换出了什么错",
        lead: "练习目标越具体，下一轮才知道该改什么。",
        points: [
          { label: "定位", text: "区分错音、提前、拖拍、触音或换气问题。" },
          {
            label: "减负",
            text: "放慢、分手或减少声部，只改变有助定位的条件。",
          },
          { label: "标准", text: "先说清合格结果，再比较这一轮的实际声音。" },
        ],
        takeaway: "每轮只选一个能听见的目标，例如让 E 到 G 的起音准时。",
        anchor: "把难点接回句子",
      },
      {
        title: "局部练准以后，要把前后的接缝一起练",
        lead: "会弹一个小块，不保证从上一句能顺利进入。",
        points: [
          { label: "局部", text: "先给难点足够注意力，找到可靠动作。" },
          { label: "接回", text: "加入前一个音和后一个音，检查进入与离开。" },
          { label: "速度", text: "逐步接近目标速度，动作与听觉都要重新核对。" },
        ],
        takeaway: "练完小节不要立刻收工，再从前一拍进入、连到后一拍。",
        anchor: "换起点再检验",
      },
      {
        title: "换个起点、隔一会儿再来，看看是否真的留住",
        lead: "检验能否独立提取，比只靠刚才的惯性更有用。",
        points: [
          { label: "换起点", text: "从句中进入，检查是否只会从头一路顺下来。" },
          { label: "间隔", text: "过一段时间再试，记录哪些地方需要重新准备。" },
          { label: "回听", text: "录一小段，只按本轮目标听，再决定下一步。" },
        ],
        takeaway:
          "保留清楚的目标与结果记录；发现问题后换策略，不用练习时长代替效果。",
        anchor: "把材料变成表达",
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "mu-ch07",
  title: "第 07 章 听读演奏训练",
  swatch: "#c2ddc0",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="手指动起来之前，心里有没有想要的声音？"
        sub="预想、读谱、动作与回听互相校准，练习才有方向"
      />
      <path
        d="M110 203 L223 173 L336 203 L449 151 L562 181 L675 203"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={3}
      />
      {["C", "D", "C", "G", "E", "C"].map((s, i) => (
        <g key={i}>
          <ellipse
            cx={110 + i * 113}
            cy={[203, 173, 203, 151, 181, 203][i]}
            rx={10}
            ry={7}
            fill="#6a9e67"
          />
          <text x={110 + i * 113} y={251} textAnchor="middle" fontSize={15}>
            {s}
          </text>
        </g>
      ))}
      <Card
        x={58}
        y={314}
        w={208}
        h={96}
        title="不出声也能继续唱吗？"
        hue="sage"
        onClick={select ? () => select("mu-07-aural") : undefined}
      />
      <Card
        x={296}
        y={314}
        w={208}
        h={96}
        title="看音高就顾不上节奏？"
        hue="blue"
        onClick={select ? () => select("mu-07-reading") : undefined}
      />
      <Card
        x={534}
        y={314}
        w={208}
        h={96}
        title="弹了很多遍还不稳？"
        hue="yellow"
        onClick={select ? () => select("mu-07-practice") : undefined}
      />
      <Caption y={468}>
        每一次重复都带一个可核对的目标，而不是只让手指再走一遍
      </Caption>
    </>
  );
}

function InnerHearing() {
  return (
    <>
      <Heading
        title="唱到一半，先让后面的声音在心里继续"
        sub="C 大调短句；保持同一拍点，在实唱与默唱之间交替"
      />
      <SlotTape
        x={90}
        y={119}
        cellH={48}
        cells={[
          { text: "先定起音 C", w: 206, hue: "blue" },
          { text: "保持共同拍点", w: 206, hue: "yellow" },
          { text: "末音回到 C", w: 206, hue: "sage" },
        ]}
      />
      <path
        d="M110 312 L210 282 L310 252"
        stroke="#5c93bf"
        strokeWidth={4}
        fill="none"
      />
      <path
        d="M310 252 L410 212 L510 252 L610 282 L710 312"
        stroke="#886eb0"
        strokeWidth={3}
        strokeDasharray="7 6"
        fill="none"
      />
      {["C", "D", "E", "G", "E", "D", "C"].map((s, i) => (
        <g key={i}>
          <circle
            cx={110 + i * 100}
            cy={[312, 282, 252, 212, 252, 282, 312][i]}
            r={8}
            fill={i < 3 ? "#5c93bf" : "#d5c7ea"}
            stroke="#231f1d"
          />
          <text x={110 + i * 100} y={365} textAnchor="middle" fontSize={16}>
            {s}
          </text>
        </g>
      ))}
      <text x={210} y={408} textAnchor="middle" fontSize={14}>
        前三音实唱
      </text>
      <text x={550} y={408} textAnchor="middle" fontSize={14}>
        后面在心里唱，最后出声核对
      </text>
      <Caption y={472}>
        默唱时不重置时间；如果落点对不上，缩短材料后重新核对
      </Caption>
    </>
  );
}

function BridgeInterval() {
  return (
    <>
      <Heading
        title="从 C 找 G，先走熟路，再把中间的桥撤掉"
        sub="C 大调中从 1 走到 5，目标是保留对落点的预想"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={139}
        title="先唱完整音级路线"
        hue="blue"
      >
        <path
          d="M118 215 L258 193 L398 171 L538 149 L678 127"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        {["C · 1", "D · 2", "E · 3", "F · 4", "G · 5"].map((s, i) => (
          <text
            key={s}
            x={118 + i * 140}
            y={240}
            textAnchor="middle"
            fontSize={15}
          >
            {s}
          </text>
        ))}
      </DiagramZone>
      <Arrow
        points={[
          [400, 264],
          [400, 291],
        ]}
      />
      <DiagramZone
        x={58}
        y={308}
        w={684}
        h={116}
        title="再直接唱跳进"
        hue="sage"
      >
        <circle cx={140} cy={389} r={11} fill="#6a9e67" />
        <circle cx={660} cy={349} r={11} fill="#6a9e67" />
        <path
          d="M155 388 L645 350"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        <text x={140} y={412} textAnchor="middle" fontSize={16}>
          C
        </text>
        <text x={660} y={390} textAnchor="middle" fontSize={16}>
          G
        </text>
        <text x={400} y={406} textAnchor="middle" fontSize={13}>
          中间音不出声，落点仍能预想
        </text>
      </DiagramZone>
      <Caption y={474}>
        确定中心后的音级参照，是一种视唱方法；不是给所有音乐强加大调
      </Caption>
    </>
  );
}

function Dictation() {
  return (
    <>
      <Heading
        title="同一短句分层记：先时间，再方向，最后音高"
        sub="八分细分连续走，空格也保留在时间尺上"
      />
      <StepBadge x={84} y={139} num={1} />
      <SlotTape
        x={118}
        y={115}
        cellH={46}
        cells={[
          { text: "●", w: 74, hue: "blue" },
          { text: "·", w: 74 },
          { text: "●", w: 74, hue: "blue" },
          { text: "●", w: 74, hue: "blue" },
          { text: "·", w: 74 },
          { text: "·", w: 74 },
          { text: "●", w: 74, hue: "blue" },
          { text: "·", w: 74 },
        ]}
      />
      <StepBadge x={84} y={259} num={2} />
      <path
        d="M155 283 L303 238 L377 215 L599 283"
        fill="none"
        stroke="#886eb0"
        strokeWidth={3}
      />
      <text x={474} y={224} textAnchor="middle" fontSize={13}>
        上行、上行、回落
      </text>
      <StepBadge x={84} y={375} num={3} />
      {["C", "D", "E", "C"].map((s, i) => (
        <g key={i}>
          <ellipse
            cx={[155, 303, 377, 599][i]}
            cy={375}
            rx={11}
            ry={8}
            fill="#6a9e67"
          />
          <text
            x={[155, 303, 377, 599][i]}
            y={415}
            textAnchor="middle"
            fontSize={17}
          >
            {s}
          </text>
        </g>
      ))}
      <Caption y={470}>
        最后把记下的节奏与音高唱回去，比较是否还是刚才那一句
      </Caption>
    </>
  );
}

function PreviewScore() {
  return (
    <>
      <Heading
        title="看见音符前，先把这张谱的坐标认全"
        sub="高音谱表、无升降调号、4/4、四分音符 = 72"
      />
      <ArtifactWindow
        x={58}
        y={112}
        w={684}
        h={284}
        title="预读 · 确定规则、起音与后面的难处"
        hue="blue"
      >
        {[183, 207, 231, 255, 279].map((y) => (
          <line
            key={y}
            x1={92}
            y1={y}
            x2={708}
            y2={y}
            stroke="#8c847a"
            strokeWidth={1.5}
          />
        ))}
        <text x={102} y={270} fontSize={89}>
          𝄞
        </text>
        <text x={175} y={211} fontSize={25}>
          4
        </text>
        <text x={175} y={255} fontSize={25}>
          4
        </text>
        {[
          { x: 270, y: 219, s: "C5" },
          { x: 395, y: 207, s: "D5" },
          { x: 520, y: 195, s: "E5" },
          { x: 645, y: 171, s: "G5" },
        ].map((v) => (
          <g key={v.s}>
            <ellipse cx={v.x} cy={v.y} rx={11} ry={8} fill="#231f1d" />
            <path
              d={`M${v.x - 10} ${v.y} v45`}
              stroke="#231f1d"
              strokeWidth={2}
            />
            <text x={v.x} y={343} textAnchor="middle" fontSize={15}>
              {v.s}
            </text>
          </g>
        ))}
        <path d="M530 308 H635" fill="none" stroke="#cf745c" strokeWidth={2} />
        <text x={583} y={379} textAnchor="middle" fontSize={13}>
          提前看到 E → G 的跳进
        </text>
      </ArtifactWindow>
      <Caption y={468}>
        演奏前先选能维持的速度；临时升降、延音与休止也要提前扫到
      </Caption>
    </>
  );
}

function IsolateRhythm() {
  return (
    <>
      <Heading
        title="只用同一个音，先让时间关系站稳"
        sub="四分为一拍：一拍、两个半拍、休一拍、再一拍"
      />
      <SlotTape
        x={90}
        y={117}
        cellH={46}
        cells={[
          { text: "1", w: 77, hue: "yellow" },
          { text: "&", w: 77 },
          { text: "2", w: 77, hue: "yellow" },
          { text: "&", w: 77 },
          { text: "3", w: 77, hue: "yellow" },
          { text: "&", w: 77 },
          { text: "4", w: 77, hue: "yellow" },
          { text: "&", w: 77 },
        ]}
      />
      <line x1={100} y1={276} x2={710} y2={276} stroke="#c5bdaf" />
      {[130, 284, 361, 592].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={276} rx={11} ry={8} fill="#5c93bf" />
          <path d={`M${x + 10} 276 v-45`} stroke="#231f1d" strokeWidth={2} />
        </g>
      ))}
      <path d="M294 231 H371" stroke="#231f1d" strokeWidth={5} />
      <path
        d="M130 326 H274 M284 326 H350 M361 326 H427 M592 326 H706"
        stroke="#5c93bf"
        strokeWidth={8}
      />
      <path
        d="M438 345 V358 H581 V345"
        fill="none"
        stroke="#cf745c"
        strokeWidth={2}
      />
      <text x={510} y={394} textAnchor="middle" fontSize={15}>
        第三拍不发声，仍数 3 &
      </text>
      <Caption y={471}>
        先只用单音或拍手完成这一行，再把旋律音高放回原来的位置
      </Caption>
    </>
  );
}

function Combine() {
  return (
    <>
      <Heading
        title="把音高放回节奏，眼睛开始照看下一组"
        sub="同一组节奏，填回 C、D、E、G；休止位置保持不动"
      />
      <SlotTape
        x={90}
        y={116}
        cellH={43}
        cells={[
          { text: "第 1 拍", w: 154, hue: "yellow" },
          { text: "第 2 拍", w: 154, hue: "yellow" },
          { text: "第 3 拍", w: 154, hue: "paper" },
          { text: "第 4 拍", w: 154, hue: "yellow" },
        ]}
      />
      <path
        d="M130 324 L284 294 L361 264"
        stroke="#6a9e67"
        strokeWidth={3}
        fill="none"
      />
      <path
        d="M361 264 L592 219"
        stroke="#6a9e67"
        strokeWidth={2}
        strokeDasharray="5 6"
        fill="none"
      />
      {[
        { x: 130, y: 324, s: "C" },
        { x: 284, y: 294, s: "D" },
        { x: 361, y: 264, s: "E" },
        { x: 592, y: 219, s: "G" },
      ].map((v) => (
        <g key={v.s}>
          <ellipse cx={v.x} cy={v.y} rx={12} ry={8} fill="#6a9e67" />
          <text x={v.x} y={v.y + 35} textAnchor="middle" fontSize={17}>
            {v.s}
          </text>
        </g>
      ))}
      <text x={510} y={346} textAnchor="middle" fontSize={14}>
        留出完整休止
      </text>
      <Arrow
        points={[
          [230, 401],
          [401, 401],
        ]}
      />
      <text x={494} y={406} textAnchor="middle" fontSize={13}>
        提前预读下一组
      </text>
      <Caption y={473}>
        维持拍点让句子连续；需要修的细节，另开一轮局部练习
      </Caption>
    </>
  );
}

function Pinpoint() {
  return (
    <>
      <Heading
        title="先说准：是音错了，还是进入晚了？"
        sub="目标句 C–D–E–G；把可听见的结果分开标在对应位置"
      />
      <ArtifactWindow
        x={58}
        y={110}
        w={684}
        h={123}
        title="目标 · 四个等距起音"
        hue="sage"
      >
        <SlotTape
          x={90}
          y={165}
          cellH={43}
          cells={["C", "D", "E", "G"].map((text) => ({
            text,
            w: 155,
            hue: "sage" as const,
          }))}
        />
      </ArtifactWindow>
      <DiagramZone
        x={58}
        y={285}
        w={318}
        h={133}
        title="若第三音弹成 F♯"
        hue="peach"
      >
        <SlotTape
          x={82}
          y={329}
          cellH={43}
          cells={[
            { text: "C", w: 66 },
            { text: "D", w: 66 },
            { text: "F♯", w: 66, hue: "peach" },
            { text: "G", w: 66 },
          ]}
        />
        <text x={217} y={403} textAnchor="middle" fontSize={13}>
          本轮检查音高与指法转换
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={285}
        w={318}
        h={133}
        title="若音对但第三次晚进"
        hue="yellow"
      >
        <line x1={459} y1={354} x2={710} y2={354} stroke="#c5bdaf" />
        {[462, 531, 613, 669].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy={354}
            r={8}
            fill={i === 2 ? "#c99e32" : "#5c93bf"}
          />
        ))}
        <path d="M600 329 v47" stroke="#cf745c" strokeDasharray="4 4" />
        <text x={583} y={403} textAnchor="middle" fontSize={13}>
          本轮检查换音时机与拍点
        </text>
      </DiagramZone>
      <Caption y={470}>
        减速或减少声部是定位手段；先明确它要解决哪一种问题
      </Caption>
    </>
  );
}

function Reconnect() {
  return (
    <>
      <Heading
        title="练熟 D–E–G，再练怎样进入和离开这三个音"
        sub="只会从 D 开始，还没有检验 C 到 D 与 G 到 A 的接缝"
      />
      <SlotTape
        x={90}
        y={119}
        cellH={55}
        cells={[
          { text: "C", w: 124 },
          { text: "D", w: 124, hue: "yellow" },
          { text: "E", w: 124, hue: "yellow" },
          { text: "G", w: 124, hue: "yellow" },
          { text: "A", w: 124 },
        ]}
      />
      <path
        d="M214 206 V222 H586 V206"
        fill="none"
        stroke="#c99e32"
        strokeWidth={2}
      />
      <text x={400} y={254} textAnchor="middle" fontSize={14}>
        先练中间 D–E–G
      </text>
      <Arrow
        points={[
          [400, 275],
          [400, 303],
        ]}
      />
      <path
        d="M152 370 L276 347 L400 324 L524 290 L648 267"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={3}
      />
      {[
        { x: 152, y: 370 },
        { x: 276, y: 347 },
        { x: 400, y: 324 },
        { x: 524, y: 290 },
        { x: 648, y: 267 },
      ].map((v, i) => (
        <g key={i}>
          <circle
            cx={v.x}
            cy={v.y}
            r={9}
            fill={i === 0 || i === 4 ? "#5c93bf" : "#c99e32"}
          />
          <text x={v.x} y={v.y + 34} textAnchor="middle" fontSize={16}>
            {["C", "D", "E", "G", "A"][i]}
          </text>
        </g>
      ))}
      <Caption y={442}>
        把前一个音与后一个音补回来，检查手势、呼吸与拍点能否连续
      </Caption>
      <Caption y={474}>
        回到目标速度时再核对动作，不把慢速的顺利自动当成快速的掌握
      </Caption>
    </>
  );
}

function Retrieve() {
  return (
    <>
      <Heading
        title="别只从头再来：换一个位置，检查是否还能接上"
        sub="同一句材料，分别检查局部进入、间隔后提取与回听目标"
      />
      <SlotTape
        x={90}
        y={116}
        cellH={47}
        cells={["C", "D", "E", "G", "A", "G", "E", "C"].map((text) => ({
          text,
          w: 77,
        }))}
      />
      <Arrow
        points={[
          [283, 218],
          [283, 174],
        ]}
      />
      <text x={283} y={247} textAnchor="middle" fontSize={14}>
        从 E 开始进入
      </text>
      <path d="M90 287 H706" stroke="#c9c1b4" strokeWidth={1.5} />
      <circle cx={152} cy={287} r={10} fill="#5c93bf" />
      <circle cx={648} cy={287} r={10} fill="#6a9e67" />
      <text x={152} y={324} textAnchor="middle" fontSize={14}>
        这次练习
      </text>
      <text x={648} y={324} textAnchor="middle" fontSize={14}>
        隔一段时间再试
      </text>
      <text x={400} y={310} textAnchor="middle" fontSize={13}>
        离开刚才连续重复的惯性
      </text>
      <ArtifactWindow
        x={90}
        y={366}
        w={620}
        h={72}
        title="回听只问一件事：E 到 G 是否仍能准时进入？"
        hue="yellow"
      />
      <Caption y={474}>
        记录目标、实际结果与下一步策略，而不是只记今天弹了多少遍
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-07-guide": [
    {
      label: "内听分层读谱与练习反馈三个问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-07-aural": [
    {
      label: "C调短句实唱默唱交替保持拍点并核对落点",
      render: () => <InnerHearing />,
    },
    {
      label: "从C经音阶找到G再撤掉辅助音的视唱参照",
      render: () => <BridgeInterval />,
    },
    { label: "八分点阵轮廓与音名三层短句听记", render: () => <Dictation /> },
  ],
  "mu-07-reading": [
    {
      label: "高音谱表四四拍速度起音音域与跳进预读",
      render: () => <PreviewScore />,
    },
    {
      label: "单音节奏四拍含两个八分与完整休止",
      render: () => <IsolateRhythm />,
    },
    { label: "CDEG音高合回节奏并提前预读下一组", render: () => <Combine /> },
  ],
  "mu-07-practice": [
    { label: "同一旋律错音与晚进的目标定位对照", render: () => <Pinpoint /> },
    { label: "DEG局部练习接回CDEGA的进入离开", render: () => <Reconnect /> },
    { label: "换起点间隔后再试与录音单目标核对", render: () => <Retrieve /> },
  ],
};
