import type { ReactNode } from 'react';

export type StageSceneKind = string;

export type SceneRendererProps = {
  scene: StageSceneKind;
  stepIndex: number;
  paused: boolean;
  onSelectLesson?: (lessonId: string, stepIdx?: number) => void;
};

export type ComparisonBar = {
  label: string;
  valueText: string;
  /** 0..100 visual width */
  ratio: number;
  active?: boolean;
};

export type TakeawayPoint = {
  /** 2-5 char crisp tag, e.g. "Model", "适用条件", "核心代价" */
  label: string;
  /** Concise 1-line essence, <= 32 chars */
  text: string;
};

export type LessonStep = {
  /** Short next-step hint for the advance button */
  anchor: string;
  /** Crisp heading on the right panel */
  title: string;
  /** 1-sentence bold core takeaway (<= 34 chars) */
  lead: string;
  /** 2-4 structured key takeaway points (Grokking / Illustrated Book style) */
  points?: TakeawayPoint[];
  /** Optional 1-sentence bottom-line rule or pitfall warning */
  takeaway?: string;
  /** Legacy fallback paragraph */
  body?: string;
  /** Set true ONLY when this diagram genuinely uses motion/pulses; static diagrams omit or set false */
  animated?: boolean;
  /** Optional minimal code / formula snippet */
  code?: string;
  /** Optional proportional comparison bars */
  bars?: ComparisonBar[];
};

export type Lesson = {
  id: string;
  title: string;
  scene: StageSceneKind;
  /** Mark true for book/chapter overview roadmap tabs */
  isOverview?: boolean;
  /** Optional lesson-specific source link overriding chapter.sourceUrl */
  sourceUrl?: string;
  steps: LessonStep[];
};

export type Chapter = {
  id: string;
  title: string;
  swatch: string;
  /** Optional book part grouping header (e.g. "架构篇") */
  part?: string;
  /** Optional source reference link */
  sourceUrl?: string;
  /** Empty array renders as a quiet static syllabus item in the left TOC */
  lessons: Lesson[];
};

export type TrackJourneyConfig = {
  id: string;
  name: string;
  theme: {
    accent: string;
    accentSoft: string;
    accentMid: string;
    accentInk: string;
    tabFill: string;
    tabRest: string;
  };
  chapters: Chapter[];
};
