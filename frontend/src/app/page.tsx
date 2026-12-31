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
 <h1>Specialist research<br/><em>for AI agents.</em></h1>
 <p>Find the study behind a business question. Check the price and usage rights before your agent retrieves a cited excerpt.</p>
 <form action="/marketplace" method="get" className="ask">
 <input aria-label="Search the research catalogue" name="q" maxLength={500} placeholder="Search studies by topic, provider or finding"/>
 <button aria-label="Search research">→</button></form>
 <div className="suggest"><span>Try</span>{['Packaging','Power markets','Supplier concentration'].map(q=><Link key={q} href={'/marketplace?q='+encodeURIComponent(q)}>{q}</Link>)}</div>
 <small>100 demo credits · Sample studies only · No payment required</small>
 </div></section>
 <section className="shelf ff-wrap" id="transaction-room"><div className="shelfHead"><h2>Inside the sample catalogue</h2><Link href="/marketplace">View all six studies ↗</Link></div>
 <div className="books">{studies.map(([category,title,author,q,price])=><Link key={q} href={'/marketplace?q='+q}><article><small>{category}</small><h3>{title}</h3><div aria-hidden="true" className="printPattern"/><span>{author}</span></article><div className="bookFoot">{price} demo credits <span>View study ↗</span></div></Link>)}</div></section>
 <section id="how-it-works" className="stepsNew"><div className="ff-wrap"><h2>What happens when<br/>an agent asks?</h2><div>{[['Find a relevant study','Search by topic across providers. Compare the scope of each study before spending credits.'],['Review the licence','Check what the agent may quote, how long it can keep the answer and how much access costs.'],['Trace the answer','Open the sample excerpt and its page citation. The receipt shows the provider’s share and the FairFetch fee.']].map(([h,p],i)=><article key={h}><small>0{i+1}</small><div><h3>{h}</h3><p>{p}</p></div></article>)}</div></div></section>
 <section className="closing ff-wrap"><h2>Publish specialist research?</h2><p>Add a sample finding, set a price and open it as a buyer in the same browser.</p><Link className="visit" href="/creators">Open provider studio ↗</Link></section>
 </div>
}