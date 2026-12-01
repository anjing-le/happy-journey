import type { ReactNode } from "react";
export const C = {
  ink: "#302a2d",
  paper: "#fffdf8",
  blue: "#d5e6f2",
  green: "#d5e7ca",
  red: "#f4cabb",
  yellow: "#f4e3a8",
  purple: "#ded1ec",
  gray: "#e9e3d8",
};
export function T({
  x,
  y,
  children,
  size = 14,
  anchor = "start",
  bold = false,
  color = C.ink,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
  color?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      fontWeight={bold ? 750 : 500}
      fill={color}
    >
      {children}
    </text>
  );
}
export function R({
  x,
  y,
  w,
  h,
  fill = C.paper,
  dash = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  dash?: boolean;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={5}
      fill={fill}
      stroke={C.ink}
      strokeWidth={1.7}
      strokeDasharray={dash ? "6 5" : undefined}
    />
  );
}
export function A({
  d,
  color = C.ink,
  dash = false,
}: {
  d: string;
  color?: string;
  dash?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeDasharray={dash ? "6 5" : undefined}
      markerEnd="url(#agent-ink-arrow)"
    />
  );
}
export function H({ children }: { children: ReactNode }) {
  return (
    <T x={52} y={50} size={22} bold>
      {children}
    </T>
  );
}
export function N({
  x,
  y,
  w = 170,
  children,
  fill = C.paper,
}: {
  x: number;
  y: number;
  w?: number;
  children: ReactNode;
  fill?: string;
}) {
  return (
    <g>
      <R x={x} y={y} w={w} h={54} fill={fill} />
      <T x={x + 12} y={y + 32} bold>
        {children}
      </T>
    </g>
  );
}
export function Note({ children }: { children: ReactNode }) {
  return (
    <T x={52} y={464} size={13} color="#67596c">
      {children}
    </T>
  );
}
export function Sheet({
  x,
  y,
  w = 230,
  h = 240,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  children: ReactNode;
}) {
  return (
    <g>
      <path
        d={`M${x} ${y} H${x + w - 24} L${x + w} ${y + 24} V${y + h} H${x} Z`}
        fill={C.paper}
        stroke={C.ink}
        strokeWidth={1.8}
      />
      <path
        d={`M${x + w - 24} ${y} V${y + 24} H${x + w}`}
        fill="none"
        stroke={C.ink}
      />
      {children}
    </g>
  );
}
export function Dot({
  x,
  y,
  fill = C.purple,
  r = 9,
}: {
  x: number;
  y: number;
  fill?: string;
  r?: number;
}) {
  return (
    <circle cx={x} cy={y} r={r} fill={fill} stroke={C.ink} strokeWidth={1.6} />
  );
}

export function ArrowDefs() {
  return (
    <defs>
      <marker
        id="agent-ink-arrow"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto"
      >
        <path
          d="M1 1.5 L8.5 5 L1 8.5"
          fill="none"
          stroke="#302a2d"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
    </defs>
  );
}
