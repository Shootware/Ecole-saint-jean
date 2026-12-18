import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Options & Spécialités — Collège Saint-Jean',
  description: 'Options et spécialités au Collège Saint-Jean : Latin, Grec, Chinois, Arts plastiques, Musique, Théâtre, EPS option, Chorus, Atelier scientifique, Coding & Robotique.',
};

export default function OptionsPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="options-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/enseignement" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Enseignement</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Options & Spécialités</span></li>
              </ol>
            </nav>
            <h1 id="options-hero-title" className="page-hero-title" data-reveal>Options &amp; <em>Spécialités</em></h1>
            <p className="page-hero-lead lead" data-reveal>Enrichissez votre parcours : langues anciennes, langues vivantes, arts, sports, sciences. Des choix pour révéler vos talents et préparer votre orientation.</p>
          </div>
        </section>

        <section className="section options-categories" aria-labelledby="options-cat-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="options-cat-title" className="section-head" data-flow>Nos options par catégorie</h2>
              <p className="section-lead lead">Chaque élève peut choisir 1 à 2 options selon son niveau et ses centres d'intérêt.</p>
            </header>

            <div className="options-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="option-category" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">🏛️ Langues et cultures de l'Antiquité</h3>
                <ul className="option-list" role="list">
                  <li><strong>Latin :</strong> dès la 5e (3h/sem) — fondements de la langue française, culture romaine, étymologie.</li>
                  <li><strong>Grec :</strong> dès la 3e (2h/sem) — initiation à la langue, mythologie, racines scientifiques.</li>
                </ul>
                <p className="option-note">Option cumulable avec Section Européenne. Prépare aux spécialités HLP/LCA au lycée.</p>
              </article>

              <article className="option-category" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">🌏 Langues vivantes rares</h3>
                <ul className="option-list" role="list">
                  <li><strong>Chinois (Mandarin) :</strong> dès la 6e (2h/sem) — initiation écriture, culture, HSK YCT.</li>
                  <li><strong>Allemand, Espagnol, Italien :</strong> en LV2 dès la 5e (2.5h/sem).</li>
                </ul>
                <p className="option-note">Échanges linguistiques avec établissements partenaires. Certifications officielles (HSK, DELE, Goethe).</p>
              </article>

              <article className="option-category" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">🎨 Arts &amp; Culture</h3>
                <ul className="option-list" role="list">
                  <li><strong>Arts plastiques option :</strong> 2h/sem — techniques variées, histoire de l'art, exposition annuelle.</li>
                  <li><strong>Musique option :</strong> 2h/sem — pratique instrumentale, chorale, culture musicale, concerts.</li>
                  <li><strong>Théâtre option :</strong> 2h/sem — expression corporelle, mise en scène, représentation publique.</li>
                  <li><strong>Chorale (Chorus) :</strong> 1h/sem — répertoire varié, concerts solidaires, festivals inter-collèges.</li>
                </ul>
              </article>

              <article className="option-category" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">🏃 Sport &amp; Bien-être</h3>
                <ul className="option-list" role="list">
                  <li><strong>EPS Option :</strong> 3h/sem — approfondissement 2 APSA, arbitrage, organisation événementiel.</li>
                  <li><strong>Association Sportive (AS) :</strong> mercredi après-midi — compétition UNSS, loisir, découverte.</li>
                  <li>Sections sportives partenaires (tennis, natation, escalade) — horaires aménagés.</li>
                </ul>
              </article>

              <article className="option-category" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">🔬 Sciences &amp; Numérique</h3>
                <ul className="option-list" role="list">
                  <li><strong>Atelier scientifique :</strong> 1h/sem — expériences, méthode scientifique, concours (CGenial, Olympiades).</li>
                  <li><strong>Coding &amp; Robotique :</strong> 1h/sem — Python, Scratch, Arduino, robots, hackathons juniors.</li>
                  <li><strong>Média &amp; Journalisme :</strong> 1h/sem — journal du collège, webradio, vidéo, éducation aux médias.</li>
                </ul>
              </article>

              <article className="option-category" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                <h3 className="option-cat-title">📚 Accompagnement &amp; Méthodologie</h3>
                <ul className="option-list" role="list">
                  <li><strong>Devoirs faits :</strong> encadrement gratuit, 3h/sem — autonomie, méthodes de travail.</li>
                  <li><strong>Atelier orientation :</strong> 3e — découverte métiers, stages, passerelles lycée.</li>
                  <li><strong>Prépa Brevet :</strong> 3e — révisions ciblées, méthodologie épreuves, gestion du stress.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section options-choix" aria-labelledby="options-choix-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="options-choix-title" className="section-head" data-flow>Comment choisir ?</h2>
              <p className="section-lead lead">Quelques repères pour faire le bon choix en fonction de votre projet.</p>
            </header>
            <div className="choix-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="choix-card" data-reveal>
                <h3>🎯 Selon vos goûts</h3>
                <p>Choisissez ce qui vous passionne : langues, arts, sport, sciences. La motivation est le moteur de la réussite.</p>
              </div>
              <div className="choix-card" data-reveal>
                <h3>🎓 Selon votre orientation</h3>
                <p>Latin/Grec pour LCA/HLP, Section Européenne pour langues, Coding pour NSI/STI2D, Arts pour spécialité Arts.</p>
              </div>
              <div className="choix-card" data-reveal>
                <h3>⚖️ Selon votre charge de travail</h3>
                <p>Évaluez votre temps : 1-2 options max. Les options demandent un investissement régulier (devoirs, répétitions).</p>
              </div>
              <div className="choix-card" data-reveal>
                <h3>🤝 Avec l'avis de l'équipe</h3>
                <p>Professeurs principaux, CPE, psychologue de l'Éducation nationale vous conseillent selon votre profil.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-options">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-options" className="page-cta-title">Besoin d'aide pour choisir ?</h2>
            <p className="page-cta-text">Rencontrez l'équipe pédagogique lors des portes ouvertes ou prenez rendez-vous pour un entretien d'orientation.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/portes-ouvertes" className="btn btn--primary">Portes ouvertes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/visite" className="btn btn--outline">Rendez-vous orientation <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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