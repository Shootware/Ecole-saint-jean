import type { Metadata } from 'next';
import Link from 'next/link';
import MainNav from '@/components/MainNav';

export const metadata: Metadata = {
  title: 'FAQ admission — Collège Saint-Jean',
  description: 'Les réponses aux questions fréquentes sur l’admission au Collège Saint-Jean.',
};

const questions = [
  ['Quand inscrire mon enfant ?', 'Les demandes peuvent être déposées toute l’année, sous réserve des places disponibles.'],
  ['Quels documents faut-il fournir ?', 'Préparez les bulletins scolaires, les pièces d’identité et les documents demandés dans le dossier d’inscription.'],
  ['Peut-on visiter le collège ?', 'Oui. Utilisez la page Visite sur rendez-vous pour contacter notre équipe.'],
];

export default function FaqAdmissionPage() {
  return (
    <>
      <MainNav />
      <main id="main-content">
        <section className="section page-hero">
          <div className="container">
            <p className="eyebrow">Admission</p>
            <h1>Questions fréquentes</h1>
            <div className="faq-list">
              {questions.map(([question, answer]) => (
                <article key={question} className="card" style={{ padding: 'var(--space-lg)' }}>
                  <h2 style={{ fontSize: 'var(--text-xl)' }}>{question}</h2>
                  <p>{answer}</p>
                </article>
              ))}
            </div>
            <Link href="/contact" className="btn btn--primary">
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
