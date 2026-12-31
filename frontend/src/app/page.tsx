import Link from 'next/link';
const studies=[
 ['Consumer research','Packaging and shopper behaviour','Market Lens','packaging','4'],
 ['Energy markets','India’s power exchanges','Gridline Research','exchange','5'],
 ['Investment research','Supplier concentration','Capital Notes','concentration','3']
];
export default function Home(){
 return <div className="landing">
 <section className="intro">
 <div className="terrain" aria-hidden="true"/><div className="terrain east" aria-hidden="true"/>
 <div className="centerpiece">
 <h1>Specialist research.<br/><em>One brief.</em></h1>
 <p>Compare specialist research across providers. See how analysts reached their conclusions and request terms for your team or its AI agent.</p>
 <form action="/marketplace" method="get" className="ask">
 <input aria-label="Search the research catalogue" name="q" maxLength={500} placeholder="Search studies by topic, provider or finding"/>
 <button aria-label="Search research">→</button></form>
 <div className="suggest"><span>Try</span>{['Packaging','Power markets','Supplier concentration'].map(q=><Link key={q} href={'/marketplace?q='+encodeURIComponent(q)}>{q}</Link>)}</div>
 <Link href="/marketplace?brief=1" style={{display:"block",fontWeight:700,marginTop:16}}>Write a research brief →</Link><small>Fictional studies · Simulated requests and credits · This browser only</small>
 </div></section>
 <section className="shelf ff-wrap" id="transaction-room"><div className="shelfHead"><h2>Inside the sample catalogue</h2><Link href="/marketplace">Browse studies ↗</Link></div>
 <div className="books">{studies.map(([category,title,author,q,price])=><Link key={q} href={'/marketplace?q='+q}><article><small>{category}</small><h3>{title}</h3><div aria-hidden="true" className="printPattern"/><span>{author}</span></article><div className="bookFoot">{price} demo credits <span>Search topic ↗</span></div></Link>)}</div></section>
 <section id="how-it-works" className="stepsNew"><div className="ff-wrap"><h2>One brief.<br/>Multiple perspectives.</h2><div>{[['Start with a decision','Sales fell after a packaging change. A brand team needs to separate shelf recognition from stock availability.'],['Compare the evidence','Compare shelf tests with shopper diaries. Check which buyers each study covers, what it leaves out and how you can use it.'],['Request access or a quote','Switch to the provider view to respond. Then retrieve the cited excerpt as the buyer and record whether it helped.']].map(([h,p],i)=><article key={h}><small>0{i+1}</small><div><h3>{h}</h3><p>{p}</p></div></article>)}</div></div></section>
 <section className="closing ff-wrap"><h2>Offer a specialist perspective</h2><p>Describe your method, name your sources and set terms for a fictional study.</p><Link className="visit" href="/creators">Open provider studio ↗</Link></section>
 </div>
}