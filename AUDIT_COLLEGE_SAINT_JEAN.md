# RAPPORT D'AUDIT TECHNIQUE ET FONCTIONNEL — COLLÈGE SAINT-JEAN

*Date : 6 décembre 2026*  
*Projet : Next.js 16.4.6 / React 19.3.0 / TypeScript*  
*Statut : Audit complet — aucune modification apportée*

---

## A. ARCHITECTURE TECHNIQUE ACTUELLE

### Stack technique
| Composant | Version | Détails |
|-----------|---------|---------|
| **Next.js** | 16.4.6 | App Router (src/app), Turbopack activé, Cache Components, Partial Prefetching |
| **React** | 19.3.0 | Dernière version stable, Server Components par défaut |
| **TypeScript** | ^5 | Strict mode activé, paths `@/*` → `./src/*` |
| **Styles** | Tailwind CSS 4.3.3 | Via `@tailwindcss/turbopack`, design tokens CSS natifs (tokens.css) |
| **ESLint** | ^9 | Config Next.js 16.4.6 |

### Structure des dossiers
```
moncollege/
├── public/
│   ├── fonts/          # Geist Variable, Geist Mono, Hanken Grotesk
│   └── images/         # 13 assets (logo, photos campus, directeur, vie scolaire)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + metadata + fonts Google
│   │   ├── page.tsx            # Page d'accueil (hero + sections)
│   │   ├── globals.css         # 438 lignes — design system complet
│   │   ├── base.css            # Reset Hallmark (Floor rules)
│   │   ├── tokens.css          # Design tokens (couleurs, spacing, typo, rayons)
│   │   ├── mot-du-directeur/
│   │   │   └── page.tsx        # Page complète (bio + parcours + stats + CTA)
│   │   └── projet-educatif/
│   │       └── page.tsx        # Vision, mission, 6 valeurs fondamentales
│   └── components/
│       ├── GooeyNav.tsx        # Nav principale avec blob SVG "gooey"
│       ├── SimpleNav.tsx       # Nav simplifiée pour pages internes
│       ├── PhotoCarousel.tsx   # Carousel accessible (auto/manuel, reduced-motion)
│       ├── FolderMenu.tsx      # Dropdown "En savoir plus" style dossier
│       ├── TypingLead.tsx      # Effet machine à écrire (hero)
│       └── PageFx.tsx          # Nettoyage images cassées + instant scroll cross-page
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

### Système de routage
- **App Router** (Next.js 13+) avec structure par dossiers
- 3 routes principales : `/` (accueil), `/mot-du-directeur`, `/projet-educatif`
- Navigation par ancres sur l'accueil : `#histoire`, `#directeur`, `#valeurs`, `#equipe`, `#vie-scolaire`, `#infos`, `#inscription`, `#contact`
- Liens cross-page avec `data-instant-scroll` pour navigation fluide sans scroll behavior

### Backend / Base de données
- **Aucun** : Projet purement statique (SSG/ISR via Next.js)
- Pas d'API routes, pas de base de données, pas d'authentification
- Déploiement prévu sur Vercel (config par défaut)

---

## B. PAGES EXISTANTES ET NIVEAU D'AVANCEMENT

### 1. Page d'accueil (`/`) — **TERMINÉE (95%)**
| Aspect | État | Détail |
|--------|------|--------|
| **Structure** | ✅ Complète | Hero sticky + 2 sections principales (Directeur + Histoire & Valeurs) + Footer |
| **Hero** | ✅ Terminé | Background image + overlay frosted glass + typing lead + 2 CTA |
| **Mot du directeur (aperçu)** | ✅ Terminé | Grid 12 cols, quote stylisée, signature, photo frame grained, CTA vers page complète |
| **Histoire & Valeurs** | ✅ Terminé | Timeline 6 événements (1972→2026), 4 valeurs avec icônes SVG, carousel photos, FolderMenu |
| **Footer** | ✅ Terminé | Mast layout 3 colonnes, wordmark, navigation, mentions légales, crédits photos |
| **Responsive** | ✅ Validé | Breakpoints 1280/1100/900/600px, nav masquée → hamburger manquant (voir §D) |
| **Accessibilité** | ✅ Bonne | ARIA labels, focus-visible, reduced-motion, alt images, scroll-margin-top |

### 2. Page "Mot du directeur" (`/mot-du-directeur`) — **TERMINÉE (95%)**
| Aspect | État | Détail |
|--------|------|--------|
| **Navigation** | ✅ SimpleNav | Logo + GooeyNav (4 liens) + bouton "Retour à l'accueil" |
| **Section Hero** | ✅ Terminé | Même design que home + photo directeur |
| **Biographie** | ✅ Terminé | Grille aside (carte "En bref" sticky) + main (texte) + stats strip (4 KPIs) |
| **Parcours** | ✅ Terminé | Timeline 6 étapes (1990→2024) avec reveal scroll-driven |
| **CTA final** | ✅ Terminé | Lien vers `/projet-educatif` |
| **Metadata SEO** | ✅ Complète | Title, description, Open Graph |
| **Responsive** | ✅ Validé | Grille → colonne unique <900px, stats 2×2 |

### 3. Page "Projet éducatif" (`/projet-educatif`) — **TERMINÉE (90%)**
| Aspect | État | Détail |
|--------|------|--------|
| **Hero** | ✅ Terminé | Titre avec accent coloré, lead, background filigrane |
| **Vision** | ✅ Terminé | Section label + body (titre + texte) |
| **Mission** | ✅ Terminé | Section label + body (titre + liste 5 items avec bullets accent) |
| **Valeurs fondamentales** | ⚠️ Partiel | **6 valeurs** (Travail, Discipline, Prière, Respect, Excellence, Solidarité) — **diffèrent des 4 valeurs de l'accueil** |
| **CTA** | ✅ Terminé | 2 boutons vers Mot du directeur + Histoire (ancre) |
| **Metadata SEO** | ✅ Complète | Title, description |
| **Responsive** | ✅ Validé | Grille valeurs 3→2→1 colonnes |

---

## C. FONCTIONNALITÉS DÉJÀ OPÉRATIONNELLES

### Composants UI réutilisables
| Composant | Fonction | État |
|-----------|----------|------|
| **GooeyNav** | Navigation principale avec blob SVG animé (filtre goo) | ✅ Production |
| **SimpleNav** | Variante allégée pour pages internes | ✅ Production |
| **PhotoCarousel** | Carousel auto/manuel, dots, keyboard, reduced-motion, accessibility | ✅ Production |
| **FolderMenu** | Dropdown "dossier" avec items label+description, fermeture click-out/Escape | ✅ Production |
| **TypingLead** | Effet machine à écrire (SSR-friendly, respects reduced-motion) | ✅ Production |
| **PageFx** | Nettoyage images cassées (WeakSet + MutationObserver) + instant scroll cross-page | ✅ Production |

### Système de design (tokens.css + globals.css)
- **Couleurs** : Palette bleu/blanc (Riso custom) — 12 tokens sémantiques
- **Typographie** : 2 polices seulement — Syne (display) + DM Sans (body) via Google Fonts
- **Espacement** : Échelle cohérente (--space-3xs à --space-4xl)
- **Rayons** : 3 tokens (card 12px, input 10px, pill 999px)
- **Ombres** : 2 niveaux (card / card-hover)
- **Texture** : Grain SVG subtil (--texture-opacity: 0.03) sur frames/images
- **Animations** : 100% CSS scroll-driven (`animation-timeline: view()`), zero JS pour reveal

### Animations & Interactions
- **Scroll reveal** : `reveal-rise`, `flow-in`, `underline-grow` via `animation-timeline: view()`
- **Stagger** : nth-child delays sur valeurs, timeline, stats
- **Micro-interactions** : Hover sur frames (scale + brightness), valeurs (icon rotate/scale), boutons (transform + shadow)
- **Reduced motion** : Support complet `@media (prefers-reduced-motion: reduce)` partout

### Accessibilité
- ARIA labels sur nav, carousel, folder menu, lang select
- Focus-visible global + outline-offset
- Skip links implicites via scroll-margin-top (88px = nav height + 16px)
- Alt text sur toutes les images (certaines décoratives = `alt=""` + `aria-hidden="true"`)
- Semantic HTML5 : header, main, section, nav, footer, aside, address, time

### SEO & Metadata
- Root layout : title, description, metadataBase, Open Graph complet
- Pages internes : Metadata exportées individuellement
- Structure heading hiérarchique (h1 → h2 → h3)
- URLs propres, pas de paramètres

---

## D. PROBLÈMES ET ÉLÉMENTS MANQUANTS

### 1. Incohérence majeure : **Valeurs différentes entre pages**
| Page | Valeurs affichées |
|------|-------------------|
| Accueil (`#valeurs`) | **Respect, Responsabilité, Curiosité, Solidarité** (4) |
| Projet éducatif | **Travail, Discipline, Prière, Respect, Excellence, Solidarité** (6) |

> **Impact** : Message contradictoire pour le visiteur. À harmoniser absolument.

### 2. Navigation mobile **absente**
- `@media (max-width: 1100px) { .nav-links { display: none; } }` masque la nav
- **Pas de hamburger menu, pas de drawer, pas de sheet**
- Liens inaccessibles sur mobile (<1100px = tablettes comprises)

### 3. Pages orphelines / liens brisés (ancres cibles manquantes)
| Lien (dans nav/footer) | Cible | État |
|------------------------|-------|------|
| `#equipe` | Équipe pédagogique | ❌ Inexistant |
| `#vie-scolaire` | Vie scolaire | ❌ Inexistant |
| `#infos` | Infos pratiques | ❌ Inexistant |
| `#inscription` | Inscription | ❌ Inexistant |
| `#contact` | Contact | ❌ Inexistant |
| `#mentions` | Mentions légales | ❌ Inexistant |
| `#privacy` | Politique confidentialité | ❌ Inexistant |
| `#cookies` | Gestion cookies | ❌ Inexistant |

### 4. Sélecteur de langue **non fonctionnel**
- 3 boutons (FR/EN/ES) dans le header
- Pas de `next-intl`, pas de routing i18n, pas de state management
- Boutons purement décoratifs

### 5. Images non optimisées
- 13 fichiers dans `/public/images` — **tous en PNG/JPG bruts** (1.4–2 MB chacun)
- Pas de WebP/AVIF, pas de `next/image`, pas de responsive images (srcset)
- `saintjeanvueglobale.png` utilisé 3× (hero home, history bg, projet-educatif bg) = 3× 1.8 MB

### 6. Section "Histoire & Valeurs" : contenu à vérifier
- Timeline va jusqu'en **2026** (futur) — "Rentrée 2026 : nouveaux projets"
- Photo du directeur : `directeur.jpg` + `directeur.png` (doublon)
- Carousel utilise 5 images dont certaines avec espaces dans le nom (`eleve classe.png`)

### 7. Footer : mentions légales & co. — pages manquantes
- 3 liens légaux pointent vers des ancres inexistantes

### 8. Pas de sitemap.xml, robots.txt, manifest.json
- SEO technique incomplet pour la production

### 9. Pas de tests, pas de CI/CD visible
- Aucune config Jest, Playwright, Cypress, GitHub Actions

---

## E. RESSOURCES GRAPHIQUES DISPONIBLES

### Images dans `/public/images/` (13 fichiers)

| Fichier | Taille | Usage actuel | Potentiel |
|---------|--------|--------------|-----------|
| `logo-ecole-saint-jean.png` | 104 KB | Wordmark header + footer | ✅ Logo principal — à vectoriser (SVG) |
| `saintjeanvueglobale.png` | 1.8 MB | Hero bg, history bg, projet-educatif bg | 🔴 **Trop lourd** — optimiser + WebP |
| `directeur.jpg` | 1.5 MB | Photo directeur (home, mot-directeur) | ✅ Bon candidat — recadrer + WebP |
| `directeur.png` | 1.5 MB | **Doublon** du .jpg | 🗑️ Supprimer |
| `college.png` | 1.8 MB | Carousel histoire (bâtiment) | ✅ Utilisable |
| `eleve classe.png` | 1.5 MB | Carousel histoire | ⚠️ Espace dans nom — renommer |
| `eleve classe21.png` | 1.5 MB | Non utilisé | ✅ Réserve |
| `eleve college.png` | 2.0 MB | Carousel histoire (cour) | ✅ Utilisable |
| `eleve labo.png` | 1.6 MB | Carousel histoire (labo) | ✅ Utilisable |
| `eleve labo2.png` | 1.6 MB | Non utilisé | ✅ Réserve |
| `elevelabo.png` | 1.6 MB | Carousel histoire (labo) — **doublon probable** | 🔍 Vérifier |
| `bibliotheqie.png` | 1.5 MB | Carousel histoire (bibliothèque) — **typo "qie"** | ⚠️ Renommer |
| `informatiquen.png` (2 versions) | 1.5 MB | Non utilisé | ✅ Réserve pour page "Numérique" |

### Icônes
- **SVG inline** dans le code (valeurs, timeline, boutons) — cohérents, stroke 1.8-2.4
- Pas de système d'icônes centralisé (pas de `lucide-react`, pas de sprite SVG)

### Polices
- **Google Fonts** : Syne (500-800) + DM Sans (400-600) — chargées via `<link preconnect>` dans layout
- **Locales** : Geist Variable, Geist Mono, Hanken Grotesk dans `/public/fonts` — **non utilisées**

---

## F. RECOMMANDATIONS ET PROCHAINES ÉTAPES

### Phase 1 — Corrections critiques (Bloquants production)

| # | Action | Priorité | Effort |
|---|--------|----------|--------|
| 1 | **Harmoniser les valeurs** : choisir 1 jeu de valeurs (4 ou 6) et aligner accueil + projet-educatif | 🔴 Critique | 1h |
| 2 | **Implémenter navigation mobile** : hamburger + sheet/drawer (radix-ui ou headless) | 🔴 Critique | 3-4h |
| 3 | **Créer les pages manquantes** : Équipe, Vie scolaire, Infos pratiques, Inscription, Contact, Mentions, Privacy, Cookies | 🔴 Critique | 2-3 jours |
| 4 | **Activer i18n** (ou retirer le sélecteur) : `next-intl` + routing `/fr`, `/en`, `/es` | 🟠 Haute | 1 jour |
| 5 | **Optimiser toutes les images** : WebP/AVIF + `next/image` + srcset responsive | 🟠 Haute | 2-3h |

### Phase 2 — Qualité & Cohérence

| # | Action | Priorité | Effort |
|---|--------|----------|--------|
| 6 | Nettoyer `/public/images` : supprimer doublons (directeur.png, elevelabo.png), renommer (espaces, typo bibliotheqie) | 🟠 Haute | 30 min |
| 7 | Vectoriser le logo → SVG + favicon + OG image | 🟠 Haute | 1h |
| 8 | Centraliser les valeurs dans un fichier de données unique (`data/values.ts`) source de vérité | 🟢 Moyenne | 1h |
| 9 | Ajouter `sitemap.xml`, `robots.txt`, `manifest.json` via `next-sitemap` | 🟢 Moyenne | 30 min |
| 10 | Vérifier cohérence timeline : 2026 = futur → déplacer en "Projets à venir" ou supprimer | 🟢 Moyenne | 15 min |

### Phase 3 — Améliorations UX/UI

| # | Action | Priorité | Effort |
|---|--------|----------|--------|
| 11 | Remplacer Google Fonts par polices locales (Geist/Hanken déjà présentes) → performance + RGPD | 🟢 Moyenne | 1h |
| 12 | Ajouter `next/image` avec `placeholder="blur"` + blur data URLs pour LCP | 🟢 Moyenne | 2h |
| 13 | Implémenter carousel "Histoire" en composant réutilisable (actuellement inline dans page.tsx) | 🟢 Moyenne | 1h |
| 14 | Ajouter skeleton loaders pour images (design system tokens.css déjà prêt) | 🔵 Basse | 1h |
| 15 | Dark mode (tokens.css prêt : `color-scheme: light` → ajouter `dark` variant) | 🔵 Basse | 2h |

### Phase 4 — Fondations techniques

| # | Action | Priorité | Effort |
|---|--------|----------|--------|
| 16 | Configurer ESLint + Prettier + Husky (pre-commit) | 🟢 Moyenne | 1h |
| 17 | Ajouter tests : Vitest (unit) + Playwright (e2e) + CI GitHub Actions | 🔵 Basse | 1 jour |
| 18 | Analyser bundle (`@next/bundle-analyzer`) + optimiser imports | 🔵 Basse | 30 min |
| 19 | Audit Lighthouse / Core Web Vitals en conditions réelles | 🔵 Basse | 1h |

---

## SYNTHÈSE ÉTAT GLOBAL

| Dimension | Score | Commentaire |
|-----------|-------|-------------|
| **Architecture technique** | 9/10 | Stack moderne, config propre, App Router bien utilisé |
| **Code quality** | 8/10 | Composants bien typés, patterns React modernes, pas de hydration mismatch |
| **Design System** | 9/10 | Tokens cohérents, 2 polices, animations CSS-only, responsive solide |
| **Pages existantes** | 8/10 | 3 pages abouties, mais incohérence valeurs + ancres manquantes |
| **Fonctionnalités** | 6/10 | Composants UI excellents, mais nav mobile absente, i18n factice |
| **Assets** | 5/10 | Images lourdes non optimisées, doublons, noms problématiques |
| **SEO/Production** | 4/10 | Metadata OK mais pas de sitemap, pages manquantes, pas de CI/CD |
| **Accessibilité** | 8/10 | Très bon sur l'existant, mais nav mobile bloque l'accès complet |

**Verdict** : **Projet très bien structuré et qualitatif sur l'existant**, mais **incomplet pour la production**. Les 3 pages développées sont abouties (90-95%). Le travail restant porte sur : (1) corriger l'incohérence valeurs, (2) ajouter la navigation mobile, (3) créer les 8 pages manquantes, (4) optimiser les assets, (5) finaliser SEO technique.

---

## PROCHAINE ÉTAPE RECOMMANDÉE

> **Commencer par la Phase 1** dans l'ordre : harmoniser valeurs → nav mobile → pages manquantes → i18n → optimisation images.

Ces 5 actions débloquent la mise en production. Les phases 2-4 peuvent s'enchaîner ou être parallélisées ensuite.

---

*Rapport généré automatiquement — Aucune modification apportée au code source.*