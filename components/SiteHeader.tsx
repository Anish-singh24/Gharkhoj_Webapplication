'use client';

import Link from 'next/link';
import { useState } from 'react';
import { House, Menu, X } from 'lucide-react';

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" onClick={closeMenu}><span className="brand-icon"><House size={21} /></span><span>Ghar<span className="brand-accent">Khoj</span></span></Link>
        <nav className={`desktop-nav${isMenuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Main navigation">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/#properties" onClick={closeMenu}>Find a home</Link>
          <Link href="/#how-it-works" onClick={closeMenu}>How it works</Link>
        </nav>
        <div className="nav-actions"><Link className="nav-login" href="/login" onClick={closeMenu}>Log in</Link><Link className="btn btn-small" href="/register" onClick={closeMenu}>Get started</Link></div>
        <button className="mobile-menu" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isMenuOpen} aria-controls="primary-navigation">
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
