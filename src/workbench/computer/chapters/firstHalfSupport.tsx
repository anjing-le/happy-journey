import type { ComponentProps, ReactNode } from 'react';
import { IsoActorPlatform, IsoCubeBlock, IsoFlow, IsoPrism, StageLegend, type Tone } from '../shared';

/** Screen anchors retain parallel isometric axes while making per-topic stages explicit. */
export function Cube({ x, y, ...rest }: Omit<ComponentProps<typeof IsoCubeBlock>, 'originX' | 'originY'>) {
  return <IsoCubeBlock {...rest} x={0} y={0} originX={x} originY={y} unit={25} />;
}
export function People({ x, y, ...rest }: Omit<ComponentProps<typeof IsoActorPlatform>, 'originX' | 'originY'>) {
  return <IsoActorPlatform {...rest} x={0} y={0} originX={x} originY={y} unit={25} />;
}
export function Wire({ points, ...rest }: Omit<ComponentProps<typeof IsoFlow>, 'points'> & { points: [number, number][] }) {
  const coordinates: [number, number, number][] = points.map(([x, y]) => [(x / 0.8660254 + y * 2) / 2, (y * 2 - x / 0.8660254) / 2, 0]);
  return <IsoFlow {...rest} points={coordinates} originX={0} originY={0} unit={1} />;
}
export function Ink({ x, y, children, size = 13, color = '#344b5c', anchor = 'middle' }: {
  x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: 'middle' | 'start' | 'end';
}) {
  return <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={650} fill={color}>{children}</text>;
}
export function Slots({ x = 100, y, values, active = [], width = 52, colors }: {
  x?: number; y: number; values: (string | number)[]; active?: number[]; width?: number; colors?: string[];
}) {
  return <g>{values.map((v, i) => <g key={i}>
    <rect x={x + i * width} y={y} width={width - 3} height={40} rx={5} fill={colors?.[i] ?? (active.includes(i) ? '#c2ddc0' : '#f6f0e3')} stroke="#423b33" strokeWidth={1.5} />
    <Ink x={x + i * width + (width - 3) / 2} y={y + 25} size={12}>{v}</Ink>
    <Ink x={x + i * width + (width - 3) / 2} y={y + 58} size={10} color="#80786c">{i}</Ink>
  </g>)}</g>;
}
export function Tile({ x, y, value, tone = 'accent', height = 0.45, width = 1.45 }: {
  x: number; y: number; value: string | number; tone?: Tone; height?: number; width?: number;
}) {
  return <g>
    <IsoPrism x={0} y={0} dx={width} dy={1.1} dz={height} originX={x} originY={y} unit={24} tone={tone} />
    <Ink x={x + (width - 1.1) * 10.4} y={y + (width + 1.1) * 6 - height * 24 + 3} size={12}>{value}</Ink>
  </g>;
}
export function Tower({ x, y, count, tone = 'accent', label }: { x: number; y: number; count: number; tone?: Tone; label: string }) {
  return <g>{Array.from({ length: count }, (_, i) => <IsoPrism key={i} x={0} y={0} z={i * 0.48} dx={1.8} dy={1.8} dz={0.42} originX={x} originY={y} unit={22} tone={tone} />)}
    <Ink x={x} y={y + 62} size={12}>{label}</Ink>
  </g>;
}
export function Legend({ failure = false, transfer = '访问 / 搬运' }: { failure?: boolean; transfer?: string }) {
  return <><StageLegend items={[
    { label: transfer, color: '#f3d478' },
    { label: '命中 / 已完成', color: '#a6c8a3' },
    ...(failure ? [{ label: '等待 / 失效', color: '#e26b58', failed: true }] : []),
  ]} /><Ink x={772} y={478} size={10} anchor="end" color="#81766a">数值为机制示例，非实测</Ink></>;
}
