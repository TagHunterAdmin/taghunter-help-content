---
id: patterns
title: 4. Les modèles
app: common
audience: all
group: Les bases
order: 240
summary: "Le lien entre les réponses d'un scénario et les numéros de balises : les modèles par défaut et comment en créer un."
---

# 4. Les modèles

Un modèle relie les réponses d'un scénario (quêtes, énigmes, points de contrôle) aux numéros des balises posées sur le terrain. C'est ce qui permet de rejouer le même scénario sur des sites différents, et de faire tourner plusieurs scénarios sur le même jeu de balises : seuls les visuels posés sur les balises changent.

Chaque modèle appartient à un type de jeu. Un scénario désigne un modèle par défaut ; vous pouvez en choisir un autre au lancement pour l'adapter à la disposition réelle de vos balises.

## Les modèles par défaut {#patterns.defaults}

| Type | Modèle | Balises |
|---|---|---|
| Quest | Visuel Balise | Image 1 : 3 / 22 / 16 / 9 (6 pts) ; Image 2 : 11 / 23 / 20 / 5 (5 pts) ; Image 3 : 6 / 15 / 17 / 4 (4 pts) ; Image 4 : 13 / 18 / 12 / 2 (3 pts) ; Image 5 : 21 / 19 / 8 / 10 (2 pts) ; Image 6 : 24 / 7 / 1 / 14 (1 pt) |
| Mystery | Mini Kids | Bonnes réponses : 1, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 |
| Mystery | Kids | Bonnes réponses : 1, 3, 5, 8, 10, 11, 14, 15, 18, 19, 22, 23 |
| Mystery | Ados-Adultes | Bonnes réponses : 1, 4, 6, 7, 9, 12, 13, 15, 18, 20, 22, 23 |
| Track | 24 balises, ordre croissant | Point de contrôle 1 = balise 1, 2 = balise 2 … 24 = balise 24 |
| Track | 24 balises, standard | 1→3, 2→11, 3→19, 4→4, 5→14, 6→8, 7→17, 8→5, 9→20, 10→23, 11→7, 12→12, 13→16, 14→1, 15→21, 16→13, 17→9, 18→18, 19→2, 20→24, 21→15, 22→22, 23→6, 24→10 |

En Mystery, les balises sont posées par paires (1/2, 3/4 … 23/24) : une paire par énigme, une bonne et une mauvaise réponse.

## Les correspondances {#patterns.assignments}

Vos visuels portent le numéro de la balise qui leur correspond : il n'y a rien d'autre à savoir pour poser le terrain. Pour un modèle personnalisé, **Paramètres → Puces et modèles → Modèles → Détails** affiche sur le poste la balise attendue pour chaque réponse.

Pour en garder une version papier, ouvrez le scénario dans le Studio : la section **Récapitulatif du scénario** montre chaque image avec sa balise selon le modèle choisi, et **Ouvrir la version imprimable** l'imprime ou l'enregistre en PDF.

## Créer un modèle {#patterns.create}

Dans le Studio, **Mes modèles**. Donnez-lui un nom (c'est celui qui apparaîtra dans la liste au lancement), choisissez le nombre d'énigmes, d'images ou de points de contrôle, puis indiquez pour chacun la ou les balises attendues. Le modèle descend sur vos postes à la synchronisation suivante.

> **Clash n'utilise pas de modèle.** Ses balises sont définies territoire par territoire dans le scénario.
