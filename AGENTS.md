# Quick guide for agents

Bogotown is Bogotá in 3D in the browser: Three.js r178 and hand-written JavaScript, with no framework and no build step. `dist/` **is** the game's source code, not build output: edit it there. `source/` has the scripts that generate data and models, and the tests.

## Run and test

```bash
python3 -m http.server --directory dist 8000   # http://localhost:8000
npm ci                                         # once; use Node 24
node source/probar.mjs                         # only the tests that touch what you changed
node source/probar.mjs name                    # tests with that text in their name
node source/al_dia.mjs                         # after changing dist/: rebuilds derived data and cache stamps
node source/probar.mjs --final                 # once, before the pull request
node source/revisar_velocidad.mjs              # speed against origin/main: download, drawing, memory, stutter (5 min)
```

Every pull request that touches `dist/` also runs `revisar_velocidad.mjs` on GitHub. If something goes up on purpose, say why in the pull request.

Do not run `--todo` or loop over `prueba_*.mjs`: they repeat what did not change. `al_dia.mjs` writes the import map in `dist/index.html` and generates `dist/en.html`; do not edit those by hand.

## Every feature has a spec

Before building a feature, read [`specs/README.md`](specs/README.md): it has the index of specs and the steps.

- **New feature, or a change to how one works:** write its spec in `specs/` from `specs/_template.md` and add it to the index **before** writing code.
- **Existing feature:** read its spec first. If your change alters a decision, update the spec in the same pull request.
- **Bug fixes, speed improvements that look the same, and new buildings** do not need one.

## Coordinates

- Meters. The origin is Carrera 16 with Calle 93. **x** grows toward the mountains (east) and **z** toward the south. The grid follows the streets of Chicó: true north is about 27° to the left of −z.
- From latitude and longitude: `n=(lat-4.6771797)*110585`, `e=(lon+74.0526848)*110954`, `x=-.4579*n+.889*e`, `z=-.889*n-.4579*e`.
- The city loads in 256 m cells named `i_j`: `i=round(x/256)`, `j=round((z+115)/256)`.
- Heading `a`: 0 looks toward −z and grows clockwise.
- `altura(x,z)` in `relieve.js` returns the ground height. Internal heights start at 2,550 m above sea level.

## Where things are (in `dist/`)

| Topic | Files |
| --- | --- |
| Startup and main loop | `juego.js`; interface in `index.html`, `accion.css`, `atlas.css` |
| Block loading and levels of detail | `ciudad.js`, `planificador.js` (budget per frame), `prepararProgramas.js` |
| Data for each cell | `ciudad/`, `ciudad/norte/`, `ciudad/urbana/`: gzipped JSON, in decimeters |
| Custom buildings and places | one module per site (`salmona.js`, `campin.js`…), registered by cell in `sedes.js` |
| Buildings made one by one | `edificiosFoto.js` and `edificios/`; generated from `source/edificios_foto/` |
| Houses by neighborhood | `casas*.js` |
| Rendering, light and reflections | `render.js`, `film.js`, `reflejos.js`, `sombras.js`, `atmosfera.js`, `iluminacion.js` |
| How much is drawn and how far | `nivelGrafico.js`, all in one place |
| Potholes, garbage bags and small works | `calleViva.js`; its texture comes from `source/calle/lamina.py` |
| Ground, terrain and bridges | `relieve.js`, `suelos.js`, `calles.js`, `desniveles.js`, `viaductos.js` |
| Cars, traffic and collisions | `cars.js`, `autosReales.js`, `control.js`, `choques.js`, `movilidad.js`, `transito.js` |
| Pedestrians and characters | `vida.js`, `modelosPersonas.js`, `personajes.js`, `protagonista.js` |
| TransMilenio | files with `TM` in the name |
| El Dorado airport | `elDorado*.js` |
| Plane | `avioneta.js` |
| Missions, jobs, money and police | `misiones.js`, `trabajos.js`, `arsenal.js`, `economia.js`, `policia.js` |
| Map and destinations | `mapa.js`, `urbana.js`, `aparicion.js` |
| Multiplayer | `multijugador.js`, `figurasSala.js` (players without a full character) and `servidor/` |
| Languages | `idioma.js`, `ingles.js` |

## Add a building or a place

1. Create `dist/miLugar.js` with `export const sustituye=(id,celda)=>…`, which says which cadastre lots it replaces, and `export function* dibujar(b,t,n,d,altura,T,mats)`. `t.id` is the cell and `n` the level of detail: 2 up close, 1 at medium distance, 0 far away. Use `yield` between parts so the frame does not stall.
2. Register it in the `conjuntos` list in `sedes.js` with its cells.
3. Look at a similar module before you start. `salmona.js` is a good example.
4. Write `source/prueba_miLugar.mjs`: check that it draws at the three levels and does not go into the road.

## Rules

- **Performance first.** No long work in a single frame. Do not create objects in functions that run every frame, do not add materials if one in `mats` works, and do not raise distances outside `nivelGrafico.js`.
- **Children cannot be harmed.** They do not appear where there are cars or bullets, and in the airport nothing can touch them.
- **Player text** goes through `tr('…')`, with its translation in `ingles.js`. The city and its signs stay in Spanish.
- **Code and comments in Spanish**, in the style of the file you are editing.
- **Generated files:** if the header or the script says so, change the source in `source/`. Calles 72, 85, 92, 94, 100 and 116 come from `source/ciclo/taller/` with `node source/ciclo/compilar.mjs`.
- **Any new data, model, texture or sound** needs a compatible license and a line in `CREDITS.md`.
- **Do not merge to `main`.** Every merge is published to bogo.town within a minute or two, and only the maintainer does it. Cloudflare uploads `dist/` with `wrangler.jsonc`; it does not build or run the tests. Pull requests are not published.

## Checking things in the browser

`?lugar=centro` opens at a place (keys in `dist/urbana.js`), `?idioma=en` changes the language, `?pruebas=1` adds tools in the pause menu and the keys I, L and T, and `?avioneta=1` starts on the runway.
