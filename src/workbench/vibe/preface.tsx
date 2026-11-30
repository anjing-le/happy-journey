import type { Lesson } from '../types';
import { Title,Note,Card,Arrow,DiagramZone,StepBadge,type Pages } from './shared';
const target='vc-save-guide';
export const preface:Lesson={id:'vc-preface',title:'前言与学习地图',scene:'vc-preface',isOverview:true,steps:[
 {anchor:'看交付链',title:'能让 AI 写出来，还要能判断对不对',lead:'表达清楚、看懂变化、拿到证据，才算完成一次迭代。',points:[{label:'意图',text:'说清谁在什么情况下要完成什么事'},{label:'变化',text:'观察界面、请求和数据怎样对应变化'},{label:'证据',text:'把成功、失败与刷新读回分别验收'}],takeaway:'从一个按钮开始，练出能迁移到整个产品的判断。'},
 {anchor:'选择入口',title:'一次需求怎样走到可靠交付',lead:'六部分围绕同一次交付展开，术语用于解决问题。',points:[{label:'说明白',text:'需求与约束决定做什么，界面反馈表达当前进度'},{label:'接起来',text:'布局适配人，接口与存储承接真实数据'},{label:'交出去',text:'测试、版本与部署让结果能复查和回退'}],takeaway:'当前开放保存样板，其余章节先作为学习目录。'},
 {anchor:'试试保存',title:'带着正在遇到的问题来读',lead:'先找到你眼前的故障，再补恰好用得上的概念。',points:[{label:'不会描述',text:'从用户动作、对象与验收结果描述需求'},{label:'页面不对',text:'比较输入、等待、成功与失败时实际显示什么'},{label:'数据不见',text:'分清本地状态、请求回执与保存后的读回'}],takeaway:'样板里的界面可以操作，失败与回执丢失也能试。'},
]};
function Why({select}:{select?:(id:string)=>void}){return <><Title title="“保存好了”这四个字，到底谁说了算？" sub="同一次点击，界面、请求与存储可能处在不同的进度"/>
 <DiagramZone x={50} y={126} w={700} h={242} title="一个看起来完成了的需求" hue="yellow">
 <rect x={78} y={159} width={225} height={175} rx={15} fill="#fffdf9" stroke="#29251f" strokeWidth={2}/>
 <text x={99} y={190} fontSize={14} fontWeight={700}>个人资料</text><rect x={99} y={210} width={181} height={40} rx={8} fill="#f4efe3"/>
 <text x={116} y={235} fontSize={14}>安静</text><rect x={99} y={268} width={181} height={43} rx={9} fill="#bdd2ad" stroke="#29251f"/>
 <text x={190} y={294} textAnchor="middle" fontSize={15} fontWeight={700}>✓ 已保存？</text>
 {['只是改了按钮文字','请求还在路上','数据根本没有写入'].map((v,i)=><g key={v}><StepBadge x={384} y={181+i*62} num={i+1}/><text x={414} y={186+i*62} fontSize={15}>{v}</text></g>)}
 </DiagramZone>
 <Note y={409}>我们要练的能力：把一句要求，拆成可观察、可验证的变化。</Note>
 <Card x={240} y={435} w={320} h={46} title="从保存按钮开始拆解" hue="yellow" active onClick={()=>select?.(target)}/>
 </>}
function Chain({select}:{select?:(id:string)=>void}){const items=[['说清需求','谁保存什么，什么算成功'],['界面交互','点击以后，状态怎样变化'],['布局视觉','触屏、键盘与屏幕都能用'],['数据后端','请求得到怎样的写入保证'],['协作交付','测试、版本与回退留证据'],['品控复盘','用失败现场反查遗漏']];return <><Title title="不是背完术语，而是交出一个能用的东西" sub="按交付链组织课程；未开放部分标为待制作"/>
 {items.map(([title,sub],i)=><g key={title}><Card x={48+(i%3)*242} y={125+Math.floor(i/3)*143} w={220} h={109} title={title} sub={sub} hue={i===0?'yellow':'muted'} active={i===0} dimmed={i!==0} onClick={i===0?()=>select?.(target):undefined}/><Note x={158+(i%3)*242} y={250+Math.floor(i/3)*143}>{i===0?'保存样板 · 点击进入':'目录已列 · 待制作'}</Note></g>)}
 <Note y={455}>从需求到验收往返迭代；前面的判断，会决定后面的成本。</Note></>}
function Routes({select}:{select?:(id:string,step?:number)=>void}){return <><Title title="你现在卡在哪一步？" sub="先带着一个具体问题读；这一组都从保存现场切入"/>
 {[
 ['点了以后没动静','输入与等待怎样反馈？','vc-save-ui'],
 ['提示成功却没保存','谁负责发出可信回执？','vc-save-receipt'],
 ['失败之后不敢再点','没写入，还是回执丢了？','vc-save-failure'],
 ['连点或重试会重复吗','界面防连点和服务端去重各管什么？','vc-save-verify'],
 ].map(([title,sub,id],i)=><Card key={id} x={85} y={112+i*88} w={630} h={69} title={title} sub={sub} hue={i%2?'sage':'yellow'} active onClick={()=>select?.(id)}/>)}
 <Note y={485}>这是一组教学模拟；它不会把你的输入上传到真实服务。</Note></>}
export const pages:Pages={'vc-preface':[
 {label:preface.steps[0].title,render:(_p,select)=> <Why select={select}/>},
 {label:preface.steps[1].title,render:(_p,select)=><Chain select={select}/>},
 {label:preface.steps[2].title,render:(_p,select)=><Routes select={select}/>},
]};
