---
id: statistics
title: Statistiques
app: studio
audience: client
group: Rapports
order: 80
summary: Comment les statistiques de résumé de jeu remontent du jeu sur site vers le studio.
---

# Statistiques

La vue Statistiques agrège les enregistrements de **résumé de jeu** renvoyés depuis le jeu
sur site. Chaque jeu terminé sur le playground émet un résumé, et le studio les combine dans
le temps et à travers les clients.

## Ce qui est enregistré {#statistics.what}
Chaque résumé capture le scénario, l'identifiant du jeu lancé, les horodatages de début et de
fin, les noms d'équipe et les scores finaux. Les pointages individuels ne sont pas inclus —
ceux-ci restent sur le playground à des fins de diagnostic.

## Quels jeux sont retenus {#statistics.qualifying}
Un jeu contribue aux statistiques uniquement s'il a démarré, s'est terminé et a comporté au
moins un score non nul. Les essais de test sont exclus automatiquement, de sorte que les tests
accidentels sur site ne faussent pas les totaux.

## Périmètre client vs administrateur {#statistics.scope}
Les clients ne voient que leurs propres agrégats. Les administrateurs voient les statistiques
de tous les clients et peuvent découper les données par client, scénario ou type de jeu.

## Archive locale sur le playground {#statistics.archive}
Le playground conserve sa propre archive locale des résumés de jeu (en plus de les envoyer au
studio), de sorte qu'un appareil hors ligne peut toujours afficher son propre historique de
jeu récent. Le studio demeure la source de vérité pour les totaux entre appareils.
