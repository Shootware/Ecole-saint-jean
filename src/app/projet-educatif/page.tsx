import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';
import { valeursFondamentales } from '@/data/values';

export const metadata: Metadata = {
  title: 'Projet éducatif — Collège Saint-Jean',
  description: "Vision, mission et valeurs fondamentales du Collège Saint-Jean : former les citoyens responsables de demain et accompagner chaque élève vers la réussite.",
};

export default function ProjetEducatifPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        <section className="pe-hero" aria-labelledby="pe-title">
          <div className="container">
            <h1 id="pe-title" className="pe-hero-title" data-reveal>Former des citoyens <em>responsables</em> de demain.</h1>
            <p className="pe-lead lead" data-reveal>Derrière chaque cours, il y a un projet : celui de faire grandir chaque élève. Voici la vision, la mission et les valeurs qui guident le Collège Saint-Jean au quotidien.</p>
          </div>
        </section>

        <section className="pe-section" aria-labelledby="pe-vision">
          <div className="container grid-12 pe-grid">
            <div className="pe-label" data-reveal>
              <h2 id="pe-vision" className="section-head">Notre vision</h2>
            </div>
            <div className="pe-body" data-reveal>
              <p className="pe-title">Former les citoyens responsables de demain.</p>
              <p className="pe-text">Notre vision est de former une jeunesse instruite, responsable, disciplinée et attachée aux valeurs humaines et spirituelles, capable de relever les défis de demain.</p>
            </div>
          </div>
        </section>

        <section className="pe-section pe-section--alt" aria-labelledby="pe-mission">
          <div className="container grid-12 pe-grid">
            <div className="pe-label" data-reveal>
              <h2 id="pe-mission" className="section-head">Notre mission</h2>
            </div>
            <div className="pe-body" data-reveal>
              <p className="pe-title">Accompagner chaque élève vers la réussite.</p>
              <ul className="pe-list">
                <li>Offrir un enseignement de qualité.</li>
                <li>Développer les capacités intellectuelles des élèves.</li>
                <li>Encourager le travail et la discipline.</li>
                <li>Promouvoir les valeurs morales et spirituelles.</li>
                <li>Préparer les jeunes à leur avenir académique et professionnel.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pe-section" aria-labelledby="pe-valeurs">
          <div className="container">
            <div className="pe-label" data-reveal>
              <h2 id="pe-valeurs" className="section-head">Nos valeurs fondamentales</h2>
            </div>
            <ul className="values-list values-list--3 pe-values">
              {valeursFondamentales.map((v) => (
                <li key={v.name} className="value-item" data-reveal>
                  <span className="value-icon" aria-hidden="true">{v.icon}</span>
                  <span className="value-name">{v.name}</span>
                  <span className="value-text">{v.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pe-cta" aria-labelledby="pe-cta-title">
          <div className="container pe-cta-inner" data-reveal>
            <h2 id="pe-cta-title" className="pe-cta-title">Envie d'en savoir plus ?</h2>
            <p className="pe-cta-text">Découvrez le mot de notre directeur et l'histoire du collège.</p>
            <div className="pe-cta-actions">
              <a href="/mot-du-directeur" className="btn btn--on-dark">Lire le mot du directeur</a>
              <a href="/#histoire" className="btn btn--outline-light">Voir l'histoire du collège</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
