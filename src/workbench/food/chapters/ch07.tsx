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

function Probe({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L99 68" stroke="#453326" strokeWidth={4} />
      <path d="M-46-36 L9-1 L-8 26 L-62-10Z" fill="#e7f1f9" stroke="#453326" strokeWidth={2.5} />
      <path d="M-42-21 L-10 0" stroke="#5c93bf" strokeWidth={8} />
      <circle cx={99} cy={68} r={5} fill="#cf745c" />
    </g>
  );
}
function Guide({ select }: { select?: SelectLesson }) {
  return (
    <>
      <Heading
        title="闻起来没问题，为什么仍然可能不安全？"
        sub="病原体不会总用气味提醒你；清洁、分开、加热与冷藏要连续接上"
      />
      <DiagramZone x={66} y={117} w={668} h={175} title="同一道菜的三次关键交接" hue="blue">
        <SlotTape
          x={96}
          y={179}
          cellH={51}
          cells={[
            { text: "生食 → 即食", w: 202, hue: "peach" },
            { text: "锅内 → 入口", w: 202, hue: "yellow" },
            { text: "餐桌 → 冷藏", w: 202, hue: "blue" },
          ]}
        />
      </DiagramZone>
      <Card x={54} y={351} w={212} h={65} title="脏东西从哪儿过去？" hue="peach" onClick={() => select?.("fd-cross")} />
      <Card
        x={294}
        y={351}
        w={212}
        h={65}
        title="中心究竟热够了吗？"
        hue="yellow"
        onClick={() => select?.("fd-temperature")}
      />
      <Card
        x={534}
        y={351}
        w={212}
        h={65}
        title="剩菜怎么冷、怎么热？"
        hue="blue"
        onClick={() => select?.("fd-leftovers")}
      />
      <Caption y={460}>每次交接都留出检查，别把安全只压在最后一次开火上</Caption>
    </>
  );
}
function Pathway() {
  return (
    <>
      <Heading
        title="生肉汁经过刀板和手，也能走进一盘凉菜"
        sub="传播路线不需要两种食物直接碰在一起；中间器具也能接力"
      />
      <DiagramZone x={61} y={125} w={216} h={284} title="生肉与汁液" hue="peach">
        <path d="M106 226 L210 208 L243 290 L121 311Z" fill="#b86e58" stroke="#69503c" strokeWidth={2} />
        <circle cx={215} cy={338} r={9} fill="#cf745c" />
      </DiagramZone>
      <DiagramZone x={295} y={125} w={210} h={284} title="接触过的器具" hue="yellow">
        <SlotTape x={323} y={216} cellH={55} cells={[{ text: "刀 / 板 / 手", w: 154, hue: "yellow" }]} />
        <circle cx={360} cy={323} r={5} fill="#cf745c" />
        <circle cx={438} cy={323} r={5} fill="#cf745c" />
      </DiagramZone>
      <DiagramZone x={523} y={125} w={216} h={284} title="不再加热的凉菜" hue="sage">
        <ellipse cx={631} cy={274} rx={73} ry={44} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
        <circle cx={614} cy={264} r={5} fill="#cf745c" />
        <circle cx={650} cy={280} r={5} fill="#cf745c" />
      </DiagramZone>
      <Arrow
        points={[
          [277, 272],
          [291, 272],
        ]}
      />
      <Arrow
        points={[
          [505, 272],
          [519, 272],
        ]}
      />
      <Caption y={460}>先识别谁接触过生汁，再决定哪些手和接触面需要清洁</Caption>
    </>
  );
}
function Separate() {
  return (
    <>
      <Heading title="分开存、分开切、干净盛盘，才能切断接力" sub="把生汁留在密闭容器里，避免滴到熟食和生吃食物上" />
      <ArtifactWindow x={61} y={119} w={678} h={294} title="准备台与冰箱中的分区" hue="sage">
        <DiagramZone x={83} y={176} w={298} h={207} title="即食与熟食" hue="sage">
          <ellipse cx={229} cy={254} rx={87} ry={39} fill="#c2ddc0" stroke="#42533c" strokeWidth={2} />
          <Caption x={229} y={353}>
            独立干净的刀板与盛盘
          </Caption>
        </DiagramZone>
        <DiagramZone x={424} y={176} w={290} h={207} title="生肉、禽与海鲜" hue="peach">
          <path d="M476 230 L626 217 L652 285 L493 300Z" fill="#b86e58" stroke="#69503c" strokeWidth={2} />
          <Caption x={569} y={353}>
            防漏容器隔开存放
          </Caption>
        </DiagramZone>
      </ArtifactWindow>
      <Caption y={460}>装过生肉的盘子，未清洁前不拿来接出锅食物</Caption>
    </>
  );
}
function Splash() {
  return (
    <>
      <Heading
        title="冲洗生鸡肉，水花可能把生汁带得更远"
        sub="不靠冲洗除掉鸡肉病原体；按要求加热，另清洁接触过的手和表面"
      />
      <DiagramZone x={67} y={121} w={666} h={291} title="水槽附近的飞溅路径" hue="blue">
        <path d="M279 167 H410 V206" stroke="#7896a8" strokeWidth={16} fill="none" />
        <path d="M410 216 V278" stroke="#8eb8db" strokeWidth={9} />
        <ellipse cx={410} cy={312} rx={86} ry={41} fill="#f5c7ba" stroke="#a35a43" strokeWidth={2} />
        <Arrow
          points={[
            [321, 299],
            [236, 252],
          ]}
        />
        <Arrow
          points={[
            [496, 299],
            [593, 252],
          ]}
        />
        {[
          [205, 235],
          [602, 232],
          [554, 352],
          [248, 362],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={5} fill="#cf745c" />
        ))}
        <Caption x={186} y={387}>
          台面
        </Caption>
        <Caption x={622} y={387}>
          附近器具
        </Caption>
      </DiagramZone>
      <Caption y={460}>处理生禽后洗手，清洁刀板与台面，避免再碰即食食物</Caption>
    </>
  );
}
function Measure() {
  return (
    <>
      <Heading title="量到中心，才是在检查最难热到的位置" sub="探针插入较厚处，避开骨头和锅面；薄肉饼可从侧面插入" />
      <DiagramZone x={64} y={120} w={672} h={292} title="肉块剖面 · 测温位置" hue="yellow">
        <ellipse cx={423} cy={275} rx={183} ry={84} fill="#b87952" stroke="#69503c" strokeWidth={3} />
        <ellipse cx={423} cy={275} rx={143} ry={60} fill="#f5c7ba" />
        <Probe x={324} y={207} />
        <circle cx={423} cy={275} r={20} fill="none" stroke="#cf745c" strokeWidth={2} strokeDasharray="4 4" />
        <Caption x={176} y={204}>
          探针尖端
        </Caption>
        <Arrow
          points={[
            [224, 217],
            [304, 245],
            [397, 267],
          ]}
        />
        <Caption y={382}>厚处、多处检查；探针清洁后再换食物测</Caption>
      </DiagramZone>
      <Caption y={460}>看清温度计说明中的感温区域，不把柄部或表面读数当中心</Caption>
    </>
  );
}
function Categories() {
  return (
    <>
      <Heading
        title="禽肉、绞肉与完整切块，不能套一个数字"
        sub="家庭烹调按食材类别测内部；完整切块的静置时间也要执行"
      />
      <ArtifactWindow x={64} y={118} w={672} h={296} title="常见肉类的家庭加热检查" hue="yellow">
        <SlotTape
          x={88}
          y={171}
          cellH={45}
          cells={[
            { text: "鸡、火鸡等禽肉", w: 311, hue: "peach" },
            { text: "内部达到 74 °C", w: 311, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={88}
          y={243}
          cellH={45}
          cells={[
            { text: "牛、猪等绞肉", w: 311, hue: "peach" },
            { text: "内部达到 71 °C", w: 311, hue: "yellow" },
          ]}
        />
        <SlotTape
          x={88}
          y={315}
          cellH={45}
          cells={[
            { text: "牛、猪、羊完整排 / 烤肉块", w: 311, hue: "sage" },
            { text: "63 °C 后静置 3 分钟", w: 311, hue: "yellow" },
          ]}
        />
        <Caption y={390}>禽类绞肉仍按禽肉要求，不能套普通绞肉那一行</Caption>
      </ArtifactWindow>
      <Caption y={460}>这是对应食材的组合条件，不能推广到所有食物或低温慢煮</Caption>
    </>
  );
}
function MoreCare() {
  return (
    <>
      <Heading
        title="给更易受影响的人做饭，原料选择也要更稳"
        sub="孕妇、幼儿、老人和免疫功能较弱者，需格外避免高风险生食"
      />
      <DiagramZone x={57} y={126} w={320} h={283} title="多留意食物起点" hue="peach">
        <StepBadge x={91} y={192} num={1} />
        <Caption x={231} y={197}>
          避免生或未熟肉蛋
        </Caption>
        <StepBadge x={91} y={274} num={2} />
        <Caption x={231} y={279}>
          避免未杀菌奶制品
        </Caption>
        <StepBadge x={91} y={356} num={3} />
        <Caption x={231} y={361}>
          生芽菜也有风险
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={126} w={320} h={283} title="整段过程一起照看" hue="sage">
        <Card x={451} y={180} w={264} h={48} title="选择合适原料" hue="sage" />
        <Arrow
          points={[
            [583, 229],
            [583, 266],
          ]}
        />
        <Card x={451} y={267} w={264} h={48} title="清洁、分开、充分加热" hue="yellow" />
        <Caption x={583} y={379}>
          上桌与冷藏也及时处理
        </Caption>
      </DiagramZone>
      <Caption y={460}>更换原料和做法，别靠减少加热来追求更嫩</Caption>
    </>
  );
}
function CoolQuick() {
  return (
    <>
      <Heading
        title="剩菜要尽快分浅份冷藏，别在台面等整锅凉透"
        sub="家庭易腐食物通常在 2 小时内冷藏；环境超过 32 °C 时缩至 1 小时"
      />
      <DiagramZone x={59} y={126} w={303} h={283} title="一大锅：中心散热慢" hue="peach">
        <path d="M117 199 Q209 183 304 199 V333 Q209 358 117 333Z" fill="#c9aa6d" stroke="#69503c" strokeWidth={2} />
        <ellipse cx={211} cy={199} rx={94} ry={17} fill="#e8c784" stroke="#69503c" strokeWidth={2} />
        <Caption x={211} y={383}>
          不要在室温拖延等待
        </Caption>
      </DiagramZone>
      <Arrow
        points={[
          [374, 266],
          [426, 266],
        ]}
      />
      <DiagramZone x={439} y={126} w={303} h={283} title="分成小份，及时入冰箱" hue="blue">
        {[0, 1, 2].map((i) => (
          <ArtifactWindow
            key={i}
            x={467}
            y={174 + i * 69}
            w={245}
            h={47}
            title={["浅份一", "浅份二", "浅份三"][i]}
            hue="blue"
          />
        ))}
        <Caption x={590} y={393}>
          分浅、少量、留空气流通
        </Caption>
      </DiagramZone>
      <Caption y={460}>计时从离开持续保温或冷藏条件算起，不能反复拿进拿出重新计时</Caption>
    </>
  );
}
function Fridge() {
  return (
    <>
      <Heading
        title="冰箱看实际温度，剩菜看处理和日期"
        sub="冷藏保持 4 °C 或以下；妥善处理的熟肉、汤炖菜通常冷藏 3–4 天内用完"
      />
      <ArtifactWindow x={63} y={118} w={674} h={296} title="家庭冷藏检查" hue="blue">
        <DiagramZone x={84} y={174} w={247} h={207} title="温度与空气" hue="blue">
          <Caption x={207} y={229}>
            冰箱温度计
          </Caption>
          <text x={207} y={279} textAnchor="middle" fontSize={30} fontWeight={750} fill="#234763">
            ≤ 4 °C
          </text>
          <Caption x={207} y={351}>
            不塞满，保持冷空气流通
          </Caption>
        </DiagramZone>
        <ArtifactWindow x={370} y={176} w={338} h={90} title="例：周一晚妥善冷却入冰箱" hue="sage">
          <Caption x={539} y={237}>
            标注菜名与入冷藏日期
          </Caption>
        </ArtifactWindow>
        <Caption x={536} y={313}>
          短期吃不完，及时分份冷冻
        </Caption>
        <Caption x={536} y={353}>
          超过允许存放时间就丢弃
        </Caption>
      </ArtifactWindow>
      <Caption y={460}>日期条件以此前处理妥当为前提；闻起来正常也不能延长保存</Caption>
    </>
  );
}
function Reheat() {
  return (
    <>
      <Heading
        title="复热要照顾冷点，整份剩菜都热到位"
        sub="家庭剩菜复热至各处达到 74 °C；微波时按食物要求覆盖、搅拌、转动并静置"
      />
      <DiagramZone x={58} y={125} w={320} h={284} title="只摸外面：中心可能仍凉" hue="peach">
        <ellipse cx={218} cy={263} rx={112} ry={76} fill="#e9c587" stroke="#69503c" strokeWidth={2.5} />
        <ellipse cx={218} cy={263} rx={46} ry={32} fill="#bad6ec" />
        <Caption x={218} y={381}>
          外热内冷并不罕见
        </Caption>
      </DiagramZone>
      <DiagramZone x={423} y={125} w={320} h={284} title="分散热量，再多处测温" hue="sage">
        <ellipse cx={583} cy={270} rx={80} ry={41} fill="#e9c587" stroke="#69503c" strokeWidth={2} />
        <circle cx={552} cy={251} r={6} fill="#f8e9b7" />
        <circle cx={614} cy={288} r={6} fill="#f8e9b7" />
        <Arrow
          points={[
            [484, 222],
            [631, 222],
            [661, 268],
            [635, 317],
            [499, 317],
          ]}
        />
        <Caption x={583} y={274}>
          搅拌 / 转动
        </Caption>
        <Caption x={583} y={361}>
          静置后确认冷点也达到要求
        </Caption>
      </DiagramZone>
      <Caption y={460}>曾经长时间保存不当的食物应丢弃，重新热透也不能重置此前风险</Caption>
    </>
  );
}
export const lessons: Lesson[] = [
  {
    id: "fd-ch07-guide",
    title: "本章导读",
    scene: "fd-ch07-guide",
    isOverview: true,
    steps: [
      {
        title: "安全是整条处理链，不是一眼看上去熟了",
        lead: "阻断传播、正确加热与及时冷藏缺一不可。",
        anchor: "追踪生汁路线",
        points: [
          { label: "传播", text: "手与器具可能把生汁带到即食食物" },
          { label: "加热", text: "按类别测温并执行相应时间要求" },
          { label: "保存", text: "及时分浅份冷藏，再充分复热" },
        ],
        takeaway: "从处理生食开始，逐次检查器具、温度和保存时间。",
      },
    ],
  },
  {
    id: "fd-cross",
    title: "7.1 清洁与交叉污染",
    scene: "fd-cross",
    steps: [
      {
        title: "接力传播，常发生在两道菜之间",
        lead: "生汁能经手、刀、板转移到即食食物。",
        anchor: "把生熟路线分开",
        points: [
          { label: "中间物", text: "无需两种食材直接接触也会污染" },
          { label: "终点", text: "凉菜等不再加热，尤其要保护" },
        ],
        takeaway: "处理过生食后先洗手清洁器具，再接触即食食材。",
      },
      {
        title: "分开路线，比最后擦一擦更可靠",
        lead: "生熟器具分开，储存防止汁液泄漏。",
        anchor: "水花为何危险",
        points: [
          { label: "准备", text: "生肉与即食食物用不同刀板和盘子" },
          { label: "储存", text: "生肉禽海鲜放在防漏容器中隔离" },
        ],
        takeaway: "先备干净熟食盘，避免临出锅才顺手拿起生肉盘。",
      },
      {
        title: "水花不只在洗东西，也在搬运生汁",
        lead: "生鸡肉无需先冲洗，飞溅会扩大污染面。",
        anchor: "把探针送进去",
        points: [
          { label: "处理", text: "病原控制靠正确加热，非冲水" },
          { label: "清洁", text: "手、刀板与水槽周围接触面都要照看" },
        ],
        takeaway: "不冲洗生鸡肉；处理后清洁双手和接触面。",
      },
    ],
  },
  {
    id: "fd-temperature",
    title: "7.2 测温与适用条件",
    scene: "fd-temperature",
    steps: [
      {
        title: "温度计读对位置，数字才有意义",
        lead: "测较厚处并避开骨头，必要时多处核对。",
        anchor: "按类别找条件",
        points: [
          { label: "位置", text: "薄肉饼可侧向插入以到达中心" },
          { label: "工具", text: "按说明确认感温区域并保持探针清洁" },
        ],
        takeaway: "测中心厚处，勿碰骨头或锅面，不能只测表皮。",
      },
      {
        title: "食材类别与静置要求一起核对",
        lead: "不同肉类有各自的内部温度和时间条件。",
        anchor: "为家人多留心",
        points: [
          { label: "禽肉", text: "包括禽类绞肉，内部达到 74 °C" },
          { label: "普通绞肉", text: "牛猪等绞肉内部达到 71 °C" },
          { label: "完整切块", text: "牛猪羊排烤肉等 63 °C 后静置 3 分钟" },
        ],
        takeaway: "先认清类别，再核对温度；禽类绞肉不要套 71 °C。",
      },
      {
        title: "容易受影响的人，需要更谨慎的食物选择",
        lead: "原料、卫生和熟化，应一起降低风险。",
        anchor: "剩菜先分浅份",
        points: [
          { label: "人群", text: "孕妇、幼儿、老人及免疫功能较弱者" },
          { label: "选择", text: "避免生或未熟肉蛋、未杀菌奶与高风险生食" },
        ],
        takeaway: "为这些家人做饭选低风险原料和充分熟化的做法。",
      },
    ],
  },
  {
    id: "fd-leftovers",
    title: "7.3 冷却、冷藏与复热",
    scene: "fd-leftovers",
    steps: [
      {
        title: "别把大锅剩菜放台面等凉透",
        lead: "分浅小份并及时冷藏，减少温暖停留时间。",
        anchor: "检查冰箱与日期",
        points: [
          { label: "时限", text: "易腐食物通常 2 小时内冷藏" },
          { label: "炎热", text: "环境超过 32 °C 时，缩短到 1 小时" },
        ],
        takeaway: "离开控温条件后及时分份入冰箱，别等整锅自然冷透。",
      },
      {
        title: "冷藏温度和保存日期都要看",
        lead: "冷藏只能减慢增长，不能让剩菜永久安全。",
        anchor: "复热别漏冷点",
        points: [
          { label: "温度", text: "用冰箱温度计确认冷藏在 4 °C 或以下" },
          { label: "期限", text: "妥善处理的熟肉汤炖菜通常 3–4 天内用完" },
        ],
        takeaway: "标注日期；吃不完及时冷冻，处理不当或超期的丢弃。",
      },
      {
        title: "复热确认整份，不只外表滚烫",
        lead: "搅拌转动与静置，帮助减少微波冷点。",
        anchor: "搭出完整一餐",
        points: [
          { label: "温度", text: "家庭剩菜复热各处达到 74 °C" },
          { label: "操作", text: "按食物与设备要求覆盖、搅拌、转动和静置" },
          { label: "前提", text: "保存不当不能靠再次加热补救" },
        ],
        takeaway: "复热后多处测温，取出本次要吃的份量充分热透。",
      },
    ],
  },
];
export const chapter: Chapter = { id: "fd-ch07", title: "07 食品安全、冷藏与复热", swatch: "#bad6ec", lessons };
export const pages: IllustrationPages = {
  "fd-ch07-guide": [{ label: "生熟加热冷藏三次食品安全交接", render: (_p, s) => <Guide select={s} /> }],
  "fd-cross": [
    { label: "生汁经刀板手接力污染凉菜", render: () => <Pathway /> },
    { label: "生肉防漏容器与即食熟食分区", render: () => <Separate /> },
    { label: "冲洗生鸡肉水花飞溅扩大接触面", render: () => <Splash /> },
  ],
  "fd-temperature": [
    { label: "肉块中心探针感温位置剖面", render: () => <Measure /> },
    { label: "禽肉绞肉完整切块的不同温度时间条件", render: () => <Categories /> },
    { label: "高风险人群的原料与全链处理选择", render: () => <MoreCare /> },
  ],
  "fd-leftovers": [
    { label: "大锅散热慢与分浅份及时冷藏", render: () => <CoolQuick /> },
    { label: "冷藏实际温度和剩菜日期管理", render: () => <Fridge /> },
    { label: "剩菜外热内冷与搅拌转动静置后测温", render: () => <Reheat /> },
  ],
};
