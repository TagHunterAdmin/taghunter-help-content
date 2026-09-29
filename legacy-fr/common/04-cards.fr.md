---
id: cards
title: Puces
app: common
audience: all
group: Concepts
order: 35
summary: Comment les puces sont enregistrées, organisées et acheminées jusqu'au playground.
---

# Puces

Une **puce** est un jeton RFID physique qu'un joueur punche contre un lecteur. Chaque puce
possède un identifiant unique que le système enregistre sous `key_id`. Les puces sont
listées et gérées dans **Cards** (admin) ou **My Cards** (client) dans le studio, et dans
**Cards & Patterns** sur le playground.

## Enregistrer une puce {#cards.register}
Une puce devient connue du système la première fois qu'elle est punchée sur un lecteur
appairé. Une fois connue, vous pouvez lui donner un libellé (un nom convivial),
l'attribuer à un client et la regrouper avec d'autres dans un pool. Le studio fait
autorité — le playground récupère la dernière liste au moment de la synchronisation et
peut aussi enregistrer des puces hors ligne qui remonteront plus tard.

## Puces et modèles {#cards.vs-patterns}
Une puce indique *qui* joue ; un [modèle](doc:cards-and-patterns) indique *ce que
signifient ses punchs*. La même puce peut participer à différents modèles selon les
scénarios. Pour le jeu en équipe, voir [puces d'équipe](doc:cards-and-patterns#concepts.team-chips).
