import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';
import { coast } from '../coast';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>乌尔墓地的一颗蓝珠，怎样把远方带进来？</text>
    <ArtifactWindow x={52} y={111} w={696} h={122} title="先把器物的三个地点拆开" hue="blue">
      <SlotTape x={76} y={167} cells={[
        {text:'原料来自哪里',w:216,hue:'blue'},
        {text:'在哪里加工转手',w:216,hue:'yellow'},
        {text:'最后在哪里使用',w:216,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={271} w={696} h={57} title="蓝石、铜和锡，为什么需要不同地方的人？" sub="材料来源、加工与贵重器物的社会用途" hue="blue" active onClick={()=>select?.('hi-stones')}/>
    <Card x={52} y={355} w={335} h={89} title="船到了海湾，货还要经过谁？" sub="两河、迪尔蒙、马干与印度河的联系" hue="sage" onClick={()=>select?.('hi-bronze-sea')}/>
    <Card x={414} y={355} w={334} h={89} title="给国王送礼，能当成一次买卖吗？" sub="外交、日常交换与网络中断" hue="peach" onClick={()=>select?.('hi-gifts')}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>同一件东西会经过多种关系；移动的距离，不等于一个人的行程</text>
  </>;
}

function Lapis() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>蓝色原料来自山地，珠饰在两河留下来</text>
    <ArtifactWindow x={52} y={109} w={696} h={247} title="巴达赫尚青金石与乌尔珠饰的地点联系" hue="blue">
      <path d={coast} transform="translate(42,103) scale(.89,.46)" fill="#dce7d1" stroke="#718463" strokeWidth={1.4}/>
      <circle cx={513} cy={190} r={5} fill="#8eb8db" stroke="#231f1d"/>
      <circle cx={469} cy={195} r={5} fill="#f5df98" stroke="#231f1d"/>
      <text x={530} y={176} fontSize={14}>巴达赫尚</text>
      <text x={451} y={220} textAnchor="end" fontSize={14}>乌尔与两河</text>
      <text x={400} y={337} textAnchor="middle" fontSize={13}>产地线索与出土器物，接出跨区域交流；中途的转手仍需追查</text>
    </ArtifactWindow>
    <SlotTape x={76} y={397} cells={[
      {text:'开采',w:162,hue:'blue'},{text:'运输转手',w:162,hue:'yellow'},
      {text:'切磨钻孔',w:162,hue:'peach'},{text:'佩戴或随葬',w:162,hue:'sage'},
    ]}/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>原料产地、加工地点与出土地点，是三个需要分别找到的位置</text>
  </>;
}

function Bronze() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>知道配方，还得让矿石、燃料和工匠相遇</text>
    <ArtifactWindow x={52} y={111} w={292} h={145} title="来自不同地点的资源" hue="paper">
      <SlotTape x={76} y={169} cells={[
        {text:'铜',w:122,hue:'peach'},{text:'锡',w:122,hue:'lavender'},
      ]}/>
      <text x={198} y={237} textAnchor="middle" fontSize={13}>矿山、冶炼点与工坊未必属于同一人</text>
    </ArtifactWindow>
    <ArtifactWindow x={456} y={111} w={292} h={145} title="炉前还需要的条件" hue="yellow">
      <SlotTape x={480} y={169} cells={[
        {text:'燃料与炉温',w:122,hue:'yellow'},{text:'配料经验',w:122,hue:'sage'},
      ]}/>
      <text x={602} y={237} textAnchor="middle" fontSize={13}>材料性能随成分与制作方法改变</text>
    </ArtifactWindow>
    <Arrow points={[[198,260],[198,294],[400,294],[400,325]]}/>
    <Arrow points={[[602,260],[602,294],[400,294]]}/>
    <ArtifactWindow x={170} y={329} w={460} h={109} title="铜锡青铜的制作" hue="peach">
      <path d="M 202 381 L 241 420 H 321 L 360 381 Z" fill="#f5c7ba" stroke="#231f1d" strokeWidth={2}/>
      <text x={481} y={389} textAnchor="middle" fontSize={15}>材料合在一起，工艺也必须到位</text>
      <text x={481} y={419} textAnchor="middle" fontSize={13}>配方不是一条能够独自旅行的消息</text>
    </ArtifactWindow>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>技术传播同时需要可靠供应、加工经验与组织关系</text>
  </>;
}

function Necklace() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一块蓝石，为什么会进入王室的墓？</text>
    <ArtifactWindow x={52} y={111} w={327} h={280} title="原料到珠饰" hue="blue">
      <path d="M 105 198 L 147 174 L 184 202 L 172 248 L 117 257 Z" fill="#8eb8db" stroke="#231f1d" strokeWidth={2}/>
      <Arrow points={[[193,218],[240,218]]}/>
      <circle cx={284} cy={218} r={28} fill="#8eb8db" stroke="#231f1d" strokeWidth={2}/>
      <circle cx={284} cy={218} r={6} fill="#fffdf9" stroke="#231f1d"/>
      <text x={215} y={313} textAnchor="middle" fontSize={15}>开采、搬运、切磨与钻孔</text>
      <text x={215} y={358} textAnchor="middle" fontSize={13}>每道工序都需要材料与人的投入</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={280} title="乌尔珠饰 · 约前 2600—2500 年" hue="yellow">
      <path d="M 481 186 Q 584 314 687 186" fill="none" stroke="#c99e32" strokeWidth={3}/>
      {[[-74,30],[-45,56],[0,70],[45,56],[74,30]].map(([x,y])=><g key={x}>
        <circle cx={584+x} cy={187+y} r={13} fill="#8eb8db" stroke="#231f1d" strokeWidth={1.7}/>
      </g>)}
      <text x={584} y={313} textAnchor="middle" fontSize={15}>贵重材料与礼仪、赠礼和随葬结合</text>
      <text x={584} y={358} textAnchor="middle" fontSize={13}>身价不仅来自石头本身的稀少</text>
    </ArtifactWindow>
    <text x={400} y={444} textAnchor="middle" fontSize={15}>谁愿意为它投入资源，也在决定它成为怎样的贵重物</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>材料相同，社会用途不同，价值与意义也会改变</text>
  </>;
}

function Gulf() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>两河内陆的需求，经河口接到海湾</text>
    <ArtifactWindow x={52} y={111} w={696} h={293} title="前 3 千纪末至前 2 千纪初：海湾的转运联系" hue="blue">
      <svg x={76} y={156} width={648} height={201} viewBox="470 194 45 34">
        <path d={gulfCoast} fill="#dce7d1" stroke="#718463" strokeWidth={0.35}/>
        <polyline points="480.2,201.3 487.5,205.8 491.2,212.5 496.7,212.5 502.2,212.5 505.9,217 504.1,219.3" fill="none" stroke="#cf745c" strokeWidth={0.7}/>
        <circle cx={480.2} cy={201.3} r={0.85} fill="#f5df98" stroke="#231f1d" strokeWidth={0.2}/>
        <circle cx={491.2} cy={212.5} r={0.85} fill="#f5df98" stroke="#231f1d" strokeWidth={0.2}/>
        <circle cx={504.1} cy={219.3} r={0.85} fill="#f5df98" stroke="#231f1d" strokeWidth={0.2}/>
      </svg>
      <text x={310} y={182} textAnchor="end" fontSize={14}>两河城镇</text>
      <text x={376} y={285} textAnchor="end" fontSize={14}>迪尔蒙</text>
      <text x={484} y={321} fontSize={14}>马干</text>
      <text x={400} y={382} textAnchor="middle" fontSize={13}>沿河入海，再经海湾转运；铜与石材不必由同一批人运到底</text>
    </ArtifactWindow>
    <SlotTape x={76} y={440} cellH={32} cells={[
      {text:'河运接陆运',w:216,hue:'blue'},
      {text:'海湾中转',w:216,hue:'yellow'},
      {text:'地方市场与生产',w:216,hue:'sage'},
    ]}/>
  </>;
}

function IndusContact() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>“美鲁哈”与印度河，要让文字和器物互相核对</text>
    <ArtifactWindow x={52} y={111} w={327} h={251} title="两河文书中的地名" hue="peach">
      <SlotTape x={76} y={169} cellH={43} cells={[
        {text:'美鲁哈',w:278,hue:'peach'},
      ]}/>
      <text x={215} y={269} textAnchor="middle" fontSize={15}>记下远方的人、货物和往来</text>
      <text x={215} y={321} textAnchor="middle" fontSize={13}>名称的范围需和年代一起辨认</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={251} title="跨地区发现的器物线索" hue="sage">
      <DiagramZone x={475} y={170} w={218} h={107} title="印章与货物" hue="paper">
        <SlotTape x={495} y={209} cellH={35} cells={[
          {text:'形制',w:88,hue:'yellow'},{text:'出土环境',w:88,hue:'sage'},
        ]}/>
      </DiagramZone>
      <text x={584} y={321} textAnchor="middle" fontSize={13}>印度河材料与西亚的发现互相参照</text>
    </ArtifactWindow>
    <Arrow points={[[383,236],[417,236]]}/>
    <SlotTape x={76} y={403} cells={[
      {text:'地名与地区的常见对应',w:324,hue:'yellow'},
      {text:'某件器物实际走过的行程',w:324,hue:'blue'},
    ]}/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>知道两地有联系，仍不能替每件器物补写一张完整船票</text>
  </>;
}

function Landing() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>船靠岸，只完成了一半的交换</text>
    <ArtifactWindow x={52} y={111} w={696} h={298} title="从船上卸货，到岸上的仓储与交易" hue="blue">
      <DiagramZone x={76} y={157} w={254} h={150} title="船与水手" hue="paper">
        <SlotTape x={96} y={198} cellH={32} cells={[
          {text:'铜材',w:106,hue:'peach'},{text:'其他船货',w:106,hue:'yellow'},
        ]}/>
        <path d="M 102 253 H 304 L 273 280 H 133 Z" fill="#f5df98" stroke="#231f1d" strokeWidth={2}/>
      </DiagramZone>
      <DiagramZone x={452} y={157} w={272} h={150} title="岸上的人和空间" hue="sage">
        <SlotTape x={472} y={198} cellH={32} cells={[
          {text:'卸货暂存',w:232,hue:'yellow'},
        ]}/>
        <text x={588} y={272} textAnchor="middle" fontSize={14}>搬运者、仓储者与交易伙伴</text>
      </DiagramZone>
      <Arrow points={[[334,239],[448,239]]} label="搬运称量"/>
      <SlotTape x={76} y={345} cellH={36} cells={[
        {text:'语言怎样互通',w:216,hue:'peach'},
        {text:'损耗由谁承担',w:216,hue:'yellow'},
        {text:'信用如何维持',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={446} textAnchor="middle" fontSize={15}>风暴和冲突会打断船路，岸上的关系也可能让货物停下来</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>一条贸易线能够持续，靠的是重复发生的服务、信任与协作</text>
  </>;
}

function Amarna() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>前 14 世纪，一封信和礼物一起抵达宫廷</text>
    <ArtifactWindow x={52} y={111} w={427} h={302} title="亚述国王致埃及国王的阿马尔奈书信" hue="peach">
      <SlotTape x={76} y={167} cellH={40} cells={[
        {text:'地址与问候',w:366,hue:'peach'},
      ]}/>
      <SlotTape x={76} y={235} cellH={40} cells={[
        {text:'一辆战车',w:122,hue:'yellow'},
        {text:'两匹马',w:122,hue:'sage'},
        {text:'青金石器物',w:122,hue:'blue'},
      ]}/>
      <SlotTape x={76} y={303} cellH={40} cells={[
        {text:'请求使者获准访问',w:366,hue:'yellow'},
      ]}/>
      <text x={265} y={386} textAnchor="middle" fontSize={13}>礼物、请求与双方地位，写在同一次交往里</text>
    </ArtifactWindow>
    <ArtifactWindow x={527} y={111} w={221} h={302} title="两种不同的称谓" hue="paper">
      <text x={637} y={191} textAnchor="middle" fontSize={17}>大国国王称“兄弟”</text>
      <text x={637} y={239} textAnchor="middle" fontSize={13}>强调彼此地位</text>
      <text x={637} y={303} textAnchor="middle" fontSize={17}>附属者称“我的主”</text>
      <text x={637} y={351} textAnchor="middle" fontSize={13}>表明不同的政治关系</text>
    </ArtifactWindow>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>物资移动也在建立联盟、婚姻与身份，不能全算成市场交易</text>
  </>;
}

function ExchangeRules() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一袋粮食，换一种关系，就换了一套义务</text>
    <ArtifactWindow x={52} y={111} w={696} h={302} title="先看当事人之间约定了什么" hue="paper">
      <StepBadge x={84} y={183} num={1}/>
      <SlotTape x={114} y={162} cells={[
        {text:'买卖或交换',w:186,hue:'sage'},
        {text:'给出物品，取得谈妥的回报',w:414},
      ]}/>
      <StepBadge x={84} y={276} num={2}/>
      <SlotTape x={114} y={255} cells={[
        {text:'赊欠或借贷',w:186,hue:'yellow'},
        {text:'先拿走物资，未来履行偿还约定',w:414},
      ]}/>
      <StepBadge x={84} y={369} num={3}/>
      <SlotTape x={114} y={348} cells={[
        {text:'外交礼物或征收',w:186,hue:'peach'},
        {text:'地位、义务与权力影响是否能够拒绝',w:414},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={449} textAnchor="middle" fontSize={15}>熟人惯例、衡量方式与文书，让不同交换能够继续</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>先辨认交换规则，再判断谁获利、谁能选择、谁承担风险</text>
  </>;
}

function BrokenNetwork() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一处宫廷不再收货，整个地方就不再生活了吗？</text>
    <DiagramZone x={52} y={116} w={696} h={129} title="容易受政治变动冲击的远程往来" hue="peach">
      <Card x={76} y={157} w={234} h={57} title="宫廷的贵重物需求" hue="yellow"/>
      <Card x={490} y={157} w={234} h={57} title="远方材料与工匠" hue="blue"/>
      <Arrow points={[[314,185],[486,185]]} label="需求会中断" dashed/>
    </DiagramZone>
    <DiagramZone x={52} y={297} w={696} h={132} title="仍须逐地追踪的地方生计" hue="sage">
      <SlotTape x={76} y={346} cellH={38} cells={[
        {text:'附近的粮食',w:216,hue:'yellow'},
        {text:'地方市场',w:216,hue:'sage'},
        {text:'家户与新路线',w:216,hue:'blue'},
      ]}/>
      <text x={400} y={411} textAnchor="middle" fontSize={13}>有的关系萎缩，有的转向别处；变化速度也可能不同</text>
    </DiagramZone>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>不要把一个中心的衰落，直接放大成所有地区同一天的崩溃</text>
  </>;
}

// Natural Earth land, clipped to the Gulf viewport with the unchanged projection.
const gulfCoast = "M512.4 214.6L508.9 213.9L506.9 213.4L504.8 213.1L504.0 210.3L501.7 210.3L499.9 211.4L497.6 210.7L495.8 208.9L494.0 208.3L492.8 206.2L491.4 203.2L489.3 202.8L488.3 206.8L489.0 208.7L491.5 210.9L492.6 213.7L493.1 212.5L494.2 214.3L493.8 215.6L495.9 216.6L497.5 216.7L499.8 215.2L501.2 213.8L502.4 212.4L503.0 214.9L503.8 216.5L504.8 217.3L506.2 217.6L508.1 219.3L508.6 222.1L506.8 225.0L505.5 228.0L474.7 228.0L474.5 227.2L473.3 225.6L471.2 223.1L471.0 221.5L471.1 220.2L470.0 217.7L470.0 217.7L470.0 228.0L470.0 228.0L470.0 194.0L515.0 194.0L515.0 214.3L514.9 214.3Z";
export const pages: IllustrationPages = {
  'hi-guide-6':[{label:'材料海湾与交换规则的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-stones':[
    {label:'巴达赫尚青金石与乌尔珠饰的地理联系',render:()=> <Lapis/>},
    {label:'铜锡燃料与工匠共同支撑青铜制作',render:()=> <Bronze/>},
    {label:'青金石从原料到乌尔珠饰的加工与社会用途',render:()=> <Necklace/>},
  ],
  'hi-bronze-sea':[
    {label:'两河河口迪尔蒙马干的海湾转运位置',render:()=> <Gulf/>},
    {label:'美鲁哈地名与印度河器物证据互证',render:()=> <IndusContact/>},
    {label:'船货卸载仓储翻译与信用的岸上协作',render:()=> <Landing/>},
  ],
  'hi-gifts':[
    {label:'阿马尔奈书信中亚述国王的实际赠礼与政治称谓',render:()=> <Amarna/>},
    {label:'买卖借贷礼物征收各自的义务关系',render:()=> <ExchangeRules/>},
    {label:'宫廷远程网络中断与地方生计分别追踪',render:()=> <BrokenNetwork/>},
  ],
};

// Historical claims remain with their chapter-specific drawings and navigation.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-6",
    "scene": "hi-guide-6",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "远方货物靠近处关系接力",
        "lead": "跟着蓝石、铜锡和船货，看见早期世界的远方。",
        "points": [
          {
            "label": "生活",
            "text": "阿富汗巴达赫尚的青金石进入西亚交换网络。"
          },
          {
            "label": "联系",
            "text": "河流把内陆城镇接到海湾航路。"
          },
          {
            "label": "变化",
            "text": "统治者用礼物维持联盟、婚姻与地位。"
          }
        ],
        "takeaway": "追踪远来器物时，分清原料产地、加工地点与出土位置，并寻找转手的节点。",
        "anchor": "追踪蓝石来路"
      }
    ]
  },
  {
    "id": "hi-stones",
    "scene": "hi-stones",
    "title": "材料、工艺与身价",
    "steps": [
      {
        "title": "青金石从山中出发",
        "lead": "阿富汗巴达赫尚的青金石进入西亚交换网络。",
        "points": [
          {
            "label": "材料",
            "text": "矿物产地与制作地点可以不同。"
          },
          {
            "label": "用途",
            "text": "稀少的蓝石被用于珠饰和贵重器物。"
          }
        ],
        "takeaway": "追踪交流先分清原料来源、加工地和出土地点。",
        "anchor": "铜锡怎样相遇"
      },
      {
        "title": "合金需要更多关系",
        "lead": "制造青铜往往要把来自不同地方的金属凑在一起。",
        "points": [
          {
            "label": "工艺",
            "text": "铜锡配比影响材料性能。"
          },
          {
            "label": "网络",
            "text": "矿山、冶炼点与工坊可能由不同人控制。"
          }
        ],
        "takeaway": "技术传播需要资源和工匠，配方本身远远不够。",
        "anchor": "蓝石变成珠饰"
      },
      {
        "title": "远方材料为何值钱",
        "lead": "稀缺、运输和特定社会用途共同塑造价值。",
        "points": [
          {
            "label": "需求",
            "text": "王室赠礼和礼仪会放大某些材料的意义。"
          },
          {
            "label": "变化",
            "text": "同样材料在不同社会未必一样珍贵。"
          }
        ],
        "takeaway": "解释奢侈品价值，要把物理稀缺与社会需求放在一起。",
        "anchor": "货物进入海湾"
      }
    ]
  },
  {
    "id": "hi-bronze-sea",
    "scene": "hi-bronze-sea",
    "title": "波斯湾的海陆接力",
    "steps": [
      {
        "title": "两河面向波斯湾",
        "lead": "河流把内陆城镇接到海湾航路。",
        "points": [
          {
            "label": "节点",
            "text": "迪尔蒙与马干出现在两河文献的往来中。"
          },
          {
            "label": "货物",
            "text": "铜、石材与其他物资通过多段运输交换。"
          }
        ],
        "takeaway": "早期海贸要按有证据的节点接力复原。",
        "anchor": "美鲁哈在哪里"
      },
      {
        "title": "海湾两端出现联系",
        "lead": "印度河地区的印章与货物线索出现在西亚。",
        "points": [
          {
            "label": "文本",
            "text": "美鲁哈常被学者联系到印度河地区。"
          },
          {
            "label": "节制",
            "text": "名称对应和每件货物的行程仍要分别判断。"
          }
        ],
        "takeaway": "用文献与器物互证联系，避免把一条名称画成完整航线。",
        "anchor": "到港还需协作"
      },
      {
        "title": "船到岸边还没完成交换",
        "lead": "搬运、储藏、翻译和信用，让货物继续走。",
        "points": [
          {
            "label": "人员",
            "text": "水手与岸上商人需要彼此配合。"
          },
          {
            "label": "风险",
            "text": "风暴、损耗与政治冲突会打断运输。"
          }
        ],
        "takeaway": "看见贸易路线，还要寻找维持它的人和服务。",
        "anchor": "礼物随信入宫"
      }
    ]
  },
  {
    "id": "hi-gifts",
    "scene": "hi-gifts",
    "title": "礼物、交易与网络",
    "steps": [
      {
        "title": "宫廷也在寄包裹",
        "lead": "统治者用礼物维持联盟、婚姻与地位。",
        "points": [
          {
            "label": "文书",
            "text": "阿马尔奈书信保存晚期青铜时代外交往来。"
          },
          {
            "label": "礼物",
            "text": "黄金、珍贵器物与王室婚姻都卷入关系。"
          }
        ],
        "takeaway": "不能把所有物资移动都解释为市场买卖。",
        "anchor": "交换各有规则"
      },
      {
        "title": "一袋谷物可以换什么",
        "lead": "日常交换依赖熟人、惯例与地方衡量。",
        "points": [
          {
            "label": "形式",
            "text": "实物、劳动与赊欠可同时存在。"
          },
          {
            "label": "材料",
            "text": "家户契约与器物分布补充宫廷视角。"
          }
        ],
        "takeaway": "区分外交礼物、日常交易和征收，才能看见不同规则。",
        "anchor": "路线断了以后"
      },
      {
        "title": "交换体系并不永远扩大",
        "lead": "战争与政权更替会改变需求、节点和走法。",
        "points": [
          {
            "label": "韧性",
            "text": "一个中心衰落后，部分地区可转向新路线。"
          },
          {
            "label": "差异",
            "text": "宫廷奢侈品网络与地方生活并不同步崩溃。"
          }
        ],
        "takeaway": "网络变化要逐段观察，别用一场事件解释所有地区。",
        "anchor": "粮食开始上路"
      }
    ]
  }
];
