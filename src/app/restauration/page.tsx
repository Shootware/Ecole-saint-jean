import type { Metadata } from 'next';
import Image from 'next/image';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';

export const metadata: Metadata = {
  title: 'Restauration — Collège Saint-Jean',
  description: 'Restauration au Collège Saint-Jean : menus équilibrés, cantine self-service, produits locaux et bio, régimes spéciaux, tarifs, commission menus, inscription.',
};

export default function RestaurationPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="rest-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/vie-scolaire" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Vie scolaire</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Restauration</span></li>
              </ol>
            </nav>
            <h1 id="rest-hero-title" className="page-hero-title" data-reveal><em>Restauration</em> scolaire</h1>
            <p className="page-hero-lead lead" data-reveal>Des repas équilibrés, variés et locaux. Self-service, menus adaptés, commission menus élèves : le bien-manger au quotidien.</p>
          </div>
        </section>

        <section className="section rest-organisation" aria-labelledby="rest-org-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="rest-org-title" className="section-head" data-flow>Organisation du service</h2>
              <p className="section-lead lead">Un service de qualité, géré en régie directe par le collège.</p>
            </header>
            <div className="rest-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="rest-card" data-reveal style={{ '--delay': '0ms' } as React.CSSProperties}>
                <h3>🕐 Horaires &amp; Accès</h3>
                <ul role="list">
                  <li>Self-service : 11h30 – 13h30</li>
                  <li>2 services tournants par niveau</li>
                  <li>Accès badge élève (carte cantine)</li>
                  <li>Surveillance équipe vie scolaire</li>
                </ul>
              </article>
              <article className="rest-card" data-reveal style={{ '--delay': '100ms' } as React.CSSProperties}>
                <h3>🥗 Menus équilibrés</h3>
                <ul role="list">
                  <li>4 composantes : entrée, plat, fromage/yaourt, fruit/dessert</li>
                  <li>Respect GEMRCN (qualité nutritionnelle)</li>
                  <li>1 menu végétarien / semaine</li>
                  <li>Produits bio &amp; locaux ≥ 40%</li>
                </ul>
              </article>
              <article className="rest-card" data-reveal style={{ '--delay': '200ms' } as React.CSSProperties}>
                <h3>🌱 Engagement durable</h3>
                <ul role="list">
                  <li>Zéro gaspillage : pesée déchets, compost</li>
                  <li>Vaisselle réutilisable (inéo)</li>
                  <li>Produits de saison, circuits courts</li>
                  <li>Label « Cantine responsable » 2023</li>
                </ul>
              </article>
              <article className="rest-card" data-reveal style={{ '--delay': '300ms' } as React.CSSProperties}>
                <h3>🤝 Commission menus</h3>
                <ul role="list">
                  <li>Élèves délégués + parents + intendant + infirmière</li>
                  <li>Réunion trimestrielle</li>
                  <li>Dégustation, avis, propositions</li>
                  <li>Menus publiés sur ENT / affichage</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section rest-regimes" aria-labelledby="rest-reg-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="rest-reg-title" className="section-head" data-flow>Régimes spéciaux &amp; Allergies</h2>
              <p className="section-lead lead">Chaque besoin est pris en compte avec rigueur et bienveillance.</p>
            </header>
            <div className="regimes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="regime-card" data-reveal>
                <h3>🩺 PAI (Projet d'Accueil Individualisé)</h3>
                <p>Allergies alimentaires, intolérances, diabète. Élaboré avec médecin scolaire, infirmière, famille, intendant. Repas de substitution sécurisés, zone dédiée, trousse urgence.</p>
              </div>
              <div className="regime-card" data-reveal>
                <h3>🙏 Convictions religieuses</h3>
                <p>Menus sans porc / substitution viande (volaille, poisson, œufs, légumineuses). Respect du jeûne (Ramadan) : collation différée, autorisation sortie si accord parental.</p>
              </div>
              <div className="regime-card" data-reveal>
                <h3>🌿 Végétarien / Végan</h3>
                <p>Option végétarienne quotidienne (sur demande). Végan : repas complet sans produit animal (légumineuses, céréales, oléagineux). Équilibre nutritionnel garanti par diététicien.</p>
              </div>
              <div className="regime-card" data-reveal>
                <h3>🏃 Sportifs de haut niveau</h3>
                <p>Repas adaptés charges glucidiques (avant compétition), récupération protéinée (après). Concertation entraîneur, infirmière, intendant. Collations autorisées.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section rest-tarifs" aria-labelledby="rest-tar-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="rest-tar-title" className="section-head" data-flow>Tarifs &amp; Inscription</h2>
              <p className="section-lead lead">Tarifs 2024-2025 (inchangés depuis 3 ans). Aides financières possibles.</p>
            </header>
            <div className="tarif-table-container" style={{ overflowX: 'auto' }}>
              <table className="tarif-table" role="table">
                <thead><tr><th scope="col">Formule</th><th scope="col">Tarif repas</th><th scope="col">Mensuel (18j)</th><th scope="col">Annuel</th></tr></thead>
                <tbody>
                  <tr><td>Demi-pensionnaire (4j/sem)</td><td>4,80 €</td><td>86,40 €</td><td>777,60 €</td></tr>
                  <tr><td>Externe occasionnel (ticket)</td><td>5,50 €</td><td>—</td><td>—</td></tr>
                  <tr><td>Adulte / Personnel</td><td>6,20 €</td><td>—</td><td>—</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="tarif-notes" role="list" data-reveal style={{ marginTop: 'var(--space-lg)' }}>
              <li>Paiement : mensuel (prélèvement) ou trimestriel / Annuel (réduction 3%)</li>
              <li>Bourses nationales : déduction automatique sur facture</li>
              <li>Fonds social cantine : aide exceptionnelle sur dossier (assistante sociale)</li>
              <li>Inscription / modification : secrétariat ou ENT (rubrique « Restauration »)</li>
            </ul>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-rest">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-rest" className="page-cta-title">Voir les menus de la semaine</h2>
            <p className="page-cta-text">Consultez les menus actuels, donnez votre avis ou signalez un besoin particulier.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/contact" className="btn btn--primary">Contact intendance <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
              <a href="/vie-scolaire" className="btn btn--outline">Retour Vie scolaire <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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