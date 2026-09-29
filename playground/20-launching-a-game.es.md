---
id: launching-a-game
title: Lanzar un juego
app: playground
audience: operator
group: Ejecución de juegos
order: 50
summary: El flujo de lanzamiento — elegir un escenario, opciones, equipos y dispositivos.
---

# Lanzar un juego

Desde la lista de escenarios, elige un juego y abre el flujo de lanzamiento. Las opciones que
configuras quedan registradas en el juego lanzado y controlan la ejecución en el lugar.

## Reutilizar tarjetas {#launch.reuse-cards}
La reutilización de tarjetas permite asignar una misma tarjeta física a un nuevo equipo tras un tiempo
de espera, de modo que un conjunto limitado de tarjetas pueda rotar entre sesiones. Establece un
tiempo de espera mínimo para evitar que un reescaneo inmediato accidental cuente dos veces.

## Autorregistro de jugadores {#launch.auto-register}
Cuando **Registrar equipo automáticamente** está activado, los equipos se forman sobre la marcha: la
primera vez que se marca una tarjeta desconocida se crea e inicia un nuevo equipo, en lugar de que tú
armes una lista a mano — ideal para el juego espontáneo. Con esta opción activada eliges **cómo se
nombra cada equipo** mediante las dos opciones de abajo. Deja ambas desactivadas y un equipo
simplemente toma el nombre de la tarjeta, sin aviso.

![Árbol de decisión del autorregistro](assets/auto-register-tree.svg)

Las dos opciones de nomenclatura son **mutuamente excluyentes** — activar una desactiva la otra.

### Nombres de equipo por autorregistro {#launch.self-register}
Cada equipo escribe su propio nombre en un aviso a pantalla completa en su primera marca. El juego
espera el nombre antes de empezar. (Un operador puede descartar el aviso con el gesto oculto de 4
toques en la esquina superior derecha.)

### Usar listas de nombres {#launch.name-pools}
Al equipo se le asigna un nombre divertido elegido al azar de la lista de la audiencia del escenario —
sin escribir. La audiencia proviene del propio escenario; no hay nada que elegir.

### Opción de nombre aleatorio {#launch.random-name}
Una subopción del autorregistro: añade un botón **«Elige un nombre de equipo por mí»** bajo el campo
del nombre. Al pulsarlo se rellena un nombre aleatorio de la lista, en el idioma del equipo; al
pulsarlo de nuevo se vuelve a sortear. Se oculta automáticamente si no hay nombres de lista
disponibles para el escenario.

### Permitir que el jugador elija su idioma {#launch.player-language}
Una subopción del autorregistro, ofrecida solo cuando el escenario incluye **2 idiomas o más**. La
pantalla de registro muestra banderas seleccionables; el idioma de lanzamiento aparece preseleccionado.
La elección retraduce el aviso en directo y se guarda en el equipo — controla el texto en juego de ese
equipo, sus vídeos de primera marca y el idioma del sorteo de nombre aleatorio.

## Idioma por equipo {#team.language}
Cada equipo tiene un idioma de visualización. Por defecto adopta el idioma de lanzamiento y puede
definirse de tres maneras: la elección de bandera de un jugador (arriba), el **menú desplegable de
idioma** en el panel de detalles de un equipo, o el desplegable al añadir un equipo a mano. Las
pantallas específicas de un equipo (su resultado, la revelación de un enigma, los mensajes y la
puntuación) se muestran en el idioma de ese equipo; las pantallas de espera compartidas se mantienen
en el idioma de lanzamiento.

## Duración {#launch.duration}
La duración de la sesión, por defecto de 90 minutos. Cuando transcurre, el juego termina y las
puntuaciones finales quedan congeladas.

## Idioma {#launch.language}
Elige qué idioma muestra la pantalla en el lugar para esta sesión. La lista proviene del escenario; el
valor por defecto refleja el idioma principal del escenario y se sustituye únicamente para este
lanzamiento.

## Reinicio automático de la página {#launch.auto-reset}
Cuando está activado, la pantalla de ejecución vuelve automáticamente a la pantalla de listo tras
mostrar los resultados — los operadores no necesitan pulsar una tecla de reinicio entre equipos.
Desactivado, mantiene los resultados en pantalla hasta descartarlos manualmente.

## Tipo de puntuación {#launch.score-type}
*Solo Tracks.* Elige cómo se calcula la puntuación final de un equipo: normalmente, o bien un
porcentaje de puntos de control encontrados correctamente, o bien un total de puntos con un malus de
tiempo por minuto. Las opciones exactas disponibles provienen de la configuración de Tracks del
escenario.

## Quick Launch {#launch.quick-launch}
Los ajustes preestablecidos de lanzamiento guardados te permiten iniciar un juego configurado con un
solo toque. Con un único preajuste, el botón lanza de inmediato; con varios, abre un selector.
