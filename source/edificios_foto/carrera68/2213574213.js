export const medidas = { ancho: 9.1, fondo: 16.9, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1b1f, NEGRO2 = 0x141316, LADO = 0x352d2b, BLANCO = 0xe6e6e2;
  const AZUL = 0x1f5f8f, AZUL2 = 0x1c4a94, VID = 0x2b2a30, MARCO = 0x18171a;
  const GRIS = 0x77736d, TECHO = 0x5d5b58;
  const L = 0.12, R = 8.95, Z0 = 0.1;

  // ---------- volumes ----------
  caja(L, R, 0, 7.9, Z0, 10.15, 'liso', LADO);
  caja(L, R, 7.9, 9.2, Z0, 7.8, 'liso', LADO);
  // rear part of the roof, sloping down
  inclinado(L, R, 9.2, 7.8, 8.0, 10.15, 'metal', TECHO);
  for (const x of [L, R]) cuad([x, 7.9, 7.8], [x, 9.2, 7.8], [x, 8.0, 10.15], [x, 7.9, 10.15], 'liso', LADO);
  pano('fondo', L, R, 7.9, 8.0, 10.15, 'liso', LADO);
  // rear wings around the patio
  caja(L, 4.45, 0, 6.2, 10.15, 16.85, 'concreto', GRIS);
  caja(4.45, R, 0, 6.2, 13.05, 16.85, 'concreto', GRIS);
  techo(L, 4.45, 10.15, 16.85, 6.22, 'concreto', TECHO);
  techo(4.45, R, 13.05, 16.85, 6.22, 'concreto', TECHO);
  // main roof: metal deck with ribs and edge trims
  techo(L, R, Z0, 7.8, 9.22, 'metal', TECHO);
  for (let i = 1; i < 11; i++) caja(L + i * 0.8, L + i * 0.8 + 0.05, 9.2, 9.26, 0.3, 7.8, 'metal', 0x6a6865);
  caja(L, L + 0.1, 9.2, 9.32, 0.15, 7.8, 'metal', 0x3d4650);
  caja(R - 0.1, R, 9.2, 9.32, 0.15, 7.8, 'metal', 0x3d4650);
  // dark corrugated cladding on the exposed party walls
  for (let z = 0.4; z < 7.7; z += 0.45) {
    caja(R, R + 0.03, 5.5, 9.2, z, z + 0.08, 'metal', 0x2a2423);
    caja(L - 0.015, L, 6.5, 9.2, z, z + 0.08, 'metal', 0x2a2423);
  }
  // small rooftop box and antenna
  caja(0.7, 2.3, 9.2, 10.05, 3.2, 5.2, 'concreto', 0x6f6d6a);
  caja(7.1, 7.14, 9.2, 10.25, 1.4, 1.44, 'metal', 0x55565a);
  caja(6.7, 7.55, 10.05, 10.08, 1.4, 1.44, 'metal', 0x55565a);
  caja(6.85, 7.4, 9.85, 9.88, 1.4, 1.44, 'metal', 0x55565a);

  // ---------- main facade, black skin ----------
  pano('frente', L, R, 0, 9.2, 0.09, 'liso', NEGRO);
  // third floor: continuous dark glazing
  ventana('frente', 0.2, 4.5, 7.58, 9.05, 0.07, {vidrio: VID, marco: MARCO, nx: 5, ny: 2, grosor: 0.06});
  ventana('frente', 4.58, 8.88, 7.58, 9.05, 0.07, {vidrio: VID, marco: MARCO, nx: 5, ny: 2, grosor: 0.06});
  // second floor: dark window band
  const vs = [[0.3, 1.45], [1.52, 2.95], [3.02, 4.42], [4.7, 6.05], [6.12, 7.45], [7.52, 8.8]];
  for (const v of vs) ventana('frente', v[0], v[1], 4.5, 5.75, 0.07, {vidrio: 0x3a3436, marco: MARCO, nx: 2, grosor: 0.06});
  // black piers and ledge
  for (const x of [L, 4.46, 8.83]) caja(x, x + 0.12, 4.25, 9.1, -0.03, Z0, 'metal', NEGRO2);
  caja(L, R, 4.25, 4.42, -0.05, Z0, 'liso', NEGRO2);

  // ---------- top sign strip ----------
  caja(L, 4.52, 9.08, 9.6, -0.15, 0.2, 'liso', 0x24506a);
  caja(4.52, R, 9.08, 9.6, -0.15, 0.2, 'liso', NEGRO2);
  aviso('frente', 0.2, 4.48, 9.14, 9.54, -0.17, '320 691 7831 - 601 329 0540', {fondo: 0x24506a, tinta: 0xf0f0ee});
  aviso('frente', 4.58, 8.88, 9.14, 9.54, -0.17, '316 694 0709 • 601 225 4785', {fondo: NEGRO2, tinta: 0xf0f0ee});

  // ---------- big signs between floors ----------
  caja(L, 4.52, 5.82, 7.55, -0.12, Z0, 'liso', AZUL);
  caja(4.52, R, 5.82, 7.55, -0.12, Z0, 'liso', NEGRO2);

  // ellipse drawn with strips; f maps (u, v) to a 3D point
  const elipse = (f, cu, cv, ru, rv, color) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const c0 = Math.cos(t0) * ru, c1 = Math.cos(t1) * ru;
      const s0 = Math.max(0.004, Math.sin(t0) * rv), s1 = Math.max(0.004, Math.sin(t1) * rv);
      cuad(f(cu + c0, cv - s0), f(cu + c0, cv + s0), f(cu + c1, cv + s1), f(cu + c1, cv - s1), 'liso', color);
    }
  };
  const plano = z => (u, v) => [u, v, z];

  // InTec Safety
  aviso('frente', 2.1, 4.4, 7.3, 7.49, -0.135, 'www.intecsafety.com', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.2, 0.95, 7.28, 7.49, -0.135, 'Avda.', {fondo: AZUL, tinta: 0xffffff});
  elipse(plano(-0.135), 2.25, 6.75, 1.22, 0.5, 0xeef2f5);
  elipse(plano(-0.145), 2.27, 6.75, 1.12, 0.42, 0x2a78ad);
  aviso('frente', 1.42, 3.12, 6.52, 7.0, -0.16, 'InTec', {fondo: 0x2a78ad, tinta: 0xffffff});
  aviso('frente', 2.35, 3.45, 6.1, 6.32, -0.16, 'SAFETY', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.18, 4.46, 5.86, 6.05, -0.135, 'PELICULAS DE SEGURIDAD, CONTROL SOLAR, POLARIZADOS', {fondo: AZUL, tinta: 0xffffff});

  // Carpas Full de Colombia
  aviso('frente', 4.8, 8.75, 7.0, 7.5, -0.135, 'CARPAS FULL', {fondo: NEGRO2, tinta: 0xf2f2ee});
  aviso('frente', 7.3, 8.75, 6.76, 6.98, -0.135, 'DE COLOMBIA', {fondo: NEGRO2, tinta: 0xe0e0dc});
  aviso('frente', 4.8, 6.25, 6.15, 6.85, -0.135, 'CFC', {fondo: NEGRO2, tinta: 0xf2f2ee});
  const e = -0.14;
  cuad([6.2, 6.82, e], [6.62, 6.6, e], [6.72, 6.5, e], [6.55, 6.42, e], 'liso', 0xe8eadc);
  cuad([7.02, 6.98, e], [6.88, 6.6, e], [6.72, 6.45, e], [6.62, 6.6, e], 'liso', 0xa9bd74);
  cuad([7.2, 6.18, e], [6.88, 6.6, e], [6.7, 6.52, e], [6.75, 6.4, e], 'liso', 0xc9d3a4);
  cuad([6.2, 6.14, e], [6.55, 6.45, e], [6.72, 6.52, e], [6.78, 6.38, e], 'liso', 0x8fa65c);
  aviso('frente', 4.75, 6.95, 5.87, 6.07, -0.135, 'www.carpasfulldecolombia.com', {fondo: NEGRO2, tinta: 0xffffff});
  aviso('frente', 7.4, 8.85, 5.87, 6.05, -0.135, 'ARQUITECTURA TEXTIL', {fondo: NEGRO2, tinta: 0xe0e0dc});

  // ---------- striped awnings ----------
  const YA = 4.25, YB = 2.98, YC = 2.74, ZB = -1.1;
  const toldo = (a0, a1, n, c1, c2) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a0 + i * w, x1 = x0 + w, c = i % 2 ? c2 : c1;
      cuad([x0, YB, ZB], [x1, YB, ZB], [x1, YA, Z0], [x0, YA, Z0], 'liso', c);
      cuad([x0, YC, ZB], [x1, YC, ZB], [x1, YB, ZB], [x0, YB, ZB], 'liso', c);
    }
    for (const x of [a0, a1]) {
      cuad([x, YA, Z0], [x, YB, ZB], [x, YC, ZB], [x, YC, Z0], 'liso', c1);
    }
    caja(a0, a1, YC, YC + 0.04, ZB + 0.01, ZB + 0.05, 'metal', 0x8a8a8a);
  };
  toldo(0.12, 3.75, 21, AZUL2, 0xe9edf2);
  toldo(5.35, 8.95, 23, 0x1f1e20, 0xe4e0d2);
  // logos on the slope of the awnings
  const falda = d => (u, v) => [u, YB + (YA - YB) * v + d, ZB + (Z0 - ZB) * v - d];
  elipse(falda(0.015), 1.95, 0.5, 0.85, 0.24, 0xdfe7ef);
  elipse(falda(0.025), 1.95, 0.5, 0.75, 0.17, 0x3f74b4);
  const barra = (a0, a1, v0, v1, c) => {
    const f = falda(0.035);
    cuad(f(a0, v0), f(a1, v0), f(a1, v1), f(a0, v1), 'liso', c);
  };
  barra(1.5, 2.4, 0.46, 0.55, 0xffffff);
  elipse(falda(0.015), 7.15, 0.52, 0.7, 0.2, 0x55585a);
  barra(6.7, 7.6, 0.54, 0.6, 0xe8e8e2);
  barra(6.85, 7.45, 0.42, 0.47, 0xb5c48a);

  // ---------- ground floor ----------
  // address panel between awnings
  caja(3.75, 5.35, 2.78, 4.25, -0.03, Z0, 'liso', NEGRO2);
  aviso('frente', 3.8, 5.32, 2.82, 3.04, -0.045, 'Av Cra 68 # 67F-32', {fondo: NEGRO2, tinta: 0xffffff});
  // white-framed glazed shopfront with double door
  ventana('frente', 0.25, 0.95, 0.05, 2.72, 0.07, {vidrio: 0x46505a, marco: BLANCO, ny: 2, grosor: 0.08});
  ventana('frente', 0.98, 1.85, 0.05, 2.72, 0.07, {vidrio: 0x46505a, marco: BLANCO, ny: 2, grosor: 0.1});
  ventana('frente', 1.87, 2.74, 0.05, 2.72, 0.07, {vidrio: 0x46505a, marco: BLANCO, ny: 2, grosor: 0.1});
  ventana('frente', 2.77, 3.22, 0.05, 2.72, 0.07, {vidrio: 0x46505a, marco: BLANCO, ny: 2, grosor: 0.08});
  caja(1.74, 1.78, 1.0, 1.5, -0.05, 0.08, 'metal', 0xb8babc);
  caja(1.94, 1.98, 1.0, 1.5, -0.05, 0.08, 'metal', 0xb8babc);
  // white vertical blade beside the shopfront
  caja(3.32, 3.42, 0.9, 2.78, -0.08, Z0, 'liso', BLANCO);
  // white slats on the black wall
  caja(3.6, 4.35, 2.26, 2.31, 0.03, Z0, 'liso', BLANCO);
  caja(3.6, 4.2, 2.0, 2.05, 0.03, Z0, 'liso', BLANCO);
  caja(3.6, 4.35, 1.74, 1.79, 0.03, Z0, 'liso', BLANCO);
  // display window with a thick white surround
  caja(4.6, 5.85, 1.2, 1.5, -0.08, Z0, 'liso', BLANCO);
  caja(4.6, 5.85, 2.4, 2.65, -0.08, Z0, 'liso', BLANCO);
  caja(4.6, 4.82, 1.5, 2.4, -0.08, Z0, 'liso', BLANCO);
  caja(5.63, 5.85, 1.5, 2.4, -0.08, Z0, 'liso', BLANCO);
  ventana('frente', 4.82, 5.63, 1.5, 2.4, 0.07, {vidrio: 0x24262c, marco: 0x2a292c, grosor: 0.05});
  // small notice and flush black door
  caja(6.72, 7.1, 1.85, 2.2, 0.04, Z0, 'liso', 0xd5d8da);
  pano('frente', 6.78, 7.04, 1.98, 2.12, 0.03, 'liso', 0x6d7f95);
  caja(7.4, 8.5, 0.05, 2.5, 0.05, Z0, 'metal', 0x242226);
  caja(8.32, 8.38, 1.05, 1.3, 0.0, 0.06, 'metal', 0x8a8a8a);
  // plinth
  caja(3.42, 7.4, 0, 0.15, 0.04, Z0, 'liso', 0x2c2a2c);
  caja(8.5, R, 0, 0.15, 0.04, Z0, 'liso', 0x2c2a2c);
  // white downpipe at the right end
  caja(8.84, 8.92, 0.1, 2.76, 0.0, Z0, 'metal', 0xcfcfca);

  // ---------- patio and rear ----------
  for (const y of [1.0, 4.0]) {
    ventana('fondo', 5.2, 6.5, y, y + 1.4, 10.15, {vidrio: 0x4a545c, marco: 0x8c8c88, nx: 2});
    ventana('fondo', 7.0, 8.3, y, y + 1.4, 10.15, {vidrio: 0x4a545c, marco: 0x8c8c88, nx: 2});
    ventana('der', 10.8, 12.2, y, y + 1.4, 4.45, {vidrio: 0x4a545c, marco: 0x8c8c88, nx: 2});
  }
  rejilla(0.5, 8.6, 3.4, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, 4.0, 5.3, 16.85, {vidrio: 0x4a545c, marco: 0x8c8c88, nx: 2, saliente: 0.04});
  }, {margenX: 0.35, margenY: 0.3});
  // low parapets on the rear wing
  caja(L, R, 6.2, 6.5, 16.7, 16.85, 'concreto', GRIS);
  caja(L, L + 0.12, 6.2, 6.5, 10.15, 16.7, 'concreto', GRIS);
  caja(R - 0.12, R, 6.2, 6.5, 13.05, 16.7, 'concreto', GRIS);
}
