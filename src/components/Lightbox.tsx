'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
  description: string;
  features: string[];
  link?: string;
  linkLabel?: string;
  accentColor?: 'primary' | 'success' | 'warning' | 'info';
}

const accentStyles: Record<'primary' | 'success' | 'warning' | 'info', string> = {
  primary: 'var(--color-accent)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  info: 'var(--color-info)',
};

export default function Lightbox({
  isOpen,
  onClose,
  title,
  subtitle,
  image,
  alt,
  description,
  features,
  link,
  linkLabel,
  accentColor = 'primary',
}: LightboxProps) {
  const lightboxRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const focusableCacheRef = useRef<HTMLElement[]>([]);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      // Cache focusable elements for stable focus trap
      const focusable = lightboxRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusableCacheRef.current = focusable ? Array.from(focusable) : [];
      // Focus first focusable element (close button) per ARIA dialog pattern
      focusableCacheRef.current[0]?.focus();
    } else {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    }
    return () => {
      document.body.style.overflow = '';
      // Restore focus on unmount while open (route change, etc.)
      if (isOpen) {
        previousFocusRef.current?.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = focusableCacheRef.current;
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const accent = accentColor ? accentStyles[accentColor] : undefined;

  const content = (
    <div
      className="lightbox-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-desc"
    >
      <div
        ref={lightboxRef}
        className="lightbox"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="lightbox-close"
          onClick={onClose}
          aria-label="Fermer la vue détaillée"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="lightbox-media">
          <Image
            src={image}
            alt={alt}
            width={1600}
            height={1200}
            priority
            sizes="90vw"
            className="lightbox-img"
          />
        </div>

        <div className="lightbox-content">
          <header className="lightbox-header">
            {subtitle && <span className="lightbox-subtitle badge badge--primary">{subtitle}</span>}
            <h2 id="lightbox-title" className="lightbox-title">{title}</h2>
          </header>

          <p id="lightbox-desc" className="lightbox-description">{description}</p>

          {features.length > 0 && (
            <ul className="lightbox-features" role="list">
              {features.map((feature, i) => (
                <li key={i} className="lightbox-feature">
                  <svg className="feature-check" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" width="18" height="18">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {link && linkLabel && (
            <a href={link} className="lightbox-link btn btn--primary">
              {linkLabel}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}