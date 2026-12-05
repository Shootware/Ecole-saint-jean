import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Projet éducatif — Collège Saint-Jean',
  description: "Vision, mission et valeurs fondamentales du Collège Saint-Jean : former les citoyens responsables de demain et accompagner chaque élève vers la réussite.",
};

const iconProps = {
  viewBox: '0 0 24 24',
  width: 26,
  height: 26,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const valeursFondamentales = [
  {
    name: 'Travail',
    text: "Encourager l'effort, la persévérance et le goût de l'apprentissage.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    name: 'Discipline',
    text: 'Développer le respect des règles et le sens des responsabilités.',
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
  },
  {
    name: 'Prière',
    text: "Cultiver la foi, la spiritualité et le respect des convictions chrétiennes de l'établissement.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
  },
  {
    name: 'Respect',
    text: 'Promouvoir le respect de soi, des autres et des différences.',
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    name: 'Excellence',
    text: "Encourager chacun à donner le meilleur de lui-même.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    name: 'Solidarité',
    text: "Développer l'entraide, le partage et l'esprit communautaire.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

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
