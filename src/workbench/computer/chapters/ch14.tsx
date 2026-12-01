import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch14.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0 || q === 2) {
        const close = q === 2;
        const labels = close ? ['FIN seq=1101', 'ACK ack=1102', 'FIN seq=5201', 'ACK ack=5202'] : ['SYN seq=1000', 'SYN+ACK seq=5000 ack=1001', 'ACK seq=1001 ack=5001'];
        return <><H>{close ? '双向关闭：两边各自结束发送' : '三次握手：让两边都确认双向可达'}</H><T x={150} y={90}>客户端</T><T x={650} y={90}>服务器</T><line x1={150} y1={110} x2={150} y2={410} stroke={C.ink}/><line x1={650} y1={110} x2={650} y2={410} stroke={C.ink}/>{labels.slice(0, close ? s + 2 : s + 1).map((v, i) => <g key={v}><A points={(close ? (i === 0 || i === 3) : i % 2 === 0) ? [[150, 130 + i * 64], [650, 163 + i * 64]] : [[650, 130 + i * 64], [150, 163 + i * 64]]}/><T x={400} y={124 + i * 64} size={12}>{v}</T></g>)}{close && s === 2 && <B x={60} y={414} w={220} h={32} fill={C.yellow}>TIME_WAIT：等待 2 × MSL</B>}<Note>{close ? '主动关闭方保留 TIME_WAIT，应答重传 FIN，并隔离旧报文' : 'SYN 消耗一个序号；第三次确认后服务端才完成建立'}</Note></>;
    }
    if (q === 1)
        return <><H>确认号指向下一个还没收到的字节</H><Row x={80} y={140} values={['1001…1100', '1101…1200', '1201…1300', '1301…1400']} w={160} active={s === 0 ? [0] : s === 1 ? [0, 2, 3] : [0, 1, 2, 3]} fill={s === 1 ? C.yellow : C.green}/>{s === 1 && <B x={240} y={215} w={158} h={36} fill={C.red}>缺口：1101…1200</B>}<B x={220} y={315} w={360} fill={C.blue}>累计 ACK = {s === 0 ? '1101' : s === 1 ? '1101' : '1401'}</B><A points={[[400, 305], [400, 265]]}/><T x={400} y={400}>{s === 2 ? '补齐缺口后，一次确认越过已经缓存的后续字节' : '后面的字节即使到达，也不能跨过缺口累计确认'}</T><Note>重复 ACK 和重传定时器分别帮助发现丢失，应用按有序流读取</Note></>;
    return <><H>连接占用一组资源，关闭后也不会立刻归零</H><Row x={80} y={130} values={['SYN 队列', '已建连接', '关闭中', 'TIME_WAIT']} w={160} active={[s]} fill={s === 2 ? C.red : C.blue}/><T x={400} y={235}>每秒建立 1,000 条短连接；若保留状态 60 s</T><B x={190} y={290} w={420} h={85} fill={C.yellow}>{s === 0 ? '稳定态约有 60,000 份等待状态' : s === 1 ? '复用连接，把每次请求的建连成本摊开' : '查 fd、端口范围、队列与内存，定位先耗尽者'}</B><Note>连接池同时限制上限、空闲时间与请求等待，避免把拥塞推向下游</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'两条时间线，四种连接状态'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
