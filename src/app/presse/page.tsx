import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Presse & Médias — Collège Saint-Jean',
  description: 'Espace presse du Collège Saint-Jean : communiqués, dossier de presse, revues de presse, contacts médias, logo HD, photos libres de droits, accréditation événements.',
};

export default function PressePage() {
  const communiques = [
    { date: 'Jan 2025', titre: 'Portes Ouvertes 2025 : record d\'affluence', resume: 'Plus de 800 visiteurs sur deux journées. Nouvelles sections présentées. Inscriptions en hausse de 15%.', type: 'Événement' },
    { date: 'Nov 2024', titre: 'Forum des Métiers : 50 professionnels mobilisés', resume: 'Parents, anciens, partenaires entreprises. Speed-meeting orientation 4e/3e. Témoignages vidéos.', type: 'Orientation' },
    { date: 'Oct 2024', titre: 'Label E3D niveau 3 : excellence développement durable', resume: 'Reconnaissance académique. Potager, compost, mobilité douce, biodiversité, Erasmus+ climat. Éco-délégués acteurs.', type: 'Distinction' },
    { date: 'Sep 2024', titre: 'Rentrée 2024 : effectifs stables, nouvelles options', resume: '620 élèves. Ouverture option Théâtre, renforcement section européenne, nouveaux clubs robotique/éloquence.', type: 'Rentrée' },
    { date: 'Juin 2024', titre: 'Brevet 2024 : 100% réussite, 85% mentions', resume: 'Excellence maintenue. 42% Très Bien, 28% Bien, 15% Assez Bien. 98% poursuite en seconde générale/technologique.', type: 'Résultats' },
    { date: 'Mai 2024', titre: 'Erasmus+ : 40 mobilités élèves/staff cette année', resume: 'Allemagne, Espagne, Italie, Irlande. Stages pro, job shadowing, échanges classes. Accréditation 2021-2027 renouvelée.', type: 'International' },
    { date: 'Mar 2024', titre: 'Semaine Olympique : paralympisme à l\'honneur', resume: 'Athlètes handisport, défis inclusifs, valeurs. Partenariat Comité Paralympique. Reportage France 3.', type: 'Événement' },
    { date: 'Jan 2024', titre: 'Nouveau bâtiment sciences : inauguration', resume: '3 laboratoires ultramodernes, salle TI, fablab. Investissement 2,1M€ (Région + Apprentissage). Visite ministra.', type: 'Infrastructure' },
  ];

  const revuesPresse = [
    { source: 'Le Parisien / Aujourd\'hui en France', date: 'Juin 2024', titre: '« Un collège qui ose l\'excellence pour tous »', lien: '#' },
    { source: 'France 3 Île-de-France', date: 'Mar 2024', titre: 'Reportage : « Paralympisme au collège » (JT 19/20)', lien: '#' },
    { source: 'La Croix', date: 'Jan 2024', titre: '« L\'internat, tremplin vers l\'autonomie »', lien: '#' },
    { source: 'Phosphore (Bayard)', date: 'Nov 2023', titre: 'Dossier « Choisir son collège » — Témoignage élève 3e', lien: '#' },
    { source: 'Le Monde Campus', date: 'Oct 2023', titre: '« Section européenne : passeport pour l\'Europe »', lien: '#' },
    { source: 'Ouest-France', date: 'Sep 2023', titre: '« Devoirs faits : le dispositif qui marche »', lien: '#' },
    { source: 'Éducation & Formations (Revue MEN)', date: 'Juin 2023', titre: 'Article « Accompagnement personnalisé : le modèle Saint-Jean »', lien: '#' },
    { source: 'Le Journal des Écoles', date: 'Avr 2023', titre: '« Éco-délégués : des collégiens acteurs du climat »', lien: '#' },
  ];

  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="pr-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Presse & Médias</span></li>
              </ol>
            </nav>
            <h1 id="pr-hero-title" className="page-hero-title" data-reveal>Espace <em>Presse & Médias</em></h1>
            <p className="page-hero-lead lead" data-reveal>Communiqués, dossier de presse, revues, contacts, ressources graphiques. Accréditation événements sur demande.</p>
          </div>
        </section>

        <section className="section presse-communiques" aria-labelledby="pr-com-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pr-com-title" className="section-head" data-flow>Communiqués de presse</h2>
              <p className="section-lead lead">Diffusion nationale, régionale, spécialisée. Abonnement liste diffusion : <a href="mailto:presse@college-saint-jean.fr">presse@college-saint-jean.fr</a></p>
            </header>
            <div className="com-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)' }}>
              {communiques.map((com, idx) => (
                <article key={idx} className="com-card" data-reveal style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', alignItems: 'center' }}>
                    <time className="com-date" style={{ fontWeight: '600', color: 'var(--color-primary)', whiteSpace: 'nowrap' }}>{com.date}</time>
                    <span className="com-type" style={{ fontSize: 'var(--text-xs)', fontWeight: '600', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', color: 'white' }}>{com.type}</span>
                  </div>
                  <h3 className="com-titre" style={{ margin: 0, fontSize: 'var(--text-lg)', lineHeight: 1.3 }}>{com.titre}</h3>
                  <p className="com-resume" style={{ margin: 0, color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{com.resume}</p>
                  <a href="#" className="btn btn--outline" style={{ width: 'fit-content', marginTop: 'var(--space-xs)' }}>Lire le communiqué <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section presse-revues" aria-labelledby="pr-rev-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pr-rev-title" className="section-head" data-flow>Revue de presse (sélection)</h2>
              <p className="section-lead lead">Articles, reportages, mentions médias nationaux, régionaux, spécialisés éducation.</p>
            </header>
            <div className="rev-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-lg)' }}>
              {revuesPresse.map((rev, idx) => (
                <article key={idx} className="rev-card" data-reveal style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  <p className="rev-source" style={{ margin: 0, fontWeight: '600', color: 'var(--color-primary)', fontSize: 'var(--text-sm)' }}>{rev.source}</p>
                  <time className="rev-date" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>{rev.date}</time>
                  <h3 className="rev-titre" style={{ margin: 0, fontSize: 'var(--text-base)', lineHeight: 1.4 }}>{rev.titre}</h3>
                  <a href={rev.lien} className="btn btn--ghost" style={{ width: 'fit-content', marginTop: 'var(--space-xs)' }}>Lire l'article <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section presse-kit" aria-labelledby="pr-kit-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pr-kit-title" className="section-head" data-flow>Dossier de presse & Ressources</h2>
              <p className="section-lead lead">Téléchargeables après accréditation (email pro média requis).</p>
            </header>
            <div className="kit-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="kit-card" data-reveal>
                <h3>📄 Dossier de presse 2024-2025</h3>
                <p>Présentation établissement, chiffres clés, projets phares, équipe direction, actualités, contacts. PDF 12 pages, MAJ sept.</p>
                <a href="#" className="btn btn--outline">Télécharger (après accréditation)</a>
              </article>
              <article className="kit-card" data-reveal>
                <h3>🖼️ Banque photos HD (libres de droits)</h3>
                <p>Campus, salles, vie scolaire, internat, restauration, événements, portraits équipe, direction. Format JPG/PNG 300dpi. Crédit : « Collège Saint-Jean ».</p>
                <a href="#" className="btn btn--outline">Accéder (espace médias)</a>
              </article>
              <article className="kit-card" data-reveal>
                <h3>🎨 Logos & Charte graphique</h3>
                <p>Logo principal, déclinaisons, favicon, signatures email, gabarits documents. Formats : SVG, PNG, EPS. Respect charte obligatoire.</p>
                <a href="#" className="btn btn--outline">Télécharger kit logos</a>
              </article>
              <article className="kit-card" data-reveal>
                <h3>📊 Chiffres clés & Infographies</h3>
                <p>Effectifs, résultats brevet, taux mentions, orientation, budget, effectifs personnel, surface, équipements. Formats PNG/SVG pour publication.</p>
                <a href="#" className="btn btn--outline">Télécharger infographies</a>
              </article>
              <article className="kit-card" data-reveal>
                <h3>🎬 Vidéos & B-roll (brutes)</h3>
                <p>Rushes visite campus, internat, labs, témoignages élèves/profs, événements. Format ProRes/MP4 4K. Demande motivée + crédit obligatoire.</p>
                <a href="#" className="btn btn--outline">Demander accès B-roll</a>
              </article>
              <article className="kit-card" data-reveal>
                <h3>📋 Fiches thématiques prêtes à publier</h3>
                <p>Section européenne, Internat, Accompagnement, Développement durable, Résultats, Orientation, Vie associative. Word + images.</p>
                <a href="#" className="btn btn--outline">Télécharger fiches</a>
              </article>
            </div>
          </div>
        </section>

        <section className="section presse-contact" aria-labelledby="pr-ct-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="pr-ct-title" className="section-head" data-flow>Contact Presse</h2>
              <p className="section-lead lead">Réponse sous 24h ouvrées. Accréditation événements : demande 1 semaine avant.</p>
            </header>
            <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="contact-card" data-reveal>
                <h3>📞 Attaché de presse / Direction communication</h3>
                <p><strong>Email :</strong> <a href="mailto:presse@college-saint-jean.fr">presse@college-saint-jean.fr</a></p>
                <p><strong>Téléphone :</strong> <a href="tel:+33123456789">+33 1 23 45 67 89</a> (poste 3)</p>
                <p><strong>Horaires :</strong> Lun–Ven 9h–17h</p>
              </div>
              <div className="contact-card" data-reveal>
                <h3>🎯 Demandes types & Délais</h3>
                <ul role="list">
                  <li>Interview direction / équipe : 1 sem. à l'avance</li>
                  <li>Reportage plateau / tournage : 2 sem. (autorisation rectorat)</li>
                  <li>Accréditation événement (PO, spectacle, forum) : 1 sem.</li>
                  <li>Photos / logos / dossier presse : immédiat (après validation email pro)</li>
                  <li>Droit de réponse / correction : 48h</li>
                </ul>
              </div>
              <div className="contact-card" data-reveal>
                <h3>📍 Adresse pour courriers</h3>
                <address style={{ fontStyle: 'normal' }}>
                  Collège Saint-Jean<br />
                  À l'attention du Service Communication / Presse<br />
                  123 Rue de l'Éducation<br />
                  75000 Paris — France
                </address>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-pr">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-pr" className="page-cta-title">Journaliste, blogueur, influenceur éducation ?</h2>
            <p className="page-cta-text">Inscrivez-vous à la liste de diffusion presse pour recevoir nos communiqués en avant-première et accéder à l'espace médias.</p>
            <a href="mailto:presse@college-saint-jean.fr?subject=Inscription%20liste%20diffusion%20presse" className="btn btn--primary">S'inscrire à la liste presse <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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