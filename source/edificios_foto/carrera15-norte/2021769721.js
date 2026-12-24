export const medidas = { ancho: 23.5, fondo: 22.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xecd9a6, OCRE = 0xdfb878, MARRON = 0xb08064, REMATE = 0x85543f;
  const BLANCO = 0xeceae4, CLARO = 0xb4c4cb, MEDIO = 0x82929b, OSCURO = 0x4c5557, GRIS = 0x9b9d98;
  const PASO = 2.95, SIL = 4.65, DIN = 6.15, AZOTEA = 12.6, PRETIL = 13.6;
  const marco = { marco: BLANCO, grosor: 0.06, saliente: 0.05 };
  const V = (cara, a0, a1, y0, y1, p, vidrio, extra) =>
    ventana(cara, a0, a1, y0, y1, p, Object.assign({}, marco, { vidrio: vidrio }, extra || {}));
  const sofito = (x0, x1, z0, z1, y, color) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  caja(2.0, 23.2, 0, 3.0, 1.0, 4.0, 'liso', OCRE);
  caja(1.7, 12.1, 0, 3.0, 3.6, 18.0, 'liso', OCRE);
  caja(12.1, 23.2, 0, 3.0, 4.0, 22.5, 'liso', CREMA);
  caja(1.96, 23.22, 0, 0.16, 0.95, 1.1, 'liso', 0xa8694a);
  sofito(1.5, 20.6, 0, 3.6, 2.99, CREMA);
  sofito(20.6, 23.45, 0.7, 1.2, 2.99, MARRON);

  const vb = (cortes) => {
    const n = cortes.length - 1;
    for (let i = 0; i < n; i++) {
      V('frente', cortes[i], cortes[i + 1], 1.25, 2.88, 1.0, OSCURO);
      const w = cortes[i + 1] - cortes[i], k = Math.max(1, Math.round(w / 0.32));
      for (let j = 1; j < k; j++) {
        const x = cortes[i] + w * j / k;
        pano('frente', x - 0.012, x + 0.012, 1.31, 2.82, 0.96, 'metal', 0xb9b6ad);
      }
    }
    caja(cortes[0] - 0.05, cortes[n] + 0.05, 1.15, 1.25, 0.88, 1.05, 'liso', REMATE);
  };
  vb([2.1, 4.3, 5.95, 6.4]);
  vb([10.95, 12.2, 12.7]);
  vb([15.5, 16.0, 17.45, 19.75, 22.0, 22.5]);

  // ---------- UPPER FLOORS: core and front bands ----------
  caja(1.65, 20.6, 3.0, AZOTEA, 0.15, 4.0, 'liso', CREMA);
  caja(1.7, 12.1, 3.0, AZOTEA, 3.6, 18.0, 'liso', CREMA);
  caja(12.1, 23.2, 3.0, AZOTEA, 2.8, 22.5, 'liso', CREMA);

  const tramos = [[1.5, 10.3, 0], [10.3, 13.5, 0.75], [17.2, 20.6, 0]];
  for (const t of tramos) {
    for (let f = 0; f < 3; f++) {
      const y0 = f === 0 ? 3.0 : DIN + (f - 1) * PASO;
      const y1 = SIL + f * PASO - t[2];
      caja(t[0], t[1], y0, y1, 0, 3.7, 'liso', CREMA);
      caja(t[0] - (t[0] < 2 ? 0.06 : 0.03), t[1], y1 - 0.09, y1, -0.08, 0.2, 'liso', REMATE);
      if (f > 0) sofito(t[0], t[1], 0, 0.2, y0 - 0.005, 0xd8c594);
      if (t[0] < 2) caja(1.44, 1.7, y1 - 0.09, y1, 0.2, 3.6, 'liso', REMATE);
    }
    caja(t[0], t[1], DIN + 2 * PASO, AZOTEA, 0, 3.7, 'liso', CREMA);
    caja(t[0], t[1], AZOTEA, PRETIL, 0, 0.2, 'liso', CREMA);
    caja(t[0] - (t[0] < 2 ? 0.06 : 0), t[1], PRETIL, PRETIL + 0.1, -0.08, 0.27, 'liso', REMATE);
    sofito(t[0], t[1], 0, 0.2, DIN + 2 * PASO - 0.005, 0xd8c594);
  }
  // drip line at the bottom of the overhang
  caja(1.47, 13.5, 3.0, 3.06, -0.03, 0.1, 'liso', REMATE);
  caja(17.2, 20.6, 3.0, 3.06, -0.03, 0.1, 'liso', REMATE);
  // left return of the parapet
  caja(1.5, 1.7, AZOTEA, PRETIL, 0.2, 4.0, 'liso', CREMA);
  caja(1.44, 1.77, PRETIL, PRETIL + 0.1, 0.27, 4.0, 'liso', REMATE);

  for (let f = 0; f < 3; f++) {
    const a = SIL + f * PASO, b = DIN + f * PASO, z = 0.15;
    const izqV = f === 0 ? MEDIO : CLARO;
    // corner ribbon window
    V('frente', 1.65, 3.85, a, b, z, izqV, { nx: f === 2 ? 2 : 1 });
    V('frente', 3.85, 6.0, a, b, z, f === 1 ? CLARO : MEDIO, { nx: f === 2 ? 2 : 1 });
    V('frente', 6.0, 6.45, a, b, z, MEDIO);
    caja(6.45, 6.7, a, b, 0.05, 0.2, 'liso', BLANCO);
    V('frente', 6.7, 9.35, a, b, z, CLARO, { nx: f === 1 ? 1 : 2 });
    V('frente', 9.35, 9.85, a, b, z, CLARO);
    caja(9.85, 10.3, a, b, 0.04, 0.2, 'liso', BLANCO);
    for (let k = 1; k < 4; k++)
      pano('frente', 9.85 + k * 0.11, 9.87 + k * 0.11, a, b, 0.03, 'liso', 0xc9c8c2);
    V('izq', 0.15, 1.8, a, b, 1.65, izqV);
    V('izq', 1.8, 3.45, a, b, 1.65, MEDIO);
    // tall living-room window with the lower sill
    const c = a - 0.75;
    if (f === 1) {
      V('frente', 10.35, 11.05, c, b, z, CLARO);
      V('frente', 11.05, 12.95, c, b, z, 0x4f5d68);
    } else {
      V('frente', 10.35, 12.95, c, b, z, f === 0 ? 0xa9afaf : 0xb9c4bd);
    }
    V('frente', 12.95, 13.48, c, c + 0.8, z, MEDIO);
    V('frente', 12.95, 13.48, c + 0.8, b, z, CLARO);
    // windows between the two brown volumes
    const dv = f === 1 ? 0x5f7180 : CLARO;
    V('frente', 17.25, 17.5, a, b, z, dv);
    V('frente', 17.5, 18.8, a, b, z, dv);
    V('frente', 18.8, 20.1, a, b, z, dv);
    V('frente', 20.1, 20.58, a, b, z, MEDIO);
  }
  // two casements standing open on the third storey
  {
    const a = SIL + PASO + 0.04, b = DIN + PASO - 0.04;
    cuad([17.28, a, 0.12], [17.5, a, -0.4], [17.5, b, -0.4], [17.28, b, 0.12], 'vidrio', CLARO);
    cuad([20.55, a, 0.12], [20.3, a, -0.4], [20.3, b, -0.4], [20.55, b, 0.12], 'vidrio', MEDIO);
  }
  // street nameplate at the corner
  pano('frente', 1.65, 2.4, 3.15, 3.45, -0.045, 'metal', 0x2f6b50);

  // ---------- BROWN WEDGE WITH SLOPING TOP ----------
  const wx0 = 13.5, wx1 = 17.2, wz0 = -0.25, wz1 = 0.4, wl = 16.0, wr = 14.3;
  caja(wx0, wx1, 3.0, PRETIL, wz0, 3.7, 'liso', MARRON);
  for (const z of [wz0, wz1])
    cuad([wx0, PRETIL, z], [wx1, PRETIL, z], [wx1, wr, z], [wx0, wl, z], 'liso', MARRON);
  pano('izq', wz0, wz1, PRETIL, wl, wx0, 'liso', MARRON);
  pano('der', wz0, wz1, PRETIL, wr, wx1, 'liso', MARRON);
  const c0 = wz0 - 0.07, c1 = wz1 + 0.07;
  cuad([wx0 - 0.07, wl + 0.13, c0], [wx1 + 0.07, wr + 0.07, c0], [wx1 + 0.07, wr + 0.07, c1], [wx0 - 0.07, wl + 0.13, c1], 'liso', REMATE);
  for (const z of [c0, c1])
    cuad([wx0 - 0.07, wl, z], [wx1 + 0.07, wr - 0.05, z], [wx1 + 0.07, wr + 0.07, z], [wx0 - 0.07, wl + 0.13, z], 'liso', REMATE);
  pano('izq', c0, c1, wl, wl + 0.13, wx0 - 0.07, 'liso', REMATE);
  sofito(wx0, wx1, wz0, 1.0, 2.985, MARRON);

  // ---------- RIGHT BROWN PIER ----------
  caja(20.6, 23.42, 3.0, 14.0, 0.72, 3.0, 'liso', MARRON);
  caja(20.55, 23.45, 14.0, 14.1, 0.7, 3.0, 'liso', REMATE);
  pano('frente', 22.95, 23.08, 5.05, 5.17, 0.7, 'metal', 0x3a3330);
  // glazed terrace enclosure on top of it
  caja(20.9, 23.2, 14.1, 15.3, 1.0, 2.9, 'vidrio', 0xa9b8bb);
  ventana('frente', 20.9, 23.2, 14.1, 15.3, 1.0, { vidrio: 0xb7c5c6, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 2 });
  caja(20.8, 23.3, 15.3, 15.4, 0.9, 2.95, 'metal', 0xd8d9d6);
  cuad([20.85, 15.35, 0.95], [20.85, 15.35, 2.85], [19.7, 13.7, 2.85], [19.7, 13.7, 0.95], 'metal', 0xc4c5bf);

  // ---------- SET-BACK ATTIC STOREY ----------
  caja(4.4, 12.1, AZOTEA, 15.8, 2.8, 15.5, 'liso', CREMA);
  caja(12.1, 23.0, AZOTEA, 15.8, 2.8, 20.5, 'liso', CREMA);
  caja(4.3, 23.1, 15.8, 15.92, 2.7, 3.0, 'liso', REMATE);
  caja(4.3, 4.6, 15.8, 15.92, 3.0, 15.6, 'liso', REMATE);
  caja(4.6, 12.1, 15.8, 15.92, 15.3, 15.6, 'liso', REMATE);
  caja(22.8, 23.1, 15.8, 15.92, 3.0, 20.6, 'liso', REMATE);
  caja(12.1, 22.8, 15.8, 15.92, 20.3, 20.6, 'liso', REMATE);
  techo(4.6, 12.1, 3.0, 15.3, 15.82, 'concreto', GRIS);
  techo(12.1, 22.8, 3.0, 20.3, 15.82, 'concreto', GRIS);
  caja(4.4, 13.4, 12.65, 14.75, 2.74, 2.85, 'liso', MARRON);
  V('frente', 5.2, 8.2, 12.7, 14.7, 2.74, MEDIO, { nx: 3 });
  V('frente', 9.4, 12.9, 12.7, 14.7, 2.74, MEDIO, { nx: 3 });
  V('frente', 17.5, 19.4, 12.7, 14.7, 2.8, MEDIO, { nx: 2 });
  V('izq', 4.2, 7.2, 13.2, 14.7, 4.4, MEDIO, { nx: 3 });
  V('izq', 8.6, 10.6, 13.2, 14.7, 4.4, MEDIO, { nx: 2 });
  // stair tower / skylight
  caja(8.2, 10.6, 15.8, 18.05, 7.0, 10.0, 'liso', CREMA);
  caja(8.1, 10.7, 18.05, 18.18, 6.9, 10.1, 'liso', REMATE);
  V('frente', 8.8, 10.2, 16.3, 17.6, 7.0, 0xd5dcdc);
  caja(15.0, 16.0, 15.8, 16.5, 9.0, 10.0, 'concreto', 0xb8a78a);

  // main roof decks
  techo(1.7, 20.6, 0.2, 2.8, AZOTEA + 0.02, 'concreto', 0xa87f68);
  techo(1.9, 4.4, 2.8, 11.0, AZOTEA + 0.02, 'concreto', GRIS);

  // ---------- LEFT SIDE: balconies, entrance, brown rear wing ----------
  for (let f = 0; f < 3; f++) {
    const y = 3.0 + f * PASO;
    caja(0.3, 1.75, y, y + 0.2, 4.0, 10.6, 'liso', CREMA);
    caja(0.3, 0.45, y + 0.2, y + 1.15, 4.0, 10.6, 'liso', CREMA);
    caja(0.45, 1.75, y + 0.2, y + 1.15, 4.0, 4.15, 'liso', CREMA);
    caja(0.24, 0.51, y + 1.15, y + 1.23, 3.95, 10.65, 'liso', REMATE);
    caja(0.45, 1.75, y + 1.15, y + 1.23, 3.95, 4.21, 'liso', REMATE);
    sofito(0.3, 1.75, 4.0, 10.6, y - 0.01, 0xd8c594);
    V('izq', 4.6, 7.0, y + 0.22, y + 2.45, 1.7, MEDIO, { nx: 3 });
    V('izq', 7.9, 10.2, y + 0.22, y + 2.45, 1.7, OSCURO, { nx: 3 });
    caja(0.32, 1.75, y + 0.2, y + PASO, 7.3, 7.5, 'liso', MARRON);
  }
  caja(0.3, 1.9, 11.65, AZOTEA, 4.0, 11.0, 'liso', CREMA);
  sofito(0.3, 1.75, 4.0, 11.0, 11.64, 0xd8c594);
  caja(0.3, 0.5, AZOTEA, PRETIL, 4.0, 11.0, 'liso', CREMA);
  caja(0.5, 1.7, AZOTEA, PRETIL, 4.0, 4.2, 'liso', CREMA);
  caja(0.24, 0.56, PRETIL, PRETIL + 0.1, 3.95, 11.0, 'liso', REMATE);
  caja(0.56, 1.77, PRETIL, PRETIL + 0.1, 3.95, 4.26, 'liso', REMATE);
  // entrance
  caja(1.55, 1.75, 0, 2.65, 5.7, 8.3, 'liso', REMATE);
  V('izq', 5.85, 6.9, 0.08, 2.5, 1.55, OSCURO, { marco: 0x4a3a30 });
  V('izq', 6.9, 8.15, 0.08, 2.5, 1.55, OSCURO, { marco: 0x4a3a30 });
  caja(0.6, 1.75, 0, 0.12, 5.6, 8.4, 'concreto', 0xa9a297);
  V('izq', 9.0, 10.4, 1.1, 2.6, 1.7, OSCURO, { nx: 2 });
  V('izq', 1.4, 3.2, 1.25, 2.88, 2.0, OSCURO, { nx: 2 });

  caja(0.45, 4.4, 0, 14.0, 11.0, 18.05, 'liso', MARRON);
  caja(0.41, 4.4, 14.0, 14.1, 10.95, 18.07, 'liso', REMATE);
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.1 : SIL + (f - 1) * PASO;
    V('izq', 12.0, 13.9, y, y + 1.5, 0.45, MEDIO, { nx: 2 });
    V('izq', 15.2, 17.1, y, y + 1.5, 0.45, MEDIO, { nx: 2 });
  }

  // ---------- BACK ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.1 : SIL + (f - 1) * PASO;
    for (const x of [5.2, 8.6]) V('fondo', x, x + 2.3, y, y + 1.5, 18.0, MEDIO, { nx: 2 });
    for (const x of [13.2, 16.7, 20.2]) V('fondo', x, x + 2.1, y, y + 1.5, 22.5, MEDIO, { nx: 2 });
    if (f > 0) {
      caja(4.4, 12.1, y - 0.1, y, 17.95, 18.06, 'liso', REMATE);
      caja(12.1, 23.2, y - 0.1, y, 22.45, 22.56, 'liso', REMATE);
      // right side: mostly blank party wall with small windows
      V('der', 9.0, 10.2, y + 0.2, y + 1.4, 23.2, MEDIO);
      V('der', 15.0, 16.2, y + 0.2, y + 1.4, 23.2, MEDIO);
    }
  }
  // rear and right parapets
  caja(4.4, 12.1, AZOTEA, PRETIL, 17.8, 18.0, 'liso', CREMA);
  caja(12.1, 23.2, AZOTEA, PRETIL, 22.3, 22.5, 'liso', CREMA);
  caja(12.1, 12.3, AZOTEA, PRETIL, 18.0, 22.3, 'liso', CREMA);
  caja(23.0, 23.2, AZOTEA, PRETIL, 3.0, 22.3, 'liso', CREMA);
  caja(4.4, 12.1, PRETIL, PRETIL + 0.08, 17.76, 18.04, 'liso', REMATE);
  caja(12.1, 23.24, PRETIL, PRETIL + 0.08, 22.26, 22.54, 'liso', REMATE);
  techo(4.4, 12.1, 15.5, 17.8, AZOTEA + 0.02, 'concreto', GRIS);
  techo(12.3, 23.0, 20.5, 22.3, AZOTEA + 0.02, 'concreto', GRIS);
  V('fondo', 6.0, 9.5, 13.0, 14.8, 15.5, MEDIO, { nx: 3 });
  V('fondo', 14.5, 19.5, 13.0, 14.8, 20.5, MEDIO, { nx: 4 });
}
