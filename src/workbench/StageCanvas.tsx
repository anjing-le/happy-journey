import { memo, type ReactNode } from 'react';
import type { SceneRendererProps, StageSceneKind } from './types';

export const StageCanvas = memo(function StageCanvas({
  scene,
  stepIndex,
  paused,
  replaySeed,
  scaleOverride,
  onSelectLesson,
  renderScene,
}: {
  scene: StageSceneKind;
  stepIndex: number;
  paused: boolean;
  replaySeed: number;
  scaleOverride: number | null;
  onSelectLesson?: (lessonId: string, stepIdx?: number) => void;
  renderScene?: (props: SceneRendererProps) => ReactNode;
}) {
  return (
    <div key={replaySeed} className="stage-canvas-wrap">
      {renderScene ? renderScene({ scene, stepIndex, paused, onSelectLesson }) : null}
    </div>
  );
});
