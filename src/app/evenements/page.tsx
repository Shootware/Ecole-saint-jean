import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Événements — Collège Saint-Jean',
  description: 'Calendrier des événements du Collège Saint-Jean : portes ouvertes, spectacles, conférences, forums métiers, kermesse, cérémonies, rencontres parents, vie associative.',
};

export default function EvenementsPage() {
  const evenements = [
    { date: 'Sep 2024', titre: 'Rentrée des classes', desc: 'Accueil 6e (journée intégration), rentrée échelonnée, café-rentrée APEL.', categorie: 'Rentrée' },
    { date: 'Oct 2024', titre: 'Semaine du Goût', desc: 'Ateliers cuisine, dégustations, intervention diététicienne, menus spéciaux restauration.', categorie: 'Pédagogique' },
    { date: 'Nov 2024', titre: 'Forum des Métiers', desc: '50+ professionnels (parents, anciens), stands, conférences, speed-meeting orientation 4e/3e.', categorie: 'Orientation' },
    { date: 'Déc 2024', titre: 'Spectacle de Noël', desc: 'Chorale, théâtre, danse, arts plastiques. Représentations élèves, familles, maisons de retraite.', categorie: 'Culturel' },
    { date: 'Jan 2025', titre: 'Portes Ouvertes', desc: 'Visite libre, ateliers découverte, rencontres équipes, conférence direction, inscription sur place.', categorie: 'Admission' },
    { date: 'Fév 2025', titre: 'Semaine Olympique', desc: 'Sports paralympiques, rencontre athlètes, défis inter-classes, valeurs olympisme.', categorie: 'Sport' },
    { date: 'Mar 2025', titre: 'Fête de la Science', desc: 'Expériences, chercheurs CNRS, planetarium, coding, robotique, exposition élèves.', categorie: 'Pédagogique' },
    { date: 'Avr 2025', titre: 'Semaine Européenne', desc: 'Échanges correspondants, ateliers langues, quiz culture générale, repas européen, Erasmus Day.', categorie: 'International' },
    { date: 'Mai 2025', titre: 'Concours Éloquence / MUN', desc: 'Finale joutes oratoires, Modèle ONU, remise prix, jury personnalités extérieures.', categorie: 'Culturel' },
    { date: 'Juin 2025', titre: 'Kermesse & Fête de fin d\'année', desc: 'Stands, jeux, tombola, spectacle élèves, buvette, feu d\'artifice, remise diplômes brevet.', categorie: 'Festif' },
    { date: 'Juin 2025', titre: 'Cérémonie Remise Diplômes Brevet', desc: 'Remise officielle DNB, discours direction, prix excellence, portrait promotion, cocktail.', categorie: 'Officiel' },
    { date: 'Sep 2025', titre: 'Journée Retrouvailles Anciens', desc: 'Tous les 2 ans : visite, conférences, afterwork, photo promo, soutien projets collège.', categorie: 'Alumni' },
  ];

  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="evt-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Événements</span></li>
              </ol>
            </nav>
            <h1 id="evt-hero-title" className="page-hero-title" data-reveal>Calendrier des <em>Événements</em></h1>
            <p className="page-hero-lead lead" data-reveal>Une année rythmée par temps forts pédagogiques, culturels, sportifs, festifs. Venez vivre la vie du collège.</p>
          </div>
        </section>

        <section className="section evenements-liste" aria-labelledby="evt-liste-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="evt-liste-title" className="section-head" data-flow>Événements 2024–2025</h2>
              <p className="section-lead lead">Dates indicatives — programme détaillé communiqué via Pronote, newsletter, site web.</p>
            </header>
            <div className="evt-timeline" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {evenements.map((evt, idx) => (
                <article key={idx} className="evt-card" data-reveal style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 'var(--space-xl)', alignItems: 'start', padding: 'var(--space-xl)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', transition: 'box-shadow var(--transition-fast), transform var(--transition-fast)' }}>
                  <time className="evt-date" style={{ fontWeight: '600', color: 'var(--color-primary)', fontSize: 'var(--text-lg)', whiteSpace: 'nowrap' }}>{evt.date}</time>
                  <div>
                    <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', alignItems: 'baseline', marginBottom: 'var(--space-xs)' }}>
                      <h3 className="evt-titre" style={{ margin: 0, fontSize: 'var(--text-xl)' }}>{evt.titre}</h3>
                      <span className="evt-cat" style={{ fontSize: 'var(--text-xs)', fontWeight: '600', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary)', color: 'white' }}>{evt.categorie}</span>
                    </div>
                    <p className="evt-desc" style={{ margin: 0, color: 'var(--color-muted)' }}>{evt.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section evenements-recurrents" aria-labelledby="evt-rec-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="evt-rec-title" className="section-head" data-flow>Rendez-vous réguliers</h2>
              <p className="section-lead lead">Des temps forts qui reviennent chaque année, structurent la vie du collège.</p>
            </header>
            <div className="rec-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="rec-card" data-reveal>
                <h3>📅 Hebdomadaires</h3>
                <ul role="list">
                  <li>Clubs & ateliers (mardi/jeudi 13h–14h, mercredi 14h–16h)</li>
                  <li>Association Sportive UNSS (mercredi 13h30–16h30)</li>
                  <li>Devoirs faits (lundi/mardi/jeudi 16h–17h30)</li>
                  <li>Chorale / Théâtre / Robotique (créneaux dédiés)</li>
                </ul>
              </article>
              <article className="rec-card" data-reveal>
                <h3>📅 Mensuels</h3>
                <ul role="list">
                  <li>Conseil Vie Collégienne (CVC) — 1er mardi</li>
                  <li>Réunion APEL — 1er jeudi (19h)</li>
                  <li>Commission menus — 3e mardi</li>
                  <li>Conseil de discipline / vie scolaire — selon besoins</li>
                </ul>
              </article>
              <article className="rec-card" data-reveal>
                <h3>📅 Annuels incontournables</h3>
                <ul role="list">
                  <li>Journée d'intégration 6e (septembre)</li>
                  <li>Portes Ouvertes (janvier + juin)</li>
                  <li>Forum Métiers (novembre)</li>
                  <li>Semaine Olympique / Européenne / Scientifique</li>
                  <li>Spectacles Noël & Fin d'année</li>
                  <li>Kermesse (juin)</li>
                  <li>Cérémonie Brevet (fin juin)</li>
                  <li>Retrouvailles Anciens (septembre, bisannuel)</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-evt">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-evt" className="page-cta-title">Rester informé ?</h2>
            <p className="page-cta-text">Abonnez-vous à la newsletter, suivez-nous sur les réseaux, consultez Pronote. Les dates précises sont communiquées 3–4 semaines à l'avance.</p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
              <a href="/contact" className="btn btn--primary">Newsletter <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/actualites" className="btn btn--secondary">Actualités <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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