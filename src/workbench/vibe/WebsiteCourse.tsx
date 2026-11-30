import type { Chapter,Lesson } from '../types';
import { Title,Card,Note,type Pages } from './shared';
import { TopicLab,termById } from './TopicPages';
import type { Term } from './topics/types';
// One continuous product: a personal collection tool called “旅程”.
const course=[
 ['先定页面职责','只改顶部却把整页重写了？',[
 ['先分前后端','frontend','收藏按钮先做本地演示，不能写成已同步云端','先明确界面、数据与真实服务的范围'],
 ['一块只做一件事','component','把导航、首屏、记录预览和页脚拆成独立组件','局部改动不应触动其他已验收模块'],
 ['品牌与去向','header','页头确认“旅程”的身份，导航指向功能与费用','页头容器与导航职责需要分别描述'],
 ['安排阅读顺序','single-page-layout','先说收藏什么，再展示结果，最后解释价格与限制','每段回答访客接下来的一个真实问题']]],
 ['建立视觉规则','为什么每张卡片都像另一个网站？',[
 ['对谁解释价值','style-saas','面向个人收藏者展示输入材料与整理结果','不能把企业采购流程硬套给个人工具'],
 ['先看哪句话','typography','标题说收藏结果，正文解释步骤，说明补充限制','字号与语义层级都要检查'],
 ['一处改动全站一致','design-token','把主行动色、卡片间距与圆角集中命名','变量名表达用途，不写成颜色外号'],
 ['去掉装饰再看','visual-hierarchy','拿掉背景和阴影，主任务仍然显眼','装饰不能补救混乱的信息优先级']]],
 ['写好首屏','用户看完标题，还不知道工具做什么？',[
 ['交代输入与产出','hero','把散落截图和链接整理成可搜索的旅程清单','避免空泛平台口号，展示真实结果形态'],
 ['一个主要行动','cta','首屏突出“查看整理示例”，收藏入口退为次要','主行动的文案要说明接下来会看到什么'],
 ['动作与位置分开','button','页面内展开示例用按钮，跳到帮助使用链接','标签的默认语义要与实际行为一致'],
 ['预览不跳版','image','为整理结果封面保留固定比例并写替代说明','加载前后不能突然挤动正在点击的按钮']]],
 ['组织功能与案例','满屏功能卡，还是不知道怎么用？',[
 ['沿任务顺序展示','user-flow','先收集、再整理、再查阅，而非堆放功能名','流程要补上找不到资料与保存失败分支'],
 ['对象卡与步骤清单','card','一张卡只表达一个旅程，连续操作写成列表','普通段落不必套多层容器'],
 ['外网格内对齐','grid','外层控制旅程卡行列，内部用Flex对齐图标文字','窄屏重排不改变逻辑阅读顺序'],
 ['把结果展示完整','list','给出一段旅程的背景、沿途记录和最终回顾','只有漂亮封面不能证明整理功能']]],
 ['证据、费用与疑问','页面很会宣传，用户为什么仍不相信？',[
 ['展示可核验能力','social-proof','用真实整理示例代替无来源的用户量数字','暂无客户证据就明确说明，不编造背书'],
 ['保留用户语境','user-voice','评价说明谁在什么场景使用，并先取得许可','效果数字需要时间、比较对象与统计口径'],
 ['把总价讲完整','pricing','列清免费额度、付费周期与本次应付总额','尚未接入付款的方案必须标成未开放'],
 ['回答决策问题','faq','说明可导入格式、导出限制与数据存放范围','没有实现的能力不能为了好听先承诺']]],
 ['处理间距与遮挡','越修z-index，弹层为什么越乱？',[
 ['留白在对象里面','padding','记录卡文字距边框留白，而不是只拉开卡间距','内边距计入可点击与背景覆盖范围'],
 ['把盒子算清楚','box-model','指定宽度时同时检查内容、边框与内边距','border-box与content-box的总宽不同'],
 ['长字别直接裁掉','overflow','真实长标题允许折行，卡片由内容撑高','金额、错误原因和关键操作不能被hidden剪掉'],
 ['先查父级再加层','z-index','菜单被挡时检查层叠上下文与祖先裁切','解除裁切与提高层级是两个不同问题']]],
 ['让表单完整反馈','按钮变色了，提交到底成功没有？',[
 ['键盘也能定位','focus','Tab到邮箱与提交按钮时保留清楚轮廓','鼠标悬停不能替代触屏和键盘反馈'],
 ['标签不会消失','label','邮箱框有常驻标签，点击标签能聚焦','占位示例只作补充'],
 ['校验并保留输入','form','空白与错误邮箱在字段旁提示，修正后再提交','客户端通过仍需服务端检查'],
 ['三种不同结局','result','明确失败保留草稿，结果未知先查，成功需回执','本地成功演示不能冒充真实订阅已建立']]],
 ['重排手机页面','电脑刚好，手机为什么处处难用？',[
 ['重排不缩小','responsive-design','主标题、主要行动、结果预览按优先级改单列','在390px下复查长文字与真实点击面积'],
 ['可关闭的侧栏','drawer','菜单展开限制背景操作，关闭后焦点回触发按钮','还要验证Escape、遮罩与链接选择后的关闭'],
 ['局部宽内容','table','宽表格允许自身横向滚动，正文正常折行','不要用全页overflow隐藏来掩盖错误'],
 ['别挡系统手势','sticky','吸底行动需要为正文和底部安全区预留空间','sticky与fixed行为不同，按实际滚动检查']]],
 ['发布与协作验收','AI说做完了，你准备拿什么证据发布？',[
 ['写可复查结果','acceptance-criteria','指定空邮箱、成功回执、刷新读回和手机菜单检查','截图、构建、请求与业务结果分别举证'],
 ['限制一次修改','project-rules','只改收藏表单，复用现有变量，不动通用外壳','规则要落实到差异审阅与检查'],
 ['关键决定由人核对','human-in-the-loop','上线前核对域名、目标版本、影响范围与回退方案','授权对象变化后不能套用旧的笼统同意'],
 ['从本地到线上','deployment','核对推送的提交、流水线产物与线上资源版本','部署动作被接受不等于正确版本已服务用户']]],
] as const;
export const coursePages:Pages={};
export const courseChapters:Chapter[]=course.map(([name,hook,tasks],ci)=>{
 const gid=`vc-site-${ci}-guide`;
 coursePages[gid]=[{label:hook,render:(_p,select)=><><Title title={hook} sub={`连续案例：旅程收藏工具 · ${name}`}/>{tasks.map(([title,id,example],i)=><Card key={id} x={56+(i%2)*350} y={125+Math.floor(i/2)*145} w={332} h={114} title={title} sub={example.length>24?example.slice(0,22)+'…':example} active hue={i%2?'sage':'yellow'} onClick={()=>select?.(`vc-site-${ci}-${i}`)}/>)}<Note y={477}>每次只处理一个职责，完成后再沿交付链核对。</Note></>}];
 const lessons:Lesson[]=[{id:gid,title:'本章导读',scene:gid,isOverview:true,steps:[{anchor:'开始动手',title:hook,lead:'以同一个收藏工具练习从需求到可核验的交付。',points:[{label:'本轮',text:name},{label:'边界',text:'实验均为本地教学，不代表真实服务已实现'}]}]},...tasks.map(([title,id,example,boundary],i)=>{const lid=`vc-site-${ci}-${i}`,base=termById.get(id)!;const t:Term={...base,title,example,boundary};coursePages[lid]=[0,1,2].map(step=>({label:title,interactive:true,render:()=> <TopicLab key={lid+'-'+step} term={t} step={step}/>}));return{id:lid,title,scene:lid,steps:[{anchor:'操作一次',title,lead:base.claim,points:[{label:'任务',text:example},{label:'限制',text:boundary}],takeaway:'先把这一块做对，再检查它与前后区块的配合。'},{anchor:'核对边界',title:title+'：检查修改结果',lead:base.claim,points:[{label:'操作',text:'在实验里改变条件，比较修改前后'},{label:'验收',text:boundary}]},{anchor:'继续实战',title:title+'：判断是否完成',lead:base.boundary,points:[{label:'复查',text:boundary},{label:'交付',text:'记录变更范围与真实检查结果'}]}]} as Lesson})];return{id:`vc-site-ch-${ci}`,title:`${ci+1} · ${name}`,part:'实战 · 做一个产品官网',swatch:'#b4c7ad',lessons};
});
