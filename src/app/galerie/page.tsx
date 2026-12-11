import type { Metadata } from 'next';
import Image from 'next/image';
import SimpleNav from '@/components/SimpleNav';
import GalerieSection from '@/components/GalerieSection';

export const metadata: Metadata = {
  title: 'Galerie — Collège Saint-Jean',
  description: 'Découvrez la galerie photos du Collège Saint-Jean : vie scolaire, événements, infrastructures, sorties, spectacles, sports et moments de partage.',
};

const galleryImages = [
  { src: '/images/eleve-classe.webp', alt: 'Élèves en classe avec VPI', category: 'Pédagogie', caption: 'Cours interactif en salle numérique' },
  { src: '/images/eleve-classe-2.webp', alt: 'Élèves en travaux de groupe', category: 'Pédagogie', caption: 'Apprentissage collaboratif' },
  { src: '/images/eleve-college.webp', alt: 'Cour de récréation et bâtiment principal', category: 'Campus', caption: 'Vue sur la cour principale' },
  { src: '/images/eleve-laboratoire.webp', alt: 'Manipulation en laboratoire SVT', category: 'Sciences', caption: 'TP de SVT en 4e' },
  { src: '/images/eleve-labo-2.webp', alt: 'Expérience physique-chimie', category: 'Sciences', caption: 'Montage expérimental en 3e' },
  { src: '/images/bibliotheque.webp', alt: 'Intérieur du CDI', category: 'CDI', caption: 'Espace lecture et recherche' },
  { src: '/images/informatique.webp', alt: 'Salle informatique / arts plastiques', category: 'Numérique', caption: 'Atelier coding / arts plastiques' },
  { src: '/images/informatique-2.webp', alt: 'FabLab imprimante 3D', category: 'Numérique', caption: 'FabLab : impression 3D' },
  { src: '/images/saintjeanvueglobale.webp', alt: 'Vue aérienne du collège', category: 'Campus', caption: 'Campus de 2 hectares' },
  { src: '/images/bibliotheque.webp', alt: 'Rayonnages du CDI', category: 'CDI', caption: '12 000 ouvrages disponibles' },
  { src: '/images/eleve-laboratoire.webp', alt: 'Groupe au laboratoire', category: 'Sciences', caption: 'Travail en binôme' },
  { src: '/images/eleve-classe.webp', alt: 'Professeur et élèves', category: 'Pédagogie', caption: 'Accompagnement individualisé' },
];

const categories = ['Toutes', 'Pédagogie', 'Sciences', 'CDI', 'Numérique', 'Campus'];

export default function GaleriePage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="galerie-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Galerie</span>
                </li>
              </ol>
            </nav>
            <h1 id="galerie-hero-title" className="page-hero-title" data-reveal>Notre <em>galerie</em></h1>
            <p className="page-hero-lead lead" data-reveal>Plongez dans la vie du Collège Saint-Jean à travers nos photos : salles de classe, laboratoires, CDI, événements, sports, arts et moments de partage.</p>
          </div>
        </section>

        {/* FILTRES PAR CATÉGORIE */}
        <section className="page-section" aria-labelledby="galerie-filtres">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-xl)', textAlign: 'center' }}>
              <h2 id="galerie-filtres" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Filtrer par thème</h2>
            </div>
            <div className="galerie-filters" role="tablist" aria-label="Filtres galerie" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center', marginBottom: 'var(--space-2xl)' }}>
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={i === 0}
                  aria-controls={`panel-${cat.toLowerCase()}`}
                  id={`tab-${cat.toLowerCase()}`}
                  className={`filter-btn ${i === 0 ? 'active' : ''}`}
                  style={{
                    padding: 'var(--space-sm) var(--space-lg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-full)',
                    background: i === 0 ? 'var(--color-accent)' : 'var(--color-surface)',
                    color: i === 0 ? 'var(--color-accent-ink)' : 'var(--color-ink)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* GRILLE GALERIE - réutilise le composant existant */}
            <GalerieSection />
          </div>
        </section>

        {/* STATS / CHIFFRES */}
        <section className="page-section page-section--alt" aria-labelledby="galerie-stats">
          <div className="container">
            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--gap-columns)', textAlign: 'center' }}>
              <div className="stat-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <div className="stat-number" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-4xl)', color: 'var(--color-accent)', lineHeight: '1' }}>120+</div>
                <div className="stat-label" style={{ marginTop: 'var(--space-sm)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)', fontWeight: '500' }}>Photos dans l'archive</div>
              </div>
              <div className="stat-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <div className="stat-number" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-4xl)', color: 'var(--color-success)', lineHeight: '1' }}>15</div>
                <div className="stat-label" style={{ marginTop: 'var(--space-sm)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)', fontWeight: '500' }}>Événements/an couverts</div>
              </div>
              <div className="stat-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <div className="stat-number" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-4xl)', color: 'var(--color-warning)', lineHeight: '1' }}>8</div>
                <div className="stat-label" style={{ marginTop: 'var(--space-sm)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)', fontWeight: '500' }}>Albums thématiques</div>
              </div>
              <div className="stat-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <div className="stat-number" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-4xl)', color: 'var(--color-info)', lineHeight: '1' }}>100%</div>
                <div className="stat-label" style={{ marginTop: 'var(--space-sm)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)', fontWeight: '500' }}>WebP optimisé</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="page-cta" aria-labelledby="cta-galerie">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-galerie" className="page-cta-title">Vous avez des photos à partager ?</h2>
            <p className="page-cta-text">Parents, anciens élèves, partenaires : envoyez-nous vos plus beaux clichés de la vie du collège.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/contact" className="btn btn--primary">
                Nous contacter
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/actualites" className="btn btn--outline">
                Voir les événements
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}