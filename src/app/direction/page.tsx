import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Direction — Collège Saint-Jean',
  description: 'Découvrez l\'équipe de direction du Collège Saint-Jean : le mot du directeur Jean-Marc Dubois, sa biographie, son parcours et la vision éducative de l\'établissement.',
};

export default function DirectionPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        {/* HERO DE PAGE */}
        <section className="page-hero" aria-labelledby="direction-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Direction</span>
                </li>
              </ol>
            </nav>
            <h1 id="direction-hero-title" className="page-hero-title" data-reveal>La <em>Direction</em></h1>
            <p className="page-hero-lead lead" data-reveal>Une équipe engagée au service de la réussite de chaque élève. Découvrez la vision et le parcours de Jean-Marc Dubois, directeur depuis 2012.</p>
          </div>
        </section>

        {/* CARDS DE NAVIGATION VERS LES SOUS-PAGES */}
        <section className="section direction-cards" aria-labelledby="direction-cards-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="direction-cards-title" className="section-head" data-flow>Notre direction</h2>
              <p className="section-lead lead">Accédez aux contenus détaillés de la direction du collège.</p>
            </header>
            <div className="direction-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="direction-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <div className="direction-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M17 8h-8"/><path d="M13 12h-4"/><path d="M9 16h-8"/></svg>
                </div>
                <h3 className="direction-card-title">Mot du directeur</h3>
                <p className="direction-card-text">Le message complet de Jean-Marc Dubois aux familles, aux élèves et à la communauté éducative. Vision, valeurs et engagement au quotidien.</p>
                <a href="/mot-du-directeur" className="direction-card-link">
                  Lire le message complet
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </article>

              <article className="direction-card" data-reveal style={{ '--delay': '120ms' } as React.CSSProperties}>
                <div className="direction-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <h3 className="direction-card-title">Biographie</h3>
                <p className="direction-card-text">Le parcours de Jean-Marc Dubois : agrégé d\'histoire-géographie, 30+ ans dans l\'enseignement, directeur du collège depuis 2012.</p>
                <a href="/mot-du-directeur#biographie" className="direction-card-link">
                  Découvrir la biographie
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </article>

              <article className="direction-card" data-reveal style={{ '--delay': '240ms' } as React.CSSProperties}>
                <div className="direction-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
                <h3 className="direction-card-title">Parcours professionnel</h3>
                <p className="direction-card-text">La frise chronologique complète : de l\'agrégation en 1990 à la direction du collège, en passant par la vie scolaire et les grands projets.</p>
                <a href="/mot-du-directeur#parcours" className="direction-card-link">
                  Voir la frise chronologique
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* APERÇU RAPIDE DU DIRECTEUR */}
        <section id="directeur-apercu" className="section director-preview" aria-labelledby="preview-title">
          <div className="container">
            <div className="director-grid grid-12">
              <div className="director-photo" data-reveal data-direction="left">
                <div className="frame grained" data-slot="director" data-alt="Portrait du directeur Jean-Marc Dubois">
                  <Image src="/images/directeur.webp" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width={600} height={720} priority sizes="(max-width: 600px) 100vw, (max-width: 900px) 100vw, (max-width: 1100px) 100vw, 50vw" />
                </div>
              </div>
              <div className="director-text" data-reveal data-direction="right">
                <h2 id="preview-title" className="section-head" data-flow>Jean-Marc Dubois</h2>
                <p className="director-role">Directeur du Collège Saint-Jean <span className="director-since">depuis 2012</span></p>
                <div className="director-quote-wrap">
                  <blockquote className="director-quote">« Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient. »</blockquote>
                </div>
                <p>Avec plus de 30 ans d'expérience dans l'enseignement et la direction d'établissement, Jean-Marc Dubois incarne la vision éducative du collège : exigence académique, accompagnement personnalisé et épanouissement de chaque jeune.</p>
                <p>Agrégé d'histoire-géographie, père de trois enfants, il a fait de l'écoute et de la proximité les piliers de son action quotidienne auprès des 600 élèves et 45 enseignants du collège.</p>
                <div className="director-stats" role="list" aria-label="Chiffres clés du directeur">
                  <div className="director-stat" role="listitem">
                    <span className="director-stat-number">30+</span>
                    <span className="director-stat-label">ans d'expérience</span>
                  </div>
                  <div className="director-stat" role="listitem">
                    <span className="director-stat-number">2012</span>
                    <span className="director-stat-label">nomination direction</span>
                  </div>
                  <div className="director-stat" role="listitem">
                    <span className="director-stat-number">45</span>
                    <span className="director-stat-label">enseignants encadrés</span>
                  </div>
                </div>
                <div className="director-preview-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                  <a href="/mot-du-directeur" className="btn btn--primary">
                    Lire le mot complet
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </a>
                  <a href="/projet-educatif" className="btn btn--outline">
                    Projet éducatif
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="page-cta" aria-labelledby="cta-direction">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-direction" className="page-cta-title">Besoin d'un rendez-vous ?</h2>
            <p className="page-cta-text">La direction est à votre écoute. Contactez le secrétariat pour prendre rendez-vous avec M. Dubois.</p>
            <a href="/contact" className="btn btn--primary">
              Contacter le secrétariat
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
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