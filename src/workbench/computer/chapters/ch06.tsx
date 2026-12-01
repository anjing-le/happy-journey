import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch06.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    const names = ['IF 取指', 'ID 译码', 'EX 运算', 'MEM 访存', 'WB 写回'];
    if (q === 0)
        return <><H>lw r1, 8(r2)：一条指令穿过五段硬件</H>{names.map((t, i) => <g key={t}><B x={65 + i * 136} y={155} w={126} h={70} fill={i <= s * 2 ? C.blue : C.muted}>{t}</B>{i < 4 && <A points={[[192 + i * 136, 190], [200 + i * 136, 190]]}/>}</g>)}<Row x={90} y={300} values={['PC = 0x40', 'r2 = 0x100', '地址 0x108', '内存值 42']} w={155} active={s === 0 ? [0] : s === 1 ? [1, 2] : [3]}/><T x={400} y={398}>{['PC 送到指令存储器，取回 lw 指令', '读寄存器，ALU 计算 0x100 + 8', '读内存后把 42 写入 r1，PC 继续前进'][s]}</T><Note>指令延迟要走完整通路；流水线提高的是连续完成速率</Note></>;
    if (q === 1 || q === 3)
        return <><H>{q === 1 ? '时钟甘特：五段可以同时忙' : '冒险插入气泡，后面的指令一起等'}</H><T x={92} y={95}>时钟 →</T>{Array.from({ length: 9 }, (_, i) => <T key={i} x={165 + i * 63} y={95} size={12}>C{i + 1}</T>)}{['I₁ ADD', 'I₂ SUB', 'I₃ LW', 'I₄ AND'].map((name, r) => <g key={name}><T x={90} y={155 + r * 67} size={12}>{name}</T>{names.map((t, c) => { const shift = q === 3 && s > 0 && r > 1 ? 1 : 0; return <B key={c} x={137 + (r + c + shift) * 63} y={127 + r * 67} w={59} h={45} fill={r + c <= s + 3 ? C.green : C.blue}>{t.split(' ')[0]}</B>; })}{q === 3 && s > 0 && r > 1 && <B x={137 + r * 63} y={127 + r * 67} w={59} fill={C.red}>停顿</B>}</g>)}<Note>{s === 0 ? '填满以后，理想情况每个周期完成一条指令' : s === 1 ? '同周期的指令占用不同硬件，不能越过依赖提前读结果' : '提高频率还受最长组合路径和流水寄存器开销限制'}</Note></>;
    return <><H>{s < 2 ? '数据依赖：结果可以绕过寄存器直接转发' : '分支猜错：撤销走错路的年轻指令'}</H><Row x={70} y={120} values={names} w={132} active={s === 0 ? [2] : s === 1 ? [2, 3] : [2]} fill={C.blue}/><B x={90} y={240} w={280} fill={C.green}>ADD r1, r2, r3 → r1 = 42</B><B x={430} y={240} w={280} fill={s === 2 ? C.red : C.yellow}>{s === 2 ? '错误路径指令：FLUSH' : 'SUB r4, r1, r5'}</B>{s === 0 ? <A points={[[370, 262], [420, 262]]}/> : s === 1 ? <><A points={[[400, 164], [400, 207], [570, 207], [570, 232]]}/><T x={400} y={350}>EX/MEM → 下一条 EX，省去等待 WB</T></> : <><Row x={120} y={340} values={['保留已完成', '清空 IF', '清空 ID', '新 PC 取指']} w={140} active={[1, 2]} fill={C.red}/></>}<Note>{s === 2 ? '分支恢复要重设取指地址，并阻止错误路径提交结果' : 'load-use 仍可能等内存数据；转发并不能消除所有停顿'}</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'五段硬件，九个时钟格'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
