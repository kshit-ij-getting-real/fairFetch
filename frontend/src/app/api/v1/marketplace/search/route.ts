import {sandboxCatalog} from '@/lib/sandboxCatalog';
import {DEMO_KEY} from '@/lib/marketplace';
export const dynamic='force-dynamic';
export async function GET(request:Request){
 if(request.headers.get('authorization')!=='Bearer '+DEMO_KEY)return Response.json({error:'Use the public sandbox key'},{status:401});
 const url=new URL(request.url);const q=url.searchParams.get('q')||'';const category=url.searchParams.get('category')||'All';
 if(q.length>500)return Response.json({error:'Query too long'},{status:400});
 return Response.json({results:await sandboxCatalog.search(q,category),sandbox:true},{headers:{'Cache-Control':'no-store'}});
}
