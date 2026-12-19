'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from 'motion/react';

export interface Announcement {
  id: string;
  title: string;
  href?: string;
}

const defaultAnnouncements: Announcement[] = [
  { id: 'info-1', title: 'Zone information — actualités et événements du collège', href: '/actualites' },
];

interface InfoTickerProps {
  announcements?: Announcement[];
  animationDuration?: number;
  maxWidth?: string;
}

export function InfoTicker({
  announcements = defaultAnnouncements,
  animationDuration = 20,
  maxWidth = '50%',
}: InfoTickerProps) {
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [animationPlayState, setAnimationPlayState] = useState<'running' | 'paused'>('running');
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!trackRef.current) return;
    trackRef.current.style.animationPlayState = animationPlayState;
  }, [animationPlayState]);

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

  const togglePause = useCallback(() => {
    if (!reduceMotion) {
      if (isPausedRef.current) handlePlay(); else handlePause();
    }
  }, [reduceMotion, handlePlay, handlePause]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (reduceMotion) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      togglePause();
    }
  }, [reduceMotion, togglePause]);

  if (!mounted) {
    return (
      <section className="info-ticker" aria-label="Informations" role="region">
        <div className="info-ticker__fixed-block" aria-hidden="true">
          <span className="info-ticker__icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          </span>
          <span className="info-ticker__label">INFORMATIONS</span>
        </div>
        <div className="info-ticker__dynamic" aria-live="polite" aria-atomic="false">
          <div className="info-ticker__track" ref={trackRef}>
            {announcements.map((item) => (
              <span key={item.id} className="info-ticker__message">
                {item.href ? <a href={item.href}>{item.title}</a> : item.title}
              </span>
            ))}
            {announcements.map((item) => (
              <span key={`${item.id}-clone`} className="info-ticker__message">
                {item.href ? <a href={item.href}>{item.title}</a> : item.title}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const effectiveDuration = reduceMotion ? '0s' : `${animationDuration}s`;

  return (
    <section
      className="info-ticker"
      aria-label="Informations"
      role="region"
      tabIndex={0}
      onMouseEnter={handlePause}
      onMouseLeave={handlePlay}
      onFocusCapture={handlePause}
      onBlurCapture={handlePlay}
      onKeyDown={handleKeyDown}
    >
      <div className="info-ticker__fixed-block" aria-hidden="true">
        <span className="info-ticker__icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
        </span>
        <span className="info-ticker__label">INFORMATIONS</span>
      </div>

      <div className="info-ticker__dynamic" aria-live="polite" aria-atomic="false">
        <div
          className="info-ticker__track"
          ref={trackRef}
          style={{ animationDuration: effectiveDuration } as React.CSSProperties}
        >
          {announcements.map((item) => (
            <span key={item.id} className="info-ticker__message">
              {item.href ? <a href={item.href}>{item.title}</a> : item.title}
            </span>
          ))}
          {announcements.map((item) => (
            <span key={`${item.id}-clone`} className="info-ticker__message">
              {item.href ? <a href={item.href}>{item.title}</a> : item.title}
            </span>
          ))}
        </div>
        <div className="info-ticker__fade info-ticker__fade--left" aria-hidden="true" />
        <div className="info-ticker__fade info-ticker__fade--right" aria-hidden="true" />
      </div>

      <style jsx>{`
        .info-ticker {
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--space-md);
          background: var(--color-paper);
          color: var(--color-ink);
          padding: var(--space-sm) var(--gutter);
          border-top: 2px solid var(--color-border);
          border-bottom: 2px solid var(--color-border);
          font-family: var(--font-body);
          min-height: 44px;
          width: 100%;
        }
        .info-ticker__fixed-block {
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          flex-shrink: 0;
          padding: 0 var(--space-md);
          background: oklch(55% 0.22 25); /* RED background */
          height: 100%;
          margin: calc(var(--space-sm) * -1) 0;
        }
        .info-ticker__icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: var(--radius-full);
          background: oklch(100% 0 0 / 0.2);
          color: var(--color-paper);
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
        .info-ticker__dynamic {
          flex: 1;
          position: relative;
          overflow: hidden;
          min-width: 0;
        }
        .info-ticker__track {
          display: flex;
          gap: var(--space-xl);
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
          width: 60px;
          pointer-events: none;
          z-index: 1;
        }
        .info-ticker__fade--left {
          left: 0;
          background: linear-gradient(90deg, var(--color-paper), transparent);
        }
        .info-ticker__fade--right {
          right: 0;
          background: linear-gradient(270deg, var(--color-paper), transparent);
        }
        .info-ticker__message {
          flex: 0 0 auto;
          white-space: nowrap;
          font-size: var(--text-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-ink);
        }
        .info-ticker__message a {
          color: var(--color-accent);
          text-decoration: none;
          transition: color var(--dur-short) var(--ease-out);
        }
        .info-ticker__message a:hover {
          color: oklch(55% 0.22 25);
          text-decoration: underline;
        }
        .info-ticker__message a:focus-visible {
          outline: 2px solid var(--color-focus);
          outline-offset: 2px;
          border-radius: var(--radius-sm);
        }
        @media (prefers-reduced-motion: reduce) {
          .info-ticker__track { animation: none; }
        }
        @media (max-width: 640px) {
          .info-ticker {
            border-radius: 0;
            border-left: none;
            border-right: none;
            padding: var(--space-xs) var(--gutter-sm);
          }
          .info-ticker__fixed-block {
            margin: calc(var(--space-xs) * -1) calc(var(--gutter-sm) * -1);
            padding: 0 var(--gutter-sm);
          }
          .info-ticker__label { font-size: 10px; }
          .info-ticker__icon { width: 20px; height: 20px; }
          .info-ticker__message { font-size: var(--text-xs); }
          .info-ticker__fade { width: 40px; }
        }
      `}</style>
    </section>
  );
}