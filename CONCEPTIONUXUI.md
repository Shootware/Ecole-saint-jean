# ÉTAPE 5 — CONCEPTION UX/UI ET ARCHITECTURE DE NAVIGATION

**Collège Saint-Jean** — Next.js 16 / React 19 / TypeScript  
*Rapport de conception — Phase documentaire (aucune modification de code)*

---

## 1. ANALYSE DE L'EXISTANT

### Pages déjà créées

| Page | Route | Statut | Contenu principal |
|------|-------|--------|-------------------|
| **Accueil** | `/` | ✅ Opérationnelle | Hero immersif, extrait « Mot du directeur », Histoire & Valeurs (carousel + timeline), 4 valeurs, Footer |
| **Mot du directeur** | `/mot-du-directeur` | ✅ Opérationnelle | Biographie (carte « En bref » + bandeau stats), Parcours (timeline), CTA vers Projet éducatif |
| **Projet éducatif** | `/projet-educatif` | ✅ Opérationnelle | Vision, Mission, 6 valeurs fondamentales, CTA vers Mot du directeur / Histoire |

### Composants de navigation existants

| Composant | Fichier | Type | Particularités |
|-----------|---------|------|----------------|
| **GooeyNav** | `src/components/GooeyNav.tsx` | Desktop | Blob SVG animé, scroll-driven reveal CSS-only, 7 liens (ancres + pages) |
| **SimpleNav** | `src/components/SimpleNav.tsx` | Mobile/Desktop fallback | Header minimal, hamburger, intègre MobileNavDrawer |
| **MobileNavDrawer** | `src/components/MobileNavDrawer.tsx` | Mobile | Drawer accessible (focus trap, Escape, overlay click, ARIA dialog), mêmes liens que GooeyNav |
| **FolderMenu** | `src/components/FolderMenu.tsx` | Interactif | Onglet + panneau latéral, click-out/Escape, section Histoire |
| **PageFx** | `src/components/PageFx.tsx` | Utilitaire | Gestion images cassées (WeakSet), instant scroll cross-page |

### Design System en place

- **Tokens** : `src/app/tokens.css` (200+ lignes) — palette oklch bleu/blanc, 2 polices (Syne display + DM Sans body), spacing fluide, ombres « papier », dark mode prêt
- **Composants partagés** : `src/app/globals.css` — btn, forms, badges, cards, alerts, tables, pagination, breadcrumbs, avatars, skeletons, utilities
- **Fonts locales** : Syne (500-800) + DM Sans (400-600) en WOFF2 dans `/public/fonts` (plus de Google Fonts)
- **Images** : WebP (92-97% réduction) + `next/image` + blur placeholders + `sitemap.xml`/`robots.txt`/`manifest.json` (PWA)

### Fonctionnalités opérationnelles

- Navigation desktop (GooeyNav) + mobile (hamburger + drawer) — **aucune régression hydration**
- Reveal 100% CSS (`animation-timeline: view()`) — zero-JS
- Carousel accessible (clavier, reduced-motion, auto-pause)
- Valeurs harmonisées : source unique `src/data/values.tsx` (6 fondamentales + 4 accueil)
- SEO technique : sitemap, robots, manifest, OG tags, preload fonts

---

## 2. IDENTIFICATION DES UTILISATEURS

| Profil | Besoins prioritaires | Points d'entrée attendus |
|--------|---------------------|--------------------------|
| **Parents (actuels/futurs)** | Inscription, projet éducatif, équipe, vie scolaire, contact | Accueil → CTA « Inscrire » / « Visiter » ; Projet éducatif ; Contact footer |
| **Élèves (actuels)** | Emploi du temps, vie scolaire, CDI, actualités | Liens rapides footer ; futur espace privé |
| **Futurs élèves** | Cycles, activités, ambiance, préinscription | Accueil hero ; Projet éducatif ; Galerie (à créer) |
| **Enseignants/Personnel** | Ressources, actualités, contact admin | Futur espace privé ; footer contact |
| **Anciens élèves** | Actualités, événements, réseau | Actualités (à créer) ; Events (à créer) |
| **Partenaires/Visiteurs** | Présentation, histoire, valeurs, contact | Accueil ; Histoire & Valeurs ; Footer |

---

## 3. ARCHITECTURE DE NAVIGATION — SITE PUBLIC

### 3.1 Arborescence complète (diagramme Mermaid)

```mermaid
flowchart TD
    Home[Accueil /] --> Pres[Présentation]
    Home --> Hist[Histoire & Valeurs]
    Home --> Dir[Direction & Personnel]
    Home --> Ens[Enseignement & Cycles]
    Home --> Infra[Infrastructures]
    Home --> Actus[Actualités]
    Home --> Events[Événements]
    Home --> Galerie[Galerie]
    Home --> Preins[Préinscription]
    Home --> Contact[Contact]

    Pres --> Vision[Vision & Mission]
    Pres --> Valeurs[Valeurs fondamentales]
    Pres --> Projet[Projet éducatif complet]

    Hist --> Histoire[Histoire du collège]
    Hist --> Timeline[Frise chronologique]
    Hist --> ValeursHist[Valeurs héritées]

    Dir --> Directeur[Mot du directeur]
    Dir --> Bio[Biographie]
    Dir --> Parcours[Parcours professionnel]
    Dir --> Equipe[Équipe pédagogique]
    Dir --> Admin[Personnel administratif]

    Ens --> Cycles[Cycles 6e-3e]
    Ens --> Options[Options & Spécialités]
    Ens --> Euro[Classes européennes]
    Ens --> Langues[Immersion linguistique]
    Ens --> Soutien[Accompagnement personnalisé]
    Ens --> Numerique[Espace numérique]

    Infra --> Campus[Campus & Bâtiments]
    Infra --> Labos[Laboratoires]
    Infra --> CDI[CDI & Bibliothèque]
    Infra --> Sport[Installations sportives]
    Infra --> Restauration[Restauration]

    Actus --> Liste[Liste actualités]
    Actus --> Detail[Détail article]
    Actus --> Categorie[Catégories]

    Events --> Calendrier[Calendrier annuel]
    Events --> Portes[Portes ouvertes]
    Events --> Spectacles[Spectacles & Cérémonies]
    Events --> Inscriptions[Inscriptions événements]

    Galerie --> Photos[Photos vie scolaire]
    Galerie --> Videos[Vidéos]
    Galerie --> Archives[Archives historiques]

    Preins --> Formulaire[Formulaire en ligne]
    Preins --> Tarifs[Tarifs & Aides]
    Preins --> FAQ[FAQ Inscription]
    Preins --> RDV[Prise de RDV visite]

    Contact --> Coord[Coordonnées]
    Contact --> Plan[Plan d'accès]
    Contact --> Form[Formulaire contact]
    Contact --> Recrutement[Recrutement]
```

### 3.2 Menu principal — Proposition

**Structure recommandée (5 rubriques principales + CTA) :**

```
┌─────────────────────────────────────────────────────────────────┐
│ LOGO          PRÉSENTATION  DIRECTION  ENSEIGNEMENT  VIE SCOLAIRE  INSCRIPTION  CONTACT  │
│                                                                     │
│ PRÉSENTATION        │ DIRECTION          │ ENSEIGNEMENT    │ VIE SCOLAIRE    │
│ ├ Vision & Mission  │ ├ Mot du directeur │ ├ Cycles 6e-3e  │ ├ Actualités    │
│ ├ Histoire          │ ├ Biographie       │ ├ Options       │ ├ Événements    │
│ ├ Valeurs           │ ├ Équipe           │ ├ Européen      │ ├ Galerie       │
│ └ Projet éducatif   │ └ Recrutement      │ ├ Langues       │ ├ Infrastructures│
│                     │                    │ ├ Soutien       │ └ Restauration  │
│                     │                    │ └ Numérique     │                 │
└─────────────────────────────────────────────────────────────────┘
```

**Règles :**
- Max 5-6 items principaux (charge cognitive)
- Sous-menus à 2 niveaux max
- CTA « Inscription » et « Contact » toujours visibles (desktop + mobile)
- Pas de mega-menu : garder simple, accessible

### 3.3 Organisation du Footer

```
┌────────────────────────────────────────────────────────────────────────┐
│ COLLÈGE SAINT-JEAN                    LIENS RAPIDES              LÉGAL │
│ Excellence · Valeurs · Ouverture        ├ Accueil                 ├ Mentions │
│ 123 Rue de l'Éducation                  ├ Présentation            ├ RGPD     │
│ 75000 Paris — France                    ├ Direction               ├ Cookies  │
│ +33 1 23 45 67 89                       ├ Enseignement            ├ Accessibilité│
│ contact@college-saint-jean.fr           ├ Vie scolaire            └ Plan du site│
│                                         ├ Inscription                  │
│                                         └ Contact                      │
│                                                                         │
│ © 2025 Collège Saint-Jean — Tous droits réservés                      │
└────────────────────────────────────────────────────────────────────────┘
```

- 4 colonnes : Marque/Contact | Liens rapides | Légal/Accessibilité | Réseaux sociaux (futur)
- Liens rapides = miroir du menu principal (accessibilité)
- Mentions RGPD + Accessibilité obligatoires

### 3.4 Liens entre pages & CTA

| Page source | CTA principaux | Destination |
|-------------|----------------|-------------|
| Accueil (Hero) | « Inscrire mon enfant » | `/#inscription` (ancre futur formulaire) |
| Accueil (Hero) | « Visiter l'établissement » | `/#contact` |
| Accueil (Directeur) | « Lire le mot complet » | `/mot-du-directeur` |
| Mot du directeur | « Découvrir le projet éducatif » | `/projet-educatif` |
| Projet éducatif | « Lire le mot du directeur » | `/mot-du-directeur` |
| Projet éducatif | « Voir l'histoire » | `/#histoire` |
| Toute page (Footer) | « Nous contacter » | `/#contact` |
| Toute page (Footer) | « S'inscrire » | `/#inscription` |

---

## 4. PARCOURS UTILISATEURS DÉTAILLÉS

### 4.1 Parcours Parent (Priorité 1)

```mermaid
journey
    title Parcours Parent
    section Découverte
      Atterrir sur Accueil: 5: Parent
      Lire Hero + Valeurs: 4: Parent
      Voir Mot du directeur (extrait): 4: Parent
    section Approfondissement
      Cliquer « Mot du directeur »: 5: Parent
      Lire Biographie + Parcours: 4: Parent
      Cliquer « Projet éducatif »: 5: Parent
      Consulter Vision/Mission/Valeurs: 5: Parent
    section Action
      Cliquer « Inscrire mon enfant »: 5: Parent
      Remplir préinscription: 4: Parent
      Prendre RDV visite: 4: Parent
      Contacter établissement: 3: Parent
```

**Points de friction actuels :**
- Pas de page « Inscription » dédiée (ancre `#inscription` vide)
- Pas de formulaire préinscription en ligne
- Pas de calendrier portes ouvertes

### 4.2 Parcours Futur Élève (Priorité 2)

```mermaid
journey
    title Parcours Futur Élève
    section Découverte
      Accueil → Hero + Carousel photos: 4: Élève
      Explorer « Enseignement » (futur): 5: Élève
      Voir « Vie scolaire » (futur): 5: Élève
    section Projection
      Consulter options/langues: 4: Élève
      Voir infrastructures (labos, CDI, sport): 4: Élève
      Galerie photos/vidéos (futur): 5: Élève
    section Action
      Préinscription (futur): 4: Élève
      Portes ouvertes (futur): 4: Élève
```

### 4.3 Parcours Visiteur / Partenaire (Priorité 3)

```mermaid
journey
    title Parcours Visiteur
    section Découverte
      Accueil → Histoire & Valeurs: 4: Visiteur
      Timeline historique: 3: Visiteur
      Mot du directeur: 3: Visiteur
    section Approfondissement
      Actualités (futur): 3: Visiteur
      Événements (futur): 3: Visiteur
      Contact / Recrutement: 3: Visiteur
```

### 4.4 Parcours Administration / Espace Privé (Priorité 4 — Futur)

| Rôle | Accès | Sections dédiées |
|------|-------|------------------|
| **Direction** | Complet | Tableau de bord, effectifs, budget, RH, communication |
| **Enseignants** | Pédagogie | Classes, emplois du temps, cahiers de textes, notes, ressources |
| **Vie scolaire** | Élèves | Absences, disciplinair, activités, internat |
| **Secrétariat** | Admin | Inscriptions, dossiers, facturation, certifications |
| **Parents (espace)** | Suivi | Notes, absences, emploi du temps, communication, paiements |
| **Élèves (espace)** | Scolarité | Emploi du temps, devoirs, notes, ressources, orientation |

---

## 5. ARCHITECTURE NAVIGATION — ESPACE PRIVÉ

### 5.1 Principes

- **Navigation latérale fixe** (sidebar) + header utilisateur (profil, notifications, déconnexion)
- **Rôles = menus différents** (RBAC côté serveur + masquage côté client)
- **Fil d'Ariane** obligatoire sur toute page profondeur ≥ 2
- **Recherche globale** (cmd+k) pour actions rapides
- **Responsive** : sidebar collapsible → drawer mobile

### 5.2 Structure par rôle (extrait)

```
DIRECTION                    ENSEIGNANT                  PARENT
├ Tableau de bord            ├ Mes classes               ├ Mon enfant
├ Effectifs                  │  ├ Emploi du temps        │  ├ Notes
├ Budget                     │  ├ Cahier de textes       │  ├ Absences
├ RH                         │  ├ Notes & Compétences    │  ├ Emploi du temps
│  ├ Personnel               │  └ Ressources             │  └ Paiements
│  └ Recrutement             ├ Emploi du temps global    ├ Communication
├ Communication              │  └ Mes cours              │  └ Messages profs
│  ├ Actualités              ├ Vie scolaire              └ Paramètres
│  ├ Événements              │  └ Absences/Retards
│  └ Newsletter              └ Paramètres
├ Paramètres
└ Déconnexion
```

### 5.3 Navigation technique

- **Layout imbriqué** : `(private)/layout.tsx` avec sidebar + header
- **Routes protégées** : middleware Next.js (vérification session + rôle)
- **Navigation déclarative** : config par rôle (`navigation.config.ts`) → générateur de menu
- **État actif** : highlight item + breadcrumb sync

---

## 6. RECOMMANDATIONS UX/UI

### 6.1 Navigation & Architecture

| Recommandation | Priorité | Effort | Impact |
|----------------|----------|--------|--------|
| Créer page « Inscription » dédiée avec formulaire + FAQ | **Haute** | Moyen | Conversion |
| Ajouter section « Actualités » (blog/list + détail) | **Haute** | Moyen | Engagement |
| Créer page « Infrastructures » avec galerie photos | **Moyenne** | Moyen | Confiance |
| Implémenter calendrier événements + portes ouvertes | **Moyenne** | Élevé | Conversion |
| Ajouter fil d'Ariane sur toutes pages profondeur ≥ 2 | **Moyenne** | Faible | Orientation |
| Unifier header mobile/desktop (un seul composant responsive) | **Basse** | Moyen | Maintenance |

### 6.2 Hiérarchie visuelle & Contenu

- **Hero** : 1 message clair + 2 CTA max (primaire + secondaire)
- **Sections** : Titre H2 + lead + contenu scannable (listes, cards, stats)
- **CTA** : Primaire (bleu accent) = action majeure ; Secondaire (outline) = action alternative
- **Images** : Toujours `alt` pertinent, WebP, blur placeholder, `sizes` responsive

### 6.3 Accessibilité (WCAG 2.2 AA)

| Critère | État actuel | Action requise |
|---------|-------------|----------------|
| Contraste textes | ✅ Pass (7:1 encre/papier) | Maintenir |
| Contraste focus | ✅ Pass (3:1 focus ring) | Maintenir |
| Navigation clavier | ✅ Pass (focus-visible, tabindex) | Maintenir |
| ARIA labels | ✅ Pass (nav, carousel, drawer) | Étendre aux nouveaux composants |
| Reduced motion | ✅ Pass (CSS media query) | Maintenir |
| Structure H1-H6 | ✅ Pass (1 H1/page, hierarchy) | Maintenir |
| Formulaires | ⚠️ Partiel (pas de formulaire yet) | Ajouter labels, aria-invalid, error messages |
| Landmarks | ✅ Pass (header, main, nav, footer, aside) | Maintenir |

### 6.4 Mobile First

- Breakpoints : 600 / 900 / 1100 / 1280px (déjà en place)
- Touch targets ≥ 44×44px (btn, liens nav, carousel controls)
- Drawer : swipe to close (futur), focus trap, Escape, overlay click
- Pas de hover-only interactions (tout accessible au tap)

### 6.5 Performance & SEO

- **LCP** : Hero image `priority` + preload fonts + WebP + blur placeholder ✅
- **CLS** : `width`/`height` sur toutes images + `sizes` responsive ✅
- **INP** : Zero-JS reveal, pas de hydration mismatch ✅
- **Sitemap/robots/manifest** : Générés au build ✅
- **OG/Twitter cards** : Dans `layout.tsx` ✅

---

## 7. PROBLÈMES DE NAVIGATION DANS L'EXISTANT

| Problème | Localisation | Gravité | Solution proposée |
|----------|--------------|---------|-------------------|
| **Ancre `#inscription` vide** | Accueil (Hero CTA + Footer) | **Haute** | Créer section inscription ou page dédiée |
| **Ancre `#contact` non existante** | Accueil (Hero CTA + Footer) | **Haute** | Créer section contact dans footer ou page dédiée |
| **Ancre `#equipe` non existante** | GooeyNav / MobileNavDrawer | **Moyenne** | Créer section équipe ou lier vers `/mot-du-directeur#equipe` |
| **Ancre `#vie-scolaire` non existante** | GooeyNav / MobileNavDrawer | **Moyenne** | Créer page « Vie scolaire » (actualités + événements + galerie) |
| **Ancre `#infos` non existante** | GooeyNav / MobileNavDrawer | **Moyenne** | Créer page « Infos pratiques » (horaires, restauration, transport) |
| **Pas de fil d'Ariane** | Pages profondes (Mot du directeur, Projet éducatif) | **Moyenne** | Ajouter composant Breadcrumb |
| **Menu mobile : liens ancres ne ferment pas le drawer** | MobileNavDrawer | **Faible** | Ajouter `onClick → close()` sur liens ancres |
| **GooeyNav : pas d'indication page active** | Desktop nav | **Faible** | Ajouter `aria-current="page"` sur lien actif |

---

## 8. AMÉLIORATIONS PRIORITAIRES (ROADMAP)

### Sprint 1 — Fondations conversion (2-3 semaines)
1. **Page Inscription** : formulaire préinscription + FAQ + tarifs + RDV visite
2. **Page Contact** : formulaire + plan d'accès + coordonnées + recrutement
3. **Corriger ancres nav** : `#equipe` → `/mot-du-directeur#equipe`, `#vie-scolaire` → page dédiée, `#infos` → page dédiée
4. **Fil d'Ariane** : composant réutilisable + intégration layouts

### Sprint 2 — Contenu vivant (3-4 semaines)
5. **Module Actualités** : liste paginée + détail + catégories + RSS
6. **Module Événements** : calendrier + portes ouvertes + inscriptions
7. **Galerie** : photos/vidéos organisées par thème + lightbox
8. **Page Infrastructures** : campus, labos, CDI, sport, restauration + photos

### Sprint 3 — Espace privé (6-8 semaines)
9. **Authentification** : NextAuth.js / Auth.js (email/password + SSO)
10. **Layout privé** : sidebar responsive + header utilisateur + breadcrumb
11. **Rôles & permissions** : middleware + config navigation par rôle
12. **Tableaux de bord** : Direction, Enseignants, Vie scolaire, Secrétariat, Parents, Élèves

### Sprint 4 — Polishing (2 semaines)
13. **Tests accessibilité** : audit complet WCAG 2.2 AA + correction
14. **Tests E2E** : Playwright (parcours parent, inscription, contact, privé)
15. **Performance** : Lighthouse CI + bundle analyzer + optimisation
16. **Analytics** : Matomo / Plausible (RGPD-friendly) + events CTA

---

## 9. VALIDATION & PROCHAINES ÉTAPES

### Checklist de validation conception

- [x] Arborescence complète documentée
- [x] Menu principal proposé (5 rubriques + 2 CTA)
- [x] Footer organisé (4 colonnes)
- [x] 4 parcours utilisateurs détaillés
- [x] Architecture espace privé par rôles
- [x] Recommandations UX/UI (navigation, accessibilité, mobile, perf)
- [x] 8 problèmes identifiés dans l'existant
- [x] Roadmap priorisée sur 4 sprints

### Décisions en attente (à valider avec l'équipe)

1. **Outil formulaire** : React Hook Form + Zod vs Formulaire serveur Next.js 16 (Server Actions)
2. **CMS Actualités** : Headless (Strapi, Sanity) vs Fichiers MDX + Git vs Base de données
3. **Authentification** : NextAuth.js (Auth.js) vs Clerk vs Supabase Auth vs Custom
4. **Hébergement privé** : Même domaine (sous-répertoire) vs sous-domaine `admin.college-saint-jean.fr`
5. **Langues** : Activation FR/EN/ES (déjà en tokens + nav) — priorité ?

---

*Rapport généré le 2026-12-11 — ÉTAPE 5 Conception UX/UI — Prêt pour revue équipe*