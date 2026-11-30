import { useCallback } from 'react';
import WorkbenchApp from './WorkbenchApp';
import { ComputerIllustration } from './ComputerIllustrations';
import { computerJourney } from './computerData';
import type { SceneRendererProps } from './types';

export default function ComputerWorkbench() {
  const renderScene = useCallback(
    ({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) =>
      scene.startsWith('cs-') ? (
        <ComputerIllustration
          scene={scene}
          stepIndex={stepIndex}
          paused={paused}
          onSelectLesson={onSelectLesson}
        />
      ) : null,
    [],
  );

  return <WorkbenchApp config={computerJourney} renderScene={renderScene} />;
}
