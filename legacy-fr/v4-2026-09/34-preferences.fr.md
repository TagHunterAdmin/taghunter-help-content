---
id: settings
title: Les préférences
app: common
audience: all
group: 3 · Playground
order: 350
summary: "Langue, apparence, affichage et écran logo, et le plan complet des pages de paramètres."
---

# Les préférences

La page **Configuration** du Playground regroupe tout ce qui concerne cet appareil-ci. Elle est
organisée en trois groupes dans la colonne de gauche.

## Le plan de la page {#settings.playground}
**Compte**
- **Compte** : l'e-mail relié à cet appareil.
- **Synchronisation** : l'état du contenu et le bouton *Synchroniser maintenant*
  ([Mises à jour et synchronisation](doc:updates-and-sync)).
- **Réseau** : point d'accès, routeur, appareils appairés, pare-feu
  ([Mère, point d'accès et opérateur](doc:network-roles)).

**Application**
- **Préférences** : apparence, langue, affichage, rôle de l'appareil, sécurité, écran logo.
- **Matériel** : détection du lecteur, diagnostic du pilote USB
  ([Le lecteur SportIdent](doc:reader#reader.driver)) et [banc de test](doc:reader-test).
- **Mises à jour** : version, recherche de mise à jour, désinstallation.
- **Impression** : format par défaut et aperçus ([L'impression](doc:printing)).
- **Puces et modèles**, **Vidéos**, **Images**, **Noms d'équipe** : le contenu embarqué.

## La langue {#settings.language}
La langue de l'application se choisit dans **Préférences → Langue** : **Français**,
**English**, **Español**. Elle pilote l'interface de l'opérateur.

Ne la confondez pas avec les deux autres langues du système :

- la **langue de lancement**, choisie au lancement, qui pilote le texte affiché aux joueurs et
  la piste de sous-titres des vidéos ;
- la **langue par équipe**, qui peut différer pour chaque équipe.

Voir [Lancer une partie](doc:launching-a-game#team.language).

## L'apparence {#settings.appearance}
Quatre thèmes : **Rouge tactique** (le thème rouge et noir par défaut), **Bleu tactique** (une
variante marine plus froide), **Rouge clair** et **Bleu clair** (versions lumineuses, plus
lisibles en plein jour ou sur un vidéoprojecteur peu contrasté).

## L'affichage {#settings.display}
- **Plein écran au démarrage** : l'application s'ouvre en plein écran. **F11** bascule à tout
  moment. Prend effet au prochain démarrage.
- **Lancer au démarrage** : l'application démarre automatiquement avec l'ordinateur. Combiné
  au plein écran, la machine se rallume directement prête à jouer.
- **Faire de cet appareil la mère** : voir [Mère, point d'accès et opérateur](doc:network-roles).

## L'écran logo {#settings.logo}
L'**écran logo** remplace la page d'accueil au démarrage de l'application par un écran de
marque plein cadre. Un appui n'importe où le fait disparaître. Il est aussi rappelable à tout
moment depuis la barre de navigation.

### Quand l'utiliser {#settings.logo-when}
- **Entre deux groupes**, pour ne pas laisser vos scénarios et vos réglages à la vue de tous.
- **À l'accueil**, comme habillage de marque sur un écran visible du public.
- **Comme verrou d'absence**, en activant *Exiger le code PIN pour quitter l'écran logo*
  ([Code PIN et sécurité](doc:security-and-pin#security.gates)).

### La personnalisation {#settings.logo-custom}
- **Logo** : PNG, JPG, SVG ou WebP, **5 Mo maximum**. Un fond transparent donne le meilleur
  résultat. Sans logo personnalisé, le logo Tag Hunter s'affiche.
- **Couleur de fond** : la couleur pleine derrière le logo.
- **Animation** : une lueur discrète qui épouse la forme du logo. Elle fonctionne au mieux sur
  un logo transparent ; un logo opaque rayonne par son rectangle.
- **Couleur de la lueur** : indépendante du fond.

Un aperçu en direct montre le rendu avant d'enregistrer.

## Les paramètres du Studio {#settings.studio}
Côté Studio, deux pages différentes :

- **Mes paramètres** (`/my/settings`) : les préférences de votre compte client (options de
  lancement par défaut, identifiants du point d'accès Wi-Fi poussés vers vos appareils,
  ajustements d'interface).
- **Paramètres** (menu Dev, administrateurs) : la configuration de l'application entière
  (points d'accès API, intégrations, bascules opérationnelles). Les utilisateurs finaux ne la
  voient pas.
