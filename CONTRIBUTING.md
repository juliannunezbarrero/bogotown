# Contribuir a Bogotown

Gracias por ayudar. Los cambios entran por pull request y los revisa y fusiona quien mantiene el proyecto.

1. Haz un fork y crea una rama.
2. Cambia una sola cosa por pull request.
3. Corre `node source/probar.mjs`. Si tocaste el mapa o los módulos de `dist/`, corre antes `node source/al_dia.mjs`.
4. En el pull request di qué cambia, cómo lo probaste y en qué equipo. Si se ve, pon una captura del antes y el después.

## Lo que hay que cuidar

- **Fluidez.** La ciudad se arma mientras el jugador se mueve. Si agregas geometría, di cuánto pesa.
- **Fuentes.** Todo dato, modelo, textura o sonido nuevo debe tener una licencia que permita usarlo y quedar en [CREDITOS.md](CREDITOS.md). No agregues fotos, mapas ni modelos sin permiso.
- **Idioma.** El código y los comentarios van en español. Los textos que ve el jugador pasan por `tr()` y llevan su traducción en `dist/ingles.js`.
- **Niños.** En el juego no se les puede hacer daño. No los pongas donde haya carros o balas.
- **Archivos generados.** Varios datos de `dist/` salen de un guion de `source/`. Cambia el guion, no el resultado.

Lo que aportes queda bajo la licencia MIT del proyecto.
