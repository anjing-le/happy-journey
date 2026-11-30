import type { Lesson } from '../types';
import type { IllustrationPages, SelectLesson } from './shared';
import { Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge } from './shared';
import { Slots, Note } from './runtime-layout';
export const computerOverview: Lesson = {
    id: 'cs-book-overview', title: '前言与学习地图', scene: 'cs-book-overview', isOverview: true,
    steps: [
        { anchor: '贯通四层', title: '业务代码为什么撞上生产黑盒', lead: '慢、内存涨与连接耗尽，往往发生在不同层。', points: [{ label: '慢查询', text: '规模与索引结构决定要做多少次访问' }, { label: '内存暴涨', text: '工作集、分配和回收决定资源如何消耗' }, { label: '连接耗尽', text: '传输状态与入口速率决定何时失去进展' }], takeaway: '先确认哪层资源在等待，别只盯业务函数。' },
        { anchor: '选条路线', title: '从一行代码到跨网交付', lead: '四大件共同完成一次计算，没有哪层能独立兜底。', points: [{ label: '组织工作', text: '算法减少工作量，组成原理解释机器怎么执行' }, { label: '共享资源', text: '操作系统隔离、调度并管理内存与 I/O' }, { label: '跨网交付', text: '网络用寻址、确认与反馈穿过不可靠链路' }], takeaway: '点击篇章，从它承担的交付责任开始学。' },
        { anchor: '进入课程', title: '按正在发生的故障切入', lead: '带一个具体问题读，比背一串名词更有效。', points: [{ label: '性能', text: '先区分计算、访存、I/O 和排队时间' }, { label: '容量', text: '看活跃工作集、执行槽与连接生命周期' }, { label: '网络', text: '从字节进度、窗口与拥塞反馈逐层定位' }], takeaway: '每次只验证一个假设，用指标确认机制是否生效。' },
    ]
};
const parts = [
    { name: '数据结构与算法', id: 'cs-ch01-guide', hint: '减少比较、搬运与索引访问', example: '全扫 10000 次 → 哈希定位' },
    { name: '计算机组成原理', id: 'cs-ch05-guide', hint: '指令、位表示与存储阶梯', example: '寄存器 → Cache → 主存' },
    { name: '操作系统', id: 'cs-ch09-index', hint: '隔离地址、调度执行与管理 I/O', example: '线程现场 / 页表 / 就绪队列' },
    { name: '计算机网络', id: 'cs-ch13-index', hint: '封装、寻址、可靠交付与扩展', example: 'SEQ / ACK / 窗口 / 路由' },
];
function Problems() {
    return <><Heading title="同样一行业务代码，为什么生产现场会失控？" sub="接口超时是结果；真正的消耗可能藏在计算、内存或网络里"/>
 {[
            ['查一条记录', '每次全表扫描', '数据翻倍，访问次数继续涨'],
            ['并发跑任务', '热点页争抢主存', '反复换页，CPU 等待存储'],
            ['短连接请求', '连接状态来不及释放', '端口、fd 与等待队列吃紧'],
        ].map(([title, mechanism, result], i) => <DiagramZone key={title} x={48 + i * 238} y={128} w={226} h={270} title={title} hue={(['blue', 'yellow', 'peach'] as const)[i]}>
 <StepBadge x={82 + i * 238} y={164} num={i + 1}/><text x={161 + i * 238} y={211} textAnchor="middle" fontSize={14} fontWeight={700}>{mechanism}</text>
 <Slots x={66 + i * 238} y={247} cell={47} values={i === 0 ? ['查', '查', '查', '查'] : i === 1 ? ['换入', '换出', '换入', '换出'] : ['SYN', '连接', '关闭', '等待']} active={[0, 1, 2, 3]}/>
 <Note x={161 + i * 238} y={355}>{result}</Note>
 </DiagramZone>)}
 <VerdictBadge x={172} y={438} ok text="先拆开资源与等待，再决定改代码、改结构还是扩容量"/></>;
}
function Map({ select }: {
    select?: SelectLesson;
}) {
    return <><Heading title="一次交付：四层责任上下咬合" sub="算法决定做多少工作；硬件执行；系统共享资源；网络把结果送达"/>
 {parts.map((p, i) => <g key={p.id}><Card x={48 + (i % 2) * 366} y={115 + Math.floor(i / 2) * 163} w={338} h={127} title={p.name} sub={p.hint} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(p.id)}/><Note x={217 + (i % 2) * 366} y={219 + Math.floor(i / 2) * 163}>{p.example}</Note></g>)}
 <Arrow points={[[388, 173], [410, 173]]}/><Arrow points={[[582, 248], [582, 268]]}/><Arrow points={[[410, 337], [388, 337]]}/>
 <Caption>负载跨层传播：网络变慢会占住连接，连接积压又会增加内存与调度压力。</Caption></>;
}
function Routes({ select }: {
    select?: SelectLesson;
}) {
    const routes = [['接口变慢', '先分清计算、访存还是 I/O', 'cs-ch01-guide', '复杂度与规模', 'cs-ch07-guide', '存储与局部性'], ['内存暴涨', '看活跃集与页的归属', 'cs-ch09-index', '进程与上下文', 'cs-ch11-index', '虚拟内存'], ['并发卡死', '看执行槽、锁与等待环', 'cs-ch10-index', '调度与锁竞争', 'cs-ch12-index', 'I/O 事件'], ['网络抖动', '看丢失、窗口与排队反馈', 'cs-ch14-index', 'TCP 可靠传输', 'cs-ch15-index', '窗口与拥塞']];
    return <><Heading title="从你正在排查的问题开始" sub="每条路线对应一组可核验的机制，不以调参代替诊断"/>
 {routes.map(([problem, hint, a, at, b, bt], i) => <g key={problem}><Card x={45} y={114 + i * 83} w={280} h={65} title={problem} sub={hint}/><Arrow points={[[330, 147 + i * 83], [357, 147 + i * 83]]}/><Card x={365} y={114 + i * 83} w={183} h={65} title={at} sub="点击拆解" hue="blue" active onClick={() => select?.(a)}/><Card x={568} y={114 + i * 83} w={183} h={65} title={bt} sub="点击拆解" hue="sage" active onClick={() => select?.(b)}/></g>)}
 <Caption y={484}>四篇 · 十六章：每节用同一现场逐步改变一个关键条件</Caption></>;
}
export const pages: IllustrationPages = { 'cs-book-overview': [
        { label: computerOverview.steps[0].title, canvas: '2d', render: () => <Problems /> },
        { label: computerOverview.steps[1].title, canvas: '2d', render: (_paused, select) => <Map select={select}/> },
        { label: computerOverview.steps[2].title, canvas: '2d', render: (_paused, select) => <Routes select={select}/> },
    ] };
