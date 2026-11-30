import {Children,isValidElement,type ReactNode,type ReactElement} from 'react';
import {IsoActorPlatform,IsoCubeBlock,IsoFlow,IsoPrism,MetricStrip,StageLegend,type Tone,type BlockGlyphKind} from '../../shared';

/** Screen-space placement only. Each lesson owns its topology and state changes. */
export const floor={originX:400,originY:285,unit:26};
export function at(sx:number,sy:number,z=0):[number,number,number]{
 const a=(sx-floor.originX)/(.8660254*floor.unit),b=2*(sy-floor.originY+z*floor.unit)/floor.unit;
 return [(a+b)/2,(b-a)/2,z];
}
export function Block({x,y,title,spec,load,tone='accent',glyph='server',sub,small=false}:{x:number;y:number;title:string;spec:string;load?:number;tone?:Tone;glyph?:BlockGlyphKind;sub?:string;small?:boolean}){
 const d=small?1.65:2.15,[a,b]=at(x,y);
 return <IsoCubeBlock {...floor} x={a-d/2} y={b-d/2} dx={d} dy={d} dz={1.35} title={title} sub={sub} spec={spec} loadPct={load} glyph={glyph} tone={tone}/>;
}
export function People({x,y,label,count=3}:{x:number;y:number;label:string;count?:1|2|3|4|5}){
 const [a,b]=at(x,y);return <IsoActorPlatform {...floor} x={a-1.1} y={b-1} dx={2.2} dy={2} label={label} count={count}/>;
}
export function Route({points,label,active=false,failed=false,paused=false,dashed=false}:{points:[number,number][];label?:string;active?:boolean;failed?:boolean;paused?:boolean;dashed?:boolean}){
 return <g className="llm-semantic-route"><IsoFlow {...floor} points={points.map(([x,y])=>at(x,y,.22))} arrow active={active} failed={failed} paused={paused} dashed={dashed}/></g>;
}
export function Volume({x,y,amount,capacity=8,label,tone='yellow'}:{x:number;y:number;amount:number;capacity?:number;label:string;tone?:Tone}){
 const [a,b]=at(x,y);return <g>{Array.from({length:Math.min(amount,capacity)},(_,i)=><IsoPrism {...floor} key={i} x={a+(i%4)*.47} y={b+Math.floor(i/4)*.48} dx={.42} dy={.42} dz={.38} z={0} tone={tone}/>)}<text x={x+25} y={y+37} fontSize={11} textAnchor="middle" fill="#736775">{label} · {amount}/{capacity}</text></g>;
}
export function Note({x,y,children,tone='neutral'}:{x:number;y:number;children:ReactNode;tone?:Tone}){
 const colors:Record<string,string>={neutral:'#f8f4ec',sage:'#e3edda',peach:'#f8dfd1',yellow:'#faedbc',lavender:'#e7def0'};
 return <g><rect x={x-76} y={y-11} width={152} height={23} rx={11} fill={colors[tone]??colors.neutral} stroke="#c6bcae"/><text x={x} y={y+4} fontSize={10.5} textAnchor="middle" fill="#5c535e">{children}</text></g>;
}
export function HUD({metrics,caption,children}:{metrics:{label:string;value:string;tone?:Tone}[];caption:string;children:ReactNode}){
 const labels=Children.toArray(children).filter(isValidElement).filter(child=>child.type===Route&&Boolean((child.props as {label?:string}).label)) as ReactElement<{points:[number,number][];label:string;failed?:boolean}>[];
 return <><style>{'.llm-semantic-route > g > path[marker-end] { filter: none; }'}</style><MetricStrip items={metrics}/><text x={400} y={95} textAnchor="middle" fontSize={12} fill="#796d7f">机制演示 · {caption}</text>{children}{labels.map((child,index)=>{
  const {points,label,failed}=child.props,j=Math.floor((points.length-1)/2),a=points[j],b=points[Math.min(j+1,points.length-1)],x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,text=failed?'拒绝 / 返回原因':label,w=text.length*11.4+18;
  return <g key={index}><rect x={x-w/2} y={y-10} width={w} height={20} rx={10} fill="#fffdf9" stroke="#786d60"/><text x={x} y={y+3.8} textAnchor="middle" fontSize={10.5} fill={failed?'#a24435':'#4d4540'}>{text}</text></g>;
 })}<StageLegend items={[{label:'请求 / 结果',color:'#f3d478'},{label:'失败 / 拒绝',color:'#e78979',failed:true}]}/></>;
}

/** A concrete row of slots, events or versioned records; values are lesson-local. */
export function Snapshot({title,kind='record',fields,values}:{title:string;kind?:'record'|'slots'|'queue'|'partition';fields:string[];values:string[]}){
 const width=540,cell=width/fields.length,left=400-width/2;
 const color=(value:string)=>/拒绝|未知|待查|未确认|禁止/.test(value)?'#f4d4c9':/已存|已验|已发|已处理|已确认|固定|已删除/.test(value)?'#dbe8ce':'#f6edcf';
 return <g data-qa-mechanism={kind}>
  <text x={400} y={112} textAnchor="middle" fontSize={10.5} fill="#756a7b">{title}</text>
  {fields.map((field,i)=>{
   const x=left+i*cell,value=values[i]??'未设置';
   return <g key={field}>
    {kind==='queue'?<path d={`M${x+4} 124L${x+cell-12} 124L${x+cell-3} 143L${x+cell-12} 162L${x+4} 162Z`} fill={color(value)} stroke="#a99c86"/>:
    <rect x={x+3} y={122} width={cell-6} height={42} rx={kind==='slots'?2:7} fill={color(value)} stroke="#b8ac98"/>}
    <text x={x+cell/2} y={137} textAnchor="middle" fontSize={10} fontWeight={700} fill="#5e535a">{field}</text>
    <text x={x+cell/2} y={154} textAnchor="middle" fontSize={10} fill="#5e535a">{value}</text>
   </g>;
  })}
 </g>;
}
