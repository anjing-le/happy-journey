import { useCallback } from 'react';
import WorkbenchApp from './WorkbenchApp';
import { LlmIllustration } from './LlmIllustrations';
import { llmJourney } from './llmData';
import type { SceneRendererProps } from './types';
import './llm-illustrations.css';

export default function LlmWorkbench() {
  const renderScene = useCallback(
    ({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) =>
      scene.startsWith('llm-') ? (
        <LlmIllustration
          scene={scene}
          stepIndex={stepIndex}
          paused={paused}
          onSelectLesson={onSelectLesson}
        />
      ) : null,
    [],
  );

  return <WorkbenchApp config={llmJourney} renderScene={renderScene} />;
}
