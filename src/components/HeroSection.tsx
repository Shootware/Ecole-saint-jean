'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { motionTokens, springs } from '@/lib/motion-tokens';
import { useReducedMotion } from 'motion/react';
import { InfoTicker } from '@/components/InfoTicker';

const heroImages = [
  { src: '/images/saintjeanvueglobale.webp', alt: 'Vue aérienne du campus du Collège Saint-Jean — bâtiments, cour et espaces verts' },
  { src: '/images/college.webp', alt: 'Façade principale du collège avec son entrée accueillante' },
  { src: '/images/bibliotheque.webp', alt: 'Bibliothèque lumineuse, élèves en lecture' },
  { src: '/images/eleve-classe.webp', alt: 'Élèves attentifs en classe, professeur au tableau' },
  { src: '/images/eleve-laboratoire.webp', alt: 'Élèves en manipulation scientifique au laboratoire' },
  { src: '/images/eleve-college.webp', alt: 'Vie quotidienne dans la cour de récréation' },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const reduceMotion = useReducedMotion();

  // SSR guard
  useEffect(() => setMounted(true), []);

  // Auto-rotate carousel (pause on hover)
  const autoRotate = useCallback(() => {
    if (reduceMotion || isHovering) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reduceMotion, isHovering]);

  useEffect(() => autoRotate(), [autoRotate]);

  if (!mounted) {
    // SSR fallback - first image visible, no animation
    return (
      <>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-carousel" aria-hidden="true">
            <div className="hero-carousel-slide is-active">
              <Image
                src={heroImages[0].src}
                alt={heroImages[0].alt}
                fill
                priority
                sizes="100vw"
                className="hero-image"
              />
            </div>
          </div>
          <div className="hero-overlay" aria-hidden="true" />
          <HeroContent />
          <HeroDots currentIndex={currentIndex} total={heroImages.length} onDotClick={setCurrentIndex} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)} />
          <HeroNav onPrev={() => setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)} onNext={() => setCurrentIndex((prev) => (prev + 1) % heroImages.length)} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)} />
        </section>
        {/* INFO TICKER — juste en dessous du carousel, une seule ligne */}
        <InfoTicker />
      </>
    );
  }

  const imageTransition = reduceMotion
    ? { duration: motionTokens.duration.instant }
    : { ...springs.gentle, duration: 0.8 };

  return (
    <>
      <section className="hero" aria-labelledby="hero-title"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* CARROUSEL PLEIN ÉCRAN */}
        <div className="hero-carousel" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="hero-carousel-slide"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
              transition={imageTransition}
            >
              <Image
                src={heroImages[currentIndex].src}
                alt={heroImages[currentIndex].alt}
                fill
                priority={currentIndex === 0}
                sizes="100vw"
                className="hero-image"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* OVERLAY SUBTIL — juste pour lisibilité texte, PAS d'assombrissement fort */}
        <motion.div
          className="hero-overlay"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduceMotion
            ? { duration: motionTokens.duration.fast }
            : { ...springs.gentle, delay: 0.2 }}
        />

        {/* CONTENU TEXTE — centré, par-dessus l'image */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: reduceMotion ? 0 : motionTokens.distance.lg }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion
            ? { duration: motionTokens.duration.fast }
            : { ...springs.gentle, delay: 0.3 }}
        >
          <HeroContent />
        </motion.div>

        {/* DOTS NAVIGATION — bas centre */}
        <HeroDots
          currentIndex={currentIndex}
          total={heroImages.length}
          onDotClick={setCurrentIndex}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        />

        {/* FLÈCHES NAVIGATION — côtés */}
        <HeroNav
          onPrev={() => setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)}
          onNext={() => setCurrentIndex((prev) => (prev + 1) % heroImages.length)}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        />
      </section>

      {/* INFO TICKER — juste en dessous du carousel, une seule ligne */}
      <InfoTicker />

      <style jsx>{`
        .hero {
          position: relative;
          z-index: 1;
          min-height: 100vh;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-ink);
          overflow: hidden;
        }
        .hero-carousel {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }
        .hero-carousel-slide {
          position: absolute;
          inset: 0;
        }
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* PAS de filter brightness — image VISIBLE, naturelle */
          transition: transform var(--dur-long) var(--ease-out);
        }
        .hero-carousel-slide:hover .hero-image {
          transform: scale(1.02);
        }

        /* Overlay TRÈS LÉGER — juste assez pour le contraste texte */
        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            180deg,
            oklch(20% 0.02 260 / 0.15) 0%,
            oklch(20% 0.02 260 / 0.25) 50%,
            oklch(20% 0.02 260 / 0.35) 100%
          );
        }

        /* Contenu texte — centré, max-width lisible */
        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 800px;
          margin-inline: auto;
          padding: var(--space-3xl) var(--gutter);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-lg);
        }
        .hero-head {
          font-size: var(--text-display);
          line-height: 1.05;
          color: var(--color-paper);
          font-weight: var(--display-weight);
          letter-spacing: var(--tracking-display);
        }
        .hero-head .misreg::after {
          color: var(--color-accent);
        }
        .hero-lead {
          font-size: var(--text-lead);
          line-height: 1.5;
          color: var(--color-paper);
          opacity: 0.95;
          font-style: italic;
          font-family: var(--font-body);
          max-width: 56ch;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-md);
          margin-top: var(--space-md);
        }
        .btn--on-dark {
          background: var(--color-paper);
          color: var(--color-ink);
          border-color: var(--color-paper);
          box-shadow: var(--shadow-card);
          min-height: 56px;
          padding: var(--space-md) var(--space-xl);
        }
        .btn--on-dark:hover {
          background: var(--color-paper-2);
          transform: translateY(-2px);
          box-shadow: var(--shadow-card-hover);
        }
        .btn--outline-light {
          background: transparent;
          color: var(--color-paper);
          border-color: var(--color-paper);
          min-height: 56px;
          padding: var(--space-md) var(--space-xl);
        }
        .btn--outline-light:hover {
          background: var(--color-paper);
          color: var(--color-ink);
          transform: translateY(-2px);
          box-shadow: var(--shadow-card-hover);
        }

        /* Dots — bas centre */
        .hero-dots {
          position: absolute;
          bottom: var(--space-2xl);
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: var(--space-sm);
          z-index: 3;
          padding: var(--space-sm);
        }
        .hero-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: none;
          background: oklch(100% 0 0 / 0.4);
          cursor: pointer;
          transition: all var(--dur-short) var(--ease-out);
        }
        .hero-dot:hover {
          background: var(--color-paper);
          transform: scale(1.3);
        }
        .hero-dot.is-active {
          background: var(--color-paper);
          transform: scale(1.3);
          box-shadow: 0 0 0 3px oklch(100% 0 0 / 0.3);
        }
        .hero-dot:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        /* Flèches — côtés, visibles au hover/focus */
        .hero-nav {
          position: absolute;
          inset: 0;
          z-index: 3;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 var(--space-lg);
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--dur-short) var(--ease-out);
        }
        .hero:hover .hero-nav,
        .hero:focus-within .hero-nav {
          opacity: 1;
          pointer-events: auto;
        }
        .hero-nav-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: none;
          background: oklch(100% 0 0 / 0.15);
          color: var(--color-paper);
          cursor: pointer;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 4px 20px oklch(0% 0 0 / 0.2);
          transition: all var(--dur-short) var(--ease-out);
        }
        .hero-nav-btn:hover {
          background: var(--color-paper);
          color: var(--color-ink);
          transform: scale(1.1);
        }
        .hero-nav-btn:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        @media (max-width: 900px) {
          .hero-head { font-size: var(--text-display-s); }
          .hero-lead { font-size: var(--text-lg); }
          .hero-nav-btn { width: 44px; height: 44px; }
          .hero-dots { bottom: var(--space-xl); }
        }
        @media (max-width: 600px) {
          .hero-head { font-size: var(--text-3xl); }
          .hero-lead { font-size: var(--text-md); }
          .hero-actions { flex-direction: column; width: 100%; }
          .hero-actions .btn { width: 100%; justify-content: center; }
          .hero-nav-btn { display: none; }
        }
        @media (max-width: 480px) {
          .hero-head { font-size: var(--text-2xl); }
          .hero-content { padding: var(--space-xl) var(--gutter-sm); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-image { transition: none; }
          .hero-carousel-slide:hover .hero-image { transform: none; }
          .hero-dot, .hero-nav-btn { transition: none; }
          .hero-dot:hover { transform: none; }
          .hero-nav-btn:hover { transform: none; }
        }
      `}</style>
    </>
  );
}

function HeroContent() {
  return (
    <div className="hero-content">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.gentle, delay: 0.1 }}
      >
        <span className="badge badge--outline-light" style={{ borderColor: 'var(--color-ink-inverse)', color: 'var(--color-ink-inverse)' }}>
          Travail – Discipline – Prière
        </span>
      </motion.div>
      <motion.h1
        id="hero-title"
        className="hero-head"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.gentle, delay: 0.2 }}
      >
        <span className="misreg" data-text="Excellence">Excellence</span> éducative, valeurs humaines
      </motion.h1>
      <motion.p
        className="hero-lead"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.gentle, delay: 0.4 }}
      >
        Un collège où chaque élève grandit, apprend et s&apos;épanouit dans un cadre bienveillant et exigeant.
      </motion.p>
      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.gentle, delay: 0.6 }}
      >
        <a href="/inscription" className="btn btn--on-dark btn--lg">Inscrire mon enfant</a>
        <a href="/contact" className="btn btn--outline-light btn--lg">Visiter l'établissement</a>
      </motion.div>
    </div>
  );
}

function HeroDots({
  currentIndex,
  total,
  onDotClick,
  onMouseEnter,
  onMouseLeave,
}: {
  currentIndex: number;
  total: number;
  onDotClick: (i: number) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <nav className="hero-dots" aria-label="Images du campus" role="tablist"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === currentIndex}
          aria-label={`Voir l'image ${i + 1} sur ${total}`}
          className={`hero-dot ${i === currentIndex ? 'is-active' : ''}`}
          onClick={() => onDotClick(i)}
        />
      ))}
    </nav>
  );
}

function HeroNav({
  onPrev,
  onNext,
  onMouseEnter,
  onMouseLeave,
}: {
  onPrev: () => void;
  onNext: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <div className="hero-nav" aria-hidden="true"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button
        className="hero-nav-btn hero-nav-prev"
        aria-label="Image précédente"
        onClick={onPrev}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <button
        className="hero-nav-btn hero-nav-next"
        aria-label="Image suivante"
        onClick={onNext}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </div>
  );
}