'use client';

import { valeursAccueil } from '@/data/values';

export default function ValuesSection() {
  return (
    <>
      <section id="valeurs" className="section values-highlight" aria-labelledby="valeurs-title">
        <div className="container">
          <header className="section-header" data-reveal>
            <h2 id="valeurs-title" className="section-head">Nos valeurs fondamentales</h2>
            <p className="section-lead lead">Six piliers qui guident chaque jour la vie de notre établissement.</p>
          </header>
          <ul className="values-list values-list--3" role="list">
            {valeursAccueil.map((v, index) => (
              <li key={v.name} className="value-item card" data-reveal data-reveal-delay={index * 100}>
                <span className="value-icon" aria-hidden="true">{v.icon}</span>
                <span className="value-name">{v.name}</span>
                <span className="value-text">{v.text}</span>
              </li>
            ))}
          </ul>
          <div className="values-cta" data-reveal>
            <a href="/projet-educatif" className="btn btn--secondary">
              Voir les 6 valeurs fondamentales
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}