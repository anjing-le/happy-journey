import type {ComponentProps,ReactNode} from 'react';
import {DiagramCard,DiagramArrow} from '../IllustrationPrimitives';
export {
  IllustrationCanvas,
  DiagramZone,
  StepBadge,
  VerdictBadge,
  ArtifactWindow,
  SlotTape,
  BudgetBar,
} from '../IllustrationPrimitives';
export type {IlluHue} from '../IllustrationPrimitives';
export {
  CRAYON_PALETTE,
  IsoSceneCanvas,
  IsoBackdrop,
  IsoGrid,
  IsoPrism,
  IsoNode,
  IsoFlow,
  IsoZoneHalo,
  IsoPawn,
  IsoActorPlatform,
  IsoCubeBlock,
  MetricStrip,
  StageLegend,
  iso,
  type CrayonHue,
  type Tone,
  type BlockGlyphKind,
} from '../IsoPrimitives';
export type SelectLesson=(lessonId:string,stepIdx?:number)=>void;
export type IllustrationPage={
  label:string;
  canvas?:'2d'|'iso';
  render:(paused:boolean,select?:SelectLesson)=>ReactNode;
};
export type IllustrationPages=Record<string,IllustrationPage[]>;

export function Heading({title,sub}: {title:string;sub?:string}) {
  return <><text x="400" y="43" textAnchor="middle" fontSize="23" fontWeight="750" fill="#59446a">{title}</text>{sub&&<text x="400" y="68" textAnchor="middle" fontSize="13" fill="#84768d">{sub}</text>}</>;
}

export function Caption({x=400,y=455,children}: {x?:number;y?:number;children:ReactNode}) {
  return <text x={x} y={y} textAnchor="middle" fontSize="14" fill="#776981">{children}</text>;
}

export function Card(props:ComponentProps<typeof DiagramCard>) {
  return <g data-qa-card={`${props.title}`} data-active={props.active||undefined} data-dimmed={props.dimmed||undefined} data-box={`${props.x},${props.y},${props.w},${props.h}`}><DiagramCard {...props}/></g>;
}

export function Arrow(props:ComponentProps<typeof DiagramArrow>) {
  return <g data-qa-arrow="true"><DiagramArrow {...props}/></g>;
}

export function Tiny({x,y,label,w=48,hue='#f2edf9'}:{x:number;y:number;label:string;w?:number;hue?:string}) {
  return <g data-qa-card={label} data-box={`${x-w/2},${y-13},${w},26`}>
    <rect x={x-w/2} y={y-13} width={w} height="26" rx="8" fill={hue} stroke="#65596c" strokeWidth="1.5"/>
    <text x={x} y={y+4} fontSize="12" fontWeight="650" textAnchor="middle" fill="#3e3347">{label}</text>
  </g>;
}
