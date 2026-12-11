import type { Metadata } from 'next';
import Image from 'next/image';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Actualités — Collège Saint-Jean',
  description: 'Restez informé de la vie du Collège Saint-Jean : événements, sorties pédagogiques, résultats, vie associative, calendrier des fêtes et rencontres.',
};

const actualites = [
  {
    id: 'rentree-2024',
    category: 'Vie de l\'établissement',
    date: '2 septembre 2024',
    title: 'Rentrée 2024 : 620 élèves accueillis dans la joie',
    excerpt: 'Une rentrée sous le signe de la sérénité. Nouvelles classes, nouveaux visages, mêmes valeurs. Le directeur présente les axes de l\'année.',
    image: '/images/eleve-classe.webp',
    alt: 'Élèves dans la cour à la rentrée',
    featured: true,
  },
  {
    id: 'jpo-2024',
    category: 'Portes ouvertes',
    date: '15 octobre 2024',
    title: 'Journées Portes Ouvertes : 14 et 16 novembre 2024',
    excerpt: 'Venez découvrir nos locaux, rencontrer les équipes et échanger avec nos élèves ambassadeurs. Inscriptions sur place pour 2025-2026.',
    image: '/images/saintjeanvueglobale.webp',
    alt: 'Vue du collège pour JPO',
    featured: true,
  },
  {
    id: 'cambridge-2024',
    category: 'Résultats & Réussite',
    date: '28 juin 2024',
    title: 'Cambridge English : 100% de réussite au B2 First',
    excerpt: 'Tous nos élèves de 3e section européenne ont obtenu la certification B2 First (niveau B2 CECRL). Une fierté pour l\'équipe langues.',
    image: '/images/informatique.webp',
    alt: 'Élèves recevant leurs certificats Cambridge',
    featured: false,
  },
  {
    id: 'sortie-svt',
    category: 'Sorties pédagogiques',
    date: '12 mai 2024',
    title: 'Sortie SVT 4e : Réserve naturelle de la Haute-Chaîne',
    excerpt: 'Observation de la biodiversité alpine, relevés géologiques, initiation à la méthode scientifique sur le terrain. 3 jours d\'immersion.',
    image: '/images/eleve-laboratoire.webp',
    alt: 'Élèves en sortie géologie',
    featured: false,
  },
  {
    id: 'concert-noel',
    category: 'Vie artistique',
    date: '20 décembre 2023',
    title: 'Concert de Noël : 300 spectateurs, 80 jeunes artistes',
    excerpt: 'Chorale, option musique, théâtre et danse réunis pour un spectacle féerique. Collecte au profit de l\'association "Enfants du Monde".',
    image: '/images/eleve-classe-2.webp',
    alt: 'Scène du concert de Noël',
    featured: false,
  },
  {
    id: 'brevet-2024',
    category: 'Résultats & Réussite',
    date: '8 juillet 2024',
    title: 'Brevet 2024 : 98% de réussite, 72% de mentions',
    excerpt: 'Résultats excellents : 42% Très Bien, 20% Bien, 10% Assez Bien. Tous nos élèves de 3e sont orientés vers la voie de leur choix.',
    image: '/images/bibliotheque.webp',
    alt: 'Élèves consultent les résultats du brevet',
    featured: true,
  },
  {
    id: 'eco-delegues',
    category: 'Engagement citoyen',
    date: '18 mars 2024',
    title: 'Éco-délégués : labellisation E3D niveau Expert',
    excerpt: 'Le collège obtient le label E3D (Établissement en Démarche de Développement Durable) niveau Expert. Potager, compost, ruches, mobilité douce.',
    image: '/images/eleve-college.webp',
    alt: 'Éco-délégués au jardin pédagogique',
    featured: false,
  },
  {
    id: 'forum-metiers',
    category: 'Orientation',
    date: '25 janvier 2024',
    title: 'Forum des Métiers : 40 professionnels, 150 élèves de 3e',
    excerpt: 'Rencontres avec anciens élèves, parents, partenaires. Tables rondes, ateliers CV, simulation d\'entretiens. Préparation concrète post-3e.',
    image: '/images/informatique-2.webp',
    alt: 'Forum des métiers dans le gymnase',
    featured: false,
  },
];

export default function ActualitesPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="actu-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Actualités</span>
                </li>
              </ol>
            </nav>
            <h1 id="actu-hero-title" className="page-hero-title" data-reveal>Nos <em>actualités</em></h1>
            <p className="page-hero-lead lead" data-reveal>Vie de l'établissement, résultats, sorties, événements culturels, engagement citoyen : suivez l'actualité du Collège Saint-Jean au fil de l'année.</p>
          </div>
        </section>

        {/* ACTUALITÉS À LA UNE (featured) */}
        <section className="page-section" aria-labelledby="actu-une">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="actu-une" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>À la une</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Les temps forts de l'année à ne pas manquer.</p>
            </div>
            <div className="featured-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--gap-columns)' }}>
              {actualites.filter(a => a.featured).map((actu) => (
                <article key={actu.id} className="actu-card card actu-card--featured" data-reveal style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '460px' }}>
                  <div className="actu-image" style={{ aspectRatio: '16/9', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0', overflow: 'hidden', background: 'var(--color-muted-light)', position: 'relative' }}>
                    <Image
                      src={actu.image}
                      alt={actu.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="actu-img"
                      style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                    />
                    <span className="actu-category" style={{ position: 'absolute', top: 'var(--space-md)', left: 'var(--space-md)', background: 'var(--color-accent)', color: 'var(--color-accent-ink)', padding: 'var(--space-xs) var(--space-sm)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{actu.category}</span>
                  </div>
                  <div className="actu-content" style={{ padding: 'var(--space-lg)' }}>
                    <time className="actu-date" style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'var(--color-muted)', marginBottom: 'var(--space-sm)' }} dateTime={actu.id}>{actu.date}</time>
                    <h3 className="actu-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)', lineHeight: '1.3' }}>{actu.title}</h3>
                    <p className="actu-excerpt" style={{ color: 'var(--color-muted)', lineHeight: '1.7', fontSize: 'var(--text-sm)' }}>{actu.excerpt}</p>
                  </div>
                  <div className="actu-footer" style={{ padding: '0 var(--space-lg) var(--space-lg)', borderTop: '1px solid var(--color-border)', marginTop: 'auto' }}>
                    <a href={`/actualites/${actu.id}`} className="actu-link btn btn--ghost" style={{ fontSize: 'var(--text-sm)', fontWeight: '500' }}>
                      Lire la suite
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: 'var(--space-xs)', verticalAlign: 'middle' }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TOUTES LES ACTUALITÉS */}
        <section className="page-section page-section--alt" aria-labelledby="actu-toutes">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)' }}>
              <h2 id="actu-toutes" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Toutes les actualités</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Fil chronologique complet de la vie du collège.</p>
            </div>
            <div className="actu-list" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              {actualites.filter(a => !a.featured).map((actu) => (
                <article key={actu.id} className="actu-card card actu-card--list" data-reveal style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 'var(--space-lg)', alignItems: 'start' }}>
                  <div className="actu-image" style={{ aspectRatio: '4/3', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--color-muted-light)', flexShrink: 0 }}>
                    <Image
                      src={actu.image}
                      alt={actu.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className="actu-img"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="actu-content" style={{ padding: 'var(--space-md) 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div className="actu-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', marginBottom: 'var(--space-sm)', alignItems: 'center' }}>
                      <span className="actu-category" style={{ background: 'var(--color-accent-soft)', color: 'var(--color-accent)', padding: 'var(--space-xs) var(--space-sm)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: '600', textTransform: 'uppercase' }}>{actu.category}</span>
                      <time className="actu-date" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }} dateTime={actu.id}>{actu.date}</time>
                    </div>
                    <h3 className="actu-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>{actu.title}</h3>
                    <p className="actu-excerpt" style={{ color: 'var(--color-muted)', lineHeight: '1.7', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-md)', flex: 1 }}>{actu.excerpt}</p>
                    <a href={`/actualites/${actu.id}`} className="actu-link btn btn--ghost" style={{ alignSelf: 'flex-start', fontSize: 'var(--text-sm)', fontWeight: '500' }}>
                      Lire la suite
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: 'var(--space-xs)', verticalAlign: 'middle' }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER / ABONNEMENT */}
        <section className="page-cta page-cta--newsletter" aria-labelledby="newsletter-title">
          <div className="container page-cta-inner" data-reveal>
            <h2 id="newsletter-title" className="page-cta-title">Ne manquez rien</h2>
            <p className="page-cta-text">Recevez nos actualités directement dans votre boîte mail chaque mois.</p>
            <form className="newsletter-form" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-md)', justifyContent: 'center', marginTop: 'var(--space-xl)', maxWidth: '480px', width: '100%' }}>
              <label htmlFor="email-newsletter" className="visually-hidden">Votre email</label>
              <input type="email" id="email-newsletter" name="email" placeholder="votre@email.fr" required autoComplete="email" className="form-input" style={{ flex: 1, minWidth: '240px', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }} />
              <button type="submit" className="btn btn--primary" style={{ whiteSpace: 'nowrap' }}>
                S'abonner
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: 'var(--space-xs)' }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </form>
            <p className="newsletter-note" style={{ marginTop: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--color-muted)', textAlign: 'center' }}>Aucun spam, désinscription en 1 clic. <a href="/mentions-legales" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>Politique de confidentialité</a>.</p>
          </div>
        </section>
      </main>
    </>
  );
}