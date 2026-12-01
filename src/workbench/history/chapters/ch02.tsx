import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';
import { coast } from '../coast';

function Guide({ select }: { select?: (id:string)=>void }) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>两座都有宫殿的城市，生活就一样吗？</text>
    <text x={52} y={80} fontSize={14}>比较的第一步，是把共同的问题固定下来</text>
    <ArtifactWindow x={52} y={114} w={696} h={123} title="都需要粮食，但回答未必相同" hue="yellow">
      <SlotTape x={76} y={170} cells={[
        {text:'河水怎样来',w:216,hue:'blue'},
        {text:'谁来修与守',w:216,hue:'sage'},
        {text:'收成由谁拿',w:216,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={273} w={696} h={57} title="用同一套问题，怎样比较两处灌溉社会？" sub="把收益、劳动与制度一起摆出来" hue="blue" active onClick={()=>select?.('hi-compare')}/>
    <Card x={52} y={357} w={335} h={87} title="一个文明，真有同一种生活？" sub="拆开身份、地区与不同归属" hue="peach" onClick={()=>select?.('hi-labels')}/>
    <Card x={414} y={357} w={334} h={87} title="两件东西相像，谁向谁学了？" sub="分清传播、趋同与其他原因" hue="sage" onClick={()=>select?.('hi-causes')}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>同一问题、相近尺度、明确的人群，才有可解释的差异</text>
  </>;
}

function Water() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>先把“粮食怎样长出来”问清楚</text>
    <DiagramZone x={52} y={116} w={327} h={308} title="尼罗河沿岸" hue="blue">
      <SlotTape x={76} y={158} cellH={39} cells={[
        {text:'河水季节性涨落',w:278,hue:'blue'},
      ]}/>
      <Arrow points={[[215,201],[215,239]]}/>
      <ArtifactWindow x={76} y={243} w={278} h={146} title="耕地与河水的节奏" hue="sage">
        <path d="M 105 280 C 96 304 115 317 104 339" fill="none" stroke="#8eb8db" strokeWidth={11}/>
        <SlotTape x={135} y={285} cellH={36} cells={[
          {text:'退水后的湿润耕地',w:195,hue:'sage'},
        ]}/>
        <text x={215} y={349} textAnchor="middle" fontSize={14}>泛滥也可能不足或过强</text>
      </ArtifactWindow>
    </DiagramZone>
    <DiagramZone x={421} y={116} w={327} h={308} title="南部两河低地" hue="yellow">
      <SlotTape x={445} y={158} cellH={39} cells={[
        {text:'把水引向离河的田地',w:278,hue:'blue'},
      ]}/>
      <Arrow points={[[584,201],[584,239]]}/>
      <ArtifactWindow x={445} y={243} w={278} h={146} title="渠道与农田的连接" hue="sage">
        <path d="M 474 281 V 338" fill="none" stroke="#8eb8db" strokeWidth={11}/>
        <Arrow points={[[481,304],[518,304]]}/>
        <SlotTape x={521} y={285} cellH={36} cells={[
          {text:'渠旁的田地',w:176,hue:'sage'},
        ]}/>
        <text x={584} y={349} textAnchor="middle" fontSize={14}>维护和分水不能只靠开渠当天</text>
      </ArtifactWindow>
    </DiagramZone>
    <text x={400} y={473} textAnchor="middle" fontSize={13}>都靠河水种粮，水怎样到田里、谁来维护，仍要分别追查</text>
  </>;
}

function Maintenance() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>丰收在田里，账却分散在人身上</text>
    <ArtifactWindow x={52} y={110} w={696} h={113} title="一条渠道持续运作，需要反复发生的劳动" hue="blue">
      <SlotTape x={76} y={161} cells={[
        {text:'清除淤泥',w:216,hue:'yellow'},
        {text:'协调分水',w:216,hue:'blue'},
        {text:'修补渠岸',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <StepBadge x={85} y={273} num={1}/>
    <ArtifactWindow x={110} y={252} w={266} h={156} title="支出的账" hue="peach">
      <text x={243} y={313} textAnchor="middle" fontSize={16}>出工的是哪些家户？</text>
      <text x={243} y={355} textAnchor="middle" fontSize={14}>农忙时的劳力，被占用多久？</text>
      <text x={243} y={387} textAnchor="middle" fontSize={14}>坏了以后，又由谁补修？</text>
    </ArtifactWindow>
    <StepBadge x={451} y={273} num={2}/>
    <ArtifactWindow x={476} y={252} w={272} h={156} title="收益的账" hue="sage">
      <text x={612} y={313} textAnchor="middle" fontSize={16}>哪些田地先得到水？</text>
      <text x={612} y={355} textAnchor="middle" fontSize={14}>增产后，谁取得更多收成？</text>
      <text x={612} y={387} textAnchor="middle" fontSize={14}>旱年有没有人被排在后面？</text>
    </ArtifactWindow>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>受益者与承担劳动的人可能不同，“有工程”不能代替社会关系</text>
  </>;
}

function Explanations() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>从一条水渠，不能直接跳到一种国家</text>
    <VerdictBadge x={67} y={103} ok={false} text="看见灌溉，就认定权力必然集中"/>
    <ArtifactWindow x={52} y={154} w={696} h={247} title="把中间环节补回来" hue="paper">
      <SlotTape x={76} y={205} cells={[
        {text:'洪水与土壤',w:216,hue:'blue'},
        {text:'耕作与作物',w:216,hue:'sage'},
        {text:'亲族与地方机构',w:216,hue:'yellow'},
      ]}/>
      <Arrow points={[[184,251],[184,292]]}/>
      <Arrow points={[[400,251],[400,292]]}/>
      <Arrow points={[[616,251],[616,292]]}/>
      <Card x={76} y={296} w={648} h={65} title="谁决定分水、谁组织劳动、谁能提出异议？" sub="要到具体地方与具体时期，寻找文书和遗址的回答" hue="peach"/>
    </ArtifactWindow>
    <VerdictBadge x={67} y={438} ok text="比较条件与组织，不把相似设施当成相同制度"/>
  </>;
}

function Street() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一座城里，选择空间也可以相差很远</text>
    <ArtifactWindow x={52} y={114} w={214} h={271} title="作坊主" hue="yellow">
      <SlotTape x={71} y={172} cells={[
        {text:'工具',w:88,hue:'yellow'}, {text:'成品',w:88,hue:'yellow'},
      ]}/>
      <text x={159} y={263} textAnchor="middle" fontSize={15}>组织生产与出售</text>
      <text x={159} y={308} textAnchor="middle" fontSize={14}>财产和信用影响机会</text>
      <text x={159} y={353} textAnchor="middle" fontSize={13}>还要分时期与行业</text>
    </ArtifactWindow>
    <ArtifactWindow x={293} y={114} w={214} h={271} title="雇工" hue="sage">
      <SlotTape x={312} y={172} cells={[
        {text:'劳动',w:88,hue:'sage'}, {text:'报酬',w:88},
      ]}/>
      <text x={400} y={263} textAnchor="middle" fontSize={15}>用劳动换取生计</text>
      <text x={400} y={308} textAnchor="middle" fontSize={14}>工作与收入可能不稳</text>
      <text x={400} y={353} textAnchor="middle" fontSize={13}>谈判能力受身份制约</text>
    </ArtifactWindow>
    <ArtifactWindow x={534} y={114} w={214} h={271} title="被奴役者" hue="peach">
      <SlotTape x={553} y={172} cells={[
        {text:'劳动',w:88,hue:'peach'}, {text:'受控制',w:88,hue:'peach'},
      ]}/>
      <text x={641} y={263} textAnchor="middle" fontSize={15}>人身受到他人控制</text>
      <text x={641} y={308} textAnchor="middle" fontSize={14}>缺少同等的退出选择</text>
      <text x={641} y={353} textAnchor="middle" fontSize={13}>不能与雇佣混为一谈</text>
    </ArtifactWindow>
    <text x={400} y={435} textAnchor="middle" fontSize={15}>同一个“文明”标签，没有抹平身份、性别与年龄</text>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>把研究对象写具体：谁、在哪里、什么时候</text>
  </>;
}

function Provinces() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>帝国相连，不等于日常相同</text>
    <ArtifactWindow x={52} y={105} w={696} h={242} title="罗马帝国中的两个地方" hue="blue">
      <path d={coast} transform="translate(42,103) scale(.89,.46)" fill="#dce7d1" stroke="#718463" strokeWidth={1.4}/>
      <circle cx={394} cy={172} r={5} fill="#eaa390" stroke="#231f1d"/>
      <circle cx={446} cy={199} r={5} fill="#f5df98" stroke="#231f1d"/>
      <text x={377} y={159} textAnchor="end" fontSize={14}>不列颠</text>
      <text x={462} y={221} fontSize={14}>埃及</text>
      <text x={400} y={339} textAnchor="middle" fontSize={13}>共同统治之下，地方生活仍有不同节奏</text>
    </ArtifactWindow>
    <SlotTape x={76} y={383} cells={[
      {text:'共同的行政与军队',w:324,hue:'blue'},
      {text:'不同语言、生产与宗教',w:324,hue:'sage'},
    ]}/>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>向下看到省区与社群，才不会把帝国写成一个性格统一的人</text>
  </>;
}

function Belonging() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一个迁居者，可能同时属于几张关系网</text>
    <ArtifactWindow x={52} y={111} w={284} h={297} title="迁居前后的人" hue="yellow">
      <SlotTape x={75} y={168} cells={[
        {text:'原乡亲属',w:238,hue:'yellow'},
      ]}/>
      <Arrow points={[[194,214],[194,251]]}/>
      <SlotTape x={75} y={255} cells={[
        {text:'在港市住下',w:238,hue:'blue'},
      ]}/>
      <text x={194} y={364} textAnchor="middle" fontSize={14}>迁居不一定切断旧联系</text>
    </ArtifactWindow>
    <DiagramZone x={388} y={111} w={360} h={297} title="同时参与的三种关系" hue="paper">
      <StepBadge x={419} y={180} num={1}/>
      <SlotTape x={447} y={160} cells={[
        {text:'亲属：通婚与互助',w:276,hue:'yellow'},
      ]}/>
      <StepBadge x={419} y={267} num={2}/>
      <SlotTape x={447} y={247} cells={[
        {text:'信仰：仪式与共同体',w:276,hue:'peach'},
      ]}/>
      <StepBadge x={419} y={354} num={3}/>
      <SlotTape x={447} y={334} cells={[
        {text:'城市：工作与邻里',w:276,hue:'blue'},
      ]}/>
    </DiagramZone>
    <Arrow points={[[340,275],[384,275]]}/>
    <text x={400} y={471} textAnchor="middle" fontSize={13}>身份会叠加、协商和变化，不必非选一个标签</text>
  </>;
}

function Similarity() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>外形相似，传播关系还没有成立</text>
    <ArtifactWindow x={52} y={113} w={327} h={215} title="建筑甲 · 观察承重与材料" hue="yellow">
      <SlotTape x={169} y={164} cellH={36} cells={[{text:'顶层',w:94,hue:'yellow'}]}/>
      <SlotTape x={123} y={202} cellH={36} cells={[{text:'承重层',w:186,hue:'yellow'}]}/>
      <SlotTape x={77} y={240} cellH={36} cells={[{text:'更宽的基座',w:278,hue:'yellow'}]}/>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={113} w={327} h={215} title="建筑乙 · 观察功能与技艺" hue="sage">
      <SlotTape x={538} y={164} cellH={36} cells={[{text:'顶层',w:94,hue:'sage'}]}/>
      <SlotTape x={492} y={202} cellH={36} cells={[{text:'承重层',w:186,hue:'sage'}]}/>
      <SlotTape x={446} y={240} cellH={36} cells={[{text:'更宽的基座',w:278,hue:'sage'}]}/>
    </ArtifactWindow>
    <VerdictBadge x={67} y={366} ok={false} text="形状像，所以一定有共同祖先"/>
    <SlotTape x={76} y={419} cellH={34} cells={[
      {text:'年代先后',w:216,hue:'yellow'},
      {text:'可达路线',w:216,hue:'blue'},
      {text:'沿途证据',w:216,hue:'sage'},
    ]}/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>工程上的相近问题，也可能让不同地方独立作出相近选择</text>
  </>;
}

function Bead() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一颗远来的珠子，未必由同一个人带到底</text>
    <StepBadge x={136} y={111} num={1}/>
    <StepBadge x={400} y={111} num={2}/>
    <StepBadge x={664} y={111} num={3}/>
    <ArtifactWindow x={52} y={145} w={168} h={181} title="制作地点" hue="blue">
      <text x={136} y={219} textAnchor="middle" fontSize={17}>原料与工艺</text>
      <text x={136} y={281} textAnchor="middle" fontSize={13}>寻找生产遗存</text>
    </ArtifactWindow>
    <ArtifactWindow x={316} y={145} w={168} h={181} title="中转市场" hue="yellow">
      <text x={400} y={219} textAnchor="middle" fontSize={17}>商人多次转手</text>
      <text x={400} y={281} textAnchor="middle" fontSize={13}>接上相邻的交易</text>
    </ArtifactWindow>
    <ArtifactWindow x={580} y={145} w={168} h={181} title="使用与出土" hue="sage">
      <text x={664} y={219} textAnchor="middle" fontSize={17}>佩戴、赠送、埋藏</text>
      <text x={664} y={281} textAnchor="middle" fontSize={13}>最后留下来的地点</text>
    </ArtifactWindow>
    <Arrow points={[[224,235],[312,235]]}/>
    <Arrow points={[[488,235],[576,235]]}/>
    <DiagramZone x={52} y={380} w={696} h={68} title="三处地点的证据不能互相顶替" hue="paper">
      <text x={400} y={423} textAnchor="middle" fontSize={15}>产地线索 + 沿途发现 + 出土环境，才把多段行程接起来</text>
    </DiagramZone>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>物能走很远，不等于某个商人曾经走过全程</text>
  </>;
}

function Counterfactual() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>两地都临海，为什么只一处成了大港？</text>
    <ArtifactWindow x={52} y={111} w={696} h={97} title="共同条件" hue="blue">
      <SlotTape x={76} y={157} cellH={33} cells={[
        {text:'都临海',w:324,hue:'blue'},
        {text:'但发展规模不同',w:324,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <StepBadge x={85} y={260} num={1}/>
    <Card x={114} y={236} w={634} h={51} title="港口外面：有没有腹地生产与买家？" sub="市场需求能不能接上航路" hue="sage"/>
    <StepBadge x={85} y={342} num={2}/>
    <Card x={114} y={318} w={634} h={51} title="港口里面：靠岸、仓储和交易安全吗？" sub="治安、港务与规则是否支持持续往来" hue="yellow"/>
    <StepBadge x={85} y={424} num={3}/>
    <Card x={114} y={400} w={634} h={51} title="关系改变后：繁荣是否仍然延续？" sub="战争、制度与航路变化，能帮助检验解释" hue="peach"/>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>好的因果解释，要能说明相近条件下为什么出现不同结果</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-2': [
    {label:'从粮食身份与传播三问进入文明比较',render:(_p,s)=><Guide select={s}/>},
  ],
  'hi-compare': [
    {label:'尼罗河泛滥耕作与南两河灌溉的对照',render:()=> <Water/>},
    {label:'渠道维护的劳动支出与收成收益分别追问',render:()=> <Maintenance/>},
    {label:'环境耕作与社会组织之间的中间机制',render:()=> <Explanations/>},
  ],
  'hi-labels': [
    {label:'作坊主雇工被奴役者的不同生活选择',render:()=> <Street/>},
    {label:'罗马帝国埃及与不列颠的位置及地方差异',render:()=> <Provinces/>},
    {label:'迁居者亲属信仰城市多重归属',render:()=> <Belonging/>},
  ],
  'hi-causes': [
    {label:'阶梯承重结构相似与传播证据的区别',render:()=> <Similarity/>},
    {label:'珠子的制作中转使用三个不同地点',render:()=> <Bead/>},
    {label:'相同临海条件与不同港口发展的因果检验',render:()=> <Counterfactual/>},
  ],
};

// Preserve the authored historical claims while making the navigation forecasts explicit.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-2",
    "scene": "hi-guide-2",
    "title": "导读 · 从一个问题出发",
    "isOverview": true,
    "steps": [
      {
        "title": "比较要落到具体生活条件",
        "lead": "先从共同生活问题比较，再拆开笼统的文明标签。",
        "points": [
          {
            "label": "生活",
            "text": "河流旁边的两座城，可能靠不同办法吃饱。"
          },
          {
            "label": "联系",
            "text": "一条街上，作坊主、雇工与奴隶的选择很不一样。"
          },
          {
            "label": "变化",
            "text": "两地都有阶梯建筑，不能据此外推有共同祖先。"
          }
        ],
        "takeaway": "比较两个社会时，固定同一问题、同一时间尺度，并说明比较的是哪些人。",
        "anchor": "先比较粮食"
      }
    ]
  },
  {
    "id": "hi-compare",
    "scene": "hi-compare",
    "title": "从生活问题比较",
    "steps": [
      {
        "title": "先问粮食从哪来",
        "lead": "河流旁边的两座城，可能靠不同办法吃饱。",
        "points": [
          {
            "label": "尼罗河",
            "text": "农业与季节性泛滥密切联系。"
          },
          {
            "label": "两河",
            "text": "南部低地的灌溉需要引水与维护。"
          }
        ],
        "takeaway": "比较先固定一个问题，再找各地不同的回答。",
        "anchor": "拆开维护账目"
      },
      {
        "title": "把代价放在桌上",
        "lead": "水渠带来收成，也带来清淤、分水和冲突。",
        "points": [
          {
            "label": "劳动",
            "text": "农户、地方组织与统治机构可能共同参与。"
          },
          {
            "label": "分配",
            "text": "获得更多水的人，不一定承担更多维护。"
          }
        ],
        "takeaway": "评价制度同时看收益落到谁身上、成本由谁承担。",
        "anchor": "补上组织差异"
      },
      {
        "title": "找出不同条件",
        "lead": "相似的工程不一定来自相同的权力结构。",
        "points": [
          {
            "label": "条件",
            "text": "洪水节奏、土壤和作物改变组织需要。"
          },
          {
            "label": "选择",
            "text": "亲族、寺庙、官员都可能参与资源管理。"
          }
        ],
        "takeaway": "相似结果要检验多种解释，不能倒推出唯一原因。",
        "anchor": "走进同城生活"
      }
    ]
  },
  {
    "id": "hi-labels",
    "scene": "hi-labels",
    "title": "拆开文明大标签",
    "steps": [
      {
        "title": "同城也有不同命运",
        "lead": "一条街上，作坊主、雇工与奴隶的选择很不一样。",
        "points": [
          {
            "label": "身份",
            "text": "法律地位会决定谁能拥有财产。"
          },
          {
            "label": "家户",
            "text": "年龄、性别和亲属关系影响劳动分工。"
          }
        ],
        "takeaway": "描述一种社会时，至少区分身份、城乡与性别。",
        "anchor": "帝国内看地方"
      },
      {
        "title": "把大标签拆小",
        "lead": "罗马帝国内的埃及与不列颠，并不共享同一种日常。",
        "points": [
          {
            "label": "共同",
            "text": "帝国行政与军队形成跨区域联系。"
          },
          {
            "label": "地方",
            "text": "语言、生产与宗教保留很大差异。"
          }
        ],
        "takeaway": "用地点、年代和群体限定结论，少用整个文明的性格。",
        "anchor": "身份可以叠加"
      },
      {
        "title": "身份也会移动",
        "lead": "迁居、通婚和改宗，让边界在人们身上变化。",
        "points": [
          {
            "label": "港口",
            "text": "不同语言的居民在交易中长期相处。"
          },
          {
            "label": "归属",
            "text": "家乡、城市与信仰可同时构成身份。"
          }
        ],
        "takeaway": "把身份看作具体关系，才能看见跨界者的行动。",
        "anchor": "相似能证明啥"
      }
    ]
  },
  {
    "id": "hi-causes",
    "scene": "hi-causes",
    "title": "相似与传播证据",
    "steps": [
      {
        "title": "相像先别认亲",
        "lead": "两地都有阶梯建筑，不能据此外推有共同祖先。",
        "points": [
          {
            "label": "工程",
            "text": "材料与承重问题可能带来相似外形。"
          },
          {
            "label": "联系",
            "text": "年代、路线与中间证据决定传播解释的强弱。"
          }
        ],
        "takeaway": "从相似形状推传播，必须补上年代和中间环节。",
        "anchor": "寻找沿途转手"
      },
      {
        "title": "东西常常接力走",
        "lead": "远方玻璃珠出现在港口，背后可能是多次转手。",
        "points": [
          {
            "label": "货物",
            "text": "器物的生产地与最后使用地可以相隔很远。"
          },
          {
            "label": "人物",
            "text": "商人、工匠与旅行者承担不同的传播环节。"
          }
        ],
        "takeaway": "不要把一件远来货物写成一次直达航行。",
        "anchor": "检验其他解释"
      },
      {
        "title": "因果要经得起换问法",
        "lead": "繁荣与港口同时出现，还要追问制度和腹地。",
        "points": [
          {
            "label": "反问",
            "text": "同样临海的地方，为什么规模差异很大？"
          },
          {
            "label": "比较",
            "text": "市场、治安与政治支持会改变航运机会。"
          }
        ],
        "takeaway": "解释兴衰时，同时检查环境、组织与人的选择。",
        "anchor": "出发寻找落脚"
      }
    ]
  }
];
