import type { Lesson } from '../types';
import { Title,Note,Card,DiagramZone,StepBadge,type Pages } from './shared';
import { outline } from './topics/outline';
export const preface:Lesson={id:'vc-preface',title:'前言与学习地图',scene:'vc-preface',isOverview:true,steps:[
 {anchor:'看交付链',title:'能让AI写出来，还要能判断对不对',lead:'说清需求、观察变化、核对证据，才算一次交付。',points:[{label:'意图',text:'说明谁在何种情况下，要完成什么动作'},{label:'变化',text:'界面、请求、版本和数据分别发生了什么'},{label:'证据',text:'成功、失败、重试与刷新读回分别验收'}],takeaway:'先试保存按钮，再把判断迁移到整个产品。'},
 {anchor:'按问题读',title:'八类知识围绕同一份交付咬合',lead:'360个概念都已开放，按眼前问题选入口。',points:[{label:'想清楚',text:'产品与设计先确定对象、价值与信息重点'},{label:'接起来',text:'前端、后端和技术栈让任务变成可运行机制'},{label:'交出去',text:'AI协作、测试与Git让变化有边界、结果有证据'}],takeaway:'另有九章官网实战与25项表达、界面品控。'},
 {anchor:'试试保存',title:'从你正在遇到的阻碍开始',lead:'不用从头背术语，先找到一个真实问题。',points:[{label:'界面不对',text:'控件、排版和布局实验可以亲手操作'},{label:'数据不见',text:'沿请求、提交、回执和读回分层检查'},{label:'AI改坏',text:'补齐上下文、范围、权限和检查条件'}],takeaway:'实验全部是本地教学，不连接真实业务服务。'},
]};
function Why({select}:{select?:(id:string)=>void}){return <><Title title="“保存好了”这四个字，到底谁说了算？" sub="同一次点击，界面、请求与存储可能处在不同的进度"/>
 <DiagramZone x={50} y={126} w={700} h={242} title="一个看起来完成了的需求" hue="yellow"><rect x={78} y={159} width={225} height={175} rx={15} fill="#fffdf9" stroke="#29251f" strokeWidth={2}/><text x={99} y={190} fontSize={14} fontWeight={700}>个人资料</text><rect x={99} y={210} width={181} height={40} rx={8} fill="#f4efe3"/><text x={116} y={235} fontSize={14}>安静</text><rect x={99} y={268} width={181} height={43} rx={9} fill="#bdd2ad" stroke="#29251f"/><text x={190} y={294} textAnchor="middle" fontSize={15} fontWeight={700}>✓ 已保存？</text>{['只是改了按钮文字','请求还在路上','数据根本没有写入'].map((v,i)=><g key={v}><StepBadge x={384} y={181+i*62} num={i+1}/><text x={414} y={186+i*62} fontSize={15}>{v}</text></g>)}</DiagramZone><Note y={409}>把一句要求，拆成可观察、可验证的变化。</Note><Card x={240} y={435} w={320} h={46} title="从保存按钮开始拆解" hue="yellow" active onClick={()=>select?.('vc-save-guide')}/></>}
const parts=[['产品','谁在什么场景完成什么事？'],['设计风格','什么该先看到，什么可以省？'],['前端','手指、键盘能顺畅操作吗？'],['后端','请求被接收后，数据真的变了吗？'],['技术栈','代码如何运行和生成交付产物？'],['AI','AI看到了什么，允许它做什么？'],['测试','每项检查究竟证明哪个范围？'],['Git','变更在哪，怎样分享与恢复？']];
function Chain({select}:{select?:(id:string)=>void}){return <><Title title="一次产品交付，会在哪些地方掉链子？" sub="八类知识全部开放 · 每张卡都能直接进入对应实验"/>{parts.map(([part,q],i)=>{const ch=outline.find(c=>c.part===part)!;return <Card key={part} x={54+(i%2)*352} y={100+Math.floor(i/2)*89} w={336} h={75} title={part+' · '+outline.filter(c=>c.part===part).reduce((n,c)=>n+c.ids.length,0)+'个概念'} sub={q} hue={i%2?'sage':'yellow'} active onClick={()=>select?.('vc-guide-'+ch.id)}/>})}<Note y={484}>定义问题 → 构建机制 → 检查结果 → 用真实反馈调整</Note></>}
function Routes({select}:{select?:(id:string)=>void}){return <><Title title="你现在卡在哪一步？" sub="从故障进入，再补齐恰好用得上的概念"/>{[
 ['点了保存却没把握','亲手试正常、失败与回执丢失','vc-save-ui'],
 ['页面挤，手机看不清','改布局、间距与内容溢出','vc-term-responsive-design'],
 ['AI老是把别处改坏','查看范围、上下文与检查条件','vc-term-project-rules'],
 ['想做一整套产品官网','从职责分工到手机适配与上线检查','vc-site-0-guide'],
 ['文案像口号，控件像摆设','比较25种表达与交互问题的修正','vc-edit-guide-0'],
 ].map(([title,sub,id],i)=><Card key={id} x={85} y={100+i*74} w={630} h={62} title={title} sub={sub} hue={i%2?'sage':'yellow'} active onClick={()=>select?.(id)}/>)}<Note y={487}>用⌘K搜索章节与词条；也可以从左侧分类逐步阅读。</Note></>}
export const pages:Pages={'vc-preface':[{label:preface.steps[0].title,render:(_p,select)=><Why select={select}/>},{label:preface.steps[1].title,render:(_p,select)=><Chain select={select}/>},{label:preface.steps[2].title,render:(_p,select)=><Routes select={select}/>}]};
