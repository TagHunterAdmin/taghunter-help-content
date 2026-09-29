---
id: migration
title: 19. Passer de l'ancienne version à Playground
app: common
audience: all
group: Sur le terrain
order: 530
summary: "Pour les licenciés équipés du serveur Raspberry, du routeur TP-Link et du boîtier Cisco : ce qui change et la marche à suivre."
---

# 19. Passer de l'ancienne version à Playground

Pour les licenciés équipés du serveur Raspberry, du routeur TP-Link et du boîtier Cisco.

## Ce qui change {#migration.changes}

| Avant | Maintenant |
|---|---|
| Le jeu tournait sur le serveur Raspberry, les ordinateurs affichaient une page Chrome. | Le jeu tourne dans l'application Playground installée sur vos ordinateurs. Le poste mère remplace le Raspberry. |
| SportIdent Reader, puis Tag Hunter Connect, puis le serveur local : trois programmes à lancer. | Un seul programme. Le lecteur est reconnu automatiquement. |
| Les jeux se créaient en ligne puis s'exportaient en zip vers le serveur. | Le Studio remplace la version en ligne. Les scénarios descendent automatiquement à la synchronisation. |
| Le boîtier Cisco validait la licence tous les trois mois. | Le poste se connecte à Internet de temps en temps pour synchroniser. Le boîtier n'est plus nécessaire. |
| Le routeur TP-Link créait le réseau « TagHunter ». | Il peut continuer à servir : c'est le « routeur externe » de Playground. Sinon, le poste mère crée le Wi-Fi lui-même. |
| Le cookie identifiait le poste. | Chaque poste porte un nom et s'appaire au poste mère une fois pour toutes. |

## Ce qui ne change pas {#migration.unchanged}

Vos balises, vos puces, votre lecteur, vos valises, vos visuels et vos livrets. Les modèles par défaut restent les mêmes, donc vos plaques restent valables.

## La marche à suivre {#migration.steps}

1. Installez Playground sur chacun de vos ordinateurs ([fiche 9](doc:fiche-installation)), avec l'adresse e-mail de votre compte.
2. Désignez votre poste mère, et choisissez entre le point d'accès du poste mère et votre TP-Link en routeur externe.
3. Appairez vos autres postes ([fiche 5](doc:fiche-satellite)).
4. Laissez la synchronisation télécharger vos scénarios.
5. Faites une partie de test en mode test, sur chaque type de jeu que vous exploitez.
6. Si vous aviez créé vos propres scénarios dans l'ancienne version, exportez-les en zip et envoyez-les-nous : nous les importons dans votre compte, et ils descendent sur vos postes à la synchronisation suivante.

Le serveur Raspberry, le boîtier Cisco et les cartes SD vous appartiennent ; ils ne servent plus, vous les gardez.
