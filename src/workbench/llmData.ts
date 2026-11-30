import type {TrackJourneyConfig} from './types';
import {llmBookIndex} from './llmIndex';
import {llmBookOverview} from './llm/preface';
import {chapterModules} from './llm/registry';
export {llmBookOverview} from './llm/preface';
export {llmChapterSource} from './llm/chapters/ch01';

const chapterLabels:Record<number,string>={2:'参考架构',3:'Harness 构建方式',4:'任务推进与编排',5:'上下文与能力资产',6:'受控行动与交付',7:'运行时与沙箱',8:'状态与语义资产',9:'网关与流量治理',10:'异步任务与持久化',11:'多智能体协作',12:'分布式通信',13:'可观测性',14:'安全边界',15:'资产发现与管理',16:'行为与质量验证',17:'模型调优',18:'调优总览与飞轮',19:'轨迹数据',20:'运行时数据处理',21:'黄金数据集',22:'失败案例优化',23:'受控自进化',24:'边缘与全球优化',25:'研发效能案例',26:'设计工程案例',27:'运维安全与企业IT',28:'客户销售与运营',29:'前沿协作与专题',30:'走向 Agentic OS'};

export const llmJourney: TrackJourneyConfig = {
  id: 'ai-agent', name: '图解 AI Agent',
  theme: { accent: '#aa96bb', accentSoft: '#f1ebf5', accentMid: '#d5c7e1', accentInk: '#59446a', tabFill: '#dacbe4', tabRest: 'rgba(170,150,187,.15)' },
  chapters: [{
    id: 'llm-book-map', title: '', swatch: '#c8b4d8',
    sourceUrl: 'https://aliyun.github.io/ai-agent-handbook/', lessons: [llmBookOverview],
  }, ...llmBookIndex.map(ch => ({
    id: `ai-native-${String(ch.number).padStart(2,'0')}`,
    title: `${String(ch.number).padStart(2,'0')} · ${chapterLabels[ch.number]??ch.title}`,
    part: ch.part, sourceUrl: ch.url, swatch: '#c8b4d8',
    lessons: chapterModules.find(m=>m.number===ch.number)?.lessons??[],
  }))],
};
