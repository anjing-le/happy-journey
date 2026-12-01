import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同样一次伤害，为什么法律会给出不同后果？</text>
    <text x={52} y={80} fontSize={14}>从石碑条文到婚约泥板，先问适用于谁、谁能够主张</text>
    <ArtifactWindow x={52} y={112} w={696} h={119} title="规则的文字之外，还有身份、资格与执行" hue="peach">
      <SlotTape x={76} y={168} cells={[
        {text:'条文写了什么',w:216,hue:'peach'},
        {text:'哪些人能够参与',w:216,hue:'yellow'},
        {text:'争执怎样真正解决',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={269} w={696} h={57} title="石柱上说公正，是否就等于人人同样受保护？" sub="汉谟拉比条文、契约证人与实际主张" hue="peach" active onClick={()=>select?.('hi-law')}/>
    <Card x={52} y={353} w={335} h={91} title="住在城里，为什么还不一定能发言？" sub="雅典参与资格与罗马公民身份的扩展" hue="yellow" onClick={()=>select?.('hi-citizen')}/>
    <Card x={414} y={353} w={334} h={91} title="一纸婚约或借据，牵动一家人什么？" sub="财产、债务、印章与普通人的选择" hue="sage" onClick={()=>select?.('hi-household')}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>共同秩序可以稳定预期，也可能把身份差别固定下来</text>
  </>;
}

function Hammurabi() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>约前 1750 年：同一组条文，先分人的身份</text>
    <ArtifactWindow x={52} y={111} w={218} h={302} title="汉谟拉比石碑" hue="paper">
      <path d="M 104 375 V 209 C 104 142 218 142 218 209 V 375 Z" fill="#69675f" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={161} cy={207} rx={29} ry={19} fill="#aaa392" stroke="#231f1d" strokeWidth={1.5}/>
      <path d="M 125 252 H 197 M125 276 H197 M125 300 H197 M125 324 H197 M125 348 H197" fill="none" stroke="#d9d3c3" strokeWidth={3} strokeDasharray="4 4"/>
      <text x={161} y={398} textAnchor="middle" fontSize={12}>王权宣示公正的纪念物</text>
    </ArtifactWindow>
    <ArtifactWindow x={320} y={111} w={428} h={302} title="伤眼条款中的两种后果" hue="peach">
      <SlotTape x={344} y={168} cellH={40} cells={[
        {text:'第 196 条',w:130,hue:'peach'},
        {text:'对同等地位自由人的伤害',w:250},
      ]}/>
      <text x={534} y={242} textAnchor="middle" fontSize={16}>以同态报复规定伤害后果</text>
      <SlotTape x={344} y={279} cellH={40} cells={[
        {text:'第 199 条',w:130,hue:'yellow'},
        {text:'受伤者是他人奴隶',w:250},
      ]}/>
      <text x={534} y={357} textAnchor="middle" fontSize={16}>向主人支付其价值的一半</text>
      <text x={534} y={391} textAnchor="middle" fontSize={13}>不同身份，也改变了赔偿指向谁</text>
    </ArtifactWindow>
    <text x={400} y={450} textAnchor="middle" fontSize={15}>石碑汇集法律判断，不等于一部处处照章执行的现代法典</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>要解释实际裁判，还得寻找诉讼、契约与执行的材料</text>
  </>;
}

function CourtEvidence() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>争执来到裁判者面前，过去的事怎样重新出现？</text>
    <ArtifactWindow x={52} y={112} w={327} h={218} title="留下来的契约" hue="peach">
      <SlotTape x={76} y={167} cellH={39} cells={[
        {text:'当事人',w:92,hue:'yellow'},
        {text:'约定义务',w:92,hue:'peach'},
        {text:'日期与凭据',w:92,hue:'sage'},
      ]}/>
      <text x={215} y={262} textAnchor="middle" fontSize={15}>借贷、婚姻、土地交易的文字</text>
      <text x={215} y={306} textAnchor="middle" fontSize={13}>文件本身也可能需要辨认与解释</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={112} w={327} h={218} title="在场的人与陈述" hue="blue">
      <SlotTape x={445} y={167} cellH={39} cells={[
        {text:'证人',w:139,hue:'blue'},{text:'宣誓与陈述',w:139,hue:'yellow'},
      ]}/>
      <text x={584} y={262} textAnchor="middle" fontSize={15}>谁看见、谁承诺、谁能证明</text>
      <text x={584} y={306} textAnchor="middle" fontSize={13}>证据能否被采纳，取决于当地规则</text>
    </ArtifactWindow>
    <Arrow points={[[215,334],[215,361],[400,361],[400,392]]}/>
    <Arrow points={[[584,334],[584,361],[400,361]]}/>
    <SlotTape x={148} y={396} cellH={42} cells={[
      {text:'作出裁判',w:252,hue:'yellow'},
      {text:'使裁判真正执行',w:252,hue:'sage'},
    ]}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>写下权利只是起点；取得证据、进入程序与执行结果，都需要资源</text>
  </>;
}

function LegalAccess() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>能写进规则的保护，不一定人人都用得上</text>
    <ArtifactWindow x={52} y={112} w={696} h={297} title="把一项主张真正送到结果，需要跨过哪些门槛？" hue="paper">
      <StepBadge x={85} y={182} num={1}/>
      <SlotTape x={115} y={161} cells={[
        {text:'适用身份',w:174,hue:'yellow'},
        {text:'这项规则保护谁，又把谁排除在外？',w:426},
      ]}/>
      <StepBadge x={85} y={275} num={2}/>
      <SlotTape x={115} y={254} cells={[
        {text:'主张机会',w:174,hue:'blue'},
        {text:'有无时间、证人、代理与可求助的人？',w:426},
      ]}/>
      <StepBadge x={85} y={368} num={3}/>
      <SlotTape x={115} y={347} cells={[
        {text:'实际执行',w:174,hue:'sage'},
        {text:'裁判之后，谁让更强的一方履行？',w:426},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={446} textAnchor="middle" fontSize={15}>妇女、被奴役者与外来者的资格，要结合具体制度分别判断</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>比较法律的效果，不能把法条上的资格直接等同于日常的力量</text>
  </>;
}

function Athens() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>古典时代的雅典：城里的人，不都在大会里</text>
    <DiagramZone x={189} y={109} w={422} h={182} title="公民大会的政治参与" hue="yellow">
      <ArtifactWindow x={224} y={151} w={352} h={103} title="具备资格的成年男性公民" hue="paper">
        <text x={400} y={212} textAnchor="middle" fontSize={17}>进入讨论与决定城邦事务的程序</text>
      </ArtifactWindow>
    </DiagramZone>
    <DiagramZone x={52} y={341} w={696} h={94} title="不享有同等政治参与权的人" hue="peach">
      <SlotTape x={76} y={374} cellH={38} cells={[
        {text:'妇女',w:216,hue:'peach'},
        {text:'被奴役者',w:216,hue:'peach'},
        {text:'外邦居民',w:216,hue:'blue'},
      ]}/>
    </DiagramZone>
    <text x={400} y={316} textAnchor="middle" fontSize={15}>人口、居住和政治资格，是三种不同范围</text>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>讨论民主的参与程度，先把能参与和不能参与的人一起列出来</text>
  </>;
}

function Rome212() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>公元 212 年，公民资格的边界被大幅推开</text>
    <ArtifactWindow x={52} y={112} w={327} h={279} title="扩展之前的不同身份" hue="paper">
      <SlotTape x={76} y={170} cells={[
        {text:'已有公民身份',w:139,hue:'yellow'},
        {text:'其他自由居民',w:139},
      ]}/>
      <text x={215} y={275} textAnchor="middle" fontSize={15}>公民身份此前已逐步扩展</text>
      <text x={215} y={331} textAnchor="middle" fontSize={14}>还不能把所有自由居民等同起来</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={112} w={327} h={279} title="卡拉卡拉诏令的扩大" hue="yellow">
      <SlotTape x={445} y={170} cells={[
        {text:'广泛授予帝国内自由居民公民权',w:278,hue:'yellow'},
      ]}/>
      <text x={584} y={275} textAnchor="middle" fontSize={15}>覆盖范围扩大，不等于身份差异归零</text>
      <text x={584} y={331} textAnchor="middle" fontSize={14}>财富、地位与奴隶身份仍影响生活</text>
    </ArtifactWindow>
    <Arrow points={[[383,249],[417,249]]}/>
    <text x={400} y={441} textAnchor="middle" fontSize={15}>资格范围变大，与人们能够实际享有同等权利，要分开追踪</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>读身份扩展的法令，也要检查适用范围、例外与日常的社会差距</text>
  </>;
}

function Communities() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>有了纠纷，一个人能向谁求助？</text>
    <ArtifactWindow x={52} y={111} w={696} h={115} title="同一人的不同关系，不必只归到一个身份下" hue="yellow">
      <SlotTape x={76} y={166} cells={[
        {text:'城市',w:162,hue:'blue'},{text:'家族',w:162,hue:'yellow'},
        {text:'职业团体',w:162,hue:'sage'},{text:'信仰组织',w:162,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={280} w={327} h={145} title="可能得到的帮助" hue="sage">
      <text x={215} y={335} textAnchor="middle" fontSize={16}>担保、调解、信息与庇护</text>
      <text x={215} y={387} textAnchor="middle" fontSize={14}>有熟人网络，也有正式的程序</text>
    </DiagramZone>
    <DiagramZone x={421} y={280} w={327} h={145} title="需要具体查明的权力" hue="blue">
      <text x={584} y={335} textAnchor="middle" fontSize={16}>谁能调解，谁能判决，谁能执行？</text>
      <text x={584} y={387} textAnchor="middle" fontSize={14}>选择空间受身份与资源限制</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>从人实际能够进入的机构出发，才能把共同体的保护与门槛看清</text>
  </>;
}

function Marriage() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>卡涅什的一份婚约，也写下关系结束后的义务</text>
    <ArtifactWindow x={52} y={111} w={696} h={126} title="前 19 世纪的婚约泥板 · 安纳托利亚中部" hue="peach">
      <SlotTape x={76} y={168} cells={[
        {text:'双方的婚姻约定',w:324,hue:'peach'},
        {text:'离开对方时承担赔偿',w:324,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={286} w={327} h={144} title="新郎" hue="yellow">
      <text x={215} y={349} textAnchor="middle" fontSize={16}>离开对方，需要支付约定的赔偿</text>
      <text x={215} y={399} textAnchor="middle" fontSize={14}>条款给权利，也设下经济义务</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={286} w={327} h={144} title="新娘" hue="sage">
      <text x={584} y={349} textAnchor="middle" fontSize={16}>也有离开权与相应的赔偿义务</text>
      <text x={584} y={399} textAnchor="middle" fontSize={14}>这份约定对双方写了同额赔偿</text>
    </ArtifactWindow>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>婚姻同时安排财产、照料和分离成本；比较之前先定位地点与时期</text>
  </>;
}

function Debt() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>今天借来一份粮，未来的收成也跟着进了约定</text>
    <ArtifactWindow x={52} y={111} w={696} h={116} title="古巴比伦时期的大麦借贷与银借贷文书" hue="yellow">
      <SlotTape x={76} y={166} cells={[
        {text:'先获得食物或银',w:216,hue:'sage'},
        {text:'写下偿还条件',w:216,hue:'peach'},
        {text:'到期交付',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={280} w={327} h={148} title="缺口暂时补上" hue="sage">
      <text x={215} y={338} textAnchor="middle" fontSize={16}>家庭能继续吃饭、播种或周转</text>
      <text x={215} y={390} textAnchor="middle" fontSize={14}>债权人关心未来能否收回</text>
    </DiagramZone>
    <DiagramZone x={421} y={280} w={327} h={148} title="还不上时的后果" hue="peach">
      <text x={584} y={338} textAnchor="middle" fontSize={16}>土地、财产或人身可能受到约束</text>
      <text x={584} y={390} textAnchor="middle" fontSize={14}>具体抵押与处罚要逐份契约辨认</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>借贷能救急，也能加深依附；判断后果要追到违约时谁失去什么</text>
  </>;
}

function Envelope() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>泥板藏进封套后，参与者仍把印记留在外面</text>
    <ArtifactWindow x={52} y={111} w={427} h={302} title="卡涅什婚约的泥板与泥封套" hue="peach">
      <DiagramZone x={84} y={173} w={363} h={188} title="外层泥封套" hue="yellow">
        <DiagramZone x={122} y={222} w={287} h={82} title="干燥后封入的泥板" hue="peach">
          <text x={265} y={272} textAnchor="middle" fontSize={15}>婚约条款写在可保存的载体上</text>
        </DiagramZone>
        <text x={265} y={340} textAnchor="middle" fontSize={13}>外层也有文字与滚印，留下参与的凭据</text>
      </DiagramZone>
    </ArtifactWindow>
    <ArtifactWindow x={527} y={111} w={221} h={302} title="人怎样进入记录" hue="sage">
      <SlotTape x={547} y={169} cellH={38} cells={[
        {text:'当事人与证人',w:180,hue:'yellow'},
      ]}/>
      <SlotTape x={547} y={249} cellH={38} cells={[
        {text:'姓名与印章痕迹',w:180,hue:'peach'},
      ]}/>
      <text x={637} y={347} textAnchor="middle" fontSize={14}>把约定接到具体的人</text>
      <text x={637} y={386} textAnchor="middle" fontSize={13}>印记仍需与文本合读</text>
    </ArtifactWindow>
    <text x={400} y={448} textAnchor="middle" fontSize={15}>买卖、婚约、收据和诉状，让不在王室叙事中心的人留下姓名</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>把一份文书放回它的家户、城镇与制度，别让它代替所有人的生活</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-8':[{label:'法条身份与家户契约的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-law':[
    {label:'汉谟拉比石碑第196与199条的身份差别',render:()=> <Hammurabi/>},
    {label:'契约证人与陈述如何支持裁判及执行',render:()=> <CourtEvidence/>},
    {label:'规则适用身份主张机会与实际执行的门槛',render:()=> <LegalAccess/>},
  ],
  'hi-citizen':[
    {label:'古典雅典公民大会的参与资格与不享同等政治参与的人',render:()=> <Athens/>},
    {label:'公元212年罗马公民资格扩大与社会差异延续',render:()=> <Rome212/>},
    {label:'城市家族职业信仰共同体的帮助与权力边界',render:()=> <Communities/>},
  ],
  'hi-household':[
    {label:'前19世纪卡涅什婚约双方的分离与赔偿义务',render:()=> <Marriage/>},
    {label:'古巴比伦借贷的当前需要未来偿还与违约后果',render:()=> <Debt/>},
    {label:'卡涅什婚约泥板泥封套与参与人的姓名印章',render:()=> <Envelope/>},
  ],
};

// Historical claims remain with their chapter-specific drawings and navigation.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-8",
    "scene": "hi-guide-8",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "规则的效果取决于身份与执行",
        "lead": "法条、公民资格与契约，为不同的人打开不同的门。",
        "points": [
          {
            "label": "生活",
            "text": "汉谟拉比法典按身份关系规定不同后果。"
          },
          {
            "label": "联系",
            "text": "雅典民主的参与资格有明确边界。"
          },
          {
            "label": "变化",
            "text": "家户不仅是亲情单位，也组织继承、抚养和生产。"
          }
        ],
        "takeaway": "判断一条法律保护了谁，要检查适用身份、诉讼资格和实际执行记录。",
        "anchor": "石碑上的差别"
      }
    ]
  },
  {
    "id": "hi-law",
    "scene": "hi-law",
    "title": "身份与裁判实践",
    "steps": [
      {
        "title": "石柱上的惩罚有差别",
        "lead": "汉谟拉比法典按身份关系规定不同后果。",
        "points": [
          {
            "label": "制度",
            "text": "处罚涉及地位、家庭和财产。"
          },
          {
            "label": "用途",
            "text": "王室宣示公正，与日常审判实践需要分别研究。"
          }
        ],
        "takeaway": "读法条时先辨认适用身份，再比较处罚。",
        "anchor": "契约证人出场"
      },
      {
        "title": "文字要落到争执里",
        "lead": "契约、证人和宣誓帮助裁判重建一件事。",
        "points": [
          {
            "label": "争执",
            "text": "借贷、田地与婚姻都可能留下文书。"
          },
          {
            "label": "差距",
            "text": "规则允许的权利，未必人人都有资源主张。"
          }
        ],
        "takeaway": "法律效果要结合实际诉讼和执行材料。",
        "anchor": "谁能主张权利"
      },
      {
        "title": "共同秩序可能并不平等",
        "lead": "规则让预期更稳定，也可能固定从属地位。",
        "points": [
          {
            "label": "保护",
            "text": "契约可约束强者的部分行为。"
          },
          {
            "label": "限制",
            "text": "奴隶、妇女与外来者常受不同资格约束。"
          }
        ],
        "takeaway": "比较古代法律时，同时看可主张的权利与被排除的人。",
        "anchor": "走进公民大会"
      }
    ]
  },
  {
    "id": "hi-citizen",
    "scene": "hi-citizen",
    "title": "公民资格与共同体",
    "steps": [
      {
        "title": "广场里谁能发言",
        "lead": "雅典民主的参与资格有明确边界。",
        "points": [
          {
            "label": "参与",
            "text": "成年男性公民可参与政治活动。"
          },
          {
            "label": "排除",
            "text": "妇女、奴隶与外邦居民不享同样政治权利。"
          }
        ],
        "takeaway": "评估参与制度，先把有资格和无资格的人同时列出。",
        "anchor": "公民资格扩大"
      },
      {
        "title": "公民资格可以改变",
        "lead": "罗马公民身份随着扩张与政治决定逐渐扩大。",
        "points": [
          {
            "label": "节点",
            "text": "212 年，卡拉卡拉诏令广泛授予自由居民公民权。"
          },
          {
            "label": "延续",
            "text": "身份扩大后，财富和地位差异仍影响生活。"
          }
        ],
        "takeaway": "身份范围扩大与社会平等，是两条要分别追踪的线。",
        "anchor": "一个人多归属"
      },
      {
        "title": "一个人可以属于多个共同体",
        "lead": "城市、家族、行会和信仰团体提供不同保护。",
        "points": [
          {
            "label": "实践",
            "text": "争端可能在不同规则与裁判场所间解决。"
          },
          {
            "label": "权力",
            "text": "选择空间往往受身份与资源限制。"
          }
        ],
        "takeaway": "理解秩序，要看人实际能向哪个机构求助。",
        "anchor": "婚约里的义务"
      }
    ]
  },
  {
    "id": "hi-household",
    "scene": "hi-household",
    "title": "婚约、债务与家户",
    "steps": [
      {
        "title": "婚约也安排关系结束后的责任",
        "lead": "家庭契约会把财产与相互义务写到将来。",
        "points": [
          {
            "label": "具体条款",
            "text": "卡涅什婚约允许双方离开，并规定赔偿。"
          },
          {
            "label": "比较边界",
            "text": "先辨地点与时期，再讨论男女的权利差别。"
          }
        ],
        "takeaway": "查婚约时，把缔结、财产与分离后的义务一并读完。",
        "anchor": "借贷牵住未来"
      },
      {
        "title": "借贷可以救急也能束缚",
        "lead": "缺粮时的借贷，把未来收成押给今天。",
        "points": [
          {
            "label": "利害",
            "text": "债权人关心偿还，借者可能失去土地或自由。"
          },
          {
            "label": "干预",
            "text": "部分政权以赦债等办法缓和压力。"
          }
        ],
        "takeaway": "看债务后果，要追踪违约时谁失去什么。",
        "anchor": "打开泥封套看"
      },
      {
        "title": "普通文书留下小人物",
        "lead": "买卖、收据和诉状能让日常生活进入视野。",
        "points": [
          {
            "label": "细节",
            "text": "签名、印章与证人显示谁参与交易。"
          },
          {
            "label": "边界",
            "text": "保存下来的档案往往集中于特定地方。"
          }
        ],
        "takeaway": "用具体文书补充大制度，避免用一份契约代表所有家庭。",
        "anchor": "信仰聚起人群"
      }
    ]
  }
];
