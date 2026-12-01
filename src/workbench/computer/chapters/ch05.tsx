import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch05.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0) {
        const vals = ['000', '001', '010', '011', '100', '101', '110', '111'];
        return <><H>3 位补码环：只有 8 个位置</H>{vals.map((v, i) => { const a = i * Math.PI / 4 - Math.PI / 2, x = 400 + Math.cos(a) * 160, y = 255 + Math.sin(a) * 155; return <g key={v}><circle cx={x} cy={y} r={32} fill={i === [3, 4, 7][s] ? C.red : C.blue} stroke={C.ink}/><T x={x} y={y}>{v}</T><T x={x} y={y + 19} size={12}>{i < 4 ? i : i - 8}</T></g>; })}<T x={400} y={240}>{['011 + 001', '011 + 001 = 100', '111 + 001 = 000'][s]}</T><T x={400} y={272}>{['3 再加 1？', '超出 +3，回到 −4', '−1 加 1，回到 0'][s]}</T><Note>固定位宽的加法按模 2ⁿ 回绕；有符号溢出需另外检测</Note></>;
    }
    if (q === 1)
        return <><H>一位全加器：和位与进位分别计算</H><Row x={170} y={105} values={s === 0 ? ['A = 0', 'B = 1', 'Cin = 0'] : s === 1 ? ['A = 1', 'B = 1', 'Cin = 0'] : ['A = 1', 'B = 1', 'Cin = 1']} w={154} active={s === 0 ? [1] : s === 1 ? [0, 1] : [0, 1, 2]}/><A points={[[250, 149], [250, 210]]}/><A points={[[550, 149], [550, 210]]}/><B x={120} y={220} w={260} fill={C.blue}>A XOR B XOR Cin</B><B x={420} y={220} w={260} fill={C.yellow}>(A AND B) OR (Cin AND (A XOR B))</B><A points={[[250, 264], [250, 325]]}/><A points={[[550, 264], [550, 325]]}/><B x={160} y={335} w={180} fill={s === 1 ? C.muted : C.green}>S = {s === 1 ? 0 : 1}</B><B x={460} y={335} w={180} fill={s === 0 ? C.muted : C.green}>Cout = {s === 0 ? 0 : 1}</B><Note>多个全加器串接时，低位进位需要传给高位</Note></>;
    if (q === 2)
        return <><H>有限的二进制小数格，放不下所有十进制数</H><T x={400} y={100}>0.1₁₀ = 0.00011001100110011…₂</T><Row x={80} y={150} values={['1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/128', '1/256']} w={80} active={s === 0 ? [3, 4] : [3, 4, 7]}/><Row x={80} y={240} values={[0, 0, 0, 1, 1, 0, 0, 1]} w={80} active={s === 2 ? [7] : [3, 4]}/><T x={400} y={350}>{['只能用有限位逼近无限循环展开', '截断后留下误差，多次相加会累积', '需要货币精确计数：用整数分或十进制定点'][s]}</T><Note>比较浮点计算结果用相对或绝对容差，金额先统一最小单位</Note></>;
    return <><H>IEEE 754 binary32：把 1.5 拆成三段</H><B x={65} y={140} w={70} h={85} fill={C.red}>0</B><B x={145} y={140} w={220} h={85} fill={C.yellow}>01111111</B><B x={375} y={140} w={360} h={85} fill={C.blue}>10000000000000000000000</B><T x={100} y={120}>符号 1 位</T><T x={255} y={120}>指数 8 位</T><T x={555} y={120}>尾数 23 位</T><T x={400} y={285}>{s === 0 ? '(−1)⁰ × 2⁽¹²⁷⁻¹²⁷⁾ × 1.1₂ = 1.5' : s === 1 ? '指数全 0：零或次正规数；隐含首位变为 0' : '指数全 1：尾数 0 是无穷；非零是 NaN'}</T><Row x={110} y={340} values={s === 0 ? ['符号 +', '实际指数 0', '有效数 1.5'] : s === 1 ? ['0', '00000000', '非零尾数'] : ['0', '11111111', '非零尾数']} w={194} active={[s]}/><Note>解析数值协议时先核对位宽、字节序和 NaN 处理</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'三个位，八个位置'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
