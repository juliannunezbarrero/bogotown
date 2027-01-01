# Encargo: distribución de una estación de la Línea 1 desde su ficha oficial (PDF)

Your prompt gives a station number N. The Empresa Metro de Bogotá published a 2-page sheet per station (downloaded from https://www.metrodebogota.gov.co/linea-1/estaciones):
- Page 1 image: /tmp/claude-1000/-home-felipe-Projects-bogotown/a6bee787-5735-4a18-9002-e8ef32dcfb43/scratchpad/pdfs/pN-1.png — location map: metro line, station, ACCESS BUILDINGS ("Edificios de acceso"), streets, TransMilenio, north arrow.
- Page 2 image: .../scratchpad/pdfs/pN-2.png — axonometric of each floor (PRIMER PISO acceso desde la calle, SEGUNDO PISO ingreso área paga, TERCER PISO plataforma, sometimes SÓTANO) with colored zones and black ARROWS marking public entrances. Legend: yellow = acceso sin pago, purple = circulación paga metro, red = paga TransMilenio, green = técnica, orange = comercial y servicios, blue = baños, pink = cicloparqueaderos.
- The PDF: .../scratchpad/pdfs/eN.pdf (`pdftotext -layout` gives street names and building labels such as "Edificio A / D").
Look at the PNGs with the Read tool; crop with python3 PIL into .../scratchpad/pdfs/tmpN/ if you need detail.

Orientation: Line 1 runs from Gibraltar (station 1, southwest) to Calle 72 (station 16, north, along Av. Caracas). The game models each access building as a rectangle aligned with the line, beside the viaduct ("lateral") or under it across the avenue ("mezzanine").

Write /home/felipe/Projects/bogotown/source/metro/accesos/estacionNN.json (NN two digits; this is the only file you may write outside tmpN):
{"estacion":N,"nombre":"…","direccion":"…","anden":"lateral|central",
 "edificios":[{"id":"A","ubicacion":"bajo el viaducto|costado <norte/sur/oriental/occidental> de <avenida>",
   "lado":"N|S|E|O|null" (compass side of the line where it stands; null for mezzanine),
   "tipo":"mezzanine|lateral","forma":"rectangular|L|trapecio|…","proporcion_largo_ancho":number,
   "extremo":"centro|hacia Gibraltar|hacia Calle 72",
   "pisos":[{"nivel":0|1|2|3,"nombre":"…",
      "zonas":[{"tipo":"acceso_sin_pago|paga_metro|paga_tm|tecnica|comercial|banos|cicloparqueadero","desde":0-1,"hasta":0-1,"franja":"todo|lado_via|lado_calle"}],
      "entradas":[{"cara":"calle|via|extremo_gibraltar|extremo_72|lado_N|lado_S|lado_E|lado_O","pos":0-1}],
      "escaleras":[0-1],"ascensores":[0-1]}],
   "pasarela_a_anden":true|false}],
 "notas":"…"}
Fractions run along the building's long axis, 0 at the end toward Gibraltar, 1 at the end toward Calle 72. "calle" = long face away from the viaduct, "via" = long face toward it. For a mezzanine use lado_X for the long face on compass side X. Nivel 0 = basement. Count every black street-entrance arrow on floor 1 (arrows on floor 2 toward pasarelas are not street entrances). Say in "notas" what was unclear. Report in Spanish, concisely: buildings, entrances per building, floors, and the output path.
