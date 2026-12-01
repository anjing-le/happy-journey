import { chapter as c01, pages as p01 } from "./chapters/ch01";
import { chapter as c02, pages as p02 } from "./chapters/ch02";
import { chapter as c03, pages as p03 } from "./chapters/ch03";
import { chapter as c04, pages as p04 } from "./chapters/ch04";
export const chapters = [c01, c02, c03, c04];
export const pages = { ...p01, ...p02, ...p03, ...p04 };
