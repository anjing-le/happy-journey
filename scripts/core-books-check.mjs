import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=process.cwd(),require=createRequire(path.join(root,'package.json')),ts=require('typescript');
for(const ext of ['.ts','.tsx'])require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const tracks=require(root+'/src/content.ts').tracks,errors=[],reports=[],ids=new Set(),scenes=new Set();
for(const [name,prefix] of [['finance','fn-'],['music','mu-'],['food','fd-'],['fitness','ft-']]){
 const {journey,pages}=require(root+'/src/workbench/'+name+'/book.ts');
 let count=0,lessonCount=0;
 const track=tracks.find(t=>t.id===name),html=fs.readFileSync(root+'/'+name+'/index.html','utf8');
 if(journey.name!==track.seriesTitle||!html.includes('<title>'+journey.name+'</title>'))errors.push(name+': title mismatch');
 for(const c of journey.chapters){
  if(!c.lessons.length)errors.push(name+': empty visible chapter '+c.id);
  for(const l of c.lessons){
   lessonCount++;
   if(ids.has(l.id)||scenes.has(l.scene))errors.push(name+': duplicate lesson or scene '+l.id);
   ids.add(l.id);scenes.add(l.scene);
   if(!l.scene.startsWith(prefix)||pages[l.scene]?.length!==l.steps.length)errors.push(name+': page registration '+l.id);
   for(const [i,s]of l.steps.entries()){
    count++;const at=name+'/'+l.id+'/'+i;
    if(!s.lead||s.title===s.lead||[...s.lead].length>34)errors.push(at+': lead');
    if(!s.points||s.points.length<2||s.points.length>4||!s.takeaway||s.body)errors.push(at+': summary structure');
    if([...s.anchor].length<4||[...s.anchor].length>7)errors.push(at+': anchor '+s.anchor);
    if(/原文|原书|原站|白皮书|本站|教学模拟|生产实测|机制演示/.test(JSON.stringify(s)))errors.push(at+': source/disclaimer copy');
    if(typeof pages[l.scene]?.[i]?.render!=='function')errors.push(at+': renderer');
   }
  }
 }
 const files=fs.readdirSync(root+'/src/workbench/'+name,{recursive:true});
 if(files.some(f=>/(^|\/)ink\.tsx$/i.test(f)))errors.push(name+': private ink');
 const parts=new Set(journey.chapters.map(c=>c.part).filter(Boolean)).size;
 if(track.scope!==`${parts ? parts+' 篇 · ' : ''}${journey.chapters.length-1} 章`)errors.push(name+': shelf scope mismatch');
 reports.push({book:name,parts,chapters:journey.chapters.length-1,lessons:lessonCount,pages:count});
}
const baseline='76e8a2a197d883c70f756df2dafcc7ffa96ea2a6';
const protectedPaths=['AGENTS.md','src/style.css','src/workbench/WorkbenchApp.tsx','src/workbench/workbench.css','src/workbench/StageCanvas.tsx','src/workbench/IllustrationPrimitives.tsx','src/workbench/IsoPrimitives.tsx','src/workbench/llm','src/workbench/llmData.ts','src/workbench/LlmIllustrations.tsx','src/workbench/computer','src/workbench/computerData.ts','src/workbench/ComputerIllustrations.tsx','src/workbench/vibe','src/workbench/history'];
const changedProtected=execFileSync('git',['diff','--name-only',baseline,'--',...protectedPaths],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
if(changedProtected.length)errors.push('protected changes: '+changedProtected.join(', '));
const countsFingerprint=createHash('sha256').update(JSON.stringify(reports)).digest('hex');
const report={baseline,books:reports,totalPages:reports.reduce((n,b)=>n+b.pages,0),titleMatches:true,changedProtected,countsFingerprint,errors};
if(process.env.CORE_CONTENT_REPORT)fs.writeFileSync(process.env.CORE_CONTENT_REPORT,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));process.exitCode=errors.length?1:0;
