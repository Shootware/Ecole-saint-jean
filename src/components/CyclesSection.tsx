'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';

interface Cycle {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  features: string[];
  link: string;
  linkLabel: string;
  highlightText: string; // Texte affiché quand la flèche pointe (ex: "6e en 3e")
}

const cycles: Cycle[] = [
  {
    id: 'college',
    title: 'Collège',
    subtitle: 'De la 6e à la 3e',
    description: 'Un accompagnement progressif sur 4 années pour consolider les acquis du primaire et préparer sereinement l\'entrée au lycée.',
    image: '/images/eleve-classe.webp',
    alt: 'Élèves en classe au Collège Saint-Jean',
    features: [
      'Programme officiel renforcé',
      'Classes à effectifs maîtrisés',
      'Suivi personnalisé par un professeur principal',
      'Heures d\'études encadrées quotidiennes',
    ],
    link: '/enseignement#college',
    linkLabel: 'Découvrir le collège',
    highlightText: '6e → 3e',
  },
  {
    id: 'europeen',
    title: 'Section Européenne',
    subtitle: 'Anglais renforcé dès la 6e',
    description: 'Une immersion linguistique progressive avec des enseignements non linguistiques (DNL) en anglais pour une ouverture internationale.',
    image: '/images/informatique.webp',
    alt: 'Élèves en cours d\'anglais section européenne',
    features: [
      '3h d\'anglais supplémentaires par semaine',
      'Enseignement d\'histoire-géographie en anglais (DNL)',
      'Échanges et séjours linguistiques européens',
      'Certification Cambridge · EuroPass',
    ],
    link: '/enseignement#europeen',
    linkLabel: 'Voir la section européenne',
    highlightText: 'Anglais + DNL',
  },
  {
    id: 'options',
    title: 'Options & Spécialités',
    subtitle: 'Personnaliser son parcours',
    description: 'Des choix progressifs pour révéler les talents de chaque élève : langues, arts, sciences, sport.',
    image: '/images/eleve-laboratoire.webp',
    alt: 'Élèves en travaux pratiques scientifiques',
    features: [
      'Latin · Grec (dès la 5e)',
      'Chinois · Espagnol · Allemand (LV2 – LV3)',
      'Option Arts plastiques · Musique · Théâtre',
      'Option Sciences & Laboratoire · Informatique',
      'Section Sportive Scolaire (partenariat club)',
    ],
    link: '/enseignement#options',
    linkLabel: 'Voir toutes les options',
    highlightText: 'Langues · Arts · Sciences · Sport',
  },
  {
    id: 'accompagnement',
    title: 'Accompagnement Personnalisé',
    subtitle: 'Chaque élève à son rythme',
    description: 'Un dispositif global pour répondre aux besoins de chacun : soutien, approfondissement, orientation, bien-être.',
    image: '/images/bibliotheque.webp',
    alt: 'Élèves en étude accompagnée au CDI',
    features: [
      'Aide aux devoirs encadrée (soir + mercredi)',
      'Stages de remise à niveau (vacances)',
      'Parcours Avenir : orientation dès la 5e',
      'Écoute psychologue scolaire · infirmière',
      'PPRE · PAP · PPS selon besoins',
    ],
    link: '/enseignement#accompagnement',
    linkLabel: 'En savoir plus',
    highlightText: 'Soutien · Orientation · Bien-être',
  },
];

const AUTO_ADVANCE_MS = 4000; // 4 secondes par cycle
const ARROW_TRANSITION_MS = 800; // Transition de la flèche

export default function CyclesSection() {
  const [openItem, setOpenItem] = useState<Cycle | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [arrowPosition, setArrowPosition] = useState<{ x: number; y: number } | null>(null);
  const cycleRefs = useRef<(HTMLElement | null)[]>([]);
  const arrowRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Calculer la position de la flèche pour le cycle actif
  const updateArrowPosition = useCallback(() => {
    const activeRef = cycleRefs.current[activeIndex];
    const arrowEl = arrowRef.current;
    if (!activeRef || !arrowEl) return;

    const cardRect = activeRef.getBoundingClientRect();
    const sectionRect = activeRef.closest('.cycles-section')?.getBoundingClientRect();
    if (!sectionRect) return;

    // Position relative à la section
    const x = cardRect.left + cardRect.width / 2 - sectionRect.left;
    const y = cardRect.top - sectionRect.top - 40; // Au-dessus de la carte

    setArrowPosition({ x, y });
  }, [activeIndex]);

  // Mettre à jour la position au montage et sur resize
  useEffect(() => {
    updateArrowPosition();
    const handleResize = () => updateArrowPosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateArrowPosition]);

  // Auto-avancement
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cycles.length);
    }, AUTO_ADVANCE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, activeIndex]);

  // Mettre à jour la position de la flèche quand l'index change
  useEffect(() => {
    // Attendre que le DOM soit mis à jour
    requestAnimationFrame(() => {
      updateArrowPosition();
    });
  }, [activeIndex, updateArrowPosition]);

  const goToCycle = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
    // Reprendre l'auto-avancement après 8 secondes
    setTimeout(() => setIsPaused(false), 8000);
  };

  const currentCycle = cycles[activeIndex];

  return (
    <section id="cycles" className="section cycles-section" aria-labelledby="cycles-title">
      <div className="container">
        <header className="section-header" data-reveal data-direction="bottom">
          <h2 id="cycles-title" className="section-head">Nos cycles d'enseignement</h2>
          <p className="section-lead lead">Quatre années structurantes, des parcours adaptés à chaque profil, un même objectif : la réussite de tous.</p>
        </header>

        <div className="cycles-showcase" role="region" aria-label="Parcours des cycles d'enseignement" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          {/* Flèche animée qui pointe vers le cycle actif */}
          <div
            ref={arrowRef}
            className="cycles-arrow"
            style={{
              left: arrowPosition?.x ?? 0,
              top: arrowPosition?.y ?? 0,
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M24 4 L24 36 M14 24 L24 14 L34 24" />
              <circle cx="24" cy="4" r="6" fill="currentColor" />
            </svg>
            <span className="arrow-label">{currentCycle.highlightText}</span>
            <div className="arrow-pulse" aria-hidden="true" />
          </div>

          {/* Indicateur de progression (dots) */}
          <div className="cycles-progress" aria-label="Navigation des cycles">
            {cycles.map((_, index) => (
              <button
                key={index}
                className={`cycles-progress-dot ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => goToCycle(index)}
                aria-label={`Aller à ${cycles[index].title}`}
                aria-current={index === activeIndex ? 'true' : 'false'}
              />
            ))}
          </div>

          {/* Grille des cycles */}
          <div className="cycles-grid grid-12">
            {cycles.map((cycle, index) => (
              <article
                key={cycle.id}
                ref={(el) => { cycleRefs.current[index] = el; }}
                className={`cycle-card card ${index === activeIndex ? 'is-active' : ''}`}
                data-reveal
                data-direction={index % 2 === 0 ? 'left' : 'right'}
                style={{ '--delay': `${index * 120}ms` } as React.CSSProperties}
              >
                <div className="cycle-card-image">
                  <Image
                    src={cycle.image}
                    alt={cycle.alt}
                    width={1600}
                    height={1200}
                    loading="lazy"
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1100px) 50vw, 33vw"
                    className="cycle-img"
                  />
                  {/* Overlay de surbrillance quand actif */}
                  <div className="cycle-highlight-overlay" aria-hidden="true" />
                </div>
                <div className="cycle-card-overlay">
                  <span className="cycle-tag badge badge--primary">{cycle.subtitle}</span>
                  <h3 className="cycle-card-title">{cycle.title}</h3>
                  <button
                    className="cycle-expand-btn btn btn--ghost btn--sm"
                    onClick={() => setOpenItem(cycle)}
                    aria-label={`Voir les détails de ${cycle.title}`}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>Détails</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="cycles-cta" data-reveal data-direction="bottom">
          <a href="/enseignement" className="btn btn--secondary btn--lg">
            Voir l'ensemble de l'offre pédagogique
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <Lightbox
          isOpen={!!openItem}
          onClose={() => setOpenItem(null)}
          title={openItem?.title ?? ''}
          subtitle={openItem?.subtitle}
          image={openItem?.image ?? ''}
          alt={openItem?.alt ?? ''}
          description={openItem?.description ?? ''}
          features={openItem?.features ?? []}
          link={openItem?.link}
          linkLabel={openItem?.linkLabel}
        />
      </div>
    </section>
  );
}