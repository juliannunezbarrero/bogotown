export const medidas = { ancho: 26.1, fondo: 21.4, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xf0f0ec, B2 = 0xdfe0dc, LAD = 0x8a5a45, TEJA = 0xa5553a, PIE = 0xc99f70;
  const VID = 0x75838b, OSC = 0x2e3338, GRIS = 0x9b9a95;
  const W = 23.2, Z = 1.0, ZB = 18;

  // ---- Main brick core (entrance recess left open) ----
  caja(0, 8.2, 0, 5.5, Z, ZB, 'ladrillo', LAD);
  caja(11.4, W, 0, 5.5, Z, ZB, 'ladrillo', LAD);
  caja(8.2, 11.4, 0, 5.5, 2.4, ZB, 'ladrillo', LAD);
  caja(0, W, 5.5, 18.3, Z, ZB, 'ladrillo', LAD);
  // rear wing
  caja(2.5, 20, 0, 15.7, ZB, 21.3, 'ladrillo', LAD);
  techo(2.5, 20, ZB, 21.3, 15.72, 'concreto', GRIS);

  // white wall behind the balconies
  pano('frente', 0, 8.2, 2.7, 5.5, Z - 0.02, 'liso', B2);
  pano('frente', 11.4, W, 2.7, 5.5, Z - 0.02, 'liso', B2);
  pano('frente', 0, W, 6.6, 18.3, Z - 0.02, 'liso', B2);

  // ---- White base ----
  caja(0, 8.2, 0, 2.7, 0, Z, 'liso', B);
  caja(11.4, W, 0, 2.7, 0, Z, 'liso', B);
  pano('frente', 0, 8.2, 2.5, 2.56, -0.02, 'liso', OSC);
  pano('frente', 11.4, W, 2.5, 2.56, -0.02, 'liso', OSC);

  // semi-basement openings with white bars
  for (const [a, b] of [[0.6, 4.8], [13.6, 17.4], [19.2, 22.6]]) {
    pano('frente', a, b, 1.15, 1.85, -0.02, 'liso', OSC);
    baranda('frente', a, b, 1.15, -0.06, { alto: 0.7, color: B, cada: 0.2 });
  }

  // ---- Continuous white bands ----
  for (const [y0, y1] of [[5.5, 6.6], [8.6, 9.7], [11.7, 12.8], [14.7, 15.9], [17.9, 18.3]])
    caja(0, W, y0, y1, 0, Z, 'liso', B);

  // ---- Upper floors: piers, windows, railings ----
  const bays = [[0.3, 4.2, 4], [5.0, 9.5, 4], [10.2, 13.0, 3], [13.7, 18.2, 4], [19.0, 22.9, 4]];
  const piers = [[0, 0.3], [4.2, 5.0], [9.5, 10.2], [13.0, 13.7], [18.2, 19.0], [22.9, W]];
  const pisos = [[6.6, 8.6], [9.7, 11.7], [12.8, 14.7], [15.9, 17.9]];
  pisos.forEach(([y0, y1], k) => {
    for (const [a, b] of piers) caja(a, b, y0, y1, 0, Z, 'liso', B);
    for (const [a, b, n] of bays) {
      ventana('frente', a + 0.15, b - 0.15, y0 + 0.05, y1 - 0.08, Z - 0.03,
        { vidrio: VID, marco: 0xf4f4f2, nx: n, ny: 1 });
      if (k < 3) baranda('frente', a, b, y0, 0.12, { alto: 0.8, color: B, cada: 0.2 });
      else baranda('frente', a, b, y0, 0.12, { alto: 0.35, color: B, cada: 0.4 });
    }
  });

  // ---- First floor ----
  for (const [a, b] of [[0, 0.3], [4.2, 4.9], [7.8, 8.2], [11.4, 11.8], [13.0, 13.7], [18.2, 19.0], [22.9, W]])
    caja(a, b, 2.7, 5.5, 0, Z, 'liso', B);
  for (const [a, b, n] of [[0.3, 4.2, 4], [4.9, 7.8, 3], [11.8, 13.0, 1], [13.7, 18.2, 4], [19.0, 22.9, 4]]) {
    ventana('frente', a + 0.12, b - 0.12, 2.8, 5.2, Z - 0.03, { vidrio: VID, marco: 0xf4f4f2, nx: n, ny: 1 });
    baranda('frente', a, b, 2.7, 0.12, { alto: 0.9, color: B, cada: 0.2 });
  }

  // ---- Recessed entrance and stone stairs ----
  caja(8.2, 11.4, 0, 2.7, 1.2, 2.4, 'concreto', PIE);
  for (let i = 0; i < 9; i++)
    caja(8.2, 11.4, 0, 0.3 * (i + 1), -1.5 + 0.3 * i, 1.2, 'concreto', i % 2 ? PIE : 0xd6b284);
  pano('frente', 8.2, 11.4, 2.7, 5.5, 2.38, 'liso', B2);
  pano('der', 1.0, 2.4, 2.7, 5.5, 8.22, 'liso', B);
  pano('izq', 1.0, 2.4, 2.7, 5.5, 11.38, 'liso', B);
  ventana('frente', 8.5, 9.2, 2.72, 5.1, 2.36, { vidrio: VID, marco: 0x6b4a33 });
  caja(9.3, 10.6, 2.7, 5.0, 2.28, 2.4, 'liso', 0x5d3f2c);
  pano('frente', 9.93, 9.97, 2.75, 4.95, 2.27, 'metal', 0xc0b8a8);
  ventana('frente', 10.7, 11.2, 2.72, 5.1, 2.36, { vidrio: VID, marco: 0x6b4a33 });
  // stair handrails
  for (const x of [8.28, 11.32]) {
    for (const i of [0, 3, 6, 8]) {
      const z = -1.4 + 0.3 * i, y = 0.3 * (i + 1);
      caja(x - 0.025, x + 0.025, y, y + 0.9, z, z + 0.05, 'metal', 0xd8d8d4);
    }
    for (const h of [0.45, 0.85])
      cuad([x, 0.3 + h, -1.4], [x, 2.7 + h, 1.0], [x, 2.76 + h, 1.0], [x, 0.36 + h, -1.4], 'metal', 0xd8d8d4);
  }

  // ---- Low annex on the right: garage and terrace room ----
  const X = 26.1;
  caja(W, X, 0, 6.8, Z, 16.5, 'liso', B);
  caja(W, W + 0.4, 0, 6.8, 0, Z, 'liso', B);
  caja(X - 0.35, X, 0, 6.8, 0, Z, 'liso', B);
  caja(W + 0.4, X - 0.35, 2.4, 3.1, 0, Z, 'liso', B);
  caja(W + 0.4, X - 0.35, 5.5, 6.8, 0, Z, 'liso', B);
  pano('frente', W + 0.4, X - 0.35, 0, 2.4, Z - 0.02, 'liso', OSC);
  baranda('frente', W + 0.4, X - 0.35, 0, 0.2, { alto: 2.35, color: B, cada: 0.17 });
  ventana('frente', W + 0.5, X - 0.45, 3.15, 5.4, Z - 0.03, { vidrio: VID, marco: 0xf4f4f2, nx: 3 });
  baranda('frente', W + 0.4, X - 0.35, 3.1, 0.12, { alto: 0.9, color: B, cada: 0.2 });
  techo(W, X, 0, 16.5, 6.82, 'concreto', GRIS);

  // ---- Tiled roof ----
  const YE = 18.3, YR = 20.0;
  caja(0, W, YE, YE + 0.1, 0, 0.12, 'liso', B);
  caja(0, W, YE, YR, 5, 14, 'ladrillo', LAD);
  inclinado(0, W, YE + 0.02, 0, YR + 0.02, 5, 'ladrillo', TEJA);
  inclinado(0, W, YR + 0.02, 14, YE + 0.02, ZB, 'ladrillo', TEJA);
  techo(0, W, 5, 14, YR + 0.02, 'concreto', 0xa08a7c);
  caja(0, W, YR, YR + 0.12, 4.95, 5.15, 'ladrillo', TEJA);
  for (const x of [0.02, W - 0.02]) {
    cuad([x, YE, 0], [x, YE, 5], [x, YR, 5], [x, YE + 0.85, 2.5], 'ladrillo', LAD);
    cuad([x, YE, ZB], [x, YE, 14], [x, YR, 14], [x, YE + 0.85, 16], 'ladrillo', LAD);
  }
  // thin tile courses
  for (let i = 1; i < 8; i++) {
    const z = i * 0.6, y = YE + 0.34 * z;
    caja(0, W, y - 0.05, y + 0.05, z, z + 0.08, 'ladrillo', 0x8d4630);
  }

  // triangular dormers
  for (const c of [4.1, 8.6, 13.7, 18.0]) {
    const zf = 0.45, yb = 18.45, ya = 19.6, zb = 3.8;
    cuad([c - 1, yb, zf], [c, yb, zf], [c + 1, yb, zf], [c, ya, zf], 'liso', B);
    cuad([c - 0.6, yb + 0.13, zf - 0.03], [c, yb + 0.13, zf - 0.03], [c + 0.6, yb + 0.13, zf - 0.03],
      [c, ya - 0.3, zf - 0.03], 'vidrio', VID);
    for (const s of [-1, 1])
      cuad([c + s, yb, zf - 0.08], [c, ya + 0.03, zf - 0.08], [c, ya + 0.03, zb],
        [c + s * 0.5, (yb + ya) / 2, (zf + zb) / 2], 'ladrillo', TEJA);
  }

  // white slanted chimneys
  for (const c of [1.8, 11.0, 20.4]) {
    caja(c - 0.35, c + 0.35, YE, 20.65, 1.5, 2.5, 'liso', B);
    cuad([c - 0.35, YE, 0.3], [c + 0.35, YE, 0.3], [c + 0.35, 20.65, 1.5], [c - 0.35, 20.65, 1.5], 'liso', B);
    for (const x of [c - 0.35, c + 0.35])
      cuad([x, YE, 0.3], [x, YE, 1.5], [x, 20.65, 1.5], [x, 19.475, 0.9], 'liso', B2);
    caja(c - 0.4, c + 0.4, 20.65, 20.8, 1.4, 2.6, 'liso', B2);
  }

  // ---- Side facades: brick with sparse windows ----
  for (const [y0] of pisos) {
    for (const [a, b] of [[4.5, 5.7], [9, 10.8], [14, 15.2]])
      ventana('der', a, b, y0 + 0.75, y0 + 1.9, W, { vidrio: VID, marco: 0xf4f4f2, nx: 2 });
  }

  // ---- Back facade ----
  for (const y0 of [2.7, 6.6, 9.7, 12.8]) {
    rejilla(2.9, 19.6, y0 + 0.6, y0 + 2.1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 21.3, { vidrio: VID, marco: 0xf4f4f2, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }
  rejilla(0.4, 22.8, 16.4, 17.8, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VID, marco: 0xf4f4f2, nx: 3 });
  }, { margenX: 0.6, margenY: 0 });
  ventana('fondo', 23.8, 25.5, 3.6, 5.2, 16.5, { vidrio: VID, marco: 0xf4f4f2, nx: 2 });
}
