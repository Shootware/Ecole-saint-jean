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
          <a href="/" className="wordmark" aria-label="Collège Saint-Jean — Accueil">
            <Image
              className="wordmark-logo"
              src="/images/logo-ecole-saint-jean.webp"
              alt=""
              aria-hidden="true"
              width={44}
              height={44}
              priority
            />
            <span>Collège Saint-Jean</span>
          </a>
          <GooeyNav links={pageNavLinks} label="Navigation des pages" />
          <div className="nav-actions">
            <div className="lang-select" role="group" aria-label="Sélection de la langue">
              <button className="lang-btn active" data-lang="fr" aria-pressed="true" aria-label="Français">FR</button>
              <button className="lang-btn" data-lang="en" aria-pressed="false" aria-label="English">EN</button>
              <button className="lang-btn" data-lang="es" aria-pressed="false" aria-label="Español">ES</button>
            </div>
            <a href="/" className="btn btn--secondary">Retour à l'accueil</a>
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
