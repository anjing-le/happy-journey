import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

const asiaCoast='M584.0,240.8L583.4,240.8L583.2,243.3L582.7,245.0L580.8,245.0L580.3,243.9L580.5,241.5L579.7,240.3L579.1,237.6L578.8,234.8L578.0,232.9L576.8,234.0L574.7,235.6L572.5,234.9L573.1,232.1L572.8,230.0L571.3,227.4L569.2,224.5L568.6,223.3L567.4,219.8L565.7,219.7L565.3,221.9L561.5,222.2L559.2,222.6L559.3,224.3L558.4,225.7L555.7,227.2L553.7,229.8L552.3,231.2L550.4,232.7L547.9,235.1L546.4,236.9L546.8,239.9L546.9,241.7L546.1,243.9L546.1,245.0L538.2,245.0L537.9,244.5L537.0,242.3L536.5,239.5L536.2,238.1L534.5,235.0L533.7,230.7L533.2,227.8L533.2,225.1L532.8,222.9L530.2,224.3L528.9,224.0L526.5,221.3L527.3,220.5L524.6,217.7L523.3,217.1L522.7,215.5L521.3,213.8L517.9,214.2L514.9,214.3L512.4,214.6L508.9,213.9L506.9,213.4L504.8,213.1L504.0,210.3L501.7,210.3L499.9,211.4L497.6,210.7L495.8,208.9L494.0,208.3L492.8,206.2L491.4,203.2L489.3,202.8L488.3,206.8L489.0,208.7L491.5,210.9L492.6,213.7L493.1,212.5L494.2,214.3L493.8,215.6L495.9,216.6L497.5,216.7L499.8,215.2L501.2,213.8L502.4,212.4L503.0,214.9L503.8,216.5L504.8,217.3L506.2,217.6L508.1,219.3L508.6,222.1L506.8,225.0L505.5,228.1L503.4,229.2L497.8,233.4L495.6,234.1L493.4,236.9L490.4,237.9L488.8,239.5L486.3,240.4L485.2,240.9L483.6,241.0L479.2,242.6L478.7,241.3L478.8,240.0L478.1,237.7L478.0,237.4L478.0,242.9L479.1,245.0L478.0,245.0L478.0,175.0L584.0,175.0Z';
const hajjCoast='M462.8,190.7L461.6,191.7L459.9,193.2L461.1,191.4L462.8,190.7ZM442.8,190.7L443.8,191.4L445.2,191.3L446.6,191.5L444.7,192.4L442.5,191.6L442.8,190.7ZM492.0,204.5L491.4,203.2L489.3,202.8L488.3,206.8L489.0,208.7L491.5,210.9L492.0,212.2L492.0,237.4L490.4,237.9L488.8,239.5L486.3,240.4L485.2,240.9L483.6,241.0L479.2,242.6L478.7,241.3L478.8,240.0L478.1,237.7L476.0,230.9L475.0,229.0L474.5,227.2L473.3,225.6L471.2,223.1L471.0,221.5L471.1,220.2L470.0,217.7L469.2,216.8L467.6,215.1L467.2,213.4L465.9,211.2L464.8,209.4L463.8,207.9L463.2,206.6L462.5,207.2L462.0,208.4L460.2,207.1L458.9,203.8L459.4,206.4L460.6,208.7L462.0,212.2L462.6,213.4L463.2,214.7L464.9,217.2L464.6,219.0L466.7,221.0L467.6,223.7L467.5,226.4L468.2,229.1L469.9,230.5L470.9,233.1L471.4,235.2L472.5,236.3L475.0,238.4L476.0,239.7L477.0,241.0L480.4,247.5L483.0,246.9L485.0,246.7L486.6,246.0L492.0,245.9L492.0,250.9L491.3,252.8L490.8,254.0L430.0,254.0L430.0,200.9L432.4,201.8L434.3,202.9L436.1,201.3L435.7,199.6L436.2,198.5L437.6,197.4L438.8,197.1L441.3,197.6L445.1,199.2L448.0,199.9L449.7,200.5L451.5,201.2L453.8,200.8L456.2,200.0L457.5,200.3L458.0,201.4L459.9,201.2L461.3,201.3L463.5,197.1L464.5,194.7L465.4,193.1L465.3,191.3L465.1,190.0L492.0,190.0Z';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>相隔很远的人，为什么仍觉得属于同一个共同体？</text>
    <text x={52} y={81} fontSize={14}>信仰不只在教义里，也在一场祭宴、一份译稿和一段旅途里</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="先找到参与者，再追踪他们如何联系" hue="yellow">
      <SlotTape x={76} y={166} cells={[
        {text:'当地的祭祀与供养',w:216,hue:'yellow'},
        {text:'跨语言的文本与图像',w:216,hue:'peach'},
        {text:'走向圣地的道路与接待',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="同一次仪式，王与普通人会在意同一件事吗？" sub="王权秩序、寺庙经济与私人祈愿" hue="yellow" active onClick={()=>select?.('hi-ritual')}/>
    <Card x={52} y={353} w={335} h={93} title="一个新词，怎样变成当地人懂的思想？" sub="僧人、商人、译者与供养者" hue="peach" onClick={()=>select?.('hi-belief-roads')}/>
    <Card x={414} y={353} w={334} h={93} title="同去圣地，为什么仍可能彼此竞争？" sub="朝觐道路、互助与政治关系" hue="sage" onClick={()=>select?.('hi-pilgrimage')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>共同信仰可以提供联系，但不会抹去地方差异与权力冲突</text>
  </>;
}

function Festival() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一场祭宴到来之前，粮食与劳动已经开始流动</text>
    <ArtifactWindow x={52} y={110} w={696} h={304} title="古代寺庙周围：供养、储藏与公共聚会" hue="yellow">
      <DiagramZone x={76} y={162} w={188} h={177} title="田野与家户" hue="sage">
        <path d="M 99 252 Q 168 223 241 252 M99 278 Q168 249 241 278 M99 304 Q168 275 241 304" fill="none" stroke="#788d63" strokeWidth={3}/>
        <text x={170} y={210} textAnchor="middle" fontSize={15}>收成与劳动时间</text>
      </DiagramZone>
      <DiagramZone x={302} y={162} w={196} h={177} title="寺庙的储藏与人员" hue="peach">
        <SlotTape x={318} y={214} cellH={39} cells={[{text:'谷物',w:80,hue:'yellow'},{text:'供物',w:80,hue:'peach'}]}/>
        <text x={400} y={300} textAnchor="middle" fontSize={14}>管理、制作与日常供养</text>
      </DiagramZone>
      <DiagramZone x={536} y={162} w={188} h={177} title="聚会与祭宴" hue="blue">
        <ellipse cx={630} cy={259} rx={64} ry={28} fill="#e7cba6" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={630} cy={252} rx={28} ry={9} fill="#f2e3bb" stroke="#231f1d"/>
        <text x={630} y={311} textAnchor="middle" fontSize={14}>仪式把人聚到一起</text>
      </DiagramZone>
      <Arrow points={[[268,250],[298,250]]}/>
      <Arrow points={[[502,250],[532,250]]}/>
      <text x={400} y={387} textAnchor="middle" fontSize={14}>节庆既划出共同时间，也需要土地、雇工、物资与组织</text>
    </ArtifactWindow>
    <text x={400} y={454} textAnchor="middle" fontSize={15}>谁来供养、谁来劳动、谁能参加，会改变仪式在人们生活中的分量</text>
  </>;
}

function EarPrayer() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>王的纪念物之外，一只石耳也在请求神灵倾听</text>
    <ArtifactWindow x={52} y={111} w={327} h={301} title="古埃及：王权与神圣秩序" hue="yellow">
      <path d="M 152 345 V 193 L173 167 L194 193 V345 Z" fill="#dac28b" stroke="#231f1d" strokeWidth={2}/>
      <path d="M 218 345 V 193 L239 167 L260 193 V345 Z" fill="#dac28b" stroke="#231f1d" strokeWidth={2}/>
      <path d="M141 345 H271 M156 222 H190 M222 222 H256" stroke="#231f1d" strokeWidth={3}/>
      <text x={215} y={378} textAnchor="middle" fontSize={14}>公共纪念物表达王的理想角色</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={301} title="约前 1300～1200 年：石制耳模型" hue="peach">
      <path d="M563 337 C527 308 530 228 553 195 C577 161 634 181 635 226 C639 257 607 267 607 302 C609 334 583 350 563 337 Z" fill="#d9c4a4" stroke="#231f1d" strokeWidth={3}/>
      <path d="M562 290 C550 250 558 208 583 208 C618 211 611 242 586 253 L585 291 C602 309 578 328 569 311" fill="none" stroke="#74644d" strokeWidth={3}/>
      <text x={584} y={378} textAnchor="middle" fontSize={14}>耳形供物把“听见祈愿”变成实物</text>
    </ArtifactWindow>
    <text x={400} y={450} textAnchor="middle" fontSize={15}>同一个信仰世界，既有统治的公共表达，也有个人与家庭的愿望</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>耳模型指向倾听祈祷；不能仅凭耳形，就把它认定为某次治病的记录</text>
  </>;
}

function Motives() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>人们聚到同一处，带来的愿望未必相同</text>
    <DiagramZone x={52} y={111} w={696} h={304} title="仪式场所里的不同位置" hue="yellow">
      <ArtifactWindow x={78} y={161} w={298} h={99} title="家户的日常忧虑" hue="peach">
        <text x={227} y={224} textAnchor="middle" fontSize={15}>健康、收成、亲人和生活的安稳</text>
      </ArtifactWindow>
      <ArtifactWindow x={424} y={161} w={298} h={99} title="公共活动里的交往" hue="sage">
        <text x={573} y={224} textAnchor="middle" fontSize={15}>相识、交换消息、确认彼此的身份</text>
      </ArtifactWindow>
      <SlotTape x={104} y={307} cellH={44} cells={[
        {text:'小护符与私人祈愿',w:296,hue:'peach'},
        {text:'供养、聚会与地方关系',w:296,hue:'sage'},
      ]}/>
      <text x={400} y={388} textAnchor="middle" fontSize={14}>出席同一场活动，不等于对仪式有同一套理解</text>
    </DiagramZone>
    <text x={400} y={454} textAnchor="middle" fontSize={15}>从参与者的位置出发，才能看到信仰怎样进入生活，而不只进入碑文</text>
  </>;
}

function BuddhistRoad() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>佛教东传，需要沿途有人停留、学习和供养</text>
    <ArtifactWindow x={52} y={111} w={696} h={305} title="南亚—中亚绿洲—东亚：交往网络中的若干节点" hue="blue">
      <svg x={86} y={158} width={628} height={223} viewBox="478 175 106 70">
        <path d={asiaCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.35}/>
        <path d="M552.5 215.4 L540 201 L547 187.5 L574 180.7 L578 191" fill="none" stroke="#a88758" strokeWidth={1.2} strokeDasharray="2 1.5"/>
        <circle cx={552.5} cy={215.4} r={1.2} fill="#a77754"/><circle cx={547} cy={187.5} r={1.2} fill="#a77754"/>
        <circle cx={574} cy={180.7} r={1.2} fill="#a77754"/><circle cx={578} cy={191} r={1.2} fill="#a77754"/>
      </svg>
      <text x={459} y={313} textAnchor="middle" fontSize={13}>南亚</text>
      <text x={431} y={213} textAnchor="middle" fontSize={13}>于阗</text>
      <text x={571} y={166} textAnchor="middle" fontSize={13}>敦煌</text>
      <text x={620} y={221} textAnchor="middle" fontSize={13}>东亚诸城</text>
      <text x={183} y={200} textAnchor="middle" fontSize={13}>僧人 · 商人 · 译者</text>
      <text x={400} y={401} textAnchor="middle" fontSize={13}>绿洲、寺院与城市让旅人获得住宿、学习和继续上路的条件</text>
    </ArtifactWindow>
    <text x={400} y={453} textAnchor="middle" fontSize={15}>图像和经典随人移动，也在新的语言与供养关系中被重新理解</text>
  </>;
}

function Translation() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>遇到没有现成对应的词，译者必须作选择</text>
    <ArtifactWindow x={52} y={111} w={696} h={119} title="梵语 buddha：同一个概念，可以保留读音，也可以解释含义" hue="yellow">
      <SlotTape x={76} y={168} cells={[
        {text:'buddha',w:216,hue:'paper'},
        {text:'佛陀 · 保留读音',w:216,hue:'peach'},
        {text:'觉者 · 解释含义',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={278} w={696} h={148} title="译经不是一个人换一遍字" hue="blue">
      <StepBadge x={92} y={347} num={1}/>
      <ArtifactWindow x={119} y={320} w={154} h={77} title="口授与讲解" hue="paper"/>
      <StepBadge x={320} y={347} num={2}/>
      <ArtifactWindow x={347} y={320} w={154} h={77} title="笔录与遣词" hue="paper"/>
      <StepBadge x={548} y={347} num={3}/>
      <ArtifactWindow x={575} y={320} w={147} h={77} title="讨论与校勘" hue="paper"/>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>音译与义释是不同选择，不是先后必经的三个翻译阶段</text>
  </>;
}

function LocalReception() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一座洞窟怎样建起来，也影响它讲给谁听</text>
    <ArtifactWindow x={52} y={111} w={398} h={302} title="敦煌：图像、文字与供养者同处一个空间" hue="peach">
      <path d="M101 350 V240 C101 159 401 159 401 240 V350 Z" fill="#e5c7ad" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={251} cy={222} rx={29} ry={32} fill="#f4e4bb" stroke="#231f1d" strokeWidth={2}/>
      <path d="M251 246 Q205 270 211 313 H291 Q297 270 251 246Z" fill="#b1c5b3" stroke="#231f1d" strokeWidth={2}/>
      <SlotTape x={114} y={326} cellH={33} cells={[{text:'供养者的位置与题记',w:274,hue:'yellow'}]}/>
      <text x={251} y={392} textAnchor="middle" fontSize={13}>建造与修缮，需要具体的人持续投入</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={302} title="来到当地以后" hue="sage">
      <text x={623} y={188} textAnchor="middle" fontSize={15}>当地语言怎样解释？</text>
      <text x={623} y={255} textAnchor="middle" fontSize={15}>谁出资、谁获得声望？</text>
      <text x={623} y={322} textAnchor="middle" fontSize={15}>哪些做法被接受或争论？</text>
      <text x={623} y={391} textAnchor="middle" fontSize={13}>传播同时也是选择和改造</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>供养题记与图像要放回当地社会，不能只按一条思想路线解释全部变化</text>
  </>;
}

function PilgrimRoad() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>从开罗走向麦加，圣地之间还隔着许多口井</text>
    <ArtifactWindow x={52} y={111} w={696} h={302} title="埃及朝觐陆路：绕过红海北端，再沿阿拉伯半岛西侧南下" hue="blue">
      <svg x={76} y={157} width={430} height={230} viewBox="430 190 62 64">
        <path d={hajjCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.3}/>
        <path d="M456.98 201 L461 201 L463.5 204.4 L465 211 L466.5 217 L470.9 223" fill="none" stroke="#a77754" strokeWidth={1} strokeDasharray="2 1"/>
        <circle cx={456.98} cy={201} r={1}/><circle cx={463.5} cy={204.4} r={1}/><circle cx={470.9} cy={223} r={1}/>
      </svg>
      <text x={250} y={185} fontSize={13}>开罗</text>
      <text x={318} y={202} fontSize={13}>亚喀巴</text>
      <text x={365} y={291} fontSize={13}>麦加</text>
      <text x={241} y={329} fontSize={14}>红海</text>
      <SlotTape x={522} y={174} cellH={40} cells={[{text:'商队与沿途补给站',w:202,hue:'yellow'}]}/>
      <SlotTape x={522} y={251} cellH={40} cells={[{text:'饮水、食物与护送',w:202,hue:'peach'}]}/>
      <text x={623} y={356} textAnchor="middle" fontSize={14}>目的相同，路途条件仍有差别</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>信仰提供远行的理由，补给、费用与沿途政治安排决定能否走完</text>
  </>;
}

function Hospitality() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一处接待设施，把远方来客接进当地生活</text>
    <DiagramZone x={52} y={110} w={696} h={305} title="旅途中的食宿、学习与互助，需要有人持续供养" hue="sage">
      <ArtifactWindow x={80} y={162} w={194} h={174} title="饮水与食物" hue="yellow">
        <path d="M137 229 Q177 209 217 229 L206 293 H148 Z" fill="#d5b38d" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={177} cy={229} rx={40} ry={11} fill="#b6d4da" stroke="#231f1d" strokeWidth={2}/>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={162} w={194} h={174} title="歇脚与住宿" hue="paper">
        <SlotTape x={323} y={229} cellH={45} cells={[{text:'住处',w:77,hue:'peach'},{text:'铺位',w:77,hue:'yellow'}]}/>
      </ArtifactWindow>
      <ArtifactWindow x={526} y={162} w={194} h={174} title="讲学与问路" hue="blue">
        <path d="M556 239 Q589 226 623 239 Q657 226 690 239 V289 Q657 276 623 289 Q589 276 556 289Z M623 239V289" fill="#f7efda" stroke="#231f1d" strokeWidth={2}/>
      </ArtifactWindow>
      <text x={400} y={383} textAnchor="middle" fontSize={14}>捐赠、地方组织与管理者，决定设施能服务谁、能维持多久</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>有共同身份可以增加求助机会，但安全、费用和资格仍可能挡住一部分人</text>
  </>;
}

function SharedNotIdentical() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>共同信仰是一条联系，不能代替所有政治关系</text>
    <ArtifactWindow x={52} y={111} w={696} h={128} title="同一位旅人，可能同时处在几套关系中" hue="yellow">
      <SlotTape x={76} y={168} cells={[
        {text:'信仰与朝圣',w:162,hue:'yellow'},
        {text:'地方与家族',w:162,hue:'sage'},
        {text:'生意与担保',w:162,hue:'blue'},
        {text:'政权与税赋',w:162,hue:'peach'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={290} w={327} h={137} title="有共同信仰的人之间" hue="peach">
      <text x={215} y={349} textAnchor="middle" fontSize={15}>仍可能争夺统治、资源与解释权</text>
      <text x={215} y={399} textAnchor="middle" fontSize={14}>共享圣地，不等于没有政治边界</text>
    </DiagramZone>
    <DiagramZone x={421} y={290} w={327} h={137} title="不同信仰的人之间" hue="sage">
      <text x={584} y={349} textAnchor="middle" fontSize={15}>仍可能交易、翻译和共同居住</text>
      <text x={584} y={399} textAnchor="middle" fontSize={14}>具体利益与地方安排同样重要</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>解释合作或冲突，要追踪具体的人、机构与争夺对象，而不是只看宗教标签</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-9':[{label:'仪式译经与朝圣的问题导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-ritual':[
    {label:'寺庙供养储藏祭宴与共同时间',render:()=> <Festival/>},
    {label:'古埃及王权纪念物与前1300至1200年个人祈愿耳模型',render:()=> <EarPrayer/>},
    {label:'公共仪式中的个人愿望与社会交往',render:()=> <Motives/>},
  ],
  'hi-belief-roads':[
    {label:'南亚中亚绿洲敦煌与东亚的佛教传播节点',render:()=> <BuddhistRoad/>},
    {label:'buddha佛陀觉者的翻译选择与译经协作',render:()=> <Translation/>},
    {label:'敦煌洞窟图像题记供养与地方接受',render:()=> <LocalReception/>},
  ],
  'hi-pilgrimage':[
    {label:'开罗经红海北端走向麦加的朝觐陆路与饮水补给',render:()=> <PilgrimRoad/>},
    {label:'旅途接待设施中的饮水食宿与讲学',render:()=> <Hospitality/>},
    {label:'信仰联系与政治竞争跨信仰合作并存',render:()=> <SharedNotIdentical/>},
  ],
};

// Prose and next-step previews are authored alongside the historical drawings.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-9",
    "scene": "hi-guide-9",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "共同体靠仪式、组织与往来维系",
        "lead": "从祭宴、译经与朝圣，看共同体如何维持联系。",
        "points": [
          {
            "label": "生活",
            "text": "祭祀、农时与公共聚会常彼此交织。"
          },
          {
            "label": "联系",
            "text": "僧人、商旅和译者把佛教带向中亚与东亚。"
          },
          {
            "label": "变化",
            "text": "伊斯兰朝觐把相距遥远的信徒联系起来。"
          }
        ],
        "takeaway": "研究信仰的影响，同时追踪供养、翻译、朝圣等活动，以及参与者的不同诉求。",
        "anchor": "节庆怎样聚人"
      }
    ]
  },
  {
    "id": "hi-ritual",
    "scene": "hi-ritual",
    "title": "仪式与个人祈愿",
    "steps": [
      {
        "title": "节庆让一年有了节点",
        "lead": "祭祀、农时与公共聚会常彼此交织。",
        "points": [
          {
            "label": "组织",
            "text": "庙宇可能拥有土地、雇工和储藏。"
          },
          {
            "label": "参与",
            "text": "捐献、劳动与祭宴建立社会联系。"
          }
        ],
        "takeaway": "宗教机构也在分配资源，不能只研究教义。",
        "anchor": "石耳请求倾听"
      },
      {
        "title": "王权之外也有个人祈愿",
        "lead": "纪念物表达公共秩序，耳形供物指向私人求助。",
        "points": [
          {
            "label": "公共",
            "text": "王室借仪式与纪念物表达理想秩序。"
          },
          {
            "label": "个人",
            "text": "耳模型体现祈愿得到倾听的期待。"
          }
        ],
        "takeaway": "把公共宣示和日常诉求分别寻找材料，再看它们怎样相连。",
        "anchor": "参与者的愿望"
      },
      {
        "title": "参加者并不只有一个动机",
        "lead": "祈雨、治病、结交与表达身份可同时发生。",
        "points": [
          {
            "label": "个人",
            "text": "小型护符和家庭神龛保留私人需求。"
          },
          {
            "label": "集体",
            "text": "公共仪式会反复协商谁属于共同体。"
          }
        ],
        "takeaway": "不要把参加同一仪式的人写成想法完全一致。",
        "anchor": "思想走向远方"
      }
    ]
  },
  {
    "id": "hi-belief-roads",
    "scene": "hi-belief-roads",
    "title": "思想怎样跨语言",
    "steps": [
      {
        "title": "佛教经过许多中间站",
        "lead": "僧人、商旅和译者把佛教带向中亚与东亚。",
        "points": [
          {
            "label": "路径",
            "text": "绿洲寺院与城市提供落脚和学习地点。"
          },
          {
            "label": "变化",
            "text": "图像与语言在不同地方重新表达。"
          }
        ],
        "takeaway": "思想传播要追踪组织、翻译与当地接受。",
        "anchor": "译者怎样选择"
      },
      {
        "title": "一个词可能没有现成对应",
        "lead": "译者需要在新语言里解释概念，并形成新词汇。",
        "points": [
          {
            "label": "协作",
            "text": "口授、笔录与校勘可以由多人完成。"
          },
          {
            "label": "选择",
            "text": "译词会影响后来的人怎样理解思想。"
          }
        ],
        "takeaway": "跨文化知识的变化，要从具体译法和使用场景找证据。",
        "anchor": "当地怎样接受"
      },
      {
        "title": "接受者会选择和争论",
        "lead": "同一传统在不同社会形成不同实践。",
        "points": [
          {
            "label": "条件",
            "text": "统治支持、地方习惯和竞争者影响发展。"
          },
          {
            "label": "回应",
            "text": "信徒、批评者与改革者共同改变传统。"
          }
        ],
        "takeaway": "传播不是完整复制，要把接受者写成主动的人。",
        "anchor": "踏上朝觐道路"
      }
    ]
  },
  {
    "id": "hi-pilgrimage",
    "scene": "hi-pilgrimage",
    "title": "朝圣与共同关系",
    "steps": [
      {
        "title": "道路通向共同的圣地",
        "lead": "伊斯兰朝觐把相距遥远的信徒联系起来。",
        "points": [
          {
            "label": "行程",
            "text": "道路、港口与商队支撑长途移动。"
          },
          {
            "label": "相遇",
            "text": "旅行者交换消息、商品与学习机会。"
          }
        ],
        "takeaway": "研究朝圣网络，要同时看信仰目标与交通条件。",
        "anchor": "旅途怎样求助"
      },
      {
        "title": "跨区域信仰创造互助机会",
        "lead": "慈善、住宿与教学机构帮助陌生人停留。",
        "points": [
          {
            "label": "支持",
            "text": "捐赠和地方权力维持相关设施。"
          },
          {
            "label": "边界",
            "text": "安全、费用与身份影响谁能到达。"
          }
        ],
        "takeaway": "共同信仰提供联系，也需要具体资源维持。",
        "anchor": "同信仍有分歧"
      },
      {
        "title": "宗教认同没有消除政治竞争",
        "lead": "同信者之间也会争夺权力、解释和资源。",
        "points": [
          {
            "label": "差别",
            "text": "教派、地方传统与统治利益并不总一致。"
          },
          {
            "label": "共处",
            "text": "不同信仰之间也存在交易、翻译与邻里生活。"
          }
        ],
        "takeaway": "不能按宗教标签直接推断战争与和平。",
        "anchor": "绿洲串起道路"
      }
    ]
  }
];
