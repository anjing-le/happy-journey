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
    {y:134,title:'工程化',from:'生成了答案',to:'交付能核验',example:'改文件 → 跑测试 → 留下结果'},
    {y:210,title:'规模化',from:'单点能跑通',to:'低成本可靠运行',example:'并发配额 / 故障恢复 / 权限边界'},
    {y:286,title:'组织化',from:'个人 Agent 孤岛',to:'进入业务责任链',example:'谁批准 → 谁执行 → 谁承担结果'},
  ];
  const values=['共同语言','选型判断','一线经验','失败教训'];
  return <>
    <Heading title="思考便宜了，可靠的结果仍需工程兑现" sub="生成一份建议，与把一次真实变更安全交付，是两种完成标准"/>
    <DiagramZone x={35} y={118} w={145} h={260} title="智 · 概率输出" hue="lavender">
      <text x={107} y={167} textAnchor="middle" fontSize={14} fontWeight={750}>候选答案很多</text>
      {[0,1,2].map(i=><g key={i}><rect x={60+i*8} y={193+i*24} width={79} height={58} rx={5} fill="#f4eef9" stroke="#7f6b8e"/><text x={99+i*8} y={222+i*24} textAnchor="middle" fontSize={12}>{`方案 ${i+1}`}</text></g>)}
      <text x={107} y={345} textAnchor="middle" fontSize={12}>供给增加 · 成本下降</text>
    </DiagramZone>
    <DiagramZone x={620} y={118} w={145} h={260} title="用 · 业务结果" hue="sage">
      <text x={692} y={167} textAnchor="middle" fontSize={14} fontWeight={750}>变更收据</text>
      {['✓ 目标已达成','✓ 测试可复核','✓ 权限有边界','✓ 结果有责任人'].map((v,i)=><g key={v}><rect x={634} y={190+i*35} width={117} height={28} rx={5} fill="#edf3e5"/><text x={692} y={209+i*35} textAnchor="middle" fontSize={11.5}>{v}</text></g>)}
    </DiagramZone>
    {gaps.map(g=><g key={g.title}>
      <text x={208} y={g.y+7} fontSize={12} fontWeight={750} fill="#795c45">{`${g.title}断层`}</text>
      <text x={208} y={g.y+31} fontSize={12}>{g.from}</text><text x={586} y={g.y+31} textAnchor="end" fontSize={12} fontWeight={700}>{g.to}</text>
      <Arrow points={[[333,g.y+27],[430,g.y+27]]}/>
      <text x={400} y={g.y+55} textAnchor="middle" fontSize={11.5} fill="#6e6365">{g.example}</text>
    </g>)}
    <Card x={210} y={371} w={380} h={49} title="以 = Harness 工程体系" sub="把候选智能变成有约束、有证据的持续交付" hue="yellow"/>
    <text x={400} y={447} textAnchor="middle" fontSize={12}>生成再快，也替代不了长期打磨的工程价值</text>
    {values.map((value,i)=><g key={value}><rect x={35+i*187} y={460} width={169} height={27} rx={8} fill="#eee7d8" stroke="#645b55"/><text x={119+i*187} y={478} textAnchor="middle" fontSize={12} fontWeight={700}>{value}</text></g>)}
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
    <DiagramZone x={300} y={220} w={200} h={92} title="任务收据" hue="yellow">
      {['目标：修复缺陷','行动：受控改动','证据：测试已通过'].map((v,i)=><text key={v} x={400} y={244+i*25} textAnchor="middle" fontSize={12}>{v}</text>)}
    </DiagramZone>
    <Arrow points={[[270,145],[400,145],[400,220]]} label="定边界"/>
    <Arrow points={[[645,180],[645,203],[450,203],[450,220]]}/>
    <Arrow points={[[530,278],[500,278]]}/>
    <Arrow points={[[530,405],[520,405],[520,290],[500,290]]}/>
    <Arrow points={[[300,260],[270,260]]}/>
    <Arrow points={[[270,292],[285,292],[285,92],[645,92],[645,110]]} label="评估后重建"/>
    <Arrow points={[[155,370],[155,320]]} label="实证校验"/>
    <Arrow points={[[530,405],[515,405],[515,437],[500,437]]}/>
    <Caption x={400} y={350}>运行事实 → 评估 → 新版本</Caption>
    <Caption x={400} y={489}>7 篇 · 30 章：点击任一篇章直接进入对应导读</Caption>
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
          const target=label==='调研报告'?chapterModules.find(m=>m.number===25)?.lessons.find(l=>l.id.includes('survey'))?.id:firstLesson(n);
          const open=Boolean(target);const x=360+j*100;
          return <g key={label}>
            <Card x={x} y={y} w={85} h={58} title={label} sub={open?'点击进入':undefined} hue={open?'sage':'muted'} active={open} dimmed={!open}
              onClick={open&&onSelectLesson?()=>onSelectLesson(target!):undefined}/>
            {j<r.route.length-1&&<Arrow points={[[x+85,y+29],[x+100,y+29]]}/>}
          </g>;
        })}
      </g>;
    })}
    <Caption x={400} y={489}>不必从头通读，按当前面对的工程问题切入即可</Caption>
  </>;
}

export const pages:IllustrationPages={'llm-book-overview': [
    {label:'智以致用的三道现实断层与四种稀缺价值',render:()=> <PrefaceWhy/>},
    {label:'七篇三十章围绕任务交付的分工与反馈闭环',render:(_paused,select)=><BookOverview onSelectLesson={select}/>},
    {label:'五类读者的针对性阅读路线',render:(_paused,select)=><ReadingRoutes onSelectLesson={select}/>},
  ]};
