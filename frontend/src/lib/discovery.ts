export function score(query:string, fields:string[]){
 const words=(s:string)=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>2&&!(' the and why for are how what from did does with can one after that this have was our which who when would could '.includes(' '+w+' '))).map(w=>w.replace(/s$/,''));
 const vocabulary=fields.map(x=>new Set(words(x)));
 return Array.from(new Set(words(query))).reduce((sum,w)=>sum+(vocabulary.some(set=>set.has(w))?12:0)+vocabulary.reduce((v,set,i)=>v+(set.has(w)?(i===0?4:1):0),0),0)
}
export type Sample={id:string;title:string;provider:string;description:string;price:number;excerpt:string;page:number;section:string};
export function localStudies():Sample[]{try{const a=JSON.parse(localStorage.getItem('ff-studies-v1')||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string'&&x.id.startsWith('local-')&&Number.isInteger(x.price)&&x.price>=2&&x.price<=100&&[x.title,x.provider,x.description,x.section,x.excerpt].every(v=>typeof v==='string')&&Number.isInteger(x.page)):[]}catch{return []}}
