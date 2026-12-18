import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Portes Ouvertes — Collège Saint-Jean',
  description: 'Journées Portes Ouvertes du Collège Saint-Jean : dates, programme, inscription, visite guidée, rencontre équipes, conférences direction, stands sections, questions fréquentes.',
};

export default function PortesOuvertesPage() {
  const datesPO = [
    { date: 'Samedi 18 Janvier 2025', horaire: '9h00 – 16h00', type: 'Principale', complet: false },
    { date: 'Mercredi 22 Janvier 2025', horaire: '14h00 – 18h00', type: 'Complémentaire', complet: false },
    { date: 'Samedi 14 Juin 2025', horaire: '9h00 – 13h00', type: 'Rentrée 2025 (dernière chance)', complet: false },
  ];

  const programme = [
    { heure: 'Toute la journée', titre: 'Visite libre du collège', desc: 'Parcours fléché : hall, salles de classe, CDI, laboratoires, gymnase, cour, restauration, internat. Élèves guides bénévoles (badges bleus).' },
    { heure: '9h30 / 10h30 / 11h30 / 14h30', titre: 'Conférence du Directeur (Amphi, 30 min)', desc: 'Projet d\'établissement, résultats, sections, accompagnement, vie scolaire, internat, inscription. Q&A 15 min.' },
    { heure: '10h00 / 11h00 / 14h00 / 15h00', titre: 'Ateliers découverte (30 min, sur inscription)', desc: 'Sciences (expériences), Langues (jeux), Arts (création), Robotique (coding), Sport (défis), Théâtre (impro). Places limitées.' },
    { heure: 'En continu', titre: 'Stands sections & options', desc: 'Section européenne, Latin/Grec, Arts, Sport, Sciences, Théâtre, Chorale, Internat, Vie scolaire, Santé, APEL, Anciens.' },
    { heure: 'En continu', titre: 'Espace Inscription & Administration', desc: 'Dossier complet, pièces à fournir, bourses, tarifs, simulation, RDV direction, remise flyers, goodies.' },
    { heure: '12h00 – 13h30', titre: 'Déjeuner découverte (cantine, gratuit)', desc: 'Menu type servi aux familles. Échange avec équipe restauration, commission menus parents. Régimes spéciaux présentés.' },
  ];

  const pieces = [
    'Formulaire d\'inscription complété + signé (disponible sur place ou <a href="/inscription">téléchargeable</a>)',
    'Photocopie livret de famille (pages parents + enfant)',
    'Photocopie carte d\'identité / passeport enfant',
    'Justificatif domicile < 3 mois (facture électricité, quittance loyer, taxe habitation)',
    '2 photos d\'identité récentes (nom au dos)',
    'Bulletins 3 derniers trimestres (ou bulletin semestriel 6e/5e/4e)',
    'Avis de passage / décision d\'orientation (si déjà reçu)',
    'Certificat médical aptitude sport + vaccins à jour (carnet ou attestation)',
    'Pour boursiers : notification bourse 2024-2025 ou attestation CAF',
    'Pour fratrie : certificat scolarité frère/sœur (si réduction demandée)',
  ];

  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="po-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/inscription" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Inscription</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Portes Ouvertes</span></li>
              </ol>
            </nav>
            <h1 id="po-hero-title" className="page-hero-title" data-reveal>Journées <em>Portes Ouvertes</em></h1>
            <p className="page-hero-lead lead" data-reveal>Venez découvrir le collège en vrai : visiter, rencontrer, questionner, ressentir. 3 dates en 2025. Entrée libre, inscription recommandée.</p>
          </div>
        </section>

        <section className="section po-dates" aria-labelledby="po-dates-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="po-dates-title" className="section-head" data-flow>Dates 2025</h2>
              <p className="section-lead lead">Choisissez votre créneau. Inscription en ligne recommandée (badge pré-imprimé, atelier garanti).</p>
            </header>
            <div className="dates-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              {datesPO.map((d, idx) => (
                <article key={idx} className="date-card" data-reveal style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'var(--space-xl)', position: 'relative' }}>
                  <span className="date-type" style={{ fontSize: 'var(--text-xs)', fontWeight: '600', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', color: 'white' }}>{d.type}</span>
                  <time className="date-main" style={{ display: 'block', margin: 'var(--space-md) 0', fontSize: 'var(--text-xl)', fontWeight: '700', color: 'var(--color-primary)' }}>{d.date}</time>
                  <p className="date-horaire" style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: '500' }}>{d.horaire}</p>
                  <a href="/contact" className="btn btn--primary" style={{ marginTop: 'var(--space-lg)', width: '100%' }}>S'inscrire à cette date <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section po-programme" aria-labelledby="po-prog-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="po-prog-title" className="section-head" data-flow>Programme type</h2>
              <p className="section-lead lead">Horaires indicatifs — programme détaillé remis à l'accueil (plan + horaires ateliers).</p>
            </header>
            <div className="prog-timeline" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {programme.map((p, idx) => (
                <article key={idx} className="prog-card" data-reveal style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 'var(--space-xl)', alignItems: 'start', padding: 'var(--space-xl)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                  <time className="prog-heure" style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: 'var(--text-base)', whiteSpace: 'nowrap' }}>{p.heure}</time>
                  <div>
                    <h3 className="prog-titre" style={{ margin: '0 0 var(--space-xs)', fontSize: 'var(--text-lg)' }}>{p.titre}</h3>
                    <p className="prog-desc" style={{ margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section po-preparer" aria-labelledby="po-prep-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="po-prep-title" className="section-head" data-flow>Préparer votre venue</h2>
              <p className="section-lead lead">Gagnez du temps : pré-inscrivez-vous, préparez le dossier, notez vos questions.</p>
            </header>
            <div className="prep-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="prep-card" data-reveal>
                <h3>📝 Pré-inscription en ligne (recommandée)</h3>
                <p>Badge pré-imprimé, choix ateliers garantis, dossier pré-rempli, confirmation SMS/email, rappel J-1. <a href="/contact">Formulaire ici</a>.</p>
              </article>
              <article className="prep-card" data-reveal>
                <h3>📋 Pièces à apporter (dossier complet = inscription immédiate)</h3>
                <ul role="list">
                  {pieces.map((piece, i) => <li key={i} style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-xs)' }} dangerouslySetInnerHTML={{ __html: piece }} />)}
                </ul>
              </article>
              <article className="prep-card" data-reveal>
                <h3>❓ Questions à poser (check-list)</h3>
                <ul role="list">
                  <li>Effectifs par classe / niveau ?</li>
                  <li>Devoirs : charge, accompagnement, Devoirs faits ?</li>
                  <li>Section euro : critères, places, DNL ?</li>
                  <li>Internat : vie quotidienne, week-ends, coûts ?</li>
                  <li>Restauration : menus, régimes, commission ?</li>
                  <li>Orientation post-3e : accompagnement, résultats ?</li>
                  <li>Clubs, AS, vie associative ?</li>
                  <li>Communication familles : Pronote, réunions ?</li>
                </ul>
              </article>
              <article className="prep-card" data-reveal>
                <h3>🚗 Accès & Stationnement</h3>
                <ul role="list">
                  <li>Métro : Ligne X, station « Collège » (sortie 2, 3 min à pied)</li>
                  <li>Bus : Lignes 24, 57, 89 — arrêt « Rue de l'Éducation »</li>
                  <li>Vélib' : Station n°1234 devant le collège</li>
                  <li>Parking public : « Parking Éducation » (200 places, 2€/h, gratuit 1ère heure)</li>
                  <li>Dépose-minute : 10 min gratuit devant grille principale</li>
                  <li>Accès PMR : rampe entrée principale, ascenseur bâtiment A</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section po-apres" aria-labelledby="po-apres-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="po-apres-title" className="section-head" data-flow>Après les Portes Ouvertes</h2>
              <p className="section-lead lead">Prochaines étapes vers l'inscription.</p>
            </header>
            <div className="apres-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="apres-card" data-reveal>
                <h3>1️⃣ Dépôt dossier complet</h3>
                <p>Sur place (espace inscription) ou par courrier / dépôt boîte aux lettres / scan email <a href="mailto:inscription@college-saint-jean.fr">inscription@college-saint-jean.fr</a>. Accusé réception sous 48h.</p>
              </article>
              <article className="apres-card" data-reveal>
                <h3>2️⃣ Étude dossier & Réponse</h3>
                <p>Commission admission (direction, CPE, vie scol) : 1 à 2 semaines. Réponse par courrier + email : admis / liste d'attente / refus motivé. RDV possible si questions.</p>
              </article>
              <article className="apres-card" data-reveal>
                <h3>3️⃣ Confirmation & Frais inscription</h3>
                <p>Admis : retour bulletin réponse + règlement frais inscription (450 €, déduit 1er trimestre) sous 15 jours. Boursiers : exonération sur justificatif.</p>
              </article>
              <article className="apres-card" data-reveal>
                <h3>4️⃣ Pré-rentrée (fin août)</h3>
                <p>Journée intégration 6e (jeux, visite, pairs), réunion parents (directeur, CPE, prof principal), remise emplois du temps, codes Pronote, badges, casiers.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-po">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-po" className="page-cta-title">Prêt à venir nous rencontrer ?</h2>
            <p className="page-cta-text">Inscrivez-vous en 2 minutes. Vous recevrez votre badge personnalisé et le programme détaillé par email.</p>
            <a href="/contact" className="btn btn--primary">Je m'inscris aux Portes Ouvertes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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