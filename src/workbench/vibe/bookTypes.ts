import type { ReactNode } from 'react';
import type { Chapter, Lesson } from '../types';
export type VibePage = {
    label: string;
    canvas?: '2d' | 'iso';
    render: (paused: boolean, select?: (id: string) => void) => ReactNode;
};
export type VibePages = Record<string, VibePage[]>;
export type VibeChapter = {
    chapter: Chapter;
    pages: VibePages;
};
// This registers metadata; every render function is authored in its chapter.
export function bind(lessons: Lesson[], views: ((step: number) => ReactNode)[]): VibePages { return Object.fromEntries(lessons.map((l, i) => [l.scene, l.steps.map((s, step) => ({ label: s.title, render: () => views[i](step) }))])); }
export function step(title: string, lead: string, label1: string, text1: string, label2: string, text2: string, takeaway: string, anchor: string) { return { title, lead, points: [{ label: label1, text: text1 }, { label: label2, text: text2 }], takeaway, anchor }; }
export function S(title: string, lead: string, takeaway: string, anchor: string, a: string, b: string) { const point = (s: string) => { const i = s.indexOf('：'); return { label: i < 0 ? '要点' : s.slice(0, i), text: i < 0 ? s : s.slice(i + 1) }; }; return { title, lead, points: [point(a), point(b)], takeaway, anchor }; }
