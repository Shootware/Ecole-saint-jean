import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Inscription — Collège Saint-Jean',
  description: 'Inscriptions au Collège Saint-Jean : procédure, calendrier, dossier, tarifs, bourses. Inscription en ligne pour la 6e, 5e, 4e, 3e. Portes ouvertes et visites sur rendez-vous.',
};

const etapes = [
  {
    number: '01',
    title: 'Découvrir & Visiter',
    description: 'Participez à nos Journées Portes Ouvertes (novembre/mars) ou prenez rendez-vous pour une visite individuelle avec la direction.',
    icon: '🏫',
    details: ['JPO : 14-16 nov. & 15-16 mars', 'Visites sur RDV toute l\'année', 'Rencontre avec élèves ambassadeurs'],
  },
  {
    number: '02',
    title: 'Constituer le dossier',
    description: 'Téléchargez la liste des pièces à fournir. Préparez les documents administratifs, scolaires et médicaux.',
    icon: '📋',
    details: ['Formulaire inscription (en ligne)', 'Bulletins 2 dernières années', 'Certificat médical + vaccins', 'Photo d\'identité', 'Justificatif domicile'],
  },
  {
    number: '03',
    title: 'Dépôt & Entretien',
    description: 'Déposez le dossier complet (en ligne ou sur place). Un entretien avec la direction ou le CPE est organisé pour chaque famille.',
    icon: '🤝',
    details: ['Dépôt : janv. à juin', 'Entretien 30 min (parents + enfant)', 'Test de niveau si hors secteur', 'Réponse sous 15 jours'],
  },
  {
    number: '04',
    title: 'Confirmation & Rentrée',
    description: 'Après validation, finalisez l\'inscription administrative. Recevez le guide de rentrée et les informations pratiques.',
    icon: '✅',
    details: ['Signature contrat scolarité', 'Paiement 1er trimestre', 'Réunion parents juin', 'Rentrée début septembre'],
  },
];

const tarifs = [
  { label: 'Scolarité annuelle', amount: '3 850 €', detail: 'Payable en 3 ou 10 fois sans frais', level: 'Tous niveaux' },
  { label: 'Restauration (option)', amount: '4,90 €/repas', detail: 'Menus équilibrés, circuits courts', level: 'Facturé au réel' },
  { label: 'Fournitures & Manuels', amount: 'Inclus', detail: 'Manuels numériques + papier fournis', level: 'Tous niveaux' },
  { label: 'Sorties & Voyages', amount: 'Selon programme', detail: 'Facturation à l\'événement', level: 'Optionnel' },
];

const bourses = [
  { title: 'Bourse nationale collège', condition: 'Ressources < seuil CAF', amount: '105 € à 474 €/an', link: 'https://www.education.gouv.fr/bourse-college' },
  { title: 'Fonds social collégien', condition: 'Difficultés passagères', amount: 'Selon dossier', link: '/contact' },
  { title: 'Aide au mérite', condition: 'Mention TB au brevet', amount: '800 € (lycée)', link: 'https://www.education.gouv.fr/aide-merite' },
];

export default function InscriptionPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="inscription-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Inscription</span>
                </li>
              </ol>
            </nav>
            <h1 id="inscription-hero-title" className="page-hero-title" data-reveal>Inscription <em>2025-2026</em></h1>
            <p className="page-hero-lead lead" data-reveal>Rejoignez le Collège Saint-Jean. Procédure simple, accompagnement personnalisé, dossier en ligne. Inscriptions ouvertes de janvier à juin.</p>
          </div>
        </section>

        {/* CALENDRIER / DATES CLÉS */}
        <section className="page-section" aria-labelledby="calendrier-inscription">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="calendrier-inscription" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Calendrier des inscriptions</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Les dates à retenir pour la rentrée 2025.</p>
            </div>
            <div className="timeline" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)', maxWidth: '800px', margin: '0 auto' }}>
              {[
                { date: 'Novembre 2024', event: 'Journées Portes Ouvertes (14-16 nov.)', type: 'jpo' },
                { date: 'Janvier 2025', event: 'Ouverture des inscriptions en ligne', type: 'start' },
                { date: 'Mars 2025', event: 'JPO Printemps (15-16 mars) — Dernière chance de visiter', type: 'jpo' },
                { date: 'Mai 2025', event: 'Clôture dépôts dossiers 6e (secteur)', type: 'deadline' },
                { date: 'Juin 2025', event: 'Réponses aux familles / Entretiens finaux', type: 'decision' },
                { date: 'Fin juin 2025', event: 'Réunion parents pré-rentrée', type: 'meeting' },
                { date: 'Septembre 2025', event: 'Rentrée des classes', type: 'rentree' },
              ].map((item, i) => (
                <div key={i} className="timeline-item" data-reveal style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'flex-start', position: 'relative', paddingLeft: 'var(--space-xl)' }}>
                  <div className="timeline-marker" style={{ position: 'absolute', left: '0', top: 'var(--space-xs)', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--color-accent)', border: '3px solid var(--color-surface)', boxShadow: '0 0 0 2px var(--color-accent)', flexShrink: 0 }} />
                  <div className="timeline-date" style={{ fontWeight: '600', color: 'var(--color-accent)', minWidth: '160px', fontSize: 'var(--text-sm)' }}>{item.date}</div>
                  <div className="timeline-content" style={{ flex: 1 }}>
                    <p style={{ color: 'var(--color-ink)', lineHeight: '1.6' }}>{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÉTAPES */}
        <section className="page-section page-section--alt" aria-labelledby="etapes-inscription">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="etapes-inscription" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>4 étapes pour nous rejoindre</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Une procédure claire, transparente et accompagnante.</p>
            </div>
            <div className="etapes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--gap-columns)' }}>
              {etapes.map((etape, i) => (
                <article key={etape.number} className="etape-card card" data-reveal style={{ position: 'relative', padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
                  <div className="etape-number" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-3xl)', color: 'var(--color-accent)', opacity: '0.15', marginBottom: 'var(--space-md)' }}>{etape.number}</div>
                  <div className="etape-icon" style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>{etape.icon}</div>
                  <h3 className="etape-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>{etape.title}</h3>
                  <p className="etape-desc" style={{ color: 'var(--color-muted)', lineHeight: '1.7', marginBottom: 'var(--space-lg)', flex: 1 }}>{etape.description}</p>
                  <ul className="etape-details" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                    {etape.details.map((d, j) => (
                      <li key={j} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TARIFS */}
        <section className="page-section" aria-labelledby="tarifs-inscription">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="tarifs-inscription" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Tarifs 2025-2026</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Transparence totale : pas de frais cachés, paiement échelonné sans frais.</p>
            </div>
            <div className="tarifs-table" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                    <th style={{ textAlign: 'left', padding: 'var(--space-md)', color: 'var(--color-ink)', fontWeight: '600' }}>Prestation</th>
                    <th style={{ textAlign: 'left', padding: 'var(--space-md)', color: 'var(--color-ink)', fontWeight: '600' }}>Montant</th>
                    <th style={{ textAlign: 'left', padding: 'var(--space-md)', color: 'var(--color-muted)', fontWeight: '500' }}>Détail</th>
                    <th style={{ textAlign: 'left', padding: 'var(--space-md)', color: 'var(--color-muted)', fontWeight: '500' }}>Niveau</th>
                  </tr>
                </thead>
                <tbody>
                  {tarifs.map((t, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', transition: 'background 0.2s' }}>
                      <td style={{ padding: 'var(--space-md)', fontWeight: '500', color: 'var(--color-ink)' }}>{t.label}</td>
                      <td style={{ padding: 'var(--space-md)', fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', color: 'var(--color-accent)' }}>{t.amount}</td>
                      <td style={{ padding: 'var(--space-md)', color: 'var(--color-muted)' }}>{t.detail}</td>
                      <td style={{ padding: 'var(--space-md)', color: 'var(--color-muted)' }}>{t.level}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: 'var(--space-lg)', textAlign: 'center', color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>* Tarifs indicatifs 2025-2026, confirmés lors de l'inscription. Réduction fratrie : -10% (2e enfant), -15% (3e+).</p>
          </div>
        </section>

        {/* BOURSES & AIDES */}
        <section className="page-section page-section--alt" aria-labelledby="bourses-aides">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="bourses-aides" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Bourses & Aides financières</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Plusieurs dispositifs existent pour alléger le coût de la scolarité.</p>
            </div>
            <div className="bourses-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--gap-columns)' }}>
              {bourses.map((b, i) => (
                <article key={i} className="bourse-card card" data-reveal style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
                  <h3 className="bourse-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>{b.title}</h3>
                  <p className="bourse-condition" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-md)' }}>Condition : {b.condition}</p>
                  <p className="bourse-amount" style={{ fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: 'var(--text-2xl)', color: 'var(--color-success)', marginBottom: 'var(--space-lg)' }}>{b.amount}</p>
                  <a href={b.link} className="btn btn--outline" style={{ display: 'inline-block' }}>En savoir plus</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DOSSIER EN LIGNE / CTA */}
        <section className="page-cta" aria-labelledby="cta-inscription">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-inscription" className="page-cta-title">Prêt à commencer ?</h2>
            <p className="page-cta-text">Remplissez le formulaire de pré-inscription en 5 minutes. Nous vous recontactons sous 48h pour convenir d'un entretien.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/contact?subject=inscription" className="btn btn--primary">
                Pré-inscription en ligne
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/contact" className="btn btn--outline">
                Poser une question
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
            <p style={{ marginTop: 'var(--space-lg)', textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>Besoin d'aide ? Appelez le secrétariat au <a href="tel:+33123456789" style={{ color: 'var(--color-accent)', fontWeight: '500' }}>01 23 45 67 89</a> (lun-ven 8h-17h).</p>
          </div>
        </section>
      </main>
    </>
  );
}