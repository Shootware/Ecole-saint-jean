'use client';

import { useEffect } from 'react';

/**
 * Seul effet JS de page : nettoyage des images cassées dans les [data-slot].
 *
 * IMPORTANT : aucun ajout de classe/attribut sur le DOM rendu côté serveur —
 * React détecte ces mutations pendant l'hydratation (hydration mismatch).
 * Le reveal au scroll est donc 100% CSS (animation-timeline: view(), voir globals.css).
 *
 * Le contenu arrive en streaming (Cache Components) : on rescanne via MutationObserver.
 * (L'effet "machine à écrire" du hero vit dans <TypingLead />.)
 *
 * + Interception des liens data-instant-scroll : désactive temporairement
 *   scroll-behavior: smooth pour une navigation instantanée cross-page.
 */
export default function PageFx() {
  useEffect(() => {
    // WeakSet au lieu d'un attribut data-* : ne mutile pas les attributs du DOM SSR
    const boundImages = new WeakSet<HTMLImageElement>();

    const scan = () => {
      // Images cassées dans les slots : on les retire du DOM
      document.querySelectorAll('[data-slot] img').forEach((node) => {
        const img = node as HTMLImageElement;
        if (img.complete && !img.naturalWidth) img.remove();
        else if (!boundImages.has(img)) {
          boundImages.add(img);
          img.addEventListener('error', () => img.remove(), { once: true });
        }
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
    };
  }, []);

  // Instant scroll pour liens cross-page marqués data-instant-scroll
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[data-instant-scroll]') as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute('href') ?? '';
      // Ne s'applique qu'aux ancres cross-page (ex: /#directeur, /mot-du-directeur#biographie)
      if (!href.startsWith('/') || !href.includes('#')) return;

      // Ne PAS faire e.preventDefault() — laisse le <a> naviguer normalement
      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      // Rétablit au prochain tick (la navigation a lieu)
      setTimeout(() => {
        document.documentElement.style.scrollBehavior = prevScrollBehavior;
      }, 0);
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
