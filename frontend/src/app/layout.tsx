import type {Metadata} from 'next';
import Link from 'next/link';
import {Logo} from '@/components/Logo';
import {AuthActions} from '@/components/AuthActions';
import {AuthStateProvider} from '@/components/auth/AuthStateProvider';
import {HeaderNav} from '@/components/shared/HeaderNav';
import {ToastProvider} from '@/components/toast/ToastProvider';
import './globals.css';
export const metadata:Metadata={title:{default:'FairFetch — The research marketplace for AI agents',template:'%s | FairFetch'},description:'Discover specialist research, review access terms, and retrieve cited evidence with FairFetch. An early-stage marketplace for enterprise AI agents and research providers.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AuthStateProvider><ToastProvider><div className="flex min-h-screen flex-col"><header className="sticky top-0 z-40 border-b border-[#D6E3F3] bg-[#F7FAFF]/95 backdrop-blur"><div className="ff-wrap flex flex-wrap items-center justify-between gap-4 py-4"><Link href="/" aria-label="FairFetch home" className="flex items-center gap-2"><Logo size={32}/><span className="text-[22px] font-bold tracking-[-0.06em] text-[#092D63]">FairFetch</span></Link><HeaderNav/><AuthActions className="hidden items-center gap-4 lg:flex"/></div></header><main className="flex-1">{children}</main><footer className="border-t border-[#D6E3F3] bg-[#F7FAFF]"><div className="ff-wrap flex flex-wrap items-center justify-between gap-3 py-8 text-sm text-[#405879]"><Link href="/" className="font-bold text-[#092D63]">FairFetch</Link><span>The marketplace for specialist research</span><Link href="/marketplace/docs">API docs</Link><Link href="/demo">Transaction walkthrough</Link><AuthActions variant="footer"/></div></footer></div></ToastProvider></AuthStateProvider></body></html>}
