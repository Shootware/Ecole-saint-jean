'use client';

import Image from 'next/image';
import { useState } from 'react';
import DynamicYear from '@/components/DynamicYear';
import GooeyNav, { type NavLinkItem } from '@/components/GooeyNav';
import MobileNavDrawer from '@/components/MobileNavDrawer';
import CyclesSection from '@/components/CyclesSection';
import InfrastructuresSection from '@/components/InfrastructuresSection';
import ActualitesSection from '@/components/ActualitesSection';
import GalerieSection from '@/components/GalerieSection';
import HeroSection from '@/components/HeroSection';
import PresentationSection from '@/components/PresentationSection';
import DirectorSection from '@/components/DirectorSection';
import ValuesSection from '@/components/ValuesSection';
import CTAFinalSection from '@/components/CTAFinalSection';

const homeNavLinks: NavLinkItem[] = [
  { href: '#presentation', label: 'Présentation' },
  { href: '#directeur', label: 'Direction' },
  { href: '#cycles', label: 'Enseignement' },
  { href: '#infrastructures', label: 'Infrastructures' },
  { href: '#actualites', label: 'Actualités' },
  { href: '#galerie', label: 'Galerie' },
];

export default function Home() {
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
          <GooeyNav links={homeNavLinks} />
          <div className="nav-actions">
            <a href="#inscription" className="btn btn--primary">Contact & Inscription</a>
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
        links={homeNavLinks}
        showLangSelect
        showCtaButtons
      />

      <main id="main-content">
        <HeroSection />
        <PresentationSection />
        <DirectorSection />
        {/* D. CYCLES D'ENSEIGNEMENT */}
        <CyclesSection />

        {/* E. INFRASTRUCTURES */}
        <InfrastructuresSection />

        <ValuesSection />

        {/* G. ACTUALITÉS & ÉVÉNEMENTS */}
        <ActualitesSection />

        {/* H. GALERIE */}
        <GalerieSection />

        <CTAFinalSection />
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-grid grid-12">
          <div className="footer-brand" style={{ gridColumn: '1 / 7' }}>
            <a href="/" className="footer-wordmark" aria-label="Collège Saint-Jean — Accueil">
              <Image
                className="footer-wordmark-logo"
                src="/images/logo-ecole-saint-jean.webp"
                alt=""
                aria-hidden="true"
                width={56}
                height={56}
              />
              <span>Collège Saint-Jean</span>
            </a>
            <p className="footer-tagline">Excellence éducative · Valeurs humaines · Ouverture au monde</p>
            <address className="footer-address">
              123 Rue de l'Éducation<br />
              75000 Paris — France<br />
              <a href="tel:+33123456789">+33 1 23 45 67 89</a><br />
              <a href="mailto:contact@college-saint-jean.fr">contact@college-saint-jean.fr</a>
            </address>
          </div>
          <nav className="footer-nav" style={{ gridColumn: '7 / 10' }} aria-label="Liens utiles">
            <h3 className="footer-head">Liens rapides</h3>
            <ul>
              <li><a href="#presentation">Présentation</a></li>
              <li><a href="#directeur">Direction</a></li>
              <li><a href="#cycles">Enseignement</a></li>
              <li><a href="#infrastructures">Infrastructures</a></li>
              <li><a href="#actualites">Actualités</a></li>
              <li><a href="#galerie">Galerie</a></li>
              <li><a href="#inscription">Inscription</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <nav className="footer-legal" style={{ gridColumn: '10 / 13' }} aria-label="Informations légales">
            <h3 className="footer-head">Légal</h3>
            <ul>
              <li><a href="#mentions">Mentions légales</a></li>
              <li><a href="#privacy">Politique de confidentialité</a></li>
              <li><a href="#cookies">Gestion des cookies</a></li>
              <li><a href="#accessibilite">Accessibilité</a></li>
              <li><a href="#plan-site">Plan du site</a></li>
            </ul>
            <p className="footer-copy">© <DynamicYear /> Collège Saint-Jean. Tous droits réservés.</p>
          </nav>
        </div>
        <div className="footer-credits" data-credits>
          <small>Photographies : campus (Équipe collège), directeur (archives établissement), vie scolaire (équipe pédagogique).</small>
        </div>
      </footer>
    </>
  );
}