import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

const egyptCoast='M472.8,225.0L471.2,223.1L471.0,221.5L471.1,220.2L470.0,217.7L469.2,216.8L467.6,215.1L467.2,213.4L465.9,211.2L464.8,209.4L463.8,207.9L463.2,206.6L462.5,207.2L462.0,208.4L460.2,207.1L458.9,203.8L459.4,206.4L460.6,208.7L462.0,212.2L462.6,213.4L463.2,214.7L464.9,217.2L464.6,219.0L466.7,221.0L467.6,223.7L467.6,225.0L450.0,225.0L450.0,200.6L451.5,201.2L453.8,200.8L456.2,200.0L457.5,200.3L458.0,201.4L459.9,201.2L461.3,201.3L463.5,197.1L464.4,195.0L482.0,195.0L482.0,225.0Z';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>和平会议结束以后，谁能回家，谁能决定自己的生活？</text>
    <text x={52} y={81} fontSize={14}>把战争、边界与独立的承诺，追到人的劳动、身份和生计</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="现代秩序进入日常的三个入口" hue="blue">
      <SlotTape x={76} y={166} cells={[
        {text:'战争动员与平民代价',w:216,hue:'peach'},
        {text:'国籍、通行与集体规则',w:216,hue:'yellow'},
        {text:'政治独立与发展选择',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="战争远在前线，为什么家里的工作和食物也被重新安排？" sub="劳工、配给与针对平民的国家暴力" hue="peach" active onClick={()=>select?.('hi-total-war')}/>
    <Card x={52} y={353} w={335} h={93} title="有了新国界，为什么还会没有护照？" sub="1919 年安排、难民身份与国际规则" hue="yellow" onClick={()=>select?.('hi-borders')}/>
    <Card x={414} y={353} w={334} h={93} title="宣布独立之后，哪些决定仍很艰难？" sub="地方争取、冷战关系与经济重建" hue="sage" onClick={()=>select?.('hi-decolonize')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>地图上的主权变化要与人的实际权利对照，不能由一次合影代替所有人的处境</text>
  </>;
}

function LabourBehindFront() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1917 年西线的一辆中国独轮车，也属于世界大战的基础</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="中国劳工旅：运输、修路与军队后方劳动" hue="yellow">
      <path d="M98 246H287L316 266H129Z M129 266L111 319 M285 262L326 294 M145 250L159 211H232L253 250" fill="#c7ad85" stroke="#231f1d" strokeWidth={3}/>
      <circle cx={211} cy={294} r={43} fill="#dfcfb1" stroke="#231f1d" strokeWidth={3}/>
      <path d="M168 294H254 M211 251V337 M181 264L241 324 M181 324L241 264" stroke="#231f1d" strokeWidth={2}/>
      <text x={251} y={391} textAnchor="middle" fontSize={13}>实际运输工具，让前线背后的工作可见</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="前线之外的参与者" hue="sage">
      <SlotTape x={516} y={174} cellH={40} cells={[{text:'中国及多地招募的劳工',w:214,hue:'yellow'}]}/>
      <SlotTape x={516} y={254} cellH={40} cells={[{text:'殖民地士兵、工厂与妇女劳动',w:214,hue:'blue'}]}/>
      <text x={623} y={354} textAnchor="middle" fontSize={14}>粮食、燃料、修理与运送</text>
      <text x={623} y={391} textAnchor="middle" fontSize={13}>战线需要广泛社会动员</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>中国劳工并非因中国是殖民地而被征来；不同身份、招募安排和处境必须分别理解</text>
  </>;
}

function Rationing() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1918 年英国的糖配给，让战争走进一家人的购物安排</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="购买不再只问有没有钱，还要核对配给资格" hue="yellow">
      <DiagramZone x={88} y={167} w={326} h={177} title="按人登记与定期领取的配给凭据" hue="paper">
        <SlotTape x={107} y={223} cellH={40} cells={[
          {text:'登记',w:96,hue:'yellow'},
          {text:'商店',w:96,hue:'blue'},
          {text:'领取',w:96,hue:'sage'},
        ]}/>
        <text x={251} y={318} textAnchor="middle" fontSize={14}>以凭据分配有限的家庭消费品</text>
      </DiagramZone>
      <text x={251} y={391} textAnchor="middle" fontSize={13}>1918 年先实行糖配给，再逐步扩至其他食品</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="家里还承担的变化" hue="peach">
      <text x={623} y={190} textAnchor="middle" fontSize={15}>征兵与家庭分离</text>
      <text x={623} y={258} textAnchor="middle" fontSize={15}>工作替补与物价压力</text>
      <text x={623} y={326} textAnchor="middle" fontSize={15}>伤亡后的长期照料</text>
      <text x={623} y={391} textAnchor="middle" fontSize={13}>不同地区与身份承受不同</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>前线消耗通过供给与制度进入家庭；配给记录、工资和家书能补出人们如何承受</text>
  </>;
}

function Persecution() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一枚歧视标记，背后有把人排除和追踪的行政机器</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="1938 年起，德国犹太人护照被强制加盖 J" hue="peach">
      <DiagramZone x={90} y={174} w={249} h={176} title="被国家标记的身份文件" hue="paper">
        <text x={158} y={269} textAnchor="middle" fontSize={52} fontWeight={800} style={{fill:'#ac5d51'}}>J</text>
        <path d="M207 228H307 M207 252H307 M207 276H307 M119 315H309" stroke="#b6aa98" strokeWidth={2}/>
      </DiagramZone>
      <text x={215} y={391} textAnchor="middle" fontSize={13}>证件成为迫害中的识别工具</text>
    </ArtifactWindow>
    <DiagramZone x={421} y={111} w={327} h={303} title="纳粹针对犹太人的迫害路径" hue="yellow">
      <SlotTape x={445} y={170} cellH={42} cells={[{text:'歧视立法、剥夺资格与财产',w:278,hue:'yellow'}]}/>
      <Arrow points={[[584,216],[584,247]]}/>
      <SlotTape x={445} y={251} cellH={42} cells={[{text:'登记、强制标记与驱逐',w:278,hue:'peach'}]}/>
      <Arrow points={[[584,297],[584,328]]}/>
      <SlotTape x={445} y={332} cellH={42} cells={[{text:'战争期间的系统性大屠杀',w:278,hue:'peach'}]}/>
    </DiagramZone>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>1939～1945 年的占领、轰炸与屠杀进一步扩大平民灾难</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>分析大规模暴力，要指出具体政策、执行组织与受害者，也保留抵抗和援助的经历</text>
  </>;
}

function Shandong1919() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1919 年，民族自决的承诺没有在山东问题上同样兑现</text>
    <ArtifactWindow x={52} y={111} w={696} h={134} title="凡尔赛条约第 156 条：德国在山东的相关权益被转交日本" hue="yellow">
      <SlotTape x={76} y={173} cellH={43} cells={[
        {text:'胶州地区的相关权益',w:216,hue:'peach'},
        {text:'胶济铁路与矿山等',w:216,hue:'blue'},
        {text:'有关海底电缆',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={295} w={327} h={135} title="会议宣扬的政治原则" hue="sage">
      <text x={215} y={355} textAnchor="middle" fontSize={16}>人民能够决定自己的归属</text>
      <text x={215} y={406} textAnchor="middle" fontSize={14}>承诺在各地并非一致落实</text>
    </DiagramZone>
    <DiagramZone x={421} y={295} w={327} h={135} title="条约里的具体利益安排" hue="peach">
      <text x={584} y={355} textAnchor="middle" fontSize={16}>原有特权转手，而非交还中国</text>
      <text x={584} y={406} textAnchor="middle" fontSize={14}>当地诉求与强国交易发生冲突</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>和会重排的是具体权益和权力；不要把“自决”这个词当成各地已经拥有同样选择权</text>
  </>;
}

function Nansen() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1922 年的南森身份证明，回应了难民没有国家护照的困境</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="最初为俄国难民制定的身份与旅行文件" hue="paper">
      <DiagramZone x={89} y={173} w={252} h={176} title="早期凭据是一张纸，不是护照册" hue="yellow">
        <SlotTape x={107} y={228} cellH={41} cells={[{text:'身份认定',w:216,hue:'yellow'}]}/>
        <path d="M113 299H315 M113 319H264" stroke="#b5a98c" strokeWidth={2}/>
      </DiagramZone>
      <text x={215} y={391} textAnchor="middle" fontSize={13}>补上无法取得本国护照的缺口</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="有了文件，还要继续面对地方手续" hue="blue">
      <StepBadge x={454} y={193} num={1}/><text x={483} y={198} fontSize={15}>证明自己是谁</text>
      <StepBadge x={454} y={275} num={2}/><text x={483} y={280} fontSize={15}>申请签证与入境许可</text>
      <StepBadge x={454} y={357} num={3}/><text x={483} y={362} fontSize={15}>按当地规则居住和工作</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>身份凭据、国籍、入境权与工作资格不同；一个人的生活可能卡在其中任何一处</text>
  </>;
}

function CollectiveRules() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>国际规则要由成员执行，平等原则也与大国特权并存</text>
    <ArtifactWindow x={52} y={111} w={696} h={121} title="1920 年国际联盟成立；1945 年联合国成立：集体秩序持续探索" hue="blue">
      <SlotTape x={76} y={169} cellH={42} cells={[
        {text:'成员共同约定',w:216,hue:'yellow'},
        {text:'提供授权与资源',w:216,hue:'sage'},
        {text:'实际执行和承担责任',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={280} w={696} h={149} title="现行安理会非程序性表决：15 席之中需要至少 9 票赞成，且无常任理事国否决" hue="paper">
      <SlotTape x={76} y={335} cellH={40} cells={[
        {text:'5 个常任席位 · 有否决权',w:324,hue:'peach'},
        {text:'10 个非常任席位 · 定期选举',w:324,hue:'blue'},
      ]}/>
      <text x={400} y={410} textAnchor="middle" fontSize={13}>常任理事国弃权不是否决；程序性事项适用不同的表决规则</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>评价国际机构，要看授权、投票、资源与成员行动，不能只看章程上写了什么目标</text>
  </>;
}

function Independence() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>独立来自各地持续争取，时间与道路并不相同</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="亚洲与非洲的三个节点：同一问题，放回当地行动者与具体过程" hue="sage">
      <StepBadge x={87} y={190} num={1}/>
      <SlotTape x={117} y={168} cellH={43} cells={[
        {text:'1947 · 印度独立',w:215,hue:'yellow'},
        {text:'群众运动、谈判与分治带来的代价',w:387},
      ]}/>
      <StepBadge x={87} y={279} num={2}/>
      <SlotTape x={117} y={257} cellH={43} cells={[
        {text:'1957 · 加纳独立',w:215,hue:'sage'},
        {text:'政治组织、社会动员与谈判',w:387},
      ]}/>
      <StepBadge x={87} y={368} num={3}/>
      <SlotTape x={117} y={346} cellH={43} cells={[
        {text:'1962 · 阿尔及利亚独立',w:215,hue:'peach'},
        {text:'长期战争与谈判后的政治转变',w:387},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>工人、农民、学生和不同政治组织各有诉求；不能把独立写成外部机构的一次赠予</text>
  </>;
}

function Suez() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1956 年苏伊士危机：地方目标让大国关系重新组合</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="埃及：运河控制与政治自主相连" hue="blue">
      <svg x={76} y={156} width={278} height={221} viewBox="450 195 32 30">
        <path d={egyptCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.12}/>
        <path d="M458.2 200.6 L458.6 203.5" fill="none" stroke="#af765e" strokeWidth={.6}/>
        <circle cx={458.2} cy={200.6} r={.35}/><circle cx={458.6} cy={203.5} r={.35}/>
      </svg>
      <text x={167} y={190} fontSize={13}>地中海</text><text x={213} y={225} fontSize={13}>苏伊士运河</text>
      <text x={252} y={337} fontSize={13}>红海</text>
      <text x={215} y={392} textAnchor="middle" fontSize={13}>7 月：纳赛尔宣布运河公司国有化</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="同年秋：并非西方国家立场完全一致" hue="yellow">
      <SlotTape x={445} y={174} cellH={43} cells={[{text:'10 月起：以色列、英国、法国进攻',w:278,hue:'peach'}]}/>
      <SlotTape x={445} y={259} cellH={43} cells={[{text:'美国公开反对，并推动停火',w:278,hue:'blue'}]}/>
      <text x={584} y={357} textAnchor="middle" fontSize={14}>联合国也参与停火与维和安排</text>
      <text x={584} y={394} textAnchor="middle" fontSize={13}>埃及的目标不是被动充当一枚棋子</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>冷战影响外来资源与压力，但盟友不总同进退，地方国家也会主动争取自己的空间</text>
  </>;
}

function CurrencyAfterIndependence() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>独立后能发行自己的钱，仍要为学校、道路和产业筹资源</text>
    <ArtifactWindow x={52} y={111} w={696} h={124} title="加纳的货币变化：政治自主之后，国家机构继续重建" hue="yellow">
      <SlotTape x={76} y={173} cellH={42} cells={[
        {text:'1957 · 独立',w:216,hue:'sage'},
        {text:'1958 · 加纳镑',w:216,hue:'yellow'},
        {text:'1965 · 引入塞地',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={286} w={327} h={143} title="可由本国政治决定的方向" hue="sage">
      <text x={215} y={345} textAnchor="middle" fontSize={16}>教育、基础设施与产业建设</text>
      <text x={215} y={400} textAnchor="middle" fontSize={14}>国内不同群体仍会争论如何分配</text>
    </DiagramZone>
    <DiagramZone x={421} y={286} w={327} h={143} title="没有因此消失的经济约束" hue="peach">
      <text x={584} y={345} textAnchor="middle" fontSize={16}>外贸条件、债务与不平等</text>
      <text x={584} y={400} textAnchor="middle" fontSize={14}>外部行情影响能动用多少资源</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>政治权利与经济选择要分别追踪；不结盟等合作尝试，也是在既有压力中寻找余地</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-15':[{label:'战争身份边界独立与实际选择的问题导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-total-war':[
    {label:'1917西线中国劳工独轮车与战线后的劳动',render:()=> <LabourBehindFront/>},
    {label:'1918英国糖配给登记凭据与家庭压力',render:()=> <Rationing/>},
    {label:'1938德国犹太人护照标记及纳粹国家迫害机制',render:()=> <Persecution/>},
  ],
  'hi-borders':[
    {label:'1919凡尔赛条约156条山东权益与自决落差',render:()=> <Shandong1919/>},
    {label:'1922南森单纸身份证明与难民通行工作资格',render:()=> <Nansen/>},
    {label:'国际联盟联合国与现行安理会非程序表决规则',render:()=> <CollectiveRules/>},
  ],
  'hi-decolonize':[
    {label:'1947印度1957加纳1962阿尔及利亚的地方争取道路',render:()=> <Independence/>},
    {label:'1956苏伊士运河国有化英法以进攻与美国反对',render:()=> <Suez/>},
    {label:'加纳1958镑1965塞地与独立后经济社会重建',render:()=> <CurrencyAfterIndependence/>},
  ],
};

// This chapter keeps historical propositions, drawings and next-page previews together.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-15",
    "scene": "hi-guide-15",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "新秩序要到人的权利与生计中检验",
        "lead": "战争动员、国界与独立，把全球秩序带进日常。",
        "points": [
          {
            "label": "生活",
            "text": "1914—1918 年的战争把许多地区卷入动员。"
          },
          {
            "label": "联系",
            "text": "1919 年巴黎和会重排欧洲与部分殖民区域的政治关系。"
          },
          {
            "label": "变化",
            "text": "反殖民运动通过谈判、抗争和战争争取政治自主。"
          }
        ],
        "takeaway": "评价战后安排或国家独立，要分别检验政治权利、通行资格与家庭的经济选择。",
        "anchor": "战争后方劳动"
      }
    ]
  },
  {
    "id": "hi-total-war",
    "scene": "hi-total-war",
    "title": "战争怎样进家门",
    "steps": [
      {
        "title": "一辆独轮车也在支撑前线",
        "lead": "战场依赖跨区域招募、供给与后方劳动。",
        "points": [
          {
            "label": "劳工",
            "text": "中国劳工在西线参与运输、修路等工作。"
          },
          {
            "label": "社会",
            "text": "殖民地士兵、工厂与妇女劳动也被卷入动员。"
          }
        ],
        "takeaway": "把参战方式、身份与招募安排分开追踪。",
        "anchor": "糖配给进家门"
      },
      {
        "title": "家庭通过配给与劳动承担战争",
        "lead": "前线需求会沿供给、价格和制度传到家里。",
        "points": [
          {
            "label": "英国 1918 年",
            "text": "糖配给把购买资格纳入登记与凭据。"
          },
          {
            "label": "长期负担",
            "text": "家庭分离、工作替补与伤亡后的照料持续存在。"
          }
        ],
        "takeaway": "对照工资、食物制度与家书，重建具体家庭处境。",
        "anchor": "证件变成标记"
      },
      {
        "title": "迫害借助制度逐步扩大",
        "lead": "种族主义政策通过行政组织转化为系统性暴力。",
        "points": [
          {
            "label": "身份",
            "text": "纳粹强制标记犹太人证件，便于排斥与追踪。"
          },
          {
            "label": "战争",
            "text": "占领、驱逐与大屠杀把平民灾难进一步扩大。"
          }
        ],
        "takeaway": "分析暴力时，说明政策、执行组织与具体受害群体。",
        "anchor": "和会承诺落差"
      }
    ]
  },
  {
    "id": "hi-borders",
    "scene": "hi-borders",
    "title": "边界、身份与规则",
    "steps": [
      {
        "title": "自决承诺与特权安排并存",
        "lead": "1919 年的和平安排没有平等落实各地的政治诉求。",
        "points": [
          {
            "label": "山东问题",
            "text": "凡尔赛条约转交德国在山东的相关权益给日本。"
          },
          {
            "label": "地方处境",
            "text": "会议原则要与居民、国家与帝国利益逐项对照。"
          }
        ],
        "takeaway": "从具体条款和地方反应检查政治承诺怎样落地。",
        "anchor": "难民如何通行"
      },
      {
        "title": "通行需要不止一种资格",
        "lead": "国籍、身份证明、入境和工作权可能彼此分离。",
        "points": [
          {
            "label": "1922 年",
            "text": "南森文件帮助难民弥补国家护照的缺失。"
          },
          {
            "label": "仍有门槛",
            "text": "地方签证、居住与工作规定继续影响选择。"
          }
        ],
        "takeaway": "跟随具体手续，分别追踪身份、通行与生活权利。",
        "anchor": "规则怎样执行"
      },
      {
        "title": "共同规则仍需要成员执行",
        "lead": "国际联盟和后来的联合国尝试建立多边秩序。",
        "points": [
          {
            "label": "组织",
            "text": "成员国的资源、利益和意愿决定执行空间。"
          },
          {
            "label": "分歧",
            "text": "大国权力与平等原则之间存在持续张力。"
          }
        ],
        "takeaway": "评价国际机构，要看授权、资源与实际行动。",
        "anchor": "各地争取独立"
      }
    ]
  },
  {
    "id": "hi-decolonize",
    "scene": "hi-decolonize",
    "title": "独立后的选择",
    "steps": [
      {
        "title": "独立不是他人赠送的礼物",
        "lead": "反殖民运动通过谈判、抗争和战争争取政治自主。",
        "points": [
          {
            "label": "参与",
            "text": "工人、农民、学生与政治组织有不同诉求。"
          },
          {
            "label": "时间",
            "text": "亚洲与非洲各地独立路径差异很大。"
          }
        ],
        "takeaway": "把地方行动者和具体斗争写进独立史。",
        "anchor": "苏伊士的选择"
      },
      {
        "title": "地方目标会重新组合大国关系",
        "lead": "冷战影响选择，但不会让各国只按阵营行动。",
        "points": [
          {
            "label": "埃及",
            "text": "纳赛尔争取控制运河，面对英法以的进攻。"
          },
          {
            "label": "外来力量",
            "text": "美国反对盟友动武，联合国参与停火与维和。"
          }
        ],
        "takeaway": "逐方核对目标与行动，不把地方冲突缩成两大国棋局。",
        "anchor": "独立之后重建"
      },
      {
        "title": "政治自主之后仍要重建生计",
        "lead": "新国家扩大决策权，也继续面对外贸和分配压力。",
        "points": [
          {
            "label": "本国机构",
            "text": "加纳独立后发行加纳镑，1965 年引入塞地。"
          },
          {
            "label": "持续难题",
            "text": "教育、产业和基础设施受财政、债务与国内分配制约。"
          }
        ],
        "takeaway": "把政治权利与经济选择分别追踪，观察资源怎样分配。",
        "anchor": "进入普通家门"
      }
    ]
  }
];
