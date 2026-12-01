import type { TrackJourneyConfig } from "../types";
import { chapters, pages as chapterPages } from "./registry";
import { lesson, pages as prefacePages } from "./preface";
export const pages = { ...prefacePages, ...chapterPages };
export const journey: TrackJourneyConfig = {
  id: "food",
  name: "图解美食",
  theme: {
    accent: "#b18d42",
    accentSoft: "#faf0d9",
    accentMid: "#e4cb91",
    accentInk: "#654d25",
    tabFill: "#f0dba8",
    tabRest: "rgba(177,141,66,.14)",
  },
  chapters: [{ id: "fd-intro", title: "", swatch: "#e4cb91", lessons: [lesson] }, ...chapters],
};
