import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import ComputerWorkbench from './workbench/computerWorkbench';
import LlmWorkbench from './workbench/llmWorkbench';

export function render() {
  return renderToStaticMarkup(<App />);
}

export function renderWorkbench() {
  return renderToStaticMarkup(<ComputerWorkbench />);
}

export function renderLlmWorkbench() {
  return renderToStaticMarkup(<LlmWorkbench />);
}
