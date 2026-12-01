import type { TrackJourneyConfig } from '../types';
import { chapters, pages as chapterPages } from './registry';
import { lesson, pages as prefacePages } from './preface';
export const journey: TrackJourneyConfig = {
  id:'music', name:'图解音乐',
  theme:{accent:'#916eac',accentSoft:'#f2edf9',accentMid:'#d5c7ea',accentInk:'#503467',tabFill:'#e8ddf2',tabRest:'#faf7fc'},
  chapters:[{id:'mu-preface',title:'前言',swatch:'#d5c7ea',lessons:[lesson]},...chapters],
};
export const pages = {...prefacePages,...chapterPages};
