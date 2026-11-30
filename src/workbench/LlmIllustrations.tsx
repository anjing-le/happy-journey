import type {SceneRendererProps} from './types';
import {IllustrationCanvas,IsoSceneCanvas,type IllustrationPages} from './llm/shared';
import {pages as prefacePages} from './llm/preface';
import {chapterModules} from './llm/registry';
const pages:IllustrationPages=Object.assign({},prefacePages,...chapterModules.map(m=>m.pages));
export function LlmIllustration({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps){
  const page=pages[scene]?.[stepIndex];
  if(!page)return null;
  const Canvas = page.canvas === 'iso' ? IsoSceneCanvas : IllustrationCanvas;
  return <div className="llm-illustration wb-illustration" data-llm-scene={scene} data-llm-page={stepIndex}>
    <style>{'.llm-illustration[data-llm-scene] path[marker-end] { filter: none; }'}</style><Canvas label={page.label}>{page.render(paused,onSelectLesson)}</Canvas>
  </div>;
}
