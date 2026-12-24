export const medidas = { ancho: 53.6, fondo: 37.1, alto: 45.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x7b6a55, TORRE = 0x837059, BANDA = 0x89765f, PANEL = 0xa5937d;
  const BLANCO = 0xe2e2e4, REJA = 0xb9b8c0, NEGRO = 0x1c1d20;
  const VID = [0x8fa6b8, 0x5f7186, 0xa9b8c2, 0x46566c, 0x7d95a8, 0xb4bfc4, 0x6b8094];
  const tono = (n) => VID[((n % 7) + 7) % 7];
  const F = 2.6;
  const wy0 = (k) => 9.7 + F * k;
  const wy1 = (k) => 11.2 + F * k;

  // ---------- Street-level podium ----------
  const ZF = 1.4, ZR = 1.55, XL = 3.45, XR = 53.15, HP = 6.5, HG = 2.7;
  caja(XL, XR, 0, HG + 0.1, ZR, 2.0, 'concreto', 0x5d5143);
  caja(XL, XR, HG, HP, ZF, 1.75, 'concreto', MURO);
  // slanted side walls, back wall and terrace
  cuad([XR, 0, ZF], [49.1, 0, 21.1], [49.1, HP, 21.1], [XR, HP, ZF], 'concreto', MURO);
  cuad([XL, 0, ZF], [0.1, 0, 20.3], [0.1, HP, 20.3], [XL, HP, ZF], 'concreto', MURO);
  cuad([0.1, 0, 20.3], [49.1, 0, 21.1], [49.1, HP, 21.1], [0.1, HP, 20.3], 'concreto', MURO);
  cuad([XL, 5.8, ZF + 0.1], [XR, 5.8, ZF + 0.1], [49.1, 5.8, 21.1], [0.1, 5.8, 20.3], 'concreto', 0x8c8478);
  // construction joint line
  pano('frente', XL, XR, 5.52, 5.56, ZF - 0.01, 'liso', 0x9b8a73);

  // pillars between the openings
  const pilares = [[XL, 3.7], [8.1, 8.5], [14.7, 15.3], [22.4, 22.9], [30.0, 30.5],
                   [37.6, 38.1], [45.2, 45.7], [48.0, 48.2], [52.8, XR]];
  pilares.forEach((q) => caja(q[0], q[1], 0, HG, ZF, ZR + 0.05, 'concreto', MURO));
  // walls below the windows
  [[3.7, 6.5], [10.2, 14.7], [48.2, 52.8]].forEach((q) =>
    caja(q[0], q[1], 0, 0.88, ZF, ZR + 0.05, 'concreto', MURO));

  // slatted metal leaf
  function hoja(a0, a1, n) {
    caja(a0 + 0.025, a1 - 0.025, 0.06, HG - 0.06, ZR - 0.09, ZR + 0.02, 'liso', REJA);
    const m = 0.2, paso = (a1 - a0 - 2 * m) / n;
    for (let i = 0; i < n; i++) {
      const c = a0 + m + paso * (i + 0.5);
      pano('frente', c - 0.032, c + 0.032, 0.3, HG - 0.28, ZR - 0.1, 'liso', NEGRO);
    }
    pano('frente', a0 + 0.1, a1 - 0.1, HG - 0.22, HG - 0.19, ZR - 0.1, 'liso', 0x94939c);
    pano('frente', a0 + 0.1, a1 - 0.1, 0.19, 0.22, ZR - 0.1, 'liso', 0x94939c);
  }
  // four garage gates of three leaves
  [15.3, 22.9, 30.5, 38.1].forEach((x) => {
    pano('frente', x, x + 7.1, 0, HG, ZR - 0.01, 'liso', NEGRO);
    for (let i = 0; i < 3; i++) hoja(x + i * 7.1 / 3, x + (i + 1) * 7.1 / 3, 8);
  });
  // pedestrian gate, right side
  pano('frente', 45.7, 48.0, 0, HG, ZR - 0.01, 'liso', NEGRO);
  hoja(45.7, 46.85, 4);
  hoja(46.85, 48.0, 4);

  // right window, dark, three panes, with inner bars
  ventana('frente', 48.2, 52.8, 0.88, HG, ZR - 0.04, { vidrio: 0x20262c, marco: BLANCO, grosor: 0.1, saliente: 0.1, nx: 3, ny: 1 });
  for (let i = 1; i < 30; i++) {
    const x = 48.2 + i * 4.6 / 30;
    pano('frente', x - 0.008, x + 0.008, 0.98, HG - 0.1, ZR - 0.055, 'liso', 0x0d0f11);
  }

  // diamond grille
  function rombos(a0, a1, y0, y1, p) {
    const w = a1 - a0, h = y1 - y0, s = 0.3, g = 0.013;
    for (let c = -h + s / 2; c < w; c += s) {
      const t0 = Math.max(0, -c), t1 = Math.min(h, w - c);
      if (t1 - t0 < 0.08) continue;
      const u0 = c + t0, u1 = c + t1;
      cuad([a0 + u0, y0 + t0, p], [a0 + u0, y0 + t0 + 2 * g, p], [a0 + u1, y0 + t1, p], [a0 + u1, y0 + t1 - 2 * g, p], 'liso', 0xc9c9cb);
      cuad([a1 - u0, y0 + t0, p], [a1 - u0, y0 + t0 + 2 * g, p], [a1 - u1, y0 + t1, p], [a1 - u1, y0 + t1 - 2 * g, p], 'liso', 0xc9c9cb);
    }
  }
  // left windows
  ventana('frente', 3.7, 6.5, 0.88, HG, ZR - 0.04, { vidrio: 0x59636a, marco: BLANCO, grosor: 0.08, saliente: 0.09, nx: 3, ny: 1 });
  for (let i = 0; i < 4; i++) pano('frente', 3.78, 6.42, 0.98 + i * 0.11, 1.03 + i * 0.11, ZR - 0.07, 'liso', BLANCO);
  rombos(3.78, 6.42, 1.42, HG - 0.08, ZR - 0.06);
  // two entrance doors
  [[6.6, 8.1], [8.5, 10.1]].forEach((q) => {
    ventana('frente', q[0], q[1], 0.04, HG, ZR - 0.04, { vidrio: 0x343c42, marco: BLANCO, grosor: 0.11, saliente: 0.1, nx: 2, ny: 1 });
    pano('frente', q[0] + 0.1, q[1] - 0.1, 0.12, 0.34, ZR - 0.07, 'liso', BLANCO);
    pano('frente', q[0] + 0.1, q[1] - 0.1, 0.95, 1.05, ZR - 0.07, 'liso', BLANCO);
    rombos(q[0] + 0.12, q[1] - 0.12, 0.36, HG - 0.12, ZR - 0.06);
  });
  caja(6.5, 6.6, 0, HG, ZF, ZR + 0.05, 'concreto', MURO);
  caja(10.1, 10.2, 0, HG, ZF, ZR + 0.05, 'concreto', MURO);
  // lobby window with orange blinds
  [0x2c3338, 0x8f5636, 0x9a5c39].forEach((c, i) =>
    ventana('frente', 10.2 + i * 1.5, 11.7 + i * 1.5, 0.88, HG, ZR - 0.04, { vidrio: c, marco: BLANCO, grosor: 0.06, saliente: 0.09 }));
  rombos(10.28, 14.62, 0.96, HG - 0.08, ZR - 0.06);

  // wall lamps, address plate, intercom
  [3.9, 8.3, 15.0, 22.65, 30.25, 37.85, 45.45].forEach((x) => {
    caja(x - 0.06, x + 0.06, 2.8, 3.1, ZF - 0.13, ZF + 0.02, 'metal', 0xd9d9d6);
  });
  caja(15.35, 15.75, 2.82, 3.0, ZF - 0.03, ZF + 0.02, 'liso', 0x1f6b4a);
  caja(45.38, 45.52, 1.35, 1.6, ZF - 0.04, ZF + 0.02, 'liso', 0xd0d0d0);

  // electric fence on top of the wall
  for (let i = 0; i <= 10; i++) {
    const x = 3.8 + i * 4.9;
    caja(x - 0.02, x + 0.02, HP - 0.05, HP + 0.95, 1.55, 1.59, 'metal', 0xb5b5b0);
  }
  for (let j = 0; j < 4; j++)
    caja(3.8, 52.8, HP + 0.25 + j * 0.2, HP + 0.258 + j * 0.2, 1.565, 1.573, 'metal', 0x9a9a98);

  // ---------- Tower: volumes ----------
  const ZT = 10.8, ZE = 12.3, ZB = 20.6, HE = 40.0;
  caja(8.25, 39.25, 0, 42.8, ZT, ZB, 'concreto', TORRE);       // main slab
  caja(39.25, 43.0, 0, HE, ZE, ZB, 'concreto', TORRE);         // recessed right end
  caja(4.5, 8.25, 0, HE, ZE, ZB, 'concreto', TORRE);           // recessed left end
  caja(14, 35, 0, HE, ZB, 29.1, 'concreto', TORRE);            // connecting core
  caja(10.1, 42.45, 0, HE, 29.0, 36.8, 'concreto', TORRE);     // rear block

  // window with narrow white-framed casements at its ends
  function hueco(cara, a0, a1, y0, y1, p, nx, izq, der, n) {
    const s = 0.42, out = (cara === 'frente') ? -1 : 1;
    const b0 = izq ? a0 + s : a0, b1 = der ? a1 - s : a1;
    ventana(cara, b0, b1, y0, y1, p, { vidrio: tono(n), marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1 });
    const hojita = (c0) => {
      pano(cara, c0, c0 + s, y0, y1, p + out * 0.025, 'liso', BLANCO);
      pano(cara, c0 + 0.08, c0 + s - 0.08, y0 + 0.08, y1 - 0.08, p + out * 0.045, 'vidrio', tono(n + 3));
    };
    if (izq) hojita(a0);
    if (der) hojita(a1 - s);
  }

  // ---------- Main facade, row by row ----------
  const CX = 23.75;
  for (let k = -1; k <= 12; k++) {
    const y0 = wy0(k), y1 = wy1(k);
    caja(8.0, 39.5, y0 - 1.1, y0, 10.5, ZB + 0.02, 'concreto', BANDA);
    hueco('frente', CX - 15.4, CX - 12.2, y0, y1, ZT, 1, false, true, k * 3 + 1);
    pano('frente', CX - 12.2, CX - 11.0, y0, y1, ZT - 0.02, 'liso', PANEL);
    hueco('frente', CX - 11.0, CX - 7.75, y0, y1, ZT, 1, true, false, k * 5 + 2);
    hueco('frente', CX - 7.6, CX - 0.12, y0, y1, ZT, 2, true, true, k * 2 + 4);
    hueco('frente', CX + 0.12, CX + 7.6, y0, y1, ZT, 2, true, true, k * 4 + 5);
    hueco('frente', CX + 7.75, CX + 11.0, y0, y1, ZT, 1, false, true, k * 3 + 6);
    pano('frente', CX + 11.0, CX + 12.2, y0, y1, ZT - 0.02, 'liso', PANEL);
    hueco('frente', CX + 12.2, CX + 15.4, y0, y1, ZT, 1, true, false, k * 5 + 3);
    // corner windows returning on the sides
    ventana('der', 10.88, 12.1, y0, y1, 39.25, { vidrio: tono(k + 2), marco: BLANCO, grosor: 0.07, saliente: 0.05, nx: 2 });
    ventana('izq', 10.88, 12.1, y0, y1, 8.25, { vidrio: tono(k + 4), marco: BLANCO, grosor: 0.07, saliente: 0.05, nx: 2 });
  }
  // roof parapet of the main slab
  caja(8.0, 39.5, 42.4, 43.5, 10.5, 10.85, 'concreto', BANDA);
  caja(8.0, 8.3, 42.4, 43.5, 10.85, ZB + 0.02, 'concreto', BANDA);
  caja(39.2, 39.5, 42.4, 43.5, 10.85, ZB + 0.02, 'concreto', BANDA);
  caja(8.3, 39.2, 42.4, 43.5, ZB - 0.28, ZB + 0.02, 'concreto', BANDA);
  techo(8.3, 39.2, 10.85, ZB - 0.28, 42.83, 'concreto', 0x8f8a82);

  // ---------- Recessed ends ----------
  for (let k = -1; k <= 10; k++) {
    const y0 = wy0(k), y1 = wy1(k);
    caja(40.5, 43.12, y0 - 1.1, y0, 12.1, 12.95, 'concreto', BANDA);
    caja(4.38, 7.0, y0 - 1.1, y0, 12.1, 12.95, 'concreto', BANDA);
    hueco('frente', 40.55, 42.95, y0, y1, ZE, 1, true, false, k * 3 + 2);
    hueco('frente', 4.55, 6.95, y0, y1, ZE, 1, false, true, k * 5 + 1);
    ventana('der', 12.36, 12.9, y0, y1, 43.0, { vidrio: tono(k), marco: BLANCO, grosor: 0.06, saliente: 0.05 });
    ventana('izq', 12.36, 12.9, y0, y1, 4.5, { vidrio: tono(k + 1), marco: BLANCO, grosor: 0.06, saliente: 0.05 });
    // small service windows on the inner court
    ventana('fondo', 37.4, 38.6, y0 + 0.4, y1, ZB + 0.02, { vidrio: tono(k + 3), marco: BLANCO, grosor: 0.06 });
    ventana('fondo', 9.4, 10.6, y0 + 0.4, y1, ZB + 0.02, { vidrio: tono(k + 5), marco: BLANCO, grosor: 0.06 });
  }
  techo(39.52, 42.98, ZE + 0.02, ZB - 0.02, HE + 0.02, 'concreto', 0x8f8a82);
  techo(4.52, 7.98, ZE + 0.02, ZB - 0.02, HE + 0.02, 'concreto', 0x8f8a82);
  baranda('frente', 39.55, 42.9, HE, 12.4, { alto: 0.9, color: 0xd5d5d5, cada: 0.6 });
  baranda('frente', 4.6, 7.95, HE, 12.4, { alto: 0.9, color: 0xd5d5d5, cada: 0.6 });

  // ---------- Rear block ----------
  const CB = 26.275;
  for (let k = -3; k <= 10; k++) {
    const y0 = wy0(k), y1 = wy1(k);
    caja(9.95, 42.6, y0 - 1.1, y0, 33.0, 37.0, 'concreto', BANDA);
    [[-15.8, -12.4, 1], [-11.0, -7.75, 1], [-7.6, -0.12, 3], [0.12, 7.6, 3], [7.75, 11.0, 1], [12.4, 15.8, 1]].forEach((q, i) =>
      ventana('fondo', CB + q[0], CB + q[1], y0, y1, 36.8, { vidrio: tono(k * 3 + i), marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: q[2] }));
    ventana('der', 33.3, 36.6, y0, y1, 42.45, { vidrio: tono(k + 1), marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 2 });
    ventana('izq', 33.3, 36.6, y0, y1, 10.1, { vidrio: tono(k + 6), marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 2 });
    // small bathroom windows on the strip seen from the street
    ventana('frente', 40.3, 41.3, y0 + 0.75, y1 - 0.1, 29.0, { vidrio: 0x55636f, marco: BLANCO, grosor: 0.06 });
    ventana('frente', 11.2, 12.2, y0 + 0.75, y1 - 0.1, 29.0, { vidrio: 0x55636f, marco: BLANCO, grosor: 0.06 });
  }
  caja(9.95, 42.6, 37.2, 38.3, 33.0, 37.0, 'concreto', BANDA);
  // rear roof and parapet
  techo(10.35, 42.2, 29.25, 36.55, HE + 0.02, 'concreto', 0x8f8a82);
  caja(10.1, 42.45, HE - 0.05, HE + 0.6, 29.0, 29.2, 'concreto', BANDA);
  caja(10.1, 42.45, HE - 0.05, HE + 0.6, 36.6, 36.8, 'concreto', BANDA);
  caja(10.1, 10.3, HE - 0.05, HE + 0.6, 29.2, 36.6, 'concreto', BANDA);
  caja(42.25, 42.45, HE - 0.05, HE + 0.6, 29.2, 36.6, 'concreto', BANDA);

  // ---------- Rooftop machine room ----------
  caja(19.5, 28.0, 42.7, 45.6, 14.5, 19.5, 'concreto', TORRE);
  caja(19.35, 28.15, 45.55, 45.8, 14.35, 19.65, 'concreto', BANDA);
  pano('frente', 21.0, 21.9, 42.85, 44.9, 14.48, 'metal', 0x77777a);
  pano('frente', 24.0, 26.5, 44.1, 44.9, 14.48, 'metal', 0x55585c);
}
