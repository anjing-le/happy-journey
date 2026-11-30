import { ReadingSurface } from '../ReadingSurface';
import { useCallback,useState,useEffect } from 'react';
import WorkbenchApp from '../WorkbenchApp';
import type { SceneRendererProps } from '../types';
import { vibeJourney } from './data';
import { pages as prefacePages } from './preface';
import { editorialPages } from './EditorialLab';
import { coursePages } from './WebsiteCourse';
import { topicPages } from './TopicPages';
import { pages as samplePages } from './chapters/saveScenes';
import { Canvas,IsoSceneCanvas } from './shared';
import './vibe.css';
export const pages={...prefacePages,...samplePages,...topicPages,...editorialPages,...coursePages};
export function VibeScene({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps){
 const [zoom,setZoom]=useState(false);useEffect(()=>setZoom(false),[scene]);
 const page=pages[scene]?.[stepIndex];if(!page)return null;
 const View=page.canvas==='iso'?IsoSceneCanvas:Canvas;
 return <div className="wb-illustration vc-scene" data-vc-scene={scene} data-vc-page={stepIndex}>
 <style>{'.vc-scene path[marker-end]{filter:none}'}</style>
 {(scene==='vc-save-ui'||page.interactive)?page.render(paused,onSelectLesson):<>
 <button className="vc-canvas-zoom" type="button" onKeyDown={e=>e.stopPropagation()} aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'收起放大':'放大图解'}</button>
 <ReadingSurface className={`vc-viewport ${zoom?'vc-viewport--zoom':''}`} panX={zoom} label="图解画布；放大后可拖动或使用方向键平移">
 <View label={page.label}>{page.render(paused,onSelectLesson)}</View></ReadingSurface></>}
 </div>;
}
export default function VibeWorkbench(){const renderScene=useCallback((props:SceneRendererProps)=><VibeScene {...props}/>,[]);return <WorkbenchApp config={vibeJourney} renderScene={renderScene}/>}
