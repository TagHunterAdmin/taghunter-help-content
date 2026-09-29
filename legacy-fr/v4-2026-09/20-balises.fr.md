---
id: stations
title: Les balises
app: common
audience: all
group: 2 · Le matériel
order: 210
summary: Le jeu de 24 balises SportIdent, et la différence entre numéro de balise et identifiant.
---

# Les balises

La **balise** est le point à atteindre sur le terrain : c'est elle que les joueurs bipent avec
leur puce. Tag Hunter est livré avec un **jeu de 24 balises** fabriquées en Allemagne par
**SportIdent**.

- **Garanties**, **étanches**, conçues pour l'extérieur.
- **Pile remplaçable** : pas de balise à jeter quand la batterie faiblit.

## Numéro de balise et identifiant {#stations.numbering}
Chaque balise porte deux nombres, et c'est la source de confusion la plus fréquente :

- le **numéro de balise** : celui qui est écrit sur le matériel (1, 2, 3… 24) ;
- l'**identifiant** : celui que manipule le logiciel.

> **Identifiant = numéro de balise + 30.**
>
> La balise n° 1 a l'identifiant 31. La balise n° 24 a l'identifiant 54.

Les [modèles](doc:patterns) et les correspondances de scénario s'expriment en identifiants ;
les visuels, les valises et les consignes de terrain s'expriment en numéros. Quand un écran
vous demande des « numéros de station », il attend le numéro écrit sur la balise, pas
l'identifiant interne.

## Poser les balises {#stations.setup}
1. Imprimez la correspondance du scénario
   ([Voir les correspondances scénario](doc:patterns#patterns.correspondence)).
2. Posez chaque balise à son emplacement, avec le [visuel](doc:scenario-material) qui lui
   correspond.
3. Vérifiez que la balise répond : un bip de puce doit déclencher son signal.

## Balises particulières {#stations.special}
Certains jeux réservent des balises à un usage précis : une **balise d'arrivée** pour marquer
la fin d'un parcours, ou la **station de purge** de Clash (station 25 par défaut) qui déclenche
la remise à neutre. Ces balises sont configurées au lancement ; veillez à ce qu'elles
n'entrent pas en conflit avec une balise de jeu, le Playground bloque le lancement en cas de
collision.

## Entretien {#stations.maintenance}
- Rentrez les balises après usage ; l'étanchéité protège de la pluie, pas d'une immersion
  prolongée.
- Changez la pile dès qu'une balise met du temps à répondre.
- Rangez chaque balise dans la valise correspondant à son numéro : le
  [visuel du scénario](doc:scenario-material) est ainsi toujours au bon endroit.
