'use client';

import Image from 'next/image';
import { useState } from 'react';
import GooeyNav, { type NavLinkItem } from '@/components/GooeyNav';
import MobileNavDrawer from '@/components/MobileNavDrawer';

const pageNavLinks: NavLinkItem[] = [
  { href: '/', label: 'Accueil' },
  { href: '/#histoire', label: 'Histoire & Valeurs' },
  { href: '/mot-du-directeur#biographie', label: 'Biographie' },
  { href: '/mot-du-directeur#parcours', label: 'Parcours' },
  { href: '/projet-educatif', label: 'Projet éducatif' },
];

export default function SimpleNav() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <header className="nav" role="banner">
        <div className="container nav-inner">
          <a href="/" className="wordmark wordmark--large" aria-label="Collège Saint-Jean — Accueil">
            <Image
              className="wordmark-logo wordmark-logo--xlarge"
              src="/images/logo-ecole-saint-jean.webp"
              alt=""
              aria-hidden="true"
              width={120}
              height={120}
              priority
            />
          </a>
          <GooeyNav links={pageNavLinks} label="Navigation des pages" />
          <div className="nav-actions">
            <a href="/contact" className="btn btn--primary">Contact & Inscription</a>
          </div>
          <button
            className="nav-hamburger"
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileNavOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            <div className="hamburger-box">
              <span className="hamburger-line" aria-hidden="true" />
              <span className="hamburger-line" aria-hidden="true" />
              <span className="hamburger-line" aria-hidden="true" />
            </div>
          </button>
        </div>
      </header>
      <MobileNavDrawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        links={pageNavLinks}
        showLangSelect={false}
        showCtaButtons={false}
      />
    </>
  );
}
