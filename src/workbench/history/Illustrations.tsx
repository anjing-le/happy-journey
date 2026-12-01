import type { SceneRendererProps } from '../types';
import { IllustrationCanvas, Card } from './shared';
import { authoredChapters } from './data';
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

import { plates6 } from './Plates6';
import './history.css';

const goldenPages = { ...prefacePages, ...chapter01, ...chapter02, ...chapter03, ...chapter04, ...chapter05, ...chapter06, ...chapter07, ...chapter08, ...chapter09, ...chapter10, ...chapter11, ...chapter12, ...chapter13, ...chapter14, ...chapter15 };
// Chapters 16–18 retain their own existing drawings until their separate batches migrate.
const legacyPages = { ...plates6 };

export function HistoryScene({scene,stepIndex,paused,onSelectLesson}:SceneRendererProps) {
  const page=goldenPages[scene]?.[stepIndex];
  const guide=scene.startsWith('hi-guide-')?Number(scene.slice(9))-1:-1;
  const chapter=authoredChapters[guide];
  const body=page? page.render(paused??false,onSelectLesson)
    :chapter? <>
      <text x={52} y={49} fontSize={21} fontWeight={800}>{chapter.hook}</text>
      {chapter.doors.map((question,index)=><Card
        key={question}
        x={52} y={111+index*112} w={696} h={82}
        title={question}
        sub={chapter.sections[index].title}
        hue={(['yellow','sage','blue'] as const)[index]}
        onClick={()=>onSelectLesson?.(chapter.sections[index].id)}
      />)}
      <text x={400} y={476} textAnchor="middle" fontSize={13}>选一个问题，走进具体的人与物</text>
    </>:legacyPages[scene]?.(stepIndex);
  return <div className="wb-illustration hi-scene" data-hi-scene={scene} data-hi-page={stepIndex}>
    <IllustrationCanvas label={page?.label??chapter?.hook??scene}>
      <g className={page?'hi-golden':undefined}>{body}</g>
    </IllustrationCanvas>
  </div>;
}
