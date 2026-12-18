'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from 'motion/react';

export interface Announcement {
  id: string;
  category: string;
  title: string;
  date: string;
  href: string;
  variant: 'urgent' | 'event' | 'info';
  icon?: React.ReactNode;
}

const variantLabels: Record<Announcement['variant'], string> = {
  urgent: 'URGENT',
  event: 'ÉVÉNEMENT',
  info: 'INFO',
};

const variantIcons: Record<Announcement['variant'], React.ReactNode> = {
  urgent: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  ),
  event: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  info: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
};

const defaultAnnouncements: Announcement[] = [
  {
    id: 'inscriptions-2025',
    category: 'Inscriptions',
    title: 'Inscriptions 2025-2026 : dernières places en 6ème et 2nde — dossier en ligne',
    date: '2025-01-15',
    href: '/inscription',
    variant: 'urgent',
  },
  {
    id: 'portes-ouvertes-2025',
    category: 'Portes Ouvertes',
    title: 'Samedi 15 mars 2025 · 9h–16h · visite guidée, rencontre professeurs, inscriptions sur place',
    date: '2025-03-15',
    href: '/portes-ouvertes',
    variant: 'event',
  },
  {
    id: 'section-europeenne-2025',
    category: 'Nouveauté',
    title: 'Section européenne anglais dès la rentrée 2025 — 6h/semaine, certification Cambridge, 24 places',
    date: '2025-09-01',
    href: '/section-europeenne',
    variant: 'info',
  },
  {
    id: 'restauration-bio-2025',
    category: 'Restauration',
    title: 'Menus 100 % bio et locaux dès janvier — réservation cantine via l\'espace parents',
    date: '2025-01-08',
    href: '/restauration',
    variant: 'info',
  },
];

interface InfoTickerProps {
  announcements?: Announcement[];
  animationDuration?: number; // in seconds
}

export function InfoTicker({
  announcements = defaultAnnouncements,
  animationDuration = 30,
}: InfoTickerProps) {
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [animationPlayState, setAnimationPlayState] = useState<'running' | 'paused'>('running');
  // Ref for current pause state to avoid stale closures in event handlers
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  // SSR guard
  useEffect(() => setMounted(true), []);

  // Control animation play state via CSS
  useEffect(() => {
    if (!trackRef.current) return;
    trackRef.current.style.animationPlayState = animationPlayState;
  }, [animationPlayState]);

  // Pause on hover/focus
  const handlePause = useCallback(() => {
    if (!reduceMotion) {
      setAnimationPlayState('paused');
      setIsPaused(true);
    }
  }, [reduceMotion]);

  const handlePlay = useCallback(() => {
    if (!reduceMotion) {
      setAnimationPlayState('running');
      setIsPaused(false);
    }
  }, [reduceMotion]);

  // Toggle pause/play - used by keyboard handler to avoid stale closure
  const togglePause = useCallback(() => {
    if (!reduceMotion) {
      if (isPausedRef.current) {
        handlePlay();
      } else {
        handlePause();
      }
    }
  }, [reduceMotion, handlePlay, handlePause]);

  // Manual navigation - shift track by one card width
  const scrollByCard = useCallback((direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector('.info-ticker-card');
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width + 24; // card + gap
    const currentTransform = getComputedStyle(track).transform;
    const matrix = new DOMMatrix(currentTransform);
    const currentX = matrix.m41;

    const targetX = direction === 'next'
      ? currentX - cardWidth
      : currentX + cardWidth;

    // Temporarily disable CSS animation for manual scroll
    track.style.animation = 'none';
    track.style.transition = reduceMotion ? 'none' : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
    track.style.transform = `translateX(${targetX}px)`;

    // Re-enable CSS animation after transition
    setTimeout(() => {
      track.style.transition = 'none';
      track.style.animation = reduceMotion ? 'none' : `ticker-scroll ${animationDuration}s linear infinite`;
      // Sync transform to where animation would be
      track.style.transform = `translateX(${targetX}px)`;
    }, reduceMotion ? 0 : 400);
  }, [reduceMotion, animationDuration]);

  // Keyboard navigation for the ticker region
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (reduceMotion) return;

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        scrollByCard('prev');
        break;
      case 'ArrowRight':
        e.preventDefault();
        scrollByCard('next');
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        togglePause();
        break;
    }
  }, [reduceMotion, scrollByCard, togglePause]);

  if (!mounted) {
    return (
      <section className="info-ticker" aria-label="Informations importantes" role="region">
        <div className="info-ticker__fixed-block" aria-hidden="true">
          <span className="info-ticker__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          </span>
          <span className="info-ticker__label">INFORMATIONS</span>
        </div>
        <div className="info-ticker__dynamic" aria-live="polite" aria-atomic="false">
          <div className="info-ticker__track" ref={trackRef}>
            {announcements.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
            {announcements.map((item) => (
              <AnnouncementCard key={`${item.id}-clone`} item={item} isClone />
            ))}
          </div>
        </div>
        <div className="info-ticker__controls" aria-label="Contrôles de défilement">
          <button
            className="info-ticker__btn info-ticker__btn--pause"
            aria-label={isPaused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}
            aria-pressed={isPaused}
            onClick={isPaused ? handlePlay : handlePause}
            disabled={reduceMotion}
          >
            {isPaused ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            )}
          </button>
          <button
            className="info-ticker__btn info-ticker__btn--prev"
            aria-label="Information précédente"
            onClick={() => scrollByCard('prev')}
            disabled={reduceMotion}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="info-ticker__btn info-ticker__btn--next"
            aria-label="Information suivante"
            onClick={() => scrollByCard('next')}
            disabled={reduceMotion}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <a href="/actualites" className="info-ticker__all-link" aria-label="Voir toutes les actualités">
          Toutes les actualités
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </section>
    );
  }

  const effectiveDuration = reduceMotion ? '0s' : `${animationDuration}s`;

  return (
    <section
      className="info-ticker"
      aria-label="Informations importantes"
      role="region"
      tabIndex={0}
      onMouseEnter={handlePause}
      onMouseLeave={handlePlay}
      onFocusCapture={handlePause}
      onBlurCapture={handlePlay}
      onKeyDown={handleKeyDown}
    >
      {/* PART 1: Fixed Block - Icon + "INFORMATIONS" label */}
      <div className="info-ticker__fixed-block" aria-hidden="true">
        <span className="info-ticker__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
        </span>
        <span className="info-ticker__label">INFORMATIONS</span>
      </div>

      {/* PART 2: Dynamic Zone - Continuous scrolling announcements */}
      <div className="info-ticker__dynamic" aria-live="polite" aria-atomic="false">
        <div
          className="info-ticker__track"
          ref={trackRef}
          style={{ animationDuration: effectiveDuration } as React.CSSProperties}
        >
          {announcements.map((item) => (
            <AnnouncementCard key={item.id} item={item} />
          ))}
          {announcements.map((item) => (
            <AnnouncementCard key={`${item.id}-clone`} item={item} isClone />
          ))}
        </div>
        {/* Edge fades for visual continuity */}
        <div className="info-ticker__fade info-ticker__fade--left" aria-hidden="true" />
        <div className="info-ticker__fade info-ticker__fade--right" aria-hidden="true" />
        {/* Progress bar */}
        <div className="info-ticker__progress" aria-hidden="true">
          <div className="info-ticker__progress-bar" style={{ animationDuration: effectiveDuration } as React.CSSProperties} />
        </div>
      </div>

      {/* PART 3: Controls - Pause/Play, Prev, Next, All News link */}
      <div className="info-ticker__controls" aria-label="Contrôles de défilement">
        <button
          className="info-ticker__btn info-ticker__btn--pause"
          aria-label={isPaused ? 'Reprendre le défilement' : 'Mettre en pause le défilement'}
          aria-pressed={isPaused}
          onClick={isPaused ? handlePlay : handlePause}
          disabled={reduceMotion}
        >
          {isPaused ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          )}
        </button>
        <button
          className="info-ticker__btn info-ticker__btn--prev"
          aria-label="Information précédente"
          onClick={() => scrollByCard('prev')}
          disabled={reduceMotion}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          className="info-ticker__btn info-ticker__btn--next"
          aria-label="Information suivante"
          onClick={() => scrollByCard('next')}
          disabled={reduceMotion}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
      <a href="/actualites" className="info-ticker__all-link" aria-label="Voir toutes les actualités">
        Toutes les actualités
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </a>

      <style jsx>{`
        .info-ticker {
          position: relative;
          display: grid;
          grid-template-columns: auto 1fr auto auto;
          grid-template-areas: "fixed dynamic controls all-link";
          align-items: center;
          gap: var(--space-lg);
          background: oklch(55% 0.22 25); /* rouge foncé */
          color: var(--color-paper);
          padding: var(--space-sm) var(--gutter);
          border-top: 2px solid oklch(65% 0.25 25);
          font-family: var(--font-body);
          min-height: 52px;
        }

        /* PART 1: Fixed Block */
        .info-ticker__fixed-block {
          grid-area: fixed;
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          flex-shrink: 0;
          padding-right: var(--space-md);
          border-right: 2px solid oklch(65% 0.25 25 / 0.5);
        }
        .info-ticker__icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: var(--radius-full);
          background: oklch(65% 0.25 25 / 0.2);
          color: oklch(95% 0.1 25);
        }
        .info-ticker__label {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          font-weight: var(--font-weight-bold);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--color-paper);
          white-space: nowrap;
        }

        /* PART 2: Dynamic Zone */
        .info-ticker__dynamic {
          grid-area: dynamic;
          position: relative;
          overflow: hidden;
          min-width: 0;
        }
        .info-ticker__track {
          display: flex;
          gap: var(--space-md);
          will-change: transform;
          animation: ticker-scroll linear infinite;
        }
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .info-ticker__fade {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          pointer-events: none;
          z-index: 1;
        }
        .info-ticker__fade--left {
          left: 0;
          background: linear-gradient(90deg, oklch(55% 0.22 25), transparent);
        }
        .info-ticker__fade--right {
          right: 0;
          background: linear-gradient(270deg, oklch(55% 0.22 25), transparent);
        }
        .info-ticker__progress {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: oklch(45% 0.2 25);
          z-index: 2;
        }
        .info-ticker__progress-bar {
          height: 100%;
          width: 100%;
          background: linear-gradient(90deg, oklch(75% 0.25 25), oklch(90% 0.2 25));
          transform-origin: left;
          animation: progress-scroll linear infinite;
        }
        @keyframes progress-scroll {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(1); }
          100% { transform: scaleX(0); }
        }

        /* Announcement Card */
        .info-ticker-card {
          flex: 0 0 auto;
          min-width: 300px;
          max-width: 380px;
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-xs) var(--space-sm);
          background: oklch(50% 0.2 25 / 0.9);
          border-radius: var(--radius-md);
          border: 1px solid oklch(65% 0.25 25 / 0.5);
          box-shadow: var(--shadow-card);
          transition: transform var(--dur-short) var(--ease-out), box-shadow var(--dur-short) var(--ease-out);
        }
        .info-ticker-card:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-card-hover);
          background: oklch(50% 0.2 25);
        }
        .info-ticker-card:focus-within {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }
        .info-ticker__card-icon {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-full);
        }
        .info-ticker-card.variant-urgent .info-ticker__card-icon { background: oklch(65% 0.25 25 / 0.3); color: oklch(95% 0.1 25); }
        .info-ticker-card.variant-event .info-ticker__card-icon { background: oklch(65% 0.18 160 / 0.2); color: oklch(85% 0.15 160); }
        .info-ticker-card.variant-info .info-ticker__card-icon { background: oklch(65% 0.25 25 / 0.2); color: oklch(90% 0.15 25); }
        .info-ticker__card-content {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          min-width: 0;
        }
        .info-ticker__card-badge {
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          font-weight: var(--font-weight-bold);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--color-paper);
          padding: 2px 8px;
          border-radius: 2px;
          display: inline-block;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .info-ticker-card.variant-urgent .info-ticker__card-badge { background: oklch(65% 0.25 25); }
        .info-ticker-card.variant-event .info-ticker__card-badge { background: oklch(45% 0.15 160); }
        .info-ticker-card.variant-info .info-ticker__card-badge { background: oklch(65% 0.25 25); }
        .info-ticker__card-title {
          font-size: var(--text-sm);
          line-height: 1.3;
          color: var(--color-paper);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-weight: var(--font-weight-medium);
        }
        .info-ticker-card a {
          text-decoration: none !important;
          color: var(--color-paper) !important;
          border-bottom: none !important;
        }
        .info-ticker-card a:hover {
          color: oklch(95% 0.1 25) !important;
        }
        .info-ticker-card a:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
          border-radius: var(--radius-sm);
        }

        /* PART 3: Controls */
        .info-ticker__controls {
          grid-area: controls;
          display: inline-flex;
          align-items: center;
          gap: var(--space-xs);
          flex-shrink: 0;
        }
        .info-ticker__btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-full);
          border: 1px solid oklch(65% 0.25 25 / 0.5);
          background: oklch(50% 0.2 25 / 0.9);
          color: var(--color-paper);
          cursor: pointer;
          transition: all var(--dur-short) var(--ease-out);
        }
        .info-ticker__btn:hover:not(:disabled) {
          background: oklch(50% 0.2 25);
          border-color: oklch(75% 0.25 25);
          transform: scale(1.05);
        }
        .info-ticker__btn:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }
        .info-ticker__btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .info-ticker__btn--pause { background: oklch(65% 0.25 25 / 0.2); }
        .info-ticker__btn--pause[aria-pressed="true"] { background: oklch(65% 0.25 25 / 0.4); }

        .info-ticker__all-link {
          grid-area: all-link;
          display: inline-flex;
          align-items: center;
          gap: var(--space-xs);
          font-size: var(--text-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-paper);
          text-decoration: none;
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          background: oklch(65% 0.25 25 / 0.2);
          border: 1px solid oklch(65% 0.25 25 / 0.5);
          transition: all var(--dur-short) var(--ease-out);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .info-ticker__all-link:hover {
          background: oklch(65% 0.25 25 / 0.4);
          color: oklch(95% 0.1 25);
        }
        .info-ticker__all-link:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
        }

        /* Responsive: Tablet */
        @media (max-width: 1024px) {
          .info-ticker {
            grid-template-columns: auto 1fr auto auto;
            grid-template-areas: "fixed dynamic controls all-link";
            gap: var(--space-md);
            padding: var(--space-sm) var(--gutter);
          }
          .info-ticker__fixed-block {
            padding-right: var(--space-sm);
          }
          .info-ticker__label { font-size: 10px; }
          .info-ticker-card { min-width: 280px; max-width: 340px; }
          .info-ticker__fade { width: 80px; }
        }

        /* Responsive: Mobile */
        @media (max-width: 640px) {
          .info-ticker {
            grid-template-columns: 1fr;
            grid-template-areas:
              "fixed"
              "dynamic"
              "controls"
              "all-link";
            gap: var(--space-sm);
            padding: var(--space-sm) var(--gutter-sm);
            min-height: auto;
          }
          .info-ticker__fixed-block {
            border-right: none;
            border-bottom: 2px solid oklch(65% 0.25 25 / 0.5);
            padding-right: 0;
            padding-bottom: var(--space-xs);
            justify-content: flex-start;
          }
          .info-ticker__icon { width: 24px; height: 24px; }
          .info-ticker__label { font-size: 9px; }
          .info-ticker-card {
            min-width: 240px;
            max-width: 280px;
            padding: var(--space-xs) var(--space-sm);
            gap: var(--space-sm);
          }
          .info-ticker__card-icon { width: 32px; height: 32px; }
          .info-ticker__card-title { font-size: var(--text-xs); }
          .info-ticker__fade { width: 60px; }
          .info-ticker__controls {
            justify-content: center;
            width: 100%;
          }
          .info-ticker__btn { width: 32px; height: 32px; }
          .info-ticker__all-link {
            justify-content: center;
            width: 100%;
          }
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .info-ticker__track { animation: none; }
          .info-ticker__progress-bar { animation: none; }
          .info-ticker-card { transition: none; }
          .info-ticker-card:hover { transform: none; }
          .info-ticker__btn:hover:not(:disabled) { transform: none; }
        }
      `}</style>
    </section>
  );
}

function AnnouncementCard({ item, isClone = false }: { item: Announcement; isClone?: boolean }) {
  const badgeText = variantLabels[item.variant];
  const icon = item.icon ?? variantIcons[item.variant];

  return (
    <article
      className={`info-ticker-card variant-${item.variant}`}
      aria-labelledby={`ticker-title-${item.id}${isClone ? '-clone' : ''}`}
    >
      <span className="info-ticker__card-icon" aria-hidden="true">{icon}</span>
      <div className="info-ticker__card-content">
        <span className="info-ticker__card-badge" aria-hidden="true">{badgeText}</span>
        {item.href ? (
          <a
            href={item.href}
            className="info-ticker__card-title"
            id={`ticker-title-${item.id}${isClone ? '-clone' : ''}`}
          >
            {item.title}
          </a>
        ) : (
          <span className="info-ticker__card-title" id={`ticker-title-${item.id}${isClone ? '-clone' : ''}`}>
            {item.title}
          </span>
        )}
      </div>
    </article>
  );
}