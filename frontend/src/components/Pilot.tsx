'use client';
import {useEffect,useState} from 'react';
import {localStudies,score,type Sample} from '@/lib/discovery';
import type {PublicListing,Receipt} from '@/lib/marketplace';
import './pilot.css';

type Study=Sample & {scope:string;method:string;sources:string;limit:string;use:string;date:string};
const uses=['Internal agent answer','Internal analyst summary'];
const example={question:'Should we reverse the packaging change?',topic:'packaging beverage shopper',market:'Urban India',use:uses[0],budget:10};
type Brief=typeof example;
type Deal={id:string;s:Study;b:Brief;quote:boolean;price:number;events:string[];receipt?:Receipt;review?:string};
type Desk={brief:Brief;studies:Study[];deals:Deal[];balance:number;prior:Receipt[]};
const blank={...example,question:'',topic:'',market:'',budget:100};
const key='fairfetch.pilot.v2';
const auth={Authorization:'Bearer ff_marketplace_demo'};
const status=(d:Deal)=>d.events[d.events.length-1].split(' · ')[0];
const stamp=(step:string)=>step+' · '+new Date().toLocaleString();
const fields=['title','provider','scope','method','sources','limit','section','excerpt'] as const;
const labels=['Study title','Provider name','Scope and market','Methodology','Source material','Limitations','Section','Sample excerpt'];
const row=(s:Study)=>[s.title,s.provider,s.scope,s.method,s.sources,s.description,s.section,s.excerpt,s.limit];
function Evidence({s}:{s:Study}){
 return <dl>{[['Scope',s.scope],['Method',s.method],['Sources',s.sources],['Limits',s.limit],['Permitted use',s.use],['Excerpt','600 characters maximum · 30 days · No redistribution']].map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
}
function Result({r}:{r:Receipt}){return <div className="result"><blockquote>{r.answer}</blockquote><p>{r.citation.provider} · {r.citation.title} · {r.citation.section}, p. {r.citation.page}</p><small>{r.id} · Provider {r.providerCredits} / FairFetch {r.platformCredits} · Simulated credits</small><a download={r.id+'.json'} href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(r,null,2))}>Download sample receipt ↓</a></div>}
export default function Pilot({provider=false}:{provider?:boolean}){
 const [desk,set]=useState<Desk>(),[tab,show]=useState(provider?'Studio':'Discover'),[q,query]=useState(''),[pick,select]=useState<string[]>([]),[edit,editing]=useState<Study>(),[msg,say]=useState(''),[busy,wait]=useState(false),[catalog,list]=useState<Study[]>([]),[failed,fail]=useState(false),[loaded,done]=useState(false);
 useEffect(()=>{
 const params=new URLSearchParams(location.search);
 try{
 const old=JSON.parse(localStorage.getItem('ff-market-wallet-v1')||'{}');
 const saved=JSON.parse(localStorage.getItem(key)||'null');
 const studies=localStudies().map(s=>({...s,scope:s.description,method:'Unspecified',sources:'Unspecified',limit:'Legacy sample',use:uses[0],date:'Legacy'}));
 const state:Desk=saved||{brief:blank,studies,deals:[],balance:old.balance??100,prior:old.receipts||[]};
 set(state);query(params.get('q')??state.studies.find(s=>s.id===params.get('local'))?.title??state.brief.topic);
 if(params.has('brief'))show('Brief');
 }catch{say('Storage unavailable. Enable browser storage to run the pilot.')}
 fetch('/api/v1/marketplace/search',{headers:auth}).then(r=>r.json()).then(data=>list(data.results.map((s:PublicListing)=>({...s,use:uses[0],excerpt:''})))).catch(()=>fail(true)).finally(()=>done(true));
 },[]);
 function save(next:Desk){try{localStorage.setItem(key,JSON.stringify(next));set(next);return true}catch{say('Could not save. Check browser storage.');return false}}
 function go(t:string,note=''){show(t);say(note);window.scrollTo(0,0)}
 if(!desk)return <div className="ff-wrap py-12">{msg||'Opening pilot…'}</div>;
 const db=desk;
 const all=[...db.studies,...catalog];
 const matches=all.map(s=>({s,n:score(q,row(s))})).filter(x=>!q.trim()||x.n).sort((a,b)=>b.n-a.n).map(x=>x.s);
 const chosen=all.filter(s=>pick.includes(s.id));
 function request(s:Study,quote:boolean){
 const d={s,b:db.brief,id:crypto.randomUUID(),price:s.price,quote,events:[stamp(quote?'Quote requested':'Access requested')]};
 if(save({...db,deals:[d,...db.deals]}))go('Requests','Request saved. Switch to provider to respond locally.')
 }
 function advance(d:Deal,step:string,patch:Partial<Deal>={}){
 const next={...d,...patch,events:[...d.events,stamp(step)]};
 if(save({...db,balance:db.balance-(patch.receipt?d.price:0),deals:db.deals.map(x=>x.id===d.id?next:x)}))say(step+' · Saved on this device.')
 }
 async function retrieve(d:Deal){
 wait(true);say('');
 try{
 const s=d.s;
 let r:Receipt;
 if(s.id.startsWith('local-'))r={id:'demo-'+d.id,answer:s.excerpt,document_id:s.id,citation:{provider:s.provider,title:s.title,page:s.page,section:s.section},licence:s.use,credits:d.price,platformCredits:1,providerCredits:d.price-1,synthetic:true};
 else{
 const response=await fetch('/api/v1/marketplace/retrieve',{method:'POST',headers:{...auth,'Idempotency-Key':d.id},body:JSON.stringify({document_id:s.id,question:d.b.question})});
 if(!response.ok)throw Error();
 r=await response.json();
 }
 advance(d,'Retrieved',{receipt:{...r,credits:d.price,providerCredits:d.price-1,licence:s.use+' · simulated 30 days, 600 characters, no redistribution'}});
 }catch{say('Retrieval failed. No credits used. Try again.')}finally{wait(false)}
 }

 function card(s:Study){
 const selected=pick.includes(s.id),pending=db.deals.some(d=>d.s.id===s.id&&!['Declined','Cancelled','Evaluated'].includes(status(d)));
 const fits=db.brief.use===s.use;
 return <article key={s.id}>
 <small>{s.provider} · {s.date}</small><h2>{s.title}</h2><strong>{s.price} credits</strong>
 <Evidence s={s}/>
 <div className="actions"><button aria-pressed={selected} disabled={!selected&&pick.length===3} onClick={()=>select(selected?pick.filter(x=>x!==s.id):[...pick,s.id])}>{selected?'Remove from comparison':'+ Compare'}</button>
 {pending?<button onClick={()=>go('Requests')}>View request</button>:!db.brief.question?<button className="solid" onClick={()=>go('Brief')}>Create brief first</button>:!fits?<button onClick={()=>go('Brief')}>Use differs · Review brief</button>:<>
 {s.price<=db.brief.budget&&s.price<=db.balance?<button className="solid" onClick={()=>request(s,false)}>Request access</button>:<span>Above budget or balance</span>}
 <button onClick={()=>request(s,true)}>Request quote</button></>}</div></article>
 }
 const studio=tab==='Studio',inbox=tab==='Inbox';
 return <div className="pilot ff-wrap">
 <header><small>FairFetch / Pilot workspace</small><h1>{{Discover:'Explore research',Brief:'Research brief',Compare:'Compare studies',Requests:'Buyer requests',Studio:'Provider studio',Inbox:'Provider inbox'}[tab]}</h1>
 <p>Fictional research only. Both roles share this browser. No real licences, verification, payments or messages.</p></header>
 <nav>{['Brief','Discover','Compare','Requests','Studio','Inbox'].map(t=><button key={t} aria-pressed={t===tab} onClick={()=>go(t)}>{t}{t==='Compare'?' ('+pick.length+')':''}</button>)}<strong>{db.balance} demo credits</strong></nav>
 {msg&&<p role="status">{msg}</p>}
 {tab==='Brief'&&<><p>What decision will this evidence support? Use fictional details only.</p>
 <button onClick={()=>{if(save({...db,brief:example})){query(example.topic);go('Discover','Loaded the packaging brief. Edit it under Brief.')}}}>Use packaging example →</button>
 <form className="sheet" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget),brief={question:String(f.get('question')).trim(),topic:String(f.get('topic')).trim(),market:String(f.get('market')).trim(),use:String(f.get('use')),budget:Number(f.get('budget'))};
 if(save({...db,brief})){query(brief.topic);go('Discover')}}}>
 {(['question','topic','market'] as const).map((k,i)=><label key={k}>{['Decision or question','Search terms','Market and audience'][i]}<input name={k} required pattern={i===0?'.*\\S.*\\S.*\\S.*':'.*\\S.*'} maxLength={240} defaultValue={db.brief[k]} placeholder={Object.values(example)[i].toString()}/></label>)}
 <label>Intended use<select name="use" defaultValue={db.brief.use}>{uses.map(u=><option key={u}>{u}</option>)}</select></label>
 <label>Maximum credits per study<input type="number" min="2" max="100" name="budget" required defaultValue={db.brief.budget}/></label>
 <button className="solid">Save brief and search →</button></form></>}
 {['Discover','Compare'].includes(tab)&&<>
 <div className="brief"><strong>{db.brief.question||'Start with a decision'}</strong>{db.brief.question&&<p>{db.brief.market} · {db.brief.use} · Up to {db.brief.budget} credits</p>}<button onClick={()=>go('Brief')}>{db.brief.question?'Edit brief':'Create a brief'}</button></div>
 {failed&&<p>Catalogue unavailable. <button onClick={()=>location.reload()}>Retry</button></p>}
 {tab==='Discover'?<>
 <div className="actions"><input type="search" aria-label="Search research" value={q} onChange={e=>query(e.target.value)} placeholder="Topic, method, provider or market"/><button onClick={()=>query('')}>Show all</button>{pick.length>0&&<button className="solid" onClick={()=>go('Compare')}>Compare {pick.length} →</button>}</div>
 <p>{loaded?matches.length+' studies · Ranked by matching words, not quality. Select up to three.':'Loading catalogue…'}</p>
 <div className="studies">{matches.map(card)}</div>
 {!matches.length&&loaded&&<button onClick={()=>go('Studio')}>Add a fictional study</button>}</>:<>
 <button onClick={()=>go('Discover')}>← Choose up to three studies</button>
 {chosen.length<2&&<p>Select at least two studies in Discover for a comparison.</p>}<div className="studies">{chosen.map(card)}</div></>}
 </>}
 {studio&&<>
 <p>List a fictional study for this browser. Saved requests keep their original terms.</p>
 <button onClick={()=>go('Inbox')}>Review incoming requests ({db.deals.filter(d=>status(d).endsWith('requested')).length}) →</button>
 {db.studies.map(s=><div className="brief" key={s.id}><strong>{s.title}</strong><div className="actions"><button onClick={()=>{query(s.title);go('Discover')}}>View as buyer</button><button onClick={()=>{editing(s);document.getElementById('listing')?.scrollIntoView()}}>Edit</button><button onClick={()=>{if(confirm('Remove this local listing?')&&save({...db,studies:db.studies.filter(x=>x.id!==s.id)})){editing(undefined);select(pick.filter(id=>id!==s.id))}}}>Remove</button></div></div>)}
 <form id="listing" key={edit?.id||db.studies.length} className="sheet" onSubmit={e=>{
 e.preventDefault();const f=new FormData(e.currentTarget),v=(k:string)=>String(f.get(k)).trim();
 if(fields.some(k=>!v(k)))return say('Complete all study fields.');
 const s:Study={id:edit?.id||'local-'+crypto.randomUUID(),title:v('title'),provider:v('provider'),scope:v('scope'),method:v('method'),sources:v('sources'),limit:v('limit'),date:new Date().toISOString().slice(0,10),description:v('scope'),use:v('use'),section:v('section'),excerpt:v('excerpt'),price:Number(v('price')),page:Number(v('page'))};
 if(save({...db,studies:[s,...db.studies.filter(x=>x.id!==s.id)]})){editing(undefined);query(s.title);go('Discover','Saved locally. You are viewing the buyer catalogue.')}
 }}>
 <h2>{edit?'Edit study':'New study'}</h2>
 {fields.map((k,i)=><label key={k}>{labels[i]}{k==='excerpt'?<textarea required maxLength={600} name={k} defaultValue={edit?.excerpt}/>:<input name={k} required maxLength={180} defaultValue={edit?.[k]}/>}</label>)}
 <label>Permitted use<select name="use" defaultValue={edit?.use}>{uses.map(u=><option key={u}>{u}</option>)}</select></label>
 <label>Page<input name="page" type="number" min="1" required defaultValue={edit?.page||1}/></label><label>Demo credits<input name="price" type="number" min="2" max="100" required defaultValue={edit?.price||4}/></label>
 <button className="solid">Save and view as buyer →</button>{edit&&<button type="button" onClick={()=>editing(undefined)}>Cancel edit</button>}</form></>}

 {(inbox||tab==='Requests')&&<>
 <button onClick={()=>go(inbox?'Requests':'Inbox')}>{inbox?'Switch to buyer':'Switch to provider'} →</button>
 {!db.deals.length&&<div className="brief">No requests yet. <button onClick={()=>go('Discover')}>Browse studies</button></div>}
 {db.deals.map(d=>{
 const stage=status(d),pending=stage.endsWith('requested'),afford=d.price<=db.balance;
 return <article key={d.id}><small>{stage} / {d.price} demo credits</small><h2>{d.s.title}</h2><b>{d.b.question}</b><p>{d.b.market} · {d.b.use} · Budget {d.b.budget} credits · {d.s.provider}</p>
 <details><summary>Study and simulated terms</summary><Evidence s={d.s}/></details>
 <ol>{d.events.map((v,i)=><li key={i}>{v}</li>)}</ol>
 <div className="actions">
 {pending&&inbox&&(d.quote?<form onSubmit={e=>{e.preventDefault();advance(d,'Quoted',{price:Number(new FormData(e.currentTarget).get('price'))})}}><label>Quote in credits<input required name="price" type="number" min="2" max="100" defaultValue={Math.min(d.price,d.b.budget)}/></label><button className="solid">Offer quote</button></form>:<button className="solid" onClick={()=>advance(d,'Access granted')}>Grant demo access</button>)}
 {pending&&inbox&&<button onClick={()=>advance(d,'Declined')}>Decline</button>}
 {pending&&!inbox&&<button onClick={()=>go('Inbox')}>Respond as provider →</button>}
 {!inbox&&stage==='Quoted'&&(d.price<=d.b.budget&&afford?<button onClick={()=>advance(d,'Access granted')}>Accept quote</button>:<p>Over budget or balance. Cancel to revise the request.</p>)}
 {!inbox&&stage==='Access granted'&&(afford?<button className="solid" disabled={busy} onClick={()=>retrieve(d)}>Retrieve excerpt · {d.price} credits</button>:<span>Insufficient credits</span>)}
 {!inbox&&!d.receipt&&!['Declined','Cancelled'].includes(stage)&&<button disabled={busy} onClick={()=>advance(d,'Cancelled')}>Cancel request</button>}
 {inbox&&!pending&&<button onClick={()=>go('Requests')}>View as buyer</button>}
 </div>
 {!inbox&&d.receipt&&<><Result r={d.receipt}/>{d.review?<p>Buyer evaluation · {d.review}</p>:<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);advance(d,'Evaluated',{review:f.get('fit')+' — '+f.get('note')})}}>
 <label>Did this evidence help?<select name="fit">{['Useful','Partly useful','Not useful'].map(x=><option key={x}>{x}</option>)}</select></label><label>What changed or remains uncertain?<input name="note" required maxLength={300}/></label><button className="solid">Save evaluation</button></form>}</>}
 </article>})}
 {!inbox&&db.prior.map(r=><Result key={r.id} r={r}/>)}
 {!inbox&&db.balance<100&&<button onClick={()=>save({...db,balance:100})}>Refill sandbox balance to 100</button>}</>}
 </div>
}
