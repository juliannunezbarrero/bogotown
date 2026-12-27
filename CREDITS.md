# Credits and licenses

The [MIT](LICENSE) license covers our own code. Everything on this page keeps the license chosen by its authors.

## Map and data

| Source | What we use | License |
| --- | --- | --- |
| © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), partly through Geofabrik and BBBike extracts | Streets, names, parks, shops, boundaries, TransMilenio, El Dorado and Guaymaral | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| Unidad Administrativa Especial de Catastro Distrital (UAECD) | Buildings, lots, blocks and address plates | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Instituto Distrital de Recreación y Deporte (IDRD) | Ciclovía: routes, stretches and opening hours. Adapted to the streets of the game | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| IDECA and UAECD | Digital terrain model of Bogotá 2025 | CC BY 4.0 |
| Secretaría Distrital de Planeación. Made by SIGLA S.A.S. (Contract 1047 of 2024), published by IDECA | Urban orthoimage of Bogotá 2025 and urban perimeter | CC BY 4.0 |
| Jardín Botánico de Bogotá José Celestino Mutis, SIGAU | Urban trees | Bogotá open data |
| TransMilenio S.A. | Station plans and GTFS | Open data |
| IDU, DADEP and Secretaría Distrital de Movilidad | Pedestrian bridges, street furniture and traffic lights | Bogotá open data |
| Aeronáutica Civil | Runway measurements at Guaymaral (AIP, AD 2 SKGY) | |
| [Terrain Tiles by Mapzen](https://registry.opendata.aws/terrain-tiles/) (SRTM, NASA and USGS) | Terrain outside the city | [Attributions](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) |

The points of interest in `dist/ciudad/sitios.bin` are derived from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via the Overpass API (2026-12-27). The additional road segments come from the existing city cells. Rebuild with `python source/consultar_sitios.py DIRECTORY` and `node source/sitios.mjs DIRECTORY` using an existing working directory for the three extracts.

The driving network in `dist/ciudad/rutasGPS.bin` is derived from the same OpenStreetMap street data by `source/redGps.mjs`.

The data was reprojected, cropped and simplified. Data derived from OpenStreetMap, in `dist/` and in `source/`, is shared under ODbL 1.0.

## Models, textures and sound

- **Vehicles, weapons and other models:** the full list, with the author, license and source of each one, is in [dist/autos/creditos.html](https://bogo.town/autos/creditos). They are CC BY 4.0.
- **Ambulance:** made in code for this project (`source/autos/ambulancia.py`), MIT.
- **Ferrari 458 Italia:** [vicent091036](https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6), CC BY 4.0.
- **Pedestrians:** Business Man, Business Woman, Casual Man and Casual Woman by [vinish.dev](https://vinish.dev/free-3d-models/people), CC BY 4.0.
- **People:** [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox), [MIT](dist/rocketbox.txt).
- **Llama in Plaza de Bolívar:** [llama_lowpoly](https://sketchfab.com/3d-models/llama-lowpoly-18260e48162e460b8b1afad157f19366) by enteraya, CC BY 4.0.
- **Tree leaves:** [EZ Tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, [MIT](dist/greenheck.txt).
- **Surface detail:** CC0 normal and ambient occlusion/roughness maps from Poly Haven for [concrete walls](https://polyhaven.com/a/concrete_wall_004), [red brick](https://polyhaven.com/a/red_brick), [brick pavers](https://polyhaven.com/a/red_brick_pavers), [concrete pavement](https://polyhaven.com/a/concrete_pavement_02) and [brick walls](https://polyhaven.com/a/red_bricks_04).
- **Textures and skies:** [Poly Haven](https://polyhaven.com/license) and [ambientCG](https://ambientcg.com), CC0.
- **Sports car engine:** [Generic V8 Engine Sound](https://opengameart.org/content/generic-v8-engine-sound) by DerMeehdrescher / Meehdrescher Studios. Our adaptation, `dist/calle/v8.bin`, is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Announcements and crowd murmur:** synthetic voices by ElevenLabs. The announcements are fictional.
- **Rendering engine:** [Three.js](https://threejs.org), [MIT](dist/three.txt).

Third party models were reduced, split into parts and recolored for the game.

### Mobiliario de La Marlene

Modelos de Poly Haven (CC0) adaptados a la escena de Bosa.
[Concrete Road Barrier](https://polyhaven.com/a/concrete_road_barrier),
[Planter Box 01](https://polyhaven.com/a/planter_box_01) y
[Street Lamp 01](https://polyhaven.com/a/street_lamp_01).
