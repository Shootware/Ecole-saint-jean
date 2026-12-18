import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Espace Parents — Collège Saint-Jean',
  description: 'Espace parents du Collège Saint-Jean : ENT Pronote, réunions parents-profs, APEL, correspondance, absences, notes, orientation, contact professeurs, paiement en ligne.',
};

export default function ParentsPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="par-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Espace Parents</span></li>
              </ol>
            </nav>
            <h1 id="par-hero-title" className="page-hero-title" data-reveal>Espace <em>Parents</em></h1>
            <p className="page-hero-lead lead" data-reveal>Votre portail pour suivre la scolarité de votre enfant : notes, absences, emploi du temps, communication avec l'équipe, paiements, actualités.</p>
          </div>
        </section>

        <section className="section par-ent" aria-labelledby="par-ent-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="par-ent-title" className="section-head" data-flow>ENT Pronote — Votre espace numérique</h2>
              <p className="section-lead lead">Accessible 24h/24, 7j/7 depuis ordinateur, tablette ou smartphone (application mobile).</p>
            </header>
            <div className="ent-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="ent-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>📊 Suivi scolaire</h3>
                <ul role="list">
                  <li>Notes &amp; moyennes (temps réel)</li>
                  <li>Bulletins trimestriels (PDF)</li>
                  <li>Compétences (LPC) &amp; positionnement</li>
                  <li>Devoirs à faire / leçons</li>
                </ul>
              </article>
              <article className="ent-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>📅 Vie quotidienne</h3>
                <ul role="list">
                  <li>Emploi du temps (modifs en direct)</li>
                  <li>Absences / retards (justificatifs en ligne)</li>
                  <li>Cahier de textes numérique</li>
                  <li>Menus cantine (semaine + allergènes)</li>
                </ul>
              </article>
              <article className="ent-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>💬 Communication</h3>
                <ul role="list">
                  <li>Messagerie professeurs / CPE / direction</li>
                  <li>Prise RDV parents-profs (créneaux)</li>
                  <li>Circulaires, autorisations, sondages</li>
                  <li>Alertes SMS (absence non justifiée)</li>
                </ul>
              </article>
              <article className="ent-card" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3>💳 Paiements &amp; Admin</h3>
                <ul role="list">
                  <li>Cantines, internat, voyages, options</li>
                  <li>Prélèvement automatique / CB / virement</li>
                  <li>Historique factures, reçus fiscaux</li>
                  <li>Bourses : suivi versement, attestations</li>
                </ul>
              </article>
            </div>
            <div className="ent-access" data-reveal style={{ marginTop: 'var(--space-2xl)', padding: 'var(--space-xl)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <h3>🔐 Première connexion ?</h3>
              <p>Identifiants remis à la rentrée (courrier + SMS). Mot de passe à personnaliser. <a href="/contact" style={{ fontWeight: '600' }}>Perte identifiants ? Contactez le secrétariat</a></p>
            </div>
          </div>
        </section>

        <section className="section par-rendez-vous" aria-labelledby="par-rdv-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="par-rdv-title" className="section-head" data-flow>Rencontres &amp; Échanges</h2>
              <p className="section-lead lead">Des temps forts pour co-éduquer dans la confiance.</p>
            </header>
            <div className="rdv-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="rdv-card" data-reveal>
                <h3>🤝 Réunions parents-professeurs</h3>
                <p><strong>2 par an</strong> (novembre, mars). 10 min / professeur. Inscription créneaux sur ENT. Bilan scolaire, comportement, orientation.</p>
              </div>
              <div className="rdv-card" data-reveal>
                <h3>📋 Réunions d'information collectives</h3>
                <p>Rentrée (septembre) : présentation équipe, projets, ENT. Orientation (janvier 3e) : lycée, vœux, procédure. Section européenne, options, internat.</p>
              </div>
              <div className="rdv-card" data-reveal>
                <h3>📞 Rendez-vous individuels</h3>
                <p>Sur demande (famille ou équipe) : professeur principal, CPE, direction, psychologue, infirmière. Prise RDV ENT ou téléphone secrétariat.</p>
              </div>
              <div className="rdv-card" data-reveal>
                <h3>🗳️ Représentation parents (APEL)</h3>
                <p>Association Parents d'Élèves Libre. Élus CA, conseils de classe, commissions. Permanence mensuelle. Contact : apel@college-saint-jean.fr</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section par-soutien" aria-labelledby="par-sout-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="par-sout-title" className="section-head" data-flow>Soutien à la parentalité</h2>
              <p className="section-lead lead">Parce qu'être parent d'adolescent, ça s'apprend aussi.</p>
            </header>
            <div className="sout-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="sout-card" data-reveal>
                <h3>🎤 Conférences parents</h3>
                <ul role="list">
                  <li>Écrans &amp; réseaux sociaux (trimestre 1)</li>
                  <li>Puberté &amp; communication (trimestre 2)</li>
                  <li>Orientation &amp; choix (trimestre 3)</li>
                  <li>Gratuites, sur inscription ENT</li>
                </ul>
              </div>
              <div className="sout-card" data-reveal>
                <h3>📚 Ressources &amp; Guides</h3>
                <ul role="list">
                  <li>Guide rentrée (PDF, multilingue)</li>
                  <li>Règlement intérieur commenté</li>
                  <li>Fiches pratiques : harcèlement, orientation, santé</li>
                  <li>Disponibles ENT &gt; Espace Parents &gt; Documents</li>
                </ul>
              </div>
              <div className="sout-card" data-reveal>
                <h3>🤝 Accompagnement situations difficiles</h3>
                <ul role="list">
                  <li>Assistante sociale : permanence mensuelle</li>
                  <li>Médiation familiale (partenaire UDAF)</li>
                  <li>Soutien matériel (fonds social, matériel scolaire)</li>
                  <li>Confidentialité garantie</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-par">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-par" className="page-cta-title">Besoin d'aide ?</h2>
            <p className="page-cta-text">Le secrétariat vous accompagne pour l'ENT, les inscriptions, les paiements, les bourses. Ouvert 8h-17h non-stop.</p>
            <a href="/contact" className="btn btn--primary">Contacter le secrétariat <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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