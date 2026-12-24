export const medidas = { ancho: 15.9, fondo: 7.0, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xc9c7bf, SUCIO = 0x9b978c, GRIS = 0x565b66, NEGRO = 0x1b1b1e;
  const LAD = 0xa8674a, CEM = 0x8b877d, NAR = 0xd9622b;
  const X0 = 0.1, XM = 8.5, XR = 15.75, ZB = 6.8;
  const EAVE = 3.1, TOP = 4.0;

  // ---------- massing ----------
  caja(X0, XM, 0, EAVE, 0, ZB, 'concreto', BL);
  caja(XM, 15.2, 0, EAVE, 3.5, ZB, 'concreto', BL);

  // tall brick party wall at the back with cement coping
  caja(X0, 15.55, 0, 4.9, ZB, 7, 'ladrillo', LAD);
  caja(X0, 15.55, 4.9, 5.02, ZB - 0.05, 7, 'concreto', CEM);
  pano('frente', X0, 5.2, 3.9, 4.6, ZB - 0.02, 'liso', 0x9c4430);
  caja(15.55, 15.85, 0, 5.02, 6.7, 7, 'concreto', 0xd2d0c9);

  // ---------- corrugated roofs ----------
  const tonos = [0x9d9b94, 0x8b8982, 0xaaa79f, 0x7d7a73, 0xb8b6af];
  const corrugado = (xa, xb, za, zb, ya, yb, filas, claro) => {
    const n = Math.round((xb - xa) / 0.3), w = (xb - xa) / n;
    for (let r = 0; r < filas; r++) {
      const t0 = r / filas, t1 = (r + 1) / filas;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y0 = ya + (yb - ya) * t0 + 0.03, y1 = ya + (yb - ya) * t1;
      for (let i = 0; i < n; i++) {
        const a = xa + i * w, m = a + w / 2, b = a + w;
        const k = Math.floor(i / 3) * 7 + r * 3;
        const c = claro && k % 3 === 0 ? 0xd3d3cf : tonos[k % 5];
        cuad([a, y0, z0], [m, y0 + 0.06, z0], [m, y1 + 0.06, z1], [a, y1, z1], 'metal', c);
        cuad([m, y0 + 0.06, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.06, z1], 'metal', c);
      }
    }
  };
  corrugado(X0, 8.6, -0.25, ZB, EAVE - 0.02, TOP, 3, false);
  corrugado(8.6, 15.65, 3.25, ZB, EAVE - 0.02, TOP, 2, true);

  // gable infills under the roof slopes
  cuad([X0 + 0.02, EAVE, 0], [X0 + 0.02, EAVE, ZB], [X0 + 0.02, TOP, ZB], [X0 + 0.02, 3.55, 3.4], 'ladrillo', LAD);
  cuad([XM, EAVE, 0], [XM, EAVE, ZB], [XM, TOP, ZB], [XM, 3.55, 3.4], 'concreto', SUCIO);
  cuad([15.6, EAVE, 3.5], [15.6, EAVE, ZB], [15.6, TOP, ZB], [15.6, 3.55, 5.15], 'ladrillo', LAD);

  // eave timbers
  caja(X0, XM, 3.0, 3.1, -0.12, 0, 'liso', 0x5a4a3c);
  caja(XM, 15.2, 3.0, 3.1, 3.38, 3.5, 'liso', 0x5a4a3c);

  // ---------- left half of the main facade (z = 0) ----------
  // weathered plinth and worn upper band
  pano('frente', X0, XM, 0, 0.3, -0.01, 'concreto', 0x77736a);
  pano('frente', X0, XM, 2.62, 3.0, -0.01, 'concreto', 0x7f7a70);
  // dark gaps under the eave
  for (let i = 0; i < 4; i++) {
    const a = 0.4 + i * 2.05;
    pano('frente', a, a + 1.6, 2.76, 2.98, -0.03, 'vidrio', 0x20262b);
  }
  // piers
  [[X0, 0.24], [4.05, 4.35], [8.22, 8.5]].forEach(p =>
    caja(p[0], p[1], 0, 3.0, -0.1, 0, 'concreto', 0xaaa69b));

  // hanging green banner
  aviso('frente', 0.28, 1.12, 2.0, 2.6, -0.06, 'MUEBLES', {fondo: 0x3f7d45, tinta: 0xf2f2e6});
  aviso('frente', 0.28, 1.12, 1.0, 2.0, -0.06, 'VENTA DE MUEBLES', {fondo: 0xa9bf8c, tinta: 0x2f6b3a});

  // hand-painted "Fabricamos" panel
  pano('frente', 1.2, 3.98, 0.25, 2.62, -0.02, 'liso', 0xe4e3de);
  [['Fabricamos', 0x2b7fae], ['BASECAMAS', 0x7a2438], ['COLCHONES', 0x2b78a8],
   ['ESPALDARES', 0x54305f], ['COMEDORES', 0xc4342f]].forEach((l, i) => {
    const y1 = 2.55 - i * 0.42;
    aviso('frente', 1.28, 3.9, y1 - 0.41, y1, -0.04, l[0], {fondo: 0xe4e3de, tinta: l[1]});
  });

  // blue mural and wide green banner
  pano('frente', 4.35, 8.22, 0.3, 1.85, -0.02, 'liso', 0x5f8db3);
  for (let i = 0; i < 6; i++) {
    const a = 4.45 + i * 0.6;
    cuad([a, 0.45, -0.035], [a + 0.32, 0.4, -0.035], [a + 0.62, 1.2 + (i % 3) * 0.15, -0.035],
      [a + 0.2, 1.05 + (i % 2) * 0.3, -0.035], 'liso', [0x2f5f94, 0xa9c3d3, 0x7c8f92][i % 3]);
  }
  aviso('frente', 5.4, 7.9, 1.45, 1.82, -0.05, 'MUEBLES', {fondo: 0x5f8db3, tinta: 0x23456f});
  aviso('frente', 4.45, 5.4, 1.9, 2.65, -0.06, 'MUEBLES', {fondo: 0x3f7d45, tinta: 0xf2f2e6});
  aviso('frente', 5.4, 7.95, 1.9, 2.65, -0.06, 'VENTA DE MUEBLES', {fondo: 0xb9cba4, tinta: 0x2f6b3a});

  // return wall between both halves
  pano('der', 0, 3.5, 0, 0.35, XM + 0.01, 'concreto', 0x77736a);
  aviso('der', 0.6, 2.9, 0.8, 1.8, XM + 0.02, 'MUEBLES', {fondo: 0xc3c0b6, tinta: 0x4a5a70});

  // ---------- right half of the main facade (z = 3.5) ----------
  const F = 3.5;
  for (let i = 0; i < 3; i++) {
    const a = 8.7 + i * 2.15;
    pano('frente', a, a + 1.95, 2.72, 2.98, F - 0.03, 'vidrio', 0x1d2226);
  }
  ventana('frente', 8.72, 9.42, 0.95, 2.15, F, {vidrio: 0x2b3438, marco: 0xb9b6ad, nx: 2, ny: 2});
  pano('frente', 8.6, 9.5, 0.05, 0.85, F - 0.02, 'liso', 0xa7a59f);

  // whitish metal door
  caja(9.6, 10.85, 0, 2.2, F - 0.07, F, 'metal', 0x8d877d);
  pano('frente', 9.68, 10.2, 0.05, 2.12, F - 0.09, 'metal', 0xcfc8bc);
  pano('frente', 10.25, 10.77, 0.05, 2.12, F - 0.09, 'metal', 0xc4bbae);
  ventana('frente', 9.6, 10.85, 2.24, 2.65, F, {vidrio: 0x2b3438, marco: 0x8d877d, nx: 3});

  // sagging red tarpaulin above the door
  for (let i = 0; i < 6; i++) {
    const a = 9.45 + i * 0.45, b = a + 0.45;
    const h = [2.42, 2.3, 2.36, 2.2, 2.32, 2.4, 2.25];
    const c = i % 2 ? 0xd2452a : 0xe0553a;
    cuad([a, 2.88, F], [b, 2.88, F], [b, h[i + 1] + 0.2, F - 0.32], [a, h[i] + 0.2, F - 0.32], 'liso', c);
    cuad([a, h[i] + 0.2, F - 0.32], [b, h[i + 1] + 0.2, F - 0.32], [b, h[i + 1] - 0.12, F - 0.26],
      [a, h[i] - 0.12, F - 0.26], 'liso', c);
  }

  // black painted wall with white lettering
  pano('frente', 11.0, 15.75, 0, 2.7, F - 0.02, 'liso', NEGRO);
  [['TAPIZAMOS', 1.55, 2.05], ['SUS MUEBLES', 1.05, 1.53], ['y Sofa camas', 0.6, 1.03]].forEach(l =>
    aviso('frente', 11.2, 13.25, l[1], l[2], F - 0.04, l[0], {fondo: NEGRO, tinta: 0xeeeeea}));
  [['Salas', 1.3, 1.72], ['MUEBLES', 0.85, 1.28], ['COMEDORES', 0.42, 0.83]].forEach(l =>
    aviso('frente', 13.5, 15.55, l[1], l[2], F - 0.04, l[0], {fondo: NEGRO, tinta: 0xeeeeea}));

  // orange banner near the corner
  caja(12.95, 15.65, 1.8, 2.95, F - 0.07, F, 'liso', NAR);
  aviso('frente', 12.98, 15.62, 2.5, 2.92, F - 0.09, 'TAPICERIA & FABRICA DE MUEBLES', {fondo: NAR, tinta: 0x3a1c14});
  rejilla(13.0, 15.6, 1.86, 2.46, 4, 1, (a0, a1, y0, y1, i) => {
    pano('frente', a0, a1, y0, y1, F - 0.09, 'liso', [0xd8d2c4, 0xb9472a, 0x4a5a4a, 0xe0b060][i]);
  }, {margenX: 0.08, margenY: 0.05});

  // ---------- grey shopfront on the right side street ----------
  const H = 3.35, HV = 2.3;
  caja(15.2, XR, 0, H, 3.5, 3.85, 'liso', GRIS);
  caja(15.2, XR, 0, HV, 5.0, 5.2, 'liso', GRIS);
  caja(15.2, XR, 0, H, 6.3, 6.8, 'liso', GRIS);
  caja(15.2, XR, HV, H, 3.85, 6.3, 'liso', GRIS);
  caja(15.15, XR + 0.03, H, H + 0.06, 3.5, 6.75, 'concreto', 0x6d7078);

  // recessed openings
  pano('der', 3.85, 5.0, 0, HV, 15.22, 'liso', 0x141416);
  for (let i = 0; i < 9; i++)
    pano('der', 4.45, 4.98, 0.12 + i * 0.24, 0.3 + i * 0.24, 15.24, 'metal', 0x34343a);
  pano('der', 5.2, 6.3, 0, HV, 15.22, 'liso', 0x141416);
  ventana('der', 5.28, 6.22, 0.02, 2.2, 15.24, {vidrio: 0x23292d, marco: 0x2a2a2e, nx: 2});

  // white louvred leaves folded open against the wall
  [[3.55, 3.88], [4.88, 5.22], [6.28, 6.45]].forEach(d => {
    caja(XR, XR + 0.07, 0.05, 2.25, d[0], d[1], 'metal', 0xdcdcda);
    for (let i = 0; i < 12; i++)
      pano('der', d[0] + 0.04, d[1] - 0.04, 0.18 + i * 0.14, 0.23 + i * 0.14, XR + 0.08, 'metal', 0x9fa1a3);
  });

  // orange shop banner
  caja(XR, XR + 0.06, 2.1, 3.22, 5.05, 6.7, 'liso', NAR);
  aviso('der', 5.08, 6.67, 2.78, 3.18, XR + 0.08, 'TAPICERIA & FABRICA DE MUEBLES', {fondo: NAR, tinta: 0x3a1c14});
  rejilla(5.1, 6.65, 2.15, 2.76, 4, 1, (a0, a1, y0, y1, i) => {
    pano('der', a0, a1, y0, y1, XR + 0.08, 'liso', [0x3a3d40, 0xd9d3c6, 0x2f5a3c, 0xc9a070][i]);
  }, {margenX: 0.05, margenY: 0.06});
  // electricity meter box
  caja(XR, XR + 0.08, 1.15, 1.6, 6.5, 6.68, 'metal', 0xa9aaa6);

  // ---------- old armchair used as a rooftop sign ----------
  const SX = 6.1, CU = 0x5b3527;
  caja(SX, SX + 1.0, 3.1, 3.65, 0.3, 1.0, 'liso', CU);
  caja(SX + 0.05, SX + 0.95, 3.6, 4.15, 0.8, 1.05, 'liso', 0x67402f);
  caja(SX, SX + 0.2, 3.6, 3.85, 0.3, 0.95, 'liso', CU);
  caja(SX + 0.8, SX + 1.0, 3.6, 3.85, 0.3, 0.95, 'liso', CU);
  caja(SX + 0.2, SX + 1.15, 3.1, 3.58, 0.18, 0.3, 'liso', 0x2a2523);
  aviso('frente', SX + 0.22, SX + 1.13, 3.2, 3.56, 0.16, 'TAPIZADO DE MUEBLES', {fondo: 0x2a2523, tinta: 0xf0e6d0});

  // ---------- blank party sides ----------
  pano('izq', 0, 6.8, 0, 0.4, X0 - 0.01, 'concreto', 0x77736a);
  for (let i = 0; i < 4; i++)
    caja(X0 - 0.05, X0, 0, EAVE, i * 2.15, i * 2.15 + 0.25, 'concreto', CEM);
}
