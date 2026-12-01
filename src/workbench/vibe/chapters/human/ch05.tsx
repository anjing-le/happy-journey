import { useState, useRef, useEffect } from 'react';
import { T, R, Line, Slots, Switch, Action, gold, sage, blue, rose } from '../../ink';
import { bind, step, type VibeChapter } from '../../bookTypes';
import type { Lesson } from '../../../types';
function State({ s }: {
    s: number;
}) { const [n, set] = useState(0); return <><T x={60} y={56} weight={750}>收藏一条旅程，先改变哪个值？</T><R x={77} y={112} w={231} h={223} fill={blue}><T x={100} y={149}>页面数据</T><Slots x={103} y={184} values={['count', n]} cell={86}/><T x={101} y={281}>setCount → {n + 1}</T></R><Line points={[[316, 215], [449, 215]]}/><T x={345} y={191}>重新渲染</T><R x={457} y={112} w={264} h={223} fill={s === 1 ? rose : sage}><T x={480} y={154}>界面呈现</T><T x={480} y={210} size={27}>已收藏 {n} 条</T><T x={480} y={278}>{s === 1 ? '直接改 DOM 会绕过状态来源' : '显示从同一份状态计算'}</T></R><Action x={80} y={406} label="收藏一条记录" onClick={() => set(n + 1)}/>{s === 2 && <R x={337} y={365} w={384} h={67} fill={gold}><T x={356} y={391}>派生值：按钮文案、数量、空状态</T><T x={356} y={416}>不再各自保存一份互相矛盾的副本</T></R>}<T x={80} y={465}>事件修改数据；组件把新数据重新表达成画面。</T></>; }
function Storage({ s }: {
    s: number;
}) { const [clear, set] = useState(false); return <><T x={60} y={56} weight={750}>同一份收藏，在三处有不同的寿命</T><R x={73} y={111} w={190} h={226} fill={clear ? rose : gold}><T x={94} y={152}>页面内存</T><T x={94} y={207}>draft = 新标题</T><T x={94} y={268}>{clear ? '刷新 → 丢弃' : '仅这次打开有效'}</T></R><R x={304} y={111} w={190} h={226} fill={s > 0 ? sage : '#fffdf7'}><T x={325} y={152}>浏览器存储</T><T x={325} y={207}>theme = paper</T><T x={325} y={268}>{s === 2 ? '清理或换设备会变' : '同浏览器刷新可读'}</T></R><R x={535} y={111} w={190} h={226} fill={s === 2 ? blue : '#fffdf7'}><T x={556} y={152}>服务端记录</T><T x={556} y={207}>id = 7 / v8</T><T x={556} y={268}>{s === 2 ? '其他设备按权限读' : '写入后独立保存'}</T></R><Switch x={80} y={417} on={clear} label="刷新页面：观察内存草稿的寿命" onChange={() => set(!clear)}/><T x={80} y={464}>{s === 2 ? '服务端状态需要持久化和访问控制；不能把用户数据当成可随意复用的缓存' : '主题偏好可以留本机；跨设备的收藏需要共同的持久化来源'}</T></>; }
function Optimistic({ s }: {
    s: number;
}) { const [optimistic, set] = useState(s !== 0), [fail, reject] = useState(s === 2), [pending, wait] = useState(false), [ui, U] = useState('旧标题'), [record, D] = useState('旧标题'); const timer = useRef<ReturnType<typeof setTimeout> | null>(null); useEffect(() => () => { if (timer.current)
    clearTimeout(timer.current); }, []); const save = () => { wait(true); if (optimistic)
    U('新标题'); timer.current = setTimeout(() => { wait(false); if (fail)
    U(record);
else {
    D('新标题');
    U('新标题');
} }, 650); }; return <><T x={60} y={56} weight={750}>把标题改成“新标题”</T><R x={88} y={120} w={252} h={215} fill={ui === record ? sage : gold}><T x={112} y={162}>用户正在看见</T><T x={112} y={219} size={24}>{ui}</T><T x={112} y={282}>{pending ? (optimistic ? '提前更新，仍在等确认' : '保持旧值并等待') : ui === record ? '画面与记录一致' : '待确认的画面'}</T></R><Line points={[[350, 218], [456, 218]]}/><T x={370} y={190}>{pending ? '请求在途' : fail ? '拒绝后恢复' : '提交处理'}</T><R x={468} y={120} w={250} h={215} fill={fail ? rose : blue}><T x={491} y={162}>持久记录</T><T x={491} y={219} size={24}>{record}</T><T x={491} y={282}>响应：{fail ? '拒绝修改' : '允许保存'}</T></R><Action x={80} y={389} label={pending ? '正在处理' : '提交修改'} onClick={save} disabled={pending}/><Switch x={340} y={390} on={optimistic} label="乐观更新" onChange={() => !pending && set(!optimistic)}/><Switch x={80} y={447} on={fail} label="服务返回拒绝" onChange={() => !pending && reject(!fail)}/><T x={371} y={442} size={12}>{s === 2 ? '回滚保留旧值，失败仍要让用户知道' : '等待期间再点按钮，观察它是否重复处理'}</T></>; }
const lessons: Lesson[] = [
    { id: 'vc-state', title: '让状态驱动画面', scene: 'vc-state', steps: [step('给变化找一个明确来源', '界面应从同一份状态计算出来。', '事件', '用户动作修改明确的数据', '呈现', '标题、数量与空状态随之更新', '同一个事实只保留一个可修改来源，其余从它计算。', '绕过状态试试'), step('直接改画面容易失去同步', '框架渲染会重新采用它持有的数据。', '风险', '一处文字变了，其他位置仍读旧值', '排查', '检查事件、状态更新与渲染链路', '先找状态来源，别用临时 DOM 修改掩盖错误。', '收拢派生状态'), step('少存一份，就少一次对账', '可计算的显示值不必重复维护。', '来源', '集合数据负责条目是否存在', '派生', '计数与空态直接根据集合计算', '把数量和空态从实际集合派生，避免手工双向同步。', '比较三种存放处')] },
    { id: 'vc-storage', title: '刷新以后还剩什么', scene: 'vc-storage', steps: [step('页面内存适合暂时的工作状态', '刷新会重新创建页面里的运行状态。', '适合', '输入草稿与临时展开位置', '风险', '未保存内容可能随页面关闭消失', '重要草稿要约定自动保存和恢复策略。', '留在当前浏览器'), step('浏览器存储适合本机偏好', '它能跨刷新保留，但仍属于这个客户端。', '适合', '主题、非敏感偏好与可恢复缓存', '边界', '用户可以清除，脚本可能读取', '服务密钥和敏感凭证不要当普通本地配置存放。', '换一台设备读取'), step('跨设备内容需要共同来源', '账号下的收藏需要服务端持久记录。', '一致性', '明确写入何时生效、读到哪个版本', '权限', '按用户和对象校验访问范围', '把持久业务记录与可清除的缓存分开设计。', '试一次乐观更新')] },
    { id: 'vc-optimistic', title: '先变画面还是先等回执', scene: 'vc-optimistic', steps: [step('阻塞等待让状态更容易解释', '提交期间保留旧结果，确认后再更新。', '适合', '风险较高或结果难以预测的操作', '体验', '及时表达等待，锁住重复提交', '高风险动作优先等明确结果，再宣布完成。', '提前更新画面'), step('乐观更新换来更快的手感', '先显示期望结果，就必须准备失败恢复。', '代价', '保留旧快照与本次操作的关联', '冲突', '防止旧响应覆盖更新的用户动作', '乐观更新必须同时设计回滚、并发冲突和错误反馈。', '让拒绝触发回滚'), step('回滚要把人带回可继续的位置', '恢复数据时仍要保留用户的意图。', '恢复', '将失败绑定到这次操作并给出下一步', '谨慎', '不可逆的副作用不要假装能一键撤回', '收藏可回滚，付款与发信要另设确认和查询方案。', '把地址拆开看')] }
];
export const chapter: VibeChapter = { chapter: { id: 'vc-human-05', title: '05 · 状态、存储与乐观更新', part: '状态交互与防呆', swatch: '#c8acbd', lessons }, pages: bind(lessons, [s => <State s={s}/>, s => <Storage s={s}/>, s => <Optimistic s={s}/>]) };
