---
id: security-and-pin
title: Code PIN et sécurité
app: common
audience: all
group: 3 · Playground
order: 340
summary: Le code PIN de l'appareil, les trois verrous qui l'utilisent et les codes de récupération hors ligne.
---

# Code PIN et sécurité

Sur site, l'ordinateur est souvent laissé à portée des joueurs. Le Playground peut exiger un
court code PIN avant quelques actions sensibles : cela protège des fausses manœuvres et des
visiteurs curieux.

## Votre code PIN {#security.pin}
Un code **à 4 chiffres**, stocké **haché** sur cet appareil. Aucune connexion Internet n'est
nécessaire pour l'utiliser. Il sert aux verrous ci-dessous et au bouton **Verrouiller** de la
barre de navigation.

Le définir se fait dans **Paramètres → Sécurité → Définir le code PIN** ; on le saisit deux
fois pour éviter la faute de frappe. Le même écran permet ensuite de le **modifier**.

> **Définir un code PIN n'active aucun verrou en soi.** Ce sont les interrupteurs ci-dessous
> qui décident où il est réclamé. Et inversement : **sans code PIN défini, chaque verrou est
> ignoré**, les actions se déroulent normalement.

## Où il est utilisé {#security.gates}
Trois interrupteurs indépendants, dans **Paramètres → Sécurité** :

- **Exiger le code PIN pour quitter une partie en cours** : demande le PIN avant de quitter la
  partie ou d'ouvrir le panneau opérateur. Empêche un joueur de sortir du jeu ou de le
  terminer.
- **Exiger le code PIN pour quitter l'écran logo** : l'[écran logo](doc:settings#settings.logo)
  devient un véritable verrou d'absence : personne ne revient à l'application sans le code.
- **Exiger le code PIN pour quitter le plein écran** : F11 ne suffit plus à sortir de la vue
  kiosque.

Le code PIN est aussi demandé pour quelques actions destructrices, comme la suppression d'un
scénario de l'appareil.

## Les codes de récupération {#security.recovery}
Que faire si le code PIN est oublié et que l'appareil est **hors ligne** ? C'est le rôle des
**codes de récupération** : un petit lot de codes **à usage unique**, de 8 chiffres, délivrés
par l'administrateur du Studio pour chaque client et embarqués sur l'appareil.

Saisir un code **efface le code PIN** de cet appareil, et l'opérateur peut alors en définir un
nouveau. Une bannière rappelle ensuite qu'il faut le refaire pour réactiver les protections.
Chaque code ne sert qu'une fois et est **signalé au Studio** à la synchronisation suivante.

Si aucun code n'est disponible sur l'appareil, la seule issue est de le reconnecter à Internet
pour réinitialiser le PIN par e-mail, ou de contacter votre administrateur.

## Le mode kiosque en pratique {#security.kiosk}
La combinaison qui tient le mieux sur un poste laissé aux joueurs :

1. **Plein écran au démarrage** activé, et **Lancer au démarrage** pour que la machine
   redémarre directement dans le jeu ;
2. **Écran logo au démarrage** avec votre logo ;
3. les **trois verrous PIN** actifs ;
4. un **appareil opérateur uniquement** à part, d'où vous pilotez tout
   ([Mère, point d'accès et opérateur](doc:network-roles#roles.operator-only)).

Un opérateur peut toujours reprendre la main sur un écran verrouillé grâce au geste caché des
**4 taps** en haut à droite.
