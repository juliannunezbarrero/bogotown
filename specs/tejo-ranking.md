# Ranking semanal del tejo

Estado: construido y probado en local, en revisión · 31 de diciembre de 2026 · Juan Diego Sánchez · va encima de [Tejo](tejo.md)

**La serie.** Aparte del partido hay un modo solo: **10 tiros, máximo 90 puntos**, igual para todos. Dura uno o dos minutos y es lo que cuenta para el ranking. Los partidos no cuentan: ganarle mil veces a Doña Marlén no te hace el mejor.

**La pizarra.** Colgada en la pared de cada cancha, escrita con tiza:
- **Los duros de la semana** en toda Bogotá: los 10 primeros, y tu puesto aunque estés lejos.
- **El duro de esta cancha:** quien tenga la mejor serie de la semana ahí. Cada jugador cuenta en la cancha donde hizo su mejor serie. El servidor ya lo entrega, pero no se muestra todavía: con una sola cancha es el mismo primer puesto. Con las demás irá en el mapa, al tocar el ícono.
- Arranca de cero cada lunes, hora de Bogotá. Así quien llega nuevo tiene chance.
- Al terminar tu serie: "Vas de 14 esta semana. Te faltan 2 puntos para pasar a Caro."

Una sola tabla de ciudad, y no siete, para que no se vean vacías al comienzo.

**El reto.** Al acabar una serie, "Retar a un amigo" copia un enlace. Quien lo abre llega directo a esa cancha con tu puntaje por superar. No necesita servidor.

## Cómo funciona

- **Quién eres:** apodo + código, sin email ni login. El apodo (18 letras, el mismo de las salas) se pide al terminar la primera serie, nunca antes de jugar. Si no quieres publicar, tu récord queda en tu equipo.
- **El código:** secreto y al azar, guardado en el navegador. Con él el servidor te reconoce al volver; el servidor guarda solo su huella, no el código.
- **Cambiar de equipo:** "Llevar mi puesto a otro equipo" da un enlace privado. Sin ese enlace, borrar los datos del navegador pierde el puesto.
- **Nombres repetidos:** se distinguen con un número, "Juan #27".
- **Trampas:** el servidor pone la semilla del pulso al empezar, y cada serie sirve una vez y dura una hora. El juego manda los 10 lanzamientos, no el puntaje. El servidor los vuelve a simular con el mismo `tejoPartido.js` y cuenta él. Eso frena puntajes inventados, pero no a un programa que apunte perfecto.
- **Nombres groseros:** filtro básico, y Julián puede borrar una entrada.
- **Privacidad:** una tabla aparte de la medición del juego. Se guarda la huella del código, apodo, cancha, puntaje, lanzamientos y fecha; se borra a las 8 semanas. Está contado en `datos.html`, y cada quien puede borrar su puesto desde la tabla.
- **Si el servidor falla:** la pizarra lo dice, tu mejor serie queda en tu equipo y el juego sigue igual.

## Para prenderlo

Es un Worker nuevo en Cloudflare con su base D1. No se publica con el merge. Los pasos están en `servidor-tejo/wrangler.jsonc`: crear la base, poner su id donde dice `PENDIENTE`, migrar y desplegar. Mientras no esté, el juego funciona igual: la pizarra dice que no hay conexión y la serie queda en el equipo.

Si cambia la física en `dist/tejoPartido.js`, hay que desplegarlo otra vez: el servidor cuenta con ese mismo archivo.

## Cómo se construye

| Archivo | Qué lleva |
|---|---|
| `dist/tejoRanking.js` | Código, envío de series, reto y pizarra |
| `dist/tejo.js` | La serie, el apodo y la tabla en el menú |
| `servidor-tejo/` | Recibe series, las vuelve a simular y entrega la tabla |
| `source/ranking_local.mjs` | El mismo servidor en el computador, para probar |

## Cómo sabemos que sirve

- `source/prueba_ranking.mjs`: un puntaje falso no entra, el servidor llega al mismo puntaje que el juego, cada serie sirve una vez, cambio de semana en hora de Bogotá, apodos raros, borrado a las ocho semanas y servidor caído.
- A mano: series completas en Chromium, en computador y celular simulado, en español e inglés.
- **Sin probar:** en Cloudflare. Corre sobre SQLite local.

## Por fuera

El aviso de moñona en el chat de la sala, y el duro de cada cancha en el mapa.
