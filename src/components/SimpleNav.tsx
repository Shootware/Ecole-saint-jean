import GooeyNav, { type NavLinkItem } from '@/components/GooeyNav';

const pageNavLinks: NavLinkItem[] = [
  { href: '/', label: 'Accueil' },
  { href: '/#histoire', label: 'Histoire & Valeurs' },
  { href: '/mot-du-directeur#biographie', label: 'Biographie' },
  { href: '/mot-du-directeur#parcours', label: 'Parcours' },
  { href: '/projet-educatif', label: 'Projet éducatif' },
];

export default function SimpleNav() {
  return (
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
        <GooeyNav links={pageNavLinks} label="Navigation des pages" />
        <div className="nav-actions">
          <a href="/" className="btn btn--secondary">Retour à l'accueil</a>
        </div>
      </div>
    </header>
  );
}
