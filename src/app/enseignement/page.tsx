import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';
import CyclesSection from '@/components/CyclesSection';

export const metadata: Metadata = {
  title: 'Enseignements — Collège Saint-Jean',
  description: 'Découvrez les 4 cycles d\'enseignement du Collège Saint-Jean : Cycle 3 (6e), Cycle 4 (5e-4e-3e), Section Européenne, Options et accompagnement personnalisé.',
};

export default function EnseignementPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="enseignement-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Enseignements</span>
                </li>
              </ol>
            </nav>
            <h1 id="enseignement-hero-title" className="page-hero-title" data-reveal>Nos <em>enseignements</em></h1>
            <p className="page-hero-lead lead" data-reveal>Un parcours structuré de la 6e à la 3e, enrichi par une section européenne, des options variées et un accompagnement personnalisé pour chaque élève.</p>
          </div>
        </section>

        {/* CYCLES - réutilise le composant de la homepage */}
        <section className="cycles-page" aria-labelledby="cycles-title">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="cycles-title" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Les cycles d'apprentissage</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Notre organisation pédagogique suit les cycles officiels de l'Éducation nationale, enrichis par notre projet d'établissement.</p>
            </div>
            <CyclesSection />
          </div>
        </section>

        {/* SECTION EUROPÉENNE */}
        <section className="page-section page-section--alt" aria-labelledby="section-europeenne">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="section-europeenne" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Section Européenne Anglais</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Une ouverture internationale dès la 5e pour les élèves motivés par les langues et les cultures.</p>
            </div>
            <div className="euro-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-columns)' }}>
              <article className="euro-card card" data-reveal>
                <h3 className="euro-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-md)', color: 'var(--color-ink)' }}>DNL : Histoire-Géographie en anglais</h3>
                <p className="euro-text" style={{ color: 'var(--color-muted)', lineHeight: '1.7' }}>Enseignement d'une discipline non-linguistique (DNL) en anglais : histoire-géographie avec un professeur certifié. 2h/semaine en plus des cours standards.</p>
              </article>
              <article className="euro-card card" data-reveal>
                <h3 className="euro-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-md)', color: 'var(--color-ink)' }}>Certification Cambridge</h3>
                <p className="euro-text" style={{ color: 'var(--color-muted)', lineHeight: '1.7' }}>Préparation au B1 Preliminary (5e/4e) et B2 First (3e). Taux de réussite 100% en 2023-2024. Reconnaissance internationale.</p>
              </article>
              <article className="euro-card card" data-reveal>
                <h3 className="euro-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-md)', color: 'var(--color-ink)' }}>Échanges & Mobilité</h3>
                <p className="euro-text" style={{ color: 'var(--color-muted)', lineHeight: '1.7' }}>Correspondances avec établissements partenaires (Royaume-Uni, Irlande, Malte). Séjours linguistiques annuels. Erasmus+ pour les personnels.</p>
              </article>
            </div>
          </div>
        </section>

        {/* OPTIONS & ACCOMPAGNEMENT */}
        <section className="page-section" aria-labelledby="options-accompagnement">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="options-accompagnement" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Options & Accompagnement personnalisé</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Chaque élève construit son parcours selon ses talents et ses besoins.</p>
            </div>
            <div className="options-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--gap-columns)' }}>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-accent)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>🎭</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>Option Théâtre</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>De la 6e à la 3e. Ateliers hebdomadaires, représentations publiques, partenariat avec le Théâtre de la Ville.</p>
              </article>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-success)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>🎵</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>Option Musique</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>Chorale, pratique instrumentale, culture musicale. Concerts de Noël et de fin d'année. Préparation au brevet option musique.</p>
              </article>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-warning)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>💻</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>Option Informatique & Numérique</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>Algorithmique, programmation Python, robotique, modélisation 3D. Concours Algorea, Castor informatique.</p>
              </article>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-info)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>🇪🇸</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>LV3 Espagnol / Allemand</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>Initiation en 5e, poursuite en 4e/3e. Certifications DELE (espagnol) et Goethe (allemand) possibles.</p>
              </article>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-accent)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>📚</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>Accompagnement Personnalisé (AP)</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>2h/semaine en petits groupes. Méthodologie, remédiation, approfondissement, orientation. Bilan trimestriel individualisé.</p>
              </article>
              <article className="option-card card" data-reveal>
                <div className="option-icon" style={{ color: 'var(--color-success)', marginBottom: 'var(--space-md)', fontSize: 'var(--text-2xl)' }}>🎯</div>
                <h3 className="option-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>Parcours Avenir</h3>
                <p className="option-text" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.6' }}>Dès la 5e : découverte des métiers, stages d'observation (3e), forum des métiers, accompagnement orientation post-3e.</p>
              </article>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="page-cta" aria-labelledby="cta-enseignement">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-enseignement" className="page-cta-title">Vous souhaitez en savoir plus ?</h2>
            <p className="page-cta-text">Découvrez notre projet éducatif détaillé ou contactez-nous pour une visite.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/projet-educatif" className="btn btn--primary">
                Projet éducatif
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/contact" className="btn btn--outline">
                Nous contacter
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}