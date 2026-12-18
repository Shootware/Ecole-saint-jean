import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Accompagnement personnalisé — Collège Saint-Jean',
  description: 'Accompagnement personnalisé au Collège Saint-Jean : devoirs faits, tutorat, PPRE, PAI, PAP, aide aux élèves à besoins particuliers, orientation, psychologue scolaire.',
};

export default function AccompagnementPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="acc-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/enseignement" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Enseignement</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Accompagnement personnalisé</span></li>
              </ol>
            </nav>
            <h1 id="acc-hero-title" className="page-hero-title" data-reveal>Accompagnement <em>Personnalisé</em></h1>
            <p className="page-hero-lead lead" data-reveal>Chaque élève est unique. Notre dispositif d'accompagnement s'adapte aux besoins de chacun : soutien, approfondissement, orientation, bien-être.</p>
          </div>
        </section>

        <section className="section acc-dispositifs" aria-labelledby="acc-dispositifs-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="acc-dispositifs-title" className="section-head" data-flow>Dispositifs d'accompagnement</h2>
              <p className="section-lead lead">Une palette complète de réponses aux besoins diversifiés de nos élèves.</p>
            </header>
            <div className="acc-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="acc-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">📝 Devoirs faits</h3>
                <p>Encadrement gratuit 3h/semaine (lundi, mardi, jeudi 16h-17h). Professeurs et assistants d'éducation. Autonomie, méthodes, rattrapage.</p>
                <ul className="acc-details" role="list">
                  <li>Groupes de 15 élèves max</li>
                  <li>Inscription libre ou sur recommandation</li>
                  <li>Bilan trimestriel familles</li>
                </ul>
              </article>
              <article className="acc-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">🤝 Tutorat entre pairs</h3>
                <p>Élèves de 3e/4e aident élèves de 6e/5e. 1h/semaine. Renforce la solidarité, valorise les tuteurs, crée du lien inter-niveaux.</p>
                <ul className="acc-details" role="list">
                  <li>Formation des tuteurs (2h/an)</li>
                  <li>Suivi par prof principal</li>
                  <li>Reconnaissance sur bulletin</li>
                </ul>
              </article>
              <article className="acc-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">📋 PPRE / PAI / PAP</h3>
                <p>Plans personnalisés pour difficultés persistantes (PPRE), troubles de santé (PAI), troubles des apprentissages (PAP). Équipe pluridisciplinaire.</p>
                <ul className="acc-details" role="list">
                  <li>Réunion d'équipe éducative</li>
                  <li>Concertation famille / médecin scolaire</li>
                  <li>Réévaluation chaque trimestre</li>
                </ul>
              </article>
              <article className="acc-card" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">🎯 Accompagnement orientation</h3>
                <p>De la 6e à la 3e : découverte métiers, stages d'observation (3e), forum des métiers, passerelles lycée, Psychologue Éducation Nationale.</p>
                <ul className="acc-details" role="list">
                  <li>Parcours Avenir (6e→3e)</li>
                  <li>Stage 3e : 5 jours en entreprise</li>
                  <li>Entretiens individuels 4e/3e</li>
                </ul>
              </article>
              <article className="acc-card" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">🧠 Bien-être &amp; Santé mentale</h3>
                <p>Infirmière scolaire, médecin scolaire, assistant social, psychologue. Écoute, prévention, dépistage, orientation vers partenaires extérieurs.</p>
                <ul className="acc-details" role="list">
                  <li>Permanences hebdomadaires</li>
                  <li>Actions prévention (harcèlement, addictions)</li>
                  <li>Cellule d'écoute élèves</li>
                </ul>
              </article>
              <article className="acc-card" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                <h3 className="acc-card-title">🌍 Élèves allophones (UPE2A)</h3>
                <p>Unité Pédagogique pour Élèves Allophones Arrivants. Français langue de scolarisation, inclusion progressive, valorisation langue d'origine.</p>
                <ul className="acc-details" role="list">
                  <li>12h/semaine FLS + inclusion classe ordinaire</li>
                  <li>Évaluation diplômes DILF/DELF</li>
                  <li>Médiation culturelle familles</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section acc-organisation" aria-labelledby="acc-org-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="acc-org-title" className="section-head" data-flow>Organisation &amp; Pilotage</h2>
              <p className="section-lead lead">Une gouvernance partagée pour un suivi cohérent et efficace.</p>
            </header>
            <div className="org-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="org-card" data-reveal>
                <h3>👨‍🏫 Équipe de suivi</h3>
                <p>Professeur principal (référent), CPE, infirmière, psychologue, direction. Réunion mensuelle par niveau.</p>
              </div>
              <div className="org-card" data-reveal>
                <h3>📊 Outils de pilotage</h3>
                <p>Livret scolaire numérique, ENT (pronote), indicateurs réussite, alertes précoces (absences, notes, comportement).</p>
              </div>
              <div className="org-card" data-reveal>
                <h3>🤝 Co-éducation familles</h3>
                <p>Réunions parents-profs (2/an), rendez-vous individuels, ENT parents, lettres d'information, association de parents (APEL).</p>
              </div>
              <div className="org-card" data-reveal>
                <h3>🔄 Continuité école-collège-lycée</h3>
                <p>Liaison CM2-6e (journées immersion), passerelles 3e-seconde, forums orientation, réseau établissements catholiques du secteur.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-acc">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-acc" className="page-cta-title">Besoin d'un accompagnement spécifique ?</h2>
            <p className="page-cta-text">Contactez le professeur principal, la CPE ou la direction. Nous étudions chaque situation avec bienveillance et professionnalisme.</p>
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