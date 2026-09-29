---
id: reader-test
title: Le test du lecteur
app: common
audience: all
group: 3 · Playground
order: 360
summary: Vérifier le lecteur, lire une puce en direct et enregistrer un doigt à la main.
---

# Le test du lecteur

Le banc de test est le premier réflexe quand quelque chose cloche avec le matériel, et le
moyen le plus rapide d'enregistrer un lot de puces neuves. Il se trouve dans
**Paramètres → Matériel → Test du lecteur de puces**.

> Le test n'est disponible que dans l'**application de bureau**.

## Avant tout : le pilote {#reader-test.driver}
Si la carte de statut annonce qu'aucun lecteur n'est détecté, ce n'est presque jamais
l'application : c'est le **pilote Windows**. La marche à suivre complète est dans
[Le lecteur SportIdent](doc:reader#reader.driver), et le bloc **Pilote USB SportIdent**, juste en dessous, diagnostique le
cas exact (pilote bloqué, pilote absent, appareil absent) et propose l'installateur signé.

Le bouton **Actualiser** relance la détection après un rebranchement.

## Faire un test {#reader-test.run}
1. Branchez le lecteur.
2. **Démarrer le test** : le port s'ouvre, le statut passe à *À l'écoute*.
3. **Bipez une puce** dans la station.
4. Les données apparaissent immédiatement.

Pour chaque puce lue, l'écran affiche :

- l'**identifiant** de la puce et son **nombre de poinçons** ;
- si elle est **Enregistrée** (avec son nom et son numéro de clé) ou **Non enregistrée** ;
- le détail des poinçons : **Départ**, **Contrôle**, **Arrivée**, avec le code de balise et
  l'heure de passage.

La carte du haut décrit la **station maître** elle-même : son mode (*étendu*, *envoi auto*,
*handshake*), utile au support pour diagnostiquer une station mal configurée.

**Arrêter le test** libère le port. **Effacer** vide la liste des lectures affichées.

Si l'ouverture du port échoue : vérifiez le câble, assurez-vous qu'**aucune autre
application** n'utilise le lecteur, puis **Actualisez**.

## Ajouter un doigt manuellement {#reader-test.register}
C'est ici que l'on déclare les puces neuves. Toute puce lue et **non enregistrée** propose un
bouton **Enregistrer**, qui demande :

- **Clé n°** : le numéro que vous écrirez sur le boîtier. Refusé s'il est déjà utilisé.
- **Nom** *(obligatoire)*, par exemple *Alpha*.
- **Couleur** *(facultatif)*, par exemple *rouge*, quand vos puces sont physiquement
  colorées.

Enchaînez les puces sans arrêter le test : bipez, enregistrez, bipez la suivante. C'est la
façon la plus rapide de mettre en service un lot complet.

Les enregistrements faits ici fonctionnent **hors ligne** et remontent au Studio à la
prochaine synchronisation. Voir [Les puces](doc:cards#cards.register).

## À quoi ça sert d'autre {#reader-test.uses}
- **Vérifier une balise douteuse** avant l'ouverture : bipez-la, elle doit apparaître dans les
  poinçons.
- **Comprendre un score contesté** : la liste des poinçons montre exactement ce que la puce a
  vu, et dans quel ordre.
- **Contrôler l'heure** d'une station : un décalage d'horloge se voit tout de suite sur les
  heures de passage.
