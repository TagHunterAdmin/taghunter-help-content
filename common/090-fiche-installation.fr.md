---
id: fiche-installation
title: Fiche 9. Installer un nouvel ordinateur
app: common
audience: all
group: Fiches pratiques
order: 90
summary: "Première mise en route d'un PC : installation, première synchronisation, réglages Windows, lecteur, PIN."
---

# Fiche 9. Installer un nouvel ordinateur

Un PC sous Windows 11 ou plus récent. Internet pour la première mise en route, puis le jeu tourne sans. Votre compte accepte un nombre de postes défini avec nous (6 en standard).

1. Sur un poste déjà installé ou dans le Studio, ouvrez **Téléchargements** et récupérez l'installateur.
2. Installez, puis ouvrez Playground. L'assistant de premier démarrage pose sept questions : la langue, la connexion à votre compte (votre adresse e-mail, la même que sur le Studio), le nom du poste (« PC accueil »), s'il crée le point d'accès Wi-Fi, s'il est le poste mère, s'il est un poste opérateur, et l'apparence.
3. Laissez la première synchronisation aller au bout, connecté à Internet. Elle télécharge tout le catalogue, une trentaine de scénarios avec images et vidéos : comptez plusieurs heures, jusqu'à une demi-journée. Laissez le PC allumé et branché.
4. À la fin, **Paramètres → Synchronisation** : la bibliothèque doit être complète. S'il reste des éléments en échec (souvent des vidéos), **Tout réessayer**. Ne faites jamais une première installation la veille d'une prestation.
5. Dans Windows, réglez le réseau Wi-Fi du poste en profil Privé (Paramètres → Réseau et Internet → Wi-Fi → le réseau → Type de profil réseau).
6. Toujours dans Windows, trois réglages qui évitent les décrochages en pleine partie :
   - jamais de veille, sur secteur comme sur batterie (Système → Alimentation et batterie) ;
   - la carte Wi-Fi ne doit pas pouvoir être éteinte pour économiser l'énergie (Gestionnaire de périphériques → Cartes réseau → la carte Wi-Fi → Propriétés → Gestion de l'alimentation) ;
   - sur le poste mère, dans Réseau et Internet → Point d'accès mobile, désactivez Économie d'énergie (sinon Windows coupe le Wi-Fi Tag Hunter au bout de quelques minutes sans appareil connecté).

   Si des postes satellites ne voient pas le réseau, réglez la bande sur 2,4 GHz.
7. Branchez le lecteur. Si l'icône des broches, à droite de la barre du haut, ne passe pas au vert (**Lecteur SI connecté** au survol), allez dans **Paramètres → Matériel** : le diagnostic dit s'il manque le pilote et propose de l'installer. Débranchez, rebranchez, **Revérifier**.
8. Définissez un code PIN (**Paramètres → Préférences → Sécurité**) et activez les verrous si le poste est laissé aux joueurs.
9. Vérifiez le format d'impression par défaut (**Paramètres → Impression**) ; il se change dans le Studio, **Mes rapports PDF**.
10. Si c'est un poste satellite, appairez-le au poste mère ([fiche 5](doc:fiche-satellite)). Puis, dans les réglages Wi-Fi de Windows, décochez **Se connecter automatiquement** sur tous les autres réseaux mémorisés (celui de votre site compris) et gardez-le seulement sur le réseau Tag Hunter : sinon le poste satellite peut repartir sur l'autre réseau au démarrage et ne jamais trouver le poste mère.
11. Faites une partie de test avant le premier vrai groupe.

## Comment répondre aux questions 4, 5 et 6 {#fiche9.roles}

| Le poste sera… | Point d'accès | Poste mère | Opérateur |
|---|---|---|---|
| Votre poste principal, seul ou avec des postes satellites | Oui (sauf routeur) | Oui | Non |
| Un poste satellite de jeu | Non | Non | Non |
| Un poste d'accueil pour piloter, sans jouer | Non | Non | Oui |

> **Bon à savoir.** Le pilote Windows du lecteur est la cause n° 1 d'un lecteur invisible, surtout après une mise à jour de Windows 11. Le pilote proposé par Playground est signé : vous n'avez pas à désactiver l'Intégrité de la mémoire, contrairement à ce que conseillent beaucoup de tutoriels.
