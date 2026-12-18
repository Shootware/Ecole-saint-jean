import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Notre histoire — Collège Saint-Jean',
  description: 'Plus de 50 ans d\'histoire du Collège Saint-Jean : fondation en 1972, étapes clés, directeurs successifs, évolution du campus et engagement éducatif constant.',
};

export default function NotreHistoirePage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="histoire-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Notre histoire</span></li>
              </ol>
            </nav>
            <h1 id="histoire-hero-title" className="page-hero-title" data-reveal>Notre <em>Histoire</em></h1>
            <p className="page-hero-lead lead" data-reveal>Plus de 50 ans au service de l'éducation. De la fondation en 1972 à aujourd'hui, découvrez les grandes étapes qui ont façonné le Collège Saint-Jean.</p>
          </div>
        </section>

        <section className="section histoire-content" aria-labelledby="histoire-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="histoire-title" className="section-head" data-flow>Une histoire d'engagement</h2>
              <p className="section-lead lead">Depuis sa création, le collège n'a cessé d'évoluer pour répondre aux besoins des élèves et de la société.</p>
            </header>

            <div className="timeline-container">
              <ol className="timeline">
                <li className="timeline-item" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                  <span className="timeline-year">1972</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Fondation du collège</h3>
                    <p className="timeline-text">Création du Collège Saint-Jean au cœur de Paris par une communauté éducative catholique. Ouverture avec 4 classes de 6e et 5e, 120 élèves et 8 enseignants.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                  <span className="timeline-year">1978</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Premier brevet &amp; agrandissement</h3>
                    <p className="timeline-text">Première présentation au brevet des collèges. Construction de l'aile Est (laboratoires, salles de technologie) pour accueillir 300 élèves.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                  <span className="timeline-year">1990</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Ouverture aux classes de 4e/3e</h3>
                    <p className="timeline-text">Le collège devient complet (6e à 3e). Inauguration du gymnase et du CDI. Effectifs : 450 élèves.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                  <span className="timeline-year">2002</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Rénovation majeure &amp; informatique</h3>
                    <p className="timeline-text">Rénovation complète des bâtiments. Installation du premier réseau informatique et création de la salle multimédia. Label « École numérique » obtenu.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                  <span className="timeline-year">2012</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Nomination de Jean-Marc Dubois</h3>
                    <p className="timeline-text">Arrivée de M. Dubois comme directeur. Lancement du projet éducatif rénové : classes européennes, accompagnement personnalisé, ouverture internationale.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                  <span className="timeline-year">2016</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Rénovation des laboratoires &amp; espace numérique</h3>
                    <p className="timeline-text">Modernisation complète des laboratoires de sciences. Déploiement de l'ENT (Environnement Numérique de Travail) pour élèves, parents et enseignants.</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '600ms' } as React.CSSProperties}>
                  <span className="timeline-year">2022</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">50 ans du collège</h3>
                    <p className="timeline-text">Célébration du jubilé : 50 ans d'histoire, 600+ élèves, 45 enseignants, 100% réussite au brevet. Lancement du projet « Collège 2030 ».</p>
                  </div>
                </li>
                <li className="timeline-item" data-reveal style={{ '--delay': '700ms' } as React.CSSProperties}>
                  <span className="timeline-year">2024</span>
                  <div className="timeline-content">
                    <h3 className="timeline-event">Classes européennes généralisées</h3>
                    <p className="timeline-text">Ouverture de la section européenne à tous les niveaux (6e à 3e). Nouveaux partenariats Erasmus+ avec établissements en Espagne, Allemagne, Italie.</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="histoire-stats" data-reveal data-direction="bottom">
              <div className="stats-grid" role="list" aria-label="Chiffres clés de l'histoire">
                <div className="stat-card" role="listitem" style={{ '--delay': '0ms' } as React.CSSProperties}>
                  <div className="stat-card-inner"><span className="stat-number">50+</span><span className="stat-label">ans d'histoire</span></div>
                </div>
                <div className="stat-card" role="listitem" style={{ '--delay': '120ms' } as React.CSSProperties}>
                  <div className="stat-card-inner"><span className="stat-number">8→45</span><span className="stat-label">enseignants</span></div>
                </div>
                <div className="stat-card" role="listitem" style={{ '--delay': '240ms' } as React.CSSProperties}>
                  <div className="stat-card-inner"><span className="stat-number">120→600+</span><span className="stat-label">élèves</span></div>
                </div>
                <div className="stat-card" role="listitem" style={{ '--delay': '360ms' } as React.CSSProperties}>
                  <div className="stat-card-inner"><span className="stat-number">6</span><span className="stat-label">directeurs successifs</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-histoire">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-histoire" className="page-cta-title">Faire partie de l'histoire</h2>
            <p className="page-cta-text">Inscrivez votre enfant et rejoignez une communauté qui écrit l'avenir depuis plus de 50 ans.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/inscription" className="btn btn--primary">Inscription <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/portes-ouvertes" className="btn btn--outline">Portes ouvertes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-grid grid-12">
          <div className="footer-brand" style={{ gridColumn: '1 / 7' }}><a href="/" className="footer-wordmark" aria-label="Collège Saint-Jean — Accueil"><Image className="footer-wordmark-logo" src="/images/logo-ecole-saint-jean.webp" alt="" aria-hidden="true" width={56} height={56} /><span>Collège Saint-Jean</span></a><p className="footer-tagline">Excellence éducative · Valeurs humaines · Ouverture au monde</p><address className="footer-address">123 Rue de l'Éducation<br />75000 Paris — France<br /><a href="tel:+33123456789">+33 1 23 45 67 89</a><br /><a href="mailto:contact@college-saint-jean.fr">contact@college-saint-jean.fr</a></address></div>
          <nav className="footer-nav" style={{ gridColumn: '7 / 10' }} aria-label="Liens utiles"><h3 className="footer-head">Liens rapides</h3><ul><li><a href="/presentation">Présentation</a></li><li><a href="/direction">Direction</a></li><li><a href="/enseignement">Enseignement</a></li><li><a href="/infrastructures">Infrastructures</a></li><li><a href="/actualites">Actualités</a></li><li><a href="/galerie">Galerie</a></li><li><a href="/inscription">Inscription</a></li><li><a href="/contact">Contact</a></li></ul></nav>
          <nav className="footer-legal" style={{ gridColumn: '10 / 13' }} aria-label="Informations légales"><h3 className="footer-head">Légal</h3><ul><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/politique-confidentialite">Politique de confidentialité</a></li><li><a href="/gestion-cookies">Gestion des cookies</a></li><li><a href="/accessibilite">Accessibilité</a></li><li><a href="/plan-site">Plan du site</a></li></ul><p className="footer-copy">© <DynamicYear /> Collège Saint-Jean. Tous droits réservés.</p></nav>
        </div>
        <div className="footer-credits" data-credits><small>Photographies : campus (Équipe collège), directeur (archives établissement), vie scolaire (équipe pédagogique).</small></div>
      </footer>
    </>
  );
}