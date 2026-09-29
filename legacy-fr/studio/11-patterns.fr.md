---
id: patterns
title: Modèles
app: studio
audience: client
group: Création
order: 45
summary: Construire un modèle — comment chaque position correspond à une station, et comment les modèles parviennent aux jeux.
---

# Modèles

Un modèle est le pont entre les cartes que vos joueurs pointent et la logique de jeu qui les
score. Chaque ligne d'un modèle fait correspondre une *position* (une énigme, une quête, un
point de passage — selon le type de jeu) à une ou plusieurs *stations* (des points concrets
sur le terrain).

Pour les concepts de cartes, de modèles et de jeu en équipe, voir [Cartes et modèles](doc:cards-and-patterns).

## Correspondances de stations {#patterns.assignments}
Chaque ligne épingle une position à une ou plusieurs stations. Une station est un lecteur
réel : pointer sa carte à la bonne position compte ; à la mauvaise position, non. Le même
modèle peut être réutilisé sur des scénarios qui partagent sa forme.

## Envoyer un modèle au playground
Les modèles sont récupérés par le playground au moment de la synchronisation. Modifier un
modèle incrémente sa version, si bien qu'un playground appairé prendra en compte la
modification à son prochain cycle — aucune action sur site n'est requise.
