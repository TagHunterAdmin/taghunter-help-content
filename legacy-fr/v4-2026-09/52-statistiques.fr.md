---
id: statistics
title: Les statistiques
app: common
audience: all
group: 4 · Studio
order: 530
summary: Comment les résumés de partie remontent du terrain vers le Studio, et ce qu'ils contiennent.
---

# Les statistiques

La page **Statistiques** agrège les **résumés de partie** renvoyés par le terrain. Chaque
partie terminée sur le Playground émet un résumé, et le Studio les combine dans le temps.

## Ce qui est enregistré {#statistics.what}
Un résumé capture le **scénario**, l'**identifiant de la partie**, les **horodatages** de
début et de fin, les **noms d'équipe** et les **scores finaux**.

Les **pointages individuels ne remontent pas** : ils restent sur le Playground, où ils servent
au diagnostic ([Gestion des équipes](doc:managing-teams#teams.punches)).

## Quelles parties comptent {#statistics.qualifying}
Une partie n'alimente les statistiques que si elle a **démarré**, s'est **terminée** et
comporte **au moins un score non nul**. Les parties en **mode test** sont exclues
automatiquement : vos essais du matin ne faussent pas les totaux du mois.

## Client ou administrateur {#statistics.scope}
Un client ne voit que **ses** agrégats. Un administrateur voit tous les clients et peut
découper les données par client, scénario ou type de jeu.

## L'archive locale du Playground {#statistics.archive}
Le Playground conserve **sa propre archive locale** des résumés, en plus de les envoyer au
Studio. Un appareil hors ligne peut donc toujours afficher son historique récent
([Les archives](doc:interface#interface.archives)). Le Studio reste la référence pour les
totaux consolidés entre appareils.

La colonne **Synchronisée** de la vue Archivées indique si un résumé est bien remonté. Si
plusieurs parties restent non synchronisées, c'est le signe qu'un appareil n'a pas revu
Internet depuis un moment.
