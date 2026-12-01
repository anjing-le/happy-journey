import type { Lesson } from '../../types';
import { Card, DiagramZone, ArtifactWindow, SlotTape, StepBadge, Arrow, type IllustrationPages } from '../shared';

function Guide({select}:{select?:(id:string)=>void}) {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>一份知识跨过语言、材料与使用场所，哪里会发生变化？</text>
    <text x={52} y={81} fontSize={14}>从谁抄写、谁翻译、谁拿着工具操作，看到知识持续被保存和重做</text>
    <ArtifactWindow x={52} y={111} w={696} h={117} title="不是思想自己走过地图：载体、人员、机构和练习一起支撑传播" hue="blue">
      <SlotTape x={76} y={166} cells={[
        {text:'保存与复制有物质条件',w:216,hue:'yellow'},
        {text:'学习也会校正和创造',w:216,hue:'blue'},
        {text:'技术要适应实际使用',w:216,hue:'sage'},
      ]}/>
    </ArtifactWindow>
    <Card x={52} y={264} w={696} h={63} title="一卷经书留到今天，是因为它天然最容易胜出吗？" sub="泥板、纸张、抄写、印刷与选择性保存" hue="yellow" active onClick={()=>select?.('hi-media')}/>
    <Card x={52} y={353} w={335} h={93} title="译者和学者，只是在替别人保管答案吗？" sub="医书翻译、星盘计算与现场学习" hue="blue" onClick={()=>select?.('hi-translation')}/>
    <Card x={414} y={353} w={334} h={93} title="有了指南针，为什么还不能直接去远航？" sub="配套、用途与使用中的再设计" hue="sage" onClick={()=>select?.('hi-tech')}/>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>从存得下、传得到，继续追到谁能读懂、怎样使用、哪里需要修改</text>
  </>;
}

function Materials() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>泥、植物纤维与动物皮，给文字带来不同的生产和保存条件</text>
    <ArtifactWindow x={52} y={111} w={160} h={303} title="泥板" hue="peach">
      <path d="M80 186Q132 173 184 186V299Q132 313 80 299Z" fill="#ccad8c" stroke="#231f1d" strokeWidth={2}/>
      <path d="M94 210H171 M94 235H171 M94 260H171 M94 285H171" stroke="#927454" strokeWidth={3} strokeDasharray="5 5"/>
      <text x={132} y={347} textAnchor="middle" fontSize={13}>成形与刻写</text>
      <text x={132} y={387} textAnchor="middle" fontSize={12}>耐存也受破损影响</text>
    </ArtifactWindow>
    <ArtifactWindow x={230} y={111} w={160} h={303} title="纸草" hue="yellow">
      <DiagramZone x={253} y={184} w={114} h={120} title="植物纤维层" hue="yellow">
        <path d="M266 216H354 M266 234H354 M266 252H354 M266 270H354 M280 206V288 M310 206V288 M340 206V288" stroke="#bca873" strokeWidth={2}/>
      </DiagramZone>
      <text x={310} y={347} textAnchor="middle" fontSize={13}>加工与卷装</text>
      <text x={310} y={387} textAnchor="middle" fontSize={12}>湿度影响留存</text>
    </ArtifactWindow>
    <ArtifactWindow x={408} y={111} w={160} h={303} title="羊皮" hue="paper">
      <path d="M439 184Q488 199 537 184L528 210L537 281L524 304Q488 292 452 304L439 281L448 210Z" fill="#e6ddc5" stroke="#231f1d" strokeWidth={2}/>
      <text x={488} y={347} textAnchor="middle" fontSize={13}>处理动物皮料</text>
      <text x={488} y={387} textAnchor="middle" fontSize={12}>成本和供给受限</text>
    </ArtifactWindow>
    <ArtifactWindow x={586} y={111} w={160} h={303} title="纸" hue="sage">
      <DiagramZone x={610} y={184} w={112} h={120} title="纤维成页" hue="paper">
        <path d="M624 222H708 M624 248H708 M624 274H708" stroke="#b9baa3" strokeWidth={1.5}/>
      </DiagramZone>
      <text x={666} y={347} textAnchor="middle" fontSize={13}>原料、纸浆与干燥</text>
      <text x={666} y={387} textAnchor="middle" fontSize={12}>纸墨和保管仍需成本</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>气候、火灾、抄写和收藏选择，会改变我们今天能够看见什么，不只是材料耐不耐用</text>
  </>;
}

function Copying() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>留下一卷书，要有材料、训练、校订和愿意保存它的人</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="抄本的制作关系：不是把一个思想直接变成无限份文字" hue="yellow">
      <StepBadge x={101} y={173} num={1}/><StepBadge x={330} y={173} num={2}/><StepBadge x={558} y={173} num={3}/>
      <ArtifactWindow x={78} y={204} w={194} h={140} title="供料与抄写" hue="paper">
        <path d="M108 258H239 M108 283H239 M108 308H205 M233 237L199 301" stroke="#a59474" strokeWidth={2}/>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={204} w={194} h={140} title="校订与整理" hue="blue">
        <SlotTape x={321} y={264} cellH={39} cells={[{text:'核字',w:79,hue:'yellow'},{text:'校次',w:79,hue:'sage'}]}/>
      </ArtifactWindow>
      <ArtifactWindow x={528} y={204} w={194} h={140} title="收藏与再抄" hue="sage">
        <path d="M550 315V255H702V315 M562 255V315 M591 255V315 M620 255V315 M649 255V315 M678 255V315" fill="none" stroke="#9e8a69" strokeWidth={3}/>
      </ArtifactWindow>
      <text x={400} y={387} textAnchor="middle" fontSize={14}>寺院、宫廷、学校和家中收藏，各自选择需要什么、值得再花一遍工夫抄什么</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>文本存世既有思想的吸引力，也有纸墨、训练、经费和具体机构的长期选择</text>
  </>;
}

function DiamondPrint() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>整页刻版与逐字排版，把复制文字变成了不同的劳动</text>
    <ArtifactWindow x={52} y={111} w={327} h={303} title="868 年金刚经：雕版印卷" hue="yellow">
      <DiagramZone x={88} y={171} w={254} h={124} title="一页的内容刻在同一块版上" hue="peach">
        <path d="M111 215H318 M111 239H318 M111 263H318" stroke="#8f7452" strokeWidth={4} strokeDasharray="8 6"/>
      </DiagramZone>
      <Arrow points={[[215,299],[215,328]]}/>
      <SlotTape x={88} y={332} cellH={39} cells={[{text:'上墨覆纸，反复印出同一版面',w:254,hue:'paper'}]}/>
      <text x={215} y={399} textAnchor="middle" fontSize={13}>印页连接成图像、经文与题记的长卷</text>
    </ArtifactWindow>
    <ArtifactWindow x={421} y={111} w={327} h={303} title="活字：字粒可以拆开重排" hue="blue">
      <SlotTape x={445} y={175} cellH={41} cells={[
        {text:'A',w:46,hue:'paper'},{text:'B',w:46,hue:'yellow'},{text:'C',w:46,hue:'sage'},
        {text:'D',w:46,hue:'paper'},{text:'E',w:46,hue:'blue'},{text:'F',w:46,hue:'peach'},
      ]}/>
      <Arrow points={[[584,220],[584,254]]}/>
      <SlotTape x={445} y={258} cellH={41} cells={[
        {text:'F',w:46,hue:'peach'},{text:'A',w:46,hue:'paper'},{text:'D',w:46,hue:'paper'},
        {text:'C',w:46,hue:'sage'},{text:'B',w:46,hue:'yellow'},{text:'E',w:46,hue:'blue'},
      ]}/>
      <text x={584} y={352} textAnchor="middle" fontSize={14}>制作字粒，排版后还能再组合</text>
      <text x={584} y={399} textAnchor="middle" fontSize={13}>文字系统与所需字量影响劳动组织</text>
    </ArtifactWindow>
    <text x={400} y={451} textAnchor="middle" fontSize={15}>东亚雕版、活字和欧洲活字各有发展；纸墨、成本、读者和商业网络影响采用</text>
    <text x={400} y={476} textAnchor="middle" fontSize={13}>能印更多，与人人读得到不同：价格、识字、语言、发行与审查仍然重要</text>
  </>;
}

function MedicalTranslations() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>医书的传译有多条路径，中间的学者也会写出新的体系</text>
    <ArtifactWindow x={52} y={111} w={696} h={133} title="盖伦著述：希腊语医学经过侯奈因等学者的多语言工作" hue="blue">
      <SlotTape x={76} y={173} cellH={42} cells={[
        {text:'希腊语医书',w:216,hue:'paper'},
        {text:'9 世纪侯奈因及团队',w:216,hue:'yellow'},
        {text:'叙利亚语、阿拉伯语传译',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <ArtifactWindow x={52} y={293} w={696} h={137} title="伊本·西那的医典：新的综合著作，也成为后来翻译与学习的对象" hue="sage">
      <SlotTape x={76} y={352} cellH={42} cells={[
        {text:'11 世纪 · 阿拉伯语医典',w:324,hue:'sage'},
        {text:'12 世纪 · 杰拉德译成拉丁语',w:324,hue:'yellow'},
      ]}/>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>两行不是同一本书的四次直传；译者、作者、赞助者和学习社群都参与了知识重组</text>
  </>;
}

function AstrolabePractice() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>1291 年也门的星盘，把几何、观测和当地需要装进一件器物</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="乌马尔·伊本·优素福制作的黄铜星盘" hue="yellow">
      <path d="M223 192V172Q251 150 279 172V192" fill="none" stroke="#231f1d" strokeWidth={3}/>
      <circle cx={251} cy={279} r={88} fill="#dcc692" stroke="#231f1d" strokeWidth={3}/>
      <circle cx={251} cy={279} r={70} fill="#ede0b8" stroke="#231f1d" strokeWidth={1.5}/>
      <ellipse cx={251} cy={299} rx={58} ry={31} fill="none" stroke="#96835e" strokeWidth={1.5}/>
      <ellipse cx={251} cy={279} rx={38} ry={67} fill="none" stroke="#96835e" strokeWidth={1.5}/>
      <path d="M182 279H320 M251 210V348 M192 330L309 227" stroke="#6d6147" strokeWidth={3}/>
      <circle cx={251} cy={279} r={6} fill="#6d6147"/>
      <text x={251} y={392} textAnchor="middle" fontSize={13}>把天体相对位置投到平面，再用于计算</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="使用时必须把理论接回现场" hue="blue">
      <SlotTape x={516} y={174} cellH={42} cells={[{text:'测量太阳或恒星高度',w:214,hue:'yellow'}]}/>
      <SlotTape x={516} y={258} cellH={42} cells={[{text:'按地点与刻度进行推算',w:214,hue:'sage'}]}/>
      <text x={623} y={354} textAnchor="middle" fontSize={14}>观测、计算与用途推动校正</text>
      <text x={623} y={392} textAnchor="middle" fontSize={13}>学习者并非只在保存旧答案</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>医学、天文与数学会在新的问题和实践中发展；翻译、注释、校正与创造要分别辨认</text>
  </>;
}

function LearningNetwork() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>会读星盘说明，不等于已经会制造和操作星盘</text>
    <ArtifactWindow x={52} y={111} w={696} h={123} title="也门星盘制作者留下的著作，有教师对其制作能力的认证" hue="blue">
      <SlotTape x={76} y={171} cellH={42} cells={[
        {text:'书面步骤与几何知识',w:216,hue:'yellow'},
        {text:'教师、训练与实际制作',w:216,hue:'sage'},
        {text:'对能力的具体检验',w:216,hue:'blue'},
      ]}/>
    </ArtifactWindow>
    <DiagramZone x={52} y={287} w={327} h={141} title="书页擅长保存的部分" hue="paper">
      <text x={215} y={346} textAnchor="middle" fontSize={16}>概念、数值、图样与步骤</text>
      <text x={215} y={401} textAnchor="middle" fontSize={14}>能够跨时间阅读、比较与校订</text>
    </DiagramZone>
    <DiagramZone x={421} y={287} w={327} h={141} title="还要在现场练习的部分" hue="sage">
      <text x={584} y={346} textAnchor="middle" fontSize={16}>手感、对准、误差与判断</text>
      <text x={584} y={401} textAnchor="middle" fontSize={14}>示范、反馈与反复操作</text>
    </DiagramZone>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>追踪知识传播，除了书从哪里来，也要找老师、学生、工匠与训练场所</text>
  </>;
}

function Voyaging() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>指南针提供方向，远航还需要船体、海图和会判断海况的人</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="航海能力是一套配合，而非某件发明单独改变世界" hue="blue">
      <circle cx={162} cy={233} r={47} fill="#ead7a4" stroke="#231f1d" strokeWidth={2}/>
      <path d="M162 198L150 248L162 236L174 248Z" fill="#ad6e5a" stroke="#231f1d" strokeWidth={2}/>
      <text x={162} y={310} textAnchor="middle" fontSize={14}>方向知识与仪器</text>
      <path d="M276 282H522L489 327H309Z M399 279V177L491 269H399" fill="#d4bd94" stroke="#231f1d" strokeWidth={2}/>
      <path d="M399 177L308 269H399" fill="#f1e7cc" stroke="#231f1d" strokeWidth={2}/>
      <text x={399} y={365} textAnchor="middle" fontSize={14}>船体、帆与维修物资</text>
      <ArtifactWindow x={565} y={172} w={157} h={159} title="海图与经验" hue="paper">
        <path d="M584 224Q612 247 637 234Q663 221 701 246 M584 276Q612 256 637 270Q663 284 701 262" fill="none" stroke="#92b3bd" strokeWidth={2}/>
        <text x={643} y={309} textAnchor="middle" fontSize={12}>风流与沿岸判断</text>
      </ArtifactWindow>
      <text x={400} y={394} textAnchor="middle" fontSize={13}>港口、资金、补给和船员协作，让知识有机会在海上真正发挥作用</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>问一项技术改变了什么，要把能否制造、怎样使用、谁能承担配套成本一起追完</text>
  </>;
}

function PrintPurposes() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>同一种复制办法，能够服务不同读者和权力目标</text>
    <ArtifactWindow x={52} y={111} w={696} h={303} title="印刷的方向由使用者、需求和约束共同塑造" hue="yellow">
      <ArtifactWindow x={78} y={164} w={194} h={176} title="经典与祈祷" hue="sage">
        <SlotTape x={96} y={222} cellH={41} cells={[{text:'图像',w:79,hue:'yellow'},{text:'经文',w:79,hue:'paper'}]}/>
        <text x={175} y={313} textAnchor="middle" fontSize={13}>宗教实践与供养需要</text>
      </ArtifactWindow>
      <ArtifactWindow x={303} y={164} w={194} h={176} title="历书与商业文书" hue="blue">
        <SlotTape x={321} y={222} cellH={41} cells={[{text:'时日',w:79,hue:'blue'},{text:'交易',w:79,hue:'yellow'}]}/>
        <text x={400} y={313} textAnchor="middle" fontSize={13}>生产、生活与买卖需要</text>
      </ArtifactWindow>
      <ArtifactWindow x={528} y={164} w={194} h={176} title="政治文字" hue="peach">
        <SlotTape x={546} y={222} cellH={41} cells={[{text:'主张',w:79,hue:'peach'},{text:'传播',w:79,hue:'yellow'}]}/>
        <text x={625} y={313} textAnchor="middle" fontSize={13}>争取读者，也受到审查</text>
      </ArtifactWindow>
      <text x={400} y={387} textAnchor="middle" fontSize={14}>能复制，并未替人决定复制什么、怎样发行、谁被允许读到</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>技术效果要到具体用途和发行关系里找，不能只按拥有某项发明给地区排先进落后</text>
  </>;
}

function LatitudePlates() {
  return <>
    <text x={52} y={49} fontSize={22} fontWeight={800}>星盘换了使用地点，就要匹配当地地平线对应的纬度板</text>
    <ArtifactWindow x={52} y={111} w={398} h={303} title="母盘容纳底板，星盘网格在适用的地平线板上转动" hue="yellow">
      <circle cx={177} cy={270} r={69} fill="#d4bc88" stroke="#231f1d" strokeWidth={3}/>
      <circle cx={177} cy={270} r={54} fill="#f1e6c7" stroke="#231f1d" strokeWidth={1.5}/>
      <circle cx={177} cy={253} r={30} fill="none" stroke="#96835e" strokeWidth={2}/>
      <path d="M135 302L160 281L177 294L199 278L216 306 M177 294V322 M160 281L151 247" fill="none" stroke="#96835e" strokeWidth={3}/>
      <circle cx={337} cy={270} r={54} fill="#e6d5a6" stroke="#231f1d" strokeWidth={2}/>
      <ellipse cx={337} cy={288} rx={43} ry={23} fill="none" stroke="#96835e" strokeWidth={1.5}/>
      <path d="M294 270H380 M337 217V323" stroke="#96835e" strokeWidth={1.5}/>
      <Arrow points={[[278,270],[250,270]]}/>
      <text x={177} y={372} textAnchor="middle" fontSize={14}>母盘与可动网格</text>
      <text x={337} y={372} textAnchor="middle" fontSize={14}>匹配地点的底板</text>
    </ArtifactWindow>
    <ArtifactWindow x={498} y={111} w={250} h={303} title="把工具放回使用条件" hue="sage">
      <text x={623} y={190} textAnchor="middle" fontSize={15}>当地纬度与地平线</text>
      <text x={623} y={257} textAnchor="middle" fontSize={15}>刻度、装配与测量误差</text>
      <text x={623} y={324} textAnchor="middle" fontSize={15}>工匠与使用者的知识</text>
      <text x={623} y={391} textAnchor="middle" fontSize={13}>修改与维护也是技术史的一部分</text>
    </ArtifactWindow>
    <text x={400} y={475} textAnchor="middle" fontSize={13}>一件器物保留了使用边界；持续改进不总由著名发明者一次完成，也依靠工匠与用户</text>
  </>;
}

export const pages: IllustrationPages = {
  'hi-guide-17':[{label:'载体翻译知识创造与使用条件的可点击导读',render:(_p,s)=><Guide select={s}/>}],
  'hi-media':[
    {label:'泥板纸草羊皮纸的材料结构与保存条件',render:()=> <Materials/>},
    {label:'供料抄写校订整理与收藏再抄的工序',render:()=> <Copying/>},
    {label:'868金刚经雕版覆纸复制接卷及实际阅读条件',render:()=> <DiamondPrint/>},
  ],
  'hi-translation':[
    {label:'盖伦侯奈因与伊本西那医典的不同传译路径',render:()=> <MedicalTranslations/>},
    {label:'1291也门星盘平面几何观测与当地用途',render:()=> <AstrolabePractice/>},
    {label:'星盘制作者著作教师认证与书面现场训练',render:()=> <LearningNetwork/>},
  ],
  'hi-tech':[
    {label:'指南针船体海图经验港口资金共同构成航海能力',render:()=> <Voyaging/>},
    {label:'印刷经典历书商业和政治文字的不同使用需求',render:()=> <PrintPurposes/>},
    {label:'星盘母盘网格纬度板与不同使用地点的匹配',render:()=> <LatitudePlates/>},
  ],
};

// Historical drawings, prose and next-page previews are maintained together.
export const lessons: Lesson[] = [
  {
    "id": "hi-guide-17",
    "scene": "hi-guide-17",
    "title": "本章导读",
    "isOverview": true,
    "steps": [
      {
        "title": "知识在保存、翻译和使用中不断重做",
        "lead": "载体、翻译与使用，让知识在流动中不断变化。",
        "points": [
          {
            "label": "生活",
            "text": "泥板、纸草、羊皮与纸各有制作和保管条件。"
          },
          {
            "label": "联系",
            "text": "希腊、叙利亚语、阿拉伯语和拉丁语之间存在多段翻译。"
          },
          {
            "label": "变化",
            "text": "指南针、船体与海图共同参与航海能力的变化。"
          }
        ],
        "takeaway": "研究知识传播，要找具体载体、译者和学习场所，再辨认保存、校正与新创造。",
        "anchor": "四种材料载体"
      }
    ]
  },
  {
    "id": "hi-media",
    "scene": "hi-media",
    "title": "载体抄写与印刷",
    "steps": [
      {
        "title": "载体改变保存的方式",
        "lead": "泥板、纸草、羊皮与纸各有制作和保管条件。",
        "points": [
          {
            "label": "材料",
            "text": "成本、耐用性和运输重量影响使用范围。"
          },
          {
            "label": "保存",
            "text": "气候、火灾与收藏选择改变后人能看到的内容。"
          }
        ],
        "takeaway": "知识史先问载体怎样生产和保存。",
        "anchor": "抄本需要人手"
      },
      {
        "title": "一本书是许多工序的结果",
        "lead": "抄写、校订、装订与供给材料都需要时间。",
        "points": [
          {
            "label": "机构",
            "text": "寺院、宫廷、学校和家庭收藏各有选择。"
          },
          {
            "label": "差异",
            "text": "愿意保存什么，决定哪些内容容易流传。"
          }
        ],
        "takeaway": "不能把文本存世简单看作思想自然胜出。",
        "anchor": "刻版还是排字"
      },
      {
        "title": "复制方式重组了制作劳动",
        "lead": "整页刻版和逐字排版，需要不同的材料与组织。",
        "points": [
          {
            "label": "具体实物",
            "text": "868 年金刚经印卷体现雕版的图文复制。"
          },
          {
            "label": "采用条件",
            "text": "字量、纸墨、成本与发行改变不同办法的效用。"
          }
        ],
        "takeaway": "比较复制技术时，继续追踪实际读者和发行条件。",
        "anchor": "医书怎样跨语"
      }
    ]
  },
  {
    "id": "hi-translation",
    "scene": "hi-translation",
    "title": "翻译、观测与学习",
    "steps": [
      {
        "title": "译者与作者共同重组知识",
        "lead": "跨语言学习依靠具体文本、人员和机构，并非一次直传。",
        "points": [
          {
            "label": "多语工作",
            "text": "侯奈因等学者参与希腊医学的多语言传译。"
          },
          {
            "label": "新的综合",
            "text": "伊本·西那医典后来在 12 世纪译成拉丁语。"
          }
        ],
        "takeaway": "分别辨认翻译、注释、综合与新发现，保留中间人的作用。",
        "anchor": "星盘接回观测"
      },
      {
        "title": "学者继续计算和校正知识",
        "lead": "当地观测与需求，让学习者成为新的作者和制作者。",
        "points": [
          {
            "label": "1291 年也门",
            "text": "乌马尔的黄铜星盘结合几何与实际观测。"
          },
          {
            "label": "实践",
            "text": "时间与天体计算要求匹配地点、刻度和测量。"
          }
        ],
        "takeaway": "不把任何地区只写成知识仓库，要追它提出和解决的问题。",
        "anchor": "现场怎样学会"
      },
      {
        "title": "纸上步骤还要接上手里本领",
        "lead": "书面保存与现场训练，承担不同的传授任务。",
        "points": [
          {
            "label": "书面",
            "text": "公式、步骤与图样能跨时间比较校订。"
          },
          {
            "label": "现场",
            "text": "星盘制作者的教师认证体现实际能力检验。"
          }
        ],
        "takeaway": "找书籍路线时，也找教师、学生、工匠与训练场所。",
        "anchor": "远航需要配套"
      }
    ]
  },
  {
    "id": "hi-tech",
    "scene": "hi-tech",
    "title": "发明怎样变成能力",
    "steps": [
      {
        "title": "一件工具需要许多配合",
        "lead": "指南针、船体与海图共同参与航海能力的变化。",
        "points": [
          {
            "label": "技艺",
            "text": "会造船与会航行是不同但相连的知识。"
          },
          {
            "label": "条件",
            "text": "港口、资金和航海者经验决定能否远航。"
          }
        ],
        "takeaway": "技术效果来自整套配合，别让单一发明包办历史。",
        "anchor": "印刷用在何处"
      },
      {
        "title": "掌握技术的人会作不同选择",
        "lead": "印刷可用于经典、历书、商业文书与政治宣传。",
        "points": [
          {
            "label": "需求",
            "text": "市场、宗教与国家推动不同内容。"
          },
          {
            "label": "约束",
            "text": "审查和读者结构也改变使用方向。"
          }
        ],
        "takeaway": "解释技术影响，先查谁在使用、为了解决什么问题。",
        "anchor": "底板匹配地点"
      },
      {
        "title": "使用条件推动工具继续调整",
        "lead": "工具效用依赖场所、操作与维护，不只依赖首次发明。",
        "points": [
          {
            "label": "星盘底板",
            "text": "不同地平线对应的纬度板，体现使用边界。"
          },
          {
            "label": "持续变化",
            "text": "工匠与用户通过维修和改动解决现场问题。"
          }
        ],
        "takeaway": "把技术史写到使用和维护，才能看见能力怎样持续形成。",
        "anchor": "疫病沿路传播"
      }
    ]
  }
];
