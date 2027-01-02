# Calle 72 occidental

Carpeta de trabajo para las fachadas y los edificios de la Calle 72 entre el sector del Alkosto de la Avenida 68 y la Avenida Ciudad de Cali. Los extremos y los predios se deben confirmar antes de intervenirlos.

## Por dónde empezar

1. Recorrer el corredor en el juego y dividirlo en tramos entre cruces reconocibles. Anotar cada frente en `inventario.md`, con dirección o ubicación, lado de la calle y cambio deseado.
2. Identificar la celda y el predio de cada edificio. Investigar si ya tiene un modelo individual, un módulo especial o una fachada genérica. No suponer que todos los edificios de una calle usan la misma fuente.
3. Para edificios existentes en `source/edificios_foto/`, modificar su módulo y su ficha allí; seguir `source/edificios_foto/LEEME.md` para compilar. Por ejemplo, las torres Allegro tienen los predios 2211202692 y 2211202693 en `source/edificios_foto/torres/`.
4. Para una intervención de zona sin modelo propio, revisar los módulos existentes y `dist/sedes.js`; si hace falta un módulo nuevo, seguir el patrón de `dist/salmona.js` para sustituir predios y dibujar por niveles de detalle. Una regla compartida debe limitarse al tramo deseado para no cambiar otras calles.
5. Comprobar de cerca y de lejos, en ambos sentidos y al cruzar celdas. Revisar duplicados, andenes, accesos, colisiones y rendimiento. Añadir pruebas apropiadas en `source/`.

`dist/simonBolivarComercio.js` y `dist/casasSimonBolivar.js` son ejemplos de reglas compartidas; su cobertura no debe darse por igual a todo este corredor. `source/ciclo/taller/5.mjs` corresponde a otra parte de la Calle 72, no es la fuente general de este tramo.

Tras cambiar `dist/`, ejecutar `node source/al_dia.mjs` y las pruebas afectadas. Registrar en `CREDITS.md` las licencias de los nuevos datos, modelos, texturas o sonidos.

## Base de intervenciones puntuales

`dist/calle72OccidenteDatos.js` contiene las listas de fachadas y andenes por celda. `dist/calle72Occidente.js` dibuja esas piezas y `dist/sedes.js` lo carga únicamente en las celdas con datos. Las listas de fachadas y andenes siguen vacías.

El paso verde de bicicletas al oriente del cruce con la Avenida Cali, en la celda `-24_4`, usa el eje de ciclorruta existente. `ciclorutaPintada` identifica el segmento y `ciudad.js` recorta la pintura contra el asfalto: fuera de la calzada conserva el acabado anterior. Las marcas blancas sólo aparecen de cerca. No altera la vía ni las colisiones.

Una fachada tiene `{id,a:[x,z],b:[x,z],alto,color}`: `a` y `b` son extremos del frente en metros, `alto` es su altura y `color` un color CSS. Se dibuja como un paño sobre el edificio existente; no modela ventanas ni sustituye el predio. Separarlo ligeramente de la fachada original para evitar parpadeo. No usarlo para tapar un edificio completo sin revisar sus laterales y accesos.

Un andén tiene `{puntos:[[x,z],[x,z],[x,z],[x,z]],color}`: los cuatro puntos rodean el área. Es una capa visual y no modifica colisiones ni elimina el andén anterior. Comprobar que no invada la calzada y que su orientación sea visible desde arriba.

Antes de agregar una pieza, confirmar su celda, medidas y relación con los elementos existentes. Para fachadas completas o cambios físicos del andén se necesita ampliar el módulo y sus pruebas, o usar el sistema existente que corresponda.

## Plan de semáforos por acceso

`dist/semaforoCali72.js` define el ciclo: cuatro turnos en sentido horario, con 30 segundos de giro a la izquierda y 60 de frente, seguidos de amarillo y despeje. Al terminar los cuatro turnos hay diez segundos para peatones y dos de despeje. Las luces y la regulación de tráfico consultan el mismo reloj.

Los semáforos de giro van en los postes laterales. Se permiten tres giros a la izquierda: desde la Cali hacia occidente y hacia oriente por la 72, y desde la 72 hacia el sur por la Cali. No se permite desde la 72 hacia el norte. Las líneas de parada se ubican antes de los pasos; si hay un vehículo detenido dentro de la caja o inmediatamente después, los siguientes esperan antes de entrar. Las posiciones son aproximadas y deben cotejarse en el juego. Se retiran los árboles de los separadores próximos al cruce, conservando las zonas exteriores.
