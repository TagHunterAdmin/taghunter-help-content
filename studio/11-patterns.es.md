---
id: patterns
title: Patrones
app: studio
audience: client
group: Creación
order: 45
summary: Construir un patrón — cómo cada posición corresponde a una estación, y cómo los patrones llegan a los juegos.
---

# Patrones

Un patrón es el puente entre las tarjetas que pican sus jugadores y la lógica de juego que
las puntúa. Cada fila de un patrón hace corresponder una *posición* (un enigma, una misión,
un punto de control — según el tipo de juego) con una o varias *estaciones* (puntos concretos
sobre el terreno).

Para los conceptos de tarjetas, patrones y juego en equipo, consulte [Tarjetas y patrones](doc:cards-and-patterns).

## Correspondencias de estaciones {#patterns.assignments}
Cada fila fija una posición a una o varias estaciones. Una estación es un lector real: picar
su tarjeta en la posición correcta cuenta; en la posición equivocada, no. El mismo patrón
puede reutilizarse en escenarios que compartan su forma.

## Enviar un patrón al playground
Los patrones son recuperados por el playground en el momento de la sincronización. Editar un
patrón incrementa su versión, de modo que un playground emparejado tomará el cambio en su
siguiente ciclo — no se requiere ninguna acción en el sitio.
