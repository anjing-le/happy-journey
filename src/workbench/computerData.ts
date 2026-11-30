import type { TrackJourneyConfig } from './types';
import { computerChapterModules } from './computer/registry';
import { computerOverview } from './computer/preface';

export const computerJourney:TrackJourneyConfig={
  id:'computer',
  name:'图解计算机基础',
  theme: {
    accent: '#78aed3',
    accentSoft: '#e4eff7',
    accentMid: '#abd0ea',
    accentInk: '#234763',
    tabFill: '#bdd7eb',
    tabRest: 'rgba(155, 190, 219, 0.16)',
  },
  chapters:[{id:'cs-preface',title:'',swatch:'#93b5cc',lessons:[computerOverview]},...computerChapterModules.map(({pages: _pages,...chapter})=>chapter)],
};
