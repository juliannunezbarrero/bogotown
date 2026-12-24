export const medidas = { ancho: 48.5, fondo: 40.6, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9654a, B2 = 0x9a5a42, B3 = 0xb5725a;
  const G = 0x39434a, G2 = 0x2b3338, M = 0x35302d, MC = 0x8d8a84;
  const C = 0xb9b0a2, R = 0x8a8580, V = 0x4d6a35;
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- MASSING ----------
  // main wing (left), ground floor set back under the piers
  caja(0.5, 38, 0, 4.2, 3.5, 40.0, 'ladrillo', B2);
  caja(0.5, 38, 4.2, 21, 1.8, 31, 'ladrillo', B);
  caja(0.5, 35.9, 4.2, 18.2, 31, 40.0, 'ladrillo', B);
  // cut the ground box to the lot notch with the right wing
  caja(38, 47.7, 0, 21.7, 0.9, 30.5, 'ladrillo', B);
  soffit(0.5, 38, 1.8, 3.5, 4.2, 0x6d5044);

  // ---------- MAIN FACADE: tall piers and glass strips ----------
  const n = 6, x0 = 0.1, xEnd = 38, pw = 1.9;
  const paso = (xEnd - x0 - pw) / n;
  for (let i = 0; i <= n; i++) {
    const a = x0 + i * paso;
    // double fin: wide pier with a slim projecting rib
    caja(a, a + pw, 0, 17.4, 0.95, 3.6, 'ladrillo', B);
    caja(a + 0.55, a + pw - 0.55, 0, 17.4, 0.6, 0.95, 'ladrillo', B3);
    if (i < n) {
      const g0 = a + pw, g1 = a + paso;
      ventana('frente', g0 + 0.1, g1 - 0.1, 4.5, 17.3, 1.8,
        { vidrio: G, marco: M, nx: 4, ny: 8, grosor: 0.09 });
      for (let f = 1; f < 4; f++) {
        const y = 4.2 + 3.5 * f;
        caja(g0, g1, y - 0.4, y + 0.4, 1.62, 1.8, 'metal', 0x3c3835);
      }
      caja(g0, g1, 4.0, 4.5, 1.5, 1.8, 'ladrillo', B2);
      // recessed ground floor
      if (i === 3) {
        ventana('frente', g0 + 0.2, g1 - 0.2, 0.05, 3.1, 3.5,
          { vidrio: G2, marco: MC, nx: 4, ny: 1, grosor: 0.1 });
        caja(g0, g1, 3.2, 3.5, 1.0, 3.5, 'concreto', C);
        soffit(g0, g1, 1.0, 3.5, 3.2, C);
      } else {
        ventana('frente', g0 + 0.2, g1 - 0.2, 0.7, 3.6, 3.5,
          { vidrio: G2, marco: M, nx: 3, ny: 2 });
      }
    }
  }
  // brick band, continuous top-floor strip, parapet
  caja(0.1, 38, 17.4, 18.5, 0.75, 1.8, 'ladrillo', B3);
  soffit(0.1, 38, 0.75, 1.8, 17.4, B2);
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso + 0.7;
    ventana('frente', a + 0.1, a + paso - 0.1, 18.55, 20.75, 1.8,
      { vidrio: G2, marco: M, nx: 5, ny: 1 });
  }
  caja(0.1, 0.8, 18.5, 20.8, 0.75, 1.8, 'ladrillo', B);
  caja(0.1, 38, 20.8, 22.2, 0.75, 1.9, 'ladrillo', B);
  soffit(0.1, 38, 0.75, 1.8, 20.8, B2);
  caja(0.1, 38, 22.2, 22.32, 0.7, 1.95, 'concreto', 0xa77b67);

  // ---------- CORNER TOWER ----------
  caja(38, 43.4, 0, 24.2, 0.1, 6.5, 'ladrillo', B);           // blank brick shaft
  caja(37.95, 43.45, 24.2, 24.32, 0.05, 6.55, 'concreto', 0xa77b67);
  caja(45.8, 48.25, 0, 19.2, 0.3, 1.7, 'ladrillo', B3);       // corner pier
  caja(43.4, 45.8, 17.9, 19.2, 0.3, 0.9, 'ladrillo', B);
  soffit(43.4, 45.8, 0.3, 0.9, 17.9, B2);
  ventana('frente', 43.5, 45.7, 4.6, 17.8, 0.9,
    { vidrio: G2, marco: M, nx: 2, ny: 8 });
  caja(43.4, 45.8, 3.6, 4.5, 0.35, 0.9, 'ladrillo', B2);
  ventana('frente', 43.6, 45.6, 0.05, 3.3, 0.9,
    { vidrio: G2, marco: MC, nx: 2, ny: 1 });
  ventana('frente', 43.5, 47.6, 19.3, 21.5, 0.9,
    { vidrio: G, marco: M, nx: 4, ny: 1 });
  aviso('frente', 38.6, 43.0, 3.0, 4.5, 0.06, 'PARQUEADERO PUBLICO',
    { fondo: 0x2f6670, tinta: 0xf1f1e8 });
  // garage mouth and service door in the shaft
  pano('frente', 39.0, 42.6, 0, 2.7, 0.07, 'metal', 0x4a4745);

  // ---------- RIGHT FACADE ----------
  const zp = 7.3;
  for (let i = 0; i < 4; i++) {
    const a = 1.7 + i * zp, b = Math.min(a + 5.9, 30.5);
    const e = Math.min(a + zp, 30.7);
    if (e > b) caja(47.6, 48.25, 0, 19.2, b, e, 'ladrillo', B);
    // upper two-storey opening with pale spandrel panels
    ventana('der', a + 0.1, b - 0.1, 14.9, 17.9, 47.7,
      { vidrio: G, marco: M, nx: 4, ny: 2, grosor: 0.09 });
    rejilla(a + 0.1, b - 0.1, 13.8, 14.85, 4, 1, (p, q, r, s) => {
      pano('der', p, q, r, s, 47.75, 'liso', 0xb8b5aa);
    }, { margenX: 0.05, margenY: 0.05 });
    ventana('der', a + 0.1, b - 0.1, 11.3, 13.75, 47.7,
      { vidrio: G, marco: M, nx: 4, ny: 1, grosor: 0.09 });
    // brick spandrel, then lower openings
    caja(47.6, 48.2, 10.3, 11.25, a, b, 'ladrillo', B);
    soffit(47.7, 48.2, a, b, 10.3, B2);
    ventana('der', a + 0.1, b - 0.1, 7.9, 10.25, 47.7,
      { vidrio: G, marco: M, nx: 4, ny: 1, grosor: 0.09 });
    pano('der', a + 0.1, b - 0.1, 6.9, 7.85, 47.74, 'liso', 0xb8b5aa);
    ventana('der', a + 0.1, b - 0.1, 4.7, 6.85, 47.7,
      { vidrio: G, marco: M, nx: 4, ny: 1, grosor: 0.09 });
    caja(47.6, 48.2, 3.6, 4.6, a, b, 'ladrillo', B2);
    soffit(47.7, 48.2, a, b, 3.6, B2);
    ventana('der', a + 0.3, b - 0.3, 0.8, 3.3, 47.7,
      { vidrio: G2, marco: M, nx: 4, ny: 1 });
    // top-floor ribbon
    ventana('der', a - 0.5, Math.min(a + zp - 0.75, 30.3), 19.3, 21.5, 47.7,
      { vidrio: G, marco: MC, nx: 6, ny: 1 });
  }
  caja(47.6, 48.25, 17.95, 19.2, 1.7, 30.7, 'ladrillo', B3);
  soffit(47.7, 48.25, 1.7, 30.7, 17.95, B2);
  // parapet crown wrapping the corner
  caja(43.4, 48.25, 21.6, 23.6, 0.3, 1.2, 'ladrillo', B);
  caja(47.4, 48.25, 21.6, 23.6, 1.2, 30.7, 'ladrillo', B);
  soffit(43.4, 48.25, 0.3, 0.9, 21.6, B2);
  soffit(47.7, 48.25, 0.9, 30.7, 21.6, B2);
  caja(43.4, 48.3, 23.6, 23.72, 0.25, 1.25, 'concreto', 0xa77b67);
  caja(47.35, 48.3, 23.6, 23.72, 1.25, 30.75, 'concreto', 0xa77b67);
  caja(38, 47.4, 21, 23.6, 30.1, 30.7, 'ladrillo', B);
  caja(38, 38.5, 20.9, 23.6, 6.5, 30.1, 'ladrillo', B);

  // ---------- LEFT FACADE (same rhythm, simpler) ----------
  for (let i = 0; i < 6; i++) {
    const a = 1.9 + i * 6.35;
    const top = a > 30 ? 17.2 : 17.4;
    caja(0.1, 0.6, 0, top, a, a + 1.6, 'ladrillo', B);
    const b = Math.min(a + 6.35, 39.9);
    if (b - a > 3) {
      for (let f = 0; f < 4; f++) {
        const y = 4.2 + f * 3.5;
        ventana('izq', a + 1.8, b - 0.2, y + 0.9, y + 3.0, 0.5,
          { vidrio: G, marco: M, nx: 4, ny: 1 });
      }
      if (b < 31) ventana('izq', a + 1.8, b - 0.2, 18.6, 20.6, 0.5,
        { vidrio: G2, marco: M, nx: 4, ny: 1 });
    }
  }
  caja(0.1, 0.6, 17.2, 18.5, 1.8, 40.2, 'ladrillo', B3);
  caja(0.1, 0.8, 20.8, 22.2, 1.9, 31.2, 'ladrillo', B);

  // ---------- BACK FACADES ----------
  rejilla(1.2, 35.3, 4.4, 18.0, 6, 4, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 40.0, { vidrio: G, marco: M, nx: 3, ny: 1 });
  }, { margenX: 0.9, margenY: 0.7 });
  rejilla(38.4, 47.3, 4.2, 21.5, 2, 5, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 30.5, { vidrio: G, marco: M, nx: 3, ny: 1 });
  }, { margenX: 0.7, margenY: 0.7 });
  rejilla(1.2, 35.3, 18.3, 20.9, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 31, { vidrio: G2, marco: M, nx: 4, ny: 1 });
  }, { margenX: 0.6, margenY: 0.3 });
  pano('fondo', 14, 19, 0, 3, 40.03, 'metal', 0x5a5855);
  caja(0.5, 38, 20.9, 22.2, 30.6, 31.2, 'ladrillo', B);

  // ---------- ROOFS ----------
  techo(0.8, 38, 1.9, 30.6, 21.04, 'concreto', R);
  techo(38.5, 47.4, 1.2, 30.1, 21.74, 'concreto', R);
  techo(0.6, 35.9, 31.2, 39.9, 18.24, 'concreto', R);
  caja(0.5, 35.9, 18.1, 19.1, 39.7, 40.05, 'ladrillo', B);
  caja(35.6, 35.95, 18.1, 19.1, 31.2, 39.7, 'ladrillo', B);
  caja(0.4, 0.7, 18.2, 19.1, 31.2, 39.7, 'ladrillo', B);
  // stair and lift housings, plant equipment
  caja(29, 36, 21, 24.3, 13, 20, 'ladrillo', B2);
  techo(29, 36, 13, 20, 24.33, 'concreto', R);
  ventana('frente', 30, 33, 22, 23.6, 13, { vidrio: G2, marco: M, nx: 3 });
  caja(41, 45.5, 21.7, 25.1, 17, 23, 'ladrillo', B2);
  caja(10, 13, 21, 22.6, 18, 20.5, 'metal', 0xa3a5a5);
  caja(15, 18, 21, 22.6, 18, 20.5, 'metal', 0xa3a5a5);
  // planted terrace behind the front parapet
  caja(23, 37.4, 21, 22.1, 1.9, 3.6, 'concreto', C);
  for (let i = 0; i < 9; i++) {
    const a = 23.2 + i * 1.55;
    caja(a, a + 1.5, 22.05, 22.9 + ((i * 7) % 5) * 0.17, 2.05, 3.45,
      'liso', i % 2 ? V : 0x5c7840);
  }
}
