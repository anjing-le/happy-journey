import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import WorkbenchApp from './workbench/WorkbenchApp';
import LlmWorkbench from './workbench/llmWorkbench';

export function render() {
  return renderToStaticMarkup(<App />);
}

export function renderWorkbench() {
  return renderToStaticMarkup(<WorkbenchApp />);
}

export function renderLlmWorkbench() {
  return renderToStaticMarkup(<LlmWorkbench />);
}
