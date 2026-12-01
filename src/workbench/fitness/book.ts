import type { TrackJourneyConfig } from "../types";
import { chapters, pages as chapterPages } from "./registry";
import { lesson, pages as prefacePages } from "./preface";
export const journey: TrackJourneyConfig = {
  id: "fitness",
  name: "图解健身",
  theme: {
    accent: "#6a9e67",
    accentSoft: "#eaf3e8",
    accentMid: "#c2ddc0",
    accentInk: "#244723",
    tabFill: "#eaf3e8",
    tabRest: "#fffdf9",
  },
  chapters: [
    { id: "ft-preface", title: "前言", swatch: "#f5df98", lessons: [lesson] },
    ...chapters,
  ],
};
export const pages = { ...prefacePages, ...chapterPages };
