export const medidas = { ancho: 40.2, fondo: 35.4, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LAD2 = 0x965a3f, LADC = 0xb57853, CONC = 0xa59d8e;
  const VID = 0x46525a, MAR = 0x3a3a3a, NEG = 0x24262a, AMA = 0xf0c419, ROJO = 0xc3262e, AZUL = 0x1f5fa8;
  const X0 = 0.9, XM = 17, XR = 40, ZB = 27, ZF = 35.3, H = 7.6, HB = 7.0;

  // sign with a solid backing box
  function letrero(cara, a0, a1, y0, y1, p, texto, fondo, tinta){
    if (cara === 'frente') {
      caja(a0, a1, y0, y1, p - 0.14, p + 0.02, 'liso', fondo);
      aviso('frente', a0, a1, y0, y1, p - 0.16, texto, {fondo: fondo, tinta: tinta});
    } else {
      caja(p - 0.02, p + 0.14, y0, y1, a0, a1, 'liso', fondo);
      aviso('der', a0, a1, y0, y1, p + 0.16, texto, {fondo: fondo, tinta: tinta});
    }
  }

  // ===== MAIN WING (left, reaches the street) =====
  caja(X0, XM, 0, 2.9, 1.4, ZF, 'ladrillo', LAD);
  caja(X0, XM, 2.9, H, 0, ZF, 'ladrillo', LAD);
  // ground floor front piers around the recessed entrance
  caja(X0, 1.4, 0, 2.9, 0, 1.4, 'ladrillo', LAD2);
  caja(4.4, XM, 0, 2.9, 0, 1.4, 'ladrillo', LAD);
  // plinth
  caja(4.4, 6.0, 0, 0.35, -0.06, 0, 'concreto', CONC);
  caja(9.6, 10.7, 0, 0.35, -0.06, 0, 'concreto', CONC);

  // roof and parapets
  techo(X0, XM, 0, ZF, H + 0.02, 'concreto', 0x8b8780);
  caja(X0, XM, H, 7.95, 0, 0.25, 'ladrillo', LAD);
  caja(X0, XM, H, 7.95, ZF - 0.25, ZF, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, H, 7.95, 0.25, ZF - 0.25, 'ladrillo', LAD);
  caja(XM - 0.25, XM, H, 7.95, 0.25, ZF - 0.25, 'ladrillo', LAD);
  caja(X0, XM, 7.95, 8.02, -0.05, 0.3, 'concreto', 0x8a6a58);
  caja(XM - 0.3, XM + 0.05, 7.95, 8.02, 0.3, ZF, 'concreto', 0x8a6a58);
  caja(X0 - 0.05, X0 + 0.3, 7.95, 8.02, 0.3, ZF, 'concreto', 0x8a6a58);

  // raised block on the left side
  caja(X0, 8, H, 8.6, 12, 26, 'ladrillo', LAD2);
  techo(X0, 8, 12, 26, 8.62, 'metal', 0x8f9190);
  caja(X0 - 0.05, X0 + 0.2, 8.6, 8.72, 12, 26, 'concreto', CONC);
  caja(X0, 8, 8.6, 8.72, 11.95, 12.2, 'concreto', CONC);

  // barrel vault skylight
  const cx = 3.1, r = 1.72, n = 8, vz0 = 1.5, vz1 = 12;
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
    const xa = cx - r * Math.cos(t0), ya = H + r * Math.sin(t0);
    const xb = cx - r * Math.cos(t1), yb = H + r * Math.sin(t1);
    cuad([xa, ya, vz0], [xb, yb, vz0], [xb, yb, vz1], [xa, ya, vz1], 'vidrio', 0x7d8c8a);
    cuad([xa, H, vz0], [xb, H, vz0], [xb, yb, vz0], [xa, ya, vz0], 'vidrio', 0x6f7f7e);
    // ribs
    for (let k = 0; k < 6; k++) {
      const z = vz0 + k * (vz1 - vz0 - 0.1) / 5;
      const s = (r + 0.025) / r;
      cuad([cx + (xa - cx) * s, H + (ya - H) * s, z], [cx + (xb - cx) * s, H + (yb - H) * s, z],
           [cx + (xb - cx) * s, H + (yb - H) * s, z + 0.1], [cx + (xa - cx) * s, H + (ya - H) * s, z + 0.1], 'metal', 0x5f6663);
    }
  }

  // ----- street facade -----
  // recessed entrance
  ventana('frente', 1.6, 4.2, 0.1, 2.75, 1.4, {vidrio: 0x2c3338, marco: MAR, nx: 3, ny: 2});
  letrero('frente', 1.0, 4.7, 2.9, 3.9, 0, 'HYUNDAI', AZUL, 0xffffff);
  ventana('frente', 1.5, 3.7, 4.3, 5.7, 0, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
  ventana('frente', 4.95, 6.0, 4.2, 5.8, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 4.7, 5.9, 0.4, 2.7, 0, {vidrio: 0x30383d, marco: 0x8d8f8e, nx: 2, ny: 2});
  // yellow and 3M shop
  letrero('frente', 6.3, 8.0, 2.8, 4.0, 0, 'NACIONAL ELECTRIC', AMA, 0x1b1b1b);
  letrero('frente', 8.05, 9.5, 2.8, 4.0, 0, '3M', ROJO, 0xffffff);
  ventana('frente', 6.4, 9.4, 4.3, 5.9, 0, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
  ventana('frente', 6.3, 9.4, 0.1, 2.7, 0, {vidrio: 0x30383d, marco: 0xb9bbb9, nx: 4, ny: 2});
  // right shop
  letrero('frente', 10.9, 14.2, 2.8, 4.0, 0, 'NACIONAL DE ELECTRICOS', AMA, 0x1b1b1b);
  ventana('frente', 11.1, 14.0, 4.3, 5.9, 0, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
  ventana('frente', 10.9, 14.1, 0.1, 2.7, 0, {vidrio: 0x30383d, marco: 0xb9bbb9, nx: 4, ny: 2});
  letrero('frente', 14.75, 16.4, 2.8, 3.8, 0, 'legrand', ROJO, 0xffffff);
  ventana('frente', 14.9, 16.2, 4.3, 5.9, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 14.8, 16.3, 0.1, 2.7, 0, {vidrio: 0x2a2f33, marco: MAR, nx: 2, ny: 1});
  // brick pilasters
  const pil = [[9.75, 10.55], [14.28, 14.62], [16.5, 17]];
  for (const q of pil) caja(q[0], q[1], 0, H, -0.18, 0, 'ladrillo', LADC);
  // lintel course
  caja(X0, XM, 6.05, 6.2, -0.05, 0, 'ladrillo', LAD2);

  // ----- left side -----
  for (let i = 0; i < 6; i++) {
    const z = 1.2 + i * 5.7;
    ventana('izq', z, z + 3.8, 5.6, 6.8, X0, {vidrio: VID, marco: 0x6d6f6e, nx: 4});
    ventana('izq', z + 0.4, z + 2.9, 3.6, 4.8, X0, {vidrio: VID, marco: 0x6d6f6e, nx: 3});
    if (i < 5) {
      ventana('izq', z, z + 3.8, 0.1, 2.5, X0, {vidrio: 0x2c3338, marco: MAR, nx: 4, ny: 2});
      caja(X0 - 0.15, X0, 0, H, z + 4.5, z + 5.0, 'ladrillo', LADC);
    } else {
      pano('izq', z, z + 3.8, 0, 2.6, X0 - 0.03, 'metal', 0x7b7d7c);
    }
    if (i === 1 || i === 2 || i === 3) {
      cuad([X0, 3.3, z - 0.2], [X0, 3.3, z + 4.0], [0.08, 2.65, z + 4.0], [0.08, 2.65, z - 0.2], 'liso', 0x3f9a6b);
      cuad([0.08, 2.65, z - 0.2], [0.08, 2.65, z + 4.0], [0.08, 2.42, z + 4.0], [0.08, 2.42, z - 0.2], 'liso', 0x348259);
    }
  }

  // ----- courtyard face of the main wing -----
  const textos = ['NACIONAL DE ELECTRICOS', 'POWER', 'NACIONAL DE ELECTRICOS', 'ELECTRICOS', 'ILUMINACION'];
  const fondos = [AMA, NEG, AMA, 0xe8e6df, AMA];
  const tintas = [0x1b1b1b, 0xffffff, 0x1b1b1b, 0xb02228, 0xb02228];
  for (let i = 0; i < 5; i++) {
    const z0 = 0.5 + i * 5.2, z1 = z0 + 4.7;
    caja(XM, XM + 0.2, 0, H, z0 - 0.5, z0, 'ladrillo', LADC);
    ventana('der', z0 + 0.15, z1 - 0.15, 0.1, 2.75, XM, {vidrio: 0x30383d, marco: 0xc4c6c4, nx: 4, ny: 2});
    letrero('der', z0 + 0.1, z1 - 0.1, 2.9, 3.95, XM, textos[i], fondos[i], tintas[i]);
    if (i === 1) letrero('der', z0 + 0.05, z1 - 0.05, 4.2, 6.7, XM, 'CUMMINS', NEG, 0xffffff);
    else ventana('der', z0 + 0.5, z1 - 0.5, 4.3, 5.9, XM, {vidrio: VID, marco: MAR, nx: 4, ny: 2});
  }
  caja(XM, XM + 0.05, 6.8, 6.95, 0, ZB, 'ladrillo', LAD2);

  // ===== BACK WING (right, behind the courtyard) =====
  caja(XM, XR, 0, 2.9, ZB + 1.2, ZF, 'ladrillo', LAD);
  caja(XM, XR, 2.9, HB, ZB, ZF, 'ladrillo', LAD);
  caja(XM, XR, HB, 7.2, ZB - 0.08, ZB + 0.15, 'concreto', 0x9a8576);
  caja(XM, XR, HB, 7.2, ZF - 0.15, ZF, 'concreto', 0x9a8576);

  // gabled metal roof, ridge parallel to the street
  const zr = (ZB + ZF) / 2, yr = 8.7;
  inclinado(XM, XR - 0.2, 7.15, ZB, yr, zr, 'metal', 0xa3a5a2);
  cuad([XM, yr, zr], [XR - 0.2, yr, zr], [XR - 0.2, 7.15, ZF], [XM, 7.15, ZF], 'metal', 0x999b98);
  for (let i = 1; i < 16; i++) {
    const x = XM + i * 1.42;
    cuad([x, 7.18, ZB], [x + 0.07, 7.18, ZB], [x + 0.07, yr + 0.03, zr], [x, yr + 0.03, zr], 'metal', 0x858783);
  }
  caja(XM, XR - 0.2, yr - 0.08, yr + 0.06, zr - 0.15, zr + 0.15, 'metal', 0x7f817e);
  // brick gable, right end, two skins and coping
  for (const x of [XR, XR - 0.25]) {
    cuad([x, HB, ZB], [x, HB, zr], [x, yr + 0.2, zr], [x, 7.3, ZB], 'ladrillo', LAD);
    cuad([x, HB, zr], [x, HB, ZF], [x, 7.3, ZF], [x, yr + 0.2, zr], 'ladrillo', LAD);
  }
  cuad([XR - 0.25, 7.3, ZB], [XR, 7.3, ZB], [XR, yr + 0.2, zr], [XR - 0.25, yr + 0.2, zr], 'concreto', 0x8a6a58);
  cuad([XR - 0.25, 7.3, ZF], [XR, 7.3, ZF], [XR, yr + 0.2, zr], [XR - 0.25, yr + 0.2, zr], 'concreto', 0x8a6a58);
  cuad([XR - 0.25, HB, ZB], [XR, HB, ZB], [XR, 7.3, ZB], [XR - 0.25, 7.3, ZB], 'ladrillo', LAD);

  // five bays with brick pillars and recessed shops
  const nb = 5, w = (XR - XM) / nb;
  const tb = ['ELECTRICOS', 'LAMPARAS', 'IMPERIO ELECTRICO', 'ILUMINACIONES', 'ELECTRICOS E ILUMINACION LED'];
  const fb = [0xe8e6df, NEG, AMA, 0x3a2a30, 0xe8e6df];
  const cb = [0xb02228, 0xffffff, 0xb02228, 0xe2454c, 0x2b2b2b];
  for (let i = 0; i <= nb; i++) {
    const c = XM + i * w;
    const a = i === 0 ? XM : (i === nb ? XR - 0.6 : c - 0.3);
    caja(a, a + 0.6, 0, HB, ZB - 0.22, ZB, 'ladrillo', LADC);
    caja(a, a + 0.6, 0, 2.9, ZB, ZB + 1.2, 'ladrillo', LADC);
  }
  for (let i = 0; i < nb; i++) {
    const a0 = XM + i * w + (i === 0 ? 0.7 : 0.4), a1 = XM + (i + 1) * w - (i === nb - 1 ? 0.7 : 0.4);
    ventana('frente', a0, a1, 0.1, 2.7, ZB + 1.2, {vidrio: 0x2a3034, marco: 0x9b9d9b, nx: 4, ny: 2});
    letrero('frente', a0, a1, 2.95, 4.0, ZB, tb[i], fb[i], cb[i]);
    ventana('frente', a0 + 0.1, a1 - 0.1, 4.3, 6.2, ZB, {vidrio: 0x5a686f, marco: 0x4a4c4c, nx: 4, ny: 2});
    caja(a0, a1, 4.12, 4.26, ZB - 0.1, ZB, 'concreto', CONC);
  }

  // ----- right gable end -----
  ventana('der', ZB + 0.9, ZB + 3.7, 4.2, 6.0, XR, {vidrio: 0x5a686f, marco: MAR, nx: 3, ny: 2});
  ventana('der', ZB + 4.6, ZB + 7.4, 4.2, 6.0, XR, {vidrio: 0x5a686f, marco: MAR, nx: 3, ny: 2});
  ventana('der', ZB + 4.6, ZB + 7.4, 1.0, 2.6, XR, {vidrio: VID, marco: MAR, nx: 3});
  caja(XR, XR + 0.06, 3.2, 3.4, ZB, ZF, 'concreto', CONC);

  // ----- rear -----
  for (let i = 0; i < 8; i++) {
    const x = 2.2 + i * 4.75;
    ventana('fondo', x, x + 2.2, 4.4, 5.7, ZF, {vidrio: VID, marco: 0x6d6f6e, nx: 2, saliente: 0.05});
    if (i % 3 === 1) pano('fondo', x, x + 1.8, 0, 2.4, ZF + 0.03, 'metal', 0x6e706f);
  }

  // rooftop equipment
  caja(11, 13, H, 8.7, 15, 17, 'ladrillo', LAD2);
  caja(10.9, 13.1, 8.7, 8.8, 14.9, 17.1, 'concreto', CONC);
}
