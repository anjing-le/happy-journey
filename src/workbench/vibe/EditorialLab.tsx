import { useState } from 'react';
import { ReadingSurface } from '../ReadingSurface';
import { Title,Card,Note,type Pages } from './shared';
import type { Chapter,Lesson } from '../types';
const items=[
 ['接住式安慰','沟通','我会托住每一次迟疑。','我先核对错误信息，再给你能验证的处理步骤。','回应对方的实际问题，不替对方定义情绪。'],
 ['压缩动作词','沟通','先收一下，再提一层。','先删掉重复字段，再说明用户必须提供什么。','动作要有具体对象，让人知道改哪里。'],
 ['装饰引号','沟通','让“收藏”回到“真实”的“生活”。','把收藏按使用场景整理，手机也能找到。','普通词按普通含义使用，不靠引号制造深意。'],
 ['夸张比喻','沟通','这是一把开启无限可能的钥匙。','它把截图和链接放到同一个可搜索列表。','功能与结果应能被演示或验收。'],
 ['抬高立意','沟通','从一份清单走向人类协作的新纪元。','更新后，清单可以按负责人筛选。','一句话承担它有证据支持的范围。'],
 ['工程口号','沟通','让价值闭环落地，把颗粒度拉满。','先记录谁提交了什么，再检查能否刷新读回。','必要术语要解释，空泛术语直接换成动作。'],
 ['无条件赞同','沟通','这个方向完美，已经洞察了一切。','这个方向能减少录入，但自动分类仍可能分错。','先检查前提和风险，不把赞同当分析。'],
 ['强行转折','沟通','这不只是改版，更是生活方式的重建。','这次改版把搜索移到顶部，并保留筛选条件。','直接描述变化，避免虚构一个宏大对立面。'],
 ['固定开场','沟通','首先容我直截了当地给你一个结论。','保存成功后，刷新仍能读到同一条记录。','答案能直接开始就不铺垫。'],
 ['碎片化分点','沟通','目标。行动。结果。验证。','点击后先等待回执；明确失败时保留输入，结果未知时先查询。','有先后关系的话连起来讲，平行信息才列点。'],
 ['多余邀约','沟通','需要的话我还可以继续给你很多版本。','已修复字段错误，构建和保存检查均通过。','交付事实说完即可，真正缺信息时再提问。'],
 ['万能首屏','页面','面向未来的全能平台','把会议录音整理成负责人和待办','用具体结果或产品画面说明价值，不照搬居中大字。'],
 ['三卡等重','页面','主要功能与次要提示都放等宽大卡','主任务占主要面积，辅助信息退到旁边','面积与层级应反映信息价值，而非默认三等分。'],
 ['无关光球','页面','任何产品都铺蓝紫渐变光晕','用与品牌和内容相关的图形与颜色','装饰必须服务识别与阅读，不是填满空处。'],
 ['嵌套容器','页面','大框里三层小框，每段都套一张卡','同组内容靠标题和留白组织，真正独立对象才用卡','减少无信息增量的边界。'],
 ['过多分割线','页面','每行每段都用线切开','相邻同组内容用距离组织，仅组间保留边界','线条应表达关系，而非打碎阅读。'],
 ['装饰左边线','页面','每条说明都带高亮竖线','警告需要强调，普通说明回到正常段落','强调应稀缺，不能让整页都在喊。'],
 ['标题挤压','页面','超大粗体挤成数行','控制行长、行距与断行，让价值说明易读','在实际手机宽度看长标题，不只看设计稿。'],
 ['表情代图标','页面','每个卖点配一个无关的表情符号','清楚的名称配统一图形，必要时省略图标','装饰不能冒充真实的能力证明。'],
 ['满屏飞入','交互','每个段落都要滑进来才显示','正文直接可读，仅状态变化提供必要过渡','尊重减少动态偏好，内容不能被动画延迟遮挡。'],
 ['假手机适配','交互','桌面多栏只缩小成一根细长页面','重排内容，突出主动作，表格局部滚动','适配要保留任务优先级，而不只是没有横滚。'],
 ['过度解释','交互','设置：这里是调整各种设置的地方','设置','清楚的名称不用再重复解释一遍。'],
 ['命名漂移','交互','侧栏叫新建，弹窗叫录入，结果叫添加','同一对象始终叫“创建笔记”','名称应贯穿入口、标题与结果反馈。'],
 ['假按钮','交互','筛选按钮点下去毫无变化','筛选后结果数变化，并显示当前条件','未开放的能力明确禁用，不摆出可用假象。'],
 ['图标迷宫','交互','五个陌生图形没有任何文字','导出、归档、删除都有可读名称','键盘和触屏用户也必须能理解动作。'],
] as const;
function EditLab({index,step}:{index:number;step:number}){const item=items[index], [fixed,setFixed]=useState(step>0),[selected,setSelected]=useState(false);return <ReadingSurface interactive className="vc-topic" label="表达与界面修改实验"><div onKeyDown={e=>e.stopPropagation()}><header><small>品控 / {item[1]}</small><h2>{item[0]}</h2><p>比较同一个任务在修改前后的可理解程度。</p></header><div className="vc-editorial"><section><small>{fixed?'✓ 修改后的表达':'✕ 待修改样例'}</small><h3>{fixed?item[3]:item[2]}</h3>{index>=11&&<div className={fixed?'vc-editorial-layout':'vc-editorial-layout is-cluttered'}>{['当前项目','本周记录','继续整理'].map(s=><span key={s}>{s}</span>)}</div>}<button disabled={!fixed} aria-pressed={selected} onClick={()=>setSelected(!selected)}>{fixed?(selected?'正在看：进行中 · 2项':'只看进行中'):'未实现的筛选（错误示例）'}</button></section></div><button onClick={()=>setFixed(!fixed)}>{fixed?'对照待修改版本':'应用一次有依据的修改'}</button><aside className="vc-experiment-note">{item[4]}</aside>{step===2&&<p>自检：删掉风格和动效后，目标、对象、结果与限制是否仍然清楚？</p>}<footer>这些表现不能用于判断文字或页面由谁创作；这里只检查表达和可用性。</footer></div></ReadingSurface>}
export const editorialPages:Pages={};
export const editorialChapters:Chapter[]=Array.from({length:5},(_,ci)=>{
 const ids=Array.from({length:5},(_,j)=>ci*5+j);const guide=`vc-edit-guide-${ci}`;
 editorialPages[guide]=[{label:'识别表达与交互问题',render:(_p,select)=><><Title title="看着像成品，读起来、用起来却不对" sub="识别具体缺陷，不靠某个词或配色猜作者"/>{ids.map((idx,i)=><Card key={idx} x={56+(i%2)*350} y={112+Math.floor(i/2)*110} w={332} h={88} title={items[idx][0]} sub={items[idx][4].slice(0,24)} active hue="yellow" onClick={()=>select?.(`vc-edit-${idx}`)}/>)}<Note y={477}>点击对照样例；每次只改一个影响理解或使用的问题。</Note></>}];
 const lessons:Lesson[]=[{id:guide,title:'本章导读',scene:guide,isOverview:true,steps:[{anchor:'挑个问题',title:'让文字说清，让控件可用',lead:'判断质量看信息与操作，不靠猜测创作者身份。',points:[{label:'表达',text:'具体说清对象、动作、范围与证据'},{label:'操作',text:'按钮必须有结果，反馈要对应实际状态'}]}]},...ids.map(i=>{const item=items[i],id=`vc-edit-${i}`;editorialPages[id]=[0,1,2].map(step=>({label:item[0],interactive:true,render:()=> <EditLab key={i+'-'+step} index={i} step={step}/>}));return{id,title:item[0],scene:id,steps:[{anchor:'动手修改',title:item[0]+'：问题在哪',lead:'表达要能回答具体问题，界面要支持实际任务。',points:[{label:'症状',text:item[2]},{label:'修正',text:item[3]}],takeaway:'单个词语或视觉元素无法证明创作来源。'},{anchor:'检查结果',title:item[0]+'：只改关键处',lead:'删掉无信息增量的修饰，保留可验证的内容。',points:[{label:'动作',text:'切换对照，观察信息重点与反馈变化'},{label:'标准',text:item[4]}]},{anchor:'继续阅读',title:item[0]+'：验收不靠感觉',lead:'读者能理解，用户能完成任务，修改才有意义。',points:[{label:'核对',text:item[4]},{label:'复查',text:'手机、键盘与错误分支也要走一遍'}]}]} as Lesson})];return{id:`vc-edit-ch-${ci}`,title:`${ci+1} · ${['说具体','少套话','有层级','好阅读','真能用'][ci]}`,part:'品控 · 25种表达与交互问题',swatch:'#c5b3cb',lessons};
});
