---
id: launching-a-game
title: 7. Lancer une partie, champ par champ
app: common
audience: all
group: Playground
order: 310
summary: "Le détail des trois étapes du lancement : chaque champ, la section Avancé et les réglages propres à chaque type de jeu."
---

# 7. Lancer une partie, champ par champ

Le geste de base est dans la [fiche 2](doc:fiche-lancer). Ce chapitre détaille chaque champ. Presque tout reste modifiable en cours de partie via le bouton **Config**.

## Étape 1, la configuration {#launch.step1}

### Nom de la partie {#launch.name}

Libre. Vide, il prend la valeur proposée.

### Nombre d'équipes {#launch.teams}

Plafonné par le nombre de puces disponibles.

### Numéro de la première puce {#launch.first-chip}

Le numéro à partir duquel vous distribuez. Les équipes suivent dans l'ordre, en sautant les numéros manquants. Pour deux parties en parallèle, partez d'une première puce différente.

### Modèle {#launch.pattern}

Celui du scénario par défaut. Changez-le pour l'adapter à vos balises. En Track, le logiciel vérifie que le modèle a autant de lignes que le parcours a de points.

### Durée {#launch.duration}

Celle du scénario par défaut (60 à 90 min selon le type de jeu et le public). À son terme la partie se termine et les scores sont figés. Elle sert aussi de référence au malus de dépassement. Ajoutez du temps en cours de partie avec **Temps +**.

### Langue {#launch.language}

La langue affichée aux joueurs et la piste de sous-titres des vidéos. La liste vient des langues du scénario.

### Vidéos au premier bip {#launch.videos}

Le tutoriel et l'intro, deux cases indépendantes. Cochées toutes les deux, elles se lisent dans l'ordre, tutoriel puis intro, avant que le chrono de l'équipe ne démarre (voir [Les vidéos](doc:videos)). En départ groupé, les cases s'appellent **Vidéos au lancement** : les vidéos se lisent une seule fois, au démarrage de la partie.

### Inscription automatique des équipes {#launch.auto-register}

Au premier bip d'une puce inconnue, une équipe est créée et démarrée : rien à préparer, l'étape 2 est sautée. Disponible dans les quatre types de jeu. Trois façons de nommer l'équipe : **Auto-inscription des noms d'équipe** (chaque équipe tape son nom sur l'écran au premier bip, le jeu attend le nom), **Utiliser les listes de noms** (un nom tiré au hasard dans la liste du public du scénario, listes gérées dans le Studio), ou aucune des deux : l'équipe prend le nom de sa puce.

### Nom aléatoire {#launch.random-name}

Sous-option de l'auto-inscription des noms : **Ajouter l'option de nom aléatoire** place un bouton « Choisir mon nom d'équipe pour moi » sous le champ, pour les équipes qui n'ont pas d'idée.

### Choix de la langue par le joueur {#launch.player-language}

Sous-option, si le scénario a deux langues ou plus : **Permettre au joueur de choisir sa langue** affiche des drapeaux sur l'écran d'inscription. La langue choisie s'applique aux écrans de cette équipe.

### Réutiliser les puces {#launch.reuse-cards}

Une puce qui a terminé repart avec une nouvelle équipe après le délai indiqué, en minutes. Le délai évite qu'un re-bip accidentel ne compte deux fois.

## Section Avancé {#launch.advanced}

Les réglages qui changent le rythme de l'écran et le comportement d'une partie de test.

- **Mode daltonien** : remplace le code couleur par des repères lisibles sans distinction de teinte (pouces levés, pouces baissés).
- **Durée d'affichage du message** et **de l'image** : le rythme des animations au retour d'une équipe.
- **Garder le résultat à l'écran** : après l'animation, image et score restent affichés le temps indiqué.
- **Mode test** : limite à 5 équipes, affiche une bannière, exclut la partie des statistiques.

### Réinitialisation automatique {#launch.auto-reset}

L'écran revient seul à l'attente après l'animation d'une équipe. Indispensable quand personne n'est derrière l'écran. **Délai avant réinitialisation** règle le temps d'affichage des résultats.

## Réglages propres au type de jeu {#launch.per-type}

### Mystery {#launch.mystery}

- **Utiliser Entrée ou cliquer** : une fois les résultats affichés, appuyer sur Entrée ou cliquer remet l'écran à zéro.
- **Afficher la mise en page d'attente** : affiche le titre et le sous-titre du scénario entre deux équipes, avec un **Sous-titre de l'écran d'attente** libre (« Centre aéré des Collines »).

### Quest {#launch.quest}

- **Type de victoire** : Score ou Rapidité.
- **Mode de jeu** : Équipe (avec le nombre de coéquipiers) ou Solo.
- **Inscription des équipes** : Équipes prédéfinies (vous attribuez les puces à l'étape 2) ou Auto-inscription (les joueurs bipent leur puce sur l'écran pour rejoindre une équipe), avec un maximum de joueurs par équipe.
- **Afficher l'aperçu des images de quête** et **Pondérer les scores selon le nombre de joueurs** (la pondération par effectif) : voir [Les types de jeu](doc:game-types#types.quest).

### Track {#launch.tracks}

- **Parcours** : un ou plusieurs. Plusieurs parcours imposent des équipes prédéfinies (chacune reçoit le sien à l'étape 2).
- **Mode d'affichage** : Complet, Carte ou Simple.
- **Mode de jeu** : Itinéraire (ordonné) ou Libre.
- **Page des indices au retour** : révèle la carte et les points de contrôle, avec ou sans titres, descriptions et images.

#### Type de score {#launch.score-type}

En Track, le score se calcule en **Pourcentage** de points de contrôle trouvés, ou en **Points** avec un malus par minute de dépassement de la durée.

### Clash {#launch.clash}

- **Nombre de clans** et **Joueurs max par clan**.
- **Inscription** : Auto-inscription ou Équipes prédéfinies (un bloc de puces consécutives par clan, à partir de la première puce).
- **Balises de territoire** : numéros de balises, séparés par des virgules, une ligne par territoire. Pré-remplies depuis le scénario.
- **Purge** : si le scénario la prévoit, le numéro de la balise de purge (25 par défaut).

## Enregistrer la configuration {#launch.quick-launch}

**Enregistrer la configuration** conserve tous ces réglages sous un nom. Ils réapparaissent derrière le bouton **Rapide** de la carte du scénario. Avec plusieurs configurations, le bouton ouvre un sélecteur qui résume chacune et permet de la modifier ou de la supprimer.

## Étape 2, les équipes {#launch.step2}

Pour chaque équipe : un nom, une puce (celles déjà utilisées ailleurs sont signalées), les coéquipiers en mode Équipe, une langue et, en Track multi-parcours, un parcours. **Utiliser les noms de la liste** pré-remplit les noms.

### Importer une liste {#launch.import}

**Importer depuis Excel/CSV** charge une liste préparée à l'avance : deux colonnes, A « chip id » (l'identifiant SportIdent de la puce, le nombre gravé en usine, visible dans **Paramètres → Puces et modèles**) et B « nom » (le nom d'équipe). Un fichier modèle est téléchargeable dans l'écran d'import ; l'aperçu indique les lignes ignorées et pourquoi (puce inconnue, en double, occupée, nom manquant). L'import remplace la liste en cours.

### Langue de l'équipe {#team.language}

Chaque équipe peut avoir sa propre langue : ses écrans (inscription, jeu, résultats) s'affichent dans cette langue, quelle que soit la langue de lancement. Elle se règle à l'étape 2, et se change en cours de partie depuis le détail de l'équipe.

### Affecter des équipes aux appareils {#launch.reg-assign}

En inscription sur écran, chaque poste peut n'inscrire qu'une partie des équipes et devient un poste d'inscription dédié. La répartition est automatique ; touchez une pastille pour la figer.

## Étape 3, les appareils {#launch.step3}

Cochez les postes qui doivent faire tourner la partie. Chaque ligne indique s'il est en ligne, s'il a un lecteur, s'il est déjà dans une autre partie, et son rôle. Les postes en ligne rejoignent en une dizaine de secondes ; un poste hors ligne reçoit le lancement dès qu'il se reconnecte, dans les 15 minutes. Un poste opérateur héberge la partie sans y jouer. Vous pouvez ajouter un poste plus tard depuis la fenêtre **Appareils** de la partie.
