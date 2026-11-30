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
    "number": 14,
    "part": "计算机网络",
    "name": "TCP 可靠与生命周期",
    "sections": [
        {
            "key": "handshake",
            "title": "握手确认什么",
            "question": "双方确认初始序列号与往返能力",
            "steps": [
                {
                    "anchor": "发起连接",
                    "title": "SYN 告诉对端我的初始序列号",
                    "lead": "客户端进入 SYN-SENT，等待明确回应。",
                    "points": [
                        {
                            "label": "序号",
                            "text": "SYN 本身消耗一个序列号"
                        },
                        {
                            "label": "状态",
                            "text": "服务端监听后进入 SYN-RECEIVED"
                        }
                    ],
                    "takeaway": "不是发出 SYN 就已经建立连接。"
                },
                {
                    "anchor": "双方确认",
                    "title": "SYN 加 ACK 回应并公布另一方向",
                    "lead": "服务端确认客户端序号，同时发出自己的。",
                    "points": [
                        {
                            "label": "确认",
                            "text": "ACK 指向下一个期望收到的序列号"
                        },
                        {
                            "label": "双向",
                            "text": "TCP 两个方向有独立的字节序列"
                        }
                    ],
                    "takeaway": "握手不验证业务权限，也不加密内容。"
                },
                {
                    "anchor": "最后确认",
                    "title": "第三次确认让服务端完成建连",
                    "lead": "客户端确认服务端 SYN，连接进入可用状态。",
                    "points": [
                        {
                            "label": "丢失",
                            "text": "最后 ACK 丢失可由后续报文或重传补救"
                        },
                        {
                            "label": "边界",
                            "text": "建立 TCP 不代表 TLS 或应用已就绪"
                        }
                    ],
                    "takeaway": "分层就绪需要分层观测。"
                }
            ]
        },
        {
            "key": "retrans",
            "title": "丢失后怎样补齐",
            "question": "序列号与确认号描述连续字节",
            "steps": [
                {
                    "anchor": "按序前进",
                    "title": "累计确认只承认连续收到的前缀",
                    "lead": "确认号表示下一个期望的字节序号。",
                    "points": [
                        {
                            "label": "示意",
                            "text": "每段 100B，从序号 1000 开始"
                        },
                        {
                            "label": "进度",
                            "text": "收到前两段后期望 1200"
                        }
                    ],
                    "takeaway": "TCP 确认字节，不确认业务处理成功。"
                },
                {
                    "anchor": "中间缺口",
                    "title": "后面的段先到也不能跨过缺口确认",
                    "lead": "接收端可暂存乱序段，重复报告缺失位置。",
                    "points": [
                        {
                            "label": "缺失",
                            "text": "1200 段丢失，1300 段先到"
                        },
                        {
                            "label": "提示",
                            "text": "SACK 可告诉发送端哪些区间已收到"
                        }
                    ],
                    "takeaway": "乱序不一定丢包，重传判断必须谨慎。"
                },
                {
                    "anchor": "补齐交付",
                    "title": "补发缺失字节后连续窗口向前滑动",
                    "lead": "快速重传或超时让发送端修复缺口。",
                    "points": [
                        {
                            "label": "恢复",
                            "text": "补到 1200 后累计确认可越过已缓存段"
                        },
                        {
                            "label": "成本",
                            "text": "重传消耗带宽，也可能触发拥塞响应"
                        }
                    ],
                    "takeaway": "可靠传输可能用更高时延换完整性。"
                }
            ]
        },
        {
            "key": "close",
            "title": "关闭与等待",
            "question": "两个方向分别关闭，不是立刻消失",
            "steps": [
                {
                    "anchor": "半关闭",
                    "title": "FIN 只表示本方向不再发送新数据",
                    "lead": "另一方向仍可把剩余数据发完。",
                    "points": [
                        {
                            "label": "确认",
                            "text": "FIN 同样占用一个序列号"
                        },
                        {
                            "label": "状态",
                            "text": "主动方可进入 FIN-WAIT，另一方 CLOSE-WAIT"
                        }
                    ],
                    "takeaway": "CLOSE-WAIT 堆积常要查应用是否关闭。"
                },
                {
                    "anchor": "双方结束",
                    "title": "对端 FIN 到达后仍要最后确认",
                    "lead": "两端完成各自方向的关闭，数据才能收尾。",
                    "points": [
                        {
                            "label": "合并",
                            "text": "ACK 与 FIN 可合并，不保证正好四个包"
                        },
                        {
                            "label": "责任",
                            "text": "应用必须正确释放文件描述符"
                        }
                    ],
                    "takeaway": "四次挥手是逻辑动作，不是固定抓包数量。"
                },
                {
                    "anchor": "等待旧包",
                    "title": "TIME_WAIT 防止旧连接污染新连接",
                    "lead": "主动关闭方通常保留一段等待状态。",
                    "points": [
                        {
                            "label": "可靠",
                            "text": "可重新确认丢失后的对端 FIN"
                        },
                        {
                            "label": "隔离",
                            "text": "让旧重复段在复用连接标识前失效"
                        }
                    ],
                    "takeaway": "不能为消除状态数量直接取消保护。"
                }
            ]
        },
        {
            "key": "capacity",
            "title": "连接也有预算",
            "question": "端口、队列与应用资源共同限流",
            "steps": [
                {
                    "anchor": "正常复用",
                    "title": "长连接复用可减少反复建连",
                    "lead": "应用协议允许时，一条连接承载多次请求。",
                    "points": [
                        {
                            "label": "节省",
                            "text": "减少握手、关闭与端口周转"
                        },
                        {
                            "label": "边界",
                            "text": "连接复用仍需要超时与健康检查"
                        }
                    ],
                    "takeaway": "空闲连接也占内存与描述符。"
                },
                {
                    "anchor": "短连洪峰",
                    "title": "短连接洪峰会堆积生命周期状态",
                    "lead": "连接数高不只意味着业务线程忙。",
                    "points": [
                        {
                            "label": "分类",
                            "text": "分别看 SYN、ESTABLISHED 与 TIME_WAIT"
                        },
                        {
                            "label": "预算",
                            "text": "还要观察临时端口、队列与文件句柄"
                        }
                    ],
                    "takeaway": "先定位耗尽的是哪一种资源。"
                },
                {
                    "anchor": "控制入口",
                    "title": "连接池与入口限速让消耗可预测",
                    "lead": "复用连接，并给等待、空闲与总量设置上限。",
                    "points": [
                        {
                            "label": "回收",
                            "text": "合理超时释放失效或长期空闲连接"
                        },
                        {
                            "label": "代价",
                            "text": "队满要背压，不能把重试放大成洪峰"
                        }
                    ],
                    "takeaway": "调内核参数前先理解流量与应用行为。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="TCP 可靠与生命周期：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch14-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Handshake({ step }: View) {
    const rows = [['SYN · seq = 100', '客户端 SYN-SENT / 服务端 SYN-RECEIVED'], ['SYN + ACK · seq = 500, ack = 101', '客户端确认对端可接收'], ['ACK · seq = 101, ack = 501', '双方完成初始序列号同步']];
    return <>
    <Heading title="TCP 建连：两个方向各有一套序列号" sub="顺序自上而下；SYN 占一个序列号"/>
 <Tiny x={168} y={119} label="客户端" w={116}/>
    <Tiny x={632} y={119} label="服务端" w={116} hue="#e4edd9"/>
 <line x1={168} x2={168} y1={145} y2={425} stroke="#6b7780" strokeWidth={2}/>
    <line x1={632} x2={632} y1={145} y2={425} stroke="#6b7780" strokeWidth={2}/>
 {rows.map(([label, hint], i) => <g key={label} opacity={i <= step ? 1 : 0.23}>
        <StepBadge x={106} y={186 + i * 88} num={i + 1}/>
        <Arrow points={i === 1 ? [[620, 186 + i * 88], [180, 186 + i * 88]] : [[180, 186 + i * 88], [620, 186 + i * 88]]} label={label}/>
        <Note x={400} y={220 + i * 88}>{hint}</Note>
        </g>)}
 <Caption>{['没有回包，发起方还不能认为连接已建立', '握手不是身份认证，TLS 与业务权限仍在后面', '最后确认丢失可以由后续报文与重传继续推进'][step]}</Caption>
    </>;
}
function Retransmit({ step, paused }: View) {
    return <>
    <Dashboard phase={['每段 100B，连续确认推进到 1200', '1200 丢失，1300 先到：累计 ACK 仍等 1200', '补齐缺口后，已缓存的后续字节一起变为连续'][step]} items={[{ label: '段大小示例', value: '100B' }, { label: '累计 ACK', value: step === 2 ? '1400' : '1200', tone: step === 2 ? 'sage' : 'yellow' }, { label: '缺失区间', value: step === 1 ? '1200–1299' : '无', tone: step === 1 ? 'peach' : 'neutral' }, { label: '乱序缓存', value: step === 1 ? '1300–1399' : '0' }]}/>
 <Block sx={140} sy={238} title="发送缓存" glyph="memory" spec="保留未确认字节" loadPct={step === 1 ? 75 : 40}/>
 <Block sx={660} sy={238} title="接收缓存" glyph="memory" spec={step === 1 ? '有缺口暂不交付' : '连续前缀交应用'} loadPct={step === 1 ? 75 : 45} tone={step === 1 ? 'yellow' : 'sage'}/>
 {[0, 1, 2, 3].map(i => <g key={i}>
        <Volume sx={270 + i * 63} sy={337} dx={1.3} dy={1} dz={0.6} tone={i === 2 && step === 1 ? 'ghost' : 'sage'}/>
        <Note x={280 + i * 63} y={393}>{1000 + i * 100}</Note>
        </g>)}
 <Flow path={[[205, 283], [596, 283]]} active failed={step === 1} paused={paused} label={step === 2 ? '重传 1200，修复缺口' : '发送有序字节流'}/>
 <Flow path={[[650, 321], [650, 435], [170, 435], [170, 321]]} active paused={paused} label={`ACK = ${step === 2 ? '1400' : '1200'}`}/>
 </>;
}
function Close({ step, paused }: View) {
    return <>
    <Dashboard phase={['甲发送 FIN：只关闭自己发送方向', '乙发完剩余数据，再关闭另一方向', '主动关闭方进入 TIME_WAIT，保留最后确认能力'][step]} items={[{ label: '甲状态', value: ['FIN-WAIT-2', 'TIME_WAIT', 'TIME_WAIT'][step] }, { label: '乙状态', value: ['CLOSE-WAIT', 'LAST-ACK', 'CLOSED'][step] }, { label: '业务数据', value: step === 0 ? '乙仍可发送' : '两向结束' }, { label: '等待意义', value: '旧包隔离 / 重发 ACK' }]}/>
 <Block sx={160} sy={245} title="甲 · 主动方" glyph="server" spec={step > 0 ? 'TIME_WAIT' : '已发 FIN，收到 ACK'} loadPct={step === 2 ? 15 : 40} tone={step === 2 ? 'yellow' : 'accent'}/>
 <Block sx={650} sy={245} title="乙 · 对端" glyph="server" spec={step === 0 ? '仍可发剩余数据' : '已发 FIN'} loadPct={step === 0 ? 60 : 10}/>
 <Flow path={[[225, 292], [588, 292]]} active paused={paused} label={step === 0 ? '甲 FIN' : step === 1 ? '最后 ACK 在途' : '保留重发 ACK 的能力'}/>
 <Flow path={[[640, 328], [640, 402], [168, 402], [168, 328]]} active paused={paused} label={step === 0 ? '乙的剩余数据 + 对甲的 ACK' : step === 1 ? '乙 FIN（ACK 可与 FIN 合并）' : '旧 FIN 可能仍在链路中'}/>
 <Note x={400} y={168}>关闭是双向动作，不保证抓包里正好四个报文</Note>
 {step === 2 && <Tiny x={400} y={349} label="等待旧重复段消退" w={184} hue="#f7e9c1"/>}</>;
}
function Capacity({ step, paused }: View) {
    return <>
    <Dashboard phase={['复用连接，降低握手与关闭周转', '短连接洪峰，端口与状态数量持续堆积', '连接池与限速同时约束建立速率和总量'][step]} items={[{ label: '连接模式', value: step === 1 ? '短连接' : '受控复用', tone: step === 1 ? 'peach' : 'sage' }, { label: '等待状态', value: step === 1 ? '持续累积' : '有界' }, { label: '资源观察', value: '端口 / fd / 队列' }, { label: '示例连接', value: step === 1 ? '8 个' : '2 个' }]}/>
 <Actors sx={85} sy={290} count={step === 1 ? 5 : 2} label="请求入口"/>
 <Block sx={330} sy={246} title="连接池" glyph="queue" spec={step === 2 ? '总量 / 等待 / 空闲上限' : '连接生命周期预算'} loadPct={step === 1 ? 98 : 55} tone={step === 1 ? 'peach' : 'sage'}/>
 <Block sx={650} sy={246} title="服务端" glyph="server" spec="有限 fd 与连接内存" loadPct={step === 1 ? 96 : 50} tone={step === 1 ? 'peach' : 'accent'}/>
 <Flow path={[[145, 322], [270, 290]]} active failed={step === 1} paused={paused}/>
    <Flow path={[[400, 290], [590, 290]]} active paused={paused}/>
 {Array.from({ length: step === 1 ? 8 : 2 }, (_, i) => <Volume key={i} sx={205 + i * 59} sy={389} dx={1.2} dy={0.8} dz={step === 1 ? 1 : 0.3} tone={step === 1 ? 'yellow' : 'sage'}/>)}
 <Note x={400} y={447}>{step === 1 ? '分别统计 SYN、ESTABLISHED、CLOSE-WAIT、TIME_WAIT' : '队满要背压；重试次数和等待时间也需要上限'}</Note>
    </>;
}
const scenes = [Handshake, Retransmit, Close, Capacity];
const micro = 0;
const overview: Lesson = { id: 'cs-ch14-index', title: '本章导读', scene: 'cs-ch14-index', isOverview: true, steps: [{ anchor: '开始拆解', title: 'TCP 可靠与生命周期的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch14-${section.key}`, title: `14.${i + 1} ${section.title}`, scene: `cs-ch14-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch14'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch14', part: '计算机网络', title: '14 · TCP 可靠与生命周期', swatch: '#83b6ce', lessons, pages };
