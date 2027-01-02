# Encargo: verificar la orientación de la ficha de una estación

Your prompt gives a station number N. A first pass wrote /home/felipe/Projects/bogotown/source/metro/accesos/estacionNN.json from the official sheet, but it GUESSED orientation (which end of the floor axonometric faces Gibraltar vs Calle 72, and which side is N/S/E/O), because page 2 has no north arrow. Your job: establish orientation from evidence and fix the JSON.

Evidence:
- /tmp/claude-1000/-home-felipe-Projects-bogotown/a6bee787-5735-4a18-9002-e8ef32dcfb43/scratchpad/pdfs/pN-1.png — location map WITH a north arrow (find it; it may not point straight up), street names, the metro line, the station and the access buildings.
- .../scratchpad/pdfs/pN-2.png — axonometric floors (no north). Crop/zoom with python3 PIL into .../scratchpad/pdfs/oriN/ if needed (the only other place you may write).
- `pdftotext -layout .../scratchpad/pdfs/eN.pdf -` for labels.
- /home/felipe/Projects/bogotown/source/metro/accesos/orientacion.json (entry N): GROUND TRUTH from the game's real geometry: the compass direction of the line toward Calle 72 at this station, and the game's access buildings with their compass side and their extent along the line (meters from platform center, negative = toward Gibraltar).

Method: match distinctive shapes between the page-1 map and the page-2 floors (building outlines, L/trapezoid shapes, which building is longer, where pasarelas attach, the offset of each building along the line, street-side features). Decide for the axonometric: which end faces Calle 72, and which long side is which compass side. Cross-check with orientacion.json (e.g. if the game has a building on the NE side near the Gibraltar end, the sheet should too).

Then fix estacionNN.json in place:
- If the Gibraltar/Calle 72 ends were swapped: replace every fraction x by 1-x (zones desde/hasta swapped accordingly, entradas pos, escaleras, ascensores), swap extremo_gibraltar <-> extremo_72 in entradas, and swap "hacia Gibraltar" <-> "hacia Calle 72" in extremo.
- Set each building's "lado" to its true compass side using the 4 letters N/S/E/O (pick the closest of the four to the side given in orientacion.json's frame, e.g. NE side → whichever of N or E the sheet's building actually faces; prefer matching the letter the game side rounds to: for sides listed as NE/NO/SE/SO use the letter that the game building's side shares, consistent across buildings on opposite sides: opposite sides must get opposite letters).
- Mezzanine entradas lado_X must use the same letters.
- Add "orientacion_verificada": true and a short "orientacion_evidencia" string.
Keep the JSON valid and the schema otherwise unchanged. Report in Spanish in 3-5 lines: what the evidence showed, whether you flipped ends, the lados you set, and confidence (alta/media/baja).
