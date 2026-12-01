import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

const mongolCoast='M622.4,229.4L623.6,230.0L624.6,232.5L624.5,233.0L620.2,233.0L620.7,231.4L621.3,229.4L622.4,229.4ZM602.2,229.0L600.6,230.1L599.1,229.4L599.1,227.4L600.0,226.4L602.0,225.8L602.6,227.7L602.2,229.0ZM622.2,219.7L621.4,221.6L620.4,219.7L620.2,218.0L621.3,215.8L622.8,214.1L623.3,216.1L622.2,219.7ZM646.9,194.2L646.1,196.3L643.9,197.4L642.7,196.8L643.8,194.4L645.6,193.7L646.9,194.2ZM650.0,194.8L649.1,195.7L647.8,194.8L647.7,193.2L644.5,193.7L642.4,194.7L640.2,194.8L642.1,196.4L640.9,200.2L639.7,201.2L638.8,200.3L639.2,198.3L638.1,197.6L637.3,196.1L639.1,195.4L640.0,194.0L641.9,192.8L643.2,191.3L646.9,190.6L648.8,191.1L650.0,188.7ZM650.0,143.0L650.0,146.3L647.8,147.9L650.0,148.1L650.0,170.4L648.5,172.0L647.4,173.4L644.9,174.7L642.6,173.6L640.1,175.3L637.9,179.0L634.7,180.9L635.4,184.1L637.0,186.8L637.4,188.2L637.4,190.8L636.7,192.1L635.1,192.5L633.6,193.4L631.9,193.6L631.7,192.4L632.1,190.7L631.3,188.4L632.6,188.0L631.4,186.1L629.9,182.4L625.3,181.8L623.9,182.9L621.9,183.5L622.9,182.4L624.0,180.0L623.0,178.9L621.4,179.7L619.3,181.2L618.2,182.7L616.4,182.8L615.5,183.8L616.4,185.4L617.9,185.7L619.5,187.4L621.5,185.8L623.1,186.7L624.6,187.9L622.0,188.5L621.2,189.7L619.4,190.9L618.4,192.5L620.4,193.7L621.1,195.9L622.3,198.0L623.5,199.7L623.5,201.4L622.3,202.0L622.8,203.2L623.8,203.9L623.6,205.7L623.1,207.5L620.7,210.1L619.2,213.1L617.5,215.8L615.0,217.8L612.4,219.7L610.4,220.0L609.2,221.0L607.6,221.4L605.0,222.5L603.0,222.9L602.4,225.2L600.9,223.7L598.9,222.1L595.6,224.4L594.0,226.6L593.6,228.1L595.0,230.5L596.5,233.0L578.0,233.0L578.0,232.9L577.9,233.0L572.9,233.0L573.1,232.1L572.8,230.0L571.3,227.4L569.2,224.5L568.6,223.3L567.4,219.8L565.7,219.7L565.3,221.9L561.5,222.2L559.2,222.6L559.3,224.3L558.4,225.7L555.7,227.2L553.7,229.8L552.3,231.2L550.4,232.7L550.1,233.0L534.1,233.0L533.7,230.7L533.2,227.8L533.2,225.1L532.8,222.9L530.2,224.3L528.9,224.0L526.5,221.3L527.3,220.5L524.6,217.7L523.3,217.1L522.7,215.5L521.3,213.8L517.9,214.2L514.9,214.3L512.4,214.6L508.9,213.9L506.9,213.4L504.8,213.1L504.0,210.3L501.7,210.3L499.9,211.4L497.6,210.7L495.8,208.9L494.0,208.3L492.8,206.2L491.4,203.2L489.3,202.8L488.3,206.8L489.0,208.7L491.5,210.9L492.6,213.7L493.1,212.5L494.2,214.3L493.8,215.6L495.9,216.6L497.5,216.7L499.8,215.2L501.2,213.8L502.4,212.4L503.0,214.9L503.8,216.5L504.8,217.3L506.2,217.6L508.1,219.3L508.6,222.1L506.8,225.0L505.5,228.1L503.4,229.2L498.3,233.0L480.0,233.0L480.0,143.0Z';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>新武器到了，为什么战争仍不能只看谁的兵器更强？</text>
    <text x={52} y={81} fontSize={14}>沿粮车、作坊、军费和驿道，把军事力量接回它依赖的社会</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="从打得到，追到打得久与管得住" hue="peach">
      <SlotTape x={76} y={166} cells={[
        {text:'补给让军队到场',w:216,hue:'yellow'},
        {text:'组织让技术持续可用',w:216,hue:'peach'},
        {text:'地方合作支撑长期统治',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="粮食和牧草断了，机动优势还能维持多久？" sub="行军、骑兵与占领之后的负担" hue="yellow" active onClick={()=>select?.('hi-army')}/>
    <Card x={52} y={353} w={335} h={93} title="买来一门炮，为什么还不算有了战斗力？" sub="制造、运输、训练与持续军费" hue="peach" onClick={()=>select?.('hi-gunpowder')}/>
    <Card x={414} y={353} w={334} h={93} title="征服之后，旧道路与旧机构去了哪里？" sub="蒙古诸汗国的联系、阻断与适应" hue="sage" onClick={()=>select?.('hi-reorder')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>战场胜利与长期统治，是两件需要分别解释的事</text>
  </>;
}

function Supply() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>军队能走到哪里，先看粮车和饮水能跟到哪里</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="战场之外的持续流量：军人、马匹与随军人员每天都要消耗物资" hue="yellow">
      <ArtifactWindow x={78} y={163} w={194} h={169} title="田野与居民" hue="sage">
        <SlotTape x={96} y={221} cellH={41} cells={[{text:'采购或征发',w:158,hue:'yellow'}]}/>
        <text x={175} y={306} textAnchor="middle" fontSize={13}>粮食也来自家庭的生计</text>
      </ArtifactWindow>
      <path d="M328 265H466L449 224H345Z M353 265V292 M435 265V292" fill="#d6bd93" stroke="#231f1d" strokeWidth={3}/>
      <circle cx={353} cy={292} r={17} fill="#e8d9bd" stroke="#231f1d" strokeWidth={3}/><circle cx={435} cy={292} r={17} fill="#e8d9bd" stroke="#231f1d" strokeWidth={3}/>
      <text x={397} y={189} textAnchor="middle" fontSize={15}>道路、水源与季节</text>
      <text x={397} y={332} textAnchor="middle" fontSize={13}>运输本身也消耗人畜与粮食</text>
      <ArtifactWindow x={526} y={163} w={194} h={169} title="前方营地" hue="peach">
        <SlotTape x={544} y={221} cellH={41} cells={[{text:'每日反复补充',w:158,hue:'peach'}]}/>
        <text x={623} y={306} textAnchor="middle" fontSize={13}>士兵、马匹与随军人员</text>
      </ArtifactWindow>
      <Arrow points={[[276,250],[318,250]]}/><Arrow points={[[472,250],[522,250]]}/>
      <text x={400} y={387} textAnchor="middle" fontSize={14}>途中越远、耗损越多，能够维持的军队与行动时间就越受约束</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>动员的成本不只在军营：道路沿线的居民也可能承担征发、运输和供应</text>
  </>;
}

function Cavalry() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>骑兵的速度，背后是一整套马匹、草场与训练</text>
    <DiagramZone x={52} y={111} w={696} h={303} title="草原机动的条件与适用环境" hue="sage">
      <ArtifactWindow x={78} y={163} w={299} h={181} title="能够连续行动的资源" hue="yellow">
        <path d="M111 270 L126 241 L154 239 L161 218 L176 224 L179 250 L171 273 L165 297 M126 266 L119 297 M153 266L147 297 M111 254L101 246" fill="#b99771" stroke="#231f1d" strokeWidth={2}/>
        <path d="M198 270 L213 241 L241 239 L248 218 L263 224 L266 250 L258 273 L252 297 M213 266 L206 297 M240 266L234 297 M198 254L188 246" fill="#dfc49e" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={324} cy={276} rx={28} ry={13} fill="#b8d3db" stroke="#231f1d" strokeWidth={2}/>
        <text x={227} y={328} textAnchor="middle" fontSize={13}>换乘马匹与沿途水草，缺一不可</text>
      </ArtifactWindow>
      <ArtifactWindow x={423} y={163} w={299} h={181} title="环境改变，优势也会改变" hue="peach">
        <SlotTape x={441} y={221} cellH={42} cells={[
          {text:'崎岖与湿热',w:131,hue:'peach'},{text:'城墙与围困',w:131,hue:'paper'},
        ]}/>
        <text x={572} y={315} textAnchor="middle" fontSize={15}>需要新的补给与攻城安排</text>
      </ArtifactWindow>
      <text x={400} y={388} textAnchor="middle" fontSize={14}>速度还需要骑射、指挥与长期协同，不只是马跑得快</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>跨地区比较军力，先固定地形、季节和任务，不能把某种兵种排成永远第一</text>
  </>;
}

function Occupation() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>胜利把战线向前推，也把供应和驻守摊得更开</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="占领之后：不只是让同一支军队继续向前走" hue="peach">
      <SlotTape x={78} y={169} cellH={40} cells={[
        {text:'后方粮秣与财源',w:194,hue:'yellow'},
        {text:'沿途道路与传信',w:225,hue:'blue'},
        {text:'各处驻守与地方供给',w:225,hue:'peach'},
      ]}/>
      <Arrow points={[[400,213],[400,251]]}/>
      <DiagramZone x={95} y={266} w={610} h={116} title="长期控制需要当地能够承接的组织" hue="sage">
        <SlotTape x={116} y={315} cellH={39} cells={[
          {text:'协商与结盟',w:189,hue:'sage'},
          {text:'征收与供应',w:189,hue:'yellow'},
          {text:'地方人员与旧机构',w:189,hue:'blue'},
        ]}/>
      </DiagramZone>
    </ArtifactWindow>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>占领点越多，兵力越分散；没有地方合作，胜利可能持续制造新的缺口</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>追问战争结果时，把“攻下了什么”与“怎样持续治理”接在一起</text>
  </>;
}

function Workshop() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>技术从中国向欧亚传播，沿途还要重新组织制造</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="火药技术不会只靠一个配方跨越地方条件" hue="yellow">
      <SlotTape x={78} y={167} cellH={42} cells={[
        {text:'原料来源与品质',w:215,hue:'sage'},
        {text:'匠人与加工经验',w:215,hue:'yellow'},
        {text:'具体任务与资源',w:215,hue:'peach'},
      ]}/>
      <StepBadge x={100} y={284} num={1}/>
      <ArtifactWindow x={130} y={255} w={241} h={106} title="当地能不能持续制造？" hue="paper">
        <text x={250} y={326} textAnchor="middle" fontSize={14}>供应、劳动与稳定的制作经验</text>
      </ArtifactWindow>
      <StepBadge x={426} y={284} num={2}/>
      <ArtifactWindow x={456} y={255} w={265} h={106} title="制成的器物是否适合任务？" hue="blue">
        <text x={588} y={326} textAnchor="middle" fontSize={14}>攻城、野战与防御的需求不同</text>
      </ArtifactWindow>
      <text x={400} y={391} textAnchor="middle" fontSize={13}>不同地方会调整火器形式、组织与使用方式，而不是复制一件永远不变的发明</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>解释传播，除了“知道了什么”，还要找“谁能制造、谁来供应、怎样使用”</text>
  </>;
}

function Bombard() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1464 年的巨型青铜炮，把运输和财政也带到城墙下</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="奥斯曼巨炮：分作两段铸造的青铜实物，体积背后是组织负担" hue="peach">
      <path d="M115 231 L405 211 L405 290 L115 271 Z" fill="#c0a36f" stroke="#231f1d" strokeWidth={3}/>
      <ellipse cx={115} cy={251} rx={20} ry={39} fill="#8f805f" stroke="#231f1d" strokeWidth={3}/>
      <ellipse cx={115} cy={251} rx={9} ry={24} fill="#3e3a30" stroke="#231f1d" strokeWidth={2}/>
      <path d="M417 213 L558 230 L558 273 L417 288Z" fill="#b69a68" stroke="#231f1d" strokeWidth={3}/>
      <path d="M176 283L163 316H225L212 280 M455 285L442 316H504L491 282" fill="#9c8261" stroke="#231f1d" strokeWidth={2}/>
      <path d="M398 219V283 M409 219V283" stroke="#231f1d" strokeWidth={2} strokeDasharray="4 3"/>
      <text x={329} y={186} textAnchor="middle" fontSize={14}>巨大的金属铸件，需要原料、匠人与运输</text>
      <text x={617} y={228} textAnchor="middle" fontSize={14}>城防也会调整</text>
      <text x={617} y={274} textAnchor="middle" fontSize={13}>工事、阵地与守备</text>
      <SlotTape x={93} y={347} cellH={39} cells={[
        {text:'铸造',w:153,hue:'yellow'},{text:'弹药',w:153,hue:'peach'},
        {text:'运输',w:153,hue:'sage'},{text:'训练',w:153,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>这门炮铸于 1464 年，不能放进 1453 年围城；重炮效果也要结合当时攻防体系</text>
  </>;
}

function RecurringCost() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一门炮只买一次，军饷、维修和训练却要一直付</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="从一次购置到持续能力：军费把技术接进征收、信用与人员管理" hue="yellow">
      <SlotTape x={78} y={168} cellH={43} cells={[
        {text:'初次购置与部署',w:215,hue:'peach'},
        {text:'持续使用与补充',w:215,hue:'yellow'},
        {text:'维修、训练与再组织',w:215,hue:'sage'},
      ]}/>
      <DiagramZone x={78} y={263} w={644} h={118} title="每一轮行动都要重新兑现的承诺" hue="paper">
        <SlotTape x={99} y={312} cellH={39} cells={[
          {text:'向纳税者征收',w:201,hue:'yellow'},
          {text:'向债权人取得信用',w:201,hue:'blue'},
          {text:'向军人和匠人支付',w:201,hue:'peach'},
        ]}/>
      </DiagramZone>
    </ArtifactWindow>
    <text x={400} y={452} textAnchor="middle" fontSize={15}>技术改变了战场，也会改变国家向谁收钱、向谁借钱、怎样约束武装</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>不能从“拥有某种武器”直接推断持久优势；还要查持续供养它的组织</text>
  </>;
}

function MongolRegions() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>13 世纪的征服重排欧亚，后来却不是一个政治中心</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="蒙古诸汗国的区域中心：只标大致位置，不把活动范围涂成永久疆界" hue="sage">
      <svg x={76} y={156} width={648} height={235} viewBox="480 143 170 90">
        <path d={mongolCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.35}/>
        <circle cx={481} cy={163} r={2.2} fill="#d5b796"/>
        <circle cx={498} cy={199} r={2.2} fill="#dcc789"/>
        <circle cx={527} cy={180} r={2.2} fill="#b8ccdf"/>
        <circle cx={611} cy={179} r={2.2} fill="#cab8d9"/>
      </svg>
      <text x={153} y={192} fontSize={13}>钦察汗国</text><text x={201} y={286} fontSize={13}>伊儿汗国</text>
      <text x={289} y={230} fontSize={13}>察合台汗国</text><text x={509} y={258} fontSize={13}>元朝</text>
      <text x={129} y={357} fontSize={13}>一些城市、人口与田野遭受严重损失</text>
      <text x={441} y={384} fontSize={13}>人员与工艺也在不同区域间迁移</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>不同地区、不同阶段的破坏与联系并不相同，不能用“全是繁荣”或“全是毁灭”代替</text>
  </>;
}

function Paiza() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一块通行牌把旅人的身份，接上统治者的命令</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="13 世纪晚期：八思巴字铁制银嵌通行牌" hue="yellow">
      <path d="M185 190 Q185 160 215 160 Q245 160 245 190 L239 204 H191Z" fill="#8d8b82" stroke="#231f1d" strokeWidth={2}/>
      <circle cx={215} cy={274} r={81} fill="#6f706b" stroke="#231f1d" strokeWidth={3}/>
      <path d="M180 228V316 M205 224V321 M230 224V321 M253 230V313 M176 245H187 M201 264H213 M226 285H239 M249 253H261" fill="none" stroke="#d9d4c6" strokeWidth={3}/>
      <text x={215} y={391} textAnchor="middle" fontSize={13}>圆形牌身、铁与银嵌文字</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="道路保护并不是脱离政治的自由通行" hue="sage">
      <SlotTape x={445} y={173} cellH={42} cells={[{text:'身份与权威得到辨认',w:278,hue:'yellow'}]}/>
      <SlotTape x={445} y={259} cellH={42} cells={[{text:'传信、征调与部分商旅往来',w:278,hue:'blue'}]}/>
      <text x={584} y={357} textAnchor="middle" fontSize={14}>战争、征调与汗国竞争仍可阻路</text>
      <text x={584} y={394} textAnchor="middle" fontSize={13}>谁能使用、在哪里生效，要具体查</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>通行安排服务于统治和通信；不能据一块牌子就把整个时代画成处处安全</text>
  </>;
}

function Adaptation() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>换了统治者，地方仍要收税、办事与维持生活</text>
    <ArtifactWindow x={52} y={111} w={696} h={120} title="元朝与伊儿汗国：都面对地方社会，却不必采用同一套治理组合" hue="blue">
      <SlotTape x={76} y={169} cells={[
        {text:'既有官员与征收办法',w:216,hue:'yellow'},
        {text:'新统治者的人员和命令',w:216,hue:'peach'},
        {text:'地方的合作、迁移与抵抗',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={281} w={327} h={147} title="人员和工艺的跨区域移动" hue="sage">
      <text x={215} y={341} textAnchor="middle" fontSize={15}>不同地区的匠人带来新的做法</text>
      <text x={215} y={399} textAnchor="middle" fontSize={14}>织物、金工等艺术可以留下联系</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={281} w={327} h={147} title="政治与生活的地方差异" hue="peach">
      <text x={584} y={341} textAnchor="middle" fontSize={15}>旧机构可能延续，也可能被重组</text>
      <text x={584} y={399} textAnchor="middle" fontSize={14}>不同人承担的损失与机会不同</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>研究政权更替，要同时寻找被打断的生活与仍在运作的关系，再解释两者如何接合</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-12':[{label:'补给技术组织与征服后统治的问题导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-army':[
    {label:'田野居民粮车道路水源前方营地的持续供应',render:()=> <Supply/>},
    {label:'草原骑兵换乘水草训练与地形任务约束',render:()=> <Cavalry/>},
    {label:'扩张占领后兵力分散与地方供应组织',render:()=> <Occupation/>},
  ],
  'hi-gunpowder':[
    {label:'火药技术传播中的原料匠人制造与具体任务',render:()=> <Workshop/>},
    {label:'1464奥斯曼两段青铜巨炮及铸造弹药运输训练负担',render:()=> <Bombard/>},
    {label:'一次购置之后军饷维修训练与征收信用的长期成本',render:()=> <RecurringCost/>},
  ],
  'hi-reorder':[
    {label:'十三世纪之后蒙古诸汗国区域中心及不同破坏联系',render:()=> <MongolRegions/>},
    {label:'十三世纪晚期圆形八思巴字铁银嵌通行牌与政治保护范围',render:()=> <Paiza/>},
    {label:'元朝伊儿汗国地方机构工艺迁移与治理适应',render:()=> <Adaptation/>},
  ],
};

// Prose and next-step previews are authored alongside the historical drawings.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-12",
    "scene": "hi-guide-12",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "武器的力量来自供给与组织",
        "lead": "从补给、制造和征收，理解战场之外的胜负条件。",
        "points": [
          {
            "label": "生活",
            "text": "士兵、马匹与随军人员每天都需要补给。"
          },
          {
            "label": "联系",
            "text": "火药技术起于中国，并在欧亚多地逐渐传播发展。"
          },
          {
            "label": "变化",
            "text": "征服造成严重破坏，也改变了跨区域联系。"
          }
        ],
        "takeaway": "解释军事优势时，检查原料、训练、运输和持续军费能否一起支撑作战。",
        "anchor": "军队怎样补给"
      }
    ]
  },
  {
    "id": "hi-army",
    "scene": "hi-army",
    "title": "军队怎样获补给",
    "steps": [
      {
        "title": "军队走得比粮食快吗",
        "lead": "士兵、马匹与随军人员每天都需要补给。",
        "points": [
          {
            "label": "路径",
            "text": "道路、水源与季节限制行军。"
          },
          {
            "label": "运输",
            "text": "征发与采购把战争成本转移到居民身上。"
          }
        ],
        "takeaway": "评估军力先查补给与运输，再数兵器。",
        "anchor": "骑兵的后勤"
      },
      {
        "title": "机动靠一整套资源",
        "lead": "草原骑兵的速度依赖多匹马、牧草和组织。",
        "points": [
          {
            "label": "能力",
            "text": "骑射训练与协同需要长期积累。"
          },
          {
            "label": "约束",
            "text": "地形、气候和围城会改变优势。"
          }
        ],
        "takeaway": "军事优势有适用环境，不是跨地形通用的排名。",
        "anchor": "胜利新增负担"
      },
      {
        "title": "胜利会带来新的负担",
        "lead": "占领地区需要驻守、供应与地方合作。",
        "points": [
          {
            "label": "分散",
            "text": "兵力越摊越开，运输与消息越难管理。"
          },
          {
            "label": "应对",
            "text": "结盟、征税与利用旧机构成为选择。"
          }
        ],
        "takeaway": "把战场胜利和长期统治分开解释。",
        "anchor": "火器怎样落地"
      }
    ]
  },
  {
    "id": "hi-gunpowder",
    "scene": "hi-gunpowder",
    "title": "火器背后的组织",
    "steps": [
      {
        "title": "配方走出作坊",
        "lead": "火药技术起于中国，并在欧亚多地逐渐传播发展。",
        "points": [
          {
            "label": "条件",
            "text": "原料、加工与工匠决定能否稳定制造。"
          },
          {
            "label": "变化",
            "text": "火器形式随用途和当地资源演进。"
          }
        ],
        "takeaway": "技术传播要画出制造条件，别只画发明日期。",
        "anchor": "巨炮怎样到场"
      },
      {
        "title": "巨炮到场还需要整套攻防安排",
        "lead": "重型火炮把铸造、运输与持续供应一起带进战争。",
        "points": [
          {
            "label": "实物",
            "text": "1464年的奥斯曼青铜巨炮分两段铸造。"
          },
          {
            "label": "配合",
            "text": "兵器要与弹药、阵地、运输和人员配套。"
          }
        ],
        "takeaway": "武器效果来自攻防体系，不只来自一件器物。",
        "anchor": "军费需要持续"
      },
      {
        "title": "买得到不等于养得起",
        "lead": "持续战争需要稳定征收、信用和人员管理。",
        "points": [
          {
            "label": "组织",
            "text": "训练、军饷和维修把技术变成可持续能力。"
          },
          {
            "label": "政治",
            "text": "军事支出会改变国家与纳税者的关系。"
          }
        ],
        "takeaway": "解释军事变革，把财政与训练放到技术旁边。",
        "anchor": "欧亚重新连接"
      }
    ]
  },
  {
    "id": "hi-reorder",
    "scene": "hi-reorder",
    "title": "征服之后的网络",
    "steps": [
      {
        "title": "蒙古扩张重排欧亚",
        "lead": "征服造成严重破坏，也改变了跨区域联系。",
        "points": [
          {
            "label": "冲击",
            "text": "人口、城市与农业在不同地区遭受不同损失。"
          },
          {
            "label": "格局",
            "text": "多个蒙古汗国后来形成不同政治中心。"
          }
        ],
        "takeaway": "不能用单一繁荣或毁灭概括整个征服时代。",
        "anchor": "通行牌的权威"
      },
      {
        "title": "通行保护也有权力边界",
        "lead": "身份凭据能帮助获得保护，却不能让沿途战争消失。",
        "points": [
          {
            "label": "凭据",
            "text": "晚13世纪通行牌把持牌者接上统治权威。"
          },
          {
            "label": "范围",
            "text": "传信与征调重要，跨汗国往来仍受竞争影响。"
          }
        ],
        "takeaway": "网络安全要落到具体路段、身份和时段。",
        "anchor": "旧机构新用途"
      },
      {
        "title": "新统治者也会借用旧办法",
        "lead": "地方官员、赋税与宗教支持帮助维持征服成果。",
        "points": [
          {
            "label": "适应",
            "text": "不同区域的治理方式并不一致。"
          },
          {
            "label": "反应",
            "text": "当地人通过合作、迁移和抵抗改变局面。"
          }
        ],
        "takeaway": "研究政权更替，既找被打断的部分，也找延续的部分。",
        "anchor": "大洋连接世界"
      }
    ]
  }
];
