import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';
import { coast } from '../coast';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>饭更稳定了，人就一定过得更好吗？</text>
    <text x={52} y={80} fontSize={14}>从种子、房屋和粮仓，看见生产变化与新的生活代价</text>
    <ArtifactWindow x={52} y={114} w={696} h={117} title="先把三件容易混在一起的事拆开" hue="sage">
      <SlotTape x={76} y={168} cells={[
        {text:'人长期住下',w:216,hue:'blue'},
        {text:'人栽培植物',w:216,hue:'sage'},
        {text:'植物逐渐驯化',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={268} w={696} h={57} title="麦、稻、粟和玉米，是同一次改变吗？" sub="看不同地区的食物来源，以及种子怎样慢慢变化" hue="yellow" active onClick={()=>select?.('hi-crops')}/>
    <Card x={52} y={351} w={335} h={91} title="有房屋，就能断定已经种田？" sub="长期住处、食物加工与村庄联系" hue="blue" onClick={()=>select?.('hi-village')}/>
    <Card x={414} y={351} w={334} h={91} title="粮仓的钥匙，后来掌握在谁手里？" sub="储备、分配与人口健康的两份账" hue="peach" onClick={()=>select?.('hi-granary')}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>食物生产改变的不只有产量，还有劳动、权力与身体</text>
  </>;
}

function CropMap() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>世界餐桌，有多处长期改变食物的地方</text>
    <ArtifactWindow x={52} y={108} w={696} h={247} title="不同作物的地方历史" hue="blue">
      <path d={coast} transform="translate(42,103) scale(.89,.46)" fill="#dce7d1" stroke="#718463" strokeWidth={1.4}/>
      <circle cx={234} cy={207} r={5} fill="#eaa390" stroke="#231f1d"/>
      <circle cx={459} cy={191} r={5} fill="#f5df98" stroke="#231f1d"/>
      <circle cx={580} cy={197} r={5} fill="#c2ddc0" stroke="#231f1d"/>
      <text x={218} y={191} textAnchor="end" fontSize={14}>中部美洲</text>
      <text x={445} y={176} textAnchor="end" fontSize={14}>西南亚</text>
      <text x={594} y={182} fontSize={14}>中国部分地区</text>
      <text x={400} y={343} textAnchor="middle" fontSize={13}>作物的驯化，是许多代人持续选择的结果</text>
    </ArtifactWindow>
    <SlotTape x={76} y={392} cellH={46} cells={[
      {text:'玉米',sub:'长期选择野生祖先',w:216,hue:'peach'},
      {text:'小麦与大麦',sub:'西南亚的栽培与驯化',w:216,hue:'yellow'},
      {text:'稻与粟',sub:'不同生态与种植传统',w:216,hue:'sage'},
    ]}/>
  </>;
}

function Seeds() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一季季留种，改变了植物群体里的特征</text>
    <ArtifactWindow x={52} y={112} w={310} h={246} title="容易自然散落的种子" hue="yellow">
      <line x1={207} y1={169} x2={207} y2={282} stroke="#847347" strokeWidth={3}/>
      <ellipse cx={193} cy={190} rx={8} ry={14} transform="rotate(-35 193 190)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={222} cy={215} rx={8} ry={14} transform="rotate(35 222 215)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={169} cy={280} rx={8} ry={14} transform="rotate(-55 169 280)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={252} cy={299} rx={8} ry={14} transform="rotate(50 252 299)" fill="#f5df98" stroke="#231f1d"/>
      <text x={207} y={336} textAnchor="middle" fontSize={14}>散落有利于自然繁殖，却不便收割</text>
    </ArtifactWindow>
    <Arrow points={[[366,232],[434,232]]}/>
    <ArtifactWindow x={438} y={112} w={310} h={246} title="留种不断改变后代组成" hue="sage">
      <line x1={593} y1={167} x2={593} y2={290} stroke="#718463" strokeWidth={3}/>
      <ellipse cx={578} cy={187} rx={10} ry={16} transform="rotate(-35 578 187)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={608} cy={201} rx={10} ry={16} transform="rotate(35 608 201)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={578} cy={226} rx={10} ry={16} transform="rotate(-35 578 226)" fill="#f5df98" stroke="#231f1d"/>
      <ellipse cx={608} cy={241} rx={10} ry={16} transform="rotate(35 608 241)" fill="#f5df98" stroke="#231f1d"/>
      <text x={593} y={336} textAnchor="middle" fontSize={14}>容易收集的特征，逐渐变得更常见</text>
    </ArtifactWindow>
    <SlotTape x={76} y={399} cellH={38} cells={[
      {text:'栽培：人参与照料',w:324,hue:'sage'},
      {text:'驯化：群体性状持续改变',w:324,hue:'yellow'},
    ]}/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>栽培不等于已经完成驯化，不同作物的变化过程也不一样</text>
  </>;
}

function MixedFood() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>有了田地，餐桌并没有立刻变成一种颜色</text>
    <DiagramZone x={52} y={113} w={696} h={164} title="同一地区可以并行利用的食物来源" hue="paper">
      <ArtifactWindow x={76} y={151} w={194} h={95} title="田地" hue="yellow">
        <text x={173} y={215} textAnchor="middle" fontSize={16}>栽培谷物</text>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={151} w={194} h={95} title="山林" hue="sage">
        <text x={400} y={215} textAnchor="middle" fontSize={16}>野果与猎物</text>
      </ArtifactWindow>
      <ArtifactWindow x={530} y={151} w={194} h={95} title="水域" hue="blue">
        <text x={627} y={215} textAnchor="middle" fontSize={16}>鱼、贝等食物</text>
      </ArtifactWindow>
    </DiagramZone>
    <Arrow points={[[173,281],[173,319],[400,319],[400,352]]}/>
    <Arrow points={[[627,281],[627,319],[400,319]]}/>
    <Arrow points={[[400,281],[400,319]]}/>
    <ArtifactWindow x={151} y={356} w={498} h={90} title="把风险分散在不同食物与季节上" hue="peach">
      <text x={400} y={411} textAnchor="middle" fontSize={16}>一类食物欠收，其他来源可能补上缺口</text>
    </ArtifactWindow>
    <text x={400} y={479} textAnchor="middle" fontSize={13}>具体比例要看地点、环境与遗存，不能把“种田”当成彻底告别采集</text>
  </>;
}

function Settled() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>先找到食物，还是先造好房子？</text>
    <ArtifactWindow x={52} y={111} w={696} h={111} title="有些采集者，也能在资源丰富的地方长期居住" hue="blue">
      <SlotTape x={76} y={166} cells={[
        {text:'鱼类资源',w:216,hue:'blue'},
        {text:'野生谷物与坚果',w:216,hue:'yellow'},
        {text:'反复利用住处',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={270} w={327} h={157} title="房屋能支持的判断" hue="sage">
      <text x={215} y={328} textAnchor="middle" fontSize={16}>人投入了固定住处</text>
      <text x={215} y={376} textAnchor="middle" fontSize={14}>再检查居住时长与反复使用</text>
    </DiagramZone>
    <DiagramZone x={421} y={270} w={327} h={157} title="还需要另外寻找的判断" hue="yellow">
      <text x={584} y={328} textAnchor="middle" fontSize={16}>植物是否被栽培和驯化？</text>
      <text x={584} y={376} textAnchor="middle" fontSize={14}>看植物形态、工具与活动痕迹</text>
    </DiagramZone>
    <VerdictBadge x={67} y={448} ok={false} text="一座永久房屋，足以证明完整农业已经形成"/>
  </>;
}

function House() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>固定的屋子，把重复劳动留在了地面上</text>
    <ArtifactWindow x={52} y={108} w={696} h={322} title="家屋生活切面 · 分别寻找活动证据" hue="yellow">
      <DiagramZone x={76} y={157} w={300} h={108} title="灶址" hue="peach">
        <ellipse cx={226} cy={208} rx={70} ry={22} fill="#f5c7ba" stroke="#231f1d" strokeWidth={2}/>
        <text x={226} y={252} textAnchor="middle" fontSize={13}>燃烧、食物加工与燃料消耗</text>
      </DiagramZone>
      <DiagramZone x={424} y={157} w={300} h={108} title="储藏处" hue="sage">
        <SlotTape x={446} y={190} cellH={32} cells={[
          {text:'食物',w:126,hue:'yellow'},
          {text:'下一季种子',w:126,hue:'sage'},
        ]}/>
        <text x={574} y={252} textAnchor="middle" fontSize={13}>要辨认用途与保管方式</text>
      </DiagramZone>
      <DiagramZone x={76} y={297} w={648} h={102} title="磨石与加工位置" hue="paper">
        <ellipse cx={174} cy={346} rx={59} ry={20} fill="#d5cfbf" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={174} cy={337} rx={30} ry={10} fill="#ece5d9" stroke="#231f1d" strokeWidth={1.5}/>
        <text x={477} y={341} textAnchor="middle" fontSize={15}>磨损与残留，帮助辨认加工过的食物</text>
        <text x={477} y={376} textAnchor="middle" fontSize={13}>灶、储藏和磨石之间，也是每天的劳动路线</text>
      </DiagramZone>
    </ArtifactWindow>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>房屋并非生活的静止容器：建造、收割、加工和看护都要协调</text>
  </>;
}

function Obsidian() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>村庄很小，生活却未必只靠村庄自己</text>
    <StepBadge x={154} y={114} num={1}/>
    <StepBadge x={400} y={114} num={2}/>
    <StepBadge x={646} y={114} num={3}/>
    <ArtifactWindow x={52} y={151} w={204} h={184} title="原料地点" hue="lavender">
      <text x={154} y={223} textAnchor="middle" fontSize={17}>黑曜石的化学特征</text>
      <text x={154} y={286} textAnchor="middle" fontSize={14}>与地质来源相比较</text>
    </ArtifactWindow>
    <ArtifactWindow x={298} y={151} w={204} h={184} title="往来与转手" hue="yellow">
      <text x={400} y={223} textAnchor="middle" fontSize={17}>交换、婚姻与盟友</text>
      <text x={400} y={286} textAnchor="middle" fontSize={14}>器物不一定一次直达</text>
    </ArtifactWindow>
    <ArtifactWindow x={544} y={151} w={204} h={184} title="聚落出土" hue="sage">
      <text x={646} y={223} textAnchor="middle" fontSize={17}>工具与加工碎片</text>
      <text x={646} y={286} textAnchor="middle" fontSize={14}>回到具体使用活动</text>
    </ArtifactWindow>
    <Arrow points={[[260,243],[294,243]]}/>
    <Arrow points={[[506,243],[540,243]]}/>
    <DiagramZone x={52} y={382} w={696} h={65} title="远方材料揭示近处的社会关系" hue="paper">
      <text x={400} y={424} textAnchor="middle" fontSize={15}>把产地、出土年代与使用痕迹接起来，再讨论交换如何发生</text>
    </DiagramZone>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>定居不等于孤立自给；跨聚落的联系也在支撑日常生活</text>
  </>;
}

function StorageYear() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>秋天收进仓，不等于明年春天都有饭</text>
    <SlotTape x={76} y={111} cellH={40} cells={[
      {text:'收割',w:162,hue:'yellow'},
      {text:'冬季',w:162,hue:'blue'},
      {text:'播种',w:162,hue:'sage'},
      {text:'下一次收成前',w:162,hue:'peach'},
    ]}/>
    <ArtifactWindow x={52} y={199} w={327} h={204} title="仓中发生的消耗" hue="peach">
      <SlotTape x={76} y={255} cells={[
        {text:'日常口粮',w:139,hue:'yellow'},
        {text:'虫鼠与潮湿',w:139,hue:'peach'},
      ]}/>
      <text x={215} y={348} textAnchor="middle" fontSize={15}>仓储技术与保管劳动影响损失</text>
      <text x={215} y={380} textAnchor="middle" fontSize={13}>不能把收成原封不动留到下个春天</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={199} w={327} h={204} title="必须先留住的部分" hue="sage">
      <SlotTape x={445} y={255} cells={[
        {text:'播种用的种子',w:278,hue:'sage'},
      ]}/>
      <text x={584} y={348} textAnchor="middle" fontSize={15}>今天吃完，下一季可能无种可下</text>
      <text x={584} y={380} textAnchor="middle" fontSize={13}>越接近青黄不接，选择越困难</text>
    </ArtifactWindow>
    <text x={400} y={448} textAnchor="middle" fontSize={15}>能否跨过收成之间的空窗，比一季收获总量更贴近生计</text>
    <text x={400} y={479} textAnchor="middle" fontSize={13}>先问储藏多久、损失多少、谁保管，再谈“剩余粮食”</text>
  </>;
}

function Keys() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>控制储粮，也可能控制别人度过灾年的办法</text>
    <ArtifactWindow x={52} y={110} w={696} h={111} title="家户各自保管，与集中储藏，需要不同证据" hue="yellow">
      <SlotTape x={76} y={165} cells={[
        {text:'谁能进仓',w:216,hue:'yellow'},
        {text:'谁决定借出',w:216,hue:'peach'},
        {text:'怎样偿还',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,225],[400,262]]}/>
    <ArtifactWindow x={52} y={266} w={327} h={161} title="获得应急粮食" hue="sage">
      <text x={215} y={332} textAnchor="middle" fontSize={16}>家庭渡过食物缺口</text>
      <text x={215} y={384} textAnchor="middle" fontSize={14}>储备与互助也能保护生计</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={266} w={327} h={161} title="也可能承担长期义务" hue="peach">
      <text x={584} y={332} textAnchor="middle" fontSize={16}>借粮变成债务与劳役</text>
      <text x={584} y={384} textAnchor="middle" fontSize={14}>控制分配的人取得新的谈判优势</text>
    </ArtifactWindow>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>大仓房不是不平等的自动证据，还要查进入、分配与偿还的规则</text>
  </>;
}

function Health() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>人口多了，身体的账也要单独算</text>
    <ArtifactWindow x={52} y={113} w={327} h={274} title="人口为何变化" hue="blue">
      <SlotTape x={76} y={170} cells={[
        {text:'出生',w:92,hue:'sage'},
        {text:'死亡',w:92,hue:'peach'},
        {text:'迁入迁出',w:92,hue:'blue'},
      ]}/>
      <text x={215} y={266} textAnchor="middle" fontSize={16}>更多人可以来自多种过程</text>
      <text x={215} y={318} textAnchor="middle" fontSize={14}>不能只用遗址面积推断健康改善</text>
      <text x={215} y={359} textAnchor="middle" fontSize={13}>也要核对观察的年代与区域</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={113} w={327} h={274} title="健康与生活为何变化" hue="peach">
      <SlotTape x={445} y={170} cells={[
        {text:'饮食',w:92,hue:'yellow'},
        {text:'疾病',w:92,hue:'peach'},
        {text:'劳动',w:92,hue:'sage'},
      ]}/>
      <text x={584} y={266} textAnchor="middle" fontSize={16}>骨骼与牙齿留下另一组线索</text>
      <text x={584} y={318} textAnchor="middle" fontSize={14}>密集居住，也可能增加疾病压力</text>
      <text x={584} y={359} textAnchor="middle" fontSize={13}>营养、劳动与病变要结合判断</text>
    </ArtifactWindow>
    <VerdictBadge x={67} y={425} ok={false} text="人口增长，就等于每个人都吃得更好、更健康"/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>生产、分配和身体后果分开看，才能看见农业带来的真实得失</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-4': [
    {label:'种子房屋粮仓的三问导读',render:(_p,s)=><Guide select={s}/>},
  ],
  'hi-crops': [
    {label:'中部美洲西南亚中国作物传统的地理定位',render:()=> <CropMap/>},
    {label:'野生易脱落种子与持续留种后的性状改变',render:()=> <Seeds/>},
    {label:'田地山林水域并行构成的食物来源',render:()=> <MixedFood/>},
  ],
  'hi-village': [
    {label:'资源丰富处的采集者定居与栽培驯化分别取证',render:()=> <Settled/>},
    {label:'家屋灶址储藏和磨石的劳动切面',render:()=> <House/>},
    {label:'黑曜石产地中转与聚落使用的社会联系',render:()=> <Obsidian/>},
  ],
  'hi-granary': [
    {label:'收割到青黄不接之间的口粮损耗与留种',render:()=> <StorageYear/>},
    {label:'集中储粮的进入分配和偿还规则',render:()=> <Keys/>},
    {label:'人口变化和营养疾病劳动分别取证',render:()=> <Health/>},
  ],
};

// Preserve the authored historical claims while making the navigation forecasts explicit.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-4",
    "scene": "hi-guide-4",
    "title": "导读 · 从一个问题出发",
    "isOverview": true,
    "steps": [
      {
        "title": "食物变多，也重排了人与人的关系",
        "lead": "驯化、定居与储藏，改变食物也改变人际关系。",
        "points": [
          {
            "label": "生活",
            "text": "西南亚的麦、中国的稻粟与美洲的玉米有不同来历。"
          },
          {
            "label": "联系",
            "text": "有些采集者在资源丰富处长期定居。"
          },
          {
            "label": "变化",
            "text": "从收割到下次收获，中间是一长段消耗。"
          }
        ],
        "takeaway": "把定居、栽培、驯化与储藏分别寻找证据，不能用一座房屋代替整套农业。",
        "anchor": "展开作物地图"
      }
    ]
  },
  {
    "id": "hi-crops",
    "scene": "hi-crops",
    "title": "作物的多处来历",
    "steps": [
      {
        "title": "一张世界餐桌",
        "lead": "西南亚的麦、中国的稻粟与美洲的玉米有不同来历。",
        "points": [
          {
            "label": "西南亚",
            "text": "小麦、大麦参与了早期耕作。"
          },
          {
            "label": "美洲",
            "text": "玉米来自人对野生祖先长期的选择。"
          }
        ],
        "takeaway": "不同地区的驯化过程要分别追踪，别只设一个农业起点。",
        "anchor": "种子怎样改变"
      },
      {
        "title": "每季选择留下痕迹",
        "lead": "留下饱满、好收获的种子，会逐渐改变植物群体。",
        "points": [
          {
            "label": "观察",
            "text": "不易自然脱落的穗轴更利于人收割。"
          },
          {
            "label": "过程",
            "text": "栽培与完全驯化之间往往隔着漫长时间。"
          }
        ],
        "takeaway": "用可观察的植物特征判断驯化，别把播种直接当完成。",
        "anchor": "田野之外食物"
      },
      {
        "title": "种田没有立即替掉采集",
        "lead": "鱼、野果与猎物可以长期和田里的食物并存。",
        "points": [
          {
            "label": "组合",
            "text": "湿地和山地让家庭保留不同食物来源。"
          },
          {
            "label": "风险",
            "text": "混合食谱可分散某一种收成失败的冲击。"
          }
        ],
        "takeaway": "重建古人饮食，要把田地、山林与水域一起看。",
        "anchor": "定居早于种田"
      }
    ]
  },
  {
    "id": "hi-village",
    "scene": "hi-village",
    "title": "定居与村庄联系",
    "steps": [
      {
        "title": "先有长期住处",
        "lead": "有些采集者在资源丰富处长期定居。",
        "points": [
          {
            "label": "条件",
            "text": "鱼类、野谷与坚果能支持反复停留。"
          },
          {
            "label": "顺序",
            "text": "定居、栽培和驯化的先后因地区而异。"
          }
        ],
        "takeaway": "不要用房屋遗址直接证明完整农业。",
        "anchor": "屋里劳动切面"
      },
      {
        "title": "屋里屋外的分工",
        "lead": "灶、储藏坑与磨石把家庭劳动固定在空间里。",
        "points": [
          {
            "label": "痕迹",
            "text": "磨损与残留物能提示处理过的食物。"
          },
          {
            "label": "协作",
            "text": "建屋、收割与看护需要协调时间。"
          }
        ],
        "takeaway": "从器物组合读劳动，比只看一件工具可靠。",
        "anchor": "追查远方石料"
      },
      {
        "title": "村庄也需要远方",
        "lead": "石料和装饰品能把小聚落接入更远的网络。",
        "points": [
          {
            "label": "交换",
            "text": "黑曜石的化学成分可帮助追查来源。"
          },
          {
            "label": "意义",
            "text": "交换也维持婚姻、盟友与仪式关系。"
          }
        ],
        "takeaway": "早期聚落既是居住点，也是关系网络中的节点。",
        "anchor": "粮食怎样越冬"
      }
    ]
  },
  {
    "id": "hi-granary",
    "scene": "hi-granary",
    "title": "储粮与身体代价",
    "steps": [
      {
        "title": "收成必须跨过冬天",
        "lead": "从收割到下次收获，中间是一长段消耗。",
        "points": [
          {
            "label": "储存",
            "text": "容器要对付潮湿、虫鼠和损耗。"
          },
          {
            "label": "留种",
            "text": "粮食不能全部吃掉，还要留下下一季的种子。"
          }
        ],
        "takeaway": "农业的稳定性取决于储存和留种，不只取决于总收成。",
        "anchor": "粮仓钥匙归谁"
      },
      {
        "title": "剩余让新的权力出现",
        "lead": "控制仓门的人，可能影响借粮、分配和劳役。",
        "points": [
          {
            "label": "差异",
            "text": "家户储藏与集中储藏支持不同的关系。"
          },
          {
            "label": "风险",
            "text": "灾年债务能把暂时缺粮变成长久依附。"
          }
        ],
        "takeaway": "问有多少剩余之后，还要问谁能决定分配。",
        "anchor": "另算身体的账"
      },
      {
        "title": "更多人不必然更健康",
        "lead": "食物变多、定居变密，也可能增加劳动和疾病。",
        "points": [
          {
            "label": "身体",
            "text": "骨骼、牙齿与病变帮助观察健康代价。"
          },
          {
            "label": "人口",
            "text": "生育、死亡和迁入共同决定聚落规模。"
          }
        ],
        "takeaway": "把人口增长、营养和劳动强度分开评价。",
        "anchor": "走近第一批城"
      }
    ]
  }
];
