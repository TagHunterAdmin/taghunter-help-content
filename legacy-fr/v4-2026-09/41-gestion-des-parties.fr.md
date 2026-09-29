---
id: managing-games
title: Gestion des parties
app: common
audience: all
group: 3 · Playground
order: 420
summary: "Piloter une partie en cours : configuration, appareils, vidéos, temps, arrêt et archivage."
---

# Gestion des parties

Tout se pilote depuis l'encart d'une partie, dans **Parties lancées**. Voici chaque bouton et
ce qu'il fait réellement.

## Rejoindre la partie {#games.play}
**Jouer** fait entrer *cet* appareil dans la partie et affiche l'écran de jeu. C'est aussi la
façon de récupérer un écran qui a été fermé par erreur, la partie continue sur la mère, elle
ne dépend pas de la fenêtre.

## La configuration en cours de partie {#games.config}
**Config** ouvre la configuration de la partie **pendant** qu'elle tourne. On y retrouve les
mêmes champs qu'au lancement, regroupés en *Victoire*, *Paramètres*, *Options* et, pour Track,
*Options Parcours* : modèle, durée, durées d'affichage, mode daltonien, réinitialisation
automatique, mise en page d'attente, inscription automatique, réutilisation des puces, type de
victoire, mode de jeu, pondération des scores, malus par minute, mode test…

Les modifications s'appliquent **en direct** aux appareils de la partie. C'est ce qui permet
de corriger un réglage mal choisi sans tout relancer : rallonger l'affichage des images parce
que le groupe est plus jeune que prévu, par exemple.

## Ajouter du temps {#games.add-time}
**Temps +** ajoute des minutes à la partie en cours. Le compte à rebours se met à jour sur
**tous** les écrans en quelques secondes. Pratique quand un groupe est parti en retard.

## Les appareils {#games.devices}
**Appareils** ouvre la fenêtre des appareils de la partie : qui est dedans, qui peut la
rejoindre, qui est hors ligne. C'est de là qu'on **lance la partie en cours sur un autre
appareil**, qu'on **reconnecte** un écran perdu, ou qu'on **déconnecte** un appareil pour le
sortir de la partie. Voir [Les appareils](doc:devices).

## Les vidéos {#games.videos}
**Vidéos** déclenche manuellement, à distance, la vidéo d'**intro** ou le **tutoriel**, ou
les deux à la suite. Voir [Les vidéos](doc:videos#videos.manual).

## Les données brutes {#games.raw-data}
**Données** affiche les lectures de puces telles qu'elles sont arrivées : appareil, dernière
connexion, données de pointage. Honnêtement, il est peu probable que vous en ayez besoin,
mais c'est la vue qui tranche un litige ou qui montre au support ce qui s'est réellement
passé.

## L'impression {#games.print}
**Imprimer** imprime le compte rendu de **toutes les équipes ayant terminé**, en série. Voir
[L'impression](doc:printing).

## Arrêter la partie {#games.stop}
**Arrêter** marque la partie comme terminée et fige les scores. Une confirmation est demandée,
et l'application signale combien d'appareils sont encore dans la partie.

Une partie se termine aussi toute seule à l'expiration de sa durée.

## Archiver {#games.archive}
L'**archivage** ne conserve que le **résumé statistique** d'une partie et supprime
définitivement ses données détaillées (équipes, pointages, appareils, configuration). Le
résumé reste consultable dans la vue **Archivées** et dans le Studio.

- **Archiver** : une partie terminée.
- **Tout archiver** : toutes les parties terminées d'un coup. Les parties **actives** ne sont
  jamais touchées.

Un **archivage automatique** passe périodiquement pour libérer de l'espace et éviter que la
liste ne s'encombre ; seules les informations nécessaires aux statistiques sont conservées.
L'archivage manuel reste disponible à tout moment.

> **L'archivage est irréversible.** Imprimez ou exportez ce dont vous avez besoin avant.

## Supprimer {#games.delete}
**Supprimer** efface définitivement la partie et **toutes** ses données associées. C'est
l'action à réserver aux parties de test ratées. À la différence de l'archivage, elle ne laisse
aucun résumé.
