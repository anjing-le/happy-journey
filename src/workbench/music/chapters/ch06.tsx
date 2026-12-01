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
    id: "mu-06-guide",
    title: "本章导读",
    scene: "mu-06-guide",
    isOverview: true,
    steps: [
      {
        title: "曲子越写越长，为什么听起来反而没有方向？",
        lead: "段落安排远近，织体与编配安排谁在前面。",
        points: [
          { label: "形式", text: "重复与对比让人能认出返回的位置。" },
          { label: "织体", text: "同时有几条线，以及它们怎样相处。" },
          { label: "编配", text: "让音域、音色与进出支持当前重点。" },
        ],
        takeaway: "先画段落与声部关系，再决定要加哪些乐器。",
        anchor: "从句尾找分段",
      },
    ],
  },
  {
    id: "mu-06-form",
    title: "6.1 乐句组合与段落",
    scene: "mu-06-form",
    steps: [
      {
        title: "段落先从能听见的重复与句尾长出来",
        lead: "先认材料和边界，再给它们标字母。",
        points: [
          { label: "材料", text: "相同动机再次出现，帮助辨认联系。" },
          { label: "边界", text: "停顿、终止、音区或织体变化都可能提示分组。" },
          { label: "字母", text: "A 与 A′ 表示有关联的材料，B 表示明显对比。" },
        ],
        takeaway: "听结构先标你真正听到的变化，再比较前后材料是否相关。",
        anchor: "重复后去别处",
      },
      {
        title: "AABA 先建立熟悉感，再离开，最后返回",
        lead: "重复与对比安排的是材料关系，不只是四个框。",
        points: [
          { label: "A", text: "核心材料建立辨认线索，再次出现时可以变化。" },
          { label: "B", text: "桥段给出不同材料、音区或和声走向。" },
          { label: "返回", text: "最后的 A 让前面的经历获得回应。" },
        ],
        takeaway: "设计对比段时，先保留核心段可辨认的轮廓，再改变中段条件。",
        anchor: "看主副歌交替",
      },
      {
        title: "主歌推进叙述，副歌让核心材料反复回来",
        lead: "段落身份来自歌词与音乐的组织，不能只按响度分。",
        points: [
          { label: "主歌", text: "常在相近旋律上展开不同歌词。" },
          { label: "副歌", text: "常让核心旋律与歌词一起返回。" },
          { label: "变化", text: "预副歌、桥段与尾声可按需要加入。" },
        ],
        takeaway:
          "区分段落时同时比较旋律、歌词与和声，别把更响的一段自动叫副歌。",
        anchor: "先听一条旋律",
      },
    ],
  },
  {
    id: "mu-06-texture",
    title: "6.2 四种织体",
    scene: "mu-06-texture",
    steps: [
      {
        title: "很多人一起唱，也可以只有一条旋律",
        lead: "单声织体数的是旋律层次，不是演奏人数。",
        points: [
          {
            label: "一条线",
            text: "一个人独唱，或多人齐唱同一旋律，都可属单声。",
          },
          { label: "八度", text: "在不同八度同唱同一旋律，不必增加独立声部。" },
          { label: "辨认", text: "先听音乐关系，再看舞台站了多少人。" },
        ],
        takeaway: "判断织体先追旋律是否相同，不用乐器数量代替声部数量。",
        anchor: "同曲各自润饰",
      },
      {
        title: "同一旋律，被不同声部同时润饰",
        lead: "支声织体保留共同骨架，也容纳局部差异。",
        points: [
          { label: "骨干", text: "重要落点与旋律走向仍能相互对应。" },
          { label: "润饰", text: "加花、延长与局部节奏变化造成分合。" },
          { label: "区别", text: "不同于完全齐奏，也不同于互不相关的旋律。" },
        ],
        takeaway: "听支声先找共同落点，再比较各条线怎样绕行与汇合。",
        anchor: "分清主次独立",
      },
      {
        title: "主旋律加伴奏，与多条独立旋律，听法不同",
        lead: "主调强调前景与支撑，复调强调旋律线之间的关系。",
        points: [
          { label: "主调", text: "一条旋律突出，其他材料主要承担伴奏。" },
          { label: "复调", text: "两条或更多可辨认旋律同时展开。" },
          { label: "转换", text: "同一首曲子可以在不同段落改变织体。" },
        ],
        takeaway: "听复调时轮流跟住每条线；听主调时先分前景与伴奏。",
        anchor: "给音域分位置",
      },
    ],
  },
  {
    id: "mu-06-arrange",
    title: "6.3 音域与编配",
    scene: "mu-06-arrange",
    steps: [
      {
        title: "先分旋律、支撑与节奏，再把乐器放进去",
        lead: "编配先解决各声部承担什么，再选择谁来演。",
        points: [
          { label: "旋律", text: "让主要线条处在合适音域，保留呼吸空间。" },
          { label: "支撑", text: "低音与和声可分工，不必所有乐器一起堆和弦。" },
          { label: "节奏", text: "起音密度与重音支持整体脉搏。" },
        ],
        takeaway: "加入一个新声部前，先说清它是突出、支撑还是回应已有材料。",
        anchor: "把遮挡拆开",
      },
      {
        title: "大家都占同一片音域，旋律可能被遮住",
        lead: "拉开音域、减少密度或调整力度，都能腾出空间。",
        points: [
          { label: "遮挡", text: "相近音域中持续密集发声，会让线条难分。" },
          { label: "留白", text: "让伴奏避开旋律活跃的位置与时间。" },
          { label: "平衡", text: "同样力度标记在不同乐器上不等于同样突出。" },
        ],
        takeaway:
          "听不清旋律时，先减伴奏或错开进入，再决定是否还要把旋律加响。",
        anchor: "按乐句安排进出",
      },
      {
        title: "编配不必一直满员，进出本身就能讲段落",
        lead: "相同材料通过声部增减，获得不同的展开层次。",
        points: [
          { label: "开始", text: "少量材料先建立旋律与节奏辨认。" },
          { label: "展开", text: "在乐句边界增加支撑或回应，形成变化。" },
          { label: "收束", text: "退出部分声部，给尾音与下一段留出空间。" },
        ],
        takeaway: "先在段落图上写各声部进入和退出的位置，再填细部音符。",
        anchor: "把理解变成练习",
      },
    ],
  },
];
export const chapter: Chapter = {
  id: "mu-ch06",
  title: "第 06 章 曲式织体与编配",
  swatch: "#bad6ec",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="同一句旋律，怎样长成一首有层次的曲子？"
        sub="先看远处的段落，再看此刻的线条与乐器进出"
      />
      <SlotTape
        x={90}
        y={119}
        cellH={45}
        cells={[
          { text: "A", w: 155, hue: "blue" },
          { text: "A′", w: 155, hue: "blue" },
          { text: "B", w: 155, hue: "peach" },
          { text: "A", w: 155, hue: "blue" },
        ]}
      />
      <path
        d="M104 237 L190 208 L276 237 L362 208 L448 237 L534 208 L620 237 L706 208"
        fill="none"
        stroke="#5c93bf"
        strokeWidth={3}
      />
      <path
        d="M104 268 H302 M342 268 H540 M580 268 H706"
        fill="none"
        stroke="#6a9e67"
        strokeWidth={7}
      />
      <Card
        x={58}
        y={326}
        w={208}
        h={92}
        title="什么时候算换了一段？"
        hue="blue"
        onClick={select ? () => select("mu-06-form") : undefined}
      />
      <Card
        x={296}
        y={326}
        w={208}
        h={92}
        title="十个人就是十条线吗？"
        hue="sage"
        onClick={select ? () => select("mu-06-texture") : undefined}
      />
      <Card
        x={534}
        y={326}
        w={208}
        h={92}
        title="加乐器为何更听不清？"
        hue="peach"
        onClick={select ? () => select("mu-06-arrange") : undefined}
      />
      <Caption y={468}>大结构安排回来与离开，局部编配安排突出与退让</Caption>
    </>
  );
}

function PhraseGroups() {
  return (
    <>
      <Heading
        title="先听到两句相似，再听到一句明显不同"
        sub="字母只是标记；下面的轮廓、尾音和停顿给出分组依据"
      />
      <DiagramZone
        x={58}
        y={116}
        w={684}
        h={277}
        title="同一组材料的四次出现"
        hue="paper"
      >
        {[
          { x: 91, s: "a", d: "M91 243 L126 211 L161 227 L196 259" },
          { x: 251, s: "a′", d: "M251 243 L286 211 L321 227 L356 278" },
          { x: 411, s: "b", d: "M411 278 L446 259 L481 211 L516 195" },
          { x: 571, s: "a", d: "M571 243 L606 211 L641 227 L676 259" },
        ].map((v) => (
          <g key={v.x}>
            <text x={v.x + 52} y={172} textAnchor="middle" fontSize={19}>
              {v.s}
            </text>
            <path
              d={v.d}
              stroke={v.s === "b" ? "#cf745c" : "#5c93bf"}
              strokeWidth={3}
              fill="none"
            />
            <path d={`M${v.x} 320 h105`} stroke="#231f1d" strokeWidth={1.5} />
          </g>
        ))}
        <text x={223} y={367} textAnchor="middle" fontSize={13}>
          相似开头，尾部稍变
        </text>
        <text x={464} y={367} textAnchor="middle" fontSize={13}>
          方向与落点改变
        </text>
        <text x={624} y={367} textAnchor="middle" fontSize={13}>
          熟悉材料回来
        </text>
      </DiagramZone>
      <Caption y={436}>
        真正的分组还要听句尾、和声与织体；不要求每句都一样长
      </Caption>
      <Caption y={474}>先圈相似材料，再观察哪里离开、哪里返回</Caption>
    </>
  );
}

function Aaba() {
  return (
    <>
      <Heading
        title="走过对比段，再回来，原材料有了新的位置"
        sub="A 的轮廓保持可辨认；B 改变方向与音区"
      />
      <SlotTape
        x={80}
        y={115}
        cellH={51}
        cells={[
          { text: "A · 建立", w: 160, hue: "blue" },
          { text: "A · 重申", w: 160, hue: "blue" },
          { text: "B · 对比", w: 160, hue: "peach" },
          { text: "A · 返回", w: 160, hue: "blue" },
        ]}
      />
      {[0, 1, 3].map((i) => (
        <g key={i}>
          <path
            d={`M${104 + i * 160} 292 l28 -36 l28 18 l28 36 l24 -18`}
            fill="none"
            stroke="#5c93bf"
            strokeWidth={3}
          />
        </g>
      ))}
      <path
        d="M424 310 L452 292 L480 256 L508 220 L536 238"
        fill="none"
        stroke="#cf745c"
        strokeWidth={3}
      />
      <path
        d="M160 365 Q400 438 640 365"
        fill="none"
        stroke="#886eb0"
        strokeWidth={2}
        strokeDasharray="5 5"
      />
      <text x={400} y={445} textAnchor="middle" fontSize={14}>
        B 带来距离，返回的 A 接住熟悉感
      </text>
      <Caption y={475}>字母表示材料关系；具体小节数与重复次数可以变化</Caption>
    </>
  );
}

function VerseChorus() {
  return (
    <>
      <Heading
        title="旋律与歌词的返回方式，帮助认出段落身份"
        sub="主歌叙述继续推进，副歌反复呈现核心材料"
      />
      <ArtifactWindow x={58} y={112} w={684} h={132} title="第一轮" hue="blue">
        <SlotTape
          x={82}
          y={171}
          cellH={45}
          cells={[
            { text: "主歌 · 旋律 v／歌词 1", w: 318, hue: "blue" },
            { text: "副歌 · 旋律 c／核心句", w: 318, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 252],
          [400, 278],
        ]}
      />
      <ArtifactWindow x={58} y={292} w={684} h={132} title="第二轮" hue="sage">
        <SlotTape
          x={82}
          y={351}
          cellH={45}
          cells={[
            { text: "主歌 · 旋律 v／歌词 2", w: 318, hue: "sage" },
            { text: "副歌 · 旋律 c／核心句", w: 318, hue: "yellow" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={470}>
        上面的主歌内容更新，副歌的核心材料再次出现；响度只是可能的线索
      </Caption>
    </>
  );
}

function Monophony() {
  return (
    <>
      <Heading
        title="一人独奏与多人齐奏，都可能只展开同一条线"
        sub="下面多人相隔八度齐奏，旋律的方向与节奏仍完全对应"
      />
      <DiagramZone x={58} y={111} w={684} h={125} title="独奏" hue="blue">
        <path
          d="M105 190 L223 162 L341 190 L459 148 L577 176 L695 190"
          stroke="#5c93bf"
          strokeWidth={3}
          fill="none"
        />
        <text x={695} y={220} textAnchor="end" fontSize={13}>
          一条旋律
        </text>
      </DiagramZone>
      <DiagramZone
        x={58}
        y={295}
        w={684}
        h={131}
        title="多人齐奏 · 八度叠置"
        hue="sage"
      >
        <path
          d="M105 349 L223 321 L341 349 L459 307 L577 335 L695 349"
          stroke="#5c93bf"
          strokeWidth={3}
          fill="none"
        />
        <path
          d="M105 389 L223 361 L341 389 L459 347 L577 375 L695 389"
          stroke="#6a9e67"
          strokeWidth={3}
          fill="none"
        />
        {[105, 223, 341, 459, 577, 695].map((x) => (
          <line
            key={x}
            x1={x}
            y1={349}
            x2={x}
            y2={389}
            stroke="#c8bfb1"
            strokeDasharray="3 5"
          />
        ))}
        <text x={695} y={415} textAnchor="end" fontSize={13}>
          同一旋律的两种音区
        </text>
      </DiagramZone>
      <Caption y={473}>演奏人数增加了，独立的旋律材料并没有随之增加</Caption>
    </>
  );
}

function Heterophony() {
  return (
    <>
      <Heading
        title="重要落点相遇，中间的路各自走"
        sub="蓝线较简，紫线加花；两者仍围绕同一条旋律骨架"
      />
      <DiagramZone
        x={58}
        y={119}
        w={684}
        h={293}
        title="支声织体 · 同曲异饰"
        hue="lavender"
      >
        <path
          d="M108 308 L252 236 L396 260 L540 188 L684 308"
          stroke="#5c93bf"
          strokeWidth={4}
          fill="none"
        />
        <path
          d="M108 308 L145 270 L180 284 L216 242 L252 236 L288 201 L324 236 L360 225 L396 260 L432 225 L468 239 L504 190 L540 188 L576 217 L612 208 L648 263 L684 308"
          stroke="#886eb0"
          strokeWidth={3}
          fill="none"
        />
        {[
          { x: 108, y: 308, s: "C" },
          { x: 252, y: 236, s: "E" },
          { x: 396, y: 260, s: "D" },
          { x: 540, y: 188, s: "G" },
          { x: 684, y: 308, s: "C" },
        ].map((v) => (
          <g key={v.x}>
            <circle
              cx={v.x}
              cy={v.y}
              r={10}
              fill="#f5df98"
              stroke="#231f1d"
              strokeWidth={1.5}
            />
            <text x={v.x} y={v.y + 37} textAnchor="middle" fontSize={16}>
              {v.s}
            </text>
          </g>
        ))}
        <text x={400} y={388} textAnchor="middle" fontSize={13}>
          共同落点相合，局部加花分开
        </text>
      </DiagramZone>
      <Caption y={469}>
        分合不是弹错，而可以是组织方式；先辨认它们共享的旋律
      </Caption>
    </>
  );
}

function HomophonyPolyphony() {
  return (
    <>
      <Heading
        title="是前景加支撑，还是两条都值得跟下去的线？"
        sub="颜色表示旋律材料；背景和弦的竖向音组不等于独立旋律"
      />
      <DiagramZone
        x={58}
        y={116}
        w={318}
        h={289}
        title="主调 · 旋律与伴奏"
        hue="blue"
      >
        <path
          d="M91 205 L152 177 L213 205 L274 163 L335 191"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        {[122, 213, 304].map((x) => (
          <g key={x}>
            {[285, 309, 333].map((y) => (
              <ellipse key={y} cx={x} cy={y} rx={9} ry={6} fill="#8c847a" />
            ))}
            <path d={`M${x + 8} 285 v48`} stroke="#8c847a" strokeWidth={2} />
          </g>
        ))}
        <text x={217} y={379} textAnchor="middle" fontSize={13}>
          上方旋律突出，下方提供和声
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={116}
        w={318}
        h={289}
        title="复调 · 旋律间相互展开"
        hue="sage"
      >
        <path
          d="M457 205 L518 177 L579 205 L640 163 L701 191"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        <path
          d="M457 326 L497 299 L538 313 L579 272 L620 286 L661 326 L701 299"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={4}
        />
        {[457, 518, 579, 640, 701].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={[205, 177, 205, 163, 191][i]}
            r={6}
            fill="#5c93bf"
          />
        ))}
        <text x={583} y={379} textAnchor="middle" fontSize={13}>
          轮流跟蓝线与绿线，都有去向
        </text>
      </DiagramZone>
      <Caption y={470}>
        不是以复杂程度排高低：同一作品可按表达需要在不同织体间转换
      </Caption>
    </>
  );
}

function Roles() {
  return (
    <>
      <Heading
        title="先安排工作，再挑选承担工作的音色"
        sub="纵轴是相对音域；每条横线是一个声部的活动范围"
      />
      <ArtifactWindow
        x={58}
        y={110}
        w={684}
        h={305}
        title="一段旋律的编配分工"
        hue="paper"
      >
        <text x={88} y={181} fontSize={14}>
          较高
        </text>
        <text x={88} y={371} fontSize={14}>
          较低
        </text>
        <Arrow
          points={[
            [127, 362],
            [127, 175],
          ]}
        />
        <path
          d="M205 195 L300 171 L395 195 L490 158 L585 182 L685 195"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        <text x={205} y={228} fontSize={14}>
          主旋律 · 人声或旋律乐器
        </text>
        <path
          d="M205 283 H360 M410 283 H565 M615 283 H685"
          stroke="#886eb0"
          strokeWidth={10}
        />
        <text x={205} y={317} fontSize={14}>
          和声支撑 · 留出旋律的位置
        </text>
        <path
          d="M205 359 H395 M490 359 H685"
          stroke="#6a9e67"
          strokeWidth={10}
        />
        <text x={205} y={394} fontSize={14}>
          低音 · 支撑根基与运动方向
        </text>
      </ArtifactWindow>
      <Caption y={469}>
        节奏型可以交给打击乐，也可由低音、和弦或旋律共同承担
      </Caption>
    </>
  );
}

function Masking() {
  return (
    <>
      <Heading
        title="伴奏退开一些，旋律才有地方被听见"
        sub="蓝线是主旋律，灰线是连续伴奏的活动区域"
      />
      <DiagramZone
        x={58}
        y={114}
        w={318}
        h={292}
        title="同处中音区 · 持续密集"
        hue="peach"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M90 ${208 + i * 15} Q149 ${178 + i * 15} 210 ${208 + i * 15} T340 ${208 + i * 15}`}
            fill="none"
            stroke="#b3aba0"
            strokeWidth={4}
          />
        ))}
        <path
          d="M90 239 L151 213 L212 239 L273 197 L340 225"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        <text x={217} y={370} textAnchor="middle" fontSize={13}>
          前景与背景挤在一起
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={114}
        w={318}
        h={292}
        title="错开音域 · 给出间隙"
        hue="sage"
      >
        <path
          d="M456 239 L517 213 L578 239 L639 197 L706 225"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={4}
        />
        <path
          d="M456 315 h64 M562 315 h64 M668 315 h38 M456 337 h64 M562 337 h64 M668 337 h38"
          fill="none"
          stroke="#9c9489"
          strokeWidth={5}
        />
        <text x={583} y={370} textAnchor="middle" fontSize={13}>
          伴奏下移，也在时间上留白
        </text>
      </DiagramZone>
      <Caption y={444}>
        还可减少伴奏音数、改音色或减弱力度；先找遮挡来自哪一层
      </Caption>
      <Caption y={473}>
        最终平衡要用耳朵核对，谱上写相同力度不保证同样突出
      </Caption>
    </>
  );
}

function Entries() {
  return (
    <>
      <Heading
        title="从少到多，再留白，段落就有了呼吸"
        sub="横向三段乐句；线段表示声部实际进入与退出的时间"
      />
      <SlotTape
        x={176}
        y={112}
        cellH={43}
        cells={[
          { text: "第一句", w: 176, hue: "blue" },
          { text: "第二句", w: 176, hue: "yellow" },
          { text: "尾句", w: 176, hue: "sage" },
        ]}
      />
      <text x={78} y={215} fontSize={14}>
        旋律
      </text>
      <text x={78} y={282} fontSize={14}>
        低音
      </text>
      <text x={78} y={349} fontSize={14}>
        和声
      </text>
      <text x={78} y={416} fontSize={14}>
        回应
      </text>
      {[176, 352, 528, 704].map((x) => (
        <line
          key={x}
          x1={x}
          y1={174}
          x2={x}
          y2={430}
          stroke="#d2cabb"
          strokeDasharray="4 5"
        />
      ))}
      <path
        d="M182 210 L226 188 L270 210 L314 199 L358 210 L402 177 L446 199 L490 188 L534 210 L578 199 L622 222 L666 222"
        stroke="#5c93bf"
        strokeWidth={3}
        fill="none"
      />
      <path d="M182 277 H660" stroke="#6a9e67" strokeWidth={9} />
      <path d="M358 344 H519 M534 344 H604" stroke="#886eb0" strokeWidth={9} />
      <path
        d="M424 411 l30 -18 l30 18 M550 411 l30 -18 l30 18"
        stroke="#cf745c"
        strokeWidth={3}
        fill="none"
      />
      <Caption y={472}>
        第二句增加层次，尾句逐步退出；最后的空隙为收束与下一段服务
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-06-guide": [
    {
      label: "段落织体编配三种层次的疑问入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-06-form": [
    {
      label: "相似动机变化尾音对比材料与返回的句法分组",
      render: () => <PhraseGroups />,
    },
    { label: "AABA相似轮廓对比方向与末段返回", render: () => <Aaba /> },
    { label: "主歌歌词更新与副歌核心材料返回", render: () => <VerseChorus /> },
  ],
  "mu-06-texture": [
    { label: "独奏与八度齐奏保持同一旋律层次", render: () => <Monophony /> },
    {
      label: "支声同曲异饰共同骨干落点与局部加花",
      render: () => <Heterophony />,
    },
    {
      label: "主调旋律伴奏与复调独立旋律同时展开",
      render: () => <HomophonyPolyphony />,
    },
  ],
  "mu-06-arrange": [
    { label: "旋律和声低音相对音域与编配职责", render: () => <Roles /> },
    { label: "同音区遮挡与错开音域时间的前景背景", render: () => <Masking /> },
    { label: "三句中旋律低音和声回应的实际进出", render: () => <Entries /> },
  ],
};
