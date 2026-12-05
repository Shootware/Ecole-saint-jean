import FolderMenu from '@/components/FolderMenu';
import GooeyNav, { type NavLinkItem } from '@/components/GooeyNav';
import PhotoCarousel from '@/components/PhotoCarousel';
import TypingLead from '@/components/TypingLead';

const homeNavLinks: NavLinkItem[] = [
  { href: '#histoire', label: 'Histoire & Valeurs' },
  { href: '/mot-du-directeur#biographie', label: 'Biographie' },
  { href: '/mot-du-directeur#parcours', label: 'Parcours' },
  { href: '#equipe', label: 'Équipe' },
  { href: '#vie-scolaire', label: 'Vie scolaire' },
  { href: '#infos', label: 'Infos pratiques' },
];

const historyPhotos = [
  { src: '/images/college.png', alt: 'Le bâtiment du Collège Saint-Jean' },
  { src: '/images/eleve%20classe.png', alt: 'Élèves en classe au Collège Saint-Jean' },
  { src: '/images/bibliotheqie.png', alt: 'La bibliothèque du collège' },
  { src: '/images/elevelabo.png', alt: 'Élèves en travaux pratiques au laboratoire' },
  { src: '/images/eleve%20colege.png', alt: 'Élèves dans la cour du collège' },
];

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
          <GooeyNav links={homeNavLinks} />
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
              <TypingLead
                id="hero-typing"
                className="hero-lead lead typing"
                text="Un collège où chaque élève grandit, apprend et s'épanouit dans un cadre bienveillant et exigeant."
              />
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
              <div className="director-text" id="director-text">
                <h2 id="director-title" className="section-head" data-flow>Mot du directeur</h2>
                <div className="director-content">
                  <p className="director-quote">Bienvenue au Collège Saint-Jean. Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient.</p>
                  <p>Notre établissement accompagne les jeunes depuis plus de 50 ans dans une démarche éducative globale : transmission des savoirs, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde.</p>
                  <p>Chaque membre de notre communauté — enseignants, personnels, familles — partage cette ambition : offrir à chaque élève les clés de sa réussite personnelle et collective.</p>
                  <div className="director-signature-wrap">
                    <img className="director-signature-img" src="/images/directeur.jpg" alt="" aria-hidden="true" width="56" height="56" loading="lazy" />
                    <div className="director-signature-text">
                      <cite className="director-signature-name">Jean-Marc Dubois</cite>
                      <span className="director-signature-role">Directeur du Collège Saint-Jean</span>
                    </div>
                  </div>
                  <a href="/mot-du-directeur" className="director-readmore">Lire le mot complet du directeur</a>
                </div>
              </div>
              <div className="director-photo" id="director-photo">
                <div className="frame grained" data-slot="director" data-alt="Portrait du directeur Jean-Marc Dubois">
                  <img src="/images/directeur.jpg" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width="600" height="720" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="histoire" className="section history" aria-labelledby="history-title">
          <div className="history-bg" aria-hidden="true" />
          <div className="container">
            <div className="history-grid grid-12">
              <div className="history-intro" data-reveal>
                <h2 id="history-title" className="section-head" data-flow>Histoire & Valeurs</h2>
                <p className="lead">Depuis 1972, le Collège Saint-Jean accompagne les élèves de la 6e à la 3e dans un cadre bienveillant et exigeant.</p>
                <p>Fondé au cœur de Paris, notre établissement est né d'une conviction simple : chaque jeune mérite un accompagnement personnalisé pour révéler tout son potentiel.</p>
                <p>Aujourd'hui, le collège accueille plus de 600 élèves et s'appuie sur une équipe de 45 enseignants attachés à transmettre des savoirs solides et des valeurs humaines durables.</p>
                <div className="history-photo">
                  <div className="frame grained">
                    <PhotoCarousel images={historyPhotos} label="Photos de la vie au collège" />
                  </div>
                </div>
                <FolderMenu />
              </div>
              <div className="history-body">
                <ol className="timeline">
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">1972</span>
                    <p className="timeline-text">Fondation du Collège Saint-Jean et accueil des premiers élèves de 6e.</p>
                  </li>
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">1988</span>
                    <p className="timeline-text">Construction du bâtiment actuel et ouverture du CDI et des premières salles spécialisées.</p>
                  </li>
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">2005</span>
                    <p className="timeline-text">Lancement des classes européennes et du programme d'immersion linguistique.</p>
                  </li>
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">2016</span>
                    <p className="timeline-text">Rénovation complète des laboratoires et ouverture de l'espace numérique.</p>
                  </li>
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">2024</span>
                    <p className="timeline-text">Plus de 50 ans d'excellence éducative : 600 élèves accompagnés chaque année.</p>
                  </li>
                  <li className="timeline-item" data-reveal>
                    <span className="timeline-year">2026</span>
                    <p className="timeline-text">Rentrée 2026 : de nouveaux projets pédagogiques et un campus toujours plus vivant.</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="values" id="valeurs">
              <h3 className="values-head section-head" data-reveal>Nos valeurs</h3>
              <ul className="values-list">
                <li className="value-item" data-reveal>
                  <span className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <span className="value-name">Respect</span>
                  <span className="value-text">Le respect de soi, des autres et du cadre commun fonde la vie au collège, chaque jour.</span>
                </li>
                <li className="value-item" data-reveal>
                  <span className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <span className="value-name">Responsabilité</span>
                  <span className="value-text">Apprendre à assumer ses actes et ses choix, dans les études comme dans la vie collective.</span>
                </li>
                <li className="value-item" data-reveal>
                  <span className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                    </svg>
                  </span>
                  <span className="value-name">Curiosité</span>
                  <span className="value-text">L'envie d'apprendre, de questionner et de découvrir anime nos élèves et nos équipes.</span>
                </li>
                <li className="value-item" data-reveal>
                  <span className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <span className="value-name">Solidarité</span>
                  <span className="value-text">S'entraider et se soutenir : la réussite de chacun passe par celle de tous.</span>
                </li>
              </ul>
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

    </>
  );
}