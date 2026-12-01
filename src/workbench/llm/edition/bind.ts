import type { ReactNode } from "react";
import type { Lesson, LessonStep } from "../../types";
import type { IllustrationPages, SelectLesson } from "../shared";
export type Section = {
  id: string;
  title: string;
  steps: LessonStep[];
  draw: (s: number, select?: SelectLesson) => ReactNode;
  canvas?: "2d" | "iso";
};
export function bind(sections: Section[]) {
  const lessons: Lesson[] = sections.map((s) => ({
    id: s.id,
    title: s.title,
    scene: `llm-${s.id}`,
    isOverview: s.id.endsWith("-overview"),
    steps: s.steps,
  }));
  const pages: IllustrationPages = Object.fromEntries(
    sections.map((s) => [
      `llm-${s.id}`,
      s.steps.map((p, i) => ({
        label: p.title,
        canvas: s.canvas,
        render: (_paused: boolean, select?: SelectLesson) => s.draw(i, select),
      })),
    ]),
  );
  return { lessons, pages };
}
