import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Vie scolaire & CPE — Collège Saint-Jean',
  description: 'Vie scolaire au Collège Saint-Jean : équipe CPE, assistants d\'éducation, règlement intérieur, absences, retards, sanctions éducatives, médiation, délégués, CVC, foyer.',
};

export default function VieScolairePage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="vs-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Vie scolaire</span></li>
              </ol>
            </nav>
            <h1 id="vs-hero-title" className="page-hero-title" data-reveal>Vie <em>Scolaire</em> & CPE</h1>
            <p className="page-hero-lead lead" data-reveal>Une équipe dédiée au bien-être et à la réussite de chaque élève : accueil, écoute, suivi, citoyenneté, vie collective.</p>
          </div>
        </section>

        <section className="section vs-equipe" aria-labelledby="vs-equipe-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="vs-equipe-title" className="section-head" data-flow>L'équipe vie scolaire</h2>
              <p className="section-lead lead">Des professionnels de l'éducation présents au quotidien auprès des élèves.</p>
            </header>
            <div className="equipe-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="equipe-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>👩‍💼 CPE (Conseillère Principale d'Éducation)</h3>
                <p className="equipe-role">Mme Sophie Martin</p>
                <ul role="list">
                  <li>Pilotage vie scolaire &amp; sécurité</li>
                  <li>Suivi absences, retards, décrochage</li>
                  <li>Liaison familles / équipe pédagogique</li>
                  <li>Animation CVC, formation délégués</li>
                </ul>
              </article>
              <article className="equipe-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>👥 Assistants d'Éducation (AED) — 6 personnes</h3>
                <p className="equipe-role">Surveillance, accompagnement, vie quotidienne</p>
                <ul role="list">
                  <li>Accueil / portail (rotation)</li>
                  <li>Surveillance cour, couloirs, étude</li>
                  <li>Appel, pointage, relance absences</li>
                  <li>Accompagnement devoirs faits</li>
                  <li>Gestion foyer, animations midi</li>
                </ul>
              </article>
              <article className="equipe-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>🏠 Foyer &amp; Animations</h3>
                <p className="equipe-role">Espace détente encadré par AED</p>
                <ul role="list">
                  <li>Ouvert récréations &amp; pause midi</li>
                  <li>Jeux de société, lecture, musique</li>
                  <li>Tournois (échecs, baby-foot, jeux vidéo)</li>
                  <li>Projets élèves (journal, radio, déco)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section vs-fonctionnement" aria-labelledby="vs-fonc-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="vs-fonc-title" className="section-head" data-flow>Fonctionnement quotidien</h2>
              <p className="section-lead lead">Règles claires, sanction éducative, médiation : un cadre pour grandir.</p>
            </header>
            <div className="fonc-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="fonc-card" data-reveal>
                <h3>📋 Règlement intérieur</h3>
                <p>Co-construit avec élèves (CVC), validé en CA. Affiché, sur ENT, signé familles à la rentrée. Principes : respect, sécurité, laïcité, assiduité.</p>
              </div>
              <div className="fonc-card" data-reveal>
                <h3>⏰ Absences &amp; Retards</h3>
                <p>Signalement familles (SMS/ENT) sous 30 min. Justificatif obligatoire 48h. Suivi mensuel par CPE. Alerte 4 demi-journées non justifiées → convocation famille.</p>
              </div>
              <div className="fonc-card" data-reveal>
                <h3>⚖️ Sanctions éducatives</h3>
                <p>Progressives &amp; proportionnées : rappel à la règle, entretien, réparation, retenue, avertissement, conseil de discipline. Toujours explicitées, signées famille, droit de réponse.</p>
              </div>
              <div className="fonc-card" data-reveal>
                <h3>🤝 Médiation par les pairs</h3>
                <p>12 médiateurs formés (3e/4e). Conflits entre élèves : écoute, reformulation, recherche solution. Supervision CPE. 85% accords durables. Prévention harcèlement (pHARe).</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section vs-citoyennete" aria-labelledby="vs-citoy-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="vs-citoy-title" className="section-head" data-flow>Citoyenneté &amp; Engagement élèves</h2>
              <p className="section-lead lead">Former des citoyens actifs, responsables, solidaires.</p>
            </header>
            <div className="cit-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="cit-card" data-reveal>
                <h3>🗳️ Délégués de classe</h3>
                <p>Élus octobre (scrutin uninominal). Rôle : porte-parole, conseil de classe, relais infos, projets. Formation 2h (rôle, communication, résolution conflits).</p>
              </div>
              <div className="cit-card" data-reveal>
                <h3>🏛️ CVC (Conseil Vie Collégienne)</h3>
                <p>8 élus (2/niveau) + 4 adultes. Se réunit 1/mois. Avis sur : règlement, restauration, aménagement, bien-être, projets solidaires. Budget propre (2000€/an).</p>
              </div>
              <div className="cit-card" data-reveal>
                <h3>🌍 Actions solidaires</h3>
                <ul role="list">
                  <li>Cross solidaire (octobre) → Restos du Cœur</li>
                  <li>Boîtes de Noël (décembre) → Secours Catholique</li>
                  <li>Course contre la faim (mai) → Action Contre la Faim</li>
                  <li>Collecte livres/vêtements → associations locales</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-vs">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-vs" className="page-cta-title">Besoin de contacter la vie scolaire ?</h2>
            <p className="page-cta-text">L'équipe est joignable par téléphone, mail ou via l'ENT. Permanence accueil familles tous les matins 8h-9h.</p>
            <a href="/contact" className="btn btn--primary">Nous contacter <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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