---
id: network-roles
title: Mère, point d'accès et opérateur
app: common
audience: all
group: 3 · Playground
order: 330
summary: Les trois rôles qu'un appareil peut tenir sur le réseau local, et comment connecter les appareils entre eux.
---

# Mère, point d'accès et opérateur

Dès qu'il y a plus d'un écran, il faut savoir qui fait quoi. Un appareil peut tenir **deux
rôles réseau distincts et indépendants**, plus un **rôle d'usage**. Ces trois réglages sont
proposés dès l'installation et modifiables à tout moment dans les Paramètres.

## La mère {#roles.mother}
La **mère** est l'appareil sur lequel la partie est enregistrée. C'est **sa** base de données
qui fait foi : les autres appareils viennent y chercher les informations dont ils ont besoin
et lui renvoient leurs bips.

> **Il est conseillé de n'avoir qu'une seule mère.**

Le réglage se trouve dans **Paramètres → Affichage → Faire de cet appareil la mère** :
l'appareil héberge les parties au démarrage de l'application. Si plusieurs appareils ont
l'option activée, **le premier démarré devient la mère** et les autres le rejoignent.

Trois boutons couvrent les cas particuliers, dans **Paramètres → Réseau → Options avancées** :

- **Prendre le contrôle** : fait de *cet* appareil la mère de la partie en cours. L'état le
  plus récent de l'ancienne mère est d'abord récupéré : rien n'est perdu. C'est la manœuvre
  de secours quand la mère s'est éteinte en pleine session.
- **Nommer mère** : transfère la partie vers un autre appareil appairé, qui devient la mère
  pendant que les autres se reconnectent à lui.
- **Je ne suis pas une mère** : rétrograde l'appareil en satellite ; il cesse d'héberger, de
  diffuser le point d'accès, et de se proposer comme mère au démarrage.

## Le point d'accès {#roles.hotspot}
Le **point d'accès** (hotspot) est le réseau Wi-Fi lui-même : un appareil crée un point Wi-Fi
auquel les autres se connectent, ce qui leur permet de communiquer entre eux. C'est purement
une question de connectivité.

> **Les deux rôles sont indépendants.** La mère n'a pas besoin d'être le point d'accès : un
> appareil peut fournir le Wi-Fi pendant qu'un autre héberge la partie. **Il est toutefois
> conseillé d'utiliser le même appareil pour les deux**, et toujours le même d'une session à
> l'autre.

Vous pouvez aussi remplacer le point d'accès par un **routeur externe**, recommandé pour les
grands espaces et les groupes nombreux. Voir
[Le matériel optionnel](doc:optional-hardware#optional.router) et
[Hotspot ou routeur](doc:devices#devices.router-pairing).

Les identifiants du point d'accès (nom du réseau et mot de passe) sont **gérés dans le
Studio** et descendent à la synchronisation. Si aucun n'est configuré, le point d'accès ne
démarre pas : synchronisez une fois avec Internet, ou ajoutez un réseau manuellement dans
**Paramètres → Réseau**.

> Le démarrage d'un point d'accès depuis l'application n'est disponible que **sous Windows**.
> Ailleurs, créez-le dans les paramètres du système et connectez-y les appareils.

## Connecter ses appareils {#roles.connect}
La procédure, une bonne fois pour toutes :

1. **Sur l'appareil point d'accès** : Paramètres → **Réseau**.
2. Cliquez sur **Démarrer le point d'accès**. Le Wi-Fi est maintenant actif et visible des
   autres appareils.
3. **Sur les autres appareils** : Paramètres → Réseau → **Rejoindre une mère**, puis
   **Rechercher des mères** et **Rejoindre**. La mère approuve la demande.

**Vous n'aurez plus besoin de le faire.** L'appairage est mémorisé : les appareils se
reconnectent automatiquement à la session suivante, dès que les deux sont sur le même réseau.

### Si un appareil ne trouve pas la mère {#roles.stepbystep}
L'onglet Réseau propose une **Connexion pas à pas** en trois étapes manuelles, chacune
donnant un message précis en cas d'échec :

1. **Se connecter au point d'accès** : rejoint le Wi-Fi de la mère. Si le point d'accès
   n'attribue pas d'adresse (adresse en `169.254.x`), le bouton **Forcer une adresse IP fixe**
   débloque la situation.
2. **Rechercher la mère** : cherche une mère active sur ce Wi-Fi.
3. **Pinger la mère** : vérifie que l'appareil peut réellement *joindre* la mère, et pas
   seulement la voir.

Les causes les plus fréquentes, dans l'ordre :

- **Le pare-feu de la mère.** L'appareil voit la mère mais la connexion est bloquée
  silencieusement. Sur **la mère**, Paramètres → Réseau → **Autoriser l'accès réseau**, et
  acceptez la confirmation Windows.
- **L'enfant diffuse son propre point d'accès.** Un satellite ne doit pas héberger un point
  d'accès sur le même réseau que la mère : cela casse sa propre adresse et sa route. Coupez
  son point d'accès avant de le connecter.
- **L'isolation des clients sur le routeur** : voir
  [Le matériel optionnel](doc:optional-hardware#optional.router).
- **Le point d'accès a démarré avant l'application.** Sur la mère, arrêtez puis redémarrez le
  point d'accès *après* l'ouverture de l'application.

## Appareil opérateur uniquement {#roles.operator-only}
Un appareil **opérateur uniquement** sert à **gérer et lancer** les parties, jamais à y jouer.
C'est le poste de l'accueil ou du régisseur.

Conséquences, toutes bénéfiques pour ce cas d'usage :

- il ne télécharge que **les données et l'image de couverture** de chaque jeu, pas tous les
  médias ni les vidéos tutorielles, ce qui économise beaucoup d'espace disque ;
- il n'a besoin **ni de lecteur de puces, ni de son pilote** ;
- au lancement, il apparaît comme *héberge les parties mais n'y joue jamais*.

Le réglage est dans **Paramètres → Rôle de l'appareil**. Le modifier **resynchronise le
contenu** : en l'activant, les médias déjà téléchargés sont supprimés ; en le désactivant,
tout est retéléchargé (cela peut être long). Terminez la partie en cours avant de le changer.
