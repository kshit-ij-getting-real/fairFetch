import {sandboxCatalog} from '@/lib/sandboxCatalog';
import {createHash} from 'node:crypto';
import {DEMO_KEY,type Receipt} from '@/lib/marketplace';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function POST(request:Request){
 if(request.headers.get('authorization')!=='Bearer '+DEMO_KEY)return Response.json({error:'Use the public sandbox key'},{status:401});
 const key=request.headers.get('idempotency-key');if(!key||key.length>120)return Response.json({error:'Provide an idempotency key'},{status:400});
 const body=await request.json().catch(()=>null);if(!body||typeof body.document_id!=='string'||typeof body.question!=='string'||body.question.trim().length<3||body.question.length>500)return Response.json({error:'Provide a document and a valid question'},{status:400});
 const doc=await sandboxCatalog.find(body.document_id);if(!doc)return Response.json({error:'Document not found'},{status:404});
 const fee=1;const receipt:Receipt={id:'ff_'+createHash('sha256').update(key+'|'+doc.id+'|'+body.question).digest('hex').slice(0,12),document_id:doc.id,answer:doc.excerpt.slice(0,600),citation:{title:doc.title,provider:doc.provider,page:doc.page,section:doc.section},credits:doc.price,providerCredits:doc.price-fee,platformCredits:fee,licence:'Answer only; 30-day retention; up to 600 characters',synthetic:true};
 return Response.json(receipt,{headers:{'Cache-Control':'no-store','X-FairFetch-Sandbox':'synthetic'}});
}
