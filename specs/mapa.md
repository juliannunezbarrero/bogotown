# Mapa con íconos de lugares

Estado: construido, en revisión · 31 de diciembre de 2026 · Juan Diego Sánchez

## Qué y por qué

El mapa muestra de un vistazo dónde hay qué hacer, como en GTA V. Antes abría a unos 800 m, en un cuadro, y cada local era el mismo rombo pequeño con otro color.

## La experiencia

- **Ventana:** llena la pantalla y abre a unos 5 km de ancho en computador, con la ciudad y sus íconos a la vista.
- **Íconos:** glifo sobre un círculo del color que ya tenía cada lugar, en el mapa y en el minimapa: blanco, u oscuro si el color es claro. En el minimapa quedan derechos aunque gire.

| Lugar | Ícono |
|---|---|
| Armería | Pistola |
| Taller | Llave |
| Ropa | Camiseta |
| Casas | Casa |

- **Leyenda:** los tipos de lugar con su ícono y cuántos hay. Cada toque lleva al siguiente, del más cercano al más lejano. En celular es una tira en una hoja abajo.
- La lista de destinos sigue ahí, plegada en "Destinos".
- El lugar elegido se ve más grande y con aro.
- Con control, la leyenda se recorre con la cruceta.

## Decisiones

- Misiones, encargos y otros jugadores no cambian. La foto de Chicó conserva su ventana.
- El plano se dibuja con las vías reales a cualquier distancia, no con una imagen de toda la ciudad. Al arrastrar solo se corre lo ya dibujado.
- Por el 7 de Agosto había una franja sin calles, donde se juntan dos archivos de vías. El mapa une cada vía cortada con la que sigue; los datos no cambian.
- **PR #140:** DanielBejarano12 ya propuso el ícono y la búsqueda de armerías. Aquí se usan sus mismos campos (`icono`, `buscar`) y la búsqueda de armerías queda para su PR.

## Cómo se construye

Los glifos están en `dist/cartografia.js`; `dist/mapa.js` y `dist/atlas.css`, la ventana y la leyenda. Cada local declara su `icono` en `puntos()`. Otro tipo de lugar es un glifo y una lista de puntos. No descarga nada nuevo.

Al arrastrar, cada cuadro tarda unos 3 ms (mediana, Chromium en un Mac). Dibujar de cero a la distancia en que abre: unos 40 ms en la primera medición, antes de guardar lo ya dibujado.

## Cómo sabemos que sirve

- `source/prueba_iconosMapa.mjs`: cada tipo con su ícono, derecho en el minimapa, flecha en el borde y nada a más de 600 m.
- A mano: computador y celular simulado, en español e inglés. Falta un celular y un control de verdad.

## Por fuera

La búsqueda de armerías (PR #140) y la ruta en el minimapa (PR #139).
