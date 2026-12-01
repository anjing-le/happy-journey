import type { ReactNode } from 'react';
import { CRAYON_PALETTE, SketchDefs, type CrayonHue } from './IsoPrimitives';

export type IlluHue = CrayonHue | 'paper' | 'muted';

function resolveHue(hue: IlluHue = 'paper') {
  if (hue === 'paper') {
    return { bg: '#fffdf9', header: '#f3efe6', ink: '#231f1d', border: '#231f1d' };
  }
  if (hue === 'muted') {
    return { bg: '#f6f2ea', header: '#e7e0d4', ink: '#6c655d', border: '#8c847a' };
  }
  const p = CRAYON_PALETTE[hue];
  return { bg: p.top, header: p.left, ink: p.ink, border: '#231f1d' };
}

/**
 * 2D Hand-Inked Illustrated Diagram Canvas (800x500)
 * Designed for《图解 HTTP》/《图解算法》style clarity: anatomy cutaways, side-by-side contrasts,
 * numbered sequence flows, and structural decision maps — static by default, animated only when needed.
 */
export function IllustrationCanvas({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 800 500" className="stage-svg" role="img" aria-label={label}>
      <SketchDefs />
      <defs>
        <pattern id="illu-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1" fill="#ded7ca" />
        </pattern>
        <marker
          id="illu-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#231f1d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker
          id="illu-arrow-muted"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#9c9489" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <rect x="24" y="16" width="752" height="468" rx="20" fill="url(#illu-dots)" opacity="0.65" />
      {children}
    </svg>
  );
}

/** Partition / Boundary Container for Anatomy & Architecture Cutaways */
export function DiagramZone({
  x,
  y,
  w,
  h,
  title,
  hue = 'paper',
  dashed = false,
  dimmed = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  hue?: IlluHue;
  dashed?: boolean;
  dimmed?: boolean;
  children?: ReactNode;
}) {
  const c = resolveHue(hue);
  const cjk = title ? (title.match(/[^\x00-\xff]/g) ?? []).length : 0;
  const asc = title ? title.length - cjk : 0;
  const tagW = title ? Math.max(64, Math.ceil(cjk * 12.5 + asc * 7 + 22)) : 0;

  return (
    <g style={{ opacity: dimmed ? 0.52 : 1, transition: 'opacity 240ms ease' }}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={18}
        fill={c.bg}
        fillOpacity={dashed ? 0.55 : 0.9}
        stroke={c.border}
        strokeWidth={dashed ? 1.7 : 2}
        strokeDasharray={dashed ? '7 6' : undefined}
        filter="url(#sketch-line)"
      />
      {title && (
        <g transform={`translate(${x + 16}, ${y - 11})`}>
          <rect x={0} y={0} width={tagW} height={22} rx={11} fill={c.header} stroke="#231f1d" strokeWidth="1.5" />
          <text x={tagW / 2} y={15} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#231f1d">
            {title}
          </text>
        </g>
      )}
      {children}
    </g>
  );
}

/** Tactile Cutout Module Card inside a Diagram (supports optional onClick for interactive overview maps) */
export function DiagramCard({
  x,
  y,
  w,
  h,
  title,
  sub,
  hue = 'paper',
  active = false,
  dimmed = false,
  onClick,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  hue?: IlluHue;
  active?: boolean;
  dimmed?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const c = resolveHue(hue);
  return (
    <g
      className={onClick ? 'illu-card--clickable' : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={{ opacity: dimmed ? 0.5 : 1, transition: 'opacity 240ms ease, transform 160ms ease' }}
    >
      <rect
        x={x + (active ? 3.5 : 2)}
        y={y + (active ? 4 : 2.5)}
        width={w}
        height={h}
        rx={14}
        fill="#231f1d"
        opacity={dimmed ? 0.3 : 0.88}
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        fill={active ? c.header : c.bg}
        stroke="#231f1d"
        strokeWidth={active ? 2.1 : 1.65}
        filter="url(#sketch-line)"
      />
      {children}
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 3 : y + h / 2 + 5}
        textAnchor="middle"
        fontSize="13"
        fontWeight="750"
        fill="#231f1d"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 14}
          textAnchor="middle"
          fontSize="11"
          fontWeight="500"
          fill="#575049"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/** Circled Numbered Sequence Badge (① ② ③ — signature element of《图解 HTTP》) */
export function StepBadge({
  x,
  y,
  num,
  hue = 'yellow',
}: {
  x: number;
  y: number;
  num: number | string;
  hue?: Exclude<IlluHue, 'paper' | 'muted'>;
}) {
  const p = CRAYON_PALETTE[hue];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={1.2} cy={1.5} r={12} fill="#231f1d" />
      <circle cx={0} cy={0} r={12} fill={p.left} stroke="#231f1d" strokeWidth="1.7" />
      <text x={0} y={4.2} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#231f1d">
        {num}
      </text>
    </g>
  );
}

/** Hand-Inked Connector Arrow (Static by default; optional pulse ONLY when animated=true) */
export function DiagramArrow({
  points,
  label,
  dashed = false,
  muted = false,
  animated = false,
  paused = false,
  pulseColor = '#f3d478',
}: {
  points: [number, number][];
  label?: string;
  dashed?: boolean;
  muted?: boolean;
  animated?: boolean;
  paused?: boolean;
  pulseColor?: string;
}) {
  const d = points.map(([px, py], i) => `${i === 0 ? 'M' : 'L'} ${px} ${py}`).join(' ');
  const midIdx = Math.floor((points.length - 1) / 2);
  const pA = points[midIdx];
  const pB = points[Math.min(points.length - 1, midIdx + 1)];
  const mx = (pA[0] + pB[0]) / 2;
  const my = (pA[1] + pB[1]) / 2;

  const cjk = label ? (label.match(/[^\x00-\xff]/g) ?? []).length : 0;
  const asc = label ? label.length - cjk : 0;
  const pillW = label ? Math.max(48, Math.ceil(cjk * 11.2 + asc * 6.5 + 16)) : 0;

  return (
    <g style={{ opacity: muted ? 0.35 : 1, transition: 'opacity 240ms ease' }}>
      <path
        d={d}
        fill="none"
        stroke={muted ? '#9c9489' : '#231f1d'}
        strokeWidth={muted ? 1.6 : 2.1}
        strokeDasharray={dashed ? '6 5' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={muted ? 'url(#illu-arrow-muted)' : 'url(#illu-arrow)'}
      />
      {animated && !paused && !muted && (
        <circle r="5" fill={pulseColor} stroke="#231f1d" strokeWidth="1.6">
          <animateMotion dur="1.6s" repeatCount="indefinite" path={d} />
        </circle>
      )}
      {label && (
        <g transform={`translate(${mx}, ${my})`}>
          <rect
            x={-pillW / 2}
            y={-10}
            width={pillW}
            height={20}
            rx={10}
            fill="#fffdf9"
            stroke="#231f1d"
            strokeWidth="1.35"
          />
          <text x={0} y={3.8} textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#231f1d">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/** Contrast Verdict Pill for Side-by-Side / Split Pitfall Diagrams (✕ 错误现场 vs ✓ 正确机制) */
export function VerdictBadge({
  x,
  y,
  ok,
  text,
}: {
  x: number;
  y: number;
  ok: boolean;
  text: string;
}) {
  const full = `${ok ? '✓' : '✕'} ${text}`;
  const cjk = (full.match(/[^\x00-\xff]/g) ?? []).length;
  const asc = full.length - cjk;
  const w = Math.max(84, Math.ceil(cjk * 12 + asc * 7 + 22));
  const fill = ok ? CRAYON_PALETTE.sage.left : CRAYON_PALETTE.peach.left;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={1.5} y={2} width={w} height={24} rx={12} fill="#231f1d" />
      <rect x={0} y={0} width={w} height={24} rx={12} fill={fill} stroke="#231f1d" strokeWidth="1.6" />
      <text x={w / 2} y={16} textAnchor="middle" fontSize="11.5" fontWeight="750" fill="#231f1d">
        {full}
      </text>
    </g>
  );
}

/**
 * Tactile Specimen / Terminal / Browser / Document Window Card
 * Use for concrete artifacts (code diff, prompt payload, HTTP packet, UI card, log trace)
 * instead of plain raw wireframe rectangles.
 */
export function ArtifactWindow({
  x,
  y,
  w,
  h,
  title,
  hue = 'paper',
  badge,
  dimmed = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  hue?: IlluHue;
  badge?: string;
  dimmed?: boolean;
  children?: ReactNode;
}) {
  const c = resolveHue(hue);
  const compactBanner = !children && h <= 58;
  const headerCy = compactBanner ? y + h / 2 : y + 15;
  return (
    <g style={{ opacity: dimmed ? 0.52 : 1, transition: 'opacity 240ms ease' }}>
      <rect x={x + 3} y={y + 3.5} width={w} height={h} rx={15} fill="#231f1d" opacity={dimmed ? 0.32 : 0.88} />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={15}
        fill={compactBanner ? c.header : c.bg}
        stroke="#231f1d"
        strokeWidth="1.85"
        filter="url(#sketch-line)"
      />
      {!compactBanner && (
        <>
          <path
            d={`M ${x} ${y + 30} H ${x + w}`}
            stroke="#231f1d"
            strokeWidth="1.4"
          />
          <rect
            x={x + 1}
            y={y + 1}
            width={w - 2}
            height={28}
            rx={13}
            fill={c.header}
            opacity="0.72"
          />
        </>
      )}
      <circle cx={x + 15} cy={headerCy} r={3.4} fill="#eaa390" stroke="#231f1d" strokeWidth="1.2" />
      <circle cx={x + 25.5} cy={headerCy} r={3.4} fill="#f5df98" stroke="#231f1d" strokeWidth="1.2" />
      <circle cx={x + 36} cy={headerCy} r={3.4} fill="#c2ddc0" stroke="#231f1d" strokeWidth="1.2" />
      <text x={x + 48} y={headerCy + 4.5} fontSize="11.8" fontWeight="750" fill="#231f1d">
        {title}
      </text>
      {badge && (
        <text x={x + w - 14} y={headerCy + 4.5} textAnchor="end" fontSize="11" fontWeight="700" fill={c.ink}>
          {badge}
        </text>
      )}
      {children}
    </g>
  );
}

/**
 * Contiguous Slot / Memory / Packet Header / Pipeline Cycle Tape
 * Renders crisp indexed cells with tactile offset shadow and per-cell crayon highlights.
 */
export function SlotTape({
  x,
  y,
  cells,
  cellH = 42,
  label,
}: {
  x: number;
  y: number;
  cells: {
    text: string;
    sub?: string;
    w?: number;
    hue?: IlluHue;
    active?: boolean;
  }[];
  cellH?: number;
  label?: string;
}) {
  const widths = cells.map((c) => c.w ?? 64);
  const totalW = widths.reduce((a, b) => a + b, 0);
  let curX = x;

  return (
    <g>
      {label && (
        <text x={x} y={y - 10} fontSize="12.5" fontWeight="750" fill="#231f1d">
          {label}
        </text>
      )}
      <rect x={x + 2.5} y={y + 3} width={totalW} height={cellH} rx={10} fill="#231f1d" opacity="0.86" />
      <rect x={x} y={y} width={totalW} height={cellH} rx={10} fill="#fffdf9" stroke="#231f1d" strokeWidth="1.8" />
      {cells.map((cell, idx) => {
        const w = widths[idx];
        const cx = curX;
        curX += w;
        const c = resolveHue(cell.hue ?? (cell.active ? 'yellow' : 'paper'));
        return (
          <g key={`${cell.text}-${idx}`}>
            {(cell.hue || cell.active) && (
              <rect
                x={cx + (idx === 0 ? 1.5 : 0.5)}
                y={y + 1.5}
                width={w - (idx === 0 || idx === cells.length - 1 ? 2 : 1)}
                height={cellH - 3}
                rx={idx === 0 || idx === cells.length - 1 ? 8 : 2}
                fill={cell.active ? c.header : c.bg}
              />
            )}
            {idx > 0 && (
              <line x1={cx} y1={y + 1} x2={cx} y2={y + cellH - 1} stroke="#231f1d" strokeWidth="1.4" />
            )}
            <text
              x={cx + w / 2}
              y={y + cellH / 2 + 4.5}
              textAnchor="middle"
              fontSize="12.2"
              fontWeight={cell.active ? '800' : '650'}
              fill="#231f1d"
            >
              {cell.text}
            </text>
            {cell.sub && (
              <text
                x={cx + w / 2}
                y={y + cellH + 16}
                textAnchor="middle"
                fontSize="10.8"
                fontWeight="600"
                fill="#6a6258"
              >
                {cell.sub}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Proportional Segmented Capacity / Context Window / Memory Budget Bar
 * Ideal for visualizing context window fullness, disk page splits, or latency breakdown.
 */
export function BudgetBar({
  x,
  y,
  w,
  h = 34,
  title,
  capLabel,
  segments,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  title?: string;
  capLabel?: string;
  segments: { label: string; ratio: number; hue: Exclude<IlluHue, 'paper'> }[];
}) {
  let curX = x + 3;
  const innerW = w - 6;

  return (
    <g>
      {title && (
        <text x={x} y={y - 9} fontSize="12.2" fontWeight="750" fill="#231f1d">
          {title}
        </text>
      )}
      {capLabel && (
        <text x={x + w} y={y - 9} textAnchor="end" fontSize="11.5" fontWeight="700" fill="#5e564d">
          {capLabel}
        </text>
      )}
      <rect x={x + 2.5} y={y + 3} width={w} height={h} rx={11} fill="#231f1d" opacity="0.86" />
      <rect x={x} y={y} width={w} height={h} rx={11} fill="#f4efe6" stroke="#231f1d" strokeWidth="1.8" />
      {segments.map((seg) => {
        const segW = Math.max(0, Math.round((innerW * Math.min(100, Math.max(0, seg.ratio))) / 100));
        if (segW < 4) return null;
        const sx = curX;
        curX += segW;
        const c = resolveHue(seg.hue);
        return (
          <g key={seg.label}>
            <rect
              x={sx}
              y={y + 3}
              width={Math.min(segW - 2, x + w - 3 - sx)}
              height={h - 6}
              rx={7}
              fill={c.header}
              stroke="#231f1d"
              strokeWidth="1.3"
            />
            {segW >= 54 && (
              <text
                x={sx + segW / 2 - 1}
                y={y + h / 2 + 4.2}
                textAnchor="middle"
                fontSize="11.2"
                fontWeight="750"
                fill="#231f1d"
              >
                {seg.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
