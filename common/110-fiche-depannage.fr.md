---
id: fiche-depannage
title: Fiche 11. Ça ne marche pas
app: common
audience: all
group: Fiches pratiques
order: 110
summary: "Symptôme, première chose à regarder, et ensuite. Dans l'ordre : le poste mère, le lecteur, la synchronisation."
---

# Fiche 11. Ça ne marche pas

Dans l'ordre : le poste mère, le lecteur, la synchronisation. Les indicateurs sont dans la barre du haut : antenne orange, pas de poste mère ; broches grises, pas de lecteur.

| Symptôme | Première chose à regarder | Ensuite |
|---|---|---|
| Le lecteur n'est pas détecté (broches grises dans la barre du haut) | Le câble et le port USB. Débranchez, rebranchez. | **Paramètres → Matériel** : le diagnostic du pilote. Installez le pilote proposé. |
| Je bipe, rien ne se passe à l'écran | Les broches sont-elles vertes dans la barre du haut ? | Ce poste est-il bien dans la partie (bouton **Appareils**) ? Un poste opérateur ne joue jamais. |
| Antenne orange au démarrage : le poste satellite ne trouve pas le poste mère | L'icône Wi-Fi de Windows, en bas à droite : le poste satellite est-il sur le réseau Tag Hunter ? S'il est sur un autre réseau, connectez-le au bon, et décochez la connexion automatique de l'autre ([fiche 9](doc:fiche-installation)). | Vous venez de changer de mode réseau ? Fermez et rouvrez Playground partout. Sinon : pare-feu du poste mère (**Paramètres → Réseau → Options avancées → Autoriser l'accès réseau**, réseau en profil Privé), **Connexion pas à pas** sur le poste satellite, isolation des clients sur le routeur. |
| « Poste mère hors ligne » | Le poste mère est-il allumé, Playground ouvert, sur le même Wi-Fi ? | Si le poste mère est mort en pleine partie : sur un seul poste satellite, **Paramètres → Réseau → Options avancées → Prendre le contrôle**. Avec le Wi-Fi du poste mère, il garde le rôle jusqu'à la fin et on ne rallume pas l'ancien poste mère avant ([fiche 5](doc:fiche-satellite#fiche5.panne)). |
| Après une prise de contrôle, les postes satellites ne reviennent pas | Avec un routeur, ils reviennent seuls en une trentaine de secondes. Avec le Wi-Fi du poste mère : sur chaque poste satellite, coupez et rallumez le Wi-Fi de Windows, choisissez le réseau Tag Hunter, puis **Se reconnecter au poste mère**. | Fermez et rouvrez Playground sur les postes qui affichent un classement. |
| Le Wi-Fi Tag Hunter a disparu alors que le poste mère est allumé | **Paramètres → Réseau → Démarrer le point d'accès**. | Windows l'éteint seul faute d'appareil connecté si l'économie d'énergie du point d'accès mobile est active : désactivez-la ([fiche 9](doc:fiche-installation)). |
| Un scénario s'affiche sans images ou sans vidéo | **Paramètres → Synchronisation** : des éléments en échec ? | **Tout réessayer**, connecté à Internet. |
| La bibliothèque est vide | Le compte : **Paramètres → Compte**. Sans e-mail, rien ne se synchronise. | |
| Un bip semble ignoré | Détails de l'équipe, onglet **Pointages**. | Corrigez le statut à la main ([fiche 4](doc:fiche-corriger)). |
| Une équipe a un score bizarre | Onglet **Modifier**, ou le statut de chaque énigme / balise. | Pondération par effectif ou malus de retard activés ? |
| Le classement n'affiche rien | La partie est-elle Active, et le poste connecté ? | |
| Une balise ne répond pas au bip | Bipez-la avec une autre puce. | Pile en fin de vie : voir [Entretien du matériel](doc:maintenance#maintenance.battery). |
| Le poste affiche « Reconnectez-vous pour continuer » | Il n'a pas joint le serveur depuis trop longtemps (90 jours en standard). Connectez-le à Internet et ouvrez Playground. | Voir [la licence](doc:updates-and-sync#updates.licence). |
| Le lancement est bloqué (paiement en retard ou postes désactivés) | Contactez-nous. | Un code de récupération débloque le poste pour 7 jours. |
| Un nouveau poste ne peut pas se connecter au compte | La limite de postes de votre compte est atteinte. | Révoquez un ancien poste dans le Studio (**Mes appareils**), ou contactez-nous pour l'augmenter. |
| Code PIN oublié | Contactez-nous : nous vous donnons un code de récupération à usage unique. | Le saisir efface le PIN du poste, vous en définissez un nouveau. |

Et si rien ne marche : contact@taghunter.fr.
