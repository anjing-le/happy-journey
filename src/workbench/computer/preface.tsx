import type { Lesson } from '../types';
import type { IllustrationPages, SelectLesson } from './shared';
import { C, T, B, A, Row, H, Note } from './ink';
export const computerOverview: Lesson = { id: 'cs-book-overview', title: '前言与学习地图', scene: 'cs-book-overview', isOverview: true, steps: [
        { anchor: '贯通四层机制', title: '超时只是表面，时间究竟花在哪', lead: '一次请求会同时消耗计算、内存、系统和网络资源。', points: [{ label: '计算', 'text': '数据量扩大后，重复比较可能先拖慢接口。' }, { label: '等待', 'text': '缓存缺失、读盘和网络往返都让执行停下来。' }], takeaway: '先把总耗时拆成计算、搬运和等待，再选择优化入口。' },
        { anchor: '按问题选入口', title: '一行代码背后，四层机制接力', lead: '每一层改变的状态，都会成为下一层的输入。', points: [{ label: '向下', 'text': '算法访问数据，硬件执行指令，内核分配资源。' }, { label: '向外', 'text': '网络把字节发出去，还要靠反馈控制发送速度。' }], takeaway: '沿着数据路径找最长等待，避免在无关层反复调参数。' },
        { anchor: '观察规模增长', title: '带着一个具体困惑开始读', lead: '同一种慢，可能来自完全不同的资源瓶颈。', points: [{ label: '选入口', 'text': '从眼前症状进入，再顺着图里的地址、字节和队列找原因。' }, { label: '连起来', 'text': '看清一层后，继续追踪它把多少压力传给下一层。' }], takeaway: '每次先验证一个瓶颈假设，再比较修改前后的同一组指标。' },
    ] };
const routes = [['数据越多越慢', 'cs-ch01-guide', '比较次数与增长'], ['CPU 忙却没进展', 'cs-ch07-guide', '缓存行与存储等待'], ['线程活着却卡住', 'cs-ch10-index', '锁与调度队列'], ['带宽够却跑不满', 'cs-ch15-index', '窗口与往返时延']];
function Intro({ s, select }: {
    s: number;
    select?: SelectLesson;
}) {
    if (s === 0)
        return <><H>一次查图请求，四种不同的时间账单</H><Row x={65} y={120} values={['扫描 10,000 次', '缓存缺失 100 ns', '读盘 100 μs', '往返 100 ms']} w={168} active={[0, 1, 2, 3]} fill={C.yellow}/><T x={400} y={225}>比较次数　→　执行指令　→　内核等待　→　网络确认</T><B x={130} y={300} w={540} h={90} fill={C.blue}>总响应时间 = 真正做事的时间 + 等别人做事的时间</B><Note>先找到时间账单的大头，再决定换算法、改布局还是减少往返</Note></>;
    if (s === 1)
        return <><H>同一份数据，在四层之间不断换形态</H>{[['键 42 → 桶 6', '算法减少候选'], ['load [0x108]', '硬件访问缓存'], ['read(fd, 4)', '内核安排 I/O'], ['SEQ 1001 / ACK', '网络追踪交付']].map(([a, b], i) => <g key={a}><B x={80 + (i % 2) * 370} y={125 + Math.floor(i / 2) * 165} w={270} h={95} fill={i % 2 ? C.green : C.blue}/><T x={215 + (i % 2) * 370} y={160 + Math.floor(i / 2) * 165}>{a}</T><T x={215 + (i % 2) * 370} y={194 + Math.floor(i / 2) * 165} size={12}>{b}</T></g>)}<A points={[[350, 170], [440, 170]]}/><A points={[[585, 220], [585, 280]]}/><A points={[[450, 335], [360, 335]]}/><Note>工作量、硬件等待、资源共享和传输反馈，合起来才是一条完整路径</Note></>;
    return <><H>挑一个最近遇到的问题，直接进入现场</H>{routes.map(([text, id, hint], i) => <g key={id} role="button" tabIndex={0} onClick={() => select?.(id)} onKeyDown={e => { if (e.key === 'Enter')
        select?.(id); }} style={{ cursor: 'pointer' }}><B x={90} y={105 + i * 85} w={620} h={68} fill={i % 2 ? C.green : C.blue}/><T x={270} y={145 + i * 85} size={16}>{text}</T><T x={565} y={145 + i * 85} size={13}>{hint} →</T></g>)}<Note>四篇 · 十六章，先看具体变化，再把规律带回自己的代码</Note></>;
}
export const pages: IllustrationPages = { 'cs-book-overview': computerOverview.steps.map((step, s) => ({ label: step.title, canvas: '2d', render: (_paused, select) => <Intro s={s} select={select}/> })) };
