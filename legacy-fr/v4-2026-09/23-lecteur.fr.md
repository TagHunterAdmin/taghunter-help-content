---
id: reader
title: Le lecteur SportIdent
app: common
audience: all
group: 2 · Le matériel
order: 240
summary: "La station qui vide les puces et transmet les bips au logiciel, et son pilote Windows."
---

# Le lecteur SportIdent

Le **lecteur** est la station branchée en USB à l'ordinateur qui fait tourner le Playground.
C'est lui qui récupère les données enregistrées sur les puces et les transmet au logiciel :
sans lecteur, aucun bip n'entre dans le jeu.

C'est le point de passage obligé du joueur. Il se place à l'accueil, au départ, à l'arrivée,
là où vous voulez que les résultats se mettent à jour.

## Vérifier qu'il est en ligne {#reader.status}
La barre du haut du Playground affiche en permanence l'état du lecteur :

- **Lecteur SI connecté** (vert) : tout va bien ;
- **Lecteur SI non détecté** : voir ci-dessous ;
- **Vérification du lecteur…** : la détection est en cours.

Le détail se trouve dans **Paramètres → Matériel** : le lecteur y est identifié par son
VID/PID USB, avec son port COM. L'application s'y connecte automatiquement au démarrage de la
partie.

## Le pilote Windows {#reader.driver}
Sous Windows, le lecteur a besoin d'un **pilote** pour fonctionner. C'est de loin la cause
n° 1 d'un lecteur « invisible ».

Les mises à jour récentes de Windows 11 (**24H2**, **25H2**) durcissent la politique
d'intégrité du code des pilotes et activent l'**Intégrité de la mémoire** (Isolation du noyau)
par défaut. L'ancien pilote USB-série livré historiquement avec le lecteur SportIdent ne se
charge plus sous cette politique, le lecteur disparaît.

Trois situations, toutes diagnostiquées automatiquement dans
**Paramètres → Matériel**, bloc **Pilote USB SportIdent** :

| Situation | Ce que Windows montre | Solution |
| --- | --- | --- |
| **Pilote bloqué** | Le lecteur est branché mais Windows refuse de charger son pilote | Installer le pilote signé |
| **Pilote non installé** | Le lecteur apparaît dans « Autres périphériques », code 28 | Installer le pilote USB SportIdent |
| **Aucun lecteur** | Rien n'est détecté | Vérifier le câble et le port USB |

> **Le pilote signé actuel est compatible HVCI : vous n'avez pas besoin de désactiver
> l'Intégrité de la mémoire.** C'est le point important, beaucoup de tutoriels sur Internet
> conseillent de la désactiver, ce qui affaiblit la machine pour rien.

Après l'installation : **débranchez et rebranchez** le lecteur, puis appuyez sur
**Revérifier** dans la carte de statut. Elle doit passer au vert.

Une **solution de contournement manuelle** (remplacer le pilote SportIdent par le pilote
signé Silicon Labs CP210x depuis le Gestionnaire de périphériques) est documentée pas à pas
dans le même onglet, si l'installateur ne suffit pas. Elle doit être répétée pour **chaque**
lecteur ou dongle supplémentaire.

## Un appareil sans lecteur {#reader.optional}
Tous les appareils n'ont pas besoin d'un lecteur :

- un appareil **opérateur uniquement** ne joue jamais, donc n'a besoin ni de lecteur ni de
  pilote (voir [Mère, point d'accès et opérateur](doc:network-roles#roles.operator-only)) ;
- un appareil qui sert uniquement d'**écran de classement** n'en a pas besoin non plus.

Dans la fenêtre [Appareils](doc:devices), chaque appareil affiche s'il a un **lecteur
connecté** ou **aucun lecteur**, utile pour repérer, avant le lancement, une station qui ne
pourra pas encaisser de bips.

## Tester {#reader.test}
Le Playground embarque un banc de test complet : voir [Test du lecteur](doc:reader-test).
