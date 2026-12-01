import type { LessonStep } from '../types';
export type Section = { id:string; title:string; pages:LessonStep[] };
export type HistoryChapter = { title:string; hook:string; doors:[string,string,string]; sections:[Section,Section,Section] };
// Only parses authored prose. Every scene has its own drawing in Plates.tsx.
export function section(id:string,title:string,lines:string):Section{return {id,title,pages:lines.trim().split('\n').map(line=>{const [title,lead,a,b,takeaway,anchor]=line.split('|'); const point=(s:string)=>{const i=s.indexOf('：');return {label:s.slice(0,i),text:s.slice(i+1)}};return {title,lead,points:[point(a),point(b)],takeaway,anchor};})};}
