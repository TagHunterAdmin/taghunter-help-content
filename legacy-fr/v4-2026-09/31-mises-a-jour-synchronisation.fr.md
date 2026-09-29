---
id: updates-and-sync
title: Mises à jour et synchronisation
app: common
audience: all
group: 3 · Playground
order: 320
summary: "Deux mécanismes différents : la mise à jour change l'application, la synchronisation change votre contenu."
---

# Mises à jour et synchronisation

C'est la distinction la plus utile à comprendre avant une journée de jeu, parce qu'on les
confond tout le temps. **Ce sont deux choses différentes.**

| | **Mise à jour** | **Synchronisation** |
| --- | --- | --- |
| Ce qui change | L'**application** elle-même | Votre **contenu** de jeu |
| Déclenchement | Vous cliquez pour l'installer | Automatique |
| Effet sur vos données | Aucun | C'est justement le sujet |
| Où | Paramètres → Mises à jour | Paramètres → Synchronisation |

Modifier vos scénarios ne demande **jamais** de mettre à jour l'application, et mettre à jour
l'application ne retélécharge **pas** votre contenu.

## Les mises à jour {#updates.app}
Lorsque votre appareil est connecté à Internet, le logiciel **recherche automatiquement les
mises à jour**. Une mise à jour installe une nouvelle version de Tag Hunter sur cet appareil
et **ne touche pas à vos données** : scénarios, historique, préférences restent en place.

Il vous sera demandé de **cliquer** pour effectuer la mise à jour ; rien ne s'installe dans
votre dos. Si une partie est en cours, l'application vous prévient avant de redémarrer.

> **La mise à jour doit être faite sur chaque appareil.** Mettre à jour la mère ne met pas à
> jour les satellites.

L'onglet **Mises à jour** affiche la version actuelle, permet de **Rechercher des mises à
jour** à la main, et présente les nouveautés de la version disponible. Certaines versions sont
**requises** : sous une version plancher, l'application demande la mise à jour avant de
pouvoir continuer.

Un appareil peut aussi être placé sur le **canal de test** : il reçoit alors les versions en
avance et affiche un badge **TEST** dans la barre du haut.

## La synchronisation {#updates.sync}
La synchronisation **télécharge votre contenu** depuis Tag Hunter Studio vers cet appareil :
les nouveaux scénarios, vos puces, vos préférences, les nouveaux modèles, les images, les
vidéos, les mises en page de compte rendu, bref, tout ce dont vous avez besoin pour jouer,
même sans Internet ensuite.

Elle se fait **automatiquement**, sans action de votre part, dès que l'appareil est connecté à
Internet. Elle se déclenche au lancement de l'application, au retour au premier plan, à la
reconnexion réseau et périodiquement.

Le bouton **Synchroniser maintenant** (Paramètres → Synchronisation) force une vérification
immédiate. La page indique la dernière synchronisation, le volume téléchargé sur le cycle en
cours et l'état du réseau.

## Quand un élément échoue {#updates.failures}
Si un fichier ne passe pas, la synchronisation ne s'arrête pas : elle continue et signale les
**éléments non synchronisés**, avec la raison : erreur serveur, accès refusé, fichier
introuvable, délai réseau, disque plein, réponse corrompue. Vous pouvez **Tout réessayer**.

Un élément qui échoue de façon répétée est **signalé automatiquement au support**, et la page
l'indique. Vous n'avez rien à faire de plus.

En pratique : **synchronisez la veille**, pas le matin même. Les vidéos et les images sont ce
qu'il y a de plus lourd, et un scénario sans médias ne se joue pas correctement.
