import {chapterModules} from './registry';
import type {Lesson} from '../types';
import {llmReaderRoutes} from '../llmIndex';
import {Heading,Caption,Card,Arrow,DiagramZone,type SelectLesson,type IllustrationPages} from './shared';

export const llmBookOverview: Lesson = {
  id: 'llm-book-overview', title: '前言与阅读指南', scene: 'llm-book-overview', isOverview: true,
  steps: [{
    title: '智以致用：思考便宜，结果却未必可靠', anchor: '任务版图',
    lead: '思考供给再充沛，也不会自动带来可靠交付。',
    points: [
      { label: '工程化', text: '把概率智能变成能承担关键任务的生产力' },
      { label: '规模化', text: '跨过安全、稳定、性能与成本的综合门槛' },
      { label: '组织化', text: '走出 Agent 孤岛，真正进入核心业务流程' },
      { label: '稀缺价值', text: '共同语言、选型判断、一线经验与失败教训' },
    ],
    takeaway: '中间的“以”，是组织、约束并交付智能的工程体系。',
  }, {
    title: '围绕一项任务的成功交付层层咬合', anchor: '阅读路线',
    lead: '设计中心从调一次模型，转向可靠交付一项任务。',
    points: [
      { label: '定边界', text: '架构先定成功标准、形态、自主范围与责任' },
      { label: '做交付', text: '构建组合能力，运行保证任务持续可靠' },
      { label: '控风险', text: '治理让行为可见、权限有界、质量可验证' },
      { label: '建反馈', text: '调优依据轨迹改进，实践检验工程取舍' },
    ],
    takeaway: '7 篇与 30 章全部贯通，按真实问题选择阅读切入口。',
  }, {
    title: '从你正在碰到的问题读起', anchor: '本章导读',
    lead: '五类处境对应不同路线，不必每个人都从头读。',
    points: [
      { label: '初识立项', text: '从调研与架构建立共识，再看构建或行业实践' },
      { label: '生产接入', text: '先查运行与持久状态，再补治理与持续优化' },
      { label: '协作系统', text: '先定任务和行动边界，再读协作、通信与验证' },
      { label: '评估优化', text: '先接观测与数据飞轮，再按需进入模型调优' },
    ],
    takeaway: '点击任一绿色章节胶囊，即可直接跳到对应章节导读。',
  }],
};

function PrefaceWhy() {
  const gaps=[
    {y:130,title:'✕ 工程化断层',sub:'概率智能 → 能承担关键任务的可靠生产力'},
    {y:188,title:'✕ 规模化断层',sub:'单点试验 → 安全、稳定、低成本基础设施'},
    {y:246,title:'✕ 组织化断层',sub:'Agent 孤岛 → 融入核心业务流程与权责'},
  ];
  const values=[
    {x:48,w:166,title:'自洽的共同语言',sub:'跨团队说同一种话'},
    {x:229,w:166,title:'真实的选型判断',sub:'按目标和风险作取舍'},
    {x:410,w:166,title:'一线生产经验',sub:'多方依赖里走过的路'},
    {x:591,w:166,title:'显式的失败教训',sub:'把不该做的事写下来'},
  ];
  return <>
    <Heading title="智以致用：廉价的思考 ≠ 可靠的结果" sub="AI 一分钟能生成十份方案，为什么生产落地依然频频受阻？"/>
    <DiagramZone x={48} y={112} w={140} h={198} title="智" hue="lavender">
      <Card x={63} y={160} w={110} h={65} title="模型认知" sub="理解 / 推理 / 生成" hue="lavender"/>
      <Caption x={118} y={268}>供给 ↑ 成本 ↓</Caption><Caption x={118} y={292}>思考更充沛</Caption>
    </DiagramZone>
    <DiagramZone x={612} y={112} w={140} h={198} title="用" hue="sage">
      <Card x={627} y={160} w={110} h={65} title="任务成功" sub="可核验的业务结果" hue="sage"/>
      <Caption x={682} y={268}>可靠 / 安全</Caption><Caption x={682} y={292}>低成本 / 有责任</Caption>
    </DiagramZone>
    <text x="400" y="114" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#8b5a4d">直接调模型，横亘着三道现实断层</text>
    {gaps.map(g=><g key={g.title}>
      <path d={`M188 ${g.y+23}H220M580 ${g.y+23}H612`} stroke="#b5a6ad" strokeWidth="1.6" strokeDasharray="4 4"/>
      <Card x={222} y={g.y} w={356} h={46} title={g.title} sub={g.sub} hue="peach"/>
    </g>)}
    <Card x={185} y={326} w={430} h={50} title="✓ 以 = Harness 工程体系（破局之桥）" sub="把智能组织起来、约束起来，再可靠交付出去" hue="yellow"/>
    <Arrow points={[[118,310],[118,351],[185,351]]}/><Arrow points={[[615,351],[682,351],[682,310]]}/>
    <Caption x={400} y={404}>生成文字容易，仍需长期沉淀的四种稀缺工程价值</Caption>
    {values.map(v=><Card key={v.title} x={v.x} y={418} w={v.w} h={52} title={v.title} sub={v.sub}/>)}
  </>;
}

const firstLesson=(number:number)=>chapterModules.find(m=>m.number===number)?.lessons[0]?.id;

function BookOverview({onSelectLesson}:{onSelectLesson?:SelectLesson}) {
  return <>
    <Heading title="设计中心变了：不止优化一次模型调用" sub="AI Native（调一次模型）→ Agent Native（围绕一项任务交付）"/>
    <Card x={40} y={110} w={230} h={70} title="先定成功标准与自主边界" sub="架构篇 · 01–02" hue="blue" active
      onClick={onSelectLesson?()=>onSelectLesson('llm-ch01-index'):undefined}/>
    <Card x={530} y={110} w={230} h={70} title="把任务、信息、行动组起来" sub="构建篇 · 03–06" hue="lavender" active onClick={()=>onSelectLesson?.(firstLesson(3)!)}/>
    <Card x={530} y={250} w={230} h={70} title="让任务跨进程可靠运行" sub="运行篇 · 07–12" hue="sage" active onClick={()=>onSelectLesson?.(firstLesson(7)!)}/>
    <Card x={530} y={370} w={230} h={70} title="让行为可见、权限有界" sub="治理篇 · 13–16" hue="peach" active onClick={()=>onSelectLesson?.(firstLesson(13)!)}/>
    <Card x={40} y={250} w={230} h={70} title="从轨迹找到问题并改进" sub="调优篇 · 17–24" hue="yellow" active onClick={()=>onSelectLesson?.(firstLesson(17)!)}/>
    <Card x={40} y={370} w={230} h={70} title="用一线案例检验取舍" sub="实践篇 · 25–29" hue="blue" active onClick={()=>onSelectLesson?.(firstLesson(25)!)}/>
    <Card x={300} y={410} w={200} h={55} title="回看共享平台的长期边界" sub="总结与展望 · 30" hue="lavender" active onClick={()=>onSelectLesson?.(firstLesson(30)!)}/>
    <Card x={300} y={220} w={200} h={85} title="一项任务的成功交付" sub="目标 / 状态 / 行动 / 核验" hue="yellow"/>
    <Arrow points={[[270,145],[400,145],[400,220]]} label="定边界"/>
    <Arrow points={[[645,180],[645,203],[450,203],[450,220]]}/>
    <Arrow points={[[530,278],[500,278]]}/>
    <Arrow points={[[530,405],[520,405],[520,290],[500,290]]}/>
    <Arrow points={[[300,260],[270,260]]}/>
    <Arrow points={[[270,292],[285,292],[285,92],[645,92],[645,110]]} label="评估后重建"/>
    <Arrow points={[[155,370],[155,320]]} label="实证校验"/>
    <Arrow points={[[530,405],[515,405],[515,437],[500,437]]}/>
    <Caption x={400} y={350}>运行事实 → 评估 → 新版本</Caption>
    <Caption x={400} y={471}>7 篇 · 30 章：点击任一篇章直接进入对应导读</Caption>
  </>;
}

function ReadingRoutes({onSelectLesson}:{onSelectLesson?:SelectLesson}) {
  return <>
    <Heading title="按你的真实处境，对号入座" sub="五条针对性阅读路线；点击绿色章节胶囊直达对应导读"/>
    {llmReaderRoutes.map((r,i)=>{
      const y=105+i*73;
      return <g key={r.reader}>
        <Card x={40} y={y} w={290} h={58} title={`${['①','②','③','④','⑤'][i]} ${r.reader}`} sub={r.question} hue="paper"/>
        <Arrow points={[[330,y+29],[360,y+29]]}/>
        {r.route.map((label,j)=>{
          const n=label==='调研报告'?25:label==='相关案例'||label==='行业实践'?25:Number(label.match(/\d+/)?.[0]);
          const target=label==='调研报告'?chapterModules.find(m=>m.number===25)?.lessons.find(l=>l.sourceUrl?.endsWith('/survey.html'))?.id:firstLesson(n);
          const open=Boolean(target);const x=360+j*100;
          return <g key={label}>
            <Card x={x} y={y} w={85} h={58} title={label} sub={open?'点击进入':undefined} hue={open?'sage':'muted'} active={open} dimmed={!open}
              onClick={open&&onSelectLesson?()=>onSelectLesson(target!):undefined}/>
            {j<r.route.length-1&&<Arrow points={[[x+85,y+29],[x+100,y+29]]}/>}
          </g>;
        })}
      </g>;
    })}
    <Caption x={400} y={471}>不必从头通读，按当前面对的工程问题切入即可</Caption>
  </>;
}

export const pages:IllustrationPages={'llm-book-overview': [
    {label:'智以致用的三道现实断层与四种稀缺价值',render:()=> <PrefaceWhy/>},
    {label:'七篇三十章围绕任务交付的分工与反馈闭环',render:(_paused,select)=><BookOverview onSelectLesson={select}/>},
    {label:'五类读者的针对性阅读路线',render:(_paused,select)=><ReadingRoutes onSelectLesson={select}/>},
  ]};

for (const set of Object.values(pages)) for (const page of set) {
 const draw=page.render;
 page.render=(paused,select)=><g className="golden-preface"><style>{`.golden-preface path[marker-end]{filter:none}.golden-preface text[font-size="10.5"],.golden-preface text[font-size="10.8"],.golden-preface text[font-size="11"],.golden-preface text[font-size="11.2"]{font-size:11.5px}`}</style>{draw(paused,select)}</g>;
}
