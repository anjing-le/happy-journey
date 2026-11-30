import type { ReactNode } from 'react';
const ink = '#68546d', paper = '#fffcf5', green = '#d2e3c5', red = '#f4d3c4', gold = '#f5dfaa';
function T({ x, y, children }: {
    x: number;
    y: number;
    children: ReactNode;
}) { return <text x={x} y={y} textAnchor="middle" fontSize={10} fill={ink}>{children}</text>; }
function Slots({ labels, phase, count }: {
    labels: string[];
    phase: number;
    count?:number;
}) {
    return <>{labels.map((label, i) => <g key={label}>
    <rect x={380 + i * (128 / labels.length)} y={287} width={124 / labels.length} height={23} rx={3} fill={i < (count??phase+1) ? green : paper} stroke={ink} strokeWidth={1}/>
    <T x={380 + (i + .5) * (128 / labels.length)} y={302}>{label}</T>
  </g>)}</>;
}
function Lines({ rows, phase }: {
    rows: string[];
    phase: number;
}) {
    return <>{rows.map((text, i) => <g key={text}>
  <rect x={381} y={270 + i * 18} width={130} height={16} rx={2} fill={i <= phase ? green : paper} stroke={ink} strokeWidth={.8}/>
  <T x={446} y={282 + i * 18}>{text}</T>
        </g>)}</>;
}
function Code({ rows, phase }: {
    rows: string[];
    phase: number;
}) {
    return <>
  <path d="M383 268H511V328H383Z" fill={paper} stroke={ink} strokeWidth={1}/>
  {rows.map((r, i) => <g key={r}><rect x={385} y={272 + i * 17} width={124} height={15} fill={i === phase % 3 ? green : i === 1 ? red : 'none'}/><text x={390} y={282 + i * 17} fontSize={9.5} fontFamily="monospace" fill={ink}>{r}</text></g>)}
    </>;
}
/** Concrete, chapter-specific cutaways occupy the open centre of each continuous sandbox. */
export function ChapterAnatomy({ lessonId, phase, snapshots }: {
    lessonId: string;
    phase: number;
    snapshots: string[];
}) {
    const n = Number(lessonId.slice(2, 4));
    let diagram: ReactNode;
    let footer = '';
    const ratio=(node:number)=>{const m=snapshots[node]?.match(/^(\d+)\/(\d+)/);return m?{count:Number(m[1]),size:Number(m[2])}:undefined;};
    const specificCount=ratio(3)?.count??0;
    if (n === 16) {
        diagram = lessonId.includes('boundary') ? <><Slots labels={['账户','网络','状态']} phase={phase} count={specificCount}/><T x={445} y={276}>隔离范围逐面核实</T></> : <><Slots labels={['发出', '生效', '回执']} phase={phase} count={[0,2,3][phase]??3}/><T x={445} y={276}>退款 R01 · 199 元</T></>;
        footer = phase === 1 ? '已生效 ≠ 收到回执' : '三种时点独立记账';
    }
    else if (n === 17) {
        if (lessonId.includes('inference')) {
            diagram = <>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={382 + i % 8 * 16} y={276 + Math.floor(i / 8) * 22} width={14} height={18} rx={2} fill={i < (ratio(1)?.count??0) ? (phase === 1 ? red : green) : paper} stroke={ink} strokeWidth={.8}/>)}<T x={446} y={267}>KV 分页 · 16 个物理槽</T></>;
            footer = phase === 1 ? '已满：新序列等待' : '回收已结束序列的槽';
        }
        else if (lessonId.includes('rl')) {
            diagram = <Lines rows={['动作 → 环境后果', '验证器 → 奖励', '优势 → 策略更新']} phase={phase}/>;
            footer = '奖励不能穿透硬约束';
        }
        else {
            diagram = <><Slots labels={['前缀', '动作', '结果', '损失']} phase={phase}/><T x={445} y={276}>训练信号有明确可见边界</T></>;
            footer = '不泄漏未来，不模仿错误';
        }
    }
    else if (n === 18) {
        diagram = <Lines rows={['Trace R01 → 样本', '样本 + 标准 → 评价', '候选新跑 → 对照']} phase={phase}/>;
        footer = '同一任务身份贯穿飞轮';
    }
    else if (n === 19) {
        diagram = <Code rows={['R01 tool: 缺少原因', 'R01 say: 已经退款', 'R01 next: 补参查询']} phase={phase}/>;
        footer = '相邻矛盾是可定位证据';
    }
    else if (n === 20) {
        diagram = <Lines rows={['input ← 退款问题', 'output ← 最终答复', 'trace_id ← R01']} phase={phase}/>;
        footer = '每一列都读回真实值';
    }
    else if (n === 21) {
        diagram = <><Slots labels={['步骤1', '步骤2', '步骤3', '步骤4']} phase={phase}/><T x={445} y={276}>题 Q01 · 必须完成四步</T></>;
        footer = lessonId.includes('version') ? '开发题 ≠ 冻结验证题' : '编造能力：独立不通过';
    }
    else if (n === 22) {
        diagram = <Lines rows={['Q01 / A: 缺步骤3', 'Q01 / B: 新执行', '逐项复核 / 不只均分']} phase={phase}/>;
        footer = '新结果要关联新轨迹';
    }
    else if (n === 23) {
        diagram = <Lines rows={['适用：时间窗已对齐', '禁用：当前权限不足', '证据：本轮确实采用']} phase={phase}/>;
        footer = '方法有条件，采用可撤回';
    }
    else if (n === 24) {
        diagram = <><Slots labels={['租户', '权限', '版本', '问题']} phase={phase}/><T x={445} y={276}>缓存键不只是语义向量</T></>;
        footer = phase === 1 ? '身份不同：拒绝跨用户复用' : '驻留与失效一起检查';
    }
    else if (n === 25) {
        const id = lessonId.slice(5);
        const rows: Record<string, string[]> = { abaci: ['diff: 改动函数 f()', 'test: 抵达 f() 分支', 'evidence: 路径已覆盖'], kitta: ['补丁 → 领域规则', '风险点 → 具体位置', '意见 → 独立确认'], patch: ['补丁生成 → 构建', '构建失败 → 回修', 'PR 审查 → 合入'], aiops: ['计划注入 ≠ 实际命中', '答案 7 字段', '样本质量 5 维'], support: ['领域 Skill A / B', '共享只读查询工具', '错误答复 → 撤回'], soc: ['A ─攻击→ B', '报告: B → A ✕', '共享判定纠正 ✓'], db: ['T1: 持锁等待', 'T2: 竞争触发', '修前失败 / 修后通过'], cloud: ['产物 v1 → 门禁', '四视角各自复核', '审计 → 物料归因'], team: ['外环: 方案对不对', '内环: 实现对不对', '失败回到对应层'], wonder: ['等待补充 ≠ 等待批准', '批准继续 ≠ 真人接管', 'WorkItem ID 不变'], fde: ['决议 V2 → 单一基线', '引用1 / 引用2 / …', '逐处回读，拒绝旧值'], survey: ['试用 ≠ 生产化', '1906 份有效问卷', '样本范围不等于全行业'] };
        diagram = <Code rows={rows[id] ?? ['明确业务边界', '独立检查后果', '保留适用范围']} phase={phase}/>;
        footer = '业务约束决定独立验收';
    }
    else if (n === 26) {
        diagram = <><rect x={383} y={268} width={126} height={62} rx={6} fill={paper} stroke={ink}/><rect x={389} y={274} width={114} height={11} rx={3} fill={gold}/><rect x={389} y={290} width={49} height={28} rx={3} fill={green} stroke={ink}/><rect x={444} y={290} width={59} height={28} rx={3} fill={lessonId.includes('validation') && phase === 1 ? red : green} stroke={ink}/><T x={446} y={283}>root: dashboard</T><T x={414} y={307}>指标值</T><T x={474} y={307}>{lessonId.includes('validation') && phase === 1 ? '坏引用' : '受控动作'}</T></>;
        footer = '引用合法 + 数据真实 + 授权';
    }
    else if (n === 27) {
        if (lessonId.includes('incidents')) {
            diagram = <><T x={445} y={272}>Incident D01</T>{[0, 1, 2, 3].map(i => <g key={i}><line x1={445} y1={277} x2={392 + i * 35} y2={295} stroke={ink}/><circle cx={392 + i * 35} cy={304} r={9} fill={i < specificCount ? green : red} stroke={ink}/><T x={392 + i * 35} y={308}>{i + 1}</T></g>)}</>;
            footer = '子告警未全恢复，不关主事件';
        }
        else {
            diagram = <Code rows={['应用 → 主机 → 数据库', '租户 → 用户实际路径', '动作成功 ≠ 业务恢复']} phase={phase}/>;
            footer = '关联实体 ID，逐影响面验收';
        }
    }
    else if (n === 28) {
        if (lessonId.includes('minimax')) {
            diagram = <>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={383} y={270 + i * 11} width={i < 2 ? 125 : phase > 1 ? 65 : 125} height={8} fill={i < 2 ? gold : green} stroke={ink} strokeWidth={.7}/>)}<T x={446} y={263}>热元数据 / 冷多模态大字段</T></>;
            footer = '大字段与单主瓶颈分别治理';
        }
        else if (lessonId.includes('bilibili')) {
            diagram = <Lines rows={['互动文本 → 品牌实体', '实体 + 意图 + 属性', '去标识化群体分析']} phase={phase}/>;
            footer = '实体错会污染全部洞察';
        }
        else if (lessonId.includes('topsports')) {
            diagram = <Lines rows={['货品 SKU / 库存 / 销量', '门店客群 → 待确认行动', '能力环 ≠ 经营结果环']} phase={phase}/>;
            footer = '店长确认，真实经营再复核';
        }
        else {
            diagram = <Lines rows={['制度问答 → 读依据', '填报工时 → 写权限', '网关治理 ≠ 业务验收']} phase={phase}/>;
            footer = '同一入口，不同验收路径';
        }
    }
    else if (n === 29) {
        if (lessonId.includes('precision')) {
            diagram = <Lines rows={['电力约束 → 优化器', '字段语义 → 漂移核验', '模型组织 / 程序精算']} phase={phase}/>;
            footer = '设备保护与签署始终独立';
        }
        else if (lessonId.includes('acceptance')) {
            diagram = <Slots labels={['设备', '商品', '专业', '裁决']} phase={phase}/>;
            footer = '不同证据不能平均混合';
        }
        else if (lessonId.includes('controlled')) {
            diagram = <Code rows={['原件: READ ONLY', '金额: Decimal(2)', '失败: 零发布 / 冲销']} phase={phase}/>;
            footer = '文件恢复与账务纠错分开';
        }
        else if (lessonId.includes('jev')) {
            diagram = <><Slots labels={['是', '否', '未知']} phase={phase}/><T x={445} y={276}>预定义读出 ≠ 任意生成</T></>;
            footer = lessonId.includes('evals') ? '阈值 0.5 不是业务最优' : '结构合法仍需业务校准';
        }
        else if (lessonId.includes('personal')) {
            diagram = <Lines rows={['Ticket: 当前工作是什么', 'Mandate: 凭什么可执行', '期限 / 对象 / 撤销状态']} phase={phase}/>;
            footer = '聊天连续，任务和权限独立';
        }
        else {
            diagram = <Slots labels={['工单', '提案', '目标', '指令']} phase={phase} count={ratio(2)?.count??0}/>;
            footer = '四项匹配才实际执行';
        }
    }
    else {
        diagram = <Lines rows={['Run R01 → 子任务 C01', '租约 L01: 对象 / 期限', '终止 → 撤权 → 核实副作用']} phase={phase}/>;
        footer = '进程存活不等于任务可恢复';
    }
    return <g data-qa-anatomy={lessonId} data-state-snapshot={snapshots.join('|')}>{diagram}<T x={568} y={43}>{footer}</T></g>;
}
