---
id: patterns
title: Les modèles
app: common
audience: all
group: 1 · Les jeux
order: 120
summary: Le modèle relie chaque réponse du scénario à une balise physique du terrain.
---

# Les modèles

Un **modèle** est la correspondance entre les *réponses* d'un scénario (quêtes, énigmes,
points de contrôle) et les *balises* posées sur le terrain. C'est la pièce qui permet de
rejouer le même scénario sur des sites différents, et de faire tourner plusieurs scénarios sur
un même jeu de balises.

Chaque modèle appartient à **un seul type de jeu**. Un modèle Mystery ne peut pas servir à un
scénario Quest, et inversement. Par exemple, le modèle *Ado/Adulte* est un modèle Mystery.

## Correspondances de balises {#patterns.assignments}
Chaque ligne d'un modèle épingle une position (l'énigme n° 1, la quête n° 3, le point de
contrôle n° 5) à une ou plusieurs **balises**. Biper la bonne balise à la bonne position
compte ; la mauvaise, non.

Attention à ne pas confondre les deux numéros portés par une balise (voir
[Les balises](doc:stations)) :

- le **numéro de balise**, écrit sur le matériel : 1, 2, 3… ;
- l'**identifiant** utilisé par le logiciel : **numéro + 30**.

*Exemple, sur un modèle Mystery :* l'identifiant de la balise de la **bonne réponse** de
l'énigme 1 est **31**, soit la balise numérotée **1**. L'identifiant de la balise de la
**mauvaise réponse** est **32**, soit la balise numérotée **2**.

Ce système permet de réutiliser un même modèle pour différents scénarios : seules les images
posées sur les balises changent.

## Voir les correspondances d'un scénario {#patterns.correspondence}
Pour savoir quelle balise correspond à quelle quête, énigme ou point de contrôle, ouvrez la
page **Modèles** et cliquez sur **« Voir les correspondances scénario »**. Le tableau complet
s'affiche, et peut être **imprimé en PDF**, c'est la feuille à emporter quand on installe le
terrain.

Sur le Playground, la même information est consultable hors ligne dans
**Puces & Modèles → Modèles**, avec le détail des affectations de chaque station.

## Modèles par défaut et modèles personnalisés {#patterns.default-custom}
La page Modèles distingue les **modèles par défaut**, fournis avec Tag Hunter, et vos
**modèles personnalisés**, créés pour votre site. Un scénario désigne un modèle par défaut,
mais vous pouvez en choisir un autre **au moment du lancement**, c'est ce qui permet
d'adapter un scénario à la disposition réelle de vos balises.

## Comment un modèle arrive sur le terrain {#patterns.sync}
Le Studio fait autorité. Modifier un modèle incrémente sa version ; le Playground récupère la
nouvelle version à son prochain cycle de [synchronisation](doc:updates-and-sync), sans aucune
action sur place. Une partie déjà lancée continue avec le modèle qu'elle a chargé au
démarrage.

> **Clash fait exception.** Depuis la refonte du type de jeu, les balises de Clash ne passent
> pas par un modèle : elles sont définies territoire par territoire dans le scénario, et
> ajustables au lancement via la grille **Balises de territoire (numéros de station)**.
