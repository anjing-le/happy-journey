import type { SceneRendererProps } from './types';
import { IllustrationCanvas, IsoSceneCanvas, type IllustrationPages } from './computer/shared';
import { computerChapterModules } from './computer/registry';
import { pages as prefacePages } from './computer/preface';

export const extraComputerPages: IllustrationPages = prefacePages;
const allPages:IllustrationPages=Object.assign({},extraComputerPages,...computerChapterModules.map(m=>m.pages));

export function ComputerIllustration({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) {
  const page = allPages[scene]?.[stepIndex];
  if (!page) return null;
  const Canvas = page.canvas === 'iso' ? IsoSceneCanvas : IllustrationCanvas;
  return (
    <div className="wb-illustration" data-cs-scene={scene} data-cs-page={stepIndex}>
      <style>{'.wb-illustration[data-cs-scene] path[marker-end] { filter: none; }'}</style>
      <Canvas label={page.label}>{page.render(paused, onSelectLesson)}</Canvas>
    </div>
  );
}
