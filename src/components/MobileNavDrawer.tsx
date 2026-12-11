'use client';

import { useEffect, useRef } from 'react';
import { type NavLinkItem } from '@/components/GooeyNav';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  showLangSelect?: boolean;
  showCtaButtons?: boolean;
}

/**
 * Mobile navigation drawer (sheet) — slides in from right.
 * Accessible: focus trap, Escape to close, click overlay to close, ARIA attributes.
 */
export default function MobileNavDrawer({
  isOpen,
  onClose,
  links,
  showLangSelect = true,
  showCtaButtons = true,
}: MobileNavDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Focus trap + Escape key
  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current = document.activeElement as HTMLElement;

    const drawer = drawerRef.current;
    if (!drawer) return;

    // Set inert on main content to trap focus properly
    const mainContent = document.getElementById('main-content');
    const header = document.querySelector('header[role="banner"]');
    mainContent?.setAttribute('inert', '');
    header?.setAttribute('inert', '');

    // Focus first focusable element
    const focusable = drawer.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    focusable[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      mainContent?.removeAttribute('inert');
      header?.removeAttribute('inert');
      previousActiveElement.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="mobile-nav-overlay"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        ref={drawerRef}
        className="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
      >
        <div className="mobile-nav-header">
          <span className="mobile-nav-title">Menu</span>
          <button
            className="mobile-nav-close"
            onClick={onClose}
            aria-label="Fermer le menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav className="mobile-nav-links" aria-label="Navigation principale">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={onClose}
                  data-instant-scroll={link.href.startsWith('/') && link.href.includes('#') ? '' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {showLangSelect && (
          <div className="mobile-nav-lang" role="group" aria-label="Sélection de la langue">
            <button className="mobile-lang-btn active" data-lang="fr" aria-pressed="true">FR</button>
            <button className="mobile-lang-btn" data-lang="en" aria-pressed="false">EN</button>
            <button className="mobile-lang-btn" data-lang="es" aria-pressed="false">ES</button>
          </div>
        )}
        {showCtaButtons && (
          <div className="mobile-nav-cta">
            <a href="#contact" className="btn btn--secondary" onClick={onClose}>Nous contacter</a>
            <a href="#inscription" className="btn btn--primary" onClick={onClose}>S'inscrire</a>
          </div>
        )}
      </aside>
    </>
  );
}