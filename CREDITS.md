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
| TransMilenio S.A. | Station plans and GTFS | Open data |
| IDU, DADEP and Secretaría Distrital de Movilidad | Pedestrian bridges, street furniture and traffic lights | Bogotá open data |
| Aeronáutica Civil | Runway measurements at Guaymaral (AIP, AD 2 SKGY) | |
| [Terrain Tiles by Mapzen](https://registry.opendata.aws/terrain-tiles/) (SRTM, NASA and USGS) | Terrain outside the city | [Attributions](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) |

The data was reprojected, cropped and simplified. Data derived from OpenStreetMap, in `dist/` and in `source/`, is shared under ODbL 1.0.

The terrain of Soacha is an adaptation of the IGAC cartography (triangulated, smoothed and blended with the terrain around it) and is shared under CC BY-SA 4.0: `source/soacha/datos/cotas.json.gz` and, in `dist/ciudad/urbana/mdt/`, the pages from -15 to -12 by 20 to 22, `-16_20`, `-11_19`, `-11_20` and `-12_19`, and the part of `dist/ciudad/urbana/horizonte.bin` over Soacha.

## Models, textures and sound

- **Vehicles, weapons and other models:** the full list, with the author, license and source of each one, is in [dist/autos/creditos.html](https://bogo.town/autos/creditos). They are CC BY 4.0.
- **Ambulance:** made in code for this project (`source/autos/ambulancia.py`), MIT.
- **Potholes, garbage bags and construction mesh:** made in code for this project (`source/calle/lamina.py`), MIT.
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
- **HLS playback:** [hls.js](https://github.com/video-dev/hls.js) 1.7.5 (light build, unmodified, from npm), [Apache 2.0](dist/hls.txt).
- **Radio stations:** the in-car radio links to each station's own live stream and plays it from their servers; nothing is recorded or redistributed. Names and trademarks belong to their owners. No permission has been requested. The Colombia Estéreo stream (`radiolatina.info`) is the one used by the player on the Colombian Army's own site, `ejercito.mil.co`.
- **Now playing:** while a station plays, the song title and artist are queried live from Triton Digital (`np.tritondigital.com`) and Radio.co (`public.radio.co`). They are not stored.

Third party models were reduced, split into parts and recolored for the game.

## Radio station logos

The logos in `dist/emisoras/` are trademarks of their owners and are **not** covered by the MIT license. They are used only to identify each station in a prototype. No permission has been requested.

All were cropped, scaled and placed on the same dark round background, keeping their proportions and shapes. Some had a flat background removed or some colors changed, as listed below.

| Station | File | Source | Color changes |
| --- | --- | --- | --- |
| Radioacktiva | `radioacktiva.webp` | <https://www.radioacktiva.com/wp-content/uploads/2026/10/200_200_radioacktiva_favicon.png> | Grey square background removed. |
| La X | `lax.webp` | <https://www.laxmasmusica.com/static/images/img-logo-la-x.07aaa82a2b0a.svg> | Black changed to the common dark background color. |
| La Mega | `lamega.webp` | <https://loyalty-imagenes.canalrcn.com/loyalty/images/strapi/la_mega_1_30feef1266.png> | Purple lightened by 7% to reach 3:1 contrast. |
| LOS40 | `los40.webp` | <https://los40.com/resizer/v2/GK2KKIIM7NEUTNLLOGO633NBGA.PNG?auth=8ab964727c5d6da835fad72c3b880c3aed4e7adc663c5a914a7eb390520506d3&width=1200&quality=100> | Light background removed; blue lightened by 22%. |
| Olímpica | `olimpica.webp` | <https://strapi-aws-s3-images-olimpica-stereo-bucket.s3.us-east-1.amazonaws.com/logo_olimpica_stereo_179b80381a.webp> | None. |
| Tropicana | `tropicana.webp` | <https://www.tropicanafm.com/wp-content/uploads/2026/02/cropped-favicon-tropicana-270x270.png> | Red square background removed (the red is now the ring). |
| Candela | `candela.webp` | <https://uploads.candelaestereo.com/1/2019/02/logo-candela-512.png> | Blue background removed; white unified to pure white. |
| Vibra | `vibra.webp` | <https://uploads.vibra.co/1/2023/11/logo-vibra-header.png> | White unified to pure white. |
| Radio UNAL | `unal.webp` | <http://radio.unal.edu.co/fileadmin/_processed_/0/3/csm_2021.06.03_RADIO_UNAL_Identificador_Amarillo_f582116fe7.png> | None. |
| Radiónica | `radionica.webp` | <https://www.radionica.rocks/themes/custom/radionica_barrio/logo.svg> | None. |
| Radio Nacional | `nacional.webp` | <https://radionacional-v3.s3.amazonaws.com/s3fs-public/Favicon-Radio-Nacional.svg> | None. |
| Caracol Estéreo | `caracolestereo.webp` | Not an official logo: no current one was found, so this is our own composition. "CARACOL" and its waves come from the Caracol Radio logo below; "ESTÉREO" is set in [Jost](https://github.com/indestructible-type/Jost) (SIL OFL 1.1). | Black changed to white; waves changed to orange. |
| La FM | `lafm.webp` | <https://files.lafm.com.co/media/logos/2025/10/23/210528/logo-fm-white.svg> | None. |
| Caracol Radio | `caracolradio.webp` | <https://caracol.com.co/pf/resources/dist/caracol-colombia/img/ser-cl1.svg> | Black changed to white; red lightened. |
| Blu Radio | `bluradio.webp` | <https://caracol-brightspot.s3.us-west-2.amazonaws.com/b9/a4/71d37f034c09a3ac4f2ddbf830c4/logo-bluradio-dk-blanco-38.png> | None (white; enlarged from 76 px). |
| Radio Uno | `radiouno.webp` | <https://loyalty-imagenes.canalrcn.com/loyalty/images/strapi/Radio_Uno_Logo_ae6c01544d.png> | The slogan below the logo removed. |
| La Kalle | `lakalle.webp` | <https://lakalle.bluradio.com/apple-touch-icon.png> | None (the station's icon, without its full name). |
| El Sol | `elsol.webp` | <https://loyalty-imagenes.canalrcn.com/loyalty/images/strapi/elsol_Logoradio_f3b717a4bf.png> | None. |
| Colombia Estéreo | `colombiaestereo.webp` | Coat of arms of the Colombian National Army, the profile picture of the station's Instagram, [@emisoraejercito](https://www.instagram.com/emisoraejercito/). [Escudo Ejercito Nacional de Colombia.svg](https://commons.wikimedia.org/wiki/File:Escudo_Ejercito_Nacional_de_Colombia.svg) by SajoR, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/); this modified version is under the same license. It is a military insignia, and its use may be restricted apart from copyright. | Motto ribbon removed; rasterized on the dark background. |
| LAUD | `laud.webp` | <https://laud.udistrital.edu.co/sites/default/files/LOGO%20BLANCO%20%281%29.png> | The frequency and the university name removed. |
