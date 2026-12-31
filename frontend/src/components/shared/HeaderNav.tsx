import Link from 'next/link';
const links=[['Marketplace','/marketplace'],['How it works','/#how-it-works'],['For providers','/creators'],['Developers','/marketplace/docs']] as const;
export function HeaderNav(){return <nav aria-label="Primary navigation" className="ff-nav">{links.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>}
