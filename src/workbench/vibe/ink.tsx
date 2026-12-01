import { cloneElement, type ReactNode, type ReactElement, type SVGProps } from 'react';
import { SketchDefs } from '../IsoPrimitives';
export const ink = '#302c25', paper = '#fffdf7', sage = '#d4e2c8', gold = '#efdda6', blue = '#d3e2ee', rose = '#efd0c5', violet = '#dfd2e9';
/** Drawing atoms only: coordinates and the scene's argument stay in the chapter. */
export function T({ x, y, children, size = 14, fill = ink, anchor = 'start', weight = 500 }: {
    x: number;
    y: number;
    children: ReactNode;
    size?: number;
    fill?: string;
    anchor?: 'start' | 'middle' | 'end';
    weight?: number;
}) { return <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight}>{children}</text>; }
export function R({ x, y, w, h, fill = paper, stroke = ink, rx = 8, children, onClick }: {
    x: number;
    y: number;
    w: number;
    h: number;
    fill?: string;
    stroke?: string;
    rx?: number;
    children?: ReactNode;
    onClick?: () => void;
}) { return <g role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick} onKeyDown={e=>{if(onClick&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();onClick()}}}><rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} stroke={stroke} strokeWidth={1.6}/>{children}</g>; }
export function Line({ points, color = ink, arrow = true, dash = false }: {
    points: [
        number,
        number
    ][];
    color?: string;
    arrow?: boolean;
    dash?: boolean;
}) { return <path d={points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')} fill="none" stroke={color} strokeWidth={1.8} strokeDasharray={dash ? '5 4' : undefined} markerEnd={arrow ? 'url(#vc-ink-arrow)' : undefined}/>; }
export function Mark({ x, y, ok, text }: {
    x: number;
    y: number;
    ok: boolean;
    text: string;
}) { return <g><circle cx={x} cy={y - 4} r={10} fill={ok ? sage : rose} stroke={ink}/><T x={x} y={y} anchor="middle" size={12}>{ok ? '✓' : '×'}</T><T x={x + 18} y={y} size={13}>{text}</T></g>; }
export function Canvas({ label, children }: {
    label: string;
    children: ReactNode;
}) { return <svg viewBox="0 0 800 500" className="stage-svg" role="group" aria-label={label}><SketchDefs /><defs><marker id="vc-ink-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke={ink} strokeWidth="1.5"/></marker></defs><rect x={38} y={18} width={724} height={464} rx={18} fill="#fcf9f0"/>{children}</svg>; }
export function Switch({ x = 56, y = 438, on, label, onChange }: {
    x?: number;
    y?: number;
    on: boolean;
    label: string;
    onChange: () => void;
}) { return <g role="button" tabIndex={0} aria-label={label} aria-pressed={on} onClick={onChange} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    e.stopPropagation();
    onChange();
} }} className="vc-switch"><rect x={x} y={y - 21} width={38} height={22} rx={11} fill={on ? '#8caa76' : '#d4c9b5'} stroke={ink}/><circle cx={x + (on ? 27 : 11)} cy={y - 10} r={7} fill={paper} stroke={ink}/><T x={x + 48} y={y - 5} size={13}>{label}</T></g>; }
export function Slots({ x, y, values, cell = 54, active = -1, label }: {
    x: number;
    y: number;
    values: (string | number)[];
    cell?: number;
    active?: number;
    label?: string;
}) { return <g>{label && <T x={x} y={y - 15} size={13}>{label}</T>}{values.map((v, i) => <R key={i} x={x + i * cell} y={y} w={cell} h={43} rx={0} fill={i === active ? gold : paper}><T x={x + i * cell + cell / 2} y={y + 27} anchor="middle" size={13}>{v}</T></R>)}</g>; }
export function Action({ x, y, w = 180, label, onClick, disabled = false }: {
    x: number;
    y: number;
    w?: number;
    label: string;
    onClick: () => void;
    disabled?: boolean;
}) { return <g role="button" tabIndex={disabled ? -1 : 0} aria-disabled={disabled} aria-label={label} onPointerDown={e => e.stopPropagation()} onClick={() => !disabled && onClick()} onKeyDown={e => { if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    e.stopPropagation();
    onClick();
} }} style={{ cursor: disabled ? 'default' : 'pointer', opacity: disabled ? .5 : 1 }}><R x={x} y={y - 27} w={w} h={40} fill={sage}/><T x={x + w / 2} y={y - 2} anchor="middle" size={13}>{label}</T></g>; }
