import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch10.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>时间片轮转：长任务让出执行机会</H><T x={400} y={90}>量子 4 ms；A 需 10 ms，B 需 2 ms，C 需 4 ms</T><Row x={80} y={165} values={['A 4 ms', 'B 2 ms', 'C 4 ms', 'A 4 ms', 'A 2 ms']} w={128} active={Array.from({ length: s + 1 }, (_, i) => i)}/><T x={400} y={245}>0 → 4 → 6 → 10 → 14 → 16 ms</T><B x={150} y={320} w={500} fill={C.yellow}>{['A 用满时间片，回到就绪队列尾部', 'B 提前完成，C 获得 CPU', '短任务响应更快，但时间片越短切换越频繁'][s]}</B><Note>调时间片前先区分响应时间、吞吐量和切换开销</Note></>;
    if (q === 1)
        return <><H>多级反馈：先给新任务一次快速响应</H>{['Q0 · 2 ms', 'Q1 · 4 ms', 'Q2 · 8 ms'].map((t, i) => <g key={t}><T x={140} y={132 + i * 100}>{t}</T><Row x={245} y={105 + i * 100} values={i === Math.min(s, 2) ? ['A 计算任务', 'B 就绪任务', '空'] : ['空', '空', '空']} w={150} active={i === s ? [0] : []}/></g>)}{s > 0 && <A points={[[705, 145], [730, 145], [730, 245], [705, 245]]}/>}<Note>{s === 2 ? '长期等待的任务要定期提升优先级，避免饿死' : '用满时间片则下降一级；主动阻塞的交互任务保持响应'}</Note></>;
    if (q === 2)
        return <><H>{s < 2 ? '锁的等待方式：占着核转，还是让出去' : '临界区做慢 I/O，把等待放大给所有竞争者'}</H><B x={90} y={120} w={250} h={100} fill={s === 2 ? C.red : C.green}>T1 持锁：{s === 2 ? '等待磁盘 5 ms' : '更新计数器'}</B><B x={460} y={120} w={250} h={100} fill={s === 0 ? C.red : s === 2 ? C.yellow : C.blue}>T2：{s === 0 ? '反复读锁变量' : s === 1 ? '挂入等待队列' : '等待锁释放'}</B><A points={[[460, 170], [350, 170]]}/><Row x={110} y={315} values={s === 0 ? ['自旋', '自旋', '自旋', '自旋'] : s === 1 ? ['运行别的任务', '运行别的任务', '唤醒 T2', '抢锁'] : ['T1 等 I/O', 'T2 等锁', 'T3 等锁', 'T4 等锁']} w={145} active={s === 1 ? [0] : [0, 1, 2, 3]} fill={s === 1 ? C.blue : C.red}/><Note>持锁路径有阻塞时用睡眠等待；把网络和磁盘操作移出临界区</Note></>;
    return <><H>{s === 2 ? '统一加锁顺序，把等待环拆开' : '死锁：每个人都攥着别人需要的东西'}</H><B x={90} y={140} w={210} h={85} fill={C.blue}>T1 持有锁 A</B><B x={500} y={285} w={210} h={85} fill={C.yellow}>T2 持有锁 B</B>{s === 2 ? <><A points={[[300, 180], [605, 180], [605, 275]]}/><T x={400} y={390}>两线程都先申请 A，再申请 B，禁止反向占有</T></> : <><A points={[[300, 180], [605, 180], [605, 275]]}/><T x={685} y={245}>等待锁 B</T>{s === 1 && <><A points={[[500, 330], [195, 330], [195, 235]]}/><T x={110} y={275}>等待锁 A</T></>}</>}<Note>为所有锁规定全局顺序，并在超时后释放已持有的资源</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'从轮转队列走到等待环'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
