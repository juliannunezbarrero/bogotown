export const medidas = { ancho: 42.1, fondo: 27.7, alto: 38.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0xb87a58, CO = 0x989b93, CO2 = 0xb4b7af, PI = 0x6c6f71;
  const OS = 0x3a3736, MA = 0x45484a, NE = 0x4a4d50, TE = 0x85857f;
  const GL = [0x77848e, 0x6a7680, 0x808c95, 0x59646e, 0x8a959c];
  const CORT = 0xc9cccb, OSC = 0x453f47;
  const H = 2.7, B0 = 3.2, NB = 11, NM = 12;
  const X0 = 5, X1 = 29.4, XA = 12.2, XB = 23.6; // tower ends and limits of the central brick body
  const ZB = 8, ZG = 8.15, ZM = 9, ZC = 9.25, ZF = 26.6, ZL = 10.4, CH = 1.1;
  const topB = B0 + NB * H, topM = B0 + NM * H;

  // ---------- podium and tower masses ----------
  caja(2.6, 32.2, 0, B0, ZB, ZF, 'ladrillo', BR);
  caja(XA, XB, B0, topM, ZC, ZF, 'ladrillo', BR);
  caja(X0, XA, B0, topB, ZL, ZF, 'ladrillo', BR);
  caja(XB, X1, B0, topB, ZL, ZF, 'ladrillo', BR);
  caja(X0 + CH + 0.05, XA, B0, topB, ZG, ZL, 'liso', NE);
  caja(XB, X1 - CH - 0.05, B0, topB, ZG, ZL, 'liso', NE);

  // ---------- glazed bays with concrete bands and splayed corners ----------
  function banda(y0, y1){
    caja(X0 + CH, XA, y0, y1, ZB, ZL, 'concreto', CO);
    caja(XB, X1 - CH, y0, y1, ZB, ZL, 'concreto', CO);
    for (const s of [0, 1]) {
      const xe = s ? X1 : X0, xi = s ? X1 - CH : X0 + CH, xm = (xe + xi) / 2, zm = (ZB + ZL) / 2;
      cuad([xe, y0, ZL], [xi, y0, ZB], [xi, y1, ZB], [xe, y1, ZL], 'concreto', CO);
      cuad([xe, y0, ZL], [xm, y0, zm], [xi, y0, ZB], [xi, y0, ZL], 'concreto', CO);
      cuad([xe, y1, ZL], [xm, y1, zm], [xi, y1, ZB], [xi, y1, ZL], 'concreto', CO);
    }
  }
  for (let i = 0; i < NB; i++) {
    const y = B0 + i * H, g0 = y + 0.55, g1 = y + H;
    banda(y, g0);
    const vi = i === 3 ? OSC : GL[(i * 2 + 1) % 5];
    const vd = GL[(i * 3 + 2) % 5];
    ventana('frente', X0 + CH + 0.1, XA - 0.05, g0, g1, ZG, {vidrio: vi, marco: MA, nx: 5, ny: 1});
    ventana('frente', XB + 0.05, X1 - CH - 0.1, g0, g1, ZG, {vidrio: vd, marco: MA, nx: 4, ny: 1});
    if (i === 2) {
      const w = (XA - X0 - CH - 0.15) / 5;
      for (let k = 0; k < 5; k++)
        pano('frente', X0 + CH + 0.2 + k * w, X0 + CH + k * w + w, g0 + 0.09, g1 - 0.09, ZG - 0.03, 'vidrio', CORT);
    }
    for (const s of [0, 1]) {
      const d = s ? -1 : 1, xe = (s ? X1 : X0) + d * 0.12, xi = (s ? X1 : X0) + d * (CH + 0.08);
      cuad([xe, g0, ZL], [xi, g0, ZG], [xi, g1, ZG], [xe, g1, ZL], 'vidrio', s ? vd : vi);
      const mx = (xe + xi) / 2, mz = (ZL + ZG) / 2;
      caja(mx - 0.05, mx + 0.05, g0, g1, mz - 0.05, mz + 0.05, 'metal', MA);
      caja(xi - 0.06, xi + 0.06, g0, g1, ZG - 0.06, ZG + 0.06, 'metal', MA);
    }
  }
  banda(topB, topB + 0.8);

  // ---------- central body: brick spandrels, two groups of four panes ----------
  const xm = 18.05;
  for (let i = 0; i < NM; i++) {
    const y = B0 + i * H, g0 = y + 1.1, g1 = y + H;
    caja(XA, XB, y + 0.1, g0 - 0.08, ZM, ZC, 'ladrillo', BR2);
    caja(XA, XB, y, y + 0.1, ZM - 0.02, ZC, 'concreto', TE);
    caja(XA, XB, g0 - 0.08, g0, ZM - 0.04, ZC, 'concreto', CO);
    const a = [[XA + 0.12, xm - 0.18], [xm + 0.18, XB - 0.12]];
    for (let k = 0; k < 2; k++) {
      const v = (i === 3 && k === 0) ? OSC : GL[(i * 2 + k * 3) % 5];
      ventana('frente', a[k][0], a[k][1], g0, g1, ZC, {vidrio: v, marco: MA, nx: 4, ny: 1});
      const w = (a[k][1] - a[k][0]) / 4;
      if ((i + k) % 3 !== 0) {
        const q = (i * 3 + k * 2) % 4;
        pano('frente', a[k][0] + q * w + 0.08, a[k][0] + (q + 1) * w - 0.08, g0 + 0.09, g1 - 0.09, ZC - 0.03, 'vidrio', CORT);
      }
    }
    caja(xm - 0.18, xm + 0.18, g0, g1, ZM + 0.08, ZC, 'liso', 0x57504b);
  }

  // ---------- stepped rear wings with balconies ----------
  const alas = [
    [2.6, X0, 15, 11, 0], [0.4, 2.6, 19, 10, 0],
    [X1, 32.2, 15, 11, 1], [32.2, 35, 19, 10, 1]
  ];
  for (const [a, b, z, n, lado] of alas) {
    const t = B0 + n * H;
    caja(a, b, 0, t + 0.6, z, ZF, 'ladrillo', BR);
    caja(a, b, t + 0.6, t + 0.8, z, ZF, 'concreto', CO);
    const p0 = lado ? a : a + 0.3, p1 = lado ? b - 0.3 : b;
    for (let i = 0; i < n; i++) {
      const y = B0 + i * H;
      ventana('frente', p0 + 0.15, p1 - 0.15, y + 0.15, y + 2.4, z, {vidrio: GL[(i + lado * 2) % 5], marco: MA, nx: 2, ny: 1});
      if (i > 0) {
        caja(p0, p1, y - 0.1, y + 0.08, z - 1.15, z, 'concreto', CO);
        caja(p0, p1, y + 0.08, y + 0.7, z - 1.15, z - 1.0, 'concreto', CO);
        caja(p0, p0 + 0.12, y + 0.08, y + 0.7, z - 1.0, z, 'concreto', CO);
        caja(p1 - 0.12, p1, y + 0.08, y + 0.7, z - 1.0, z, 'concreto', CO);
        baranda('frente', p0, p1, y + 0.7, z - 1.08, {alto: 0.35, color: OS, cada: 0.7});
      }
    }
  }
  // small windows on the outer flanks
  for (let i = 0; i < 10; i++) {
    const y = B0 + i * H;
    for (const c of [20.6, 23.8]) {
      ventana('izq', c, c + 1.2, y + 0.95, y + 2.2, 0.4, {vidrio: GL[i % 5], marco: MA, nx: 2, ny: 1});
      ventana('der', c, c + 1.2, y + 0.95, y + 2.2, 35, {vidrio: GL[(i + 2) % 5], marco: MA, nx: 2, ny: 1});
    }
  }

  // ---------- rear facade ----------
  for (let i = 0; i < NB; i++) {
    const y = B0 + i * H;
    caja(X0, X1, y - 0.1, y + 0.12, ZF, ZF + 0.12, 'concreto', CO);
    rejilla(X0, X1, y + 0.9, y + 2.4, 7, 1, (a0, a1, y0, y1, k) => {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, ZF, {vidrio: GL[(i + k) % 5], marco: MA, nx: 2, ny: 1});
    });
  }

  // ---------- roofs ----------
  function pretil(a, b, z0, z1, y, h, mat, col){
    caja(a, b, y, y + h, z0, z0 + 0.2, mat, col);
    caja(a, b, y, y + h, z1 - 0.2, z1, mat, col);
    caja(a, a + 0.2, y, y + h, z0 + 0.2, z1 - 0.2, mat, col);
    caja(b - 0.2, b, y, y + h, z0 + 0.2, z1 - 0.2, mat, col);
  }
  pretil(X0, XA, ZL, ZF, topB, 0.8, 'ladrillo', BR);
  pretil(XB, X1, ZL, ZF, topB, 0.8, 'ladrillo', BR);
  pretil(XA, XB, ZM, ZF, topM, 0.8, 'ladrillo', BR2);
  caja(XA, XB, topM + 0.8, topM + 0.9, ZM - 0.03, ZM + 0.25, 'concreto', CO);
  techo(XA + 0.2, XB - 0.2, ZC, ZF - 0.2, topM + 0.03, 'concreto', TE);
  techo(X0 + 0.2, XA, ZL + 0.2, ZF - 0.2, topB + 0.03, 'concreto', TE);
  techo(XB, X1 - 0.2, ZL + 0.2, ZF - 0.2, topB + 0.03, 'concreto', TE);
  caja(14.6, 20.8, topM, 38.5, 15.5, 22, 'ladrillo', BR);
  caja(14.4, 21, 38.5, 38.7, 15.3, 22.2, 'concreto', CO);
  ventana('frente', 15.4, 17.2, topM + 1, topM + 2.2, 15.5, {vidrio: GL[1], marco: MA, nx: 2, ny: 1});

  // ---------- entrance pavilion: long concrete beam ----------
  caja(6.5, 24.8, 3.1, 4.1, -0.5, 4.5, 'concreto', CO2);
  caja(6.5, 24.8, 4.1, 4.16, -0.55, 4.5, 'concreto', 0xc6c8c2);
  caja(20.8, 23.6, 3.1, 3.5, 4.5, 8.05, 'concreto', CO2);
  for (const x of [10, 14, 17.2, 20.4, 23.5]) {
    caja(x - 0.17, x + 0.17, 3.72, 3.84, -0.72, -0.5, 'concreto', CO);
    caja(x - 0.1, x + 0.1, 3.62, 3.72, -0.68, -0.5, 'metal', OS);
  }
  // stone-clad porter's lodge
  caja(16.2, 21.3, 0, 3.1, 0.1, 4.2, 'concreto', PI);
  caja(16.15, 21.32, 0, 0.12, 0.05, 0.1, 'concreto', 0x55585a);
  caja(16.2, 21.3, 1.62, 1.68, 0.05, 0.1, 'concreto', 0x85898a);
  ventana('frente', 16.45, 19.1, 1.7, 2.72, 0.1, {vidrio: 0x5d6b66, marco: OS, nx: 1, ny: 1});
  for (const x of [18.5, 18.85]) caja(x, x + 0.06, 1.75, 2.67, 0.03, 0.1, 'metal', 0x8fa39c);
  ventana('izq', 0.4, 1.8, 1.7, 2.72, 16.2, {vidrio: 0x5d6b66, marco: OS});
  aviso('frente', 20.35, 21.15, 2.72, 3.02, 0.07, '88-96', {fondo: PI, tinta: 0xc9cbc8});
  aviso('frente', 19.35, 20.4, 2.24, 2.48, 0.07, 'EDIFICIO', {fondo: PI, tinta: 0xe0e2df});
  aviso('frente', 19.35, 20.95, 1.98, 2.22, 0.07, 'MONTECARLO', {fondo: PI, tinta: 0xe0e2df});
  // pedestrian door
  caja(21.3, 22.7, 0, 0.12, 0.1, 1.2, 'concreto', CO);
  caja(21.3, 22.6, 0.12, 3.1, 0.75, 0.85, 'metal', 0x2c2928);
  for (let k = 0; k < 9; k++) {
    const x = 21.42 + k * 0.135;
    caja(x, x + 0.045, 0.3, 1.6, 0.69, 0.75, 'metal', 0x4a4441);
    caja(x, x + 0.045, 2.1, 2.95, 0.69, 0.75, 'metal', 0x4a4441);
  }
  caja(21.34, 22.58, 1.68, 2.02, 0.68, 0.75, 'metal', OS);
  caja(22.6, 22.9, 0, 3.1, 0.1, 4.2, 'concreto', 0x77756f);
  // vehicle gate
  caja(6.7, 7.3, 0, 3.1, 0.3, 1, 'concreto', CO);
  caja(7.3, 16.2, 0.05, 2.85, 0.95, 1.03, 'metal', 0x342e2c);
  caja(7.3, 16.2, 0, 0.1, 0.9, 1.06, 'metal', OS);
  caja(7.3, 16.2, 2.8, 3.1, 0.9, 1.06, 'metal', OS);
  for (let k = 0; k < 44; k++) {
    const x = 7.36 + k * 0.2;
    caja(x, x + 0.09, 0.1, 2.8, 0.89, 0.95, 'metal', 0x4b4340);
  }
  caja(14.7, 14.82, 0.1, 2.8, 0.84, 0.95, 'metal', 0x262322);

  // ---------- garden fences on brick plinths ----------
  for (const [a, b] of [[0.35, 6.7], [22.9, 30.5]]) {
    caja(a, b, 0, 0.5, 0.2, 0.5, 'ladrillo', 0x76503f);
    baranda('frente', a, b, 0.5, 0.35, {alto: 1.9, color: OS, cada: 0.3});
  }
  // stepped wall beside the public stairs on the left
  caja(0, 0.35, 0, 3, 0, 7, 'ladrillo', BR);
  caja(0, 0.35, 0, 4.4, 7, 13, 'ladrillo', BR);
  caja(0, 0.4, 0, 5.8, 13, 19.2, 'ladrillo', BR);
  caja(0.35, 2.6, 0, B0, 13, 19, 'ladrillo', BR);
  caja(0.35, 2.6, B0, B0 + 0.5, 13, 13.25, 'concreto', CO);

  // ---------- right-hand access, No. 88-62 ----------
  caja(30.5, 36, 0, 3, 1.5, 1.85, 'ladrillo', BR2);
  caja(30.5, 36, 3, 3.1, 1.46, 1.89, 'ladrillo', BR);
  caja(35.6, 36, 0, 4.4, 1.85, 6.6, 'ladrillo', BR2);
  aviso('frente', 32.6, 33.6, 2.35, 2.7, 1.47, '88-62', {fondo: BR2, tinta: 0x2b2624});
  for (const x of [32, 33.2, 34.6]) pano('frente', x, x + 0.5, 1.65, 2.2, 1.48, 'liso', 0x6b3f2e);
  caja(32.2, 42, 0, 4.2, 6.5, ZF, 'ladrillo', BR2);
  caja(32.2, 42, 4.2, 4.4, 6.4, 6.8, 'concreto', CO);
  caja(36.3, 41.7, 2.75, 2.9, 6.38, 6.5, 'metal', OS);
  pano('frente', 36.3, 41.7, 0, 2.75, 6.47, 'liso', 0x3a2418);
  for (let k = 0; k < 13; k++) {
    const y = 0.05 + k * 0.207;
    caja(36.35, 38.97, y, y + 0.17, 6.4, 6.5, 'liso', k % 3 ? 0x7d5236 : 0x91623f);
    caja(39.03, 41.65, y, y + 0.17, 6.4, 6.5, 'liso', k % 3 === 1 ? 0x91623f : 0x7d5236);
  }
  // stepped terraces over the garage
  baranda('frente', 36, 42, 4.4, 6.6, {alto: 0.9, color: OS, cada: 0.4});
  caja(X1, 40, 0, 6.6, 12, ZF, 'concreto', CO);
  ventana('frente', 30, 34.4, 4.4, 6.2, 12, {vidrio: GL[1], marco: MA, nx: 4, ny: 1});
  ventana('frente', 35, 39.4, 4.4, 6.2, 12, {vidrio: GL[3], marco: MA, nx: 4, ny: 1});
  caja(X1, 40, 6.6, 6.9, 11.8, 12.1, 'concreto', CO);
  baranda('frente', X1, 40, 6.9, 11.95, {alto: 0.9, color: MA, vidrio: 0xa9b8ba});
  caja(35, 38, 6.6, 9.4, 17, ZF, 'ladrillo', BR);
  ventana('frente', 35.4, 37.6, 6.8, 9, 17, {vidrio: GL[2], marco: MA, nx: 3, ny: 1});
  caja(35, 38, 9.4, 9.7, 16.8, ZF, 'concreto', CO);
  baranda('frente', 35, 38, 9.7, 16.9, {alto: 0.9, color: MA, vidrio: 0xa9b8ba});
}
