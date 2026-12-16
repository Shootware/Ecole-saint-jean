'use client';

export default function CTAFinalSection() {
  return (
    <>
      <section id="cta-final" className="section cta-final-section" aria-labelledby="cta-final-title">
        <div className="container">
          <div className="cta-final-card card card--elevated" data-reveal>
            <div className="cta-final-content">
              <h2 id="cta-final-title" className="section-head">Prêt à nous rejoindre ?</h2>
              <p className="lead">Inscrivez votre enfant, venez nous rencontrer ou posez-nous vos questions. L'équipe du Collège Saint-Jean est à votre écoute.</p>
              <div className="cta-final-actions">
                <a href="#inscription" className="btn btn--primary btn--lg">
                  Préinscription en ligne
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </a>
                <a href="#contact" className="btn btn--outline btn--lg">
                  Nous contacter
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </a>
                <a href="/actualites/portes-ouvertes-2026" className="btn btn--ghost btn--lg">
                  Portes ouvertes 18 oct.
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}