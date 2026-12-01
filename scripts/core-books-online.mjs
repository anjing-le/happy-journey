import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const routes=['','ai-agent','computer','vibe-coding','history','finance','music','food','fitness'];
const sites=[['cloudflare','https://happy-journey.anjing.cc/','dist'],['github','https://anjing-le.github.io/happy-journey/',process.env.CORE_BASE_ARTIFACTS||'/tmp/core-full-base-artifacts']];
const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const hash=b=>createHash('sha256').update(b).digest('hex');
const results=[];
for(const [site,base,folder]of sites)for(const route of routes){
 const local=fs.readFileSync(`${folder}/${route?route+'/':''}index.html`,'utf8');
 const expected=local.match(/<script[^>]*src="([^"]+)"/)[1];
 const title=local.match(/<title>(.*?)<\/title>/)[1];
 const url=base+(route?route+'/':'');
 try{
  const res=await fetch(url+'?release='+sha,{signal:AbortSignal.timeout(20000)}),html=await res.text();
  const asset=html.match(/<script[^>]*src="([^"]+)"/)?.[1];
  const bytes=asset?await(await fetch(new URL(asset,url),{signal:AbortSignal.timeout(20000)})).arrayBuffer():new ArrayBuffer(0);
  const name=expected.split('/').at(-1),localBytes=fs.readFileSync(`${folder}/assets/${name}`);
  results.push({site,route:route||'home',url,status:res.status,titleMatches:html.includes('<title>'+title+'</title>'),assetMatches:asset===expected,sha256Matches:hash(Buffer.from(bytes))===hash(localBytes),allBooks:route?'n/a':['图解金融','图解音乐','图解美食','图解健身'].every(t=>html.includes(t))});
 }catch(e){results.push({site,route:route||'home',url,error:String(e)});}
}
const ok=results.every(r=>r.status===200&&r.titleMatches&&r.assetMatches&&r.sha256Matches&&r.allBooks!==false);
const report={sha,ok,results};
if(process.env.CORE_ONLINE_REPORT)fs.writeFileSync(process.env.CORE_ONLINE_REPORT,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));process.exitCode=ok?0:1;
