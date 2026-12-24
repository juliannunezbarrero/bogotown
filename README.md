# Bogotown

Bogotá en 3D, desde el navegador. Camina, maneja, sube a TransMilenio o vuela sobre la ciudad, solo o con amigos.

**[Jugar en bogo.town](https://bogo.town)**

![Bogotown](dist/portada-og.jpg)

*Bogotown is an open source 3D Bogotá that runs in the browser. The game is available in English; the code and docs are in Spanish.*

## Qué hay

- El área urbana de Bogotá, unos 371 km², con relieve, vías, predios y árboles hechos a partir de datos abiertos.
- Cientos de lugares modelados aparte: del Parque de la 93 y la Séptima a Monserrate, El Campín, la Universidad Nacional y El Dorado por dentro.
- Carros, motos, bicicletas, TransMilenio y una avioneta.
- Encargos, trabajos de taxi y domicilios, casas, ropa y salas para jugar con amigos.
- La hora que quieras, de la madrugada a la noche.

## Controles

| Acción | Tecla |
| --- | --- |
| Caminar o conducir | W A S D |
| Trotar | Mayús |
| Saltar o frenar | Espacio |
| Hablar, comprar, subir o bajar | E |
| Mapa para viajar | G |
| Trabajar al volante | K |
| Cambiar cámara | C |
| Pausa y gráficos | Esc |

En el celular salen los controles en pantalla.

## Correrlo en tu computador

No hay que compilar nada. El juego son archivos estáticos en `dist/`:

```bash
git clone --depth 1 https://github.com/juliannunezbarrero/bogotown.git
cd bogotown
python3 -m http.server --directory dist 8000
```

Abre http://localhost:8000 en un navegador con WebGL 2. Va mejor con tarjeta gráfica dedicada o un Mac con Apple Silicon.

## Cómo está organizado

| Carpeta | Qué hay |
| --- | --- |
| `dist/` | El juego: módulos de JavaScript, mapa, modelos y sonidos. |
| `source/` | Los guiones que construyen el mapa y los modelos, sus datos de partida y las pruebas. |
| `servidor/` | Salas del multijugador (Cloudflare Workers). |
| `servidor-datos/` | Medición anónima de rendimiento (Cloudflare Workers). |

El dibujo usa [Three.js](https://threejs.org). Lo demás es JavaScript sin framework. Para ubicarte en el código, o para que se ubique tu agente, empieza por [AGENTS.md](AGENTS.md).

## Contribuir

Los cambios entran por pull request. Lee [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia

El código es [MIT](LICENSE). Los datos del mapa, los modelos y los sonidos de terceros conservan su propia licencia: están en [CREDITOS.md](CREDITOS.md).

Bogotown es un proyecto independiente. Las marcas y los nombres que aparecen en la ciudad son de sus dueños y no implican afiliación ni patrocinio. Si eres titular de uno y quieres que salga, abre un issue.
