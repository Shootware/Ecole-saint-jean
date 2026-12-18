import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Anciens élèves — Collège Saint-Jean',
  description: 'Réseau des anciens élèves du Collège Saint-Jean : annuaire, événements, mentorat, offres d\'emploi, témoignages, cotisation, actualités alumni.',
};

export default function AnciensPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="anc-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Anciens élèves</span></li>
              </ol>
            </nav>
            <h1 id="anc-hero-title" className="page-hero-title" data-reveal>Réseau <em>Anciens Élèves</em></h1>
            <p className="page-hero-lead lead" data-reveal>Plus de 5 000 anciens depuis 1972. Une communauté vivante : entraide, mentorat, réseau professionnel, fidélité au collège.</p>
          </div>
        </section>

        <section className="section anc-mission" aria-labelledby="anc-mission-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="anc-mission-title" className="section-head" data-flow>Notre mission</h2>
              <p className="section-lead lead">Maintenir le lien, favoriser l'entraide, valoriser les parcours.</p>
            </header>
            <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="mission-card" data-reveal>
                <h3>🤝 Entraide &amp; Mentorat</h3>
                <p>Anciens parrainent actuels : orientation, stages, premiers emplois, conseils métiers. Plateforme mise en relation sécurisée.</p>
              </div>
              <div className="mission-card" data-reveal>
                <h3>💼 Réseau professionnel</h3>
                <p>Annuaire par secteur, promotion, localisation. Offres d'emploi / stage partagées. Afterworks networking (Paris, Lyon, étranger).</p>
              </div>
              <div className="mission-card" data-reveal>
                <h3>🎓 Fidélité &amp; Transmission</h3>
                <p>Témoignages en classe, jurys oraux, parrainage promotions. Journée retrouvailles (tous les 2 ans). Soutien projets collège (don, legs).</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section anc-services" aria-labelledby="anc-serv-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="anc-serv-title" className="section-head" data-flow>Services aux anciens</h2>
              <p className="section-lead lead">Inscrivez-vous gratuitement pour accéder à tous les services.</p>
            </header>
            <div className="serv-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="serv-card" data-reveal>
                <h3>📇 Annuaire privé</h3>
                <p>Recherche par promo, métier, ville, entreprise. Messagerie interne. Contrôle visibilité données (RGPD).</p>
              </article>
              <article className="serv-card" data-reveal>
                <h3>🎯 Mentorat &amp; Parrainage</h3>
                <p>Devenir mentor (ancien → élève/jeune diplômé) ou trouver un mentor. Programme structuré 6 mois, suivi coordinateur alumni.</p>
              </article>
              <article className="serv-card" data-reveal>
                <h3>📰 Newsletter &amp; Actualités</h3>
                <p>Lettre mensuelle : portraits, offres, événements, vie du collège. Archives accessibles. Désinscription 1 clic.</p>
              </article>
              <article className="serv-card" data-reveal>
                <h3>🎉 Événements</h3>
                <ul role="list">
                  <li>Journée retrouvailles (juin, tous les 2 ans)</li>
                  <li>Afterworks sectoriels (finance, droit, santé, tech, art)</li>
                  <li>Conférences métiers au collège (participation jurys)</li>
                  <li>Voyages alumni (culturels, solidaires)</li>
                </ul>
              </article>
              <article className="serv-card" data-reveal>
                <h3>📚 Accès ressources collège</h3>
                <p>Bibliothèque, CDI, salles de réunion (sur réservation). Tarifs préférentiels formation continue partenaires.</p>
              </article>
              <article className="serv-card" data-reveal>
                <h3>💝 Soutenir le collège</h3>
                <ul role="list">
                  <li>Cotisation annuelle : 20 € (déductible 66%)</li>
                  <li>Don projets : sciences, arts, solidarité, bourses</li>
                  <li>Legs : legs, donation, assurance-vie</li>
                  <li>Transparence : comptes rendus AG, rapport annuel</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section anc-temoignages" aria-labelledby="anc-tem-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="anc-tem-title" className="section-head" data-flow>Ils témoignent</h2>
              <p className="section-lead lead">Parcours variés, même ancrage : les valeurs du collège comme boussole.</p>
            </header>
            <div className="tem-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <blockquote className="tem-card" data-reveal>
                <p>« Le collège m'a donné la rigueur et la confiance pour oser Sciences Po. Aujourd'hui diplomate, je reviens chaque année parler relations internationales aux 3e. »</p>
                <footer>— Marie D., promo 2008, Diplomate</footer>
              </blockquote>
              <blockquote className="tem-card" data-reveal>
                <p>« L'internat m'a appris l'autonomie et la vie en communauté. Ingénieur maintenant, je mentor 2 élèves par an pour les stages de 3e. »</p>
                <footer>— Thomas R., promo 2012, Ingénieur R&amp;D</footer>
              </blockquote>
              <blockquote className="tem-card" data-reveal>
                <p>« La section européenne m'a ouvert le monde. Erasmus en Allemagne, master à Londres. Je recrute des stagiaires via le réseau alumni. »</p>
                <footer>— Sarah K., promo 2015, Chef de projet marketing</footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-anc">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-anc" className="page-cta-title">Rejoindre le réseau ?</h2>
            <p className="page-cta-text">Inscription gratuite en 2 minutes. Validez votre identité (année sortie, nom de jeune fille) et accédez à tous les services.</p>
            <a href="/contact" className="btn btn--primary">S'inscrire (formulaire contact) <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-grid grid-12">
          <div className="footer-brand" style={{ gridColumn: '1 / 7' }}><a href="/" className="footer-wordmark" aria-label="Collège Saint-Jean — Accueil"><Image className="footer-wordmark-logo" src="/images/logo-ecole-saint-jean.webp" alt="" aria-hidden="true" width={56} height={56} /><span>Collège Saint-Jean</span></a><p className="footer-tagline">Excellence éducative · Valeurs humaines · Ouverture au monde</p><address className="footer-address">123 Rue de l'Éducation<br />75000 Paris — France<br /><a href="tel:+33123456789">+33 1 23 45 67 89</a><br /><a href="mailto:contact@college-saint-jean.fr">contact@college-saint-jean.fr</a></address></div>
          <nav className="footer-nav" style={{ gridColumn: '7 / 10' }} aria-label="Liens utiles"><h3 className="footer-head">Liens rapides</h3><ul><li><a href="/presentation">Présentation</a></li><li><a href="/direction">Direction</a></li><li><a href="/enseignement">Enseignement</a></li><li><a href="/infrastructures">Infrastructures</a></li><li><a href="/actualites">Actualités</a></li><li><a href="/galerie">Galerie</a></li><li><a href="/inscription">Inscription</a></li><li><a href="/contact">Contact</a></li></ul></nav>
          <nav className="footer-legal" style={{ gridColumn: '10 / 13' }} aria-label="Informations légales"><h3 className="footer-head">Légal</h3><ul><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/politique-confidentialite">Politique de confidentialité</a></li><li><a href="/gestion-cookies">Gestion des cookies</a></li><li><a href="/accessibilite">Accessibilité</a></li><li><a href="/plan-site">Plan du site</a></li></ul><p className="footer-copy">© <DynamicYear /> Collège Saint-Jean. Tous droits réservés.</p></nav>
        </div>
        <div className="footer-credits" data-credits><small>Photographies : campus (Équipe collège), directeur (archives établissement), vie scolaire (équipe pédagogique).</small></div>
      </footer>
    </>
  );
}