import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch03.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0) {
        const balanced = s === 2;
        const pts = balanced ? [[400, 135], [230, 230], [570, 230], [130, 330], [320, 330], [480, 330], [670, 330]] : [[130, 130], [220, 180], [310, 230], [400, 280], [490, 330], [580, 380]];
        return <><H>{balanced ? '旋转之后，搜索高度回落' : '有序插入，让二叉树长成链'}</H>{pts.map(([x, y], i) => <g key={i}>{i > 0 && <A points={balanced ? [[pts[Math.floor((i - 1) / 2)][0], pts[Math.floor((i - 1) / 2)][1] + 21], [x, y - 24]] : [[pts[i - 1][0] + 22, pts[i - 1][1] + 12], [x - 22, y - 12]]}/>}<circle cx={x} cy={y} r={23} fill={i <= s ? C.green : C.blue} stroke={C.ink}/><T x={x} y={y + 5}>{balanced ? [40, 20, 60, 10, 30, 50, 70][i] : (i + 1) * 10}</T></g>)}<Note>{balanced ? '查 70：40 → 60 → 70，共 3 次' : '查 60：从 10 一路追到 60，最坏 O(n)'}</Note></>;
    }
    if (q === 1)
        return <><H>16 KiB 索引页，把分叉装进一次 I/O</H><T x={400} y={84}>每个条目：8 B 键 + 8 B 页指针；页内可放约 1,000 项</T><B x={235} y={115} w={330} fill={s === 2 ? C.green : C.blue}>P0：100 | 500 | 900</B><A points={[[400, 159], [400, 205]]}/><Row x={80} y={215} values={['P1 ≤100', 'P2 ≤500', 'P3 ≤900', 'P4 >900']} w={160} active={s === 0 ? [0] : s === 1 ? [2] : []}/>{s > 0 && <><A points={[[480, 259], [480, 300]]}/><Row x={80} y={310} values={['P30', 'P31', 'P32: 640', 'P33']} w={160} active={s === 2 ? [2] : []}/></>}{s === 2 && <T x={400} y={403}>根页已缓存：本次物理读取中间页与叶页</T>}<Note>降低读盘次数靠高扇出；页内二分只消耗内存比较</Note></>;
    if (q === 2)
        return <><H>范围扫描：先定位，再沿叶页前进</H><B x={250} y={100} w={300} fill={C.blue}>根：20 | 40 | 60</B><A points={[[400, 144], [400, 200], [180, 200], [180, 245]]}/>{[0, 1, 2].map(i => <g key={i}><Row x={65 + i * 240} y={255} values={[[12, 18, 20], [25, 30, 40], [48, 55, 60]][i]} w={70} active={i <= s ? [0, 1, 2] : []}/>{i < 2 && <A points={[[275 + i * 240, 278], [300 + i * 240, 278]]}/>}<T x={170 + i * 240} y={335}>叶页 P{10 + i}</T></g>)}<T x={400} y={390}>WHERE key BETWEEN 18 AND {s === 0 ? '20' : s === 1 ? '40' : '55'}</T><Note>范围查询复用叶页的顺序链，避免每条记录重新走根节点</Note></>;
    return <><H>一张磁盘页的内部，不是一串独立对象</H><B x={70} y={100} w={660} h={268}/><B x={90} y={120} w={620} fill={C.yellow}>页头：page_id 42 · count 3 · next_leaf 43</B><Row x={90} y={195} values={['键 10', '键 30', '键 50']} w={206} active={[s]}/><Row x={90} y={267} values={['子页 81', '子页 82', '子页 83']} w={206} active={[s]}/><T x={400} y={343}>页内用偏移定位条目，页外才发生 I/O</T><A points={[[190 + s * 206, 239], [190 + s * 206, 260]]}/><Note>缓存根页和热点上层页，才能进一步减少物理读盘</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'一页里面能装多少条路'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
