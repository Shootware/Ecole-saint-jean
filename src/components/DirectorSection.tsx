'use client';

import Image from 'next/image';

export default function DirectorSection() {
  return (
    <>
      <section id="directeur" className="section director-welcome" aria-labelledby="director-title">
        <div className="container">
          <div className="director-grid grid-12">
            <div className="director-text" id="director-text">
              <h2 id="director-title" className="section-head" data-flow>Mot du directeur</h2>
              <div className="director-content">
                <p className="director-quote">Bienvenue au Collège Saint-Jean. Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient.</p>
                <p>Notre établissement accompagne les jeunes depuis plus de 50 ans dans une démarche éducative globale : transmission des savoirs, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde.</p>
                <p>Chaque membre de notre communauté — enseignants, personnels, familles — partage cette ambition : offrir à chaque élève les clés de sa réussite personnelle et collective.</p>
                <div className="director-signature-wrap">
                  <Image className="director-signature-img" src="/images/directeur.webp" alt="" aria-hidden="true" width={56} height={56} loading="lazy" />
                  <div className="director-signature-text">
                    <cite className="director-signature-name">Jean-Marc Dubois</cite>
                    <span className="director-signature-role">Directeur du Collège Saint-Jean</span>
                  </div>
                </div>
                <a href="/mot-du-directeur" className="director-cta">Lire le mot complet du directeur</a>
              </div>
            </div>
            <div className="director-photo" id="director-photo">
              <div className="frame grained" data-slot="director" data-alt="Portrait du directeur Jean-Marc Dubois">
                <Image src="/images/directeur.webp" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width={600} height={720} priority sizes="(max-width: 600px) 100vw, (max-width: 900px) 100vw, (max-width: 1100px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}