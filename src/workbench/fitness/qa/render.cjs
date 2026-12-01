const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), {compilerOptions: {jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true}}).outputText, f);
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const {journey,pages} = require('../book.ts');
const {IllustrationCanvas} = require('../shared.tsx');
const dir = process.env.JOURNEY_QA_OUTPUT || '/tmp/fitness-qa';
fs.mkdirSync(dir,{recursive:true});
const data = [];
const duplicates = [];
const ids = new Set(journey.chapters.flatMap(c=>c.lessons.map(l=>l.id)));
const fail=[];
for(const ch of journey.chapters) for(const l of ch.lessons) {
 if(pages[l.scene]?.length !== l.steps.length) fail.push('page count '+l.id);
 l.steps.forEach((s,i)=>{
  if(s.lead.length>34 || !s.takeaway || !s.points || s.points.length<2 || s.points.length>4 || s.anchor.length<4 || s.anchor.length>7) fail.push('copy '+l.id+' '+i);
  const targets=[];
  // Calling the diagram captures real overview click targets through the select closure during static traversal below.
  const svg=renderToStaticMarkup(React.createElement(IllustrationCanvas,{label:pages[l.scene][i].label},pages[l.scene][i].render(true, id=>targets.push(id))));
  function visit(e) {if(!e || typeof e!=='object')return;if(Array.isArray(e)){e.forEach(visit);return;}if(typeof e.type==='function'){visit(e.type(e.props));return;}if(e.props?.onClick)e.props.onClick();visit(e.props?.children);}
  visit(pages[l.scene][i].render(true,id=>targets.push(id)));
  if(targets.some(id=>!ids.has(id)))throw Error('unknown target '+targets);
  const diagramTexts=[...svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(x=>x[1].replace(/<[^>]+>/g,'').trim());
  const matches=[s.title,s.lead,...s.points.map(p=>p.text)].filter(t=>t.length>=12&&diagramTexts.includes(t));
  if(matches.length)duplicates.push({scene:l.scene,index:i,text:matches});
  data.push({targets,track:'fitness',chapter:ch.id,scene:l.scene,index:i,svg,title:s.title,lead:s.lead,points:s.points});
 });
}
if(fail.length) throw Error(fail.join('\n'));
if(duplicates.length)throw Error('diagram copy duplicates '+JSON.stringify(duplicates));
fs.writeFileSync(dir+'/pages.json',JSON.stringify(data));
fs.writeFileSync(dir+'/audit.html',`<!doctype html><html><head><meta charset="UTF-8"><style>body{margin:0;background:#fbfaf6;font-family:Arial,"PingFang SC",sans-serif}#canvas{width:778px;margin:auto}svg{width:100%;height:auto}text[font-size="11"],text[font-size="10.5"],text[font-size="10.8"],text[font-size="11.2"]{font-size:11.5px}path[marker-end]{filter:none}</style></head><body><div id="canvas"></div><script>window.pages=${JSON.stringify(data).replace(/<\//g,'<\\/')};window.show=i=>document.getElementById('canvas').innerHTML=pages[i].svg;show(0)</script></body></html>`);
console.log(JSON.stringify({pages:data.length,chapters:journey.chapters.length-1,lessons:ids.size,output:dir}));
