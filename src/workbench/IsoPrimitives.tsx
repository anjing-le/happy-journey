import type { ReactNode } from 'react';

const COS30 = 0.8660254;
const SIN30 = 0.5;

export const CRAYON_PALETTE = {
  blue: { top: '#e7f1f9', left: '#bad6ec', right: '#8eb8db', badge: '#5c93bf', ink: '#1f3f5b' },
  sage: { top: '#eaf3e8', left: '#c2ddc0', right: '#9bc398', badge: '#6a9e67', ink: '#244723' },
  yellow: { top: '#fdf6df', left: '#f5df98', right: '#e9c869', badge: '#c99e32', ink: '#57410d' },
  peach: { top: '#fdede8', left: '#f5c7ba', right: '#eaa390', badge: '#cf745c', ink: '#5c2518' },
  lavender: { top: '#f2edf9', left: '#d5c7ea', right: '#b8a3d6', badge: '#886eb0', ink: '#392657' },
};

export type CrayonHue = keyof typeof CRAYON_PALETTE;
export type Tone = 'accent' | 'sage' | 'yellow' | 'peach' | 'lavender' | 'neutral' | 'muted' | 'ghost';

/** Convert 3D grid coordinates into 2D SVG isometric coordinates */
export function iso(x: number, y: number, z = 0, originX = 400, originY = 235, unit = 28) {
  return {
    x: originX + (x - y) * COS30 * unit,
    y: originY + (x + y) * SIN30 * unit - z * unit,
  };
}

/** Subtle hand-drawn wobble + wax grain defs (never applied to text so labels stay crisp) */
export function SketchDefs() {
  return (
    <defs>
      <filter id="sketch-line" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="turbulence" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.25" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      <filter id="wax-grain" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="8" result="grain" />
        <feColorMatrix
          in="grain"
          type="matrix"
          values="1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 0.24 0.82"
          result="alphaGrain"
        />
        <feComposite in="SourceGraphic" in2="alphaGrain" operator="in" />
      </filter>
    </defs>
  );
}

export function IsoGrid({
  originX = 400,
  originY = 235,
  unit = 28,
  extent = 9,
  maskId = 'iso-grid-fade',
}: {
  originX?: number;
  originY?: number;
  unit?: number;
  extent?: number;
  maskId?: string;
}) {
  const lines: { x1: number; y1: number; x2: number; y2: number; key: string }[] = [];
  for (let i = -extent; i <= extent; i++) {
    const a1 = iso(i, -extent, 0, originX, originY, unit);
    const a2 = iso(i, extent, 0, originX, originY, unit);
    lines.push({ x1: a1.x, y1: a1.y, x2: a2.x, y2: a2.y, key: `x-${i}` });

    const b1 = iso(-extent, i, 0, originX, originY, unit);
    const b2 = iso(extent, i, 0, originX, originY, unit);
    lines.push({ x1: b1.x, y1: b1.y, x2: b2.x, y2: b2.y, key: `y-${i}` });
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${maskId}-grad`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="68%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect x="0" y="0" width="800" height="500" fill={`url(#${maskId}-grad)`} />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`} stroke="#e2dbd0" strokeWidth="1" strokeDasharray="3 3">
        {lines.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
    </g>
  );
}

function tonePalette(tone: Tone) {
  switch (tone) {
    case 'accent':
      return { ...CRAYON_PALETTE.blue, stroke: '#231f1d', opacity: 1, wax: true };
    case 'sage':
      return { ...CRAYON_PALETTE.sage, stroke: '#231f1d', opacity: 1, wax: true };
    case 'yellow':
      return { ...CRAYON_PALETTE.yellow, stroke: '#231f1d', opacity: 1, wax: true };
    case 'peach':
      return { ...CRAYON_PALETTE.peach, stroke: '#231f1d', opacity: 1, wax: true };
    case 'lavender':
      return { ...CRAYON_PALETTE.lavender, stroke: '#231f1d', opacity: 1, wax: true };
    case 'muted':
      return {
        top: '#f6f2ea',
        left: '#e9e2d6',
        right: '#dbd2c3',
        badge: '#7c746b',
        ink: '#5c554d',
        stroke: '#6e675f',
        opacity: 0.76,
        wax: false,
      };
    case 'ghost':
      return {
        top: '#f8f5ef',
        left: '#efeae0',
        right: '#e5dfd3',
        badge: '#9e968c',
        ink: '#8c847a',
        stroke: '#b3aba0',
        opacity: 0.36,
        wax: false,
      };
    case 'neutral':
    default:
      return {
        top: '#fffdf9',
        left: '#ede6da',
        right: '#dfd6c7',
        badge: '#2b2623',
        ink: '#231f1d',
        stroke: '#231f1d',
        opacity: 1,
        wax: false,
      };
  }
}

/** Hand-inked 3-face isometric prism with crayon wax tint */
export function IsoPrism({
  x,
  y,
  z = 0,
  dx = 1,
  dy = 1,
  dz = 1,
  tone = 'neutral',
  originX = 400,
  originY = 235,
  unit = 28,
  strokeWidth = 1.65,
}: {
  x: number;
  y: number;
  z?: number;
  dx?: number;
  dy?: number;
  dz?: number;
  tone?: Tone;
  originX?: number;
  originY?: number;
  unit?: number;
  strokeWidth?: number;
}) {
  const p = tonePalette(tone);

  const t0 = iso(x, y, z + dz, originX, originY, unit);
  const t1 = iso(x + dx, y, z + dz, originX, originY, unit);
  const t2 = iso(x + dx, y + dy, z + dz, originX, originY, unit);
  const t3 = iso(x, y + dy, z + dz, originX, originY, unit);

  const b1 = iso(x + dx, y, z, originX, originY, unit);
  const b2 = iso(x + dx, y + dy, z, originX, originY, unit);
  const b3 = iso(x, y + dy, z, originX, originY, unit);

  const topPts = `${t0.x},${t0.y} ${t1.x},${t1.y} ${t2.x},${t2.y} ${t3.x},${t3.y}`;
  const leftPts = `${t3.x},${t3.y} ${t2.x},${t2.y} ${b2.x},${b2.y} ${b3.x},${b3.y}`;
  const rightPts = `${t2.x},${t2.y} ${t1.x},${t1.y} ${b1.x},${b1.y} ${b2.x},${b2.y}`;

  return (
    <g style={{ opacity: p.opacity, transition: 'opacity 260ms ease' }}>
      <g filter={p.wax ? 'url(#wax-grain)' : undefined}>
        <polygon points={leftPts} fill={p.left} />
        <polygon points={rightPts} fill={p.right} />
        <polygon points={topPts} fill={p.top} />
      </g>
      <g
        fill="none"
        stroke={p.stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        filter="url(#sketch-line)"
      >
        <polygon points={leftPts} />
        <polygon points={rightPts} />
        <polygon points={topPts} />
      </g>
    </g>
  );
}

/** Tactile hand-drawn node plinth + glyph + cutout sticker label */
export function IsoNode({
  x,
  y,
  label,
  badge,
  tone = 'neutral',
  originX = 400,
  originY = 235,
  unit = 28,
  children,
}: {
  x: number;
  y: number;
  label: string;
  badge?: string;
  tone?: Tone;
  originX?: number;
  originY?: number;
  unit?: number;
  children?: ReactNode;
}) {
  const centerTop = iso(x + 0.9, y + 0.9, 0.42, originX, originY, unit);
  const labelPos = iso(x + 1.8, y + 1.8, 0, originX, originY, unit);
  const p = tonePalette(tone);
  const isHighlighted =
    tone === 'accent' || tone === 'sage' || tone === 'yellow' || tone === 'peach' || tone === 'lavender';
  const isGhost = tone === 'ghost';

  return (
    <g style={{ opacity: isGhost ? 0.38 : 1, transition: 'opacity 260ms ease' }}>
      {isHighlighted && (
        <ellipse cx={centerTop.x} cy={centerTop.y + 13} rx={48} ry={25} fill={p.left} opacity="0.38" />
      )}
      <IsoPrism
        x={x}
        y={y}
        z={0}
        dx={1.8}
        dy={1.8}
        dz={0.42}
        tone={tone}
        originX={originX}
        originY={originY}
        unit={unit}
        strokeWidth={1.8}
      />
      <g transform={`translate(${centerTop.x}, ${centerTop.y - 16})`}>{children}</g>

      {/* Cutout paper label pill with dynamic width & subtle offset shadow */}
      {(() => {
        const cjkCount = (label.match(/[^\x00-\xff]/g) ?? []).length;
        const asciiCount = label.length - cjkCount;
        const pillW = Math.max(88, Math.ceil(cjkCount * 12.4 + asciiCount * 7 + 22));
        return (
          <g transform={`translate(${labelPos.x}, ${labelPos.y + 17})`}>
            <rect
              x={-pillW / 2 + 2}
              y={-10}
              width={pillW}
              height={24}
              rx={12}
              fill="#231f1d"
              opacity={isGhost ? 0.25 : 0.88}
            />
            <rect
              x={-pillW / 2}
              y={-12}
              width={pillW}
              height={24}
              rx={12}
              fill={isHighlighted ? p.top : '#fffdf9'}
              stroke="#231f1d"
              strokeWidth="1.6"
            />
            <text x={0} y={4} textAnchor="middle" fontSize="12" fontWeight="650" fill={p.ink}>
              {label}
            </text>
          </g>
        );
      })()}

      {badge && (() => {
        const cjkCount = (badge.match(/[^\x00-\xff]/g) ?? []).length;
        const asciiCount = badge.length - cjkCount;
        const badgeW = Math.max(56, Math.ceil(cjkCount * 12 + asciiCount * 6.8 + 20));
        return (
          <g transform={`translate(${centerTop.x + 34}, ${centerTop.y - 43})`}>
            <rect
              x={-badgeW / 2 + 1.5}
              y={-9}
              width={badgeW}
              height={22}
              rx={11}
              fill="#231f1d"
            />
            <rect
              x={-badgeW / 2}
              y={-11}
              width={badgeW}
              height={22}
              rx={11}
              fill={isHighlighted ? p.left : '#ede6da'}
              stroke="#231f1d"
              strokeWidth="1.5"
            />
            <text x={0} y={3.8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#231f1d">
              {badge}
            </text>
          </g>
        );
      })()}
    </g>
  );
}

/** Hand-drawn path with rolling crayon marbles */
export function IsoFlow({
  points,
  active = false,
  muted = false,
  dashed = false,
  bidirectional = false,
  paused = false,
  marbleFill = '#f3d478',
  returnFill = '#a6c8a3',
  durationSec = 1.6,
  originX = 400,
  originY = 235,
  unit = 28,
}: {
  points: [number, number, number?][];
  active?: boolean;
  muted?: boolean;
  dashed?: boolean;
  bidirectional?: boolean;
  paused?: boolean;
  marbleFill?: string;
  returnFill?: string;
  durationSec?: number;
  originX?: number;
  originY?: number;
  unit?: number;
}) {
  const coords = points.map(([px, py, pz = 0.22]) => iso(px, py, pz, originX, originY, unit));
  const d = coords.map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
  const revD = [...coords]
    .reverse()
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  return (
    <g style={{ opacity: muted ? 0.28 : 1, transition: 'opacity 260ms ease' }}>
      <path
        d={d}
        fill="none"
        stroke={active ? '#231f1d' : '#bfb7aa'}
        strokeWidth={active ? 2.5 : 1.6}
        strokeDasharray={dashed ? '6 6' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#sketch-line)"
      />
      {active && !paused && (
        <>
          <circle r="6" fill={marbleFill} stroke="#231f1d" strokeWidth="1.8">
            <animateMotion dur={`${durationSec}s`} repeatCount="indefinite" path={d} />
          </circle>
          {bidirectional && (
            <circle r="5.2" fill={returnFill} stroke="#231f1d" strokeWidth="1.7">
              <animateMotion
                dur={`${durationSec}s`}
                begin={`-${(durationSec / 2).toFixed(2)}s`}
                repeatCount="indefinite"
                path={revD}
              />
            </circle>
          )}
        </>
      )}
    </g>
  );
}
