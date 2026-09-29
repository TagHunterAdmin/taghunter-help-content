---
id: devices
title: 10. Postes, poste mère et réseau
app: common
audience: all
group: Playground
order: 340
summary: "Poste mère, postes satellites et poste opérateur ; le Wi-Fi Tag Hunter ou un routeur ; la fenêtre Appareils d'une partie."
---

# 10. Postes, poste mère et réseau

Dès qu'il y a plus d'un écran, il faut savoir qui fait quoi. Trois rôles, indépendants, choisis à l'installation et modifiables dans les Paramètres.

## Le poste mère {#network.mother}

Le poste sur lequel la partie est enregistrée. Les autres postes viennent y chercher les informations et lui renvoient leurs bips. Un seul poste mère, toujours le même, et toujours allumé en premier : c'est lui qui crée le Wi-Fi, les postes satellites le rejoignent ensuite. Réglage : **Paramètres → Réseau → Poste mère par défaut ? → Faire de cet appareil le poste mère**. Si plusieurs postes ont l'option, le premier démarré devient le poste mère.

Dans **Paramètres → Réseau**, la liste **Appareils appairés** propose sur chaque poste **Nommer poste mère**, qui transfère la partie vers ce poste. Trois boutons de secours sont dans **Paramètres → Réseau → Options avancées** :

- **Se reconnecter au poste mère** : pour un poste satellite qui a décroché.
- **Prendre le contrôle** : ce poste devient le poste mère de la partie en cours, avec les équipes et les scores tels qu'ils étaient.
- **Je ne suis pas un poste mère** : rétrograde ce poste en poste satellite.

Après l'un de ces changements, fermez et rouvrez Playground sur le poste concerné.

### Si le poste mère tombe en panne {#network.failover}

Si le poste mère s'éteint en pleine partie, un seul poste satellite prend le contrôle.

- **Avec un routeur**, les autres postes le rejoignent seuls, et le poste mère habituel, une fois rallumé, propose **Reprendre le contrôle ?** et récupère les bips enregistrés pendant son absence.
- **Avec le Wi-Fi du poste mère**, le poste satellite qui a repris garde le rôle jusqu'à la fin de la partie, comptes rendus imprimés, et on ne rallume pas l'ancien poste mère avant : il repartirait avec une version incomplète de la partie sans voir la nouvelle.

C'est la raison de proposer le routeur à qui ne peut pas se permettre d'interrompre une session. La marche à suivre est dans la [fiche 5](doc:fiche-satellite#fiche5.panne).

### Plusieurs parties {#network.parallel}

Un poste mère peut héberger plusieurs parties en même temps, mais chaque poste n'affiche qu'une partie à la fois. Pour deux parties en parallèle, lancez la seconde vers d'autres postes satellites, en partant d'une première puce différente.

Dans **Paramètres → Réseau**, un poste satellite affiche un seul poste mère, celui auquel il est connecté.

## Le Wi-Fi Tag Hunter {#network.wifi}

Par défaut, c'est le poste mère qui crée le réseau Wi-Fi (Windows l'appelle « point d'accès mobile »). Le nom du réseau et le mot de passe sont les mêmes pour tous vos postes, gérés dans le Studio, et descendent à la synchronisation : un poste satellite qui les connaît retrouve le réseau tout seul. Le Wi-Fi démarre avec Playground ; s'il ne tourne pas, **Paramètres → Réseau → Démarrer le point d'accès**. Il n'existe que sous Windows.

### Avec un routeur {#devices.router-pairing}

Avec un routeur Tag Hunter (TP-Link), c'est le routeur qui crée le Wi-Fi et tous les postes s'y connectent, poste mère compris (**Paramètres → Réseau → Routeur externe**). Le réseau ne dépend plus d'un ordinateur : si le poste mère s'éteint, les postes satellites restent connectés entre eux et rejoignent seuls le poste qui prend le contrôle. Avec le Wi-Fi du poste mère, ce réseau disparaît avec lui ; le poste satellite qui prend le contrôle crée le sien, avec le même nom, et les autres postes satellites doivent souvent être reconnectés à la main (coupez et rallumez le Wi-Fi de Windows, choisissez le réseau Tag Hunter).

Sur le routeur, désactivez l'isolation des clients (sur un TP-Link : Wireless → Wireless Advanced → Enable Client Isolation, décoché) : activée, les postes ne se voient pas.

> **Redémarrez après un changement.** Après tout changement dans **Paramètres → Réseau** (mode réseau, rôle du poste), fermez et rouvrez Playground sur les postes concernés : le changement n'est pris en compte qu'au redémarrage.

## Connecter les postes {#network.pairing}

La procédure est dans la [fiche 5](doc:fiche-satellite). Elle se fait une fois : l'appairage est mémorisé et les postes se reconnectent seuls à la session suivante dès qu'ils sont sur le même réseau. Si un poste satellite ne trouve pas le poste mère, **Connexion pas à pas** (**Paramètres → Réseau → Rejoindre un poste mère**) teste trois étapes, connexion au Wi-Fi, recherche du poste mère, ping, et dit laquelle échoue. Si le Wi-Fi n'attribue pas d'adresse, **Forcer une adresse IP fixe** débloque.

Les causes, dans l'ordre :

1. Le poste satellite connecté par Windows à un autre réseau mémorisé que le Tag Hunter (décochez la connexion automatique des autres réseaux, [fiche 9](doc:fiche-installation)).
2. Le pare-feu du poste mère (**Autoriser l'accès réseau**, dans Options avancées).
3. Un poste satellite qui diffuse son propre point d'accès.
4. L'isolation des clients sur le routeur.
5. Un point d'accès démarré avant l'application.
6. Un point d'accès que Windows a éteint tout seul faute d'appareil connecté (réglage « économie d'énergie » du point d'accès mobile, à désactiver, [fiche 9](doc:fiche-installation)).
7. Une bande Wi-Fi que la carte du poste satellite ne voit pas (bande 2,4 GHz sur le poste mère).

## Le poste opérateur {#network.operator}

Un poste qui gère et lance les parties sans jamais y jouer : l'accueil, la régie. Il ne télécharge que les données et la couverture des scénarios (pas les vidéos), n'a pas besoin de lecteur, et apparaît au lancement comme hébergeant la partie sans y participer. Réglage : **Paramètres → Préférences → Rôle de l'appareil → Poste opérateur**. Le changer resynchronise le contenu ; terminez la partie en cours avant.

## La fenêtre Appareils d'une partie {#network.game-devices}

Le bouton **Appareils** d'une partie lancée liste les postes en trois catégories. Chaque ligne indique ce que montre l'écran du poste : en jeu, en veille, classement, vidéo, consignes, résultats.

### Dans cette partie {#devices.bucket-in-game}

Les postes qui font tourner la partie : leurs bips comptent. **Reconnecter** ramène un écran égaré à la page de jeu, **Déconnecter** sort le poste de la partie.

### Appairés, disponibles au lancement {#devices.bucket-available}

Les postes appairés et allumés qui ne sont pas encore dans la partie. **Lancer ici** les fait rejoindre en une dizaine de secondes : c'est ainsi qu'on rajoute un poste satellite oublié à l'étape 3.

### Appairés, hors ligne {#devices.bucket-offline}

Les postes appairés qui ne répondent pas en ce moment. Ils reviendront seuls dès qu'ils seront rallumés et sur le même réseau.

### Diffuser une vidéo {#devices.play}

Cochez les postes, choisissez la vidéo (**Intro**, **Tutoriel** ou **Tutoriel + Intro**) puis **Lire** : elle démarre en même temps sur tous les postes cochés. Voir [Les vidéos](doc:videos).

### Arrêter une vidéo {#devices.stop}

**Arrêter** coupe la vidéo en cours sur les postes cochés, qui reviennent à l'écran de jeu.

## Gérer le parc {#network.fleet}

Dans le Studio, **Mes appareils** liste vos postes avec leur état, leur dernière apparition et leur version. Vous pouvez les renommer ou les révoquer (le poste devra s'appairer à nouveau), ce qui est la bonne façon de retirer une machine du parc.
