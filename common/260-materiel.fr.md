---
id: hardware
title: 6. Le matériel
app: common
audience: all
group: Les bases
order: 260
summary: "Balises, supports et visuels, livrets, puces, lecteur, routeur et batterie."
aliases:
  - cards#hardware.cards
---

# 6. Le matériel

## Les balises {#hardware.stations}

Vingt-quatre balises numérotées, étanches aux projections, utilisables de −20 à +50 °C. Elles s'éteignent seules au bout de 4 h sans bip ; la puce SERVICE OFF les éteint tout de suite. Certaines balises ont un rôle particulier selon le jeu : FIN DE PARTIE, EFFACER, MALUS, PURGE.

Le seul numéro qui compte est celui écrit sur la balise. Son petit écran affiche un identifiant interne, numéro + 30 (la balise 1 affiche 31) : c'est normal, le logiciel n'utilise que le numéro.

## Les supports et les visuels {#hardware.supports}

Une balise se pose presque toujours dans un support qui porte le visuel du scénario ; l'exception est Track en mode Enquête, où les balises sont posées nues, sans aucun indice sur le terrain. Le support standard est une valise : cordon pour l'accrocher, lampe pour la repérer en intérieur sombre ou en soirée, et un rangement pour les visuels. Sur un site permanent (accrobranche, laser game, parcours aménagé), des supports fixes peuvent être installés à demeure.

Sur chaque balise, un visuel propre au scénario : l'image d'une quête, la réponse d'une énigme, le repère d'un point de contrôle. C'est ce que le joueur lit pour décider s'il bipe ici. Deux façons de le mettre en place : l'insert plexi de la valise, dans lequel vous glissez votre visuel imprimé et plastifié, ou une plaque métal imprimée par nos soins, sur commande. Un visuel plastifié peut porter deux scénarios, recto verso ou côte à côte, pour faire tourner deux scénarios en parallèle sur les mêmes balises (un pour les enfants, un pour les adultes qui les accompagnent).

La règle de rangement : le visuel vit dans la valise de la balise à laquelle il correspond. Changer de scénario revient à retourner les visuels.

## Les livrets {#hardware.booklets}

Mystery a besoin d'un vrai livret : c'est là que sont les énigmes. Quest, Track et Clash se contentent d'une feuille. Les fichiers sont fournis ; imprimez-les simplement pour un usage ponctuel, plastifiés pour un usage quotidien.

## Les puces {#hardware.cards}

La puce est le seul matériel que porte le joueur, au doigt ou au poignet. Elle enregistre chaque balise bipée avec l'heure ; au retour, le lecteur vide cette mémoire d'un coup, ce qui rend les résultats instantanés même avec beaucoup de participants. Chaque puce porte un numéro (celui que vous écrivez dessus) et un identifiant d'usine ; les écrans affichent les deux.

Au lancement, le numéro de la première puce indique à partir de quelle puce vous distribuez ; les équipes sont servies dans l'ordre. C'est ce qui permet deux parties en parallèle sur le même parc : la première part de la puce 1, la seconde de la puce 20. L'option **Réutiliser les puces** permet à une puce ayant terminé de repartir avec une nouvelle équipe après un délai (le délai évite qu'un re-bip accidentel ne compte deux fois).

Une puce par équipe en Mystery et Track ; une puce par joueur en Quest et Clash. En Quest, mode Équipe : chaque joueur porte sa puce et l'activité de l'équipe est l'ensemble des bips de ses membres ; mode Solo : une puce est une équipe.

Pour enregistrer un lot de puces neuves, voir la [fiche 10](doc:fiche-puces). La liste complète est dans **Paramètres → Puces et modèles** sur le poste, et dans **Mes puces** sur le Studio.

## Le lecteur {#hardware.reader}

La station branchée en USB. C'est le point de passage obligé : à l'accueil, au départ, à l'arrivée, là où vous voulez que les résultats se mettent à jour. L'icône des broches, à droite de la barre du haut, affiche son état en permanence : verte, le lecteur est connecté ; grise, il n'est pas détecté. Un poste opérateur ou un poste qui n'affiche qu'un classement n'a pas besoin de lecteur.

Sous Windows, le lecteur a besoin d'un pilote, et c'est la cause n° 1 d'un lecteur invisible : les versions récentes de Windows 11 refusent l'ancien pilote. **Paramètres → Matériel** diagnostique le cas (pilote bloqué, pilote absent, aucun lecteur) et propose l'installation du pilote signé. Vous n'avez pas à désactiver l'Intégrité de la mémoire de Windows. Après installation : débranchez, rebranchez, **Revérifier**.

## Le test du lecteur {#hardware.reader-test}

**Paramètres → Matériel → Test du lecteur** : démarrez le test, bipez une puce, tout s'affiche (numéro, enregistrée ou non, liste des bips avec balise et heure). Il sert à enregistrer un lot de puces neuves, à vérifier une balise douteuse avant l'ouverture, à comprendre un score contesté, et à repérer une balise dont l'heure est décalée. Si le port ne s'ouvre pas : le câble, une autre application qui utilise le lecteur, puis **Actualiser**.

## Le routeur et la batterie {#hardware.router}

Tous les postes sont au QG, côte à côte. Le point d'accès Wi-Fi créé par le poste mère est la solution par défaut : rien à brancher. Un routeur (type TP-Link) apporte une chose que le point d'accès ne peut pas : si le poste mère s'éteint en pleine partie, le réseau reste debout et un poste satellite peut reprendre la partie pour tout le monde. Il sert aussi quand vous avez beaucoup de postes. Une fois connectés, l'application ne fait pas de différence, mais elle doit être redémarrée après le changement de mode.

Le piège classique : l'isolation des clients (ou « mode invité ») du routeur, qui empêche les postes de se voir. Désactivez-la (sur un TP-Link : Wireless → Wireless Advanced → Enable Client Isolation), gardez tout le monde sur le même réseau.

Une batterie nomade (type Jackery) alimente ordinateur, écran et routeur sur un terrain sans prise. Une batterie stockée un an sans cycle de charge perd beaucoup de capacité : rechargez-la régulièrement, même hors saison.
