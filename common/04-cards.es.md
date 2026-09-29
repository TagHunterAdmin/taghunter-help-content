---
id: cards
title: Tarjetas
app: common
audience: all
group: Conceptos
order: 35
summary: Cómo se registran, organizan y llegan las tarjetas al playground.
---

# Tarjetas

Una **tarjeta** es un token RFID físico que un jugador ficha contra un lector. Cada
tarjeta tiene un identificador único que el sistema registra como `key_id`. Las tarjetas
se listan y gestionan en **Cards** (admin) o **My Cards** (cliente) en el studio, y en
**Cards & Patterns** en el playground.

## Registrar una tarjeta {#cards.register}
Una tarjeta pasa a ser conocida por el sistema la primera vez que se ficha en un lector
emparejado. Una vez conocida, puede etiquetarla (un nombre descriptivo), asignarla a un
cliente y agruparla con otras en un pool. El studio es la fuente de verdad — el playground
descarga la lista más reciente en el momento de la sincronización y también puede
registrar tarjetas sin conexión que se reportan más tarde.

## Tarjetas y patrones {#cards.vs-patterns}
Una tarjeta indica *quién* juega; un [patrón](doc:cards-and-patterns) indica *qué
significan sus fichajes*. La misma tarjeta puede participar en distintos patrones según los
escenarios. Para el juego en equipo, consulte [tarjetas de equipo](doc:cards-and-patterns#concepts.team-chips).
