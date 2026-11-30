import { readFile, writeFile, rm } from 'node:fs/promises';

const { render, renderWorkbench, renderLlmWorkbench } = await import('../.ssr/entry-server.js');

const homeHtmlPath = new URL('../dist/index.html', import.meta.url);
const homeHtml = await readFile(homeHtmlPath, 'utf8');
if (!homeHtml.includes('<!--app-html-->')) throw new Error('Prerender marker missing in index.html');
await writeFile(homeHtmlPath, homeHtml.replace('<!--app-html-->', render()));

const computerHtmlPath = new URL('../dist/computer/index.html', import.meta.url);
const computerHtml = await readFile(computerHtmlPath, 'utf8');
if (!computerHtml.includes('<!--workbench-html-->')) throw new Error('Prerender marker missing in computer/index.html');
await writeFile(computerHtmlPath, computerHtml.replace('<!--workbench-html-->', renderWorkbench()));

const llmHtmlPath = new URL('../dist/llm/index.html', import.meta.url);
const llmHtml = await readFile(llmHtmlPath, 'utf8');
if (!llmHtml.includes('<!--llm-html-->')) throw new Error('Prerender marker missing in llm/index.html');
await writeFile(llmHtmlPath, llmHtml.replace('<!--llm-html-->', renderLlmWorkbench()));

await rm(new URL('../.ssr/', import.meta.url), { recursive: true, force: true });
