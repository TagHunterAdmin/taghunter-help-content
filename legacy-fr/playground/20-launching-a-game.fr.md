---
id: launching-a-game
title: Lancer un jeu
app: playground
audience: operator
group: Déroulement des jeux
order: 50
summary: Le déroulé du lancement — choisir un scénario, les options, les équipes et les appareils.
---

# Lancer un jeu

Depuis la liste des scénarios, choisissez un jeu et ouvrez le déroulé de lancement. Les options que
vous définissez sont enregistrées dans le jeu lancé et pilotent l'exécution sur place.

## Réutiliser les puces {#launch.reuse-cards}
La réutilisation des puces permet d'attribuer une même puce physique à une nouvelle équipe après un
temps d'attente, afin qu'un jeu de puces limité puisse tourner d'une session à l'autre. Définissez un
temps d'attente minimum pour éviter qu'un re-scan immédiat accidentel ne compte deux fois.

## Auto-inscription des joueurs {#launch.auto-register}
Quand **Enregistrer automatiquement l'équipe** est activé, les équipes se forment à la volée : la
première fois qu'une puce inconnue est bipée, une nouvelle équipe est créée et démarrée, au lieu de
constituer une liste à la main — idéal pour le jeu spontané. Une fois activé, vous choisissez
**comment chaque équipe est nommée** via les deux options ci-dessous. Laissez les deux désactivées et
une équipe prend simplement le nom de la puce, sans invite.

![Arbre de décision de l'auto-inscription](assets/auto-register-tree.svg)

Les deux options de nommage sont **mutuellement exclusives** — en activer une désactive l'autre.

### Noms d'équipe en auto-inscription {#launch.self-register}
Chaque équipe saisit son propre nom sur une invite en plein écran au premier bip. Le jeu attend le
nom avant de démarrer. (Un opérateur peut fermer l'invite avec le geste caché des 4 taps en haut à
droite.)

### Utiliser les listes de noms {#launch.name-pools}
L'équipe reçoit un nom amusant tiré au hasard dans la liste de l'audience du scénario — sans saisie.
L'audience provient du scénario lui-même ; il n'y a rien à choisir.

### Option de nom aléatoire {#launch.random-name}
Une sous-option de l'auto-inscription : ajoute un bouton **« Choisir un nom d'équipe pour moi »** sous
le champ du nom. Un appui remplit le champ avec un nom aléatoire de la liste, dans la langue de
l'équipe ; un nouvel appui relance le tirage. Masqué automatiquement si aucun nom de liste n'est
disponible pour le scénario.

### Autoriser le joueur à choisir sa langue {#launch.player-language}
Une sous-option de l'auto-inscription, proposée uniquement lorsque le scénario embarque **2 langues ou
plus**. L'écran d'inscription affiche des drapeaux à cocher ; la langue de lancement est
présélectionnée. Le choix retraduit l'invite en direct et est enregistré sur l'équipe — il pilote le
texte en jeu de cette équipe, ses vidéos de premier bip et la langue du tirage de nom aléatoire.

## Langue par équipe {#team.language}
Chaque équipe possède une langue d'affichage. Elle prend par défaut la langue de lancement et peut se
définir de trois façons : le choix de drapeau d'un joueur (ci-dessus), le **menu déroulant de langue**
sur le panneau de détails d'une équipe, ou le menu déroulant lorsque vous ajoutez une équipe à la
main. Les écrans propres à une équipe (son résultat, la révélation d'une énigme, les messages et le
score) s'affichent dans la langue de cette équipe ; les écrans d'attente partagés restent dans la
langue de lancement.

## Durée {#launch.duration}
La durée de la session, par défaut de 90 minutes. À son terme, le jeu se termine et les scores finaux
sont figés.

## Langue {#launch.language}
Choisit la langue affichée par l'écran sur place pour cette session. La liste provient du scénario ;
la valeur par défaut reflète la langue principale du scénario et n'est remplacée que pour ce
lancement.

## Réinitialisation auto de la page {#launch.auto-reset}
Quand c'est activé, l'écran d'exécution revient automatiquement à l'écran prêt après l'affichage des
résultats — les opérateurs n'ont pas besoin d'appuyer sur une touche de réinitialisation entre les
équipes. Désactivé, les résultats restent à l'écran jusqu'à leur fermeture manuelle.

## Type de score {#launch.score-type}
*Tracks uniquement.* Choisit la façon dont le score final d'une équipe est calculé : généralement soit
un pourcentage de points de passage correctement trouvés, soit un total de points avec un malus de
temps par minute. Les options exactes disponibles proviennent de la configuration Tracks du scénario.

## Quick Launch {#launch.quick-launch}
Les préréglages de lancement enregistrés vous permettent de démarrer un jeu configuré en un seul
appui. Avec un seul préréglage, le bouton lance immédiatement ; avec plusieurs, il ouvre un sélecteur.
