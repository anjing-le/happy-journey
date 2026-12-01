import type { LessonStep } from '../types';
import type { ReactNode } from 'react';
export type SelectLesson = (lessonId:string,stepIdx?:number)=>void;
export type IllustrationPages = Record<string,{
  label:string;
  canvas?:'2d'|'iso';
  render:(paused:boolean,select?:SelectLesson)=>ReactNode;
}[]>;
export type Section = { id:string; title:string; pages:LessonStep[] };
export type HistoryChapter = { title:string; hook:string; doors:[string,string,string]; sections:[Section,Section,Section] };
// Legacy prose parser; golden chapter modules export their lessons beside the drawings.
export function section(id:string,title:string,lines:string):Section{return {id,title,pages:lines.trim().split('\n').map(line=>{const [title,lead,a,b,takeaway,anchor]=line.split('|'); const point=(s:string)=>{const i=s.indexOf('：');return {label:s.slice(0,i),text:s.slice(i+1)}};return {title,lead,points:[point(a),point(b)],takeaway,anchor};})};}
