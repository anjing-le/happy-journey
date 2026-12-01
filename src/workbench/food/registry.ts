import type { Chapter } from "../types";
import type { IllustrationPages } from "./shared";
import { chapter as c1, pages as p1 } from "./chapters/ch01";
import { chapter as c2, pages as p2 } from "./chapters/ch02";
import { chapter as c3, pages as p3 } from "./chapters/ch03";
import { chapter as c4, pages as p4 } from "./chapters/ch04";
export const chapters: Chapter[] = [c1, c2, c3, c4];
export const pages: IllustrationPages = { ...p1, ...p2, ...p3, ...p4 };
