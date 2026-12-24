export const medidas = { ancho: 15, fondo: 27, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6449, BR2 = 0x7c4a39, BR3 = 0x5e382c, MK = 0x44382e, COL = 0x5f5143;
  const GL = 0x8d9a9f, GLD = 0x3a4446, CON = 0xa9a196, NEG = 0x1c1a19;
  const H = 15.5, R = 15.0, F = 1.8, W = 2.0, XD = 14.7;

  // ---------- main volumes, following the lot with its left patio ----------
  caja(0, XD, 0, R, W, 11, 'ladrillo', BR);
  caja(2.6, XD, 0, R, 11, 15, 'ladrillo', BR);
  caja(0.1, XD, 0, R, 15, 26.9, 'ladrillo', BR);
  techo(0.2, 14.5, 2.1, 11, R + 0.02, 'concreto', 0x8b8781);
  techo(2.8, 14.5, 11, 15, R + 0.02, 'concreto', 0x8b8781);
  techo(0.3, 14.5, 15, 26.7, R + 0.02, 'concreto', 0x8b8781);

  // parapets
  const pre = (x0, x1, z0, z1) => {
    caja(x0, x1, R - 0.05, H - 0.08, z0, z1, 'ladrillo', BR);
    caja(x0, x1, H - 0.08, H, z0, z1, 'ladrillo', BR2);
  };
  pre(0, 0.2, W, 11);
  pre(0.2, 2.8, 10.8, 11);
  pre(2.6, 2.8, 11, 15);
  pre(0.1, 2.8, 15, 15.2);
  pre(0.1, 0.3, 15.2, 26.9);
  pre(0.3, XD, 26.7, 26.9);
  pre(14.5, XD, W, 26.7);

  // ---------- front brick skin, with recessed window strips ----------
  caja(0, 1.2, 0, H, F, W, 'ladrillo', BR);
  caja(1.2, 5.5, 0, 2.55, F, W, 'ladrillo', BR);
  caja(5.5, 7.75, 1.4, 2.55, F, W, 'ladrillo', BR);
  caja(7.75, 9.3, 1.4, H, F, W, 'ladrillo', BR);
  caja(4.75, 6.4, 4.1, H, F, W, 'ladrillo', BR);
  caja(1.2, 4.75, 14.95, H, F, W, 'ladrillo', BR);
  caja(6.4, 7.75, 14.95, H, F, W, 'ladrillo', BR);
  // corbelled band at the top
  caja(0, 7.9, 15.28, H, 1.7, F, 'ladrillo', BR2);
  caja(0, 7.9, 15.14, 15.28, 1.75, F, 'ladrillo', BR3);

  // ---------- upper windows of the set-back facade ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 5.35 + 2.7 * k, y1 = y0 + 1.42;
    const g = k === 0 ? GLD : GL;
    ventana('frente', 1.25, 1.6, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    ventana('frente', 1.6, 2.85, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    caja(2.85, 3.2, y0, y1, 1.92, W, 'metal', COL);
    ventana('frente', 3.2, 4.4, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    ventana('frente', 4.4, 4.73, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    ventana('frente', 6.42, 6.72, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    ventana('frente', 6.72, 7.73, y0, y1, W, {vidrio: g, marco: MK, grosor: 0.05});
    // sloping soldier-course sills
    caja(1.12, 4.75, y0 - 0.17, y0, 1.72, W, 'ladrillo', BR2);
    caja(6.4, 7.83, y0 - 0.17, y0, 1.72, W, 'ladrillo', BR2);
    // soldier-course lintels
    if (k < 3) {
      caja(1.2, 4.75, y1, y1 + 0.15, 1.95, W, 'ladrillo', BR2);
      caja(6.4, 7.75, y1, y1 + 0.15, 1.95, W, 'ladrillo', BR2);
    }
  }

  // ---------- ground-floor strip window with white security grille ----------
  const gy0 = 2.7, gy1 = 4.05;
  caja(1.05, 7.87, 2.52, gy0, 1.68, W, 'ladrillo', BR2);
  ventana('frente', 1.22, 1.5, gy0, gy1, W, {vidrio: GLD, marco: MK, grosor: 0.05});
  ventana('frente', 1.5, 2.85, gy0, gy1, W, {vidrio: GLD, marco: MK, grosor: 0.05});
  caja(2.85, 3.2, gy0, gy1, 1.9, W, 'metal', COL);
  ventana('frente', 3.2, 7.4, gy0, gy1, W, {vidrio: GLD, marco: MK, grosor: 0.05});
  ventana('frente', 7.4, 7.73, gy0, gy1, W, {vidrio: GLD, marco: MK, grosor: 0.05});
  const reja = (a, b, n) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.009, x + 0.009, gy0, gy1, 1.92, W, 'metal', 0xd9dad6);
    }
    for (let j = 1; j < 7; j++) {
      const y = gy0 + (gy1 - gy0) * j / 7;
      caja(a, b, y - 0.009, y + 0.009, 1.92, W, 'metal', 0xd9dad6);
    }
  };
  reja(1.24, 2.85, 8);
  reja(3.2, 7.71, 22);
  aviso('frente', 1.55, 2.8, 2.86, 3.7, 1.9, 'VENDO 310 320 2220', {fondo: 0xe9e6a0, tinta: 0x111111});
  aviso('frente', 5.85, 6.95, 2.9, 3.7, 1.9, 'VENDO REMODELADO 301 569 4115', {fondo: 0xe6dfe0, tinta: 0xa8433f});

  // ---------- garage ----------
  pano('frente', 5.5, 9.3, 0, 1.4, 1.99, 'metal', 0x2c221e);
  for (let j = 0; j < 9; j++) {
    const y = 0.08 + j * 0.145;
    caja(5.6, 7.33, y, y + 0.07, 1.94, W, 'metal', 0x44352d);
    caja(7.47, 9.2, y, y + 0.07, 1.94, W, 'metal', 0x44352d);
  }
  caja(7.33, 7.47, 0, 1.36, 1.91, W, 'metal', 0x3a2d27);
  caja(5.5, 5.6, 0, 1.36, 1.88, W, 'metal', 0x3a2d27);
  caja(9.2, 9.3, 0, 1.36, F, W, 'concreto', CON);
  caja(5.45, 9.3, 1.34, 1.44, 1.76, W, 'concreto', CON);
  aviso('frente', 6.05, 6.9, 0.55, 0.8, 1.93, 'PRECAUCIÓN PUERTA AUTOMÁTICA', {fondo: 0xd9b24a, tinta: 0x1a1a1a});
  aviso('frente', 7.4, 7.6, 1.48, 1.66, 1.79, '♿', {fondo: 0x2a62b0, tinta: 0xffffff});
  caja(7.36, 7.62, 1.8, 2.05, 1.66, F, 'metal', 0xd8d8d2);

  // wall lamps
  caja(0.8, 0.94, 2.8, 3.22, 1.68, F, 'metal', NEG);
  caja(8.62, 8.76, 2.8, 3.22, 1.68, F, 'metal', NEG);

  // ---------- triangular brick rib with corbelled foot ----------
  const rx0 = 7.95, rx1 = 8.61, rm = 8.28, rz = 1.5, rb = 3.0;
  cuad([rx0, rb, F], [rm, rb, rz], [rm, H, rz], [rx0, H, F], 'ladrillo', BR);
  cuad([rm, rb, rz], [rx1, rb, F], [rx1, H, F], [rm, H, rz], 'ladrillo', BR);
  cuad([rm - 0.03, 2.1, F], [rm, 2.1, F - 0.01], [rm, rb, rz], [rx0, rb, F], 'ladrillo', BR2);
  cuad([rm, 2.1, F - 0.01], [rm + 0.03, 2.1, F], [rx1, rb, F], [rm, rb, rz], 'ladrillo', BR2);
  cuad([rx0, H, F], [rm, H, rz], [rx1, H, F], [rm, H, F + 0.05], 'ladrillo', BR2);
  // toothed brick joints
  for (let i = 0; i < 46; i++) {
    const y = 3.05 + i * 0.27;
    caja(7.86, 7.99, y, y + 0.12, 1.71, F, 'ladrillo', BR3);
    if (y > 4.1) caja(9.08, 9.22, y, y + 0.12, 1.71, F, 'ladrillo', BR3);
  }

  // ---------- right-hand bay, chamfered at both ends ----------
  caja(9.3, XD, 4.05, H, 1.3, W, 'ladrillo', BR);
  const prisma = (y0, y1, d, mat, col) => {
    const a = [9.3 + 1.22 * d, 1.3], b = [10.2 + 0.53 * d, d];
    const c = [13.8 - 0.53 * d, d], e = [14.7 - 1.22 * d, 1.3];
    const q = (p, r) => cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], mat, col);
    q(a, b); q(b, c); q(c, e);
    const t = y => cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [e[0], y, e[1]], mat, col);
    t(y0); t(y1);
  };
  for (let k = 0; k < 4; k++) {
    const s = 4.05 + 2.7 * k, v0 = s + 1.2, v1 = s + 2.7;
    prisma(s, s + 0.17, 0, 'ladrillo', BR2);
    prisma(s + 0.17, v0 - 0.15, 0.05, 'ladrillo', BR);
    prisma(v0 - 0.15, v0, 0, 'ladrillo', BR2);
    prisma(v0, v0 + 0.07, 0.09, 'metal', MK);
    prisma(v0 + 0.07, v1 - 0.07, 0.13, 'vidrio', k === 0 ? 0x5d696c : GL);
    prisma(v1 - 0.07, v1, 0.09, 'metal', MK);
    // frames
    caja(10.24, 10.31, v0, v1, 0.09, 0.17, 'metal', MK);
    caja(13.69, 13.76, v0, v1, 0.09, 0.17, 'metal', MK);
    caja(11.4, 11.43, v0, v1, 0.1, 0.16, 'metal', MK);
    caja(12.57, 12.6, v0, v1, 0.1, 0.16, 'metal', MK);
    caja(9.42, 9.52, v0, v1, 1.2, 1.32, 'metal', MK);
    caja(14.48, 14.58, v0, v1, 1.2, 1.32, 'metal', MK);
    caja(9.8, 9.86, v0, v1, 0.7, 0.82, 'metal', MK);
    caja(14.14, 14.2, v0, v1, 0.7, 0.82, 'metal', MK);
    // toothed corners in the spandrels
    for (let i = 0; i < 5; i++) {
      const y = s + 0.2 + i * 0.17;
      caja(10.18, 10.31, y, y + 0.08, 0.01, 0.13, 'ladrillo', BR3);
      caja(13.69, 13.82, y, y + 0.08, 0.01, 0.13, 'ladrillo', BR3);
    }
  }
  prisma(14.85, 15.3, 0, 'ladrillo', BR2);
  prisma(15.3, H, 0, 'concreto', 0x8a6350);
  // pale soffit
  cuad([9.35, 4.04, 1.3], [10.22, 4.04, 0.03], [13.78, 4.04, 0.03], [14.65, 4.04, 1.3], 'liso', 0xc9c4ba);

  // ---------- recessed entrance under the bay ----------
  caja(9.3, XD, 0, 1.2, 0.05, W, 'ladrillo', BR);
  techo(9.3, XD, 0.05, W, 1.21, 'concreto', CON);
  caja(9.3, 10.3, 1.2, 4.05, F, W, 'ladrillo', BR);
  caja(13.45, XD, 1.2, 4.05, F, W, 'ladrillo', BR);
  caja(10.3, 13.45, 3.8, 4.05, F, W, 'ladrillo', BR2);
  ventana('frente', 10.3, 11.3, 1.22, 3.8, W, {vidrio: 0x2b3133, marco: NEG});
  ventana('frente', 11.3, 12.5, 1.22, 3.8, W, {vidrio: 0x2b3133, marco: NEG, nx: 2});
  ventana('frente', 12.5, 13.45, 1.22, 3.8, W, {vidrio: 0x2b3133, marco: NEG});
  caja(11.84, 11.88, 2.0, 2.7, 1.9, W, 'metal', 0xc5c7c8);
  caja(11.93, 11.97, 2.0, 2.7, 1.9, W, 'metal', 0xc5c7c8);
  // stainless railing
  caja(9.4, 14.6, 2.1, 2.15, 0.13, 0.18, 'metal', 0xc9cccd);
  caja(9.4, 14.6, 1.65, 1.68, 0.14, 0.17, 'metal', 0xc9cccd);
  for (let i = 0; i < 6; i++) {
    const x = 9.4 + i * 1.03;
    caja(x, x + 0.05, 1.2, 2.12, 0.13, 0.18, 'metal', 0xc9cccd);
  }
  // small plates beside the entrance and stepped MUSCA lettering
  aviso('frente', 9.75, 10.05, 3.55, 3.7, 1.78, 'CÁMARAS', {fondo: 0xd8c23a, tinta: 0x222222});
  aviso('frente', 9.75, 10.05, 3.33, 3.51, 1.78, 'AVISO', {fondo: 0xdfe5ea, tinta: 0x2b4a80});
  const letras = ['M', 'U', 'S', 'C', 'A'];
  for (let i = 0; i < 5; i++) {
    const x = 13.52 + i * 0.17, y = 3.5 - i * 0.4;
    aviso('frente', x, x + 0.34, y, y + 0.38, 1.78, letras[i], {fondo: BR, tinta: 0x15110f});
  }

  // ---------- right side: rib, chimney and toothed joints ----------
  caja(14.4, 14.85, 0, 15.9, 2.5, 3.8, 'ladrillo', BR);
  caja(13.9, 14.94, 0, 17.6, 4.3, 6.5, 'ladrillo', BR);
  caja(13.88, 14.95, 17.6, 17.8, 4.28, 6.52, 'ladrillo', BR2);
  pano('frente', 14.2, 14.65, 17.2, 17.5, 4.27, 'liso', NEG);
  for (let i = 0; i < 40; i++) {
    const y = 4.2 + i * 0.28;
    caja(14.65, 14.8, y, y + 0.12, 2.22, 2.34, 'ladrillo', BR3);
    caja(14.65, 14.9, y, y + 0.12, 4.02, 4.14, 'ladrillo', BR3);
  }

  // inferred windows: rear part of right side, patio and back
  for (let k = 0; k < 5; k++) {
    const y0 = 2.7 + 2.65 * k, y1 = y0 + 1.35;
    for (let i = 0; i < 4; i++) {
      const z = 9.5 + i * 4.3;
      ventana('der', z, z + 1.5, y0, y1, XD, {vidrio: GL, marco: MK, nx: 2});
      caja(XD - 0.05, XD + 0.1, y0 - 0.15, y0, z - 0.08, z + 1.58, 'ladrillo', BR2);
    }
    ventana('izq', 12, 14, y0, y1, 2.6, {vidrio: GL, marco: MK, nx: 2});
    const xs = [[1.2, 3.8], [4.9, 6.5], [8.2, 9.8], [10.9, 13.5]];
    for (const [a, b] of xs) {
      ventana('fondo', a, b, y0, y1, 26.9, {vidrio: GL, marco: MK, nx: b - a > 2 ? 3 : 2});
      caja(a - 0.08, b + 0.08, y0 - 0.15, y0, 26.85, 26.99, 'ladrillo', BR2);
    }
  }
  caja(6.9, 7.8, 0, 2.2, 26.85, 26.95, 'metal', MK);

  // ---------- roof: stair and lift housing ----------
  caja(5, 8.6, R - 0.05, 17.2, 9, 13, 'ladrillo', BR);
  caja(4.9, 8.7, 17.2, 17.35, 8.9, 13.1, 'concreto', CON);
  pano('frente', 5.5, 6.4, R + 0.03, 17, 8.98, 'metal', 0x55504a);
  caja(9.8, 11.2, R - 0.05, 15.6, 16, 17.4, 'concreto', CON);
  caja(9.9, 11.1, 15.6, 15.7, 16.1, 17.3, 'vidrio', GL);
}
