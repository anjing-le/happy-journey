import { historyPreface } from './preface';
import { lessons as ch01 } from './chapters/ch01';
import { lessons as ch02 } from './chapters/ch02';
import { lessons as ch03 } from './chapters/ch03';
import { lessons as ch04 } from './chapters/ch04';
import { lessons as ch05 } from './chapters/ch05';
import { lessons as ch06 } from './chapters/ch06';
import { lessons as ch07 } from './chapters/ch07';
import { lessons as ch08 } from './chapters/ch08';
import { lessons as ch09 } from './chapters/ch09';
import { lessons as ch10 } from './chapters/ch10';
import { lessons as ch11 } from './chapters/ch11';
import { lessons as ch12 } from './chapters/ch12';
import { lessons as ch13 } from './chapters/ch13';
import { lessons as ch14 } from './chapters/ch14';
import { lessons as ch15 } from './chapters/ch15';
import { lessons as ch16 } from './chapters/ch16';
import { lessons as ch17 } from './chapters/ch17';
import { lessons as ch18 } from './chapters/ch18';
export { historyPreface } from './preface';
import type { TrackJourneyConfig } from '../types';

const chapterTitles = [
  "时间、地图与证据",
  "怎样比较不同文明",
  "地理、迁徙与环境",
  "食物、聚落与人口",
  "城市、文字与国家",
  "早期交流网络",
  "国家怎样组织资源",
  "秩序、身份与法律",
  "信仰、思想与共同体",
  "陆路、海路与迁徙",
  "网络中的区域国家",
  "技术、战争与政治重组",
  "海洋贸易与殖民",
  "工业与社会变迁",
  "战争与全球秩序",
  "普通人的一生",
  "知识、宗教与技术",
  "疾病、生态与环境"
];
const goldenLessons = [ch01,ch02,ch03,ch04,ch05,ch06,ch07,ch08,ch09,ch10,ch11,ch12,ch13,ch14,ch15,ch16,ch17,ch18];
const parts = ['比较的工具','早期社会','多中心的古代世界','跨区域的网络','全球连接与变局','跨文明主题'];
export const historyJourney: TrackJourneyConfig = {
  id: 'history', name: '图解历史',
  theme: { accent:'#9cae86', accentSoft:'#eef2e6', accentMid:'#cad6bc', accentInk:'#425b3c', tabFill:'#cedbbe', tabRest:'rgba(156,174,134,.14)' },
  chapters: [
    { id:'hi-intro', title:'', swatch:'#9cae86', lessons:[historyPreface] },
    ...chapterTitles.map((title, index) => ({
      id: 'hi-ch' + (index + 1),
      part: parts[Math.floor(index / 3)],
      title: String(index + 1).padStart(2, '0') + ' · ' + title,
      swatch: '#9cae86',
      lessons: goldenLessons[index],
    })),
  ],
};
