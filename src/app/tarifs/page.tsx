import type { Metadata } from 'next';
import MainNav from '@/components/MainNav';
import DynamicYear from '@/components/DynamicYear';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Tarifs & Frais de scolarité — Collège Saint-Jean',
  description: 'Tarifs de scolarité 2024-2025 du Collège Saint-Jean : frais de scolarité, internat, restauration, options, réductions, bourses, modalités de paiement, aide financière.',
};

export default function TarifsPage() {
  return (
    <>
      <MainNav />

      <main id="main-content">
        <section className="page-hero" aria-labelledby="tar-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item"><a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><a href="/inscription" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Inscription</a><span className="breadcrumb__separator" aria-hidden="true">/</span></li>
                <li className="breadcrumb__item"><span className="breadcrumb__current" aria-current="page">Tarifs</span></li>
              </ol>
            </nav>
            <h1 id="tar-hero-title" className="page-hero-title" data-reveal>Tarifs &amp; <em>Frais de scolarité</em></h1>
            <p className="page-hero-lead lead" data-reveal>Année scolaire 2024–2025. Transparence totale : pas de frais cachés, tout est détaillé. Aides et bourses disponibles.</p>
          </div>
        </section>

        <section className="section tarifs-scolarite" aria-labelledby="tar-sco-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="tar-sco-title" className="section-head" data-flow>Frais de scolarité (annuels)</h2>
              <p className="section-lead lead">Inclus : cours, manuels numériques, assurance scolaire, sorties pédagogiques obligatoires, accès clubs/AS, ENT Pronote.</p>
            </header>
            <div className="tarif-table-wrapper" style={{ overflowX: 'auto' }}>
              <table className="tarif-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-muted)' }}>
                    <th style={{ padding: 'var(--space-md)', textAlign: 'left', borderBottom: '2px solid var(--color-border)' }}>Niveau</th>
                    <th style={{ padding: 'var(--space-md)', textAlign: 'right', borderBottom: '2px solid var(--color-border)' }}>Scolarité</th>
                    <th style={{ padding: 'var(--space-md)', textAlign: 'right', borderBottom: '2px solid var(--color-border)' }}>Frais inscription (1re année)</th>
                    <th style={{ padding: 'var(--space-md)', textAlign: 'right', borderBottom: '2px solid var(--color-border)' }}>Total 1re année</th>
                    <th style={{ padding: 'var(--space-md)', textAlign: 'right', borderBottom: '2px solid var(--color-border)' }}>Années suivantes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-md)', fontWeight: '600' }}>6e</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>3 850 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>450 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right', fontWeight: '600' }}>4 300 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>3 850 €</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-md)', fontWeight: '600' }}>5e</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>3 950 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>450 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right', fontWeight: '600' }}>4 400 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>3 950 €</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-md)', fontWeight: '600' }}>4e</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>4 050 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>450 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right', fontWeight: '600' }}>4 500 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>4 050 €</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-md)', fontWeight: '600' }}>3e</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>4 150 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>450 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right', fontWeight: '600' }}>4 600 €</td>
                    <td style={{ padding: 'var(--space-md)', textAlign: 'right' }}>4 150 €</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: 'var(--space-lg)', fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}><strong>Note :</strong> Frais inscription = dossier + badge + casier + fournitures rentrée + assurance. Gratuit pour boursiers (sur justificatif).</p>
          </div>
        </section>

        <section className="section tarifs-options" aria-labelledby="tar-opt-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="tar-opt-title" className="section-head" data-flow>Options &amp; Suppléments (annuels, facultatifs)</h2>
              <p className="section-lead lead">Choisis à l'inscription ou en septembre. Facturés avec la scolarité.</p>
            </header>
            <div className="opt-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="opt-card" data-reveal>
                <h3>🌍 Section Européenne (Anglais / Espagnol / Allemand)</h3>
                <p className="price">+ 350 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>Heures DNL supplémentaires (discipline non linguistique)</li>
                  <li>Préparation certifications (Cambridge, DELE, Goethe)</li>
                  <li>Échanges Erasmus+ prioritaires</li>
                </ul>
              </article>
              <article className="opt-card" data-reveal>
                <h3>🏛️ Langues et Cultures de l'Antiquité (Latin / Grec)</h3>
                <p className="price">+ 200 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>2h/semaine (5e–3e), 3h (option renforcée 3e)</li>
                  <li>Sorties musées, voyage Rome/Athènes (supplément)</li>
                  <li>Bonus brevet (points optionnels)</li>
                </ul>
              </article>
              <article className="opt-card" data-reveal>
                <h3>🎨 Option Arts Plastiques renforcée</h3>
                <p className="price">+ 180 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>2h supplémentaires atelier libre</li>
                  <li>Matériel spécialisé fourni (peinture, terre, photo)</li>
                  <li>Exposition annuelle, partenariat musées</li>
                </ul>
              </article>
              <article className="opt-card" data-reveal>
                <h3>⚽ Option Sport / Section Sportive</h3>
                <p className="price">+ 250 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>3h/semaine + compétitions UNSS</li>
                  <li>Entraînement spécifique, suivi médical</li>
                  <li>Tenue fournie, déplacements pris en charge</li>
                </ul>
              </article>
              <article className="opt-card" data-reveal>
                <h3>🔬 Option Sciences &amp; Technologie</h3>
                <p className="price">+ 150 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>Projets robotique, coding, fabLab</li>
                  <li>Matériel Arduino, imprimantes 3D, drones</li>
                  <li>Concours (C.Génial, Olympiades, First LEGO)</li>
                </ul>
              </article>
              <article className="opt-card" data-reveal>
                <h3>🎭 Option Théâtre / Chorale / Cinéma</h3>
                <p className="price">+ 120 € / an</p>
                <ul role="list" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <li>Atelier hebdo 2h + spectacle / tournage</li>
                  <li>Intervenants pros, costumes, matériel</li>
                  <li>Festival académique, partenariat théâtre</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section tarifs-internat-restauration" aria-labelledby="tar-int-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="tar-int-title" className="section-head" data-flow>Internat &amp; Restauration</h2>
              <p className="section-lead lead">Formules flexibles. Tarifs mensuels sur 10 mois (sept–juin).</p>
            </header>
            <div className="int-res-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="tarif-card" data-reveal>
                <h3>🏠 Internat (pension complète 5 nuits)</h3>
                <p className="price">420 € / mois</p>
                <ul role="list">
                  <li>Chambre 2–3 lits, sanitaires sur palier</li>
                  <li>Étude surveillée 1h30/soir (lun–ven)</li>
                  <li>Petit-déj, déjeuner, goûter, dîner</li>
                  <li>Activités soirées, week-ends encadrés (1/2)</li>
                  <li>Linge lit fourni, lessive personnelle</li>
                </ul>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}><strong>Total annuel :</strong> 4 200 € (10 mensualités)</p>
              </article>
              <article className="tarif-card" data-reveal>
                <h3>🏠 Internat (pension complète 4 nuits)</h3>
                <p className="price">360 € / mois</p>
                <ul role="list">
                  <li>Lundi–jeudi ou Mardi–vendredi</li>
                  <li>Mêmes prestations que 5 nuits</li>
                  <li>Week-ends en famille</li>
                </ul>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}><strong>Total annuel :</strong> 3 600 €</p>
              </article>
              <article className="tarif-card" data-reveal>
                <h3>🍽️ Restauration seule (demi-pension)</h3>
                <p className="price">185 € / mois</p>
                <ul role="list">
                  <li>Déjeuner cantine (lun–ven)</li>
                  <li>Menus équilibrés, bio/local 40%</li>
                  <li>Régimes : PAI, sans porc, végé, sans gluten</li>
                  <li>Commission menus parents/élèves</li>
                </ul>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}><strong>Total annuel :</strong> 1 850 €</p>
              </article>
              <article className="tarif-card" data-reveal>
                <h3>🍎 Restauration + Goûter (externes)</h3>
                <p className="price">210 € / mois</p>
                <ul role="list">
                  <li>Déjeuner + goûter équilibré</li>
                  <li>Étude surveillée 16h–17h30 incluse</li>
                  <li>Accès clubs/AS mercredi après-midi</li>
                </ul>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}><strong>Total annuel :</strong> 2 100 €</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section tarifs-reductions" aria-labelledby="tar-red-title">
          <div className="container">
            <header className="section-header" data-reveal style={{ textAlign: 'left', maxWidth: '72ch', marginBottom: 'var(--space-3xl)' }}>
              <h2 id="tar-red-title" className="section-head" data-flow>Réductions, Bourses &amp; Aides</h2>
              <p className="section-lead lead">Cumulables sous conditions. Dossier à déposer avant 31 octobre.</p>
            </header>
            <div className="red-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-xl)' }}>
              <article className="red-card" data-reveal>
                <h3>👨‍👩‍👧‍👦 Fratrie (dès 2e enfant)</h3>
                <ul role="list">
                  <li>2e enfant : –10% scolarité</li>
                  <li>3e enfant : –20% scolarité</li>
                  <li>4e et + : –30% scolarité</li>
                  <li>Valable aussi sur internat/restauration</li>
                </ul>
              </article>
              <article className="red-card" data-reveal>
                <h3>🎓 Bourses nationales (collège)</h3>
                <ul role="list">
                  <li>Échelon 1 : 105 €/an (déduit facture)</li>
                  <li>Échelon 2 : 294 €/an</li>
                  <li>Échelon 3 : 463 €/an</li>
                  <li>Démarche via Scolarité-Services / papier</li>
                </ul>
              </article>
              <article className="red-card" data-reveal>
                <h3>🏛️ Aides régionales / départementales</h3>
                <ul role="list">
                  <li>Région IDF : allocation rentrée (conditions ressources)</li>
                  <li>Département : aide cantine, transport, fournitures</li>
                  <li>Fonds social collégien (urgence, cas par cas)</li>
                  <li>Associations partenaires (Secours Pop, etc.)</li>
                </ul>
              </article>
              <article className="red-card" data-reveal>
                <h3>💳 Modalités de paiement</h3>
                <ul role="list">
                  <li>Annuel (1er oct) : –2% scolarité</li>
                  <li>Semestriel (oct/mar) : sans frais</li>
                  <li>Mensuel 10× (sept–juin) : +1.5% frais gest.</li>
                  <li>Prélèvement auto, virement, chèque, espèces</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="page-cta" aria-labelledby="cta-tar">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-tar" className="page-cta-title">Besoin d'une simulation personnalisée ?</h2>
            <p className="page-cta-text">Chaque situation est unique. Prenez RDV avec notre gestionnaire pour une estimation complète avec aides déduites.</p>
            <a href="/contact" className="btn btn--primary">Demander une simulation <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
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