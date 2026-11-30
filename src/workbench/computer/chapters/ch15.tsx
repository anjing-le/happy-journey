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
    "number": 15,
    "part": "计算机网络",
    "name": "窗口与拥塞控制",
    "sections": [
        {
            "key": "window",
            "title": "窗口中的字节",
            "question": "已确认、在途与可发送区间",
            "steps": [
                {
                    "anchor": "划分区间",
                    "title": "发送窗口约束还能发多少字节",
                    "lead": "已发未确认的部分占据在途空间。",
                    "points": [
                        {
                            "label": "边界",
                            "text": "发送端同时受接收窗口与拥塞窗口限制"
                        },
                        {
                            "label": "示意",
                            "text": "每格 100B，窗口覆盖 4 格"
                        }
                    ],
                    "takeaway": "实际许可还要结合已在途字节计算。"
                },
                {
                    "anchor": "确认滑动",
                    "title": "累计确认推动窗口左边界前移",
                    "lead": "腾出的空间允许发送下一段字节。",
                    "points": [
                        {
                            "label": "变化",
                            "text": "确认前两格后，可用空间向右展开"
                        },
                        {
                            "label": "保留",
                            "text": "未确认数据要留到可以重传为止"
                        }
                    ],
                    "takeaway": "发出去不等于可以马上丢弃发送缓冲。"
                },
                {
                    "anchor": "缺口停顿",
                    "title": "缺口可能阻止应用继续收到有序流",
                    "lead": "后续字节即使到达，也要等前面的洞补齐。",
                    "points": [
                        {
                            "label": "表现",
                            "text": "连接层队头阻塞会影响后续消息"
                        },
                        {
                            "label": "区别",
                            "text": "乱序缓存与应用可读进度并不相同"
                        }
                    ],
                    "takeaway": "协议可靠性与应用延迟需要共同设计。"
                }
            ]
        },
        {
            "key": "flowcontrol",
            "title": "别撑爆接收端",
            "question": "接收窗口随可用缓冲区变化",
            "steps": [
                {
                    "anchor": "接收够快",
                    "title": "接收应用及时消费就能持续腾出空间",
                    "lead": "接收窗口描述当前能接纳的字节预算。",
                    "points": [
                        {
                            "label": "端点",
                            "text": "它保护接收端，而非判断全网拥塞"
                        },
                        {
                            "label": "观测",
                            "text": "发送积压要连同接收消费速度判断"
                        }
                    ],
                    "takeaway": "链路很快，应用也可能成为最慢一环。"
                },
                {
                    "anchor": "窗口归零",
                    "title": "消费停顿会把接收窗口压到零",
                    "lead": "发送端应停止正常扩张发送。",
                    "points": [
                        {
                            "label": "保护",
                            "text": "避免继续写满接收缓冲区"
                        },
                        {
                            "label": "探测",
                            "text": "零窗口探测帮助发现窗口重新打开"
                        }
                    ],
                    "takeaway": "归零不等于连接已经断开。"
                },
                {
                    "anchor": "消费恢复",
                    "title": "读走数据后窗口可重新开放",
                    "lead": "背压沿连接传回发送方，系统恢复有界前进。",
                    "points": [
                        {
                            "label": "恢复",
                            "text": "接收应用排空积压并通告新窗口"
                        },
                        {
                            "label": "边界",
                            "text": "加大缓冲只能吸收短时波动"
                        }
                    ],
                    "takeaway": "持续过载需要限速或提升消费能力。"
                }
            ]
        },
        {
            "key": "congestion",
            "title": "别堵死共享链路",
            "question": "用反馈估计网络可承受的在途量",
            "steps": [
                {
                    "anchor": "小步探路",
                    "title": "拥塞窗口限制未确认的在途数据",
                    "lead": "发送端先探测可用容量，而非一次灌满。",
                    "points": [
                        {
                            "label": "区分",
                            "text": "拥塞窗口由发送端维护，不由接收端通告"
                        },
                        {
                            "label": "示例",
                            "text": "采用经典 Reno 风格演示，不代表所有实现"
                        }
                    ],
                    "takeaway": "具体控制器决定增长与回退方式。"
                },
                {
                    "anchor": "慢启动",
                    "title": "慢启动在理想确认下快速增长",
                    "lead": "每轮确认到来，窗口近似按轮翻倍增长。",
                    "points": [
                        {
                            "label": "示意",
                            "text": "无丢失时从 2 段到 4 段再到 8 段"
                        },
                        {
                            "label": "风险",
                            "text": "增长太快会把瓶颈队列填满"
                        }
                    ],
                    "takeaway": "慢启动的慢是相对直接满速而言。"
                },
                {
                    "anchor": "拥塞回退",
                    "title": "检测拥塞后必须减少发送压力",
                    "lead": "丢失或 ECN 信号提示不能继续只加速。",
                    "points": [
                        {
                            "label": "响应",
                            "text": "经典算法降低窗口，再更谨慎探索"
                        },
                        {
                            "label": "代价",
                            "text": "吞吐下降，但给共享链路恢复空间"
                        }
                    ],
                    "takeaway": "超时通常比快速恢复采取更保守动作。"
                }
            ]
        },
        {
            "key": "recovery",
            "title": "带宽与时延的账",
            "question": "窗口太小与队列太长都跑不好",
            "steps": [
                {
                    "anchor": "填满管道",
                    "title": "高带宽高时延链路需要足够在途数据",
                    "lead": "带宽时延积给出管道容量的量级直觉。",
                    "points": [
                        {
                            "label": "示意",
                            "text": "10 Mb/s × 80 ms 约为 100 kB"
                        },
                        {
                            "label": "边界",
                            "text": "RTT、有效带宽与协议开销会影响实测"
                        }
                    ],
                    "takeaway": "先用单位核算，再决定窗口配置。"
                },
                {
                    "anchor": "队列膨胀",
                    "title": "无限缓冲会把排队时间藏进 RTT",
                    "lead": "不丢包不代表交互体验健康。",
                    "points": [
                        {
                            "label": "现场",
                            "text": "持续超载让队列堆积，响应越来越慢"
                        },
                        {
                            "label": "症状",
                            "text": "吞吐接近上限，但尾延迟显著上升"
                        }
                    ],
                    "takeaway": "bufferbloat 要看延迟，不只看丢包。"
                },
                {
                    "anchor": "有界治理",
                    "title": "限速与队列管理需要端到端配合",
                    "lead": "在入口、主机与网络设备共同约束积压。",
                    "points": [
                        {
                            "label": "机制",
                            "text": "合理整形、主动队列管理与拥塞反馈"
                        },
                        {
                            "label": "核验",
                            "text": "比较吞吐、RTT 与尾延迟的共同变化"
                        }
                    ],
                    "takeaway": "不能只追求一个满速数字。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="窗口与拥塞控制：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch15-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Window({ step }: View) {
    return <>
    <Heading title={['窗口：哪些字节还能继续发？', 'ACK 到来，左边界移动并释放发送空间', '缺口未补齐，后续字节还不能交给应用'][step]} sub="每格 100B；允许在途量受 min(rwnd, cwnd) 约束"/>
 <DiagramZone x={48} y={122} w={704} h={138} title="发送缓存 · 槽位里是真实字节区间" hue="blue">
 <Slots x={73} y={165} values={['0–99', '100–199', '200–299', '300–399', '400–499', '500–599', '600–699', '700–799']} cell={82} colors={step === 1 ? ['#deded7', '#deded7', '#deded7', '#deded7', '#b8d4e9', '#b8d4e9', '#f5df9d', '#f5df9d'] : ['#deded7', '#deded7', '#b8d4e9', '#b8d4e9', '#f5df9d', '#f5df9d', '#f3f0e7', '#f3f0e7']}/>
    </DiagramZone>
 <Tiny x={165} y={301} label="已确认：可回收" w={158} hue="#deded7"/>
    <Tiny x={399} y={301} label="已发未确认：留副本" w={182} hue="#b8d4e9"/>
    <Tiny x={635} y={301} label="窗口内：可继续发" w={172} hue="#f5df9d"/>
 <Slots x={155} y={370} values={['已连续', '缺失', '先到待补', '先到待补']} cell={122} active={step === 2 ? [0] : [0, 1, 2, 3]} label="接收端有序交付进度"/>
 <Caption>{['窗口外的字节要等预算释放，不能无界灌入网络', '确认并不等于业务处理成功；只是接收到了字节', '乱序缓存与应用可读数据，是两个不同的进度'][step]}</Caption>
    </>;
}
function FlowControl({ step, paused }: View) {
    return <>
    <Dashboard phase={['应用持续读取，接收窗口有空间', '应用停止消费，缓冲填满并通告零窗口', '消费恢复，窗口更新允许发送继续'][step]} items={[{ label: '接收容量示例', value: '8 段' }, { label: '已占缓冲', value: step === 1 ? '8 段' : '3 段', tone: step === 1 ? 'peach' : 'sage' }, { label: '通告 rwnd', value: step === 1 ? '0 段' : '5 段', tone: step === 1 ? 'peach' : 'sage' }, { label: '消费状态', value: step === 1 ? '暂停' : '持续读取' }]}/>
 <Block sx={135} sy={246} title="发送端" glyph="server" spec={step === 1 ? '停止正常发送' : '遵守接收预算'} loadPct={step === 1 ? 10 : 55}/>
 <Block sx={430} sy={246} title="接收缓冲" glyph="memory" spec="8 段教学容量" loadPct={step === 1 ? 100 : 38} tone={step === 1 ? 'peach' : 'sage'}/>
 <Actors sx={680} sy={290} count={1} label="接收应用" tone={step === 1 ? 'peach' : 'sage'}/>
 <Flow path={[[200, 291], [370, 291]]} active failed={step === 1} paused={paused} label={step === 1 ? '零窗口：暂停' : '发送数据'}/>
 <Flow path={[[500, 291], [632, 315]]} active={step !== 1} paused={paused} label={step === 1 ? '消费停止' : '读走字节'}/>
 <Flow path={[[440, 329], [440, 418], [160, 418], [160, 329]]} active paused={paused} label={step === 1 ? 'rwnd = 0；保留窗口探测' : '窗口更新：rwnd = 5'}/>
 </>;
}
function Congestion({ step, paused }: View) {
    const windows = [2, 8, 4];
    return <>
    <Dashboard phase={['经典 Reno 风格：先探测可承受的在途量', '确认驱动增长，瓶颈队列开始填满', '拥塞信号到达，减小窗口再谨慎探索'][step]} items={[{ label: 'cwnd 示例', value: `${windows[step]} 段`, tone: step === 1 ? 'yellow' : 'sage' }, { label: 'rwnd', value: '16 段' }, { label: '网络队列', value: ['2 段', '8 段', '回落'][step], tone: step === 1 ? 'peach' : 'sage' }, { label: '反馈', value: step === 2 ? '丢失 / ECN' : 'ACK 驱动' }]}/>
 <Block sx={120} sy={243} title="发送端" glyph="server" spec="发送预算由反馈更新" loadPct={step === 1 ? 95 : 50}/>
 <Block sx={430} sy={243} title="瓶颈链路" glyph="queue" spec="共享有限带宽" loadPct={step === 1 ? 99 : 60} tone={step === 1 ? 'peach' : 'sage'}/>
 <Block sx={680} sy={243} title="接收端" glyph="server" spec="接收空间仍充足" loadPct={45}/>
 {Array.from({ length: windows[step] }, (_, i) => <Volume key={i} sx={190 + i * 57} sy={389} dx={1.1} dy={0.7} dz={0.55} tone={step === 1 ? 'yellow' : 'sage'}/>)}
 <Flow path={[[185, 288], [370, 288]]} active failed={step === 2} paused={paused}/>
    <Flow path={[[497, 288], [620, 288]]} active paused={paused}/>
 <Flow path={[[680, 325], [680, 445], [150, 445], [150, 325]]} active paused={paused} label={step === 2 ? '拥塞反馈：减少发送压力' : 'ACK 返回；按反馈增长'}/>
 </>;
}
function BandwidthDelay({ step, paused }: View) {
    return <>
    <Dashboard phase={['10 Mb/s × 80 ms：约 100 kB 才能填满管道', '持续超载会让包停在缓冲区，RTT 随排队增长', '约束积压，同时观察吞吐和尾延迟'][step]} items={[{ label: '带宽示例', value: '10 Mb/s' }, { label: '基线 RTT', value: '80 ms' }, { label: '带宽时延积', value: '≈100 kB' }, { label: '排队延迟', value: step === 1 ? '持续增加' : '受控', tone: step === 1 ? 'peach' : 'sage' }]}/>
 <Actors sx={90} sy={279} count={3} label="输入流量"/>
 <Block sx={350} sy={243} title="排队缓冲" glyph="queue" spec={step === 2 ? '整形 / AQM' : '容量不是越大越好'} loadPct={step === 1 ? 99 : 45} tone={step === 1 ? 'peach' : 'sage'}/>
 <Block sx={650} sy={243} title="物理链路" glyph="server" spec="带宽上限不变" loadPct={90}/>
 <Flow path={[[147, 310], [290, 287]]} active paused={paused}/>
    <Flow path={[[417, 287], [590, 287]]} active paused={paused} label="有限出队速率"/>
 {Array.from({ length: step === 1 ? 8 : 3 }, (_, i) => <Volume key={i} sx={180 + i * 65} sy={388} dx={1.3} dy={0.9} dz={step === 1 ? 1 : 0.35} tone={step === 1 ? 'peach' : 'sage'}/>)}
 <Note x={400} y={445}>{step === 1 ? 'bufferbloat：不丢包也可能延迟很高' : '单位先换算：bit → byte；示意值不是网络基准测试'}</Note>
    </>;
}
const scenes = [Window, FlowControl, Congestion, BandwidthDelay];
const micro = 0;
const overview: Lesson = { id: 'cs-ch15-index', title: '本章导读', scene: 'cs-ch15-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '窗口与拥塞控制的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch15-${section.key}`, title: `15.${i + 1} ${section.title}`, scene: `cs-ch15-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch15'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch15', part: '计算机网络', title: '15 · 窗口与拥塞控制', swatch: '#83b6ce', lessons, pages };
