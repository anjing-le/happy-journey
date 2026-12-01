const path=require('node:path');
const ts=require('typescript');
const fs=require('node:fs');const root=path.resolve(__dirname,'../../../..')+'/';
for(const ext of ['.tsx','.ts'])require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const React=require(root+'node_modules/react'),{renderToStaticMarkup}=require(root+'node_modules/react-dom/server');
const allowed=process.argv[2]||'all'; const output=process.env.JOURNEY_QA_OUTPUT||'/tmp/journey-offline';fs.mkdirSync(output,{recursive:true});let all=[],stats=[],errors=[];
for(const track of ['computer']) {
 const shared=require(root+`src/workbench/${track}/shared.tsx`);
 const reg=require(root+`src/workbench/${track}/registry.ts`);
 const pre=require(root+`src/workbench/${track}/preface.tsx`);
 const mods=[{number:0,id:'preface',lessons:[pre.computerOverview||pre.llmBookOverview],pages:pre.pages},...(reg.computerChapterModules||reg.chapterModules)];
 const ids=new Set(mods.flatMap(m=>m.lessons.map(l=>l.id)));
 for(const [chapter,m] of mods.entries()) {
  if(allowed==='parent'&&!(track==='computer'&&(chapter===0||chapter>=9)||track==='llm'&&chapter===0))continue;
  let iso=0,total=0;for(const l of m.lessons)for(const [i,step]of l.steps.entries()){
   const p=m.pages[l.scene]?.[i];if(!p){errors.push({track,chapter,scene:l.scene,index:i,kind:'missing'});continue;}
   const clicks=[];
   const walk=e=>{if(!e||typeof e!=='object')return;if(Array.isArray(e)){e.forEach(walk);return;}if(typeof e.type==='function'){walk(e.type(e.props));return;}if(e.props){if(e.props.onClick){e.props.onClick();}walk(e.props.children);}};
   try{walk(p.render(true,(id)=>clicks.push(id)));}catch(error){errors.push({track,chapter,kind:'callback-evaluation',message:String(error)});}
   for(const id of clicks)if(!ids.has(id))errors.push({track,chapter,scene:l.scene,index:i,kind:'invalid-target',id});
   total++;if(p.canvas==='iso')iso++;
   const svg=renderToStaticMarkup(React.createElement(p.canvas==='iso'?shared.IsoSceneCanvas:shared.IllustrationCanvas,{label:p.label},p.render(true,()=>{})));
   all.push({track,chapter,scene:l.scene,index:i,canvas:p.canvas||'2d',title:step.title,lessonId:l.id,lessonTitle:l.title,chapterTitle:m.title||'',svg,clicks});
   if([...step.lead].length>34)errors.push({track,chapter,scene:l.scene,index:i,kind:'lead-length',value:step.lead.length});
   if([...step.anchor].length<4||[...step.anchor].length>7)errors.push({track,chapter,scene:l.scene,index:i,kind:'anchor-length',value:step.anchor.length});
   if(step.title===step.lead)errors.push({track,chapter,scene:l.scene,index:i,kind:'repeated-lead'});
   if(!step.points||step.points.length<2||step.points.length>4)errors.push({track,chapter,scene:l.scene,index:i,kind:'point-count'});
   if(step.sourceUrl||l.sourceUrl)errors.push({track,chapter,kind:'sourceUrl'});
   if(/原文|原书|原站|白皮书|本文|本站|本书|机制演示|不代表生产实测|原文 ↗/.test(svg+JSON.stringify(step)))errors.push({track,chapter,scene:l.scene,index:i,kind:'forbidden-reference'});
  }
  stats.push({track,chapter,iso,total,ratio:iso/total});
 }
}
fs.writeFileSync(output+'/pages.json',JSON.stringify(all));fs.writeFileSync(output+'/metadata.json',JSON.stringify({stats,errors},null,2));
// All art is embedded locally. Browser automation will change viewport and select one canvas at a time.
const data=JSON.stringify(all).replaceAll('<','\\u003c');
fs.writeFileSync(output+'/audit.html',`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#faf7f1;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif}#canvas{width:800px;height:500px;margin:0 auto}svg{display:block;width:100%;height:auto}h3{font-size:15px}</style><div id="canvas"></div><script>window.pages=${data};window.show=i=>{document.getElementById('canvas').innerHTML=pages[i].svg;return pages[i].scene+':'+pages[i].index};show(0)</script>`);
console.log(JSON.stringify({pages:all.length,stats,errors},null,2));
process.exitCode=errors.length?1:0;
