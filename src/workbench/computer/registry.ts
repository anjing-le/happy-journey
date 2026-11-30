import type { Lesson } from '../types';
import type { IllustrationPages } from './shared';

export type ComputerChapterModule = {
  id: string;
  part: string;
  title: string;
  swatch: string;
  lessons: Lesson[];
  pages: IllustrationPages;
};

/** Register modular CS chapters (`src/workbench/computer/chapters/chXX.tsx`) here */
export const computerChapterModules: ComputerChapterModule[] = [];
