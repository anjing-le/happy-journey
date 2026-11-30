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
    "number": 13,
    "part": "计算机网络",
    "name": "分层与封装之旅",
    "sections": [
        {
            "key": "encap",
            "title": "一层包住一层",
            "question": "报文怎样变成链路上的帧",
            "steps": [
                {
                    "anchor": "应用报文",
                    "title": "应用约定语义，传输层承接字节",
                    "lead": "HTTP 内容先进入传输协议的发送缓冲区。",
                    "points": [
                        {
                            "label": "语义",
                            "text": "方法、路径与正文由应用解释"
                        },
                        {
                            "label": "分段",
                            "text": "TCP 字节流边界不等于 HTTP 消息边界"
                        }
                    ],
                    "takeaway": "一次 write 不保证对应一个 TCP 段。"
                },
                {
                    "anchor": "逐层封装",
                    "title": "每层只给自己的交付范围加头",
                    "lead": "TCP、IP 与链路头分别解决不同边界。",
                    "points": [
                        {
                            "label": "端到端",
                            "text": "端口区分应用，IP 地址参与跨网路由"
                        },
                        {
                            "label": "一跳",
                            "text": "以太网 MAC 服务当前链路的交付"
                        }
                    ],
                    "takeaway": "不能拿 MAC 地址代替跨互联网路由。"
                },
                {
                    "anchor": "接收解包",
                    "title": "接收端按层校验再交回上层",
                    "lead": "帧交 IP，IP 交传输协议，最终抵达套接字。",
                    "points": [
                        {
                            "label": "匹配",
                            "text": "端口与连接状态决定交给哪个应用"
                        },
                        {
                            "label": "边界",
                            "text": "加密内容仍需由 TLS 会话解密"
                        }
                    ],
                    "takeaway": "分层让局部改变不必重写全部协议。"
                }
            ]
        },
        {
            "key": "headers",
            "title": "头字段看得见",
            "question": "长度、端口与地址分别在哪层",
            "steps": [
                {
                    "anchor": "链路字段",
                    "title": "帧头关心下一跳的链路地址",
                    "lead": "示例以无 VLAN 的 Ethernet II 帧为例。",
                    "points": [
                        {
                            "label": "字段",
                            "text": "目的 MAC 6B、源 MAC 6B、类型 2B"
                        },
                        {
                            "label": "边界",
                            "text": "FCS 在帧尾，不属于应用正文"
                        }
                    ],
                    "takeaway": "链路头格式随链路类型变化。"
                },
                {
                    "anchor": "网络字段",
                    "title": "IP 头关心跨网络交付",
                    "lead": "IPv4 最小头长 20B，可携带选项。",
                    "points": [
                        {
                            "label": "定位",
                            "text": "源与目的 IPv4 地址各占 4B"
                        },
                        {
                            "label": "寿命",
                            "text": "TTL 限制转发跳数，协议号标明上层"
                        }
                    ],
                    "takeaway": "IPv6 使用不同头格式，不能套用位宽。"
                },
                {
                    "anchor": "传输字段",
                    "title": "TCP 头关心连接中的字节进度",
                    "lead": "最小头长 20B，选项会增加头部长度。",
                    "points": [
                        {
                            "label": "标识",
                            "text": "源端口与目的端口各 16 位"
                        },
                        {
                            "label": "可靠",
                            "text": "序列号、确认号与窗口协同工作"
                        }
                    ],
                    "takeaway": "头部开销应按实际协议与选项计算。"
                }
            ]
        },
        {
            "key": "route",
            "title": "路由器改什么",
            "question": "端到端地址与每跳封装分开看",
            "steps": [
                {
                    "anchor": "同网找邻",
                    "title": "同一链路先解析下一跳地址",
                    "lead": "IPv4 常用 ARP 获取目标或网关 MAC。",
                    "points": [
                        {
                            "label": "判断",
                            "text": "目的不在本地网段，就交给网关"
                        },
                        {
                            "label": "下一跳",
                            "text": "链路目的地址可能是网关而非终点"
                        }
                    ],
                    "takeaway": "本地发出的帧不一定直接面向最终主机。"
                },
                {
                    "anchor": "逐跳重包",
                    "title": "路由器转发时替换链路封装",
                    "lead": "它查路由、递减 TTL，再交给下一段链路。",
                    "points": [
                        {
                            "label": "保留",
                            "text": "通常保留端到端 IP，NAT 等机制除外"
                        },
                        {
                            "label": "替换",
                            "text": "每一跳使用该链路自己的源与目的 MAC"
                        }
                    ],
                    "takeaway": "路由不是把整条路径提前写进帧头。"
                },
                {
                    "anchor": "寿命耗尽",
                    "title": "TTL 能阻止错误路由无限绕圈",
                    "lead": "跳数耗尽时丢弃，通常返回 ICMP 差错。",
                    "points": [
                        {
                            "label": "用途",
                            "text": "traceroute 利用逐步增加的寿命探路"
                        },
                        {
                            "label": "限制",
                            "text": "中间设备可能过滤或限速 ICMP"
                        }
                    ],
                    "takeaway": "探测未回复不等于该跳一定故障。"
                }
            ]
        },
        {
            "key": "mtu",
            "title": "一帧装不下时",
            "question": "MTU 与分段为何影响传输",
            "steps": [
                {
                    "anchor": "超出上限",
                    "title": "路径上最小 MTU 约束可发送单元",
                    "lead": "常见以太网 IP MTU 为 1500B，仅作示例。",
                    "points": [
                        {
                            "label": "区别",
                            "text": "MTU 不含以太网头与帧尾"
                        },
                        {
                            "label": "边界",
                            "text": "隧道与额外头部会减少有效载荷"
                        }
                    ],
                    "takeaway": "别把 1500 当成所有网络的固定值。"
                },
                {
                    "anchor": "源端切小",
                    "title": "TCP 根据有效 MSS 分段字节流",
                    "lead": "减少对 IP 分片的依赖，便于重传与交付。",
                    "points": [
                        {
                            "label": "计算",
                            "text": "MSS 受 IP/TCP 头及路径能力影响"
                        },
                        {
                            "label": "分片",
                            "text": "IPv4 可分片，IPv6 路由器不负责分片"
                        }
                    ],
                    "takeaway": "MSS 与应用一次发送长度不是同一概念。"
                },
                {
                    "anchor": "发现路径",
                    "title": "路径 MTU 发现需要处理反馈",
                    "lead": "报文过大反馈被过滤，可能形成黑洞。",
                    "points": [
                        {
                            "label": "表现",
                            "text": "小请求正常，大传输反复卡住"
                        },
                        {
                            "label": "排查",
                            "text": "检查 ICMP、隧道开销与探测策略"
                        }
                    ],
                    "takeaway": "不能只用小包 ping 判断大流量路径健康。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="分层与封装之旅：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch13-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Encapsulation({ step, paused }: View) {
    return <>
    <Dashboard phase={['应用消息交给 TCP 字节流', '逐层增加头部：每层负责自己的交付边界', '接收端逐层解释，最终交回应用'][step]} items={[{ label: '层级', value: '应用 / TCP / IP / 链路' }, { label: '端到端标识', value: 'IP + 端口' }, { label: '当前一跳', value: 'MAC 地址' }, { label: '封装方向', value: step === 2 ? '向上解包' : '向下封装' }]}/>
 <Actors sx={98} sy={267} count={1} label={step === 2 ? '接收应用' : '发送应用'}/>
 {[0, 1, 2, 3].map(i => <g key={i}>
        <Volume sx={335} sy={350 - i * 47} dx={6.2 - i * 0.8} dy={2.3} dz={0.75} tone={(['accent', 'sage', 'yellow', 'lavender'] as const)[i]}/>
        <Note x={495} y={384 - i * 47}>{['链路：MAC + 类型 + FCS', 'IP：地址 + TTL', 'TCP：端口 + SEQ/ACK', 'HTTP：方法 / 路径 / 正文'][i]}</Note>
        </g>)}
 <Flow path={step === 2 ? [[280, 365], [204, 365], [204, 300], [150, 300]] : [[150, 300], [220, 300], [220, 200], [280, 200]]} active paused={paused} label={step === 2 ? '逐层上交' : '逐层加头'}/>
 <Note x={400} y={440}>消息边界 ≠ TCP 分段边界；一层只解释自己负责的字段</Note>
    </>;
}
function Headers({ step }: View) {
    const sets = [['目的 MAC 6B', '源 MAC 6B', '类型 2B'], ['版本 / 长度', 'TTL / 协议', '源 IP 4B', '目的 IP 4B'], ['源端口 16b', '目的端口 16b', 'SEQ 32b', 'ACK 32b', '窗口 16b']];
    return <>
    <Heading title={['Ethernet II：把帧交到当前链路下一跳', 'IPv4：跨网络寻址与限制转发寿命', 'TCP：连接标识与字节进度'][step]} sub="按真实字段切片；省略未展开字段，不按视觉宽度推断全部头长"/>
 <DiagramZone x={45} y={120} w={710} h={230} title={['常见无 VLAN 链路头 · 14B', 'IPv4 最小头 · 20B', 'TCP 最小头 · 20B'][step]} hue="blue">
 <Slots x={70} y={175} values={sets[step]} cell={step === 0 ? 218 : step === 1 ? 164 : 131} active={sets[step].map((_, i) => i)}/>
 <Slots x={70} y={274} values={['本层头部', '上层载荷 · 内容不在本层解释']} cell={328} colors={['#dce8f4', '#f6edda']}/>
    </DiagramZone>
 <VerdictBadge x={100} y={391} ok text={['FCS 位于帧尾；MAC 不是公网端到端地址', 'IPv6 格式不同；选项会改变 IPv4 头长', 'TCP 选项会增大头长；确认号对应下一字节'][step]}/>
 <Caption>封装增加真实字节开销，抓包分析要先确认所在层</Caption>
    </>;
}
function Routing({ step, paused }: View) {
    return <>
    <Dashboard phase={['目标不在本地网段，先交给网关 MAC', '路由器更新链路头，继续转发 IP 包', 'TTL 耗尽时丢弃，避免路由环无限转圈'][step]} items={[{ label: '目的 IP', value: '终点地址不变*' }, { label: '目的 MAC', value: step ? '下一链路邻居' : '本地网关' }, { label: 'TTL 示例', value: ['3', '2', '0'][step], tone: step === 2 ? 'peach' : 'neutral' }, { label: '例外边界', value: 'NAT 可改 IP' }]}/>
 <Actors sx={80} sy={290} count={1} label="客户端"/>
 <Block sx={300} sy={223} title="路由器 A" glyph="server" spec="查路由 / 减 TTL" loadPct={45}/>
 <Block sx={570} sy={223} title="路由器 B" glyph="server" spec="下一跳查邻居" loadPct={45} tone={step === 2 ? 'peach' : 'sage'}/>
 <Actors sx={690} sy={358} count={1} label="服务端" tone="sage"/>
 <Flow path={[[140, 322], [240, 268]]} active paused={paused} label="一跳帧"/>
 <Flow path={[[370, 268], [512, 268]]} active failed={step === 2} paused={paused} label={step === 2 ? 'TTL = 0 丢弃' : '新链路帧'}/>
 {step === 1 && <Flow path={[[625, 290], [710, 350]]} active paused={paused}/>}
 {step === 2 && <Flow path={[[570, 327], [570, 410], [170, 410]]} active paused={paused} label="ICMP 超时反馈（可能被过滤）"/>}
 <Note x={400} y={127}>每一跳更换链路封装；不是一路携带同一目的 MAC</Note>
    </>;
}
function Mtu({ step, paused }: View) {
    return <>
    <Dashboard phase={['大载荷碰上路径 MTU 上限', '源端以适当 MSS 切段，减少 IP 分片', '过大报文反馈被过滤，可能形成 MTU 黑洞'][step]} items={[{ label: '示例 IP MTU', value: '1500B' }, { label: '载荷切分', value: step === 1 ? '按有效 MSS' : '过大单元', tone: step === 1 ? 'sage' : 'yellow' }, { label: '额外隧道头', value: '会占用空间' }, { label: '反馈', value: step === 2 ? '被过滤' : '可达', tone: step === 2 ? 'peach' : 'sage' }]}/>
 <Block sx={125} sy={246} title="发送端" glyph="server" spec="TCP 段字节流" loadPct={60}/>
 <Block sx={430} sy={246} title="瓶颈链路" glyph="queue" spec="最小路径 MTU" loadPct={step === 1 ? 60 : 98} tone={step === 1 ? 'sage' : 'peach'}/>
 <Block sx={680} sy={246} title="接收端" glyph="server" spec="按序交付" loadPct={step === 1 ? 60 : 0}/>
 {[0, 1, 2].map(i => <Volume key={i} sx={245 + i * 45} sy={369} dx={step === 1 ? 0.9 : 1.6} dy={1} dz={step === 1 ? 0.4 : 1.1} tone={step === 1 ? 'sage' : 'yellow'}/>)}
 <Note x={300} y={422}>{step === 1 ? '小段各自符合路径限制' : '尺寸示意：隧道会继续挤占有效载荷'}</Note>
 <Flow path={[[190, 291], [365, 291]]} active failed={step !== 1} paused={paused}/>
 {step === 1 && <Flow path={[[495, 291], [620, 291]]} active paused={paused}/>}
 {step === 2 && <Tiny x={470} y={392} label="过大反馈无法返回" w={174} hue="#f8dbcf"/>}</>;
}
const scenes = [Encapsulation, Headers, Routing, Mtu];
const micro = 1;
const overview: Lesson = { id: 'cs-ch13-index', title: '本章导读', scene: 'cs-ch13-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '分层与封装之旅的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch13-${section.key}`, title: `13.${i + 1} ${section.title}`, scene: `cs-ch13-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch13'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch13', part: '计算机网络', title: '13 · 分层与封装之旅', swatch: '#83b6ce', lessons, pages };
