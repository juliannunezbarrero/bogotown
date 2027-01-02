# Credits and licenses

The [MIT](LICENSE) license covers our own code. Everything on this page keeps the license chosen by its authors.

## Map and data

| Source | What we use | License |
| --- | --- | --- |
| © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), partly through Geofabrik and BBBike extracts | Streets, names, parks, shops, boundaries, TransMilenio, El Dorado, Guaymaral, gated blocks, business names and trades across the city | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| Unidad Administrativa Especial de Catastro Distrital (UAECD) | Buildings, lots, blocks and address plates in Bogotá | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Instituto Distrital de Recreación y Deporte (IDRD) | Ciclovía: routes, stretches and opening hours. Adapted to the streets of the game | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| IDECA and UAECD | Digital terrain model of Bogotá 2025 | CC BY 4.0 |
| Gobernación de Cundinamarca and Instituto Geográfico Agustín Codazzi (IGAC), [basic cartography of Soacha at 1:2,000](https://www.arcgis.com/home/item.html?id=8f775f58ed6c476ca8d5a19ba367f290), 2018 | Contour lines and spot heights in Soacha | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Secretaría Distrital de Planeación. Made by SIGLA S.A.S. (Contract 1047 of 2024), published by IDECA | Urban orthoimage of Bogotá 2025 and urban perimeter | CC BY 4.0 |
| Jardín Botánico de Bogotá José Celestino Mutis, SIGAU | Urban trees | Bogotá open data |
| TransMilenio S.A. | Station plans and GTFS, including the SITP routes shown on the buses | Open data |
| IDU, DADEP and Secretaría Distrital de Movilidad | Pedestrian bridges, street furniture and traffic lights | Bogotá open data |
| Aeronáutica Civil | Runway measurements at Guaymaral (AIP, AD 2 SKGY) | |
| [Terrain Tiles by Mapzen](https://registry.opendata.aws/terrain-tiles/) (SRTM, NASA and USGS) | Terrain outside the city | [Attributions](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) |

The data was reprojected, cropped and simplified. Data derived from OpenStreetMap, in `dist/` and in `source/`, is shared under ODbL 1.0.

The terrain of Soacha is an adaptation of the IGAC cartography (triangulated, smoothed and blended with the terrain around it) and is shared under CC BY-SA 4.0: `source/soacha/datos/cotas.json.gz` and, in `dist/ciudad/urbana/mdt/`, the pages from -15 to -12 by 20 to 22, `-16_20`, `-11_19`, `-11_20` and `-12_19`, and the part of `dist/ciudad/urbana/horizonte.bin` over Soacha.

## Models, textures and sound

- **Vehicles, weapons and other models:** the full list, with the author, license and source of each one, is in [dist/autos/creditos.html](https://bogo.town/autos/creditos). They are CC BY 4.0.
- **Ambulance:** made in code for this project (`source/autos/ambulancia.py`), MIT.
- **Potholes, garbage bags and construction mesh:** made in code for this project (`source/calle/lamina.py`), MIT.
- **Socoda Santa Helenita building:** original code model (`dist/socoda72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0.
- **Claudia Altos Estilos building:** original code model (`dist/claudia72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0.
- **Santa Cecilia building:** original code model (`dist/santaCecilia72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0.
- **Building next to Santa Cecilia:** original code model (`dist/vecinoSantaCecilia72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0.
- **Ferrari 458 Italia:** [vicent091036](https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6), CC BY 4.0.
- **Pedestrians:** Business Man, Business Woman, Casual Man and Casual Woman by [vinish.dev](https://vinish.dev/free-3d-models/people), CC BY 4.0.
- **People:** [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox), [MIT](dist/rocketbox.txt).
- **Llama in Plaza de Bolívar:** [llama_lowpoly](https://sketchfab.com/3d-models/llama-lowpoly-18260e48162e460b8b1afad157f19366) by enteraya, CC BY 4.0.
- **Tree leaves:** [EZ Tree](https://github.com/dgreenheck/ez-tree) by Daniel Greenheck, [MIT](dist/greenheck.txt).
- **Textures and skies:** [Poly Haven](https://polyhaven.com/license) and [ambientCG](https://ambientcg.com), CC0.
- **Sports car engine:** [Generic V8 Engine Sound](https://opengameart.org/content/generic-v8-engine-sound) by DerMeehdrescher / Meehdrescher Studios. Our adaptation, `dist/calle/v8.bin`, is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- **Monumento al Silencio (*16 Torres*, Eduardo Ramírez Villamizar, 1973):** our own model of the public sculpture, made in code from measurements over the Catastro orthoimages (UAECD).
- **Announcements and crowd murmur:** synthetic voices by ElevenLabs. The announcements are fictional.
- **Rendering engine:** [Three.js](https://threejs.org), [MIT](dist/three.txt).

Third party models were reduced, split into parts and recolored for the game.

- **Serviteca and neighboring Calle 72 façades:** original code model (`dist/serviteca72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0; visual reference supplied by the user.

- **Travesuras Kids kindergarten façade:** original code model (`dist/travesuras72.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0; visual reference supplied by the user.

- **Notaría 67 façade:** original code model (`dist/notaria67.js`), MIT; footprint from UAECD cadastral data, CC BY 4.0; visual reference supplied by the user.
