import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Internat / Hébergement — Collège Saint-Jean',
  description: 'Internat du Collège Saint-Jean : hébergement semaine, chambres 2-3 lits, étude surveillée, vie communautaire, tarifs, inscription, week-ends, activités.',
};

export default function InternatPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="int-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/vie-scolaire" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Vie scolaire</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Internat</span></li>
              </ol>
            </nav>
            <h1 id="int-hero-title" className="page-hero-title" data-reveal><em>Internat</em> & Hébergement</h1>
            <p className="page-hero-lead lead" data-reveal>Un internat mixte de 80 places (6e-3e), ouvert du lundi au vendredi. Étude encadrée, vie communautaire, épanouissement personnel : une seconde famille.</p>
          </div>
        </section>

        <section className="section int-presentation" aria-labelledby="int-pres-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="int-pres-title" className="section-head" data-flow>Présentation de l'internat</h2>
              <p className="section-lead lead">Un lieu de vie et d'apprentissage, encadré par une équipe éducative bienveillante.</p>
            </header>
            <div className="int-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3xl)', alignItems: 'start' }}>
              <div data-reveal data-direction="left">
                <h3>🏠 Capacité &amp; Organisation</h3>
                <ul role="list" style={{ lineHeight: '2' }}>
                  <li><strong>80 places</strong> (garçons / filles séparés)</li>
                  <li>Chambres 2-3 lits, sanitaires sur palier</li>
                  <li>Internes : 6e à 3e (priorité éloignement, fratrie)</li>
                  <li>Lundi 8h – Vendredi 17h (fermé week-ends)</li>
                  <li>Équipe : 1 maître(e) d'internat + 4 surveillants</li>
                </ul>
                <h3 style={{ marginTop: 'var(--space-xl)' }}>📚 Étude surveillée</h3>
                <ul role="list" style={{ lineHeight: '2' }}>
                  <li>1h30 / soir (17h30-19h) — silence, encadrement</li>
                  <li>Aide devoirs, révisions, lecture</li>
                  <li>Bilan hebdo transmis professeurs principaux</li>
                  <li>Accès CDI, salle informatique sur créneaux</li>
                </ul>
              </div>
              <div data-reveal data-direction="right">
                <h3>🌙 Vie quotidienne &amp; Animations</h3>
                <ul role="list" style={{ lineHeight: '2' }}>
                  <li>Repas : cantine self + goûter 16h30</li>
                  <li>Temps libre : foyer, sport, lecture, jeux</li>
                  <li>Activités soir : cinéma, tournois, ateliers</li>
                  <li>Veillées à thème (Noël, talents, cultures)</li>
                  <li>Sorties week-end (optionnelles, payantes)</li>
                </ul>
                <h3 style={{ marginTop: 'var(--space-xl)' }}>🤝 Accompagnement éducatif</h3>
                <ul role="list" style={{ lineHeight: '2' }}>
                  <li>Référent interne par chambre (surveillant)</li>
                  <li>Point hebdo individuel (bien-être, scolarité)</li>
                  <li>Liaison familles : carnet liaison, téléphone, ENT</li>
                  <li>Médiation conflits, prévention harcèlement</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section int-tarifs" aria-labelledby="int-tar-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="int-tar-title" className="section-head" data-flow>Tarifs 2024-2025 &amp; Aides</h2>
              <p className="section-lead lead">Forfait tout compris (hébergement, repas, encadrement, activités).</p>
            </header>
            <div className="tarif-table-container" style={{ overflowX: 'auto' }}>
              <table className="tarif-table" role="table">
                <thead><tr><th scope="col">Formule</th><th scope="col">Mensuel (10 mois)</th><th scope="col">Annuel</th><th scope="col">Inclus</th></tr></thead>
                <tbody>
                  <tr><td>Interne semaine (lun-ven)</td><td>420 €</td><td>4 200 €</td><td>Hébergement, 4 repas/j, étude, activités</td></tr>
                  <tr><td>Demi-pensionnaire + étude soir</td><td>180 €</td><td>1 800 €</td><td>Repas midi + étude 17h30-19h (pas nuit)</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="tarif-notes" role="list" data-reveal style={{ marginTop: 'var(--space-lg)' }}>
              <li>Bourse nationale internat : déduction automatique (échelons 1 à 3)</li>
              <li>Aide au mérite internat (mention TB brevet) : 200 €/an</li>
              <li>Fonds social internat : aide exceptionnelle sur dossier (assistante sociale)</li>
              <li>Paiement : mensuel (prélèvement) ou trimestriel / Annuel (réduction 3%)</li>
              <li>Inscription : dossier complet (médical, assurance, règlement signé) avant juin</li>
            </ul>
          </div>
        </section>

        <section className="section int-admission" aria-labelledby="int-adm-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="int-adm-title" className="section-head" data-flow>Admission &amp; Critères</h2>
              <p className="section-lead lead">Priorité aux élèves éloignés, puis aux situations familiales, puis aux demandes éducatives.</p>
            </header>
            <div className="adm-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="adm-card" data-reveal>
                <h3>📍 Critères de priorité</h3>
                <ol role="list">
                  <li>Distance domicile-collège &gt; 30 km / 45 min</li>
                  <li>Fratrie déjà interne</li>
                  <li>Situation familiale (séparation, maladie parent)</li>
                  <li>Projet pédagogique (section européenne, sport étude)</li>
                  <li>Demande élève (motivation, autonomie)</li>
                </ol>
              </div>
              <div className="adm-card" data-reveal>
                <h3>📝 Procédure</h3>
                <ol role="list">
                  <li>Janvier : Réunion info + retrait dossiers</li>
                  <li>Mars : Dépôt dossiers complets</li>
                  <li>Avril : Commission admission (direction, vie scolaire, infirmière)</li>
                  <li>Juin : Réponses + inscriptions définitives</li>
                  <li>Août : Journée intégration (rentrée anticipée)</li>
                </ol>
              </div>
              <div className="adm-card" data-reveal>
                <h3>🎒 À fournir</h3>
                <ul role="list">
                  <li>Dossier inscription + photo identité</li>
                  <li>Certificat médical aptitude vie collective</li>
                  <li>Carnet vaccinations à jour</li>
                  <li>Attestation assurance responsabilité civile</li>
                  <li>Règlement intérieur internat lu &amp; signé</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-int">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-int" className="page-cta-title">Visiter l'internat ?</h2>
            <p className="page-cta-text">Portes ouvertes en janvier et juin. Visite individuelle sur rendez-vous toute l'année.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/portes-ouvertes" className="btn btn--primary">Portes ouvertes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/visite" className="btn btn--outline">Rendez-vous visite <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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