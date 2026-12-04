import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mot du directeur — Collège Saint-Jean',
  description: "Le mot complet de Jean-Marc Dubois, directeur du Collège Saint-Jean : excellence éducative, valeurs humaines et ambition pour chaque élève.",
};

export default function MotDuDirecteurPage() {
  return (
    <>
      <header className="nav" role="banner">
        <div className="container nav-inner">
          <a href="/" className="wordmark" aria-label="Collège Saint-Jean — Accueil">
            <img
              className="wordmark-logo"
              src="/images/logo-ecole-saint-jean.png"
              alt=""
              aria-hidden="true"
              width="44"
              height="44"
            />
            <span>Collège Saint-Jean</span>
          </a>
          <div className="nav-actions">
            <a href="/#directeur" className="btn btn--secondary">Retour à l'accueil</a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="section director-welcome" aria-labelledby="director-title">
          <div className="container">
            <div className="director-grid grid-12">
              <div className="director-text is-visible">
                <h1 id="director-title" className="section-head">Mot du directeur</h1>
                <div className="director-content">
                  <p className="director-quote">Bienvenue au Collège Saint-Jean. Ici, l'excellence ne se mesure pas seulement aux résultats, mais à la personne que chaque élève devient.</p>
                  <p>Depuis plus de cinquante ans, notre établissement accompagne les jeunes dans une démarche éducative globale : transmission des savoirs, développement de l'esprit critique, éducation à la citoyenneté et ouverture au monde. Chaque jour, nos équipes s'engagent pour que chaque élève progresse à son rythme, dans un cadre à la fois bienveillant et exigeant.</p>
                  <p>Notre conviction est simple : la réussite scolaire va de pair avec l'épanouissement personnel. C'est pourquoi nous cultivons au quotidien des valeurs fortes — le respect, la responsabilité, la curiosité et la solidarité — qui font du Collège Saint-Jean bien plus qu'un lieu d'apprentissage : une véritable communauté.</p>
                  <p>Aux familles qui nous font confiance, je veux dire ceci : nous sommes à vos côtés. L'école et la famille avancent ensemble, main dans la main, pour offrir à chaque élève les clés de sa réussite personnelle et collective.</p>
                  <p>Bienvenue à toutes et à tous. Que cette année scolaire soit riche en découvertes, en progrès et en fiertés partagées.</p>
                  <div className="director-signature-wrap">
                    <img className="director-signature-img" src="/images/directeur.jpg" alt="" aria-hidden="true" width="56" height="56" loading="lazy" />
                    <div className="director-signature-text">
                      <cite className="director-signature-name">Jean-Marc Dubois</cite>
                      <span className="director-signature-role">Directeur du Collège Saint-Jean</span>
                    </div>
                  </div>
                  <a href="/#directeur" className="director-readmore">Retour à l'accueil</a>
                </div>
              </div>
              <div className="director-photo is-visible">
                <div className="frame grained">
                  <img src="/images/directeur.jpg" alt="Jean-Marc Dubois, Directeur du Collège Saint-Jean" width="600" height="720" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
