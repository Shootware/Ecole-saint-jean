import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Présentation — Collège Saint-Jean',
  description: 'Découvrez le Collège Saint-Jean : plus de 50 ans d\'histoire, 600+ élèves, 45 enseignants, 100% réussite au brevet. Un établissement au service de la réussite de chaque élève.',
};

export default function PresentationPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        {/* HERO DE PAGE */}
        <section className="page-hero" aria-labelledby="presentation-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Présentation</span>
                </li>
              </ol>
            </nav>
            <h1 id="presentation-hero-title" className="page-hero-title" data-reveal>Le Collège <em>Saint-Jean</em></h1>
            <p className="page-hero-lead lead" data-reveal>Plus de 50 ans d'engagement au service de la réussite de chaque élève. Une communauté éducative unie par des valeurs fortes : Travail, Discipline, Prière.</p>
          </div>
        </section>

        {/* CONTENU PRINCIPAL - réutilise PresentationSection */}
        <section id="presentation" className="section presentation-section" aria-labelledby="presentation-title">
          <div className="container">
            <div className="presentation-grid grid-12">
              <div className="presentation-content" data-flow>
                <header className="section-header">
                  <h2 id="presentation-title" className="section-head" data-flow>Le Collège Saint-Jean</h2>
                  <p className="section-lead lead">Plus de 50 ans d'engagement au service de la réussite de chaque élève.</p>
                </header>
                <div className="presentation-block" data-reveal data-direction="left">
                  <div className="presentation-block-inner">
                    <p>Fondé en 1972 au cœur de Paris, le Collège Saint-Jean accueille aujourd'hui <strong>plus de 600 élèves</strong> de la 6e à la 3e, encadrés par une équipe de <strong>45 enseignants</strong> passionnés et expérimentés.</p>
                    <p>Notre établissement s'inscrit dans une démarche éducative globale : transmission de savoirs solides, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde. Chaque jeune bénéficie d'un accompagnement personnalisé pour révéler tout son potentiel.</p>
                    <p className="presentation-motto">La devise de l'école — <strong>Travail, Discipline, Prière</strong> — guide l'action quotidienne de toute la communauté éducative. Elle se décline en six valeurs fondamentales qui structurent la vie du collège.</p>
                  </div>
                  <div className="presentation-block-accent" aria-hidden="true" />
                </div>

                <div className="stats-zone" data-reveal data-direction="bottom">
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
              </div>
              <div className="presentation-image" data-reveal data-direction="right">
                <div className="frame grained" data-slot="campus" data-alt="Vue du campus du Collège Saint-Jean">
                  <Image
                    src="/images/saintjeanvueglobale.webp"
                    alt="Campus du Collège Saint-Jean — bâtiment principal, cour et espaces verts"
                    width={700}
                    height={560}
                    priority
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 100vw, (max-width: 1100px) 100vw, 50vw"
                    className="presentation-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALEURS FONDAMENTALES */}
        <section className="values-section page-section" aria-labelledby="valeurs-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="valeurs-title" className="section-head" data-flow>Nos valeurs fondamentales</h2>
              <p className="section-lead lead">Six piliers qui guident chaque jour l'action éducative du collège.</p>
            </header>
            <ul className="values-list values-list--3" role="list">
              <li className="value-item" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">🎯</span>
                <span className="value-name">Excellence</span>
                <span className="value-text">Viser le meilleur pour chaque élève, dans le respect de son rythme et de ses talents.</span>
              </li>
              <li className="value-item" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">🤝</span>
                <span className="value-name">Respect</span>
                <span className="value-text">Cultiver l'écoute, la bienveillance et la considération de l'autre dans toutes les interactions.</span>
              </li>
              <li className="value-item" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">📚</span>
                <span className="value-name">Responsabilité</span>
                <span className="value-text">Apprendre à s'engager, à tenir ses engagements et à assumer ses choix.</span>
              </li>
              <li className="value-item" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">🌍</span>
                <span className="value-name">Ouverture</span>
                <span className="value-text">S'ouvrir au monde, aux cultures, aux langues et aux défis de demain.</span>
              </li>
              <li className="value-item" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">💫</span>
                <span className="value-name">Solidarité</span>
                <span className="value-text">Agir ensemble, s'entraider, partager pour que nul ne reste en marge.</span>
              </li>
              <li className="value-item" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                <span className="value-icon" aria-hidden="true">✝️</span>
                <span className="value-name">Foi</span>
                <span className="value-text">Vivre l'Évangile au quotidien, dans le respect de la conscience de chacun.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="page-cta" aria-labelledby="cta-presentation">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-presentation" className="page-cta-title">Envie d'en savoir plus ?</h2>
            <p className="page-cta-text">Découvrez notre projet éducatif détaillé, l'histoire du collège ou le mot du directeur.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/projet-educatif" className="btn btn--primary">
                Projet éducatif
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/notre-histoire" className="btn btn--outline">
                Notre histoire
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/mot-du-directeur" className="btn btn--outline">
                Mot du directeur
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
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