import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Section Européenne — Collège Saint-Jean',
  description: 'Section européenne anglais du Collège Saint-Jean : enseignement renforcé en anglais, DNL (Histoire-Géo, Sciences), certifications Cambridge, échanges Erasmus+, voyages linguistiques.',
};

export default function SectionEuropeennePage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="se-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/enseignement" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Enseignement</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Section Européenne</span></li>
              </ol>
            </nav>
            <h1 id="se-hero-title" className="page-hero-title" data-reveal>Section <em>Européenne</em> Anglais</h1>
            <p className="page-hero-lead lead" data-reveal>Un parcours d'excellence linguistique de la 6e à la 3e : heures renforcées, DNL, certifications, mobilité européenne. Ouverte à tous les niveaux depuis 2024.</p>
          </div>
        </section>

        <section className="section se-overview" aria-labelledby="se-overview-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="se-overview-title" className="section-head" data-flow>Présentation du dispositif</h2>
              <p className="section-lead lead">La section européenne offre un enseignement approfondi de l'anglais et de disciplines non linguistiques (DNL) en anglais.</p>
            </header>
            <div className="se-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="se-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3 className="se-card-title">Horaires renforcés</h3>
                <ul className="se-card-list" role="list">
                  <li><strong>6e-5e :</strong> 4h anglais + 1h DNL</li>
                  <li><strong>4e-3e :</strong> 4h anglais + 2h DNL</li>
                  <li>Groupes à effectifs réduits</li>
                </ul>
              </article>
              <article className="se-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3 className="se-card-title">DNL proposées</h3>
                <ul className="se-card-list" role="list">
                  <li>Histoire-Géographie (tous niveaux)</li>
                  <li>Sciences (Physique-Chimie, SVT)</li>
                  <li>Mathématiques (4e-3e)</li>
                </ul>
              </article>
              <article className="se-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3 className="se-card-title">Certifications</h3>
                <ul className="se-card-list" role="list">
                  <li>Cambridge English (KET, PET, FCE)</li>
                  <li>Mention « Section Européenne » au brevet</li>
                  <li>Europass mobilité</li>
                </ul>
              </article>
              <article className="se-card" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3 className="se-card-title">Mobilité Erasmus+</h3>
                <ul className="se-card-list" role="list">
                  <li>Échanges Espagne, Allemagne, Italie</li>
                  <li>Séjours d'immersion 1-2 semaines</li>
                  <li>Projets eTwinning transversaux</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section se-admission" aria-labelledby="se-admission-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="se-admission-title" className="section-head" data-flow>Admission &amp; Conditions</h2>
              <p className="section-lead lead">La section européenne est accessible sur dossier et entretien de motivation.</p>
            </header>
            <div className="se-admission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3xl)' }}>
              <div data-reveal data-direction="left">
                <h3 className="se-subtitle">Critères de sélection</h3>
                <ul className="se-checklist" role="list">
                  <li role="listitem">Bon niveau général (moyenne ≥ 12/20)</li>
                  <li role="listitem">Aptitude et goût pour l'anglais</li>
                  <li role="listitem">Motivation pour l'ouverture internationale</li>
                  <li role="listitem">Avis favorable du conseil de classe</li>
                  <li role="listitem">Entretien de motivation (15 min)</li>
                </ul>
                <h3 className="se-subtitle" style={{ marginTop: 'var(--space-xl)' }}>Engagement de l'élève</h3>
                <p>Assiduité, participation active, travail personnel régulier, participation aux échanges et projets européens.</p>
              </div>
              <div data-reveal data-direction="right">
                <h3 className="se-subtitle">Parcours type</h3>
                <ol className="se-steps" role="list">
                  <li role="listitem"><strong>Janvier :</strong> Réunion d'information familles</li>
                  <li role="listitem"><strong>Mars :</strong> Dépôt dossiers candidature</li>
                  <li role="listitem"><strong>Avril :</strong> Entretiens de motivation</li>
                  <li role="listitem"><strong>Juin :</strong> Résultats &amp; inscription définitive</li>
                  <li role="listitem"><strong>Septembre :</strong> Rentrée en section européenne</li>
                </ol>
                <div className="se-note" style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-lg)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--color-primary)' }}>
                  <strong>Nouveauté 2024 :</strong> Ouverture de la section européenne à tous les niveaux (6e à 3e). Les élèves déjà au collège peuvent intégrer le dispositif en cours de scolarité sur avis du conseil de classe.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section se-results" aria-labelledby="se-results-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="se-results-title" className="section-head" data-flow>Résultats &amp; Poursuites d'études</h2>
              <p className="section-lead lead">La section européenne prépare idéalement aux filières internationales du lycée.</p>
            </header>
            <div className="se-results-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="result-stat" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <span className="result-number">95%</span>
                <span className="result-label">Mention Section Européenne au brevet</span>
              </div>
              <div className="result-stat" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <span className="result-number">80%</span>
                <span className="result-label">Obtention certification Cambridge (B1/B2)</span>
              </div>
              <div className="result-stat" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <span className="result-number">70%</span>
                <span className="result-label">Poursuite en section européenne lycée</span>
              </div>
              <div className="result-stat" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <span className="result-number">15+</span>
                <span className="result-label">Partenaires Erasmus+ actifs</span>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-se">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-se" className="page-cta-title">Intéressé par la Section Européenne ?</h2>
            <p className="page-cta-text">Participez à notre prochaine réunion d'information ou contactez le secrétariat pour un entretien.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/portes-ouvertes" className="btn btn--primary">Portes ouvertes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/contact" className="btn btn--outline">Contact & Infos <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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