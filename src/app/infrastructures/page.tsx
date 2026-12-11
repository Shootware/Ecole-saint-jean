import type { Metadata } from 'next';
import Image from 'next/image';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Infrastructures — Collège Saint-Jean',
  description: 'Découvrez les infrastructures du Collège Saint-Jean : salles de classe numériques, laboratoires scientifiques, CDI, gymnase, espaces artistiques, cour et espaces verts.',
};

const infrastructures = [
  {
    id: 'salles-classe',
    title: 'Salles de classe numériques',
    description: '24 salles équipées de vidéoprojecteurs interactifs (VPI), postes enseignants, connexion très haut débit. Mobilier modulable pour travail collaboratif.',
    image: '/images/eleve-classe.webp',
    alt: 'Salle de classe avec VPI et élèves',
    features: ['VPI interactif', 'Poste enseignant', 'Très haut débit', 'Mobilier modulable'],
  },
  {
    id: 'laboratoires',
    title: 'Laboratoires scientifiques',
    description: '3 laboratoires (Physique-Chimie, SVT, Technologie) aux normes sécurité. Paillasses équipées, matériel d\'expérimentation complet, hottes aspirantes.',
    image: '/images/eleve-laboratoire.webp',
    alt: 'Élèves en manipulation au laboratoire',
    features: ['3 labs spécialisés', 'Normes sécurité', 'Matériel complet', 'Hottes aspirantes'],
  },
  {
    id: 'cdi',
    title: 'Centre de Documentation (CDI)',
    description: 'Espace de 200m² : 12 000 ouvrages, 30 postes informatiques, espaces de lecture silencieuse, salle de travail en groupe, fonds numériques (Europresse, Universalis).',
    image: '/images/bibliotheque.webp',
    alt: 'Intérieur du CDI avec élèves en lecture',
    features: ['12 000 ouvrages', '30 postes info', 'Espaces silencieux', 'Ressources numériques'],
  },
  {
    id: 'gymnase',
    title: 'Gymnase & Installations sportives',
    description: 'Gymnase 600m² (hand, basket, volley, badminton), mur d\'escalade, dojo arts martiaux, vestiaires rénovés. Accès stade municipal attenant pour athlétisme.',
    image: '/images/eleve-college.webp',
    alt: 'Gymnase lors d\'un cours d\'EPS',
    features: ['600m² gymnase', 'Mur escalade', 'Dojo', 'Stade attenant'],
  },
  {
    id: 'artistique',
    title: 'Espaces artistiques',
    description: 'Salle de musique insonorisée (piano, percussions, sono), salle d\'arts plastiques (évier, séchoirs, stock), auditorium 120 places pour spectacles et conférences.',
    image: '/images/informatique.webp',
    alt: 'Salle d\'arts plastiques en activité',
    features: ['Salle musique', 'Salle arts plastiques', 'Auditorium 120 pl.', 'Matériel spécialisé'],
  },
  {
    id: 'numerique',
    title: 'Salles informatiques & Innovation',
    description: '2 salles TP info (30 postes chacune), FabLab (imprimantes 3D, découpe laser, Arduino), salle média (montage vidéo, radio web). WiFi 6 sur tout l\'établissement.',
    image: '/images/informatique-2.webp',
    alt: 'Élèves en salle informatique / FabLab',
    features: ['60 postes info', 'FabLab équipé', 'Salle média', 'WiFi 6 campus'],
  },
  {
    id: 'vie-scolaire',
    title: 'Vie scolaire & Restauration',
    description: 'Espace vie scolaire (CPE, surveillants, infirmerie, psychologue), self-service 300 couverts (menus équilibrés, circuits courts), salle de détente élèves, foyer MDL.',
    image: '/images/eleve-classe-2.webp',
    alt: 'Espace vie scolaire et cantine',
    features: ['Infirmerie sur site', 'Psychologue', 'Self 300 couverts', 'Foyer MDL'],
  },
  {
    id: 'exterieurs',
    title: 'Cour & Espaces verts',
    description: 'Cour de récréation 1500m² (zones ombraigées, jeux, terrain multisports), jardin pédagogique (potager, compost, ruches), préau couvert, accès PMR total.',
    image: '/images/saintjeanvueglobale.webp',
    alt: 'Vue aérienne du collège avec cour et espaces verts',
    features: ['1500m² cour', 'Jardin pédagogique', 'Préau couvert', 'Accessibilité PMR'],
  },
];

export default function InfrastructuresPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="infra-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Infrastructures</span>
                </li>
              </ol>
            </nav>
            <h1 id="infra-hero-title" className="page-hero-title" data-reveal>Nos <em>infrastructures</em></h1>
            <p className="page-hero-lead lead" data-reveal>Des équipements modernes au service de la réussite : laboratoires, CDI, gymnase, FabLab, espaces artistiques et vie scolaire sur un campus de 2 hectares.</p>
          </div>
        </section>

        {/* GRILLE DÉTAILLÉE - 8 cartes */}
        <section className="infra-grid-section" aria-labelledby="infra-grid-title">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="infra-grid-title" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Équipements par domaine</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Chaque espace est pensé pour favoriser l'apprentissage, la créativité et le bien-être.</p>
            </div>
            <div className="infra-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--gap-columns)' }}>
              {infrastructures.map((infra) => (
                <article key={infra.id} className="infra-card card" data-reveal style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '420px' }}>
                  <div className="infra-image" style={{ aspectRatio: '16/9', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', overflow: 'hidden', background: 'var(--color-muted-light)' }}>
                    <Image
                      src={infra.image}
                      alt={infra.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="infra-img"
                      style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    />
                  </div>
                  <div className="infra-content" style={{ padding: 'var(--space-lg)' }}>
                    <h3 className="infra-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>{infra.title}</h3>
                    <p className="infra-desc" style={{ color: 'var(--color-muted)', lineHeight: '1.7', marginBottom: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>{infra.description}</p>
                    <ul className="infra-features" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs) var(--space-sm)' }}>
                      {infra.features.map((f, i) => (
                        <li key={i} style={{ background: 'var(--color-accent-soft)', color: 'var(--color-accent)', padding: 'var(--space-xs) var(--space-sm)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: '500' }}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VISITE VIRTUELLE / PLAN */}
        <section className="page-section page-section--alt" aria-labelledby="plan-acces">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="plan-acces" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Visite virtuelle & Plan d'accès</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Découvrez notre établissement comme si vous y étiez.</p>
            </div>
            <div className="virtual-tour" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-columns)', alignItems: 'start' }}>
              <div className="virtual-tour-card card" data-reveal style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
                <div style={{ fontSize: '4rem', marginBottom: 'var(--space-lg)' }}>🎥</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-md)', color: 'var(--color-ink)' }}>Visite 360°</h3>
                <p style={{ color: 'var(--color-muted)', marginBottom: 'var(--space-xl)', lineHeight: '1.7' }}>Parcourez les couloirs, entrez dans les salles, visitez le CDI et le gymnase en immersion totale.</p>
                <button className="btn btn--primary" style={{ cursor: 'not-allowed' }} disabled>Bientôt disponible</button>
              </div>
              <div className="virtual-tour-card card" data-reveal style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
                <div style={{ fontSize: '4rem', marginBottom: 'var(--space-lg)' }}>🗺️</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-md)', color: 'var(--color-ink)' }}>Plan interactif</h3>
                <p style={{ color: 'var(--color-muted)', marginBottom: 'var(--space-xl)', lineHeight: '1.7' }}>Localisez chaque bâtiment, salle, espace de vie. Filtrez par niveau, domaine, accessibilité.</p>
                <button className="btn btn--outline" style={{ cursor: 'not-allowed' }} disabled>Bientôt disponible</button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="page-cta" aria-labelledby="cta-infrastructures">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="cta-infrastructures" className="page-cta-title">Envie de voir par vous-même ?</h2>
            <p className="page-cta-text">Venez visiter nos locaux lors de nos journées portes ouvertes ou sur rendez-vous.</p>
            <div className="page-cta-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/actualites" className="btn btn--primary">
                Prochaines JPO
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="/contact" className="btn btn--outline">
                Prendre RDV
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}