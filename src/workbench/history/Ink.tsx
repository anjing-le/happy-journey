import {coast} from './coast';
import type { ReactNode } from 'react';
export const ink='#354331',sage='#d8e3c9',gold='#eddb9e',blue='#c8dfe8',rose='#eac5ae';
export function T({x,y,children,size=15,fill=ink,anchor='start'}:{x:number;y:number;children:ReactNode;size?:number;fill?:string;anchor?:'start'|'middle'|'end'}){return <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={550}>{children}</text>}
export function Line({p,color=ink,dash=false,width=2}:{p:string;color?:string;dash?:boolean;width?:number}){return <path d={p} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash?'6 5':undefined} strokeLinejoin="round" strokeLinecap="round"/>}
export function Rect({x,y,w,h,fill=sage}:{x:number;y:number;w:number;h:number;fill?:string}){return <rect x={x} y={y} width={w} height={h} rx={5} fill={fill} stroke={ink} strokeWidth={1.7}/>}
export function Dot({x,y,color=rose}:{x:number;y:number;color?:string}){return <circle cx={x} cy={y} r={6} fill={color} stroke={ink} strokeWidth={1.5}/>}
export function Person({x,y,color=sage}:{x:number;y:number;color?:string}){return <g fill={color} stroke={ink} strokeWidth={1.8}><circle cx={x} cy={y-21} r={10}/><path d={`M${x-13} ${y-7}q13 -7 26 0l5 34h-36Z`}/><path d={`M${x-7} ${y+27}v18m14-18v18`} fill="none"/></g>}
export function Grain({x,y,n=6}:{x:number;y:number;n?:number}){return <g>{Array.from({length:n},(_,i)=><ellipse key={i} cx={x+(i%4)*15} cy={y-Math.floor(i/4)*13} rx={5} ry={8} fill={gold} stroke={ink} strokeWidth={1.2}/>)}</g>}
export function House({x,y,w=90,label}:{x:number;y:number;w?:number;label:string}){return <g><path d={`M${x} ${y}v70h${w}v-70l${-w/2} -35Z`} fill={gold} stroke={ink} strokeWidth={2}/><Rect x={x+w/2-10} y={y+38} w={20} h={32} fill="#faf7ee"/><T x={x+w/2} y={y+99} anchor="middle">{label}</T></g>}
export function Boat({x,y,label}:{x:number;y:number;label:string}){return <g><path d={`M${x-42} ${y}h84l-17 23h-50Z`} fill={gold} stroke={ink} strokeWidth={2}/><Line p={`M${x} ${y}v-66`}/><path d={`M${x+3} ${y-62}l30 45h-30Z`} fill="#faf7ee" stroke={ink} strokeWidth={1.6}/><T x={x} y={y+48} anchor="middle">{label}</T></g>}
export function Tablet({x,y,label,w=150}:{x:number;y:number;label:string;w?:number}){return <g><Rect x={x} y={y} w={w} h={115} fill={rose}/>{[0,1,2].map(i=><Line key={i} p={`M${x+18} ${y+25+i*24}h${w-36}`} dash/>)}<T x={x+w/2} y={y+143} anchor="middle">{label}</T></g>}
export function Field({x,y,w=180,label}:{x:number;y:number;w?:number;label:string}){return <g><Rect x={x} y={y} w={w} h={90} fill={sage}/>{[0,1,2,3,4].map(i=><Line key={i} p={`M${x+15+i*(w-30)/4} ${y+12}v65`} color="#8b9d6a"/>)}<T x={x+w/2} y={y+116} anchor="middle">{label}</T></g>}
// Geographic plotting is shared only at the coastline/coordinate level.
export const geo=(lon:number,lat:number)=>[68+(lon+180)*1.84,91+(80-lat)*2.25] as [number,number];
export function MapBase(){return <path d={coast} fill="#e6ead9" stroke="#a4b08f" strokeWidth={1.1} strokeLinejoin="round"/>}
export function Place({lon,lat,label,dx=9,dy=-10}:{lon:number;lat:number;label:string;dx?:number;dy?:number}){const[x,y]=geo(lon,lat);return <g><Dot x={x} y={y}/><T x={x+dx} y={y+dy} size={13}>{label}</T></g>}
export function Route({coords,color='#a26e46',dash=false}:{coords:[number,number][];color?:string;dash?:boolean}){return <Line p={coords.map(([a,b],i)=>`${i?'L':'M'}${geo(a,b).join(' ')}`).join(' ')} color={color} dash={dash} width={3}/>}
