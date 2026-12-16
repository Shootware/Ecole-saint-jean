'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import TypingLead from '@/components/TypingLead';

const heroImages = [
  '/images/saintjeanvueglobale.webp',
  '/images/college.webp',
  '/images/bibliotheque.webp',
  '/images/eleve-classe.webp',
  '/images/eleve-laboratoire.webp',
  '/images/eleve-college.webp',
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        {/* Carrousel d'images en arrière-plan - changement tous les 6s sans défilement */}
        <div className="hero-carousel" aria-hidden="true">
          {heroImages.map((src, i) => (
            <div
              key={src}
              className={`hero-carousel-slide ${i === currentIndex ? 'is-active' : ''}`}
              style={{ transitionDelay: '0ms' }}
            >
              <Image
                src={src}
                alt=""
                aria-hidden="true"
                fill
                priority={i === 0}
                sizes="(max-width: 900px) 100vw, 100vw"
                className="hero-carousel-img"
                style={{ objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>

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

      <style jsx>{`
        .hero-carousel {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }
        .hero-carousel-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 1.2s ease-in-out;
        }
        .hero-carousel-slide.is-active {
          opacity: 1;
          z-index: 1;
        }
        .hero-carousel-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.45) saturate(1.1);
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-carousel-slide {
            transition: none;
          }
          .hero-carousel-slide:not(.is-active) {
            display: none;
          }
        }
      `}</style>
    </>
  );
}