---
id: quick-start
title: Démarrage rapide
app: common
audience: all
group: Introduction
order: 20
summary: "Lancer une partie et la gérer en quelques minutes : la partie du manuel à imprimer à part."
---

# Démarrage rapide : les bases

Ce chapitre est conçu pour être **imprimé à part** et gardé près de l'écran. Il suffit à
lancer une partie et à la piloter. Le reste du manuel détaille les concepts et les
fonctionnalités qui font de Tag Hunter Playground une solution complète.

## Avant de commencer {#quick.checklist}
Sur l'appareil qui va héberger la partie (la **mère**) :

1. Le **lecteur SportIdent** est branché en USB, l'indicateur de la barre du haut est vert
   (*Lecteur SI connecté*). Voir [Le lecteur SportIdent](doc:reader).
2. La **synchronisation** est passée au moins une fois avec Internet : vos scénarios, modèles
   et puces sont sur l'appareil. Voir [Mises à jour et synchronisation](doc:updates-and-sync).
3. Si vous jouez sur plusieurs écrans, les **appareils satellites** sont connectés à la mère.
   Voir [Mère, point d'accès et opérateur](doc:network-roles).
4. Les **balises** sont posées sur le terrain avec les bons visuels, dans l'ordre du modèle.
   Voir [Le matériel des scénarios](doc:scenario-material).

## Lancer une partie {#quick.launch}
Depuis la page d'accueil, chaque scénario que vous possédez porte deux boutons :

- **Lancer** : ouvre la configuration complète du lancement ;
- **Rapide** : part d'une configuration enregistrée à l'avance
  ([Lancement rapide](doc:launching-a-game#launch.quick-launch)). Avec une seule
  configuration enregistrée, le bouton lance immédiatement ; avec plusieurs, il ouvre un
  sélecteur.

Une fenêtre s'ouvre alors, en **trois étapes** :

**Étape 1 : la configuration.** Nom de la partie, nombre d'équipes, indice de la première
puce, [modèle](doc:patterns), durée, langue, vidéos au premier bip, inscription des joueurs,
réutilisation des puces, puis les réglages propres au type de jeu et la section **Avancé**.
Tous ces champs sont détaillés dans [Lancer une partie](doc:launching-a-game).

**Étape 2 : les équipes.** Nommez les équipes, attribuez-leur une puce, choisissez leur
langue, importez une liste depuis Excel/CSV si vous en avez une. Cette étape est sautée quand
les équipes s'inscrivent elles-mêmes.

**Étape 3 : les appareils.** Cochez les appareils appairés qui doivent faire tourner la
partie. Les appareils en ligne rejoignent en ~10 s ; un appareil hors ligne reçoit le
lancement dès qu'il se reconnecte (dans les 15 minutes). Le bouton final indique
**Lancer sur N appareils**.

> Un appareil ne peut faire tourner qu'**une seule partie à la fois**. S'il est déjà occupé,
> rejoignez la partie en cours au lieu d'en lancer une nouvelle.

## Pendant la partie {#quick.during}
Tout se pilote depuis **Parties lancées**. Sur l'encart de la partie :

| Bouton | Ce qu'il fait |
| --- | --- |
| **Jouer** | Rejoint la partie sur cet appareil (l'écran de jeu). |
| **Classements** | Ouvre le classement de la partie ou la page complète. |
| **Config** | Modifie la configuration **en cours de partie**. |
| **Appareils** | Qui est dans la partie, qui peut la rejoindre, qui est hors ligne. |
| **Vidéos** | Déclenche à distance la vidéo d'intro ou le tutoriel. |
| **Temps +** | Ajoute des minutes à la partie. |
| **Imprimer** | Imprime le compte rendu de toutes les équipes terminées. |
| **Arrêter** | Termine la partie et fige les scores. |
| **Archiver** | Ne conserve que le résumé statistique et libère l'espace. |

La liste des équipes se trouve sous la partie sélectionnée : score en direct, recherche par
nom ou numéro de puce, tri par nom ou par classement, et un panneau de détails par équipe
(énigmes, quêtes, balises, pointages, modification manuelle). Voir
[Gestion des équipes](doc:managing-teams).

## Si quelque chose ne va pas {#quick.troubleshooting}
- **Le lecteur n'est pas détecté** → [Test du lecteur](doc:reader-test), puis
  Paramètres → Matériel → Pilote USB.
- **Un appareil ne trouve pas la mère** → Paramètres → Réseau → *Connexion pas à pas*, et
  autorisez l'accès réseau dans le pare-feu **sur la mère**. Voir
  [Mère, point d'accès et opérateur](doc:network-roles).
- **Un bip n'a pas été pris en compte** → ouvrez les détails de l'équipe, onglet
  **Pointages** : il montre exactement ce qui était sur le doigt à chaque bip. Le statut de
  chaque énigme, quête ou balise se corrige à la main.
- **Une équipe s'est trompée de puce** → onglet **Modifier** du panneau d'équipe : nom,
  score, heure de début et de fin sont modifiables.
