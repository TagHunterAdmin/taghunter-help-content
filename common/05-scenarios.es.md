---
id: scenarios
title: Escenarios
app: common
audience: all
group: Conceptos
order: 25
summary: Qué es un escenario, cómo se edita y cómo llega al playground.
---

# Escenarios

Un **escenario** es una configuración jugable de un tipo de juego — su historia, sus
recursos multimedia, su texto, su tipografía, sus opciones de puntuación y sus datos
propios del juego (enigmas, misiones, puntos de control). Los escenarios se crean en el
Studio y se ejecutan en el Playground.

## Qué contiene un escenario {#scenarios.what}
Cada escenario elige un [tipo de juego](doc:game-types) y luego incorpora los datos que
ese tipo de juego necesita, además de la presentación común a todos: título y descripción
(por idioma), recursos multimedia (imágenes, vídeo, sonido), tipografía y las cadenas de
texto mostradas durante el juego. El Playground toma un escenario y un público, y ejecuta
el runtime correspondiente.

## Sincronización y versionado {#scenarios.versioning}
El Studio es la fuente de verdad. Cada escenario lleva un número de versión entero que
aumenta cuando guardas un cambio, y el Playground obtiene la última versión en su ciclo de
sincronización — no se requiere ninguna acción en el sitio. Un escenario en curso en el
Playground sigue usando la versión con la que empezó; el siguiente lanzamiento adoptará la nueva.

## Importar escenarios {#scenarios.import}
Los escenarios se pueden crear desde cero en el editor o importar desde un ZIP de un
escenario existente. El importador también migra los formatos de tipo de juego más antiguos
(p. ej. `maximus` se convierte en `tracks`) al esquema actual.
