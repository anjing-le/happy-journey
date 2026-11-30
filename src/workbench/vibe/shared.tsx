import { cloneElement, type ReactNode, type ReactElement, type SVGProps, type ComponentProps } from 'react';
import { IllustrationCanvas, DiagramCard, DiagramArrow } from '../IllustrationPrimitives';
export { DiagramZone, StepBadge, VerdictBadge } from '../IllustrationPrimitives';
export { IsoSceneCanvas, MetricStrip, StageLegend } from '../IsoPrimitives';
export type Page={label:string;canvas?:'2d'|'iso';interactive?:boolean;render:(paused:boolean,select?:(id:string,step?:number)=>void)=>ReactNode};
export type Pages=Record<string,Page[]>;
export function Canvas({label,children}:{label:string;children:ReactNode}){
 return cloneElement(IllustrationCanvas({label,children}) as ReactElement<SVGProps<SVGSVGElement>>,{role:'group'});
}
export function Title({title,sub}:{title:string;sub?:string}){return <><text x={400} y={44} textAnchor="middle" fontSize={23} fontWeight={750} fill="#654e26">{title}</text>{sub&&<text x={400} y={72} textAnchor="middle" fontSize={13} fill="#766b59">{sub}</text>}</>}
export function Note({x=400,y=466,children}:{x?:number;y?:number;children:ReactNode}){return <text x={x} y={y} textAnchor="middle" fontSize={12} fill="#756e61">{children}</text>}
export function Card(props:ComponentProps<typeof DiagramCard>){return <g onKeyDown={e=>{if(e.key===' '||e.key==='Enter')e.stopPropagation()}}><DiagramCard {...props}/></g>}
export const Arrow=DiagramArrow;
