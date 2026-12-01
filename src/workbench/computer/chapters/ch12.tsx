import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch12.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>Page Cache：文件字节先停在内核内存</H>
            <B x={70} y={135} w={180} h={85} fill={s === 0 ? C.yellow : C.muted}>磁盘：page 42</B>
            <B x={310} y={135} w={180} h={85} fill={s === 2 ? C.yellow : s === 1 ? C.green : C.paper}>{s === 2 ? 'Page Cache · dirty' : 'Page Cache'}</B>
            <B x={550} y={135} w={180} h={85} fill={s === 0 ? C.paper : C.blue}>用户 buf</B>
            <A points={s === 0 ? [[250, 177], [300, 177]] : s === 1 ? [[490, 177], [540, 177]] : [[550, 177], [500, 177]]}/>
            {s === 2 && <><A points={[[400, 220], [400, 270], [160, 270], [160, 230]]} dashed/><T x={280} y={297} size={13}>dirty 页后台回写到存储</T></>}
            <Row x={120} y={335} values={s === 0 ? ['缓存缺失', '读盘中', '等待'] : s === 1 ? ['已缓存', '直接复制', '返回'] : ['用户写入', '标脏 dirty', '后台回写']} w={186} active={s === 2 ? [0, 1, 2] : [s]}/>
            <Note>看冷读与热读的差别；写入返回后的持久性按 fsync 等同步语义判断</Note></>;
    if (q === 1 || q === 2) {
        const direct = q === 2 && s > 0;
        const baseline = q === 2 && s === 0;
        const read = q === 1 && s === 0;
        const write = q === 1 && s === 1;
        const send = s === 2;
        const old = '#c2bdb3';
        return <><H>{direct ? 'sendfile：页引用留在内核路径' : 'read + write：用户态来回搬两次'}</H>
            <T x={400} y={85}>{direct ? '页缓存保存字节，发送队列持有页引用' : '磁盘 → 页缓存 → 用户缓冲区 → socket 缓冲区 → 网卡'}</T>
            <B x={60} y={145} w={140} h={70} fill={read || baseline ? C.yellow : C.muted}>磁盘</B>
            <B x={250} y={145} w={140} h={70} fill={direct && s === 1 ? C.green : C.blue}>页缓存</B>
            <B x={450} y={145} w={140} h={70} fill={direct ? C.muted : read || baseline ? C.red : C.paper}>用户 buf</B>
            <B x={450} y={320} w={140} h={70} fill={write || direct && s === 1 ? C.green : C.paper}>{direct ? 'socket · 页引用' : 'socket'}</B>
            <B x={650} y={320} w={95} h={70} fill={send || baseline ? C.green : C.muted}>网卡</B>
            <A points={[[200, 180], [240, 180]]} color={read || baseline ? C.ink : old}/>
            {direct ? <>
                <A points={[[320, 215], [320, 355], [440, 355]]} color={s === 1 ? C.ink : old}/>
                {s === 2 && <><A points={[[320, 145], [320, 115], [700, 115], [700, 310]]}/></>}
            </> : <>
                <A points={[[390, 180], [440, 180]]} color={read || baseline ? C.ink : old}/>
                {(write || send || baseline) && <A points={[[520, 215], [520, 310]]} color={write || baseline ? C.ink : old}/>}
                {(send || baseline) && <A points={[[590, 355], [640, 355]]}/>}
            </>}
            <T x={400} y={430}>{direct ? s === 1 ? '只交页引用：省去用户缓冲来回复制' : 'DMA 直接读取页缓存：网卡发送，用户缓冲始终绕开' : baseline ? '传统基线：两次 CPU 复制 + 两次 DMA' : read ? 'read：设备 DMA 入缓存，再由 CPU 复制进用户 buf' : write ? 'write：CPU 把用户 buf 复制到 socket 缓冲' : '发送：网卡 DMA 从 socket 缓冲读取字节'}</T>
            <Note>{direct ? 'sendfile 减少 CPU 复制；仍需处理短发送与发送队列背压' : '同一文件沿路径前进：读入用户 → 写回内核 → 网卡发送'}</Note></>;
    }
    return <><H>{s === 0 ? 'select：每轮查看整张连接表' : 'epoll：从就绪队列领取活跃连接'}</H><T x={400} y={88}>1,000 个连接，只有 fd 17、fd 83 收到了数据</T><Row x={70} y={145} values={['fd 0', 'fd 1', '…', 'fd 17', '…', 'fd 83', '…', 'fd 999']} w={83} active={s === 0 ? [0, 1, 2, 3, 4, 5, 6, 7] : s === 1 ? [3, 5] : [5]} fill={s === 0 ? C.yellow : C.green}/>{s === 0 ? <><A points={[[85, 250], [715, 250]]}/><T x={400} y={290}>复制集合、扫描全部描述符，再找哪一个就绪</T></> : <><B x={200} y={300} w={400} fill={C.green}>{s === 1 ? '就绪队列：[ fd 17, fd 83 ]' : '就绪队列：[ fd 83 ]'}</B>{s === 1 ? <A points={[[360, 220], [360, 290]]}/> : <><A points={[[360, 220], [100, 220], [100, 387], [110, 387]]}/><B x={120} y={365} w={260} fill={C.blue}>fd 17：持续读取 → EAGAIN</B></>}<A points={[[525, 220], [525, 260], [440, 260], [440, 290]]}/></>}{s === 2 && <T x={400} y={435}>边沿触发：读到 EAGAIN，才能等下一次边沿</T>}<Note>大量空闲连接用事件就绪队列；回调里避免阻塞整个事件循环</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'跟着文件字节走到网卡'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
