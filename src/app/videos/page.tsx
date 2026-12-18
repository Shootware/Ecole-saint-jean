import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Vidéos — Collège Saint-Jean',
  description: 'Vidéos du Collège Saint-Jean : visite virtuelle, témoignages élèves, conférences, spectacles, présentation sections, vie au collège, interviews direction, anciens élèves.',
};

export default function VideosPage() {
  const videos = [
    { titre: 'Visite virtuelle 360° du collège', duree: '4:32', categorie: 'Présentation', vignette: '/images/video-visite.webp', description: 'Parcours complet : hall, salles de classe, CDI, laboratoires, gymnase, cour, restauration, internat. Navigation interactive.' },
    { titre: 'Mot du Directeur — Rentrée 2024', duree: '3:15', categorie: 'Direction', vignette: '/images/video-directeur.webp', description: 'Projets de l\'année, valeurs, nouvelles sections, équipe pédagogique, message aux familles.' },
    { titre: 'Section Européenne : témoignages élèves', duree: '5:20', categorie: 'Enseignement', vignette: '/images/video-euro.webp', description: 'Élèves 4e/3e section euro : cours DNL, échanges Erasmus, certifications Cambridge/DELE, ambiance classe.' },
    { titre: 'La vie en internat — Reportage', duree: '6:45', categorie: 'Internat', vignette: '/images/video-internat.webp', description: 'Chambres, étude surveillée, vie collective, activités soirées, week-ends, témoignages internes, avis parents.' },
    { titre: 'Spectacle de Noël 2023 — Intégral', duree: '42:10', categorie: 'Culturel', vignette: '/images/video-noel.webp', description: 'Chorale, théâtre, danse, arts plastiques. 180 élèves sur scène. Réalisation club cinéma.' },
    { titre: 'Forum des Métiers 2024 — Aftermovie', duree: '2:55', categorie: 'Orientation', vignette: '/images/video-forum.webp', description: '50 pros, 300 élèves, speed-meeting, conférences, stands. Témoignages élèves, anciens, parents.' },
    { titre: 'Semaine Olympique — Défis & Valeurs', duree: '3:40', categorie: 'Sport', vignette: '/images/video-olympique.webp', description: 'Paralympisme, rencontre athlètes, relais inter-classes, cérémonie ouverture/clôture, esprit fair-play.' },
    { titre: 'Anciens élèves : « Le collège m\'a donné… »', duree: '7:30', categorie: 'Alumni', vignette: '/images/video-anciens.webp', description: '6 parcours : diplomate, ingénieur, médecin, artiste, entrepreneur, enseignant. Mentorat, réseau, fidélité.' },
    { titre: 'Présentation Option Latin / Grec', duree: '2:45', categorie: 'Enseignement', vignette: '/images/video-latin.webp', description: 'Programme, méthode, sorties musées, voyage Rome/Athènes, poursuite lycée, débouchés.' },
    { titre: 'Accompagnement personnalisé : PPRE, PAI, PAP', duree: '4:10', categorie: 'Accompagnement', vignette: '/images/video-accomp.webp', description: 'Dispositifs, équipe, coordination, témoignages familles, réussite parcours adaptés.' },
    { titre: 'Journée Portes Ouvertes — Replay live', duree: '18:20', categorie: 'Admission', vignette: '/images/video-po.webp', description: 'Conférence direction, visites guidées élèves, Q&A familles, stands sections, inscription.' },
    { titre: 'Éco-délégués : le collège label E3D', duree: '3:55', categorie: 'Vie scolaire', vignette: '/images/video-eco.webp', description: 'Diagnostic, potager, compost, mobilité, biodiversité, partenaires, label niveau 3, projets Erasmus climat.' },
  ];

  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="vid-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Vidéos</span></li>
              </ol>
            </nav>
            <h1 id="vid-hero-title" className="page-hero-title" data-reveal>Médiathèque <em>Vidéos</em></h1>
            <p className="page-hero-lead lead" data-reveal>Visite virtuelle, témoignages, spectacles, conférences, reportages. Découvrez le collège en images et en sons.</p>
          </div>
        </section>

        <section className="section videos-grid-section" aria-labelledby="vid-grid-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="vid-grid-title" className="section-head" data-flow>Nos vidéos</h2>
              <p className="section-lead lead">Cliquez pour lire (lecteur intégré YouTube/Vimeo — respect vie privée : chargement au clic).</p>
            </header>
            <div className="videos-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-xl)' }}>
              {videos.map((vid, idx) => (
                <article key={idx} className="video-card" data-reveal style={{ background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', overflow: 'hidden', transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)' }}>
                  <div className="video-thumb" style={{ aspectRatio: '16/9', background: 'var(--color-bg-muted)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
                      <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginBottom: 'var(--space-sm)', opacity: 0.7 }}><polygon points="5 3 19 12 5 21 5 3"/></svg>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>{vid.duree}</p>
                    </div>
                    <span className="video-cat" style={{ position: 'absolute', top: 'var(--space-sm)', left: 'var(--space-sm)', fontSize: 'var(--text-xs)', fontWeight: '600', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'rgba(0,0,0,0.7)', color: 'white' }}>{vid.categorie}</span>
                  </div>
                  <div className="video-info" style={{ padding: 'var(--space-lg)' }}>
                    <h3 className="video-titre" style={{ margin: '0 0 var(--space-xs)', fontSize: 'var(--text-lg)', lineHeight: 1.3 }}>{vid.titre}</h3>
                    <p className="video-desc" style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)', lineHeight: 1.5 }}>{vid.description}</p>
                    <button className="btn btn--outline video-play" style={{ marginTop: 'var(--space-md)', width: '100%' }} aria-label={`Lire la vidéo : ${vid.titre}`}>▶ Regarder</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section videos-playlists" aria-labelledby="vid-pl-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="vid-pl-title" className="section-head" data-flow>Playlists thématiques</h2>
              <p className="section-lead lead">Sujets regroupés pour aller plus loin.</p>
            </header>
            <div className="pl-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="pl-card" data-reveal>
                <h3>🎒 Découvrir le collège</h3>
                <ul role="list">
                  <li>Visite 360° complète</li>
                  <li>Présentation par niveau (6e, 5e, 4e, 3e)</li>
                  <li>Une journée type d'un élève</li>
                  <li>Questions fréquentes familles</li>
                </ul>
              </article>
              <article className="pl-card" data-reveal>
                <h3>📚 Pédagogie & Sections</h3>
                <ul role="list">
                  <li>Section européenne (anglais/espagnol/allemand)</li>
                  <li>Options : Latin, Grec, Arts, Sport, Sciences</li>
                  <li>Accompagnement : PPRE, PAI, PAP, Devoirs faits</li>
                  <li>Résultats & Orientation post-3e</li>
                </ul>
              </article>
              <article className="pl-card" data-reveal>
                <h3>🏠 Vie au quotidien</h3>
                <ul role="list">
                  <li>Internat : chambres, étude, activités</li>
                  <li>Restauration : menus, commissions, régimes</li>
                  <li>Vie scolaire : CPE, AED, CVC, délégués</li>
                  <li>Santé : infirmerie, prévention, pHARe</li>
                </ul>
              </article>
              <article className="pl-card" data-reveal>
                <h3>🌟 Temps forts & Rayonnement</h3>
                <ul role="list">
                  <li>Spectacles (Noël, fin d'année)</li>
                  <li>Semaines thématiques (Olympique, Europe, Science)</li>
                  <li>Forum Métiers, Portes Ouvertes</li>
                  <li>Erasmus+, échanges, voyages</li>
                </ul>
              </article>
              <article className="pl-card" data-reveal>
                <h3>🤝 Communauté</h3>
                <ul role="list">
                  <li>Témoignages anciens élèves</li>
                  <li>Portraits équipe (direction, profs, vie scol, santé)</li>
                  <li>APEL : actions, conférences, kermesse</li>
                  <li>Partenaires : entreprises, assos, international</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-vid">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-vid" className="page-cta-title">Vous avez manqué un direct ?</h2>
            <p className="page-cta-text">Conférences, portes ouvertes, spectacles : les replays sont mis en ligne sous 48h. Abonnez-vous à la chaîne pour ne rien rater.</p>
            <a href="/contact" className="btn btn--primary">S'abonner aux alertes vidéo <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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