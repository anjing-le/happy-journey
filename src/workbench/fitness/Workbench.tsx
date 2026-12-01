import { useCallback } from "react";
import WorkbenchApp from "../WorkbenchApp";
import type { SceneRendererProps } from "../types";
import { journey, pages } from "./book";
import { IllustrationCanvas, IsoSceneCanvas } from "./shared";
export default function FitnessWorkbench() {
  const renderScene = useCallback(
    ({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) => {
      const page = pages[scene]?.[stepIndex];
      if (!page) return null;
      const Canvas =
        page.canvas === "iso" ? IsoSceneCanvas : IllustrationCanvas;
      return (
        <div
          className="wb-illustration fitness-scene"
          data-book-scene={scene}
          data-book-page={stepIndex}
        >
          <style>{`.fitness-scene text[font-size="11"],.fitness-scene text[font-size="10.5"],.fitness-scene text[font-size="10.8"],.fitness-scene text[font-size="11.2"]{font-size:11.5px}.fitness-scene path[marker-end]{filter:none}`}</style>
          <Canvas label={page.label}>
            {page.render(paused, onSelectLesson)}
          </Canvas>
        </div>
      );
    },
    [],
  );
  return <WorkbenchApp config={journey} renderScene={renderScene} />;
}
