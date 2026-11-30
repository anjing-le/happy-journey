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
    "number": 16,
    "part": "计算机网络",
    "name": "从 URL 到系统扩展",
    "sections": [
        {
            "key": "dns",
            "title": "名字怎样找到地址",
            "question": "递归查询与分层权威共同完成解析",
            "steps": [
                {
                    "anchor": "缓存未中",
                    "title": "DNS 解析先看本地与递归缓存",
                    "lead": "未命中时才继续沿委派关系寻找权威。",
                    "points": [
                        {
                            "label": "链路",
                            "text": "根、顶级域、权威服务器各指向下一层"
                        },
                        {
                            "label": "区别",
                            "text": "递归解析器替客户端完成后续查询"
                        }
                    ],
                    "takeaway": "缓存层次与实际实现有关，不是固定包数。"
                },
                {
                    "anchor": "权威作答",
                    "title": "权威记录给出地址与有效期",
                    "lead": "A、AAAA 与 CNAME 共同描述映射关系。",
                    "points": [
                        {
                            "label": "记录",
                            "text": "CNAME 还需要解析其目标名字"
                        },
                        {
                            "label": "时效",
                            "text": "TTL 影响缓存保留时间和切换传播"
                        }
                    ],
                    "takeaway": "改 DNS 不是所有客户端瞬间同步。"
                },
                {
                    "anchor": "热缓存",
                    "title": "命中减少解析开销但保留时效边界",
                    "lead": "后续客户端可复用仍有效的记录。",
                    "points": [
                        {
                            "label": "收益",
                            "text": "无需每次重复跨层查询"
                        },
                        {
                            "label": "约束",
                            "text": "缓存错误与过期策略也影响可用性"
                        }
                    ],
                    "takeaway": "解析成功只证明找到了候选地址。"
                }
            ]
        },
        {
            "key": "tls",
            "title": "TLS 证明并加密",
            "question": "TCP 之后还要建立可信会话",
            "steps": [
                {
                    "anchor": "协商参数",
                    "title": "TLS 1.3 先交换算法与密钥材料",
                    "lead": "ClientHello 与 ServerHello 推进密钥协商。",
                    "points": [
                        {
                            "label": "协商",
                            "text": "密钥共享用于派生会话密钥"
                        },
                        {
                            "label": "边界",
                            "text": "不能用 HTTPS 名称替代证书验证"
                        }
                    ],
                    "takeaway": "这里展示 TLS 1.3 常见完整握手。"
                },
                {
                    "anchor": "验证身份",
                    "title": "客户端验证证书链与目标主机名",
                    "lead": "服务器用签名证明握手与证书身份关联。",
                    "points": [
                        {
                            "label": "信任",
                            "text": "检查有效期、链与所连接的主机名"
                        },
                        {
                            "label": "风险",
                            "text": "忽略校验会失去身份认证保证"
                        }
                    ],
                    "takeaway": "加密到错误对象仍不是安全连接。"
                },
                {
                    "anchor": "应用数据",
                    "title": "握手确认后再交付受保护内容",
                    "lead": "HTTP 消息在会话密钥保护下传输。",
                    "points": [
                        {
                            "label": "恢复",
                            "text": "会话恢复能减少开销，仍需遵守边界"
                        },
                        {
                            "label": "零往返",
                            "text": "0-RTT 存在重放风险，须限制业务用途"
                        }
                    ],
                    "takeaway": "转账等非幂等操作不能盲用早期数据。"
                }
            ]
        },
        {
            "key": "scale",
            "title": "单机为何到顶",
            "question": "垂直扩容与水平分流的实际代价",
            "steps": [
                {
                    "anchor": "单点过载",
                    "title": "流量超过单机容量就会积压",
                    "lead": "示意请求率从 100 增至 300，服务能力未变。",
                    "points": [
                        {
                            "label": "信号",
                            "text": "CPU、队列与尾延迟共同抬升"
                        },
                        {
                            "label": "风险",
                            "text": "无界排队会把过载转成超时风暴"
                        }
                    ],
                    "takeaway": "先找瓶颈，再选扩容对象。"
                },
                {
                    "anchor": "加大机器",
                    "title": "垂直扩容简单但受硬件上限约束",
                    "lead": "更多核心与内存不保证业务线性提速。",
                    "points": [
                        {
                            "label": "限制",
                            "text": "锁、串行段与数据库可能先成为瓶颈"
                        },
                        {
                            "label": "边界",
                            "text": "单机故障域仍集中在一个实例"
                        }
                    ],
                    "takeaway": "扩容收益必须经同负载测试验证。"
                },
                {
                    "anchor": "多机分流",
                    "title": "负载均衡把请求分到多个实例",
                    "lead": "无状态应用更容易迁移与横向复制。",
                    "points": [
                        {
                            "label": "新增",
                            "text": "健康检查、会话处理与连接排空"
                        },
                        {
                            "label": "代价",
                            "text": "分布式一致性与依赖容量要同步设计"
                        }
                    ],
                    "takeaway": "应用扩容不能把数据库压垮。"
                }
            ]
        },
        {
            "key": "storage",
            "title": "把压力分给合适层",
            "question": "缓存与副本不是无代价加速按钮",
            "steps": [
                {
                    "anchor": "数据库顶住",
                    "title": "应用扩容后数据库可能成为新瓶颈",
                    "lead": "重复热点读与写入竞争同一资源。",
                    "points": [
                        {
                            "label": "定位",
                            "text": "先拆开读写比例与热点分布"
                        },
                        {
                            "label": "观测",
                            "text": "连接数、慢查询与锁等待共同核验"
                        }
                    ],
                    "takeaway": "机器多不代表依赖系统容量也变多。"
                },
                {
                    "anchor": "缓存卸载",
                    "title": "缓存命中能减少重复读取",
                    "lead": "命中绕过数据库，未命中仍需受控回源。",
                    "points": [
                        {
                            "label": "代价",
                            "text": "要设计过期、更新与穿透保护"
                        },
                        {
                            "label": "风险",
                            "text": "热点同时失效可能引发回源洪峰"
                        }
                    ],
                    "takeaway": "缓存应减少压力，而非制造一致性事故。"
                },
                {
                    "anchor": "读写分工",
                    "title": "只读副本增加读能力但存在延迟",
                    "lead": "写走主库，容忍延迟的读可以分给副本。",
                    "points": [
                        {
                            "label": "一致性",
                            "text": "写后立刻读可能需要主库或同步策略"
                        },
                        {
                            "label": "限制",
                            "text": "写瓶颈不能靠增加只读副本直接解决"
                        }
                    ],
                    "takeaway": "读写分离先明确可接受的新鲜度。"
                }
            ]
        }
    ]
};
content.sections.push({ key: 'journey', title: 'URL 到页面呈现', question: '解析、请求与渲染怎样串起来', steps: [
        { anchor: '请求资源', title: '先解析目标，再建立受保护连接', lead: '输入 URL 后，解析与连接先决定请求能否出发。', points: [{ label: '定位', text: 'DNS 返回候选地址，连接选择还可能涉及复用' }, { label: '建立', text: '以 HTTPS over TCP 为例，先 TCP 再 TLS' }], takeaway: '已有缓存或连接时，部分步骤可被复用。' },
        { anchor: '构建页面', title: 'HTML 回来之后，页面仍在继续加载', lead: '一个页面通常依赖多个资源，首包不是完成点。', points: [{ label: '发现', text: '解析 HTML 发现 CSS、脚本与图片等依赖' }, { label: '并行', text: '协议、缓存与浏览器策略影响请求调度' }], takeaway: '看关键资源与依赖链，别只量主文档耗时。' },
        { anchor: '跨层回看', title: '从文档结构到真实像素', lead: '渲染需要构建结构、计算布局，再把像素交给屏幕。', points: [{ label: '结构', text: 'HTML 构建 DOM，样式参与生成渲染所需信息' }, { label: '呈现', text: '布局确定几何位置，再绘制并按需合成' }, { label: '回看', text: '网络等待、脚本计算与重排会在不同层卡住' }], takeaway: 'HTTP、网络栈与渲染阶段要分开计时。' },
    ] });
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="从 URL 到系统扩展：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={40 + (i % 3) * 246} y={130 + Math.floor(i / 3) * 150} w={228} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch16-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Dns({ step, paused }: View) {
    return <>
    <Dashboard phase={['本地未中，递归解析器沿委派关系找权威', '权威给出记录，递归结果按 TTL 缓存', '后续请求命中，省掉重复的层级查询'][step]} items={[{ label: '缓存状态', value: step === 2 ? '有效命中' : '冷路径', tone: step === 2 ? 'sage' : 'yellow' }, { label: '示例 TTL', value: '300 秒' }, { label: '记录类型', value: 'A / AAAA / CNAME' }, { label: '结果含义', value: '候选地址' }]}/>
 <Actors sx={75} sy={285} count={1} label="客户端"/>
 <Block sx={280} sy={247} title="递归解析器" glyph="cache" spec={step === 2 ? 'TTL 内复用' : '代查并缓存'} loadPct={step === 2 ? 40 : 70} tone={step === 2 ? 'sage' : 'accent'}/>
 <Block sx={535} sy={193} title="根 / 顶级域" glyph="server" spec="逐层委派线索" loadPct={step === 2 ? 0 : 45} tone={step === 2 ? 'ghost' : 'yellow'}/>
 <Block sx={650} sy={364} title="权威 DNS" glyph="db" spec="地址与有效期" loadPct={step === 1 ? 50 : 0} tone={step === 1 ? 'sage' : 'ghost'} dz={1}/>
 <Flow path={[[135, 317], [220, 293]]} active paused={paused}/>
 {step !== 2 && <>
        <Flow path={[[350, 275], [475, 240]]} active paused={paused} label="委派查询"/>
        <Flow path={[[535, 267], [535, 332], [335, 332]]} active paused={paused} label="返回委派线索"/>{step === 1 && <Flow path={[[320, 330], [410, 415], [590, 415]]} active paused={paused} label="递归解析器查权威"/>}<Flow path={[[595, 409], [390, 409], [325, 325]]} active paused={paused} label="记录 + TTL"/>
        </>}
 {step === 2 && <Flow path={[[270, 327], [270, 410], [107, 410], [107, 340]]} active paused={paused} label="有效缓存结果"/>}
 </>;
}
function Tls({ step }: View) {
    const labels = ['ClientHello：算法候选与密钥共享', 'ServerHello / 证书 / 服务端 Finished', '客户端 Finished：再发送加密 HTTP'];
    return <>
    <Heading title="TLS 1.3：协商、认证、再交付应用数据" sub="TCP 建连完成仍未证明对端身份；此处展示常见完整握手"/>
 <Tiny x={120} y={124} label="客户端" w={108}/>
    <Tiny x={680} y={124} label="服务端" w={108}/>
 <line x1={120} x2={120} y1={150} y2={421} stroke="#687784"/>
    <line x1={680} x2={680} y1={150} y2={421} stroke="#687784"/>
 {labels.map((label, i) => <g key={label} opacity={i <= step ? 1 : 0.25}>
        <StepBadge x={63} y={187 + i * 88} num={i + 1}/>
        <Arrow points={i === 1 ? [[666, 187 + i * 88], [134, 187 + i * 88]] : [[134, 187 + i * 88], [666, 187 + i * 88]]} label={label}/>
        <Note x={400} y={221 + i * 88}>{['派生会话密钥；不是把明文密码发给对端', '有效期、信任链和目标名字都必须通过检查', '0-RTT 可能重放：非幂等业务要另设保护'][i]}</Note>
        </g>)}
 <Caption>{step === 1 ? '关闭证书校验会破坏身份认证保证' : '示意合并了消息组；实际报文组织由协议实现决定'}</Caption>
    </>;
}
function Scale({ step, paused }: View) {
    return <>
    <Dashboard phase={['同一台机器扛不住新增请求，先排队再超时', '纵向加大机器，串行段和故障域仍在', '加均衡器并复制无状态实例，分流到多个执行槽'][step]} items={[{ label: '请求率示例', value: '300 / 秒' }, { label: '应用实例', value: step === 2 ? '2' : '1' }, { label: '单点负载', value: ['99%', '82%', '48%'][step], tone: step === 0 ? 'peach' : step === 1 ? 'yellow' : 'sage' }, { label: '指标性质', value: '机制演示' }]}/>
 <Actors sx={70} sy={286} count={5} label="并发请求"/>
 <Block sx={280} sy={247} title={step === 2 ? '负载均衡' : '单机入口'} glyph={step === 2 ? 'queue' : 'server'} spec={step === 2 ? '探活 / 分流 / 排空' : '先排队后处理'} loadPct={step === 0 ? 99 : 60} tone={step === 0 ? 'peach' : 'sage'}/>
 <Block sx={565} sy={212} title="应用 A" glyph="cpu" spec={step === 1 ? '更大 CPU / 内存' : '有限服务能力'} loadPct={[99, 82, 48][step]} tone={step === 0 ? 'peach' : 'sage'}/>
 <Block sx={565} sy={369} title="应用 B" glyph="cpu" spec={step === 2 ? '无状态副本' : '尚未启用'} loadPct={step === 2 ? 48 : 0} tone={step === 2 ? 'sage' : 'ghost'} dz={1}/>
 <Flow path={[[131, 318], [220, 290]]} active failed={step === 0} paused={paused}/>
    <Flow path={[[347, 290], [505, 257]]} active paused={paused} label={step === 2 ? '健康实例 A' : '单点执行'}/>
 {step === 2 && <Flow path={[[330, 325], [420, 405], [505, 405]]} active paused={paused} label="健康实例 B"/>}
 <Note x={400} y={446}>水平扩展新增了探活、会话、依赖容量与故障协调责任</Note>
    </>;
}
function Storage({ step, paused }: View) {
    return <>
    <Dashboard phase={['应用更多了，主数据库仍被重复热点读压满', '缓存吸收重复读取，未命中仍受控回源', '读副本分担可容忍延迟的读，写仍留在主库'][step]} items={[{ label: '热点读示例', value: '80 / 100 次' }, { label: '主库压力', value: ['高', '回落', '回落'][step], tone: step ? 'sage' : 'peach' }, { label: '新鲜度', value: step === 2 ? '受复制延迟影响' : '需设计更新' }, { label: '写入能力', value: '不凭空增加' }]}/>
 <Actors sx={80} sy={286} count={4} label="读写请求"/>
 <Block sx={275} sy={245} title="热点缓存" glyph="cache" spec={step ? 'TTL / 失效 / 防穿透' : '尚未启用'} loadPct={step ? 65 : 0} tone={step ? 'sage' : 'ghost'}/>
 <Block sx={595} sy={211} title="主库" glyph="db" spec="写入与强新鲜读" loadPct={step ? 45 : 98} tone={step ? 'sage' : 'peach'}/>
 <Block sx={595} sy={365} title="只读副本" glyph="db" spec={step === 2 ? '异步复制有延迟' : '尚未启用'} loadPct={step === 2 ? 50 : 0} tone={step === 2 ? 'accent' : 'ghost'} dz={1}/>
 <Flow path={step ? [[126, 317], [216, 289]] : [[126, 317], [180, 373], [450, 373], [534, 257]]} active failed={!step} paused={paused} label={step ? '热点读' : '直接压主库'}/>
 {step > 0 && <Flow path={[[343, 290], [535, 257]]} active paused={paused} label="未命中 / 写路径"/>}
 {step === 2 && <>
        <Flow path={[[625, 285], [700, 315], [660, 365]]} active paused={paused} label="异步复制"/>
        <Flow path={[[323, 326], [416, 415], [534, 405]]} active paused={paused} label="容忍延迟的读"/>
        </>}
 <Note x={400} y={448}>写后立刻读：按一致性要求选择主库或等待同步，不盲读副本</Note>
    </>;
}
function Journey({ step, paused }: View) {
    return <>
    <Dashboard phase={['名字定位与连接建立：还没有页面像素', '主文档到达后，解析器继续发现子资源', 'DOM 与样式就绪后计算布局，绘制并合成像素'][step]} items={[{ label: '教学路径', value: 'HTTPS / TCP' }, { label: '文档进度', value: ['等待响应', '解析 HTML', '构建与布局'][step] }, { label: '关键资源', value: step ? 'HTML / CSS / JS' : '待发现' }, { label: '页面呈现', value: step === 2 ? '可绘制' : '尚未完成', tone: step === 2 ? 'sage' : 'yellow' }]}/>
 <Actors sx={70} sy={280} count={1} label="输入 URL"/>
 <Block sx={300} sy={219} title="解析与连接" glyph="server" spec="DNS → TCP → TLS" loadPct={step ? 10 : 65} tone={step ? 'neutral' : 'sage'}/>
 <Block sx={615} sy={219} title="浏览器" glyph="cpu" spec={step === 2 ? '布局 → 绘制 → 合成' : '解析 / 资源调度'} loadPct={step === 2 ? 75 : 35}/>
 <Block sx={615} sy={376} title="资源服务" glyph="db" spec="HTML / CSS / JS" loadPct={step === 1 ? 70 : 15} tone="sage" dz={0.8}/>
 {Array.from({ length: 3 }, (_, i) => <g key={i}>
        <Volume sx={242 + i * 68} sy={376} dx={1.5} dy={1} dz={step === 2 ? 0.65 : 0.15} tone={step === 2 ? 'sage' : 'ghost'}/>
        <Note x={253 + i * 68} y={430}>{['DOM', '样式', '布局盒'][i]}</Note>
        </g>)}
 <Flow path={[[130, 312], [240, 264]]} active paused={paused}/>
    <Flow path={[[369, 264], [555, 264]]} active paused={paused} label="开始主文档请求"/>
 {step > 0 && <Flow path={[[670, 298], [735, 330], [735, 413], [680, 413]]} active paused={paused} label="取子资源"/>}
 {step === 2 && <Flow path={[[570, 300], [495, 348], [415, 388]]} active paused={paused} label="构建与布局"/>}
 <Note x={400} y={452}>缓存、连接复用与协议版本会改变实际往返；这里按责任拆开观察</Note>
    </>;
}
const scenes = [Dns, Tls, Scale, Storage, Journey];
const micro = 1;
const overview: Lesson = { id: 'cs-ch16-index', title: '本章导读', scene: 'cs-ch16-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '从 URL 到系统扩展的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch16-${section.key}`, title: `16.${i + 1} ${section.title}`, scene: `cs-ch16-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch16'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch16', part: '计算机网络', title: '16 · 从 URL 到系统扩展', swatch: '#83b6ce', lessons, pages };
