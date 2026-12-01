import { preface, prefacePages } from "./preface";
import type { TrackJourneyConfig } from "../types";
import type { VibePages } from "./bookTypes";
import { chapter as c01 } from "./chapters/human/ch01";
import { chapter as c02 } from "./chapters/human/ch02";
import { chapter as c03 } from "./chapters/human/ch03";
import { chapter as c04 } from "./chapters/human/ch04";
import { chapter as c05 } from "./chapters/human/ch05";
import { chapter as c06 } from "./chapters/human/ch06";
import { chapter as c07 } from "./chapters/human/ch07";
import { chapter as c08 } from "./chapters/human/ch08";
import { chapter as c09 } from "./chapters/human/ch09";
import { chapter as c10 } from "./chapters/human/ch10";
import { chapter as c11 } from "./chapters/human/ch11";
import { chapter as c12 } from "./chapters/human/ch12";
import { chapter as c13 } from "./chapters/human/ch13";
import { chapter as c14 } from "./chapters/human/ch14";
import { chapter as c15 } from "./chapters/human/ch15";
import { chapter as c16 } from "./chapters/human/ch16";
const modules = [
  c01,
  c02,
  c03,
  c04,
  c05,
  c06,
  c07,
  c08,
  c09,
  c10,
  c11,
  c12,
  c13,
  c14,
  c15,
  c16,
];
export const pages: VibePages = Object.assign(
  {},
  ...modules.map((m) => m.pages),
  prefacePages,
);
export const vibeJourney: TrackJourneyConfig = {
  id: "vibe-coding",
  name: "图解 Vibe Coding",
  theme: {
    accent: "#c6a65e",
    accentSoft: "#f7f0dc",
    accentMid: "#e4d29e",
    accentInk: "#654e26",
    tabFill: "#ead7a3",
    tabRest: "rgba(198,166,94,.14)",
  },
  chapters: [
    { id: "vc-intro", title: "", swatch: "#d2b46b", lessons: [preface] },
    ...modules.map((m) => m.chapter),
  ],
};
