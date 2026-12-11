# ÉTAPE 4 — IDENTITÉ VISUELLE ET DESIGN SYSTEM DU COLLÈGE SAINT-JEAN

Tu interviens sur un projet existant de développement du site institutionnel du Collège Saint-Jean, construit avec Next.js.

Ta mission est de définir et d'harmoniser le système de design du projet en tenant compte de son état actuel.

## 1. INSPECTION OBLIGATOIRE

Avant toute modification :

- Examine l'architecture actuelle du projet.
- Consulte les éventuels rapports d'audit et documents de conception déjà disponibles.
- Examine les fichiers CSS, les variables globales, les composants partagés et les configurations Tailwind éventuelles.
- Identifie les couleurs, typographies, espacements et styles déjà utilisés.
- Examine le logo et les ressources graphiques disponibles dans `public/assets`.
- Examine le header, le footer, les boutons, les cartes et les éléments de navigation.
- Vérifie particulièrement la page « Historique et Valeurs ».

Ne pars pas du principe que le projet est vierge. Ne remplace pas les éléments existants sans raison technique ou graphique valable.

## 2. DÉFINIR L'IDENTITÉ VISUELLE

Propose une direction artistique adaptée à un établissement scolaire sérieux, moderne et institutionnel.

L'identité doit transmettre :
- Le sérieux et la crédibilité.
- La discipline et le travail.
- L'excellence académique.
- La confiance des parents.
- Le respect des valeurs éducatives.

La devise de l'établissement est :

« Travail – Discipline – Prière ».

Respecte le logo et les couleurs institutionnelles existantes lorsqu'ils sont disponibles. Ne choisis pas arbitrairement une nouvelle identité qui entrerait en contradiction avec les éléments officiels.

## 3. CONSTRUIRE LE DESIGN SYSTEM

Définis et harmonise :

**Couleurs**
- Couleur principale.
- Couleur secondaire.
- Couleurs d'accentuation.
- Couleurs des arrière-plans.
- Couleurs des textes.
- Couleurs des bordures.
- Couleurs des états : succès, erreur, avertissement et information.

**Typographie**
- Police des titres.
- Police des paragraphes.
- Hiérarchie des tailles.
- Graisses et hauteurs de ligne.

**Espacements et formes**
- Échelle d'espacement.
- Largeurs maximales des contenus.
- Rayons des bordures.
- Ombres.
- Contours et séparateurs.

**Composants**
- Boutons.
- Cartes.
- Liens.
- Champs de formulaire.
- Badges.
- Éléments de navigation.
- Conteneurs et sections.

## 4. MISE EN ŒUVRE

Après avoir analysé l'existant, implémente le Design System dans les fichiers appropriés du projet.

Privilégie les variables CSS, les design tokens et les composants réutilisables.

Respecte les conventions et technologies déjà présentes. N'installe pas une nouvelle bibliothèque si une solution équivalente existe déjà.

Limite les modifications aux styles globaux et aux composants partagés concernés.

Ne lance pas une refonte complète de toutes les pages à cette étape.

## 5. RESPONSIVE DESIGN

Vérifie que les éléments communs fonctionnent correctement sur :
- Téléphones.
- Tablettes.
- Ordinateurs portables.
- Grands écrans.

Évite les débordements horizontaux, les textes illisibles et les composants disproportionnés.

## 6. PRÉSERVER LE TRAVAIL EXISTANT

- Ne supprime aucune page.
- Ne supprime aucun composant utile.
- Ne reconstruis pas la page « Historique et Valeurs ».
- Ne modifie pas les contenus institutionnels.
- Ne remplace pas les images existantes sans justification.
- Ne casse pas les fonctionnalités déjà opérationnelles.
- Évite les changements qui ne sont pas nécessaires à cette étape.

## 7. VÉRIFICATIONS

Après les modifications :

- Vérifie les erreurs TypeScript et les erreurs de compilation.
- Vérifie les composants partagés.
- Vérifie les affichages sur différentes tailles d'écran.
- Vérifie que les pages existantes n'ont pas subi de régression visuelle importante.
- Corrige les problèmes directement liés à tes modifications.

## 8. RAPPORT FINAL

Présente un rapport comprenant :

1. L'identité visuelle retenue et sa justification.
2. La palette de couleurs avec les codes HEX.
3. Les typographies retenues.
4. Les design tokens créés ou modifiés.
5. Les composants partagés harmonisés.
6. Les fichiers créés ou modifiés.
7. Les tests et vérifications réalisés.
8. Les problèmes rencontrés.
9. Les recommandations pour les prochaines étapes.

**IMPORTANT :** travaille sur le projet existant. Inspecte avant de modifier, préserve les éléments validés et reste strictement dans le périmètre de cette étape.