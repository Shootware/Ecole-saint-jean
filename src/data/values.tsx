/**
 * Valeurs officielles du Collège Saint-Jean
 * Source unique de vérité — alignée sur la devise : « Travail – Discipline – Prière »
 */
export interface Value {
  name: string;
  text: string;
  icon: React.ReactNode;
}

export const iconProps = {
  viewBox: '0 0 24 24',
  width: 26,
  height: 26,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

// Les 6 valeurs fondamentales (devise + 3 valeurs transversales)
export const valeursFondamentales: Value[] = [
  {
    name: 'Travail',
    text: "Encourager l'effort, la persévérance et le goût de l'apprentissage.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    name: 'Discipline',
    text: 'Développer le respect des règles et le sens des responsabilités.',
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
  },
  {
    name: 'Prière',
    text: "Cultiver la foi, la spiritualité et le respect des convictions chrétiennes de l'établissement.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
  },
  {
    name: 'Respect',
    text: 'Promouvoir le respect de soi, des autres et des différences.',
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    name: 'Excellence',
    text: "Encourager chacun à donner le meilleur de lui-même.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    name: 'Solidarité',
    text: "Développer l'entraide, le partage et l'esprit communautaire.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
];

// Les 4 valeurs affichées sur la page d'accueil (sous-ensemble pour l'espace réduit)
// On sélectionne 4 des 6 fondamentales avec textes adaptés pour l'accueil
export const valeursAccueil: Value[] = [
  {
    ...valeursFondamentales.find((v) => v.name === 'Respect')!,
    text: 'Le respect de soi, des autres et du cadre commun fonde la vie au collège, chaque jour.',
  },
  {
    name: 'Responsabilité',
    text: 'Apprendre à assumer ses actes et ses choix, dans les études comme dans la vie collective.',
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    name: 'Curiosité',
    text: "L'envie d'apprendre, de questionner et de découvrir anime nos élèves et nos équipes.",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    ...valeursFondamentales.find((v) => v.name === 'Solidarité')!,
    text: "S'entraider et se soutenir : la réussite de chacun passe par celle de tous.",
  },
];