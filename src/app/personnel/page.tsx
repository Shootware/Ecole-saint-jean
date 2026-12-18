import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Notre personnel — Collège Saint-Jean',
  description: 'Équipe pédagogique et administrative du Collège Saint-Jean : direction, professeurs, vie scolaire, santé, intendance, maintenance. 45 enseignants, 15 personnels non-enseignants.',
};

export default function PersonnelPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="pers-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Notre personnel</span></li>
              </ol>
            </nav>
            <h1 id="pers-hero-title" className="page-hero-title" data-reveal>Notre <em>Personnel</em></h1>
            <p className="page-hero-lead lead" data-reveal>Une équipe de 60 professionnels unis par la même mission : la réussite et le bien-être de chaque élève. Compétence, engagement, bienveillance.</p>
          </div>
        </section>

        <section className="section pers-stats" aria-labelledby="pers-stats-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pers-stats-title" className="section-head" data-flow>Équipe en chiffres</h2>
              <p className="section-lead lead">Des profils variés, une même exigence de qualité.</p>
            </header>
            <div className="stats-grid" role="list" aria-label="Effectifs personnel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">45</span><span className="stat-label">Enseignants</span></div></div>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">6</span><span className="stat-label">AESH / AVS</span></div></div>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">6</span><span className="stat-label">Vie scolaire (CPE+AED)</span></div></div>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">3</span><span className="stat-label">Santé (infirmière, médecin, psy)</span></div></div>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">4</span><span className="stat-label">Administratif &amp; Intendance</span></div></div>
              <div className="stat-card" role="listitem" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}><div className="stat-card-inner"><span className="stat-number">3</span><span className="stat-label">Maintenance &amp; Entretien</span></div></div>
            </div>
          </div>
        </section>

        <section className="section pers-departements" aria-labelledby="pers-dept-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pers-dept-title" className="section-head" data-flow>Par département</h2>
              <p className="section-lead lead">Chaque équipe contribue à la vie du collège dans son domaine d'expertise.</p>
            </header>
            <div className="dept-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="dept-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>👨‍🏫 Enseignants (45)</h3>
                <p>Professeurs certifiés, agrégés, PLP. Toutes disciplines : Lettres, Maths, Sciences, Histoire-Géo, Langues, Arts, EPS, Techno, EPS. 30% agrégés, 70% certifiés. Moyenne ancienneté : 12 ans.</p>
                <ul role="list" style={{ marginTop: 'var(--space-md)' }}>
                  <li>Coordinateurs par discipline</li>
                  <li>Référents : numérique, laïcité, EDD, orientation</li>
                  <li>Formation continue : 3j/an minimum</li>
                </ul>
              </article>
              <article className="dept-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>👩‍💼 Vie scolaire (6)</h3>
                <p>1 CPE + 5 AED. Surveillance, accueil, suivi absences, animation foyer, médiation, formation délégués, lien familles. Équipe stable, formée aux premiers secours et gestion conflits.</p>
              </article>
              <article className="dept-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>🩺 Santé (3)</h3>
                <p>Infirmière (4j/sem), Médecin (1/2j/sem), Psychologue EN (1j/sem). Soins, urgences, PAI, dépistages, prévention, écoute, orientation. Locaux infirmerie refaits 2022.</p>
              </article>
              <article className="dept-card" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3>👥 Accompagnement (6 AESH)</h3>
                <p>Accompagnants Élèves en Situation de Handicap. Soutien individuel / mutualisé en classe, vie quotidienne, déplacements. Convention PIAL. Formation spécifique (autisme, troubles DYS, handicap moteur).</p>
              </article>
              <article className="dept-card" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                <h3>📋 Administratif &amp; Intendance (4)</h3>
                <p>Secrétariat direction (2), Comptabilité (1), Intendance (1). Inscriptions, bourses, facturation, marchés publics, restauration, hébergement, ENT, communication. Accueil familles 8h-17h.</p>
              </article>
              <article className="dept-card" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                <h3>🔧 Maintenance &amp; Entretien (3)</h3>
                <p>Agent d'entretien (2), Maintenance technique (1). Propreté locaux, espaces verts, petit matériel, sécurité incendie, gestion énergétique, logistique événements. Astreintes week-end.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section pers-recrutement" aria-labelledby="pers-rec-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pers-rec-title" className="section-head" data-flow>Rejoindre l'équipe</h2>
              <p className="section-lead lead">Nous recrutons régulièrement : professeurs, AED, AESH, personnel administratif.</p>
            </header>
            <div className="rec-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="rec-card" data-reveal>
                <h3>🎓 Professeurs</h3>
                <p>Titulaire CAPES/Agrégation ou contractuel (master + concours). CV + lettre motivation → direction@college-saint-jean.fr</p>
              </div>
              <div className="rec-card" data-reveal>
                <h3>👥 AED / AESH</h3>
                <p>Bac+2 minimum, expérience jeunes appréciée. CDD 1 an renouvelable. Formation interne. Candidature → vie-scolaire@college-saint-jean.fr</p>
              </div>
              <div className="rec-card" data-reveal>
                <h3>📋 Administratif / Technique</h3>
                <p>Selon besoins (secrétariat, comptabilité, maintenance). Offres publiées sur site académique &amp; ENT. Candidature spontanée bienvenue.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-pers">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-pers" className="page-cta-title">Contacter un membre du personnel ?</h2>
            <p className="page-cta-text">Annuaire complet sur l'ENT (espace parents/élèves). Pour joindre un professeur : carnet de correspondance ou messagerie ENT.</p>
            <a href="/contact" className="btn btn--primary">Contact général <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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