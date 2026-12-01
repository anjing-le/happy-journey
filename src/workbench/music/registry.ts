import type { Chapter } from "../types";
import * as ch01 from "./chapters/ch01";
import * as ch02 from "./chapters/ch02";
import * as ch03 from "./chapters/ch03";
import * as ch04 from "./chapters/ch04";
import * as ch05 from "./chapters/ch05";
import * as ch06 from "./chapters/ch06";
import * as ch07 from "./chapters/ch07";
import * as ch08 from "./chapters/ch08";
export const chapters: Chapter[] = [
  ch01.chapter,
  ch02.chapter,
  ch03.chapter,
  ch04.chapter,
  ch05.chapter,
  ch06.chapter,
  ch07.chapter,
  ch08.chapter,
];
export const pages = {
  ...ch01.pages,
  ...ch02.pages,
  ...ch03.pages,
  ...ch04.pages,
  ...ch05.pages,
  ...ch06.pages,
  ...ch07.pages,
  ...ch08.pages,
};
