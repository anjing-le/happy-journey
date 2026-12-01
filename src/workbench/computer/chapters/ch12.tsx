import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch12.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>Page Cache：文件字节先停在内核内存</H><B x={70} y={135} w={180} h={85} fill={C.yellow}>磁盘：page 42</B><B x={310} y={135} w={180} h={85} fill={s === 0 ? C.paper : C.green}>Page Cache</B><B x={550} y={135} w={180} h={85} fill={C.blue}>用户 buf</B><A points={s === 0 ? [[250, 177], [300, 177]] : [[490, 177], [540, 177]]}/><Row x={120} y={315} values={s === 0 ? ['缺页', '读盘中', '等待'] : s === 1 ? ['已缓存', '直接复制', '返回'] : ['修改缓存页', '标脏 dirty', '后台回写']} w={186} active={[s]}/><Note>看冷读与热读的差别；写入返回后的持久性按 fsync 等同步语义判断</Note></>;
    if (q === 1 || q === 2) {
        const zero = q === 2 && s > 0;
        return <><H>{zero ? 'sendfile：字节留在内核路径' : 'read + write：用户态来回搬两次'}</H><T x={400} y={85}>{zero ? '支持 scatter-gather DMA 的发送路径' : '磁盘 → 页缓存 → 用户缓冲区 → socket 缓冲区 → 网卡'}</T><B x={60} y={145} w={140} h={70} fill={C.yellow}>磁盘</B><B x={250} y={145} w={140} h={70} fill={C.blue}>页缓存</B><B x={450} y={145} w={140} h={70} fill={zero ? C.muted : C.red}>用户 buf</B><B x={450} y={320} w={140} h={70} fill={C.blue}>socket</B><B x={650} y={320} w={95} h={70} fill={C.green}>网卡</B><A points={[[200, 180], [240, 180]]}/>{zero ? <A points={[[320, 215], [320, 355], [440, 355]]}/> : <><A points={[[390, 180], [440, 180]]}/>{s > 0 && <A points={[[520, 215], [520, 310]]}/>}</>}{s > 0 && <A points={[[590, 355], [640, 355]]}/>}<T x={400} y={430}>{zero ? '传页引用，省去用户态往返拷贝' : '两次 CPU 拷贝：内核 → 用户 → 内核'}</T><Note>{zero ? '传文件优先考虑 sendfile；应用需要改写内容时重新评估路径' : '传统文件转发包含两次 DMA 与两次 CPU 拷贝，分别计费'}</Note></>;
    }
    return <><H>{s === 0 ? 'select：每轮查看整张连接表' : 'epoll：从就绪队列领取活跃连接'}</H><T x={400} y={88}>1,000 个连接，只有 fd 17、fd 83 收到了数据</T><Row x={70} y={145} values={['fd 0', 'fd 1', '…', 'fd 17', '…', 'fd 83', '…', 'fd 999']} w={83} active={s === 0 ? [0, 1, 2, 3, 4, 5, 6, 7] : [3, 5]} fill={s === 0 ? C.yellow : C.green}/>{s === 0 ? <><A points={[[85, 250], [715, 250]]}/><T x={400} y={290}>复制集合、扫描全部描述符，再找哪一个就绪</T></> : <><B x={200} y={300} w={400} fill={C.green}>就绪队列：[ fd 17, fd 83 ]</B><A points={[[360, 220], [360, 290]]}/><A points={[[525, 220], [525, 260], [440, 260], [440, 290]]}/></>}{s === 2 && <T x={400} y={405}>边沿触发：读到 EAGAIN，才能等下一次边沿</T>}<Note>大量空闲连接用事件就绪队列；回调里避免阻塞整个事件循环</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'跟着文件字节走到网卡'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
