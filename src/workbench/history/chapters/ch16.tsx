import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>从一顿饭、一天劳动与一次生病，能看见怎样的历史？</text>
    <text x={52} y={81} fontSize={14}>把宏大的变化接回谁来做、谁能选择、谁承担身体和照料的成本</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="一生并不是只有挣钱的时间：吃饭、成长、疾病与晚年也需要组织" hue="yellow">
      <SlotTape x={76} y={166} cells={[
        {text:'食物背后的工序',w:216,hue:'sage'},
        {text:'年龄、季节与劳动关系',w:216,hue:'yellow'},
        {text:'照料、财产与互助',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="饭已经在碗里，哪些人的一天却被餐桌隐去了？" sub="面包、米饭、玉米饼与厨房劳动" hue="sage" active onClick={()=>select?.('hi-meals')}/>
    <Card x={52} y={353} w={335} h={93} title="同样在干活，孩子们能作的选择一样吗？" sub="家庭帮忙、学徒与受强制劳动" hue="yellow" onClick={()=>select?.('hi-workday')}/>
    <Card x={414} y={353} w={334} h={93} title="一个人生病、老去，谁来把生活接住？" sub="身体风险、亲属关系与救济安排" hue="blue" onClick={()=>select?.('hi-care')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>普通人并非生活一致的一群人：地点、时期、性别、财富与身份都需要具体辨认</text>
  </>;
}

function MealProcesses() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同样是一餐，原料要经过的加工和燃料安排并不一样</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="三种长期食物传统：比较工序，而不是把它们当成同年同阶层的标准菜单" hue="sage">
      <ArtifactWindow x={78} y={163} w={194} h={176} title="面包" hue="yellow">
        <ellipse cx={175} cy={257} rx={59} ry={28} fill="#d8b67d" stroke="#231f1d" strokeWidth={2}/>
        <path d="M143 242L154 264 M172 236L183 261 M199 240L209 259" stroke="#9f7b45" strokeWidth={3}/>
        <text x={175} y={317} textAnchor="middle" fontSize={13}>谷物磨粉、和面与烘烤</text>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={163} w={194} h={176} title="米饭" hue="blue">
        <path d="M346 249H454L435 295H365Z" fill="#bdcfd8" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={400} cy={249} rx={54} ry={15} fill="#f4edda" stroke="#231f1d" strokeWidth={2}/>
        <path d="M369 245L378 248 M390 246L400 249 M411 246L422 249" stroke="#b7ac8b" strokeWidth={2}/>
        <text x={400} y={317} textAnchor="middle" fontSize={13}>稻谷脱壳、用水蒸煮</text>
      </ArtifactWindow>
      <ArtifactWindow x={528} y={163} w={194} h={176} title="玉米饼" hue="peach">
        <ellipse cx={625} cy={276} rx={57} ry={20} fill="#d6b87d" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={625} cy={264} rx={57} ry={20} fill="#e6cf96" stroke="#231f1d" strokeWidth={2}/>
        <text x={625} y={317} textAnchor="middle" fontSize={13}>处理玉米、磨制与制饼</text>
      </ArtifactWindow>
      <text x={400} y={386} textAnchor="middle" fontSize={14}>谁取得原料、谁加工、谁获得足够燃料，会改变一顿饭的实际代价</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>同一地区的穷富、城乡与不同季节也会吃得不同，不能用一种主食代替全部生活</text>
  </>;
}

function BakeryModel() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>约前 1981～1975 年的工场模型，让磨粉和照看炉火的人留下位置</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="古埃及梅凯特雷墓中的面包与酿酒工场模型：不同工序由人持续承担" hue="yellow">
      <DiagramZone x={78} y={164} w={299} h={177} title="把谷物加工成可用原料" hue="paper">
        <path d="M110 299L138 246H260L290 299Z" fill="#c5b69c" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={200} cy={254} rx={39} ry={13} fill="#ddd0b2" stroke="#231f1d" strokeWidth={2}/>
        <text x={227} y={321} textAnchor="middle" fontSize={13}>捣碎、磨粉与拌和</text>
      </DiagramZone>
      <DiagramZone x={423} y={164} w={299} h={177} title="控制加工与炉火" hue="peach">
        <path d="M463 299V253Q463 221 501 221Q539 221 539 253V299Z M576 299V253Q576 221 614 221Q652 221 652 253V299Z" fill="#b8a07e" stroke="#231f1d" strokeWidth={2}/>
        <path d="M483 299V270Q501 249 519 270V299 M596 299V270Q614 249 632 270V299" fill="#74614c" stroke="#231f1d" strokeWidth={2}/>
        <text x={572} y={321} textAnchor="middle" fontSize={13}>生火、看守与烘烤</text>
      </DiagramZone>
      <text x={400} y={387} textAnchor="middle" fontSize={14}>工场模型保留加工分工；取水、拾柴、储藏与家中照料也要另找材料</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>王室管家墓中的模型不能代替所有家庭，但它提醒我们：成品背后有许多人的工时</text>
  </>;
}

function ChiliKitchen() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>美洲原产的辣椒走进各地厨房，留下来的吃法并不相同</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="一种外来食物，需要本地人继续选择" hue="sage">
      <path d="M180 230Q204 201 234 214 Q254 244 224 274 Q197 304 138 307 Q173 282 180 230Z" fill="#d89982" stroke="#231f1d" strokeWidth={2}/>
      <path d="M227 214Q225 187 247 181" fill="none" stroke="#7d906b" strokeWidth={5}/>
      <text x={215} y={351} textAnchor="middle" fontSize={15}>品种、味觉与可栽培条件</text>
      <text x={215} y={391} textAnchor="middle" fontSize={13}>抵达不等于立刻成为日常食材</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="厨房里的再创造" hue="yellow">
      <SlotTape x={445} y={173} cellH={42} cells={[{text:'鲜食、晒干、入酱等不同选择',w:278,hue:'peach'}]}/>
      <path d="M529 266H639L623 318H545Z" fill="#c7b090" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={584} cy={266} rx={55} ry={14} fill="#d59b82" stroke="#231f1d" strokeWidth={2}/>
      <text x={584} y={372} textAnchor="middle" fontSize={15}>外来原料也能成为地方味道</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>饮食身份由长期交流、栽培与烹调塑造，不是从起点就封闭不变的一份菜单</text>
  </>;
}

function ChildhoodWork() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>年龄相近的孩子，劳动关系和能够拒绝的空间可能很不同</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="从劳动关系辨认童年，而不是只看一个孩子有没有干活" hue="yellow">
      <DiagramZone x={78} y={171} w={194} h={173} title="家户里的帮忙" hue="sage">
        <text x={175} y={231} textAnchor="middle" fontSize={15}>看护、放牧与加工</text>
        <text x={175} y={284} textAnchor="middle" fontSize={13}>任务随年龄和能力改变</text>
        <text x={175} y={326} textAnchor="middle" fontSize={13}>家中权力也会限制选择</text>
      </DiagramZone>
      <DiagramZone x={303} y={171} w={194} h={173} title="作坊中的学徒" hue="blue">
        <text x={400} y={231} textAnchor="middle" fontSize={15}>做工与学艺相连</text>
        <text x={400} y={284} textAnchor="middle" fontSize={13}>期限、供养与技能约定</text>
        <text x={400} y={326} textAnchor="middle" fontSize={13}>也受师傅与行规约束</text>
      </DiagramZone>
      <DiagramZone x={528} y={171} w={194} h={173} title="受奴役或强制" hue="peach">
        <text x={625} y={231} textAnchor="middle" fontSize={15}>不能自由离开</text>
        <text x={625} y={284} textAnchor="middle" fontSize={13}>劳动和人身受他人控制</text>
        <text x={625} y={326} textAnchor="middle" fontSize={13}>保护与选择空间更受限</text>
      </DiagramZone>
      <text x={400} y={388} textAnchor="middle" fontSize={14}>同一社会内部也有家庭财富、性别、出身与法律身份的差别</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>描述儿童劳动时，把任务、强制程度、学习机会与实际保护分别查清</text>
  </>;
}

function BusySeason() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>收割季把额外工作压进来，做饭和照料却不会因此消失</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="同一家户的任务叠加：季节安排比年平均更接近生活" hue="sage">
      <SlotTape x={78} y={168} cellH={43} cells={[
        {text:'平日也要继续',w:215,hue:'blue'},
        {text:'做饭、取水、清理与照料',w:429,hue:'paper'},
      ]}/>
      <SlotTape x={78} y={249} cellH={43} cells={[
        {text:'收获季再增加',w:215,hue:'yellow'},
        {text:'收割、搬运、晾晒与入储',w:429,hue:'yellow'},
      ]}/>
      <Arrow points={[[400,296],[400,329]]}/>
      <SlotTape x={78} y={333} cellH={43} cells={[
        {text:'家庭调整分工',w:215,hue:'sage'},
        {text:'亲属邻里互助，或雇用季节劳工',w:429,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>比较劳动强度，要把忙季、照料和全家总任务放在一起，不只算有报酬的那一份</text>
  </>;
}

function Apprenticeship() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1563 年英格兰的学徒制度，把学技能也接进了规则和门槛</text>
    <ArtifactWindow x={52} y={111} w={696} h={120} title="工匠法规定的学徒期限：七年；实际入行还受到地方行规与关系影响" hue="blue">
      <SlotTape x={76} y={169} cellH={42} cells={[
        {text:'训练与做工的长期约定',w:324,hue:'yellow'},
        {text:'师傅、家户与职业组织',w:324,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={284} w={327} h={143} title="有机会学会的东西" hue="sage">
      <text x={215} y={344} textAnchor="middle" fontSize={16}>材料、工具与反复练习</text>
      <text x={215} y={399} textAnchor="middle" fontSize={14}>熟人担保也可能帮助进入作坊</text>
    </DiagramZone>
    <DiagramZone x={421} y={284} w={327} h={143} title="可能挡在门外的条件" hue="peach">
      <text x={584} y={344} textAnchor="middle" fontSize={16}>费用、性别、出身与身份</text>
      <text x={584} y={399} textAnchor="middle" fontSize={14}>会想学，不等于一定有权进入</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>职业史要同时写技术怎样传授，以及哪些人能承担成本、跨过资格门槛</text>
  </>;
}

function BirthSupport() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>新生命周围既有祈愿，也需要实际的食物、经验与照料</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="古埃及阿拜多斯出土的彩绘生育砖" hue="yellow">
      <DiagramZone x={87} y={185} w={256} h={118} title="中王国时期的生产与保护愿望" hue="peach">
        <path d="M174 274Q174 235 201 235Q228 235 228 274 M201 235V215" fill="#c4b498" stroke="#231f1d" strokeWidth={2}/>
        <circle cx={201} cy={205} r={12} fill="#ead7b5" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={234} cy={257} rx={19} ry={11} fill="#ecdcae" stroke="#231f1d" strokeWidth={2}/>
      </DiagramZone>
      <text x={215} y={351} textAnchor="middle" fontSize={14}>实物留下身体风险与保护期待</text>
      <text x={215} y={391} textAnchor="middle" fontSize={13}>一件出土物不能代替全部家庭</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="支持分娩与婴儿生活的具体关系" hue="sage">
      <SlotTape x={445} y={173} cellH={42} cells={[{text:'接生者与亲属的经验',w:278,hue:'yellow'}]}/>
      <SlotTape x={445} y={253} cellH={42} cells={[{text:'营养、卫生与休息的条件',w:278,hue:'sage'}]}/>
      <text x={584} y={352} textAnchor="middle" fontSize={15}>有人做饭、照看与继续其他劳动</text>
      <text x={584} y={392} textAnchor="middle" fontSize={13}>财富与生活环境改变健康机会</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>把出生写进历史，也要把承担风险的人、提供支持的人和资源条件写进来</text>
  </>;
}

function Sickness() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一条“因病缺勤”的记录之后，还要追问这个家怎样继续生活</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="代尔麦地那工人出勤石片 · 古埃及第 19 王朝" hue="paper">
      <SlotTape x={76} y={175} cellH={42} cells={[
        {text:'人名',w:116,hue:'yellow'},
        {text:'日期',w:116,hue:'paper'},
        {text:'缺勤原因',w:116,hue:'peach'},
      ]}/>
      <DiagramZone x={88} y={270} w={326} h={83} title="生病、为上司办事等原因进入记录" hue="yellow">
        <text x={251} y={323} textAnchor="middle" fontSize={14}>记录工时，不等于已经解释家庭处境</text>
      </DiagramZone>
      <text x={251} y={391} textAnchor="middle" fontSize={13}>供给是否持续，要再查制度与生活材料</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="生病后的几笔账" hue="peach">
      <text x={623} y={191} textAnchor="middle" fontSize={15}>收入或配给还在吗？</text>
      <text x={623} y={257} textAnchor="middle" fontSize={15}>谁花时间照料和代劳？</text>
      <text x={623} y={323} textAnchor="middle" fontSize={15}>医药、食物从哪里来？</text>
      <text x={623} y={391} textAnchor="middle" fontSize={13}>家族、社群或救济能补多少？</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>同样一次生病，有没有持续供给和可求助的人，会把家庭带向很不一样的后果</text>
  </>;
}

function LaterLife() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>晚年生活可能靠亲属、财产与公共救济共同接住</text>
    <ArtifactWindow x={52} y={111} w={696} h={123} title="1601 年英格兰济贫法：教区征集经费，并组织贫困者的救济与工作" hue="blue">
      <SlotTape x={76} y={170} cellH={42} cells={[
        {text:'教区筹集经费',w:216,hue:'yellow'},
        {text:'管理与识别需要者',w:216,hue:'blue'},
        {text:'安排救济或劳动',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={286} w={327} h={142} title="一个人已有的依靠" hue="sage">
      <text x={215} y={345} textAnchor="middle" fontSize={16}>子女、其他亲属与财产安排</text>
      <text x={215} y={400} textAnchor="middle" fontSize={14}>遗嘱和契约也在安排未来的照料</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={286} w={327} h={142} title="需要检查的制度缺口" hue="peach">
      <text x={584} y={345} textAnchor="middle" fontSize={16}>孤身者、外来者能得到什么？</text>
      <text x={584} y={400} textAnchor="middle" fontSize={14}>财富、健康与资格改变实际处境</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>把工作、照料与财产关系串起一生；不能把一种家庭模式当成各地唯一的养老答案</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-16':[{label:'饮食劳动与全生命周期照料的问题导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-meals':[
    {label:'面包米饭玉米饼的加工燃料与劳动',render:()=> <MealProcesses/>},
    {label:'前1981至1975梅凯特雷面包工场模型的加工分工',render:()=> <BakeryModel/>},
    {label:'美洲辣椒与各地厨房对品种和吃法的选择',render:()=> <ChiliKitchen/>},
  ],
  'hi-workday':[
    {label:'家庭帮忙学徒与奴役劳动不同的选择空间',render:()=> <ChildhoodWork/>},
    {label:'家户收获季劳动与持续家务照料的叠加',render:()=> <BusySeason/>},
    {label:'1563英格兰七年学徒规则与实际入行条件',render:()=> <Apprenticeship/>},
  ],
  'hi-care':[
    {label:'阿拜多斯生育砖和实际亲属经验营养照料支持',render:()=> <BirthSupport/>},
    {label:'第19王朝工人出勤石片与生病后家庭供给问题',render:()=> <Sickness/>},
    {label:'1601英格兰教区救济与亲属财产晚年安排',render:()=> <LaterLife/>},
  ],
};

// Historical drawings, prose and next-page previews are maintained together.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-16",
    "scene": "hi-guide-16",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "宏大变化最终落在吃饭、工作与照料上",
        "lead": "从一顿饭、一天工作与照料，看见普通人的历史。",
        "points": [
          {
            "label": "生活",
            "text": "面包、米饭与玉米饼，各有当地农业和加工传统。"
          },
          {
            "label": "联系",
            "text": "家庭把劳动按年龄、能力和身份分配。"
          },
          {
            "label": "变化",
            "text": "分娩与婴儿存活依赖经验、营养和照料。"
          }
        ],
        "takeaway": "重建普通人的生活时，明确地点、时期、阶层与性别，并把无酬照料算进劳动。",
        "anchor": "看看三种主食"
      }
    ]
  },
  {
    "id": "hi-meals",
    "scene": "hi-meals",
    "title": "饭上桌之前",
    "steps": [
      {
        "title": "三个地方的日常食物",
        "lead": "面包、米饭与玉米饼，各有当地农业和加工传统。",
        "points": [
          {
            "label": "工序",
            "text": "磨粉、煮饭和制饼消耗时间与燃料。"
          },
          {
            "label": "差异",
            "text": "同一地区的穷富、城乡食谱也不同。"
          }
        ],
        "takeaway": "描述饮食时，把原料、加工和阶层一起看。",
        "anchor": "磨粉炉火背后"
      },
      {
        "title": "工序让餐桌背后的人可见",
        "lead": "食物背后，是加工、燃料与持续照看的劳动。",
        "points": [
          {
            "label": "工场模型",
            "text": "梅凯特雷墓模型保留磨粉、拌和与烘烤分工。"
          },
          {
            "label": "家庭生活",
            "text": "取水、拾柴、储存和照料也消耗人的时间。"
          }
        ],
        "takeaway": "辨清材料属于谁的生活，再把有酬与无酬劳动一并追踪。",
        "anchor": "辣椒走进厨房"
      },
      {
        "title": "新食物也要经过本地厨房",
        "lead": "辣椒、马铃薯等传播后被纳入不同烹调习惯。",
        "points": [
          {
            "label": "选择",
            "text": "味觉、气候和市场决定接受速度。"
          },
          {
            "label": "变化",
            "text": "外来原料可以逐渐成为地方身份的一部分。"
          }
        ],
        "takeaway": "地方饮食是在长期交流中形成的。",
        "anchor": "童年劳动不同"
      }
    ]
  },
  {
    "id": "hi-workday",
    "scene": "hi-workday",
    "title": "劳动与入行门槛",
    "steps": [
      {
        "title": "孩子很早就开始帮忙",
        "lead": "家庭把劳动按年龄、能力和身份分配。",
        "points": [
          {
            "label": "参与",
            "text": "看护、放牧与纺织可能从童年开始。"
          },
          {
            "label": "区别",
            "text": "学徒、雇工和被奴役儿童的处境不同。"
          }
        ],
        "takeaway": "谈童年生活，先区分劳动关系与选择空间。",
        "anchor": "收获季任务叠"
      },
      {
        "title": "一年不是平均分成十二份",
        "lead": "收割、航季与节庆让劳动在某些时段集中。",
        "points": [
          {
            "label": "家庭",
            "text": "农忙需要协调照料、做饭与田间工作。"
          },
          {
            "label": "流动",
            "text": "季节工与邻里互助补足人手。"
          }
        ],
        "takeaway": "比较劳动强度时，要问季节和家庭总工时。",
        "anchor": "谁能进作坊学"
      },
      {
        "title": "学会手艺之前，先要有机会入行",
        "lead": "职业技能与入行资格，是两类不同的门槛。",
        "points": [
          {
            "label": "具体规则",
            "text": "1563 年英格兰制度规定七年学徒期。"
          },
          {
            "label": "实际机会",
            "text": "费用、担保、性别与出身影响谁能进入。"
          }
        ],
        "takeaway": "研究职业传承，同时检查训练内容与进入资格。",
        "anchor": "出生需要支持"
      }
    ]
  },
  {
    "id": "hi-care",
    "scene": "hi-care",
    "title": "照料怎样接一生",
    "steps": [
      {
        "title": "生育是家庭的大事",
        "lead": "分娩与婴儿存活依赖经验、营养和照料。",
        "points": [
          {
            "label": "支持",
            "text": "亲属、接生者和邻里提供实际帮助。"
          },
          {
            "label": "风险",
            "text": "阶层、卫生与食物影响健康机会。"
          }
        ],
        "takeaway": "研究家庭延续，要把照料和身体风险放进来。",
        "anchor": "因病缺勤之后"
      },
      {
        "title": "病假之后，家庭仍要维持供给",
        "lead": "同一次生病，供给制度与可求助的人会改变后果。",
        "points": [
          {
            "label": "材料范围",
            "text": "缺勤记录显示生病，家庭处境还要继续查。"
          },
          {
            "label": "几笔账",
            "text": "收入、配给、照料、代劳和医药支出相互影响。"
          }
        ],
        "takeaway": "问没有强大亲属网络的人，能否继续获得食物与照料。",
        "anchor": "晚年依靠谁接"
      },
      {
        "title": "晚年有多种相互交叠的依靠",
        "lead": "家庭、财产和公共救济，共同参与晚年生活。",
        "points": [
          {
            "label": "具体制度",
            "text": "1601 年英格兰济贫法把教区经费与救济接起来。"
          },
          {
            "label": "个人差别",
            "text": "健康、财富、亲属与资格改变能获得的帮助。"
          }
        ],
        "takeaway": "追踪亲属、契约和救济，检查孤身者与外来者的缺口。",
        "anchor": "知识怎样留下"
      }
    ]
  }
];
