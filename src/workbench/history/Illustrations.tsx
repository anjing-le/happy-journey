import type { SceneRendererProps } from '../types';
import { IllustrationCanvas } from './shared';
import { prefacePages } from './preface';
import { pages as chapter01 } from './chapters/ch01';
import { pages as chapter02 } from './chapters/ch02';
import { pages as chapter03 } from './chapters/ch03';
import { pages as chapter04 } from './chapters/ch04';
import { pages as chapter05 } from './chapters/ch05';
import { pages as chapter06 } from './chapters/ch06';
import { pages as chapter07 } from './chapters/ch07';
import { pages as chapter08 } from './chapters/ch08';
import { pages as chapter09 } from './chapters/ch09';
import { pages as chapter10 } from './chapters/ch10';
import { pages as chapter11 } from './chapters/ch11';
import { pages as chapter12 } from './chapters/ch12';

import { pages as chapter13 } from './chapters/ch13';
import { pages as chapter14 } from './chapters/ch14';
import { pages as chapter15 } from './chapters/ch15';

import { pages as chapter16 } from './chapters/ch16';
import { pages as chapter17 } from './chapters/ch17';
import { pages as chapter18 } from './chapters/ch18';

import './history.css';

const goldenPages = { ...prefacePages, ...chapter01, ...chapter02, ...chapter03, ...chapter04, ...chapter05, ...chapter06, ...chapter07, ...chapter08, ...chapter09, ...chapter10, ...chapter11, ...chapter12, ...chapter13, ...chapter14, ...chapter15, ...chapter16, ...chapter17, ...chapter18 };
export function HistoryScene({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps) {
  const page=goldenPages[scene]?.[stepIndex];
  return <div className="wb-illustration hi-scene" data-hi-scene={scene} data-hi-page={stepIndex}>
    <IllustrationCanvas label={page?.label??scene}>
      <g className="hi-golden">{page?.render(paused??false,onSelectLesson)}</g>
    </IllustrationCanvas>
  </div>;
}
