import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch07.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>容量越大，通常离 CPU 越远</H>{[['L1 Cache', '≈ 1 ns', 230, C.green], ['L2 / L3', '数 ns ～ 数十 ns', 350, C.blue], ['DRAM', '≈ 100 ns', 470, C.yellow], ['SSD', '≈ 100 μs', 620, C.red]].map(([name, time, w, c], i) => <g key={String(name)}><B x={400 - Number(w) / 2} y={95 + i * 76} w={Number(w)} h={60} fill={i === s || s === 2 && i === 3 ? String(c) : C.paper}/><T x={400} y={121 + i * 76}>{name} · {time}</T><T x={400} y={142 + i * 76} size={12}>{['几十 KiB / 核', 'MiB 级共享或私有', 'GiB 级主存', '持久化存储'][i]}</T></g>)}<Note>100 μs = 100,000 ns；一次存储等待足够错过大量运算机会</Note></>;
    if (q === 1)
        return <><H>时间局部性：刚用过的东西，马上又会用</H><Row x={90} y={105} values={['A', 'B', 'A', 'C', 'A', 'B']} w={103} active={s === 0 ? [0] : s === 1 ? [0, 1, 2] : [0, 1, 2, 3, 4, 5]}/><B x={120} y={245} w={240} h={100} fill={C.blue}>Cache：{s === 0 ? 'A' : s === 1 ? 'A | B' : 'A | B | C'}</B><B x={460} y={245} w={240} h={100} fill={C.yellow}>主存：A B C D E F …</B><A points={s === 0 ? [[460, 295], [370, 295]] : [[240, 235], [240, 185]]}/><T x={400} y={400}>{['首次读取 A，缓存缺失，取入一行', '第二次 A 已在近处，不再访问主存', '循环工作集能装进 Cache，重复访问持续受益'][s]}</T><Note>先缩小热循环工作集，再考虑增加缓存容量</Note></>;
    if (q === 2)
        return <><H>空间局部性：取 a[0]，邻居也一起抵达</H><T x={400} y={90}>int32：每个 4 B；一条 64 B 行装 16 个</T><Row x={70} y={155} values={Array.from({ length: 10 }, (_, i) => i + s * 10)} w={66} active={s === 0 ? [0] : s === 1 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : [0, 4, 8]} indices/><B x={100} y={280} w={600} fill={s === 2 ? C.red : C.green}>{s === 2 ? '步长 64 B：每次跨行，只用到行内一个元素' : '顺序访问：一次取入后，多次连续命中'}</B><A points={[[130, 245], [650, 245]]}/><T x={400} y={390}>{s === 2 ? '矩阵按错误方向遍历，会反复触碰更多缓存行' : '让相邻迭代访问相邻地址，硬件更容易预取'}</T><Note>行主序矩阵优先逐行遍历；结构体数组可按热点字段拆开</Note></>;
    return <><H>地址如何落到一条缓存行</H><Row x={90} y={105} values={['Tag 0x4A', 'Set 3', 'Offset 0x18']} w={206} active={[s]}/><A points={[[400, 149], [400, 210]]}/><T x={400} y={230}>组 3：比较各路的 Tag 与 Valid 位</T><Row x={90} y={265} values={['路 0: Tag 0x19', '路 1: Tag 0x4A', '路 2: Invalid']} w={206} active={s > 0 ? [1] : []}/>{s === 2 && <><A points={[[400, 309], [400, 350]]}/><B x={190} y={360} w={420} fill={C.green}>行内偏移 24 B → 返回目标 4 B</B></>}<Note>组冲突能让小工作集也频繁缺失，填充和布局比总容量更关键</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'从一纳秒走到十万纳秒'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
