import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import ComputerWorkbench from './workbench/computerWorkbench';
import LlmWorkbench from './workbench/llmWorkbench';
import VibeWorkbench from './workbench/vibe/Workbench';
import HistoryWorkbench from './workbench/history/Workbench';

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
