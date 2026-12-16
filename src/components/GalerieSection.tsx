'use client';

import Image from 'next/image';
import { useState } from 'react';

interface GalerieImage {
  src: string;
  alt: string;
  category: string;
  title: string;
}

const galerieImages: GalerieImage[] = [
  {
    src: '/images/saintjeanvueglobale.webp',
    alt: 'Vue aérienne du campus du Collège Saint-Jean',
    category: 'Campus',
    title: 'Campus — Vue d\'ensemble',
  },
  {
    src: '/images/college.webp',
    alt: 'Façade principale du bâtiment du collège',
    category: 'Campus',
    title: 'Bâtiment principal',
  },
  {
    src: '/images/eleve-classe.webp',
    alt: 'Élèves en cours dans une salle de classe',
    category: 'Pédagogie',
    title: 'Salle de classe',
  },
  {
    src: '/images/eleve-classe-2.webp',
    alt: 'Élèves en travail de groupe',
    category: 'Pédagogie',
    title: 'Travail collaboratif',
  },
  {
    src: '/images/bibliotheque.webp',
    alt: 'Intérieur du CDI avec espaces de lecture',
    category: 'CDI',
    title: 'Centre de Documentation',
  },
  {
    src: '/images/eleve-laboratoire.webp',
    alt: 'Élèves en manipulation scientifique',
    category: 'Laboratoires',
    title: 'Laboratoire SVT',
  },
  {
    src: '/images/eleve-labo-2.webp',
    alt: 'Expérience de physique-chimie',
    category: 'Laboratoires',
    title: 'Laboratoire Physique-Chimie',
  },
  {
    src: '/images/informatique.webp',
    alt: 'Salle informatique avec postes de travail',
    category: 'Numérique',
    title: 'Salle informatique',
  },
  {
    src: '/images/informatique-2.webp',
    alt: 'Atelier robotique et impression 3D',
    category: 'Numérique',
    title: 'FabLab — Robotique',
  },
  {
    src: '/images/eleve-college.webp',
    alt: 'Élèves dans la cour de récréation',
    category: 'Vie scolaire',
    title: 'Cour de récréation',
  },
  {
    src: '/images/eleve-classe-2.webp',
    alt: 'Activité sportive en extérieur',
    category: 'Sport',
    title: 'Installations sportives',
  },
  {
    src: '/images/directeur.webp',
    alt: 'Portrait du directeur Jean-Marc Dubois',
    category: 'Direction',
    title: 'Direction de l\'établissement',
  },
];

const categories = ['Toutes', ...Array.from(new Set(galerieImages.map(img => img.category)))];

export default function GalerieSection() {
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = activeCategory === 'Toutes'
    ? galerieImages
    : galerieImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const navigateLightbox = (direction: number) => {
    setLightboxIndex((prev) => (prev + direction + filteredImages.length) % filteredImages.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!lightboxOpen) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  };

  if (lightboxOpen) {
    const current = filteredImages[lightboxIndex];
    return (
      <div
        className="lightbox-overlay"
        onClick={closeLightbox}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-label={`Agrandissement : ${current.title}`}
      >
        <button
          className="lightbox-close"
          onClick={closeLightbox}
          aria-label="Fermer l'agrandissement"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <button
          className="lightbox-nav lightbox-prev"
          onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
          aria-label="Image précédente"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          className="lightbox-nav lightbox-next"
          onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
          aria-label="Image suivante"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
        <div className="lightbox-content">
          <Image
            src={current.src}
            alt={current.alt}
            width={1200}
            height={800}
            className="lightbox-img"
            priority
            sizes="(max-width: 600px) 95vw, 90vw"
          />
          <div className="lightbox-caption">
            <span className="lightbox-category">{current.category}</span>
            <h3 className="lightbox-title">{current.title}</h3>
          </div>
          <div className="lightbox-counter">
            {lightboxIndex + 1} / {filteredImages.length}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="galerie" className="section galerie-section" aria-labelledby="galerie-title">
      <div className="container">
        <header className="section-header" data-reveal>
          <h2 id="galerie-title" className="section-head">Galerie photos</h2>
          <p className="section-lead lead">Découvrez la vie du collège à travers une sélection d\'images représentatives.</p>
        </header>

        <div className="galerie-filters" role="group" aria-label="Filtrer par catégorie" data-reveal>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`galerie-filter-btn btn ${activeCategory === cat ? 'btn--primary' : 'btn--outline'}`}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="galerie-grid grid-12" role="list" aria-label="Photos de la galerie">
          {filteredImages.map((img, index) => (
            <article
              key={`${img.src}-${index}`}
              className="galerie-item card"
              style={{ gridColumn: 'span 3' }}
              role="listitem"
              data-reveal
              data-reveal-delay={index * 50}
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(index);
                }
              }}
              tabIndex={0}
            >
              <div className="galerie-image-wrapper">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={520}
                  loading="lazy"
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1100px) 50vw, 25vw"
                  className="galerie-img"
                />
                <div className="galerie-overlay">
                  <span className="galerie-zoom-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="galerie-caption">
                <span className="galerie-category badge badge--outline">{img.category}</span>
                <h3 className="galerie-title">{img.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="galerie-cta" data-reveal>
          <a href="/galerie" className="btn btn--secondary btn--lg">
            Voir la galerie complète
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}