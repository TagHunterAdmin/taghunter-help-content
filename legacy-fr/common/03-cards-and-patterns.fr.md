---
id: cards-and-patterns
title: Puces et modèles
app: common
audience: all
group: Concepts
order: 30
summary: Comment les puces RFID et les modèles relient un punch physique à la logique du jeu.
---

# Puces et modèles

Une **puce** est un jeton RFID physique qu'un joueur punche contre un lecteur. Un
**modèle** associe ces punchs à une signification de jeu — à quelle quête, énigme ou
point de contrôle une puce donnée correspond.

## Les modèles sont imbriqués {#concepts.pattern-shape}
Un modèle est stocké sous la forme d'une structure imbriquée composée d'un index et
d'affectations par position. La logique du jeu doit lire le routage *aplati* plutôt que la
forme brute stockée, sinon les punchs ne correspondront pas aux cibles attendues.

## Jeu en équipe {#concepts.team-chips}
En mode équipe, les membres punchent avec leurs **propres** puces plutôt qu'avec une seule
clé partagée, de sorte que l'activité d'une équipe est l'union de toutes les puces de ses
membres.
