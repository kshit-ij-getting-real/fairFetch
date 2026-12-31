import Link from 'next/link';
export default function Page(){
 return <div className="ff-brand">
  <section className="ff-hero">
   <div className="ff-wrap ff-hero-grid">
    <div>
     <span className="ff-eyebrow"><span className="ff-dot"/> THE RESEARCH MARKETPLACE FOR AI</span>
     <h1>Give AI access to <em>knowledge worth paying for.</em></h1>
     <p className="ff-lead">FairFetch connects enterprise AI agents with specialist research providers. Find the right evidence, license it on demand and return citations you can trust.</p>
     <div className="ff-actions"><Link className="ff-btn" href="/marketplace">Explore marketplace <span>↗</span></Link><Link className="ff-btn ff-btn-outline" href="/creators">List your research</Link></div>
     <p className="ff-fine">An early-stage product. Explore the working sandbox with fictional research and demo credits.</p>
    </div>
    <div className="ff-product" aria-label="Illustration of the FairFetch marketplace">
     <div className="ff-product-top"><span><span className="ff-dot"/> Research request</span><span className="ff-mono">AGENT / 001</span></div>
     <div className="ff-query">Why are premium beverage sales softening in one region?</div>
     <div className="ff-product-label">MATCHED RESEARCH <span>2 illustrative results</span></div>
     <div className="ff-mini"><div className="ff-file">R</div><div><strong>Regional packaging and shopper response</strong><small>Market Lens · Answer-only licence</small></div><b>4 cr</b></div>
     <div className="ff-mini"><div className="ff-file">R</div><div><strong>Premium beverage adoption in urban India</strong><small>Fieldwork Studio · Answer-only licence</small></div><b>6 cr</b></div>
     <div className="ff-product-label">ILLUSTRATIVE RECEIPT</div>
     <div className="ff-receipt"><div><small>Research provider</small><strong>3 credits</strong></div><span>+</span><div><small>FairFetch fee</small><strong>1 credit</strong></div><span>=</span><div><small>Agent spend</small><strong>4 credits</strong></div></div>
     <div className="ff-product-foot"><span>✓ Citation attached</span><span>✓ Licence recorded</span></div>
    </div>
   </div>
  </section>
  <section className="ff-wrap ff-strip"><span>FOR STRATEGY & INSIGHTS TEAMS</span><span>FOR INVESTMENT RESEARCH</span><span>FOR AI PRODUCT TEAMS</span></section>
  <section className="ff-wrap ff-section" id="how-it-works">
   <div className="ff-section-head"><div><span className="ff-eyebrow">HOW FAIRFETCH WORKS</span><h2>One marketplace.<br/>Two sides of the transaction.</h2></div><p>Specialist research already exists outside the open web. FairFetch makes it discoverable and purchasable through a common interface.</p></div>
   <div className="ff-steps">
    { [['01','Discover','Search across listed research by business question, topic or provider.'],['02','License','Review the provider, scope, permitted use and price before retrieving.'],['03','Retrieve','Get a bounded excerpt with a source citation and an auditable receipt.']].map(([num,title,body])=><article key={num}><span className="ff-num">{num}</span><h3>{title}</h3><p>{body}</p></article>) }
   </div>
  </section>
  <section className="ff-audiences"><div className="ff-wrap ff-aud-grid"><article><span className="ff-eyebrow">FOR BUYERS</span><h2>Better evidence for every business decision.</h2><p>Give your research agents a single place to discover specialist insights, understand access terms and retrieve material with a citation.</p><ul><li>Find research beyond the open web</li><li>Know the price and licence before access</li><li>Keep a record of research use</li></ul><Link className="ff-btn" href="/marketplace">Try the buyer workspace ↗</Link></article><article><span className="ff-eyebrow">FOR PROVIDERS</span><h2>A new distribution channel for research.</h2><p>Make your research discoverable to AI applications while controlling how it is used, priced and attributed.</p><ul><li>List metadata without exposing the source</li><li>Set machine-use terms and price</li><li>Track usage and proposed earnings</li></ul><Link className="ff-btn ff-btn-outline" href="/creators">Explore provider tools ↗</Link></article></div></section>
  <section className="ff-wrap ff-section" id="transaction-room"><div className="ff-section-head"><div><span className="ff-eyebrow">SEE THE PRODUCT</span><h2>Try a research transaction.</h2></div><p>Search six illustrative research listings, review licence terms and use sandbox credits to retrieve a cited excerpt. No real money changes hands.</p></div><div className="ff-preview"><div><span className="ff-eyebrow">MARKETPLACE SANDBOX</span><h3>From a business question to an evidence receipt.</h3><p>Browse research from consumer markets, energy and industry, and investment research. Try multiple purchases and track your credits.</p><Link className="ff-btn" href="/marketplace">Open marketplace ↗</Link></div><div className="ff-stack"><div>01 <strong>Search the catalogue</strong></div><div>02 <strong>Review cost and licence</strong></div><div>03 <strong>Retrieve and inspect receipt</strong></div></div></div></section>
  <section className="ff-final"><div className="ff-wrap"><span className="ff-eyebrow">THE NEXT FRONTIER</span><h2>AI makes knowledge easier to use.<br/>The world needs better ways to buy it.</h2><p>We're starting with specialist commercial and investment research. Our next milestone is a paid pilot with a real research provider and buyer.</p><Link className="ff-btn ff-btn-light" href="/signup?role=aiclient">Join the early-access programme ↗</Link></div></section>
 </div>
}
