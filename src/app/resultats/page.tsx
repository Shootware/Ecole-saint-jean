import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Résultats & Réussite — Collège Saint-Jean',
  description: 'Résultats du brevet, taux de réussite, mentions, poursuite d\'études au Collège Saint-Jean. 100% réussite, 85% mentions, 95% poursuite en lycée général/techno.',
};

export default function ResultatsPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="res-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/enseignement" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Enseignement</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Résultats & Réussite</span></li>
              </ol>
            </nav>
            <h1 id="res-hero-title" className="page-hero-title" data-reveal>Résultats &amp; <em>Réussite</em></h1>
            <p className="page-hero-lead lead" data-reveal>L'excellence se mesure aux résultats. 100% de réussite au brevet, 85% de mentions, une poursuite d'études ambitieuse pour chaque élève.</p>
          </div>
        </section>

        <section className="section res-key" aria-labelledby="res-key-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="res-key-title" className="section-head" data-flow>Chiffres clés 2024</h2>
              <p className="section-lead lead">Des résultats stables et excellents, fruits d'un accompagnement quotidien rigoureux.</p>
            </header>
            <div className="stats-grid" role="list" aria-label="Résultats clés" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="stat-card stat-card--large" role="listitem" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <div className="stat-card-inner">
                  <span className="stat-number stat-number--xl">100%</span>
                  <span className="stat-label">Réussite au DNB</span>
                </div>
              </div>
              <div className="stat-card stat-card--large" role="listitem" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <div className="stat-card-inner">
                  <span className="stat-number stat-number--xl">85%</span>
                  <span className="stat-label">Mentions (TB, B, AB)</span>
                </div>
              </div>
              <div className="stat-card stat-card--large" role="listitem" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <div className="stat-card-inner">
                  <span className="stat-number stat-number--xl">42%</span>
                  <span className="stat-label">Mention Très Bien</span>
                </div>
              </div>
              <div className="stat-card stat-card--large" role="listitem" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <div className="stat-card-inner">
                  <span className="stat-number stat-number--xl">95%</span>
                  <span className="stat-label">Poursuite lycée général/techno</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section res-detail" aria-labelledby="res-detail-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="res-detail-title" className="section-head" data-flow>Détail par mention</h2>
              <p className="section-lead lead">Répartition des mentions au Diplôme National du Brevet session 2024.</p>
            </header>
            <div className="res-table-container" style={{ overflowX: 'auto' }}>
              <table className="res-table" role="table">
                <thead>
                  <tr>
                    <th scope="col">Mention</th>
                    <th scope="col">Effectif</th>
                    <th scope="col">Pourcentage</th>
                    <th scope="col">Tendance 3 ans</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Très Bien</td><td>58</td><td>42%</td><td><span className="trend up">+3%</span></td></tr>
                  <tr><td>Bien</td><td>35</td><td>25%</td><td><span className="trend stable">=</span></td></tr>
                  <tr><td>Assez Bien</td><td>25</td><td>18%</td><td><span className="trend down">-2%</span></td></tr>
                  <tr><td>Sans mention</td><td>20</td><td>15%</td><td><span className="trend down">-1%</span></td></tr>
                  <tr className="total-row"><td><strong>Total</strong></td><td><strong>138</strong></td><td><strong>100%</strong></td><td></td></tr>
                </tbody>
              </table>
            </div>
            <div className="res-notes" data-reveal style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-lg)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)' }}>
              <h3>Points de vigilance &amp; actions</h3>
              <ul role="list">
                <li>Accompagnement ciblé élèves "sans mention" dès la 4e (PPRE, devoirs faits renforcés)</li>
                <li>Préparation brevet blanche (2/an) + stages révisions vacances (Pâques, août)</li>
                <li>Valorisation parcours excellence : mention TB → section européenne lycée, classes préparatoires</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section res-poursuite" aria-labelledby="res-poursuite-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="res-poursuite-title" className="section-head" data-flow>Poursuites d'études</h2>
              <p className="section-lead lead">Orienter chaque élève vers la voie qui lui correspond, avec ambition.</p>
            </header>
            <div className="poursuite-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="poursuite-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>📚 Lycée Général</h3>
                <p className="poursuite-pct">62%</p>
                <ul role="list">
                  <li>Spécialités : Maths, Physique, SVT, HGGSP, HLP, LLCE, Arts, NSI, SES</li>
                  <li>Lycées partenaires : Stanislas, Franklin, Sainte-Marie, Janson-de-Sailly</li>
                </ul>
              </article>
              <article className="poursuite-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>⚙️ Lycée Technologique</h3>
                <p className="poursuite-pct">33%</p>
                <ul role="list">
                  <li>STI2D, STL, ST2S, STMG, STD2A, STHR, S2TMD</li>
                  <li>Prépa intégrée (STI2D/STL) pour poursuite en école d'ingénieur</li>
                </ul>
              </article>
              <article className="poursuite-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>🎨 Lycée Professionnel</h3>
                <p className="poursuite-pct">5%</p>
                <ul role="list">
                  <li>Bac Pro métiers de l'hôtellerie, commerce, secrétariat, maintenance</li>
                  <li>Apprentissage possible dès la 1ère (CFA partenaires)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-res">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-res" className="page-cta-title">Voir les résultats détaillés</h2>
            <p className="page-cta-text">Consultez les résultats complets par discipline, les indicateurs de valeur ajoutée et les tableaux de bord officiels.</p>
            <a href="/contact" className="btn btn--primary">Demander le rapport complet <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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