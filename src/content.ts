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
    scope:'6 篇 · 16 章',
    description:'从页面和交互到数据与发布，沿着真实任务看懂 AI 编程',
    href:'vibe-coding/',
  },
  {
    id:'history',name:'历史',seriesTitle:'图解历史',
    scope:'6 篇 · 18 章',
    description:'用共同时间窗看世界，沿区域、交流与日常生活比较不同社会',
    href:'history/',
  },
  {
    id: 'finance',
    name: '金融',
    seriesTitle: '图解金融',
    scope: '4 篇 · 8 章',
    description: '从现金流到资产与银行，理解价格和风险',
    href: 'finance/',
    badgeBg: '#fdf6df',
  },
  {
    id: 'music',
    name: '音乐',
    seriesTitle: '图解音乐',
    scope: '2 篇 · 4 章',
    description: '从声音、节奏到旋律与和声，听懂音乐结构',
    href: 'music/',
    badgeBg: '#ede4f7',
  },
  {
    id: 'food',
    name: '美食',
    seriesTitle: '图解美食',
    scope: '4 篇 · 8 章',
    description: '看清火候、食材与风味，建立厨房判断',
    href: 'food/',
    badgeBg: '#fde4db',
  },
  {
    id: 'fitness',
    name: '健身',
    seriesTitle: '图解健身',
    scope: '4 篇 · 8 章',
    description: '从训练剂量到营养恢复，练得有效也可持续',
    href: 'fitness/',
    badgeBg: '#dfeee0',
  },
];
