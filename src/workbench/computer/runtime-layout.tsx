import type { ReactNode, ComponentProps } from 'react';
import { IsoCubeBlock, IsoActorPlatform, IsoFlow, IsoPrism, MetricStrip, StageLegend, Tiny } from './shared';
/** Pixel placement only: chapters own the topology, state and causal changes. */
export function ground(sx: number, sy: number): [
    number,
    number,
    number
] {
    const d = (sx - 400) / (Math.sqrt(3) * 14);
    const s = (sy - 285) / 14;
    return [(s + d) / 2, (s - d) / 2, 0];
}
type BlockProps = Omit<ComponentProps<typeof IsoCubeBlock>, 'x' | 'y' | 'originY'> & {
    sx: number;
    sy: number;
};
export function Block({ sx, sy, ...props }: BlockProps) {
    const [x, y] = ground(sx, sy);
    return <g data-cs-block={props.title}><IsoCubeBlock {...props} x={x} y={y} originY={285}/></g>;
}
export function Actors({ sx, sy, ...props }: Omit<ComponentProps<typeof IsoActorPlatform>, 'x' | 'y'> & {
    sx: number;
    sy: number;
}) {
    const [x, y] = ground(sx, sy);
    return <IsoActorPlatform {...props} x={x} y={y} originY={285}/>;
}
export function Flow({ path, ...props }: Omit<ComponentProps<typeof IsoFlow>, 'points'> & {
    path: [
        number,
        number
    ][];
}) {
    return <IsoFlow {...props} points={path.map(([x, y]) => ground(x, y))} originY={285} arrow/>;
}
export function Volume({ sx, sy, ...props }: Omit<ComponentProps<typeof IsoPrism>, 'x' | 'y'> & {
    sx: number;
    sy: number;
}) {
    const [x, y] = ground(sx, sy);
    return <IsoPrism {...props} x={x} y={y} originY={285}/>;
}
export function Dashboard({ phase, items, legend }: {
    phase: string;
    items: ComponentProps<typeof MetricStrip>['items'];
    legend?: ComponentProps<typeof StageLegend>['items'];
}) {
    return <><MetricStrip items={items}/><text x={400} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill="#234763">{phase}</text><text x={400} y={115} textAnchor="middle" fontSize={10} fill="#73716b">机制演示 · 数值用于说明容量与状态，不代表生产实测</text><StageLegend items={legend ?? [{ label: '请求 / 数据移动', color: '#e6b17e' }, { label: '完成 / 可用', color: '#9cbf88' }, { label: '阻塞 / 重试', color: '#df7770', failed: true }]}/></>;
}
export function Note({ x, y, children }: {
    x: number;
    y: number;
    children: ReactNode;
}) {
    return <text x={x} y={y} textAnchor="middle" fontSize={12} fill="#52616b">{children}</text>;
}
/** Concrete contiguous slots, with index scale and per-slot values. */
export function Slots({ x, y, values, cell = 48, active = [], colors = [], label }: {
    x: number;
    y: number;
    values: string[];
    cell?: number;
    active?: number[];
    colors?: string[];
    label?: string;
}) {
    return <g data-cs-slots={label}>{label && <text x={x} y={y - 24} fontSize={14} fontWeight={700} fill="#234763">{label}</text>}{values.map((value, i) => <g key={i}><rect x={x + i * cell} y={y} width={cell - 2} height={38} rx={5} fill={colors[i] ?? (active.includes(i) ? '#b9d9a9' : '#f4f0e6')} stroke="#44403b" strokeWidth={1.4}/><text x={x + i * cell + (cell - 2) / 2} y={y + 24} textAnchor="middle" fontSize={12} fontWeight={650}>{value}</text><text x={x + i * cell + (cell - 2) / 2} y={y + 55} textAnchor="middle" fontSize={10} fill="#737572">{i}</text></g>)}</g>;
}
export { Tiny };
