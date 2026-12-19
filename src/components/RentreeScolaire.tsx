'use client';

import '@/app/accueil.css';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from 'motion/react';
import { springs, motionTokens } from '@/lib/motion-tokens';

/**
 * Rentrée scolaire 2026-2027 — innovative info block
 * Not a card grid: single immersive block with visual hierarchy
 * Features: animated accent line, expandable supply lists per niveau (6ème focus)
 * Called from: src/app/page.tsx after WelcomeMessage
 * No existing file serves this purpose
 */
export default function RentreeScolaire() {
  const reduceMotion = useReducedMotion() ?? false;
  const [openNiveau, setOpenNiveau] = useState<string | null>('sixieme');

  const transition = reduceMotion
    ? { duration: motionTokens.duration.instant }
    : { ...springs.gentle, duration: 0.5 };

  const supplyLists = {
    sixieme: [
      { matiere: 'Français', items: ['1 cahier grand format 96 pages (couverture rouge)', '1 cahier petit format 48 pages (exercices)', '1 classeur souple 60 vues', 'Stylos bleu, rouge, vert, crayon à papier, gomme, taille-crayon', 'Surligneur jaune', 'Règle 30 cm, équerre, compas'] },
      { matiere: 'Mathématiques', items: ['1 cahier grand format 96 pages (couverture bleue)', '1 cahier petit format 48 pages (brouillon)', 'Calculatrice collège (type Casio College 2D+)', 'Équerre, compas, rapporteur, règle 30 cm'] },
      { matiere: 'Histoire-Géographie / EMC', items: ['1 cahier grand format 96 pages (couverture jaune)', '1 atlas collège (éd. Nathan ou Hatier)'] },
      { matiere: 'Sciences (SVT / Physique-Chimie / Technologie)', items: ['1 cahier grand format 96 pages (couverture verte)', 'Blouse blanche coton (obligatoire pour manip)'] },
      { matiere: 'Anglais', items: ['1 cahier grand format 96 pages (couverture orange)', '1 cahier vocabulaire petit format 48 pages'] },
      { matiere: 'Allemand / Espagnol (LV2)', items: ['1 cahier grand format 96 pages (couverture violette)', '1 cahier vocabulaire petit format 48 pages'] },
      { matiere: 'Éducation Musicale', items: ['1 cahier petit format 48 pages', 'Flûte traversière (fournie par l\'école)'] },
      { matiere: 'Arts Plastiques', items: ['1 carnet de croquis A4 (papier blanc 120g)', 'Crayons HB, 2B, 4B', 'Gomme, taille-crayon', 'Feutres fins noir', 'Tube colle, ciseaux à bouts ronds'] },
      { matiere: 'EPS', items: ['Tenue de sport complète (short, t-shirt, baskets salle + ext.)', 'Sac de sport', 'Gourde'] },
      { matiere: 'Communs / Vie scolaire', items: ['Agenda collège (fourni à la rentrée)', 'Pochette à rabats pour correspondance', 'Boîte de mouchoirs (pour la classe)', 'Clé USB 8 Go minimum (étiquetée)'] },
    ],
    cinquieme: [
      { matiere: 'Français', items: ['1 cahier grand format 96 pages (couverture rouge)', '1 classeur souple 60 vues', 'Dictionnaire de poche (Larousse/Robert)'] },
      { matiere: 'Mathématiques', items: ['1 cahier grand format 96 pages (couverture bleue)', 'Calculatrice collège', 'Équerre, compas, rapporteur'] },
    ],
    quatrieme: [
      { matiere: 'Français', items: ['1 cahier grand format 96 pages', '1 classeur 60 vues'] },
      { matiere: 'Mathématiques', items: ['1 cahier grand format 96 pages', 'Calculatrice scientifique (type Casio FX-92+)'] },
    ],
    troisieme: [
      { matiere: 'Français', items: ['1 cahier grand format 96 pages', '1 classeur 60 vues', 'Bescherelle (conjugaison)'] },
      { matiere: 'Mathématiques', items: ['1 cahier grand format 96 pages', 'Calculatrice scientifique (mode examen)'] },
    ],
  };

  const niveaux = [
    { id: 'sixieme', label: '6ème', icon: '🌱' },
    { id: 'cinquieme', label: '5ème', icon: '🌿' },
    { id: 'quatrieme', label: '4ème', icon: '🌳' },
    { id: 'troisieme', label: '3ème', icon: '🎓' },
  ];

  return (
    <section className="rentree-scolaire" aria-labelledby="rentree-title">
      <div className="container">
        {/* HEADER BLOCK — distinctive, not a card */}
        <motion.div
          className="rentree-header"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ ...springs.gentle, delay: 0.1 }}
        >
          <div className="rentree-badge">
            <span className="badge-icon" aria-hidden="true">📅</span>
            <span className="badge-text">Rentrée scolaire 2026–2027</span>
          </div>
          <h2 id="rentree-title" className="rentree-headline">
            Préparez la rentrée<br />
            <span className="rentree-highlight">sereinement</span>
          </h2>
          <p className="rentree-lead">
            Tout ce qu&rsquo;il faut savoir — dates clés, fournitures par niveau,
            démarches administratives. Cliquez sur un niveau pour découvrir la liste.
          </p>

          {/* NIVEAU TABS — visual pills */}
          <div className="rentree-tabs" role="tablist" aria-label="Niveau de classe">
            {niveaux.map((niveau, i) => (
              <button
                key={niveau.id}
                role="tab"
                aria-selected={openNiveau === niveau.id}
                aria-controls={`panel-${niveau.id}`}
                id={`tab-${niveau.id}`}
                className={`rentree-tab ${openNiveau === niveau.id ? 'is-active' : ''}`}
                onClick={() => setOpenNiveau(openNiveau === niveau.id ? null : niveau.id)}
                style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}
              >
                <span className="tab-icon" aria-hidden="true">{niveau.icon}</span>
                <span className="tab-label">{niveau.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* CONTENT PANELS — animated height */}
        <AnimatePresence mode="wait">
          {niveaux.map((niveau) => (
            <motion.div
              key={niveau.id}
              id={`panel-${niveau.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${niveau.id}`}
              hidden={openNiveau !== niveau.id}
              className="rentree-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={transition}
            >
              {supplyLists[niveau.id as keyof typeof supplyLists]?.map((matiere, mIndex) => (
                <details key={matiere.matiere} className="rentree-matiere" style={{ '--delay': `${mIndex * 40}ms` } as React.CSSProperties} data-reveal data-direction="bottom">
                  <summary className="rentree-matiere-summary">
                    <span className="matiere-name">{matiere.matiere}</span>
                    <motion.svg
                      className="matiere-chevron"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      animate={{ rotate: openNiveau === niveau.id ? 180 : 0 }}
                      transition={transition}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </motion.svg>
                  </summary>
                  <ul className="rentree-supply-list" role="list">
                    {matiere.items.map((item, sIndex) => (
                      <li key={`${matiere.matiere}-${sIndex}`} className="rentree-supply-item" style={{ '--delay': `${sIndex * 30}ms` } as React.CSSProperties} data-reveal data-direction="bottom">
                        <svg className="supply-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* KEY DATES — bottom accent strip */}
        <motion.div
          className="rentree-dates"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ ...springs.gentle, delay: 0.2 }}
        >
          <h3 className="dates-title">📌 Dates à retenir</h3>
          <ul className="dates-list" role="list">
            <li><strong>Lundi 31 août 2026</strong> — Réunion parents (18h30)</li>
            <li><strong>Mardi 1er septembre 2026</strong> — Rentrée 6ème uniquement (8h30)</li>
            <li><strong>Mercredi 2 septembre 2026</strong> — Rentrée tous niveaux (8h00)</li>
            <li><strong>Vendredi 11 septembre 2026</strong> — Forum des associations</li>
            <li><strong>Samedi 19 septembre 2026</strong> — Journée Portes Ouvertes</li>
          </ul>
          <a href="/inscription" className="btn btn--primary btn--inline">
            Voir la procédure d&rsquo;inscription complète
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}