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
    id: "mu-08-guide",
    title: "本章导读",
    scene: "mu-08-guide",
    isOverview: true,
    steps: [
      {
        title: "学过这些关系以后，怎样做出自己的音乐？",
        lead: "先用少量材料表达一个意图，再靠聆听修改。",
        points: [
          { label: "创作", text: "限制音列、节奏或长度，让选择变得具体。" },
          { label: "表达", text: "同样音符可用力度、触音与时间塑造句法。" },
          { label: "合奏", text: "共同进入、交接旋律与解决局部问题。" },
        ],
        takeaway: "先做一段能唱、能重复、能改的小作品，再逐步扩展。",
        anchor: "先选少量材料",
      },
    ],
  },
  {
    id: "mu-08-create",
    title: "8.1 动机与创作",
    scene: "mu-08-create",
    steps: [
      {
        title: "先收窄材料，让每一个选择都有听得见的后果",
        lead: "有限音列与节奏，已经足够开始创作。",
        points: [
          { label: "约束", text: "先选少量音、一个节奏与短小长度。" },
          { label: "意图", text: "决定要上行、回落、停留，还是保留悬念。" },
          { label: "试唱", text: "先唱得出来，再把材料记下来。" },
        ],
        takeaway: "第一次创作只选三到五个音和一个节奏，写完一短句再增加材料。",
        anchor: "让动机有回应",
      },
      {
        title: "留下可辨认的开头，再写一个有变化的回应",
        lead: "重复、变化与落点一起，让短材料长出关系。",
        points: [
          { label: "保留", text: "节奏或轮廓保住一个辨认线索。" },
          { label: "改变", text: "回应可以换尾音、音区、方向或长度。" },
          { label: "比较", text: "判断变化是否支持原先的表达意图。" },
        ],
        takeaway: "先保留开头的节奏，只改尾部落点，比较哪种回应更符合意图。",
        anchor: "回听后做删改",
      },
      {
        title: "修改不只添音，也可以删掉挡住重点的材料",
        lead: "先听出哪里失去方向，再选择改动最小的一处。",
        points: [
          { label: "定位", text: "是句尾不清、节奏拥挤，还是重要音没被听到。" },
          {
            label: "减法",
            text: "删一个起音、延长尾音或留白，都可能让结构更清楚。",
          },
          { label: "复核", text: "一次只改一个条件，回唱整句再比较。" },
        ],
        takeaway: "保留修改前的版本；每次改动都说出想改善哪一个可听见的问题。",
        anchor: "给乐句画方向",
      },
    ],
  },
  {
    id: "mu-08-expression",
    title: "8.2 表情与句法",
    scene: "mu-08-expression",
    steps: [
      {
        title: "同样几个音，力度可以把目光引向不同位置",
        lead: "渐强与渐弱为乐句塑形，不等于每个音都加重。",
        points: [
          { label: "方向", text: "先确定句子朝哪里去，再安排力度变化。" },
          { label: "层次", text: "局部重音与整句的起伏可以分开。" },
          { label: "对比", text: "力度是相对要求，需结合乐器、场地与声部。" },
        ],
        takeaway: "先唱出你想突出的一处，再用力度让前后音支持它。",
        anchor: "把触音连成句",
      },
      {
        title: "音头与收尾相互照应，才像同一句话",
        lead: "奏法既改变单个音，也改变音与音的连接。",
        points: [
          { label: "触音", text: "清楚、轻巧或柔和的开始，会改变语气。" },
          { label: "连接", text: "连贯、分离与局部重音共同组织分组。" },
          { label: "尾部", text: "收音位置要支持呼吸与下一次进入。" },
        ],
        takeaway: "先标整句的连接与收尾，再决定各音怎样起奏，不逐音各自用力。",
        anchor: "让时间随句呼吸",
      },
      {
        title: "时间可以伸缩，但要让同伴听得懂你的方向",
        lead: "速度处理需要有共同脉络，不能只靠各自拖快拖慢。",
        points: [
          { label: "先稳定", text: "先能在共同拍点上演奏，再尝试细腻伸缩。" },
          { label: "目的", text: "放宽重要落点或连接处，要服务乐句。" },
          { label: "合奏", text: "预先约定位置，借呼吸、动作与聆听协调。" },
        ],
        takeaway: "处理渐慢或自由伸缩前，先约定从哪里开始、在哪里重新对齐。",
        anchor: "一起准备进入",
      },
    ],
  },
  {
    id: "mu-08-ensemble",
    title: "8.3 聆听与合奏",
    scene: "mu-08-ensemble",
    steps: [
      {
        title: "共同开始，靠开始前就共享的速度与呼吸",
        lead: "预备动作给出时间感，进入不只靠看见第一拍。",
        points: [
          { label: "预备", text: "先感受速度，确认谁给提示、从哪一拍进入。" },
          {
            label: "进入",
            text: "呼吸与动作在发声前传递准备，而非发声后才追赶。",
          },
          { label: "结束", text: "尾音怎样收住，也要事先约定与相互聆听。" },
        ],
        takeaway: "排练先统一预备拍、进入位置与收音方式，再从头演奏。",
        anchor: "把旋律交出去",
      },
      {
        title: "主旋律换人时，其他声部也要换听法",
        lead: "平衡不是每个人一样响，而是重点能清楚接力。",
        points: [
          { label: "交接", text: "原来的前景退后，新的旋律接到听觉焦点。" },
          {
            label: "支撑",
            text: "低音、节奏与和声既保持角色，也适当让出空间。",
          },
          { label: "核对", text: "到合奏位置回听，不只依据自己的近处声音。" },
        ],
        takeaway: "排练每个旋律交接处，先指出谁要被听见，再调整其余声部。",
        anchor: "用小目标排练",
      },
      {
        title: "先解决一处能共同听见的问题，再放回整段",
        lead: "有效排练把目标、动作与回听结果连起来。",
        points: [
          { label: "目标", text: "指定小节与拍点，说明这次要对齐什么。" },
          {
            label: "动作",
            text: "分组、减速或只读节奏，选择能定位问题的方法。",
          },
          { label: "回接", text: "修好后接上前后材料，检验音乐是否更连贯。" },
        ],
        takeaway:
          "一次停排只处理一个明确目标；修好后从前一拍进入并连到后一句。",
        anchor: "回到声音起点",
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "mu-ch08",
  title: "第 08 章 创作表达与合奏",
  swatch: "#d5c7ea",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="先写一小句，再让它被别人听懂"
        sub="创作决定材料，表达塑造语气，合奏把意图变成共同声音"
      />
      <path
        d="M110 213 L230 183 L350 153 L470 213 L590 183 L710 213"
        fill="none"
        stroke="#886eb0"
        strokeWidth={3}
      />
      {["C", "D", "E", "C", "D", "C"].map((s, i) => (
        <g key={i}>
          <ellipse
            cx={110 + i * 120}
            cy={[213, 183, 153, 213, 183, 213][i]}
            rx={11}
            ry={8}
            fill="#886eb0"
          />
          <text x={110 + i * 120} y={256} textAnchor="middle" fontSize={16}>
            {s}
          </text>
        </g>
      ))}
      <Card
        x={58}
        y={318}
        w={208}
        h={96}
        title="只有五个音能开始吗？"
        hue="sage"
        onClick={select ? () => select("mu-08-create") : undefined}
      />
      <Card
        x={296}
        y={318}
        w={208}
        h={96}
        title="音没变，语气能变吗？"
        hue="lavender"
        onClick={select ? () => select("mu-08-expression") : undefined}
      />
      <Card
        x={534}
        y={318}
        w={208}
        h={96}
        title="怎样让大家一起说清？"
        hue="blue"
        onClick={select ? () => select("mu-08-ensemble") : undefined}
      />
      <Caption y={469}>
        把知识变成选择：先做、再听、再改，始终追问想表达什么
      </Caption>
    </>
  );
}

function Constraints() {
  return (
    <>
      <Heading
        title="给自己一小盒材料，先写得出一段可唱的句子"
        sub="从 C、D、E、G、A 中选音；节奏先保持简单"
      />
      <SlotTape
        x={90}
        y={112}
        cellH={51}
        cells={[
          { text: "C", w: 124, hue: "sage" },
          { text: "D", w: 124, hue: "sage" },
          { text: "E", w: 124, hue: "sage" },
          { text: "G", w: 124, hue: "sage" },
          { text: "A", w: 124, hue: "sage" },
        ]}
      />
      <Arrow
        points={[
          [400, 177],
          [400, 211],
        ]}
      />
      <DiagramZone
        x={58}
        y={229}
        w={684}
        h={175}
        title="先试一句：向上走，再回到起点"
        hue="blue"
      >
        <path
          d="M112 351 L224 329 L336 307 L448 274 L560 307 L672 351"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={3}
        />
        {["C", "D", "E", "G", "E", "C"].map((s, i) => (
          <g key={i}>
            <circle
              cx={112 + i * 112}
              cy={[351, 329, 307, 274, 307, 351][i]}
              r={8}
              fill="#5c93bf"
            />
            <text x={112 + i * 112} y={382} textAnchor="middle" fontSize={16}>
              {s}
            </text>
          </g>
        ))}
      </DiagramZone>
      <Caption y={444}>先有「向上、停靠、回落」的意图，再决定具体音符</Caption>
      <Caption y={474}>
        少量材料不是少量可能；先把一短句唱顺，再扩展长度与变化
      </Caption>
    </>
  );
}

function Response() {
  return (
    <>
      <Heading
        title="开头相认，尾部回答：让同一个动机有两种去向"
        sub="都保留 C–D–E 的开头，改变后半句的走向"
      />
      <ArtifactWindow
        x={58}
        y={111}
        w={684}
        h={131}
        title="前句 · 向上打开"
        hue="yellow"
      >
        <path
          d="M105 203 L223 182 L341 161 L459 203 L577 182 L695 140"
          fill="none"
          stroke="#c99e32"
          strokeWidth={3}
        />
        {["C", "D", "E", "C", "D", "G"].map((s, i) => (
          <text
            key={i}
            x={105 + i * 118}
            y={225}
            textAnchor="middle"
            fontSize={15}
          >
            {s}
          </text>
        ))}
      </ArtifactWindow>
      <ArtifactWindow
        x={58}
        y={296}
        w={684}
        h={131}
        title="回应 · 向下收拢"
        hue="sage"
      >
        <path
          d="M105 388 L223 367 L341 346 L459 346 L577 367 L695 388"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        {["C", "D", "E", "E", "D", "C"].map((s, i) => (
          <text
            key={i}
            x={105 + i * 118}
            y={410}
            textAnchor="middle"
            fontSize={15}
          >
            {s}
          </text>
        ))}
      </ArtifactWindow>
      <path d="M102 258 H345 M102 445 H345" stroke="#886eb0" strokeWidth={3} />
      <text x={493} y={273} textAnchor="middle" fontSize={13}>
        相同开头连接两句，尾部变化给出回应
      </text>
      <Caption y={474}>
        还可以保留轮廓、改变节奏；先只动一个条件，才能听清作用
      </Caption>
    </>
  );
}

function Revise() {
  return (
    <>
      <Heading
        title="句尾太忙，试着少弹一下，让落点站住"
        sub="保留前半句材料，只修改最后的时间安排"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={133}
        title="修改前 · 尾部继续密集起音"
        hue="peach"
      >
        <path
          d="M103 194 L187 174 L271 153 L355 194 L439 174 L523 194 L607 174 L691 194"
          fill="none"
          stroke="#cf745c"
          strokeWidth={3}
        />
        {["C", "D", "E", "C", "D", "C", "D", "C"].map((s, i) => (
          <text
            key={i}
            x={103 + i * 84}
            y={224}
            textAnchor="middle"
            fontSize={14}
          >
            {s}
          </text>
        ))}
      </DiagramZone>
      <Arrow
        points={[
          [400, 258],
          [400, 283],
        ]}
      />
      <DiagramZone
        x={58}
        y={299}
        w={684}
        h={132}
        title="修改后 · 减少起音，延长落点"
        hue="sage"
      >
        <path
          d="M103 381 L187 361 L271 340 L355 381 L439 361 L523 381 H691"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        {["C", "D", "E", "C", "D", "C"].map((s, i) => (
          <text
            key={i}
            x={103 + i * 84}
            y={414}
            textAnchor="middle"
            fontSize={14}
          >
            {s}
          </text>
        ))}
        <path d="M523 395 H691" stroke="#6a9e67" strokeWidth={6} />
      </DiagramZone>
      <Caption y={474}>
        如果目标是清楚收束，这个改动值得试；再回听它是否符合整段意图
      </Caption>
    </>
  );
}

function Dynamics() {
  return (
    <>
      <Heading
        title="把一句话引向一个重点，再让它慢慢退回来"
        sub="音符相同，整句力度方向在中间形成一个峰"
      />
      <DiagramZone
        x={58}
        y={115}
        w={684}
        h={286}
        title="一条乐句的力度形状"
        hue="lavender"
      >
        <path
          d="M108 267 L226 237 L344 207 L462 237 L580 267 L698 297"
          fill="none"
          stroke="#886eb0"
          strokeWidth={3}
        />
        {[108, 226, 344, 462, 580, 698].map((x, i) => (
          <g key={x}>
            <ellipse
              cx={x}
              cy={[267, 237, 207, 237, 267, 297][i]}
              rx={11}
              ry={8}
              fill="#886eb0"
            />
            <text x={x} y={173} textAnchor="middle" fontSize={16}>
              {["C", "D", "E", "D", "C", "C"][i]}
            </text>
          </g>
        ))}
        <path
          d="M108 344 L344 326 M108 344 L344 362 M462 326 L698 344 M462 362 L698 344"
          fill="none"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <text
          x={108}
          y={389}
          textAnchor="middle"
          fontSize={20}
          fontStyle="italic"
        >
          p
        </text>
        <text
          x={400}
          y={389}
          textAnchor="middle"
          fontSize={20}
          fontStyle="italic"
        >
          mf
        </text>
        <text
          x={698}
          y={389}
          textAnchor="middle"
          fontSize={20}
          fontStyle="italic"
        >
          p
        </text>
      </DiagramZone>
      <Caption y={447}>
        前半句渐强，后半句渐弱；局部哪个音加重，还可另作处理
      </Caption>
      <Caption y={475}>先听整句的方向，再落实到各次起音与收音</Caption>
    </>
  );
}

function ArticulatePhrase() {
  return (
    <>
      <Heading
        title="同样四个音，可以各自立住，也能连成一口气"
        sub="上行表示各音分别强调，下行让前面的音朝尾部接过去"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={125}
        title="逐音重击 · 每个音头都凸出"
        hue="peach"
      >
        {[147, 315, 483, 651].map((x) => (
          <g key={x}>
            <path
              d={`M${x - 9} 170 l18 7 l-18 7`}
              fill="none"
              stroke="#cf745c"
              strokeWidth={2}
            />
            <path d={`M${x} 215 h58`} stroke="#cf745c" strokeWidth={12} />
          </g>
        ))}
      </DiagramZone>
      <DiagramZone
        x={58}
        y={294}
        w={684}
        h={132}
        title="按句连接 · 音头服务同一个方向"
        hue="sage"
      >
        <path
          d="M145 360 Q398 296 699 360"
          fill="none"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path d="M145 392 H699" stroke="#6a9e67" strokeWidth={10} />
        {[147, 315, 483, 651].map((x, i) => (
          <g key={x}>
            <ellipse cx={x} cy={369} rx={10} ry={7} fill="#231f1d" />
            <text x={x} y={414} textAnchor="middle" fontSize={14}>
              {["C", "D", "E", "C"][i]}
            </text>
          </g>
        ))}
      </DiagramZone>
      <Caption y={474}>
        两种处理都可以有表达目的；先决定整句语气，再选择每个音的奏法
      </Caption>
    </>
  );
}

function Timing() {
  return (
    <>
      <Heading
        title="先共享稳定拍点，再一起把句尾放宽"
        sub="点代表起音位置；下行最后两次间隔加长，留出共同收束"
      />
      <text x={78} y={130} fontSize={14}>
        稳定读奏
      </text>
      <line x1={115} y1={188} x2={705} y2={188} stroke="#c7beaf" />
      {[130, 240, 350, 460, 570, 680].map((x) => (
        <circle key={x} cx={x} cy={188} r={10} fill="#5c93bf" />
      ))}
      <text x={78} y={284} fontSize={14}>
        约定句尾渐慢
      </text>
      <line x1={115} y1={342} x2={705} y2={342} stroke="#c7beaf" />
      {[130, 226, 322, 418, 540, 694].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={342}
          r={10}
          fill={x < 418 ? "#5c93bf" : "#886eb0"}
        />
      ))}
      <path
        d="M418 367 V381 H694 V367"
        fill="none"
        stroke="#886eb0"
        strokeWidth={2}
      />
      <text x={556} y={415} textAnchor="middle" fontSize={14}>
        从这里开始一起放宽
      </text>
      <Caption y={470}>
        事先约定伸缩的范围与重新对齐的位置，用预备动作与聆听完成协调
      </Caption>
    </>
  );
}

function Cue() {
  return (
    <>
      <Heading
        title="第一声之前，就把速度和呼吸交给彼此"
        sub="这里先数四拍预备，下一轮第一拍一起进入"
      />
      <SlotTape
        x={90}
        y={112}
        cellH={46}
        cells={[
          { text: "1", w: 124, hue: "paper" },
          { text: "2", w: 124, hue: "paper" },
          { text: "3", w: 124, hue: "paper" },
          { text: "4 · 预备", w: 124, hue: "yellow" },
          { text: "1 · 进入", w: 124, hue: "sage" },
        ]}
      />
      <path
        d="M152 216 H524 Q586 161 648 216"
        fill="none"
        stroke="#886eb0"
        strokeWidth={3}
      />
      <text x={338} y={245} textAnchor="middle" fontSize={14}>
        先共享速度
      </text>
      <text x={586} y={245} textAnchor="middle" fontSize={14}>
        预备动作与呼吸
      </text>
      {[
        { y: 313, s: "旋律" },
        { y: 368, s: "低音" },
        { y: 423, s: "伴奏" },
      ].map((v) => (
        <g key={v.s}>
          <text x={88} y={v.y + 5} fontSize={14}>
            {v.s}
          </text>
          <line
            x1={160}
            y1={v.y}
            x2={710}
            y2={v.y}
            stroke="#c7beaf"
            strokeDasharray="4 5"
          />
          <ellipse cx={648} cy={v.y} rx={11} ry={8} fill="#6a9e67" />
          <path d={`M648 ${v.y} H710`} stroke="#6a9e67" strokeWidth={5} />
        </g>
      ))}
      <Caption y={474}>
        提示者在发声前给准备，同伴主动聆听与预判，而不是等声音出来再追
      </Caption>
    </>
  );
}

function Handoff() {
  return (
    <>
      <Heading
        title="旋律从长笛交给大提琴，前景也一起换手"
        sub="粗线是此刻要被听见的材料，细线是退到后面的支撑"
      />
      <SlotTape
        x={180}
        y={113}
        cellH={44}
        cells={[
          { text: "前半句", w: 260, hue: "blue" },
          { text: "后半句", w: 260, hue: "sage" },
        ]}
      />
      <text x={78} y={238} fontSize={14}>
        长笛
      </text>
      <text x={78} y={345} fontSize={14}>
        大提琴
      </text>
      <path
        d="M185 239 L270 204 L355 226 L435 193"
        stroke="#5c93bf"
        strokeWidth={5}
        fill="none"
      />
      <path d="M450 252 H700" stroke="#9c9489" strokeWidth={2} />
      <path d="M185 359 H435" stroke="#9c9489" strokeWidth={2} />
      <path
        d="M450 345 L535 310 L620 332 L700 367"
        stroke="#6a9e67"
        strokeWidth={5}
        fill="none"
      />
      <Arrow
        points={[
          [420, 270],
          [420, 294],
          [450, 294],
        ]}
      />
      <text x={553} y={294} textAnchor="middle" fontSize={13}>
        听觉焦点交接
      </text>
      <Caption y={432}>
        其他伴奏在交接处让出空间，原先的主旋律也不再始终占前景
      </Caption>
      <Caption y={473}>先指出谁要被听见，再从整体位置核对平衡</Caption>
    </>
  );
}

function Rehearse() {
  return (
    <>
      <Heading
        title="第二小节第三拍没齐，就围绕这一下排练"
        sub="先把问题定位到共同时间坐标，再选择针对性的练法"
      />
      <SlotTape
        x={160}
        y={115}
        cellH={44}
        cells={[
          { text: "第 1 拍", w: 138 },
          { text: "第 2 拍", w: 138 },
          { text: "第 3 拍", w: 138, hue: "peach" },
          { text: "第 4 拍", w: 138 },
        ]}
      />
      <text x={78} y={225} fontSize={13}>
        声部甲
      </text>
      <text x={78} y={280} fontSize={13}>
        声部乙
      </text>
      {[229, 367, 505, 643].map((x) => (
        <circle key={x} cx={x} cy={220} r={8} fill="#5c93bf" />
      ))}
      {[229, 367, 526, 643].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={275}
          r={8}
          fill={i === 2 ? "#cf745c" : "#6a9e67"}
        />
      ))}
      <line
        x1={505}
        y1={176}
        x2={505}
        y2={299}
        stroke="#cf745c"
        strokeDasharray="4 5"
      />
      <text x={604} y={312} textAnchor="middle" fontSize={13}>
        乙在第三拍晚进
      </text>
      <ArtifactWindow
        x={90}
        y={350}
        w={620}
        h={78}
        title="本轮：先同数细分，再从第二拍进入，连到下一句"
        hue="yellow"
      />
      <Caption y={471}>
        排完回听同一位置：起音是否对齐，修复以后整句是否仍然连贯
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-08-guide": [
    {
      label: "有限材料创作表情句法与共同合奏的入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-08-create": [
    {
      label: "五声音列中选择简单节奏写上行回落短句",
      render: () => <Constraints />,
    },
    {
      label: "保留CDE开头改变后半句走向的动机回应",
      render: () => <Response />,
    },
    {
      label: "同一旋律句尾减少起音延长落点的版本修改",
      render: () => <Revise />,
    },
  ],
  "mu-08-expression": [
    { label: "相同旋律通过渐强渐弱形成整句力度峰", render: () => <Dynamics /> },
    {
      label: "逐音强调与整句连贯的音头收尾关系",
      render: () => <ArticulatePhrase />,
    },
    { label: "稳定拍点与约定句尾渐慢的起音间隔", render: () => <Timing /> },
  ],
  "mu-08-ensemble": [
    { label: "四拍预备共同呼吸与下一拍三声部齐入", render: () => <Cue /> },
    {
      label: "长笛大提琴旋律交接与前景支撑力度退让",
      render: () => <Handoff />,
    },
    {
      label: "第二小节第三拍晚进的定位细分与局部排练",
      render: () => <Rehearse />,
    },
  ],
};
