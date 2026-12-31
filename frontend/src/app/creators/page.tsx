'use client';
import {useEffect,useState} from 'react';
import {localStudies,type Sample} from '@/lib/discovery';
export default function Providers(){
 const [items,setItems]=useState<Sample[]>([]),[edit,setEdit]=useState<Sample|null>(null),[msg,setMsg]=useState('');
 useEffect(()=>setItems(localStudies()),[]);
 function persist(next:Sample[],message:string){
 try{localStorage.setItem('ff-studies-v1',JSON.stringify(next));setItems(next);setEdit(null);setMsg(message);return true}catch{setMsg('Storage unavailable. No changes saved.');return false}}
 return <div className="ff-brand"><section className="ff-wrap ff-section">
 <span className="ff-eyebrow">PROVIDER STUDIO / SANDBOX</span><div className="ff-section-head"><h2>Offer a research finding.</h2><p>Try the buyer experience with a sample you can share. Listings stay on this device in this browser. Use fictional material only.</p></div>
 <div className="ff-aud-grid"><form key={edit?.id||'new'} className="ff-form" onSubmit={e=>{
 e.preventDefault();const el=e.currentTarget,form=new FormData(el),get=(key:string)=>String(form.get(key)||'').trim();
 const study={id:edit?.id||'local-'+crypto.randomUUID(),title:get('title'),provider:get('provider'),description:get('description'),section:get('section'),page:Number(get('page')),price:Number(get('price')),excerpt:get('excerpt')};
 if(Object.values(study).some(v=>!v))return setMsg('Complete each field first.');
 if(persist([study,...localStudies().filter(x=>x.id!==study.id)],'Saved to your local marketplace.'))el.reset()
 }}><h3>{edit?'Edit sample':'New sample'}</h3>
 {([['title','Study title'],['provider','Provider'],['description','What does this study cover?'],['section','Source section']] as const).map(([key,label])=><label key={key}>{label}<input required name={key} defaultValue={edit?.[key]} maxLength={key==='description'?300:90}/></label>)}
 <label>Source page<input name="page" type="number" required min={1} max={9999} defaultValue={edit?.page||1}/></label>
 <label>Excerpt for buyers (600 characters max)<textarea name="excerpt" required rows={4} maxLength={600} defaultValue={edit?.excerpt}/></label>
 <label>Price in demo credits<input name="price" type="number" min={2} max={100} required defaultValue={edit?.price||4}/></label>
 <p>Answer only · 30 days’ permitted retention in the example. The platform keeps 1 demo credit per retrieval.</p>
 <button className="ff-btn" type="submit">Save to local marketplace</button> {edit&&<button type="button" onClick={()=>setEdit(null)}>Cancel</button>}<p role="status">{msg}</p></form>
 <div className="ff-form ff-draft-list"><h3>Local listings ({items.length})</h3><p>No public publishing, rights verification or payouts. Removing a listing leaves existing demo receipts intact.</p>
 {items.map(x=><article key={x.id}><small>{x.provider} · {x.price} credits</small><h3>{x.title}</h3><p>{x.description}</p><a className="ff-btn" href={'/marketplace?local='+x.id}>Open as buyer ↗</a><div className="ff-actions"><button onClick={()=>{setEdit(x);window.scrollTo(0,0)}}>Edit sample</button><button onClick={()=>{if(confirm('Remove this local listing?'))persist(localStudies().filter(y=>y.id!==x.id),'Listing removed.')}}>Remove</button></div></article>)}</div></div></section></div>
}