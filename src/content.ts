export type TrackId = 'llm' | 'computer' | 'finance' | 'music' | 'food' | 'fitness';

export type Track = {
  id: TrackId;
  name: string;
  description: string;
  href?: string;
  /** Featured book/series title when active */
  seriesTitle?: string;
  /** Progress or volume scope badge */
  scope?: string;
  /** Accent tint for category pill */
  badgeBg?: string;
  /** Crisp topic pills shown at card footer */
  topics?: string[];
};

export const tracks: Track[] = [
  {
    id: 'llm',
    name: '大模型',
    description: '沿着架构、构建、运行、治理与调优，拆透 Agent = Model + Harness 的工程真相。',
    href: 'llm/',
    seriesTitle: '智能体工程：从模型到可靠系统',
    scope: '7 篇 · 30 章架构图解',
    badgeBg: '#ede4f7',
    topics: ['Model + Harness', 'Multi-Agent', '运行与治理'],
  },
  {
    id: 'computer',
    name: '计算机',
    description: '用规模增长阶梯、跨网请求旅程与多级缓存跃迁，建立不靠死记硬背的底层直觉。',
    href: 'computer/',
    seriesTitle: '计算机直觉：规模、边界与存储层次',
    scope: '2 章 · 3 组核心模型',
    badgeBg: '#e3eff8',
    topics: ['大 O 复杂度', '网络请求链', '缓存快慢比'],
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
