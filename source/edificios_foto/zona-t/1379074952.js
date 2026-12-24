export const medidas = { ancho: 31.8, fondo: 17.4, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8644a, LAD2 = 0x9c5a42, CREMA = 0xcfc9b8, SILL = 0xc9c0a0, BLANCO = 0xe4e2dc;
  const MARCO = 0xdedcd6, OSC = 0x3a3431, CORT = 0xb4b6b4, GRIS = 0x78838a, NEGRO = 0x3f484e, PERS = 0xc9c8bd;

  // box with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, m, c, cb) {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', cb === undefined ? c : cb);
  }
  // full floor plate: front bar, two rear wings, stepped right-hand part
  function masa(y0, y1, l, r, r2, f, fs, b, m, c, cb) {
    losa(l, r, y0, y1, f, 12.5, m, c, cb);
    losa(l, 12.4, y0, y1, 12.5, 16.8 - b, m, c, cb);
    losa(17, r2, y0, y1, 12.5, 17.1 - b, m, c, cb);
    losa(r, r2, y0, y1, fs, 12.5, m, c, cb);
  }
  function repisa(cara, a0, a1, y, p) {
    const d = 0.16, h = 0.14;
    if (cara === 'frente') losa(a0, a1, y - h, y, p - d, p + 0.02, 'concreto', SILL);
    else if (cara === 'fondo') losa(a0, a1, y - h, y, p - 0.02, p + d, 'concreto', SILL);
    else if (cara === 'izq') losa(p - d, p + 0.02, y - h, y, a0, a1, 'concreto', SILL);
    else losa(p - 0.02, p + d, y - h, y, a0, a1, 'concreto', SILL);
  }
  // window made of unequal panes; cortes = cumulative fractions
  function vent(cara, a0, a1, y0, y1, p, cortes, cols) {
    let u = 0;
    for (let i = 0; i < cortes.length; i++) {
      const b0 = a0 + (a1 - a0) * u, b1 = a0 + (a1 - a0) * cortes[i];
      ventana(cara, b0, b1, y0, y1, p, { vidrio: cols[i % cols.length], marco: MARCO, grosor: 0.06, saliente: 0.06 });
      u = cortes[i];
    }
    repisa(cara, a0 - 0.08, a1 + 0.12, y0, p);
  }

  // ---------- MASSING ----------
  const GF = 1.65, UF = 0.95, UL = 0.6, GL = 1.0;
  // ground floor, with recessed entrance
  caja(GL, 14.8, 0, 4, GF, 12.5, 'ladrillo', LAD);
  caja(17.05, 27.9, 0, 4, GF, 12.5, 'ladrillo', LAD);
  caja(14.8, 17.05, 0, 4, 2.6, 12.5, 'ladrillo', LAD);
  caja(14.8, 17.05, 0, 1.4, GF, 2.6, 'concreto', 0xa8a294);
  caja(GL, 12.4, 0, 4, 12.5, 16.8, 'ladrillo', LAD);
  caja(17, 30.9, 0, 4, 12.5, 17.1, 'ladrillo', LAD);
  caja(27.9, 30.9, 0, 4, 6.5, 12.5, 'ladrillo', LAD);
  // floors 2-3, projecting parapet band, coping
  masa(4, 9.7, UL, 28.7, 31.2, UF, 6.3, 0, 'ladrillo', LAD, CREMA);
  masa(9.7, 11.08, 0.06, 29.24, 31.6, 0.4, 6.05, 0, 'ladrillo', LAD2, CREMA);
  masa(11.08, 11.18, 0, 29.29, 31.65, 0.32, 6.0, 0, 'concreto', 0x4a4440);

  // ---------- FRONT, FLOORS 2 AND 3 ----------
  const X = [2.05, 7.15, 12.3, 17.4, 22.45], W = [4.65, 4.75, 4.75, 4.65, 4.7];
  const CUT = [[0.42, 0.53, 1], [0.31, 0.55, 0.87, 1], [0.12, 0.5, 0.62, 1], [0.09, 0.54, 0.66, 1], [0.42, 0.52, 1]];
  const COL = [
    [CORT, CORT, CORT], [GRIS, GRIS, 0x959c9e, GRIS], [GRIS, NEGRO, GRIS, NEGRO],
    [PERS, PERS, CORT, GRIS], [CORT, CORT, CORT]
  ];
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 8.05 : 5.25, y1 = f ? 9.62 : 6.82;
    for (let i = 0; i < 5; i++) {
      const a = X[i], w = W[i];
      vent('frente', a, a + w, y0, y1, UF, CUT[i], COL[i]);
      // small top-hung lights
      if (i === 1) {
        pano('frente', a + 0.06, a + w * 0.31 - 0.06, y1 - 0.42, y1 - 0.36, UF - 0.08, 'metal', MARCO);
        pano('frente', a + w * 0.31 + 0.06, a + w * 0.55 - 0.06, y1 - 0.42, y1 - 0.36, UF - 0.08, 'metal', MARCO);
      }
      if (i === 3) pano('frente', a + w * 0.66 + 0.06, a + w - 0.06, y1 - 0.42, y1 - 0.36, UF - 0.08, 'metal', MARCO);
      // half-drawn blinds
      if (i === 2 && f === 0) {
        pano('frente', a + w * 0.12 + 0.07, a + w * 0.5 - 0.07, y1 - 0.5, y1 - 0.07, UF - 0.07, 'liso', 0xc4c4be);
        pano('frente', a + w * 0.62 + 0.07, a + w - 0.07, y1 - 0.9, y1 - 0.07, UF - 0.07, 'liso', 0xc4c4be);
      }
    }
  }

  // ---------- FRONT, GROUND FLOOR ----------
  ventana('frente', 5.0, 6.4, 2.6, 3.8, GF, { vidrio: NEGRO, marco: MARCO, nx: 5, ny: 3, grosor: 0.05 });
  repisa('frente', 4.95, 6.5, 2.6, GF);
  ventana('frente', 7.5, 8.6, 2.6, 3.8, GF, { vidrio: GRIS, marco: MARCO, nx: 2, ny: 2, grosor: 0.05 });
  repisa('frente', 7.45, 8.7, 2.6, GF);
  ventana('frente', 9.0, 9.35, 2.3, 3.87, GF, { vidrio: NEGRO, marco: MARCO });
  ventana('frente', 9.35, 11.45, 2.3, 3.87, GF, { vidrio: CORT, marco: MARCO, nx: 7, grosor: 0.04 });
  ventana('frente', 11.45, 11.85, 2.3, 3.87, GF, { vidrio: CORT, marco: MARCO });
  repisa('frente', 8.95, 11.95, 2.3, GF);
  aviso('frente', 10.35, 11.15, 2.95, 3.5, GF - 0.09, 'SE ARRIENDA', { fondo: 0xe6e2e4, tinta: 0x8a2a3c });
  ventana('frente', 12.15, 12.5, 2.3, 3.87, GF, { vidrio: GRIS, marco: MARCO });
  ventana('frente', 12.5, 14.15, 2.3, 3.87, GF, { vidrio: CORT, marco: MARCO, nx: 6, grosor: 0.04 });
  repisa('frente', 12.1, 14.2, 2.3, GF);
  vent('frente', 17.55, 20.4, 2.3, 3.87, GF, [0.1, 0.86, 1], [CORT, PERS, CORT]);
  ventana('frente', 20.8, 21.75, 2.6, 3.8, GF, { vidrio: 0xb9bcbb, marco: 0x8d8c88, grosor: 0.05 });
  repisa('frente', 20.75, 21.8, 2.6, GF);
  ventana('frente', 22.95, 24.2, 2.6, 3.8, GF, { vidrio: NEGRO, marco: MARCO, nx: 2 });
  repisa('frente', 22.9, 24.3, 2.6, GF);

  // address plates, downpipes, joint
  aviso('frente', 3.75, 4.2, 3.3, 3.58, GF - 0.03, 'CL 86', { fondo: 0x2c6b4a, tinta: 0xffffff });
  pano('frente', 4.24, 4.36, 3.3, 3.58, GF - 0.03, 'liso', 0x9a2f4a);
  pano('frente', 17.12, 17.42, 3.2, 3.55, GF - 0.03, 'liso', 0xb8a765);
  caja(1.25, 1.31, 0, 4, GF - 0.06, GF + 0.01, 'metal', 0xd2cdc4);
  caja(11.98, 12.04, 0, 4, GF - 0.05, GF + 0.01, 'metal', 0x6b4335);
  pano('frente', 12.0, 12.04, 4, 9.7, UF - 0.015, 'liso', 0x6e4030);
  pano('frente', 11.35, 11.65, 4.65, 4.9, UF - 0.02, 'metal', 0x6d6a5c);

  // globe lamps
  for (const x of [3.1, 26.1]) {
    caja(x - 0.05, x + 0.05, 3.0, 3.35, GF - 0.2, GF + 0.02, 'metal', 0xe0ddd5);
    losa(x - 0.15, x + 0.15, 3.35, 3.65, GF - 0.35, GF - 0.05, 'liso', 0xf3f0e6);
  }

  // ---------- ENTRANCE ----------
  pano('frente', 14.25, 14.8, 1.4, 4, GF - 0.02, 'concreto', 0x393633);
  pano('der', GF, 2.6, 1.4, 4, 14.82, 'concreto', 0x393633);
  pano('frente', 14.8, 17.05, 1.4, 4, 2.58, 'liso', 0x48423d);
  ventana('frente', 14.95, 16.0, 1.42, 3.7, 2.57, { vidrio: 0x2c2e30, marco: 0xb5b3ae, nx: 6, ny: 2, grosor: 0.04 });
  ventana('frente', 16.0, 17.0, 1.42, 3.7, 2.57, { vidrio: 0x2c2e30, marco: 0xb5b3ae, nx: 6, ny: 2, grosor: 0.04 });
  // canopy with lettering
  losa(12.2, 17.4, 4.0, 4.62, -1.2, 1.0, 'liso', 0xd8d5cb, 0xe6e3da);
  aviso('frente', 12.3, 17.3, 4.05, 4.57, -1.22, 'EDIFICIO  ACERO', { fondo: 0xd8d5cb, tinta: 0x8f7440 });
  // steps
  for (let i = 0; i < 7; i++) {
    const z0 = -1.4 + i * 0.435;
    caja(14.6, 17.1, 0, 0.2 * (i + 1), z0, GF, 'concreto', i % 2 ? 0xa9a292 : 0xb5ae9d);
    pano('frente', 14.6, 17.1, 0.2 * i + 0.01, 0.2 * i + 0.13, z0 - 0.01, 'concreto', 0x6b6253);
  }
  // sloping white side walls with brick caps
  for (const x of [14.32, 17.1]) {
    const x1 = x + 0.28, za = -1.45, zb = GF, ya = 0.65, yb = 2.3;
    for (const q of [x, x1]) cuad([q, 0, za], [q, 0, zb], [q, yb, zb], [q, ya, za], 'liso', BLANCO);
    cuad([x, 0, za], [x1, 0, za], [x1, ya, za], [x, ya, za], 'liso', BLANCO);
    const c0 = x - 0.03, c1 = x1 + 0.03;
    cuad([c0, ya + 0.12, za], [c1, ya + 0.12, za], [c1, yb + 0.12, zb], [c0, yb + 0.12, zb], 'ladrillo', LAD2);
    for (const q of [c0, c1]) cuad([q, ya, za], [q, yb, zb], [q, yb + 0.12, zb], [q, ya + 0.12, za], 'ladrillo', LAD2);
    cuad([c0, ya, za - 0.01], [c1, ya, za - 0.01], [c1, ya + 0.12, za - 0.01], [c0, ya + 0.12, za - 0.01], 'ladrillo', LAD2);
  }

  // ---------- SEMI-BASEMENT STRIP ----------
  function zocalo(cara, a0, a1, p, n) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, 0.4, 0.98, p + s * 0.02, 'liso', BLANCO);
    rejilla(a0, a1, 0.46, 0.94, n, 1, (b0, b1, y0, y1) => {
      ventana(cara, b0, b1, y0, y1, p + s * 0.02, { vidrio: 0x2d3234, marco: 0x55534e, nx: 6, grosor: 0.03, saliente: 0.03 });
    }, { margenX: 0.2, margenY: 0 });
  }
  zocalo('frente', 1.5, 14.2, GF, 5);
  zocalo('frente', 17.5, 27.6, GF, 4);
  zocalo('izq', 2.0, 16.4, GL, 5);

  // ---------- LEFT SIDE ----------
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 8.05 : 5.25, y1 = f ? 9.62 : 6.82;
    vent('izq', 4.75, 7.3, y0, y1, UL, [0.18, 0.84, 1], [CORT]);
    vent('izq', 7.65, 10.05, y0, y1, UL, [0.14, 0.86, 1], [CORT]);
    vent('izq', 10.45, 16.5, y0, y1, UL, [0.08, 0.32, 0.4, 0.66, 0.74, 1], [CORT]);
  }
  ventana('izq', 2.3, 4.3, 2.3, 3.87, GL, { vidrio: NEGRO, marco: MARCO, nx: 7, ny: 3, grosor: 0.04 });
  ventana('izq', 4.3, 6.2, 2.3, 3.87, GL, { vidrio: NEGRO, marco: MARCO, nx: 7, ny: 3, grosor: 0.04 });
  repisa('izq', 2.2, 6.3, 2.3, GL);
  ventana('izq', 7.4, 9.9, 2.3, 3.87, GL, { vidrio: GRIS, marco: MARCO, nx: 7, ny: 2, grosor: 0.04 });
  repisa('izq', 7.3, 10, 2.3, GL);
  ventana('izq', 11.6, 15.4, 2.3, 3.87, GL, { vidrio: GRIS, marco: MARCO, nx: 10, ny: 2, grosor: 0.04 });
  repisa('izq', 11.5, 15.5, 2.3, GL);
  caja(GL - 0.18, GL + 0.02, 3.1, 3.4, 6.75, 6.95, 'liso', 0xeeeadf);

  // ---------- RIGHT SIDE (blank front part, windows behind the step) ----------
  for (let f = 0; f < 3; f++) {
    const y0 = [2.3, 5.25, 8.05][f], y1 = [3.87, 6.82, 9.62][f], p = f ? 31.2 : 30.9;
    for (let i = 0; i < 4; i++) {
      const a = 6.8 + i * 2.55;
      vent('der', a, a + 2.25, y0, y1, p, [0.3, 0.7, 1], i % 2 ? [CORT, PERS, GRIS] : [CORT]);
    }
  }

  // ---------- BACK AND LIGHT WELL ----------
  for (let f = 0; f < 3; f++) {
    const y0 = [2.3, 5.25, 8.05][f], y1 = [3.87, 6.82, 9.62][f];
    for (const a of [1.8, 5.4, 9.0]) vent('fondo', a, a + 2.6, y0, y1, 16.8, [0.5, 1], [GRIS, CORT]);
    for (const a of [18.2, 21.4, 24.6, 27.7]) vent('fondo', a, a + 2.4, y0, y1, 17.1, [0.5, 1], [CORT, GRIS]);
    ventana('fondo', 13.4, 16, y0, y1, 12.5, { vidrio: GRIS, marco: MARCO, nx: 3 });
    ventana('der', 13.6, 15.4, y0, y1, 12.4, { vidrio: GRIS, marco: MARCO, nx: 2 });
    ventana('izq', 13.6, 15.4, y0, y1, 17, { vidrio: GRIS, marco: MARCO, nx: 2 });
  }

  // ---------- GLAZED ROOFTOP ----------
  const Y = 11.18, H1 = 12.55, H2 = 12.35, AF = 0.5, AL = 0.16, AR = 29.1, AR2 = 31.45;
  caja(AL, 14, Y, H1, AF, 12.5, 'metal', OSC);
  caja(AL, 12.4, Y, H1, 12.5, 16.7, 'metal', OSC);
  caja(14, AR, Y, H2, AF, 12.5, 'metal', OSC);
  caja(17, AR2, Y, H2, 12.5, 17.0, 'liso', BLANCO);
  caja(AR, AR2, Y, H2, 6.2, 12.5, 'liso', BLANCO);

  const PAN = 0xbdb9a6, PAN2 = 0xa3a69f, CAFE = 0x5d4a43;
  function galeria(cara, a0, a1, n, top, p, nx, marron) {
    const w = (a1 - a0) / n, s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const b0 = a0 + i * w, b1 = b0 + w;
      const v = i < marron ? CAFE : (i % 2 ? PAN2 : PAN);
      ventana(cara, b0 + 0.06, b1 - 0.06, Y + 0.04, top - 0.12, p, { vidrio: v, marco: OSC, nx: nx, grosor: 0.06, saliente: 0.05 });
      // low horizontal rail
      pano(cara, b0 + 0.1, b1 - 0.1, Y + 0.34, Y + 0.38, p + s * 0.06, 'metal', 0x4a4541);
    }
  }
  galeria('frente', AL, 14, 4, H1, AF, 5, 0);
  galeria('frente', 14, AR, 5, H2, AF, 3, 1);
  galeria('izq', AF, 16.7, 6, H1, AL, 4, 0);
  galeria('der', AF, 6.2, 2, H2, AR, 3, 0);
  for (let i = 0; i < 4; i++) {
    const a = 6.5 + i * 2.6;
    ventana('der', a, a + 2.35, Y + 0.3, H2 - 0.2, AR2, { vidrio: GRIS, marco: MARCO, nx: 3 });
  }
  for (const a of [18.2, 21.4, 24.6, 27.7]) ventana('fondo', a, a + 2.4, Y + 0.3, H2 - 0.2, 17.0, { vidrio: GRIS, marco: MARCO, nx: 2 });
  for (const a of [1.8, 5.4, 9.0]) ventana('fondo', a, a + 2.6, Y + 0.2, H1 - 0.2, 16.7, { vidrio: PAN2, marco: OSC, nx: 3 });

  // roof surfaces: flat deck and a glazed strip behind the front and left edges
  const R = 0x8f8d87;
  techo(3.4, 14, 3.6, 12.5, H1 + 0.02, 'concreto', R);
  techo(3.4, 12.4, 12.5, 16.7, H1 + 0.02, 'concreto', R);
  techo(14, AR, 3.6, 12.5, H2 + 0.02, 'concreto', R);
  techo(17, AR2, 12.5, 17.0, H2 + 0.02, 'concreto', R);
  techo(AR, AR2, 6.2, 12.5, H2 + 0.02, 'concreto', R);
  techo(AL + 0.08, 14, AF + 0.08, 3.6, H1 + 0.02, 'vidrio', 0xa9aca4);
  techo(AL + 0.08, 3.4, 3.6, 16.7, H1 + 0.02, 'vidrio', 0xa9aca4);
  techo(14, AR - 0.08, AF + 0.08, 3.6, H2 + 0.02, 'vidrio', 0xa9aca4);
  for (let i = 0; i <= 8; i++) {
    const x = AL + 0.05 + i * 1.71;
    caja(x, x + 0.07, H1 - 0.02, H1 + 0.08, AF, 3.6, 'metal', OSC);
  }
  for (let i = 1; i <= 9; i++) {
    const x = 14 + i * 1.66;
    caja(x, x + 0.07, H2 - 0.02, H2 + 0.08, AF, 3.6, 'metal', OSC);
  }
  for (let i = 0; i < 8; i++) {
    const z = 3.6 + i * 1.8;
    caja(AL, 3.4, H1 - 0.02, H1 + 0.08, z, z + 0.07, 'metal', OSC);
  }
}
