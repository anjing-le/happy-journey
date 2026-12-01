const fs=require('fs'),path=require('path'),ts=require('typescript');const root=path.resolve(__dirname,'../../../..');for(const ext of['.ts','.tsx'])require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const React=require(root+'/node_modules/react'),{renderToStaticMarkup}=require(root+'/node_modules/react-dom/server');const{vibeJourney,pages}=require(root+'/src/workbench/vibe/book.tsx'),sdk=require(root+'/src/workbench/vibe/shared.tsx'),{chapterConcepts}=require(root+'/src/workbench/vibe/concepts.ts');
const dir=process.env.JOURNEY_QA_OUTPUT||'/tmp/vibe-human-first';fs.mkdirSync(dir,{recursive:true});const all=[],issues=[];
for(const[ci,c]of vibeJourney.chapters.entries())for(const l of c.lessons)for(const[i,s]of l.steps.entries()){
 const p=pages[l.scene]?.[i];if(!p){issues.push({kind:'missing',lesson:l.id,index:i});continue}
 const svg=renderToStaticMarkup(React.createElement(p.canvas==='iso'?sdk.IsoSceneCanvas:sdk.IllustrationCanvas,{label:p.label},React.createElement('g',null,p.render(true,()=>{}))));
 if(s.title===s.lead)issues.push({kind:'repeated-title',lesson:l.id,index:i});if([...s.anchor].length<4||[...s.anchor].length>7)issues.push({kind:'anchor',lesson:l.id,index:i,anchor:s.anchor});
 if(/原文|原书|原站|白皮书|本文|本站|不连接真实|生产实测|教学模拟|具体章节逐一制作|机制演示/.test(svg+JSON.stringify(s)))issues.push({kind:'forbidden-copy',lesson:l.id,index:i});
 all.push({chapter:ci,chapterId:c.id,chapterTitle:c.title,scene:l.scene,lessonId:l.id,lessonTitle:l.title,index:i,title:s.title,anchor:s.anchor,svg});
}
const concepts=Object.values(chapterConcepts).flat();if(concepts.length!==360||new Set(concepts.map(t=>t.id)).size!==360)issues.push({kind:'coverage',count:concepts.length});
fs.writeFileSync(dir+'/pages.json',JSON.stringify(all));fs.writeFileSync(dir+'/metadata.json',JSON.stringify({chapters:vibeJourney.chapters.length-1,pages:all.length,concepts:concepts.length,issues},null,2));
const css=fs.readFileSync(root+'/src/workbench/vibe/vibe.css','utf8');
const data=JSON.stringify(all).replaceAll('<','\\u003c');fs.writeFileSync(dir+'/audit.html',`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fbfaf6;font-family:system-ui,-apple-system,'PingFang SC',sans-serif}#canvas{width:800px;height:500px;margin:auto}svg{display:block;width:100%;height:auto}${css}</style><div id="canvas" class="vc-scene"></div><script>window.pages=${data};window.show=i=>{canvas.innerHTML=pages[i].svg;return {scene:pages[i].scene,index:pages[i].index}};show(0)</script>`);
console.log(JSON.stringify({pages:all.length,issues}));process.exitCode=issues.length?1:0;
