'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

export type CarouselImage = {
  src: string;
  alt: string;
};

type PhotoCarouselProps = {
  images: CarouselImage[];
  interval?: number;
  label?: string;
};

export default function PhotoCarousel({ images, interval = 4200, label = 'Photos de la vie au collège' }: PhotoCarouselProps) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [count, paused, interval]);

  if (count === 0) return null;

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="carousel-track">
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src.replace(/\.(png|jpg|jpeg)$/i, '.webp')}
            alt={i === index ? img.alt : ''}
            aria-hidden={i !== index}
            className={i === index ? 'is-active' : undefined}
            width={800}
            height={600}
            loading={i === 0 ? 'eager' : 'lazy'}
            sizes="(max-width: 900px) 100vw, 50vw"
            quality={85}
            placeholder="blur"
            blurDataURL="data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=="
            draggable={false}
          />
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="carousel-btn carousel-prev" onClick={prev} aria-label="Photo précédente">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button type="button" className="carousel-btn carousel-next" onClick={next} aria-label="Photo suivante">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <div className="carousel-dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={i === index ? 'carousel-dot is-active' : 'carousel-dot'}
                aria-label={`Aller à la photo ${i + 1} sur ${count}`}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
