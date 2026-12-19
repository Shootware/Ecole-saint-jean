'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { type NavItem, type NavLinkItem } from '@/components/MainNav';
import { springs } from '@/lib/motion-tokens';
import { useReducedMotion } from 'motion/react';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  /** Nested navigation items (preferred) */
  items?: NavItem[];
  /** Flat links for backward compatibility */
  links?: NavLinkItem[];
  showCtaButtons?: boolean;
}

/**
 * Mobile navigation drawer — slide-in panel with nested dropdowns
 * Accessible: focus trap, Escape to close, click overlay to close, ARIA attributes
 */
export default function MobileNavDrawer({
  isOpen,
  onClose,
  items = [],
  links = [],
  showCtaButtons = true,
}: MobileNavDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  // Use items if provided, otherwise convert flat links to single-section structure
  const navItems: NavItem[] = items.length > 0 ? items : [{ type: 'dropdown', label: 'Menu', items: links }];

  // Focus trap + Escape key + body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    previousActiveElement.current = document.activeElement as HTMLElement;

    const drawer = drawerRef.current;
    if (!drawer) return;

    const mainContent = document.getElementById('main-content');
    mainContent?.setAttribute('inert', '');

    // Focus first focusable element
    const focusable = drawer.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    focusable[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openSubmenu) {
          setOpenSubmenu(null);
          return;
        }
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
      previousActiveElement.current?.focus();
    };
  }, [isOpen, onClose, openSubmenu]);

  if (!isOpen) return null;

  const transition = reduceMotion
    ? { duration: 0.01 }
    : { ...springs.gentle, duration: 0.4 };

  return (
    <>
      <motion.div
        className="mobile-nav-overlay"
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
      />
      <motion.aside
        ref={drawerRef}
        className="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navigation"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={transition}
      >
        {/* HEADER — Brand + Close */}
        <div className="mobile-nav-header">
          <Link href="/" className="mobile-nav-brand" onClick={onClose} aria-label="Accueil">
            <svg
              className="mobile-nav-logo"
              viewBox="0 0 120 120"
              width="40"
              height="40"
              aria-hidden="true"
            >
              <rect x="10" y="10" width="100" height="100" rx="20" fill="currentColor" />
              <path
                d="M60 25 L60 55 M35 55 L60 80 L85 55"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="mobile-nav-brand-text">Collège Saint-Jean</span>
          </Link>
          <button
            className="mobile-nav-close"
            onClick={onClose}
            aria-label="Fermer le menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* NAV — Nested dropdowns */}
        <nav className="mobile-nav-links" aria-label="Navigation principale">
          <ul role="list">
            {navItems.map((item: NavItem, index: number) => (
              <MobileNavItem
                key={item.type === 'link' ? item.href : item.label}
                item={item}
                index={index}
                openSubmenu={openSubmenu}
                onToggleSubmenu={setOpenSubmenu}
                onClose={onClose}
                reduceMotion={reduceMotion}
              />
            ))}
          </ul>
        </nav>

        {/* DIVIDER */}
        <div className="mobile-nav-divider" aria-hidden="true" />

        {/* CTA BUTTONS */}
        {showCtaButtons && (
          <div className="mobile-nav-cta">
            <Link href="/contact" className="btn btn--secondary btn--block" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Nous contacter</span>
            </Link>
            <Link href="/inscription" className="btn btn--primary btn--block" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>S'inscrire</span>
            </Link>
          </div>
        )}

        {/* FOOTER NOTE */}
        <div className="mobile-nav-footer">
          <p>© {new Date().getFullYear()} Collège Saint-Jean</p>
        </div>
      </motion.aside>
    </>
  );
}

/**
 * Individual nav item — supports nested dropdown
 */
function MobileNavItem({
  item,
  index,
  openSubmenu,
  onToggleSubmenu,
  onClose,
  reduceMotion,
}: {
  item: NavItem;
  index: number;
  openSubmenu: string | null;
  onToggleSubmenu: (label: string | null) => void;
  onClose: () => void;
  reduceMotion: boolean;
}) {
  const submenuId = `mobile-submenu-${index}`;
  const isDropdown = item.type === 'dropdown';
  const isOpen = isDropdown && openSubmenu === item.label;

  if (item.type === 'link') {
    return (
      <li>
        <Link
          href={item.href}
          className="mobile-nav-link"
          onClick={onClose}
          style={{ '--delay': `${index * 30}ms` } as React.CSSProperties}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  const transition = reduceMotion
    ? { duration: 0.01 }
    : { ...springs.snappy, duration: 0.3 };

  return (
    <li>
      <button
        className={`mobile-nav-dropdown-trigger ${isOpen ? 'is-open' : ''}`}
        aria-expanded={isOpen}
        aria-controls={submenuId}
        onClick={() => onToggleSubmenu(isOpen ? null : item.label)}
        style={{ '--delay': `${index * 30}ms` } as React.CSSProperties}
      >
        <span>{item.label}</span>
        <motion.svg
          className="mobile-nav-chevron"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={transition}
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={submenuId}
            className="mobile-nav-submenu"
            role="list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={transition}
          >
            {item.items.map((sub: NavLinkItem, subIndex: number) => (
              <li key={sub.href}>
                <Link
                  href={sub.href}
                  className="mobile-nav-sublink"
                  onClick={onClose}
                  style={{ '--delay': `${(index + subIndex + 1) * 30}ms` } as React.CSSProperties}
                >
                  {sub.label}
                </Link>
              </li>
            ))}
            {item.description && (
              <li className="mobile-nav-submenu-desc">
                {item.description}
              </li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}