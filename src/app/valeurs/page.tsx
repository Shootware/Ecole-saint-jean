import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Valeurs & Mission — Collège Saint-Jean',
  description: 'Les valeurs fondamentales du Collège Saint-Jean : Excellence, Respect, Responsabilité, Ouverture, Solidarité, Foi. Notre mission éducative et notre devise : Travail, Discipline, Prière.',
};

export default function ValeursPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="valeurs-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Valeurs & Mission</span></li>
              </ol>
            </nav>
            <h1 id="valeurs-hero-title" className="page-hero-title" data-reveal>Nos <em>Valeurs</em> & Mission</h1>
            <p className="page-hero-lead lead" data-reveal>Six piliers qui guident chaque jour l'action éducative. Une devise qui unit toute la communauté : Travail, Discipline, Prière.</p>
          </div>
        </section>

        <section className="section valeurs-detail" aria-labelledby="valeurs-detail-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="valeurs-detail-title" className="section-head" data-flow>Six valeurs pour grandir</h2>
              <p className="section-lead lead">Ces valeurs ne sont pas de simples mots : elles se vivent au quotidien dans les classes, les couloirs, la cour et les projets.</p>
            </header>

            <ul className="values-list values-list--detailed" role="list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)' }}>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">🎯</div>
                <h3 className="value-name">Excellence</h3>
                <p className="value-text">Viser le meilleur pour chaque élève, dans le respect de son rythme et de ses talents. L'excellence n'est pas l'élitisme : c'est l'exigence bienveillante qui permet à chacun de dépasser ses propres limites.</p>
                <ul className="value-exemples" aria-label="Exemples concrets d'excellence">
                  <li>Suivi individualisé des progrès</li>
                  <li>Défi du mois : dépassement de soi</li>
                  <li>Valorisation de l'effort avant le résultat</li>
                </ul>
              </li>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">🤝</div>
                <h3 className="value-name">Respect</h3>
                <p className="value-text">Cultiver l'écoute, la bienveillance et la considération de l'autre dans toutes les interactions. Le respect de soi, des autres, des lieux et du matériel est la base de la vie commune.</p>
                <ul className="value-exemples" aria-label="Exemples concrets de respect">
                  <li>Règlement de vie co-construit avec les élèves</li>
                  <li>Médiation par les pairs</li>
                  <li>Semaine du respect et de la tolérance</li>
                </ul>
              </li>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">📚</div>
                <h3 className="value-name">Responsabilité</h3>
                <p className="value-text">Apprendre à s'engager, à tenir ses engagements et à assumer ses choix. Chaque élève est acteur de sa scolarité et de la vie du collège.</p>
                <ul className="value-exemples" aria-label="Exemples concrets de responsabilité">
                  <li>Délégués de classe élus</li>
                  <li>Conseil de vie collégienne (CVC)</li>
                  <li>Projets menés par les élèves</li>
                </ul>
              </li>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">🌍</div>
                <h3 className="value-name">Ouverture</h3>
                <p className="value-text">S'ouvrir au monde, aux cultures, aux langues et aux défis de demain. La curiosité et l'adaptabilité sont des compétences clés pour l'avenir.</p>
                <ul className="value-exemples" aria-label="Exemples concrets d'ouverture">
                  <li>Section européenne & Erasmus+</li>
                  <li>Voyages linguistiques et culturels</li>
                  <li>Conférences métiers et orientation</li>
                </ul>
              </li>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '400ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">💫</div>
                <h3 className="value-name">Solidarité</h3>
                <p className="value-text">Agir ensemble, s'entraider, partager pour que nul ne reste en marge. La fraternité se construit par des gestes concrets au quotidien.</p>
                <ul className="value-exemples" aria-label="Exemples concrets de solidarité">
                  <li>Parrainage 6e/3e (grands frères/grandes sœurs)</li>
                  <li>Actions caritatives (Restos du Cœur, Secours Catholique)</li>
                  <li>Tutorat entre élèves</li>
                </ul>
              </li>
              <li className="value-item value-item--detailed" data-reveal style={{ '--delay': '500ms' } as React.CSSProperties}>
                <div className="value-icon-large" aria-hidden="true">✝️</div>
                <h3 className="value-name">Foi</h3>
                <p className="value-text">Vivre l'Évangile au quotidien, dans le respect de la conscience de chacun. La dimension spirituelle nourrit le projet éducatif sans s'imposer.</p>
                <ul className="value-exemples" aria-label="Exemples concrets de foi">
                  <li>Célébrations aux temps forts (Noël, Pâques, rentrée)</li>
                  <li>Aumônerie ouverte à tous</li>
                  <li>Éducation à la vie chrétienne (facultative)</li>
                </ul>
              </li>
            </ul>
          </div>
        </section>

        <section className="section mission-section" aria-labelledby="mission-title">
          <div className="container">
            <div className="mission-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3xl)', alignItems: 'center' }}>
              <div data-reveal data-direction="left">
                <h2 id="mission-title" className="section-head" data-flow>Notre mission éducative</h2>
                <p className="lead">Former des hommes et des femmes libres, responsables et solidaires, capables de s'engager dans le monde de demain.</p>
                <p>Cette mission se décline en trois axes indissociables :</p>
                <ul className="mission-axes" role="list" style={{ marginTop: 'var(--space-xl)', paddingLeft: 'var(--space-xl)' }}>
                  <li role="listitem"><strong>Instruire :</strong> transmettre des savoirs solides, développer l'esprit critique, maîtriser les langages (français, langues vivantes, langage numérique, artistique, corporel).</li>
                  <li role="listitem"><strong>Éduquer :</strong> accompagner la construction de la personnalité, favoriser l'autonomie, apprendre à vivre ensemble, développer le sens de l'effort et de la persévérance.</li>
                  <li role="listitem"><strong>Éveiller :</strong> ouvrir à la dimension spirituelle, susciter l'émerveillement, cultiver la sensibilité artistique, former au discernement et à l'engagement.</li>
                </ul>
              </div>
              <div className="mission-visual" data-reveal data-direction="right" aria-hidden="true">
                <div className="mission-devise">
                  <span className="devise-word">TRAVAIL</span>
                  <span className="devise-separator">·</span>
                  <span className="devise-word">DISCIPLINE</span>
                  <span className="devise-separator">·</span>
                  <span className="devise-word">PRIÈRE</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-valeurs">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-valeurs" className="page-cta-title">Voir ces valeurs en action</h2>
            <p className="page-cta-text">Découvrez comment elles s'incarnent dans notre projet éducatif, au quotidien dans les classes et dans la vie de l'établissement.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/projet-educatif" className="btn btn--primary">Projet éducatif <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/vie-scolaire" className="btn btn--outline">Vie scolaire <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/actualites" className="btn btn--outline">Actualités <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
            </div>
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