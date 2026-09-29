---
id: scenarios
title: Les scénarios
app: common
audience: all
group: 1 · Les jeux
order: 140
summary: Ce qu'est un scénario, ce qu'il embarque, et comment il arrive du Studio jusqu'au terrain.
---

# Les scénarios

Un **scénario** est une partie jouable prête à l'emploi : un [type de jeu](doc:game-types),
une histoire, des médias, des textes, une typographie, un barème et les données propres au
jeu : énigmes, quêtes, points de contrôle, territoires. Les scénarios se créent dans le
**Studio** et se jouent sur le **Playground**.

## Ce que contient un scénario {#scenarios.what}
- Un **titre** et une **description**, par langue.
- Une **difficulté** (Facile, Moyen, Difficile) et un **public** (Mini-enfants, Enfants,
  Ados/Adultes), c'est le public qui détermine, entre autres, la liste de noms d'équipe
  utilisée pour les noms automatiques.
- Une **durée** conseillée, reprise par défaut au lancement.
- Les **médias** : image de couverture, images de jeu, [vidéo d'intro](doc:videos), sons.
- Les **textes affichés en jeu**, traduits langue par langue.
- Les **données de jeu** : les énigmes, quêtes, checkpoints ou territoires, et leur barème.
- Un **modèle par défaut** ([Les modèles](doc:patterns)), remplaçable au lancement.

## Vos scénarios et le catalogue {#scenarios.catalog}
La page d'accueil du Playground sépare deux blocs :

- **Vos scénarios** : ceux que vous possédez et pouvez lancer.
- **Disponible à l'achat** : le reste du catalogue, pour enrichir votre collection.

La recherche, le filtre de difficulté et le filtre de public s'appliquent aux deux. Le bouton
**Voir les détails du scénario** ouvre la fiche : description, version, durée, nombre de
quêtes ou d'énigmes, public, police et langues disponibles.

## Versions et synchronisation {#scenarios.versioning}
Le Studio est la source de vérité. Chaque scénario porte un numéro de version qui augmente à
chaque enregistrement, et le Playground récupère la dernière version lors de son cycle de
[synchronisation](doc:updates-and-sync) : aucune action sur place n'est nécessaire.

Une partie **déjà lancée** continue avec la version chargée à son démarrage ; le lancement
suivant prendra la nouvelle. La fiche d'un scénario affiche *Version installée X · dernière Y*
quand une mise à jour est disponible mais pas encore téléchargée.

Vous pouvez **supprimer** un scénario d'un appareil pour libérer de la place : ses fichiers
téléchargés partent immédiatement, et il sera retéléchargé à la prochaine synchronisation
s'il appartient toujours à votre compte.

## Importer un scénario {#scenarios.import}
Un scénario se crée de toutes pièces dans l'éditeur, ou s'importe depuis un **ZIP** d'un
scénario existant. L'import fait aussi migrer les anciens formats vers le schéma actuel.

## Le matériel qui va avec {#scenarios.material}
Un scénario ne vit pas seulement dans le logiciel : il a ses **livrets de jeu** et ses
**visuels de balise**. Voir [Le matériel des scénarios](doc:scenario-material).
