import { ReadingSurface } from '../ReadingSurface';
import './history.css';
import { cloneElement,useState,type ReactElement,type SVGProps } from 'react';
import { IllustrationCanvas } from '../IllustrationPrimitives';
import { historyPreface } from './data';
function Title({title,sub}:{title:string;sub:string}){return <><text x={400} y={43} textAnchor="middle" fontSize={23} fontWeight={750} fill="#425b3c">{title}</text><text x={400} y={72} textAnchor="middle" fontSize={13} fill="#718066">{sub}</text></>}
const regions=[
 {name:'东亚',x:637,y:187,hint:'国家怎样组织资源？区域内部有哪些并存的政治体？'},
 {name:'南亚',x:552,y:251,hint:'政治、宗教与城市网络，怎样在不同地方结合？'},
 {name:'西亚与北非',x:467,y:205,hint:'陆路与海路的相遇，改变了哪些人的选择？'},
 {name:'欧洲',x:407,y:137,hint:'不同地区的权力、城市与共同体怎样联系？'},
 {name:'撒哈拉以南非洲',x:407,y:302,hint:'把国家、聚落与交换网络放回各自的地理环境。'},
 {name:'美洲',x:196,y:228,hint:'先认识各地区自己的历史，避免只从外来接触写起。'},
 {name:'东南亚与大洋洲',x:637,y:329,hint:'海洋既是环境也是联系：迁徙、航行与社会如何交织？'},
];
function World(){const[selected,setSelected]=useState(0);return <><Title title="不是一个国家讲完，再换另一个国家" sub="点击观察区域；以后以共同年份并排，追踪各自的经历与相互联系"/>
 <g stroke="#92a380" strokeWidth={1.8} fill="#e4ead8" strokeLinejoin="round">
 <path d="M91 151Q107 112 171 115L225 143 249 178 226 220 196 235 168 212 137 205 112 181Z"/>
 <path d="M216 239Q259 240 281 276L271 310 246 355 226 378 216 332 198 285Z"/>
 <path d="M362 158L392 117 427 120 457 151 435 180 389 177Z"/>
 <path d="M394 195Q439 183 478 211L492 264 460 320 428 343 399 300 378 245Z"/>
 <path d="M456 151Q488 117 560 119L650 143 695 185 667 224 619 232 587 264 548 254 525 213 483 204Z"/>
 <path d="M585 271Q615 268 638 287L647 303 626 309 604 291Z"/>
 <path d="M641 323Q677 300 710 327L722 357 685 374 650 358Z"/>
 </g>
 {regions.map((r,i)=>{const w=r.name.length>7?152:r.name.length>4?132:100;return <g key={r.name} role="button" tabIndex={0} aria-label={`观察${r.name}`} aria-pressed={i===selected} style={{cursor:'pointer'}} onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();setSelected(i)}}}>
 <rect x={r.x-w/2} y={r.y-15} width={w} height={30} rx={14} fill={i===selected?'#cadbb8':'#fffdf6'} stroke="#48563e" strokeWidth={i===selected?2.4:1.5}/><text x={r.x} y={r.y+5} textAnchor="middle" fontSize={13} fontWeight={i===selected?750:550}>{r.name}</text></g>})}
 <rect x={58} y={401} width={684} height={64} rx={12} fill="#edf1e5" stroke="#9cab8a"/>
 <text x={80} y={425} fontSize={14} fontWeight={700} fill="#425b3c">{`${regions[selected].name} · 先带一个问题进去`}</text>
 <text x={80} y={450} fontSize={12.5}>{regions[selected].hint}</text>
 <text x={400} y={489} textAnchor="middle" fontSize={10.5} fill="#718066">区域位置示意，不是现代国界、历史疆界或文明版图；颜色不表示先进程度。</text>
 </>}
function Parallel(){const x=(year:number)=>170+(year-900)*2;return <><Title title="约公元 1000 年前后：把叙述放到同一时间窗" sub="共同刻度只帮助定位；不是把不同社会排成一条升级顺序"/>
 <rect x={x(1000)-3} y={110} width={6} height={336} fill="#b4c49b" opacity={.7}/>
 {[900,950,1000,1050,1100,1150].map(year=><g key={year}><line x1={x(year)} x2={x(year)} y1={106} y2={115} stroke="#758168"/><text x={x(year)} y={98} textAnchor="middle" fontSize={12}>{year}</text></g>)}
 <text x={52} y={170} fontSize={14} fontWeight={700}>东亚</text>
 <rect x={x(960)} y={145} width={x(1127)-x(960)} height={29} rx={7} fill="#e9dba6" stroke="#88784f"/><text x={465} y={165} textAnchor="middle" fontSize={12}>北宋 · 960–1127</text>
 <rect x={x(907)} y={184} width={x(1125)-x(907)} height={29} rx={7} fill="#d9dfc6" stroke="#82916e"/><text x={412} y={204} textAnchor="middle" fontSize={12}>辽 · 907–1125</text>
 <text x={52} y={263} fontSize={14} fontWeight={700}>南亚南部</text>
 <rect x={170} y={240} width={500} height={33} rx={7} fill="#e8d3bf" stroke="#ae8d71"/><text x={420} y={262} textAnchor="middle" fontSize={12}>朱罗王朝 · 此处只截取 900–1150 的观察窗口</text>
 <text x={52} y={331} fontSize={14} fontWeight={700}>东地中海</text>
 <rect x={x(976)} y={306} width={x(1025)-x(976)} height={33} rx={7} fill="#d8d1e8" stroke="#8a80a0"/><text x={371} y={328} textAnchor="middle" fontSize={11}>巴西尔二世</text>
 <text x={558} y={328} textAnchor="middle" fontSize={12}>在位 976–1025 · 拜占庭</text>
 <text x={52} y={404} fontSize={14} fontWeight={700}>西非</text>
 <rect x={x(1000)} y={380} width={x(1100)-x(1000)} height={33} rx={7} fill="#eee7d8" stroke="#a89f8b" strokeDasharray="5 4"/><text x={470} y={402} textAnchor="middle" fontSize={12}>11 世纪的加纳记述</text>
 <text x={400} y={454} textAnchor="middle" fontSize={12} fill="#425b3c">政权的存在、个人在位、材料记述，是三种不同的时间尺度。</text>
 <text x={400} y={483} textAnchor="middle" fontSize={11} fill="#718066">截取的窗口不是完整起止；历史加纳不等于今天的加纳共和国。</text>
 </>}
const questions=[
 ['国家与权力','谁能征税、动员和裁判？','分别看制度、实际控制与地方协商。'],
 ['交换与贸易','什么东西在流动，谁承担风险？','分别看货物、人口、路线与交换条件。'],
 ['知识与信仰','知识靠什么保存，又怎样传播？','分别看载体、语言、组织与解释权。'],
 ['日常生活','普通人怎样吃住、工作和养育？','留意阶层、性别、城乡与材料保存偏差。'],
];
function Questions(){const[selected,setSelected]=useState(0);return <><Title title="先约定一个问题，再比较不同地区" sub="点击主题换一个观察角度；未完成的章节只在左栏静态列出"/>
 {questions.map(([title],i)=><g key={title} role="button" tabIndex={0} aria-pressed={i===selected} aria-label={title} style={{cursor:'pointer'}} onClick={()=>setSelected(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();setSelected(i)}}}><rect x={50+i*180} y={122} width={160} height={46} rx={12} stroke="#728466" fill={i===selected?'#cadbb8':'#fffdf8'}/><text x={130+i*180} y={151} textAnchor="middle" fontSize={14} fontWeight={700}>{title}</text></g>)}
 <text x={400} y={224} textAnchor="middle" fontSize={20} fontWeight={700} fill="#425b3c">{questions[selected][1]}</text>
 <text x={400} y={255} textAnchor="middle" fontSize={13}>{questions[selected][2]}</text>
 {['材料说了什么','我们怎样解释','还有什么不知道'].map((label,i)=><g key={label}><rect x={50+i*243} y={306} width={220} height={109} rx={12} fill={['#e6ecd9','#f1e6c7','#ede9df'][i]} stroke="#879275"/><text x={160+i*243} y={338} textAnchor="middle" fontSize={14} fontWeight={700}>{label}</text><text x={160+i*243} y={371} textAnchor="middle" fontSize={12}>{['年代、地点与可见细节','解释需要依据和备选说法','缺失与争议明确留出来'][i]}</text></g>)}
 <text x={400} y={464} textAnchor="middle" fontSize={13} fill="#718066">并列不证明交流；有交流，也不意味着变化只有一个原因。</text>
 </>}
export function HistoryScene({stepIndex}:{stepIndex:number}){const [zoom,setZoom]=useState(false);const children=[<World key="world"/>,<Parallel key="parallel"/>,<Questions key="questions"/>][stepIndex];return <div className="wb-illustration hi-scene" data-hi-page={stepIndex}><button className="hi-canvas-zoom" type="button" onKeyDown={e=>e.stopPropagation()} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'收起放大':'放大图解'}</button><ReadingSurface className={`hi-viewport ${zoom?'hi-viewport--zoom':''}`} panX={zoom} label="世界历史图解；放大后可拖动或使用方向键平移">{cloneElement(IllustrationCanvas({label:historyPreface.steps[stepIndex].title,children}) as ReactElement<SVGProps<SVGSVGElement>>,{role:'group'})}</ReadingSurface></div>}
