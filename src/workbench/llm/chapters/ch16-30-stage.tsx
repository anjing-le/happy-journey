import { ChapterAnatomy } from './ch16-30-anatomy';
import type { ReactNode } from 'react';
import type { Lesson } from '../../types';
import { IsoActorPlatform, IsoCubeBlock, IsoPrism, IsoFlow, MetricStrip, StageLegend, VerdictBadge, type BlockGlyphKind, type IllustrationPages, type Tone, } from '../shared';
/** Chapter-local scenery. Coordinates are screen-centred, then projected onto the same floor. */
export type Structure = 'bench' | 'ring' | 'fork' | 'lanes' | 'tiers' | 'regions' | 'ledger';
export type Station = {
    title: string;
    glyph: BlockGlyphKind;
    spec: string;
    sub?: string;
    tone?: Tone;
};
export type Sandbox = {
    snapshots?: string[][];
    kind: Structure;
    actor: string;
    stations: Station[];
    metrics: [
        string,
        string[]
    ][];
    states: string[];
    detail: string[];
    fault?: number;
    gate?: string;
    /** A mathematical trace, never a measured production performance claim. */
    evidence?: string;
};
export function createSandbox(kind:Structure,actor:string,nodes:string[],metrics:[string,string[]][],states:string[],detail:string[],gate?:string,fault?:number):Sandbox {
  return {kind,actor,stations:nodes.map(n=>{const [title,glyph,spec,sub]=n.split('|');return {title,glyph:glyph as BlockGlyphKind,spec,sub};}),metrics,states,detail,gate,fault};
}
function nodeSnapshot(config:Sandbox,phase:number,index:number){
  const rows=config.snapshots;
  if(!rows?.length) throw new Error('Sandbox needs explicit station snapshots: '+config.actor);
  const label=rows[Math.min(phase,rows.length-1)][index];
  const count=label.match(/^(\d+)\/(\d+)(.*)$/);
  return {label,percent:count && /KV|缓存槽|占用|在途槽|容量/.test(label) && Number(count[2])>0 ? Number(count[1])/Number(count[2])*100 : undefined};
}
const originY = 285;
const unit = 28;
const project = (sx: number, sy: number): [
    number,
    number
] => {
    const a = (sx - 400) / (.8660254 * unit), b = (sy - originY) / (unit * .5);
    return [(a + b) / 2, (b - a) / 2];
};
const floors: Record<Structure, [
    number,
    number
][]> = {
    bench: [[245, 225], [490, 215], [650, 345], [325, 375]],
    ring: [[230, 220], [505, 205], [640, 355], [320, 385]],
    fork: [[240, 300], [480, 190], [650, 310], [475, 405]],
    lanes: [[255, 215], [590, 215], [255, 380], [590, 380]],
    tiers: [[265, 200], [560, 200], [265, 365], [560, 365]],
    regions: [[235, 210], [590, 210], [610, 380], [270, 380]],
    ledger: [[240, 220], [525, 215], [650, 365], [330, 385]],
};
const route = (a: [
    number,
    number
], b: [
    number,
    number
], via?: [
    number,
    number
]) => [a, ...(via ? [via] : []), b].map(([x, y]) => project(x, y));
function Text({ x, y, children, small = false }: {
    x: number;
    y: number;
    children: ReactNode;
    small?: boolean;
}) {
    return <text x={x} y={y} fontSize={small ? 10.5 : 12} fontWeight={650} textAnchor="middle" fill="#655568">{children}</text>;
}
function Flow({ a, b, via, active, failed, paused }: {
    a: [
        number,
        number
    ];
    b: [
        number,
        number
    ];
    via?: [
        number,
        number
    ];
    active: boolean;
    failed: boolean;
    paused: boolean;
}) {
    return <IsoFlow points={route(a, b, via)} originY={originY} arrow active={active} failed={failed} paused={paused} durationSec={2.7}/>;
}
function Connections({ kind, centres, phase, failed, paused }: {
    snapshots?: string[][];
    kind: Structure;
    centres: [
        number,
        number
    ][];
    phase: number;
    failed: boolean;
    paused: boolean;
}) {
    // Routed beside station footprints, never through a title, specification, or load meter.
    const links: Record<Structure, [
        [
            number,
            number
        ],
        [
            number,
            number
        ],
        [
            number,
            number
        ]?
    ][]> = {
        bench: [[[305, 255], [432, 245]], [[545, 245], [640, 300], [640, 245]], [[600, 385], [385, 400]], [[275, 365], [220, 275], [185, 350]]],
        ring: [[[290, 245], [450, 235]], [[560, 245], [640, 310], [685, 250]], [[585, 390], [380, 410]], [[270, 375], [205, 265], [170, 350]]],
        fork: [[[300, 305], [425, 220], [370, 270]], [[300, 335], [425, 405], [370, 385]], [[535, 220], [650, 270], [700, 240]], [[535, 415], [640, 355], [700, 415]]],
        lanes: [[[315, 245], [530, 245]], [[315, 410], [530, 410]], [[210, 265], [210, 330], [170, 310]], [[635, 270], [635, 340], [700, 310]]],
        tiers: [[[325, 230], [505, 230]], [[325, 395], [505, 395]], [[220, 250], [220, 325], [180, 290]], [[605, 245], [605, 325], [660, 290]]],
        regions: [[[295, 240], [535, 240]], [[635, 260], [635, 335], [700, 300]], [[555, 415], [330, 415]], [[225, 345], [200, 260], [165, 300]]],
        ledger: [[[300, 250], [470, 245]], [[580, 250], [650, 320], [700, 270]], [[590, 400], [390, 415]], [[280, 375], [215, 265], [170, 335]]],
    };
    void centres;
    return <>{links[kind].map(([a, b, via], i) => <Flow key={i} a={a} b={b} via={via} active={i <= phase || i === 3} failed={failed && i === 1} paused={paused}/>)}</>;
}
export function OperationalSandbox({ config, index, paused, lessonId }: {
    config: Sandbox;
    index: number;
    paused: boolean;
    lessonId: string;
}) {
    const phase = Math.min(index, config.states.length - 1);
    const failed = config.fault === phase;
    const positions = floors[config.kind];
    const metrics = config.metrics.map(([label, values]) => ({ label, value: values[Math.min(phase, values.length - 1)], tone: failed ? 'peach' as const : phase === 0 ? 'neutral' as const : 'sage' as const }));
    const [ax, ay] = project(80, 335);
    return <g data-sandbox={config.kind} data-phase={phase}>
    <MetricStrip items={metrics}/>
    <Text x={400} y={94}>{config.states[phase]}</Text>
    <Text x={400} y={115} small>机制演示 · 数值用于解释状态变化，不代表生产实测</Text>
    <Connections kind={config.kind} centres={positions} phase={phase} failed={failed} paused={paused}/>
    <IsoActorPlatform x={ax} y={ay} count={3} label={config.actor} haloHue="lavender" originY={originY}/>
    {config.stations.map((s, i) => {
            const [sx, sy] = positions[i];
            const [x, y] = project(sx, sy);
            const snapshot = nodeSnapshot(config,phase,i);
            return <IsoCubeBlock key={s.title} x={x} y={y} dx={2.05} dy={2.05} dz={1.25} title={s.title} sub={snapshot.percent===undefined?snapshot.label:s.sub} glyph={s.glyph} spec={s.spec} loadPct={snapshot.percent} loadLabel={snapshot.label} tone={s.tone ?? (['yellow', 'lavender', 'sage', 'peach'] as const)[i]} originY={originY}/>;
        })}
    <ChapterAnatomy lessonId={lessonId} phase={phase} snapshots={config.snapshots?.[Math.min(phase,(config.snapshots?.length??1)-1)]??[]}/>
    {config.gate && <VerdictBadge x={32} y={425} ok={!failed} text={failed ? '拦截：' + config.gate : '边界：' + config.gate}/>}
    <Text x={505} y={492} small>{config.detail[Math.min(phase, config.detail.length - 1)]}</Text>
    <StageLegend items={[{ label: '任务 / 证据流', color: '#f3d478' }, { label: '异常 / 拒绝', color: '#e26b58', failed: true }]}/>
  </g>;
}
/** Keep chapter introductions and intentionally microscopic pages in 2D. */
export function upgradeChapter(lessons: Lesson[], original: IllustrationPages, configs: Record<string, Sandbox>, keep2d: string[] = []): IllustrationPages {
    const result: IllustrationPages = {};
    for (const lesson of lessons) {
        const before = original[lesson.scene] ?? [];
        const config = configs[lesson.id];
        if (lesson.isOverview || keep2d.includes(lesson.id) || !config) {
            result[lesson.scene] = before.map(p => ({ ...p, canvas: '2d' }));
            for (const s of lesson.steps)
                delete s.animated;
            continue;
        }
        // A short case's last page makes its evidence boundary explicit on the unchanged stage.
        if (lesson.steps.length === 2) {
            const last = lesson.steps[1];
            lesson.steps.push({ title: config.states[2], anchor: '边界核验', lead: config.gate ? `交付还要满足${config.gate}。` : '交付后核对业务结果与适用范围。', points: [
                    { label: '结果核验', text: config.detail[2] ?? '回读实际状态，确认任务目标已经达成' },
                    { label: '完整代价', text: '同条件复测，计入失败、重试与必要人工确认' },
                ], takeaway: last.takeaway });
        }
        lesson.steps.forEach((s, i) => {
            s.animated = true;
            result[lesson.scene] ??= [];
            result[lesson.scene].push({ label: `${s.title} · 连续运行沙盘`, canvas: 'iso', render: paused => <OperationalSandbox config={config} index={i} paused={paused} lessonId={lesson.id}/> });
        });
    }
    return result;
}
