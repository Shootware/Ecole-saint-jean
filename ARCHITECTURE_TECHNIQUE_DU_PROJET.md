# ÉTAPE 3 — ARCHITECTURE TECHNIQUE DU PROJET COLLÈGE SAINT-JEAN

Tu interviens sur le projet existant du Collège Saint-Jean, développé avec Next.js.

Les étapes précédentes ont permis de réaliser :
- Un audit technique et fonctionnel.
- Un cahier des charges fonctionnel.
- Une identification des modules du futur système.

Ta mission consiste maintenant à concevoir l'architecture technique complète du projet.

IMPORTANT : cette étape est consacrée à la conception. Ne commence pas encore l'implémentation.

## 1. ANALYSE DE L'EXISTANT

Examine à nouveau :
- La structure actuelle du projet.
- Les technologies installées.
- Les dépendances.
- Les composants.
- Le système de routage.
- Les éventuelles connexions backend.
- Les configurations existantes.

Ne pars jamais du principe que le projet est vierge.

## 2. ARCHITECTURE GÉNÉRALE

Propose une architecture permettant de gérer deux grands espaces :

A. Site institutionnel public.

B. Plateforme privée de gestion scolaire.

Explique comment ces deux espaces communiqueront et partageront les données nécessaires.

## 3. STACK TECHNIQUE

Évalue les technologies suivantes selon les besoins réels :

- Next.js.
- TypeScript.
- PostgreSQL.
- Prisma ou Drizzle.
- Supabase ou une solution équivalente.
- Auth.js ou une solution d'authentification adaptée.
- Tailwind CSS.
- shadcn/ui.
- React Hook Form.
- Zod.
- Playwright.

Pour chaque technologie :
- Explique son rôle.
- Justifie son utilité.
- Précise si elle est déjà installée.
- Indique si elle doit être conservée, ajoutée ou remplacée.

Ne recommande pas une bibliothèque uniquement parce qu'elle est populaire.

## 4. ARCHITECTURE BACKEND

Définis l'organisation des éléments suivants :

- Routes API ou Server Actions.
- Services métier.
- Accès aux données.
- Validation.
- Gestion des erreurs.
- Authentification.
- Autorisations.
- Gestion des fichiers.

Précise les responsabilités de chaque couche.

## 5. CONCEPTION DE LA BASE DE DONNÉES

Propose les principales entités et leurs relations.

Étudie notamment :

- User.
- Role.
- Permission.
- Student.
- Parent.
- Teacher.
- Class.
- Subject.
- AcademicYear.
- Enrollment.
- Grade.
- Assessment.
- ReportCard.
- Attendance.
- Timetable.
- News.
- Event.
- Gallery.
- PreRegistration.
- Payment.

Cette liste est indicative. Adapte-la au cahier des charges et évite les doublons.

Présente :
- Les entités.
- Leurs principaux attributs.
- Les relations.
- Les contraintes d'intégrité.
- Les données sensibles.

Ne fixe pas de règles scolaires ou financières qui n'ont pas encore été confirmées par l'établissement.

## 6. ARCHITECTURE DES DOSSIERS

Propose une organisation claire et professionnelle compatible avec la structure Next.js actuelle.

Prévois notamment la séparation entre :
- Pages publiques.
- Espaces privés.
- Composants partagés.
- Logique métier.
- Base de données.
- Authentification.
- Validation.
- Types.
- Utilitaires.
- Tests.

Ne propose pas de déplacer les fichiers existants sans raison technique.

## 7. SÉCURITÉ

Définis une stratégie concernant :
- Les sessions.
- Les rôles.
- Les permissions.
- Les données personnelles des élèves.
- Les accès aux bulletins.
- Les fichiers téléversés.
- Les formulaires publics.
- Les sauvegardes.

Les contrôles d'autorisation devront être effectués côté serveur.

## 8. ÉVOLUTIVITÉ

L'architecture doit permettre d'ajouter progressivement :
- Le tableau de bord administratif.
- La gestion pédagogique.
- L'espace enseignant.
- L'espace élève.
- L'espace parent.
- La gestion financière.

Évite de construire prématurément des systèmes complexes qui ne sont pas encore nécessaires.

## 9. LIVRABLES ATTENDUS

Produis :

1. Architecture technique globale.
2. Stack technologique définitive recommandée.
3. Justification des choix.
4. Schéma de communication des différentes couches.
5. Modèle conceptuel de données.
6. Proposition d'organisation des dossiers.
7. Stratégie d'authentification et de permissions.
8. Stratégie de sécurité.
9. Plan d'installation des technologies manquantes.
10. Ordre recommandé d'implémentation.

## RÈGLES STRICTES

- Conserve Next.js.
- Respecte le travail déjà effectué.
- Ne supprime aucun fichier.
- N'installe aucune dépendance.
- Ne modifie pas la base de données.
- Ne lance aucune migration.
- Ne modifie pas les variables d'environnement.
- Ne commence pas le développement.

Cette étape doit produire une architecture documentée, réaliste et validable avant toute implémentation. 