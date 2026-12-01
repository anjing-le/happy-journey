import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch01.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0) {
        const n = s ? 100 : 10;
        const vals = s ? [100, 664, 10000] : [10, 33, 100];
        return <><H>同一批记录：三种工作量</H>{['n', 'n log₂ n', 'n²'].map((t, i) => <g key={t}><T x={160 + i * 240} y={100}>{t}</T><rect x={100 + i * 240} y={390 - vals[i] / vals[2] * 260} width={120} height={vals[i] / vals[2] * 260} fill={s === 2 && i === 2 ? C.muted : [C.green, C.yellow, C.red][i]} stroke={C.ink}/><T x={160 + i * 240} y={420}>{vals[i].toLocaleString()} 次</T></g>)}<T x={400} y={73}>n = {n}；按同一线性比例尺画高度</T>{s === 2 && <B x={233} y={145} w={334} fill={C.blue}>排序后复用：避开重复两两比较</B>}<Note>输入 ×10 → 线性 ×10，平方 ×100</Note></>;
    }
    if (q === 1)
        return <><H>机器预算与数据规模</H><T x={400} y={85}>每秒可做 {s ? '100,000' : '10,000'} 次比较</T>{[0, 1].map(i => <g key={i}><T x={230 + i * 340} y={140}>{i ? '每条都与其他条比较' : '每条只读一遍'}</T><B x={90 + i * 340} y={172} w={280} h={110} fill={i ? C.red : C.green}>{i ? (s ? 'n ≤ 316' : 'n ≤ 100') : (s ? 'n ≤ 100,000' : 'n ≤ 10,000')}</B></g>)}{s === 2 ? <><Row y={340} values={['处理', '等待', '等待', '等待', '等待', '等待', '等待', '等待', '等待']} w={74} active={[1, 2, 3, 4, 5, 6, 7, 8]} fill={C.red}/><Note>一旦到达速度超过处理速度，队列会持续变长</Note></> : <><Row x={100} y={325} values={Array.from({ length: 10 }, () => '10k')} w={60} active={s === 0 ? [0] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]} fill={C.blue}/><T x={400} y={399}>每格可完成 10,000 次比较 / 秒</T><Note>预算提升十倍，平方算法只容纳约 √10 倍数据</Note></>}</>;
    if (q === 2)
        return <><H>100 次查询同一份 10,000 条数据</H><Row y={125} values={['17', '42', '63', '88', '…', '9,999']} w={110} active={s ? [1] : [0, 1, 2, 3, 4, 5]}/>{s === 0 ? <><A points={[[70, 220], [710, 220]]}/><T x={400} y={255}>每次从头扫描 → 上界 1,000,000 次比较</T></> : <><B x={230} y={255} w={340} fill={C.blue}>键 42 → 桶 6 → 地址 0x108</B><A points={[[400, 255], [400, 210], [235, 210], [235, 169]]}/><T x={400} y={340}>额外索引 O(n)，每次查询期望 O(1)</T></>}{s === 2 && <B x={170} y={375} w={460} fill={C.yellow}>写入 42 → 43 后，同步调整旧桶与新桶</B>}<Note>预建成本 + 查询成本 + 每次更新成本，都要入账</Note></>;
    return <><H>动态数组：一次尖峰，怎样摊到账单里</H><Row y={115} values={[11, 21, 32, 40]} x={90} w={95} active={s === 0 ? [] : [0, 1, 2, 3]}/>{s > 0 && <><A points={[[280, 180], [280, 240]]}/><Row x={90} y={270} values={[11, 21, 32, 40, 55, '空', '空', '空']} w={78} active={s === 2 ? [0, 1, 2, 3, 4] : [4]}/><T x={400} y={365}>第 5 次 append：搬 4 个旧元素，再写 1 个新元素</T></>}{s === 2 && <T x={400} y={408}>4 + 8 + 16 + … &lt; 2n；总搬迁 O(n)</T>}<Note>批量追加看均摊；尾延迟敏感的路径先预留容量</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'把十条数据放大到一百条'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
