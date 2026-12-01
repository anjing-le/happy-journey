export type TrackId = 'llm' | 'computer' | 'finance' | 'music' | 'food' | 'fitness' | 'vibe-coding' | 'history';

export type Track = {
  id: TrackId;
  name: string;
  description: string;
  href?: string;
  /** Book/series title shown on featured card */
  seriesTitle?: string;
  /** Quiet volume scope shown on the right of the title row */
  scope?: string;
  /** Soft pastel tint for upcoming track icon */
  badgeBg?: string;
};

export const tracks: Track[] = [
  {
    id: 'llm',
    name: '大模型',
    seriesTitle: '图解 AI Agent',
    scope: '7 篇 · 30 章',
    description: '沿着架构、构建、运行、治理与调优，理解 Agent 如何从原型走向生产',
    href: 'ai-agent/',
  },
  {
    id: 'computer',
    name: '计算机',
    seriesTitle: '图解计算机基础',
    scope: '4 篇 · 16 章',
    description: '从算法与硬件到操作系统和网络，用连续沙盘拆透计算机底层机制',
    href: 'computer/',
  },
  {
    id:'vibe-coding',name:'Vibe Coding',seriesTitle:'图解 Vibe Coding',
    scope:'360 概念 · 9 章实战',
    description:'360 个概念、官网实战与界面品控，把 AI 编程变成可核验的交付',
    href:'vibe-coding/',
  },
  {
    id:'history',name:'历史',seriesTitle:'图解历史',
    scope:'世界并行 · 导览',
    description:'用共同时间窗看世界，沿区域、交流与日常生活比较不同社会',
    href:'history/',
  },
  {
    id: 'finance',
    name: '金融',
    description: '赔率、仓位与周期，建立交易哲学',
    badgeBg: '#fdf6df',
  },
  {
    id: 'music',
    name: '音乐',
    description: '律动、和声与留白，听懂旋律表达',
    badgeBg: '#ede4f7',
  },
  {
    id: 'food',
    name: '美食',
    description: '火候、风味与比例，认真对待三餐',
    badgeBg: '#fde4db',
  },
  {
    id: 'fitness',
    name: '健身',
    description: '渐进负荷与恢复，身体是一切基础',
    badgeBg: '#dfeee0',
  },
];
