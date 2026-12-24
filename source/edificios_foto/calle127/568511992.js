export const medidas = { ancho: 10.5, fondo: 25, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.5, ZB = 17;
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d3d0, SUCIO = 0xa9a7a1, NEGRO = 0x17171a;
  const MARCO = 0xc9cccd, VID = 0x5f6c70, VIDOSC = 0x39434a, GRIS = 0x85898b;

  // ---------- main volumes ----------
  caja(0, W, 0, 10.9, 0.3, ZB, 'liso', BLANCO);
  caja(0, W, 0, 4.6, ZB, 25, 'liso', BLANCO2);

  // ---------- front skin: bands and piers, leaving recessed openings ----------
  caja(0, W, 4.7, 5.6, 0, 0.3, 'liso', BLANCO);
  caja(0, W, 6.75, 8.05, 0, 0.3, 'liso', BLANCO);
  caja(0, W, 10.35, 10.9, 0, 0.3, 'liso', BLANCO);
  caja(0, 0.4, 5.6, 6.75, 0, 0.3, 'liso', BLANCO);
  caja(10.2, W, 5.6, 6.75, 0, 0.3, 'liso', BLANCO);
  caja(0, 0.4, 8.05, 10.35, 0, 0.3, 'liso', BLANCO);
  caja(10.2, W, 8.05, 10.35, 0, 0.3, 'liso', BLANCO);

  // concrete ledge over the ground floor
  caja(0, W, 4.78, 5.15, -0.95, 0, 'concreto', 0xc4c2bc);
  caja(0, W, 5.15, 5.2, -0.98, 0, 'concreto', SUCIO);
  // weathering streaks on the ledge edge
  for (let i = 0; i < 16; i++) {
    const x = 0.25 + i * 0.64;
    pano('frente', x, x + 0.16 + (i % 3) * 0.08, 5.15 - 0.1 - (i % 4) * 0.05, 5.15, -0.96, 'liso', 0x8f8d87);
  }
  // cornice over the third floor
  caja(0, W, 10.42, 10.88, -0.5, 0, 'liso', 0xcfcfcc);
  caja(0, W, 10.88, 10.94, -0.53, 0.3, 'concreto', SUCIO);
  // sill of the third floor
  caja(0.3, 10.3, 7.98, 8.05, -0.07, 0, 'liso', BLANCO2);

  // ---------- second floor: barred window strip ----------
  const p2 = [0.4, 1.7, 3.1, 4.4, 5.6, 7.4, 8.85, 10.2];
  for (let i = 0; i < p2.length - 1; i++) {
    ventana('frente', p2[i], p2[i + 1], 5.6, 6.75, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 6, ny: 2});
  }

  // ---------- third floor: large panes with louvre strip above ----------
  const p3 = [0.4, 0.78, 3.1, 3.5, 5.2, 6.88, 8.55, 10.2];
  for (let i = 0; i < p3.length - 1; i++) {
    ventana('frente', p3[i], p3[i + 1], 8.05, 9.98, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.05});
    pano('frente', p3[i], p3[i + 1], 9.98, 10.35, 0.27, 'metal', 0x4c5052);
    caja(p3[i], p3[i] + 0.05, 9.98, 10.35, 0.2, 0.3, 'metal', MARCO);
  }
  for (let k = 0; k < 4; k++) {
    caja(0.4, 10.2, 10.01 + k * 0.09, 10.04 + k * 0.09, 0.21, 0.3, 'metal', 0x9a9d9d);
  }

  // ---------- rental signs ----------
  caja(0.55, 4.45, 5.5, 7.4, -0.06, 0.02, 'liso', 0x3b2c63);
  aviso('frente', 0.6, 3.0, 6.72, 7.38, -0.08, 'ARRIENDA', {fondo: 0x4a3580, tinta: 0xffffff});
  aviso('frente', 3.0, 4.43, 7.16, 7.38, -0.08, 'LOCAL', {fondo: 0x4a3580, tinta: 0xffffff});
  aviso('frente', 3.0, 4.43, 6.94, 7.16, -0.08, '2 PISO', {fondo: 0x4a3580, tinta: 0xffffff});
  aviso('frente', 3.0, 4.43, 6.72, 6.94, -0.08, '3 PISO', {fondo: 0x4a3580, tinta: 0xffffff});
  aviso('frente', 0.6, 4.43, 6.12, 6.72, -0.08, '3108695791', {fondo: 0x2c2838, tinta: 0xffffff});
  aviso('frente', 0.6, 4.43, 5.53, 6.12, -0.08, '485-3000', {fondo: 0x2c2838, tinta: 0xffffff});
  caja(0.55, 4.3, 7.42, 7.97, -0.03, 0.02, 'liso', 0xeeeeee);
  aviso('frente', 1.05, 4.25, 7.45, 7.95, -0.05, 'INMOBILIARE', {fondo: 0xeeeeee, tinta: 0x35304f});
  cuad([0.8, 7.5, -0.05], [1.02, 7.62, -0.05], [1.02, 7.83, -0.05], [0.8, 7.94, -0.05], 'liso', 0x4a3580);
  cuad([0.8, 7.5, -0.05], [0.6, 7.62, -0.05], [0.6, 7.83, -0.05], [0.8, 7.94, -0.05], 'liso', 0x6a58a0);

  // ---------- ground floor, left: roller shutter ----------
  caja(0, 0.35, 0, 4.7, 0, 0.3, 'liso', BLANCO);
  caja(3.25, 3.5, 0, 4.7, 0, 0.3, 'liso', BLANCO);
  caja(0.35, 3.25, 3.9, 4.7, 0, 0.3, 'liso', BLANCO);
  pano('frente', 0.35, 3.25, 0, 3.9, 0.27, 'metal', 0x8f8d86);
  for (let k = 0; k < 26; k++) {
    caja(0.42, 3.18, 0.04 + k * 0.148, 0.13 + k * 0.148, 0.23, 0.3, 'metal', 0xaaa89f);
  }
  caja(0.35, 0.43, 0, 3.9, 0.18, 0.3, 'metal', 0x77766f);
  caja(3.17, 3.25, 0, 3.9, 0.18, 0.3, 'metal', 0x77766f);
  caja(0.35, 3.25, 0, 0.07, 0.17, 0.3, 'metal', 0x66655f);
  aviso('frente', 1.5, 2.05, 4.25, 4.5, -0.02, '127-21', {fondo: 0x1f5a48, tinta: 0xffffff});
  // blue graffiti: looped strokes
  const trazo = (cx, cy, rx, ry, t0, t1, n) => {
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const g = 0.045;
      const q = (t, d) => [cx + (rx + d) * Math.cos(t), cy + (ry + d) * Math.sin(t), 0.215];
      cuad(q(a, -g / 2), q(a, g / 2), q(b, g / 2), q(b, -g / 2), 'liso', 0x3f7391);
    }
  };
  trazo(0.92, 2.15, 0.33, 0.55, 0.6, 5.6, 12);
  trazo(0.95, 1.45, 0.38, 0.4, 2.6, 6.6, 10);
  trazo(1.5, 1.75, 0.24, 0.75, 2.9, 6.5, 10);
  trazo(1.98, 1.95, 0.27, 0.65, 0, 6.283, 14);
  trazo(2.45, 1.6, 0.25, 0.6, 3.0, 6.4, 10);
  trazo(2.7, 2.2, 0.3, 0.5, -1.2, 3.4, 12);
  trazo(2.7, 1.3, 0.32, 0.4, 3.0, 7.6, 12);

  // ---------- ground floor, right: black bike shop ----------
  caja(3.5, W, 2.85, 4.7, 0, 0.3, 'liso', NEGRO);
  caja(3.5, 3.85, 0, 2.85, 0, 0.3, 'liso', NEGRO);
  caja(6.15, 6.65, 0, 2.85, 0, 0.3, 'liso', NEGRO);
  caja(8.1, 8.35, 0, 2.85, 0, 0.3, 'liso', NEGRO);
  caja(10.2, W, 0, 2.85, 0, 0.3, 'liso', NEGRO);
  caja(3.85, 6.15, 0, 0.7, 0, 0.3, 'liso', NEGRO);
  caja(8.35, 10.2, 0, 0.7, 0, 0.3, 'liso', NEGRO);
  ventana('frente', 3.85, 6.15, 0.7, 2.85, 0.24, {vidrio: VIDOSC, marco: 0xb9bcbd, grosor: 0.08, nx: 2});
  ventana('frente', 8.35, 10.2, 0.7, 2.85, 0.24, {vidrio: VIDOSC, marco: 0xb9bcbd, grosor: 0.08, nx: 2});
  aviso('frente', 4.65, 5.5, 2.52, 2.74, 0.15, 'TREK', {fondo: 0x111111, tinta: 0xffffff});
  // entrance: glass door with folding grille
  ventana('frente', 6.65, 8.1, 0, 2.85, 0.27, {vidrio: 0x23292d, marco: 0x3a3d40, grosor: 0.07, nx: 2});
  for (let k = 0; k < 5; k++) {
    caja(6.67 + k * 0.08, 6.7 + k * 0.08, 0, 2.8, 0.12, 0.3, 'metal', 0x5b5252);
    caja(7.72 + k * 0.08, 7.75 + k * 0.08, 0, 2.8, 0.12, 0.3, 'metal', 0x5b5252);
  }
  caja(6.6, 8.15, 0, 0.08, -0.12, 0.3, 'concreto', 0x8a8882);
  // shop lettering
  cuad([3.75, 3.98, -0.03], [3.95, 3.88, -0.03], [4.12, 4.12, -0.03], [3.92, 4.22, -0.03], 'liso', 0xf2f2f2);
  cuad([3.78, 4.3, -0.03], [3.98, 4.16, -0.03], [4.14, 4.42, -0.03], [3.94, 4.54, -0.03], 'liso', 0xf2f2f2);
  aviso('frente', 4.2, 6.35, 3.88, 4.54, -0.03, 'SCOTT', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 6.95, 8.45, 3.93, 4.42, -0.03, 'GIANT', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 8.95, 10.0, 3.93, 4.47, -0.03, 'Liv', {fondo: NEGRO, tinta: 0xffffff});
  caja(3.75, 10.2, 3.03, 3.75, -0.05, 0, 'liso', 0x232326);
  pano('frente', 3.85, 4.85, 3.5, 3.65, -0.07, 'liso', 0xc93a2c);
  pano('frente', 3.85, 4.85, 3.32, 3.47, -0.07, 'liso', 0xe2b530);
  pano('frente', 3.85, 4.85, 3.14, 3.29, -0.07, 'liso', 0x3e9150);
  aviso('frente', 4.95, 10.1, 3.06, 3.72, -0.07, 'TRIATHLON', {fondo: 0x232326, tinta: 0xe5bd2e});

  // ---------- glazed attic ----------
  const XA = 0.1, XB = 10.4, ZA = 0.2, ZK = 4.5, ZF = 8, Y0 = 11.72, Y1 = 12.8, YF = 11.86;
  caja(XA, XB, 10.9, Y0, ZA, ZF, 'liso', BLANCO);
  caja(XA + 0.06, XB - 0.06, Y0, Y1, ZA + 0.06, ZK, 'liso', 0x6a7173);
  const pa = [0.15, 1.6, 1.92, 3.4, 3.72, 5.15, 6.95, 8.45, 8.78, 10.35];
  for (let i = 0; i < pa.length - 1; i++) {
    const w = pa[i + 1] - pa[i];
    ventana('frente', pa[i], pa[i + 1], Y0, Y1, ZA + 0.05, {vidrio: 0x7b8587, marco: 0xa9adae, grosor: 0.05, nx: w < 0.5 ? 1 : 7});
  }
  // attic side glazing: level part, then the part following the falling roof
  for (const lado of ['izq', 'der']) {
    const izq = lado === 'izq';
    const x = izq ? XA : XB;
    ventana(lado, ZA, ZK, Y0, Y1, izq ? x + 0.05 : x - 0.05, {vidrio: 0x52687c, marco: 0xa9adae, grosor: 0.06, nx: 4, ny: 2});
    cuad([x, Y0, ZK], [x, Y1, ZK], [x, YF, ZF], [x, Y0, ZF], 'vidrio', 0x52687c);
    const xa = izq ? x - 0.03 : x - 0.04, xb = izq ? x + 0.04 : x + 0.03;
    for (let k = 0; k < 4; k++) {
      const z = ZK + k * 0.9;
      const y = Y1 + (YF - Y1) * (z + 0.06 - ZK) / (ZF - ZK);
      caja(xa, xb, Y0, y, z, z + 0.06, 'metal', 0xa9adae);
    }
    caja(xa, xb, Y0, Y0 + 0.06, ZK, ZF, 'metal', 0xa9adae);
    const xe = izq ? 0.04 : W - 0.04;
    cuad([xe, Y1 - 0.02, ZK], [xe, Y1 + 0.12, ZK], [xe, YF + 0.12, ZF], [xe, YF - 0.02, ZF], 'metal', GRIS);
  }
  // attic roof
  caja(0.04, W - 0.04, Y1, Y1 + 0.12, 0.02, ZK, 'metal', GRIS);
  inclinado(0.04, W - 0.04, Y1 + 0.12, ZK, YF + 0.12, ZF, 'metal', 0x8d9294);
  caja(0.04, W - 0.04, Y0, YF + 0.12, ZF - 0.05, ZF + 0.03, 'metal', GRIS);
  for (let k = 0; k < 10; k++) {
    const x = 0.6 + k * 1.02;
    caja(x, x + 0.04, Y1 + 0.12, Y1 + 0.16, 0.05, ZK, 'metal', 0x767b7d);
  }

  // ---------- main roof behind the attic ----------
  techo(0.15, W - 0.15, ZF, ZB - 0.15, 10.93, 'concreto', 0x8b8984);
  caja(0, 0.15, 10.9, 11.3, ZF, ZB, 'liso', BLANCO);
  caja(W - 0.15, W, 10.9, 11.3, ZF, ZB, 'liso', BLANCO);
  caja(0.15, W - 0.15, 10.9, 11.3, ZB - 0.15, ZB, 'liso', BLANCO);
  // stair and tank housing
  caja(0.15, 3.2, 10.9, 12.4, 9.8, 13, 'liso', BLANCO2);
  caja(0.05, 3.35, 12.4, 12.52, 9.65, 13.15, 'concreto', 0x5e5c58);
  ventana('der', 11.8, 12.6, 10.95, 12.2, 3.2, {vidrio: VIDOSC, marco: GRIS});

  // ---------- party walls: subtle slab lines ----------
  for (const y of [7.6, 10.8]) {
    pano('izq', 0.3, ZB, y, y + 0.05, -0 + 0.0, 'liso', 0xbdbcb7);
    pano('der', 0.3, ZB, y, y + 0.05, W, 'liso', 0xbdbcb7);
  }

  // ---------- rear facade ----------
  rejilla(0.5, 10, 5.3, 10.6, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.3, margenY: 0.6});
  techo(0, W, ZB, 25, 4.62, 'concreto', 0x8b8984);
  caja(0, 0.15, 4.6, 4.95, ZB, 25, 'liso', BLANCO2);
  caja(W - 0.15, W, 4.6, 4.95, ZB, 25, 'liso', BLANCO2);
  caja(0.15, W - 0.15, 4.6, 4.95, 24.85, 25, 'liso', BLANCO2);
  ventana('fondo', 0.9, 3.4, 1.2, 2.8, 24.93, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.1, 9.6, 1.2, 2.8, 24.93, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.85, 3.45, 1.12, 1.2, 24.9, 25, 'concreto', SUCIO);
  caja(7.05, 9.65, 1.12, 1.2, 24.9, 25, 'concreto', SUCIO);
  pano('fondo', 4.7, 5.8, 0, 2.4, 25, 'metal', 0x5d6265);
}
