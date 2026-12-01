import fs from 'node:fs';import{spawn}from'node:child_process';import path from 'node:path';import{fileURLToPath}from'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../../..');
const dir=process.env.JOURNEY_QA_OUTPUT||'/tmp/journey-offline';
for(const track of ['computer']){const html=fs.readFileSync(`${root}/dist/${track}/index.html`,'utf8').replace(/(["'])\/(?:happy-journey\/)?assets\//g,`$1file://${root}/dist/assets/`);fs.writeFileSync(`${dir}/${track}-app.html`,html);}
const pages=JSON.parse(fs.readFileSync(dir+'/pages.json'));
const proc=spawn(process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--disable-gpu','--no-first-run','--remote-debugging-port=9351','--user-data-dir=/tmp/journey-full-app-chrome-'+process.pid,'--allow-file-access-from-files','about:blank'],{stdio:'ignore'});
let endpoints;for(let i=0;i<80;i++){try{endpoints=await(await fetch('http://127.0.0.1:9351/json')).json();break}catch{await new Promise(r=>setTimeout(r,100))}}
const ws=new WebSocket(endpoints.find(p=>p.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;const pending=new Map();ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id){pending.get(d.id)?.(d);pending.delete(d.id)}};const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,d=>d.error?reject(d.error):resolve(d.result));ws.send(JSON.stringify({id,method,params}))});const ev=async expression=>{const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.text);return result.result.value};const frame=()=>ev('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');
await send('Page.enable');await send('Runtime.enable');const errors=[];ws.addEventListener('message',e=>{const d=JSON.parse(e.data);if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails)});
const issues=[],samples=[];let tested=0,guideClicks=0;
for(const track of ['computer'])for(const viewport of [{width:1440,height:900},{width:860,height:720}]){
 const route=track==='llm'?'ai-agent':'computer';await send('Emulation.setDeviceMetricsOverride',{...viewport,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:`file://${dir}/${route}-app.html`});await new Promise(r=>setTimeout(r,400));
 await ev(`localStorage.removeItem('happy-journey:${route}:v6')`);await send('Page.reload');await new Promise(r=>setTimeout(r,400));
 const trackPages=pages.filter(p=>p.track===track),lessons=[...new Set(trackPages.map(p=>p.lessonId))];
 for(const id of (process.env.JOURNEY_QA_SMOKE==='1'?lessons.slice(0,1):lessons)){
  const group=trackPages.filter(p=>p.lessonId===id),first=group[0];
  if(first.chapter>0){await ev(`(()=>{const b=document.querySelectorAll('.wb-chapter__head--btn')[${first.chapter-1}];if(b?.getAttribute('aria-expanded')!=='true')b?.click();})()`);await frame();}
  const clicked=await ev(`(()=>{const b=[...document.querySelectorAll('.wb-tab')].find(b=>b.querySelector('.wb-tab__title')?.textContent===${JSON.stringify(first.lessonTitle)});b?.click();return !!b;})()`);await frame();
  if(!clicked){issues.push({track,viewport,lesson:id,kind:'missing-tab'});continue;}
  for(const p of group){
   const state=await ev(`(()=>{const el=document.querySelector('.wb-illustration[data-cs-scene],.llm-illustration[data-llm-scene]');const attr=el?.getAttribute('data-cs-scene')??el?.getAttribute('data-llm-scene');const index=el?.getAttribute('data-cs-page')??el?.getAttribute('data-llm-page');const truncated=[...document.querySelectorAll('.wb-tab__title,.wb-chapter__title,.wb-btn-next,pre')].filter(e=>e.getBoundingClientRect().width>0&&e.scrollWidth>e.clientWidth+1).map(e=>({text:e.textContent,scroll:e.scrollWidth,width:e.clientWidth}));return {scene:attr,index:Number(index),truncated,external:[...document.querySelectorAll('a[href]')].map(a=>a.href).filter(h=>/^https?:/.test(h)),bodyWidth:document.body.scrollWidth};})()`);
   tested++;if(state.scene!==p.scene||state.index!==p.index)issues.push({track,viewport,lesson:id,expected:[p.scene,p.index],actual:state,kind:'navigation'});
   if(state.truncated.length||state.external.length||state.bodyWidth>viewport.width+1)issues.push({track,viewport,lesson:id,index:p.index,kind:'layout',state});
   if(p.index===1&&(first.chapter===0||first.chapter%4===0)){const shot=await send('Page.captureScreenshot',{format:'png'});const file=`${dir}/full-${route}-${first.chapter}-${viewport.width}.png`;fs.writeFileSync(file,Buffer.from(shot.data,'base64'));samples.push(file);}
   if(p.index<group.length-1){await ev(`document.querySelector('.wb-btn-next')?.click()`);await frame();}
  }
  if(group.at(-1).clicks.length){const target=group.at(-1).clicks[0];const clicked=await ev(`(()=>{const b=document.querySelector('svg [role="button"]');b?.dispatchEvent(new MouseEvent('click',{bubbles:true}));return !!b})()`);await frame();if(clicked){guideClicks++;const selected=await ev(`document.querySelector('.wb-tab--active .wb-tab__title')?.textContent`);const expected=trackPages.find(p=>p.lessonId===target)?.lessonTitle;if(selected!==expected)issues.push({track,viewport,lesson:id,kind:'guide-click',selected,expected});}}
 }
}
const wheels=[];
for(const viewport of [{width:1440,height:900},{width:860,height:720}]){
 await send('Emulation.setDeviceMetricsOverride',{...viewport,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:`file://${dir}/computer-app.html`});await new Promise(r=>setTimeout(r,400));
 for(const chapter of [2,8,16]){
  const p=pages.find(p=>p.chapter===chapter&&p.index===0&&!p.lessonId.endsWith('-guide')&&!p.lessonId.endsWith('-index'));
  await ev(`(()=>{const b=document.querySelectorAll('.wb-chapter__head--btn')[${chapter-1}];if(b?.getAttribute('aria-expanded')!=='true')b?.click()})()`);await frame();
  await ev(`(()=>{const b=[...document.querySelectorAll('.wb-tab')].find(b=>b.querySelector('.wb-tab__title')?.textContent===${JSON.stringify(p.lessonTitle)});b?.click()})()`);await new Promise(r=>setTimeout(r,400));
  const point=await ev(`(()=>{const r=document.querySelector('.wb-illustration').getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)}})()`);
  for(let k=0;k<4;k++){await send('Input.dispatchMouseEvent',{type:'mouseWheel',...point,deltaX:0,deltaY:60});await new Promise(r=>setTimeout(r,20));}await new Promise(r=>setTimeout(r,600));
  const forward=await ev(`Number(document.querySelector('[data-cs-page]').dataset.csPage)`);
  for(let k=0;k<4;k++){await send('Input.dispatchMouseEvent',{type:'mouseWheel',...point,deltaX:0,deltaY:-60});await new Promise(r=>setTimeout(r,20));}await new Promise(r=>setTimeout(r,600));
  const backward=await ev(`Number(document.querySelector('[data-cs-page]').dataset.csPage)`);
  wheels.push({viewport,chapter,forward,backward});if(forward!==1||backward!==0)issues.push({kind:'wheel',viewport,chapter,forward,backward});
 }
}
fs.writeFileSync(dir+(process.env.JOURNEY_QA_SMOKE==='1'?'/smoke-qa.json':'/full-app-qa.json'),JSON.stringify({tested,guideClicks,wheels,issues,errors,samples},null,2));console.log(JSON.stringify({tested,guideClicks,wheelChecks:wheels.length,issues:issues.length,errors}));ws.close();proc.kill();
process.exitCode=issues.length||errors.length?1:0;
