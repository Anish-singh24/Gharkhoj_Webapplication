import Link from 'next/link';
import type { ReactNode } from 'react';
import { House, ShieldCheck, MapPin, Heart } from 'lucide-react';

export default function AuthShell({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <main className="auth-page">
      <section className="auth-visual">
        <Link href="/" className="brand brand-light"><span className="brand-icon"><House size={21} /></span><span>GharKhoj</span></Link>
        <div className="visual-copy"><span className="eyebrow eyebrow-light">YOUR NEXT CHAPTER STARTS HERE</span><h1>Find a place<br/>to call <em>home.</em></h1><p>Discover rooms, flats and houses in Kathmandu — without the unnecessary hassle.</p></div>
        <div className="visual-note"><div className="note-icon"><MapPin size={18}/></div><div><strong>Made for Kathmandu</strong><span>Connecting local owners and home seekers.</span></div></div>
        <div className="visual-bottom"><span><ShieldCheck size={15}/> A simpler way to find your home</span><span><Heart size={15}/> Made with care in Nepal</span></div>
      </section>
      <section className="auth-content"><div className="auth-card"><Link href="/" className="mobile-brand brand"><span className="brand-icon"><House size={20}/></span>Ghar<span className="brand-accent">Khoj</span></Link><div className="auth-heading"><span className="eyebrow">WELCOME TO GHARKHOJ</span><h2>{title}</h2><p>{subtitle}</p></div>{children}</div><p className="auth-footer">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p></section>
    </main>
  );
}
