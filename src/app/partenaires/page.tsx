import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Partenaires — Collège Saint-Jean',
  description: 'Partenaires institutionnels, associatifs et entreprises du Collège Saint-Jean : conventions, stages, Erasmus+, mécénat, réseau professionnel, relations internationales.',
};

export default function PartenairesPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="part-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Partenaires</span></li>
              </ol>
            </nav>
            <h1 id="part-hero-title" className="page-hero-title" data-reveal>Nos <em>Partenaires</em></h1>
            <p className="page-hero-lead lead" data-reveal>Un écosystème d'acteurs engagés pour l'excellence éducative, l'ouverture internationale et l'insertion professionnelle de nos élèves.</p>
          </div>
        </section>

        <section className="section partenaires-institutionnels" aria-labelledby="part-inst-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="part-inst-title" className="section-head" data-flow>Partenaires institutionnels</h2>
              <p className="section-lead lead">Acteurs publics et parapublics qui accompagnent le projet d'établissement.</p>
            </header>
            <div className="part-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="part-card" data-reveal>
                <h3>🏛️ Académie de Paris / Rectorat</h3>
                <p>Convention d'établissement, inspection, formation continue, habilitation sections européennes, bourses nationales.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏛️ Région Île-de-France</h3>
                <p>Subventions équipement (numérique, sciences, sport), lycées partenaires orientation, dispositif « Lycée 4.0 ».</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏛️ Mairie de Paris / Arrondissement</h3>
                <p>Restauration, transports scolaires, équipements sportifs municipaux, sécurité aux abords, participation conseil d'école.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏛️ AEFE / Réseau français à l'étranger</h3>
                <p>Échanges élèves/enseignants, homologation sections internationales, formation continue réseau, concours internationaux.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏛️ Erasmus+ France / Agence nationale</h3>
                <p>Accréditation 2021-2027, mobilités élèves (stages, études), mobilités staff (formation, job shadowing), projets KA2.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏛️ DSDEN / Inspection académique</h3>
                <p>Suivi pédagogique, évaluation établissement, contrats d'objectifs, accompagnement projets innovants (CNE, CARDIE).</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section partenaires-entreprises" aria-labelledby="part-ent-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="part-ent-title" className="section-head" data-flow>Entreprises &amp; Monde professionnel</h2>
              <p className="section-lead lead">Conventions de stage, parrainage promotions, jurys, recrutement alternants, mécénat de compétence.</p>
            </header>
            <div className="part-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="part-card" data-reveal>
                <h3>🏢 Grandes entreprises (CAC 40, SBF 120)</h3>
                <p>Airbus, TotalEnergies, Sanofi, BNP Paribas, L'Oréal, Thales, Orange, EDF, Véolia, Michelin — stages 3e, parrainage classes, forums métiers.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏢 PME / ETI locales &amp; régionales</h3>
                <p>Réseau 150+ PME franciliennes : stages découverte, apprentissage, visites d'usine, témoignages métiers, taxe d'apprentissage.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏢 Start-ups &amp; Innovation (French Tech)</h3>
                <p>Station F, incubateurs partenaires : sensibilisation entrepreneuriat, mini-stages, hackathons juniors, mentoring jeunes fondateurs.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🏥 Santé &amp; Social</h3>
                <p>AP-HP, hôpitaux de Paris, cliniques, EHPAD, associations handicap : stages 3e découverte, parrainage option « Santé-Social », jurys oraux.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>⚖️ Droit, Finance, Administration</h3>
                <p>Cabinets d'avocats, études notariales, banques, assurances, collectivités : stages, conférences « Droit au collège », simulation procès.</p>
              </article>
              <article className="part-card" data-reveal>
                <h3>🎨 Culture, Médias, Création</h3>
                <p>Théâtres, musées, maisons d'édition, agences com, studios jeu vidéo : résidences d'artiste, ateliers écriture, visites coulisses.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section partenaires-internationaux" aria-labelledby="part-int-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="part-int-title" className="section-head" data-flow>Partenaires internationaux (Erasmus+ &amp; Echanges)</h2>
              <p className="section-lead lead">Réseau de 25+ établissements partenaires en Europe et hors Europe.</p>
            </header>
            <div className="int-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-lg)' }}>
              <div className="int-card" data-reveal>
                <h4>🇩🇪 Allemagne</h4>
                <p>Gymnasium München (Bavière), Gesamtschule Köln, Berufsschule Hamburg — échanges 4e/3e, stages professionnels, jumelage classes.</p>
              </div>
              <div className="int-card" data-reveal>
                <h4>🇪🇸 Espagne</h4>
                <p>IES Barcelona, Colegio Madrid, Escuela Oficial Idiomas Valencia — section européenne espagnol, séjours linguistiques, Erasmus+.</p>
              </div>
              <div className="int-card" data-reveal>
                <h4>🇮🇹 Italie</h4>
                <p>Liceo Scientifico Roma, Istituto Tecnico Milano, Scuola Media Firenze — échanges culturels, histoire des arts, latin commun.</p>
              </div>
              <div className="int-card" data-reveal>
                <h4>🇬🇧 Royaume-Uni</h4>
                <p>Partner schools London, Manchester, Edinburgh — section européenne anglais, séjours immersion, penfriends, certificats Cambridge.</p>
              </div>
              <div className="int-card" data-reveal>
                <h4>🇺🇸 États-Unis / Canada</h4>
                <p>High schools Boston, Chicago, Toronto, Montréal — échanges 3e (4 semaines), programme « Ambassadeurs jeunes », bourses d'été.</p>
              </div>
              <div className="int-card" data-reveal>
                <h4>🇨🇳 Chine / 🇯🇵 Japon / 🇧🇷 Brésil</h4>
                <p>Écoles partenaires Pékin, Shanghai, Tokyo, São Paulo — initiation mandarin/japonais/portugais, échanges virtuels, projets communs.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section partenaires-associatifs" aria-labelledby="part-asso-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="part-asso-title" className="section-head" data-flow>Associations &amp; Fondations</h2>
              <p className="section-lead lead">Acteurs de la société civile engagés pour l'égalité des chances, la culture, la solidarité.</p>
            </header>
            <div className="asso-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="asso-card" data-reveal>
                <h3>📚 Éducation &amp; Égalité des chances</h3>
                <ul role="list">
                  <li>Fondation de France / Fondation pour l'École — bourses, projets innovants</li>
                  <li>Association « Coup de pouce » — parrainage lecture, clubs lecture 6e</li>
                  <li>Entraide Scolaire Amicale (ESA) — soutien scolaire bénévole</li>
                  <li>ZUPdeCO — mentorat élèves zones prioritaires</li>
                </ul>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🎭 Culture &amp; Patrimoine</h3>
                <ul role="list">
                  <li>Centre des Monuments Nationaux — visites gratuites, ateliers patrimoine</li>
                  <li>Réunion des Musées Nationaux — parcours « L'art au collège »</li>
                  <li>Bibliothèque nationale de France — ateliers numériques, expositions</li>
                  <li>Fondation du Patrimoine — chantiers jeunes, découverte métiers</li>
                </ul>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🌍 Solidarité &amp; Citoyenneté</h3>
                <ul role="list">
                  <li>Secours Catholique / Restos du Cœur — collectes, bénévolat élèves</li>
                  <li>UNICEF France — éducation aux droits de l'enfant, club UNICEF</li>
                  <li>Amnesty International — éducation droits humains, écriture lettres</li>
                  <li>Fédération des Œuvres Laïques — séjours vacances, colos solidaires</li>
                </ul>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🔬 Sciences &amp; Environnement</h3>
                <ul role="list">
                  <li>CNRS / INRIA / CEA — chercheurs en classe, fête de la science</li>
                  <li>Météo-France / IFREMER — données réelles, météo au collège</li>
                  <li>Association « Main à la pâte » — sciences expérimentales primaire/collège</li>
                  <li>Fondation GoodPlanet / WWF — éducation développement durable</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-part">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-part" className="page-cta-title">Devenir partenaire ?</h2>
            <p className="page-cta-text">Entreprise, association, établissement scolaire, collectivité : construisons ensemble des parcours d'excellence pour nos élèves.</p>
            <a href="/contact" className="btn btn--primary">Nous contacter <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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