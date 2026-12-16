'use client';

import Image from 'next/image';

export default function PresentationSection() {
  return (
    <>
      <section id="presentation" className="section presentation-section" aria-labelledby="presentation-title">
        <div className="container">
          <div className="presentation-grid grid-12">
            <div className="presentation-content" data-flow>
              <header className="section-header">
                <h2 id="presentation-title" className="section-head" data-flow>Le Collège Saint-Jean</h2>
                <p className="section-lead lead">Plus de 50 ans d'engagement au service de la réussite de chaque élève.</p>
              </header>
              <div className="presentation-block" data-reveal data-direction="left">
                <div className="presentation-block-inner">
                  <p>Fondé en 1972 au cœur de Paris, le Collège Saint-Jean accueille aujourd'hui <strong>plus de 600 élèves</strong> de la 6e à la 3e, encadrés par une équipe de <strong>45 enseignants</strong> passionnés et expérimentés.</p>
                  <p>Notre établissement s'inscrit dans une démarche éducative globale : transmission de savoirs solides, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde. Chaque jeune bénéficie d'un accompagnement personnalisé pour révéler tout son potentiel.</p>
                  <p className="presentation-motto">La devise de l'école — <strong>Travail, Discipline, Prière</strong> — guide l'action quotidienne de toute la communauté éducative. Elle se décline en six valeurs fondamentales qui structurent la vie du collège.</p>
                </div>
                <div className="presentation-block-accent" aria-hidden="true" />
              </div>

              <div className="stats-zone" data-reveal data-direction="bottom">
                <div className="stats-grid" role="list" aria-label="Chiffres clés">
                  <div className="stat-card" role="listitem" style={{ '--delay': '0ms' } as React.CSSProperties}>
                    <div className="stat-card-inner">
                      <span className="stat-number">600+</span>
                      <span className="stat-label">élèves accueillis</span>
                    </div>
                  </div>
                  <div className="stat-card" role="listitem" style={{ '--delay': '120ms' } as React.CSSProperties}>
                    <div className="stat-card-inner">
                      <span className="stat-number">45</span>
                      <span className="stat-label">enseignants</span>
                    </div>
                  </div>
                  <div className="stat-card" role="listitem" style={{ '--delay': '240ms' } as React.CSSProperties}>
                    <div className="stat-card-inner">
                      <span className="stat-number">50+</span>
                      <span className="stat-label">ans d'histoire</span>
                    </div>
                  </div>
                  <div className="stat-card" role="listitem" style={{ '--delay': '360ms' } as React.CSSProperties}>
                    <div className="stat-card-inner">
                      <span className="stat-number">100%</span>
                      <span className="stat-label">réussite au brevet</span>
                    </div>
                  </div>
                </div>
              </div>
              <a href="/presentation" className="btn btn--primary" data-reveal data-direction="bottom">
                Découvrir la présentation complète
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            <div className="presentation-image" data-reveal data-direction="right">
              <div className="frame grained" data-slot="campus" data-alt="Vue du campus du Collège Saint-Jean">
                <Image
                  src="/images/saintjeanvueglobale.webp"
                  alt="Campus du Collège Saint-Jean — bâtiment principal, cour et espaces verts"
                  width={700}
                  height={560}
                  priority
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 100vw, (max-width: 1100px) 100vw, 50vw"
                  className="presentation-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}