import { chapter as c1, pages as p1 } from "./chapters/ch01";
import { chapter as c2, pages as p2 } from "./chapters/ch02";
import { chapter as c3, pages as p3 } from "./chapters/ch03";
import { chapter as c4, pages as p4 } from "./chapters/ch04";
import { chapter as c5, pages as p5 } from "./chapters/ch05";
import { chapter as c6, pages as p6 } from "./chapters/ch06";
import { chapter as c7, pages as p7 } from "./chapters/ch07";
import { chapter as c8, pages as p8 } from "./chapters/ch08";
import type { Chapter } from "../types";
import type { IllustrationPages } from "./shared";
export const chapters: Chapter[] = [c1, c2, c3, c4, c5, c6, c7, c8];
export const pages: IllustrationPages = {
  ...p1,
  ...p2,
  ...p3,
  ...p4,
  ...p5,
  ...p6,
  ...p7,
  ...p8,
};
