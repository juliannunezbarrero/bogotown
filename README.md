# Bogotown

Bogotá in 3D, in your browser. Walk, drive, ride TransMilenio or fly over the city, alone or with friends.

**[Play at bogo.town](https://bogo.town)**

![Bogotown](dist/portada-og.jpg)

## What's inside

- The urban area of Bogotá, about 371 km², with terrain, streets, buildings and trees made from open data.
- Hundreds of places modeled on their own: from Parque de la 93 and the Séptima to Monserrate, El Campín, Universidad Nacional and the inside of El Dorado airport.
- Cars, motorcycles, bikes, TransMilenio buses and a small plane.
- Errands, taxi and delivery jobs, homes, clothes, and rooms to play with friends.
- Any time of day, from early morning to night.

The game is in English and Spanish. The city speaks Spanish, and so do the code and its comments.

## Controls

| Action | Key |
| --- | --- |
| Walk or drive | W A S D |
| Run | Shift |
| Jump or brake | Space |
| Talk, buy, get in or out | E |
| Map and travel | G |
| Work behind the wheel | K |
| Change camera | C |
| Pause and graphics | Esc |

On phones, the controls show up on the screen.

## Run it on your computer

There is nothing to build. The game is a set of static files in `dist/`:

```bash
git clone --depth 1 https://github.com/juliannunezbarrero/bogotown.git
cd bogotown
python3 -m http.server --directory dist 8000
```

Or with Docker:

```bash
docker compose up                                       # development on port 8000: reloads when you save
docker compose -f docker-compose.prod.yml up --build    # self-contained image on port 8080
docker compose -f docker-compose.cloudflare.yml up      # local rehearsal of bogo.town on port 8788; publishes nothing
```

Open http://localhost:8000 in a browser with WebGL 2. It runs better with a dedicated graphics card or a Mac with Apple Silicon.

## How it is organized

| Folder | What it has |
| --- | --- |
| `dist/` | The game: JavaScript modules, map, models and sounds. |
| `source/` | The scripts that build the map and the models, their source data, and the tests. |
| `servidor/` | Multiplayer rooms (Cloudflare Workers). |
| `servidor-datos/` | Usage and performance metrics (Cloudflare Workers). |

Rendering uses [Three.js](https://threejs.org). The rest is JavaScript with no framework. To find your way around the code, or to help your agent do it, start with [AGENTS.md](AGENTS.md).

## Contributing

Changes come in through pull requests. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

The code is [MIT](LICENSE). Map data, models and sounds made by others keep their own licenses, listed in [CREDITS.md](CREDITS.md).

Bogotown is an independent project. The brands and names you see in the city belong to their owners and do not imply any affiliation or sponsorship. If you own one and want it removed, open an issue.
