'use client';

import Image from 'next/image';

interface Actualite {
  id: string;
  category: string;
  categoryColor: 'primary' | 'success' | 'warning' | 'info';
  title: string;
  excerpt: string;
  date: string;
  image: string;
  alt: string;
  link: string;
  author?: string;
}

const actualites: Actualite[] = [
  {
    id: 'rentree-2026',
    category: 'Vie scolaire',
    categoryColor: 'primary',
    title: 'Rentrée 2026 : 600 élèves accueillis dans un campus rénové',
    excerpt: 'Nouveaux espaces de vie, laboratoires modernes, CDI repensé : découvrez les améliorations réalisées cet été pour le bien-être de nos élèves.',
    date: '2 septembre 2026',
    image: '/images/college.webp',
    alt: 'Façade du collège rénové pour la rentrée 2026',
    link: '/actualites/rentree-2026',
    author: 'Direction',
  },
  {
    id: 'europe-certification',
    category: 'Pédagogie',
    categoryColor: 'success',
    title: 'Section européenne : 100 % de réussite aux certifications Cambridge',
    excerpt: 'Tous nos élèves de 3e section européenne ont obtenu leur certification B1/B2. Une reconnaissance de l\'excellence de notre parcours linguistique.',
    date: '15 juillet 2026',
    image: '/images/informatique.webp',
    alt: 'Élèves recevant leurs certificats Cambridge',
    link: '/actualites/certifications-cambridge-2026',
    author: 'Professeurs d\'anglais',
  },
  {
    id: 'portes-ouvertes',
    category: 'Événement',
    categoryColor: 'warning',
    title: 'Portes ouvertes : samedi 18 octobre 2026, 9h-17h',
    excerpt: 'Venez découvrir notre établissement, rencontrer l\'équipe pédagogique et visiter nos infrastructures. Inscriptions libres sur place.',
    date: '1 octobre 2026',
    image: '/images/saintjeanvueglobale.webp',
    alt: 'Campus du collège lors d\'une journée portes ouvertes',
    link: '/actualites/portes-ouvertes-2026',
    author: 'Communication',
  },
  {
    id: 'olympiades-sciences',
    category: 'Compétition',
    categoryColor: 'info',
    title: 'Finale nationale des Olympiades de Sciences : 2 médailles d\'or',
    excerpt: 'Nos élèves de 4e et 3e brillent en physique-chimie et SVT. Une performance qui témoigne de la qualité de notre enseignement scientifique.',
    date: '20 juin 2026',
    image: '/images/eleve-laboratoire.webp',
    alt: 'Élèves sur le podium des Olympiades de Sciences',
    link: '/actualites/olympiades-sciences-2026',
    author: 'Professeurs de sciences',
  },
];

const categoryStyles: Record<Actualite['categoryColor'], string> = {
  primary: 'var(--color-accent-soft)',
  success: 'var(--color-success-soft)',
  warning: 'var(--color-warning-soft)',
  info: 'var(--color-info-soft)',
};

const categoryTextStyles: Record<Actualite['categoryColor'], string> = {
  primary: 'var(--color-accent-soft-ink)',
  success: 'var(--color-success-ink)',
  warning: 'var(--color-warning-ink)',
  info: 'var(--color-info-ink)',
};

export default function ActualitesSection() {
  return (
    <section id="actualites" className="section actualites-section" aria-labelledby="actualites-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <h2 id="actualites-title" className="section-head">Actualités & Événements</h2>
          <p className="section-lead lead">La vie du collège au jour le jour : réussites, événements, innovations pédagogiques.</p>
        </header>

        <div className="actualites-grid grid-12">
          {actualites.map((actu, index) => (
            <article
              key={actu.id}
              className="actualite-card card card--elevated"
              style={{ gridColumn: 'span 3' } as React.CSSProperties}
              data-reveal
              data-reveal-delay={index * 100}
            >
              <div className="actualite-image">
                <Image
                  src={actu.image}
                  alt={actu.alt}
                  width={800}
                  height={440}
                  loading="lazy"
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1100px) 50vw, 25vw"
                  className="actualite-img"
                />
                <span className={`actualite-category badge badge--${actu.categoryColor}`}>
                  {actu.category}
                </span>
              </div>
              <div className="actualite-content">
                <time className="actualite-date" dateTime={actu.date.split(' ').reverse().join('-')}>
                  {actu.date}
                </time>
                <h3 className="actualite-title">
                  <a href={actu.link}>{actu.title}</a>
                </h3>
                <p className="actualite-excerpt">{actu.excerpt}</p>
                {actu.author && (
                  <p className="actualite-author">
                    <span aria-hidden="true">✍</span> {actu.author}
                  </p>
                )}
                <a href={actu.link} className="actualite-link btn btn--ghost btn--sm">
                  Lire la suite
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="actualites-cta" data-reveal>
          <a href="/actualites" className="btn btn--secondary btn--lg">
            Voir toutes les actualités
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="/evenements" className="btn btn--outline btn--lg" style={{ marginLeft: 'var(--space-md)' }}>
            Calendrier des événements
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}