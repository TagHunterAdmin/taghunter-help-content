---
id: launching-a-game
title: Lancer une partie
app: common
audience: all
group: 3 · Playground
order: 400
summary: Les trois étapes du lancement, champ par champ, et les réglages propres à chaque type de jeu.
---

# Lancer une partie

Depuis la page d'accueil, **Lancer** ouvre la **Configuration du lancement de partie** en
trois étapes : la configuration, les équipes, les appareils. Tout ce que vous définissez ici
est enregistré dans la partie lancée et pilote son déroulement, et **presque tout reste
modifiable en cours de partie** ([Gestion des parties](doc:managing-games#games.config)).

## Deux types de départ {#launch.start-mode}
- **Départ groupé** (*mass start*) : tout le monde part en même temps. C'est le
  fonctionnement naturel de **Quest** et de **Clash**, où les équipes se disputent le même
  terrain au même moment.
- **Départs différés** : chaque équipe démarre à son propre premier bip. C'est le
  fonctionnement naturel de **Mystery** et de **Track**, où les groupes arrivent au fil de
  l'eau.

Ce choix change le comportement des [vidéos](doc:videos#videos.trigger) et la façon dont les
équipes sont chronométrées.

# Étape 1 : la configuration

## Nom de la partie et nombre d'équipes {#launch.name-teams}
Le **nom de la partie** est libre ; laissé vide, il prend la valeur par défaut proposée. Le
**nombre d'équipes** est plafonné par le nombre de **puces disponibles** : l'écran affiche le
maximum et refuse de le dépasser.

## Indice de la première puce {#launch.first-chip}
Le numéro de clé à partir duquel distribuer les puces. Les équipes sont ensuite servies dans
l'ordre croissant, en sautant les numéros manquants. C'est ce champ qui permet de faire
tourner deux parties en parallèle sur un même parc de puces sans collision : la première part
de la puce 1, la seconde de la puce 20.

## Modèle {#launch.pattern}
Le [modèle](doc:patterns) qui relie les réponses du scénario aux balises de votre terrain. Le
scénario en propose un par défaut ; le remplacer ici permet d'adapter le jeu à la disposition
réelle de vos balises.

Sur un scénario **Track**, l'application vérifie que le modèle a bien autant de lignes que le
parcours a de points de contrôle, et vous prévient en cas d'écart : le score serait mal
aligné.

## Durée {#launch.duration}
La durée de la session, **90 minutes par défaut**. À son terme, la partie se termine et les
scores finaux sont figés. La durée sert aussi de référence au **malus de dépassement** des
jeux qui en ont un.

Vous pouvez toujours **ajouter du temps** en cours de partie
([Gestion des parties](doc:managing-games#games.add-time)).

## Langue {#launch.language}
La langue affichée aux joueurs pour cette session : elle sélectionne les traductions du texte
en jeu et la piste de sous-titres des vidéos. La liste provient du scénario, et la valeur par
défaut reflète sa langue principale, la remplacer ne vaut que pour ce lancement.

## Langue par équipe {#team.language}
Chaque équipe possède **sa propre** langue d'affichage. Elle prend par défaut la langue de
lancement et peut être définie de trois façons : le choix de drapeau d'un joueur à
l'inscription, le menu déroulant de langue dans le panneau de détails d'une équipe, ou le
menu déroulant au moment d'ajouter une équipe à la main.

Les écrans **propres à une équipe** (son résultat, la révélation d'une énigme, ses messages,
son score) s'affichent dans la langue de cette équipe ; les écrans **d'attente partagés**
restent dans la langue de lancement.

## Vidéos au premier bip {#launch.videos}
Deux cases indépendantes : **lire la vidéo tutoriel Tag Hunter** et **lire la vidéo d'intro
du scénario** au premier bip de chaque équipe. Les deux s'enchaînent dans l'ordre (tutoriel
d'abord, puis intro du scénario) avant que le chronomètre de l'équipe ne démarre. Une équipe déjà
partie saute les vidéos. Voir [Les vidéos](doc:videos).

## Inscription des joueurs {#launch.auto-register}
Quand **Inscription automatique des équipes** est activée, les équipes se forment à la volée :
au premier bip d'une puce inconnue, une équipe est créée et démarrée, pas de liste à
préparer. C'est le mode naturel des départs différés.

![Arbre de décision de l'inscription automatique](assets/inscription-auto-arbre.svg)

Reste à décider **comment chaque équipe est nommée**. Les deux options ci-dessous sont
**mutuellement exclusives** : activer l'une désactive l'autre. Les laisser toutes les deux
désactivées donne simplement à l'équipe le nom de sa puce, sans rien demander.

### Auto-inscription des noms d'équipe {#launch.self-register}
Chaque équipe **saisit son propre nom** sur un écran plein cadre au premier bip. Le jeu attend
le nom avant de démarrer. (Un opérateur peut fermer l'invite avec le geste caché des **4 taps**
en haut à droite.)

### Utiliser les listes de noms {#launch.name-pools}
L'équipe reçoit un **nom amusant tiré au hasard** dans la liste correspondant au public du
scénario, sans rien saisir. Le public vient du scénario lui-même, il n'y a rien à choisir.
Les listes se gèrent dans le Studio (**Mes noms d'équipe**) et sont consultables sur
l'appareil dans **Puces & Modèles → Noms d'équipe**.

### Option de nom aléatoire {#launch.random-name}
Sous-option de l'auto-inscription : ajoute un bouton **« Choisir un nom d'équipe pour moi »**
sous le champ du nom. Un appui remplit le champ avec un nom tiré de la liste, dans la langue
de l'équipe ; un nouvel appui relance le tirage. Le bouton est masqué automatiquement si
aucun nom de liste n'est disponible pour ce scénario.

### Permettre au joueur de choisir sa langue {#launch.player-language}
Sous-option de l'auto-inscription, proposée uniquement quand le scénario embarque **2 langues
ou plus**. L'écran d'inscription affiche des drapeaux ; la langue de lancement est
présélectionnée. Le choix retraduit l'invite en direct et est enregistré sur l'équipe : il
pilote son texte en jeu, ses vidéos de premier bip et la langue du tirage de nom aléatoire.

## Réutiliser les puces {#launch.reuse-cards}
Permet à une puce ayant terminé sa partie de repartir avec une **nouvelle équipe** après un
délai, pour qu'un parc de puces limité tourne d'une session à l'autre. Le **délai de
réutilisation** (en minutes) évite qu'un re-bip immédiat et accidentel ne compte deux fois.

## Avancé {#launch.advanced}
La section **Avancé** regroupe les réglages fins, organisés en *Animation*, *Réinitialisation
après passage équipe* et *Autres* :

- **Mode daltonien** : remplace le codage par la couleur par des repères lisibles sans
  distinction de teinte.
- **Durée d'affichage du message** et **durée d'affichage de l'image** (en secondes) : le
  rythme des animations de retour.
- **Garder le résultat à l'écran** : après chaque animation de bip, l'image complète et le
  score restent affichés pendant cette durée, puis tout se masque jusqu'au bip suivant.
- **Mode test** : limite la partie à 5 équipes et affiche une bannière de test. Les parties de
  test sont exclues des statistiques.

## Réinitialisation automatique de la page {#launch.auto-reset}
Quand elle est activée, l'écran revient tout seul à son état d'attente une fois l'animation
des résultats terminée, les opérateurs n'ont rien à faire entre deux équipes. Désactivée, les
résultats restent affichés jusqu'à une action manuelle. Un **délai avant réinitialisation**
(en secondes) règle le temps d'affichage.

## Les réglages propres à chaque type de jeu {#launch.per-type}

### Mystery {#launch.mystery}
- **Utiliser Entrée ou cliquer** : coché, un écran d'instructions attend une touche Entrée ou
  un clic, puis lance la révélation. Décoché, le tableau reste masqué et se révèle
  automatiquement au bip final.
- **Réinitialisation automatique de la page** : voir ci-dessus.
- **Afficher la mise en page d'attente** : affiche le titre et le sous-titre du scénario sur
  l'écran entre deux équipes ; décoché, seul le fond reste. Un **sous-titre d'écran d'attente**
  libre (par exemple « Centre aéré des Collines ») personnalise l'attente.

### Quest {#launch.tagquest}
- **Type de victoire** : *Score* (chaque image vaut des points, avec combos et malus) ou
  *Rapidité* (la première équipe à récolter toutes les images gagne).
- **Mode de jeu** : *Équipe* (plusieurs puces pour une équipe) ou *Solo* (une puce par
  joueur), avec le nombre de **coéquipiers par équipe** et le total de puces nécessaires.
- **Inscription des équipes** : *Équipes prédéfinies* (vous affectez les puces à l'étape
  suivante) ou *Auto-inscription* (les joueurs bipent leur puce sur l'écran d'inscription
  pour rejoindre une équipe), avec un plafond de **joueurs max par équipe**.
- **Afficher l'aperçu des images de quête** : à chaque bip, les images de la quête
  apparaissent d'abord en transparence. Recommandé pour les publics enfants.
- **Pondérer les scores selon le nombre de joueurs** : les points gagnés sont multipliés par
  « plus grande équipe ÷ effectif de l'équipe », pour que les petites équipes luttent à armes
  égales. Le malus de retard, lui, n'est pas pondéré.

Voir [Les types de jeu](doc:game-types#concepts.tagquest).

### Track {#launch.tracks}
- **Parcours** : un ou plusieurs parmi *Tous les checkpoints*, *Parcours inversé* (le parcours
  par défaut, de la fin vers le début), *Première moitié*, *Dernière
  moitié*, *Points de contrôle impairs*, *Points de contrôle pairs*. En sélectionner
  plusieurs attribue un parcours à chaque équipe à l'étape suivante ; dans ce cas
  l'auto-inscription n'est pas disponible, puisque les équipes doivent exister avant le
  lancement pour recevoir chacune leur parcours.
- **Mode d'affichage** : *Complet*, *Carte* ou *Simple*.
- **Mode de jeu** : *Itinéraire (ordonné)* ou *Libre (tout ordre)*.
- **Page des indices au retour de l'équipe** : au deuxième bip après le retour, affiche la
  carte avec tous les points de contrôle révélés, sans animation point par point. Trois cases
  décident d'afficher les **titres**, les **descriptions** et les **images** des points de
  contrôle.
- **Malus par minute de dépassement** : soustrait du score final pour chaque minute au-delà de
  la durée.

### Type de score {#launch.score-type}
*Track uniquement.* Choisit la façon dont le score final d'une équipe est calculé :
**Pourcentage** de points de contrôle correctement trouvés, ou **Points** avec un malus de
temps par minute. Les options réellement disponibles proviennent de la configuration Track du
scénario.

### Clash {#launch.clash}
- **Nombre de clans** (2 à 4) et **joueurs max par clan**.
- **Inscription** : *Auto-inscription* (les joueurs associent leur puce à un clan sur l'écran
  d'inscription) ou *Équipes prédéfinies* (vous répartissez à l'avance un bloc de puces
  contiguës par clan, à partir de l'indice de la première puce ; la répartition se règle à
  l'étape suivante et reste ajustable à la main).
- **Balises de territoire (numéros de station)** : pré-remplies depuis le scénario. Indiquez
  les **numéros de station** tels qu'ils sont écrits sur les balises, pas les identifiants
  internes, séparés par des virgules, une ligne par territoire.
- **The Purge** : si le scénario embarque une image de purge. Chaque clan dispose d'**une
  seule** purge : biper la **station de purge** (25 par défaut) remet à neutre le territoire le
  plus fort du clan en tête. Le lancement est bloqué si la station de purge entre en collision
  avec une balise de territoire.

## Enregistrer la configuration {#launch.save-config}
**Enregistrer la configuration** conserve tous ces réglages sous un nom. Ils réapparaissent
ensuite derrière le bouton **Rapide** de la carte du scénario, prêts à relancer.

## Lancement rapide {#launch.quick-launch}
Les configurations enregistrées permettent de démarrer une partie configurée **en un seul
appui**. Avec une seule configuration, le bouton lance immédiatement ; avec plusieurs, il
ouvre un sélecteur qui résume chacune (nombre d'équipes, durée, auto-inscription, réutilisation
des puces, liste de noms) et permet de la **modifier** ou de la **supprimer**.

# Étape 2 : les équipes

Cette étape sert à **nommer les équipes et leur attribuer une puce**. Elle est **sautée**
quand les équipes s'inscrivent elles-mêmes (auto-inscription Quest ou Clash).

Pour chaque équipe : un **nom**, une **puce** (les puces déjà utilisées ailleurs sont
signalées), les **coéquipiers** en mode Équipe, une **langue** et, en Track multi-parcours, un
**parcours** : pensez à remettre à l'équipe la carte correspondante.

- **Utiliser les noms de la liste** pré-remplit les noms depuis la liste du public du
  scénario.
- **Importer depuis Excel/CSV** charge une liste préparée à l'avance. Un **modèle** est
  téléchargeable. L'aperçu d'import indique combien d'équipes et d'affectations de puce sont
  prêtes, et détaille chaque ligne ignorée avec son motif (puce inconnue, puce en double, puce
  occupée, nom manquant, clan inconnu…). L'import **remplace** la liste d'équipes en cours.

**Affecter des équipes aux appareils** : en inscription sur écran, chaque appareil peut
n'inscrire qu'un sous-ensemble d'équipes précis, ce qui en fait une **station dédiée** :
l'appareil n'affiche que ses équipes. La répartition est automatique et recalculée en direct ;
touchez une pastille pour la figer à la main, ou **réinit.** pour revenir à l'automatique. Un
appareil sans équipe affectée garde la grille complète.

# Étape 3 : les appareils

Cochez les **appareils appairés** qui doivent faire tourner cette partie. Chaque ligne indique
si l'appareil est **en ligne** ou **hors ligne**, s'il porte un **lecteur**, s'il est déjà
**dans une autre partie**, et son rôle (*mère*, *opérateur uniquement*).

- Les appareils **en ligne** rejoignent en **~10 secondes**.
- Un appareil **hors ligne** reçoit le lancement dès qu'il se reconnecte, **dans les 15
  minutes**.
- Un appareil **opérateur uniquement** héberge la partie sans y participer.

> **Un appareil ne peut pas faire tourner deux parties en même temps.** S'il est occupé,
> rejoignez la partie existante.

Le bouton final indique **Lancer sur N appareils**. Vous pouvez toujours ajouter un appareil
plus tard depuis la fenêtre [Appareils](doc:devices#devices.bucket-available) de la partie.
