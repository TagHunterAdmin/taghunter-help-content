---
id: fiche-satellite
title: Fiche 5. Ajouter un poste satellite
app: common
audience: all
group: Fiches pratiques
order: 50
summary: "Pour faire jouer sur plusieurs écrans, avec le Wi-Fi du poste mère ou avec un routeur. À faire une fois."
---

# Fiche 5. Ajouter un poste satellite

Pour faire jouer sur plusieurs écrans. À faire une fois : l'appairage est mémorisé.

## Ce qu'il faut {#fiche5.needs}

- **Un poste mère** : le poste qui héberge la partie. Toujours le même d'une prestation à l'autre, toujours allumé en premier.
- **Un réseau Wi-Fi commun.** Par défaut, le Wi-Fi Tag Hunter créé par le poste mère : rien à brancher. Si vous avez un routeur Tag Hunter (TP-Link), c'est lui qui crée le Wi-Fi à la place du poste mère : le réseau ne dépend plus d'un ordinateur, ce qui compte le jour où le poste mère tombe en panne.
- **Tous les postes au même endroit**, au QG. Une salle, quelques mètres.
- **Un lecteur** sur chaque poste où les joueurs vont biper. Un poste qui n'affiche qu'un classement n'en a pas besoin.

## Avec le Wi-Fi du poste mère {#fiche5.hotspot}

1. Allumez le poste mère et ouvrez Playground. Son Wi-Fi démarre avec lui : **Paramètres → Réseau** doit indiquer « Point d'accès actif ». Sinon, **Démarrer le point d'accès**. Toujours après avoir ouvert l'application, pas avant.
2. Sur le poste satellite, connectez le Wi-Fi de Windows au réseau Tag Hunter (TagHunter-xxxx ; le nom et le mot de passe sont affichés dans **Paramètres → Réseau** du poste mère). Un poste satellite déjà synchronisé le propose souvent de lui-même.
3. Sur le poste satellite, **Paramètres → Réseau → Rejoindre un poste mère → Rechercher des postes mères**, puis **Rejoindre**.
4. Sur le poste mère, acceptez la demande. Le poste satellite apparaît dans la liste des appareils appairés, et son antenne passe au vert dans la barre du haut (« Cet appareil est connecté au poste mère » au survol).

## Avec votre routeur {#fiche5.routeur}

1. Allumez le routeur. Sur le poste mère, **Paramètres → Réseau → Routeur externe**, et arrêtez le point d'accès s'il tourne.
2. Connectez le poste mère et chaque poste satellite au Wi-Fi du routeur (« Tag Hunter »), dans les réglages Wi-Fi de Windows. Sur le poste mère, réglez ce réseau en profil Privé.
3. Fermez et rouvrez Playground sur le poste mère. Le changement de mode réseau n'est pris en compte qu'au redémarrage. Les postes satellites déjà appairés le retrouvent seuls.
4. Pour un poste satellite qui n'a jamais été appairé : **Paramètres → Réseau → Rejoindre un poste mère → Rechercher des postes mères → Rejoindre**, et acceptez sur le poste mère. N'utilisez pas la **Connexion pas à pas** : elle ne sert qu'au point d'accès.

## Le poste satellite ne trouve pas le poste mère {#fiche5.troubleshoot}

- Vous venez de changer de mode réseau (point d'accès ↔ routeur) ? Fermez et rouvrez Playground sur tous les postes.
- Sur le poste mère, **Paramètres → Réseau → Options avancées → Autoriser l'accès réseau**, et acceptez la fenêtre Windows. Vérifiez aussi que le réseau Wi-Fi du poste mère est en profil Privé dans Windows.
- En mode point d'accès, sur le poste satellite : **Paramètres → Réseau → Rejoindre un poste mère → Connexion pas à pas**, trois étapes qui disent chacune ce qui bloque.
- Un poste satellite ne doit pas diffuser son propre point d'accès. Coupez-le.
- Sur un routeur, désactivez « l'isolation des clients » (sur un TP-Link : Wireless → Wireless Advanced → Enable Client Isolation, décoché). Activée, les postes ne se voient pas.

> **Bon à savoir.** Au lancement d'une partie, cochez les postes satellites à l'étape 3. Un poste satellite oublié se rajoute depuis le bouton **Appareils** de la partie, ligne **Lancer ici**.

> **Bon à savoir.** Après tout changement dans **Paramètres → Réseau** (mode réseau, rôle du poste), fermez et rouvrez Playground sur les postes concernés. Le changement n'est pris en compte qu'au redémarrage, même si l'écran dit le contraire.

## Si le poste mère s'éteint en pleine partie {#fiche5.panne}

Sur un seul poste satellite : **Paramètres → Réseau → Options avancées → Prendre le contrôle**. Il devient poste mère avec les équipes et les scores tels qu'ils étaient. Ensuite, tout dépend de votre réseau.

**Avec un routeur** : les autres postes satellites le rejoignent seuls en une trentaine de secondes. Quand vous rallumez votre poste mère habituel, il propose **Reprendre le contrôle ?** : acceptez, il récupère tout ce qui a été bipé pendant son absence.

**Avec le Wi-Fi du poste mère** : le poste satellite qui a pris le contrôle le garde jusqu'à la fin de la partie et l'impression des comptes rendus. Ne rallumez pas l'ancien poste mère avant : il repartirait avec une version incomplète de la partie, sans voir la nouvelle.

1. Reconnectez les autres postes satellites à la main : coupez et rallumez le Wi-Fi de Windows, choisissez le réseau Tag Hunter, puis, si besoin, **Paramètres → Réseau → Options avancées → Se reconnecter au poste mère**.
2. Fermez et rouvrez Playground sur les postes qui affichent un classement.
3. Partie terminée et imprimée : arrêtez la partie sur ce poste, puis **Je ne suis pas un poste mère**, fermez et rouvrez Playground.
4. Le lendemain, vérifiez qu'il n'a plus la couronne.
