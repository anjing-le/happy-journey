import { useCallback } from "react";
import WorkbenchApp from "../WorkbenchApp";
import type { SceneRendererProps } from "../types";
import { IllustrationCanvas, IsoSceneCanvas } from "./shared";
import { journey, pages } from "./book";
import "./finance.css";
export function FinanceScene({
  scene,
  stepIndex,
  paused,
  onSelectLesson,
}: SceneRendererProps) {
  const p = pages[scene]?.[stepIndex];
  if (!p) return null;
  const Canvas = p.canvas === "iso" ? IsoSceneCanvas : IllustrationCanvas;
  return (
    <div
      className="wb-illustration finance-scene"
      data-book-scene={scene}
      data-book-page={stepIndex}
    >
      <Canvas label={p.label}>
        <g key={`${scene}-${stepIndex}`}>{p.render(paused, onSelectLesson)}</g>
      </Canvas>
    </div>
  );
}
export default function FinanceWorkbench() {
  const render = useCallback(
    (props: SceneRendererProps) => <FinanceScene {...props} />,
    [],
  );
  return <WorkbenchApp config={journey} renderScene={render} />;
}
