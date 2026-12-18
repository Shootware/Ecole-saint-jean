'use client';

import { useState, useEffect, useRef, useId, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { motionTokens, springs } from '@/lib/motion-tokens';
import MobileNavDrawer from '@/components/MobileNavDrawer';

/**
 * Navigation item types — discriminated union for type safety
 */
export type NavItem =
  | { type: 'link'; href: string; label: string }
  | { type: 'dropdown'; label: string; items: NavLinkItem[]; description?: string };

export type NavLinkItem = { href: string; label: string };

/**
 * Central navigation config — single source of truth for all pages
 */
export const mainNavItems: NavItem[] = [
  { type: 'link', href: '/', label: 'Accueil' },
  {
    type: 'dropdown',
    label: "L'établissement",
    description: 'Découvrir qui nous sommes',
    items: [
      { href: '/presentation', label: 'Présentation' },
      { href: '/notre-histoire', label: 'Notre histoire' },
      { href: '/projet-educatif', label: 'Projet éducatif' },
      { href: '/mot-du-directeur', label: 'Mot du directeur' },
      { href: '/valeurs', label: 'Valeurs & Mission' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Enseignement',
    description: 'Nos cycles et options',
    items: [
      { href: '/enseignement', label: 'Cycles & Programme' },
      { href: '/section-europeenne', label: 'Section Européenne' },
      { href: '/options', label: 'Options & Spécialités' },
      { href: '/accompagnement', label: 'Accompagnement personnalisé' },
      { href: '/resultats', label: 'Résultats & Réussite' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Vie scolaire',
    description: 'Infrastructures et quotidien',
    items: [
      { href: '/infrastructures', label: 'Infrastructures' },
      { href: '/restauration', label: 'Restauration' },
      { href: '/vie-scolaire', label: 'Vie scolaire & CPE' },
      { href: '/sante', label: 'Santé & Bien-être' },
      { href: '/internat', label: 'Internat / Hébergement' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Communauté',
    description: 'Personnel, parents, anciens',
    items: [
      { href: '/personnel', label: 'Notre personnel' },
      { href: '/parents', label: 'Espace parents' },
      { href: '/anciens', label: 'Anciens élèves' },
      { href: '/partenaires', label: 'Partenaires' },
      { href: '/associations', label: 'Associations (APEL, MDL)' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Actualités',
    description: 'Vie de l\'établissement',
    items: [
      { href: '/actualites', label: 'Toutes les actualités' },
      { href: '/evenements', label: 'Événements & Agenda' },
      { href: '/galerie', label: 'Galerie photos' },
      { href: '/videos', label: 'Vidéos' },
      { href: '/presse', label: 'Presse & Médias' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Admission',
    description: 'Inscription et contact',
    items: [
      { href: '/inscription', label: 'Procédure d\'inscription' },
      { href: '/tarifs', label: 'Tarifs & Bourses' },
      { href: '/portes-ouvertes', label: 'Journées Portes Ouvertes' },
      { href: '/visite', label: 'Visite sur rendez-vous' },
      { href: '/faq-admission', label: 'Questions fréquentes' },
    ],
  },
  { type: 'link', href: '/contact', label: 'Contact' },
];

/**
 * Flatten dropdown items for mobile drawer
 */
function flattenNavItems(items: NavItem[]): NavLinkItem[] {
  const links: NavLinkItem[] = [];
  for (const item of items) {
    if (item.type === 'link') {
      links.push({ href: item.href, label: item.label });
    } else {
      for (const sub of item.items) {
        links.push(sub);
      }
    }
  }
  return links;
}

/**
 * Safe focus helper
 */
function safeFocus(el: Element | null | undefined) {
  if (el && typeof (el as HTMLElement).focus === 'function') {
    (el as HTMLElement).focus();
  }
}

/**
 * DropdownPanel — animated panel using motion/react
 * No hover gap: rendered in DOM, animated with opacity/transform
 */
interface DropdownPanelProps {
  isOpen: boolean;
  items: NavLinkItem[];
  description?: string;
  id: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  reduceMotion: boolean;
}

function DropdownPanel({
  isOpen,
  items,
  description,
  id,
  triggerRef,
  onClose,
  reduceMotion,
}: DropdownPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Focus first link when opening
  useEffect(() => {
    if (isOpen && panelRef.current) {
      const firstLink = panelRef.current.querySelector<HTMLAnchorElement>('.dropdown-link');
      firstLink?.focus();
    }
  }, [isOpen]);

  if (!mounted) return null;

  const safeMotion = {
    initial: { opacity: 0, y: reduceMotion ? 0 : motionTokens.distance.sm },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduceMotion ? 0 : -motionTokens.distance.sm },
    transition: reduceMotion
      ? { duration: motionTokens.duration.instant }
      : { ...springs.instant, duration: motionTokens.duration.fast },
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          ref={panelRef}
          id={id}
          role="menu"
          aria-label={description || 'Sous-menu'}
          className="dropdown-panel"
          initial={safeMotion.initial}
          animate={safeMotion.animate}
          exit={safeMotion.exit}
          transition={safeMotion.transition}
          style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
        >
          <div className="dropdown-content">
            <div className="dropdown-links" role="list">
              {items.map((sub, subIndex) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className="dropdown-link"
                  role="menuitem"
                  tabIndex={0}
                  onClick={onClose}
                  onKeyDown={(e) => handleDropdownKeyDown(e, subIndex, items.length, onClose, triggerRef)}
                >
                  {sub.label}
                </Link>
              ))}
            </div>
            {description && (
              <div className="dropdown-description">
                {description}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Keyboard navigation inside dropdown panel
 */
function handleDropdownKeyDown(
  e: React.KeyboardEvent,
  index: number,
  length: number,
  onClose: () => void,
  triggerRef: React.RefObject<HTMLButtonElement | null>
) {
  const panel = e.currentTarget.closest('.dropdown-panel') as HTMLElement;
  const links = panel?.querySelectorAll<HTMLAnchorElement>('.dropdown-link');

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      safeFocus(links?.[Math.min(index + 1, length - 1)]);
      break;
    case 'ArrowUp':
      e.preventDefault();
      safeFocus(links?.[Math.max(index - 1, 0)]);
      break;
    case 'Home':
      e.preventDefault();
      safeFocus(links?.[0]);
      break;
    case 'End':
      e.preventDefault();
      safeFocus(links?.[length - 1]);
      break;
    case 'Escape':
      e.preventDefault();
      onClose();
      safeFocus(triggerRef.current);
      break;
    case 'Tab':
      if (e.shiftKey && index === 0) {
        e.preventDefault();
        onClose();
        safeFocus(triggerRef.current);
      }
      break;
  }
}

/**
 * MainNav — production-grade navigation with megamenu + mobile drawer
 */
export default function MainNav() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());
  const filterId = `gooey-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  // Stable ref callbacks for each dropdown trigger — avoids hooks-in-loop violation
  const setTriggerRef = useCallback((index: number) => (el: HTMLButtonElement | null) => {
    triggerRefs.current[index] = el;
  }, []);

  // Mount guard for SSR
  useEffect(() => setMounted(true), []);

  // Reduced motion detection
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      closeTimers.current.forEach((timer) => clearTimeout(timer));
      closeTimers.current.clear();
    };
  }, []);

  /**
   * Open dropdown with hover intent (prevents accidental open)
   */
  const handleMouseEnter = useCallback((index: number) => {
    const timer = closeTimers.current.get(index);
    if (timer) {
      clearTimeout(timer);
      closeTimers.current.delete(index);
    }
    setOpenDropdown(index);
  }, []);

  /**
   * Close dropdown with generous delay — allows cursor to move to panel
   */
  const handleMouseLeave = useCallback((index: number) => {
    const timer = setTimeout(() => {
      setOpenDropdown((prev) => (prev === index ? null : prev));
      closeTimers.current.delete(index);
    }, 200); // 200ms grace period
    closeTimers.current.set(index, timer);
  }, []);

  /**
   * Keyboard navigation for top-level nav items
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, index: number) => {
      const dropdownItems = mainNavItems.filter((item) => item.type === 'dropdown');

      switch (e.key) {
        case 'Escape':
          setOpenDropdown(null);
          break;
        case 'ArrowRight':
          if (index < dropdownItems.length - 1) {
            e.preventDefault();
            const nextDropdownIndex = mainNavItems.findIndex(
              (item, i) => item.type === 'dropdown' && i > index
            );
            if (nextDropdownIndex !== -1) setOpenDropdown(nextDropdownIndex);
          }
          break;
        case 'ArrowLeft':
          if (index > 0) {
            e.preventDefault();
            const prevDropdownIndex = [...mainNavItems]
              .slice(0, index)
              .reverse()
              .findIndex((item) => item.type === 'dropdown');
            if (prevDropdownIndex !== -1) {
              setOpenDropdown(mainNavItems.length - 1 - prevDropdownIndex);
            }
          }
          break;
        case 'ArrowDown':
        case 'Enter':
        case ' ':
          if (mainNavItems[index].type === 'dropdown') {
            e.preventDefault();
            setOpenDropdown(index);
          }
          break;
      }
    },
    []
  );

  const flatLinks = flattenNavItems(mainNavItems);

  if (!mounted) {
    // SSR fallback — render static nav without dropdowns
    return (
      <>
        <svg className="gooey-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>

        <header className="nav" role="banner">
          <div className="container nav-inner" ref={navRef}>
            <Link href="/" className="wordmark wordmark--large" aria-label="Collège Saint-Jean — Accueil">
              <Image
                className="wordmark-logo wordmark-logo--xlarge"
                src="/images/logo-ecole-saint-jean.webp"
                alt=""
                aria-hidden="true"
                width={120}
                height={120}
                priority
              />
            </Link>

            <nav className="nav-links gooey-nav" aria-label="Navigation principale">
              <span className="gooey-blob" aria-hidden="true" style={{ display: 'none' }} />
              {mainNavItems.map((item, index) => {
                if (item.type === 'link') {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="nav-link"
                      onKeyDown={(e) => handleKeyDown(e, index)}
                    >
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <div key={item.label} className="nav-dropdown" onKeyDown={(e) => handleKeyDown(e, index)}>
                    <button
                      className="nav-link dropdown-trigger"
                      aria-haspopup="true"
                      aria-expanded="false"
                      aria-controls={`dropdown-${index}`}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                    >
                      {item.label}
                      <svg
                        className="dropdown-arrow"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </nav>

            <div className="nav-actions">
              <Link href="/contact" className="btn btn--primary nav-cta">
                Contact & Inscription
              </Link>
            </div>

            <button
              className="nav-hamburger"
              aria-expanded={false}
              aria-controls="mobile-nav-drawer"
              aria-label="Ouvrir le menu"
              onClick={() => setMobileNavOpen(true)}
            >
              <div className="hamburger-box">
                <span className="hamburger-line" aria-hidden="true" />
                <span className="hamburger-line" aria-hidden="true" />
                <span className="hamburger-line" aria-hidden="true" />
              </div>
            </button>
          </div>
        </header>

        <MobileNavDrawer
          isOpen={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
          links={flatLinks}
          showLangSelect
          showCtaButtons
        />
      </>
    );
  }

  return (
    <>
      <svg className="gooey-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <header className="nav" role="banner" ref={navRef}>
        <div className="container nav-inner">
          <Link href="/" className="wordmark wordmark--large" aria-label="Collège Saint-Jean — Accueil">
            <Image
              className="wordmark-logo wordmark-logo--xlarge"
              src="/images/logo-ecole-saint-jean.webp"
              alt=""
              aria-hidden="true"
              width={120}
              height={120}
              priority
            />
          </Link>

          <nav className="nav-links gooey-nav" aria-label="Navigation principale">
            <span className="gooey-blob" aria-hidden="true" style={{ display: 'none' }} />

            {mainNavItems.map((item, index) => {
              if (item.type === 'link') {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-link"
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === index;
              const dropdownId = `dropdown-${index}`;
              const triggerRef = triggerRefs.current[index] ?? null;

              return (
                <div
                  key={item.label}
                  className="nav-dropdown"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  onFocus={() => handleMouseEnter(index)}
                  onBlur={(e) => {
                    // Only close if focus leaves the entire dropdown (trigger + panel)
                    setTimeout(() => {
                      const nav = navRef.current;
                      const active = document.activeElement;
                      if (nav && active && !nav.contains(active)) {
                        setOpenDropdown(null);
                      }
                    }, 0);
                  }}
                >
                  <button
                    ref={setTriggerRef(index)}
                    className={`nav-link dropdown-trigger ${isOpen ? 'is-open' : ''}`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={dropdownId}
                    onClick={() => setOpenDropdown(isOpen ? null : index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    {item.label}
                    <svg
                      className="dropdown-arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  <DropdownPanel
                    isOpen={isOpen}
                    items={item.items}
                    description={item.description}
                    id={dropdownId}
                    triggerRef={{ current: triggerRef }}
                    onClose={() => setOpenDropdown(null)}
                    reduceMotion={reduceMotion}
                  />
                </div>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link href="/contact" className="btn btn--primary nav-cta">
              Contact & Inscription
            </Link>
          </div>

          <button
            className="nav-hamburger"
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileNavOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            <div className="hamburger-box">
              <span className="hamburger-line" aria-hidden="true" />
              <span className="hamburger-line" aria-hidden="true" />
              <span className="hamburger-line" aria-hidden="true" />
            </div>
          </button>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        links={flatLinks}
        showLangSelect
        showCtaButtons
      />
    </>
  );
}