# Avioneta HK-5180-G

`node source/avioneta/generar.mjs` modela la avioneta y escribe `dist/avioneta/` (malla comprimida y tres láminas de 1024), y la huella en `dist/modeloAvioneta.js`. Usa Node y un Python con Pillow (`PYTHON=ruta/al/python`). No usa tarjeta gráfica ni modelos o fotos de terceros. Con `--malla` no rehace las láminas. Después: `python3 source/versionar_modulos.py`.

- `forma.mjs`: medidas, secciones, ventanas y matrícula. Las comparten la malla y la pintura.
- `malla.mjs`: rejillas, tubos, tornos, recortes y normales.
- `exterior.mjs`, `cabina.mjs`, `piloto.mjs`: las piezas. `lejos.mjs`: la versión liviana y la silueta de la sombra.
- `pintura.mjs`: láminas del casco y del ala. `cabina.py` y `atlas.json`: lámina de la cabina.
- `oclusion.mjs`: sombra de contacto por vértice, con rayos en CPU.
- `dibujar.mjs`: dibujo por software para revisar el modelo sin abrir el juego.

Los relojes vivos están en `dist/instrumentosAvioneta.js`; sus posiciones también fijan los biseles de `cabina.mjs`.
`node source/prueba_modelo_avioneta.mjs` comprueba medidas, ruedas, caras, vista libre, mandos y costo.
