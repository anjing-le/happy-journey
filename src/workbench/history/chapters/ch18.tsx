import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, VerdictBadge, Arrow, type IllustrationPages } from '../shared';

const plagueCoast='M462.8,190.7L461.6,191.7L459.9,193.2L461.1,191.4L462.8,190.7ZM442.8,190.7L443.8,191.4L445.2,191.3L446.6,191.5L444.7,192.4L442.5,191.6L442.8,190.7ZM427.8,185.0L427.1,186.8L427.0,188.6L425.6,187.8L422.1,186.4L424.5,185.4L426.4,185.2L427.8,185.0ZM416.1,178.3L417.3,179.9L417.0,182.9L414.6,180.1L414.2,178.9L416.1,178.3ZM416.8,176.2L416.2,177.9L414.9,175.9L416.5,174.2L416.8,176.2ZM397.0,148.0L397.1,148.1L398.4,148.5L399.5,151.0L402.3,152.3L402.1,153.8L401.9,155.6L400.2,156.8L397.8,156.8L397.0,157.0L397.0,148.0ZM555.0,228.1L553.7,229.8L552.3,231.2L550.4,232.7L547.9,235.1L546.4,236.9L546.4,237.0L535.6,237.0L534.5,235.0L533.7,230.7L533.2,227.8L533.2,225.1L532.8,222.9L530.2,224.3L528.9,224.0L526.5,221.3L527.3,220.5L524.6,217.7L523.3,217.1L522.7,215.5L521.3,213.8L517.9,214.2L514.9,214.3L512.4,214.6L508.9,213.9L506.9,213.4L504.8,213.1L504.0,210.3L501.7,210.3L499.9,211.4L497.6,210.7L495.8,208.9L494.0,208.3L492.8,206.2L491.4,203.2L489.3,202.8L488.3,206.8L489.0,208.7L491.5,210.9L492.6,213.7L493.1,212.5L494.2,214.3L493.8,215.6L495.9,216.6L497.5,216.7L499.8,215.2L501.2,213.8L502.4,212.4L503.0,214.9L503.8,216.5L504.8,217.3L506.2,217.6L508.1,219.3L508.6,222.1L506.8,225.0L505.5,228.1L503.4,229.2L497.8,233.4L495.6,234.1L493.4,236.9L493.1,237.0L477.9,237.0L476.0,230.9L475.0,229.0L474.5,227.2L473.3,225.6L471.2,223.1L471.0,221.5L471.1,220.2L470.0,217.7L469.2,216.8L467.6,215.1L467.2,213.4L465.9,211.2L464.8,209.4L463.8,207.9L463.2,206.6L462.5,207.2L462.0,208.4L460.2,207.1L458.9,203.8L459.4,206.4L460.6,208.7L462.0,212.2L462.6,213.4L463.2,214.7L464.9,217.2L464.6,219.0L466.7,221.0L467.6,223.7L467.5,226.4L468.2,229.1L469.9,230.5L470.9,233.1L471.4,235.2L472.5,236.3L473.3,237.0L397.0,237.0L397.0,190.6L397.0,190.6L399.0,190.3L400.1,189.3L401.9,188.6L405.0,188.2L408.1,188.1L410.7,187.5L412.7,187.5L414.7,187.9L416.7,187.0L418.0,187.2L419.5,187.5L418.7,189.1L419.1,192.6L417.9,193.8L418.2,195.0L422.5,197.2L424.8,197.4L427.3,198.4L428.1,200.4L429.8,200.8L432.4,201.8L434.3,202.9L436.1,201.3L435.7,199.6L436.2,198.5L437.6,197.4L438.8,197.1L441.3,197.6L445.1,199.2L448.0,199.9L449.7,200.5L451.5,201.2L453.8,200.8L456.2,200.0L457.5,200.3L458.0,201.4L459.9,201.2L461.3,201.3L463.5,197.1L464.5,194.7L465.4,193.1L465.3,191.3L465.0,189.4L463.1,188.2L461.8,189.5L459.0,189.8L457.5,188.6L455.5,188.5L453.8,189.7L452.1,188.5L450.1,188.5L449.0,186.3L447.6,185.0L448.5,183.3L447.4,182.2L449.4,180.1L452.2,180.0L453.0,178.3L456.5,178.6L458.7,177.1L460.9,176.5L463.9,176.4L467.1,178.0L469.8,178.9L471.9,178.5L473.5,178.7L475.7,177.5L475.5,175.0L474.4,174.2L470.4,171.4L468.3,170.5L466.7,169.2L468.0,168.8L469.5,167.0L468.5,166.1L471.2,165.1L469.5,165.0L468.1,165.2L466.8,165.9L465.1,166.0L463.5,166.9L463.6,168.3L466.4,168.7L464.0,169.9L461.5,171.2L458.9,169.0L461.0,167.8L457.6,166.7L455.8,166.2L455.1,167.4L453.7,169.1L451.7,172.7L450.8,173.6L450.1,175.2L450.7,176.5L452.5,178.1L450.0,178.8L447.7,180.7L442.8,179.5L444.1,180.7L441.2,179.9L441.2,181.8L442.2,182.8L442.5,184.4L443.4,186.3L441.7,185.7L442.3,186.8L441.8,189.0L440.6,189.1L439.1,188.1L438.4,186.3L438.1,184.8L437.3,183.8L436.4,182.5L434.9,180.4L434.9,177.8L431.4,174.6L430.4,173.8L428.7,173.1L427.1,171.5L426.7,170.3L425.4,169.2L423.4,168.1L421.9,168.9L422.4,171.8L424.1,172.9L425.0,174.8L427.1,176.6L428.5,176.6L430.1,178.3L431.4,179.0L433.0,180.2L431.8,180.4L430.2,180.0L429.5,181.5L430.8,182.3L428.8,185.5L428.4,183.8L428.1,182.0L427.6,180.9L425.1,179.2L424.3,178.3L422.9,178.2L421.5,177.2L419.8,175.7L418.5,174.4L418.0,172.2L415.6,171.2L413.6,172.5L411.2,174.0L407.6,173.4L404.9,174.1L404.7,175.4L404.8,176.7L403.0,178.2L400.7,178.7L399.4,180.7L398.7,182.6L399.4,183.8L398.3,184.8L397.9,186.3L397.0,186.6L397.0,167.5L397.0,167.5L397.0,167.5L397.0,159.8L397.4,160.0L401.7,158.2L402.2,156.4L403.8,155.9L405.3,155.5L407.9,151.5L410.4,150.6L411.9,150.7L413.8,150.1L415.4,149.5L415.1,148.0L418.4,148.0L419.3,148.7L421.2,149.1L422.2,148.4L424.3,149.3L426.4,149.4L429.3,148.3L430.3,148.0L433.5,148.0L433.5,148.0L435.4,148.5L436.3,148.0L555.0,148.0Z';
const horseCoast='M171.9,161.9L170.0,161.5L170.0,160.0L171.2,160.6L171.9,161.9ZM238.5,145.0L238.5,145.0L240.8,145.6L242.8,146.6L245.0,146.7L245.0,203.7L242.6,204.3L241.4,203.2L240.2,202.6L238.1,202.9L236.5,202.6L235.1,202.8L232.0,205.4L230.6,204.2L229.0,204.5L227.7,204.0L225.0,204.7L223.3,206.3L221.5,207.3L220.5,208.4L220.0,210.9L219.7,214.8L219.7,215.0L200.1,215.0L199.7,214.4L198.2,213.4L198.1,211.5L196.1,209.9L195.6,208.3L193.6,206.9L192.7,205.9L191.6,203.5L191.0,201.7L189.7,200.0L188.0,199.5L188.2,203.1L190.2,205.6L191.7,208.5L193.8,211.0L194.4,213.1L195.6,215.0L193.3,215.0L192.8,213.7L192.6,212.5L190.4,210.8L188.6,209.9L187.5,208.6L187.7,205.1L186.6,204.5L186.0,203.1L185.3,201.6L184.4,199.8L183.7,197.8L182.2,195.4L177.7,193.5L177.0,191.9L175.2,189.6L173.7,186.5L171.5,183.4L171.3,181.5L170.3,180.3L170.7,178.4L170.6,176.5L170.1,174.8L170.8,172.7L171.2,168.6L170.9,165.6L170.3,163.6L172.7,162.9L173.6,165.0L173.8,162.6L173.2,160.7L170.0,158.8L170.0,145.0Z';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同样的疫病或歉收，为什么不会把所有人带向同一种结局？</text>
    <text x={52} y={81} fontSize={14}>先找病原、作物与地点，再追踪交通、财产、制度和实际行动</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="自然冲击进入社会，要经过一条可以追问的路径" hue="sage">
      <SlotTape x={76} y={166} cells={[
        {text:'病原与物种沿网络移动',w:216,hue:'peach'},
        {text:'生产又改变水土与生态',w:216,hue:'yellow'},
        {text:'获取资源的能力不同',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="道路把病原带来以后，城市与劳动者会怎样应对？" sub="古 DNA、隔离与黑死病后的法律" hue="peach" active onClick={()=>select?.('hi-plague')}/>
    <Card x={52} y={353} w={335} h={93} title="一匹马或一片商品田，会怎样改变当地生活？" sub="物种扩散、土地利用与生态反馈" hue="yellow" onClick={()=>select?.('hi-ecology')}/>
    <Card x={414} y={353} w={334} h={93} title="市场还有粮，为什么一家人仍可能挨饿？" sub="歉收、收入、价格、救济与战争" hue="blue" onClick={()=>select?.('hi-resilience')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>解释历史的因果，要让环境、制度与具体人的行动同时在场</text>
  </>;
}

function PlagueEvidence() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1338～1339 年中亚墓地的线索，把纪年与病原接到一起</text>
    <ArtifactWindow x={52} y={111} w={446} h={303} title="14 世纪欧亚交通网中的观察区域" hue="blue">
      <svg x={76} y={158} width={398} height={224} viewBox="397 148 158 89">
        <path d={plagueCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.4}/>
        <path d="M537 175 L511 160 L491 158 L462 170 L451 179 L428 185" fill="none" stroke="#b2826c" strokeWidth={1.2} strokeDasharray="2 2"/>
        <circle cx={537} cy={175} r={1.6}/><circle cx={462} cy={170} r={1.6}/><circle cx={428} cy={185} r={1.6}/>
      </svg>
      <text x={374} y={209} fontSize={13}>中亚墓地</text><text x={214} y={190} fontSize={13}>黑海</text>
      <text x={97} y={280} fontSize={13}>地中海港口</text>
      <text x={275} y={391} textAnchor="middle" fontSize={12}>虚线连接交通廊道，不等于已经追出每一次感染</text>
    </ArtifactWindow>
    <ArtifactWindow x={546} y={111} w={202} h={303} title="两类证据互相核对" hue="yellow">
      <SlotTape x={562} y={174} cellH={42} cells={[{text:'墓碑：疫病与年代',w:170,hue:'yellow'}]}/>
      <SlotTape x={562} y={258} cellH={42} cells={[{text:'牙齿：鼠疫古 DNA',w:170,hue:'peach'}]}/>
      <text x={647} y={356} textAnchor="middle" fontSize={13}>遗传关系支持病原判断</text>
      <text x={647} y={393} textAnchor="middle" fontSize={12}>地方传播还需其他证据</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>鼠疫耶尔森菌的证据重要，但不能由一处墓地直接推定所有地区的媒介与唯一传播路线</text>
  </>;
}

function Ragusa1377() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1377 年拉古萨：来自疫区的人，要先停留 30 天再获准进城</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="限制接触的办法，也会改变商旅停留、物资供应和日常生计" hue="blue">
      <path d="M94 276H225L203 308H117Z M161 273V207L212 263H161" fill="#d9c49c" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={400} cy={297} rx={80} ry={37} fill="#d4dfbd" stroke="#231f1d" strokeWidth={2}/>
      <text x={400} y={303} textAnchor="middle" fontSize={15}>指定停留区</text>
      <DiagramZone x={569} y={183} w={153} h={167} title="城市" hue="yellow">
        <path d="M591 310V241H616V222H640V241H669V222H693V310Z" fill="#c6b28d" stroke="#231f1d" strokeWidth={2}/>
      </DiagramZone>
      <Arrow points={[[240,281],[313,281]]}/>
      <VerdictBadge x={342} y={189} ok={false} text="暂缓入城 30 天"/>
      <Arrow points={[[486,281],[560,281]]} dashed/>
      <SlotTape x={110} y={354} cellH={39} cells={[
        {text:'停留者也需要饮水、食物与照料',w:290,hue:'sage'},
        {text:'隔离规则约束接触与物资送入',w:290,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>防病措施要与生计保障一起看；恐惧也可能引发替罪羊与迫害，不能把某个群体当成病因</text>
  </>;
}

function LabourStatute() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1351 年英格兰劳工法令，试图把工资拉回疫病前的标准</text>
    <ArtifactWindow x={52} y={111} w={696} h={124} title="劳力减少之后，劳动者要求与统治者、雇主的规则发生碰撞" hue="yellow">
      <SlotTape x={76} y={171} cellH={42} cells={[
        {text:'劳力减少、雇工更难找',w:216,hue:'peach'},
        {text:'有人争取更高报酬',w:216,hue:'sage'},
        {text:'法令限制工资与流动',w:216,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={286} w={327} h={142} title="纸上的命令" hue="paper">
      <text x={215} y={346} textAnchor="middle" fontSize={16}>压制工资上涨与拒绝受雇</text>
      <text x={215} y={401} textAnchor="middle" fontSize={14}>法令反映了利益冲突与统治目标</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={286} w={327} h={142} title="还要追踪的实际结果" hue="blue">
      <text x={584} y={346} textAnchor="middle" fontSize={16}>执行、协商、逃避与地方差别</text>
      <text x={584} y={401} textAnchor="middle" fontSize={14}>土地关系和政治力量影响后果</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>人口减少不会自动带来同一种解放；工资、土地和流动自由还要经过制度与权力的作用</text>
  </>;
}

function HorseEvidence() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>17 世纪前半叶，北美部分原住民社群已经在饲养和使用马</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="考古观察点：新墨西哥、怀俄明与堪萨斯等地" hue="sage">
      <svg x={76} y={158} width={350} height={226} viewBox="170 145 75 70">
        <path d={horseCoast} fill="#d7dfc4" stroke="#8f9d7b" strokeWidth={.25}/>
        <circle cx={203.4} cy={191.8} r={1.4}/><circle cx={197.5} cy={177.4} r={1.4}/><circle cx={221.1} cy={183.3} r={1.4}/>
      </svg>
      <text x={171} y={247} fontSize={13}>Blacks Fork</text><text x={296} y={305} fontSize={13}>Kaw River</text>
      <text x={214} y={334} fontSize={13}>Paa’ko</text>
      <text x={251} y={391} textAnchor="middle" fontSize={12}>骨骼、年代与照护痕迹，补充人的实际活动</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="不是物种自己决定生活方式" hue="yellow">
      <SlotTape x={516} y={174} cellH={42} cells={[{text:'原住民社群主动饲养和照护',w:214,hue:'sage'}]}/>
      <SlotTape x={516} y={258} cellH={42} cells={[{text:'运输、交换与知识重新组合',w:214,hue:'blue'}]}/>
      <text x={623} y={355} textAnchor="middle" fontSize={14}>不同地区与时期采用速度不同</text>
      <text x={623} y={392} textAnchor="middle" fontSize={13}>不是所有美洲人同时改变生活</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>马由欧洲殖民活动带回美洲，但原住民的交换、饲养和改造，也是扩散与影响的关键</text>
  </>;
}

function LandUse() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一片土地转向商品生产，收获之外的环境账也开始变化</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="原有的植被与生活利用" hue="sage">
      <path d="M142 311V210 M255 311V205 M142 221Q105 213 106 244Q99 281 142 282Q184 283 179 245Q180 219 142 221Z M255 215Q216 207 216 239Q209 276 255 279Q298 278 293 240Q294 212 255 215Z" fill="#b2c398" stroke="#231f1d" strokeWidth={2}/>
      <text x={215} y={375} textAnchor="middle" fontSize={14}>不同物种、遮蔽与土壤关系</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="开垦与集中种植之后" hue="yellow">
      <path d="M450 313H718 M450 335H718 M473 313V231 M514 313V231 M555 313V231 M596 313V231 M637 313V231 M678 313V231 M462 259H691 M462 284H691" stroke="#9ea46e" strokeWidth={4}/>
      <text x={584} y={375} textAnchor="middle" fontSize={14}>商品增产，水土与栖息地也改变</text>
    </ArtifactWindow>
    <Arrow points={[[383,257],[417,257]]}/>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>远方需求鼓励扩大种植，长期土壤消耗与生态后果却由当地持续承受</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>环境影响不能只看到售出商品的那一天，还要把之后的水土和维护成本继续算下去</text>
  </>;
}

function EnvironmentalFeedback() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>过去的工程与开垦留下条件，后来的人还会维护、限制或改变它</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="水土反馈与人的回应：生产并不是一条只向前的直线" hue="sage">
      <path d="M95 223H277V258H457V293H636V328H709" fill="none" stroke="#8f7c58" strokeWidth={7}/>
      <path d="M98 211H277 M285 246H457 M465 281H636" stroke="#b4c49a" strokeWidth={12}/>
      <path d="M126 176V195 M206 176V195 M340 211V230 M420 211V230 M530 246V265 M610 246V265" stroke="#8b9f74" strokeWidth={4}/>
      <text x={193} y={288} textAnchor="middle" fontSize={14}>维护护坡与水路</text>
      <text x={382} y={322} textAnchor="middle" fontSize={14}>调整开垦和种植</text>
      <text x={572} y={357} textAnchor="middle" fontSize={14}>减缓侵蚀、保住土壤</text>
      <SlotTape x={108} y={373} cellH={31} cells={[
        {text:'生产改变环境',w:292,hue:'yellow'},
        {text:'环境反过来限制下一轮选择',w:292,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>土地制度、维护能力和恢复行动都有长期影响；不能让自然条件单独承担全部因果</text>
  </>;
}

function HarvestShock() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>缺雨先影响具体作物与产区，能否接上外地粮食是下一道问题</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="受影响产区" hue="yellow">
      <path d="M82 315H349 M112 314V237 M157 314V244 M202 314V252 M247 314V244 M292 314V237" stroke="#b49e70" strokeWidth={4}/>
      <path d="M93 338L119 329L143 341L168 330 M221 338L248 328L270 340L298 330" stroke="#a58c63" strokeWidth={2} fill="none"/>
      <text x={215} y={194} textAnchor="middle" fontSize={15}>降水与收成受损</text>
      <text x={215} y={389} textAnchor="middle" fontSize={14}>先辨作物、地点与季节</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="其他产区、运输与库存" hue="sage">
      <SlotTape x={445} y={174} cellH={42} cells={[{text:'别处是否还有可调运的粮食？',w:278,hue:'sage'}]}/>
      <SlotTape x={445} y={258} cellH={42} cells={[{text:'道路、采购与仓储能否接通？',w:278,hue:'blue'}]}/>
      <text x={584} y={363} textAnchor="middle" fontSize={15}>同一年不代表各地同样歉收</text>
    </ArtifactWindow>
    <Arrow points={[[417,285],[383,285]]}/>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>解释粮食缺口，要沿田野、库存、价格和道路往下追，而不是只画一朵没有下雨的云</text>
  </>;
}

function Bengal1943() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1943 年孟加拉：市场上有米，并不等于每个家庭仍买得起</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="粮食供给这一端" hue="yellow">
      <path d="M135 328L147 213Q215 193 283 213L295 328Q215 350 135 328Z" fill="#d7bf8f" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={215} cy={213} rx={68} ry={17} fill="#ece0bc" stroke="#231f1d" strokeWidth={2}/>
      <path d="M173 210L183 213 M202 209L212 212 M233 211L244 214" stroke="#b3a281" strokeWidth={2}/>
      <text x={215} y={385} textAnchor="middle" fontSize={14}>总量、库存与地区分布都要查</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="家庭获取这一端" hue="peach">
      <SlotTape x={445} y={174} cellH={42} cells={[{text:'米价上涨、收入和购买力跟不上',w:278,hue:'peach'}]}/>
      <VerdictBadge x={484} y={267} ok={false} text="有粮也可能换不到一餐"/>
      <text x={584} y={353} textAnchor="middle" fontSize={15}>不同职业和群体承受不同</text>
      <text x={584} y={392} textAnchor="middle" fontSize={13}>运输、救济与战争政策影响结果</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>粮食是否减少与家庭能否得到粮食，必须一起研究；不能从市场有粮推出人人有饭</text>
  </>;
}

function BookSynthesis() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>把田野、道路、规则与一家人的饭接起来，历史的因果才完整</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="同一冲击的不同后果：物质条件、制度分配与人的行动同时起作用" hue="sage">
      <DiagramZone x={78} y={169} w={194} h={169} title="田野与生态" hue="yellow">
        <path d="M99 288H250 M99 309H250 M123 288V227 M158 288V227 M193 288V227 M228 288V227" stroke="#9aa16c" strokeWidth={4}/>
      </DiagramZone>
      <ArtifactWindow x={303} y={169} w={194} h={169} title="道路、市场与规则" hue="blue">
        <SlotTape x={321} y={224} cellH={39} cells={[{text:'能否送到',w:79,hue:'blue'},{text:'怎样分配',w:79,hue:'yellow'}]}/>
        <text x={400} y={311} textAnchor="middle" fontSize={13}>库存、价格、资格和救济</text>
      </ArtifactWindow>
      <DiagramZone x={528} y={169} w={194} h={169} title="家庭的生计" hue="paper">
        <path d="M576 251H675L659 296H592Z" fill="#bfd1d8" stroke="#231f1d" strokeWidth={2}/>
        <ellipse cx={625} cy={251} rx={50} ry={13} fill="#ece0bc" stroke="#231f1d" strokeWidth={2}/>
        <text x={625} y={321} textAnchor="middle" fontSize={13}>劳动、购买和互助</text>
      </DiagramZone>
      <Arrow points={[[276,278],[299,278]]}/><Arrow points={[[501,278],[524,278]]}/>
      <text x={400} y={386} textAnchor="middle" fontSize={14}>地图对齐地点，时间尺对齐过程，具体材料检验每一步解释</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>继续追问谁作了选择、谁有资源应对、谁承担损失，宏大的变化才会落到真实生活</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-18':[{label:'疫病生态与灾害获取能力的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-plague':[
    {label:'1338至1339中亚墓碑纪年与鼠疫古DNA及区域网络',render:()=> <PlagueEvidence/>},
    {label:'1377拉古萨三十天停留与隔离食物接触安排',render:()=> <Ragusa1377/>},
    {label:'1351英格兰劳工法令与疫病后工资流动冲突',render:()=> <LabourStatute/>},
  ],
  'hi-ecology':[
    {label:'北美十七世纪前半叶马的考古观察点与原住民饲养运输',render:()=> <HorseEvidence/>},
    {label:'植被转向商品生产后的水土栖息地变化',render:()=> <LandUse/>},
    {label:'维护护坡水路与生产环境相互限制的长期反馈',render:()=> <EnvironmentalFeedback/>},
  ],
  'hi-resilience':[
    {label:'局部缺雨收成与异地粮食库存运输的联系',render:()=> <HarvestShock/>},
    {label:'1943孟加拉米价收入购买力与粮食分配',render:()=> <Bengal1943/>},
    {label:'田野道路市场规则与家庭生计的全书因果回收',render:()=> <BookSynthesis/>},
  ],
};

// Historical drawings, prose and next-page previews are maintained together.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-18",
    "scene": "hi-guide-18",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "灾害的后果由生态与社会关系共同塑造",
        "lead": "疫病和生态沿网络变化，社会制度决定如何承受。",
        "points": [
          {
            "label": "生活",
            "text": "14 世纪黑死病沿多条交通与人群联系扩散。"
          },
          {
            "label": "联系",
            "text": "欧洲殖民带来的马逐渐改变美洲部分地区的交通与生活。"
          },
          {
            "label": "变化",
            "text": "气候异常会压低部分地区的农业产出。"
          }
        ],
        "takeaway": "解释饥荒与疫病的后果，要把生态冲击和家庭获取食物、照料与救济的能力接起来。",
        "anchor": "病原证据互证"
      }
    ]
  },
  {
    "id": "hi-plague",
    "scene": "hi-plague",
    "title": "病原与社会应对",
    "steps": [
      {
        "title": "把年代与病原证据放到一起",
        "lead": "墓碑纪年与古 DNA，为 14 世纪鼠疫提供关联线索。",
        "points": [
          {
            "label": "中亚线索",
            "text": "1338—1339 年墓地材料支持鼠疫耶尔森菌的作用。"
          },
          {
            "label": "传播过程",
            "text": "各地媒介、交通与接触仍要分别研究。"
          }
        ],
        "takeaway": "用病原、年代和交通互证，不从一处材料推定唯一路线。",
        "anchor": "隔离怎样停留"
      },
      {
        "title": "隔离也要处理停留者的生活",
        "lead": "限制接触改变生计与物资获取，需要具体保障。",
        "points": [
          {
            "label": "1377 年拉古萨",
            "text": "对来自疫区的人规定 30 天停留限制。"
          },
          {
            "label": "共同代价",
            "text": "供应、照料与避免迫害必须进入防病讨论。"
          }
        ],
        "takeaway": "把防病、生活保障与排斥风险放在同一张账上。",
        "anchor": "疫后工资争议"
      },
      {
        "title": "疫后劳动关系仍受制度塑造",
        "lead": "劳力减少带来议价变化，权力也会试图重新约束它。",
        "points": [
          {
            "label": "1351 年英格兰",
            "text": "劳工法令试图抑制工资上涨并限制流动。"
          },
          {
            "label": "实际结果",
            "text": "土地、执行与政治力量造成不同地方的后果。"
          }
        ],
        "takeaway": "从法律目标追到执行与协商，人口冲击没有统一结局。",
        "anchor": "马由谁来使用"
      }
    ]
  },
  {
    "id": "hi-ecology",
    "scene": "hi-ecology",
    "title": "物种与土地反馈",
    "steps": [
      {
        "title": "新物种经过当地人的主动选择",
        "lead": "原住民的交换、饲养与知识，塑造马在北美的影响。",
        "points": [
          {
            "label": "考古证据",
            "text": "17 世纪前半叶，部分大平原与北落基地区已有养马。"
          },
          {
            "label": "不同节奏",
            "text": "扩散、交通和生活改变因社群、地区与时期而异。"
          }
        ],
        "takeaway": "沿证据与使用追踪扩散，不把全美洲写成同时改变。",
        "anchor": "商品改变土地"
      },
      {
        "title": "经济需求会重画生态",
        "lead": "种植园、放牧和开垦改变森林、水土与物种组合。",
        "points": [
          {
            "label": "收益",
            "text": "远方市场鼓励扩大特定商品生产。"
          },
          {
            "label": "代价",
            "text": "土壤消耗与栖息地变化由当地承担。"
          }
        ],
        "takeaway": "一项经济活动的环境账，要跨越收获和销售之后。",
        "anchor": "维护重接水土"
      },
      {
        "title": "环境既是遗产也是选择",
        "lead": "旧工程、外来物种和土地制度影响后来的人。",
        "points": [
          {
            "label": "反馈",
            "text": "水土变化会反过来改变农业与迁徙选择。"
          },
          {
            "label": "余地",
            "text": "维护、限制开垦与恢复也能改变方向。"
          }
        ],
        "takeaway": "历史环境研究要串起生产、生态反馈和人的应对。",
        "anchor": "缺雨影响哪里"
      }
    ]
  },
  {
    "id": "hi-resilience",
    "scene": "hi-resilience",
    "title": "从歉收到家中饭",
    "steps": [
      {
        "title": "缺雨先改变收成",
        "lead": "气候异常会压低部分地区的农业产出。",
        "points": [
          {
            "label": "联系",
            "text": "运输和库存可把其他地区的粮食接进来。"
          },
          {
            "label": "差异",
            "text": "同年降雨变化不意味着各地都同样歉收。"
          }
        ],
        "takeaway": "先定位受影响的作物和地区，再解释粮食缺口。",
        "anchor": "有米也会挨饿"
      },
      {
        "title": "供给与家庭获取要同时研究",
        "lead": "价格、收入与制度，让有粮的市场旁仍可能有人挨饿。",
        "points": [
          {
            "label": "1943 年孟加拉",
            "text": "米价与部分群体收入的落差，削弱了购买能力。"
          },
          {
            "label": "应对",
            "text": "救济、运输、征收与战争政策改变损失分担。"
          }
        ],
        "takeaway": "一起核查粮源、市场与购买力，别把总量当人人可得。",
        "anchor": "把因果接完整"
      },
      {
        "title": "同一冲击可以走向不同未来",
        "lead": "网络、制度与互助能力决定损失怎样分担。",
        "points": [
          {
            "label": "回看",
            "text": "地图定位联系，时间尺对齐过程，材料检验解释。"
          },
          {
            "label": "判断",
            "text": "普通人的生计是观察宏大变化的重要入口。"
          }
        ],
        "takeaway": "讲历史的因果，要让环境、制度与具体人的行动同时在场。",
        "anchor": "重看世界全景"
      }
    ]
  }
];
