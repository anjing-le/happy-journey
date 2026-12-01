import type { ComputerChapterModule } from '../registry';
import type { IllustrationPages } from '../shared';
import { C, T, B, A, Row, H, Note, Guide } from '../ink';
import data from './ch02.data.json';
function Scene({ section: q, step: s }: {
    section: number;
    step: number;
}) {
    if (q === 0)
        return <><H>数组地址 = 首地址 + 下标 × 4 B</H><T x={400} y={90}>int32 a[16] 位于同一条 64 B 缓存行</T><Row x={80} y={145} values={[10, 20, 30, 40, 50, 60, 70, 80]} w={80} active={s === 0 ? [2] : s === 1 ? [0, 1, 2, 3, 4, 5, 6, 7] : [3, 4, 5, 6, 7]} indices/>{s === 0 ? <T x={400} y={270}>a[2]：0x100 + 2 × 4 = 0x108</T> : s === 1 ? <><B x={80} y={275} w={638} fill={C.blue}>一次取行：0x100 … 0x13F，后续顺序读直接命中</B><A points={[[400, 275], [400, 218]]}/></> : <><Row x={80} y={300} values={[10, 20, 30, 99, 40, 50, 60, 70]} w={80} active={[3]} fill={C.yellow}/><A points={[[400, 250], [650, 250], [650, 290]]}/><T x={400} y={400}>插入第 3 格，后面的元素都要向右搬</T></>}<Note>遍历优先连续存储；频繁中间插入再权衡搬移成本</Note></>;
    if (q === 1) {
        const nodes = [[90, 145, '0x100: 42', 'next 0x280'], [490, 280, '0x280: 99', 'next 0x190'], [110, 340, '0x190: 17', 'next null']];
        return <><H>链表：下一跳地址藏在当前节点里</H>{nodes.slice(0, s + 1).map(([x, y, v, p], i) => <g key={i}><B x={Number(x)} y={Number(y)} w={190} h={76} fill={C.blue}/><T x={Number(x) + 95} y={Number(y) + 27}>{v}</T><T x={Number(x) + 95} y={Number(y) + 56} size={12}>{p}</T></g>)}{s > 0 && <A points={[[280, 182], [585, 182], [585, 270]]}/>}{s > 1 && <A points={[[490, 320], [350, 320], [350, 378], [310, 378]]}/>}<T x={400} y={100}>读地址 → 等待取回 → 才知道下一次去哪</T><Note>随机分布的节点难以预取，依赖链把访存等待串起来</Note></>;
    }
    if (q === 2)
        return <><H>哈希扩容：旧表和新表并存</H><T x={190} y={94}>旧表：h(k) mod 4</T><T x={550} y={94}>新表：h(k) mod 8</T>{[0, 1, 2, 3].map(i => <g key={i}><B x={80} y={120 + i * 62} w={220} fill={s > 0 && i === 0 ? C.muted : C.paper}>{i}: {i === 0 ? (s ? '已迁移' : '8 → 12 → 20') : i === 1 ? '5' : i === 2 ? '6' : '7'}</B></g>)}{Array.from({ length: 8 }, (_, i) => <B key={i} x={450 + (i % 2) * 140} y={120 + Math.floor(i / 2) * 62} w={126} fill={s && [0, 4].includes(i) ? C.green : C.paper}>{i}: {s ? (i === 0 ? '8' : i === 4 ? '12 → 20' : '—') : '—'}</B>)}{s > 0 && <A points={[[300, 142], [405, 142], [405, 266], [440, 266]]}/>}{s === 2 && <B x={180} y={394} w={440} fill={C.yellow}>查询 20：先查新表；尚未迁移的桶再查旧表</B>}<Note>每次请求搬一个旧桶，避免一次迁完整表造成长停顿</Note></>;
    return <><H>开放寻址：冲突后沿槽位探测</H><T x={400} y={95}>容量 8；hash(10) = hash(18) = hash(26) = 2</T><Row x={80} y={160} values={['空', '空', 10, s ? 18 : '空', s === 2 ? 26 : '空', '空', '空', '空']} w={80} indices active={s === 0 ? [2] : s === 1 ? [2, 3] : [2, 3, 4]}/><A points={s === 0 ? [[280, 300], [280, 230]] : s === 1 ? [[280, 300], [280, 265], [360, 265], [360, 230]] : [[280, 320], [280, 275], [440, 275], [440, 230]]}/><T x={400} y={370}>{s === 0 ? '键 10 占用槽 2' : s === 1 ? '键 18 在槽 2 冲突，继续试槽 3' : '键 26 要试 3 次；聚簇让探测链越来越长'}</T><Note>删除使用墓碑或回填探测链，直接清空会让后续键失联</Note></>;
}
const lessons = data.lessons;
const pages: IllustrationPages = Object.fromEntries(lessons.map((lesson, i) => [lesson.scene, lesson.steps.map((step, s) => ({ label: step.title, canvas: '2d' as const, render: (_paused: boolean, select?: import('../shared').SelectLesson) => i === 0 ? <Guide question={'沿着地址，亲眼走一遍'} items={lessons.slice(1).map(l => ({ id: l.id, title: l.title.replace(/^\d+\.\d+ /, ''), hint: l.steps[0].title }))} select={select}/> : <Scene section={i - 1} step={s}/> }))]));
export const chapter: ComputerChapterModule = { ...data, lessons, pages };
