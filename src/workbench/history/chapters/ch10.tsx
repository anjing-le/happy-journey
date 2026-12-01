import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

const indianCoast='M491.3,301.5L491.6,304.2L491.2,305.0L485.7,305.0L487.0,303.8L487.5,302.7L489.1,300.5L489.1,299.1L491.3,301.5ZM548.6,257.1L547.0,257.6L546.2,255.8L545.8,252.5L546.7,248.9L547.9,250.1L548.8,251.7L549.7,254.1L549.4,256.4L548.6,257.1ZM558.0,225.9L555.7,227.2L553.7,229.8L552.3,231.2L550.4,232.7L547.9,235.1L546.4,236.9L546.8,239.9L546.9,241.7L546.1,243.9L546.1,247.7L544.3,249.5L543.2,250.9L542.6,252.4L540.1,251.0L539.3,247.8L538.6,245.6L537.9,244.5L537.0,242.3L536.5,239.5L536.2,238.1L534.5,235.0L533.7,230.7L533.2,227.8L533.2,225.1L532.8,222.9L530.2,224.3L528.9,224.0L526.5,221.3L527.3,220.5L524.6,217.7L523.3,217.1L522.7,215.5L521.3,213.8L517.9,214.2L514.9,214.3L512.4,214.6L508.9,213.9L506.9,213.4L504.8,213.1L504.0,210.3L501.7,210.3L499.9,211.4L497.6,210.7L495.8,208.9L494.0,208.3L492.8,206.2L492.2,205.0L488.8,205.0L488.3,206.8L489.0,208.7L491.5,210.9L492.6,213.7L493.1,212.5L494.2,214.3L493.8,215.6L495.9,216.6L497.5,216.7L499.8,215.2L501.2,213.8L502.4,212.4L503.0,214.9L503.8,216.5L504.8,217.3L506.2,217.6L508.1,219.3L508.6,222.1L506.8,225.0L505.5,228.1L503.4,229.2L497.8,233.4L495.6,234.1L493.4,236.9L490.4,237.9L488.8,239.5L486.3,240.4L485.2,240.9L483.6,241.0L479.2,242.6L478.7,241.3L478.8,240.0L478.1,237.7L476.0,230.9L475.0,229.0L474.5,227.2L473.3,225.6L471.2,223.1L471.0,221.5L471.1,220.2L470.0,217.7L469.2,216.8L467.6,215.1L467.2,213.4L465.9,211.2L464.8,209.4L463.8,207.9L463.2,206.6L462.5,207.2L462.0,208.4L460.2,207.1L459.4,205.0L459.1,205.0L459.4,206.4L460.6,208.7L462.0,212.2L462.6,213.4L463.2,214.7L464.9,217.2L464.6,219.0L466.7,221.0L467.6,223.7L467.5,226.4L468.2,229.1L469.9,230.5L470.9,233.1L471.4,235.2L472.5,236.3L475.0,238.4L476.0,239.7L477.0,241.0L480.4,247.5L483.0,246.9L485.0,246.7L486.6,246.0L493.1,245.9L492.2,250.3L491.3,252.8L490.2,255.7L488.6,259.0L487.0,261.5L484.9,264.6L483.0,266.4L480.3,268.6L478.6,270.3L476.6,273.1L476.1,274.3L474.4,275.7L473.0,278.4L472.1,280.8L470.5,284.3L470.6,285.6L471.8,286.4L471.3,288.3L471.9,291.5L472.7,293.7L473.6,297.5L473.8,299.4L473.9,303.0L473.8,305.0L458.0,305.0L458.0,205.0L558.0,205.0Z';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>货物可以走得很远，运它的人却不必走完全程</text>
    <text x={52} y={81} fontSize={14}>把一条线拆成有水源、有停靠点、有人愿意接力的实际旅程</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="长途联系的三个条件" hue="blue">
      <SlotTape x={76} y={166} cells={[
        {text:'陆上有绿洲补给',w:216,hue:'sage'},
        {text:'海上顺季节航行',w:216,hue:'blue'},
        {text:'异地有人接待与担保',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="塔里木盆地里，为什么要沿沙漠边缘绕着走？" sub="绿洲、转手交易与多语言文书" hue="yellow" active onClick={()=>select?.('hi-silk')}/>
    <Card x={52} y={353} w={335} h={93} title="船停在港里等风，人会留下什么？" sub="北印度洋的季节、港口与生活" hue="blue" onClick={()=>select?.('hi-monsoon')}/>
    <Card x={414} y={353} w={334} h={93} title="同样是远行，谁有选择，谁没有？" sub="迁牧、商人侨居与强迫迁移" hue="sage" onClick={()=>select?.('hi-mobile')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>先找途中怎样活下来，再谈远方如何连起来</text>
  </>;
}

function Tarim() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>塔里木盆地：道路沿绿洲接力，避开沙漠腹地</text>
    <ArtifactWindow x={52} y={111} w={696} h={302} title="北在上：主要绿洲的相对位置与南北两组通路" hue="sage">
      <ellipse cx={345} cy={284} rx={127} ry={43} fill="#ead8ae" stroke="#c6af7e" strokeWidth={1.5}/>
      <text x={345} y={282} textAnchor="middle" fontSize={14}>塔克拉玛干沙漠腹地</text>
      <text x={345} y={306} textAnchor="middle" fontSize={12}>补给稀少，不能任意直穿</text>
      <path d="M129 295 L236 237 L303 219 L400 210 L458 177 L596 272 M129 295 L227 375 L296 377 L367 340 L453 303 L596 272" fill="none" stroke="#9b7952" strokeWidth={3}/>
      <circle cx={129} cy={295} r={5}/><circle cx={236} cy={237} r={5}/><circle cx={303} cy={219} r={5}/>
      <circle cx={458} cy={177} r={5}/><circle cx={596} cy={272} r={5}/>
      <circle cx={227} cy={375} r={5}/><circle cx={296} cy={377} r={5}/><circle cx={367} cy={340} r={5}/><circle cx={453} cy={303} r={5}/>
      <text x={96} y={324} fontSize={13}>喀什</text><text x={204} y={220} fontSize={13}>阿克苏</text>
      <text x={278} y={198} fontSize={13}>龟兹</text><text x={473} y={177} fontSize={13}>吐鲁番</text>
      <text x={612} y={277} fontSize={13}>敦煌</text><text x={200} y={399} fontSize={13}>于阗</text>
      <text x={286} y={402} fontSize={13}>尼雅</text><text x={347} y={367} fontSize={13}>且末</text>
      <text x={439} y={332} fontSize={13}>米兰</text>
      <text x={131} y={179} fontSize={13}>天山南侧</text><text x={603} y={366} fontSize={13}>通向河西走廊</text>
    </ArtifactWindow>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>水源、山口与落脚点，把跨区域交通拆成一段段能走完的路</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>绿洲的兴衰和通路会变化；“丝路”不是一条始终固定的公路</text>
  </>;
}

function Relay() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一卷织物越过多座城，沿途可能换过好几位主人</text>
    <ArtifactWindow x={52} y={111} w={696} h={133} title="把全程拆成当地商人能够组织的运输段" hue="yellow">
      <SlotTape x={76} y={169} cellH={43} cells={[
        {text:'绿洲甲 · 买卖与补给',w:216,hue:'sage'},
        {text:'绿洲乙 · 接运与交易',w:216,hue:'peach'},
        {text:'绿洲丙 · 换路或停留',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={291} w={327} h={135} title="随货物积累的成本" hue="peach">
      <text x={215} y={351} textAnchor="middle" fontSize={15}>关税、牲畜、护送与食宿</text>
      <text x={215} y={399} textAnchor="middle" fontSize={14}>路线顺不顺，直接影响价格</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={291} w={327} h={135} title="没有随货物走完全程的人" hue="sage">
      <text x={584} y={351} textAnchor="middle" fontSize={15}>当地买家、担保者与运输者</text>
      <text x={584} y={399} textAnchor="middle" fontSize={14}>近处关系，支撑远处的交易</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>货物出现在远方，并不能证明出发地的商人亲自抵达过那里</text>
  </>;
}

function Letters() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>4 世纪的粟特书信，把商路里的消息和牵挂留下来</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="敦煌以西发现的粟特文书信" hue="paper">
      <DiagramZone x={84} y={164} w={334} h={190} title="纸上连接异地的寄信人和收信人" hue="yellow">
        <path d="M110 221H391 M110 245H391 M110 269H391 M110 293H340" stroke="#8b795c" strokeWidth={2} strokeDasharray="11 5"/>
        <text x={251} y={333} textAnchor="middle" fontSize={13}>语言与笔迹，给人员联系留下实物证据</text>
      </DiagramZone>
      <text x={251} y={391} textAnchor="middle" fontSize={13}>文书内容把交易与生活的困境带到一起</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="不只是货物的目录" hue="sage">
      <SlotTape x={518} y={173} cellH={39} cells={[{text:'商业安排与城市消息',w:210,hue:'yellow'}]}/>
      <SlotTape x={518} y={253} cellH={39} cells={[{text:'亲属联系与生计处境',w:210,hue:'peach'}]}/>
      <text x={623} y={349} textAnchor="middle" fontSize={14}>政治动荡会切断旧联系</text>
      <text x={623} y={390} textAnchor="middle" fontSize={13}>道路也依赖消息能送到</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>把信件的寄收地点、语言和处境放在一起，比只画一根东西向箭头更接近商路</text>
  </>;
}

function Monsoon() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>北印度洋换季转风，往返不能共用一张出航表</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="夏季西南风、冬季东北风：风向指风从哪里来" hue="blue">
      <svg x={76} y={154} width={648} height={238} viewBox="458 205 100 100">
        <path d={indianCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.35}/>
      </svg>
      <Arrow points={[[393,315],[440,248]]}/>
      <Arrow points={[[535,240],[487,308]]}/>
      <text x={365} y={346} fontSize={14}>夏季：西南 → 东北</text>
      <text x={505} y={217} fontSize={14}>冬季：东北 → 西南</text>
      <text x={291} y={199} fontSize={13}>阿拉伯半岛</text>
      <text x={490} y={173} fontSize={13}>印度半岛</text>
      <text x={292} y={382} fontSize={13}>东非</text>
      <text x={574} y={379} fontSize={13}>北印度洋</text>
    </ArtifactWindow>
    <text x={400} y={452} textAnchor="middle" fontSize={15}>不同航段还受洋流、沿岸风和季节转换影响，不能随时同样顺风</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>等风不是旅程的空白：有人因此在港口生活数月，建立下一次交易的关系</text>
  </>;
}

function Ports() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>海上网络的节点，首先是有人生活的沿岸城市</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="基尔瓦、亚丁与卡利卡特：不同航段连接的港市" hue="blue">
      <svg x={76} y={154} width={648} height={238} viewBox="458 205 100 100">
        <path d={indianCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.35}/>
        <path d="M471.88 291.25 L479 270 L485 255 L482 241.75 L500 245 L521 246 L538.67 245.8" fill="none" stroke="#a77754" strokeWidth={1.1} strokeDasharray="2 1.5"/>
        <circle cx={471.88} cy={291.25} r={1.1}/><circle cx={482} cy={241.75} r={1.1}/><circle cx={538.67} cy={245.8} r={1.1}/>
      </svg>
      <text x={280} y={371} fontSize={14}>基尔瓦</text><text x={299} y={225} fontSize={14}>亚丁</text>
      <text x={486} y={255} fontSize={14}>卡利卡特</text>
      <text x={79} y={210} fontSize={13}>东非金、象牙</text><text x={580} y={211} fontSize={13}>南亚纺织品</text>
      <text x={556} y={346} fontSize={13}>陶瓷等货物跨海流动</text>
    </ArtifactWindow>
    <text x={400} y={450} textAnchor="middle" fontSize={15}>非洲、阿拉伯、波斯与南亚商人共同参与，不能只追远航者而漏掉本地人</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>港口接力会随时期改变；海面上的一条线，需要岸上持续的交易与补给</text>
  </>;
}

function HarborLife() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>船在等风，岸上的生活却没有暂停</text>
    <DiagramZone x={52} y={111} w={696} h={303} title="港市里的停留，慢慢形成下一次出海的依靠" hue="blue">
      <ArtifactWindow x={77} y={162} w={194} h={175} title="货栈与信用" hue="yellow">
        <SlotTape x={95} y={220} cellH={41} cells={[{text:'保管',w:79,hue:'yellow'},{text:'担保',w:79,hue:'peach'}]}/>
        <text x={174} y={308} textAnchor="middle" fontSize={13}>熟悉市场与交易规则</text>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={162} w={194} h={175} title="家户与街坊" hue="sage">
        <SlotTape x={321} y={220} cellH={41} cells={[{text:'婚姻',w:79,hue:'sage'},{text:'语言',w:79,hue:'blue'}]}/>
        <text x={400} y={308} textAnchor="middle" fontSize={13}>旅客也会成为居民</text>
      </ArtifactWindow>
      <ArtifactWindow x={529} y={162} w={194} h={175} title="地方制度" hue="peach">
        <SlotTape x={547} y={220} cellH={41} cells={[{text:'税费',w:79,hue:'peach'},{text:'通行',w:79,hue:'yellow'}]}/>
        <text x={626} y={308} textAnchor="middle" fontSize={13}>开放不是永久不变</text>
      </ArtifactWindow>
      <text x={400} y={383} textAnchor="middle" fontSize={14}>食宿、婚姻、宗教组织与地方权力，把商人接进港口社会</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>稳定海贸要靠反复往来；一次战争或政策变化，也可能让熟悉的港口不再可达</text>
  </>;
}

function Pastures() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>迁牧围着水草与季节展开，不是漫无目的地漂流</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="同一群人畜，在不同季节利用不同牧场" hue="sage">
      <DiagramZone x={80} y={166} w={270} h={166} title="适于越冬的地点" hue="yellow">
        <text x={215} y={230} textAnchor="middle" fontSize={16}>避风、饮水与牲畜越冬</text>
        <text x={215} y={291} textAnchor="middle" fontSize={14}>草料储备与当地通行关系</text>
      </DiagramZone>
      <DiagramZone x={450} y={166} w={270} h={166} title="适于暖季利用的牧场" hue="sage">
        <text x={585} y={230} textAnchor="middle" fontSize={16}>新的水源与可用草场</text>
        <text x={585} y={291} textAnchor="middle" fontSize={14}>按牲畜、降水与地形调整</text>
      </DiagramZone>
      <Arrow points={[[355,207],[445,207]]}/><Arrow points={[[445,293],[355,293]]}/>
      <text x={400} y={385} textAnchor="middle" fontSize={14}>牧民还与农耕地区交换畜产、粮食和手工业品</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>理解移动生计，要找季节知识、合作和资源安排，而不是按定居程度给社会排名</text>
  </>;
}

function Diaspora() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>住在异地的商人，同时需要两边的人相信他</text>
    <ArtifactWindow x={52} y={111} w={327} h={218} title="仍然联系的亲属与伙伴" hue="yellow">
      <SlotTape x={76} y={169} cellH={42} cells={[{text:'语言与亲属联系',w:278,hue:'yellow'}]}/>
      <text x={215} y={272} textAnchor="middle" fontSize={15}>消息、委托与财产安排</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={218} title="已经扎根的异地城市" hue="sage">
      <SlotTape x={445} y={169} cellH={42} cells={[{text:'婚姻、住处与本地伙伴',w:278,hue:'sage'}]}/>
      <text x={584} y={272} textAnchor="middle" fontSize={15}>理解规则、翻译与作保</text>
    </ArtifactWindow>
    <Arrow points={[[383,240],[417,240]]}/>
    <ArtifactWindow x={119} y={368} w={562} h={71} title="粟特书信里的商业与家庭处境，正是这些跨地方联系留下的痕迹"/>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>侨居并不等于一直置身当地之外：长期生活会改变家户、身份与合作方式</text>
  </>;
}

function ForcedMovement() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>前 701 年的拉吉浮雕：出发，也可能来自征服者的命令</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="亚述王室的拉吉围城浮雕中，俘虏与被迁走的人也进入画面" hue="peach">
      <path d="M94 324 H706 M113 298 L121 269 L142 269 L151 298 M130 269V245 M167 298L176 269L197 269L206 298 M186 269V245" fill="none" stroke="#706451" strokeWidth={3}/>
      <circle cx={130} cy={231} r={10} fill="#d9c5a4" stroke="#706451" strokeWidth={2}/>
      <circle cx={186} cy={231} r={10} fill="#d9c5a4" stroke="#706451" strokeWidth={2}/>
      <path d="M281 281H386L374 245H293Z M308 281V306 M359 281V306 M386 281L448 298" fill="#d6bd93" stroke="#706451" strokeWidth={3}/>
      <circle cx={308} cy={306} r={17} fill="#e8d9bd" stroke="#706451" strokeWidth={3}/><circle cx={359} cy={306} r={17} fill="#e8d9bd" stroke="#706451" strokeWidth={3}/>
      <text x={542} y={213} fontSize={15}>谁决定离开？</text><text x={542} y={263} fontSize={15}>谁能带走财产？</text><text x={542} y={313} fontSize={15}>家人还能否在一起？</text>
      <text x={400} y={382} textAnchor="middle" fontSize={14}>王室战功叙事中的人群，承受着离乡与重新安置的后果</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>画迁徙必须交代选择权；商贸、迁牧与强迫迁移不能用同一条轻快箭头代替</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-10':[{label:'绿洲季风侨居与强迫迁移的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-silk':[
    {label:'塔里木盆地南北绿洲位置与避开沙漠腹地的通路',render:()=> <Tarim/>},
    {label:'货物分段转手与关税补给护送的成本',render:()=> <Relay/>},
    {label:'四世纪敦煌以西粟特书信中的商业消息与家庭处境',render:()=> <Letters/>},
  ],
  'hi-monsoon':[
    {label:'北印度洋夏季西南风和冬季东北风的反转',render:()=> <Monsoon/>},
    {label:'基尔瓦亚丁卡利卡特三港的真实海域与贸易航段',render:()=> <Ports/>},
    {label:'等待季风时港市货栈家户与地方制度的关系',render:()=> <HarborLife/>},
  ],
  'hi-mobile':[
    {label:'迁牧随季节水草变换牧场而非无组织漂流',render:()=> <Pastures/>},
    {label:'商人侨居城市与亲属伙伴之间的双重联系',render:()=> <Diaspora/>},
    {label:'前701年亚述拉吉浮雕与被迫迁移者的选择权',render:()=> <ForcedMovement/>},
  ],
};

// Prose and next-step previews are authored alongside the historical drawings.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-10",
    "scene": "hi-guide-10",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "道路的关键是能持续停留和补给",
        "lead": "沿水源、季风和停留点，追踪货物与人的行程。",
        "points": [
          {
            "label": "生活",
            "text": "丝路是一组会变化的道路，绿洲是重要落脚点。"
          },
          {
            "label": "联系",
            "text": "北印度洋季风的季节性变化影响往返。"
          },
          {
            "label": "变化",
            "text": "游牧生活把水草、牲畜与季节路线结合起来。"
          }
        ],
        "takeaway": "复原一段交流路线，先核对水源、风向、停靠点和沿途能否获得补给。",
        "anchor": "绿洲串起道路"
      }
    ]
  },
  {
    "id": "hi-silk",
    "scene": "hi-silk",
    "title": "绿洲道路与接力",
    "steps": [
      {
        "title": "沙漠里先找水",
        "lead": "丝路是一组会变化的道路，绿洲是重要落脚点。",
        "points": [
          {
            "label": "地形",
            "text": "塔里木盆地南北缘提供不同通路。"
          },
          {
            "label": "节点",
            "text": "敦煌、喀什与中亚城市连接多段旅程。"
          }
        ],
        "takeaway": "路线要贴着水源与地形画，不能用一条横穿沙漠的直线。",
        "anchor": "货物分段转手"
      },
      {
        "title": "多数货物分段前行",
        "lead": "商人不必从起点走到终点，货物仍可走得很远。",
        "points": [
          {
            "label": "接力",
            "text": "中亚商人参与多地区运输和交易。"
          },
          {
            "label": "成本",
            "text": "关卡、治安与牲畜补给影响价格。"
          }
        ],
        "takeaway": "远距离贸易的核心是连续的地方联系。",
        "anchor": "打开粟特书信"
      },
      {
        "title": "一封信比一根路线更具体",
        "lead": "书信能把交易、亲属与政治动荡放进同一段旅程。",
        "points": [
          {
            "label": "材料",
            "text": "敦煌以西发现的粟特书信来自4世纪。"
          },
          {
            "label": "联系",
            "text": "商业和家庭消息说明异地关系需要维护。"
          }
        ],
        "takeaway": "从信件的语言、地点和处境，追到道路上的人。",
        "anchor": "季风改变日程"
      }
    ]
  },
  {
    "id": "hi-monsoon",
    "scene": "hi-monsoon",
    "title": "季风、港口与停留",
    "steps": [
      {
        "title": "风向给船排日程",
        "lead": "北印度洋季风的季节性变化影响往返。",
        "points": [
          {
            "label": "去程",
            "text": "适合出航的月份依具体航段而异。"
          },
          {
            "label": "等待",
            "text": "商人常需在港口停留，形成长期关系。"
          }
        ],
        "takeaway": "印度洋航行要用季节和航段解释，别画成随时双向通车。",
        "anchor": "沿岸港口接力"
      },
      {
        "title": "东非到南亚不是空白海面",
        "lead": "基尔瓦、亚丁与卡利卡特属于彼此相连的海域。",
        "points": [
          {
            "label": "货物",
            "text": "黄金、象牙、纺织品与陶瓷流动。"
          },
          {
            "label": "人物",
            "text": "非洲、阿拉伯、波斯与南亚商人共同参与。"
          }
        ],
        "takeaway": "海贸史必须让沿岸社会和本地商人站到画面中央。",
        "anchor": "等风改变生活"
      },
      {
        "title": "等风把旅客变邻居",
        "lead": "停留、婚姻和共同生活，让港市具有多重语言。",
        "points": [
          {
            "label": "关系",
            "text": "本地政治、宗教组织与商业信用相互配合。"
          },
          {
            "label": "差异",
            "text": "港口的开放程度会随战争和政策变化。"
          }
        ],
        "takeaway": "海上网络的稳定依靠岸上持续的社会关系。",
        "anchor": "逐水草而移动"
      }
    ]
  },
  {
    "id": "hi-mobile",
    "scene": "hi-mobile",
    "title": "迁牧侨居与驱逐",
    "steps": [
      {
        "title": "草原需要季节移动",
        "lead": "游牧生活把水草、牲畜与季节路线结合起来。",
        "points": [
          {
            "label": "生计",
            "text": "迁牧依赖知识、协作与通行安排。"
          },
          {
            "label": "联系",
            "text": "牧民与农耕地区交换畜产、粮食与手工业品。"
          }
        ],
        "takeaway": "移动生活有自己的秩序，不能简单写成无定居便无组织。",
        "anchor": "商人扎根两地"
      },
      {
        "title": "侨居社群连接两处家乡",
        "lead": "商人长期住在异地，维持语言、亲属与信用关系。",
        "points": [
          {
            "label": "桥梁",
            "text": "熟悉两地规则的人帮助翻译与担保。"
          },
          {
            "label": "变化",
            "text": "子女、婚姻和财产把他们接入当地社会。"
          }
        ],
        "takeaway": "研究贸易中介，要看他们如何扎根两地。",
        "anchor": "看见被迁者"
      },
      {
        "title": "拉吉浮雕中的被迁走者",
        "lead": "征服造成的迁移，常把人变成无法自行决定去留的俘虏。",
        "points": [
          {
            "label": "地点",
            "text": "前701年亚述攻陷拉吉，浮雕记录战功。"
          },
          {
            "label": "代价",
            "text": "画中被迁人群提示离乡、财产与家户损失。"
          }
        ],
        "takeaway": "迁徙叙述必须说明谁作决定、谁承担代价。",
        "anchor": "宋辽并排来看"
      }
    ]
  }
];
