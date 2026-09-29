---
id: statistics
title: Estadísticas
app: studio
audience: client
group: Informes
order: 80
summary: Cómo las estadísticas de resumen de juego se consolidan desde el juego en el sitio hacia el studio.
---

# Estadísticas

La vista Estadísticas agrega los registros de **resumen de juego** enviados de vuelta desde el
juego en el sitio. Cada juego finalizado en el playground emite un resumen, y el studio los
combina a lo largo del tiempo y entre clientes.

## Qué se registra {#statistics.what}
Cada resumen captura el escenario, el identificador del juego lanzado, las marcas de tiempo de
inicio y fin, los nombres de equipo y las puntuaciones finales. Los picados individuales no se
incluyen — estos permanecen en el playground con fines de diagnóstico.

## Qué juegos cuentan {#statistics.qualifying}
Un juego contribuye a las estadísticas solo si se inició, finalizó y tuvo al menos una
puntuación distinta de cero. Las ejecuciones de prueba se excluyen automáticamente, de modo que
las pruebas accidentales en el sitio no distorsionan los totales.

## Ámbito por cliente vs administrador {#statistics.scope}
Los clientes solo ven sus propios agregados. Los administradores ven las estadísticas de todos
los clientes y pueden desglosar los datos por cliente, escenario o tipo de juego.

## Archivo local en el playground {#statistics.archive}
El playground conserva su propio archivo local de resúmenes de juego (además de enviarlos al
studio), de modo que un dispositivo sin conexión aún puede mostrar su propio historial de juego
reciente. El studio sigue siendo la fuente de verdad para los totales entre dispositivos.
