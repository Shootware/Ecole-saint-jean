import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Santé & Bien-être — Collège Saint-Jean',
  description: 'Santé au Collège Saint-Jean : infirmière scolaire, médecin scolaire, vaccinations, dépistages, urgences, PAI, éducation à la santé, prévention addictions, sexualité, harcèlement.',
};

export default function SantePage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="sante-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/vie-scolaire" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Vie scolaire</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Santé & Bien-être</span></li>
              </ol>
            </nav>
            <h1 id="sante-hero-title" className="page-hero-title" data-reveal>Santé &amp; <em>Bien-être</em></h1>
            <p className="page-hero-lead lead" data-reveal>Une équipe de santé présente au quotidien : infirmière, médecin, psychologue. Prévention, dépistage, urgence, éducation à la santé : le bien-être physique et mental de chaque élève.</p>
          </div>
        </section>

        <section className="section sante-equipe" aria-labelledby="sante-equipe-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="sante-equipe-title" className="section-head" data-flow>L'équipe de santé</h2>
              <p className="section-lead lead">Des professionnels de santé dédiés aux élèves, présents dans l'établissement.</p>
            </header>
            <div className="sante-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="sante-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>🩺 Infirmière scolaire</h3>
                <p className="sante-role">Mme Claire Dubois — Présente 4j/sem (lun, mar, jeu, ven)</p>
                <ul role="list">
                  <li>Soins quotidiens, urgences, médicaments</li>
                  <li>Suivi PAI, vaccinations, dépistages</li>
                  <li>Écoute, conseil, orientation</li>
                  <li>Liaison familles / médecins / hôpital</li>
                </ul>
              </article>
              <article className="sante-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>👨‍⚕️ Médecin scolaire</h3>
                <p className="sante-role">Dr Philippe Moreau — 1 demi-journée / semaine + visites obligatoires</p>
                <ul role="list">
                  <li>Visites médicales obligatoires (6e, 4e)</li>
                  <li>Certificats aptitude sport, stages</li>
                  <li>Suivi santé publique, signalements</li>
                  <li>Avis aménagements (PAI, PAP, sport)</li>
                </ul>
              </article>
              <article className="sante-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>🧠 Psychologue Éducation Nationale</h3>
                <p className="sante-role">Mme Anne Leroy — 1j/sem + permanences orientation</p>
                <ul role="list">
                  <li>Écoute, soutien psychologique élèves</li>
                  <li>Bilan orientation (3e), entretien familles</li>
                  <li>Prévention décrochage, mal-être</li>
                  <li>Liaison CMP, CAMSP, structures extérieures</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section sante-actions" aria-labelledby="sante-actions-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="sante-actions-title" className="section-head" data-flow>Actions de prévention &amp; Éducation à la santé</h2>
              <p className="section-lead lead">Programme annuel validé en CESC (Comité d'Éducation à la Santé et à la Citoyenneté).</p>
            </header>
            <div className="prev-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="prev-card" data-reveal>
                <h3>💉 Vaccinations &amp; Dépistages</h3>
                <ul role="list">
                  <li>Vaccination HPV (5e) — campagne ARS</li>
                  <li>Dépistage vue / audition (6e, 4e)</li>
                  <li>Bilan bucco-dentaire (partenariat UFSBD)</li>
                  <li>Carnet de santé numérique (DMP)</li>
                </ul>
              </div>
              <div className="prev-card" data-reveal>
                <h3>🚭 Prévention addictions</h3>
                <ul role="list">
                  <li>Tabac : Mois sans tabac (novembre), ateliers</li>
                  <li>Alcool : soirée parents-experts, simulation</li>
                  <li>Écrans / jeux vidéo : conférence, charte</li>
                  <li>Partenariat CSAPA, CJC</li>
                </ul>
              </div>
              <div className="prev-card" data-reveal>
                <h3>❤️ Vie affective &amp; sexuelle</h3>
                <ul role="list">
                  <li>Éducation sexualité (EVARS) — 3 séances/an/niveau</li>
                  <li>Respect, consentement, contraception, IST</li>
                  <li>Intervenants : infirmière, Planning Familial</li>
                  <li>Information familles préventive</li>
                </ul>
              </div>
              <div className="prev-card" data-reveal>
                <h3>🛡️ Harcèlement &amp; Cyberharcèlement (pHARe)</h3>
                <ul role="list">
                  <li>Equipe ressource formée (CPE, infirmière, psy, profs)</li>
                  <li>Protocole signalement / traitement / suivi</li>
                  <li>Journée nationale (novembre) : sensibilisation</li>
                  <li>Numéros verts : 3018 (cyber), 119 (enfance)</li>
                </ul>
              </div>
              <div className="prev-card" data-reveal>
                <h3>🍎 Nutrition &amp; Hygiène de vie</h3>
                <ul role="list">
                  <li>Semaine du goût (octobre) : ateliers cuisine</li>
                  <li>Sommeil : conférence rythmes adolescents</li>
                  <li>Activité physique : défi « 30 min/jour »</li>
                  <li>Hydratation : gourdes offertes 6e</li>
                </ul>
              </div>
              <div className="prev-card" data-reveal>
                <h3>🚑 Gestes qui sauvent (PSC1)</h3>
                <ul role="list">
                  <li>Formation PSC1 : tous les 3e (gratuit)</li>
                  <li>Initiation gestes premiers secours : 6e/5e</li>
                  <li>Défibrillateur (DAE) : hall accueil, gymnase</li>
                  <li>Exercice évacuation / confinement : 3/an</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section sante-urgence" aria-labelledby="sante-urgence-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="sante-urgence-title" className="section-head" data-flow>Urgences &amp; Protocoles</h2>
              <p className="section-lead lead">Réactivité, traçabilité, communication familles.</p>
            </header>
            <div className="urgence-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="urgence-card" data-reveal>
                <h3>🚨 Maladie / Accident sur site</h3>
                <p>Prise en charge infirmière → appel SAMU (15) si besoin → information famille immédiate → fiche incident → suivi retour.</p>
              </div>
              <div className="urgence-card" data-reveal>
                <h3>💊 Médicaments à l'école</h3>
                <p>Uniquement sur ordonnance + autorisation écrite parents. Remis à l'infirmière (armoire sécurisée). Pas d'auto-médication. PAI pour traitements chroniques.</p>
              </div>
              <div className="urgence-card" data-reveal>
                <h3>📞 Numéros utiles</h3>
                <ul role="list">
                  <li>Infirmerie : 01 23 45 67 90 (horaires ouverture)</li>
                  <li>SAMU : 15 / Pompiers : 18 / Urgence européenne : 112</li>
                  <li>Fil santé jeunes : 0 800 235 236 (anonyme, gratuit)</li>
                  <li>Net écoute (cyberharcèlement) : 3018</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-sante">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-sante" className="page-cta-title">Une question santé ?</h2>
            <p className="page-cta-text">Contactez l'infirmerie ou prenez rendez-vous avec la psychologue scolaire via l'ENT ou le secrétariat.</p>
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