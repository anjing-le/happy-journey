import { chapter as c08, pages as p08 } from "./chapters/ch08";
import { chapter as c07, pages as p07 } from "./chapters/ch07";
import { chapter as c06, pages as p06 } from "./chapters/ch06";
import { chapter as c05, pages as p05 } from "./chapters/ch05";
import { chapter as c01, pages as p01 } from "./chapters/ch01";
import { chapter as c02, pages as p02 } from "./chapters/ch02";
import { chapter as c03, pages as p03 } from "./chapters/ch03";
import { chapter as c04, pages as p04 } from "./chapters/ch04";
export const chapters = [c01, c02, c03, c04, c05, c06, c07, c08];
export const pages = {
  ...p01,
  ...p02,
  ...p03,
  ...p04,
  ...p05,
  ...p06,
  ...p07,
  ...p08,
};
