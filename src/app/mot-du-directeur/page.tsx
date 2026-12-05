import type { Metadata } from 'next';
import SimpleNav from '@/components/SimpleNav';

export const metadata: Metadata = {
  title: 'Mot du directeur — Collège Saint-Jean',
  description: "Le mot complet de Jean-Marc Dubois, directeur du Collège Saint-Jean : excellence éducative, valeurs humaines et ambition pour chaque élève.",
};

export default function MotDuDirecteurPage() {
  return (
    <>
      <SimpleNav />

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
        <section id="biographie" className="section bio-section" aria-labelledby="bio-title">
          <div className="container">
            <h2 id="bio-title" className="section-head" data-flow is-visible>Biographie</h2>
            <div className="bio-body">
              <p className="lead">Jean-Marc Dubois a consacré plus de trente ans de sa vie à l'enseignement et à la direction d'établissements scolaires.</p>
              <p>Né en 1968, agrégé d'histoire-géographie, il débute comme professeur de lycée avant de rejoindre l'équipe de direction. Père de trois enfants, il a fait de l'accompagnement personnalisé de chaque élève le fil conducteur de son action, convaincu que l'école doit être un lieu d'épanouissement autant que d'exigence.</p>
              <p>Après sept ans comme proviseur adjoint en région parisienne, il est nommé directeur du Collège Saint-Jean en 2012. Depuis, il a porté de nombreux projets : classes européennes, espace numérique, partenariats culturels et actions de solidarité avec des associations locales.</p>
            </div>
          </div>
        </section>

        <section id="parcours" className="section bio-section bio-section--alt" aria-labelledby="parcours-title">
          <div className="container">
            <h2 id="parcours-title" className="section-head" data-flow is-visible>Parcours</h2>
            <ol className="timeline">
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">1990</span>
                <p className="timeline-text">Obtient l'agrégation d'histoire-géographie et devient professeur au lycée.</p>
              </li>
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">1996</span>
                <p className="timeline-text">Professeur principal, il lance les premiers dispositifs d'accompagnement personnalisé des élèves.</p>
              </li>
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">2005</span>
                <p className="timeline-text">Devient conseiller principal d'éducation (CPE) et pilote la vie scolaire de l'établissement.</p>
              </li>
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">2012</span>
                <p className="timeline-text">Nommé directeur du Collège Saint-Jean, qu'il dirige aujourd'hui avec une équipe de 45 enseignants.</p>
              </li>
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">2016</span>
                <p className="timeline-text">Pilote la rénovation complète des laboratoires et l'ouverture de l'espace numérique.</p>
              </li>
              <li className="timeline-item" data-reveal is-visible>
                <span className="timeline-year">2024</span>
                <p className="timeline-text">Célèbre les 50 ans du collège et ouvre les classes européennes à tous les niveaux.</p>
              </li>
            </ol>
          </div>
        </section>
      </main>
    </>
  );
}
