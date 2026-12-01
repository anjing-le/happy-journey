import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch11.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>{s === 0 ? 'TLB 命中：翻译结果已经在近处' : s === 1 ? 'TLB 未命中：沿页表找到物理页' : '回填 TLB：后续访问重新走近路'}</H>
            <Row x={130} y={100} values={['VPN = 0x12', 'Offset = 0x034']} w={270} active={[0]}/>
            <B x={100} y={220} w={235} h={80} fill={s === 1 ? C.muted : C.green}>{s === 1 ? 'TLB：缺少 VPN 0x12' : 'TLB：0x12 → 0x8A'}</B>
            <B x={470} y={220} w={235} h={80} fill={s === 1 ? C.blue : C.paper}>页表：PTE present = 1</B>
            <A points={s === 1 ? [[265, 144], [265, 177], [588, 177], [588, 210]] : [[220, 144], [220, 210]]}/>
            {s === 2 && <A points={[[470, 260], [345, 260]]}/>}
            <B x={180} y={365} w={440} fill={s === 2 ? C.green : C.yellow}>PA = 0x8A034；低 12 位偏移保持不变</B>
            <A points={s === 1 ? [[588, 300], [588, 335], [500, 335], [500, 355]] : [[220, 300], [220, 355]]}/>
            <Note>TLB 未命中先走页表；只有页不在内存时才需要缺页处理</Note></>;
    if (q === 1)
        return <><H>48 位虚拟地址：四级页表 + 4 KiB 页</H><Row x={65} y={100} values={['L4: 9 位', 'L3: 9 位', 'L2: 9 位', 'L1: 9 位', '偏移: 12 位']} w={134} active={[s]}/>{['CR3 → L4', 'L4 项 → L3', 'L3 项 → L2', 'L2 项 → L1', 'L1 项 → PFN'].map((v, i) => <g key={v}><B x={65 + i * 134} y={245} w={124} h={65} fill={i <= s + 1 ? C.blue : C.paper}>{v}</B>{i < 4 && <A points={[[190 + i * 134, 278], [198 + i * 134, 278]]}/>}</g>)}<T x={400} y={375}>每级 512 项，每项 8 B，整张页表恰好 4 KiB</T><Note>页表也是内存数据；大页可扩大 TLB 覆盖范围，但提高分配与回收粒度</Note></>;
    if (q === 2)
        return <><H>缺页中断：把等待留给调度器</H><B x={70} y={105} w={240} fill={C.blue}>CPU：load [0x12034]</B><B x={470} y={105} w={240} fill={s === 0 ? C.red : C.green}>PTE present = {s === 2 ? 1 : 0}</B><A points={[[310, 127], [460, 127]]}/>{s > 0 && <><B x={70} y={265} w={240} h={80} fill={C.yellow}>线程阻塞 · 内核分配页框</B><B x={470} y={265} w={240} h={80} fill={C.blue}>存储 → 物理页 0x8A</B><A points={[[590, 149], [590, 255]]}/><A points={[[470, 305], [320, 305]]}/></>}{s === 2 && <><A points={[[190, 265], [190, 159]]}/><T x={400} y={400}>更新 PTE，唤醒线程，重新执行刚才的 load</T></>}<Note>缺页慢时分清首次分配、文件读入和换页，别直接归咎于 CPU</Note></>;
    return <><H>工作集超过物理内存，换出很快又要换回来</H><T x={400} y={90}>可用 3 个页框；访问 A B C D A B C D …</T><Row x={180} y={145} values={s === 0 ? ['A', 'B', 'C'] : s === 1 ? ['D', 'B', 'C'] : ['D', 'A', 'B']} w={146} active={s === 0 ? [0, 1, 2] : s === 1 ? [0] : [2]} fill={C.yellow}/><B x={220} y={310} w={360} fill={C.red}>磁盘：{s === 0 ? 'D' : s === 1 ? 'A' : 'C'} 等待换入</B><A points={[[220, 250], [220, 300]]}/><A points={[[580, 310], [580, 250]]}/><T x={400} y={400}>刚驱逐的页很快又成为下一次访问目标</T><Note>减少同时活跃的工作集或增加内存，先止住换页风暴再调算法</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'同一个地址的两条翻译路径'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
