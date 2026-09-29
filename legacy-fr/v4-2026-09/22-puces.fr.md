---
id: cards
title: Les puces
app: common
audience: all
group: 2 · Le matériel
order: 230
summary: "Les doigts électroniques SportIdent : ce qu'ils enregistrent, comment on les déclare et comment on les attribue."
---

# Les puces

La **puce**, aussi appelée **doigt**, est le seul matériel que le joueur porte sur lui. Elle
vient elle aussi de chez **SportIdent** : robuste, étanche, légère, avec un cordon pour la
garder au poignet ou au doigt.

Son rôle est simple : **biper les balises** et **enregistrer** ce qu'elle a bipé. La puce
conserve la trace de chaque balise touchée et de l'heure du passage. Au retour du joueur, le
[lecteur](doc:reader) vide cette mémoire et transmet tout au logiciel d'un seul coup, c'est
ce qui rend la restitution des résultats instantanée, même avec beaucoup de participants.

## Numéro et identifiant {#cards.numbering}
Comme les balises, une puce porte deux références :

- son **numéro de clé** (n° 1, n° 2, …), celui que vous lisez sur le boîtier et qui sert à
  distribuer le matériel ;
- son **identifiant** unique, gravé en usine, qui identifie la puce auprès du système.

Les écrans affichent souvent les deux, sous la forme *Puce n°3, Alpha (ID : 2078145)*.

## Enregistrer une puce {#cards.register}
Une puce devient connue du système la première fois qu'elle est bipée sur un lecteur appairé.
Elle apparaît alors comme **Non enregistrée**, avec un bouton **Enregistrer** qui demande :

- un **numéro de clé**, refusé s'il est déjà pris ;
- un **nom** (obligatoire), par exemple *Alpha* ;
- une **couleur** (facultative), pratique quand vos puces sont physiquement de couleurs
  différentes.

Le moyen le plus simple d'en enregistrer plusieurs d'affilée est le
[test du lecteur](doc:reader-test) : démarrez le test, bipez les puces l'une après l'autre, et
enregistrez-les au fil de l'eau.

Le **Studio** fait autorité sur la liste des puces (**Mes puces**). Le Playground récupère la
dernière liste à la synchronisation, et peut aussi enregistrer des puces **hors ligne** : les
nouvelles remonteront à la prochaine connexion.

## Puces et modèles {#cards.vs-patterns}
Une puce dit **qui** joue. Un [modèle](doc:patterns) dit **ce que signifient ses bips**. La
même puce peut donc servir à des scénarios complètement différents ; c'est le modèle chargé
au lancement qui donne un sens à chaque balise touchée.

## Puces et équipes {#cards.teams}
Selon le mode de jeu, une équipe correspond à une seule puce ou à plusieurs :

- **Solo** : une puce = une équipe.
- **Équipe** : chaque membre porte **sa propre puce**, et l'activité de l'équipe est l'union
  des bips de tous ses membres. Personne n'attend son tour derrière un porteur unique.

Au lancement, l'**indice de la première puce** indique à partir de quel numéro de clé
distribuer les puces, et l'attribution se fait ensuite dans l'ordre. Le nombre d'équipes ne
peut pas dépasser le nombre de puces disponibles.

## Réutiliser les puces {#cards.reuse}
Avec un parc de puces limité, l'option **Réutiliser les puces** permet à une puce ayant
terminé sa partie de repartir avec une nouvelle équipe après un **délai** que vous fixez. Le
délai évite qu'un re-bip immédiat et accidentel ne compte deux fois. Voir
[Lancer une partie](doc:launching-a-game#launch.reuse-cards).

## Où les gérer {#cards.where}
- **Playground → Puces & Modèles → Puces** : la liste embarquée sur l'appareil, utilisable
  hors ligne.
- **Studio → Mes puces** : la liste de référence de votre compte.
