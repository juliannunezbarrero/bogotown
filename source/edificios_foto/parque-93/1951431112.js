export const medidas = { ancho: 19.4, fondo: 30.5, alto: 12.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0x8c4c31, PIEDRA = 0xbfb3aa, JUNTA = 0x988e87, AZUL = 0x1d2160;
  const VID = 0x5c6b74, VCLARO = 0x9fb0ba, MARCO = 0x1d1b1a, BRONCE = 0x4a3a2c, MADERA = 0x6b3a20;
  const GRIS = 0x85827c, ALB = 0x8f8a84;
  const F = 0.6, C = F + 0.3, XL = 4, XR = 15.8, ZB = 22;

  // front wall with real openings
  const muro = (x0, x1, y0, y1, huecos, z, g, mat, col) => {
    let x = x0;
    for (const [a, b, c, d] of huecos) {
      if (a > x) caja(x, a, y0, y1, z, z + g, mat, col);
      if (c > y0) caja(a, b, y0, c, z, z + g, mat, col);
      if (y1 > d) caja(a, b, d, y1, z, z + g, mat, col);
      x = b;
    }
    if (x1 > x) caja(x, x1, y0, y1, z, z + g, mat, col);
  };
  const disco = (cx, cy, r, z, col) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const t0 = 0.02 + (Math.PI - 0.04) * i / n, t1 = 0.02 + (Math.PI - 0.04) * (i + 1) / n;
      const w0 = r * Math.sin(t0), w1 = r * Math.sin(t1), h0 = cy + r * Math.cos(t0), h1 = cy + r * Math.cos(t1);
      cuad([cx - w1, h1, z], [cx + w1, h1, z], [cx + w0, h0, z], [cx - w0, h0, z], 'liso', col);
    }
  };
  const arco = (cx, cy, r, g, t0, t1, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const p = (q, t) => [cx + q * Math.cos(t), cy + q * Math.sin(t), z];
      cuad(p(r, a), p(r + g, a), p(r + g, b), p(r, b), 'liso', col);
    }
  };
  const logo = (cx, cy, s, z, claro, oro) => {
    arco(cx, cy + 0.48 * s, 0.17 * s, 0.09 * s, Math.PI, 2 * Math.PI, 8, z, claro);
    pano('frente', cx - 0.26 * s, cx - 0.17 * s, cy + 0.46 * s, cy + 0.68 * s, z, 'liso', claro);
    pano('frente', cx + 0.17 * s, cx + 0.26 * s, cy + 0.46 * s, cy + 0.68 * s, z, 'liso', claro);
    pano('frente', cx - 0.045 * s, cx + 0.045 * s, cy - 0.02 * s, cy + 0.25 * s, z, 'liso', claro);
    arco(cx - 0.22 * s, cy - 0.25 * s, 0.2 * s, 0.08 * s, 0, 2 * Math.PI, 14, z, oro);
    pano('frente', cx - 0.2 * s, cx + 0.42 * s, cy - 0.05 * s, cy + 0.03 * s, z, 'liso', oro);
    disco(cx + 0.52 * s, cy - 0.02 * s, 0.16 * s, z - 0.005, claro);
    disco(cx + 0.52 * s, cy - 0.02 * s, 0.08 * s, z - 0.01, 0x23262e);
  };

  // ---------- MASSING ----------
  caja(XL, XR, 0, 2.7, 3.0, ZB, 'concreto', PIEDRA);
  caja(XL, XR, 2.7, 9.2, C, ZB, 'ladrillo', LAD);
  // rear left wing and low rear body
  caja(0, XL, 0, 9.2, 13.55, ZB, 'ladrillo', LAD);
  caja(0, 17.2, 0, 3.2, ZB, 30.4, 'ladrillo', LAD);
  techo(0.05, 17.15, ZB, 30.35, 3.22, 'concreto', GRIS);
  techo(0.2, 3.95, 13.75, ZB - 0.2, 9.22, 'concreto', GRIS);
  caja(0, XL, 9.2, 9.6, 13.55, 13.75, 'ladrillo', LAD);
  caja(0, 0.2, 9.2, 9.6, 13.75, ZB, 'ladrillo', LAD);
  caja(0.2, XL, 9.2, 9.6, ZB - 0.2, ZB, 'ladrillo', LAD);

  // ---------- FRONT BRICK WALL, FLOORS 2 AND 3 ----------
  const vanos = [[4.95, 6.3], [7.2, 10.8], [12.4, 14.7]];
  const pisos = [[2.7, 6.1, 3.7, 5.6], [6.1, 9.2, 6.6, 8.45]];
  const remate = (a, b, c, d) => {
    caja(a - 0.12, b + 0.12, d, d + 0.22, F - 0.025, F, 'ladrillo', LAD2);
    caja(a - 0.12, b + 0.12, c - 0.13, c, F - 0.045, F, 'ladrillo', LAD2);
  };
  pisos.forEach(([y0, y1, c, d], k) => {
    muro(XL, XR, y0, y1, vanos.map(([a, b]) => [a, b, c, d]), F, 0.3, 'ladrillo', LAD);
    vanos.forEach(([a, b]) => remate(a, b, c, d));
    const v = k === 0 ? VCLARO : VID, o = { vidrio: v, marco: k === 0 ? MARCO : BRONCE };
    ventana('frente', 4.95, 5.98, c, d, C, o);
    ventana('frente', 5.98, 6.3, c, d, C, o);
    ventana('frente', 7.2, 7.52, c, d, C, o);
    ventana('frente', 7.52, 10.42, c, d, C, o);
    ventana('frente', 10.42, 10.8, c, d, C, o);
    pano('frente', 8.99, 9.005, c + 0.07, d - 0.07, C - 0.03, 'liso', 0x46525a);
    const o2 = { vidrio: VID, marco: BRONCE };
    ventana('frente', 12.4, 12.75, c, d, C, o2);
    ventana('frente', 12.75, 14.7, c, d, C, o2);
  });
  aviso('frente', 8.45, 9.55, 6.82, 7.07, C - 0.05, 'SE ARRIENDA AF 1', { fondo: 0xe8e6e0, tinta: 0x9c2f2a });

  // terrace parapets on top of floor 3
  caja(XL, 6.55, 9.2, 9.6, F, F + 0.3, 'ladrillo', LAD);
  caja(XL, XL + 0.2, 9.2, 9.6, F + 0.3, F + 4, 'ladrillo', LAD);
  caja(11.75, XR, 9.2, 9.9, F, F + 0.3, 'ladrillo', LAD);
  caja(XR - 0.2, XR, 9.2, 9.9, F + 0.3, F + 2.6, 'ladrillo', LAD);
  techo(XL + 0.2, 6.55, C, F + 4, 9.22, 'concreto', GRIS);
  techo(11.75, XR - 0.2, C, F + 2.6, 9.22, 'concreto', GRIS);
  baranda('frente', XL + 0.1, 6.55, 9.6, F + 0.12, { alto: 0.42, color: 0x17171a, cada: 0.14 });
  baranda('izq', F + 0.12, F + 3.9, 9.6, XL + 0.1, { alto: 0.42, color: 0x17171a, cada: 0.16 });
  baranda('frente', 11.75, XR - 0.1, 9.9, F + 0.15, { alto: 0.32, color: 0x2a2a30, cada: 0.6 });
  baranda('der', F + 0.15, F + 2.6, 9.9, XR - 0.1, { alto: 0.32, color: 0x2a2a30, cada: 0.6 });

  // ---------- FOURTH FLOOR ----------
  muro(6.55, 11.75, 9.2, 12.5, [[7.2, 10.9, 9.6, 11.4]], F, 0.3, 'ladrillo', LAD);
  remate(7.2, 10.9, 9.6, 11.4);
  caja(6.55, 11.75, 9.2, 12.2, C, F + 4, 'ladrillo', LAD);
  const o4 = { vidrio: VID, marco: BRONCE };
  ventana('frente', 7.2, 7.52, 9.6, 11.4, C, o4);
  ventana('frente', 7.52, 10.52, 9.6, 11.4, C, { vidrio: VID, marco: BRONCE, nx: 2 });
  ventana('frente', 10.52, 10.9, 9.6, 11.4, C, o4);
  caja(6.55, 6.75, 12.2, 12.5, C, F + 4, 'ladrillo', LAD);
  caja(11.55, 11.75, 12.2, 12.5, C, F + 4, 'ladrillo', LAD);
  caja(6.55, 11.75, 12.5, 12.56, F - 0.03, F + 0.3, 'concreto', ALB);
  caja(11.4, 11.72, 12.56, 12.75, F, F + 0.3, 'concreto', 0x55504c);
  // right set-back part and rear body
  caja(11.75, XR, 9.2, 12.2, F + 2.6, F + 4, 'ladrillo', LAD);
  caja(XL, XR, 9.2, 12.2, F + 4, ZB, 'ladrillo', LAD);
  ventana('frente', 12.1, 15.4, 9.5, 11.3, F + 2.6, { vidrio: VCLARO, marco: BRONCE, nx: 4 });
  // glazed enclosure on the left terrace
  caja(4.8, 6.55, 9.2, 11.5, F + 1.2, F + 4, 'metal', 0x2a2a2c);
  ventana('frente', 4.8, 6.55, 9.3, 11.42, F + 1.2, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('izq', F + 1.2, F + 4, 9.3, 11.42, 4.8, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(4.7, 6.55, 11.5, 11.58, F + 1.1, F + 4, 'metal', 0x39393b);
  // main roof and parapets
  techo(XL + 0.2, XR - 0.2, F + 4.2, ZB - 0.2, 12.22, 'concreto', GRIS);
  techo(6.75, 11.55, C, F + 4.2, 12.22, 'concreto', GRIS);
  techo(11.75, XR - 0.2, F + 2.8, F + 4.2, 12.22, 'concreto', GRIS);
  caja(11.75, XR, 12.2, 12.5, F + 2.6, F + 2.8, 'ladrillo', LAD);
  caja(XR - 0.2, XR, 12.2, 12.5, F + 2.8, ZB, 'ladrillo', LAD);
  caja(XL, XL + 0.2, 12.2, 12.5, F + 4, ZB, 'ladrillo', LAD);
  caja(XL + 0.2, 6.55, 12.2, 12.5, F + 4, F + 4.2, 'ladrillo', LAD);
  caja(XL + 0.2, XR - 0.2, 12.2, 12.5, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(11.75, XR + 0.03, 12.5, 12.55, F + 2.57, F + 2.82, 'concreto', ALB);
  caja(XR - 0.22, XR + 0.03, 12.5, 12.55, F + 2.82, ZB, 'concreto', ALB);

  // ---------- RIGHT SIDE: STAIR BOX AND REAR PROJECTION ----------
  caja(XR, 17.2, 0, 8.9, 8, 12, 'ladrillo', LAD);
  caja(XR, 17.0, 8.9, 9.1, 8.15, 12, 'ladrillo', LAD2);
  caja(XR, 16.75, 9.1, 9.3, 8.3, 12, 'ladrillo', LAD2);
  caja(17.2, 17.24, 8.65, 8.9, 8, 12, 'concreto', 0x6e6058);
  caja(XR, 17.2, 0, 12.4, 12, ZB, 'ladrillo', LAD);
  techo(XR, 17.15, 12.05, ZB - 0.05, 12.42, 'concreto', GRIS);
  caja(17.17, 17.23, 12.4, 12.46, 12, ZB, 'concreto', ALB);
  const os = { vidrio: VID, marco: BRONCE };
  ventana('der', 9.3, 9.9, 10.7, 11.35, XR, os);
  ventana('der', 10.2, 10.8, 10.7, 11.35, XR, os);
  ventana('der', 9.2, 9.8, 7.3, 8.05, 17.2, os);
  ventana('der', 10.1, 10.7, 7.3, 8.05, 17.2, os);
  ventana('der', 14.2, 15.5, 10.1, 11.3, 17.2, os);
  ventana('der', 13.6, 16.6, 6.6, 8.4, 17.2, { vidrio: VID, marco: BRONCE, nx: 2 });
  ventana('der', 13.6, 16.6, 3.8, 5.5, 17.2, { vidrio: VID, marco: BRONCE, nx: 2 });
  for (const y of [3.8, 6.7, 9.8]) ventana('der', 18.4, 20.4, y, y + 1.6, 17.2, { vidrio: VID, marco: BRONCE, nx: 2 });

  // ---------- GROUND FLOOR: ENTRANCE ----------
  caja(XL, 4.65, 0, 2.7, F + 0.1, 3.0, 'concreto', PIEDRA);
  pano('izq', F + 0.1, 3, 1.34, 1.36, XL - 0.005, 'liso', JUNTA);
  pano('der', F + 0.1, 3, 1.34, 1.36, 4.655, 'liso', JUNTA);
  pano('der', 2.2, 2.35, 1.2, 1.5, 4.66, 'metal', 0x55565a);
  techo(4.65, 7.2, F + 0.1, 3.0, 0.03, 'liso', 0x7a6148);
  caja(5.0, 7.2, 2.4, 2.55, 2.88, 3.0, 'liso', MADERA);
  caja(5.0, 5.12, 0, 2.4, 2.88, 3.0, 'liso', MADERA);
  pano('frente', 5.12, 6.05, 0.03, 2.4, 2.97, 'vidrio', 0x30343a);
  caja(6.05, 7.2, 0, 2.4, 2.9, 3.0, 'liso', MADERA);
  for (const x of [6.12, 6.68]) {
    ventana('frente', x, x + 0.46, 1.05, 2.28, 2.9, { vidrio: 0x55605f, marco: 0x4e2814, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3 });
    caja(x + 0.05, x + 0.41, 0.2, 0.9, 2.87, 2.9, 'liso', 0x7d4728);
  }

  // perforated white panel with the round logo
  caja(7.2, 8.7, 0, 2.7, F + 0.15, 3.0, 'concreto', PIEDRA);
  const zp = F + 0.03;
  caja(7.2, 8.6, 0.05, 2.7, zp, F + 0.15, 'metal', 0xd2d3d6);
  rejilla(7.25, 8.55, 0.12, 2.25, 20, 32, (a0, a1, y0, y1, i, j) => {
    const x = (a0 + a1) / 2, y = (y0 + y1) / 2;
    if (Math.hypot(x - 7.9, y - 1.5) < 0.6) return;
    if ((i * 7 + j * 5 + i * j * 3) % 11 < 5) pano('frente', x - 0.016, x + 0.016, y - 0.016, y + 0.016, zp - 0.006, 'liso', 0x45474d);
  }, {});
  aviso('frente', 7.35, 8.45, 2.47, 2.65, zp - 0.012, 'CALLE 93B', { fondo: 0xd2d3d6, tinta: 0x202226 });
  aviso('frente', 7.45, 8.35, 2.27, 2.45, zp - 0.012, 'Nº 13-60', { fondo: 0xd2d3d6, tinta: 0x202226 });
  disco(7.9, 1.5, 0.56, zp - 0.02, 0x1c4fa8);
  logo(7.9, 1.5, 0.56, zp - 0.03, 0xe9edf2, 0xd9a04a);

  // curved bay
  const n = 12, T = 1.155, R = 1.257, xc = 9.85, zc = 0.72 + R;
  const P = (i, y, d) => {
    const t = -T + 2 * T * i / n;
    return [xc + (R + d) * Math.sin(t), y, zc - (R + d) * Math.cos(t)];
  };
  const faja = (i, y0, y1, d, m, c) => cuad(P(i, y0, d), P(i + 1, y0, d), P(i + 1, y1, d), P(i, y1, d), m, c);
  for (let i = 0; i < n; i++) {
    if (i >= 2 && i < 10) {
      faja(i, 0, 0.3, 0, 'concreto', PIEDRA);
      faja(i, 0.3, 2.25, 0, 'vidrio', VID);
      faja(i, 2.25, 2.7, 0, 'concreto', PIEDRA);
      for (const y of [0.3, 0.92, 1.6, 2.19]) faja(i, y, y + 0.06, 0.02, 'metal', BRONCE);
    } else faja(i, 0, 2.7, 0, 'concreto', PIEDRA);
    faja(i, 0, 0.1, 0.015, 'liso', JUNTA);
  }
  for (const i of [2, 5, 7, 10]) {
    const q = P(i, 0, 0);
    caja(q[0] - 0.03, q[0] + 0.03, 0.3, 2.25, q[2] - 0.035, q[2] + 0.03, 'metal', BRONCE);
  }

  // right-hand stone wall with window
  const zg = F + 0.15;
  muro(11, XR, 0, 2.7, [[12, 14.65, 0.85, 2.35]], zg, 0.3, 'concreto', PIEDRA);
  caja(11, XR, 0, 2.7, zg + 0.3, 3.0, 'concreto', PIEDRA);
  caja(11, 11.65, 0, 2.7, zg - 0.06, zg, 'concreto', PIEDRA);
  caja(15.35, XR, 0, 2.7, zg - 0.06, zg, 'concreto', PIEDRA);
  const og = { vidrio: 0x4b545b, marco: BRONCE };
  ventana('frente', 12, 12.4, 0.85, 2.35, zg + 0.3, og);
  ventana('frente', 12.4, 14.2, 0.85, 2.35, zg + 0.3, og);
  ventana('frente', 14.2, 14.65, 0.85, 2.35, zg + 0.3, og);
  pano('frente', 11.65, 15.35, 0.62, 0.635, zg - 0.005, 'liso', JUNTA);
  for (const x of [12.6, 13.5, 14.4]) pano('frente', x, x + 0.015, 0, 0.62, zg - 0.005, 'liso', JUNTA);
  for (const x of [11.82, 14.95]) pano('frente', x, x + 0.015, 0.635, 2.7, zg - 0.005, 'liso', JUNTA);

  // ---------- SINGLE-STOREY ANNEX ON THE RIGHT ----------
  const za = 0.82, XA = 19;
  muro(XR, XA, 0, 2.7, [[16.5, 18.5, 0.8, 2.35]], za, 0.25, 'concreto', PIEDRA);
  caja(XR, XA, 0, 2.7, za + 0.25, ZB, 'concreto', PIEDRA);
  ventana('frente', 16.5, 16.85, 0.8, 2.35, za + 0.25, og);
  ventana('frente', 16.85, 18.1, 0.8, 2.35, za + 0.25, og);
  ventana('frente', 18.1, 18.5, 0.8, 2.35, za + 0.25, og);
  pano('frente', XR, XA, 0.55, 0.565, za - 0.005, 'liso', JUNTA);
  caja(XR, XA, 2.7, 3.6, za, ZB, 'ladrillo', LAD);
  techo(XR, XA - 0.2, za + 0.2, ZB, 3.62, 'concreto', GRIS);
  caja(XR, XA, 3.6, 4.3, za, za + 0.2, 'ladrillo', LAD);
  caja(XA - 0.2, XA, 3.6, 4.3, za + 0.2, ZB, 'ladrillo', LAD);
  caja(XR, XA, 4.3, 4.36, za - 0.03, za + 0.22, 'ladrillo', LAD2);
  baranda('frente', XR + 0.05, XA - 0.1, 4.36, za + 0.1, { alto: 1.25, color: 0x2b2523, cada: 0.15 });
  baranda('der', za + 0.1, 14, 4.3, XA - 0.1, { alto: 1.3, color: 0x2b2523, cada: 0.2 });

  // ---------- BLUE FASCIA AND SIGN ----------
  const zs = F - 0.12;
  caja(7.05, XR, 2.68, 3.5, zs, zg, 'liso', AZUL);
  caja(XR, XA, 2.68, 3.5, za - 0.14, za, 'liso', AZUL);
  for (const x of [8.8, 10.5, 12.1]) pano('frente', x, x + 0.015, 2.7, 3.48, zs - 0.005, 'liso', 0x11143f);
  rejilla(7.1, 8.75, 2.74, 3.44, 22, 9, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.02, a0 + 0.045, y0 + 0.02, y0 + 0.045, zs - 0.005, 'liso', 0x0d0f30);
  }, {});
  rejilla(15.9, 18.95, 2.74, 3.44, 36, 8, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.02, a0 + 0.045, y0 + 0.02, y0 + 0.045, za - 0.146, 'liso', 0x0d0f30);
  }, {});
  aviso('frente', 12.95, 15.2, 2.8, 3.42, zs - 0.02, 'SANATY', { fondo: AZUL, tinta: 0xf1f1f4 });
  aviso('frente', 15.22, 15.76, 2.72, 2.94, zs - 0.02, 'I.P.S', { fondo: AZUL, tinta: 0xf1f1f4 });
  disco(12.55, 3.1, 0.36, zs - 0.03, 0xeeeef0);
  logo(12.55, 3.1, 0.36, zs - 0.04, 0x1d2a6e, 0xd9a04a);

  // ---------- REAR AND LEFT SIDE ----------
  for (const y of [3.8, 6.7, 9.8]) {
    for (const x of [5, 8.6, 12.2]) ventana('fondo', x, x + 2.4, y, y + 1.6, ZB, { vidrio: VID, marco: BRONCE, nx: 2 });
    if (y < 9) {
      ventana('fondo', 1, 3, y, y + 1.6, ZB, { vidrio: VID, marco: BRONCE, nx: 2 });
      ventana('izq', 15, 17, y, y + 1.6, 0, { vidrio: VID, marco: BRONCE, nx: 2 });
      ventana('izq', 18.5, 20.5, y, y + 1.6, 0, { vidrio: VID, marco: BRONCE, nx: 2 });
    }
  }
  for (const x of [2, 7, 12]) ventana('fondo', x, x + 2.4, 0.9, 2.4, 30.4, { vidrio: VID, marco: BRONCE, nx: 2 });
}
