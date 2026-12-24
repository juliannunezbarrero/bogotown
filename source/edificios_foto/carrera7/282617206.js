export const medidas = { ancho: 42.2, fondo: 21.0, alto: 35.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5674f, BRICK2 = 0x98593f, CREMA = 0xb9b8a4, ACERO = 0x7e8689, CONC = 0xa09a8e;
  const NEGRO = 0x23262a, VID = 0x5f6f7c, VIDOSC = 0x38434b, MADERA = 0x8f8a80, GRIS = 0x77736d;
  const X0 = 7.6, X1 = 35.4, ZR = 1.7, ZB = 20.9;
  const S = n => 3.8 + 2.9 * (n - 1);
  const bays = [0, 1, 2, 3].map(i => [9.3 + i * 6.39, 9.3 + i * 6.39 + 5.24]);
  const chicos = i => [[bays[i][0], bays[i][0] + 1.95], [bays[i][1] - 1.95, bays[i][1]]];

  // ---------- central tower: core ----------
  caja(X0, X1, 0, 33, ZR, 19.4, 'ladrillo', BRICK);
  caja(8.3, X1, 0, 33, 19.4, ZB, 'ladrillo', BRICK);

  // ---------- front skin with real recesses ----------
  const muro = (y0, y1, ops) => {
    let x = X0;
    for (const o of ops) {
      if (o[0] - x > 0.01) caja(x, o[0], y0, y1, 0, ZR, 'ladrillo', BRICK);
      x = o[1];
    }
    if (X1 - x > 0.01) caja(x, X1, y0, y1, 0, ZR, 'ladrillo', BRICK);
  };
  const dobles = [...chicos(0), ...chicos(1)];
  const largo = [bays[2][0], bays[3][1]];
  const r4der = [...chicos(2), bays[3]];
  const r6 = [bays[0], ...chicos(1), ...chicos(2), ...chicos(3)];
  muro(0, 12.0, bays);
  muro(12.0, 12.6, []);
  muro(12.6, 14.7, [...dobles, ...r4der]);
  muro(14.7, 15.5, dobles);
  muro(15.5, 17.6, [...dobles, largo]);
  muro(17.6, 18.4, []);
  muro(18.4, 20.4, r6);
  muro(20.4, 21.3, []);
  muro(21.3, 26.3, bays);
  muro(26.3, 27.1, []);
  muro(27.1, 32.3, bays);
  muro(32.3, 33, []);

  const cielo = (a, b, y) =>
    cuad([a, y - 0.015, 0.03], [b, y - 0.015, 0.03], [b, y - 0.015, ZR], [a, y - 0.015, ZR], 'liso', CREMA);
  const reja = (a, b, y, z, alto, n) => {
    baranda('frente', a, b, y, z, { alto: alto, color: NEGRO, cada: 1.3 });
    for (let k = 1; k <= n; k++) {
      const h = y + alto * k / (n + 1);
      pano('frente', a, b, h - 0.013, h + 0.013, z, 'metal', NEGRO);
    }
  };

  // ---------- three large balcony floors ----------
  for (let n = 1; n <= 3; n++) {
    const y = S(n);
    bays.forEach((b, i) => {
      const a0 = b[0], a1 = b[1];
      caja(a0, a1, y - 0.28, y + 0.02, -0.12, ZR, 'metal', ACERO);
      caja(a0, a1, y - 0.78, y - 0.28, 0.5, ZR, 'liso', CREMA);
      ventana('frente', a0 + 0.12, a1 - 0.12, y + 0.05, y + (n === 3 ? 2.3 : 2.1), ZR,
        { vidrio: n === 1 ? VIDOSC : VID, marco: NEGRO, grosor: 0.09, nx: 4, ny: 1 });
      reja(a0, a1, y + 0.02, 0.06, 1.0, 6);
      if (n === 1 || (n === 2 && i === 0) || (n === 3 && i === 3)) {
        const w = (a1 - a0 - 0.3) / 4;
        for (let k = 0; k < 4; k++) {
          const px = a0 + 0.15 + k * w;
          caja(px + 0.04, px + w - 0.04, y + 0.02, y + 0.56, 0.14, 0.55, 'liso', MADERA);
          pano('frente', px + 0.04, px + w - 0.04, y + 0.19, y + 0.205, 0.13, 'liso', 0x5d5953);
          pano('frente', px + 0.04, px + w - 0.04, y + 0.37, y + 0.385, 0.13, 'liso', 0x5d5953);
          techo(px + 0.1, px + w - 0.1, 0.18, 0.51, y + 0.575, 'liso', 0x4c6a35);
        }
      }
      if (n === 3) cielo(a0, a1, 12.0);
    });
  }

  // ---------- recessed ground floor ----------
  bays.forEach((b, i) => {
    if (i === 0) {
      pano('frente', b[0] + 3.1, b[1] - 0.1, 0.05, 2.9, ZR - 0.02, 'liso', 0x2a2422);
      ventana('frente', b[0] + 3.2, b[1] - 0.2, 0.1, 2.8, ZR - 0.03, { vidrio: VIDOSC, marco: NEGRO, nx: 2 });
    } else {
      ventana('frente', b[0] + 0.15, b[1] - 0.15, 0.1, 2.95, ZR, { vidrio: 0x2b3338, marco: NEGRO, grosor: 0.09, nx: 4 });
    }
  });

  // ---------- double-height openings with projecting concrete balconies ----------
  dobles.forEach(o => {
    const a0 = o[0], a1 = o[1], y5 = S(5);
    ventana('frente', a0 + 0.08, a1 - 0.08, 12.65, 14.75, ZR, { vidrio: VID, marco: NEGRO, nx: 2 });
    reja(a0, a1, 12.6, 0.12, 0.8, 4);
    caja(a0, a1, y5 - 0.28, y5, -0.65, ZR, 'concreto', CONC);
    caja(a1 - 0.13, a1, y5, y5 + 0.85, -0.65, 0, 'concreto', CONC);
    caja(a0, a0 + 0.13, y5, y5 + 0.3, -0.65, 0, 'concreto', CONC);
    caja(a0, a1, y5, y5 + 0.22, -0.65, -0.53, 'concreto', CONC);
    reja(a0, a1, y5, -0.59, 1.0, 4);
    baranda('izq', -0.6, 0, y5, a0 + 0.05, { alto: 1.0, color: NEGRO, cada: 0.6 });
    ventana('frente', a0 + 0.08, a1 - 0.08, y5 + 0.05, 17.45, ZR, { vidrio: VID, marco: NEGRO, nx: 2 });
    cielo(a0, a1, 17.6);
  });

  // ---------- single-storey openings ----------
  const hueco = (o, y0, y1, nx) => {
    ventana('frente', o[0] + 0.08, o[1] - 0.08, y0 + 0.05, y1 - 0.12, ZR, { vidrio: VID, marco: NEGRO, nx: nx });
    reja(o[0], o[1], y0, 0.12, 0.8, 4);
    cielo(o[0], o[1], y1);
  };
  r4der.forEach((o, i) => hueco(o, 12.6, 14.7, i === 2 ? 4 : 2));
  hueco(largo, 15.5, 17.6, 8);
  caja(27.55, 28.15, 15.5, 17.6, 0.3, ZR, 'concreto', CONC);
  r6.forEach((o, i) => hueco(o, 18.4, 20.4, i === 0 ? 4 : 2));

  // ---------- two tiers of large double-height openings at the top ----------
  [[21.3, 26.3, S(8)], [27.1, 32.3, S(10)]].forEach(t => {
    bays.forEach(b => {
      const a0 = b[0], a1 = b[1], ym = t[2];
      ventana('frente', a0 + 0.1, a1 - 0.1, t[0] + 0.05, ym - 0.45, ZR, { vidrio: VID, marco: NEGRO, nx: 4 });
      reja(a0, a1, t[0], 0.12, 0.85, 4);
      caja(a0, a1, ym - 0.4, ym, 0.2, ZR, 'concreto', 0xb3afa2);
      ventana('frente', a0 + 0.1, a1 - 0.1, ym + 0.05, t[1] - 0.12, ZR, { vidrio: VID, marco: NEGRO, nx: 4 });
      reja(a0, a1, ym, 0.28, 0.95, 4);
      cielo(a0, a1, t[1]);
    });
  });

  // ---------- tower roof ----------
  techo(X0 + 0.25, X1 - 0.25, 0.25, 19.2, 33.02, 'concreto', 0x8c8880);
  caja(X0, X1, 33, 34, 0, 0.25, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, 33, 34, 0.25, 19.4, 'ladrillo', BRICK);
  caja(X1 - 0.25, X1, 33, 34, 0.25, ZB, 'ladrillo', BRICK);
  caja(8.3, X1 - 0.25, 33, 34, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(X0, 8.55, 33, 34, 19.15, 19.4, 'ladrillo', BRICK);
  caja(8.3, 8.55, 33, 34, 19.4, ZB - 0.25, 'ladrillo', BRICK);
  caja(X0, X1, 34, 34.06, 0, 0.27, 'concreto', 0x9a7566);
  caja(17, 25.5, 33, 35.3, 8, 13.5, 'ladrillo', BRICK2);
  caja(16.9, 25.6, 35.3, 35.4, 7.9, 13.6, 'concreto', CONC);
  caja(28, 30, 33, 34.1, 9, 11, 'metal', 0x8f9496);
  // pale joint / downpipe on the right corner
  caja(X1, X1 + 0.09, 0, 33.8, 0.08, 0.2, 'liso', 0xc6a593);

  // ---------- side wings: four floors above a garage ----------
  const ala = (x0, x1, zf, zb, o0, o1, g0, g1) => {
    const zi = zf + 0.4, zg = zf + 2, top = 16.3, H = 3.3;
    caja(x0, x1, H, 15.5, zi, zb, 'ladrillo', BRICK);
    caja(x0, x1, 0, H, zg, zb, 'ladrillo', BRICK);
    // garage opening jambs
    caja(x0, g0, 0, H, zf, zg, 'ladrillo', BRICK);
    caja(g1, x1, 0, H, zf, zg, 'ladrillo', BRICK);
    cuad([g0, H - 0.015, zf + 0.02], [g1, H - 0.015, zf + 0.02], [g1, H - 0.015, zg], [g0, H - 0.015, zg], 'liso', 0x55504b);
    // skin around the windows
    caja(x0, o0, H, top, zf, zi, 'ladrillo', BRICK);
    caja(o1, x1, H, top, zf, zi, 'ladrillo', BRICK);
    caja(o0, o1, H, S(1), zf, zi, 'concreto', CONC);
    for (let n = 1; n <= 4; n++) {
      const y = S(n), yt = y + 2.3;
      caja(o0, o1, yt, n === 4 ? top : S(n + 1), zf, zi, 'ladrillo', BRICK);
      ventana('frente', o0 + 0.03, o1 - 0.03, y + 0.05, yt - 0.03, zi, { vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 4 });
      caja(o0 - 0.08, o1 + 0.08, y - 0.28, y + 0.04, zf - 0.28, zf, 'concreto', CONC);
      caja(o0, o1, y, y + 0.04, zf, zi, 'concreto', CONC);
      reja(o0, o1, y + 0.04, zf - 0.2, 0.95, 5);
      baranda('izq', zf - 0.2, zf, y + 0.04, o0, { alto: 0.95, color: NEGRO, cada: 0.5 });
      baranda('der', zf - 0.2, zf, y + 0.04, o1, { alto: 0.95, color: NEGRO, cada: 0.5 });
    }
    // roof and parapets
    techo(x0, x1, zi, zb, 15.52, 'concreto', 0x8c8880);
    caja(x0, x0 + 0.22, 15.5, top, zi, zb, 'ladrillo', BRICK);
    caja(x1 - 0.22, x1, 15.5, top, zi, zb, 'ladrillo', BRICK);
    caja(x0 + 0.22, x1 - 0.22, 15.5, top, zb - 0.22, zb, 'ladrillo', BRICK);
    caja(x0, x1, top, top + 0.06, zf, zi, 'metal', 0x55585c);
    // rear windows
    for (let n = 1; n <= 4; n++) {
      rejilla(x0 + 0.5, x1 - 0.5, S(n) + 0.8, S(n) + 2.3, 2, 1, (a, b, c, d) =>
        ventana('fondo', a, b, c, d, zb, { vidrio: VID, marco: NEGRO, nx: 2 }), { margenX: 0.4, margenY: 0 });
    }
    return zg;
  };

  // left wing, dark folding garage doors
  const zl = ala(0.2, X0, 3.5, 19.4, 1.5, 6.3, 1.4, 7.35);
  caja(1.4, 7.35, 2.75, 3.3, zl - 0.12, zl, 'liso', 0x3a3233);
  rejilla(1.4, 7.35, 0, 2.75, 6, 1, (a, b, c, d, i) => {
    caja(a, b, c, d, zl - 0.08, zl, 'metal', 0x33232a);
    if (i > 1 && i < 5) pano('frente', a + 0.35, b - 0.35, 1.75, 2.05, zl - 0.1, 'liso', 0xc9b98a);
  }, { margenX: 0.03, margenY: 0.02 });
  // utility connections and small red plate on the left end pier
  caja(8.15, 8.4, 0.75, 1.0, -0.12, 0, 'metal', 0x8d8a84);
  caja(8.6, 8.85, 0.75, 1.0, -0.12, 0, 'metal', 0x8d8a84);
  pano('frente', 8.45, 8.8, 1.2, 1.42, -0.02, 'liso', 0xb8322c);

  // right wing, brown slatted garage gate
  const zr = ala(X1, 41.85, 2.8, 18.3, 36.3, 40.4, 35.6, 40.6);
  caja(35.6, 40.6, 2.8, 3.3, zr - 0.12, zr, 'liso', 0x2c2826);
  caja(35.6, 40.6, 0, 2.8, zr - 0.06, zr, 'liso', 0x2e2019);
  rejilla(35.6, 40.6, 0.05, 2.75, 4, 18, (a, b, c, d) =>
    pano('frente', a, b, c, d, zr - 0.08, 'liso', 0x7a5638), { margenX: 0.04, margenY: 0.025 });
  aviso('frente', 37.75, 38.25, 1.6, 1.78, zr - 0.1, 'GARAJE', { fondo: 0x1f1c1a, tinta: 0xe0b52c });
  // low rooflight on the right wing
  caja(35.7, 38.6, 15.5, 16.0, 3.6, 6.2, 'metal', GRIS);
  inclinado(35.7, 38.6, 16.02, 3.6, 16.6, 6.2, 'vidrio', 0x7f97a8);
  caja(35.7, 38.6, 16.0, 16.6, 6.1, 6.2, 'metal', GRIS);

  // street number on the right end pier
  aviso('frente', 33.85, 35.35, 2.75, 3.35, -0.02, '61/26', { fondo: BRICK, tinta: 0x1d1b1a });

  // ---------- tower sides above the wings ----------
  for (let n = 6; n <= 10; n++) {
    const y = S(n);
    [[4.2, 6.2], [9.6, 11.6], [15, 17]].forEach(w => {
      ventana('izq', w[0], w[1], y + 0.8, y + 2.3, X0, { vidrio: VID, marco: NEGRO, nx: 2 });
      ventana('der', w[0], w[1], y + 0.8, y + 2.3, X1, { vidrio: VID, marco: NEGRO, nx: 2 });
    });
  }

  // ---------- rear facade ----------
  for (let n = 1; n <= 10; n++) {
    const y = S(n);
    rejilla(8.8, 34.9, y + 0.5, y + 2.4, 8, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, ZB, { vidrio: VID, marco: NEGRO, nx: 2 }), { margenX: 0.5, margenY: 0 });
    pano('fondo', 8.3, X1, y - 0.2, y, ZB + 0.015, 'concreto', CONC);
  }
  rejilla(8.8, 34.9, 0.1, 2.8, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, ZB, { vidrio: VIDOSC, marco: NEGRO, nx: 4 }), { margenX: 0.7, margenY: 0 });
}
