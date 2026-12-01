import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync,execFile} from 'node:child_process';
import {promisify} from 'node:util';
const run=promisify(execFile);
// curl respects the machine's configured network proxy.
const fetch=async url=>{const {stdout}=await run('curl',['--silent','--show-error','--location','--max-time','25','--write-out','\n%{http_code}',String(url)],{encoding:'buffer',maxBuffer:16*1024*1024});const body=stdout.subarray(0,-4);return{status:Number(stdout.subarray(-3).toString()),text:async()=>body.toString('utf8'),arrayBuffer:async()=>body};};
const routes=['','ai-agent','computer','vibe-coding','history','finance','music','food','fitness'];
const sites=[['cloudflare','https://happy-journey.anjing.cc/','dist'],['github','https://anjing-le.github.io/happy-journey/',process.env.CORE_BASE_ARTIFACTS||'/tmp/core-full-base-artifacts']];
const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const entry=html=>html.match(/<script[^>]*src="([^"]+)"/)?.[1]||html.match(/<link[^>]*href="([^"]+\.css)"/)?.[1];
const hash=b=>createHash('sha256').update(b).digest('hex');
const results=[];
for(const [site,base,folder]of sites)for(const route of routes){
 const local=fs.readFileSync(`${folder}/${route?route+'/':''}index.html`,'utf8');
 const expected=entry(local);
 const title=local.match(/<title>(.*?)<\/title>/)[1];
 const url=base+(route?route+'/':'');
 try{
  const res=await fetch(url+'?release='+sha,{signal:AbortSignal.timeout(20000)}),html=await res.text();
  const asset=entry(html);
  const bytes=asset?await(await fetch(new URL(asset,url),{signal:AbortSignal.timeout(20000)})).arrayBuffer():new ArrayBuffer(0);
  const name=expected.split('/').at(-1),localBytes=fs.readFileSync(`${folder}/assets/${name}`);
  results.push({site,route:route||'home',url,status:res.status,titleMatches:html.includes('<title>'+title+'</title>'),assetMatches:asset===expected,sha256Matches:hash(Buffer.from(bytes))===hash(localBytes),allBooks:route?'n/a':['图解金融','图解音乐','图解美食','图解健身'].every(t=>html.includes(t))});
 }catch(e){results.push({site,route:route||'home',url,error:String(e)});}
}
const ok=results.every(r=>r.status===200&&r.titleMatches&&r.assetMatches&&r.sha256Matches&&r.allBooks!==false);
const report={sha,ok,results};
if(process.env.CORE_ONLINE_REPORT)fs.writeFileSync(process.env.CORE_ONLINE_REPORT,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));process.exitCode=ok?0:1;
