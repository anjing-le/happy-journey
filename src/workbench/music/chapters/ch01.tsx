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
    id: "mu-01-guide",
    title: "本章导读",
    scene: "mu-01-guide",
    isOverview: true,
    steps: [
      {
        title: "同一个音名，为什么能听出不同乐器？",
        lead: "先把一个声音拆成随时间变化的振动。",
        points: [
          { label: "高低", text: "重复快慢改变音高，音量旋钮另管一件事。" },
          { label: "起落", text: "音头与衰减帮助我们辨认发声方式。" },
          { label: "成分", text: "多个频率一起响，仍可能听成一个音。" },
        ],
        takeaway: "描述声音时，分别说出高低、强弱、长短和音色。",
        anchor: "追踪空气振动",
      },
    ],
  },
  {
    id: "mu-01-pitch",
    title: "1.1 振动、频率与音高",
    scene: "mu-01-pitch",
    steps: [
      {
        title: "声源往返，空气传递压力变化",
        lead: "到达耳边的是扰动，空气并未一路飞过来。",
        points: [
          { label: "发声", text: "弦、膜或空气柱振动，带动周围介质。" },
          { label: "传播", text: "空气局部往返，疏密变化向外传播。" },
          { label: "读图", text: "波形横轴是时间，纵轴是某处声压变化。" },
        ],
        takeaway: "看声波图先认坐标，不把曲线当成空气的行走路线。",
        anchor: "数一秒往返",
      },
      {
        title: "频率数重复次数，音高是耳朵的感受",
        lead: "稳定周期缩短时，通常听起来更高。",
        points: [
          { label: "频率", text: "单位 Hz 表示每秒重复多少次。" },
          { label: "周期", text: "一次完整往返的时间，等于频率的倒数。" },
          { label: "音高", text: "需要结合频谱与听觉，不能只找最高峰。" },
        ],
        takeaway: "想升高一个稳定乐音，要改变重复快慢，不能只增大振幅。",
        anchor: "把频率翻倍",
      },
      {
        title: "升一个八度，对应频率约翻一倍",
        lead: "相同音名可以处在不同音区。",
        points: [
          { label: "比例", text: "八度关系是 2∶1，向下则减半。" },
          { label: "音名", text: "A3、A4、A5 同属 A，实际音高不同。" },
          { label: "基准", text: "以 A4 = 440 Hz 调音时，再推其他音。" },
        ],
        takeaway: "合奏先统一基准音；同名音还要核对处在哪个八度。",
        anchor: "观察振幅大小",
      },
    ],
  },
  {
    id: "mu-01-envelope",
    title: "1.2 强弱与声音包络",
    scene: "mu-01-envelope",
    steps: [
      {
        title: "音高相同，也能一轻一重",
        lead: "振幅改变压力摆动幅度，不改变周期。",
        points: [
          { label: "物理量", text: "声压振幅反映局部压力变化的幅度。" },
          { label: "感知", text: "响度还受频率、时长和听觉状态影响。" },
          { label: "区分", text: "响亮不等于高音，低音也可以很响。" },
        ],
        takeaway: "比较音色前先接近响度，避免把更响误听成更好。",
        anchor: "追踪音头衰减",
      },
      {
        title: "一个音从开始到结束，并不等强",
        lead: "包络画出振幅怎样随时间起落。",
        points: [
          { label: "起音", text: "敲击常迅速达到峰值，拉奏可逐渐进入。" },
          { label: "持续", text: "持续供能能维持声音，停止供能后衰减。" },
          { label: "差异", text: "包络与频谱共同帮助辨认音色。" },
        ],
        takeaway: "模仿一种发声，先模仿音头和收尾，再调持续部分。",
        anchor: "分开时值收音",
      },
      {
        title: "谱上同样一拍，发声可以断开或连住",
        lead: "时值安排占用时间，奏法安排怎样发声。",
        points: [
          { label: "记谱", text: "音符时值给出节奏位置与长度关系。" },
          { label: "触音", text: "断奏常缩短实际发声，留出音间空隙。" },
          { label: "连贯", text: "连奏强调音与音衔接，具体处理依乐器。" },
        ],
        takeaway: "练断奏时保持拍点，别把每次收音后的空隙挤掉。",
        anchor: "拆开频谱成分",
      },
    ],
  },
  {
    id: "mu-01-timbre",
    title: "1.3 泛音、音色与听觉",
    scene: "mu-01-timbre",
    steps: [
      {
        title: "一个乐音，常由许多频率共同组成",
        lead: "波形看时间，频谱看成分。",
        points: [
          { label: "基频", text: "周期性复合声的重复频率。" },
          { label: "谐波", text: "频率为基频整数倍的成分。" },
          { label: "听觉", text: "这些成分常融合为一个有音高的声音。" },
        ],
        takeaway: "看到多个频谱峰，不要直接断言演奏了多个独立音符。",
        anchor: "改变成分配比",
      },
      {
        title: "音高留住，成分配比与起音可以改变",
        lead: "音色同时包含频谱与时间上的特征。",
        points: [
          { label: "配比", text: "高频成分增强，可能使声音更明亮。" },
          { label: "时间", text: "音头噪声、衰减与变化也参与辨认。" },
          { label: "辨认", text: "单张频谱不能唯一反推出一种乐器。" },
        ],
        takeaway: "配器听音既听持续的音身，也听最初怎样进入。",
        anchor: "分辨乐音噪声",
      },
      {
        title: "声音有音高与否，不决定它能不能做音乐",
        lead: "鼓与镲也能用音色和时间组织出结构。",
        points: [
          { label: "乐音", text: "较稳定的周期有助形成明确音高。" },
          { label: "打击声", text: "非整数倍成分与噪声也能构成音色。" },
          { label: "倾听", text: "实际乐器常混合周期声、噪声与瞬态。" },
        ],
        takeaway: "听打击乐先跟进出与强弱，再分辨音色层次。",
        anchor: "进入节奏时间",
      },
    ],
  },
];

export const chapter: Chapter = {
  id: "mu-ch01",
  title: "第 01 章 声音与听觉",
  swatch: "#bad6ec",
  lessons,
};

// 下面只计算物理曲线的采样点；每一页的对象、坐标与构图独立书写。
function pressure(x: number, y: number, w: number, cycles: number, a: number) {
  return Array.from({ length: 241 }, (_, i) => {
    const t = i / 240;
    return `${i ? "L" : "M"}${x + w * t},${y - a * Math.sin(t * cycles * Math.PI * 2)}`;
  }).join(" ");
}

function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="轻轻哼一个音：里面究竟发生了什么？"
        sub="同一个音名，可以低沉、明亮、短促，也可以绵长"
      />
      <path
        d={pressure(92, 179, 610, 5, 38)}
        fill="none"
        stroke="#5c93bf"
        strokeWidth={3}
      />
      <line
        x1={92}
        y1={179}
        x2={702}
        y2={179}
        stroke="#b8afa1"
        strokeDasharray="5 5"
      />
      <Caption y={248}>别急着记术语，先把听到的三个变化分开</Caption>
      <Card
        x={58}
        y={298}
        w={208}
        h={91}
        title="调大音量会升高吗？"
        hue="blue"
        onClick={select ? () => select("mu-01-pitch") : undefined}
      />
      <Card
        x={296}
        y={298}
        w={208}
        h={91}
        title="钢琴为什么留不住音？"
        hue="yellow"
        onClick={select ? () => select("mu-01-envelope") : undefined}
      />
      <Card
        x={534}
        y={298}
        w={208}
        h={91}
        title="同音名为何有不同音色？"
        hue="lavender"
        onClick={select ? () => select("mu-01-timbre") : undefined}
      />
      <Caption y={451}>把声音说准确，是读谱、调音与合奏的共同起点</Caption>
    </>
  );
}

function Air() {
  return (
    <>
      <Heading
        title="弦往返，疏密变化向耳边传过去"
        sub="上面是一刻的空气位置；下面是同一位置先后的压力记录"
      />
      <DiagramZone
        x={58}
        y={106}
        w={684}
        h={138}
        title="某一时刻的空气切面"
        hue="blue"
      >
        <path
          d="M92 139 Q112 166 92 193 Q72 166 92 139"
          fill="#bad6ec"
          stroke="#231f1d"
          strokeWidth={2}
        />
        <text x={92} y={223} textAnchor="middle" fontSize={13}>
          振动面
        </text>
        {Array.from({ length: 35 }, (_, i) => {
          const x = 157 + i * 15 + 8 * Math.sin(i * 0.66);
          return (
            <g key={i} fill="#5c93bf">
              <circle cx={x} cy={154} r={2.6} />
              <circle cx={x} cy={169} r={2.6} />
              <circle cx={x} cy={184} r={2.6} />
            </g>
          );
        })}
        <Arrow
          points={[
            [220, 220],
            [620, 220],
          ]}
        />
      </DiagramZone>
      <ArtifactWindow
        x={58}
        y={287}
        w={684}
        h={133}
        title="固定一个位置，记录压力怎样变"
        hue="paper"
      >
        <line x1={92} y1={365} x2={699} y2={365} stroke="#b8afa1" />
        <path
          d={pressure(92, 365, 595, 4, 28)}
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2.5}
        />
        <text x={697} y={407} textAnchor="end" fontSize={12}>
          时间 →
        </text>
      </ArtifactWindow>
      <Caption y={460}>空气粒子在附近往返，传播的却是不断接力的扰动</Caption>
    </>
  );
}

function Frequency() {
  return (
    <>
      <Heading
        title="同样长的一段时间，数有几次完整重复"
        sub="先用慢下来的波形认识周期，再换算到每秒"
      />
      <DiagramZone
        x={58}
        y={112}
        w={684}
        h={132}
        title="上：每 10 ms 重复一次"
        hue="blue"
      >
        <path
          d={pressure(103, 174, 440, 2, 32)}
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2.6}
        />
        <path
          d="M103 215 v-9 M103 211 H323 M323 215 v-9"
          fill="none"
          stroke="#231f1d"
          strokeWidth={1.5}
        />
        <text x={213} y={234} textAnchor="middle" fontSize={12}>
          10 ms
        </text>
        <text
          x={635}
          y={181}
          textAnchor="middle"
          fontSize={24}
          fontWeight={750}
        >
          100 Hz
        </text>
      </DiagramZone>
      <DiagramZone
        x={58}
        y={296}
        w={684}
        h={132}
        title="下：每 5 ms 重复一次"
        hue="lavender"
      >
        <path
          d={pressure(103, 358, 440, 4, 32)}
          fill="none"
          stroke="#886eb0"
          strokeWidth={2.6}
        />
        <path
          d="M103 399 v-9 M103 395 H213 M213 399 v-9"
          fill="none"
          stroke="#231f1d"
          strokeWidth={1.5}
        />
        <text x={158} y={418} textAnchor="middle" fontSize={12}>
          5 ms
        </text>
        <text
          x={635}
          y={365}
          textAnchor="middle"
          fontSize={24}
          fontWeight={750}
        >
          200 Hz
        </text>
      </DiagramZone>
      <Caption y={470}>
        每行横轴都是 20 ms；下行重复更快，通常听起来更高
      </Caption>
    </>
  );
}

function Octave() {
  return (
    <>
      <Heading
        title="越往高处走，同样一个八度增加的 Hz 越多"
        sub="以 A4 = 440 Hz 为基准，看三个相邻音区"
      />
      <SlotTape
        x={90}
        y={122}
        cellH={65}
        cells={[
          { text: "A3 · 220 Hz", w: 206, hue: "blue" },
          { text: "A4 · 440 Hz", w: 206, hue: "sage" },
          { text: "A5 · 880 Hz", w: 206, hue: "lavender" },
        ]}
      />
      <Arrow
        points={[
          [185, 211],
          [391, 211],
        ]}
      />
      <Arrow
        points={[
          [400, 248],
          [606, 248],
        ]}
      />
      <text x={288} y={242} textAnchor="middle" fontSize={14}>
        × 2
      </text>
      <text x={503} y={279} textAnchor="middle" fontSize={14}>
        × 2
      </text>
      <path
        d={pressure(100, 347, 180, 2, 32)}
        fill="none"
        stroke="#5c93bf"
        strokeWidth={2.4}
      />
      <path
        d={pressure(310, 347, 180, 4, 32)}
        fill="none"
        stroke="#6a9e67"
        strokeWidth={2.4}
      />
      <path
        d={pressure(520, 347, 180, 8, 32)}
        fill="none"
        stroke="#886eb0"
        strokeWidth={2.4}
      />
      <Caption y={418}>三段截取相同时间；越高的音，重复次数越多</Caption>
      <Caption y={466}>
        220 → 440 增加 220；440 → 880 增加 440：耳朵更关心比例
      </Caption>
    </>
  );
}

function Amplitude() {
  return (
    <>
      <Heading
        title="保持横向重复不变，只拉大纵向摆动"
        sub="用相同频率、相同时间窗，单独比较振幅"
      />
      <ArtifactWindow
        x={58}
        y={107}
        w={684}
        h={296}
        title="固定位置的声压记录"
        hue="blue"
      >
        <text x={103} y={163} fontSize={13}>
          较小振幅
        </text>
        <path
          d={pressure(103, 207, 590, 4, 15)}
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2.5}
        />
        <line
          x1={103}
          y1={207}
          x2={693}
          y2={207}
          stroke="#cfc6b8"
          strokeDasharray="4 4"
        />
        <text x={103} y={285} fontSize={13}>
          较大振幅
        </text>
        <path
          d={pressure(103, 338, 590, 4, 36)}
          fill="none"
          stroke="#cf745c"
          strokeWidth={2.5}
        />
        <line
          x1={103}
          y1={338}
          x2={693}
          y2={338}
          stroke="#cfc6b8"
          strokeDasharray="4 4"
        />
        {[103, 250.5, 398, 545.5, 693].map((x) => (
          <line
            key={x}
            x1={x}
            y1={183}
            x2={x}
            y2={382}
            stroke="#ded6c8"
            strokeDasharray="2 6"
          />
        ))}
      </ArtifactWindow>
      <Caption y={445}>峰与峰的时间间隔没有缩短，变的是摆动幅度</Caption>
      <Caption y={473}>物理振幅和主观响度相关，却不是简单的一倍对一倍</Caption>
    </>
  );
}

function Envelope() {
  return (
    <>
      <Heading
        title="敲一下与一直拉，声音的外轮廓就不同"
        sub="横轴都是时间，纵轴都是振幅大小"
      />
      <DiagramZone
        x={58}
        y={114}
        w={318}
        h={268}
        title="敲击后不再持续供能"
        hue="yellow"
      >
        <line x1={87} y1={341} x2={344} y2={341} stroke="#9c9489" />
        <path
          d="M89 341 L104 160 C126 240 175 302 340 334 L340 341 Z"
          fill="#f5df98"
          opacity={0.7}
        />
        <path
          d="M89 341 L104 160 C126 240 175 302 340 334"
          fill="none"
          stroke="#b98c26"
          strokeWidth={3}
        />
        <text x={112} y={149} fontSize={13}>
          音头
        </text>
        <text x={230} y={297} fontSize={13}>
          逐渐衰减
        </text>
        <text x={335} y={369} textAnchor="end" fontSize={12}>
          时间 →
        </text>
      </DiagramZone>
      <DiagramZone
        x={424}
        y={114}
        w={318}
        h={268}
        title="持续供能后再停止"
        hue="sage"
      >
        <line x1={452} y1={341} x2={710} y2={341} stroke="#9c9489" />
        <path
          d="M454 341 Q472 185 506 190 L640 190 Q658 290 708 338 L708 341 Z"
          fill="#c2ddc0"
          opacity={0.7}
        />
        <path
          d="M454 341 Q472 185 506 190 L640 190 Q658 290 708 338"
          fill="none"
          stroke="#6a9e67"
          strokeWidth={3}
        />
        <text x={566} y={174} textAnchor="middle" fontSize={13}>
          持续发声
        </text>
        <text x={676} y={294} textAnchor="middle" fontSize={12}>
          收尾
        </text>
        <text x={701} y={369} textAnchor="end" fontSize={12}>
          时间 →
        </text>
      </DiagramZone>
      <Caption y={433}>包络不是每次微小往返，而是圈住那些往返的外轮廓</Caption>
      <Caption y={470}>
        同一音高、同一峰值，仍可因为起落方式不同而听感不同
      </Caption>
    </>
  );
}

function Articulation() {
  return (
    <>
      <Heading
        title="四个拍点不变，音与音之间的空隙改变"
        sub="下面的色带表示实际发声；点线把四拍的位置对齐"
      />
      {[130, 290, 450, 610].map((x, i) => (
        <g key={x}>
          <line
            x1={x}
            y1={130}
            x2={x}
            y2={406}
            stroke="#c8bfb1"
            strokeDasharray="4 5"
          />
          <StepBadge x={x} y={111} num={i + 1} />
        </g>
      ))}
      <text x={60} y={183} fontSize={13}>
        断奏
      </text>
      {[130, 290, 450, 610].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 222 h62`}
            stroke="#cf745c"
            strokeWidth={17}
            strokeLinecap="round"
          />
          <circle cx={x} cy={187} r={4} fill="#231f1d" />
        </g>
      ))}
      <text x={60} y={298} fontSize={13}>
        连奏
      </text>
      <path
        d="M130 337 H742"
        stroke="#6a9e67"
        strokeWidth={17}
        strokeLinecap="round"
      />
      <path
        d="M130 298 Q435 254 738 298"
        fill="none"
        stroke="#231f1d"
        strokeWidth={2}
      />
      <Caption y={424}>
        断开的尾部留出空隙，下一次起音仍落在原来的拍点上
      </Caption>
      <Caption y={468}>发声长短与节奏位置分开控制，乐句才不会越弹越快</Caption>
    </>
  );
}

function Spectrum() {
  return (
    <>
      <Heading
        title="把同一个声音，换两个角度看"
        sub="时间图的一条复合曲线，可以拆成频率图上的多个成分"
      />
      <ArtifactWindow
        x={58}
        y={109}
        w={684}
        h={132}
        title="时间域 · 某处声压"
        hue="blue"
      >
        <path
          d={Array.from(
            { length: 301 },
            (_, i) =>
              `${i ? "L" : "M"}${93 + i * 2},${177 - 25 * Math.sin((i / 300) * 6 * Math.PI) - 12 * Math.sin((i / 300) * 12 * Math.PI) - 7 * Math.sin((i / 300) * 18 * Math.PI)}`,
          ).join(" ")}
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2.5}
        />
        <text x={698} y={227} textAnchor="end" fontSize={12}>
          时间 →
        </text>
      </ArtifactWindow>
      <Arrow
        points={[
          [400, 249],
          [400, 285],
        ]}
      />
      <DiagramZone
        x={58}
        y={300}
        w={684}
        h={135}
        title="频率域 · 成分强弱"
        hue="lavender"
      >
        <path
          d="M103 398 H700 M180 398 V333 M350 398 V365 M520 398 V379"
          fill="none"
          stroke="#886eb0"
          strokeWidth={4}
        />
        {["f", "2f", "3f"].map((label, i) => (
          <text
            key={label}
            x={180 + i * 170}
            y={424}
            textAnchor="middle"
            fontSize={14}
          >
            {label}
          </text>
        ))}
        <text x={695} y={378} textAnchor="end" fontSize={12}>
          频率 →
        </text>
      </DiagramZone>
      <Caption y={474}>
        f、2f、3f 是同一周期声的谐波，不必听成三个分离的音
      </Caption>
    </>
  );
}

function Timbre() {
  return (
    <>
      <Heading
        title="峰的位置一样，配比可以不一样"
        sub="先比较持续部分的频谱，再把目光移到起音"
      />
      <DiagramZone
        x={58}
        y={110}
        w={318}
        h={195}
        title="音色 A · 高频较弱"
        hue="blue"
      >
        <path
          d="M93 257 H340 M130 257 V154 M195 257 V220 M260 257 V242 M325 257 V248"
          fill="none"
          stroke="#5c93bf"
          strokeWidth={6}
        />
        {["f", "2f", "3f", "4f"].map((s, i) => (
          <text
            key={s}
            x={130 + i * 65}
            y={283}
            textAnchor="middle"
            fontSize={12}
          >
            {s}
          </text>
        ))}
      </DiagramZone>
      <DiagramZone
        x={424}
        y={110}
        w={318}
        h={195}
        title="音色 B · 高频较强"
        hue="peach"
      >
        <path
          d="M459 257 H706 M496 257 V154 M561 257 V177 M626 257 V195 M691 257 V218"
          fill="none"
          stroke="#cf745c"
          strokeWidth={6}
        />
        {["f", "2f", "3f", "4f"].map((s, i) => (
          <text
            key={s}
            x={496 + i * 65}
            y={283}
            textAnchor="middle"
            fontSize={12}
          >
            {s}
          </text>
        ))}
      </DiagramZone>
      <ArtifactWindow
        x={92}
        y={355}
        w={616}
        h={65}
        title="继续听时间变化：音头的摩擦声、气声、敲击声，以及衰减"
        hue="yellow"
      />
      <Caption y={470}>音色的线索分布在整个声音里，一张静止频谱还不够</Caption>
    </>
  );
}

function Noise() {
  return (
    <>
      <Heading
        title="三种声音，都能进入同一段节奏"
        sub="先看它们的结构差别，再看它们怎样接力"
      />
      <DiagramZone x={58} y={114} w={208} h={182} title="稳定周期" hue="blue">
        <path
          d={pressure(79, 204, 165, 3, 31)}
          fill="none"
          stroke="#5c93bf"
          strokeWidth={2.5}
        />
        <text x={162} y={274} textAnchor="middle" fontSize={13}>
          容易形成明确音高
        </text>
      </DiagramZone>
      <DiagramZone
        x={296}
        y={114}
        w={208}
        h={182}
        title="非谐和振动"
        hue="lavender"
      >
        <path
          d={Array.from(
            { length: 151 },
            (_, i) =>
              `${i ? "L" : "M"}${318 + i * 1.1},${204 - 22 * Math.sin(i * 0.15) - 13 * Math.sin(i * 0.15 * 1.43)}`,
          ).join(" ")}
          fill="none"
          stroke="#886eb0"
          strokeWidth={2.3}
        />
        <text x={400} y={274} textAnchor="middle" fontSize={13}>
          部分打击声的成分
        </text>
      </DiagramZone>
      <DiagramZone x={534} y={114} w={208} h={182} title="宽带噪声" hue="peach">
        <path
          d={Array.from(
            { length: 111 },
            (_, i) =>
              `${i ? "L" : "M"}${555 + i * 1.5},${204 - 22 * Math.sin(i * 2.37) - 12 * Math.sin(i * 5.17)}`,
          ).join(" ")}
          fill="none"
          stroke="#cf745c"
          strokeWidth={1.5}
        />
        <text x={638} y={274} textAnchor="middle" fontSize={13}>
          气声、摩擦与镲声
        </text>
      </DiagramZone>
      <SlotTape
        x={83}
        y={360}
        cellH={49}
        cells={[
          { text: "鼓", w: 105, hue: "yellow" },
          { text: "沙锤", w: 105, hue: "peach" },
          { text: "鼓", w: 105, hue: "yellow" },
          { text: "镲", w: 105, hue: "lavender" },
          { text: "沙锤", w: 105, hue: "peach" },
          { text: "鼓", w: 105, hue: "yellow" },
        ]}
      />
      <Caption y={467}>
        有无明确音高是声音性质；怎样安排时间，才形成这里的节奏
      </Caption>
    </>
  );
}

export const pages: IllustrationPages = {
  "mu-01-guide": [
    {
      label: "用音高强弱音色三个问题进入声音结构",
      render: (_p, s) => <Guide select={s} />,
    },
  ],
  "mu-01-pitch": [
    { label: "空气局部往返与固定位置声压记录", render: () => <Air /> },
    {
      label: "20毫秒窗口中的100与200赫兹周期对照",
      render: () => <Frequency />,
    },
    { label: "220到440再到880赫兹的八度倍频", render: () => <Octave /> },
  ],
  "mu-01-envelope": [
    { label: "相同周期不同振幅的声压曲线", render: () => <Amplitude /> },
    { label: "敲击与持续供能声音包络对照", render: () => <Envelope /> },
    { label: "同样四拍断奏与连奏的发声时间", render: () => <Articulation /> },
  ],
  "mu-01-timbre": [
    { label: "复合波形与整数倍谐波频谱", render: () => <Spectrum /> },
    { label: "相同基频不同谐波配比与时间特征", render: () => <Timbre /> },
    { label: "周期非谐和噪声在打击节奏中的接力", render: () => <Noise /> },
  ],
};
