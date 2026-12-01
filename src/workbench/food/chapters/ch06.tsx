import type { Chapter, Lesson } from "../../types";
import {
  Heading,
  Caption,
  Card,
  Arrow,
  DiagramZone,
  ArtifactWindow,
  SlotTape,
  StepBadge,
  type IllustrationPages,
  type SelectLesson,
} from "../shared";

function Knife({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 H113 L127 41 Q57 49 0 41Z" fill="#e7f1f9" stroke="#453326" strokeWidth={2.5} />
      <path d="M-82 3 H-3 V35 H-82 Q-94 19-82 3Z" fill="#b68f6f" stroke="#453326" strokeWidth={2.5} />
      <circle cx={-63} cy={19} r={3} fill="#f8e9b7" />
      <circle cx={-29} cy={19} r={3} fill="#f8e9b7" />
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="菜都买齐了，为什么下锅后还是手忙脚乱？"
        sub="备料不只把食材切碎，还要让尺寸、工具和顺序一起对上烹调节奏"
      />
      <DiagramZone x={70} y={119} w={660} h={174} title="准备台 · 三件还没想清的事" hue="yellow">
        <ellipse cx={183} cy={218} rx={64} ry={35} fill="#e9c587" stroke="#69503c" strokeWidth={2} />
        <Knife x={395} y={192} />
        <SlotTape x={566} y={185} cellH={60} cells={[{ text: "锅已热", w: 126, hue: "peach" }]} />
      </DiagramZone>
      <Card
        x={54}
        y={351}
        w={212}
        h={65}
        title="切成多大才好熟？"
        hue="yellow"
        onClick={() => select?.("fd-cut-size")}
      />
      <Card x={294} y={351} w={212} h={65} title="刀怎么放才不添乱？" hue="blue" onClick={() => select?.("fd-knife")} />
      <Card
        x={534}
        y={351}
        w={212}
        h={65}
        title="先准备哪样更从容？"
        hue="sage"
        onClick={() => select?.("fd-prep-flow")}
      />
      <Caption y={460}>把下锅前能解决的问题留在准备台，别都带进热锅</Caption>
    </>
  );
}
function Unequal() {
  return (
    <>
      <Heading title="混着大块小片炒，熟度自然跑到两端" sub="大小不同，热到中心的路不同；表面同样上色也不能抹平差距" />
      <DiagramZone x={65} y={120} w={670} h={294} title="同一批土豆 · 不同厚度" hue="yellow">
        <ellipse cx={230} cy={263} rx={111} ry={70} fill="#e9c587" stroke="#69503c" strokeWidth={3} />
        <ellipse cx={230} cy={263} rx={46} ry={33} fill="#e7f1f9" />
        <ellipse cx={567} cy={270} rx={108} ry={20} fill="#b87952" stroke="#69503c" strokeWidth={3} />
        <Caption x={230} y={378}>
          大块中心仍需时间
        </Caption>
        <Caption x={567} y={378}>
          薄片外层已经深色
        </Caption>
        <Arrow
          points={[
            [230, 181],
            [230, 218],
          ]}
        />
        <Arrow
          points={[
            [567, 212],
            [567, 242],
          ]}
        />
      </DiagramZone>
      <Caption y={460}>想同批出锅，先把关键厚度切得接近；尺寸差太大就分批处理</Caption>
    </>
  );
}
function Equal() {
  return (
    <>
      <Heading title="先定关键厚度，再追求外形整齐" sub="影响熟化的常是最厚处；长度一样但厚薄不一，仍然难同时完成" />
      <DiagramZone x={61} y={122} w={678} h={290} title="切面检查 · 看厚度，不只看长度" hue="sage">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path
              d={`M${106 + i * 163} 211 L${208 + i * 163} 211 L${219 + i * 163} 280 L${117 + i * 163} 280Z`}
              fill="#e9c587"
              stroke="#69503c"
              strokeWidth={2}
            />
            <line x1={94 + i * 163} y1={211} x2={94 + i * 163} y2={280} stroke="#69503c" strokeWidth={2} />
            <line x1={84 + i * 163} y1={211} x2={104 + i * 163} y2={211} stroke="#69503c" strokeWidth={2} />
            <line x1={84 + i * 163} y1={280} x2={104 + i * 163} y2={280} stroke="#69503c" strokeWidth={2} />
          </g>
        ))}
        <Caption y={384}>用第一块作参照，比较后续食材的最厚处</Caption>
      </DiagramZone>
      <Caption y={460}>厚度均匀能减少差异，但食材种类和结构仍会影响熟化速度</Caption>
    </>
  );
}
function Fibers() {
  return (
    <>
      <Heading
        title="逆纹切，把入口要咬断的纤维先缩短"
        sub="认出肌肉纤维走向，切线横跨它们；改变的是机械长度，不是煮熟要求"
      />
      <DiagramZone x={57} y={126} w={321} h={284} title="顺着纤维切" hue="peach">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M96 ${200 + i * 28} H340`} stroke="#b86e58" strokeWidth={11} />
        ))}
        <path d="M95 245 H340" stroke="#453326" strokeDasharray="7 6" strokeWidth={2} />
        <Caption x={216} y={379}>
          长纤维仍保留在肉片中
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={126} w={321} h={284} title="横跨纤维切" hue="sage">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M462 ${200 + i * 28} H706`} stroke="#b86e58" strokeWidth={11} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${491 + i * 58} 178 V336`} stroke="#453326" strokeDasharray="7 6" strokeWidth={2} />
        ))}
        <Caption x={584} y={379}>
          切断后每段更短
        </Caption>
      </DiagramZone>
      <Caption y={460}>先看纹理再落刀，别把逆纹切误当成所有部位都能快炒</Caption>
    </>
  );
}
function Stable() {
  return (
    <>
      <Heading title="圆滚的食材，先给它一个能停稳的面" sub="让砧板、食材和手各自稳定，比追求切得快更重要" />
      <DiagramZone x={63} y={122} w={674} h={290} title="准备台侧面" hue="paper">
        <SlotTape x={106} y={320} cellH={36} cells={[{ text: "固定稳妥的砧板", w: 588, hue: "yellow" }]} />
        <path d="M158 270 Q162 182 252 182 Q340 182 344 270Z" fill="#e9c587" stroke="#69503c" strokeWidth={3} />
        <path d="M158 270 H344" stroke="#69503c" strokeWidth={5} />
        <Caption x={251} y={303}>
          平切面朝下
        </Caption>
        <Knife x={516} y={218} />
        <Caption x={545} y={303}>
          切线前留出空间
        </Caption>
      </DiagramZone>
      <Caption y={460}>砧板滑动或食材滚动时，先停刀重新固定</Caption>
    </>
  );
}
function Fingers() {
  return (
    <>
      <Heading title="手指退到刀路之外，别靠速度躲刀" sub="切线是刀刃将经过的区域；握食材的手和身体都要避开这条线" />
      <DiagramZone x={66} y={119} w={668} h={294} title="俯视切线 · 先确认手与刀的位置" hue="blue">
        <path
          d="M149 224 Q228 184 292 218 L303 292 Q224 314 151 278Z"
          fill="#f5c7ba"
          stroke="#a35a43"
          strokeWidth={2}
        />
        <path
          d="M168 223 Q182 246 176 270 M203 215 Q218 243 211 278 M240 217 Q253 244 246 282"
          fill="none"
          stroke="#a35a43"
          strokeWidth={2}
        />
        <ellipse cx={384} cy={264} rx={67} ry={44} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
        <line x1={580} y1={158} x2={580} y2={361} stroke="#69503c" strokeWidth={3} strokeDasharray="8 7" />
        <Knife x={525} y={209} />
        <Caption x={240} y={381}>
          手指与拇指收在刀路外
        </Caption>
        <Caption x={589} y={381}>
          留意整个刀刃行程
        </Caption>
      </DiagramZone>
      <Caption y={460}>动作不稳时先慢下来；被打断就放下刀，再处理别的事</Caption>
    </>
  );
}
function ParkKnife() {
  return (
    <>
      <Heading title="刀暂时不用时，也要有固定去处" sub="放进水槽、伸手接掉落的刀，都会把看得见的工具变成隐藏危险" />
      <ArtifactWindow x={61} y={126} w={301} h={282} title="暂时离开" hue="sage">
        <Knife x={196} y={235} />
        <Caption x={211} y={348}>
          放在稳妥、清楚可见处
        </Caption>
        <Caption x={211} y={382}>
          刀刃避开伸手路线
        </Caption>
      </ArtifactWindow>
      <ArtifactWindow x={430} y={126} w={309} h={282} title="需要交给别人" hue="blue">
        <SlotTape
          x={459}
          y={203}
          cellH={48}
          cells={[
            { text: "先放下", w: 125, hue: "blue" },
            { text: "对方再拿", w: 125, hue: "sage" },
          ]}
        />
        <Arrow
          points={[
            [585, 265],
            [585, 301],
          ]}
        />
        <Caption x={585} y={339}>
          不在空中递接刀刃
        </Caption>
        <Caption x={585} y={382}>
          掉落时后退，让刀落下
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>清洗时单独处理刀具，不把刀藏进有水或泡沫的水槽</Caption>
    </>
  );
}
function Mise() {
  return (
    <>
      <Heading title="把需要连续操作的菜，先拆成能预备的小份" sub="热锅阶段没有空手找调料，准备台上就先排好下锅顺序" />
      <DiagramZone x={60} y={120} w={680} h={293} title="一份快炒的准备台" hue="yellow">
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx={145 + i * 171}
            cy={238}
            rx={65}
            ry={45}
            fill="#fff8eb"
            stroke="#69503c"
            strokeWidth={2}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={129 + i * 17} cy={235} rx={12} ry={20} fill="#e9c587" stroke="#69503c" />
        ))}
        <path d="M278 225 L327 216 L348 253 L291 262Z" fill="#b86e58" stroke="#69503c" />
        <path d="M455 219 Q486 204 513 225 L505 255 Q471 268 454 244Z" fill="#c2ddc0" stroke="#42533c" />
        <ellipse cx={658} cy={238} rx={48} ry={26} fill="#c9aa6d" />
        <SlotTape
          x={90}
          y={334}
          cellH={38}
          cells={[
            { text: "需先熟化", w: 153, hue: "yellow" },
            { text: "需熟透", w: 153, hue: "peach" },
            { text: "短时处理", w: 153, hue: "sage" },
            { text: "最后校味", w: 153, hue: "blue" },
          ]}
        />
      </DiagramZone>
      <Caption y={460}>生肉仍留在冷藏中，接近下锅再取；准备好不等于全摆室温等候</Caption>
    </>
  );
}
function Sequence() {
  return (
    <>
      <Heading
        title="按耗时与可等待性排顺序，别按菜名排"
        sub="米饭先启动，长时熟化随后；需要立即入口的菜接近上桌再做"
      />
      <ArtifactWindow x={62} y={119} w={676} h={293} title="一顿饭的操作时间线 · 从左到右" hue="sage">
        <Caption x={151} y={181}>
          先启动
        </Caption>
        <Caption x={400} y={181}>
          中间准备
        </Caption>
        <Caption x={648} y={181}>
          接近上桌
        </Caption>
        <SlotTape
          x={94}
          y={211}
          cellH={44}
          cells={[
            { text: "米饭：清洗并启动", w: 206, hue: "yellow" },
            { text: "按设备程序完成", w: 406 },
          ]}
        />
        <SlotTape
          x={94}
          y={282}
          cellH={44}
          cells={[
            { text: "炖菜：启动长时熟化", w: 307, hue: "peach" },
            { text: "检查软度与安全", w: 305 },
          ]}
        />
        <SlotTape
          x={94}
          y={353}
          cellH={35}
          cells={[
            { text: "备菜 / 清洗工具", w: 406, hue: "blue" },
            { text: "现炒蔬菜 / 上桌", w: 206, hue: "sage" },
          ]}
        />
      </ArtifactWindow>
      <Caption y={460}>这是操作先后关系；实际时间由食材、设备和份量决定</Caption>
    </>
  );
}
function CleanFlow() {
  return (
    <>
      <Heading title="清洁是流程里的交接点，不是忙完再补" sub="生食工具离开后，清洁双手与接触面，再开始处理即食食材" />
      <DiagramZone x={57} y={127} w={321} h={282} title="生肉处理区" hue="peach">
        <Knife x={185} y={207} />
        <path d="M121 300 L248 276 L302 328 L158 347Z" fill="#b86e58" stroke="#69503c" strokeWidth={2} />
        <Caption x={217} y={381}>
          刀、板、手都可能带走生汁
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [387, 271],
          [422, 271],
        ]}
      />
      <DiagramZone x={433} y={127} w={311} h={282} title="清洁后再交接" hue="sage">
        <StepBadge x={467} y={192} num={1} />
        <Caption x={601} y={197}>
          清洗双手与工具
        </Caption>
        <StepBadge x={467} y={271} num={2} />
        <Caption x={601} y={276}>
          使用干净即食器具
        </Caption>
        <StepBadge x={467} y={350} num={3} />
        <Caption x={601} y={355}>
          熟食不回原生肉盘
        </Caption>
      </DiagramZone>
      <Caption y={460}>流程排得再快，也不能让生肉汁液跨进即食食物</Caption>
    </>
  );
}
export const lessons: Lesson[] = [
  {
    id: "fd-ch06-guide",
    title: "本章导读",
    scene: "fd-ch06-guide",
    isOverview: true,
    steps: [
      {
        title: "准备得好，下锅才有余地",
        lead: "尺寸、刀具与顺序，是厨房效率的共同底座。",
        anchor: "比较大小块",
        points: [
          { label: "食材", text: "看关键厚度和组织走向" },
          { label: "工具", text: "稳定切面、避开刀路、妥善放刀" },
          { label: "流程", text: "把备料与清洁安排在必要交接点" },
        ],
        takeaway: "开火前确认尺寸、调料和干净盛盘工具都已就绪。",
      },
    ],
  },
  {
    id: "fd-cut-size",
    title: "6.1 厚度与组织走向",
    scene: "fd-cut-size",
    steps: [
      {
        title: "大小混杂，会放大熟度差异",
        lead: "通往中心的路不同，就难同时到达目标。",
        anchor: "定一块作参照",
        points: [
          { label: "厚块", text: "中心熟化通常需要更长时间" },
          { label: "薄片", text: "外层可能先过火或失水" },
        ],
        takeaway: "相近厚度一起处理，差异明显的分批或分时加入。",
      },
      {
        title: "关键厚度比外形整齐更有用",
        lead: "同样长，不代表热到中心的路一样短。",
        anchor: "辨认肉的纹理",
        points: [
          { label: "参照", text: "先定一块合适厚度作为基准" },
          { label: "边界", text: "不同组织即使同尺寸也未必同时熟" },
        ],
        takeaway: "切完从侧面看最厚处，不只俯视是否整齐。",
      },
      {
        title: "横跨纹理，先把长纤维缩短",
        lead: "逆纹切改变咬断距离，不能代替正确加热。",
        anchor: "先放稳食材",
        points: [
          { label: "识别", text: "先找到明显肌纤维的延伸方向" },
          { label: "落刀", text: "切线横跨纤维，缩短每段长度" },
        ],
        takeaway: "逆纹切后仍按部位选方法，并按食材要求检查熟化。",
      },
    ],
  },
  {
    id: "fd-knife",
    title: "6.2 稳定、安全地用刀",
    scene: "fd-knife",
    steps: [
      {
        title: "先稳定食材，再谈刀工",
        lead: "能停稳的切面，让落刀更可控。",
        anchor: "手退到刀路外",
        points: [
          { label: "砧板", text: "摆稳并防止滑移" },
          { label: "食材", text: "圆滚食材先建立稳定平面" },
        ],
        takeaway: "发现滑动、滚动或空间不足时停刀，重新整理准备台。",
      },
      {
        title: "整条刀路都要给手留余地",
        lead: "手指与拇指离开切线，比抢速度更可靠。",
        anchor: "给刀找个家",
        points: [
          { label: "切线", text: "确认刀刃整个行程会经过的区域" },
          { label: "注意力", text: "被打断时放下刀，不一边回头一边切" },
        ],
        takeaway: "用适合任务的刀，慢而稳定地切，不让手指伸进刀路。",
      },
      {
        title: "放刀、递刀和洗刀也属于刀工",
        lead: "刀具清楚可见，才能避免意外伸手。",
        anchor: "排好准备台",
        points: [
          { label: "交接", text: "先放下，再让对方拿取" },
          { label: "掉落", text: "不要伸手抓正在掉落的刀" },
          { label: "清洗", text: "不把刀藏进装水的水槽" },
        ],
        takeaway: "不用的刀放回稳妥位置，清洗时单独处理并及时收好。",
      },
    ],
  },
  {
    id: "fd-prep-flow",
    title: "6.3 备料与出菜流程",
    scene: "fd-prep-flow",
    steps: [
      {
        title: "把连续操作需要的东西先排好",
        lead: "热锅前完成备料，减少中途离开。",
        anchor: "安排出菜次序",
        points: [
          { label: "分份", text: "按加入时机分开放食材和调料" },
          { label: "冷藏", text: "易腐食材不因备好就长期摆在室温" },
        ],
        takeaway: "备齐工具与调料，生肉接近下锅再从冷藏取出。",
      },
      {
        title: "先启动耗时项，现炒项接近上桌",
        lead: "顺序取决于耗时和能否等待。",
        anchor: "加上清洁交接",
        points: [
          { label: "先做", text: "启动米饭与需要长时熟化的菜" },
          { label: "后做", text: "保留短时现炒和校味到接近上桌" },
        ],
        takeaway: "先列出设备占用与关键步骤，再安排可并行的备菜。",
      },
      {
        title: "生熟交接处，必须留出清洁动作",
        lead: "手、刀、板和盛盘，都可能传递生汁。",
        anchor: "看不见的传播",
        points: [
          { label: "分开", text: "生肉与即食食物使用不同器具" },
          { label: "清洁", text: "完成生食操作后及时洗手和清洁接触面" },
        ],
        takeaway: "熟食盛进干净盘，不回装过生肉且未清洁的盘子。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch06", title: "06 食材、刀工与厨房流程", swatch: "#c2ddc0", lessons };
export const pages: IllustrationPages = {
  "fd-ch06-guide": [{ label: "食材刀具和热锅三类准备问题入口", render: (_p, s) => <Guide select={s} /> }],
  "fd-cut-size": [
    { label: "大土豆块与薄片中心熟度差异", render: () => <Unequal /> },
    { label: "相近关键厚度的食材切面参照", render: () => <Equal /> },
    { label: "顺纹与横跨纤维切断长度对照", render: () => <Fibers /> },
  ],
  "fd-knife": [
    { label: "稳定砧板与平面朝下食材", render: () => <Stable /> },
    { label: "手指避开整段刀刃行程", render: () => <Fingers /> },
    { label: "稳妥放刀先放后拿与不接落刀", render: () => <ParkKnife /> },
  ],
  "fd-prep-flow": [
    { label: "按下锅时机分好食材与调料", render: () => <Mise /> },
    { label: "米饭炖菜现炒菜的并行准备时间线", render: () => <Sequence /> },
    { label: "生肉处理后清洁双手工具再接触熟食", render: () => <CleanFlow /> },
  ],
};
