export const medidas = { ancho: 40.1, fondo: 11.6, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb3babb, ZOCALO = 0x8b9191, LADR = 0x8a6656, VERDE = 0x46594e;
  const BLANCO = 0xe4e7e5, VID = 0x4d5a62, TEJA = 0x3b4040, ALERO = 0x4a4f4f;
  const H = 2.9, N = 4, E = 11.5, R = 14.4;

  // ---- Massing, following the lot outline ----
  caja(1.2, 9.2, 0, E, 0.2, 10.4, 'ladrillo', MURO);
  caja(9.2, 12.2, 0, E, 1.5, 10.4, 'ladrillo', MURO);
  caja(12.2, 37.8, 0, E, 0.3, 10.4, 'ladrillo', MURO);
  caja(37.8, 39.1, 0, E, 1.5, 10.4, 'ladrillo', LADR);
  caja(39.1, 39.6, 0, E, 4.5, 9.0, 'ladrillo', LADR);
  caja(0.2, 1.2, 0, E, 2.9, 7.4, 'ladrillo', MURO);
  caja(25.2, 34.4, 0, E, 10.4, 11.3, 'ladrillo', MURO);
  // oblique stretch of the facade
  cuad([9.2, 0, 1.5], [12.2, 0, 0.3], [12.2, E, 0.3], [9.2, E, 1.5], 'ladrillo', MURO);

  // plinth
  caja(1.2, 9.2, 0, 0.4, 0.14, 0.2, 'concreto', ZOCALO);
  caja(12.2, 37.8, 0, 0.4, 0.24, 0.3, 'concreto', ZOCALO);

  // ---- Shuttered windows ----
  function conPostigos(cara, c, y0, y1, p) {
    const g = 0.5, s = 0.42;
    ventana(cara, c - g, c + g, y0, y1, p, { vidrio: VID, marco: BLANCO, grosor: 0.08, nx: 2, ny: 1 });
    const lados = [[c - g - s, c - g - 0.02], [c + g + 0.02, c + g + s]];
    for (const [a, b] of lados) {
      if (cara === 'frente') caja(a, b, y0 - 0.03, y1 + 0.03, p - 0.07, p, 'liso', VERDE);
      else if (cara === 'fondo') caja(a, b, y0 - 0.03, y1 + 0.03, p, p + 0.07, 'liso', VERDE);
      else if (cara === 'izq') caja(p - 0.07, p, y0 - 0.03, y1 + 0.03, a, b, 'liso', VERDE);
      else caja(p, p + 0.07, y0 - 0.03, y1 + 0.03, a, b, 'liso', VERDE);
    }
  }

  // point on the oblique wall: t = 0..1 along it, d = offset outwards
  const L = Math.hypot(3, 1.2), nxo = -1.2 / L, nzo = -3 / L;
  const pt = (t, y, d) => [9.2 + 3 * t + nxo * d, y, 1.5 - 1.2 * t + nzo * d];
  function oblicuo(t0, t1, y0, y1, d, mat, col) {
    cuad(pt(t0, y0, d), pt(t1, y0, d), pt(t1, y1, d), pt(t0, y1, d), mat, col);
  }

  for (let f = 0; f < N; f++) {
    const y0 = f * H + 0.8, y1 = f * H + 2.5;

    // main facade
    for (const c of [2.3, 7.9]) conPostigos('frente', c, y0, y1, 0.2);
    for (const c of [13.2, 16.7, 19.9, 32.3, 35.7]) conPostigos('frente', c, y0, y1, 0.3);

    // window on the oblique wall
    oblicuo(0.2, 0.33, y0, y1, 0.03, 'liso', VERDE);
    oblicuo(0.67, 0.8, y0, y1, 0.03, 'liso', VERDE);
    oblicuo(0.33, 0.67, y0, y1, 0.03, 'liso', BLANCO);
    oblicuo(0.355, 0.49, y0 + 0.08, y1 - 0.08, 0.05, 'vidrio', VID);
    oblicuo(0.51, 0.645, y0 + 0.08, y1 - 0.08, 0.05, 'vidrio', VID);

    // back
    for (const c of [2.8, 6.2, 9.6, 13.2, 16.7, 20.1, 23.4, 36.4])
      conPostigos('fondo', c, y0, y1, 10.4);
    for (const c of [27, 29.8, 32.6]) conPostigos('fondo', c, y0, y1, 11.3);

    // sides
    conPostigos('izq', 5.15, y0, y1, 0.2);
    conPostigos('der', 6.75, y0, y1, 39.6);
    ventana('der', 2.5, 3.5, y0, y1, 39.1, { vidrio: VID, marco: BLANCO, nx: 2 });
  }

  // ---- Wide white stair bays ----
  for (const [a, b, p] of [[3.75, 6.45, 0.2], [24.7, 27.7, 0.3]]) {
    caja(a - 0.12, a, 0, E - 0.1, p - 0.12, p, 'liso', BLANCO);
    caja(b, b + 0.12, 0, E - 0.1, p - 0.12, p, 'liso', BLANCO);
    for (let f = 1; f < N; f++) {
      const y = f * H;
      ventana('frente', a, b, y + 0.75, y + 2.55, p, { vidrio: 0x66747b, marco: BLANCO, grosor: 0.09, nx: 3, ny: 1 });
      // louvred spandrel
      pano('frente', a, b, y - 0.35, y + 0.75, p - 0.02, 'liso', 0xc9cecd);
      for (let k = 0; k < 5; k++)
        caja(a, b, y - 0.28 + k * 0.21, y - 0.2 + k * 0.21, p - 0.07, p, 'liso', BLANCO);
    }
    // entrance
    const m = (a + b) / 2;
    ventana('frente', m - 0.8, m + 0.8, 0.05, 2.25, p, { vidrio: VID, marco: BLANCO, grosor: 0.09, nx: 2 });
    ventana('frente', a, m - 0.85, 0.45, 2.25, p, { vidrio: VID, marco: BLANCO });
    ventana('frente', m + 0.85, b, 0.45, 2.25, p, { vidrio: VID, marco: BLANCO });
    caja(a - 0.12, b + 0.12, 2.35, 2.5, p - 0.8, p, 'concreto', ZOCALO);
  }

  // ---- Eaves and dark hipped roof ----
  const x0 = 0.9, x1 = 39.4, z0 = -0.2, z1 = 10.7, ye = E + 0.18;
  caja(x0, x1, E, ye, z0, z1, 'liso', ALERO);
  caja(0.1, x0, E, ye, 2.9, 7.4, 'liso', ALERO);
  caja(x1, 39.7, E, ye, 4.4, 9.0, 'liso', ALERO);
  caja(25.0, 34.6, E, ye, z1, 11.45, 'liso', ALERO);
  const r0 = 5.4, r1 = 34.9, za = 5.1, zb = 5.4;
  cuad([x0, ye, z0], [x1, ye, z0], [r1, R, za], [r0, R, za], 'liso', TEJA);
  cuad([x1, ye, z1], [x0, ye, z1], [r0, R, zb], [r1, R, zb], 'liso', TEJA);
  cuad([x0, ye, z1], [x0, ye, z0], [r0, R, za], [r0, R, zb], 'liso', TEJA);
  cuad([x1, ye, z0], [x1, ye, z1], [r1, R, zb], [r1, R, za], 'liso', TEJA);
  caja(r0, r1, R - 0.08, R + 0.1, za - 0.05, zb + 0.05, 'liso', 0x303535);
  // tile courses on the street slope
  for (let k = 1; k < 8; k++) {
    const t = k / 8;
    const y = ye + (R - ye) * t, z = z0 + (za - z0) * t;
    caja(x0 + (r0 - x0) * t, x1 + (r1 - x1) * t, y - 0.03, y + 0.035, z - 0.03, z + 0.04, 'liso', 0x333838);
  }
  // gutter
  caja(x0, x1, E + 0.04, E + 0.2, z0 - 0.1, z0, 'metal', 0x5a6060);
}
