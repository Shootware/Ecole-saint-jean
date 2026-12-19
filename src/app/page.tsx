'use client';

import Image from 'next/image';
import DynamicYear from '@/components/DynamicYear';
import MainNav from '@/components/MainNav';
import HeroSection from '@/components/HeroSection';
import WelcomeSimple from '@/components/WelcomeSimple';
import RentreeScolaire from '@/components/RentreeScolaire';

export default function Home() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        {/* HERO - Only hero on landing page (includes info ticker at bottom) */}
        <HeroSection />

        {/* SIMPLE WELCOME MESSAGE */}
        <WelcomeSimple />

        {/* RENTRÉE SCOLAIRE 2026-2027 - Innovative info block with expandable supply lists */}
        <RentreeScolaire />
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
              <li><a href="/presentation">Présentation</a></li>
              <li><a href="/direction">Direction</a></li>
              <li><a href="/enseignement">Enseignement</a></li>
              <li><a href="/infrastructures">Infrastructures</a></li>
              <li><a href="/actualites">Actualités</a></li>
              <li><a href="/galerie">Galerie</a></li>
              <li><a href="/inscription">Inscription</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </nav>
          <nav className="footer-legal" style={{ gridColumn: '10 / 13' }} aria-label="Informations légales">
            <h3 className="footer-head">Légal</h3>
            <ul>
              <li><a href="/mentions-legales">Mentions légales</a></li>
              <li><a href="/politique-confidentialite">Politique de confidentialité</a></li>
              <li><a href="/gestion-cookies">Gestion des cookies</a></li>
              <li><a href="/accessibilite">Accessibilité</a></li>
              <li><a href="/plan-site">Plan du site</a></li>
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