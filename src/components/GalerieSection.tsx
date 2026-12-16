'use client';

import Image from 'next/image';
import { useState, useCallback, useEffect, useRef } from 'react';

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

export default function GalerieSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const totalImages = galerieImages.length;

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex((index + totalImages) % totalImages);
  }, [totalImages]);

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
    setIsAutoPlaying(true);
  }, []);

  const navigateLightbox = useCallback((direction: number) => {
    setLightboxIndex((prev) => (prev + direction + totalImages) % totalImages);
  }, [totalImages]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (lightboxOpen) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    } else {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    }
  }, [lightboxOpen, closeLightbox, navigateLightbox, prevSlide, nextSlide]);

  useEffect(() => {
    if (isAutoPlaying && !lightboxOpen) {
      autoplayTimerRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, [isAutoPlaying, lightboxOpen, nextSlide]);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setIsAutoPlaying(false);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStart(null);
    setIsAutoPlaying(true);
  };

  const currentImage = galerieImages[currentIndex];
  const lightboxImage = galerieImages[lightboxIndex];

  if (lightboxOpen) {
    return (
      <div
        className="lightbox-overlay"
        onClick={closeLightbox}
        onKeyDown={handleKeyDown}
        role="dialog"
        aria-modal="true"
        aria-label={`Agrandissement : ${lightboxImage.title}`}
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
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            width={1200}
            height={800}
            className="lightbox-img"
            priority
            sizes="(max-width: 600px) 95vw, 90vw"
          />
          <div className="lightbox-caption">
            <span className="lightbox-category">{lightboxImage.category}</span>
            <h3 className="lightbox-title">{lightboxImage.title}</h3>
          </div>
          <div className="lightbox-counter">
            {lightboxIndex + 1} / {totalImages}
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
          <p className="section-lead lead">Découvrez la vie du collège à travers une sélection d'images représentatives.</p>
        </header>

        <div
          className="galerie-carousel"
          ref={carouselRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={handleKeyDown}
          role="region"
          aria-label="Carrousel de la galerie photos"
          tabIndex={0}
        >
          <div className="galerie-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {galerieImages.map((img, index) => (
              <article
                key={img.src}
                className="galerie-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} sur ${totalImages}`}
              >
                <div className="galerie-image-wrapper">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={800}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    priority={index === 0}
                    sizes="(max-width: 600px) 100vw, (max-width: 1100px) 90vw, 1200px"
                    className="galerie-img"
                  />
                </div>
                <div className="galerie-caption-overlay">
                  <span className="galerie-category badge badge--outline">{img.category}</span>
                  <h3 className="galerie-title">{img.title}</h3>
                </div>
                <button
                  className="galerie-expand-btn btn btn--ghost btn--sm"
                  onClick={() => openLightbox(index)}
                  aria-label={`Agrandir : ${img.title}`}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <span>Agrandir</span>
                </button>
              </article>
            ))}
          </div>

          <button
            className="galerie-nav galerie-prev"
            onClick={prevSlide}
            aria-label="Image précédente"
            disabled={!isAutoPlaying}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            className="galerie-nav galerie-next"
            onClick={nextSlide}
            aria-label="Image suivante"
            disabled={!isAutoPlaying}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          <div className="galerie-indicators" role="tablist" aria-label="Navigation du carrousel">
            {galerieImages.map((_, index) => (
              <button
                key={index}
                className={`galerie-indicator ${index === currentIndex ? 'is-active' : ''}`}
                onClick={() => goToSlide(index)}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Aller à l'image ${index + 1}`}
              />
            ))}
          </div>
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