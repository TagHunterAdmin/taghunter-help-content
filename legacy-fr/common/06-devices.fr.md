---
id: devices
title: Appareils
app: common
audience: all
group: Concepts
order: 40
summary: Appairer le matériel, le gérer d'une session à l'autre et commander les appareils en cours de jeu.
---

# Appareils

Un **appareil** désigne ici tout matériel appairé à un compte client — généralement un
Playground fonctionnant sur une machine Windows, ou un satellite appairé à un appareil mère
pour les jeux multi-stations. Les appareils apparaissent à trois endroits :

- **Studio → Appareils** (admin) — tous les appareils appairés, tous clients confondus.
- **Mes appareils** (client) — les appareils appairés à votre compte.
- **Playground → fenêtre Appareils en cours de jeu** — le sous-ensemble d'appareils appairés
  participant (ou pouvant rejoindre) le jeu en cours.

## Appairage {#devices.pairing}
Les satellites s'appairent à un appareil mère (cette application) via le réseau local. Une
fois appairés, ils apparaissent dans **Mes appareils** et peuvent recevoir des commandes de
lancement et de contrôle. L'appairage est mémorisé localement, si bien qu'un appareil appairé
se reconnecte automatiquement la fois suivante, dès que les deux reviennent en ligne sur le
même réseau.

## Hotspot ou routeur {#devices.router-pairing}
L'appareil mère peut créer le réseau local de deux façons. Le **hotspot** transforme la
machine de l'appareil mère elle-même en point d'accès Wi-Fi — le plus simple à mettre en
place, mais la portée est limitée par la radio de cette machine (à peu près une seule pièce,
moins à travers les murs) et il ne gère qu'une poignée d'appareils.

Un **routeur externe** est le meilleur choix pour de plus grands espaces ou de nombreuses
équipes : bien plus de portée et de pénétration à travers les murs, et bien plus d'appareils
simultanés. Le réseau est identique une fois tout le monde connecté — l'application ne se
soucie pas de savoir qui fournit le Wi-Fi, donc l'appairage et le lancement fonctionnent
exactement de la même façon. Choisissez **Routeur externe** sous Paramètres → Appareils →
Hôte, puis connectez l'appareil mère *et* chaque appareil d'équipe au Wi-Fi de ce routeur
(l'application affiche un QR de connexion que vous pouvez scanner). Notez que l'application
ne rejoint pas le routeur à votre place — choisissez son réseau dans les paramètres Wi-Fi de
votre système d'exploitation.

Un réglage pose souvent problème : l'**isolation des points d'accès** (parfois « isolation
des clients » ou « mode invité »). Elle empêche les appareils du routeur de se voir entre
eux, ce qui bloque silencieusement la découverte et l'appairage. Désactivez-la, gardez tout
le monde sur le même nom de réseau (non-invité), et préférez le 2,4 GHz pour la portée ou le
5 GHz pour la vitesse à plus courte distance.

## Gérer les appareils appairés {#devices.manage}
La liste des appareils indique le nom de chaque appareil, son statut d'appairage et l'heure
de sa dernière apparition. De là, vous pouvez renommer un appareil, le désappairer (afin
qu'il oublie l'appairage et cesse de recevoir des commandes) ou consulter ses détails. Le
désappairage est la bonne solution pour retirer du matériel ou le déplacer vers un autre client.

## Appareils en cours de jeu {#devices.in-game}
*Playground uniquement.* Pendant un jeu en cours, la fenêtre Appareils de jeu regroupe votre
matériel en trois catégories — chacune avec ses propres actions.

## Dans ce jeu {#devices.bucket-in-game}
Appareils ayant rejoint le jeu lancé en cours. Leurs punchs alimentent le score ; vous pouvez
les cocher et exécuter les commandes vidéo **Lecture** / **Stop** ci-dessus pour leur pousser
une lecture synchronisée.

## Appairés, disponibles au lancement {#devices.bucket-available}
Appareils appairés à ce client et en ligne, mais pas encore dans le jeu lancé en cours. Le
bouton **Lancer ici** de chaque ligne met en file une commande `join_game` récupérée au cycle
de ping suivant (~10 s).

## Appairés, hors ligne {#devices.bucket-offline}
Appareils appairés à ce client qui ne se sont pas manifestés récemment. En lecture seule — ils
reviendront automatiquement dans « disponibles » dès qu'ils refont un ping. L'horodatage
relatif indique le temps écoulé depuis la dernière manifestation.

## Lancer vers des appareils {#devices.launch}
Vous pouvez lancer un jeu vers un ou plusieurs appareils appairés à la fois ; chacun exécute
le même jeu lancé et renvoie ses punchs à l'appareil mère.

## Fenêtre projecteur {#devices.projector}
Ouvrez une fenêtre projecteur séparée pour montrer au public un classement en direct pendant
que les opérateurs gardent la vue de contrôle sur l'écran principal.

## Lecture vidéo {#devices.play}
Lisez une vidéo simultanément sur les appareils sélectionnés ci-dessus — utile pour des
signaux synchronisés. Le menu Lecture choisit la vidéo ; la présélection des appareils est
obligatoire au préalable.

## Stop vidéo {#devices.stop}
Arrêtez la lecture vidéo sur les appareils sélectionnés. Sans effet sur les appareils qui ne
sont pas en train de lire — vous pouvez l'utiliser à tout moment en toute sécurité.
