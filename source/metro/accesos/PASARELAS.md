# Encargo: pasarelas intermedias del segundo piso

Your prompt gives a station number N. In many stations the access buildings on the two sides of the avenue are joined at the SECOND FLOOR (nivel 2, "Ingreso área paga") by a bridge that crosses under the platforms/viaduct, so people change side without leaving the station. Some are paid metro area (purple), some paid TransMilenio (red, sometimes with a stair down to a TM station in the median), some unpaid (yellow).

Evidence: /tmp/claude-1000/-home-felipe-Projects-bogotown/a6bee787-5735-4a18-9002-e8ef32dcfb43/scratchpad/pdfs/pN-2.png (floors; the bridges appear on the SEGUNDO PISO drawing), pN-1.png (map with north), eN.pdf (`pdftotext -layout`). Crop/zoom with python3 PIL into .../scratchpad/pdfs/pasN/ (the only other place you may write).
Already verified: /home/felipe/Projects/bogotown/source/metro/accesos/estacionNN.json — building ids, sides and orientation ("orientacion_evidencia" tells which end of the drawing is Gibraltar / Calle 72). Use that orientation.

Add to estacionNN.json a top-level field (keep everything else as is, JSON valid):
"pasarelas":[{"une":["A","D"],"nivel":2,"pos":0-1,"tipo":"paga_metro|paga_tm|sin_pago","ancho_m":number,"baja_a_tm":true|false,"nota":"…"}]
- "une": the two building ids it connects (as in edificios[].id).
- "pos": where the bridge crosses, as a fraction of the STATION length in the drawing (the platform), 0 at the Gibraltar end and 1 at the Calle 72 end. Measure it carefully on the second-floor drawing.
- "ancho_m": estimated width (typically 3–6 m).
- Bridges at the platform level (third floor) from a building to its own platform are NOT intermediate bridges: do not list them. If the station has no second-floor bridge, write "pasarelas":[].
Report in Spanish in 2-4 lines: how many bridges, between which buildings, pos, tipo, confidence.
