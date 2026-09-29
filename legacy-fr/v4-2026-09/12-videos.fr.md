---
id: videos
title: Les vidéos
app: common
audience: all
group: 1 · Les jeux
order: 130
summary: Les deux familles de vidéos, tutoriel du type de jeu et intro du scénario, et quand elles se déclenchent.
---

# Les vidéos

Tag Hunter utilise deux familles de vidéos, qui ne servent pas au même moment et ne se
gèrent pas au même endroit.

## Le tutoriel {#videos.tutorial}
Une vidéo **par type de jeu**, destinée aux joueurs : elle décrit le type de jeu, ses
objectifs et son fonctionnement. C'est l'explication des règles, faite une fois pour toutes,
identique quel que soit le scénario.

Une vidéo tutoriel standard Tag Hunter est fournie pour chaque type de jeu. Vous pouvez
**téléverser la vôtre** depuis le Studio (**Vidéos tutorielles**) pour la remplacer sur vos
événements ; la version d'origine reste disponible en repli. Des **pistes de sous-titres**
(.vtt) permettent de localiser le texte à l'écran.

Le Studio propose aussi **Télécharger les tutoriels** : la page vous laisse récupérer le
fichier vidéo Tag Hunter de chaque type de jeu, ainsi que ses sous-titres, pour vos
briefings, un écran d'accueil ou votre propre site.

## L'intro du scénario {#videos.intro}
Une vidéo **par scénario** : l'histoire du scénario en quelques minutes, **2 minutes
maximum**, pour mettre les joueurs dans l'ambiance juste avant de jouer. Elle se téléverse
dans l'éditeur de scénarios, avec le reste des médias.

## Quand elles se déclenchent {#videos.trigger}
Au lancement, deux cases décident du déclenchement automatique :

- **Lire la vidéo tutoriel Tag Hunter au premier bip de chaque équipe**
- **Lire la vidéo d'intro du scénario au premier bip de chaque équipe**

Les deux vidéos s'enchaînent dans l'ordre (**tutoriel d'abord, puis intro du scénario**) avant que le
chronomètre de l'équipe ne démarre. Une équipe déjà partie qui revient biper **saute** les
vidéos.

Le comportement dépend du type de départ :

- **Départs différés** (Mystery, Track) : les vidéos se jouent **à chaque départ d'équipe**,
  au premier bip de cette équipe.
- **Départ groupé** (Quest, Clash) : tout le monde part ensemble, donc les vidéos se
  jouent **une seule fois**.

## Les lancer à la main {#videos.manual}
Vous n'êtes pas obligé de dépendre du premier bip. Sur une partie lancée, le bouton
**Vidéos** ouvre le choix *Intro*, *Tutoriel* ou *Intro + Tutoriel* et diffuse sur cet
appareil. Pour envoyer la vidéo aux **satellites**, passez par la fenêtre
[Appareils](doc:devices#devices.play) : cochez les appareils concernés, puis **Lire**, la
lecture est synchronisée. **Arrêter** coupe la lecture sur les appareils sélectionnés.

## Sous-titres et langue {#videos.subtitles}
La langue de lancement sélectionne la piste de sous-titres. L'option **Utiliser les
sous-titres par défaut** (Puces & Modèles → Vidéos) présélectionne automatiquement la piste
correspondant à la langue de l'application. Pendant la lecture, un bouton **Passer** permet
de sauter la vidéo en cours et d'enchaîner avec la suivante, ou de démarrer le jeu si
c'était la dernière.

## Où les retrouver {#videos.where}
Sur le Playground, **Puces & Modèles → Vidéos** liste les *vidéos des types de jeu* et les
*vidéos des scénarios* réellement présentes sur l'appareil. Si une vidéo manque, c'est un
problème de [synchronisation](doc:updates-and-sync), pas de configuration.

Chaque type de jeu y porte un bouton **Importer une vidéo** : il remplace le tutoriel par un
fichier pris sur cet ordinateur. Attention, cette vidéo reste **locale à l'appareil**, elle
n'est pas envoyée au Studio et n'est pas transmise aux autres appareils, qu'il faut donc
servir un par un. Une pastille indique la source utilisée (*Locale*, *Votre studio* ou
*Tag Hunter*) et **Retirer** revient à la vidéo du Studio.
