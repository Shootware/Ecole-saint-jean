'use client';

import { useEffect, useRef, useState } from 'react';

const folderItems = [
  { href: '/projet-educatif', label: 'Projet éducatif', desc: 'Vision, mission et valeurs fondamentales' },
  { href: '/#valeurs', label: 'Nos valeurs', desc: 'Respect, responsabilité, curiosité, solidarité' },
  { href: '/mot-du-directeur', label: 'Mot du directeur', desc: 'Le message complet de Jean-Marc Dubois' },
  { href: '/mot-du-directeur#biographie', label: 'Biographie', desc: 'La vie de notre directeur' },
  { href: '/mot-du-directeur#parcours', label: 'Parcours', desc: 'Son expérience au service de l’éducation' },
];

/**
 * Menu "dossier" déroulant : remplace le simple lien "En savoir plus…"
 * et regroupe les pages liées (projet éducatif, valeurs, directeur).
 * Accessible : navigation clavier (Flèches, Home, End, Échap), focus trap, ARIA menu.
 */
export default function FolderMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const closeMenu = () => {
    setOpen(false);
    setFocusedIndex(-1);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      setFocusedIndex(e.key === 'ArrowDown' ? 0 : folderItems.length - 1);
    } else if (e.key === 'Escape') {
      closeMenu();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(!open);
    }
  };

  const handleItemKeyDown = (e: React.KeyboardEvent, index: number) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex((i) => (i + 1) % folderItems.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex((i) => (i - 1 + folderItems.length) % folderItems.length);
        break;
      case 'Home':
        e.preventDefault();
        setFocusedIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setFocusedIndex(folderItems.length - 1);
        break;
      case 'Escape':
        closeMenu();
        break;
      case 'Tab':
        e.preventDefault();
        closeMenu();
        break;
    }
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) closeMenu();
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (focusedIndex >= 0 && itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex]?.focus();
    }
  }, [focusedIndex]);

  return (
    <div className="folder" ref={rootRef}>
      <button
        type="button"
        ref={triggerRef}
        className={open ? 'folder-trigger director-readmore is-open' : 'folder-trigger director-readmore'}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="folder-panel"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleTriggerKeyDown}
      >
        En savoir plus sur notre projet éducatif
        <svg
          className={open ? 'folder-caret is-open' : 'folder-caret'}
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id="folder-panel"
        className={open ? 'folder-panel is-open' : 'folder-panel'}
        role="menu"
        aria-label="En savoir plus sur le collège"
      >
        {folderItems.map((item, index) => (
          <a
            key={item.href}
            ref={(el) => { itemRefs.current[index] = el; }}
            href={item.href}
            className="folder-item"
            role="menuitem"
            tabIndex={open ? 0 : -1}
            onClick={() => closeMenu()}
            onKeyDown={(e) => handleItemKeyDown(e, index)}
          >
            <span className="folder-item-label">{item.label}</span>
            <span className="folder-item-desc">{item.desc}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
