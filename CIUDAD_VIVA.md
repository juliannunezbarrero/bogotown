# Bogotown · Ciudad viva

Esta rama reúne cambios de jugabilidad, ciudad y presentación sobre la base 00c913f8. Mantiene Three.js y el arranque desde dist sin compilación.

## Recorrido para revisar la propuesta

1. Ejecuta `python -m http.server 8000 --directory dist` y abre http://localhost:8000 en un perfil de prueba. La portada alterna ilustraciones y reproduce la pista instrumental Avenida cuando el navegador permite el audio.
2. En el menú principal, observa la ciudad en tiempo real, cambia las opciones gráficas y pulsa **Continuar partida**. Prueba la transición en primera y tercera persona y con movimiento reducido.
3. En la pausa, entra a **Personaje** para probar peinados, vello facial y ropa del ropero. **Nueva partida** pide confirmación y reemplaza el progreso local.
4. Abre el mapa con **G**. Prueba la leyenda, el cambio entre 2D y 3D, la navegación por calles y los destinos interactivos. Busca **La Marlene** para ver los nuevos edificios, locales y mobiliario en Bosa.
5. Viaja a una armería, abre el catálogo con **E** y revisa las imágenes de las armas. Prueba el apuntado, la guardia sin arma, la rueda de selección y las interacciones con peatones.
6. Prueba el manejo de carros y motos, los giros, los daños y las animaciones de entrada y salida en movimiento. Revisa también el salto, las carreras con rivales, las patrullas, los bloqueos y el área de búsqueda policial.
7. En **Misiones**, sigue los tres capítulos de **Frecuencia Sur**. Incluyen diálogos con voces, subtítulos, cambios de cámara, objetivos y recompensas.

## Implementación

- El menú comparte la escena del juego. Durante la presentación sigue el tráfico y se detienen los controles, las misiones y la persecución del jugador.
- La navegación incluye datos en `dist/ciudad` y utilidades de generación en `source`.
- Los cambios de imagen abarcan normales, rugosidad, ruido procedural, oclusión, sombras, dispersión en la piel, luz de borde, reflejos, niebla, cáusticas, resplandor y mapeo de tonos. Algunos efectos dependen del perfil de renderizado.
- Las ilustraciones de portada, la música y las voces son recursos generados para esta propuesta. Los modelos y texturas externos se documentan en [CREDITS.md](CREDITS.md).

## Comprobaciones y límites

Se probaron en Chrome el menú, las opciones, la transición, el mapa y el catálogo. Se ejecutaron pruebas específicas de cámara, personaje, control, materiales, agua, sombras, posproceso, misiones e idioma. La prueba `node source/prueba_principal.mjs` cubre encuadres horizontales y verticales, las dos cámaras y el movimiento reducido.

Conviene revisar el rendimiento en teléfonos físicos y GPU integradas. En Chrome con renderizado por software se observaron franjas oscuras en algunas fachadas. La intervención de Bosa se concentra en un sector de La Marlene. La continuidad guarda la última posición exterior válida y el progreso persistente, sin reconstruir una misión en curso.
