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
    "number": 9,
    "part": "操作系统",
    "name": "进程与上下文",
    "sections": [
        {
            "key": "process",
            "title": "进程如何隔离",
            "question": "地址空间不是物理隔墙",
            "steps": [
                {
                    "anchor": "各有地址",
                    "title": "两个进程可以使用相同的虚拟地址",
                    "lead": "地址翻译决定最终落在哪块物理页。",
                    "points": [
                        {
                            "label": "隔离",
                            "text": "A 与 B 的 0x1000 可映射不同物理页"
                        },
                        {
                            "label": "边界",
                            "text": "页表权限由内核维护，进程不能随意改"
                        }
                    ],
                    "takeaway": "同名地址不意味着能读到对方的数据。"
                },
                {
                    "anchor": "共享页面",
                    "title": "共享必须显式建立映射",
                    "lead": "共享页突破隔离边界，也引入同步责任。",
                    "points": [
                        {
                            "label": "新增",
                            "text": "两张页表映射同一物理页"
                        },
                        {
                            "label": "代价",
                            "text": "并发写入要约定锁或原子协议"
                        }
                    ],
                    "takeaway": "共享内存减少复制，不自动解决竞争。"
                },
                {
                    "anchor": "越界阻断",
                    "title": "访问未授权页会触发异常",
                    "lead": "硬件检查页权限，内核决定如何处理。",
                    "points": [
                        {
                            "label": "故障",
                            "text": "B 试图写 A 的私有页被拒绝"
                        },
                        {
                            "label": "结果",
                            "text": "通常终止违规进程，而非污染另一进程"
                        }
                    ],
                    "takeaway": "隔离靠权限检查，不靠程序自觉。"
                }
            ]
        },
        {
            "key": "syscall",
            "title": "一次系统调用",
            "question": "用户指令怎样跨过权限边界",
            "steps": [
                {
                    "anchor": "用户请求",
                    "title": "用户态不能直接驱动磁盘",
                    "lead": "应用准备参数，再通过系统调用进入内核。",
                    "points": [
                        {
                            "label": "入口",
                            "text": "read(fd, buffer, count) 提交读取请求"
                        },
                        {
                            "label": "权限",
                            "text": "文件描述符对应已打开的内核对象"
                        }
                    ],
                    "takeaway": "拿到描述符仍受对象权限与状态约束。"
                },
                {
                    "anchor": "内核执行",
                    "title": "进入内核不代表参数可信",
                    "lead": "内核检查地址与长度，再访问受控资源。",
                    "points": [
                        {
                            "label": "验证",
                            "text": "检查用户缓冲区是否可写"
                        },
                        {
                            "label": "执行",
                            "text": "可能命中缓存，也可能等待设备完成"
                        }
                    ],
                    "takeaway": "系统调用可阻塞，不能等同普通函数调用。"
                },
                {
                    "anchor": "返回用户",
                    "title": "返回值是本次操作的事实",
                    "lead": "内核恢复用户执行现场并交回结果。",
                    "points": [
                        {
                            "label": "成功",
                            "text": "返回实际读取字节数，可能少于请求"
                        },
                        {
                            "label": "失败",
                            "text": "错误码决定重试还是修复输入"
                        }
                    ],
                    "takeaway": "短读与中断要按 API 契约处理。"
                }
            ]
        },
        {
            "key": "switch",
            "title": "切换保存什么",
            "question": "CPU 停下谁，再让谁继续",
            "steps": [
                {
                    "anchor": "运行现场",
                    "title": "线程暂停时必须保存执行位置",
                    "lead": "寄存器与内核栈保住可恢复的现场。",
                    "points": [
                        {
                            "label": "保存",
                            "text": "程序计数器、栈指针和通用寄存器"
                        },
                        {
                            "label": "归属",
                            "text": "线程调度状态记录在内核任务结构中"
                        }
                    ],
                    "takeaway": "上下文切换不是把整个进程复制一遍。"
                },
                {
                    "anchor": "切到乙",
                    "title": "调度器选择下一个就绪线程",
                    "lead": "恢复现场后，新线程从自己的位置继续。",
                    "points": [
                        {
                            "label": "线程",
                            "text": "同进程线程共享地址空间，各有执行栈"
                        },
                        {
                            "label": "进程",
                            "text": "切换地址空间还涉及页表与转换缓存"
                        }
                    ],
                    "takeaway": "切换代价取决于硬件与工作集。"
                },
                {
                    "anchor": "缓存变冷",
                    "title": "切换完成不等于性能立刻恢复",
                    "lead": "新线程可能重新填热指令与数据缓存。",
                    "points": [
                        {
                            "label": "隐性成本",
                            "text": "工作集互相挤出带来额外访存"
                        },
                        {
                            "label": "判断",
                            "text": "同时看切换频率、运行队列与吞吐"
                        }
                    ],
                    "takeaway": "别只用切换次数判断系统是否健康。"
                }
            ]
        },
        {
            "key": "threads",
            "title": "线程为何越多越慢",
            "question": "等待线程与运行线程要分开看",
            "steps": [
                {
                    "anchor": "适量并行",
                    "title": "线程数先匹配可运行的工作量",
                    "lead": "少量线程能覆盖 I/O 等待并利用多核。",
                    "points": [
                        {
                            "label": "基线",
                            "text": "示意：2 核上有 2 个计算线程"
                        },
                        {
                            "label": "限制",
                            "text": "等待 I/O 的线程此刻不消耗执行槽"
                        }
                    ],
                    "takeaway": "线程多不必然慢，要看可运行数量。"
                },
                {
                    "anchor": "队列膨胀",
                    "title": "可运行线程过多只会排队争核",
                    "lead": "时间片被切碎，缓存也被反复冲刷。",
                    "points": [
                        {
                            "label": "压力",
                            "text": "示意：32 个计算线程争 2 个核"
                        },
                        {
                            "label": "成本",
                            "text": "栈内存、调度与同步成本同时上升"
                        }
                    ],
                    "takeaway": "无限建线程会把压力转成队列和内存。"
                },
                {
                    "anchor": "有界执行",
                    "title": "有界线程池把过载变得可控",
                    "lead": "限制并行度，并明确排队和拒绝策略。",
                    "points": [
                        {
                            "label": "执行",
                            "text": "示意：2 个执行槽 + 8 个等待位"
                        },
                        {
                            "label": "反馈",
                            "text": "队满时背压或拒绝，不能悄悄积压"
                        }
                    ],
                    "takeaway": "池子有限，任务入口也必须有限。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="进程与上下文：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch09-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Process({ step, paused }: View) {
    return <>
  <Dashboard phase={['相同虚拟地址，落到不同物理页', '显式映射共享页；私有页仍然隔离', '越界写在地址翻译阶段被拦下'][step]} items={[{ label: '进程', value: '2' }, { label: '私有映射', value: '各 2 页' }, { label: '共享物理页', value: step ? '1' : '0', tone: step ? 'sage' : 'neutral' }, { label: '违规写', value: step === 2 ? '1 次拒绝' : '0', tone: step === 2 ? 'peach' : 'neutral' }]}/>
  <Actors sx={95} sy={237} count={1} label="进程 A"/>
  <Actors sx={95} sy={363} count={1} label="进程 B" tone="sage"/>
  <Block sx={320} sy={205} title="页表 A" glyph="memory" spec="VA · 0x1000" loadPct={40}/>
  <Block sx={320} sy={340} title="页表 B" glyph="memory" spec="VA · 0x1000" loadPct={40} tone="sage"/>
  <Block sx={660} sy={207} title="A 私有页" glyph="db" spec="PFN · 17" loadPct={35}/>
  <Block sx={660} sy={343} title={step ? '共享页 42' : 'B 私有页'} glyph="db" spec={step ? '显式共享映射' : 'PFN · 29'} loadPct={step ? 60 : 35} tone="sage"/>
  <Flow path={[[150, 263], [262, 263]]} active paused={paused}/>
  <Flow path={[[150, 390], [258, 390]]} active paused={paused}/>
  <Flow path={[[390, 250], [595, 250]]} active paused={paused} label="A → 页 17"/>
  <Flow path={[[390, 386], [595, 386]]} active paused={paused} label={step ? 'B → 页 42' : 'B → 页 29'}/>
  {step > 0 && <Flow path={[[390, 267], [485, 305], [595, 367]]} active paused={paused} label="A 也映射页 42"/>}
  {step === 2 && <>
        <Flow path={[[395, 350], [490, 325], [565, 285]]} active failed paused={paused}/>
        <Tiny x={525} y={286} label="拒绝写私有页" w={130} hue="#f8d8c5"/>
        </>}
 </>;
}
function SystemCall({ step }: View) {
    return <>
    <Heading title="read：一次受控的跨权限访问" sub="固定边界：参数准备 → 内核验证 → 恢复用户现场"/>
 <DiagramZone x={48} y={112} w={704} h={122} title="用户态 · 不能直接驱动设备" hue="blue">
 <Slots x={82} y={153} values={['fd = 3', 'buf = p', 'n = 4 KiB', '返回值']} cell={150} active={[step === 2 ? 3 : step]}/>
    </DiagramZone>
 <Arrow points={[[172, 238], [172, 286]]} label="系统调用入口"/>
 <DiagramZone x={48} y={294} w={704} h={128} title="内核态 · 检查后执行" hue="sage">
 <Card x={72} y={322} w={198} h={72} title="检查参数" sub="缓冲区可写？fd 有效？" active={step === 1}/>
 <Card x={300} y={322} w={198} h={72} title="读取文件页" sub="缓存命中或等待设备" active={step === 1}/>
 <Card x={528} y={322} w={198} h={72} title="恢复执行位置" sub="字节数 / EOF / 错误" active={step === 2}/>
 </DiagramZone>
    <Caption>{['参数只是请求，不能直接获得特权', '检查用户地址之后，才触碰受控内核资源', '返回可能短读：继续处理要遵守读取契约'][step]}</Caption>
    </>;
}
function Switch({ step, paused }: View) {
    return <>
    <Dashboard phase={['甲正在执行，乙的现场保存在任务结构中', '保存甲的寄存器，装入乙的程序位置与栈', '恢复乙之后，缓存工作集仍可能需要重新预热'][step]} items={[{ label: '执行槽', value: '1 核' }, { label: '当前线程', value: step ? '乙' : '甲' }, { label: '保存现场', value: step ? '甲 → PCB' : '乙 → PCB' }, { label: '缓存热度', value: step === 2 ? '乙重新预热' : step ? '待重建' : '甲已热', tone: step ? 'yellow' : 'sage' }]}/>
 <Block sx={150} sy={230} title="甲现场" glyph="memory" spec="PC / SP / 寄存器" loadPct={step ? 0 : 75} tone={step ? 'neutral' : 'sage'}/>
 <Block sx={400} sy={230} title="CPU" glyph="cpu" spec="同一执行槽" loadPct={75} sub={step ? '运行线程乙' : '运行线程甲'}/>
 <Block sx={650} sy={230} title="乙现场" glyph="memory" spec="PC / SP / 寄存器" loadPct={step ? 75 : 0} tone={step ? 'sage' : 'neutral'}/>
 <Flow path={step ? [[405, 295], [405, 344], [156, 344], [156, 294]] : [[220, 275], [338, 275]]} active paused={paused} label={step ? '保存甲的执行现场' : '加载甲'}/>
 {step > 0 && <Flow path={[[600, 281], [475, 281]]} active paused={paused} label="恢复乙"/>}
 <Block sx={400} sy={374} title="缓存工作集" glyph="cache" spec={step === 2 ? '逐渐填热乙的数据' : '热点并非随线程复制'} loadPct={step === 1 ? 15 : 70} tone={step === 1 ? 'yellow' : 'sage'} dx={2.4} dy={1.6} dz={0.9}/>
 <Note x={400} y={449}>线程栈各自独立；同进程线程可共享地址空间</Note>
    </>;
}
function Threads({ step, paused }: View) {
    const busy = step === 1;
    const count = [2, 32, 2][step];
    return <>
    <Dashboard phase={['两个计算线程占满两个执行槽', '更多可运行线程堆成队列，不会凭空长出 CPU', '有界执行 + 有界等待，把过载显式反馈回入口'][step]} items={[{ label: 'CPU 核', value: '2' }, { label: '可运行线程', value: String(count), tone: busy ? 'peach' : 'neutral' }, { label: '等待位置', value: busy ? '30' : step === 2 ? '最多 8' : '0', tone: busy ? 'peach' : 'sage' }, { label: '数据口径', value: '容量示意' }]}/>
 <Actors sx={90} sy={300} count={busy ? 5 : 2} label="任务入口"/>
 <Block sx={345} sy={250} title="执行槽 1" glyph="cpu" spec="1 个运行线程" loadPct={busy ? 99 : 65} tone={busy ? 'peach' : 'sage'}/>
 <Block sx={620} sy={250} title="执行槽 2" glyph="cpu" spec="1 个运行线程" loadPct={busy ? 99 : 65} tone={busy ? 'peach' : 'sage'}/>
 {Array.from({ length: busy ? 8 : step === 2 ? 3 : 1 }, (_, i) => <Volume key={i} sx={230 + i * 44} sy={390} dx={1.1} dy={1.1} dz={busy ? 1.4 : 0.4} tone={busy ? 'peach' : 'yellow'}/>)}
 <Note x={440} y={442}>{busy ? '队列折算为 30 个等待线程；每个还持有栈与任务状态' : step === 2 ? '等待队满：背压或拒绝，不能继续偷偷堆积' : '执行槽以外没有额外计算能力'}</Note>
 <Flow path={[[145, 325], [205, 325], [285, 287]]} active failed={busy} paused={paused}/>
 <Flow path={[[200, 345], [545, 345], [575, 303]]} active paused={paused}/>
 {step === 2 && <Tiny x={202} y={197} label="入口限额" w={90} hue="#dce9cf"/>}</>;
}
const scenes = [Process, SystemCall, Switch, Threads];
const micro = 1;
const overview: Lesson = { id: 'cs-ch09-index', title: '本章导读', scene: 'cs-ch09-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '进程与上下文的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch09-${section.key}`, title: `9.${i + 1} ${section.title}`, scene: `cs-ch09-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch09'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch09', part: '操作系统', title: '09 · 进程与上下文', swatch: '#9ab98d', lessons, pages };
