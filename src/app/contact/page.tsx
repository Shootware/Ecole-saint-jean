import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Contact — Collège Saint-Jean',
  description: 'Contactez le Collège Saint-Jean : formulaire en ligne, adresse, téléphone, email, plan d\'accès, horaires d\'ouverture. Secrétariat ouvert lun-ven 8h-17h.',
};

const contacts = [
  {
    title: 'Secrétariat général',
    phone: '01 23 45 67 89',
    email: 'secretariat@college-saint-jean.fr',
    hours: 'Lun-Ven : 8h00 – 17h00\nSam : 9h00 – 12h00 (sur RDV)',
    icon: '📞',
    color: 'var(--color-accent)',
  },
  {
    title: 'Direction / Admissions',
    phone: '01 23 45 67 90',
    email: 'direction@college-saint-jean.fr',
    hours: 'Lun-Ven : 9h00 – 12h00 / 14h00 – 17h00\nSur rendez-vous uniquement',
    icon: '🏢',
    color: 'var(--color-success)',
  },
  {
    title: 'Vie scolaire / CPE',
    phone: '01 23 45 67 91',
    email: 'viescolaire@college-saint-jean.fr',
    hours: 'Lun-Ven : 8h00 – 16h30\nDisponible pour urgences',
    icon: '👥',
    color: 'var(--color-warning)',
  },
  {
    title: 'Restauration / Intendance',
    phone: '01 23 45 67 92',
    email: 'restauration@college-saint-jean.fr',
    hours: 'Lun-Ven : 7h30 – 14h00',
    icon: '🍽️',
    color: 'var(--color-info)',
  },
];

const address = {
  street: '15 Rue Saint-Jean',
  postal: '75005 Paris',
  country: 'France',
  mapsUrl: 'https://maps.app.goo.gl/example',
};

const transports = [
  { icon: '🚇', label: 'Métro', lines: 'Ligne 10 (Cluny – La Sorbonne), Ligne 4 (Saint-Michel)', walk: '5 min à pied' },
  { icon: '🚌', label: 'Bus', lines: '21, 27, 38, 63, 85, 86, 87', walk: 'Arrêt "Saint-Jean" devant l\'établissement' },
  { icon: '🚲', label: 'Vélo', lines: 'Pistes cyclables Bd Saint-Michel / Bd Saint-Germain', walk: 'Station Vélib\' à 100m' },
  { icon: '🚗', label: 'Voiture', lines: 'Parking public "Saint-Michel" (200m)', walk: 'Zone bleue rue Saint-Jean' },
];

export default function ContactPage() {
  return (
    <>
      <SimpleNav />

      <main id="main-content">
        {/* HERO */}
        <section className="page-hero" aria-labelledby="contact-hero-title">
          <div className="container">
            <nav className="breadcrumb" aria-label="Fil d'Ariane" style={{ marginBottom: 'var(--space-lg)' }}>
              <ol className="breadcrumb__list" style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap', listStyle: 'none', padding: 0, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                <li className="breadcrumb__item">
                  <a href="/" className="breadcrumb__link" style={{ color: 'inherit', textDecoration: 'none' }}>Accueil</a>
                  <span className="breadcrumb__separator" aria-hidden="true">/</span>
                </li>
                <li className="breadcrumb__item">
                  <span className="breadcrumb__current" aria-current="page">Contact</span>
                </li>
              </ol>
            </nav>
            <h1 id="contact-hero-title" className="page-hero-title" data-reveal>Nous <em>contacter</em></h1>
            <p className="page-hero-lead lead" data-reveal>Une question ? Une visite ? Une inscription ? Notre équipe est à votre écoute. Réponse sous 48h ouvrées.</p>
          </div>
        </section>

        {/* COORDONNÉES PRINCIPALES */}
        <section className="page-section" aria-labelledby="coordonnees">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="coordonnees" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Nos coordonnées</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Quatre services pour répondre à toutes vos demandes.</p>
            </div>
            <div className="contacts-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--gap-columns)' }}>
              {contacts.map((c, i) => (
                <article key={i} className="contact-card card" data-reveal style={{ padding: 'var(--space-xl)', borderLeft: `4px solid ${c.color}` }}>
                  <div className="contact-icon" style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>{c.icon}</div>
                  <h3 className="contact-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)' }}>{c.title}</h3>
                  <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', marginBottom: 'var(--space-md)' }}>
                    <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="contact-phone" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', color: c.color, textDecoration: 'none' }}>{c.phone}</a>
                    <a href={`mailto:${c.email}`} className="contact-email" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', textDecoration: 'none' }}>{c.email}</a>
                  </div>
                  <div className="contact-hours" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', lineHeight: '1.7', whiteSpace: 'pre-line', background: 'var(--color-muted-light)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)' }}>{c.hours}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ADRESSE & ACCÈS */}
        <section className="page-section page-section--alt" aria-labelledby="acces">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="acces" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Adresse & Accès</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Au cœur du Quartier Latin, facilement accessible en transports en commun.</p>
            </div>
            <div className="address-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap-columns)', alignItems: 'start' }}>
              <div className="address-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <h3 className="address-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-lg)', color: 'var(--color-ink)' }}>Adresse postale</h3>
                <address style={{ fontStyle: 'normal', lineHeight: '1.8', color: 'var(--color-ink)' }}>
                  <strong>Collège Saint-Jean</strong><br />
                  {address.street}<br />
                  {address.postal} {address.country}
                </address>
                <div style={{ marginTop: 'var(--space-xl)', paddingTop: 'var(--space-xl)', borderTop: '1px solid var(--color-border)' }}>
                  <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    Ouvrir dans Google Maps
                  </a>
                </div>
              </div>
              <div className="transports-card card" data-reveal style={{ padding: 'var(--space-xl)' }}>
                <h3 className="address-title" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-lg)', color: 'var(--color-ink)' }}>Venir en transports</h3>
                <ul className="transports-list" style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                  {transports.map((t, i) => (
                    <li key={i} style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>{t.icon}</span>
                      <div>
                        <p style={{ fontWeight: '500', color: 'var(--color-ink)', marginBottom: 'var(--space-xs)' }}>{t.label}</p>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-muted)', marginBottom: 'var(--space-xs)' }}>{t.lines}</p>
                        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: '500' }}>{t.walk}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FORMULAIRE DE CONTACT */}
        <section className="page-section" aria-labelledby="formulaire-contact">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="formulaire-contact" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Nous écrire</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Remplissez le formulaire, nous vous répondrons dans les meilleurs délais.</p>
            </div>
            <form className="contact-form card" data-reveal style={{ maxWidth: '720px', margin: '0 auto', padding: 'var(--space-2xl)' }}>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap-columns)', marginBottom: 'var(--space-lg)' }}>
                <div className="form-group">
                  <label htmlFor="contact-civilite" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Civilité</label>
                  <select id="contact-civilite" name="civilite" autoComplete="honorific-prefix" className="form-select" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }}>
                    <option value="">— Choisir —</option>
                    <option value="mr">Monsieur</option>
                    <option value="mme">Madame</option>
                    <option value="mlle">Mademoiselle</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-sujet" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Sujet</label>
                  <select id="contact-sujet" name="sujet" autoComplete="off" className="form-select" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }}>
                    <option value="">— Choisir —</option>
                    <option value="inscription">Inscription / Admission</option>
                    <option value="visite">Demande de visite / RDV</option>
                    <option value="pedagogie">Question pédagogique</option>
                    <option value="vie-scolaire">Vie scolaire / Absence</option>
                    <option value="restauration">Restauration / Menus</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap-columns)', marginBottom: 'var(--space-lg)' }}>
                <div className="form-group">
                  <label htmlFor="contact-nom" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Nom <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <input type="text" id="contact-nom" name="nom" required autoComplete="family-name" className="form-input" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }} />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-prenom" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Prénom <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <input type="text" id="contact-prenom" name="prenom" required autoComplete="given-name" className="form-input" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }} />
                </div>
              </div>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--gap-columns)', marginBottom: 'var(--space-lg)' }}>
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Email <span style={{ color: 'var(--color-error)' }}>*</span></label>
                  <input type="email" id="contact-email" name="email" required autoComplete="email" className="form-input" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }} />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-telephone" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Téléphone</label>
                  <input type="tel" id="contact-telephone" name="telephone" autoComplete="tel" className="form-input" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)' }} />
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 'var(--space-lg)' }}>
                <label htmlFor="contact-message" className="form-label" style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: '500', fontSize: 'var(--text-sm)', color: 'var(--color-ink)' }}>Message <span style={{ color: 'var(--color-error)' }}>*</span></label>
                <textarea id="contact-message" name="message" rows={6} required className="form-textarea" style={{ width: '100%', padding: 'var(--space-sm) var(--space-md)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-base)', background: 'var(--color-surface)', color: 'var(--color-ink)', fontFamily: 'inherit', resize: 'vertical', minHeight: '140px' }}></textarea>
              </div>
              <div className="form-group" style={{ marginBottom: 'var(--space-lg)' }}>
                <label className="form-checkbox" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-sm)', cursor: 'pointer', fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  <input type="checkbox" name="rgpd" required style={{ marginTop: '2px', accentColor: 'var(--color-accent)', width: '18px', height: '18px' }} />
                  <span>J'accepte que mes données soient utilisées pour traiter ma demande <a href="/mentions-legales" style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>Conformément à la politique de confidentialité</a>.</span>
                </label>
              </div>
              <button type="submit" className="btn btn--primary" style={{ width: '100%', padding: 'var(--space-md)', fontSize: 'var(--text-lg)' }}>
                Envoyer le message
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: 'var(--space-xs)' }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <p style={{ marginTop: 'var(--space-md)', textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--color-muted)' }}>Les champs marqués <span style={{ color: 'var(--color-error)' }}>*</span> sont obligatoires. Réponse sous 48h ouvrées.</p>
            </form>
          </div>
        </section>

        {/* FAQ RAPIDE */}
        <section className="page-section page-section--alt" aria-labelledby="faq-contact">
          <div className="container">
            <div className="section-intro" data-reveal style={{ maxWidth: '70ch', marginBottom: 'var(--space-2xl)', textAlign: 'center' }}>
              <h2 id="faq-contact" className="section-head" style={{ marginBottom: 'var(--space-md)' }}>Questions fréquentes</h2>
              <p className="lead" style={{ color: 'var(--color-muted)' }}>Trouvez vite une réponse sans attendre.</p>
            </div>
            <div className="faq-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--gap-columns)', maxWidth: '1000px', margin: '0 auto' }}>
              {[
                { q: 'Comment inscrire mon enfant ?', a: 'Tout se passe sur la page <a href="/inscription" style={{ color: "var(--color-accent)" }}>Inscription</a> : calendrier, dossier, tarifs, bourses. Pré-inscription en ligne en 5 min.' },
                { q: 'Quels sont les horaires du secrétariat ?', a: 'Lundi-vendredi 8h-17h sans interruption. Samedi 9h-12h sur rendez-vous uniquement. Fermé pendant les vacances scolaires (sauf rentrée).' },
                { q: 'Y a-t-il une cantine ?', a: 'Oui, self-service 300 couverts, menus équilibrés (circuits courts, bio 30%). Tarif : 4,90€/repas facturé au réel. Inscription annuelle ou occasionnelle.' },
                { q: 'Le collège est-il accessible PMR ?', a: 'Oui, accès total : ascenseur, rampes, sanitaires adaptés, places de parking réservées. Accompagnement personnalisé si besoin.' },
                { q: 'Proposez-vous des bourses ?', a: 'Bourse nationale (CAF), fonds social collégien, aide au mérite. Voir page <a href="/inscription#bourses" style={{ color: "var(--color-accent)" }}>Inscription > Bourses</a>. Dossier à déposer au secrétariat.' },
                { q: 'Comment signaler une absence ?', a: 'Appelez la vie scolaire au 01 23 45 67 91 avant 8h30 ou envoyez un email à viescolaire@college-saint-jean.fr. Justificatif à fournir sous 48h.' },
              ].map((faq, i) => (
                <article key={i} className="faq-card card" data-reveal style={{ padding: 'var(--space-lg)' }}>
                  <h3 className="faq-question" style={{ fontFamily: 'var(--font-display)', fontWeight: '600', fontSize: 'var(--text-base)', marginBottom: 'var(--space-sm)', color: 'var(--color-ink)', lineHeight: '1.4' }}>{faq.q}</h3>
                  <p className="faq-answer" style={{ color: 'var(--color-muted)', fontSize: 'var(--text-sm)', lineHeight: '1.7' }} dangerouslySetInnerHTML={{ __html: faq.a }} />
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}