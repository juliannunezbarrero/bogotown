export const medidas = { ancho: 16.5, fondo: 20.4, alto: 10.86 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', C = 'concreto', M = 'metal', S = 'liso', V = 'vidrio';
  const BR = 0xb0714a, BR2 = 0xa86a45, OSC = 0x5e3d2c, GRIS = 0x8f8b80;
  const VID = 0x27323a, VCL = 0xa9bccb, MAR = 0xc9ccca, NEG = 0x2b2c2d;
  const X = 1.1, R = 16.5, H = 10.8, T = 10.3, ZB = 19, E = X + 2.3, F = X + 6.3;

  // ---------- Main volumes ----------
  caja(E, R, 0, T, 2.2, ZB, L, BR);
  caja(X, E, 0, T, 0, 2.7, L, BR);
  caja(E, F, 8.6, T, 0, 2.2, L, BR);
  caja(F, R, 0, T, 0.3, 2.2, L, BR);
  caja(X, E, 0, 3, 2.7, 8.7, C, GRIS);
  caja(X, E, 8.6, T, 2.7, 8.7, L, BR);
  caja(X, E, 0, 8.6, 8.7, 12.4, C, 0x9b978b);
  caja(X, E, 8.6, T, 8.7, 12.4, L, BR);
  caja(X, E, 0, T, 12.4, ZB, L, BR);

  // ---------- Parapet, coping and roof ----------
  caja(X, R, T, H, 0, 0.25, L, BR);
  caja(X, R, T, H, ZB - 0.25, ZB, L, BR);
  caja(X, X + 0.25, T, H, 0.25, ZB - 0.25, L, BR);
  caja(R - 0.25, R, T, H, 0.25, ZB - 0.25, L, BR);
  caja(X - 0.03, R, H, H + 0.06, -0.03, 0.28, M, 0x4b4844);
  caja(X - 0.03, R, H, H + 0.06, ZB - 0.28, ZB + 0.03, M, 0x4b4844);
  caja(X - 0.03, X + 0.28, H, H + 0.06, 0.28, ZB - 0.28, M, 0x4b4844);
  caja(R - 0.28, R, H, H + 0.06, 0.28, ZB - 0.28, M, 0x4b4844);
  techo(X + 0.25, R - 0.25, 0.25, ZB - 0.25, T + 0.02, C, 0x77756f);
  caja(8, 10, T, T + 0.42, 9, 11, M, 0x9a9c9b);

  // ---------- Low rear wing with tiled slope ----------
  caja(X, R, 0, 4.5, ZB, 20.4, L, BR2);
  inclinado(X, R, 6, ZB, 4.55, 20.4, L, 0x7a4a38);
  for (const x of [X + 0.01, R - 0.01])
    cuad([x, 4.5, ZB], [x, 4.5, 20.4], [x, 4.55, 20.4], [x, 6, ZB], L, BR2);

  // ---------- Front skin, right-hand half ----------
  caja(F, R, 0, 0.5, 0, 0.3, L, BR);
  for (const [a, b] of [[6.3, 6.75], [10.55, 11.0], [15.0, 15.4]])
    caja(X + a, X + b, 0.5, 5.45, 0, 0.3, L, BR);
  caja(F, R, 5.45, 7.6, 0, 0.3, L, BR);
  caja(F, R, 8.6, T, 0, 0.3, L, BR);

  // Row of six small square windows, alternately tilted open
  let prev = F;
  for (let i = 0; i < 6; i++) {
    const a = X + 6.75 + i * 1.43, b = a + 0.97;
    caja(prev, a, 7.6, 8.6, 0, 0.3, L, BR);
    prev = b;
    ventana('frente', a, b, 7.6, 8.6, 0.28, {vidrio: VID, marco: 0x55585a, grosor: 0.06});
    if (i % 2 === 0) {
      cuad([a + 0.02, 7.64, -0.12], [b - 0.02, 7.64, -0.12], [b - 0.02, 8.6, 0.12], [a + 0.02, 8.6, 0.12], M, 0xe2e5e5);
      cuad([a + 0.09, 7.72, -0.13], [b - 0.09, 7.72, -0.13], [b - 0.09, 8.52, 0.07], [a + 0.09, 8.52, 0.07], V, VCL);
    }
  }
  caja(prev, R, 7.6, 8.6, 0, 0.3, L, BR);

  // Two large windows with timber slats, metal spandrel and lower glazing
  for (const [a0, b0] of [[6.75, 10.55], [11.0, 15.0]]) {
    const a = X + a0, b = X + b0;
    ventana('frente', a, b, 3.25, 5.45, 0.28, {vidrio: VID, marco: MAR, grosor: 0.09, saliente: 0.1});
    caja(a, b, 2.6, 3.25, 0.08, 0.3, M, 0x98a298);
    ventana('frente', a, b, 0.5, 2.6, 0.28, {vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.1, nx: 3});
    caja(a, a + 0.07, 0.5, 5.45, 0.03, 0.3, M, 0xd5d8d6);
    caja(b - 0.07, b, 0.5, 5.45, 0.03, 0.3, M, 0xd5d8d6);
    const n = 13, w = (b - a - 0.4) / n;
    for (let i = 0; i < n; i++) {
      const c = a + 0.2 + (i + 0.5) * w, d = ((i * 5) % 7 - 3) * 0.025;
      cuad([c - 0.05 - d, 3.25, 0.15], [c + 0.05 - d, 3.25, 0.15], [c + 0.05 + d, 5.45, 0.15], [c - 0.05 + d, 5.45, 0.15], S, i % 3 ? 0xb49c62 : 0x9b8450);
    }
  }

  // ---------- Entrance recess, triple height, oblique glazing ----------
  cuad([E, 0, 0], [X + 2.75, 0, 1], [X + 2.75, 8.6, 1], [E, 8.6, 0], L, BR2);
  cuad([X + 2.75, 0, 1], [X + 3.15, 0, 1], [X + 3.15, 8.6, 1], [X + 2.75, 8.6, 1], V, VID);
  caja(X + 3.15, X + 3.6, 0, 8.6, 0.8, 1.3, L, BR);
  const gx0 = X + 3.6, gx1 = F, gz0 = 1.1, gz1 = 2.12;
  const gz = x => gz0 + (gz1 - gz0) * (x - gx0) / (gx1 - gx0);
  const tira = (xa, xb, ya, yb, d, mat, col) =>
    cuad([xa, ya, gz(xa) - d], [xb, ya, gz(xb) - d], [xb, yb, gz(xb) - d], [xa, yb, gz(xa) - d], mat, col);
  tira(gx0, gx1, 0, 8.6, 0, V, VID);
  for (const y of [4.4, 6.25, 8.52]) {
    tira(gx0, gx1, y, y + 0.08, 0.04, M, 0x9da19f);
    caja(X + 2.75, X + 3.15, y, y + 0.08, 0.95, 1.03, M, 0x9da19f);
  }
  tira(gx0, gx1, 2.55, 3.0, 0.04, M, 0x868d89);
  tira(gx0, gx0 + 0.07, 0, 8.6, 0.05, M, 0x8a8e8c);
  tira(gx1 - 0.07, gx1, 0, 8.6, 0.05, M, 0x8a8e8c);
  for (const x of [4.35, 5.3, 6.0]) tira(X + x - 0.03, X + x + 0.03, 0, 2.55, 0.05, M, NEG);
  tira(X + 4.65, X + 5.0, 1.25, 1.6, 0.05, S, 0xdededa);
  tira(X + 4.72, X + 4.93, 1.32, 1.53, 0.06, S, NEG);
  // Entrance canopy
  caja(X + 2.2, X + 6.5, 2.45, 2.55, -0.8, 1.2, M, 0xb7bdba);
  caja(X + 2.2, X + 6.5, 2.4, 2.6, -0.85, -0.78, M, 0xd0d4d1);

  // ---------- Brick shadow joints ----------
  for (const y of [2.6, 4.6, 6.6, 8.65]) {
    caja(X, E, y, y + 0.06, -0.02, 0.01, S, OSC);
    caja(X - 0.02, X + 0.01, y, y + 0.06, 0, 2.7, S, OSC);
    if (y > 3) caja(X - 0.02, X + 0.01, y, y + 0.06, 12.4, ZB, S, OSC);
  }
  caja(F, R, 6.6, 6.66, -0.02, 0.01, S, OSC);
  caja(E, R, 8.65, 8.71, -0.02, 0.01, S, OSC);
  caja(X - 0.02, X + 0.01, 8.65, 8.71, 2.7, 12.4, S, OSC);

  // Rainwater spouts below the parapet
  for (const x of [1.2, 4.3, 7.4, 10.3, 13.5])
    caja(X + x - 0.05, X + x + 0.05, 10.05, 10.15, -0.28, 0.02, M, NEG);
  for (let i = 0; i < 6; i++)
    caja(X - 0.28, X + 0.02, 10.05, 10.15, 1.7 + i * 3.1, 1.8 + i * 3.1, M, NEG);

  // ---------- Sign with star, and street number ----------
  aviso('frente', X + 0.15, X + 1.25, 5.35, 5.85, -0.03, 'BNK', {fondo: BR, tinta: 0xd3d5d6});
  const sx = X + 1.62, sy = 5.6;
  caja(sx - 0.08, sx + 0.08, sy - 0.08, sy + 0.08, -0.06, 0.01, M, 0xb9bcbe);
  for (let k = 0; k < 5; k++) {
    const t = Math.PI / 2 + k * Math.PI * 2 / 5, q = Math.PI / 5;
    cuad([sx, sy, -0.07],
      [sx + 0.12 * Math.cos(t - q), sy + 0.12 * Math.sin(t - q), -0.07],
      [sx + 0.3 * Math.cos(t), sy + 0.3 * Math.sin(t), -0.07],
      [sx + 0.12 * Math.cos(t + q), sy + 0.12 * Math.sin(t + q), -0.07], M, 0xc6c9cb);
  }
  aviso('frente', X + 1.35, X + 2.05, 2.28, 2.52, -0.03, '83-74', {fondo: BR, tinta: 0x2a2320});

  // ---------- Left side facade ----------
  // Deep recess: oblique concrete wall and tall glazing
  cuad([X, 3, 8.7], [E, 3, 6.8], [E, 8.6, 6.8], [X, 8.6, 8.7], C, 0x77736b);
  ventana('izq', 2.8, 6.75, 3.05, 8.5, E, {vidrio: VID, marco: 0x6b6e6e, nx: 3, ny: 3});
  baranda('izq', 2.75, 8.6, 3, X + 0.1, {alto: 0.9, color: 0x55585a, cada: 0.3});

  // Eight small upper windows, some tilted open
  for (let i = 0; i < 8; i++) {
    const a = 9.0 + i * 1.22, b = a + 0.85;
    ventana('izq', a, b, 7.6, 8.55, X, {vidrio: VID, marco: 0x5a5d5e, grosor: 0.06});
    if (i === 1 || i === 3 || i === 4) {
      cuad([X - 0.35, 7.68, a], [X - 0.35, 7.68, b], [X - 0.05, 8.55, b], [X - 0.05, 8.55, a], M, 0xe2e5e5);
      cuad([X - 0.37, 7.75, a + 0.07], [X - 0.37, 7.75, b - 0.07], [X - 0.09, 8.48, b - 0.07], [X - 0.09, 8.48, a + 0.07], V, VCL);
    }
  }
  // Second-floor windows
  ventana('izq', 13.2, 14.8, 3.9, 5.9, X, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('izq', 15.2, 16.8, 3.9, 5.9, X, {vidrio: VID, marco: 0x55585a, nx: 2});

  // Relief figures on the concrete panel
  for (let i = 0; i < 3; i++) {
    const z = 9.75 + i * 0.65, h = i === 1 ? 0.2 : 0;
    caja(X - 0.07, X + 0.01, 4.5, 5.35 + h, z, z + 0.3, M, 0xb09a5e);
    caja(X - 0.09, X + 0.01, 5.35 + h, 5.6 + h, z + 0.05, z + 0.25, M, 0xc0a969);
    caja(X - 0.06, X + 0.01, 4.95 + h, 5.07 + h, z - 0.12, z + 0.42, M, 0xb09a5e);
  }

  // Ground-floor terrace glazing
  ventana('izq', 3.0, 8.4, 0.3, 2.5, X, {vidrio: VID, marco: NEG, nx: 5});
  ventana('izq', 9.0, 12.1, 0.1, 2.5, X, {vidrio: VID, marco: NEG, nx: 3});
  ventana('izq', 12.8, 18.4, 0.3, 2.5, X, {vidrio: VID, marco: NEG, nx: 5});

  // Cream awnings on slender posts, with stays
  for (const [a, b] of [[2.9, 11.2], [12.2, 18.7]]) {
    cuad([X, 3.15, a], [X, 3.15, b], [0.08, 2.6, b], [0.08, 2.6, a], S, 0xe0d6bd);
    caja(0.05, 0.1, 2.38, 2.62, a, b, S, 0xd3c7aa);
    for (let i = 0; i < 4; i++) {
      const z = a + 0.05 + (b - a - 0.16) * i / 3;
      caja(0.06, 0.12, 0, 2.6, z, z + 0.06, M, 0x6d7070);
      cuad([X, 3.85, z], [X, 3.85, z + 0.04], [0.1, 2.6, z + 0.04], [0.1, 2.6, z], M, 0xb5b8b8);
    }
  }

  // ---------- Back facade (inferred) ----------
  rejilla(X + 0.8, R - 0.8, 7.5, 8.6, 7, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.5, c + 0.5, y0, y1, ZB, {vidrio: VID, marco: 0x5a5d5e});
  }, {margenX: 0.2, margenY: 0});
  caja(X, R, 6.6, 6.66, ZB - 0.01, ZB + 0.02, S, OSC);
}
