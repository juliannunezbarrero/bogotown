# Edificios desde fotos

Cada predio tiene un módulo `<id>.js` y una ficha `<id>.json` con el tamaño y la posición del lote y los logos en SVG. Las fotos no se guardan aquí.

- `revisar.mjs` ejecuta un módulo y comprueba tamaño, triángulos, partes sueltas y vidrio.
- `compilar.py` revisa todos los módulos y publica `dist/edificios/<celda>.bin` y `<celda>.webp`, y actualiza la lista de celdas de `dist/edificiosFoto.js`. Necesita Pillow, Node y Google Chrome. Las caras van por columnas. Después, `node source/comprimir.mjs dist/edificios` aprieta el gzip sin cambiar el contenido.

Para agregar una calle: carpeta nueva junto a `carrera15/`, `compilar.py`, `node source/versionar_celdas.mjs` y `python3 source/versionar_modulos.py`, en ese orden.

Para un muro oblicuo cerrado, `cuad(a,b,c,d,material,color,{normal:[nx,ny,nz]})` admite una normal unitaria local hacia el exterior. Sin ella, el juego dibuja ambos lados, útil para barandas y otras piezas visibles por las dos caras.

Para un rótulo oblicuo o curvo, la ficha admite `perfil`, una lista de puntos locales `[x,z]` en metros sobre el soporte, de izquierda a derecha al mirarlo desde la calle. `y0` e `y1` delimitan su altura. El compilador comprueba el apoyo de cada tramo y reparte una sola imagen del atlas entre los tramos.

`torres/` no es una calle: son torres de 20 pisos o más escogidas por cuánto se ven desde las avenidas y por cercanía al Parque de la 93. El compilador también busca predios en `dist/ciudad/urbana/`.

`laminas_lejos.py` proyecta los edificios compilados a láminas de fachada para verlos desde el aire (`dist/edificios/lejos/` y `dist/fachadasIndice.js`). Ejecutarlo después de `compilar.py` y antes de los sellos: `uv run --with numpy,pillow python source/edificios_foto/laminas_lejos.py`.

## Torres de 70 m o más, de lejos

Las que tienen fotos usan su lámina. Las demás (320, entre ellas Atrio, Colpatria, Bacatá y Davivienda)
conservan hasta 6 km la geometría y los materiales que el juego arma de cerca en nivel medio:

    node source/torres_lejos.mjs capturar /tmp/torres   # abre el juego en Chrome; unos 25 min, reanudable
    node source/torres_lejos.mjs formar /tmp/torres     # dist/ciudad/torres/ y dist/torresIndice.js
    node source/prueba_torresReales.mjs

Repetirlo al rehacer una torre o al agregar láminas (una torre no debe estar en los dos sitios).
