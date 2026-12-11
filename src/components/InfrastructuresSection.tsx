'use client';

import Image from 'next/image';

interface Infrastructure {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  features: string[];
  link: string;
  linkLabel: string;
  accentColor: 'primary' | 'success' | 'warning' | 'info';
}

const infrastructures: Infrastructure[] = [
  {
    id: 'campus',
    title: 'Campus & Bâtiments',
    description: 'Un site unique au cœur de Paris, alliant patrimoine architectural et équipements modernes, entièrement rénové pour le confort des élèves.',
    image: '/images/saintjeanvueglobale.webp',
    alt: 'Vue aérienne du campus du Collège Saint-Jean',
    features: [
      'Bâtiment principal historique (1988) rénové',
      'Cour de récréation paysagée et sécurisée',
      'Espaces verts et jardin pédagogique',
      'Accessibilité PMR totale (ascenseurs, rampes)',
    ],
    link: '/infrastructures#campus',
    linkLabel: 'Visiter le campus',
    accentColor: 'primary',
  },
  {
    id: 'laboratoires',
    title: 'Laboratoires Scientifiques',
    description: 'Quatre laboratoires de pointe (Physique, Chimie, SVT, Technologie) entièrement équipés pour l\'expérimentation au quotidien.',
    image: '/images/eleve-labo-2.webp',
    alt: 'Élèves en manipulation au laboratoire de sciences',
    features: [
      'Postes de travail individuels avec arrivées gaz/eau/électricité',
      'Matériel de mesure numérique (capteurs, microcontrôleurs)',
      'Zone de stockage produits chimiques aux normes',
      'Écrans interactifs pour démonstrations',
    ],
    link: '/infrastructures#laboratoires',
    linkLabel: 'Voir les laboratoires',
    accentColor: 'success',
  },
  {
    id: 'cdi',
    title: 'CDI & Bibliothèque',
    description: 'Un Centre de Documentation et d\'Information spacieux, lumineux et connecté, cœur de la vie intellectuelle du collège.',
    image: '/images/bibliotheque.webp',
    alt: 'Intérieur du CDI avec élèves en lecture',
    features: [
      '12 000 ouvrages (romans, documentaires, périodiques)',
      'Espace numérique : 20 postes + accès wifi haut débit',
      'Salle de travail en groupe (6 boxes insonorisés)',
      'Animations : club lecture, presse, expositions',
    ],
    link: '/infrastructures#cdi',
    linkLabel: 'Découvrir le CDI',
    accentColor: 'warning',
  },
  {
    id: 'sport',
    title: 'Installations Sportives',
    description: 'Des équipements variés pour la pratique de l\'EPS et des activités sportives périscolaires, en intérieur comme en extérieur.',
    image: '/images/eleve-college.webp',
    alt: 'Élèves en activité sportive dans la cour',
    features: [
      'Gymnase polyvalent (hand, basket, volley, badminton)',
      'Cour extérieure multisports (revêtement synthétique)',
      'Mur d\'escalade / parcours aventure',
      'Partenariats clubs locaux (natation, athlétisme, tennis)',
    ],
    link: '/infrastructures#sport',
    linkLabel: 'Voir les installations sportives',
    accentColor: 'info',
  },
  {
    id: 'numerique',
    title: 'Espace Numérique',
    description: 'Une infrastructure IT robuste pour l\'apprentissage du code, la création numérique et l\'usage responsable des outils.',
    image: '/images/informatique-2.webp',
    alt: 'Élèves en salle informatique',
    features: [
      '2 salles informatiques (30 postes chacune)',
      'Tablettes en classe (chariots mobiles 1:2)',
      'ENT + pronote + outils collaboratifs (Office 365)',
      'FabLab : imprimantes 3D, découpe laser, robotique',
    ],
    link: '/infrastructures#numerique',
    linkLabel: 'Explorer l\'espace numérique',
    accentColor: 'primary',
  },
  {
    id: 'restauration',
    title: 'Restauration & Vie Quotidienne',
    description: 'Une cantine moderne privilégiant le fait-maison, les circuits courts et l\'éducation au goût, dans un cadre convivial.',
    image: '/images/eleve-classe-2.webp',
    alt: 'Élèves au self-service du collège',
    features: [
      'Cuisine centrale sur site (produits frais, bio, locaux)',
      'Menus équilibrés validés diététicienne',
      'Self-service à thème (monde, végétarien, fête)',
      'Espace détente / foyer élèves (jeux, lecture, billard)',
    ],
    link: '/infrastructures#restauration',
    linkLabel: 'Voir la restauration',
    accentColor: 'success',
  },
];

const accentStyles: Record<Infrastructure['accentColor'], string> = {
  primary: 'var(--color-accent)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  info: 'var(--color-info)',
};

export default function InfrastructuresSection() {
  return (
    <section id="infrastructures" className="section infrastructures-section" aria-labelledby="infra-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <h2 id="infra-title" className="section-head">Nos infrastructures</h2>
          <p className="section-lead lead">Un environnement propice aux apprentissages, à l\'épanouissement et à la pratique d\'activités variées.</p>
        </header>

        <div className="infra-grid grid-12">
          {infrastructures.map((infra, index) => (
            <article
              key={infra.id}
              className="infra-card card card--elevated"
              style={{ gridColumn: 'span 4' } as React.CSSProperties}
              data-reveal
              data-reveal-delay={index * 100}
            >
              <div className="infra-card-image">
                <Image
                  src={infra.image}
                  alt={infra.alt}
                  width={500}
                  height={300}
                  loading="lazy"
                  sizes="(max-width: 900px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="infra-img"
                />
                <div className={`infra-accent-bar infra-accent--${infra.accentColor}`} aria-hidden="true" />
              </div>
              <div className="infra-card-content">
                <h3 className="infra-card-title">{infra.title}</h3>
                <p className="infra-card-desc">{infra.description}</p>
                <ul className="infra-features" role="list">
                  {infra.features.map((feature, i) => (
                    <li key={i} className="infra-feature">
                      <svg className="feature-dot" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true" width="8" height="8">
                        <circle cx="4" cy="4" r="4" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href={infra.link} className="infra-link btn btn--outline">
                  {infra.linkLabel}
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="infra-cta" data-reveal>
          <a href="/infrastructures" className="btn btn--primary btn--lg">
            Visite virtuelle complète du campus
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}