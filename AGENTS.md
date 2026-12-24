# Guía rápida para agentes

Bogotown es Bogotá en 3D en el navegador: Three.js r178 y JavaScript a mano, sin framework ni compilación. `dist/` **es** el código del juego, no una salida de build: se edita ahí. `source/` tiene los guiones que generan datos y modelos, y las pruebas.

## Correr y probar

```bash
python3 -m http.server --directory dist 8000   # http://localhost:8000
npm ci                                         # una vez; usa Node 24
node source/probar.mjs                         # sólo las pruebas que tocan lo que cambiaste
node source/probar.mjs nombre                  # las que tengan ese texto en el nombre
node source/al_dia.mjs                         # tras cambiar dist/: rehace datos derivados y sellos de caché
node source/probar.mjs --final                 # una vez, antes del pull request
```

No corras `--todo` ni las `prueba_*.mjs` en ciclo: repiten lo que no cambió. `al_dia.mjs` escribe el mapa de importación de `dist/index.html`; no lo edites a mano.

## Coordenadas

- Metros. El origen es la Carrera 16 con Calle 93. **x** crece hacia los cerros (oriente) y **z** hacia el sur. La malla sigue las calles del Chicó: el norte geográfico queda unos 27° a la izquierda de −z.
- De latitud y longitud: `n=(lat-4.6771797)*110585`, `e=(lon+74.0526848)*110954`, `x=-.4579*n+.889*e`, `z=-.889*n-.4579*e`.
- La ciudad se carga por celdas de 256 m llamadas `i_j`: `i=round(x/256)`, `j=round((z+115)/256)`.
- Rumbo `a`: 0 mira hacia −z y crece en el sentido del reloj.
- `altura(x,z)` de `relieve.js` da la cota del suelo. Las alturas internas parten de 2.550 m sobre el mar.

## Dónde está cada cosa (en `dist/`)

| Tema | Archivos |
| --- | --- |
| Arranque y cuadro principal | `juego.js`; interfaz en `index.html`, `accion.css`, `atlas.css` |
| Carga de cuadras y niveles de detalle | `ciudad.js`, `planificador.js` (presupuesto por cuadro), `prepararProgramas.js` |
| Datos de cada celda | `ciudad/`, `ciudad/norte/`, `ciudad/urbana/`: JSON con gzip, en decímetros |
| Edificios y lugares propios | un módulo por sitio (`salmona.js`, `campin.js`…), registrados por celda en `sedes.js` |
| Edificios hechos uno a uno | `edificiosFoto.js` y `edificios/`; se generan desde `source/edificios_foto/` |
| Casas por barrio | `casas*.js` |
| Dibujo, luz y reflejos | `render.js`, `film.js`, `reflejos.js`, `sombras.js`, `atmosfera.js`, `iluminacion.js` |
| Cuánto se dibuja y a qué distancia | `nivelGrafico.js`, en un solo sitio |
| Suelo, relieve y puentes | `relieve.js`, `suelos.js`, `calles.js`, `desniveles.js`, `viaductos.js` |
| Carros, tráfico y choques | `cars.js`, `autosReales.js`, `control.js`, `choques.js`, `movilidad.js`, `transito.js` |
| Peatones y personajes | `vida.js`, `modelosPersonas.js`, `personajes.js`, `protagonista.js` |
| TransMilenio | archivos con `TM` en el nombre |
| Aeropuerto El Dorado | `elDorado*.js` |
| Avioneta | `avioneta.js` |
| Misiones, trabajos, plata y policía | `misiones.js`, `trabajos.js`, `arsenal.js`, `economia.js`, `policia.js` |
| Mapa y destinos | `mapa.js`, `urbana.js`, `aparicion.js` |
| Multijugador | `multijugador.js` y `servidor/` |
| Idiomas | `idioma.js`, `ingles.js` |

## Agregar un edificio o un lugar

1. Crea `dist/miLugar.js` con `export const sustituye=(id,celda)=>…`, que dice qué predios de Catastro reemplaza, y `export function* dibujar(b,t,n,d,altura,T,mats)`. `t.id` es la celda y `n` el detalle: 2 de cerca, 1 a media distancia, 0 de lejos. Usa `yield` entre piezas para no trabar el cuadro.
2. Regístralo en la lista `conjuntos` de `sedes.js` con sus celdas.
3. Mira un módulo parecido antes de empezar. `salmona.js` es un buen ejemplo.
4. Escribe `source/prueba_miLugar.mjs`: que dibuje en los tres niveles y no se meta en la calzada.

## Reglas

- **Fluidez primero.** Nada de trabajo largo en un cuadro. No crees objetos en funciones que corren en cada cuadro, no agregues materiales si uno de `mats` sirve y no subas distancias por fuera de `nivelGrafico.js`.
- **A los niños no se les puede hacer daño.** No salen donde hay carros o balas, y en el aeropuerto son intocables.
- **Textos del jugador** con `tr('…')` y su traducción en `ingles.js`. La ciudad y sus letreros quedan en español.
- **Código y comentarios en español**, en el estilo del archivo que tocas.
- **Archivos generados:** si el encabezado o el guion lo dice, cambia la fuente en `source/`. Las calles 72, 85, 92, 94, 100 y 116 salen de `source/ciclo/taller/` con `node source/ciclo/compilar.mjs`.
- **Todo dato, modelo, textura o sonido nuevo** necesita licencia compatible y su línea en `CREDITOS.md`.
- **No fusiones a `main`** ni publiques: eso lo hace quien mantiene el proyecto.

## Para revisar en el navegador

`?lugar=centro` abre en un sitio (claves en `dist/urbana.js`), `?idioma=en` cambia el idioma, `?pruebas=1` agrega herramientas en Pausa y las teclas I, L y T, y `?avioneta=1` empieza en la pista.
