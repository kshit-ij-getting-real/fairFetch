import {listings,searchCatalog, type PublicListing,type Listing} from './marketplace';
// Only the public sandbox uses these fixtures. Production must supply a separate authenticated implementation.
export interface ResearchCatalog {
 search(query:string, category:string):Promise<PublicListing[]>;
 find(id:string):Promise<Listing | undefined>;
}
const byId=new Map(listings.map(item=>[item.id,item] as const));
export const sandboxCatalog:ResearchCatalog={
 async search(query,category){return searchCatalog(query,category)},
 async find(id){return byId.get(id)}
};