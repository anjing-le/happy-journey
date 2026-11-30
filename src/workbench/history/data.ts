import type { TrackJourneyConfig,Lesson } from '../types';
export const historyPreface:Lesson={id:'hi-preface',title:'前言与世界观察图',scene:'hi-preface',isOverview:true,steps:[
 {anchor:'并排看时间',title:'把世界放在一起，才看得见不同的选择',lead:'同一时期，各地区可能面对不同条件并走出不同路径。',points:[{label:'空间',text:'先看区域、环境与联系，再看后来的国名'},{label:'并行',text:'按共同年份对齐，保留各地区自己的分期'},{label:'边界',text:'同一地区可有多个政权，不等于单一文明'}],takeaway:'地图只定位观察区域，不替历史政权画疆界。'},
 {anchor:'换个问题',title:'公元 1000 年前后，世界不只一条主线',lead:'把材料放到共同时间窗里，才能辨认谁与谁同时存在。',points:[{label:'并存',text:'东亚的北宋与辽需要同时放进视野'},{label:'尺度',text:'王朝存续、统治者在位与材料年代要分开'},{label:'留白',text:'西非材料的时间范围不能硬当王朝起止'}],takeaway:'条带表示时间，不比较疆域、国力或文明高低。'},
 {anchor:'回看全景',title:'比较之前，先约定同一个问题',lead:'先用同一问题阅读不同地区，再区分证据与解释。',points:[{label:'提问',text:'国家、交换、知识与日常生活是不同观察面'},{label:'证据',text:'记录、器物、遗址与后世叙述各有盲区'},{label:'因果',text:'同时发生不证明有联系，更不证明因果'}],takeaway:'当前开放导览；具体章节会逐一核对、逐一制作。'},
]};
const entries=[
 ['比较的工具','01 · 时间、地图与证据'],['比较的工具','02 · 怎样比较不同文明'],['比较的工具','03 · 地理、迁徙与环境'],
 ['早期社会','04 · 食物、聚落与人口'],['早期社会','05 · 城市、文字与国家'],['早期社会','06 · 早期交流网络'],
 ['多中心的古代世界','07 · 国家怎样组织资源'],['多中心的古代世界','08 · 秩序、身份与法律'],['多中心的古代世界','09 · 信仰、思想与共同体'],
 ['跨区域的网络','10 · 陆路、海路与迁徙'],['跨区域的网络','11 · 网络中的区域国家'],['跨区域的网络','12 · 技术、战争与政治重组'],
 ['全球连接与变局','13 · 海洋贸易与殖民'],['全球连接与变局','14 · 工业与社会变迁'],['全球连接与变局','15 · 战争与全球秩序'],
 ['跨文明主题','16 · 普通人的一生'],['跨文明主题','17 · 知识、宗教与技术'],['跨文明主题','18 · 疾病、生态与环境'],
];
export const historyJourney:TrackJourneyConfig={id:'history',name:'图解历史',theme:{accent:'#9cae86',accentSoft:'#eef2e6',accentMid:'#cad6bc',accentInk:'#425b3c',tabFill:'#cedbbe',tabRest:'rgba(156,174,134,.14)'},chapters:[{id:'hi-intro',title:'',swatch:'#9cae86',lessons:[historyPreface]},...entries.map(([part,title],i)=>({id:`hi-ch${i+1}`,part,title,swatch:'#9cae86',lessons:[]}))]};
