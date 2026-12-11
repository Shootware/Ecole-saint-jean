'use client';

import { useEffect } from 'react';

/**
 * Gère le scroll vers l'ancre (#hash) après l'hydratation.
 * Next.js App Router ne scroll pas automatiquement vers les ancres cross-page
 * car le contenu n'est pas encore rendu au moment où le navigateur essaie.
 */
export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const id = hash.slice(1); // retire le #
    const target = document.getElementById(id);
    if (target) {
      // Petit délai pour laisser le layout se stabiliser après l'hydratation
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        // Focus pour l'accessibilité
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      });
    }
  }, []);

  // Écoute les changements de hash (navigation interne sans rechargement)
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (!hash) return;
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return null;
}