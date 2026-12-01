import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch15.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>发送窗口随 ACK 前移，不是一次发完再等</H><Row x={70} y={150} values={['0…99', '100…199', '200…299', '300…399', '400…499', '500…599', '600…699', '700…799']} w={83} active={s === 0 ? [1, 2, 3] : s === 1 ? [2, 3, 4] : [4, 5, 6]} indices/><T x={400} y={265}>{['已确认到 99；100…399 可在途', 'ACK 200：释放 100 B，允许发送 400…499', 'ACK 400：左边界前进，新数据补进空位'][s]}</T><A points={[[170 + s * 130, 335], [510 + s * 60, 335]]}/><T x={400} y={390}>已确认 ｜ 已发送未确认 ｜ 可发送 ｜ 窗外</T><Note>抓包看窗口左右边界与在途字节，别把单个 ACK 当成一次完整请求</Note></>;
    if (q === 1)
        return <><H>接收窗口：应用不取数据，缓冲区就会满</H><T x={400} y={90}>接收缓冲容量 800 B</T><Row x={80} y={155} values={Array.from({ length: 8 }, (_, i) => i < (s === 0 ? 2 : s === 1 ? 8 : 3) ? '100 B' : '空')} w={80} active={Array.from({ length: s === 0 ? 2 : s === 1 ? 8 : 3 }, (_, i) => i)} fill={s === 1 ? C.red : C.blue}/><B x={200} y={300} w={400} fill={s === 1 ? C.red : C.green}>rwnd = {s === 0 ? 600 : s === 1 ? 0 : 500} B</B><T x={400} y={395}>{s === 1 ? '通告零窗口，发送端暂停新数据并探测' : '应用 read 释放空间，接收端重新开放窗口'}</T><Note>出现零窗口先检查接收端消费速度、事件循环和缓冲区占用</Note></>;
    if (q === 2)
        return <><H>拥塞窗口：先试探，再根据丢失收敛</H><T x={400} y={85}>以经典 Reno 的窗口变化观察一次丢包</T><line x1={85} y1={375} x2={720} y2={375} stroke={C.ink}/><line x1={85} y1={375} x2={85} y2={120} stroke={C.ink}/><polyline points={s === 0 ? '85,355 160,335 235,295 310,215' : s === 1 ? '85,355 160,335 235,295 310,215 385,195 460,175 535,155' : '85,355 160,335 235,295 310,215 385,195 460,175 535,155 610,265 685,245'} fill="none" stroke={s === 2 ? C.red : '#488161'} strokeWidth={4}/><T x={400} y={415}>RTT →；纵轴：cwnd（MSS）</T><T x={400} y={110}>{['1 → 2 → 4 → 8，慢启动指数增长', '越过阈值后，每 RTT 约增加 1 MSS', '重复 ACK 触发快速恢复，窗口减半后继续试探'][s]}</T><Note>发送上限受 min(rwnd, cwnd) 控制；超时与快速重传的恢复动作不同</Note></>;
    return <><H>带宽时延积：管道里要装够多少字节</H><T x={400} y={95}>100 Mbit/s × 100 ms = 10 Mbit ≈ 1.25 MB</T><B x={80} y={160} w={640} h={125} fill={C.paper}/>{Array.from({ length: s === 0 ? 1 : s === 1 ? 4 : 10 }, (_, i) => <B key={i} x={95 + i * 61} y={190} w={51} h={65} fill={C.blue}>{i + 1}</B>)}<T x={400} y={335}>窗口 {s === 0 ? '64 KiB → 上限约 5.24 Mbit/s' : s === 1 ? '256 KiB → 上限约 21 Mbit/s' : '1.25 MB → 才能持续填满链路'}</T><T x={400} y={390}>吞吐上限 ≈ 在途字节 / RTT</T><Note>高时延链路先检查窗口扩展与丢包；盲目加带宽可能仍跑不满</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'让字节填进有限的管道'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
