import { useCallback } from 'react';
import WorkbenchApp from '../WorkbenchApp';
import type { SceneRendererProps } from '../types';
import { journey, pages } from './book';
import { IllustrationCanvas, IsoSceneCanvas } from './shared';

export default function MusicWorkbench() {
  const renderScene = useCallback(({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps) => {
    const page = pages[scene]?.[stepIndex];
    if (!page) throw new Error(`Missing music page: ${scene}/${stepIndex}`);
    const Canvas = page.canvas === 'iso' ? IsoSceneCanvas : IllustrationCanvas;
    return <div className="wb-illustration music-scene" data-book-scene={scene} data-book-page={stepIndex}>
      <Canvas label={page.label}>{page.render(paused,onSelectLesson)}</Canvas>
    </div>;
  }, []);
  return <WorkbenchApp config={journey} renderScene={renderScene}/>;
}
