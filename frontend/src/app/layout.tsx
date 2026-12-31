import type {Metadata} from 'next';
import Link from 'next/link';
import {Logo} from '@/components/Logo';
import {AuthActions} from '@/components/AuthActions';
import {AuthStateProvider} from '@/components/auth/AuthStateProvider';
import {HeaderNav} from '@/components/shared/HeaderNav';
import {ToastProvider} from '@/components/toast/ToastProvider';
import './globals.css';
export const metadata:Metadata={title:{default:'FairFetch — The research marketplace for AI agents',template:'%s | FairFetch'},description:'Discover specialist research, review access terms, and retrieve cited evidence with FairFetch. An early-stage marketplace for enterprise AI agents and research providers.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AuthStateProvider><ToastProvider><div className="flex min-h-screen flex-col"><header className="sticky top-0 z-40 border-b border-[#d9ded2] bg-white/95 backdrop-blur"><div className="ff-wrap mast"><Link href="/" aria-label="FairFetch home" className="flex items-center gap-2"><Logo size={32}/><span className="text-[22px] font-bold tracking-[-0.06em] text-[#143a35]">FairFetch</span></Link><HeaderNav/><Link href="/marketplace" className="visit">Browse research ↗</Link></div></header><main className="flex-1">{children}</main><footer className="border-t border-[#d9ded2] bg-[#f5f5ed]"><div className="ff-wrap flex flex-wrap items-center justify-between gap-3 py-8 text-sm text-[#56706a]"><Link href="/" className="font-bold text-[#143a35]">FairFetch</Link><span>Specialist research for AI agents</span><Link href="/marketplace/docs">API docs</Link><Link href="/demo">Transaction walkthrough</Link><AuthActions variant="footer"/></div></footer></div></ToastProvider></AuthStateProvider></body></html>}
