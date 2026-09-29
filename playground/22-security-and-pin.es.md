---
id: security-and-pin
title: Seguridad y PIN del dispositivo
app: playground
audience: operator
group: Este dispositivo
order: 70
summary: El PIN del dispositivo, los bloqueos de seguridad que lo utilizan y la recuperación del PIN sin conexión.
---

# Seguridad y PIN del dispositivo

El playground puede configurarse para que unas pocas acciones sensibles requieran un PIN corto antes
de ejecutarse. Esto protege una máquina desatendida en el lugar de los errores del operador y de los
visitantes que curiosean.

## PIN del dispositivo {#security.pin}
Un PIN de 4 dígitos almacenado cifrado en este dispositivo. Lo utilizan los bloqueos de seguridad y el
botón **Bloquear** de la barra de navegación. Establecer un PIN no activa por sí solo ningún bloqueo —
los bloqueos de abajo optan por usarlo. Sin un PIN establecido, cada bloqueo se omite automáticamente.

## Bloqueos de seguridad {#security.gates}
Interruptores por acción que deciden qué pantallas requieren el PIN para salir: finalizar un juego en
curso, descartar la pantalla del logo y salir del modo pantalla completa. Cada interruptor se aplica
solo cuando hay un PIN establecido; sin PIN, la acción se realiza con normalidad.

## Códigos de recuperación {#security.recovery}
Un pequeño lote de códigos de un solo uso de 8 dígitos emitidos por el administrador del studio para
cada cliente. Usar un código borra el PIN de este dispositivo para que el operador pueda establecer
uno nuevo — útil cuando se olvida el PIN y el dispositivo está sin conexión. Cada código es de un solo
uso y se informa al studio en cuanto el dispositivo se sincroniza la próxima vez.
