import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一条山脉，能直接决定一群人的命运吗？</text>
    <text x={52} y={80} fontSize={14}>环境给出约束，人还需要找路、补给、协作与选择</text>
    <ArtifactWindow x={52} y={114} w={696} h={113} title="看见迁徙箭头之前，先把途中发生的事放回来" hue="blue">
      <SlotTape x={76} y={166} cells={[
        {text:'哪里能停留',w:216,hue:'sage'},
        {text:'带着什么出发',w:216,hue:'yellow'},
        {text:'到达后怎样生活',w:216,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={57} title="一只远来的罐子，能证明整群人迁来了？" sub="器物、人群与语言，分别寻找移动的证据" hue="yellow" active onClick={()=>select?.('hi-migration')}/>
    <Card x={52} y={348} w={335} h={92} title="看不见陆地，远航靠什么继续？" sub="把导航知识、船上生态与岸上关系放一起" hue="blue" onClick={()=>select?.('hi-ocean')}/>
    <Card x={414} y={348} w={334} h={92} title="同样缺雨，为什么后果不同？" sub="从河水与盐分，走到储粮和分配" hue="sage" onClick={()=>select?.('hi-environment')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>从环境走到历史结果，中间必须站着具体的人</text>
  </>;
}

function Stops() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>能走过去，还得能在途中活下来</text>
    <DiagramZone x={52} y={115} w={696} h={270} title="一段迁移行程的落脚条件" hue="paper">
      <StepBadge x={158} y={163} num={1}/>
      <StepBadge x={400} y={163} num={2}/>
      <StepBadge x={642} y={163} num={3}/>
      <ArtifactWindow x={76} y={197} w={164} h={142} title="河谷" hue="blue">
        <text x={158} y={259} textAnchor="middle" fontSize={16}>取水与食物</text>
        <text x={158} y={305} textAnchor="middle" fontSize={13}>不是只找最短线</text>
      </ArtifactWindow>
      <ArtifactWindow x={318} y={197} w={164} h={142} title="可停留处" hue="sage">
        <text x={400} y={259} textAnchor="middle" fontSize={16}>休息与补给</text>
        <text x={400} y={305} textAnchor="middle" fontSize={13}>旅程由多次停留组成</text>
      </ArtifactWindow>
      <ArtifactWindow x={560} y={197} w={164} h={142} title="下一处资源" hue="yellow">
        <text x={642} y={259} textAnchor="middle" fontSize={16}>判断继续的时机</text>
        <text x={642} y={305} textAnchor="middle" fontSize={13}>季节改变可行路线</text>
      </ArtifactWindow>
      <Arrow points={[[244,267],[314,267]]}/>
      <Arrow points={[[486,267],[556,267]]}/>
      <text x={400} y={366} textAnchor="middle" fontSize={13}>山口、水源与食物，让路线弯曲，也让某些地方长期有人停留</text>
    </DiagramZone>
    <VerdictBadge x={67} y={421} ok={false} text="用今天的海岸线，直接重画冰期的迁移道路"/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>复原早期行程，要同时重建当时的海面、植被和可用资源</text>
  </>;
}

function EvidenceTracks() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>罐子动了，不等于人群和语言一起动了</text>
    <ArtifactWindow x={52} y={113} w={696} h={303} title="三条线索，回答三个不同问题" hue="paper">
      <StepBadge x={85} y={189} num={1}/>
      <SlotTape x={115} y={168} cells={[
        {text:'陶器',w:100,hue:'yellow'},
        {text:'样式与制作方法相近',w:240},
        {text:'交换？模仿？迁居？',w:260,hue:'yellow'},
      ]}/>
      <StepBadge x={85} y={280} num={2}/>
      <SlotTape x={115} y={259} cells={[
        {text:'人体',w:100,hue:'peach'},
        {text:'遗传与同位素线索',w:240},
        {text:'亲缘与个人生活地点',w:260,hue:'peach'},
      ]}/>
      <StepBadge x={85} y={371} num={3}/>
      <SlotTape x={115} y={350} cells={[
        {text:'语言',w:100,hue:'blue'},
        {text:'接触与使用中的变化',w:240},
        {text:'谁在何种关系中学习',w:260,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={471} textAnchor="middle" fontSize={13}>一位外来者的线索，也不能直接代表整座聚落的人口来源</text>
  </>;
}

function AfterArrival() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>箭头到达终点，生活才刚开始重组</text>
    <ArtifactWindow x={52} y={112} w={292} h={131} title="移居者带来的经验" hue="yellow">
      <SlotTape x={76} y={168} cells={[
        {text:'语言',w:81,hue:'yellow'},
        {text:'技艺',w:81,hue:'yellow'},
        {text:'亲属',w:81,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={456} y={112} w={292} h={131} title="新地方已有的条件" hue="sage">
      <SlotTape x={480} y={168} cells={[
        {text:'居民',w:81,hue:'sage'},
        {text:'材料',w:81,hue:'sage'},
        {text:'气候',w:81,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[198,247],[198,285],[400,285],[400,318]]}/>
    <Arrow points={[[602,247],[602,285],[400,285]]}/>
    <ArtifactWindow x={144} y={322} w={512} h={119} title="持续发生的接触" hue="peach">
      <SlotTape x={168} y={375} cells={[
        {text:'通婚与收养',w:154,hue:'peach'},
        {text:'学习当地做法',w:154,hue:'blue'},
        {text:'调整旧技艺',w:154,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>人会改变新地方，也会在新关系里改变自己</text>
  </>;
}

function Navigation() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>太平洋远航，把几套线索叠在一起读</text>
    <ArtifactWindow x={52} y={110} w={696} h={301} title="领航者持续观察的海与天空" hue="blue">
      <DiagramZone x={77} y={157} w={646} h={66} title="天空" hue="yellow">
        <text x={400} y={199} textAnchor="middle" fontSize={16}>星辰升落的位置，帮助保持方向</text>
      </DiagramZone>
      <DiagramZone x={77} y={247} w={646} h={66} title="海面" hue="blue">
        <text x={400} y={289} textAnchor="middle" fontSize={16}>浪涌的方向与变化，提供不同线索</text>
      </DiagramZone>
      <SlotTape x={77} y={345} cellH={38} cells={[
        {text:'飞鸟活动',w:215,hue:'sage'},
        {text:'岛屿附近的征候',w:215,hue:'sage'},
        {text:'累积的航行经验',w:215,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={449} textAnchor="middle" fontSize={15}>这些线索由训练过的人综合判断，不是一枚自动指路的符号</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>船体、补给与领航知识缺一项，远洋迁徙就难以持续</text>
  </>;
}

function CargoLife() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>船带走的不只是乘客，还有一套生活</text>
    <ArtifactWindow x={52} y={110} w={696} h={139} title="远航船上的不同需要" hue="yellow">
      <SlotTape x={76} y={169} cells={[
        {text:'人和淡水',w:162,hue:'blue'},
        {text:'栽培植物',w:162,hue:'sage'},
        {text:'家养动物',w:162,hue:'peach'},
        {text:'工具与知识',w:162,hue:'yellow'},
      ]}/>
      <text x={400} y={229} textAnchor="middle" fontSize={13}>不同航程和岛屿携带的组合并不相同</text>
    </ArtifactWindow>
    <Arrow points={[[400,253],[400,291]]}/>
    <DiagramZone x={52} y={295} w={327} h={134} title="定居者开始安排生产" hue="sage">
      <text x={215} y={345} textAnchor="middle" fontSize={16}>栽培、繁育、造屋与制作工具</text>
      <text x={215} y={393} textAnchor="middle" fontSize={14}>把远方经验接到当地土地</text>
    </DiagramZone>
    <DiagramZone x={421} y={295} w={327} h={134} title="岛屿的生态也随之变化" hue="peach">
      <text x={584} y={345} textAnchor="middle" fontSize={16}>开垦与外来物种改变栖息地</text>
      <text x={584} y={393} textAnchor="middle" fontSize={14}>新家园并非没有此前的生命</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>迁移同时是社会关系和生态关系的重新组合</text>
  </>;
}

function IslandRelations() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>岛与岛的距离，不等于联系的强弱</text>
    <DiagramZone x={52} y={114} w={696} h={286} title="一段海岛往来如何维持" hue="blue">
      <ArtifactWindow x={76} y={167} w={205} h={162} title="一次往来带来什么" hue="yellow">
        <text x={178} y={228} textAnchor="middle" fontSize={16}>石料、物品与消息</text>
        <text x={178} y={275} textAnchor="middle" fontSize={14}>婚姻与仪式联系</text>
      </ArtifactWindow>
      <ArtifactWindow x={519} y={167} w={205} h={162} title="下一次能否继续" hue="sage">
        <text x={621} y={228} textAnchor="middle" fontSize={16}>风向、距离与季节</text>
        <text x={621} y={275} textAnchor="middle" fontSize={14}>政治关系与航行知识</text>
      </ArtifactWindow>
      <Arrow points={[[285,248],[515,248]]} label="持续协商"/>
      <text x={400} y={373} textAnchor="middle" fontSize={14}>有些岛群联系频繁，有些联系稀疏，不能按海水颜色判断隔绝</text>
    </DiagramZone>
    <SlotTape x={76} y={433} cellH={34} cells={[
      {text:'出土石料的产地',w:216,hue:'yellow'},
      {text:'物品流通的年代',w:216,hue:'blue'},
      {text:'往来能够持续的条件',w:216,hue:'sage'},
    ]}/>
  </>;
}

function RiverRisks() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一条河，带来淤土，也带来需要应对的风险</text>
    <ArtifactWindow x={52} y={111} w={696} h={104} title="河水的年际变化" hue="blue">
      <SlotTape x={76} y={160} cellH={35} cells={[
        {text:'水量偏少',w:216,hue:'yellow'},
        {text:'可利用的泛滥',w:216,hue:'sage'},
        {text:'洪水过强',w:216,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[184,219],[184,258]]}/>
    <Arrow points={[[400,219],[400,258]]}/>
    <Arrow points={[[616,219],[616,258]]}/>
    <DiagramZone x={52} y={262} w={696} h={174} title="居民可以调整的部分" hue="paper">
      <Card x={76} y={301} w={194} h={79} title="留出储备" sub="为欠收时保留食物" hue="yellow"/>
      <Card x={303} y={301} w={194} h={79} title="安排住处" sub="改变暴露于洪水的位置" hue="sage"/>
      <Card x={530} y={301} w={194} h={79} title="修堤与协作" sub="投入人力，也重新分配风险" hue="peach"/>
      <text x={400} y={415} textAnchor="middle" fontSize={13}>相同河流条件下，资源和组织不同，应对能力也不同</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>不能从“靠近河流”直接推断丰收，更不能直接推断社会稳定</text>
  </>;
}

function Salt() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>引水之后，为什么还得把水排出去？</text>
    <ArtifactWindow x={52} y={112} w={696} h={116} title="田地里的水和盐" hue="blue">
      <SlotTape x={76} y={167} cells={[
        {text:'水带入盐分',w:216,hue:'blue'},
        {text:'强蒸发带走水',w:216,hue:'yellow'},
        {text:'盐留在土壤里',w:216,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,232],[400,272]]}/>
    <DiagramZone x={52} y={276} w={327} h={161} title="排水弱、反复灌溉" hue="peach">
      <SlotTape x={76} y={320} cellH={39} cells={[
        {text:'积盐压力增加',w:278,hue:'peach'},
      ]}/>
      <text x={215} y={408} textAnchor="middle" fontSize={14}>作物耐盐性与土壤条件影响后果</text>
    </DiagramZone>
    <DiagramZone x={421} y={276} w={327} h={161} title="引水之外持续维护" hue="sage">
      <SlotTape x={445} y={320} cellH={39} cells={[
        {text:'排水、轮作与分水安排',w:278,hue:'sage'},
      ]}/>
      <text x={584} y={408} textAnchor="middle" fontSize={14}>需要新增劳力、土地和协作成本</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>工程扩大生产，也会制造必须长期维护的新问题</text>
  </>;
}

function Drought() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>旱年怎样成为危机，要看粮食能否到人手里</text>
    <ArtifactWindow x={52} y={111} w={696} h={104} title="冲击先发生在具体地区与作物上" hue="yellow">
      <SlotTape x={76} y={159} cellH={36} cells={[
        {text:'降雨减少',w:216,hue:'yellow'},
        {text:'部分收成下降',w:216,hue:'peach'},
        {text:'家庭需要补足缺口',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[400,219],[400,260]]}/>
    <ArtifactWindow x={52} y={264} w={327} h={167} title="有缓冲的关系" hue="sage">
      <SlotTape x={76} y={319} cells={[
        {text:'储粮',w:92,hue:'yellow'},
        {text:'交换',w:92,hue:'blue'},
        {text:'救济',w:92,hue:'sage'},
      ]}/>
      <text x={215} y={405} textAnchor="middle" fontSize={14}>把别处或此前的食物接过来</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={264} w={327} h={167} title="缺口被继续放大的关系" hue="peach">
      <SlotTape x={445} y={319} cells={[
        {text:'债务',w:92,hue:'peach'},
        {text:'征战',w:92,hue:'peach'},
        {text:'排斥',w:92,hue:'peach'},
      ]}/>
      <text x={584} y={405} textAnchor="middle" fontSize={14}>有食物，也可能有人拿不到</text>
    </ArtifactWindow>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>从气候到社会结果，要追到储备、交换和分配这些中间环节</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-3': [
    {label:'迁徙海洋与环境三类问题的可点击导读',render:(_p,s)=><Guide select={s}/>},
  ],
  'hi-migration': [
    {label:'河谷停留补给与季节构成的迁移行程',render:()=> <Stops/>},
    {label:'器物人体与语言三种不同移动证据',render:()=> <EvidenceTracks/>},
    {label:'迁居者经验与当地条件接触后的生活重组',render:()=> <AfterArrival/>},
  ],
  'hi-ocean': [
    {label:'太平洋领航者综合星辰浪涌与飞鸟线索',render:()=> <Navigation/>},
    {label:'远航携带食物工具作物与动物后的生态变化',render:()=> <CargoLife/>},
    {label:'群岛往来的物品亲属关系与航行条件',render:()=> <IslandRelations/>},
  ],
  'hi-environment': [
    {label:'河水不同水量与居民储粮迁居修堤的应对',render:()=> <RiverRisks/>},
    {label:'灌溉蒸发积盐与排水维护的因果切面',render:()=> <Salt/>},
    {label:'欠收经过储粮交换救济或债务征战形成不同后果',render:()=> <Drought/>},
  ],
};

// Preserve the authored historical claims while making the navigation forecasts explicit.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-3",
    "scene": "hi-guide-3",
    "title": "导读 · 从一个问题出发",
    "isOverview": true,
    "steps": [
      {
        "title": "地理给出约束，人作出选择",
        "lead": "河谷、草原与海洋给出条件，人们仍要作选择。",
        "points": [
          {
            "label": "生活",
            "text": "迁移常沿有水、食物和可停留的地带展开。"
          },
          {
            "label": "联系",
            "text": "太平洋岛屿相隔遥远，出海需要完整的生活准备。"
          },
          {
            "label": "变化",
            "text": "洪水既能补充土壤，也能冲毁房屋与田地。"
          }
        ],
        "takeaway": "从环境解释迁徙与兴衰，必须补出补给、储备和资源分配这些中间环节。",
        "anchor": "寻找途中落脚"
      }
    ]
  },
  {
    "id": "hi-migration",
    "scene": "hi-migration",
    "title": "迁徙的多种线索",
    "steps": [
      {
        "title": "道路先有落脚处",
        "lead": "迁移常沿有水、食物和可停留的地带展开。",
        "points": [
          {
            "label": "陆地",
            "text": "河谷与绿洲能把干旱地带串成走廊。"
          },
          {
            "label": "判断",
            "text": "今天的海岸线不能直接代替冰期海岸线。"
          }
        ],
        "takeaway": "复原迁徙路线，要使用当时的环境。",
        "anchor": "各查移动线索"
      },
      {
        "title": "一只罐子不等于一个族群",
        "lead": "陶器样式可以随着交换和模仿移动。",
        "points": [
          {
            "label": "证据",
            "text": "遗传、同位素、语言与器物各回答不同问题。"
          },
          {
            "label": "尺度",
            "text": "个人的出生地不能代表整个聚落的来源。"
          }
        ],
        "takeaway": "用多类证据交叉辨认人口移动。",
        "anchor": "到达以后再看"
      },
      {
        "title": "到达之后才是开始",
        "lead": "移居者与当地人共同生活，语言和技术会重组。",
        "points": [
          {
            "label": "家庭",
            "text": "婚姻与收养让群体边界逐渐变化。"
          },
          {
            "label": "适应",
            "text": "既有技艺需要面对新的气候和材料。"
          }
        ],
        "takeaway": "迁徙史要追踪到达后的互动，别停在箭头终点。",
        "anchor": "远航怎样找路"
      }
    ]
  },
  {
    "id": "hi-ocean",
    "scene": "hi-ocean",
    "title": "远航与岛屿生活",
    "steps": [
      {
        "title": "看见群岛之间的空白",
        "lead": "太平洋岛屿相隔遥远，出海需要完整的生活准备。",
        "points": [
          {
            "label": "船体",
            "text": "适于远航的舟船承载人、食物与工具。"
          },
          {
            "label": "知识",
            "text": "星辰、浪涌和鸟类为航行提供线索。"
          }
        ],
        "takeaway": "海洋迁徙同时需要船、导航知识和补给。",
        "anchor": "把生活装上船"
      },
      {
        "title": "迁徙带走一套生态",
        "lead": "人带着作物、家畜与习惯，把岛屿变成新家。",
        "points": [
          {
            "label": "行李",
            "text": "波利尼西亚航行者把栽培植物带向新岛。"
          },
          {
            "label": "代价",
            "text": "外来物种和开垦会改变岛屿生态。"
          }
        ],
        "takeaway": "研究定居要同时追踪人和伴随物种。",
        "anchor": "海岛怎样往来"
      },
      {
        "title": "隔海并非完全隔绝",
        "lead": "不同岛群的往来频率，受距离、风向和政治影响。",
        "points": [
          {
            "label": "联系",
            "text": "交换能传递石料、婚姻关系与仪式知识。"
          },
          {
            "label": "变化",
            "text": "并非每座岛都走向同一套社会结构。"
          }
        ],
        "takeaway": "海洋提供机会，具体关系决定机会怎样被使用。",
        "anchor": "看看河水两面"
      }
    ]
  },
  {
    "id": "hi-environment",
    "scene": "hi-environment",
    "title": "环境约束与应对",
    "steps": [
      {
        "title": "同一条河有两面",
        "lead": "洪水既能补充土壤，也能冲毁房屋与田地。",
        "points": [
          {
            "label": "机会",
            "text": "河谷提供交通和耕作条件。"
          },
          {
            "label": "风险",
            "text": "水量的年际变化迫使人储粮、迁居或修堤。"
          }
        ],
        "takeaway": "解释环境影响时，把有利条件与风险放在一起。",
        "anchor": "水退盐却留下"
      },
      {
        "title": "工程改变新的问题",
        "lead": "灌溉扩大产出，也可能改变排水和土地盐分。",
        "points": [
          {
            "label": "机制",
            "text": "蒸发强、排水弱时盐分更容易积累。"
          },
          {
            "label": "应对",
            "text": "轮作、维护与重新分水取决于地方条件。"
          }
        ],
        "takeaway": "工程效果要看长期维护，不能只看建成那一天。",
        "anchor": "旱年粮食到谁"
      },
      {
        "title": "旱年并不自动导致亡国",
        "lead": "缺雨如何变成危机，还取决于储备、战争与分配。",
        "points": [
          {
            "label": "缓冲",
            "text": "粮仓、交换网络和救济可分散冲击。"
          },
          {
            "label": "放大",
            "text": "债务、征战与排斥也可能让灾害更致命。"
          }
        ],
        "takeaway": "从气候推到政治结局，中间必须写清社会机制。",
        "anchor": "世界餐桌展开"
      }
    ]
  }
];
