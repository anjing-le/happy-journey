import type { ReactNode } from 'react';
import type { SelectLesson } from './shared';
export const C = { paper: '#fffdf8', blue: '#c8e0ef', green: '#c6dfb7', red: '#efb7a5', yellow: '#f4dda0', muted: '#e8e3d9', ink: '#292b2d' };
export function T({ x, y, children, size = 14, anchor = 'middle', color = C.ink }: {
    x: number;
    y: number;
    children: ReactNode;
    size?: number;
    anchor?: 'start' | 'middle' | 'end';
    color?: string;
}) { return <text x={x} y={y} fontSize={size} textAnchor={anchor} fill={color} fontWeight={550}>{children}</text>; }
export function B({ x, y, w, h = 44, children, fill = C.paper }: {
    x: number;
    y: number;
    w: number;
    h?: number;
    children?: ReactNode;
    fill?: string;
}) { return <g><rect x={x} y={y} width={w} height={h} rx={5} fill={fill} stroke={C.ink} strokeWidth={1.6}/>{children && <T x={x + w / 2} y={y + h / 2 + 5}>{children}</T>}</g>; }
export function A({ points, color = C.ink, dashed = false }: {
    points: [
        number,
        number
    ][];
    color?: string;
    dashed?: boolean;
}) { return <polyline points={points.map(p => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={2} strokeDasharray={dashed ? '5 5' : undefined} markerEnd="url(#iso-arrow)"/>; }
export function Row({ x = 70, y, values, w = 66, active = [], fill = C.green, indices = false }: {
    x?: number;
    y: number;
    values: (string | number)[];
    w?: number;
    active?: number[];
    fill?: string;
    indices?: boolean;
}) { return <g>{values.map((v, i) => <g key={i}><B x={x + i * w} y={y} w={w - 2} fill={active.includes(i) ? fill : C.paper}>{v}</B>{indices && <T x={x + i * w + w / 2} y={y + 64} size={12}>{i}</T>}</g>)}</g>; }
export function H({ children }: {
    children: ReactNode;
}) { return <T x={400} y={43} size={21}>{children}</T>; }
export function Note({ children, y = 455 }: {
    children: ReactNode;
    y?: number;
}) { return <T x={400} y={y} size={14} color="#4b6370">{children}</T>; }
export function Guide({ question, items, select }: {
    question: string;
    items: {
        id: string;
        title: string;
        hint: string;
    }[];
    select?: SelectLesson;
}) { return <><H>{question}</H><T x={400} y={78}>选一个正在困扰你的问题</T>{items.map((it, i) => <g key={it.id} role="button" tabIndex={0} onClick={() => select?.(it.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    select?.(it.id);
} }} style={{ cursor: 'pointer' }}><B x={60 + (i % 2) * 350} y={112 + Math.floor(i / 2) * 114} w={330} h={94} fill={i % 2 ? C.green : C.blue}/><T x={225 + (i % 2) * 350} y={148 + Math.floor(i / 2) * 114} size={16}>{it.title}</T><T x={225 + (i % 2) * 350} y={177 + Math.floor(i / 2) * 114} size={12}>{it.hint}</T></g>)}</>; }
