import { withGuide } from "./edition/guides";
import { lessons as ch01Lessons, pages as ch01Pages } from "./chapters/ch01";
import { lessons as ch02Lessons, pages as ch02Pages } from "./chapters/ch02";
import { lessons as ch03Lessons, pages as ch03Pages } from "./chapters/ch03";
import { lessons as ch04Lessons, pages as ch04Pages } from "./chapters/ch04";
import { lessons as ch05Lessons, pages as ch05Pages } from "./chapters/ch05";
import { lessons as ch06Lessons, pages as ch06Pages } from "./chapters/ch06";
import { lessons as ch07Lessons, pages as ch07Pages } from "./chapters/ch07";
import { lessons as ch08Lessons, pages as ch08Pages } from "./chapters/ch08";
import { lessons as ch09Lessons, pages as ch09Pages } from "./chapters/ch09";
import { lessons as ch10Lessons, pages as ch10Pages } from "./chapters/ch10";
import { lessons as ch11Lessons, pages as ch11Pages } from "./chapters/ch11";
import { lessons as ch12Lessons, pages as ch12Pages } from "./chapters/ch12";
import { lessons as ch13Lessons, pages as ch13Pages } from "./chapters/ch13";
import { lessons as ch14Lessons, pages as ch14Pages } from "./chapters/ch14";
import { lessons as ch15Lessons, pages as ch15Pages } from "./chapters/ch15";
import { lessons as ch16Lessons, pages as ch16Pages } from "./chapters/ch16";
import { lessons as ch17Lessons, pages as ch17Pages } from "./chapters/ch17";
import { lessons as ch18Lessons, pages as ch18Pages } from "./chapters/ch18";
import { lessons as ch19Lessons, pages as ch19Pages } from "./chapters/ch19";
import { lessons as ch20Lessons, pages as ch20Pages } from "./chapters/ch20";
import { lessons as ch21Lessons, pages as ch21Pages } from "./chapters/ch21";
import { lessons as ch22Lessons, pages as ch22Pages } from "./chapters/ch22";
import { lessons as ch23Lessons, pages as ch23Pages } from "./chapters/ch23";
import { lessons as ch24Lessons, pages as ch24Pages } from "./chapters/ch24";
import { lessons as ch25Lessons, pages as ch25Pages } from "./chapters/ch25";
import { lessons as ch26Lessons, pages as ch26Pages } from "./chapters/ch26";
import { lessons as ch27Lessons, pages as ch27Pages } from "./chapters/ch27";
import { lessons as ch28Lessons, pages as ch28Pages } from "./chapters/ch28";
import { lessons as ch29Lessons, pages as ch29Pages } from "./chapters/ch29";
import { lessons as ch30Lessons, pages as ch30Pages } from "./chapters/ch30";
const coreModules = [
  { number: 1, lessons: ch01Lessons, pages: ch01Pages },
  { number: 2, lessons: ch02Lessons, pages: ch02Pages },
  { number: 3, lessons: ch03Lessons, pages: ch03Pages },
  { number: 4, lessons: ch04Lessons, pages: ch04Pages },
  { number: 5, lessons: ch05Lessons, pages: ch05Pages },
  { number: 6, lessons: ch06Lessons, pages: ch06Pages },
  { number: 7, lessons: ch07Lessons, pages: ch07Pages },
  { number: 8, lessons: ch08Lessons, pages: ch08Pages },
  { number: 9, lessons: ch09Lessons, pages: ch09Pages },
  { number: 10, lessons: ch10Lessons, pages: ch10Pages },
  { number: 11, lessons: ch11Lessons, pages: ch11Pages },
  { number: 12, lessons: ch12Lessons, pages: ch12Pages },
  { number: 13, lessons: ch13Lessons, pages: ch13Pages },
  { number: 14, lessons: ch14Lessons, pages: ch14Pages },
  { number: 15, lessons: ch15Lessons, pages: ch15Pages },
  { number: 16, lessons: ch16Lessons, pages: ch16Pages },
  { number: 17, lessons: ch17Lessons, pages: ch17Pages },
  { number: 18, lessons: ch18Lessons, pages: ch18Pages },
  { number: 19, lessons: ch19Lessons, pages: ch19Pages },
  { number: 20, lessons: ch20Lessons, pages: ch20Pages },
  { number: 21, lessons: ch21Lessons, pages: ch21Pages },
  { number: 22, lessons: ch22Lessons, pages: ch22Pages },
  { number: 23, lessons: ch23Lessons, pages: ch23Pages },
  { number: 24, lessons: ch24Lessons, pages: ch24Pages },
  { number: 25, lessons: ch25Lessons, pages: ch25Pages },
  { number: 26, lessons: ch26Lessons, pages: ch26Pages },
  { number: 27, lessons: ch27Lessons, pages: ch27Pages },
  { number: 28, lessons: ch28Lessons, pages: ch28Pages },
  { number: 29, lessons: ch29Lessons, pages: ch29Pages },
  { number: 30, lessons: ch30Lessons, pages: ch30Pages },
];

export const chapterModules = coreModules.map(withGuide);
