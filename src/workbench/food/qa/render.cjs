const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
for(const ext of ['.ts','.tsx'])require.extensions[ext]=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,f);
const {createElement:h}=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const root=path.resolve(__dirname,'../../../..');
const {journey,pages}=require('../book.ts');
const {IllustrationCanvas}=require('../shared.tsx');
const dir=process.env.JOURNEY_QA_OUTPUT||'/tmp/food-core-qa';
fs.mkdirSync(dir,{recursive:true});
const flat=[];
for(const [ci,ch]of journey.chapters.entries())for(const l of ch.lessons){
 if(pages[l.scene]?.length!==l.steps.length)throw Error('page/step mismatch '+l.id);
 for(const[i,s]of l.steps.entries()){
  if([...s.lead].length>34)throw Error('long lead '+l.id);
  if(!s.points||s.points.length<2||s.points.length>4)throw Error('points '+l.id);
  if([...s.anchor].length<4||[...s.anchor].length>7)throw Error('anchor '+l.id+' '+s.anchor);
  if(s.animated)throw Error('unexpected motion '+l.id);
  const p=pages[l.scene][i],targets=[];
  const svg=renderToStaticMarkup(h(IllustrationCanvas,{label:p.label},p.render(true,id=>targets.push(id))));
  flat.push({track:'food',chapter:ci,scene:l.scene,index:i,title:s.title,lead:s.lead,points:s.points,svg});
 }
}
const html=`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fbfaf6;font-family:Arial,'PingFang SC',sans-serif}#canvas{width:778px;margin:24px auto}svg{width:100%;display:block}h1{font-size:16px;text-align:center}</style><h1 id="name"></h1><div id="canvas"></div><script>window.pages=${JSON.stringify(flat).replaceAll('<','\\u003c')};window.show=i=>{document.getElementById('canvas').innerHTML=pages[i].svg;document.getElementById('name').textContent=pages[i].scene+' / '+(pages[i].index+1)};show(0)</script>`;
fs.writeFileSync(dir+'/audit.html',html);
fs.writeFileSync(dir+'/manifest.json',JSON.stringify(flat.map(({svg,...rest})=>rest),null,2));
console.log(JSON.stringify({pages:flat.length,chapters:journey.chapters.length-1,lessons:journey.chapters.flatMap(c=>c.lessons).length}));
