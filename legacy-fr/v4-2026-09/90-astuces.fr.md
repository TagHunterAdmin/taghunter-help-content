---
id: tips
title: Astuces et bonnes pratiques
app: common
audience: all
group: 5 · Astuces
order: 900
summary: "Ce qu'on apprend au bout de quelques saisons : préparation, terrain, matériel et dépannage."
---

# Astuces et bonnes pratiques

## La veille {#tips.day-before}
- **Synchronisez la veille, pas le matin.** Les vidéos et les images sont volumineuses ; un
  scénario à moitié téléchargé se joue mal ([Mises à jour et synchronisation](doc:updates-and-sync)).
- **Mettez à jour tous les appareils**, pas seulement la mère.
- **Chargez tout** : ordinateurs, écran de classement, routeur, batterie nomade.
- **Vérifiez les piles** des balises les plus utilisées.
- **Imprimez la correspondance** du scénario
  ([Voir les correspondances scénario](doc:patterns#patterns.correspondence)), c'est la
  feuille de pose.

## L'installation du terrain {#tips.setup}
- Posez les balises **dans l'ordre des numéros**, en cochant la feuille de correspondance.
  Une balise inversée est très difficile à repérer une fois le jeu lancé.
- Rappelez-vous : **identifiant = numéro de balise + 30**
  ([Les balises](doc:stations#stations.numbering)).
- Rangez chaque visuel **dans la valise de sa balise** : le rangement fait la moitié du travail
  de la fois suivante ([Le matériel des scénarios](doc:scenario-material#material.storage)).
- Faites une **partie de test** complète avant le premier groupe, avec le mode test activé
  pour ne pas polluer les statistiques.

## Le réseau {#tips.network}
- **Toujours le même appareil** comme mère et point d'accès, d'une session à l'autre.
- Sur un grand espace, passez au **routeur externe**, c'est le meilleur rapport
  effort/résultat ([Le matériel optionnel](doc:optional-hardware#optional.router)).
- Sur un routeur, **désactivez l'isolation des clients** avant tout le reste : c'est la panne
  qui ressemble le plus à un bug logiciel.
- Sur la mère, **autorisez l'accès réseau dans le pare-feu** une bonne fois pour toutes.
- Démarrez le point d'accès **après** avoir ouvert l'application, pas avant.
- Un satellite ne doit **jamais** diffuser son propre point d'accès.

## Pendant le jeu {#tips.during}
- Gardez un **appareil opérateur uniquement** pour piloter, séparé des écrans de jeu
  ([Mère, point d'accès et opérateur](doc:network-roles#roles.operator-only)).
- Activez la **réinitialisation automatique de la page** si vous enchaînez les équipes sans
  opérateur derrière l'écran.
- Utilisez **Temps +** plutôt que de relancer une partie quand un groupe part en retard.
- **Config** modifie les réglages **en cours de partie** : inutile de tout relancer pour
  rallonger l'affichage d'une image.
- Sur un écran public, activez le **défilement automatique du classement**
  ([Les classements](doc:rankings#rankings.autoscroll)).

## Adapter au public {#tips.audience}
- **Jeunes enfants** : activez l'**aperçu des images de quête** en Quest, allongez les
  durées d'affichage, et préférez des scénarios courts.
- **Groupes d'effectifs inégaux** : activez la **pondération par effectif** pour que les
  petites équipes gardent une chance.
- **Public mixte adultes/enfants** : imprimez **deux scénarios sur le même support** et faites
  tourner les deux en parallèle
  ([Le matériel des scénarios](doc:scenario-material#material.dual)).
- **Groupes internationaux** : activez **Permettre au joueur de choisir sa langue** si le
  scénario est traduit.

## Le matériel laissé sans surveillance {#tips.kiosk}
- **Plein écran + lancer au démarrage + écran logo + verrous PIN** : la machine redémarre
  prête à jouer et ne s'ouvre pas à n'importe qui
  ([Code PIN et sécurité](doc:security-and-pin#security.kiosk)).
- Gardez un **code de récupération** accessible ailleurs que sur l'appareil concerné.

## Quand ça coince {#tips.troubleshooting}
| Symptôme | Première chose à regarder |
| --- | --- |
| Le lecteur n'est pas détecté | Le **pilote USB** ([Le lecteur](doc:reader#reader.driver)) |
| Un appareil ne trouve pas la mère | Le **pare-feu de la mère**, puis l'isolation du routeur |
| Un scénario s'affiche sans images | La **synchronisation** a-t-elle des éléments en échec ? |
| Un bip semble ignoré | L'onglet **Pointages** de l'équipe |
| Une équipe a le mauvais score | L'onglet **Modifier**, ou le statut de chaque énigme/balise |
| Les scores sont bizarrement bas | La **pondération par effectif** ou le **malus de dépassement** |
| Le classement n'affiche rien | La partie est-elle bien **Active**, et l'appareil connecté ? |

## Après la session {#tips.after}
- **Imprimez** les comptes rendus des équipes terminées avant d'archiver.
- **Archivez** les parties terminées : l'archivage garde le résumé et libère la place
  ([Gestion des parties](doc:managing-games#games.archive)). C'est irréversible.
- Reconnectez la mère à **Internet** pour que les résumés remontent vers les
  [statistiques](doc:statistics).
- Rentrez les balises, rangez les visuels dans leur valise, rechargez tout.
