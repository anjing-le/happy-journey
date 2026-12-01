import { terms } from './topics/terms';
import type { Term } from './topics/types';
const byCategory: Record<string, number> = { '网页基础': 1, '小程序': 11, '按钮与链接': 4, '表单': 4, '内容展示': 3, '弹窗与提示': 3, '导航': 3, '官网区块': 13, '页面布局': 2, 'CSS布局': 2, '文字': 1, '外观': 15, '动画': 4, '鼠标': 4, '网络与地址': 6, '接口与数据': 6, '数据库': 8, '后端开发': 8, '账号与权限': 7, '上线与排错': 12, '用户与需求': 13, '产品规划': 13, '数据与验证': 13, '测试': 11, '开发工具': 11, '技术栈': 11, '编程语言': 11, '前端框架': 11, 'CSS与组件': 11, 'AI基础': 9, '上下文': 9, '请求与输出': 10, 'Agent与工具': 9, '连接与配置': 10, '规则与扩展': 9, '权限与运行': 10, '性能与成本': 10, 'Git': 11, '设计风格': 15 };
const overrides: Record<string, number> = { state: 5, 'browser-storage': 5, cache: 5, undo: 5, 'authentication': 7, authorization: 7, cookie: 7, session: 7, oauth: 7, entitlement: 7, 'data-validation': 7, regex: 7, 'env-var': 12, build: 12, ci: 12, cd: 12, 'technical-debt': 11, 'responsive-design': 14, drawer: 14, sticky: 14, 'data-type': 4, field: 4, crud: 8, 'import-export': 8, 'accessibility': 16, 'prefers-reduced-motion': 16, tooltip: 16, icon: 16, logo: 13, typography: 1, 'design-token': 13, contrast: 16, 'visual-hierarchy': 1 };
export const chapterConcepts: Record<number, Term[]> = {};
for (const t of terms) {
    const chapter = overrides[t.id] ?? byCategory[t.category.replace(/\s/g, '')];
    if (!chapter)
        throw Error('Concept without chapter: ' + t.id);
    (chapterConcepts[chapter] ??= []).push(t);
}
export function prose(s: string) { return s.replace(/([\p{Script=Han}])([A-Za-z0-9])/gu, '$1 $2').replace(/([A-Za-z0-9])([\p{Script=Han}])/gu, '$1 $2').replace(/(\d)(ms|ns|μs|GB|MB|KB|px|rpx)\b/g, '$1 $2'); }
