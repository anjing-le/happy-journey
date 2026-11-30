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
    "number": 11,
    "part": "操作系统",
    "name": "虚拟内存与缺页",
    "sections": [
        {
            "key": "tlb",
            "title": "地址翻译的近路",
            "question": "TLB 命中究竟省掉了什么",
            "steps": [
                {
                    "anchor": "逐级查表",
                    "title": "虚拟地址不能直接送给主存",
                    "lead": "页号要经页表翻译，再拼上页内偏移。",
                    "points": [
                        {
                            "label": "机制",
                            "text": "多级页表逐级查找下一级表项"
                        },
                        {
                            "label": "成本",
                            "text": "一次数据访问可能引出额外访存"
                        }
                    ],
                    "takeaway": "页表在内存里，也会受缓存影响。"
                },
                {
                    "anchor": "快表命中",
                    "title": "TLB 缓存最近的地址翻译",
                    "lead": "命中后可直接得到物理页号与访问权限。",
                    "points": [
                        {
                            "label": "新增",
                            "text": "缓存的是翻译，不是业务数据"
                        },
                        {
                            "label": "边界",
                            "text": "权限仍要检查，地址空间要正确区分"
                        }
                    ],
                    "takeaway": "TLB 与 CPU 数据缓存解决不同问题。"
                },
                {
                    "anchor": "快表未中",
                    "title": "TLB 未命中不等于缺页",
                    "lead": "页仍在内存时，走完页表即可继续。",
                    "points": [
                        {
                            "label": "正常",
                            "text": "硬件或软件完成页表遍历后填充 TLB"
                        },
                        {
                            "label": "区分",
                            "text": "表项指向未驻留页，才需缺页处理"
                        }
                    ],
                    "takeaway": "先分清 TLB miss 与 page fault。"
                }
            ]
        },
        {
            "key": "address",
            "title": "地址如何拆分",
            "question": "页号、偏移与页表槽位",
            "steps": [
                {
                    "anchor": "拆位宽",
                    "title": "页内偏移决定一页中的位置",
                    "lead": "以 32 位地址和 4 KiB 页作为教学例子。",
                    "points": [
                        {
                            "label": "偏移",
                            "text": "低 12 位能选 4096 个字节位置"
                        },
                        {
                            "label": "页号",
                            "text": "其余 20 位识别虚拟页"
                        }
                    ],
                    "takeaway": "位宽示例不代表所有机器的页表格式。"
                },
                {
                    "anchor": "两级索引",
                    "title": "多级页表只为用到的区域建表",
                    "lead": "示例把 20 位页号拆成 10 位和 10 位。",
                    "points": [
                        {
                            "label": "一级",
                            "text": "索引页目录，找到二级页表"
                        },
                        {
                            "label": "二级",
                            "text": "索引页表项，取得物理页号和权限"
                        }
                    ],
                    "takeaway": "稀疏地址空间能省页表，查表层数会增加。"
                },
                {
                    "anchor": "权限同查",
                    "title": "翻译结果同时携带访问规则",
                    "lead": "同一物理页可以以不同权限映射。",
                    "points": [
                        {
                            "label": "只读",
                            "text": "写只读页触发保护异常"
                        },
                        {
                            "label": "执行",
                            "text": "不可执行权限限制把数据当代码跑"
                        }
                    ],
                    "takeaway": "地址有效不代表本次操作被允许。"
                }
            ]
        },
        {
            "key": "fault",
            "title": "缺页后怎样继续",
            "question": "从触发异常到重试那条指令",
            "steps": [
                {
                    "anchor": "首次触页",
                    "title": "有效映射也可能暂未分配物理页",
                    "lead": "按需分配把实际占用推迟到首次使用。",
                    "points": [
                        {
                            "label": "触发",
                            "text": "访问尚未驻留的虚拟页"
                        },
                        {
                            "label": "注意",
                            "text": "缺页也可能只需分配零页，不读磁盘"
                        }
                    ],
                    "takeaway": "缺页数量不能直接当成磁盘 I/O 次数。"
                },
                {
                    "anchor": "调入页面",
                    "title": "需要后备数据时才等待存储",
                    "lead": "内核找空闲页或回收页，再准备所需内容。",
                    "points": [
                        {
                            "label": "等待",
                            "text": "访问线程可被挂起，让 CPU 服务其他任务"
                        },
                        {
                            "label": "更新",
                            "text": "数据就绪后更新表项与翻译状态"
                        }
                    ],
                    "takeaway": "存储等待会把纳秒访问放大到更高量级。"
                },
                {
                    "anchor": "重试指令",
                    "title": "页就绪后重新执行被打断的访问",
                    "lead": "进程通常无需手动重发这次内存读写。",
                    "points": [
                        {
                            "label": "恢复",
                            "text": "回到原指令，翻译得到新驻留页"
                        },
                        {
                            "label": "例外",
                            "text": "无效映射或权限错误可能终止进程"
                        }
                    ],
                    "takeaway": "正常缺页是机制，频繁换入换出才是警讯。"
                }
            ]
        },
        {
            "key": "thrash",
            "title": "工作集挤爆内存",
            "question": "为何 CPU 空闲却人人喊慢",
            "steps": [
                {
                    "anchor": "工作集够",
                    "title": "活跃页面放得下才能稳定复用",
                    "lead": "少量冷缺页之后，热点访问大多留在内存。",
                    "points": [
                        {
                            "label": "示意",
                            "text": "可用 8 页，活跃工作集 6 页"
                        },
                        {
                            "label": "判断",
                            "text": "关注活跃集，而非仅看分配总量"
                        }
                    ],
                    "takeaway": "虚拟空间很大不代表物理内存足够。"
                },
                {
                    "anchor": "来回换页",
                    "title": "热点页互相驱逐就会发生抖动",
                    "lead": "刚换出的页马上又要用，进度被存储吞掉。",
                    "points": [
                        {
                            "label": "失衡",
                            "text": "示意：8 页容量争抢 12 页热点"
                        },
                        {
                            "label": "征兆",
                            "text": "主缺页与 I/O 等待升高，吞吐下降"
                        }
                    ],
                    "takeaway": "内存满并非必然抖动，要看回收是否有效。"
                },
                {
                    "anchor": "缩小并发",
                    "title": "减少同时活跃的工作集能止血",
                    "lead": "限流、分批和增容要围绕实际热点量选择。",
                    "points": [
                        {
                            "label": "修复",
                            "text": "把活跃集压回可用容量之内"
                        },
                        {
                            "label": "代价",
                            "text": "并发下降，但单任务可持续前进"
                        }
                    ],
                    "takeaway": "别用无限并发掩盖容量缺口。"
                }
            ]
        }
    ]
};
function Guide({ select }: {
    select?: SelectLesson;
}) {
    return <>
    <Heading title="虚拟内存与缺页：先解开四个运行困惑" sub="点击一个问题，沿同一现场逐步看清机制与边界"/>
 {content.sections.map((section, i) => <Card key={section.key} x={55 + (i % 2) * 353} y={124 + Math.floor(i / 2) * 145} w={337} h={113} title={section.title} sub={section.question} hue={i % 2 ? 'sage' : 'blue'} active onClick={() => select?.(`cs-ch11-${section.key}`)}/>)}
 <Caption>把资源归属、状态变化与可观察结果对应起来。</Caption>
    </>;
}
function Translation({ step, paused }: View) {
    const hit = step === 1;
    return <>
    <Dashboard phase={['TLB 未命中：逐层访问页表', 'TLB 命中：直接拿到物理页号和权限', 'TLB 未中但页面驻留：查表后填回快表'][step]} items={[{ label: '虚拟访问', value: 'VA · 0x1234' }, { label: 'TLB', value: hit ? '命中' : '未命中', tone: hit ? 'sage' : 'yellow' }, { label: '页表遍历', value: hit ? '0 次' : '1 轮' }, { label: '缺页', value: '0 次' }]}/>
 <Actors sx={90} sy={272} count={1} label="CPU 访存"/>
 <Block sx={300} sy={222} title="TLB" glyph="cache" spec="虚拟页 → 物理页" loadPct={hit ? 65 : 0} tone={hit ? 'sage' : 'yellow'}/>
 <Block sx={530} sy={347} title="多级页表" glyph="memory" spec="页仍驻留主存" loadPct={hit ? 0 : 60}/>
 <Block sx={665} sy={214} title="目标数据" glyph="db" spec="物理页 + 偏移" loadPct={35}/>
 <Flow path={[[146, 303], [243, 270]]} active paused={paused}/>
 <Flow path={hit ? [[367, 294], [606, 294]] : [[348, 300], [348, 395], [470, 395]]} active paused={paused} label={hit ? '命中直接翻译' : '遍历页表'}/>
 {!hit && <Flow path={[[600, 385], [700, 385], [700, 298]]} active paused={paused} label="得到有效映射"/>}
 {step === 2 && <Flow path={[[470, 395], [430, 395], [430, 163], [370, 163]]} active paused={paused} label="填入 TLB"/>}
 <Note x={400} y={444}>缺页与 TLB miss 不同：页表能指向已驻留的物理页</Note>
    </>;
}
function Address({ step }: View) {
    return <>
    <Heading title="32 位地址 / 4 KiB 页：一张可核算的位图" sub="教学采用两级 10 + 10 + 12 位切分，不代表全部硬件格式"/>
 <Slots x={64} y={124} values={['页目录索引 · 10 位', '页表索引 · 10 位', '页内偏移 · 12 位']} cell={224} active={[step]}/>
 <Note x={176} y={206}>31 … 22</Note>
    <Note x={400} y={206}>21 … 12</Note>
    <Note x={624} y={206}>11 … 0</Note>
 <DiagramZone x={55} y={254} w={330} h={154} title="页表项不仅有地址" hue="blue">
 <Slots x={77} y={302} values={['物理页号', '有效', '读/写', '可执行']} cell={74} active={[step === 2 ? 2 : 0]}/>
    </DiagramZone>
 <DiagramZone x={415} y={254} w={330} h={154} title="物理地址拼接" hue="sage">
 <Slots x={437} y={302} values={['物理页号', '原偏移 12 位']} cell={142} active={[1]}/>
    </DiagramZone>
 <Arrow points={[[437, 173], [437, 226], [215, 226], [215, 246]]} label="查映射与权限"/>
 {step === 2 && <VerdictBadge x={447} y={214} ok={false} text="只读页上的写入被拒绝"/>}
 <Caption>{['4 KiB = 2¹² B，低 12 位无需翻译', '只为用到的虚拟区域分配下级页表', '权限由硬件检查；访问有效地址也可能违规'][step]}</Caption>
    </>;
}
function Fault({ step, paused }: View) {
    return <>
    <Dashboard phase={['有效地址尚未驻留，访问触发缺页', '内核准备物理页，必要时从后备存储读入', '更新页表后重试那条指令'][step]} items={[{ label: '目标页', value: step === 2 ? '已驻留' : '未驻留', tone: step === 2 ? 'sage' : 'yellow' }, { label: '线程状态', value: ['触发异常', '等待 I/O', '重新执行'][step] }, { label: '后备读', value: step ? '按需 1 次' : '待判断' }, { label: '缺页类型', value: '示意：文件页' }]}/>
 <Actors sx={100} sy={250} count={1} label="访问线程"/>
 <Block sx={330} sy={217} title="页表" glyph="memory" spec={step === 2 ? 'Present = 1' : 'Present = 0'} loadPct={step === 2 ? 50 : 0} tone={step === 2 ? 'sage' : 'yellow'}/>
 <Block sx={635} sy={217} title="物理页" glyph="memory" spec={step === 2 ? '内容已就绪' : '等待准备内容'} loadPct={step === 2 ? 65 : step ? 30 : 0} tone={step === 2 ? 'sage' : 'neutral'}/>
 <Block sx={475} sy={376} title="后备文件" glyph="db" spec="缺页不一定读磁盘" loadPct={step === 1 ? 80 : 10}/>
 <Flow path={[[155, 282], [270, 263]]} active failed={step === 0} paused={paused}/>
 {step === 0 && <Tiny x={340} y={345} label="缺页异常：进入内核" w={182} hue="#f7dcc6"/>}
 {step === 1 && <Flow path={[[534, 401], [685, 401], [685, 300]]} active paused={paused} label="准备文件内容"/>}
 {step === 2 && <Flow path={[[392, 263], [578, 263]]} active paused={paused} label="同一条访问重试成功"/>}
 <Note x={260} y={426}>匿名首次分配可能只需零页；无效地址不能靠调页修好</Note>
    </>;
}
function Thrashing({ step, paused }: View) {
    const bad = step === 1;
    return <>
    <Dashboard phase={['热点 6 页能放进 8 页容量', '12 页热点争 8 页，刚换出又要换入', '分批执行，把同时活跃集缩回 6 页'][step]} items={[{ label: '物理容量', value: '8 页' }, { label: '活跃工作集', value: bad ? '12 页' : '6 页', tone: bad ? 'peach' : 'sage' }, { label: '换页压力', value: bad ? '反复换入出' : '冷启动后稳定', tone: bad ? 'peach' : 'sage' }, { label: '数值口径', value: '容量示意' }]}/>
 <Actors sx={87} sy={285} count={bad ? 5 : 2} label="活跃任务"/>
 {[0, 1, 2, 3].map(i => <Volume key={i} sx={285 + i * 92} sy={285} dx={2} dy={1.5} dz={bad ? 1.5 : 0.6} tone={bad ? 'peach' : 'sage'}/>)}
 <Note x={425} y={355}>主存：8 个页框（每块代表 2 页）</Note>
 <Block sx={600} sy={396} title="交换 / 文件" glyph="db" spec={bad ? '刚淘汰又要读回来' : '后备存储'} loadPct={bad ? 96 : 10} tone={bad ? 'peach' : 'neutral'} dz={0.8}/>
 <Flow path={[[145, 319], [215, 319], [255, 313]]} active paused={paused}/>
 {bad && <>
        <Flow path={[[650, 315], [710, 315], [710, 440], [665, 440]]} active failed paused={paused}/>
        <Tiny x={720} y={289} label="换出" w={64}/>
        <Flow path={[[667, 430], [735, 430], [735, 330], [620, 330]]} active paused={paused}/>
        <Tiny x={720} y={452} label="立即换回" w={90}/>
        </>}
 {step === 2 && <Tiny x={200} y={175} label="并发限额：按批入场" w={178} hue="#dde9d2"/>}
 </>;
}
const scenes = [Translation, Address, Fault, Thrashing];
const micro = 1;
const overview: Lesson = { id: 'cs-ch11-index', title: '本章导读', scene: 'cs-ch11-index', isOverview: true, steps: [{ anchor: '开始拆解', title: '虚拟内存与缺页的四个切入口', lead: '从现场问题追到内部状态，再核验代价。', points: [{ label: '机制', text: '观察资源、状态与数据的实际归属' }, { label: '排障', text: '区分正常等待、资源耗尽与协议保护' }, { label: '边界', text: '示意数值用于理解，不充当实测基准' }], takeaway: '先定位哪一层失去进展，再选择修复动作。' }] };
export const lessons: Lesson[] = [overview, ...content.sections.map((section, i) => ({ id: `cs-ch11-${section.key}`, title: `11.${i + 1} ${section.title}`, scene: `cs-ch11-${section.key}`, steps: section.steps.map(step => ({ ...step, animated: i !== micro })) }))];
export const pages: IllustrationPages = { [overview.scene]: [{ label: overview.steps[0].title, canvas: '2d', render: (_paused, select) => <Guide select={select}/> }], ...Object.fromEntries(content.sections.map((section, i) => [`${'cs-ch11'}-${section.key}`, section.steps.map((step, index) => ({ label: step.title, canvas: i === micro ? '2d' as const : 'iso' as const, render: (paused: boolean) => { const Scene = scenes[i]; return <Scene step={index} paused={paused}/>; } }))])) };
export const chapter: ComputerChapterModule = { id: 'cs-ch11', part: '操作系统', title: '11 · 虚拟内存与缺页', swatch: '#9ab98d', lessons, pages };
