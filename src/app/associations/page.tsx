import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Associations & Clubs — Collège Saint-Jean',
  description: 'Associations élèves, clubs périscolaires, APEL, vie associative du Collège Saint-Jean : théâtre, chorale, robotique, débat, éco-délégués, journal, sport, engagement citoyen.',
};

export default function AssociationsPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="asso-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Associations & Clubs</span></li>
              </ol>
            </nav>
            <h1 id="asso-hero-title" className="page-hero-title" data-reveal>Associations &amp; <em>Clubs</em></h1>
            <p className="page-hero-lead lead" data-reveal>Plus de 25 clubs et associations pour s'engager, créer, découvrir, grandir ensemble. Chaque élève trouve sa place.</p>
          </div>
        </section>

        <section className="section asso-culturels" aria-labelledby="asso-cult-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="asso-cult-title" className="section-head" data-flow>Arts, Culture &amp; Expression</h2>
              <p className="section-lead lead">Développer sa créativité, sa confiance, son regard critique.</p>
            </header>
            <div className="asso-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="asso-card" data-reveal>
                <h3>🎭 Théâtre &amp; Improvisation</h3>
                <p>Atelier hebdo + spectacle fin d'année. Techniques jeu, voix, corps, écriture plateau. Participation festival académique.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🎵 Chorale &amp; Musique</h3>
                <p>Chorale collège (60 voix), ensemble instrumental, ateliers MAO, compositions originales. Concerts : Noël, Fête de la musique, maisons retraite.</p>
                <span className="asso-tag">Tous niveaux</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🎨 Arts Plastiques &amp; Design</h3>
                <p>Atelier libre : dessin, peinture, sculpture, photo, design graphique. Exposition annuelle « Regards croisés ». Partenariat musées.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>📰 Journal &amp; Médias « L'Écho du Collège »</h3>
                <p>Rédaction, mise en page, interview, reportage, podcast, vidéo. Parution trimestrielle + web. Concours presse scolaire.</p>
                <span className="asso-tag">5e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🎬 Cinéma &amp; Audiovisuel</h3>
                <p>Analyse film, écriture scénario, tournage, montage. Court-métrage annuel. Festival « Collégiens en courts ». Partenariat cinéma local.</p>
                <span className="asso-tag">4e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>📚 Club Lecture &amp; Écriture</h3>
                <p>Cercle lecture, prix littéraire ado, ateliers écriture créative, slam, poésie. Rencontres auteurs, salon du livre jeunesse.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section asso-scientifiques" aria-labelledby="asso-sci-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="asso-sci-title" className="section-head" data-flow>Sciences, Tech &amp; Innovation</h2>
              <p className="section-lead lead">Expérimenter, coder, modéliser, résoudre des problèmes concrets.</p>
            </header>
            <div className="asso-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="asso-card" data-reveal>
                <h3>🤖 Robotique &amp; Codage</h3>
                <p>Scratch, Python, Arduino, LEGO Mindstorms, drones. Compétition RoboCup Junior, First LEGO League. Projets solidaires (handicap).</p>
                <span className="asso-tag">5e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🔬 Club Sciences &amp; Expériences</h3>
                <p>Chimie ludique, physique amusante, biologie terrain, astronomie. Fête de la Science, Olympiades, concours C.Génial.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🌱 Éco-délégués &amp; Développement Durable</h3>
                <p>Diagnostic énergie/déchets, potager, compost, biodiversité, mobilité douce, label E3D. Projets Erasmus+ climat. Ambassadeurs DD.</p>
                <span className="asso-tag">Élus par classe</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>💡 FabLab &amp; Maker</h3>
                <p>Impression 3D, découpe laser, Arduino, couture, menuiserie. Prototypage projets personnels, répar'café, objets solidaires.</p>
                <span className="asso-tag">4e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🧮 Maths &amp; Logique</h3>
                <p>Rallye maths, Kangourou, tournoi Algoréa, énigmes, cryptographie, algorithmiques. Préparation concours, entraide devoirs.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section asso-sport-citoyens" aria-labelledby="asso-spo-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="asso-spo-title" className="section-head" data-flow>Sport, Citoyenneté &amp; Engagement</h2>
              <p className="section-lead lead">Se dépasser, coopérer, s'engager pour les autres et l'école.</p>
            </header>
            <div className="asso-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="asso-card" data-reveal>
                <h3>⚽ Association Sportive (UNSS)</h3>
                <p>Multisports, badminton, escalade, natation, athlétisme, handball, danse, VTT. Compétitions mercredi après-midi. 300+ licenciés.</p>
                <span className="asso-tag">Tous niveaux</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🗣️ Débat &amp; Éloquence / MUN</h3>
                <p>Club débat, joutes oratoires, Modèle ONU (MUN), simulation Parlement européen. Compétitions académiques, nationales, internationales.</p>
                <span className="asso-tag">4e–3e</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🤝 Solidarité &amp; Humanitaire</h3>
                <p>Collectes (Restos, Secours Pop, Croix-Rouge), parrainage élèves UPE2A, correspondance seniors, actions caritatives, sensibilisation handicap.</p>
                <span className="asso-tag">Volontaires</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🏛️ CVL / CVC / Délégués</h3>
                <p>Conseil Vie Lycéenne (lycée) / Collégienne (collège), délégués classe, éco-délégués, ambassadeurs bien-être, formation élus.</p>
                <span className="asso-tag">Élus</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🕊️ Pastorale &amp; Aumônerie</h3>
                <p>Équipe d'animation, temps forts (Noël, Pâques, rentrée), retraites, pèlerinages, préparation sacrements, engagement caritatif.</p>
                <span className="asso-tag">Volontaires</span>
              </article>
              <article className="asso-card" data-reveal>
                <h3>🎮 Jeux &amp; Stratégie</h3>
                <p>Échecs (tournois, initiation), jeux de société, jeux de rôle, escape game pédagogique. Championnat académique échecs.</p>
                <span className="asso-tag">6e–3e</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section asso-apel" aria-labelledby="asso-apel-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="asso-apel-title" className="section-head" data-flow>APEL — Association des Parents d'Élèves</h2>
              <p className="section-lead lead">Partenaire essentiel de la communauté éducative.</p>
            </header>
            <div className="apel-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="asso-card" data-reveal>
                <h3>🎯 Missions</h3>
                <ul role="list">
                  <li>Représentation parents (conseils d'établissement, CA, commissions)</li>
                  <li>Accueil familles nouvelles, parrainage</li>
                  <li>Organisation événements (kermesse, loto, conférence, forum métiers)</li>
                  <li>Financement projets pédagogiques (matériel, sorties, bourses)</li>
                  <li>Liaison direction/parents, médiation</li>
                </ul>
              </article>
              <article className="asso-card" data-reveal>
                <h3>📅 Actions phares 2024-2025</h3>
                <ul role="list">
                  <li>Café-rentrée septembre (200+ parents)</li>
                  <li>Conférence « Écrans & ado » (psychologue)</li>
                  <li>Forum métiers (50+ professionnels parents)</li>
                  <li>Kermesse juin (stands, tombola, spectacle)</li>
                  <li>Bourse aux livres / vêtements / matériel</li>
                </ul>
              </article>
              <article className="asso-card" data-reveal>
                <h3>💬 Nous rejoindre</h3>
                <p>Cotisation 25 €/an/famille. Bénévolat ponctuel ou régulier. Réunions mensuelles (visio/présentiel). Contact : <a href="mailto:apel@college-saint-jean.fr">apel@college-saint-jean.fr</a></p>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-asso">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-asso" className="page-cta-title">Créer un club ?</h2>
            <p className="page-cta-text">Vous avez une idée, une passion ? Le collège accompagne les initiatives élèves : local, budget, encadrement, communication.</p>
            <a href="/vie-scolaire" className="btn btn--primary">Contacter la Vie Scolaire <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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