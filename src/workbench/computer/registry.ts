import type { Lesson } from '../types';
import type { IllustrationPages } from './shared';

export type ComputerChapterModule = {
  id: string;
  part: string;
  title: string;
  swatch: string;
  lessons: Lesson[];
  pages: IllustrationPages;
};

import { chapter as ch01 } from './chapters/ch01';
import { chapter as ch02 } from './chapters/ch02';
import { chapter as ch03 } from './chapters/ch03';
import { chapter as ch04 } from './chapters/ch04';
import { chapter as ch05 } from './chapters/ch05';
import { chapter as ch06 } from './chapters/ch06';
import { chapter as ch07 } from './chapters/ch07';
import { chapter as ch08 } from './chapters/ch08';
import { chapter as ch09 } from './chapters/ch09';
import { chapter as ch10 } from './chapters/ch10';
import { chapter as ch11 } from './chapters/ch11';
import { chapter as ch12 } from './chapters/ch12';
import { chapter as ch13 } from './chapters/ch13';
import { chapter as ch14 } from './chapters/ch14';
import { chapter as ch15 } from './chapters/ch15';
import { chapter as ch16 } from './chapters/ch16';

export const computerChapterModules: ComputerChapterModule[] = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10, ch11, ch12, ch13, ch14, ch15, ch16];
