import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>城里没有种粮的人，为什么仍然有饭吃？</text>
    <text x={52} y={80} fontSize={14}>粮食、账目与命令，把许多互不相识的人接成一座城</text>
    <ArtifactWindow x={52} y={112} w={696} h={113} title="从可以看见的遗存，追到需要持续协作的事务" hue="yellow">
      <SlotTape x={76} y={165} cells={[
        {text:'城外田地与水路',w:216,hue:'sage'},
        {text:'泥板与封印',w:216,hue:'peach'},
        {text:'街道和排水沟',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={57} title="粮食怎样把乡村与工坊接到一起？" sub="乌鲁克的农业腹地，对照印度河城市的公共设施" hue="sage" active onClick={()=>select?.('hi-city')}/>
    <Card x={52} y={348} w={335} h={94} title="为什么把一笔物资写进湿泥？" sub="从大麦分配，到语言、契约与书吏" hue="peach" onClick={()=>select?.('hi-writing')}/>
    <Card x={414} y={348} w={334} h={94} title="城墙以内的命令，谁替它送到乡间？" sub="仓储、印章和地方人怎样组织日常" hue="yellow" onClick={()=>select?.('hi-state')}/>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>建筑留下组织的线索；谁掌权，还要把不同材料合起来看</text>
  </>;
}

function Uruk() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>乌鲁克的城内生活，伸到了城外的田里</text>
    <text x={52} y={80} fontSize={14}>前 4 千纪末，两河南部的城市与灌溉农业彼此依赖</text>
    <DiagramZone x={52} y={119} w={284} h={277} title="农业腹地" hue="sage">
      <SlotTape x={76} y={159} cellH={45} cells={[
        {text:'耕地',w:78,hue:'sage'},{text:'耕地',w:78,hue:'sage'},{text:'耕地',w:78,hue:'sage'},
      ]}/>
      <path d="M 84 238 C 143 215 159 267 219 247 S 287 231 306 271" fill="none" stroke="#8eb8db" strokeWidth={13}/>
      <text x={194} y={304} textAnchor="middle" fontSize={15}>开渠后还要反复清淤</text>
      <text x={194} y={357} textAnchor="middle" fontSize={14}>农户、土地与农时</text>
    </DiagramZone>
    <DiagramZone x={464} y={119} w={284} h={277} title="城市中的专业分工" hue="yellow">
      <ArtifactWindow x={488} y={159} w={236} h={113} title="需要持续供粮的人" hue="paper">
        <SlotTape x={505} y={213} cellH={35} cells={[
          {text:'工匠',w:101,hue:'peach'},{text:'管理者',w:101,hue:'yellow'},
        ]}/>
      </ArtifactWindow>
      <text x={606} y={320} textAnchor="middle" fontSize={15}>庙宇、工坊与住宅</text>
      <text x={606} y={357} textAnchor="middle" fontSize={14}>并非每个人都直接生产食物</text>
    </DiagramZone>
    <Arrow points={[[340,202],[460,202]]} label="粮食入城"/>
    <Arrow points={[[460,341],[340,341]]} label="产品往来"/>
    <text x={400} y={441} textAnchor="middle" fontSize={15}>水路、储藏与劳动分工，让城与乡不能分开计算</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>只量城墙内的面积，看不见维持城市的土地与维护劳动</text>
  </>;
}

function Drain() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>摩亨佐达罗：一户的废水，怎样走进街沟？</text>
    <ArtifactWindow x={52} y={110} w={696} h={307} title="砖房与街道之间的排水切面" hue="paper">
      <DiagramZone x={76} y={155} w={244} h={173} title="屋内洗浴处" hue="yellow">
        <SlotTape x={94} y={198} cellH={32} cells={[
          {text:'砖铺地面',w:103,hue:'yellow'},{text:'引水出口',w:103,hue:'blue'},
        ]}/>
        <text x={198} y={289} textAnchor="middle" fontSize={14}>墙内管道或出口接向屋外</text>
      </DiagramZone>
      <DiagramZone x={409} y={155} w={315} h={173} title="街道下方" hue="blue">
        <SlotTape x={429} y={198} cellH={32} cells={[
          {text:'可揭开的覆盖物',w:274,hue:'yellow'},
        ]}/>
        <SlotTape x={429} y={256} cellH={39} cells={[
          {text:'砖壁',w:62,hue:'peach'},{text:'排水沟',w:150,hue:'blue'},{text:'砖壁',w:62,hue:'peach'},
        ]}/>
      </DiagramZone>
      <Arrow points={[[324,261],[405,261]]} label="废水流出"/>
      <text x={400} y={383} textAnchor="middle" fontSize={15}>沉积物留在沉淀池或沟内，必须有人定期清理</text>
    </ArtifactWindow>
    <text x={400} y={449} textAnchor="middle" fontSize={15}>烧砖、坡度、沟道和维护，组成的不是一项孤立发明</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>设施证明协作发生过；不能凭一条沟，就替城市指定某一种王权</text>
  </>;
}

function UrbanComparison() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同叫“城市”，不必照着一个中心长大</text>
    <SlotTape x={151} y={109} cellH={33} cells={[
      {text:'前 3500—3000',w:145},{text:'前 3000—2500',w:145},
      {text:'前 2500—2000',w:145},{text:'前 2000—1500',w:145},
    ]}/>
    <DiagramZone x={52} y={180} w={696} h={236} title="先放在共同年代上，再辨认社会组织" hue="paper">
      <text x={75} y={227} fontSize={14}>乌鲁克</text>
      <SlotTape x={180} y={203} cellH={39} cells={[
        {text:'城市形成',w:116,hue:'yellow'},
      ]}/>
      <text x={475} y={227} fontSize={13}>约前 3400—3000 年</text>
      <text x={75} y={298} fontSize={14}>印度河</text>
      <SlotTape x={412} y={274} cellH={39} cells={[
        {text:'前 2600—1900',w:203,hue:'blue'},
      ]}/>
      <SlotTape x={76} y={352} cellH={38} cells={[
        {text:'神庙、行政与住宅',w:324,hue:'yellow'},
        {text:'住宅、供水与公共设施',w:324,hue:'blue'},
      ]}/>
    </DiagramZone>
    <text x={400} y={449} textAnchor="middle" fontSize={14}>要比较的是可见的设施、分工和居住关系，而不是谁“更像城市”</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>不同时地的城市形成，不能排成只有一个终点的等级表</text>
  </>;
}

function BarleyTablet() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>大麦分完了，过些天还得说得清</text>
    <ArtifactWindow x={52} y={112} w={427} h={301} title="早期行政泥板 · 大麦分配与印章痕迹" hue="peach">
      <text x={265} y={172} textAnchor="middle" fontSize={13}>约前 3100—2900 年，两河的物资记录</text>
      <SlotTape x={76} y={207} cellH={45} cells={[
        {text:'品类',w:122,hue:'yellow'},{text:'数量记号',w:122,hue:'peach'},{text:'分配信息',w:122,hue:'sage'},
      ]}/>
      <DiagramZone x={76} y={290} w={367} h={85} title="泥面也能压上滚印" hue="yellow">
        <path d="M 104 331 H 413" stroke="#b49a69" strokeWidth={14} strokeDasharray="9 5"/>
        <text x={260} y={361} textAnchor="middle" fontSize={13}>同一载体保留物资信息与经手凭据</text>
      </DiagramZone>
    </ArtifactWindow>
    <ArtifactWindow x={527} y={112} w={221} h={301} title="从口头记忆到留痕" hue="sage">
      <StepBadge x={557} y={183} num={1}/>
      <text x={586} y={188} fontSize={15}>接收与分发</text>
      <StepBadge x={557} y={271} num={2}/>
      <text x={586} y={276} fontSize={15}>湿泥上记载</text>
      <StepBadge x={557} y={359} num={3}/>
      <text x={586} y={364} fontSize={15}>以后再核对</text>
    </ArtifactWindow>
    <Arrow points={[[483,268],[523,268]]}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>物资跨过时间以后，账目让不在场的人也能追问“交给了谁”</text>
  </>;
}

function MoreThanNumbers() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>泥板上的事情，逐渐不只剩下数量</text>
    <ArtifactWindow x={52} y={111} w={696} h={307} title="沿着两河书写传统看用途扩展" hue="paper">
      <StepBadge x={84} y={182} num={1}/>
      <SlotTape x={114} y={161} cells={[
        {text:'早期物资记录',w:186,hue:'yellow'},{text:'大麦、接收、分配',w:414,hue:'peach'},
      ]}/>
      <StepBadge x={84} y={276} num={2}/>
      <SlotTape x={114} y={255} cells={[
        {text:'名称与声音',w:186,hue:'blue'},{text:'书写逐渐能够承载语言',w:414},
      ]}/>
      <StepBadge x={84} y={370} num={3}/>
      <SlotTape x={114} y={349} cells={[
        {text:'契约、书信与文学',w:186,hue:'sage'},{text:'人物、约定与叙事可以跨时间保存',w:414},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={449} textAnchor="middle" fontSize={15}>“能记数量”与“能记录语言”，是需要分别判断的能力</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>埃及、东亚和中美洲的书写传统，各有自己的形成与使用过程</text>
  </>;
}

function Scribes() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>字能留下来，背后先得有会写、会读的人</text>
    <ArtifactWindow x={52} y={112} w={327} h={291} title="练习与复制" hue="peach">
      <DiagramZone x={76} y={163} w={278} h={68} title="学习材料" hue="yellow">
        <text x={215} y={205} textAnchor="middle" fontSize={15}>字词、格式与范文</text>
      </DiagramZone>
      <Arrow points={[[215,235],[215,276]]}/>
      <SlotTape x={76} y={280} cells={[
        {text:'抄写',w:139,hue:'peach'},{text:'校对',w:139,hue:'sage'},
      ]}/>
      <text x={215} y={369} textAnchor="middle" fontSize={14}>技艺要靠训练反复传下去</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={112} w={327} h={291} title="文书保管与使用" hue="blue">
      <SlotTape x={445} y={170} cells={[
        {text:'账目',w:92,hue:'yellow'},{text:'契约',w:92,hue:'peach'},{text:'信件',w:92,hue:'blue'},
      ]}/>
      <text x={584} y={270} textAnchor="middle" fontSize={15}>管理者、书吏与请求代书的人</text>
      <text x={584} y={318} textAnchor="middle" fontSize={14}>保存地点影响什么能够流传</text>
      <text x={584} y={369} textAnchor="middle" fontSize={14}>会读写，也能参与管理和申诉</text>
    </ArtifactWindow>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>书写普及的范围，要看训练机会与使用场所</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>文字出现以后，不是每个人都立刻获得相同的表达和办事能力</text>
  </>;
}

function Distribution() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>收成成为公共资源，得先经过许多双手</text>
    <SlotTape x={76} y={113} cellH={42} cells={[
      {text:'家户的粮食',w:216,hue:'sage'},
      {text:'集中保管',w:216,hue:'yellow'},
      {text:'供给专门人员',w:216,hue:'peach'},
    ]}/>
    <ArtifactWindow x={52} y={205} w={696} h={214} title="仓门内外的实际事务" hue="yellow">
      <SlotTape x={76} y={260} cells={[
        {text:'衡量与登记',w:216,hue:'peach'},
        {text:'运输与保管',w:216,hue:'blue'},
        {text:'分发与核对',w:216,hue:'sage'},
      ]}/>
      <Arrow points={[[184,306],[184,348]]}/>
      <Arrow points={[[400,306],[400,348]]}/>
      <Arrow points={[[616,306],[616,348]]}/>
      <text x={184} y={378} textAnchor="middle" fontSize={14}>谁交了多少</text>
      <text x={400} y={378} textAnchor="middle" fontSize={14}>途中和仓内怎样损耗</text>
      <text x={616} y={378} textAnchor="middle" fontSize={14}>谁得到口粮或物资</text>
    </ArtifactWindow>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>军人、工匠与行政人员能够脱离直接耕作，也把负担带回家户</text>
  </>;
}

function Sealing() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>印章不替人送命令，却让人追查“谁经手”</text>
    <ArtifactWindow x={52} y={111} w={327} h={288} title="圆筒印章与泥面" hue="yellow">
      <ellipse cx={147} cy={198} rx={27} ry={13} fill="#d5c7ea" stroke="#231f1d" strokeWidth={2}/>
      <path d="M120 198 V257 C120 274 174 274 174 257 V198" fill="#d5c7ea" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={147} cy={198} rx={8} ry={4} fill="#fffdf9" stroke="#231f1d"/>
      <Arrow points={[[187,234],[240,234]]}/>
      <DiagramZone x={249} y={169} w={105} h={130} title="滚印" hue="peach">
        <path d="M269 204 H333 M269 235 H333 M269 267 H333" stroke="#a77c5f" strokeWidth={5} strokeDasharray="5 6"/>
      </DiagramZone>
      <text x={215} y={359} textAnchor="middle" fontSize={14}>重复的印记关联持印者与事务</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={288} title="封泥、绳结与开启痕迹" hue="peach">
      <SlotTape x={445} y={169} cells={[
        {text:'容器或文书',w:278,hue:'yellow'},
      ]}/>
      <path d="M470 245 H698 M543 219 V293 M622 219 V293" fill="none" stroke="#8d795a" strokeWidth={3}/>
      <ellipse cx={584} cy={245} rx={51} ry={20} fill="#f5c7ba" stroke="#231f1d" strokeWidth={2}/>
      <text x={584} y={250} textAnchor="middle" fontSize={13}>带印记的封泥</text>
      <text x={584} y={333} textAnchor="middle" fontSize={14}>打开或改动后，痕迹会留下来</text>
      <text x={584} y={367} textAnchor="middle" fontSize={13}>使者与地方人仍决定能否落实</text>
    </ArtifactWindow>
    <text x={400} y={445} textAnchor="middle" fontSize={15}>身份凭据减少辨认困难，不能消除地方的协商与抵抗</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>从“有官印”走到“命令有效”，还要找实际执行与反馈</text>
  </>;
}

function Edges() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>城墙划得出内外，划不断需要与回应</text>
    <DiagramZone x={52} y={118} w={284} h={285} title="城内的组织" hue="yellow">
      <ArtifactWindow x={76} y={164} w={236} h={128} title="供给与征集" hue="paper">
        <SlotTape x={94} y={216} cells={[
          {text:'仓储',w:99,hue:'yellow'},{text:'人员',w:99,hue:'peach'},
        ]}/>
      </ArtifactWindow>
      <text x={194} y={354} textAnchor="middle" fontSize={15}>需要城外的物资与通道</text>
    </DiagramZone>
    <DiagramZone x={464} y={118} w={284} h={285} title="城外的居民与生计" hue="sage">
      <SlotTape x={488} y={166} cells={[
        {text:'田野与牧地',w:236,hue:'sage'},
      ]}/>
      <SlotTape x={488} y={244} cells={[
        {text:'迁移、交换与地方关系',w:236,hue:'blue'},
      ]}/>
      <text x={606} y={354} textAnchor="middle" fontSize={15}>有自己的选择与组织</text>
    </DiagramZone>
    <Arrow points={[[340,204],[460,204]]} label="征收要求"/>
    <Arrow points={[[460,327],[340,327]]} label="合作或抗拒"/>
    <text x={400} y={445} textAnchor="middle" fontSize={15}>逃亡、谈判与反抗，也会改变统治能做到哪里</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>国家的边缘不是空白；城外的人也在塑造城内的制度</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-5':[{label:'城市供粮书写与国家执行的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-city':[
    {label:'乌鲁克农业腹地水路与城市专业分工',render:()=> <Uruk/>},
    {label:'摩亨佐达罗屋内排水到街沟的物理切面',render:()=> <Drain/>},
    {label:'乌鲁克与印度河城市在共同年代尺上的设施对照',render:()=> <UrbanComparison/>},
  ],
  'hi-writing':[
    {label:'大麦行政泥板的记录栏与印章痕迹',render:()=> <BarleyTablet/>},
    {label:'两河书写从记物到承载语言的用途扩展',render:()=> <MoreThanNumbers/>},
    {label:'书吏训练复制与文书使用的社会条件',render:()=> <Scribes/>},
  ],
  'hi-state':[
    {label:'家户资源集中之后衡量运输保管分发的实际事务',render:()=> <Distribution/>},
    {label:'圆筒滚印与封泥绳结开启痕迹的器物切片',render:()=> <Sealing/>},
    {label:'城内征集需要与城外合作抗拒的双向关系',render:()=> <Edges/>},
  ],
};

// Historical claims remain with their chapter-specific drawings and navigation.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-5",
    "scene": "hi-guide-5",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "城市依靠分工，统治依靠组织",
        "lead": "陌生人的协作，让城市、账目与统治互相生长。",
        "points": [
          {
            "label": "生活",
            "text": "乌鲁克的繁荣依赖周围农业与运输。"
          },
          {
            "label": "联系",
            "text": "早期两河泥板常记录物资和劳动力。"
          },
          {
            "label": "变化",
            "text": "仓库、官员与分发活动把许多家户连起来。"
          }
        ],
        "takeaway": "从城市遗址推断组织方式，要把住宅、生产、公共设施与文书放在一起核对。",
        "anchor": "粮食怎样进城"
      }
    ]
  },
  {
    "id": "hi-city",
    "scene": "hi-city",
    "title": "城市与农业腹地",
    "steps": [
      {
        "title": "城外的田也在城的生活里",
        "lead": "乌鲁克的繁荣依赖周围农业与运输。",
        "points": [
          {
            "label": "往来",
            "text": "粮食进城，手工业品和服务联系乡村。"
          },
          {
            "label": "劳动",
            "text": "专业工匠需要有人提供食物。"
          }
        ],
        "takeaway": "谈城市规模，要同时寻找腹地和运输方式。",
        "anchor": "街沟怎样接水"
      },
      {
        "title": "另一种城市秩序",
        "lead": "摩亨佐达罗的街道、砖房与排水留下不同线索。",
        "points": [
          {
            "label": "建筑",
            "text": "标准砖与排水设施显示组织与维护。"
          },
          {
            "label": "难题",
            "text": "显眼建筑不能直接告诉我们统治者是谁。"
          }
        ],
        "takeaway": "城市规划能提示协作，权力结构还要另找证据。",
        "anchor": "并看两处城市"
      },
      {
        "title": "不同城市有不同中心",
        "lead": "宫殿、庙宇、市场和街区，会以不同方式组合。",
        "points": [
          {
            "label": "差异",
            "text": "早期城市并非都以同一种王权为核心。"
          },
          {
            "label": "观察",
            "text": "居住分布和垃圾处理也反映组织能力。"
          }
        ],
        "takeaway": "用生产、居住和公共设施辨认城市，别只数宫殿。",
        "anchor": "泥板留下分配"
      }
    ]
  },
  {
    "id": "hi-writing",
    "scene": "hi-writing",
    "title": "泥板、文字与书吏",
    "steps": [
      {
        "title": "今天收进多少大麦",
        "lead": "早期两河泥板常记录物资和劳动力。",
        "points": [
          {
            "label": "载体",
            "text": "湿泥板便于压印，干燥后保存信息。"
          },
          {
            "label": "需求",
            "text": "分发和接收要能跨时间核对。"
          }
        ],
        "takeaway": "先看最早文本用来办什么事，再讨论抽象文明意义。",
        "anchor": "从数量到语言"
      },
      {
        "title": "符号可以写得更远",
        "lead": "文字逐渐能表达名称、声音与更复杂的事情。",
        "points": [
          {
            "label": "用途",
            "text": "契约、书信、祷词和文学扩展书写领域。"
          },
          {
            "label": "比较",
            "text": "埃及、东亚与中美洲有各自的书写传统。"
          }
        ],
        "takeaway": "记数、记物与记录语言要分层辨认。",
        "anchor": "书吏怎样练习"
      },
      {
        "title": "识字成为专门技能",
        "lead": "书写越重要，训练和保存文书的地方越关键。",
        "points": [
          {
            "label": "学习",
            "text": "抄写练习留下文字教育的痕迹。"
          },
          {
            "label": "权力",
            "text": "能读账册的人可参与管理，也能替人申诉。"
          }
        ],
        "takeaway": "文字的社会影响取决于谁能使用、由谁保存。",
        "anchor": "仓门内外交接"
      }
    ]
  },
  {
    "id": "hi-state",
    "scene": "hi-state",
    "title": "国家与日常事务",
    "steps": [
      {
        "title": "先把粮食集中起来",
        "lead": "仓库、官员与分发活动把许多家户连起来。",
        "points": [
          {
            "label": "资源",
            "text": "物资能供养军人、工匠与行政人员。"
          },
          {
            "label": "负担",
            "text": "征集需要衡量、运输和保管。"
          }
        ],
        "takeaway": "国家能力要在征集与分配的具体环节里寻找。",
        "anchor": "滚印怎样留痕"
      },
      {
        "title": "一纸命令需要人执行",
        "lead": "官印、使者与地方首领，让远处的人确认来意。",
        "points": [
          {
            "label": "凭据",
            "text": "封泥和印章可识别文书与容器的开启。"
          },
          {
            "label": "协商",
            "text": "地方精英并非总按中央意图行动。"
          }
        ],
        "takeaway": "判断统治强弱，要看命令如何到达并被落实。",
        "anchor": "城外人有回应"
      },
      {
        "title": "城墙不能隔绝一切",
        "lead": "国家需要城外的人、资源与通道，也会遭遇抵抗。",
        "points": [
          {
            "label": "边缘",
            "text": "游动人口与山地居民有自己的生计。"
          },
          {
            "label": "反馈",
            "text": "逃亡、起义与谈判会改变征收办法。"
          }
        ],
        "takeaway": "研究国家既看统治者的制度，也看被统治者的应对。",
        "anchor": "追踪蓝石来路"
      }
    ]
  }
];
