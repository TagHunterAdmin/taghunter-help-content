---
id: cards-and-patterns
title: Tarjetas y patrones
app: common
audience: all
group: Conceptos
order: 30
summary: Cómo las tarjetas RFID y los patrones conectan un fichaje físico con la lógica del juego.
---

# Tarjetas y patrones

Una **tarjeta** es un token RFID físico que un jugador ficha contra un lector. Un
**patrón** asocia esos fichajes a un significado de juego — a qué misión, enigma o punto
de control corresponde una tarjeta dada.

## Los patrones están anidados {#concepts.pattern-shape}
Un patrón se almacena como una estructura anidada formada por un índice y asignaciones por
posición. La lógica del juego debe leer el enrutamiento *aplanado* en lugar de la forma
almacenada en bruto, de lo contrario los fichajes no coincidirán con los objetivos
esperados.

## Juego en equipo {#concepts.team-chips}
En modo equipo, los miembros fichan con sus **propias** tarjetas en lugar de con una única
clave compartida, de modo que la actividad de un equipo es la unión de todas las tarjetas
de sus miembros.
