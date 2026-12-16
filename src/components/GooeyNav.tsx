'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

export type NavLinkItem = { href: string; label: string };

/**
 * Navigation "gooey" : un blob liquide (filtre SVG goo) glisse sous le lien
 * survolé / focalisé / cliqué. Le texte des liens reste au-dessus du blob,
 * hors du filtre, pour rester parfaitement net.
 * Respecte prefers-reduced-motion : le blob n'anime pas si l'utilisateur le demande.
 */
export default function GooeyNav({ links, label = 'Navigation principale' }: { links: NavLinkItem[]; label?: string }) {
  const filterId = `gooey-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [active, setActive] = useState<number | null>(null);
  const [blob, setBlob] = useState({ left: 0, width: 0, opacity: 0 });
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const syncBlob = (i: number | null) => {
    const el = i !== null ? linkRefs.current[i] : null;
    if (!el) {
      setBlob((b) => ({ ...b, opacity: 0 }));
      return;
    }
    setBlob({ left: el.offsetLeft - 6, width: el.offsetWidth + 12, opacity: 1 });
  };

  useLayoutEffect(() => {
    syncBlob(active);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduceMotion]);

  useEffect(() => {
    const onResize = () => syncBlob(active);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduceMotion]);

  const blobStyle = reduceMotion
    ? { left: blob.left, width: blob.width, opacity: blob.opacity, filter: `url(#${filterId})`, transition: 'none' }
    : { left: blob.left, width: blob.width, opacity: blob.opacity, filter: `url(#${filterId})` };

  return (
    <>
      <svg className="gooey-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <nav className="nav-links gooey-nav" aria-label={label}>
        <span
          className="gooey-blob"
          aria-hidden="true"
          style={blobStyle}
        />
        {links.map((link, i) => {
          const isCrossPageAnchor = link.href.startsWith('/') && link.href.includes('#');
          return (
            <a
              key={link.href}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={link.href}
              className={active === i ? 'nav-link gooey-link is-active' : 'nav-link gooey-link'}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              data-instant-scroll={isCrossPageAnchor ? '' : undefined}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
