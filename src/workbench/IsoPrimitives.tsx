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

      <marker
        id="iso-arrow"
        viewBox="0 0 10 10"
        refX="8.2"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#231f1d" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </marker>

      <marker
        id="iso-arrow-muted"
        viewBox="0 0 10 10"
        refX="8.2"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="#9c9489" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

export function IsoGrid({
  originX = 400,
  originY = 235,
  unit = 28,
  extent = 9,
  maskId = 'iso-grid-fade',
  solid = false,
}: {
  originX?: number;
  originY?: number;
  unit?: number;
  extent?: number;
  maskId?: string;
  solid?: boolean;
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
        <radialGradient id={`${maskId}-grad`} cx="50%" cy="54%" r="49%">
          <stop offset="0%" stopColor="white" stopOpacity="0.95" />
          <stop offset="72%" stopColor="white" stopOpacity="0.48" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect x="0" y="0" width="800" height="500" fill={`url(#${maskId}-grad)`} />
        </mask>
      </defs>
      <g
        mask={`url(#${maskId})`}
        stroke={solid ? '#e5ded0' : '#e2dbd0'}
        strokeWidth="1"
        strokeDasharray={solid ? undefined : '3 3'}
      >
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

/** Hand-drawn path with directional arrow & rolling crayon marbles */
export function IsoFlow({
  points,
  active = false,
  muted = false,
  dashed = false,
  arrow = false,
  label,
  bidirectional = false,
  failed = false,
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
  arrow?: boolean;
  label?: string;
  bidirectional?: boolean;
  failed?: boolean;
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

  const midIdx = Math.floor((coords.length - 1) / 2);
  const pA = coords[midIdx];
  const pB = coords[Math.min(coords.length - 1, midIdx + 1)];
  const mx = (pA.x + pB.x) / 2;
  const my = (pA.y + pB.y) / 2;
  const cjk = label ? (label.match(/[^\x00-\xff]/g) ?? []).length : 0;
  const asc = label ? label.length - cjk : 0;
  const pillW = label ? Math.max(48, Math.ceil(cjk * 11.4 + asc * 6.6 + 16)) : 0;

  return (
    <g style={{ opacity: muted ? 0.28 : 1, transition: 'opacity 260ms ease' }}>
      <path
        d={d}
        fill="none"
        stroke={active ? '#231f1d' : '#bfb7aa'}
        strokeWidth={active ? 2.4 : 1.6}
        strokeDasharray={dashed ? '6 6' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={arrow ? (active && !muted ? 'url(#iso-arrow)' : 'url(#iso-arrow-muted)') : undefined}
        filter="url(#sketch-line)"
      />
      {active && !paused && (
        <>
          <circle r="6" fill={marbleFill} stroke="#231f1d" strokeWidth="1.8">
            <animateMotion dur={`${durationSec}s`} repeatCount="indefinite" path={d} />
          </circle>
          {failed && (
            <circle r="5.8" fill="#e26b58" stroke="#231f1d" strokeWidth="1.8">
              <animateMotion
                dur={`${durationSec}s`}
                begin={`-${(durationSec * 0.48).toFixed(2)}s`}
                repeatCount="indefinite"
                path={d}
              />
            </circle>
          )}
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
      {label && (
        <g transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)})`}>
          <rect
            x={-pillW / 2}
            y={-10}
            width={pillW}
            height={20}
            rx={10}
            fill="#fffdf9"
            stroke="#231f1d"
            strokeWidth="1.4"
          />
          <text x={0} y={3.8} textAnchor="middle" fontSize="10.5" fontWeight="650" fill="#231f1d">
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

function measurePillText(text: string, cjkPx = 12, ascPx = 7, pad = 22, minW = 64) {
  const cjk = (text.match(/[^\x00-\xff]/g) ?? []).length;
  const asc = text.length - cjk;
  return Math.max(minW, Math.ceil(cjk * cjkPx + asc * ascPx + pad));
}

/**
 * 2.5D Isometric Backdrop (can be rendered directly inside any 800x500 SVG canvas)
 * Replaces flat dot-grid with a warm isometric diamond stage floor like designed-to-scale.
 */
export function IsoBackdrop({
  originX = 400,
  originY = 262,
  unit = 28,
  extent = 11,
  maskId = 'iso-stage-floor',
}: {
  originX?: number;
  originY?: number;
  unit?: number;
  extent?: number;
  maskId?: string;
}) {
  return (
    <g>
      <rect x="20" y="12" width="760" height="476" rx="20" fill="#fbf8f1" />
      <IsoGrid originX={originX} originY={originY} unit={unit} extent={extent} maskId={maskId} solid />
    </g>
  );
}

/** Standalone 800x500 2.5D Isometric Scene Canvas */
export function IsoSceneCanvas({
  label,
  originX = 400,
  originY = 262,
  unit = 28,
  extent = 11,
  children,
}: {
  label: string;
  originX?: number;
  originY?: number;
  unit?: number;
  extent?: number;
  children: ReactNode;
}) {
  return (
    <svg viewBox="0 0 800 500" className="stage-svg" role="img" aria-label={label}>
      <SketchDefs />
      <IsoBackdrop originX={originX} originY={originY} unit={unit} extent={extent} />
      {children}
    </svg>
  );
}

/**
 * Top Quantitative HUD Telemetry Strip (inspired by designed-to-scale):
 * Shows concrete numbers evolving step-by-step (e.g. 用户 / QPS / P95 延迟 / 错误率 / Token / 成本).
 */
export function MetricStrip({
  items,
  x = 28,
  y = 18,
}: {
  items: { label: string; value: string; tone?: Tone }[];
  x?: number;
  y?: number;
}) {
  if (items.length === 0) return null;
  const gap = 9;
  const maxTotalW = 744;
  const rawWidths = items.map((it) =>
    Math.max(
      98,
      measurePillText(it.label, 10.8, 6.2, 24, 92),
      measurePillText(it.value, 14.5, 9.2, 26, 98),
    ),
  );
  const rawSum = rawWidths.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  const scale = rawSum > maxTotalW ? (maxTotalW - gap * (items.length - 1)) / (rawSum - gap * (items.length - 1)) : 1;

  let curX = x;
  return (
    <g data-qa-hud="metrics">
      {items.map((it) => {
        const w = Math.floor(rawWidths[items.indexOf(it)] * scale);
        const cx = curX;
        curX += w + gap;
        const highlighted =
          it.tone === 'peach' ||
          it.tone === 'yellow' ||
          it.tone === 'sage' ||
          it.tone === 'accent' ||
          it.tone === 'lavender';
        const p = tonePalette(it.tone ?? 'neutral');

        return (
          <g key={it.label} transform={`translate(${cx}, ${y})`}>
            <rect
              x={0}
              y={0}
              width={w}
              height={48}
              rx={10}
              fill={highlighted ? p.top : '#fffdf9'}
              stroke={highlighted ? '#231f1d' : '#ded6c8'}
              strokeWidth={highlighted ? 1.65 : 1.25}
            />
            <text x={12} y={18} fontSize="10.8" fontWeight="600" fill="#6d655b">
              {it.label}
            </text>
            <text x={12} y={37} fontSize="15" fontWeight="800" fill={highlighted ? p.ink : '#231f1d'}>
              {it.value}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Soft rounded isometric zone halo on the floor beneath actors or nodes */
export function IsoZoneHalo({
  x,
  y,
  dx = 2.2,
  dy = 2.2,
  pad = 0.42,
  hue = 'sage',
  originX = 400,
  originY = 262,
  unit = 28,
}: {
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  pad?: number;
  hue?: CrayonHue;
  originX?: number;
  originY?: number;
  unit?: number;
}) {
  const c = CRAYON_PALETTE[hue];
  const v = [
    iso(x - pad, y - pad, 0, originX, originY, unit),
    iso(x + dx + pad, y - pad, 0, originX, originY, unit),
    iso(x + dx + pad, y + dy + pad, 0, originX, originY, unit),
    iso(x - pad, y + dy + pad, 0, originX, originY, unit),
  ];

  const t = 0.16;
  const segs: string[] = [];
  for (let i = 0; i < 4; i++) {
    const prev = v[(i + 3) % 4];
    const curr = v[i];
    const next = v[(i + 1) % 4];
    const p1x = curr.x + (prev.x - curr.x) * t;
    const p1y = curr.y + (prev.y - curr.y) * t;
    const p2x = curr.x + (next.x - curr.x) * t;
    const p2y = curr.y + (next.y - curr.y) * t;
    segs.push(`${i === 0 ? 'M' : 'L'} ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`);
  }
  segs.push('Z');

  return (
    <path
      d={segs.join(' ')}
      fill={c.top}
      fillOpacity="0.34"
      stroke={c.right}
      strokeOpacity="0.65"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}

/** Cute hand-inked pawn figure (standing user / client / worker / thread actor) */
export function IsoPawn({
  cx,
  cy,
  hue = 'sage',
  scale = 1,
}: {
  cx: number;
  cy: number;
  hue?: CrayonHue;
  scale?: number;
}) {
  const fill = CRAYON_PALETTE[hue].right;
  return (
    <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${scale})`}>
      <ellipse cx="0" cy="3.5" rx="8.5" ry="4" fill="#231f1d" opacity="0.14" />
      <path
        d="M -7 2.5 C -7 -6.5 -4.2 -9.8 0 -9.8 C 4.2 -9.8 7 -6.5 7 2.5 C 4 4.2 -4 4.2 -7 2.5 Z"
        fill={fill}
        stroke="#231f1d"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-15.5" r="5" fill="#fffdf9" stroke="#231f1d" strokeWidth="1.75" />
    </g>
  );
}

const PAWN_OFFSETS: Record<number, [number, number, CrayonHue][]> = {
  1: [[0.5, 0.5, 'sage']],
  2: [
    [0.34, 0.58, 'sage'],
    [0.68, 0.42, 'peach'],
  ],
  3: [
    [0.28, 0.62, 'sage'],
    [0.52, 0.34, 'peach'],
    [0.76, 0.58, 'yellow'],
  ],
  4: [
    [0.28, 0.34, 'sage'],
    [0.72, 0.32, 'blue'],
    [0.3, 0.7, 'peach'],
    [0.74, 0.68, 'yellow'],
  ],
  5: [
    [0.24, 0.32, 'sage'],
    [0.56, 0.26, 'blue'],
    [0.8, 0.44, 'lavender'],
    [0.32, 0.72, 'peach'],
    [0.68, 0.74, 'yellow'],
  ],
};

/**
 * Isometric Actor Platform (inspired by the "100 名用户" slab in designed-to-scale):
 * Renders floor halo + cream slab + standing pawn cluster + cutout bottom pill label.
 */
export function IsoActorPlatform({
  x,
  y,
  dx = 2.8,
  dy = 2.2,
  count = 3,
  label,
  tone = 'neutral',
  haloHue = 'sage',
  originX = 400,
  originY = 262,
  unit = 28,
}: {
  x: number;
  y: number;
  dx?: number;
  dy?: number;
  count?: 1 | 2 | 3 | 4 | 5;
  label: string;
  tone?: Tone;
  haloHue?: CrayonHue;
  originX?: number;
  originY?: number;
  unit?: number;
}) {
  const clamped = Math.min(5, Math.max(1, count));
  const pawns = PAWN_OFFSETS[clamped] ?? PAWN_OFFSETS[3];
  const labelAnchor = iso(x + dx * 0.78, y + dy * 0.96, 0, originX, originY, unit);
  const pillW = measurePillText(label, 12.2, 7.2, 24, 92);
  const isGhost = tone === 'ghost';

  return (
    <g style={{ opacity: isGhost ? 0.36 : 1, transition: 'opacity 260ms ease' }}>
      <IsoZoneHalo x={x} y={y} dx={dx} dy={dy} hue={haloHue} originX={originX} originY={originY} unit={unit} />
      <IsoPrism
        x={x}
        y={y}
        z={0}
        dx={dx}
        dy={dy}
        dz={0.28}
        tone={tone}
        originX={originX}
        originY={originY}
        unit={unit}
        strokeWidth={1.85}
      />
      {pawns.map(([rx, ry, ph], idx) => {
        const pt = iso(x + dx * rx, y + dy * ry, 0.28, originX, originY, unit);
        return <IsoPawn key={idx} cx={pt.x} cy={pt.y} hue={ph} />;
      })}
      <g transform={`translate(${labelAnchor.x.toFixed(1)}, ${(labelAnchor.y + 18).toFixed(1)})`}>
        <rect x={-pillW / 2 + 2} y={-10} width={pillW} height={24} rx={12} fill="#231f1d" opacity="0.88" />
        <rect x={-pillW / 2} y={-12} width={pillW} height={24} rx={12} fill="#fffdf9" stroke="#231f1d" strokeWidth="1.65" />
        <text x={0} y={4} textAnchor="middle" fontSize="12" fontWeight="750" fill="#231f1d">
          {label}
        </text>
      </g>
    </g>
  );
}

export type BlockGlyphKind = 'server' | 'db' | 'cache' | 'cpu' | 'queue' | 'shield' | 'model' | 'memory';

function renderBlockGlyph(glyph?: BlockGlyphKind | ReactNode) {
  if (!glyph) return null;
  if (typeof glyph !== 'string') return glyph;
  switch (glyph) {
    case 'server':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-11" y="-12" width="22" height="7.5" rx="2" />
          <rect x="-11" y="-2.5" width="22" height="7.5" rx="2" />
          <circle cx="-6.5" cy="-8.2" r="1.1" fill="#231f1d" />
          <circle cx="-6.5" cy="1.2" r="1.1" fill="#231f1d" />
          <line x1="-2" y1="-8.2" x2="6" y2="-8.2" />
          <line x1="-2" y1="1.2" x2="6" y2="1.2" />
        </g>
      );
    case 'db':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-10 -8v11c0 2.8 4.5 4.8 10 4.8s10-2 10-4.8V-8" />
          <ellipse cx="0" cy="-8" rx="10" ry="4" />
          <path d="M-10 -2.5c0 2.8 4.5 4.8 10 4.8s10-2 10-4.8" fill="none" />
        </g>
      );
    case 'cache':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="0,-13 11,-2 0,9 -11,-2" />
          <polyline points="-1.5,-6.5 -4,-1.5 2,-1.5 0,4.5" fill="none" />
        </g>
      );
    case 'cpu':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-8.5" y="-9.5" width="17" height="17" rx="3" />
          <rect x="-4" y="-5" width="8" height="8" rx="1.2" fill="none" />
          <path d="M-4,-12.5v3 M4,-12.5v3 M-4,7.5v3 M4,7.5v3 M-11.5,-5h3 M-11.5,3h3 M8.5,-5h3 M8.5,3h3" fill="none" />
        </g>
      );
    case 'queue':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="-8" width="6.5" height="14" rx="1.5" />
          <rect x="-3.2" y="-8" width="6.5" height="14" rx="1.5" />
          <rect x="5.5" y="-8" width="6.5" height="14" rx="1.5" />
        </g>
      );
    case 'shield':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -12 L10 -8 V-1 C10 5 5.5 9 0 11 C-5.5 9 -10 5 -10 -1 V-8 Z" />
          <polyline points="-3.5,-1 -1,2 4,-3.5" fill="none" />
        </g>
      );
    case 'model':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-2" r="9.5" />
          <path d="M0 -7.5 L1.8 -3.8 L5.5 -2 L1.8 -0.2 L0 3.5 L-1.8 -0.2 L-5.5 -2 L-1.8 -3.8 Z" fill="#231f1d" stroke="none" />
        </g>
      );
    case 'memory':
      return (
        <g fill="#fffdf9" stroke="#231f1d" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="-7" width="24" height="12" rx="2" />
          <line x1="-6" y1="-7" x2="-6" y2="5" />
          <line x1="0" y1="-7" x2="0" y2="5" />
          <line x1="6" y1="-7" x2="6" y2="5" />
        </g>
      );
  }
}

/**
 * Chunky Isometric System/Hardware Block (inspired by the "应用服务器 + 4 vCPU · 16 GB + 1%" cube in designed-to-scale):
 * Supports floating spec pill + live utilization bar pill right above the block!
 */
export function IsoCubeBlock({
  x,
  y,
  z = 0,
  dx = 2.2,
  dy = 2.2,
  dz = 1.42,
  title,
  sub,
  spec,
  loadPct,
  loadLabel,
  tone = 'accent',
  haloHue,
  glyph,
  onClick,
  originX = 400,
  originY = 262,
  unit = 28,
}: {
  x: number;
  y: number;
  z?: number;
  dx?: number;
  dy?: number;
  dz?: number;
  title: string;
  sub?: string;
  spec?: string;
  loadPct?: number;
  loadLabel?: string;
  tone?: Tone;
  haloHue?: CrayonHue;
  glyph?: BlockGlyphKind | ReactNode;
  onClick?: () => void;
  originX?: number;
  originY?: number;
  unit?: number;
}) {
  const faceCenter = iso(x + dx * 0.56, y + dy * 0.56, z + dz * 0.52, originX, originY, unit);
  const topApex = iso(x + dx * 0.25, y + dy * 0.25, z + dz, originX, originY, unit);
  const isGhost = tone === 'ghost';

  const clampedLoad = loadPct !== undefined ? Math.min(100, Math.max(0, loadPct)) : undefined;
  const loadBarFill =
    clampedLoad === undefined
      ? '#7eb37a'
      : clampedLoad > 85
        ? '#de6b58'
        : clampedLoad >= 65
          ? '#dfaf49'
          : '#7eb37a';
  const loadText = loadLabel ?? (clampedLoad !== undefined ? `${Math.round(clampedLoad)}%` : '');

  const specW = spec ? measurePillText(spec, 11.5, 6.8, 22, 86) : 0;
  const meterTextW = loadText ? measurePillText(loadText, 11.6, 7, 10, 30) : 0;
  const meterW = clampedLoad !== undefined ? Math.max(108, 76 + meterTextW) : 0;
  const labelPlateW = Math.max(
    measurePillText(title, 13.2, 7.6, 16, 54),
    sub ? measurePillText(sub, 11, 6.4, 16, 54) : 0,
  );
  const labelPlateH = sub ? 34 : 20;
  const labelPlateY = glyph ? (sub ? -4 : 1) : sub ? -16 : -9;

  return (
    <g
      className={onClick ? 'illu-card--clickable' : undefined}
      onClick={onClick}
      style={{ opacity: isGhost ? 0.36 : 1, transition: 'opacity 260ms ease' }}
    >
      {haloHue && z === 0 && (
        <IsoZoneHalo x={x} y={y} dx={dx} dy={dy} hue={haloHue} originX={originX} originY={originY} unit={unit} />
      )}
      <IsoPrism
        x={x}
        y={y}
        z={z}
        dx={dx}
        dy={dy}
        dz={dz}
        tone={tone}
        originX={originX}
        originY={originY}
        unit={unit}
        strokeWidth={1.9}
      />

      {/* Glyph + Crisp Label Centered on Block (with clean paper backing plate so cube seams never cut text) */}
      <g transform={`translate(${faceCenter.x.toFixed(1)}, ${faceCenter.y.toFixed(1)})`}>
        {glyph && <g transform={`translate(0, ${sub ? -18 : -13})`}>{renderBlockGlyph(glyph)}</g>}
        <rect
          x={-labelPlateW / 2}
          y={labelPlateY}
          width={labelPlateW}
          height={labelPlateH}
          rx={8}
          fill="rgba(255, 253, 249, 0.92)"
          stroke="rgba(35, 31, 29, 0.18)"
          strokeWidth="1"
        />
        <text
          x={0}
          y={glyph ? (sub ? 10 : 15) : sub ? -2 : 5}
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fill="#231f1d"
        >
          {title}
        </text>
        {sub && (
          <text
            x={0}
            y={glyph ? 25 : 14}
            textAnchor="middle"
            fontSize="10.8"
            fontWeight="650"
            fill="#4e4740"
          >
            {sub}
          </text>
        )}
      </g>

      {/* Floating Spec Pill & Live Utilization Meter Pill Above Apex */}
      {spec && (
        <g
          transform={`translate(${topApex.x.toFixed(1)}, ${(
            topApex.y - (clampedLoad !== undefined ? 44 : 18)
          ).toFixed(1)})`}
        >
          <rect x={-specW / 2 + 1.8} y={-9.5} width={specW} height={22} rx={11} fill="#231f1d" />
          <rect x={-specW / 2} y={-11.5} width={specW} height={22} rx={11} fill="#fffdf9" stroke="#231f1d" strokeWidth="1.6" />
          <text x={0} y={3.6} textAnchor="middle" fontSize="11" fontWeight="750" fill="#231f1d">
            {spec}
          </text>
        </g>
      )}

      {clampedLoad !== undefined && (
        <g transform={`translate(${topApex.x.toFixed(1)}, ${(topApex.y - 16).toFixed(1)})`}>
          <rect x={-meterW / 2 + 1.8} y={-9.5} width={meterW} height={22} rx={11} fill="#231f1d" />
          <rect x={-meterW / 2} y={-11.5} width={meterW} height={22} rx={11} fill="#fffdf9" stroke="#231f1d" strokeWidth="1.6" />
          <circle cx={-meterW / 2 + 12} cy={-0.5} r={4.2} fill={loadBarFill} stroke="#231f1d" strokeWidth="1.3" />
          <rect x={-meterW / 2 + 21} y={-4.5} width={34} height={8} rx={4} fill="#ebe4d8" />
          {clampedLoad > 0 && (
            <rect
              x={-meterW / 2 + 21}
              y={-4.5}
              width={Math.max(5, Math.round((34 * clampedLoad) / 100))}
              height={8}
              rx={4}
              fill={loadBarFill}
            />
          )}
          <text x={meterW / 2 - 10} y={3.6} textAnchor="end" fontSize="11" fontWeight="800" fill="#231f1d">
            {loadText}
          </text>
        </g>
      )}
    </g>
  );
}

/** Bottom-Left Particle / State Legend (e.g. "🟡 请求  🔴 失败的请求") */
export function StageLegend({
  items,
  x = 28,
  y = 474,
}: {
  items: { label: string; color: string; failed?: boolean }[];
  x?: number;
  y?: number;
}) {
  let curX = x;
  return (
    <g data-qa-hud="legend">
      {items.map((it) => {
        const itemX = curX;
        const w = measurePillText(it.label, 11.5, 6.6, 28, 56);
        curX += w + 12;
        return (
          <g key={it.label} transform={`translate(${itemX}, ${y})`}>
            <circle cx={6} cy={0} r={5.8} fill={it.color} stroke="#231f1d" strokeWidth="1.5" />
            {it.failed && (
              <path d="M 3.8 -2.2 L 8.2 2.2 M 8.2 -2.2 L 3.8 2.2" stroke="#fffdf9" strokeWidth="1.5" strokeLinecap="round" />
            )}
            <text x={17} y={4} fontSize="11.5" fontWeight="600" fill="#5e564d">
              {it.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}
