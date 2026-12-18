import type { Metadata } from 'next';
import Link from 'next/link';
import MainNav from '@/components/MainNav';

export const metadata: Metadata = {
  title: 'Visite sur rendez-vous — Collège Saint-Jean',
  description: 'Organisez une visite du Collège Saint-Jean sur rendez-vous.',
};

export default function VisitePage() {
  return (
    <>
      <MainNav />
      <main id="main-content">
        <section className="section page-hero">
          <div className="container">
            <p className="eyebrow">Admission</p>
            <h1>Visite sur rendez-vous</h1>
            <p className="lead">
              Découvrez nos locaux, échangez avec notre équipe et posez toutes vos
              questions avant l&apos;inscription.
            </p>
            <Link href="/contact" className="btn btn--primary">
              Demander un rendez-vous
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
