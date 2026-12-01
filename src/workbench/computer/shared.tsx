import type { ComponentProps, ReactNode } from 'react';
import { DiagramArrow, DiagramCard } from '../IllustrationPrimitives';

export {
  ArtifactWindow,
  BudgetBar,
  DiagramZone,
  IllustrationCanvas,
  SlotTape,
  StepBadge,
  VerdictBadge,
} from '../IllustrationPrimitives';
export type { IlluHue } from '../IllustrationPrimitives';
export {
  CRAYON_PALETTE,
  IsoActorPlatform,
  IsoBackdrop,
  IsoCubeBlock,
  IsoFlow,
  IsoGrid,
  IsoNode,
  IsoPawn,
  IsoPrism,
  IsoSceneCanvas,
  IsoZoneHalo,
  MetricStrip,
  StageLegend,
  iso,
  type BlockGlyphKind,
  type CrayonHue,
  type Tone,
} from '../IsoPrimitives';

export type SelectLesson = (lessonId: string, stepIdx?: number) => void;
export type IllustrationPage = {
  label: string;
  canvas?: '2d' | 'iso';
  render: (paused: boolean, select?: SelectLesson) => ReactNode;
};
export type IllustrationPages = Record<string, IllustrationPage[]>;

export function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <>
      <text x="400" y="42" textAnchor="middle" fontSize="22.5" fontWeight="750" fill="#234763">
        {title}
      </text>
      {sub && (
        <text x="400" y="66" textAnchor="middle" fontSize="13" fill="#5e7282">
          {sub}
        </text>
      )}
    </>
  );
}

export function Caption({ x = 400, y = 458, children }: { x?: number; y?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="13.5" fill="#5e6770">
      {children}
    </text>
  );
}

export function Card(props: ComponentProps<typeof DiagramCard>) {
  return (
    <g
      data-qa-card={props.title}
      data-active={props.active || undefined}
      data-dimmed={props.dimmed || undefined}
      data-box={`${props.x},${props.y},${props.w},${props.h}`}
    >
      <DiagramCard {...props} />
    </g>
  );
}

export function Arrow(props: ComponentProps<typeof DiagramArrow>) {
  return (
    <g data-qa-arrow="true">
      <DiagramArrow {...props} />
    </g>
  );
}

export function Tiny({
  x,
  y,
  label,
  w = 52,
  hue = '#e7f1f9',
}: {
  x: number;
  y: number;
  label: string;
  w?: number;
  hue?: string;
}) {
  return (
    <g data-qa-card={label} data-box={`${x - w / 2},${y - 13},${w},26`}>
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="8" fill={hue} stroke="#231f1d" strokeWidth="1.5" />
      <text x={x} y={y + 4} fontSize="12" fontWeight="650" textAnchor="middle" fill="#231f1d">
        {label}
      </text>
    </g>
  );
}
