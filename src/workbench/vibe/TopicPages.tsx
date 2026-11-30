import { useState } from 'react';
import type { Chapter,Lesson } from '../types';
import { ReadingSurface } from '../ReadingSurface';
import { Title,Note,Card,type Pages } from './shared';
import { terms } from './topics/terms';
import { outline } from './topics/outline';
import type { Term } from './topics/types';
import { ControlLab } from './ControlLab';
import { StyleLab } from './StyleLab';
import { MechanismLab,MechanismSand,KnowledgeLab,backendTrace } from './MechanismLab';
export const termById=new Map<string,Term>(terms.map(t=>[t.id,t]));
export function TopicLab({term:t,step}:{term:Term;step:number}){
 const [answer,setAnswer]=useState<number|null>(null);const correct=t.id.charCodeAt(0)%2;
 const choices=correct===0?[t.boundary,wrongAnswer(t)]:[wrongAnswer(t),t.boundary];
 return <ReadingSurface interactive className="vc-topic" label={`${t.title}本地教学实验`}><div onKeyDown={e=>e.stopPropagation()}>
 <header><small>{t.part} / {t.category} · {t.english}</small><h2>{step===2?'遇到这种情况，怎么判断？':t.title}</h2><p>{t.example}</p></header>
 {step===2?<div className="vc-quiz"><h3>你看到演示有了反馈，还需要注意什么？</h3>{choices.map((s,i)=><button key={s} aria-pressed={answer===i} onClick={()=>setAnswer(i)}>{s}</button>)}{answer!==null&&<output role="status">{answer===correct?'✓ 判断有边界':'✕ 这个结论超出了证据'}<p>{t.claim}。{t.boundary}。</p></output>}<button className="vc-quiz-reset" onClick={()=>setAnswer(null)}>重新判断</button></div>:<>
 <section className="vc-exhibit">{t.part==='前端'?<ControlLab term={t} variant={step===1}/>:t.part==='设计风格'?<StyleLab term={t}/>:t.part==='后端'?<MechanismLab term={t}/>:<KnowledgeLab term={t}/>}</section>
 <aside className="vc-experiment-note"><b>{step===0?'先辨认机制':'改变一个条件，再核对结果'}</b><p>{t.claim}。</p><p>{t.boundary}。</p></aside></>}
 <footer>本地教学模拟 · 不连接真实账号、数据库、AI或支付服务 · 刷新重置</footer>
 </div></ReadingSurface>;
}
function wrongAnswer(t:Term){const byPart:Record<string,string>={前端:'只要视觉效果正确，就说明业务结果已经完成',后端:'这一层通过，就可以认定后面所有层都成功',产品:'没有用户证据也能把推测当成确定事实',测试:'这项检查通过，就可以断定系统没有其他缺陷',技术栈:'选好工具名称，就不需要验证实际运行结果',AI:'模型回答得很肯定，就不需要额外核对',Git:'本地看见变化，就说明远端和线上都已同步',设计风格:'套用这套配色，就不必再检查内容和操作'};return byPart[t.part]}
export function lessonFor(t:Term):Lesson{return{id:'vc-term-'+t.id,title:t.title,scene:'vc-term-'+t.id,steps:[
 {anchor:'动手核对',title:t.title+'：看见具体机制',lead:t.claim,points:[{label:'现场',text:t.example},{label:'边界',text:t.boundary}],takeaway:'把动作、可见反馈与最终业务结果分开判断。'},
 {anchor:'检验判断',title:t.title+'：改变条件后会怎样',lead:t.boundary,points:[{label:'条件',text:t.example},{label:'验收',text:t.boundary}],takeaway:'改变实验条件，核对哪些结论仍然成立。'},
 {anchor:'继续阅读',title:t.title+'：别从局部推出全部',lead:t.boundary,points:[{label:'判断',text:'根据演示场景选出没有超出证据的结论'},{label:'依据',text:t.claim}],takeaway:t.boundary},
]}}
export const topicPages:Pages={};
export const topicChapters:Chapter[]=outline.map((c,index)=>{
 const ts=c.ids.map(id=>termById.get(id)!);const guide='vc-guide-'+c.id;
 topicPages[guide]=[{label:c.title+'问题导读',render:(_p,select)=><><Title title={chapterHook(c.part,c.title)} sub="从手边的操作切入，先看结果在哪一层成立"/>{ts.map((t,i)=><Card key={t.id} x={56+(i%2)*350} y={112+Math.floor(i/2)*110} w={332} h={88} title={t.title+'：哪里容易看错？'} sub={t.boundary} hue={i%2?'sage':'yellow'} active onClick={()=>select?.('vc-term-'+t.id)}/>)}<Note y={477}>点一个具体问题，进入能操作、能核对的实验。</Note></>}];
 for(const t of ts){topicPages['vc-term-'+t.id]=[0,1,2].map(step=>({label:t.title+(step===2?'判断练习':'机制实验'),interactive:!(t.part==='后端'&&step===0),canvas:t.part==='后端'&&step===0?'iso':'2d',render:paused=>t.part==='后端'&&step===0?<MechanismSand term={t} paused={paused}/>:<TopicLab key={t.id+'-'+step} term={t} step={step}/>}))}
 return{id:c.id,title:String(index+1).padStart(2,'0')+' · '+c.title,part:c.part,swatch:c.swatch,lessons:[{id:guide,title:'本章导读',scene:guide,isOverview:true,steps:[{anchor:'选个问题',title:chapterHook(c.part,c.title),lead:'先说清要完成的动作，再辨认机制负责的范围。',points:[{label:'操作',text:'对照一个真实需求，进入下面的具体实验'},{label:'证据',text:'观察条件改变后，结果在哪一层成立'}],takeaway:'名称是沟通入口；适用边界决定能否用对。'}]},...ts.map(lessonFor)]};
});
function chapterHook(part:string,title:string){const p:Record<string,string>={前端:'画面对了，操作就一定对吗？',后端:'收到结果，就代表业务完成了吗？',产品:'要做的功能，真的解决这个问题吗？',测试:'这盏绿灯究竟证明了哪一层？',技术栈:'工具选好了，为什么还跑不起来？',AI:'AI说能做，谁检查它实际做了什么？',Git:'这次改动到底保存在哪一层？',设计风格:'换了风格，内容还看得清吗？'};return p[part]}
export function auditTopicCoverage(){return{terms:terms.length,sourceExercises:terms.filter(t=>t.sourcePractice).length,missingTrace:terms.filter(t=>t.part==='后端'&&!backendTrace(t.id)).map(t=>t.id)}}
