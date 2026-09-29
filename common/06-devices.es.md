---
id: devices
title: Dispositivos
app: common
audience: all
group: Conceptos
order: 40
summary: Emparejar el hardware, gestionarlo entre sesiones y controlar los dispositivos durante el juego.
---

# Dispositivos

Aquí un **dispositivo** es cualquier hardware emparejado con una cuenta de cliente —
normalmente un Playground ejecutándose en una máquina Windows, o un satélite emparejado con
un dispositivo madre para juegos multiestación. Los dispositivos aparecen en tres lugares:

- **Studio → Dispositivos** (admin) — todos los dispositivos emparejados de todos los clientes.
- **Mis dispositivos** (cliente) — los dispositivos emparejados con tu cuenta.
- **Playground → ventana Dispositivos durante el juego** — el subconjunto de dispositivos
  emparejados que participan (o pueden unirse) en el juego en curso.

## Emparejamiento {#devices.pairing}
Los satélites se emparejan con un dispositivo madre (esta aplicación) a través de la red
local. Una vez emparejados, aparecen en **Mis dispositivos** y pueden recibir comandos de
lanzamiento y control. El emparejamiento se recuerda localmente, de modo que un dispositivo
emparejado se reconecta automáticamente la próxima vez, en cuanto ambos vuelven a estar en
línea en la misma red.

## Hotspot o router {#devices.router-pairing}
El dispositivo madre puede crear la red local de dos maneras. El **hotspot** convierte la
propia máquina del dispositivo madre en el punto de acceso Wi-Fi — lo más fácil de
configurar, pero el alcance está limitado por la radio de esa máquina (aproximadamente una
sola habitación, menos a través de las paredes) y solo gestiona un puñado de dispositivos.

Un **router externo** es la mejor opción para espacios más grandes o muchos equipos: mucho
más alcance y penetración a través de las paredes, y muchos más dispositivos simultáneos. La
red es idéntica una vez que todos están conectados — a la aplicación no le importa quién
proporciona el Wi-Fi, así que el emparejamiento y el lanzamiento funcionan exactamente igual.
Elige **Router externo** en Ajustes → Dispositivos → Anfitrión, y luego conecta el
dispositivo madre *y* cada dispositivo de equipo al Wi-Fi de ese router (la aplicación
muestra un QR de conexión que puedes escanear). Ten en cuenta que la aplicación no se une al
router por ti — elige su red en los ajustes de Wi-Fi de tu sistema operativo.

Un ajuste da problemas a la gente: el **aislamiento de punto de acceso** (a veces «aislamiento
de clientes» o «modo invitado»). Impide que los dispositivos del router se vean entre sí, lo
que bloquea silenciosamente el descubrimiento y el emparejamiento. Desactívalo, mantén a todos
en el mismo nombre de red (no de invitados) y prefiere 2,4 GHz para el alcance o 5 GHz para la
velocidad a distancias más cortas.

## Gestionar los dispositivos emparejados {#devices.manage}
La lista de dispositivos muestra el nombre de cada dispositivo, su estado de emparejamiento y
la hora en que se vio por última vez. Desde ahí puedes renombrar un dispositivo, desvincularlo
(para que olvide el emparejamiento y deje de recibir comandos) o inspeccionar sus detalles.
Desvincular es lo adecuado al retirar hardware o trasladarlo a un cliente distinto.

## Dispositivos durante el juego {#devices.in-game}
*Solo Playground.* Durante un juego en curso, la ventana Dispositivos del juego agrupa tu
hardware en tres categorías — cada una con sus propias acciones.

## En este juego {#devices.bucket-in-game}
Dispositivos que se han unido al juego lanzado en curso. Sus fichajes alimentan la puntuación;
puedes marcarlos y ejecutar los comandos de vídeo **Reproducir** / **Detener** de arriba para
enviarles una reproducción sincronizada.

## Emparejados, disponibles para lanzar {#devices.bucket-available}
Dispositivos emparejados con este cliente y en línea, pero que aún no están en el juego lanzado
en curso. El botón **Lanzar aquí** de cada fila pone en cola un comando `join_game` que se
recoge en el siguiente ciclo de ping (~10 s).

## Emparejados, sin conexión {#devices.bucket-offline}
Dispositivos emparejados con este cliente que no se han comunicado recientemente. De solo
lectura — volverán automáticamente a «disponibles» en cuanto hagan ping de nuevo. La marca de
tiempo relativa muestra cuánto tiempo ha pasado desde la última comunicación.

## Lanzar a los dispositivos {#devices.launch}
Puedes lanzar un juego a uno o varios dispositivos emparejados a la vez; cada uno ejecuta el
mismo juego lanzado y devuelve sus fichajes al dispositivo madre.

## Ventana de proyector {#devices.projector}
Abre una ventana de proyector aparte para mostrar al público una clasificación en directo
mientras los operadores mantienen la vista de control en la pantalla principal.

## Reproducir vídeo {#devices.play}
Reproduce un vídeo en los dispositivos seleccionados arriba al mismo tiempo — útil para señales
sincronizadas. El menú Reproducir elige qué vídeo; es obligatorio preseleccionar los
dispositivos antes.

## Detener vídeo {#devices.stop}
Detén la reproducción de vídeo en los dispositivos seleccionados. No tiene efecto en los
dispositivos que no están reproduciendo — es seguro pulsarlo en cualquier momento.
