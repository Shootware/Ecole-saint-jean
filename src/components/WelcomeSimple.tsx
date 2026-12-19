'use client';

import { motion } from 'motion/react';
import { springs } from '@/lib/motion-tokens';
import { useReducedMotion } from 'motion/react';

/**
 * Welcome message — styled like Hero section text
 * Animates on scroll into view (same spring fade-up as Hero, but viewport-triggered)
 */
export default function WelcomeSimple() {
  const reduceMotion = useReducedMotion();

  const transition = reduceMotion
    ? { duration: 0.15 }
    : { ...springs.gentle };

  return (
    <section className="welcome-simple" aria-labelledby="welcome-simple-title">
      <div className="container">
        <motion.div
          className="welcome-badge"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ ...transition, delay: 0.1 }}
        >
          <span className="badge badge--outline">Travail – Discipline – Prière</span>
        </motion.div>

        <motion.h2
          id="welcome-simple-title"
          className="welcome-headline"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ ...transition, delay: 0.2 }}
        >
          <span className="welcome-highlight">Cher visiteur,</span> soyez le bienvenu
          <br />
          <span className="welcome-highlight">sur le site officiel du Collège</span>
        </motion.h2>

        <motion.p
          className="welcome-subtext"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -100px 0px' }}
          transition={{ ...transition, delay: 0.4 }}
        >
          Un lieu d&rsquo;excellence, de partage et d&rsquo;avenir — où chaque élève trouve sa voie.
        </motion.p>
      </div>
    </section>
  );
}