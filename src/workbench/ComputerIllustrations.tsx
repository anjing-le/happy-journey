import type { SceneRendererProps } from './types';
import { IllustrationCanvas, IsoSceneCanvas, type IllustrationPages } from './computer/shared';
import { computerChapterModules } from './computer/registry';

export const extraComputerPages: IllustrationPages = {};

export function ComputerIllustration({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) {
  const allPages: IllustrationPages = Object.assign(
    {},
    extraComputerPages,
    ...computerChapterModules.map((m) => m.pages),
  );
  const page = allPages[scene]?.[stepIndex];
  if (!page) return null;
  const Canvas = page.canvas === 'iso' ? IsoSceneCanvas : IllustrationCanvas;
  return (
    <div className="wb-illustration" data-cs-scene={scene} data-cs-page={stepIndex}>
      <Canvas label={page.label}>{page.render(paused, onSelectLesson)}</Canvas>
    </div>
  );
}
