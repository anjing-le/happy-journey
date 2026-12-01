import { useRef, useEffect, type ReactNode } from 'react';
/** Local panning for new interactive specimens. Does not change the workbench's page gestures. */
export function ReadingSurface({children,className,panX=false,interactive=false,label}:{children:ReactNode;className:string;panX?:boolean;interactive?:boolean;label?:string}){
 const element=useRef<HTMLDivElement>(null);
 const drag=useRef<{id:number;x:number;y:number;left:number;top:number}|null>(null);
 useEffect(()=>{
  const el=element.current;if(!el||!panX)return;
  const wheel=(event:WheelEvent)=>{
   const delta=event.shiftKey&&!event.deltaX?event.deltaY:event.deltaX;
   if(!delta||(!event.shiftKey&&Math.abs(event.deltaY)>=Math.abs(event.deltaX)))return;
   const max=el.scrollWidth-el.clientWidth,next=Math.max(0,Math.min(max,el.scrollLeft+delta));
   if(next===el.scrollLeft)return;
   event.preventDefault();event.stopPropagation();el.scrollLeft=next;
  };
  el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);
 },[panX]);
 return <div ref={element} className={className} tabIndex={panX?0:undefined} aria-label={label}
 onPointerDown={e=>{
  if(!panX&&!interactive)return;
  e.stopPropagation();
  if(e.pointerType!=='touch'||(e.target as Element).closest('button,input,textarea,select,a,[role="button"]'))return;
  drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,left:e.currentTarget.scrollLeft,top:e.currentTarget.scrollTop};
  e.currentTarget.setPointerCapture(e.pointerId);
 }}
 onPointerMove={e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;e.stopPropagation();if(panX)e.currentTarget.scrollLeft=d.left+d.x-e.clientX;e.currentTarget.scrollTop=d.top+d.y-e.clientY;}}
 onPointerUp={e=>{if(drag.current?.id===e.pointerId){drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}}}
 onPointerCancel={()=>{drag.current=null}}
 onKeyDown={e=>{if(!panX)return;const delta:Record<string,[number,number]>={ArrowLeft:[-70,0],ArrowRight:[70,0],ArrowUp:[0,-70],ArrowDown:[0,70]};if(delta[e.key]){e.preventDefault();e.stopPropagation();e.currentTarget.scrollBy(...delta[e.key])}}}
 >{children}</div>;
}
