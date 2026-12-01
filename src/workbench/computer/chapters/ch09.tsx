import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch09.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>相同虚拟地址，属于两个不同进程</H>{[0, 1].map(i => <g key={i}><T x={220 + i * 360} y={95}>进程 {i ? 'B' : 'A'} · PID {i ? 202 : 101}</T><Row x={80 + i * 360} y={130} values={['代码', '堆', '栈']} w={94} active={[s]}/><B x={80 + i * 360} y={245} w={280} fill={i ? C.green : C.blue}>VA 0x4000 → 页表 {i ? 'B' : 'A'}</B><A points={[[220 + i * 360, 289], [220 + i * 360, 340]]}/><B x={80 + i * 360} y={350} w={280} fill={C.yellow}>物理页 {i ? '0xA8000' : '0x12000'}</B></g>)}<Note>共享内存必须显式映射；相同地址不代表访问同一物理页</Note></>;
    if (q === 1)
        return <><H>read(fd, buf, 4)：从用户栈切换到内核栈</H><rect x={55} y={90} width={690} height={140} fill={C.blue} opacity={.45}/><rect x={55} y={255} width={690} height={155} fill={C.yellow} opacity={.45}/><T x={120} y={118}>用户态</T><T x={120} y={283}>内核态</T><B x={190} y={145} w={200} fill={C.blue}>用户栈：main → read</B><B x={440} y={145} w={240} fill={s === 2 ? C.green : C.paper}>PC {s === 2 ? '恢复到 0x88' : '= 0x80'}</B>{s > 0 && <><A points={[[290, 189], [290, 300]]}/><B x={190} y={310} w={200} h={70} fill={C.yellow}>内核栈：系统调用帧</B><B x={440} y={310} w={240} h={70}>保存用户 SP / PC / 标志</B></>}{s === 2 && <A points={[[680, 310], [715, 310], [715, 167], [688, 167]]}/>}<Note>系统调用切换权限与栈；同一个线程并未自动换成另一个进程</Note></>;
    if (q === 2)
        return <><H>切换线程：先保存现场，再恢复另一份</H><B x={80} y={120} w={250} h={120} fill={s === 0 ? C.green : C.blue}/><T x={205} y={155}>线程 A：PC 0x80</T><T x={205} y={190}>SP 0x7F00 · r1 = 42</T><B x={470} y={120} w={250} h={120} fill={s === 2 ? C.green : C.paper}/><T x={595} y={155}>线程 B：PC 0xB0</T><T x={595} y={190}>SP 0x9F00 · r1 = 17</T><B x={240} y={320} w={320} fill={C.yellow}>CPU 正在执行：{s === 2 ? 'B' : s === 1 ? '调度器' : 'A'}</B><A points={s === 0 ? [[330, 180], [400, 180], [400, 310]] : s === 1 ? [[205, 240], [205, 342], [230, 342]] : [[560, 342], [595, 342], [595, 250]]}/><Note>线程切换保存寄存器；跨进程还要切换地址空间并考虑 TLB 影响</Note></>;
    return <><H>8 个线程争用 2 个执行核心</H><Row x={90} y={110} values={['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8']} w={77} active={s === 0 ? [0, 1] : s === 1 ? [2, 3] : [4, 5]}/><B x={150} y={260} w={180} h={100} fill={C.blue}>Core 0：T{s * 2 + 1}</B><B x={470} y={260} w={180} h={100} fill={C.green}>Core 1：T{s * 2 + 2}</B><A points={[[300, 190], [240, 250]]}/><A points={[[500, 190], [560, 250]]}/><T x={400} y={410}>其余 6 个可运行线程在队列等待；还要支付切换成本</T><Note>CPU 密集线程数贴近可用核数；阻塞任务单独限制并发</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'两份现场，一颗执行核心'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
