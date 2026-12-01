import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import ComputerWorkbench from './workbench/computerWorkbench';
import LlmWorkbench from './workbench/llmWorkbench';
import VibeWorkbench from './workbench/vibe/Workbench';
import HistoryWorkbench from './workbench/history/Workbench';
import FinanceWorkbench from './workbench/finance/Workbench';
import FitnessWorkbench from './workbench/fitness/Workbench';
import FoodWorkbench from './workbench/food/Workbench';
import MusicWorkbench from './workbench/music/Workbench';

export function render() {
  return renderToStaticMarkup(<App />);
}

export function renderWorkbench() {
  return renderToStaticMarkup(<ComputerWorkbench />);
}

export function renderLlmWorkbench() {
  return renderToStaticMarkup(<LlmWorkbench />);
}

export function renderVibeWorkbench(){return renderToStaticMarkup(<VibeWorkbench/>);}
export function renderHistoryWorkbench(){return renderToStaticMarkup(<HistoryWorkbench/>);}
export function renderFinanceWorkbench(){return renderToStaticMarkup(<FinanceWorkbench/>);}
export function renderFitnessWorkbench(){return renderToStaticMarkup(<FitnessWorkbench/>);}

export function renderFoodWorkbench(){return renderToStaticMarkup(<FoodWorkbench/>);}
export function renderMusicWorkbench(){return renderToStaticMarkup(<MusicWorkbench/>);}
