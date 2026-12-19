'use client';

import '@/app/accueil.css';

/**
 * Welcome message — centered, distinctive typography
 * CSS scroll-driven animations (animation-timeline: view())
 * Called from: src/app/page.tsx after HeroSection
 */
export default function WelcomeMessage() {
  return (
    <section className="welcome-message" aria-labelledby="welcome-title">
      <div className="container">
        <div className="welcome-content">
          <h2 id="welcome-title" className="welcome-headline">
            <span className="welcome-greeting" style={{ '--i': 0 } as React.CSSProperties}>Cher visiteur,</span>
            <span className="welcome-core" style={{ '--i': 1 } as React.CSSProperties}>Soyez le bienvenu</span>
            <span className="welcome-place" style={{ '--i': 2 } as React.CSSProperties}>sur le site officiel du Collège</span>
          </h2>
          <p className="welcome-subtext" style={{ '--i': 3 } as React.CSSProperties}>
            Un lieu d&rsquo;excellence, de partage et d&rsquo;avenir — où chaque élève
            trouve sa voie.
          </p>
        </div>
      </div>
    </section>
  );
}