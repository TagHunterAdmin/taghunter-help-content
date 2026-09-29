---
id: interface
title: Votre interface
app: common
audience: all
group: 3 · Playground
order: 390
summary: La barre de navigation, la page d'accueil et la page des parties lancées.
---

# Votre interface

Le Playground tient en trois écrans : la **barre de navigation**, la **page d'accueil** (vos
scénarios) et les **parties lancées**. Tout le reste s'ouvre depuis l'un des trois.

## La navigation {#interface.nav}
La barre du haut donne accès à :

- **Scénarios** : la page d'accueil.
- **Parties lancées** : les parties en cours et terminées.
- **Puces & Modèles** : le contenu embarqué sur cet appareil (puces, modèles, vidéos, images,
  noms d'équipe).
- **Paramètres** : la configuration de l'appareil.
- **Aide** : ce manuel.
- **Écran logo** : bascule à tout moment sur l'[écran de marque](doc:settings#settings.logo).
- **Verrouiller** : verrouille l'application ; la déverrouiller demande le
  [code PIN](doc:security-and-pin).

### Les indicateurs d'état {#interface.status}
À droite du bouton **Verrouiller**, une série d'icônes donne l'état de l'appareil d'un coup
d'œil :

- **la mère** : *Cet appareil est la mère*, *Cet appareil est connecté à la mère : …*, ou
  *Cet appareil n'est pas connecté à la mère* ;
- **le lecteur** : *Lecteur SI connecté* (vert) ou *Lecteur SI non détecté* ;
- **la synchronisation** : une pastille pendant les cycles, cliquable pour voir le détail ;
- le badge **TEST** si l'appareil est sur le canal de test.

Ce sont les trois choses à vérifier avant d'ouvrir : mère, lecteur, synchronisation.

En bas de page, une ligne discrète rappelle l'**identité de l'appareil**, son nom et son
compte, utile quand plusieurs machines se ressemblent.

## La page d'accueil {#interface.home}
Elle liste les scénarios, en deux blocs : **Vos scénarios** (ceux que vous possédez et pouvez
lancer) et **Disponible à l'achat** (le reste du catalogue).

**Trier et filtrer** : une zone de recherche, un filtre de **difficulté** (Facile, Moyen,
Difficile) et un filtre de **public** (Mini Kids, Kids, Ados/Adultes). Deux affichages sont
disponibles : **vue en grille** ou **vue en liste**.

**Sur chaque carte** : la durée, un bouton **Voir les détails du scénario** (description,
version, nombre de quêtes ou d'énigmes, public, police, langues), et les actions :

- **Lancer** : la configuration complète ;
- **Rapide** : un [lancement rapide](doc:launching-a-game#launch.quick-launch) depuis une
  configuration enregistrée, avec **Gérer les configurations enregistrées** ;
- **Rejoindre** : si une partie de ce scénario tourne déjà, l'appareil la rejoint au lieu d'en
  lancer une nouvelle ;
- **Nouvelle partie** : quand une partie est en cours et que vous en voulez une autre ;
- **Supprimer le scénario** : libère l'espace sur cet appareil ; il reviendra à la prochaine
  synchronisation.

## Les parties lancées {#interface.launched}
La page **Parties lancées** est le poste de commande. Elle sépare :

- **Parties sur la mère** : celles hébergées par l'appareil mère, visibles de tous les
  satellites ;
- **Cet appareil** : celles lancées ou rejointes depuis cette machine.

Si la mère est éteinte, la page l'indique (*Mère hors ligne, parties indisponibles*) plutôt
que d'afficher une liste vide trompeuse.

Chaque partie affiche son **scénario**, son **type de jeu**, son **identifiant**, sa date de
création et son statut (**Active** ou **Terminée**). Les parties terminées se déplient par
lot avec **Voir plus**. La liste se replie et se déplie en entier
(**Tout réduire** / **Tout déplier**).

Sélectionner une partie affiche en dessous sa **liste des équipes** : score en direct,
recherche par nom ou numéro de puce, tri par **nom** ou par **classement**, et un panneau
dépliable par équipe. Le détail de ce panneau est traité dans
[Gestion des équipes](doc:managing-teams).

## Les archives {#interface.archives}
Le bouton **Archivées** ouvre l'historique des parties archivées : date, nom, type, scénario,
nombre d'équipes, nombre de joueurs et état de synchronisation.

Une partie archivée ne conserve que son **résumé statistique** : les données détaillées sont
supprimées pour libérer de la place. Voir
[Gestion des parties](doc:managing-games#games.archive).
