const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const root=path.resolve(__dirname,'../../../..');
for(const ext of['.ts','.tsx'])require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const React=require(root+'/node_modules/react'),{renderToStaticMarkup}=require(root+'/node_modules/react-dom/server');
const {journey,pages}=require(root+'/src/workbench/music/book.ts');
const sdk=require(root+'/src/workbench/music/shared.tsx');
const dir=process.env.JOURNEY_QA_OUTPUT||'/tmp/music-core-qa';fs.mkdirSync(dir,{recursive:true});
const all=[],issues=[],ids=new Set(journey.chapters.flatMap(c=>c.lessons.map(l=>l.id)));
const sourceFiles=[root+'/src/workbench/music/preface.tsx',...fs.readdirSync(root+'/src/workbench/music/chapters').filter(n=>n.endsWith('.tsx')).map(n=>root+'/src/workbench/music/chapters/'+n)];
let jumpCount=0;
for(const file of sourceFiles)for(const match of fs.readFileSync(file,'utf8').matchAll(/select\(['"]([^'"]+)['"]\)/g)){jumpCount++;if(!ids.has(match[1]))issues.push({kind:'jump-target',file,target:match[1]});}
for(const ch of journey.chapters)for(const lesson of ch.lessons){
 if(pages[lesson.scene]?.length!==lesson.steps.length)issues.push({kind:'page-count',scene:lesson.scene});
 if(!lesson.isOverview&&Number(ch.id.slice(-2))>=5&&[...lesson.title.replace(/^\d+\.\d+\s*/, '')].length>7)issues.push({kind:'long-new-navigation-title',title:lesson.title});
}
for(const [ci,c] of journey.chapters.entries()) for(const l of c.lessons) for(const [i,s] of l.steps.entries()){
 const p=pages[l.scene]?.[i]; if(!p){issues.push({kind:'missing',scene:l.scene,i});continue;}
 const jumps=[];
 const svg=renderToStaticMarkup(React.createElement(sdk.IllustrationCanvas,{label:p.label},p.render(true,id=>jumps.push(id))));
 if([...s.lead].length>34)issues.push({kind:'lead',scene:l.scene,i,length:[...s.lead].length});
 if(!s.points||s.points.length<2||s.points.length>4)issues.push({kind:'points',scene:l.scene,i});
 if([...s.anchor].length<4||[...s.anchor].length>7)issues.push({kind:'anchor',scene:l.scene,i,anchor:s.anchor});
 if(/原文|原书|原站|白皮书|本文|本站|不连接真实|生产实测|教学模拟|未完成的章节|机制演示|https?:/.test(svg+JSON.stringify(s)))issues.push({kind:'forbidden',scene:l.scene,i});
 if(s.animated&&!/<animate/.test(svg))issues.push({kind:'false-motion',scene:l.scene,i});
 if(s.title===s.lead)issues.push({kind:'repeat',scene:l.scene,i});
 const diagramTexts=[...svg.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map(m=>m[1].replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>'));
 for(const value of [s.title,s.lead,...s.points.map(p=>p.text)])if(value.length>=12&&diagramTexts.includes(value))issues.push({kind:'cross-panel-repeat',scene:l.scene,i,value});
 all.push({track:'music',chapter:ci,scene:l.scene,index:i,title:s.title,anchor:s.anchor,svg});
 fs.writeFileSync(`${dir}/${l.scene}-${i}.svg`,svg);
}
const targets=[...fs.readFileSync(root+'/src/workbench/music/preface.tsx','utf8').matchAll(/select\("([^"]+)"\)/g)].map(m=>m[1]);
for(const id of targets)if(!ids.has(id))issues.push({kind:'jump',id});
fs.writeFileSync(dir+'/pages.json',JSON.stringify(all));
fs.writeFileSync(dir+'/metadata.json',JSON.stringify({pages:all.length,chapters:journey.chapters.length-1,sourceJumpTargets:jumpCount,issues},null,2));
const data=JSON.stringify(all).replaceAll('<','\\u003c');
fs.writeFileSync(dir+'/audit.html',`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fbfaf6;font-family:'PingFang SC','Hiragino Sans GB',-apple-system,BlinkMacSystemFont,'Microsoft YaHei',sans-serif}#canvas{width:800px;margin:auto}svg{display:block;width:100%;height:auto}</style><div id="canvas"></div><script>window.pages=${data};window.show=i=>{canvas.innerHTML=pages[i].svg;return {scene:pages[i].scene,index:pages[i].index}};show(0)</script>`);
console.log(JSON.stringify({pages:all.length,issues}));process.exitCode=issues.length?1:0;
