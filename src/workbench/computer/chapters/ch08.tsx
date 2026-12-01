import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch08.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0 || q === 3)
        return <><H>一条缓存行是 64 B，不随字段边界切开</H><T x={400} y={90}>地址 0x1000 … 0x103F</T><Row x={80} y={150} values={['x: 8 B', 'y: 8 B', '空 8 B', '空 8 B', '空 8 B', '空 8 B', '空 8 B', '空 8 B']} w={80} active={s === 0 ? [0] : s === 1 ? [0, 1] : [1]} fill={C.yellow}/><T x={400} y={245}>线程 A 写 x；线程 B 写 y</T>{s > 0 && <><B x={90} y={310} w={240} fill={C.blue}>Core A：整行 M</B><B x={470} y={310} w={240} fill={C.red}>Core B：整行 I</B><A points={[[330, 333], [460, 333]]}/></>}{s === 2 && <T x={400} y={405}>只改 y 的 8 B，也必须取得整行写权限</T>}<Note>把被不同核频繁修改的字段分到不同缓存行，并核对实际对齐</Note></>;
    if (q === 1)
        return <><H>MESI：写入之前，先成为这条行的唯一拥有者</H><B x={90} y={145} w={240} h={110} fill={s === 2 ? C.red : C.blue}>Core A：{s === 0 ? 'E · x = 1' : s === 1 ? 'S · x = 1' : 'I · 副本失效'}</B><B x={470} y={145} w={240} h={110} fill={s === 2 ? C.green : C.blue}>Core B：{s === 0 ? 'I' : s === 1 ? 'S · x = 1' : 'M · x = 2'}</B>{s > 0 && <A points={[[470, 290], [330, 290], [330, 265]]}/>}<T x={400} y={330}>{['A 独占干净副本；B 还没有这条行', 'B 读取，同一行变成两个共享副本', 'B 请求写权限，A 失效，B 才能修改'][s]}</T><B x={180} y={380} w={440} fill={C.yellow}>M 修改 · E 独占 · S 共享 · I 无效</B><Note>一致性保证行内可见性；多字段的业务原子性仍需要同步</Note></>;
    return <><H>{s < 2 ? '伪共享：两个独立计数器争同一条行' : '填充以后，各自拥有独立的缓存行'}</H><B x={90} y={115} w={230} fill={s === 1 ? C.red : C.blue}>Core A：{s === 1 ? '旧行失效' : 'counterA++'}</B><B x={480} y={115} w={230} fill={C.green}>Core B：{s === 1 ? '获得写权限' : 'counterB++'}</B>{s === 1 && <A points={[[320, 137], [470, 137]]}/>}{s < 2 ? <><B x={170} y={265} w={460} h={85} fill={C.yellow}>同一 64 B 行：[ A:8 B | B:8 B | 48 B 空间 ]</B><A points={[[200, 159], [200, 250]]}/><A points={[[600, 159], [600, 250]]}/><T x={400} y={405}>{s ? 'A: M→I；B: I→M；下次 A 写又反过来' : '两个线程没有共享字段，却共享写权限单位'}</T></> : <><B x={80} y={275} w={280} fill={C.blue}>行 0：[ A | padding 56 B ]</B><B x={440} y={275} w={280} fill={C.green}>行 1：[ B | padding 56 B ]</B><A points={[[200, 159], [200, 265]]}/><A points={[[600, 159], [600, 265]]}/><T x={400} y={395}>内存占用增加，失效消息大幅减少</T></>}<Note>先定位频繁行迁移的热点，再给独立写字段隔行</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'先把六十四个字节摊开'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
