import type { ComputerChapterModule } from '../registry';
import type { Lesson } from '../../types';
import type { IllustrationPages, SelectLesson } from '../shared';
import { Heading, Caption, Card, Arrow, DiagramZone, StepBadge, VerdictBadge } from '../shared';
import { Actors, Block, Flow, Volume, Dashboard, Note, Slots, Tiny } from '../runtime-layout';
type View = {
    step: number;
    paused: boolean;
};
const content = {
    "number": 10,
    "part": "操作系统",
    "name": "调度与锁竞争",
    "sections": [
        {
            "key": "round",
            "title": "时间片怎样分配",
            "question": "一颗 CPU 轮流兑现运行机会",
            "steps": [
                {
                    "anchor": "先来先跑",
                    "title": "长任务独占会拖住短交互",
                    "lead": "先到先服务很简单，却可能出现队首阻塞。",
                    "points": [
                        {
                            "label": "现场",
                            "text": "8 单位长任务挡住 1 单位交互"
                        },
                        {
                            "label": "痛点",
                            "text": "总工作量不变，短任务仍等很久"
                        }
                    ],
                    "takeaway": "吞吐相近，响应体验也可能差很远。"
                },
                {
                    "anchor": "时间片",
                    "title": "轮转用时间片换来响应机会",
                    "lead": "耗尽时间片的任务回到就绪队列尾部。",
                    "points": [
                        {
                            "label": "变化",
                            "text": "示意时间片为 2 单位"
                        },
                        {
                            "label": "代价",
                            "text": "片越小，切换开销占比可能越高"
                        }
                    ],
                    "takeaway": "时间片不是越小越公平有效。"
                },
                {
                    "anchor": "等待归来",
                    "title": "阻塞任务不应占用执行槽",
                    "lead": "等待 I/O 时让出 CPU，完成后重新就绪。",
                    "points": [
                        {
                            "label": "分离",
                            "text": "运行队列只保留能继续执行的任务"
                        },
                        {
                            "label": "边界",
                            "text": "唤醒不代表立即获得 CPU"
                        }
                    ],
                    "takeaway": "把等待时间与实际运行时间分开量。"
                }
            ]
        },
        {
            "key": "mlfq",
            "title": "多级反馈队列",
            "question": "交互任务与长计算如何共存",
            "steps": [
                {
                    "anchor": "同级竞争",
                    "title": "固定优先级容易误判任务行为",
                    "lead": "任务是否短交互，通常要从运行行为推断。",
                    "points": [
                        {
                            "label": "观察",
                            "text": "频繁短跑后等待，常见于交互负载"
                        },
                        {
                            "label": "风险",
                            "text": "长计算若总居高位，交互仍会受阻"
                        }
                    ],
                    "takeaway": "优先级必须对应明确的服务目标。"
                },
                {
                    "anchor": "消耗降级",
                    "title": "用满配额的任务逐级下沉",
                    "lead": "高优先级保响应，低优先级提供更长配额。",
                    "points": [
                        {
                            "label": "反馈",
                            "text": "持续耗 CPU 的任务降低优先级"
                        },
                        {
                            "label": "约束",
                            "text": "主动让出不能无限骗取高优先级"
                        }
                    ],
                    "takeaway": "多级反馈是策略家族，不是固定一张表。"
                },
                {
                    "anchor": "周期提升",
                    "title": "长期等待要有重新竞争的机会",
                    "lead": "周期提升或老化机制防止低优先级饿死。",
                    "points": [
                        {
                            "label": "修复",
                            "text": "把久等任务重新送到可竞争层"
                        },
                        {
                            "label": "代价",
                            "text": "响应、吞吐与公平需要共同取舍"
                        }
                    ],
                    "takeaway": "优先级调度必须设计饥饿防护。"
                }
            ]
        },
        {
            "key": "locks",
            "title": "睡眠锁与自旋锁",
            "question": "拿不到锁时，CPU 到底在做什么",
            "steps": [
                {
                    "anchor": "竞争开始",
                    "title": "锁保护的是共享不变量",
                    "lead": "读改写必须作为一个受控临界区完成。",
                    "points": [
                        {
                            "label": "示例",
                            "text": "两个线程同时给同一计数器加一"
                        },
                        {
                            "label": "风险",
                            "text": "普通读改写可能覆盖彼此结果"
                        }
                    ],
                    "takeaway": "有共享写入，先说清保护哪条不变量。"
                },
                {
                    "anchor": "空转等待",
                    "title": "自旋把等待时间花在 CPU 上",
                    "lead": "持锁者很快释放时，可省掉睡眠唤醒成本。",
                    "points": [
                        {
                            "label": "适合",
                            "text": "很短临界区且持锁者能继续运行"
                        },
                        {
                            "label": "危险",
                            "text": "持锁者被抢占，等待者可能白烧 CPU"
                        }
                    ],
                    "takeaway": "不能把长耗时 I/O 放进自旋临界区。"
                },
                {
                    "anchor": "睡眠唤醒",
                    "title": "互斥等待可让出执行资源",
                    "lead": "长等待时挂起更省 CPU，但要付调度成本。",
                    "points": [
                        {
                            "label": "机制",
                            "text": "等待者挂入队列，释放时获得唤醒机会"
                        },
                        {
                            "label": "边界",
                            "text": "具体互斥锁实现可能先短暂自旋"
                        }
                    ],
                    "takeaway": "按等待时长与运行环境选锁。"
                }
            ]
        },
        {
            "key": "deadlock",
            "title": "死锁如何成环",
            "question": "两个资源为何让两个线程永久等待",
            "steps": [
                {
                    "anchor": "各持一把",
                    "title": "死锁需要四个条件同时成立",
                    "lead": "互斥、占有等待、不可抢占与循环等待缺一不可。",
                    "points": [
                        {
                            "label": "持有",
                            "text": "线程甲持有锁 A，线程乙持有锁 B"
                        },
                        {
                            "label": "请求",
                            "text": "甲等 B，乙等 A，等待边形成环"
                        }
                    ],
                    "takeaway": "超时是逃生手段，不是根因证明。"
                },
                {
                    "anchor": "顺序统一",
                    "title": "统一加锁顺序能打断循环等待",
                    "lead": "所有线程先拿 A 再拿 B，不能反向获取。",
                    "points": [
                        {
                            "label": "约定",
                            "text": "按资源编号形成全局顺序"
                        },
                        {
                            "label": "变化",
                            "text": "乙等待 A 时还没有占住 B"
                        }
                    ],
                    "takeaway": "嵌套锁必须遵守同一套顺序。"
                },
                {
                    "anchor": "失败回退",
                    "title": "拿不齐资源时释放再重试",
                    "lead": "破坏占有等待也能切断环路。",
                    "points": [
                        {
                            "label": "回退",
                            "text": "try-lock 失败后释放已有锁"
                        },
                        {
                            "label": "代价",
                            "text": "退避不当可能活锁或长期饥饿"
                        }
                    ],
                    "takeaway": "重试要有上限、退避和可观察结果。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="调度与锁竞争：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch10-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function RoundRobin({ step, paused }: View) {
    return <>
    <Dashboard phase={['长任务挡住短交互', '切成时间片：没跑完就回队尾', 'I/O 阻塞先离队，完成后重新就绪'][step]} items={[{ label: '执行核', value: '1' }, { label: '任务工作量', value: '8 / 1 / 1' }, { label: '调度片', value: step ? '2 单位' : '跑到结束' }, { label: '阻塞任务', value: step === 2 ? '1' : '0' }]}/>
 <Actors sx={95} sy={286} count={3} label="三个任务"/>
 {[0, 1, 2, 3].map(i => <Volume key={i} sx={240 + i * 66} sy={346} dx={1.7} dy={1.1} dz={i === 0 ? 1.4 : 0.5} tone={i === 0 ? 'peach' : 'sage'}/>)}
 <Note x={340} y={401}>{step ? '就绪队列：用完时间片重新排队' : '队首长任务：后面两个短任务等它跑完'}</Note>
 <Block sx={635} sy={242} title="CPU" glyph="cpu" spec={step ? '每次最多跑 2 单位' : '队首连续跑 8 单位'} loadPct={85}/>
 <Flow path={[[155, 318], [195, 345]]} active paused={paused}/>
    <Flow path={[[480, 360], [530, 360], [586, 295]]} active paused={paused} label="分配执行槽"/>
 {step > 0 && <Flow path={[[670, 314], [670, 432], [223, 432], [223, 373]]} active paused={paused} label={step === 2 ? '未完成且可运行 → 队尾' : '时间片耗尽 → 队尾'}/>}
 {step === 2 && <Tiny x={378} y={185} label="I/O 等待：离开运行队列" w={222} hue="#e4ddef"/>}</>;
}
function Feedback({ step, paused }: View) {
    return <>
    <Dashboard phase={['同一优先级难以照顾短交互', '用满配额的计算任务下沉', '周期提升，让低优先级任务重新竞争'][step]} items={[{ label: '队列层级', value: '3' }, { label: '高层配额', value: '短' }, { label: '长计算位置', value: step ? '低层' : '高层', tone: step ? 'sage' : 'yellow' }, { label: '防饥饿', value: step === 2 ? '周期提升' : '未启用', tone: step === 2 ? 'sage' : 'neutral' }]}/>
 <Actors sx={88} sy={285} count={3} label="任务行为"/>
 {[0, 1, 2].map((row) => <g key={row}>
        <Note x={275} y={168 + row * 110}>{['高优先 · 短配额', '中优先 · 中配额', '低优先 · 长配额'][row]}</Note>{[0, 1, 2].map(col => <Volume key={col} sx={248 + col * 72} sy={196 + row * 104} dx={1.6} dy={1} dz={row === (step ? 2 : 0) ? 0.85 : 0.25} tone={row === 0 ? 'sage' : row === 1 ? 'yellow' : 'lavender'}/>)}</g>)}
 <Block sx={645} sy={266} title="CPU" glyph="cpu" spec="先选最高就绪层" loadPct={82}/>
 <Flow path={[[438, 223], [520, 223], [595, 310]]} active paused={paused}/>
 {step > 0 && <Flow path={[[445, 244], [495, 294], [445, 405]]} active paused={paused} label="用满配额 → 降级"/>}
 {step === 2 && <Flow path={[[220, 410], [170, 410], [170, 217], [220, 217]]} active paused={paused} label="周期提升"/>}
 </>;
}
function Locks({ step, paused }: View) {
    return <>
    <Dashboard phase={['两个线程争同一个读改写临界区', '自旋者仍占用 CPU，反复检查锁', '挂起等待者，把执行机会让给可运行任务'][step]} items={[{ label: '持锁者', value: '线程甲' }, { label: '等待策略', value: ['竞争', '自旋', '睡眠'][step] }, { label: '等待 CPU 消耗', value: step === 1 ? '持续占用' : step === 2 ? '让出执行槽' : '取决于策略', tone: step === 1 ? 'peach' : 'sage' }, { label: '共享计数', value: step === 2 ? '41 → 42' : '41' }]}/>
 <Actors sx={98} sy={220} count={1} label="线程甲"/>
 <Actors sx={98} sy={355} count={1} label="线程乙" tone="peach"/>
 <Block sx={385} sy={253} title="临界区" glyph="shield" spec="锁保护 count++" loadPct={70} tone="yellow"/>
 <Block sx={655} sy={253} title="共享计数" glyph="memory" spec={step === 2 ? 'count = 42' : 'count = 41'} loadPct={40}/>
 <Flow path={[[155, 251], [325, 298]]} active paused={paused}/>
    <Flow path={[[450, 298], [600, 298]]} active paused={paused}/>
 <Tiny x={250} y={378} label={step === 2 ? '乙挂入等待队列' : '乙未拿到锁'} w={148} hue={step === 2 ? '#e0ead5' : '#f8dbcf'}/>
 {step === 1 && <Flow path={[[300, 388], [360, 388], [360, 341], [300, 341], [300, 388]]} active failed paused={paused} label="反复检查"/>}
 {step === 2 && <Flow path={[[400, 326], [400, 425], [160, 425], [160, 394]]} active paused={paused} label="释放后唤醒；重新竞争"/>}
 <Note x={400} y={151}>等待策略不能改变：临界区内共享不变量必须成立</Note>
    </>;
}
function Deadlock({ step }: View) {
    return <>
    <Heading title={['各持一把锁，等待边形成闭环', '统一顺序：所有线程先 A 后 B', '拿不到第二把，就释放已有锁退避'][step]} sub="互斥 · 占有等待 · 不可抢占 · 循环等待：同时成立才形成死锁"/>
 <Card x={78} y={142} w={200} h={86} title="线程甲" sub={step === 2 ? '未拿齐 → 释放 A' : '持有 A'} hue="blue"/>
 <Card x={522} y={142} w={200} h={86} title="线程乙" sub={step === 0 ? '持有 B' : '尚未持锁'} hue="sage"/>
 <Slots x={156} y={330} values={['锁 A', '锁 B']} cell={242} active={step === 2 ? [] : [0]}/>
 <Arrow points={[[178, 233], [178, 313]]} label={step === 2 ? '释放' : '占有 A'}/>
 <Arrow points={step === 0 ? [[622, 233], [622, 313]] : [[622, 233], [622, 292], [250, 292], [250, 313]]} label={step === 0 ? '占有 B' : '先等 A'}/>
 {step === 0 ? <>
        <Arrow points={[[285, 181], [400, 181], [400, 310]]} label="甲请求 B"/>
        <Arrow points={[[518, 247], [460, 278], [280, 278], [280, 312]]} label="乙请求 A"/>
        </> : <VerdictBadge x={285} y={260} ok text={step === 1 ? '打断循环等待' : '打断占有等待'}/>}
 <Caption>{step === 0 ? '资源归属与等待边要分开画，才能找到真正的环' : step === 1 ? '所有调用路径都要遵守同一顺序；只改一处不够' : '回退重试要有上限与退避，否则可能转为活锁'}</Caption>
    </>;
}
const scenes = [RoundRobin, Feedback, Locks, Deadlock];
const micro = 3;
const overview: Lesson = { id: 'cs-ch10-index', title: '本章导读', scene: 'cs-ch10-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '调度与锁竞争的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch10-${section.key}`, title: `10.${i + 1} ${section.title}`, scene: `cs-ch10-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch10'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch10', part: '操作系统', title: '10 · 调度与锁竞争', swatch: '#9ab98d', lessons, pages };
