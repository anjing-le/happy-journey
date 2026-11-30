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
    "number": 12,
    "part": "操作系统",
    "name": "I/O 与零拷贝",
    "sections": [
        {
            "key": "pagecache",
            "title": "读写先遇到谁",
            "question": "Page Cache 缓存的是文件内容",
            "steps": [
                {
                    "anchor": "冷读存储",
                    "title": "缓存未命中才需要准备文件页",
                    "lead": "内核从存储读入页缓存，再提供给调用者。",
                    "points": [
                        {
                            "label": "冷路径",
                            "text": "等待设备与完成通知"
                        },
                        {
                            "label": "归属",
                            "text": "页缓存由内核管理，可被多个读者复用"
                        }
                    ],
                    "takeaway": "应用缓存与页缓存不是同一层。"
                },
                {
                    "anchor": "热读复用",
                    "title": "命中页缓存可跳过设备读取",
                    "lead": "传统 read 仍需把内容复制到用户缓冲区。",
                    "points": [
                        {
                            "label": "收益",
                            "text": "重复读取减少设备访问"
                        },
                        {
                            "label": "边界",
                            "text": "数据缓存命中不等于零复制"
                        }
                    ],
                    "takeaway": "看缓存命中率，也看复制与系统调用成本。"
                },
                {
                    "anchor": "脏页回写",
                    "title": "write 返回不一定已经落到介质",
                    "lead": "缓冲写先修改页缓存，随后由回写推进。",
                    "points": [
                        {
                            "label": "风险",
                            "text": "突然掉电可能丢失尚未持久化的数据"
                        },
                        {
                            "label": "确定性",
                            "text": "需要按文件系统与 fsync 契约处理"
                        }
                    ],
                    "takeaway": "可读、已返回与已持久化要分开验收。"
                }
            ]
        },
        {
            "key": "copies",
            "title": "数据到底搬几次",
            "question": "传统路径与 sendfile 的差别",
            "steps": [
                {
                    "anchor": "传统读发",
                    "title": "传统读文件再发网要经过用户空间",
                    "lead": "教学路径包含设备 DMA 与内核用户间复制。",
                    "points": [
                        {
                            "label": "读入",
                            "text": "存储到页缓存，再复制到用户缓冲区"
                        },
                        {
                            "label": "发出",
                            "text": "用户再复制到套接字，最后交给网卡"
                        }
                    ],
                    "takeaway": "四次是典型示意路径，不是每次必然相同。"
                },
                {
                    "anchor": "内核转发",
                    "title": "sendfile 省去用户空间来回搬运",
                    "lead": "内核可直接衔接文件与套接字输出。",
                    "points": [
                        {
                            "label": "消除",
                            "text": "不再把文件内容先复制给应用再交回"
                        },
                        {
                            "label": "保留",
                            "text": "设备传输及部分内核处理仍会发生"
                        }
                    ],
                    "takeaway": "零拷贝通常指避免 CPU 的冗余复制。"
                },
                {
                    "anchor": "硬件协作",
                    "title": "更少复制依赖内核与设备能力",
                    "lead": "散聚 DMA 可让网卡引用合适的内存片段。",
                    "points": [
                        {
                            "label": "约束",
                            "text": "协议栈、设备与加密路径影响具体收益"
                        },
                        {
                            "label": "适用",
                            "text": "文件直传很合适，任意改写内容则另论"
                        }
                    ],
                    "takeaway": "不能把接口名称当成零物理搬运保证。"
                }
            ]
        },
        {
            "key": "sendfile",
            "title": "少复制如何省 CPU",
            "question": "固定吞吐下比较同一批文件传输",
            "steps": [
                {
                    "anchor": "读再写",
                    "title": "应用先读后写增加搬运与切换",
                    "lead": "示意 4 块文件数据走完整用户中转。",
                    "points": [
                        {
                            "label": "负担",
                            "text": "CPU 执行两次跨内核边界的数据复制"
                        },
                        {
                            "label": "观测",
                            "text": "同时观察吞吐、CPU 与内存带宽"
                        }
                    ],
                    "takeaway": "对照实验要保持文件大小与冷热状态一致。"
                },
                {
                    "anchor": "直接发送",
                    "title": "文件直传去掉应用中转缓冲",
                    "lead": "sendfile 让受支持的内核路径衔接两端。",
                    "points": [
                        {
                            "label": "变化",
                            "text": "应用只提交文件、偏移与字节数"
                        },
                        {
                            "label": "契约",
                            "text": "仍要处理短传、非阻塞和错误返回"
                        }
                    ],
                    "takeaway": "调用成功也要核对实际发送的字节数。"
                },
                {
                    "anchor": "背压存在",
                    "title": "少复制无法消除慢接收端",
                    "lead": "网卡或对端跟不上，发送队列仍会涨。",
                    "points": [
                        {
                            "label": "瓶颈",
                            "text": "减少复制后，带宽或接收速率可能接棒"
                        },
                        {
                            "label": "治理",
                            "text": "限制在途数据，处理可写事件再继续"
                        }
                    ],
                    "takeaway": "优化 CPU 路径不能替代流量控制。"
                }
            ]
        },
        {
            "key": "epoll",
            "title": "只看已就绪连接",
            "question": "事件队列如何避免反复扫描",
            "steps": [
                {
                    "anchor": "逐个检查",
                    "title": "select 每轮检查一组描述符",
                    "lead": "连接大多空闲时，重复扫描浪费工作。",
                    "points": [
                        {
                            "label": "成本",
                            "text": "集合传递与就绪结果遍历随规模增长"
                        },
                        {
                            "label": "限制",
                            "text": "描述符数量还受接口与实现约束"
                        }
                    ],
                    "takeaway": "空闲连接数量与活跃事件数量要分开看。"
                },
                {
                    "anchor": "就绪入队",
                    "title": "epoll 维护关注集与就绪队列",
                    "lead": "事件通知把可能有进展的描述符送来。",
                    "points": [
                        {
                            "label": "内核",
                            "text": "关注集常用树结构管理注册项"
                        },
                        {
                            "label": "应用",
                            "text": "epoll_wait 获取就绪事件批次"
                        }
                    ],
                    "takeaway": "epoll 并非注册、唤醒与处理都零成本。"
                },
                {
                    "anchor": "读到尽头",
                    "title": "边沿触发要求正确排空状态",
                    "lead": "非阻塞读取通常要持续到 EAGAIN。",
                    "points": [
                        {
                            "label": "风险",
                            "text": "只读一点就停，可能等不到新边沿"
                        },
                        {
                            "label": "选择",
                            "text": "水平触发更直观，也要处理部分读写"
                        }
                    ],
                    "takeaway": "十万连接仍需预算内存、CPU 与业务耗时。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="I/O 与零拷贝：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch12-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function PageCache({ step, paused }: View) {
    return <>
    <Dashboard phase={['冷读：文件页先从存储进入内核缓存', '热读：跳过设备读取，但仍复制给用户', '缓冲写返回后，脏页还需要持久化'][step]} items={[{ label: '页缓存', value: step ? '已命中' : '冷未中', tone: step ? 'sage' : 'yellow' }, { label: '设备读', value: step ? '本次 0 次' : '本次 1 次' }, { label: '用户复制', value: '仍存在' }, { label: '持久状态', value: step === 2 ? '脏页待回写' : '只读', tone: step === 2 ? 'yellow' : 'neutral' }]}/>
 <Actors sx={100} sy={255} count={1} label="应用缓冲区"/>
 <Block sx={360} sy={236} title="页缓存" glyph="cache" spec={step === 2 ? 'Dirty = 1' : '内核文件页'} loadPct={65} tone={step === 2 ? 'yellow' : 'sage'}/>
 <Block sx={655} sy={236} title="存储设备" glyph="db" spec="持久介质" loadPct={step === 1 ? 0 : 60}/>
 <Flow path={step === 2 ? [[157, 283], [300, 283]] : [[300, 283], [157, 283]]} active paused={paused} label={step === 2 ? "write 修改缓存" : "read 复制给应用"}/>
 {step !== 1 && <Flow path={step === 2 ? [[428, 283], [597, 283]] : [[597, 283], [428, 283]]} active paused={paused} label={step === 2 ? '稍后回写' : '冷页读取'}/>}
 {step === 2 && <>
        <Tiny x={399} y={360} label="write 返回 ≠ 已落盘" w={202} hue="#f6e5b6"/>
        <Note x={400} y={422}>持久性要求：正确使用 fsync，并理解设备与文件系统契约</Note>
        </>}
 </>;
}
function Copies({ step }: View) {
    const labels = step === 0 ? ['存储 DMA → 页缓存', 'CPU 复制 → 用户缓冲', 'CPU 复制 → 套接字', '网卡 DMA → 链路'] : ['存储 DMA → 页缓存', '应用仅提交 → fd 与偏移', step === 1 ? '内核衔接 → 套接字输出' : '散聚引用 → 文件页片段', '网卡 DMA → 链路'];
    return <>
    <Heading title={['传统文件发送：数据绕进应用再回来', 'sendfile：删除用户空间中转', '设备协作：更少 CPU 复制，不等于没有搬运'][step]} sub="典型教学路径；具体内核、协议栈、加密与设备能力会改变实现"/>
 {labels.map((label, i) => <g key={label}>
        <DiagramZone x={65 + i * 181} y={135} w={160} h={202} title={`${i + 1} · ${i === 0 ? '读入' : i === 3 ? '发出' : '中转'}`} hue={step && i === 1 ? 'muted' : i === 0 ? 'blue' : i === 3 ? 'sage' : 'yellow'}>
 <text x={145 + i * 181} y={184} textAnchor="middle" fontSize={13}>{label.split(' → ')[0]}</text>
 <Slots x={83 + i * 181} y={223} values={['A', 'B', 'C']} cell={42} active={step && i === 1 ? [] : [0, 1, 2]}/>
 <text x={145 + i * 181} y={310} textAnchor="middle" fontSize={12}>{step && i === 1 ? '不再经用户缓冲' : label.split(' → ')[1]}</text>
        </DiagramZone>
 {i < 3 && <Arrow points={[[229 + i * 181, 385], [242 + i * 181, 385]]}/>}</g>)}
 {step > 0 && <VerdictBadge x={240} y={392} ok text={step === 1 ? '减少内核与用户之间来回复制' : 'DMA 仍在搬运真实字节'}/>}
 <Caption>{step === 0 ? '一次 read 加一次 write 还带来系统调用开销' : '需要改写、压缩或加密内容时，要检查实际路径能否直传'}</Caption>
    </>;
}
function Sendfile({ step, paused }: View) {
    return <>
    <Dashboard phase={['4 块文件先进入应用中转缓冲', '保持文件直传：控制信息过应用，内容留在内核路径', '接收端变慢：减少复制后仍然要处理背压'][step]} items={[{ label: '示例数据', value: '4 块文件页' }, { label: '用户中转', value: step ? '0 份' : '1 份', tone: step ? 'sage' : 'yellow' }, { label: '发送队列', value: step === 2 ? '接近上限' : '有余量', tone: step === 2 ? 'peach' : 'sage' }, { label: 'CPU 复制', value: step ? '减少' : '额外两段' }]}/>
 <Block sx={150} sy={235} title="文件页缓存" glyph="cache" spec="同一批 4 页" loadPct={55}/>
 <Block sx={410} sy={217} title="用户缓冲" glyph="memory" spec={step ? '只提交 fd 与偏移' : '内容中转 1 份'} loadPct={step ? 0 : 75} tone={step ? 'ghost' : 'yellow'}/>
 <Block sx={650} sy={235} title="网卡 / 对端" glyph="server" spec={step === 2 ? '慢接收端' : '持续消费'} loadPct={step === 2 ? 98 : 45} tone={step === 2 ? 'peach' : 'sage'}/>
 <Flow path={step ? [[216, 290], [216, 364], [644, 364], [644, 305]] : [[216, 280], [350, 264]]} active failed={step === 2} paused={paused} label={step ? '内核直接衔接输出' : '先 read 到用户'}/>
 {!step && <Flow path={[[473, 267], [590, 280]]} active paused={paused} label="再 write 回内核"/>}
 <Note x={400} y={425}>{step === 2 ? '短传 / EAGAIN → 等待可写事件 → 从实际偏移继续' : '对比保持文件大小、缓存冷热与网络条件一致'}</Note>
    </>;
}
function Epoll({ step, paused }: View) {
    return <>
    <Dashboard phase={['空闲连接也在 select 集合中反复检查', '关注集保留注册，就绪事件单独入队', '边沿触发：非阻塞读到 EAGAIN 才能安全等待'][step]} items={[{ label: '注册连接', value: '8 个示例' }, { label: '有事件', value: '2 个' }, { label: '每轮对象', value: step ? '取就绪批次' : '检查整个集合', tone: step ? 'sage' : 'yellow' }, { label: '接口边界', value: step === 2 ? '处理部分读写' : '不等于业务完成' }]}/>
 <Actors sx={87} sy={285} count={5} label="连接集合"/>
 {[0, 1, 2, 3].map(i => <Volume key={i} sx={260 + i * 67} sy={229} dx={1.4} dy={1} dz={i === 1 || i === 3 ? 0.9 : 0.3} tone={i === 1 || i === 3 ? 'sage' : 'neutral'}/>)}
 <Note x={360} y={290}>关注集：常用树结构管理注册项</Note>
 <Block sx={640} sy={250} title={step ? '就绪队列' : '循环扫描'} glyph={step ? 'queue' : 'cpu'} spec={step ? '只交付可进展事件' : '每轮检查 8 个'} loadPct={step ? 35 : 90} tone={step ? 'sage' : 'yellow'}/>
 <Flow path={[[145, 318], [215, 318], [240, 268]]} active paused={paused}/>
 <Flow path={[[470, 270], [577, 295]]} active paused={paused} label={step ? '就绪通知' : '扫描集合'}/>
 {step === 2 && <>
        <Actors sx={360} sy={345} count={1} label="应用事件循环" tone="sage"/>
        <Flow path={[[650, 330], [650, 425], [450, 425]]} active paused={paused} label="epoll_wait 返回 fd"/>
        <Flow path={[[360, 390], [195, 390], [195, 268], [230, 268]]} active paused={paused} label="read(fd) 到 EAGAIN"/>
        <Tiny x={365} y={168} label="ET：新边沿才再通知" w={190}/>
        </>}
 <Note x={400} y={447}>不是所有操作 O(1)：注册、唤醒、业务处理各有成本</Note>
    </>;
}
const scenes = [PageCache, Copies, Sendfile, Epoll];
const micro = 1;
const overview: Lesson = { id: 'cs-ch12-index', title: '本章导读', scene: 'cs-ch12-index', isOverview: true, steps: [{ anchor: '开始拆解', title: 'I/O 与零拷贝的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch12-${section.key}`, title: `12.${i + 1} ${section.title}`, scene: `cs-ch12-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch12'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch12', part: '操作系统', title: '12 · I/O 与零拷贝', swatch: '#9ab98d', lessons, pages };
