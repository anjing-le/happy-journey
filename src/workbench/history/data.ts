import { historyPreface } from './preface';
import { lessons as ch01 } from './chapters/ch01';
import { lessons as ch02 } from './chapters/ch02';
import { lessons as ch03 } from './chapters/ch03';
import { lessons as ch04 } from './chapters/ch04';
export { historyPreface } from './preface';
import type { TrackJourneyConfig } from '../types';
import {part1} from './part1';import {part2} from './part2';import {part3} from './part3';import {part4} from './part4';import {part5} from './part5';import {part6} from './part6';
export const authoredChapters=[...part1,...part2,...part3,...part4,...part5,...part6];

const guideTitles=["证据先定位，叙事才站得住","比较要落到具体生活条件","地理给出约束，人作出选择","食物变多，也重排了人与人的关系","城市依靠分工，统治依靠组织","远方货物靠近处关系接力","征得来、存得住、送得到，缺一不可","规则的效果取决于身份与执行","共同体靠仪式、组织与往来维系","道路的关键是能持续停留和补给","区域国家在本地资源与远程网络之间成长","武器的力量来自供给与组织","全球连接也把暴力与不平等带向远方","工业改变生产，也改变劳动与分配","新秩序要到人的权利与生计中检验","宏大变化最终落在吃饭、工作与照料上","知识在保存、翻译和使用中不断重做","灾害的后果由生态与社会关系共同塑造"];
const guideTakeaways=["先核对材料的年代、地点和形成过程，再用它解释某个事件。","比较两个社会时，固定同一问题、同一时间尺度，并说明比较的是哪些人。","从环境解释迁徙与兴衰，必须补出补给、储备和资源分配这些中间环节。","把定居、栽培、驯化与储藏分别寻找证据，不能用一座房屋代替整套农业。","从城市遗址推断组织方式，要把住宅、生产、公共设施与文书放在一起核对。","追踪远来器物时，分清原料产地、加工地点与出土位置，并寻找转手的节点。","比较家庭的国家负担，要把钱粮、运输、劳役和兵役合在一起计算。","判断一条法律保护了谁，要检查适用身份、诉讼资格和实际执行记录。","研究信仰的影响，同时追踪供养、翻译、朝圣等活动，以及参与者的不同诉求。","复原一段交流路线，先核对水源、风向、停靠点和沿途能否获得补给。","比较同时代国家，把地方生产、征收能力与跨境贸易分别摆到共同年代上。","解释军事优势时，检查原料、训练、运输和持续军费能否一起支撑作战。","追一件跨洋商品，要追到土地、加工和劳动者，并分清自愿交换与强迫迁移。","评估工业化的改变，既看产出，也看原料来源、工时、住房和劳动者的谈判能力。","评价战后安排或国家独立，要分别检验政治权利、通行资格与家庭的经济选择。","重建普通人的生活时，明确地点、时期、阶层与性别，并把无酬照料算进劳动。","研究知识传播，要找具体载体、译者和学习场所，再辨认保存、校正与新创造。","解释饥荒与疫病的后果，要把生态冲击和家庭获取食物、照料与救济的能力接起来。"];
const guideLeads=["把同一年、同一地点和同一份材料对齐，再开始解释。","先从共同生活问题比较，再拆开笼统的文明标签。","河谷、草原与海洋给出条件，人们仍要作选择。","驯化、定居与储藏，改变食物也改变人际关系。","陌生人的协作，让城市、账目与统治互相生长。","跟着蓝石、铜锡和船货，看见早期世界的远方。","把粮食、金钱与服役时间，追到地方和家庭。","法条、公民资格与契约，为不同的人打开不同的门。","从祭宴、译经与朝圣，看共同体如何维持联系。","沿水源、季风和停留点，追踪货物与人的行程。","把宋辽、朱罗与西非并排，看国家怎样嵌进网络。","从补给、制造和征收，理解战场之外的胜负条件。","作物、白银与强迫劳动，把几片大陆拉进同一段历史。","机器重组劳动，也把远方原料接进工厂与城市。","战争动员、国界与独立，把全球秩序带进日常。","从一顿饭、一天工作与照料，看见普通人的历史。","载体、翻译与使用，让知识在流动中不断变化。","疫病和生态沿网络变化，社会制度决定如何承受。"];
const guideAnchors=["并排看年代","比较粮食来路","寻找落脚地方","打开世界餐桌","走近城市田野","追踪蓝色石头","粮食开始上路","石柱写出差别","节庆聚起人群","绿洲串起道路","宋辽并排看","军队如何吃饭","大洋两边餐桌","家中原有工场","战争动员全景","三个地方餐桌","看看知识载体","追查疫病线索"];
const goldenLessons=[ch01,ch02,ch03,ch04];
const parts=['比较的工具','早期社会','多中心的古代世界','跨区域的网络','全球连接与变局','跨文明主题'];
export const historyJourney:TrackJourneyConfig={id:'history',name:'图解历史',theme:{accent:'#9cae86',accentSoft:'#eef2e6',accentMid:'#cad6bc',accentInk:'#425b3c',tabFill:'#cedbbe',tabRest:'rgba(156,174,134,.14)'},chapters:[{id:'hi-intro',title:'',swatch:'#9cae86',lessons:[historyPreface]},...authoredChapters.map((c,i)=>({id:`hi-ch${i+1}`,part:parts[Math.floor(i/3)],title:`${String(i+1).padStart(2,'0')} · ${c.title}`,swatch:'#9cae86',lessons:goldenLessons[i]??[{id:`hi-guide-${i+1}`,scene:`hi-guide-${i+1}`,title:'导读 · 从一个问题出发',isOverview:true,steps:[{title:guideTitles[i],lead:guideLeads[i],points:c.sections.map((s,j)=>({label:['生活','联系','变化'][j],text:s.pages[0].lead})),takeaway:guideTakeaways[i],anchor:guideAnchors[i]}]},...c.sections.map(s=>({id:s.id,scene:s.id,title:s.title,steps:s.pages}))]}))]};
