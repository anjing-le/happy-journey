import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch04.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0) {
        const lo = [0, 4, 6][s], hi = [8, 8, 8][s], mid = [4, 6, 7][s];
        return <><H>二分找 23：候选区间 [lo, hi)</H><Row x={75} y={150} values={[2, 5, 8, 12, 16, 19, 21, 23]} w={81} active={Array.from({ length: hi - lo }, (_, i) => lo + i)} indices/><A points={[[115 + mid * 81, 300], [115 + mid * 81, 225]]}/><T x={400} y={340}>lo = {lo}，hi = {hi}，mid = {mid}，a[mid] = {[16, 21, 23][s]}</T><T x={400} y={390}>{s < 2 ? 'a[mid] < 23，排除左半边和 mid' : '命中 23；每次缩小候选区间，最终终止'}</T><Note>先确定闭区间还是半开区间，再统一更新边界</Note></>;
    }
    if (q === 1) {
        const a = [2, 1, 5, 1, 3, 2];
        return <><H>滑动窗口：正整数数组中找和 ≥ 7 的最短段</H><Row x={90} y={145} values={a} w={103} active={s === 0 ? [0, 1] : s === 1 ? [0, 1, 2] : [2, 3, 4]} indices/><T x={400} y={270}>{['[2,1]：和 3，右端继续走', '[2,1,5]：和 8，已达标，左端可以收缩', '[5,1,3]：和 9；继续收缩得到 [5,1,3] → [1,3]'][s]}</T><A points={s < 2 ? [[155, 245], [370 + s * 103, 245], [370 + s * 103, 222]] : [[620, 245], [310, 245], [310, 222]]}/><B x={230} y={370} w={340} fill={C.yellow}>{s === 2 ? '维护最短长度，并持续扩右缩左' : '左右指针都只向前，合计 O(n)'}</B><Note>含负数时窗口和不再单调，不能照搬这套收缩规则</Note></>;
    }
    if (q === 2) {
        const pts = [[400, 140], [230, 235], [570, 235], [135, 335], [320, 335], [480, 335], [670, 335]], v = s === 0 ? [3, 5, 8, 9, 7, 12, 10] : s === 1 ? [11, 5, 8, 9, 7, 12, 10] : [5, 7, 8, 9, 11, 12, 10];
        return <><H>Top-K：小顶堆让最小候选守门</H>{pts.map(([x, y], i) => <g key={i}>{i > 0 && <A points={[[pts[Math.floor((i - 1) / 2)][0], pts[Math.floor((i - 1) / 2)][1] + 22], [x, y - 25]]}/>}<circle cx={x} cy={y} r={25} fill={s === 1 && i === 0 ? C.red : s === 2 && [0, 1, 4].includes(i) ? C.green : C.blue} stroke={C.ink}/><T x={x} y={y + 5}>{v[i]}</T></g>)}<T x={400} y={85}>{['新值 11 > 堆顶 3，值得保留', '用 11 替换 3，堆序暂时被打破', '与较小的子节点交换，沿一条路径下沉'][s]}</T><Note>只保留 K 个候选，单次更新 O(log K)，无需排序全部数据</Note></>;
    }
    return <><H>递归调用栈：还没做完的工作留下来</H>{Array.from({ length: s === 2 ? 1 : s + 2 }, (_, i) => <g key={i}><B x={160} y={335 - i * 78} w={480} h={63} fill={i === s + 1 ? C.yellow : C.blue}/><T x={400} y={360 - i * 78}>sum({4 - i}) · 返回地址 PC{100 + i * 8}</T><T x={400} y={383 - i * 78} size={12}>保存局部变量 n = {4 - i}；等待下层结果</T></g>)}<T x={400} y={92}>{s === 2 ? '子调用返回，弹出栈帧，恢复调用者' : '调用越深，尚未完成的栈帧越多'}</T><Note>深链递归改用显式栈，避免输入规模直接耗尽线程栈</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'把候选集一轮一轮缩小'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
