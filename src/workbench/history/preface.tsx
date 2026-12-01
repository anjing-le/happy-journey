import type { Lesson } from '../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from './shared';
import { coast } from './coast';

export const historyPreface: Lesson = {
  id:'hi-preface',title:'前言 · 世界同时在生活',scene:'hi-preface',isOverview:true,
  steps:[
    {
      title:'别把世界讲成一场接力赛',
      lead:'同一时期，不同地方的人在回答不同的生活难题。',
      points:[
        {label:'并排',text:'用共同年代相互定位，不用一条王朝顺序包办世界。'},
        {label:'接近人',text:'从饭、劳动、道路与照料，看政治变化怎样进入生活。'},
        {label:'找联系',text:'追到商人、船、作物与文书，分清相遇和独立变化。'},
      ],
      takeaway:'遇到一种兴衰解释，先问同时代别处的人正在过怎样的生活。',
      anchor:'展开世界地图',
    },
    {
      title:'时间并排以后，把联系接到地面上',
      lead:'人和物通过能持续停留的地点，把远方接进日常。',
      points:[
        {label:'位置',text:'先认海岸、河谷和山口，再谈中心与边缘。'},
        {label:'条件',text:'水源、季节和补给改变路线，制度与信用维持往来。'},
        {label:'差异',text:'接上同一条路线，各地仍有不同的生产和权力关系。'},
      ],
      takeaway:'解释跨地区变化时，找出中间人、落脚点与接力条件。',
      anchor:'从疑问选路线',
    },
    {
      title:'带着一个问题进入，再换角度回来',
      lead:'比较、迁徙与日常生活，可以从不同入口互相照亮。',
      points:[
        {label:'材料可疑',text:'先核对年代、地点、形成过程与保存偏差。'},
        {label:'解释太快',text:'把环境条件和组织选择之间的中间环节补出来。'},
        {label:'只剩大人物',text:'回到食物、工时、家庭和健康，找变化由谁承担。'},
      ],
      takeaway:'先选具体疑问，再沿时间、地点和证据把解释接完整。',
      anchor:'开始年代换算',
    },
  ],
};

function ParallelLife() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>公元 1000 年前后，世界同时在生活</text>
    <SlotTape x={76} y={106} cellH={34} cells={[
      {text:'900 年',w:216},{text:'1000 年',w:216,hue:'yellow'},{text:'1100 年',w:216},
    ]}/>
    <ArtifactWindow x={52} y={187} w={214} h={225} title="东亚" hue="yellow">
      <text x={159} y={247} textAnchor="middle" fontSize={17} fontWeight={750}>北宋与辽并立</text>
      <SlotTape x={71} y={283} cellH={36} cells={[
        {text:'田地',w:88,hue:'sage'},{text:'城市',w:88,hue:'yellow'},
      ]}/>
      <text x={159} y={374} textAnchor="middle" fontSize={14}>战争、外交与边境往来</text>
    </ArtifactWindow>
    <ArtifactWindow x={293} y={187} w={214} h={225} title="南印度与印度洋" hue="peach">
      <text x={400} y={247} textAnchor="middle" fontSize={17} fontWeight={750}>朱罗与港口</text>
      <SlotTape x={312} y={283} cellH={36} cells={[
        {text:'农业',w:88,hue:'sage'},{text:'海贸',w:88,hue:'blue'},
      ]}/>
      <text x={400} y={374} textAnchor="middle" fontSize={14}>寺庙、地方组织与商人</text>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={187} w={214} h={225} title="东地中海" hue="blue">
      <text x={641} y={247} textAnchor="middle" fontSize={17} fontWeight={750}>拜占庭的城与海</text>
      <SlotTape x={553} y={283} cellH={36} cells={[
        {text:'港市',w:88,hue:'blue'},{text:'腹地',w:88,hue:'sage'},
      ]}/>
      <text x={641} y={374} textAnchor="middle" fontSize={14}>帝国、市场与地方生活</text>
    </ArtifactWindow>
    <text x={400} y={470} textAnchor="middle" fontSize={14}>这不是谁接替谁：把各地自己的节奏，放到同一把时间尺旁</text>
  </>;
}

function World({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>山川给出条件，路要靠人反复走出来</text>
    <ArtifactWindow x={52} y={108} w={696} h={246} title="陆海位置上的三个观察入口" hue="blue">
      <path d={coast} transform="translate(42,103) scale(.89,.46)" fill="#dce7d1" stroke="#718463" strokeWidth={1.4}/>
      <circle cx={438} cy={191} r={5} fill="#f5df98" stroke="#231f1d"/>
      <circle cx={520} cy={217} r={5} fill="#eaa390" stroke="#231f1d"/>
      <circle cx={581} cy={197} r={5} fill="#c2ddc0" stroke="#231f1d"/>
      <text x={421} y={176} textAnchor="end" fontSize={13}>地中海沿岸</text>
      <text x={503} y={243} textAnchor="end" fontSize={13}>印度洋港口</text>
      <text x={597} y={212} fontSize={13}>东亚田地与城</text>
      <text x={400} y={343} textAnchor="middle" fontSize={13}>海路连着远方，城镇又依赖周围的田野</text>
    </ArtifactWindow>
    <Card x={52} y={393} w={214} h={58} title="路线怎样延续？" sub="陆路、海路与迁徙" hue="blue" onClick={()=>select?.('hi-guide-10')}/>
    <Card x={293} y={393} w={214} h={58} title="国家怎样接上网络？" sub="并看东亚、南亚与西非" hue="yellow" onClick={()=>select?.('hi-guide-11')}/>
    <Card x={534} y={393} w={214} h={58} title="变化落在谁身上？" sub="食物、劳动与照料" hue="sage" onClick={()=>select?.('hi-guide-16')}/>
  </>;
}

function Routes({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>先抓住一个疑问，再走进一段具体历史</text>
    <StepBadge x={85} y={131} num={1}/>
    <Card x={115} y={106} w={633} h={61} title="看见一条历史结论，怎么知道靠不靠谱？" sub="年代定位 → 地层与材料 → 解释边界" hue="yellow" active onClick={()=>select?.('hi-evidence')}/>
    <StepBadge x={85} y={230} num={2}/>
    <Card x={115} y={205} w={633} h={61} title="都说地理决定命运，人到底还能做什么？" sub="水与食物 → 迁居与工程 → 储备与分配" hue="blue" onClick={()=>select?.('hi-environment')}/>
    <StepBadge x={85} y={329} num={3}/>
    <Card x={115} y={304} w={633} h={61} title="只记得帝王年号，普通人去哪里了？" sub="一顿饭 → 一天劳动 → 家庭的照料关系" hue="sage" onClick={()=>select?.('hi-meals')}/>
    <DiagramZone x={52} y={407} w={696} h={62} title="每一条线索都可以带你回到更大的世界" hue="paper">
      <text x={400} y={448} textAnchor="middle" fontSize={14}>先有具体的人与物，再谈文明、国家和长时段变化</text>
    </DiagramZone>
    <Arrow points={[[85,147],[85,210]]}/>
    <Arrow points={[[85,246],[85,309]]}/>
  </>;
}

export const prefacePages: IllustrationPages = {
  'hi-preface':[
    {label:'公元1000年前后东亚南亚与地中海同时生活',render:()=> <ParallelLife/>},
    {label:'陆海位置上的交通国家与日常生活入口',render:(_p,s)=> <World select={s}/>},
    {label:'证据环境与普通生活三条可点击阅读路线',render:(_p,s)=> <Routes select={s}/>},
  ],
};
