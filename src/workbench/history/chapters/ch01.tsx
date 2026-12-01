import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';
// Natural Earth land, clipped to the Mediterranean viewport in the same projection.
const mediterraneanCoast="M462.8 190.7L462.8 190.7L461.6 191.7L459.9 193.2L461.1 191.4ZM444.7 192.4L442.5 191.6L442.8 190.7L442.8 190.7L443.8 191.4L445.2 191.3L446.6 191.5ZM422.1 186.4L424.5 185.4L426.4 185.2L427.8 185.0L427.8 185.0L427.1 186.8L427.0 188.6L425.6 187.8ZM414.2 178.9L416.1 178.3L416.1 178.3L417.3 179.9L417.0 182.9L414.6 180.1ZM416.8 176.2L416.8 176.2L416.2 177.9L414.9 175.9L416.5 174.2ZM392.5 158.0L392.5 158.0L390.4 158.0L389.5 158.6L389.9 158.0L392.5 158.0ZM497.6 210.7L495.8 208.9L494.0 208.3L492.8 206.2L491.4 203.2L489.3 202.8L488.3 206.8L489.0 208.7L491.5 210.9L492.6 213.7L493.1 212.5L494.2 214.3L493.8 215.6L495.9 216.6L497.5 216.7L499.8 215.2L500.0 215.0L500.0 218.0L470.1 218.0L470.0 217.7L469.2 216.8L467.6 215.1L467.2 213.4L465.9 211.2L464.8 209.4L463.8 207.9L463.2 206.6L462.5 207.2L462.0 208.4L460.2 207.1L458.9 203.8L459.4 206.4L460.6 208.7L462.0 212.2L462.6 213.4L463.2 214.7L464.9 217.2L464.8 218.0L380.0 218.0L380.0 205.2L381.6 203.6L381.1 200.9L381.8 198.9L382.1 197.7L383.3 196.2L385.1 195.2L386.5 194.3L387.7 191.9L388.3 190.5L389.6 190.6L390.8 191.5L392.5 191.4L394.4 191.8L397.0 190.6L399.0 190.3L400.1 189.3L401.9 188.6L405.0 188.2L408.1 188.1L410.7 187.5L412.7 187.5L414.7 187.9L416.7 187.0L418.0 187.2L419.5 187.5L418.7 189.1L419.1 192.6L417.9 193.8L418.2 195.0L422.5 197.2L424.8 197.4L427.3 198.4L428.1 200.4L429.8 200.8L432.4 201.8L434.3 202.9L436.1 201.3L435.7 199.6L436.2 198.5L437.6 197.4L438.8 197.1L441.3 197.6L445.1 199.2L448.0 199.9L449.7 200.5L451.5 201.2L453.8 200.8L456.2 200.0L457.5 200.3L458.0 201.4L459.9 201.2L461.3 201.3L463.5 197.1L464.5 194.7L465.4 193.1L465.3 191.3L465.0 189.4L463.1 188.2L461.8 189.5L459.0 189.8L457.5 188.6L455.5 188.5L453.8 189.7L452.1 188.5L450.1 188.5L449.0 186.3L447.6 185.0L448.5 183.3L447.4 182.2L449.4 180.1L452.2 180.0L453.0 178.3L456.5 178.6L458.7 177.1L460.9 176.5L463.9 176.4L467.1 178.0L469.8 178.9L471.9 178.5L473.5 178.7L475.7 177.5L475.5 175.0L474.4 174.2L470.4 171.4L468.3 170.5L466.7 169.2L468.0 168.8L469.5 167.0L468.5 166.1L471.2 165.1L469.5 165.0L468.1 165.2L466.8 165.9L465.1 166.0L463.5 166.9L463.6 168.3L466.4 168.7L464.0 169.9L461.5 171.2L458.9 169.0L461.0 167.8L457.6 166.7L455.8 166.2L455.1 167.4L453.7 169.1L451.7 172.7L450.8 173.6L450.1 175.2L450.7 176.5L452.5 178.1L450.0 178.8L447.7 180.7L442.8 179.5L444.1 180.7L441.2 179.9L441.2 181.8L442.2 182.8L442.5 184.4L443.4 186.3L441.7 185.7L442.3 186.8L441.8 189.0L440.6 189.1L439.1 188.1L438.4 186.3L438.1 184.8L437.3 183.8L436.4 182.5L434.9 180.4L434.9 177.8L431.4 174.6L430.4 173.8L428.7 173.1L427.1 171.5L426.7 170.3L425.4 169.2L423.4 168.1L421.9 168.9L422.4 171.8L424.1 172.9L425.0 174.8L427.1 176.6L428.5 176.6L430.1 178.3L431.4 179.0L433.0 180.2L431.8 180.4L430.2 180.0L429.5 181.5L430.8 182.3L428.8 185.5L428.4 183.8L428.1 182.0L427.6 180.9L425.1 179.2L424.3 178.3L422.9 178.2L421.5 177.2L419.8 175.7L418.5 174.4L418.0 172.2L415.6 171.2L413.6 172.5L411.2 174.0L407.6 173.4L404.9 174.1L404.7 175.4L404.8 176.7L403.0 178.2L400.7 178.7L399.4 180.7L398.7 182.6L399.4 183.8L398.3 184.8L397.9 186.3L396.6 186.8L395.3 188.5L392.9 188.5L391.2 188.5L390.0 189.3L387.2 187.9L385.5 187.5L383.1 186.3L382.9 184.9L381.8 182.4L383.1 179.3L382.7 175.2L381.9 174.2L384.5 172.6L386.8 173.0L389.2 173.0L391.2 173.3L392.7 173.2L395.7 173.3L396.7 171.9L397.0 167.5L395.1 165.1L393.7 164.0L390.9 163.1L390.8 161.5L393.1 161.0L396.2 161.5L395.6 159.0L397.4 160.0L401.7 158.2L401.8 158.0L500.0 158.0L500.0 211.3L499.9 211.4Z";

// Every plate is composed for its own historical question, rather than a node template.
function Guide({ select }: { select?: (id: string) => void }) {
  return <>
    <text x={52} y={48} fontSize={22} fontWeight={800}>四份材料，怎样放进同一个世界？</text>
    <text x={52} y={78} fontSize={14}>宫廷的年份、商船的航季、陶片的地层，先要对齐什么？</text>
    <ArtifactWindow x={52} y={110} w={696} h={115} title="案头的三种材料" hue="yellow">
      <SlotTape x={76} y={160} cells={[
        { text: '咸平三年', w:216, hue:'yellow' },
        { text: '一段海岸行程', w:216, hue:'blue' },
        { text: '灰烬里的陶片', w:216, hue:'peach' },
      ]}/>
      <text x={400} y={211} textAnchor="middle" fontSize={13}>年份、空间与形成过程缺一项，叙事就容易接错</text>
    </ArtifactWindow>
    <Card x={52} y={260} w={696} h={54} title="不同纪年写法，说的是不是同一年？" sub="把政权并列，而不是排成接力棒" hue="yellow" active onClick={() => select?.('hi-clock')}/>
    <Card x={52} y={338} w={335} h={94} title="隔着海，为什么反而更近？" sub="换一张交通地图再看中心与边界" hue="blue" onClick={() => select?.('hi-map')}/>
    <Card x={414} y={338} w={334} h={94} title="一片陶片，究竟能证明什么？" sub="把器物放回地层，再找独立的时钟" hue="peach" onClick={() => select?.('hi-evidence')}/>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>先定位材料，再让材料支持解释</text>
  </>;
}

function Calendar() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>年份相同，记录者的尺子不同</text>
    <ArtifactWindow x={52} y={104} w={310} h={147} title="通用纪年" hue="blue">
      <text x={207} y={180} textAnchor="middle" fontSize={25} fontWeight={750}>公元 1000 年</text>
      <text x={207} y={221} textAnchor="middle" fontSize={14}>用来放齐不同地方的时间</text>
    </ArtifactWindow>
    <Arrow points={[[366,179],[434,179]]}/>
    <ArtifactWindow x={438} y={104} w={310} h={147} title="北宋的年号纪年" hue="yellow">
      <text x={593} y={180} textAnchor="middle" fontSize={25} fontWeight={750}>咸平三年</text>
      <text x={593} y={221} textAnchor="middle" fontSize={14}>同一年，宋真宗在位时的写法</text>
    </ArtifactWindow>
    <DiagramZone x={52} y={303} w={696} h={130} title="跨过公元前后：通用历史纪年没有零年" hue="paper">
      <SlotTape x={76} y={349} cells={[
        {text:'公元前 2 年',w:162},
        {text:'公元前 1 年',w:162,hue:'yellow'},
        {text:'公元 1 年',w:162,hue:'sage'},
        {text:'公元 2 年',w:162},
      ]}/>
      <text x={400} y={416} textAnchor="middle" fontSize={13}>前 1 年之后直接进入公元 1 年</text>
    </DiagramZone>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>年号要结合政权与在位序列换算，不能只看数字</text>
  </>;
}

function ParallelYears() {
  return <>
    <text x={52} y={48} fontSize={22} fontWeight={800}>把公元 1000 年竖着切一刀</text>
    <text x={52} y={78} fontSize={14}>同一个观察窗口里，多个政治中心同时存在</text>
    <SlotTape x={152} y={112} cellH={32} cells={[
      {text:'900—950',w:116},{text:'950—1000',w:116,hue:'yellow'},
      {text:'1000—1050',w:116},{text:'1050—1100',w:116},{text:'1100—1150',w:116},
    ]}/>
    <DiagramZone x={52} y={179} w={696} h={250} title="公元 900—1150 年的观察窗" hue="paper">
      <text x={72} y={225} fontSize={14}>东亚</text>
      <SlotTape x={291} y={199} cellH={38} cells={[
        {text:'北宋 960—1127',w:387,hue:'yellow'},
      ]}/>
      <SlotTape x={168} y={257} cellH={38} cells={[
        {text:'辽：907—1125 年代框架',w:506,hue:'sage'},
      ]}/>
      <text x={72} y={340} fontSize={14}>南亚</text>
      <SlotTape x={152} y={315} cellH={38} cells={[
        {text:'朱罗：南印度与印度洋的联系',w:580,hue:'peach'},
      ]}/>
      <text x={72} y={398} fontSize={14}>地中海</text>
      <SlotTape x={152} y={373} cellH={38} cells={[
        {text:'拜占庭：城市、帝国与海路',w:580,hue:'blue'},
      ]}/>
    </DiagramZone>
    <text x={400} y={470} textAnchor="middle" fontSize={13}>北宋与辽按年份截取；朱罗和拜占庭贯穿这个观察窗口</text>
  </>;
}

function TimeScale() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>镜头拉远，能问的问题也变了</text>
    <ArtifactWindow x={52} y={105} w={696} h={102} title="近看一年 · 决策与行动" hue="peach">
      <SlotTape x={75} y={153} cellH={34} cells={[
        {text:'使者出发',w:162,hue:'peach'}, {text:'抵达',w:162},
        {text:'谈判',w:162,hue:'yellow'}, {text:'返回',w:162},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={235} w={696} h={102} title="放到百年 · 城市与交通联系" hue="blue">
      <SlotTape x={75} y={283} cellH={34} cells={[
        {text:'港口发展',w:216,hue:'blue'}, {text:'航路变化',w:216,hue:'blue'},
        {text:'城市关系重组',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={365} w={696} h={81} title="再拉到千年 · 作物与语言的缓慢变化" hue="sage">
      <text x={400} y={419} textAnchor="middle" fontSize={15}>种植、选择、迁移和交流，在许多代人的生活中累积</text>
    </ArtifactWindow>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>拿一年政变的速度，解释千年作物变化，就会把因果压扁</text>
  </>;
}

function CoastJourney() {
  return <>
    <text x={52} y={48} fontSize={22} fontWeight={800}>走得通的距离，比直线距离更重要</text>
    <ArtifactWindow x={52} y={106} w={696} h={254} title="地中海沿岸：意大利半岛、克里特与埃及" hue="blue">
      <svg x={76} y={149} width={648} height={180} viewBox="380 158 120 60">
        <path d={mediterraneanCoast} fill="#dce7d1" stroke="#718463" strokeWidth={0.4}/>
        <polyline points="421.3,176.5 425,186 438,194 445,192 454,201" fill="none" stroke="#cf745c" strokeWidth={1}/>
        <circle cx={421.3} cy={176.5} r={1.8} fill="#f5df98" stroke="#231f1d" strokeWidth={0.4}/>
        <circle cx={445} cy={192} r={1.8} fill="#f5df98" stroke="#231f1d" strokeWidth={0.4}/>
        <circle cx={454} cy={201} r={1.8} fill="#f5df98" stroke="#231f1d" strokeWidth={0.4}/>
      </svg>
      <text x={322} y={189} textAnchor="end" fontSize={14}>意大利</text>
      <text x={436} y={243} fontSize={14}>克里特</text>
      <text x={464} y={300} fontSize={14}>埃及</text>
      <text x={400} y={347} textAnchor="middle" fontSize={13}>沿岸航行把补水、交易与避风的地点串起来</text>
    </ArtifactWindow>
    <SlotTape x={76} y={396} cellH={38} cells={[
      {text:'装货与询问风向',w:216,hue:'yellow'},
      {text:'停靠、补水与避风',w:216,hue:'sage'},
      {text:'交易后再出发',w:216,hue:'peach'},
    ]}/>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>海岸的连接性，会让地图上的边缘成为生活里的中心</text>
  </>;
}

function OceanCalendar() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>印度洋的路程，还要加上一段等待</text>
    <ArtifactWindow x={52} y={108} w={696} h={131} title="东非 — 阿拉伯半岛 — 南亚沿岸" hue="blue">
      <SlotTape x={76} y={165} cells={[
        {text:'出航',w:162,hue:'blue'}, {text:'靠岸交易',w:162,hue:'yellow'},
        {text:'等合适的风',w:162,hue:'peach'}, {text:'返航',w:162,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={285} w={335} h={141} title="只算海上航行" hue="muted">
      <Card x={78} y={324} w={283} h={68} title="距离 ÷ 船速" sub="漏掉停泊与季节" hue="muted"/>
    </DiagramZone>
    <DiagramZone x={414} y={285} w={334} h={141} title="把岸上时间算回来" hue="sage">
      <SlotTape x={434} y={329} cellH={38} cells={[
        {text:'航行',w:94,hue:'blue'}, {text:'等待',w:94,hue:'yellow'},
        {text:'交易',w:94,hue:'sage'},
      ]}/>
      <text x={581} y={405} textAnchor="middle" fontSize={13}>具体出航月份还取决于航段</text>
    </DiagramZone>
    <text x={400} y={474} textAnchor="middle" fontSize={13}>停留不是路线之外的空白，它也是商人与当地人建立关系的时间</text>
  </>;
}

function Boundaries() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一条河谷，三种关系并不重合</text>
    <text x={52} y={80} fontSize={14}>政治图的色块，装不下税粮、婚姻与市场的全部来往</text>
    <ArtifactWindow x={52} y={114} w={696} h={308} title="把地图拆成可核对的关系层" hue="paper">
      <StepBadge x={85} y={187} num={1}/>
      <SlotTape x={115} y={166} cells={[
        {text:'征收',w:112,hue:'yellow'}, {text:'官员可到达',w:242}, {text:'实际收得上税？',w:250,hue:'yellow'},
      ]}/>
      <StepBadge x={85} y={275} num={2}/>
      <SlotTape x={115} y={254} cells={[
        {text:'亲属',w:112,hue:'peach'}, {text:'通婚跨过边线',w:242}, {text:'日常往来是否延续？',w:250,hue:'peach'},
      ]}/>
      <StepBadge x={85} y={363} num={3}/>
      <SlotTape x={115} y={342} cells={[
        {text:'市场',w:112,hue:'blue'}, {text:'商贩沿河交易',w:242}, {text:'哪些村镇共用集市？',w:250,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={470} textAnchor="middle" fontSize={13}>声称拥有、持续控制、频繁联系，要用不同的证据分别画出</text>
  </>;
}

function Context() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>陶片的邻居，往往比陶片本身更重要</text>
    <DiagramZone x={52} y={112} w={410} h={310} title="没有被后人扰动的堆积" hue="paper">
      <SlotTape x={76} y={154} cellH={58} cells={[
        {text:'上层：后来的填土',w:360,hue:'sage'},
      ]}/>
      <SlotTape x={76} y={228} cellH={58} cells={[
        {text:'中层：陶片与同层灰烬',w:360,hue:'peach'},
      ]}/>
      <path d="M 100 244 L 121 240 L 138 255 L 127 271 L 104 265 Z" fill="#c89570" stroke="#231f1d" strokeWidth={1.6}/>
      <SlotTape x={76} y={302} cellH={58} cells={[
        {text:'下层：更早的居住面',w:360,hue:'yellow'},
      ]}/>
      <text x={256} y={399} textAnchor="middle" fontSize={13}>层位关系提供相对先后</text>
    </DiagramZone>
    <ArtifactWindow x={508} y={112} w={240} h={184} title="脱离现场的单件" hue="muted">
      <Card x={531} y={169} w={194} h={60} title="只有一片陶片" sub="没有可靠出土记录" hue="muted"/>
      <text x={628} y={267} textAnchor="middle" fontSize={13}>年代与用途都少了约束</text>
    </ArtifactWindow>
    <VerdictBadge x={508} y={334} ok={false} text="捡到哪里就算哪里"/>
    <text x={628} y={393} textAnchor="middle" fontSize={13}>坑穴、翻土会打乱层位</text>
    <text x={400} y={472} textAnchor="middle" fontSize={13}>先记录位置、地层和伴出物，再谈这件东西说明了什么</text>
  </>;
}

function Dating() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>两个时钟相遇，还要问它们在给谁计时</text>
    <ArtifactWindow x={52} y={112} w={310} h={177} title="记年文书" hue="yellow">
      <SlotTape x={76} y={169} cells={[
        {text:'某王',w:130,hue:'yellow'}, {text:'在位年',w:130},
      ]}/>
      <text x={207} y={251} textAnchor="middle" fontSize={14}>先核对这份记录的形成与保存</text>
    </ArtifactWindow>
    <ArtifactWindow x={438} y={112} w={310} h={177} title="同层有机样本" hue="sage">
      <SlotTape x={462} y={169} cells={[
        {text:'炭化种子',w:130,hue:'sage'}, {text:'测年范围',w:130},
      ]}/>
      <text x={593} y={251} textAnchor="middle" fontSize={14}>碳十四测的是样本，不是陶器</text>
    </ArtifactWindow>
    <Arrow points={[[207,293],[207,328],[399,328],[399,355]]}/>
    <Arrow points={[[593,293],[593,328],[399,328]]}/>
    <ArtifactWindow x={173} y={355} w={452} h={84} title="交叉核对的关键" hue="blue">
      <text x={399} y={410} textAnchor="middle" fontSize={15}>样本、文书与建筑是否属于同一次活动？</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>“在旁边发现”不能自动变成“就是它的年代”</text>
  </>;
}

function Voices() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>宫墙上的胜利，也要和厨房里的饭一起读</text>
    <ArtifactWindow x={52} y={113} w={310} h={251} title="王室铭文" hue="yellow">
      <SlotTape x={76} y={171} cells={[
        {text:'征服',w:86,hue:'yellow'}, {text:'献祭',w:86,hue:'yellow'}, {text:'功绩',w:86,hue:'yellow'},
      ]}/>
      <text x={207} y={267} textAnchor="middle" fontSize={16}>谁有资源留下自己的声音？</text>
      <text x={207} y={316} textAnchor="middle" fontSize={14}>统治者想让别人怎样记住他</text>
    </ArtifactWindow>
    <ArtifactWindow x={438} y={113} w={310} h={251} title="家屋与垃圾堆" hue="sage">
      <SlotTape x={462} y={171} cells={[
        {text:'种子',w:86,hue:'sage'}, {text:'骨骼',w:86,hue:'peach'}, {text:'陶器',w:86,hue:'blue'},
      ]}/>
      <text x={593} y={267} textAnchor="middle" fontSize={16}>谁吃了什么，又怎样劳动？</text>
      <text x={593} y={316} textAnchor="middle" fontSize={14}>日常遗存补上没有写字的人</text>
    </ArtifactWindow>
    <VerdictBadge x={65} y={401} ok={false} text="保存下来多少，就代表过去多少"/>
    <VerdictBadge x={438} y={401} ok text="用不同材料补足彼此的盲区"/>
    <text x={400} y={474} textAnchor="middle" fontSize={13}>耐久材料、识字机会与收藏选择，都会改变我们看见的过去</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-1': [{ label:'时间、空间与证据的三个可点击入口', render:(_p, select)=><Guide select={select}/> }],
  'hi-clock': [
    { label:'公元纪年与宋代年号的对应及无零年时间带', render:()=> <Calendar/> },
    { label:'公元1000年前后东亚南亚与地中海的同时代对照', render:()=> <ParallelYears/> },
    { label:'一年百年千年三种观察尺度', render:()=> <TimeScale/> },
  ],
  'hi-map': [
    { label:'地中海沿岸补给交易与避风的连续行程', render:()=> <CoastJourney/> },
    { label:'印度洋航行等待和交易组成的行程', render:()=> <OceanCalendar/> },
    { label:'征收亲属市场三个不同关系层', render:()=> <Boundaries/> },
  ],
  'hi-evidence': [
    { label:'陶片地层伴出灰烬与扰动的证据关系', render:()=> <Context/> },
    { label:'记年文书与有机样本测年的交叉核对', render:()=> <Dating/> },
    { label:'王室铭文和家庭遗存补足不同历史声音', render:()=> <Voices/> },
  ],
};

// Preserve the authored historical claims while making the navigation forecasts explicit.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-1",
    "scene": "hi-guide-1",
    "title": "导读 · 从一个问题出发",
    "isOverview": true,
    "steps": [
      {
        "title": "证据先定位，叙事才站得住",
        "lead": "把同一年、同一地点和同一份材料对齐，再开始解释。",
        "points": [
          {
            "label": "生活",
            "text": "纪年以谁为起点，会改变年份的名字。"
          },
          {
            "label": "联系",
            "text": "从地中海看世界，海岸比大陆内部更容易连成一片。"
          },
          {
            "label": "变化",
            "text": "陶片和它周围的灰烬、地层一起留下信息。"
          }
        ],
        "takeaway": "先核对材料的年代、地点和形成过程，再用它解释某个事件。",
        "anchor": "开始纪年换算"
      }
    ]
  },
  {
    "id": "hi-clock",
    "scene": "hi-clock",
    "title": "年代与时间尺度",
    "steps": [
      {
        "title": "换一把纪年尺",
        "lead": "纪年以谁为起点，会改变年份的名字。",
        "points": [
          {
            "label": "对照",
            "text": "公元纪年与王朝纪年可以指向同一年。"
          },
          {
            "label": "细节",
            "text": "跨越公元前后时，通用历史纪年没有零年。"
          }
        ],
        "takeaway": "先换算共同年代，再讨论事件先后。",
        "anchor": "并列各地时间"
      },
      {
        "title": "世界同时发生",
        "lead": "公元 1000 年，宋辽并立，印度洋港口也很忙。",
        "points": [
          {
            "label": "东亚",
            "text": "北宋建于 960 年，辽在北方长期存在。"
          },
          {
            "label": "远方",
            "text": "朱罗与拜占庭各有自己的政治时间。"
          }
        ],
        "takeaway": "把同时代并排，才不会把后知当成先见。",
        "anchor": "拉远观察镜头"
      },
      {
        "title": "时间窗要一样宽",
        "lead": "十年宫廷政变与千年作物传播，不能用同样速度讲。",
        "points": [
          {
            "label": "近看",
            "text": "一年里的决策可能改变一场战争。"
          },
          {
            "label": "远看",
            "text": "语言、饮食与耕作通常经历长期变化。"
          }
        ],
        "takeaway": "解释变化先说明时间尺度，别把缓慢积累压成某一天。",
        "anchor": "转向沿岸行程"
      }
    ]
  },
  {
    "id": "hi-map",
    "scene": "hi-map",
    "title": "空间与关系边界",
    "steps": [
      {
        "title": "把陆地转过来",
        "lead": "从地中海看世界，海岸比大陆内部更容易连成一片。",
        "points": [
          {
            "label": "航行",
            "text": "沿岸港口成为补水、交易与避风的节点。"
          },
          {
            "label": "腹地",
            "text": "山脉和沙漠使直线距离失去意义。"
          }
        ],
        "takeaway": "比较距离时，应看行程和补给点。",
        "anchor": "等风再去出海"
      },
      {
        "title": "海洋可以是街道",
        "lead": "从印度洋出发，东非、阿拉伯、南亚彼此相望。",
        "points": [
          {
            "label": "节奏",
            "text": "季风改变可航行的方向与出发时机。"
          },
          {
            "label": "节点",
            "text": "港口联系依赖商人、领航者和岸上市场。"
          }
        ],
        "takeaway": "海路历史要把风向与等风的月份一起画进来。",
        "anchor": "拆开三种边界"
      },
      {
        "title": "一块颜色装不下所有人",
        "lead": "同一片地方的征税、语言、信仰可能各有边界。",
        "points": [
          {
            "label": "权力",
            "text": "名义臣服与日常行政并不总重合。"
          },
          {
            "label": "生活",
            "text": "商人和农民的活动常跨过政治边线。"
          }
        ],
        "takeaway": "谈历史疆域时，要说清画的是控制、声称还是联系。",
        "anchor": "陶片回到地层"
      }
    ]
  },
  {
    "id": "hi-evidence",
    "scene": "hi-evidence",
    "title": "地层与证据互证",
    "steps": [
      {
        "title": "先看东西在哪里",
        "lead": "陶片和它周围的灰烬、地层一起留下信息。",
        "points": [
          {
            "label": "位置",
            "text": "封闭地层比失去出处的单件更易解释。"
          },
          {
            "label": "顺序",
            "text": "未被扰动时，下层一般早于上层。"
          }
        ],
        "takeaway": "读器物先问出土位置，再问它像什么。",
        "anchor": "让两时钟对话"
      },
      {
        "title": "两种时钟互相校准",
        "lead": "文字记年与自然科学测年，可以检查彼此的范围。",
        "points": [
          {
            "label": "材料",
            "text": "碳十四测的是合适有机样本的年代。"
          },
          {
            "label": "联系",
            "text": "木炭年代与旁边建筑年代还需论证。"
          }
        ],
        "takeaway": "用多种相互独立的证据缩小年代范围。",
        "anchor": "听见不同声音"
      },
      {
        "title": "留下来的不是全部",
        "lead": "王室碑文说胜利，家屋垃圾堆说每天吃什么。",
        "points": [
          {
            "label": "偏差",
            "text": "耐久材料、识字者与统治者更易留下声音。"
          },
          {
            "label": "补充",
            "text": "骨骼、植物遗存与居住痕迹扩展观察面。"
          }
        ],
        "takeaway": "每条结论都要能说清：谁留下材料，谁没有留下。",
        "anchor": "开始比较生活"
      }
    ]
  }
];
