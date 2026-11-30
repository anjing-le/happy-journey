import type { TrackJourneyConfig } from '../types';
import { syllabus } from './catalog';
import { preface } from './preface';
import { lessons } from './chapters/saveData';
export const vibeJourney:TrackJourneyConfig={id:'vibe-coding',name:'Vibe Coding 图解',theme:{accent:'#c6a65e',accentSoft:'#f7f0dc',accentMid:'#e4d29e',accentInk:'#654e26',tabFill:'#ead7a3',tabRest:'rgba(198,166,94,.14)'},chapters:[{id:'vc-intro',title:'',swatch:'#d2b46b',lessons:[preface]},...syllabus.map((ch,i)=>({...ch,lessons:i===0?lessons:[]}))]};
