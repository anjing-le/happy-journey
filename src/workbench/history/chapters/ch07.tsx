import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>粮食已经收到了，远方军营为什么还会饿？</text>
    <text x={52} y={80} fontSize={14}>从家户付出的东西，追到国家实际能调动的东西</text>
    <ArtifactWindow x={52} y={113} w={696} h={115} title="征收途中，物资、劳力和记录都在改变" hue="yellow">
      <SlotTape x={76} y={167} cells={[
        {text:'田边交出的粮',w:216,hue:'sage'},
        {text:'途中运输与仓储',w:216,hue:'blue'},
        {text:'真正抵达的供给',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={265} w={696} h={57} title="从田里到仓里，数量与责任怎样交接？" sub="衡量、转运、损耗与资源分配" hue="yellow" active onClick={()=>select?.('hi-tax')}/>
    <Card x={52} y={349} w={335} h={94} title="不交硬币，就没有税和国家动员？" sub="家户的粮、钱与时间；印加轮值与结绳" hue="peach" onClick={()=>select?.('hi-labor')}/>
    <Card x={414} y={349} w={334} h={94} title="都城的命令，谁在地方替它做？" sub="波斯驿路、家户登记与地方协商" hue="blue" onClick={()=>select?.('hi-local')}/>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>征得来、保得住、送得到，不是同一项能力</text>
  </>;
}

function FromField() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>粮税离开田边以后，还有一长段路</text>
    <DiagramZone x={52} y={118} w={696} h={277} title="田地、河岸与接收仓" hue="paper">
      <ArtifactWindow x={76} y={160} w={194} h={167} title="交出物资的家户" hue="sage">
        <SlotTape x={94} y={207} cellH={41} cells={[
          {text:'估产',w:79,hue:'yellow'},{text:'征集',w:79,hue:'sage'},
        ]}/>
        <text x={173} y={293} textAnchor="middle" fontSize={14}>还要准备人手与时间</text>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={160} w={194} h={167} title="水路与转运" hue="blue">
        <path d="M 325 248 H 475 L 450 276 H 350 Z" fill="#f5df98" stroke="#231f1d" strokeWidth={2}/>
        <path d="M 322 292 Q 344 284 366 292 T 410 292 T 454 292 T 476 292" fill="none" stroke="#8eb8db" strokeWidth={3}/>
        <text x={400} y={216} textAnchor="middle" fontSize={14}>搬运、装卸与承运</text>
      </ArtifactWindow>
      <ArtifactWindow x={530} y={160} w={194} h={167} title="接收的仓库" hue="yellow">
        <SlotTape x={548} y={207} cellH={41} cells={[
          {text:'衡量',w:79,hue:'yellow'},{text:'登记',w:79,hue:'peach'},
        ]}/>
        <text x={627} y={293} textAnchor="middle" fontSize={14}>重新确认收到了什么</text>
      </ArtifactWindow>
      <Arrow points={[[274,243],[299,243]]}/>
      <Arrow points={[[501,243],[526,243]]}/>
      <text x={400} y={367} textAnchor="middle" fontSize={13}>尼罗河航运与汉代漕运，都把水路接进粮食转运，但各有自己的制度</text>
    </DiagramZone>
    <text x={400} y={444} textAnchor="middle" fontSize={15}>家户付出的，不只是账上的粮额，还有运输、等待与被占用的劳力</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>同样的名义税额，离仓远近与交付规则不同，实际负担就可能不同</text>
  </>;
}

function Warehouse() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>账上进过仓的粮，不会自动原封不动地出仓</text>
    <ArtifactWindow x={52} y={112} w={327} h={282} title="入仓时" hue="yellow">
      <SlotTape x={76} y={168} cellH={38} cells={[
        {text:'衡器核量',w:139,hue:'yellow'},{text:'交接凭据',w:139,hue:'peach'},
      ]}/>
      <DiagramZone x={76} y={246} w={278} h={101} title="当时收到的物资" hue="paper">
        <path d="M 167 271 Q 215 252 263 271 L 277 325 Q 215 343 153 325 Z" fill="#f5df98" stroke="#231f1d" strokeWidth={2}/>
      </DiagramZone>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={112} w={327} h={282} title="保管与再出仓" hue="peach">
      <SlotTape x={445} y={168} cellH={38} cells={[
        {text:'潮湿',w:92,hue:'blue'},{text:'虫鼠',w:92,hue:'peach'},{text:'搬运损耗',w:92,hue:'yellow'},
      ]}/>
      <DiagramZone x={445} y={246} w={278} h={101} title="实际还能发出的物资" hue="paper">
        <path d="M 537 271 Q 584 252 631 271 L 645 325 Q 584 343 523 325 Z" fill="#e9d7b1" stroke="#231f1d" strokeWidth={2}/><path d="M 549 283 C 565 277 570 290 583 285 S 607 289 619 283" fill="none" stroke="#8d9e71" strokeWidth={5}/><text x={584} y={312} textAnchor="middle" fontSize={13}>霉变与虫蛀</text>
      </DiagramZone>
      <text x={584} y={375} textAnchor="middle" fontSize={12}>保管条件改变可用的存粮</text>
    </ArtifactWindow>
    <text x={400} y={441} textAnchor="middle" fontSize={15}>损失究竟由仓官、承运者还是农户承担，要看交接和追责规则</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>征收记录、接收凭据与出仓记录合起来，才能看清资源去了哪里</text>
  </>;
}

function Priorities() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一座仓，可能同时面对几种紧急需要</text>
    <ArtifactWindow x={202} y={111} w={396} h={107} title="可以调配的仓储与运输" hue="yellow">
      <SlotTape x={226} y={163} cellH={34} cells={[
        {text:'存粮',w:174,hue:'yellow'},{text:'船、车与人手',w:174,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[276,222],[276,260],[161,260],[161,300]]}/>
    <Arrow points={[[400,222],[400,300]]}/>
    <Arrow points={[[524,222],[524,260],[639,260],[639,300]]}/>
    <ArtifactWindow x={52} y={304} w={218} h={115} title="都城" hue="yellow">
      <text x={161} y={370} textAnchor="middle" fontSize={15}>行政、工匠与城市供给</text>
    </ArtifactWindow>
    <ArtifactWindow x={291} y={304} w={218} h={115} title="边军" hue="peach">
      <text x={400} y={370} textAnchor="middle" fontSize={15}>驻守与持续作战</text>
    </ArtifactWindow>
    <ArtifactWindow x={530} y={304} w={218} h={115} title="灾区" hue="sage">
      <text x={639} y={370} textAnchor="middle" fontSize={15}>饥民与地方储备</text>
    </ArtifactWindow>
    <text x={400} y={453} textAnchor="middle" fontSize={15}>优先送往一处，可能挤压另一处的储备、船只或劳力</text>
    <text x={400} y={479} textAnchor="middle" fontSize={13}>采购、转运和减免，既是供给办法，也在决定压力由谁承受</text>
  </>;
}

function HouseholdYear() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>交出去的税，还可能是一家人最忙的那段时间</text>
    <SlotTape x={76} y={111} cellH={40} cells={[
      {text:'整地播种',w:162,hue:'sage'},
      {text:'看护作物',w:162,hue:'blue'},
      {text:'收割搬运',w:162,hue:'yellow'},
      {text:'储藏留种',w:162,hue:'peach'},
    ]}/>
    <ArtifactWindow x={52} y={205} w={696} h={215} title="把家户的几种义务放回劳动安排里" hue="paper">
      <SlotTape x={76} y={257} cellH={36} cells={[
        {text:'交粮或交钱',w:216,hue:'yellow'},
        {text:'劳役与兵役',w:216,hue:'peach'},
        {text:'家务与照料仍要继续',w:216,hue:'blue'},
      ]}/>
      <DiagramZone x={76} y={335} w={648} h={60} title="农忙与服役撞在一起时" hue="peach">
        <text x={400} y={374} textAnchor="middle" fontSize={15}>田里少一个人，代价可能延续到收成和下一季</text>
      </DiagramZone>
    </ArtifactWindow>
    <text x={400} y={450} textAnchor="middle" fontSize={15}>不同身份可能承担不同义务，也可能享有不同的豁免</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>合算钱、粮、役和农时，才更接近家庭实际付出的负担</text>
  </>;
}

function Khipu() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>印加结绳：动员劳动，不一定先经过硬币</text>
    <ArtifactWindow x={52} y={111} w={427} h={299} title="15—16 世纪的结绳记录方式" hue="yellow">
      <path d="M 91 179 H 443" fill="none" stroke="#8d795a" strokeWidth={5}/>
      {[{x:127,y:298,c:'#c99e32'},{x:191,y:341,c:'#cf745c'},{x:255,y:310,c:'#6a9e67'},{x:319,y:353,c:'#5c93bf'},{x:383,y:318,c:'#8d795a'}].map((cord,i)=><g key={cord.x}>
        <path d={`M ${cord.x} 179 V ${cord.y}`} stroke={cord.c} strokeWidth={3} fill="none"/>
        <ellipse cx={cord.x} cy={230+i*11} rx={5} ry={8} fill={cord.c} stroke="#231f1d"/>
        <ellipse cx={cord.x} cy={cord.y-18} rx={5} ry={8} fill={cord.c} stroke="#231f1d"/>
      </g>)}
      <text x={265} y={384} textAnchor="middle" fontSize={13}>主绳、悬绳、颜色与结的位置共同保存区别</text>
    </ArtifactWindow>
    <ArtifactWindow x={527} y={111} w={221} h={299} title="家户与社群的轮值" hue="sage">
      <SlotTape x={547} y={168} cellH={38} cells={[
        {text:'劳动投入与数量记录',w:180,hue:'sage'},
      ]}/>
      <text x={637} y={261} textAnchor="middle" fontSize={16}>道路、仓储与公共事务</text>
      <text x={637} y={315} textAnchor="middle" fontSize={14}>依靠社群与行政安排</text>
      <text x={637} y={367} textAnchor="middle" fontSize={13}>轮值也要接上家庭生活</text>
    </ArtifactWindow>
    <text x={400} y={450} textAnchor="middle" fontSize={15}>结绳能保存税务、劳动与数量信息，米塔则组织轮流承担劳动</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>评估国家动员，要看如何登记、轮值与供给，不能只问铸不铸币</text>
  </>;
}

function CashTax() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>改成交钱，市场价格就进入了农户的税账</text>
    <ArtifactWindow x={52} y={111} w={696} h={126} title="农产品换成应缴的钱，需要经过市场" hue="yellow">
      <SlotTape x={76} y={166} cells={[
        {text:'农户的产品',w:216,hue:'sage'},
        {text:'出售与交易成本',w:216,hue:'peach'},
        {text:'取得缴纳所需现金',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={287} w={327} h={141} title="国家获得的便利" hue="sage">
      <text x={215} y={344} textAnchor="middle" fontSize={16}>可以在需要的地方采购</text>
      <text x={215} y={394} textAnchor="middle" fontSize={14}>少搬运一部分远来的实物</text>
    </DiagramZone>
    <DiagramZone x={421} y={287} w={327} h={141} title="农户接下的新风险" hue="peach">
      <text x={584} y={344} textAnchor="middle" fontSize={16}>产品降价时，要卖出更多才能交钱</text>
      <text x={584} y={394} textAnchor="middle" fontSize={14}>能否进入市场，成本由谁承担</text>
    </DiagramZone>
    <text x={400} y={477} textAnchor="middle" fontSize={13}>货币化不只是换一种交付物，也会重新分配价格和交易风险</text>
  </>;
}

function RoyalRoad() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>驿路让帝国联系起来，沿途必须有人供给</text>
    <ArtifactWindow x={52} y={111} w={696} h={255} title="波斯帝国：萨迪斯与苏萨之间的长途联系" hue="blue">
      <svg x={76} y={151} width={648} height={176} viewBox="430 165 75 45">
        <path d={royalRoadCoast} fill="#dce7d1" stroke="#718463" strokeWidth={0.35}/>
        <polyline points="450.8,184.4 461,184 475,182 479,189 488,198.6" fill="none" stroke="#cf745c" strokeWidth={0.8} strokeDasharray="2 1"/>
        <circle cx={450.8} cy={184.4} r={1.3} fill="#f5df98" stroke="#231f1d" strokeWidth={0.3}/>
        <circle cx={488} cy={198.6} r={1.3} fill="#f5df98" stroke="#231f1d" strokeWidth={0.3}/>
      </svg>
      <text x={316} y={211} textAnchor="end" fontSize={14}>萨迪斯</text>
      <text x={497} y={302} fontSize={14}>苏萨</text>
      <text x={400} y={348} textAnchor="middle" fontSize={13}>安纳托利亚通向两河与苏萨，沿途驿站让补给与交接持续发生</text>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={402} w={327} h={62} title="波斯波利斯城防档案的给养记录" hue="peach">
      <text x={215} y={450} textAnchor="middle" fontSize={13}>把旅行者、去向与领取物资关联</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={402} w={327} h={62} title="沿途仍要反复投入的资源" hue="yellow">
      <text x={584} y={450} textAnchor="middle" fontSize={13}>马匹、食物、道路与当地执行者</text>
    </ArtifactWindow>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>通信变快以后，仍要看行省、官员与地方传统怎样把命令落实</text>
  </>;
}

function Registers() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>簿上登记的一户，未必等于眼前生活的一家</text>
    <ArtifactWindow x={52} y={112} w={327} h={280} title="行政看见的家户" hue="yellow">
      <SlotTape x={76} y={168} cells={[
        {text:'登记单位',w:139,hue:'yellow'},{text:'应负义务',w:139,hue:'peach'},
      ]}/>
      <SlotTape x={76} y={249} cells={[
        {text:'纳税',w:92,hue:'yellow'},{text:'服役',w:92,hue:'peach'},{text:'救济',w:92,hue:'sage'},
      ]}/>
      <text x={215} y={355} textAnchor="middle" fontSize={14}>记录口径决定哪些人被算在一起</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={112} w={327} h={280} title="持续变化的生活" hue="blue">
      <SlotTape x={445} y={168} cells={[
        {text:'出生与死亡',w:139,hue:'sage'},{text:'迁移与分家',w:139,hue:'blue'},
      ]}/>
      <text x={584} y={276} textAnchor="middle" fontSize={16}>实际成员与劳力在改变</text>
      <text x={584} y={321} textAnchor="middle" fontSize={14}>隐匿、申诉与更正也会改变记录</text>
      <text x={584} y={355} textAnchor="middle" fontSize={13}>旧簿册可能跟不上新生活</text>
    </ArtifactWindow>
    <text x={400} y={441} textAnchor="middle" fontSize={15}>登记让人进入征收和救济，也可能产生重复负担与资格争议</text>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>把簿册与实际居住、亲属和劳动关系核对，才能理解家户的处境</text>
  </>;
}

function Bargaining() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>中央的要求，经过地方人就可能换一种做法</text>
    <ArtifactWindow x={168} y={109} w={464} h={91} title="中央的征收与动员要求" hue="yellow">
      <text x={400} y={166} textAnchor="middle" fontSize={16}>粮食、劳力、驻守与公共事务</text>
    </ArtifactWindow>
    <Arrow points={[[328,204],[328,245]]} label="要求"/>
    <Arrow points={[[472,245],[472,204]]} label="协商"/>
    <ArtifactWindow x={52} y={249} w={696} h={103} title="地方首领、乡绅与宗教机构" hue="sage">
      <SlotTape x={76} y={298} cellH={34} cells={[
        {text:'组织征收与交付',w:324,hue:'sage'},
        {text:'争取身份、利益或自治空间',w:324,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Arrow points={[[328,356],[328,393]]}/>
    <Arrow points={[[472,393],[472,356]]}/>
    <SlotTape x={76} y={397} cellH={42} cells={[
      {text:'家户合作或承担义务',w:324,hue:'yellow'},
      {text:'申诉、迁移或抵抗',w:324,hue:'peach'},
    ]}/>
    <text x={400} y={478} textAnchor="middle" fontSize={13}>地方不是命令的透明管道；持续合作与抗拒，都在改变统治的实际边界</text>
  </>;
}

// Natural Earth land clipped to the Anatolia–Susiana communication region.
const royalRoadCoast = "M462.8 190.7L462.8 190.7L461.6 191.7L459.9 193.2L461.1 191.4ZM444.7 192.4L442.5 191.6L442.8 190.7L442.8 190.7L443.8 191.4L445.2 191.3L446.6 191.5ZM496.9 210.0L495.8 208.9L494.0 208.3L492.8 206.2L491.4 203.2L489.3 202.8L488.3 206.8L489.0 208.7L490.5 210.0L465.2 210.0L464.8 209.4L463.8 207.9L463.2 206.6L462.5 207.2L462.0 208.4L460.2 207.1L458.9 203.8L459.4 206.4L460.6 208.7L461.1 210.0L430.0 210.0L430.0 200.9L432.4 201.8L434.3 202.9L436.1 201.3L435.7 199.6L436.2 198.5L437.6 197.4L438.8 197.1L441.3 197.6L445.1 199.2L448.0 199.9L449.7 200.5L451.5 201.2L453.8 200.8L456.2 200.0L457.5 200.3L458.0 201.4L459.9 201.2L461.3 201.3L463.5 197.1L464.5 194.7L465.4 193.1L465.3 191.3L465.0 189.4L463.1 188.2L461.8 189.5L459.0 189.8L457.5 188.6L455.5 188.5L453.8 189.7L452.1 188.5L450.1 188.5L449.0 186.3L447.6 185.0L448.5 183.3L447.4 182.2L449.4 180.1L452.2 180.0L453.0 178.3L456.5 178.6L458.7 177.1L460.9 176.5L463.9 176.4L467.1 178.0L469.8 178.9L471.9 178.5L473.5 178.7L475.7 177.5L475.5 175.0L474.4 174.2L470.4 171.4L468.3 170.5L466.7 169.2L468.0 168.8L469.5 167.0L468.5 166.1L471.2 165.1L469.5 165.0L468.1 165.2L466.8 165.9L465.1 166.0L463.5 166.9L463.6 168.3L466.4 168.7L464.0 169.9L461.5 171.2L458.9 169.0L461.0 167.8L457.6 166.7L455.8 166.2L455.1 167.4L453.7 169.1L451.7 172.7L450.8 173.6L450.1 175.2L450.7 176.5L452.5 178.1L450.0 178.8L447.7 180.7L442.8 179.5L444.1 180.7L441.2 179.9L441.2 181.8L442.2 182.8L442.5 184.4L443.4 186.3L441.7 185.7L442.3 186.8L441.8 189.0L440.6 189.1L439.1 188.1L438.4 186.3L438.1 184.8L437.3 183.8L436.4 182.5L434.9 180.4L434.9 177.8L431.4 174.6L430.4 173.8L430.0 173.6L430.0 178.2L430.1 178.3L431.4 179.0L433.0 180.2L431.8 180.4L430.2 180.0L430.0 180.4L430.0 181.8L430.8 182.3L430.0 183.6L430.0 165.0L505.0 165.0L505.0 210.0Z";

export const pages: IllustrationPages = {
  'hi-guide-7':[{label:'粮税家户劳动与地方治理三问导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-tax':[
    {label:'田间征集水路转运与接收仓的粮食交接',render:()=> <FromField/>},
    {label:'入仓数量与潮湿虫鼠损耗后的实际存粮',render:()=> <Warehouse/>},
    {label:'同一仓储运输资源在都城边军灾区间的分配',render:()=> <Priorities/>},
  ],
  'hi-labor':[
    {label:'农时与钱粮劳役兵役在家户劳动中相遇',render:()=> <HouseholdYear/>},
    {label:'印加结绳的主绳悬绳颜色结位与劳动动员',render:()=> <Khipu/>},
    {label:'农户产品通过市场转成现金税的风险转移',render:()=> <CashTax/>},
  ],
  'hi-local':[
    {label:'波斯驿路的给养凭据沿途投入与地方执行',render:()=> <RoyalRoad/>},
    {label:'行政家户登记与现实家庭变化之间的差距',render:()=> <Registers/>},
    {label:'中央要求地方中间人与家户回应的往返关系',render:()=> <Bargaining/>},
  ],
};

// Historical claims remain with their chapter-specific drawings and navigation.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-7",
    "scene": "hi-guide-7",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "征得来、存得住、送得到，缺一不可",
        "lead": "把粮食、金钱与服役时间，追到地方和家庭。",
        "points": [
          {
            "label": "生活",
            "text": "古代政府要把分散收成变成可用物资。"
          },
          {
            "label": "联系",
            "text": "家庭付出的不止钱粮，还可能有劳役和兵役。"
          },
          {
            "label": "变化",
            "text": "波斯帝国的道路与驿传有助于联系广阔地域。"
          }
        ],
        "takeaway": "比较家庭的国家负担，要把钱粮、运输、劳役和兵役合在一起计算。",
        "anchor": "粮食开始上路"
      }
    ]
  },
  {
    "id": "hi-tax",
    "scene": "hi-tax",
    "title": "粮税的运输与分配",
    "steps": [
      {
        "title": "田边不是征收的终点",
        "lead": "古代政府要把分散收成变成可用物资。",
        "points": [
          {
            "label": "步骤",
            "text": "估产、征集、搬运、入仓各需人员。"
          },
          {
            "label": "比较",
            "text": "尼罗河航运与汉代漕运都借水路减轻运输负担。"
          }
        ],
        "takeaway": "税制的实际负担包括税额、运输与等待。",
        "anchor": "仓里也会损耗"
      },
      {
        "title": "征到了还要保住",
        "lead": "仓中数量会因潮湿、虫鼠和管理而改变。",
        "points": [
          {
            "label": "核验",
            "text": "衡器与收据帮助核对接收。"
          },
          {
            "label": "损耗",
            "text": "损失可由国家、承运者或农户承担。"
          }
        ],
        "takeaway": "看税粮制度时，把损耗责任写进账本。",
        "anchor": "存粮送去哪里"
      },
      {
        "title": "资源流向暴露优先次序",
        "lead": "都城、边军与灾区会争夺有限的粮食。",
        "points": [
          {
            "label": "选择",
            "text": "军费与工程可能挤压地方储备。"
          },
          {
            "label": "应对",
            "text": "转运、采购和减免改变地方压力。"
          }
        ],
        "takeaway": "比较国家能力，要同时看征得来和送得到。",
        "anchor": "农时遇上劳役"
      }
    ]
  },
  {
    "id": "hi-labor",
    "scene": "hi-labor",
    "title": "钱粮与家户时间",
    "steps": [
      {
        "title": "把一年的负担摊开",
        "lead": "家庭付出的不止钱粮，还可能有劳役和兵役。",
        "points": [
          {
            "label": "家户",
            "text": "农忙与征役相撞时，损失不止服役那几天。"
          },
          {
            "label": "差别",
            "text": "身份与地方规则影响谁服役、谁可豁免。"
          }
        ],
        "takeaway": "把税、役与兵役合起来算，才接近家庭的真实负担。",
        "anchor": "印加结绳记事"
      },
      {
        "title": "没有硬币也能动员",
        "lead": "印加以轮流劳动等方式组织大规模公共事务。",
        "points": [
          {
            "label": "组织",
            "text": "米塔依托家户、社群与行政安排。"
          },
          {
            "label": "记录",
            "text": "结绳参与记录，仓储和道路支撑调配。"
          }
        ],
        "takeaway": "衡量国家动员，别把铸币当作唯一尺度。",
        "anchor": "税改成钱以后"
      },
      {
        "title": "钱税方便谁",
        "lead": "货币缴纳可能简化转运，却让农户面对价格变化。",
        "points": [
          {
            "label": "机会",
            "text": "国家可在需要的地方采购。"
          },
          {
            "label": "风险",
            "text": "农户要卖出产品，承担行情与交易成本。"
          }
        ],
        "takeaway": "征收改为货币时，要检查农户获取现金的条件。",
        "anchor": "沿着驿路出发"
      }
    ]
  },
  {
    "id": "hi-local",
    "scene": "hi-local",
    "title": "驿路、登记与协商",
    "steps": [
      {
        "title": "命令在驿路上传递",
        "lead": "波斯帝国的道路与驿传有助于联系广阔地域。",
        "points": [
          {
            "label": "交通",
            "text": "驿站、马匹与供给要持续维护。"
          },
          {
            "label": "治理",
            "text": "行省管理与地方传统并存。"
          }
        ],
        "takeaway": "交通速度提升后，仍要看地方能否执行命令。",
        "anchor": "簿册与人对照"
      },
      {
        "title": "登记让人口成为资源",
        "lead": "官员要知道哪些家户可纳税、服役和领取救济。",
        "points": [
          {
            "label": "账册",
            "text": "登记单位与现实家庭可能不完全一致。"
          },
          {
            "label": "应对",
            "text": "隐匿、迁移与申诉会改变登记结果。"
          }
        ],
        "takeaway": "户籍是行政关系的记录，要与实际生活互相核对。",
        "anchor": "地方也会回应"
      },
      {
        "title": "合作和抗拒都在治理中",
        "lead": "中央经常借助地方首领、乡绅和宗教机构。",
        "points": [
          {
            "label": "交换",
            "text": "地方获得身份、利益或自治空间。"
          },
          {
            "label": "冲突",
            "text": "征收过重时可能逃亡、抵抗或改投他方。"
          }
        ],
        "takeaway": "帝国的边界常由持续协商维持。",
        "anchor": "石碑上的差别"
      }
    ]
  }
];
