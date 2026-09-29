---
id: devices
title: Les appareils
app: common
audience: all
group: 3 · Playground
order: 440
summary: Appairer le matériel, le gérer d'une session à l'autre et le commander pendant une partie.
---

# Les appareils

Un **appareil** est une machine appairée à votre compte : un Playground sur un PC Windows, ou
un satellite appairé à la mère pour jouer sur plusieurs écrans. Les appareils apparaissent à
trois endroits :

- **Studio → Appareils** (administrateur) : tous les appareils, tous clients confondus.
- **Studio → Mes appareils** (client) : ceux appairés à votre compte, avec la possibilité de
  les **renommer**, de les **déconnecter** ou de les **révoquer**.
- **Playground → Appareils du jeu** : le sous-ensemble qui participe à la partie en cours, ou
  qui pourrait la rejoindre.

## L'appairage {#devices.pairing}
Les satellites s'appairent à la **mère** via le réseau local. Une fois appairés, ils
apparaissent dans la liste et peuvent recevoir des commandes de lancement et de contrôle.

L'appairage est **mémorisé** : un appareil déjà appairé se reconnecte tout seul la fois
suivante, dès que les deux machines reviennent sur le même réseau. La procédure complète et le
dépannage sont dans
[Mère, point d'accès et opérateur](doc:network-roles#roles.connect).

## Point d'accès ou routeur {#devices.router-pairing}
La mère peut créer le réseau local de deux façons. Le **point d'accès** transforme la machine
de la mère elle-même en borne Wi-Fi : c'est le plus simple à mettre en place, mais la portée
est limitée par la radio de cette machine (en pratique une pièce, moins à travers les murs)
et il ne gère qu'une poignée d'appareils.

Un **routeur externe** est le meilleur choix pour les grands espaces et les groupes nombreux :
bien plus de portée, bien meilleure pénétration à travers les murs, et bien plus d'appareils
simultanés. Une fois tout le monde connecté, le réseau est identique : l'application ne se
soucie pas de savoir qui fournit le Wi-Fi, donc l'appairage et le lancement fonctionnent
exactement de la même façon.

Choisissez **Routeur externe** dans **Paramètres → Réseau**, puis connectez la mère *et*
chaque appareil au Wi-Fi de ce routeur. L'application ne rejoint pas le routeur à votre place :
sélectionnez son réseau dans les paramètres Wi-Fi du système. Un **QR de connexion** peut être
affiché pour connecter un téléphone d'un coup.

**Le réglage qui pose problème :** l'**isolation des points d'accès** (parfois « isolation des
clients » ou « mode invité »). Elle empêche les appareils de se voir entre eux et bloque
silencieusement la découverte et l'appairage. Désactivez-la, gardez tout le monde sur le même
nom de réseau (pas un réseau invité), et préférez le **2,4 GHz** pour la portée ou le
**5 GHz** pour la vitesse à courte distance.

## Gérer les appareils appairés {#devices.manage}
La liste indique pour chaque appareil son **nom**, s'il est **en ligne** ou **hors ligne**, sa
**dernière apparition** et sa version d'application. Vous pouvez le **renommer**, le
**révoquer** (il devra s'appairer à nouveau) ou consulter ses détails. La révocation est la
bonne solution pour retirer une machine du parc ou la transférer à un autre client.

Le panneau **Appareils appairés** de l'onglet Réseau permet aussi de **nommer mère** un autre
appareil.

## Les appareils pendant une partie {#devices.in-game}
Pendant une partie, la fenêtre **Appareils du jeu** range votre matériel en **trois
catégories**, chacune avec ses propres actions. Chaque ligne indique aussi l'état de l'écran
de l'appareil : *En jeu*, *En veille*, *Classement*, *Vidéo*, *Affiche les consignes*,
*Affiche les résultats*. Vous savez ce que chaque écran montre sans aller le regarder.

### Dans cette partie {#devices.bucket-in-game}
Les appareils qui ont rejoint la partie en cours. Leurs bips alimentent le score. Vous pouvez
les cocher et leur pousser une lecture vidéo synchronisée avec les boutons **Lire** et
**Arrêter**.

Deux actions par ligne : **Reconnecter** ramène l'appareil à la page de jeu (utile quand un
écran s'est égaré), et **Déconnecter** le sort de la partie et le renvoie à la liste des
parties lancées.

### Appairés, disponibles au lancement {#devices.bucket-available}
Les appareils appairés à ce client, en ligne, mais pas encore dans la partie. Le bouton
**Lancer ici** de chaque ligne met en file une commande de participation, récupérée au cycle
de ping suivant (**~10 s**).

### Appairés, hors ligne {#devices.bucket-offline}
Les appareils appairés qui ne se sont pas manifestés récemment. En lecture seule : ils
reviendront automatiquement dans « disponibles » dès leur prochain ping. L'horodatage indique
depuis combien de temps ils sont silencieux.

## Lire une vidéo sur les appareils {#devices.play}
Diffuse une vidéo **simultanément** sur les appareils sélectionnés, utile pour un top de
départ synchronisé. Le menu **Lire** propose *Intro*, *Tutoriel* ou *Intro + Tutoriel* ; il
faut avoir coché au moins un appareil au préalable. Si le scénario n'a pas la vidéo demandée,
l'option est grisée avec la raison.

## Arrêter la vidéo {#devices.stop}
Arrête la lecture sur les appareils sélectionnés. Sans effet sur ceux qui ne lisent rien :
vous pouvez l'utiliser à tout moment sans risque.

## L'écran de classement {#devices.rankings}
Un appareil appairé peut aussi servir d'**écran de classement public**, sans jouer : voir
[Les classements](doc:rankings#rankings.where).
