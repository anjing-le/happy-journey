import {createServer} from 'vite';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';
// Reference hashes were captured from the original pre-split sealed source.
const before=JSON.parse(fs.readFileSync(new URL('../qa/sealed-baseline.json',import.meta.url),'utf8'));
const server=await createServer({server:{middlewareMode:true}});
try{
 const {llmJourney}=await server.ssrLoadModule('/src/workbench/llmData.ts');
 const {LlmIllustration}=await server.ssrLoadModule('/src/workbench/LlmIllustrations.tsx');
 const lessons=llmJourney.chapters.flatMap(c=>c.lessons);
 for(const l of before.lessons){
  const current=lessons.find(x=>x.id===l.id);
  const a=l.id==='llm-book-overview'?l.step:l;
  const b=l.id==='llm-book-overview'?current.steps[0]:current;
  if(JSON.stringify(a)!==JSON.stringify(b))throw Error('Sealed lesson changed: '+l.id);
 }
 for(const p of before.pages){
  const html=renderToStaticMarkup(createElement(LlmIllustration,{scene:p.scene,stepIndex:p.stepIndex,paused:false,onSelectLesson:()=>{}}));
  const hash=createHash('sha256').update(html).digest('hex');
  if(hash!==p.sha256)throw Error(`Sealed diagram changed: ${p.id}/${p.stepIndex}`);
 }
 console.log(`Sealed equivalence passed: ${before.lessons.length} lessons, ${before.pages.length} page DOMs identical.`);
}finally{await server.close()}
