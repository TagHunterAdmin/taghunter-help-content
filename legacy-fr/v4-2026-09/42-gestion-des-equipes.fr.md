---
id: managing-teams
title: Gestion des équipes
app: common
audience: all
group: 3 · Playground
order: 430
summary: "Le panneau d'une équipe : résumé, correction des résultats, pointages et actions."
---

# Gestion des équipes

Sous la partie sélectionnée s'affiche la **liste des équipes**. Chaque ligne se déplie sur un
panneau complet ; c'est là que se règlent tous les cas particuliers d'une journée de jeu.

La liste se cherche par **nom ou numéro de puce**, se trie par **nom** ou par **classement**,
et se déplie ou se réduit entièrement.

## Le résumé {#teams.summary}
En tête du panneau : le **score**, le **nom** de l'équipe, sa **puce**, ses heures de **début**
et de **fin**, et son **statut**. Les équipes qui n'ont pas encore bipé sont *Non commencée* ;
celles qui jouent encore, *Non terminée*.

Selon le type de jeu s'y ajoutent : *Trouvées*, *Niveau*, *Temps*, *Quêtes*, *Points de
quête*, *Bonus combo* et *Score total*, avec le **détail des combos** (combo-2, combo-4,
combo-6). En mode Équipe avec pondération, un badge indique l'effectif et le **coefficient**
appliqué.

## Ajouter une équipe à la main {#teams.add}
**Ajouter une équipe** crée une équipe en cours de partie : nom (ou **nom aléatoire** tiré de
la liste), puce, coéquipiers, **langue d'affichage** et, en Track multi-parcours, le
**parcours** attribué : pensez à lui remettre la bonne carte.

## Corriger une équipe {#teams.edit}
L'onglet **Modifier** permet de rectifier ce qui doit l'être : **nom de l'équipe**, **score**,
**heure de début** et **heure de fin** (au format HH:MM:SS). On peut aussi renommer une équipe
d'un **double-clic** sur son nom.

C'est la soupape indispensable : une équipe partie sans biper, une puce échangée entre deux
groupes, un chrono lancé trop tôt, tout se rattrape ici sans casser la partie.

## Le détail selon le type de jeu {#teams.details}
Le panneau **Détails** ouvre des onglets qui dépendent du type de jeu.

### Quest {#teams.tagquest}
- **Quêtes** : la chronologie des quêtes réalisées, avec les points et l'heure.
- **Décompte des quêtes** : combien de fois chaque quête a été trouvée, avec des boutons
  **+/−** pour **ajuster** le nombre de réalisations quête par quête.
- **Pointages** : ce qu'il y avait sur le doigt à chaque bip.

### Mystery {#teams.mystery}
- **Énigmes** : le statut de chaque énigme (*Trouvée*, *Fausse*, *Non trouvée*, *Les deux
  pointées*) avec ses points. Chaque statut est **modifiable à la main**, et un bouton
  *Rétablir la valeur détectée* annule la correction.
- **Pointages**.

### Track {#teams.tracks}
- **Balises** : le statut de chaque point de contrôle (*Trouvée*, *Fausse*, *Non trouvée*).
- **Pointages**.

### Clash {#teams.clash}
Les clans remplacent les équipes : le panneau d'un clan affiche ses **points**, ses
**membres**, ses **validations**, les **territoires** qu'il contrôle, la liste des puces
liées, et permet d'**ajouter ou retirer une puce** du clan en cours de partie.

## Les pointages {#teams.punches}
L'onglet **Pointages** est la vérité brute : pour chaque lecture, le **code de balise** et
l'**heure de pointage**. Quand un joueur conteste un résultat, c'est ici qu'on tranche : on
voit exactement ce que la puce a vu, et dans quel ordre.

## Les actions sur une équipe {#teams.actions}
- **Terminer l'équipe** : arrête son chronomètre et la marque comme terminée. C'est ce qu'on
  fait quand une équipe abandonne ou rend son matériel sans biper l'arrivée.
- **Retirer l'équipe** : la sort de la partie ; ses validations sont **définitivement
  supprimées**. Irréversible.
- **Imprimer le compte rendu** : le ticket de l'équipe ([L'impression](doc:printing)).
- **Afficher le résumé sur un appareil** : envoie son résultat final vers un appareil appairé.
- **Tester cette équipe** : simule son parcours, pour vérifier un barème sans mobiliser de
  joueurs.
- **Langue d'affichage de l'équipe** : voir
  [Lancer une partie](doc:launching-a-game#team.language).
- **Coéquipiers** : ajouter ou retirer un membre, et lui attribuer sa puce.

## Les équipes en attente {#teams.pending}
Quand l'auto-inscription est active, les équipes apparaissent au fur et à mesure des premiers
bips. Une ligne de file d'attente signale celles qui sont en cours d'inscription, ce qui
permet de suivre le remplissage sans rafraîchir.
