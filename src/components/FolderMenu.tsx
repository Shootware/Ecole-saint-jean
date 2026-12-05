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
 * Se ferme au clic extérieur et à Échap.
 */
export default function FolderMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="folder" ref={rootRef}>
      <button
        type="button"
        className={open ? 'folder-trigger director-readmore is-open' : 'folder-trigger director-readmore'}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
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
      <div className={open ? 'folder-panel is-open' : 'folder-panel'} role="menu" aria-label="En savoir plus sur le collège">
        {folderItems.map((item) => (
          <a key={item.href} href={item.href} className="folder-item" role="menuitem" onClick={() => setOpen(false)}>
            <span className="folder-item-label">{item.label}</span>
            <span className="folder-item-desc">{item.desc}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
