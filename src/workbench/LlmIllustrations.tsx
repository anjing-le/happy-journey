import type {SceneRendererProps} from './types';
import {IllustrationCanvas,type IllustrationPages} from './llm/shared';
import {pages as prefacePages} from './llm/preface';
import {chapterModules} from './llm/registry';
const pages:IllustrationPages=Object.assign({},prefacePages,...chapterModules.map(m=>m.pages));
export function LlmIllustration({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps){
  const page=pages[scene]?.[stepIndex];
  if(!page)return null;
  return <div className="llm-illustration" data-llm-scene={scene} data-llm-page={stepIndex}>
    <IllustrationCanvas label={page.label}>{page.render(paused,onSelectLesson)}</IllustrationCanvas>
  </div>;
}
