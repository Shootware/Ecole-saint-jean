import Script from 'next/script';

export default function Home() {
  return (
    <>
      <header className="nav" role="banner">
        <div className="container nav-inner">
          <a href="/" className="wordmark" aria-label="Collège Saint-Jean — Accueil">
            <img
              className="wordmark-logo"
              src="/images/logo-ecole-saint-jean.png"
              alt=""
              aria-hidden="true"
              width="44"
              height="44"
            />
            <span>Collège Saint-Jean</span>
          </a>
          <nav className="nav-links" aria-label="Navigation principale">
            <a href="#histoire" className="nav-link">Histoire & Valeurs</a>
            <a href="#equipe" className="nav-link">Équipe</a>
            <a href="#vie-scolaire" className="nav-link">Vie scolaire</a>
            <a href="#infos" className="nav-link">Infos pratiques</a>
          </nav>
          <div className="nav-actions">
            <div className="lang-select" role="group" aria-label="Sélection de la langue">
              <button className="lang-btn active" data-lang="fr" aria-pressed="true">FR</button>
              <button className="lang-btn" data-lang="en" aria-pressed="false">EN</button>
              <button className="lang-btn" data-lang="es" aria-pressed="false">ES</button>
            </div>
            <a href="#contact" className="btn btn--secondary">Nous contacter</a>
            <a href="#inscription" className="btn btn--primary">S'inscrire</a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-text">
              <h1 id="hero-title" className="hero-head">
                <span className="misreg" data-text="Excellence">Excellence</span> éducative, valeurs humaines
              </h1>
              <p className="hero-lead lead typing" id="hero-typing" aria-live="polite">
                Un collège où chaque élève grandit, apprend et s'épanouit dans un cadre bienveillant et exigeant.
              </p>
              <div className="hero-actions">
                <a href="#inscription" className="btn btn--on-dark">Inscrire mon enfant</a>
                <a href="#contact" className="btn btn--outline-light">Visiter l'établissement</a>
              </div>
            </div>
          </div>
        </section>

        <section id="directeur" className="section director-welcome" aria-labelledby="director-title">
          <div className="container">
            <div className="director-grid grid-12">
              <div className="director-text" id="director-text" style={{ gridColumn: '1 / 7' }}>
                <h2 id="director-title" className="section-head">Mot du directeur</h2>
                <div className="director-content">
                  <p className="lead">« Bienvenue au Collège Saint-Jean. Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient. »</p>
                  <p>Notre établissement accompagne les jeunes depuis plus de 50 ans dans une démarche éducative globale : transmission des savoirs, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde.</p>
                  <p>Chaque membre de notre communauté — enseignants, personnels, familles — partage cette ambition : offrir à chaque élève les clés de sa réussite personnelle et collective.</p>
                  <cite className="director-signature">— Jean-Marc Dubois, Directeur</cite>
                </div>
              </div>
              <div className="director-photo frame grained" id="director-photo" style={{ gridColumn: '7 / 13', gridRow: '1 / 3' }} data-slot="director" data-alt="Portrait du directeur Jean-Marc Dubois">
                <img src="/images/directeur.jpg" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width="600" height="720" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-grid grid-12">
          <div className="footer-brand" style={{ gridColumn: '1 / 7' }}>
            <a href="/" className="footer-wordmark" aria-label="Collège Saint-Jean — Accueil">
              <img
                className="footer-wordmark-logo"
                src="/images/logo-ecole-saint-jean.png"
                alt=""
                aria-hidden="true"
                width="56"
                height="56"
              />
              <span>Collège Saint-Jean</span>
            </a>
            <p className="footer-tagline">Excellence éducative · Valeurs humaines · Ouverture au monde</p>
            <address className="footer-address">
              123 Rue de l'Éducation<br />
              75000 Paris — France<br />
              <a href="tel:+33123456789">+33 1 23 45 67 89</a><br />
              <a href="mailto:contact@college-saint-jean.fr">contact@college-saint-jean.fr</a>
            </address>
          </div>
          <nav className="footer-nav" style={{ gridColumn: '7 / 10' }} aria-label="Liens utiles">
            <h3 className="footer-head">Liens rapides</h3>
            <ul>
              <li><a href="#histoire">Histoire & Valeurs</a></li>
              <li><a href="#equipe">Équipe pédagogique</a></li>
              <li><a href="#vie-scolaire">Vie scolaire</a></li>
              <li><a href="#infos">Infos pratiques</a></li>
              <li><a href="#inscription">Inscription</a></li>
            </ul>
          </nav>
          <nav className="footer-legal" style={{ gridColumn: '10 / 13' }} aria-label="Informations légales">
            <h3 className="footer-head">Légal</h3>
            <ul>
              <li><a href="#mentions">Mentions légales</a></li>
              <li><a href="#privacy">Politique de confidentialité</a></li>
              <li><a href="#cookies">Gestion des cookies</a></li>
            </ul>
            <p className="footer-copy">© 2025 Collège Saint-Jean. Tous droits réservés.</p>
          </nav>
        </div>
        <div className="footer-credits" data-credits>
          <small>Photographies : campus (Équipe collège), directeur (archives établissement), vie scolaire (équipe pédagogique).</small>
        </div>
      </footer>

      <Script
        id="hallmark-slots"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.hallmarkSlots = (m) => { for (const [k, v] of Object.entries(m)) { const s = document.querySelector('[data-slot="' + k + '"]'); if (!s) continue; const im = new Image(); im.src = typeof v === 'string' ? v : v.src; im.alt = (typeof v === 'object' && v.alt) || s.dataset.alt || ''; s.querySelectorAll(':scope > img').forEach((o) => o.remove()); s.prepend(im); } };
document.querySelectorAll('[data-slot] img').forEach((i) => { if (i.complete && !i.naturalWidth) i.remove(); else i.addEventListener('error', () => i.remove(), { once: true }); });`
        }}
      />
      <Script
        id="hero-typing"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function() {
  const el = document.getElementById('hero-typing');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  el.classList.add('is-visible');
  let i = 0;
  const speed = 35;
  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, speed);
    }
  }
  setTimeout(type, 800);
})();`
        }}
      />
      <Script
        id="director-reveal"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;
  const textEl = document.getElementById('director-text');
  const photoEl = document.getElementById('director-photo');
  if (!textEl || !photoEl) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  observer.observe(textEl);
  observer.observe(photoEl);
})();`
        }}
      />
    </>
  );
}