'use client';

import { useEffect, useState } from 'react';

type TypingLeadProps = {
  id?: string;
  className?: string;
  text: string;
};

/**
 * Lead du hero avec effet "machine à écrire".
 * Le texte complet est rendu côté serveur (SEO / no-JS), puis retapé
 * via state après hydratation — aucune mutation DOM hors React.
 */
export default function TypingLead({ id, className, text }: TypingLeadProps) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    setShown('');
    const timer = window.setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) window.clearInterval(timer);
    }, 35);
    return () => window.clearInterval(timer);
  }, [text]);

  return (
    <p id={id} className={`${className ?? ''} is-visible`} aria-live="polite">
      {shown}
    </p>
  );
}
