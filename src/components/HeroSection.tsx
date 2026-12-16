'use client';

import TypingLead from '@/components/TypingLead';

export default function HeroSection() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge" data-reveal>
              <span className="badge badge--outline-light" style={{ borderColor: 'var(--color-ink-inverse)', color: 'var(--color-ink-inverse)' }}>
                Travail – Discipline – Prière
              </span>
            </div>
            <h1 id="hero-title" className="hero-head" data-reveal>
              <span className="misreg" data-text="Excellence">Excellence</span> éducative, valeurs humaines
            </h1>
            <TypingLead
              id="hero-typing"
              className="hero-lead lead typing"
              text="Un collège où chaque élève grandit, apprend et s'épanouit dans un cadre bienveillant et exigeant."
              data-reveal
            />
            <div className="hero-actions" data-reveal>
              <a href="#inscription" className="btn btn--on-dark btn--lg">Inscrire mon enfant</a>
              <a href="#contact" className="btn btn--outline-light btn--lg">Visiter l'établissement</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}