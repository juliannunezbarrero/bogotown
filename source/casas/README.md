# Casas y calles por barrio

Viste las casas corrientes de un barrio con acabados, puertas, techos, calzada, andenes y sardineles propios.
Cada casa sale de su huella y de su ficha de Catastro; la receta del barrio dice qué mezcla se ve en la calle.

## Sumar un barrio

1. Mirar tres o cuatro calles y el satélite. Las fotos son sólo para mirar: nada de ellas entra al juego.
2. Copiar una receta en `dist/casasBarrios.js` y ajustar pesos y colores. Las calles que se miraron van en `fijas`.
3. Si falta un acabado, dibujarlo en `pieles.py` (muros, techos y pisos) o en `lamina.py` (puertas, rejas y avisos).
4. Copiar las celdas de la zona desde `microzonas.json` (42 zonas, con su orden) a `celdas.json`, bajo el nombre de la receta, y correr `source/casas/barrio.sh`.
5. Comparar con la calle real desde la misma cámara e iterar.

`datos.py` necesita el resumen por lote de la tabla Predios (variable `LOTES`): fachada, cubierta, conservación, década y comercio del predio más grande de cada lote.
Sin esa tabla, `LOTES=lotes.pkl python source/casas/resumen_lotes.py <celda>...` lo arma con el servicio abierto de Catastro.
Para publicar sólo unas celdas, sin rehacer las demás: `python source/casas/publicar.py <celda>...`.

## Piezas que completan una zona

- Avisos y pintas de barrio: en `familias/calle_piezas.py`. El nombre del aviso lleva el negocio (`ca_a_panaderia0`) y de ahí sale qué se vende al frente. Con agregar una línea basta.
- Locales por edificio: uno o dos, y completo sólo donde más del 55 % de los predios de la celda tiene comercio (`tope` en `primero`, `casasPopulares.js`).
- Muros de lindero de los barrios de casa con jardín: `source/predios/muros_jardin.py` y después `source/predios/cerramientos.mjs`. El pasto de esos lotes lo pone `source/vacios/pintar.mjs`.
- Patio de Corabastos (asfalto, camiones, bahías y arrumes): `patio_mercado.py`, que escribe `dist/patioMercadoDatos.js`.

## Cuidados

- `b.face` recibe la altura sobre el terreno, no la cota absoluta.
- Visto desde la calle, `s` crece hacia la izquierda: la u de la lámina va al revés.
- La piel viaja en la parte entera de u, 128 por capa. En tramos largos hay que envolver la coordenada antes de sumar la capa.
- El sol del juego satura: los colores fuertes de la receta van más apagados que en la foto.

Datos: Predios, Unidad Administrativa Especial de Catastro Distrital, CC BY 4.0.
