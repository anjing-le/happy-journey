import type { TrackJourneyConfig } from "../types";
import { chapters, pages as chapterPages } from "./registry";
import { lesson, pages as prefacePages } from "./preface";
export const pages = { ...prefacePages, ...chapterPages };
export const journey: TrackJourneyConfig = {
  id: "finance",
  name: "图解金融",
  theme: {
    accent: "#a28d45",
    accentSoft: "#f7f3e4",
    accentMid: "#e7d99e",
    accentInk: "#655323",
    tabFill: "#e9dda9",
    tabRest: "rgba(162,141,69,.13)",
  },
  chapters: [
    { id: "fn-intro", title: "", swatch: "#c5ad62", lessons: [lesson] },
    ...chapters,
  ],
};
