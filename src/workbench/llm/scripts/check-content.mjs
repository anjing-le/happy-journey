import {createServer} from 'vite';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const server=await createServer({server:{middlewareMode:true}});
try{
 const {chapterModules}=await server.ssrLoadModule('/src/workbench/llm/registry.ts');
 const {pages:prefacePages}=await server.ssrLoadModule('/src/workbench/llm/preface.tsx');
 const {llmJourney}=await server.ssrLoadModule('/src/workbench/llmData.ts');
 const pages=Object.assign({},prefacePages,...chapterModules.map(m=>m.pages));
 const {llmFrontMatterSources}=await server.ssrLoadModule('/src/workbench/llmIndex.ts');
 const {llmChapterSource}=await server.ssrLoadModule('/src/workbench/llm/chapters/ch01.tsx');
 const errors=[],ids=new Set(),coverage=new Set([...Object.values(llmFrontMatterSources),llmChapterSource.url]),chapters=[];
 for(const m of chapterModules){
  const path=`src/workbench/llm/chapters/ch${String(m.number).padStart(2,'0')}.tsx`;
  const n=fs.readFileSync(path,'utf8').split('\n').length;
  if(m.number>1&&m.lessons.reduce((n,l)=>n+l.steps.length,0)<15)errors.push(`${m.number}: below chapter page baseline`);
  if(n<350||n>750)errors.push(`${m.number}: file length ${n}`);
  const mod=await server.ssrLoadModule('/'+path);
  for(const url of mod.sourceUrls||[])coverage.add(url);
  if(!m.lessons[0].isOverview)errors.push(`${m.number}: missing overview`);
  chapters.push({number:m.number,lessons:m.lessons.length,pages:m.lessons.reduce((n,l)=>n+l.steps.length,0),lines:n});
 }
 for(const c of llmJourney.chapters)for(const l of c.lessons){
  if(ids.has(l.id))errors.push(`duplicate ${l.id}`);ids.add(l.id);
  if(l.sourceUrl)coverage.add(l.sourceUrl.split('#')[0]);
  if(pages[l.scene]?.length!==l.steps.length)errors.push(`${l.id}: pages/steps mismatch`);
  for(const [i,s] of l.steps.entries()){
   const at=`${l.id}/${i}`;
   if(s.lead.length>34)errors.push(`${at}: lead ${s.lead.length}`);
   if(s.anchor.length>6)errors.push(`${at}: anchor ${s.anchor}`);
   if(s.takeaway?.length>38)errors.push(`${at}: takeaway ${s.takeaway.length}`);
   if(s.body)errors.push(`${at}: prose body`);
   if(!s.points||s.points.length<2||s.points.length>4)errors.push(`${at}: points count`);
   for(const p of s.points||[])if(p.text.length>32)errors.push(`${at}: point ${p.text.length}`);
  }
 }
 const catalog=JSON.parse(fs.readFileSync('src/workbench/llm/sources/catalog.json','utf8'));
 const urls=Array.isArray(catalog)?catalog.map(x=>typeof x==='string'?x:x.url):Object.keys(catalog);
 for(const entry of catalog){
  const data=JSON.parse(fs.readFileSync('src/workbench/llm/sources/'+entry.file,'utf8'));
  const hash=createHash('sha256').update(data.text).digest('hex');
  if(hash!==entry.sha256||data.sha256!==hash||data.url!==entry.url)errors.push('Source integrity: '+entry.url);
 }
 const absent=urls.filter(u=>!coverage.has(u));
 const primary=new Set(llmJourney.chapters.flatMap(c=>c.lessons.map(l=>(l.sourceUrl||c.sourceUrl||'').split('#')[0])));
 const unlinkedCases=urls.filter(u=>u.includes('/cases/')&&u.endsWith('.html')&&!primary.has(u));
 if(process.env.LLM_FULL==='1'){
  if(chapterModules.length!==30||new Set(chapterModules.map(m=>m.number)).size!==30)errors.push('Incomplete chapter registry');
  if(absent.length)errors.push('Unmapped source documents: '+absent.length);
  if(unlinkedCases.length)errors.push('Cases without direct lesson source links: '+unlinkedCases.length);
 }
 console.log(JSON.stringify({chapters,totalPages:chapters.reduce((n,c)=>n+c.pages,3),errors,sourceCoverage:coverage.size,unmapped:absent,unlinkedCases},null,2));
 process.exitCode=errors.length?1:0;
} finally {await server.close();}
