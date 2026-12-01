import { useCallback } from "react";
import WorkbenchApp from "../WorkbenchApp";
import type { SceneRendererProps } from "../types";
import { IllustrationCanvas, IsoSceneCanvas } from "./shared";
import { vibeJourney, pages } from "./book";
import "./vibe.css";
export { pages } from "./book";

export function VibeScene({
  scene,
  stepIndex,
  paused,
  onSelectLesson,
}: SceneRendererProps) {
  const page = pages[scene]?.[stepIndex];
  if (!page) return null;
  const Canvas = page.canvas === "iso" ? IsoSceneCanvas : IllustrationCanvas;
  return (
    <div
      className="wb-illustration vc-scene"
      data-vc-scene={scene}
      data-vc-page={stepIndex}
      onKeyDown={(event) => {
        const target = event.target as Element;
        if (
          target.closest("foreignObject") &&
          target.closest(
            "button, select, summary, [role=tab], [role=button]",
          ) &&
          [
            " ",
            "Enter",
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight",
          ].includes(event.key)
        ) {
          event.stopPropagation();
        }
      }}
    >
      <Canvas label={page.label}>
        <g key={`${scene}-${stepIndex}`}>
          {page.render(paused, onSelectLesson)}
        </g>
      </Canvas>
    </div>
  );
}

export default function VibeWorkbench() {
  const renderScene = useCallback(
    (props: SceneRendererProps) => <VibeScene {...props} />,
    [],
  );
  return <WorkbenchApp config={vibeJourney} renderScene={renderScene} />;
}
