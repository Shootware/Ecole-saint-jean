'use client';

import Image from 'next/image';
import DynamicYear from '@/components/DynamicYear';
import MainNav from '@/components/MainNav';
import HeroSection from '@/components/HeroSection';
import CTAFinalSection from '@/components/CTAFinalSection';

const teaserItems = [
  {
    href: '/presentation',
    label: 'Présentation',
    text: 'Plus de 50 ans d\'histoire, 600+ élèves, 100% réussite au brevet. Nos valeurs : Travail, Discipline, Prière.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M17 8h-8"/>
        <path d="M13 12h-4"/>
        <path d="M9 16h-8"/>
      </svg>
    ),
  },
  {
    href: '/direction',
    label: 'Direction',
    text: 'Le mot du directeur Jean-Marc Dubois, sa biographie et son parcours de 30+ ans au service de l\'éducation.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
  },
  {
    href: '/enseignement',
    label: 'Enseignement',
    text: 'Cycles, programmes, section européenne, options, accompagnement personnalisé et résultats d\'examen.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
  },
  {
    href: '/infrastructures',
    label: 'Infrastructures',
    text: 'Laboratoires, CDI, gymnase, chapelle, cour, espaces verts, restauration, internat. Visite virtuelle disponible.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    href: '/actualites',
    label: 'Actualités',
    text: 'Toutes les nouvelles du collège : événements, sorties, projets pédagogiques, vie de la communauté.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8"/>
        <path d="M12 17v4"/>
      </svg>
    ),
  },
  {
    href: '/galerie',
    label: 'Galerie',
    text: 'Photos et vidéos de la vie au collège : événements, sorties, classes, infrastructures, moments forts.',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8"/>
        <path d="M12 17v4"/>
      </svg>
    ),
  },
];

const stats = [
  { number: '600+', label: 'élèves accueillis' },
  { number: '45', label: 'enseignants passionnés' },
  { number: '50+', label: 'ans d\'histoire' },
  { number: '100%', label: 'réussite au brevet' },
];

const values = [
  { icon: '🎯', label: 'Excellence' },
  { icon: '🤝', label: 'Respect' },
  { icon: '📚', label: 'Responsabilité' },
  { icon: '🌍', label: 'Ouverture' },
  { icon: '💫', label: 'Solidarité' },
  { icon: '✝️', label: 'Foi' },
];

export default function Home() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        {/* HERO - Only hero on landing page (includes info ticker at bottom) */}
        <HeroSection />

        {/* STATS STRIP - Chiffres clés */}
        <section className="stats-strip" aria-labelledby="stats-title">
          <div className="container">
            <h2 id="stats-title" className="visually-hidden">Chiffres clés du collège</h2>
            <div className="stats-grid" role="list" aria-label="Statistiques principales">
              {stats.map((stat, i) => (
                <div key={stat.label} className="stat-item" role="listitem" style={{ '--delay': `${i * 100}ms` } as React.CSSProperties} data-reveal data-direction="bottom">
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUE PILLS - Aperçu des valeurs */}
        <section className="values-pills" aria-labelledby="values-pills-title">
          <div className="container">
            <h2 id="values-pills-title" className="visually-hidden">Nos valeurs fondamentales</h2>
            <ul className="values-pills-list" role="list">
              {values.map((value, i) => (
                <li key={value.label} className="value-pill" style={{ '--delay': `${i * 80}ms` } as React.CSSProperties} data-reveal data-direction="bottom">
                  <span className="value-pill-icon" aria-hidden="true">{value.icon}</span>
                  <span>{value.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* TEASER CARDS - Links to section pages */}
        <section className="teaser-cards" aria-labelledby="teaser-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="teaser-title" className="section-head" data-flow>Découvrir le collège</h2>
              <p className="section-lead lead">Naviguez vers les sections détaillées pour tout savoir sur notre établissement.</p>
            </header>
            <div className="teaser-grid" role="list">
              {teaserItems.map((item, i) => (
                <article key={item.href} className="teaser-card" role="listitem" data-reveal style={{ '--delay': `${i * 100}ms` } as React.CSSProperties}>
                  <div className="teaser-card-icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3 className="teaser-card-title">{item.label}</h3>
                  <p className="teaser-card-text">{item.text}</p>
                  <a href={item.href} className="teaser-card-link">
                    En savoir plus
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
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