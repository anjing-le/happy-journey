import { useCallback } from "react";
import WorkbenchApp from "../WorkbenchApp";
import type { SceneRendererProps } from "../types";
import { IllustrationCanvas, IsoSceneCanvas } from "./shared";
import { journey, pages } from "./book";
export { pages } from "./book";
export function FoodScene({ scene, stepIndex, paused, onSelectLesson }: SceneRendererProps) {
  const page = pages[scene]?.[stepIndex];
  if (!page) return null;
  const Canvas = page.canvas === "iso" ? IsoSceneCanvas : IllustrationCanvas;
  return (
    <div className="wb-illustration food-scene" data-book-scene={scene} data-book-page={stepIndex}>
      <Canvas label={page.label}>{page.render(paused, onSelectLesson)}</Canvas>
    </div>
  );
}
export default function FoodWorkbench() {
  const renderScene = useCallback((props: SceneRendererProps) => <FoodScene {...props} />, []);
  return <WorkbenchApp config={journey} renderScene={renderScene} />;
}
