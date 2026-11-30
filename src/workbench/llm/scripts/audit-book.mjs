import {spawn} from 'node:child_process';
import fs from 'node:fs/promises';
import {createServer} from 'vite';
import {createHash} from 'node:crypto';
import path from 'node:path';
const output=process.env.LLM_QA_OUT||'/tmp/llm-book-qa';
const only=process.env.LLM_QA_CHAPTERS?.split(',').map(Number);
const server=await createServer({server:{middlewareMode:true}});
let lessons,allLessons;
try {
 const {llmJourney}=await server.ssrLoadModule('/src/workbench/llmData.ts');
 allLessons=llmJourney.chapters.flatMap((c,index)=>c.lessons.map(l=>({...l,chapter:index})));
 lessons=allLessons.filter(l=>!only||only.includes(l.chapter));
} finally {await server.close();}
const geometry=await fs.readFile(new URL('./geometry-check.js',import.meta.url),'utf8');
await fs.mkdir(output,{recursive:true});
const sourceFiles=await fs.readdir('src/workbench/llm',{recursive:true});
const hash=createHash('sha256');
for(const name of sourceFiles.filter(n=>n.endsWith('.tsx')||n==='registry.ts').sort())hash.update(await fs.readFile(path.join('src/workbench/llm',name)));
for(const name of ['llmData.ts','llmIndex.ts','LlmIllustrations.tsx'])hash.update(await fs.readFile('src/workbench/'+name));
const fingerprint=hash.digest('hex');
const port=Number(process.env.LLM_QA_PORT||9438);
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--no-first-run',`--remote-debugging-port=${port}`,`--user-data-dir=${output}/profile`,'about:blank'],{stdio:'ignore'});
const wait=ms=>new Promise(r=>setTimeout(r,ms));let ws;const results=[],exceptions=[],links=[];
if(process.env.LLM_QA_RESUME==='1'){
 try{const old=JSON.parse(await fs.readFile(`${output}/checkpoint.json`,'utf8'));
  if(old.fingerprint!==fingerprint)throw Error('Content changed; use a fresh audit directory');
  results.push(...old.results);exceptions.push(...old.exceptions);links.push(...old.links);
 }catch(e){if(e.code!=='ENOENT')throw e;}
}
try{
 let target;
 for(let i=0;i<100;i++){try{target=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');if(target)break;}catch{}await wait(100);}
 ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));
 let seq=0;const calls=new Map();ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&calls.has(m.id)){calls.get(m.id)(m);calls.delete(m.id);}if(m.method==='Runtime.exceptionThrown')exceptions.push(m.params);});
 const call=(method,params={})=>new Promise(resolve=>{const id=++seq;calls.set(id,resolve);ws.send(JSON.stringify({id,method,params}));});
 const evaluate=async expression=>{
  for(let attempt=0;attempt<80;attempt++){
   const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
   if(r.error){
    if(/context|navigat|reload/i.test(r.error.message)){await wait(25);continue;}
    throw Error(JSON.stringify(r.error));
   }
   if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));
   return r.result?.result?.value;
  }
  throw Error('Browser context unavailable after reload');
 };
 const waitFor=async expression=>{for(let i=0;i<160;i++){if(await evaluate(expression))return;await wait(25);}throw Error('Page readiness timeout: '+expression);};
 await call('Runtime.enable');await call('Page.enable');await call('Page.navigate',{url:'http://127.0.0.1:4187/ai-agent/'});await waitFor("Boolean(document.querySelector('.llm-illustration'))");
 const key=await evaluate("Object.keys(localStorage).find(k=>k.includes('llm'))");
 if(!key)throw Error('Missing journey state key');
 for(const [width,height] of [[1440,900],[860,720]]){
  await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  for(const lesson of lessons){
   if(lesson.steps.every((_,step)=>results.some(r=>r.width===width&&r.lesson===lesson.id&&r.step===step)))continue;
   await evaluate(`localStorage.setItem(${JSON.stringify(key)},JSON.stringify({lessonId:${JSON.stringify(lesson.id)},stepIndex:0}))`);
   await call('Page.reload');await waitFor(`document.querySelector('.llm-illustration')?.dataset.llmScene===${JSON.stringify(lesson.scene)}&&document.querySelector('.llm-illustration')?.dataset.llmPage==='0'`);
   for(let step=0;step<lesson.steps.length;step++){
    await evaluate(`document.querySelectorAll('.wb-segment')[${step}]?.click()`);await waitFor(`document.querySelector('.llm-illustration')?.dataset.llmPage===${JSON.stringify(String(step))}`);await wait(20);
    const result=await evaluate(geometry);
    if(result.scene!==lesson.scene||result.step!==step)throw Error(`Wrong page: ${lesson.id}/${step}: ${result.scene}/${result.step}`);
    result.motionMismatch=Boolean(lesson.steps[step].animated)!==Boolean(result.motions);
    result.expectedControls=Boolean(lesson.steps[step].animated);
    const filename=`${width}-${lesson.id}-${step}.png`;
    if(process.env.LLM_QA_SHOTS!=='0'){
     const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await fs.writeFile(`${output}/${filename}`,Buffer.from(shot.result.data,'base64'));
    }
    results.push({width,height,lesson:lesson.id,step,file:filename,...result});
    const clickable=await evaluate("[...document.querySelectorAll('.llm-illustration g[role=button]')].map((g,i)=>({index:i,label:g.textContent}))");
    for(const card of clickable){
     // A DOM click invokes React's actual handler, including all onSelectLesson bindings.
     await evaluate(`document.querySelectorAll('.llm-illustration g[role=button]')[${card.index}].dispatchEvent(new MouseEvent('click',{bubbles:true}))`);await waitFor(`Boolean(document.querySelector('.llm-illustration')?.dataset.llmScene)&&document.querySelector('.llm-illustration')?.dataset.llmScene!==${JSON.stringify(lesson.scene)}`);
     const target=await evaluate("document.querySelector('.llm-illustration')?.dataset.llmScene");
     const validTarget=allLessons.find(l=>l.scene===target);
     links.push({width,lesson:lesson.id,step,label:card.label,target,targetLesson:validTarget?.id,pass:Boolean(target&&target!==lesson.scene&&validTarget&&(lesson.chapter===0||validTarget.chapter===lesson.chapter))});
     await evaluate(`localStorage.setItem(${JSON.stringify(key)},JSON.stringify({lessonId:${JSON.stringify(lesson.id)},stepIndex:${step}}))`);
     await call('Page.reload');await waitFor(`document.querySelector('.llm-illustration')?.dataset.llmScene===${JSON.stringify(lesson.scene)}&&document.querySelector('.llm-illustration')?.dataset.llmPage===${JSON.stringify(String(step))}`);
    }
   }
   await fs.writeFile(`${output}/checkpoint.json`,JSON.stringify({fingerprint,results,exceptions,links}));
   console.log(JSON.stringify({width,lesson:lesson.id,pages:lesson.steps.length}));
  }
 }
 const issues=results.filter(r=>r.shapeClipped.length||r.overflow.length||r.ellipsis.length||!r.buttonFits||r.symbols.length||r.symbolSpacing.length||!r.badgeOrder||r.motionMismatch||r.controls!==(r.expectedControls?2:0)||r.overlaps.length||r.textClipped.length||r.cardIssues.length||r.cardOverlaps.length||r.arrowText.length||r.badgeCards.length||r.labelsOverCards.length||!r.docFits);
 await fs.writeFile(`${output}/report.json`,JSON.stringify({fingerprint,frames:results.length,results,issues,exceptions,links},null,2));
 console.log(JSON.stringify({frames:results.length,issues:issues.length,exceptions:exceptions.length,links:links.length,brokenLinks:links.filter(l=>!l.pass)}));
 if(issues.length||exceptions.length||links.some(l=>!l.pass))process.exitCode=1;
}finally{ws?.close();chrome.kill();}
