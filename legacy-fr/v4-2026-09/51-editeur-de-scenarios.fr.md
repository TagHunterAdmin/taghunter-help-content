---
id: scenario-editor
title: L'éditeur de scénarios
app: common
audience: all
group: 4 · Studio
order: 520
summary: "Modifier un scénario : sections, traductions par champ, médias et typographie."
---

# L'éditeur de scénarios

Tous les types de jeu partagent une même **coquille d'éditeur**, complétée par des sections
propres à chacun. Les modifications sont enregistrées scénario par scénario, et chaque
enregistrement **incrémente la version**, c'est cette version que le Playground récupère à sa
[synchronisation](doc:updates-and-sync).

## Les sections communes {#editor.sections}
- **Métadonnées** : titre, description, difficulté, public, durée conseillée, image de
  couverture.
- **Médias** : les images, vidéos et sons du scénario.
- **Typographie** : la police et le style du texte en jeu.
- **Textes** : les chaînes affichées pendant la partie, traduisibles.
- **Mise en page** : le placement des éléments à l'écran.
- **Données de jeu** : énigmes, quêtes, points de contrôle ou territoires, selon le type.

## Les traductions par champ {#editor.translations}
Les champs de texte sont localisés **en ligne** : chaque chaîne traduisible porte ses propres
valeurs par langue. Vous traduisez sur place, dans le contexte du champ, plutôt que de
maintenir un fichier de traduction à part.

Une langue ajoutée à un scénario devient sélectionnable au lancement, et déclenche l'option
[Permettre au joueur de choisir sa langue](doc:launching-a-game#launch.player-language) dès
que le scénario en compte deux ou plus.

## La typographie et les polices personnalisées {#editor.typography}
La section Typographie propose un catalogue de polices fourni avec les deux applications, et
permet de **téléverser vos propres polices** : elles accompagnent le scénario jusqu'au
Playground, donc le rendu sur site est identique à l'aperçu.

## Les médias {#editor.media}
Les images, vidéos et fichiers audio sont téléversés **par scénario**. Sur site, le Playground
les sert depuis un **cache local** : une fois synchronisés, les jeux tournent sans aucune
connexion réseau. C'est aussi ce qui rend la première synchronisation d'un scénario riche en
médias assez longue, faites-la la veille.

## Publier {#editor.publish}
Avant qu'un scénario ne soit jouable, l'éditeur vérifie qu'il est complet : médias
obligatoires présents, barèmes renseignés, données de jeu cohérentes. Les manques sont
signalés explicitement, section par section.
