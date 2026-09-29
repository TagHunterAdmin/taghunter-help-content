---
id: security-and-pin
title: Sécurité et code PIN de l'appareil
app: playground
audience: operator
group: Cet appareil
order: 70
summary: Le code PIN de l'appareil, les verrous de sécurité qui l'utilisent et la récupération de PIN hors ligne.
---

# Sécurité et code PIN de l'appareil

Le playground peut être configuré pour que quelques actions sensibles exigent un court code PIN avant
de s'exécuter. Cela protège une machine laissée sans surveillance sur place des erreurs d'opérateur et
des visiteurs qui fouinent.

## Code PIN de l'appareil {#security.pin}
Un code PIN à 4 chiffres stocké haché sur cet appareil. Il est utilisé par les verrous de sécurité et
par le bouton **Verrouiller** de la barre de navigation. Définir un code PIN n'active à lui seul aucun
verrou — les verrous ci-dessous choisissent d'y recourir. Sans code PIN défini, chaque verrou est
contourné automatiquement.

## Verrous de sécurité {#security.gates}
Des interrupteurs par action qui décident quels écrans exigent le code PIN pour en sortir : mettre fin
à un jeu en cours, fermer l'écran du logo et quitter le mode plein écran. Chaque interrupteur ne
s'applique que si un code PIN est défini ; sans code PIN, l'action se déroule normalement.

## Codes de récupération {#security.recovery}
Un petit lot de codes à usage unique de 8 chiffres délivrés par l'administrateur du studio pour chaque
client. Utiliser un code efface le code PIN de cet appareil afin que l'opérateur puisse en définir un
nouveau — utile lorsque le code PIN est oublié et que l'appareil est hors ligne. Chaque code est à
usage unique et signalé au studio dès la synchronisation suivante de l'appareil.
