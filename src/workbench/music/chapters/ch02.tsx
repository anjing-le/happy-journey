import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  SlotTape,
  DiagramZone,
  ArtifactWindow,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

export const lessons: Lesson[] = [
  {
    id: "mu-02-guide",
    title: "本章导读",
    scene: "mu-02-guide",
    isOverview: true,
    steps: [
      {
        title: "音符都弹对了，为什么还是合不起来？",
        lead: "节奏需要共享时间坐标，也需要知道怎样分组。",
        points: [
          { label: "拍点", text: "先建立稳定脉搏，再安放各个起音。" },
          { label: "分组", text: "重音层级与细分共同形成拍感。" },
          { label: "记录", text: "时值与谱面把位置交给另一个人。" },
        ],
        takeaway: "合奏先统一拍点、计数单位和进入位置，再增加细节。",
        anchor: "先踩稳定拍点",
      },
    ],
  },
  {
    id: "mu-02-beat",
    title: "2.1 拍点、速度与节奏",
    scene: "mu-02-beat",
    steps: [
      {
        title: "脚下的拍点，与嘴里的节奏可以不同",
        lead: "拍点提供参照，节奏安排声音何时进出。",
        points: [
          { label: "拍点", text: "持续感受到的周期性脉搏。" },
          { label: "节奏", text: "起音、持续和休止组成的时间关系。" },
          { label: "配合", text: "不必每拍都发声，也能维持内心拍点。" },
        ],
        takeaway: "练节奏时让脚或手保持拍点，嘴单独读起音。",
        anchor: "给拍点定速度",
      },
      {
        title: "BPM 数的是指定单位，不是所有音符",
        lead: "速度标记必须同时说明哪一种音符算一拍。",
        points: [
          { label: "单位", text: "四分音符 = 60，表示每分钟 60 个四分单位。" },
          { label: "间隔", text: "四分音符 = 120，每个单位相隔半秒。" },
          { label: "节奏", text: "速度翻倍时，原有时值比例仍可保持。" },
        ],
        takeaway: "看节拍器先看音符单位，别只看 60 或 120。",
        anchor: "把一拍分开",
      },
      {
        title: "更密的起音，不必把大拍催快",
        lead: "细分把同一拍切成等长的小格。",
        points: [
          { label: "二等分", text: "常见单拍子中，一拍可以均分成两个。" },
          { label: "对齐", text: "小格的总长仍等于原来一拍。" },
          { label: "练习", text: "读出空着的小格，有助准确留住休止。" },
        ],
        takeaway: "先把细分读均匀，再让部分格子发声，拍点保持原速。",
        anchor: "把拍点分组",
      },
    ],
  },
  {
    id: "mu-02-meter",
    title: "2.2 拍号、细分与重音",
    scene: "mu-02-meter",
    steps: [
      {
        title: "拍子让连续拍点有了反复的层级",
        lead: "小节标出分组，强拍不要求每次都弹得更响。",
        points: [
          { label: "四拍", text: "4/4 每小节容纳四个四分音符单位。" },
          { label: "层级", text: "第一拍常承担分组起点，第三拍可有次级重心。" },
          { label: "表现", text: "结构重音与实际演奏重音可以不同。" },
        ],
        takeaway: "读谱先找每小节的起点，再处理跨拍和弱起。",
        anchor: "并看两种六格",
      },
      {
        title: "六个八分音符，可以分成三组，也能分两组",
        lead: "3/4 常是三拍，6/8 常是每拍三分的两拍。",
        points: [
          { label: "3/4", text: "三个四分大拍，各自分成两个八分。" },
          { label: "6/8", text: "两个附点四分大拍，各自分成三个八分。" },
          { label: "判断", text: "总时值相同，重音与连梁分组仍不同。" },
        ],
        takeaway: "遇到 6/8，先试着数两个大拍，每拍再数三个细分。",
        anchor: "把重音挪开",
      },
      {
        title: "切分借走强位的起音，拍点仍然继续",
        lead: "弱位起音延续到强位，会改变重心的听感。",
        points: [
          { label: "背景", text: "先建立稳定细分，才听得出重音偏移。" },
          { label: "延续", text: "强位可以只有延续的声音，没有新起音。" },
          { label: "保持", text: "内心拍点继续走，不追着每个起音重置。" },
        ],
        takeaway: "练切分先读全细分，用延音跨过强位，身体继续打拍。",
        anchor: "读音符时值",
      },
    ],
  },
  {
    id: "mu-02-notation",
    title: "2.3 时值、休止与谱面",
    scene: "mu-02-notation",
    steps: [
      {
        title: "音符形状，写出时长的比例",
        lead: "空心、实心、符干与符尾共同区分时值。",
        points: [
          {
            label: "对半",
            text: "一个二分等于两个四分，一个四分等于两个八分。",
          },
          { label: "速度", text: "符号本身不固定几秒，要结合速度标记。" },
          { label: "休止", text: "休止符占用同样的时间，只是不发声。" },
        ],
        takeaway: "读时值先换算为共同细分，再检查一小节是否装满。",
        anchor: "连接附点延音",
      },
      {
        title: "附点加一半，延音线把同音时值接起来",
        lead: "延音线下的第二个同音，不重新起奏。",
        points: [
          { label: "附点", text: "附点四分等于四分加八分。" },
          { label: "延音线", text: "连接同音高，常用来跨过拍点或小节线。" },
          { label: "圆滑线", text: "跨不同音的弧线通常提示连贯奏法。" },
        ],
        takeaway: "遇到弧线先核对两端音高，再决定是延长还是连奏。",
        anchor: "让谱面有坐标",
      },
      {
        title: "横向走时间，纵向找音高，谱号给参照",
        lead: "五线谱的位置必须配上谱号才能确定音名。",
        points: [
          { label: "谱号", text: "高音谱号把第二线确定为 G4。" },
          { label: "音高", text: "相邻线与间按音名字母顺序交替。" },
          { label: "节奏", text: "横向间距方便阅读，精确时值仍读符号。" },
        ],
        takeaway: "拿到谱先看谱号、调号、拍号和速度，再从音符开始。",
        anchor: "进入音程旋律",
      },
    ],
  },
];

export const chapter: Chapter = {
  id: "mu-ch02",
  title: "第 02 章 节拍节奏与记谱",
  swatch: "#f5df98",
  lessons,
};

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="一起拍手，为什么有人总是抢半拍？"
        sub="把共同脉搏、分组方式和写下来的时值分别对齐"
      />
      {[130, 310, 490, 670].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={174}
            r={i === 0 ? 22 : 15}
            fill={i === 0 ? "#f5df98" : "#fffdf9"}
            stroke="#231f1d"
            strokeWidth={2}
          />
          <text x={x} y={180} textAnchor="middle" fontSize={16}>
            {i + 1}
          </text>
        </g>
      ))}
      <path d="M130 223 H670" stroke="#231f1d" strokeWidth={2} />
      <Card
        x={58}
        y={293}
        w={208}
        h={96}
        title="拍得更密就是更快吗？"
        hue="blue"
        onClick={select ? () => select("mu-02-beat") : undefined}
      />
      <Card
        x={296}
        y={293}
        w={208}
        h={96}
        title="3/4 和 6/8 差在哪？"
        hue="yellow"
        onClick={select ? () => select("mu-02-meter") : undefined}
      />
      <Card
        x={534}
        y={293}
        w={208}
        h={96}
        title="这条弧线要重新弹吗？"
        hue="lavender"
        onClick={select ? () => select("mu-02-notation") : undefined}
      />
      <Caption y={452}>先让身体找到时间，再让眼睛读懂符号</Caption>
    </>
  );
}

function Pulse() {
  return (
    <>
      <Heading
        title="脚下持续走，拍手不必每一下都跟着"
        sub="四个大拍是共同坐标，拍手有自己的进出"
      />
      <text x={63} y={139} fontSize={14}>
        脚
      </text>
      <line x1={130} y1={149} x2={710} y2={149} stroke="#bfb7aa" />
      {[150, 310, 470, 630].map((x, i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={149}
            r={14}
            fill="#f5df98"
            stroke="#231f1d"
            strokeWidth={2}
          />
          <text x={x} y={194} textAnchor="middle" fontSize={14}>
            {i + 1}
          </text>
          <line
            x1={x}
            y1={215}
            x2={x}
            y2={374}
            stroke="#c9c1b4"
            strokeDasharray="4 5"
          />
        </g>
      ))}
      <text x={63} y={285} fontSize={14}>
        手
      </text>
      {[150, 390, 470, 550].map((x) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={290}
            rx={12}
            ry={8}
            fill="#5c93bf"
            transform={`rotate(-18 ${x} 290)`}
          />
          <path d={`M${x + 10} 290 v-45`} stroke="#231f1d" strokeWidth={2} />
        </g>
      ))}
      <path
        d="M150 340 H300 M390 340 H455 M470 340 H535 M550 340 H625"
        stroke="#5c93bf"
        strokeWidth={5}
      />
      <Caption y={412}>
        空着的地方没有拍手，脚下的拍点仍按原来的间隔继续
      </Caption>
      <Caption y={467}>节奏可以落在拍上，也可以落在拍与拍之间</Caption>
    </>
  );
}

function Tempo() {
  return (
    <>
      <Heading
        title="都是四分音符，给它们两种速度"
        sub="横轴统一用秒，直接比较起音间隔"
      />
      <ArtifactWindow
        x={58}
        y={110}
        w={684}
        h={136}
        title="四分音符 = 60"
        hue="blue"
      >
        <line x1={113} y1={190} x2={693} y2={190} stroke="#bfb7aa" />
        {[113, 303, 493, 683].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={190} r={10} fill="#bad6ec" stroke="#231f1d" />
            <text x={x} y={228} textAnchor="middle" fontSize={13}>
              {i} s
            </text>
          </g>
        ))}
      </ArtifactWindow>
      <ArtifactWindow
        x={58}
        y={296}
        w={684}
        h={136}
        title="四分音符 = 120"
        hue="peach"
      >
        <line x1={113} y1={376} x2={693} y2={376} stroke="#bfb7aa" />
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i}>
            <circle
              cx={113 + i * 95}
              cy={376}
              r={10}
              fill="#eaa390"
              stroke="#231f1d"
            />
            <text x={113 + i * 95} y={414} textAnchor="middle" fontSize={13}>
              {i * 0.5} s
            </text>
          </g>
        ))}
      </ArtifactWindow>
      <Caption y={474}>
        换速度改变每拍几秒；换音符密度改变一拍里发声几次
      </Caption>
    </>
  );
}

function Subdivision() {
  return (
    <>
      <Heading
        title="一拍切成两份，总时间没有增加"
        sub="四分拍点走四次，八分细分恰好装进八格"
      />
      {[130, 290, 450, 610].map((x, i) => (
        <g key={x}>
          <StepBadge x={x} y={122} num={i + 1} />
          <path d={`M${x} 151 v48`} stroke="#231f1d" strokeWidth={2} />
          <path
            d={`M${x} 199 l-35 42 M${x} 199 l45 42`}
            fill="none"
            stroke="#5c93bf"
            strokeWidth={2}
          />
        </g>
      ))}
      <SlotTape
        x={90}
        y={259}
        cellH={53}
        cells={[
          { text: "1", w: 80, hue: "blue" },
          { text: "&", w: 80 },
          { text: "2", w: 80, hue: "blue" },
          { text: "&", w: 80 },
          { text: "3", w: 80, hue: "blue" },
          { text: "&", w: 80 },
          { text: "4", w: 80, hue: "blue" },
          { text: "&", w: 80 },
        ]}
      />
      <text x={400} y={363} textAnchor="middle" fontSize={22}>
        四个大拍 = 八个均匀细分
      </text>
      <Caption y={419}>
        先连续数「1 & 2 & 3 & 4 &」，再选其中几个位置起音
      </Caption>
      <Caption y={468}>细分是时间尺；没发声的那一格也占用时间</Caption>
    </>
  );
}

function Bar() {
  return (
    <>
      <Heading
        title="四拍一轮：开始处有了反复的重心"
        sub="下方层级表示结构位置，不是每次必须演奏的音量"
      />
      <text x={73} y={178} fontSize={27} fontWeight={700}>
        4
      </text>
      <text x={73} y={222} fontSize={27} fontWeight={700}>
        4
      </text>
      <line
        x1={115}
        y1={130}
        x2={115}
        y2={265}
        stroke="#231f1d"
        strokeWidth={2}
      />
      <line
        x1={423}
        y1={130}
        x2={423}
        y2={265}
        stroke="#231f1d"
        strokeWidth={2}
      />
      <line
        x1={731}
        y1={130}
        x2={731}
        y2={265}
        stroke="#231f1d"
        strokeWidth={2}
      />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 155 + i * 77;
        const rank = [3, 1, 2, 1][i % 4];
        return (
          <g key={i}>
            <ellipse cx={x} cy={207} rx={10} ry={7} fill="#231f1d" />
            <path d={`M${x + 9} 207 v-45`} stroke="#231f1d" strokeWidth={2} />
            <text x={x} y={287} textAnchor="middle" fontSize={14}>
              {(i % 4) + 1}
            </text>
            {Array.from({ length: rank }, (_, j) => (
              <circle key={j} cx={x} cy={330 + j * 24} r={7} fill="#c99e32" />
            ))}
          </g>
        );
      })}
      <Caption y={433}>强　弱　次强　弱　　　　　强　弱　次强　弱</Caption>
      <Caption y={474}>演奏可以制造反拍重音，但小节的时间坐标仍在</Caption>
    </>
  );
}

function Six() {
  return (
    <>
      <Heading
        title="格子同样多，连起来的方式改变了大拍"
        sub="先看连梁，再数每个大拍下面有几个小格"
      />
      <DiagramZone
        x={58}
        y={111}
        w={684}
        h={137}
        title="3/4 · 三个大拍，各分二"
        hue="blue"
      >
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path
              d={`M${130 + i * 210} 178 h90`}
              stroke="#5c93bf"
              strokeWidth={8}
            />
            {[0, 1].map((j) => (
              <g key={j}>
                <path
                  d={`M${130 + i * 210 + j * 90} 178 v38`}
                  stroke="#231f1d"
                  strokeWidth={2}
                />
                <ellipse
                  cx={121 + i * 210 + j * 90}
                  cy={216}
                  rx={10}
                  ry={7}
                  fill="#231f1d"
                />
              </g>
            ))}
            <text x={166 + i * 210} y={151} textAnchor="middle" fontSize={14}>
              {i + 1}
            </text>
          </g>
        ))}
      </DiagramZone>
      <DiagramZone
        x={58}
        y={300}
        w={684}
        h={137}
        title="6/8 · 两个大拍，各分三"
        hue="lavender"
      >
        {[0, 1].map((i) => (
          <g key={i}>
            <path
              d={`M${130 + i * 315} 367 h180`}
              stroke="#886eb0"
              strokeWidth={8}
            />
            {[0, 1, 2].map((j) => (
              <g key={j}>
                <path
                  d={`M${130 + i * 315 + j * 90} 367 v38`}
                  stroke="#231f1d"
                  strokeWidth={2}
                />
                <ellipse
                  cx={121 + i * 315 + j * 90}
                  cy={405}
                  rx={10}
                  ry={7}
                  fill="#231f1d"
                />
              </g>
            ))}
            <text x={211 + i * 315} y={340} textAnchor="middle" fontSize={14}>
              {i + 1}
            </text>
          </g>
        ))}
      </DiagramZone>
      <Caption y={474}>
        三组「一二」与两组「一二三」，听到的是不同的摆动
      </Caption>
    </>
  );
}

function Syncopation() {
  return (
    <>
      <Heading
        title="起音提前半拍，持续的声音跨过下一拍"
        sub="圆点是拍点，粗线是持续；弧线连接相同音高"
      />
      <SlotTape
        x={90}
        y={106}
        cellH={42}
        cells={[
          { text: "1", w: 80, hue: "yellow" },
          { text: "&", w: 80 },
          { text: "2", w: 80, hue: "yellow" },
          { text: "&", w: 80 },
          { text: "3", w: 80, hue: "yellow" },
          { text: "&", w: 80 },
          { text: "4", w: 80, hue: "yellow" },
          { text: "&", w: 80 },
        ]}
      />
      {[130, 290, 450, 610].map((x) => (
        <g key={x}>
          <line
            x1={x}
            y1={164}
            x2={x}
            y2={393}
            stroke="#c5bdaf"
            strokeDasharray="4 5"
          />
          <circle cx={x} cy={383} r={9} fill="#f5df98" stroke="#231f1d" />
        </g>
      ))}
      <path
        d="M130 273 H205 M210 273 H365 M370 273 H445 M450 273 H605 M610 273 H685"
        stroke="#5c93bf"
        strokeWidth={12}
      />
      {[130, 210, 370, 450, 610].map((x) => (
        <ellipse key={x} cx={x} cy={249} rx={11} ry={8} fill="#231f1d" />
      ))}
      <ellipse
        cx={290}
        cy={249}
        rx={11}
        ry={8}
        fill="#fffdf9"
        stroke="#231f1d"
        strokeWidth={2}
      />
      <path
        d="M213 232 Q250 203 287 232"
        fill="none"
        stroke="#231f1d"
        strokeWidth={2}
      />
      <text x={289} y={319} textAnchor="middle" fontSize={13}>
        第二拍没有新起音
      </text>
      <Caption y={433}>听到的重心被提前，但底下四个拍点仍保持等距</Caption>
      <Caption y={472}>空心标出的第二拍位置，只标延续，不再弹一下</Caption>
    </>
  );
}

function Values() {
  return (
    <>
      <Heading
        title="把音符一层层对半，时间就能对齐"
        sub="这里以四分音符为一拍：二分两拍，八分半拍"
      />
      <DiagramZone
        x={58}
        y={108}
        w={684}
        h={287}
        title="同样两拍的四种写法"
        hue="paper"
      >
        <ellipse
          cx={174}
          cy={167}
          rx={13}
          ry={9}
          fill="#fffdf9"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <path d="M186 167 V133" stroke="#231f1d" strokeWidth={2} />
        <text x={315} y={174} fontSize={15}>
          二分音符　2 拍
        </text>
        {[150, 230].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={231} rx={11} ry={8} />
            <path d={`M${x + 10} 231 v-36`} stroke="#231f1d" strokeWidth={2} />
          </g>
        ))}
        <text x={315} y={238} fontSize={15}>
          两个四分　1 + 1
        </text>
        {[130, 170, 210, 250].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={295} rx={10} ry={7} />
            <path d={`M${x + 9} 295 v-35`} stroke="#231f1d" strokeWidth={2} />
          </g>
        ))}
        <path d="M139 260 H259" stroke="#231f1d" strokeWidth={5} />
        <text x={315} y={302} fontSize={15}>
          四个八分　½ + ½ + ½ + ½
        </text>
        <path transform="translate(0,0)" d="M168 326 L180 343 L173 352 L183 366 C172 359 163 367 173 377 C155 378 155 359 169 359 L160 348 L169 337 Z" fill="#231f1d"/>
        <path transform="translate(56,0)" d="M168 326 L180 343 L173 352 L183 366 C172 359 163 367 173 377 C155 378 155 359 169 359 L160 348 L169 337 Z" fill="#231f1d"/>
        <text x={315} y={367} fontSize={15}>
          两个四分休止　同样经过 2 拍
        </text>
      </DiagramZone>
      <Caption y={440}>符尾或连梁增加一层，通常把时值再对半分一次</Caption>
      <Caption y={474}>休止符不是停下计数，而是在继续计数时不发声</Caption>
    </>
  );
}

function DotsTies() {
  return (
    <>
      <Heading
        title="一个附点，与一条延音线，可以写出相同时长"
        sub="四分为一拍；每格半拍，下面两行都持续一拍半"
      />
      <SlotTape
        x={90}
        y={111}
        cellH={44}
        cells={[
          { text: "½", w: 100, hue: "blue" },
          { text: "½", w: 100, hue: "blue" },
          { text: "½", w: 100, hue: "yellow" },
          { text: "½", w: 100 },
          { text: "½", w: 100 },
          { text: "½", w: 100 },
        ]}
      />
      <ellipse cx={140} cy={229} rx={12} ry={8} />
      <path d="M151 229 V183" stroke="#231f1d" strokeWidth={2} />
      <circle cx={174} cy={225} r={4} />
      <path d="M140 261 H390" stroke="#5c93bf" strokeWidth={12} />
      <text x={499} y={237} fontSize={17}>
        1 + ½ = 1½ 拍
      </text>
      <ellipse cx={140} cy={348} rx={12} ry={8} />
      <ellipse cx={340} cy={348} rx={12} ry={8} />
      <path
        d="M151 348 V302 M351 348 V302 Q376 309 363 328"
        stroke="#231f1d"
        strokeWidth={2}
        fill="none"
      />
      <path
        d="M154 361 Q240 399 327 361"
        fill="none"
        stroke="#231f1d"
        strokeWidth={2}
      />
      <path d="M140 412 H390" stroke="#6a9e67" strokeWidth={12} />
      <text x={499} y={352} fontSize={17}>
        四分 + 八分
      </text>
      <text x={499} y={383} fontSize={13}>
        同音连接，第二个不重新弹
      </text>
      <Caption y={471}>
        写延音线可以保留拍点或小节边界，让时间分组更清楚
      </Caption>
    </>
  );
}

function Staff() {
  return (
    <>
      <Heading
        title="谱号先把一条线钉住，其余音才找得到位置"
        sub="高音谱号围绕第二线：那里是 G4"
      />
      <ArtifactWindow
        x={58}
        y={112}
        w={684}
        h={282}
        title="高音谱表 · 从下向上读线与间"
        hue="blue"
      >
        {[207, 231, 255, 279, 303].map((y) => (
          <line
            key={y}
            x1={92}
            y1={y}
            x2={704}
            y2={y}
            stroke="#6e675f"
            strokeWidth={1.5}
          />
        ))}
        <text x={100} y={291} fontSize={94}>
          𝄞
        </text>
        {["E4", "F4", "G4", "A4", "B4", "C5", "D5", "E5", "F5"].map((s, i) => (
          <g key={s}>
            <ellipse
              cx={203 + i * 55}
              cy={303 - i * 12}
              rx={11}
              ry={8}
              fill={i === 2 ? "#cf745c" : "#231f1d"}
            />
            <text x={203 + i * 55} y={353} textAnchor="middle" fontSize={13}>
              {s}
            </text>
          </g>
        ))}
        <circle
          cx={313}
          cy={279}
          r={20}
          fill="none"
          stroke="#cf745c"
          strokeWidth={2.5}
        />
      </ArtifactWindow>
      <Caption y={433}>
        五条线之外可加线；换谱号后，同一个位置会对应不同音名
      </Caption>
      <Caption y={474}>横向读先后，纵向读音高，符号形状读时长</Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-02-guide": [
    {
      label: "拍点分组时值三个合奏问题入口",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-02-beat": [
    { label: "脚下四个等距拍点与不等距拍手起音", render: () => <Pulse /> },
    { label: "四分等于60与120时相同秒轴起音对照", render: () => <Tempo /> },
    { label: "四大拍拆为八个均匀八分细分", render: () => <Subdivision /> },
  ],
  "mu-02-meter": [
    { label: "四四拍两个小节的结构重音层级", render: () => <Bar /> },
    { label: "三四拍二分与六八拍三分连梁分组", render: () => <Six /> },
    { label: "弱位起音持续跨过强位的切分", render: () => <Syncopation /> },
  ],
  "mu-02-notation": [
    { label: "二分四分八分与四分休止的两拍等值", render: () => <Values /> },
    { label: "附点四分与四分延音八分的相同时长", render: () => <DotsTies /> },
    { label: "高音谱号第二线G4与五线谱音位", render: () => <Staff /> },
  ],
};
