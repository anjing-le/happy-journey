import { ReadingSurface } from '../ReadingSurface';
import { useEffect, useRef, useState } from 'react';

type Outcome='success'|'failure'|'lost';
type Status='idle'|'pending'|'success'|'error'|'unknown';
type Stored={nickname:string;version:number;writes:number};
const initial:Stored={nickname:'安静',version:7,writes:0};
export function SavePlayground({step}:{step:number}){
 const [draft,setDraft]=useState('安静的新昵称');
 const [outcome,setOutcome]=useState<Outcome>('success');
 const [status,setStatus]=useState<Status>('idle');
 const [stored,setStored]=useState<Stored>(initial);
 const [attempts,setAttempts]=useState(0);
 const [receipt,setReceipt]=useState('尚无已核验回执');
 const busy=useRef(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const alive=useRef(true),serial=useRef(0),operation=useRef<{key:string;value:string}|null>(null);
 const ledger=useRef(new Map<string,Stored>());
 useEffect(()=>{alive.current=true;return ()=>{alive.current=false;if(timer.current)clearTimeout(timer.current)}},[]);
 const valid=draft.trim().length>0&&draft.trim().length<=20;
 const changed=draft.trim()!==stored.nickname;
 const save=()=>{
  if(busy.current||status==='unknown'||!valid||!changed)return;
  busy.current=true;
  const value=draft.trim();
  const op=operation.current?.value===value?operation.current:{key:`save-${++serial.current}`,value};
  operation.current=op;setStatus('pending');setReceipt('等待结果，不能先宣布成功');setAttempts(n=>n+1);
  timer.current=setTimeout(()=>{
   if(!alive.current)return;
   busy.current=false;
   if(outcome==='failure'){setStatus('error');setReceipt('模拟服务拒绝：本次没有写入');return;}
   const next=ledger.current.get(op.key)??{nickname:value,version:stored.version+1,writes:stored.writes+1};
   ledger.current.set(op.key,next);setStored(next);
   if(outcome==='lost'){setStatus('unknown');setReceipt('模拟回执丢失：结果未知，请先查结果');}
   else{setStatus('success');setReceipt(`已核对 ${op.key} · 版本 ${next.version}`);}
  },1000);
 };
 const verify=()=>{
  const saved=operation.current&&ledger.current.get(operation.current.key);
  if(saved){setStored(saved);setStatus('success');setReceipt(`按 ${operation.current!.key} 查回 · 版本 ${saved.version}`);}
  else{setStatus('error');setReceipt('未找到这次写入记录；保留输入，检查后再试');}
 };
 const reset=()=>{if(timer.current)clearTimeout(timer.current);busy.current=false;ledger.current.clear();operation.current=null;serial.current=0;setStored(initial);setStatus('idle');setAttempts(0);setReceipt('尚无已核验回执');setDraft('安静的新昵称');};
 const text:Record<Status,string>={idle:'保存昵称',pending:'正在保存…',success:'✓ 已核验保存',error:'重试这次保存',unknown:'先核对这次结果'};
 return <ReadingSurface className="vc-lab" interactive label="保存按钮交互实验"><header><h2>{['亲手改昵称，再按下保存','点击后等待，别急着宣布成功','成功、失败、回执丢失，都试一遍'][step]}</h2><p>教学模拟 · 不发送真实请求 · 刷新网页会重置演示</p></header>
 <div className="vc-demo" onKeyDown={e=>e.stopPropagation()} onWheel={e=>e.stopPropagation()}>
 <div className="vc-demo__scenarios" role="group" aria-label="模拟返回场景">
 {([['success','正常写入'],['failure','明确失败'],['lost','回执丢失']] as const).map(([value,label])=><button key={value} type="button" disabled={status==='pending'||status==='unknown'} aria-pressed={outcome===value} onClick={()=>setOutcome(value)}>{label}</button>)}
 <button type="button" onClick={reset}>重置演示</button>
 </div>
 <p className="vc-demo__mobile-evidence">{`模拟记录 v${stored.version} · 实际写入 ${stored.writes} 次`}</p>
 <div className="vc-demo__columns">
 <form className="vc-demo__form" onSubmit={e=>{e.preventDefault();save()}}>
 <h3>个人资料 <span>浏览器这一侧</span></h3>
 <label htmlFor="vc-nickname">昵称</label>
 <input id="vc-nickname" value={draft} maxLength={20} disabled={status==='pending'||status==='unknown'} onChange={e=>{setDraft(e.target.value);setStatus('idle');setReceipt('输入已修改，尚未保存')}} autoComplete="off"/>
 <span className="vc-demo__hint">1–20 个字符；空白输入不能提交</span>
 <button className="vc-demo__save" type={status==='unknown'?'button':'submit'} onClick={status==='unknown'?verify:undefined} disabled={status!=='unknown'&&(!valid||!changed||status==='pending')} aria-busy={status==='pending'}>{status==='unknown'?'按操作编号查回结果':text[status]}</button>
 <p role="status" aria-live="polite" data-demo-status={status}>{receipt}</p>
 </form>
 <section className="vc-demo__evidence" aria-label="模拟存储证据">
 <h3>模拟服务端记录</h3>
 <dl><dt>已存昵称</dt><dd data-demo-stored>{stored.nickname}</dd><dt>记录版本</dt><dd>{`v${stored.version}`}</dd><dt>实际写入次数</dt><dd data-demo-writes>{stored.writes}</dd><dt>发出请求次数</dt><dd data-demo-attempts>{attempts}</dd></dl>
 <p>输入框是草稿。右边的记录改变，才说明模拟写入发生了。</p>
 </section>
 </div></div>
 <p className="vc-lab__foot">试“回执丢失”：记录已改变，页面仍应先显示未知；查回后才确认成功。</p>
 </ReadingSurface>;
}
