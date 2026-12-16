'use client';

import Image from 'next/image';
import { useState } from 'react';
import DynamicYear from '@/components/DynamicYear';
import FolderMenu from '@/components/FolderMenu';
import GooeyNav, { type NavLinkItem } from '@/components/GooeyNav';
import MobileNavDrawer from '@/components/MobileNavDrawer';
import PhotoCarousel from '@/components/PhotoCarousel';
import TypingLead from '@/components/TypingLead';
import CyclesSection from '@/components/CyclesSection';
import InfrastructuresSection from '@/components/InfrastructuresSection';
import ActualitesSection from '@/components/ActualitesSection';
import GalerieSection from '@/components/GalerieSection';
import { valeursAccueil } from '@/data/values';

const homeNavLinks: NavLinkItem[] = [
  { href: '#presentation', label: 'Présentation' },
  { href: '#directeur', label: 'Direction' },
  { href: '#cycles', label: 'Enseignement' },
  { href: '#infrastructures', label: 'Infrastructures' },
  { href: '#actualites', label: 'Actualités' },
  { href: '#galerie', label: 'Galerie' },
];

const historyPhotos = [
  { src: '/images/college.webp', alt: 'Le bâtiment du Collège Saint-Jean' },
  { src: '/images/eleve-classe.webp', alt: 'Élèves en classe au Collège Saint-Jean' },
  { src: '/images/bibliotheque.webp', alt: 'La bibliothèque du collège' },
  { src: '/images/eleve-laboratoire.webp', alt: 'Élèves en travaux pratiques au laboratoire' },
  { src: '/images/eleve-college.webp', alt: 'Élèves dans la cour du collège' },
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
        {/* A. HERO SECTION */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-badge" data-reveal>
                <span className="badge badge--outline-light" style={{ borderColor: 'var(--color-ink-inverse)', color: 'var(--color-ink-inverse)' }}>
                  Travail – Discipline – Prière
                </span>
              </div>
              <h1 id="hero-title" className="hero-head" data-reveal>
                <span className="misreg" data-text="Excellence">Excellence</span> éducative, valeurs humaines
              </h1>
              <TypingLead
                id="hero-typing"
                className="hero-lead lead typing"
                text="Un collège où chaque élève grandit, apprend et s'épanouit dans un cadre bienveillant et exigeant."
                data-reveal
              />
              <div className="hero-actions" data-reveal>
                <a href="#inscription" className="btn btn--on-dark btn--lg">Inscrire mon enfant</a>
                <a href="#contact" className="btn btn--outline-light btn--lg">Visiter l'établissement</a>
              </div>
            </div>
          </div>
        </section>

        {/* B. PRÉSENTATION DE L'ÉTABLISSEMENT */}
        <section id="presentation" className="section presentation-section" aria-labelledby="presentation-title">
          <div className="container">
            <div className="presentation-grid grid-12">
              <div className="presentation-content" style={{ gridColumn: '1 / 8' }} data-flow>
                <header className="section-header">
                  <h2 id="presentation-title" className="section-head" data-flow>Le Collège Saint-Jean</h2>
                  <p className="section-lead lead">Plus de 50 ans d'engagement au service de la réussite de chaque élève.</p>
                </header>
                <div className="presentation-block" data-reveal>
                  <div className="presentation-block-inner">
                    <p>Fondé en 1972 au cœur de Paris, le Collège Saint-Jean accueille aujourd'hui <strong>plus de 600 élèves</strong> de la 6e à la 3e, encadrés par une équipe de <strong>45 enseignants</strong> passionnés et expérimentés.</p>
                    <p>Notre établissement s'inscrit dans une démarche éducative globale : transmission de savoirs solides, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde. Chaque jeune bénéficie d'un accompagnement personnalisé pour révéler tout son potentiel.</p>
                    <p className="presentation-motto">La devise de l'école — <strong>Travail, Discipline, Prière</strong> — guide l'action quotidienne de toute la communauté éducative. Elle se décline en six valeurs fondamentales qui structurent la vie du collège.</p>
                  </div>
                  <div className="presentation-block-accent" aria-hidden="true" />
                </div>

                {/* Stats dans une zone précise avec animation séquentielle */}
                <div className="stats-zone" data-reveal>
                  <div className="stats-grid" role="list" aria-label="Chiffres clés">
                    <div className="stat-card" role="listitem" style={{ '--delay': '0ms' } as React.CSSProperties}>
                      <div className="stat-card-inner">
                        <span className="stat-number">600+</span>
                        <span className="stat-label">élèves accueillis</span>
                      </div>
                    </div>
                    <div className="stat-card" role="listitem" style={{ '--delay': '120ms' } as React.CSSProperties}>
                      <div className="stat-card-inner">
                        <span className="stat-number">45</span>
                        <span className="stat-label">enseignants</span>
                      </div>
                    </div>
                    <div className="stat-card" role="listitem" style={{ '--delay': '240ms' } as React.CSSProperties}>
                      <div className="stat-card-inner">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">ans d'histoire</span>
                      </div>
                    </div>
                    <div className="stat-card" role="listitem" style={{ '--delay': '360ms' } as React.CSSProperties}>
                      <div className="stat-card-inner">
                        <span className="stat-number">100%</span>
                        <span className="stat-label">réussite au brevet</span>
                      </div>
                    </div>
                  </div>
                </div>
                <a href="/presentation" className="btn btn--primary" data-reveal>
                  Découvrir la présentation complète
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
              <div className="presentation-image" style={{ gridColumn: '8 / 13' }} data-reveal>
                <div className="frame grained" data-slot="campus" data-alt="Vue du campus du Collège Saint-Jean">
                  <Image
                    src="/images/saintjeanvueglobale.webp"
                    alt="Campus du Collège Saint-Jean — bâtiment principal, cour et espaces verts"
                    width={700}
                    height={560}
                    priority
                    sizes="(max-width: 1100px) 100vw, 50vw"
                    className="presentation-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C. MOT DU DIRECTEUR */}
        <section id="directeur" className="section director-welcome" aria-labelledby="director-title">
          <div className="container">
            <div className="director-grid grid-12">
              <div className="director-text" id="director-text">
                <h2 id="director-title" className="section-head" data-flow>Mot du directeur</h2>
                <div className="director-content">
                  <p className="director-quote">Bienvenue au Collège Saint-Jean. Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient.</p>
                  <p>Notre établissement accompagne les jeunes depuis plus de 50 ans dans une démarche éducative globale : transmission des savoirs, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde.</p>
                  <p>Chaque membre de notre communauté — enseignants, personnels, familles — partage cette ambition : offrir à chaque élève les clés de sa réussite personnelle et collective.</p>
                  <div className="director-signature-wrap">
                    <Image className="director-signature-img" src="/images/directeur.webp" alt="" aria-hidden="true" width={56} height={56} loading="lazy" />
                    <div className="director-signature-text">
                      <cite className="director-signature-name">Jean-Marc Dubois</cite>
                      <span className="director-signature-role">Directeur du Collège Saint-Jean</span>
                    </div>
                  </div>
                  <a href="/mot-du-directeur" className="director-cta">Lire le mot complet du directeur</a>
                </div>
              </div>
              <div className="director-photo" id="director-photo">
                <div className="frame grained" data-slot="director" data-alt="Portrait du directeur Jean-Marc Dubois">
                  <Image src="/images/directeur.webp" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width={600} height={720} priority sizes="(max-width: 1100px) 100vw, 50vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. CYCLES D'ENSEIGNEMENT */}
        <CyclesSection />

        {/* E. INFRASTRUCTURES */}
        <InfrastructuresSection />

        {/* F. VALEURS — déjà dans la section Histoire, mais on ajoute un renvoi */}
        <section id="valeurs" className="section values-highlight" aria-labelledby="valeurs-title">
          <div className="container">
            <header className="section-header" data-reveal>
              <h2 id="valeurs-title" className="section-head">Nos valeurs fondamentales</h2>
              <p className="section-lead lead">Six piliers qui guident chaque jour la vie de notre établissement.</p>
            </header>
            <ul className="values-list values-list--3" role="list">
              {valeursAccueil.map((v, index) => (
                <li key={v.name} className="value-item card" data-reveal data-reveal-delay={index * 100}>
                  <span className="value-icon" aria-hidden="true">{v.icon}</span>
                  <span className="value-name">{v.name}</span>
                  <span className="value-text">{v.text}</span>
                </li>
              ))}
            </ul>
            <div className="values-cta" data-reveal>
              <a href="/projet-educatif" className="btn btn--secondary">
                Voir les 6 valeurs fondamentales
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* G. ACTUALITÉS & ÉVÉNEMENTS */}
        <ActualitesSection />

        {/* H. GALERIE */}
        <GalerieSection />

        {/* I. APPEL À L'ACTION FINAL */}
        <section id="cta-final" className="section cta-final-section" aria-labelledby="cta-final-title">
          <div className="container">
            <div className="cta-final-card card card--elevated" data-reveal>
              <div className="cta-final-content">
                <h2 id="cta-final-title" className="section-head">Prêt à nous rejoindre ?</h2>
                <p className="lead">Inscrivez votre enfant, venez nous rencontrer ou posez-nous vos questions. L'équipe du Collège Saint-Jean est à votre écoute.</p>
                <div className="cta-final-actions">
                  <a href="#inscription" className="btn btn--primary btn--lg">
                    Préinscription en ligne
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                  </a>
                  <a href="#contact" className="btn btn--outline btn--lg">
                    Nous contacter
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </a>
                  <a href="/actualites/portes-ouvertes-2026" className="btn btn--ghost btn--lg">
                    Portes ouvertes 18 oct.
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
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