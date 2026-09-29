---
id: scenarios
title: Scénarios
app: common
audience: all
group: Concepts
order: 25
summary: Ce qu'est un scénario, comment il se modifie et comment il parvient au playground.
---

# Scénarios

Un **scénario** est une configuration jouable d'un type de jeu — son histoire, ses médias,
son texte, sa typographie, ses options de score et ses données propres au jeu (énigmes,
quêtes, points de contrôle). Les scénarios sont créés dans le Studio et joués sur le Playground.

## Ce que contient un scénario {#scenarios.what}
Chaque scénario choisit un [type de jeu](doc:game-types), puis porte les données dont ce
type de jeu a besoin ainsi que la présentation commune à tous : titre et description (par
langue), médias (images, vidéo, son), typographie et les chaînes de texte affichées en
cours de jeu. Le Playground prend un scénario et un public, puis joue le runtime correspondant.

## Synchronisation et versionnage {#scenarios.versioning}
Le Studio est la source de vérité. Chaque scénario porte un numéro de version entier qui
augmente lorsque vous enregistrez une modification, et le Playground récupère la dernière
version lors de son cycle de synchronisation — aucune action sur place n'est requise. Un
scénario en cours d'exécution sur le Playground continue d'utiliser la version avec laquelle
il a démarré ; le prochain lancement adoptera la nouvelle.

## Importer des scénarios {#scenarios.import}
Les scénarios peuvent être créés de toutes pièces dans l'éditeur ou importés depuis un ZIP
d'un scénario existant. L'importateur fait aussi migrer les anciens formats de type de jeu
(par ex. `maximus` devient `tracks`) vers le schéma actuel.
