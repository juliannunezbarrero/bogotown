export const medidas = { ancho: 21.1, fondo: 35.3, alto: 22.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa39f97, GRIS2 = 0x8f8b84, JUNTA = 0x77736d, AMAR = 0xe3b448, CREMA = 0xe9d38f;
  const BLANCO = 0xdfe0dd, MARCO = 0xd3d6d7, SOFITO = 0xd2cdc2, OSC = 0x35414b;
  const X0 = 4.4, XR = 20.88, YS = 4.5, YT = 20.2, YP = 21.7, D = 5;
  const FP = 3.1, XC = 12.65, XV = 14.35, ZB = 1.5, XP = 20.0;
  const L = z => X0 - 4.3 * z / 35.3;      // oblique left boundary
  const B = x => 35.1 - 3.5 * x / 21.1;    // oblique back boundary
  const losas = [5.4, 8.5, 11.6, 14.7, 17.8];

  // ---------- main massing ----------
  caja(X0, XR, 0, YT, D, 31.6, 'concreto', GRIS2);
  caja(X0, XC, YS, YT, 0, D, 'concreto', GRIS2);
  caja(XC, XR, YS, YT, ZB, D, 'concreto', GRIS);
  caja(X0, XR, YT, 20.55, 0, D, 'liso', SOFITO);
  // oblique left wall, back wall and roof
  const zf = 34.95, xf = L(zf);
  cuad([X0, 0, 0], [xf, 0, zf], [xf, YP, zf], [X0, YP, 0], 'concreto', GRIS);
  cuad([xf, 0, zf], [XR, 0, B(XR)], [XR, YP, B(XR)], [xf, YP, zf], 'concreto', GRIS);
  pano('der', 31.6, B(XR), 0, YP, XR, 'concreto', GRIS);
  cuad([X0, 20.6, 0], [XR, 20.6, 0], [XR, 20.6, B(XR)], [xf, 20.6, zf], 'concreto', 0x85827c);
  // parapet
  caja(X0 - 0.05, XR, YT, YP, -0.18, 0.15, 'concreto', 0xaaa69e);
  caja(XR - 0.25, XR, YT, YP, 0.15, 31.6, 'concreto', GRIS);
  cuad([X0, YP, 0], [xf, YP, zf], [xf + 0.25, YP, zf - 0.2], [X0 + 0.25, YP, 0], 'concreto', GRIS);
  cuad([X0 + 0.25, 20.6, 0], [xf + 0.25, 20.6, zf - 0.2], [xf + 0.25, YP, zf - 0.2], [X0 + 0.25, YP, 0], 'concreto', GRIS2);
  for (let i = 1; i < 15; i++) {
    const x = X0 + i * (XR - X0) / 15;
    pano('frente', x - 0.012, x + 0.012, YT, YP, -0.187, 'liso', JUNTA);
  }
  pano('frente', X0, XR, 20.94, 20.965, -0.187, 'liso', JUNTA);
  // stair / lift head
  caja(11, 15.5, 20.55, 22.6, 16, 21, 'concreto', GRIS);
  caja(10.9, 15.6, 22.55, 22.7, 15.9, 21.1, 'concreto', GRIS2);
  pano('frente', 12.6, 13.5, 20.6, 22.4, 15.98, 'metal', 0x6d7275);

  // ---------- right concrete pier ----------
  caja(XP, XR, YS - 0.08, YT, -0.18, ZB, 'concreto', 0xa5a199);
  for (let y = 5.4; y < 20; y += 1.03) {
    pano('frente', XP, XR, y, y + 0.025, -0.187, 'liso', JUNTA);
    pano('izq', -0.18, ZB, y, y + 0.025, XP - 0.007, 'liso', JUNTA);
  }

  // ---------- curtain wall ----------
  const filas = [YS];
  for (const s of losas) {
    filas.push(s, s + 1.1);
    if (s < 17) filas.push(s + 2.2); else filas.push(YT);
  }
  const paso = (XC - X0) / 6.5;
  const vs = [];
  for (let i = 0; i <= 6; i++) vs.push(X0 + i * paso);
  vs.push(XC);
  const tonos = [0x566675, 0x62727f, 0x4c5c6b, 0x5b6c7c];
  for (let j = 0; j < filas.length - 1; j++) {
    const antepecho = j % 3 === 0;
    for (let i = 0; i < vs.length - 1; i++) {
      const c = antepecho ? 0x84919a : tonos[(i * 3 + j * 5 + i * j) % 4];
      pano('frente', vs[i], vs[i + 1], filas[j], filas[j + 1], -0.015, 'vidrio', c);
    }
    // glazed return on the left side
    const g = 1.35, o = 0.03;
    cuad([L(0) - o, filas[j], 0], [L(g) - o, filas[j], g], [L(g) - o, filas[j + 1], g], [L(0) - o, filas[j + 1], 0], 'vidrio', antepecho ? 0x6e7a82 : OSC);
    cuad([L(0) - 0.045, filas[j], 0], [L(g) - 0.045, filas[j], g], [L(g) - 0.045, filas[j] + 0.06, g], [L(0) - 0.045, filas[j] + 0.06, 0], 'metal', MARCO);
  }
  for (let j = 0; j < filas.length; j++) {
    const h = j % 3 === 1 || j === 0 ? 0.065 : 0.03;
    const y = Math.min(Math.max(filas[j], YS + h), YT - h);
    caja(X0, XC, y - h, y + h, -0.09, 0, 'metal', MARCO);
  }
  for (const x of vs) {
    const a = Math.max(X0 - 0.03, x - 0.045);
    caja(a, a + 0.09, YS, YT, -0.14, 0, 'metal', MARCO);
  }

  // ---------- balconies ----------
  const dx = XV - XC, dz = ZB;
  const pt = (t, y, o) => [XC + dx * t + 0.66 * o, y, dz * t - 0.75 * o];
  losas.forEach((s, k) => {
    const top = k === 4 ? YT : s + 2.2;
    // slab with deep cream fascia
    caja(XC - 0.05, XP, s - 0.9, s, -0.2, ZB, 'liso', CREMA);
    pano('frente', XC - 0.05, XP, s - 0.05, s, -0.207, 'liso', 0xd2bd7e);
    techo(XC, XP, -0.18, ZB, s + 0.01, 'concreto', 0xa8a49b);
    // slanted glazing between curtain wall and recessed wall
    for (let i = 0; i < 2; i++) {
      const a = i / 2, b = (i + 1) / 2;
      cuad(pt(a, s, 0), pt(b, s, 0), pt(b, top, 0), pt(a, top, 0), 'vidrio', i ? 0x465665 : 0x546575);
    }
    for (const y of [s, s + 1.08, top - 0.07])
      cuad(pt(0, y, 0.03), pt(1, y, 0.03), pt(1, y + 0.07, 0.03), pt(0, y + 0.07, 0.03), 'metal', MARCO);
    for (const t of [0.03, 0.5, 0.97])
      cuad(pt(t - 0.02, s, 0.04), pt(t + 0.02, s, 0.04), pt(t + 0.02, top, 0.04), pt(t - 0.02, top, 0.04), 'metal', MARCO);
    // recessed sliding windows
    ventana('frente', XV + 0.05, 18.4, s + 0.03, top - 0.05, ZB, {vidrio: 0x3b4751, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 18.4, XP - 0.05, s + 0.03, top - 0.05, ZB, {vidrio: 0x303a43, marco: MARCO, nx: 2, ny: 1});
    // tubular railing
    for (const h of [0.35, 0.62, 0.92])
      caja(XC + 0.1, XP, s + h - 0.022, s + h + 0.022, -0.13, -0.085, 'metal', 0x9ea3a5);
    for (let i = 0; i < 6; i++) {
      const x = XC + 0.35 + i * 1.36;
      caja(x, x + 0.05, s, s + 0.94, -0.13, -0.08, 'metal', 0x8e9396);
    }
  });

  // air-conditioning units on the first balcony
  for (let i = 0; i < 4; i++) {
    const x = 15.2 + i * 0.98, y = 5.4;
    caja(x, x + 0.86, y, y + 0.62, 0.15, 0.5, 'liso', 0xe4e4df);
    const cx = x + 0.35, cy = y + 0.31, z = 0.135;
    const p = (n, r) => [cx + r * Math.cos(Math.PI * (n + 0.5) / 4), cy + r * Math.sin(Math.PI * (n + 0.5) / 4), z];
    for (const q of [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]])
      cuad(p(q[0], 0.25), p(q[1], 0.25), p(q[2], 0.25), p(q[3], 0.25), 'liso', 0x55595b);
    pano('frente', cx - 0.07, cx + 0.07, cy - 0.07, cy + 0.07, 0.125, 'liso', 0xd5d5d0);
    pano('frente', x + 0.68, x + 0.8, y + 0.42, y + 0.5, 0.14, 'liso', 0xb03a40);
  }

  // ---------- ground floor ----------
  // soffit
  caja(X0, XR, 4.4, YS, 0, D, 'liso', SOFITO);
  cuad([X0, 4.42, 0], [L(D), 4.42, D], [X0 + 0.05, 4.42, D], [X0 + 0.05, 4.42, 0], 'liso', SOFITO);
  // rear wall of the recess
  caja(L(D) + 0.06, X0, 0, 4.45, D, D + 0.3, 'concreto', 0x8a8378);
  pano('frente', L(D) + 0.03, 10.7, 0, 4.4, D - 0.02, 'concreto', 0x8a8378);
  for (const y of [2.75, 3.55]) pano('frente', L(D) + 0.03, 10.7, y, y + 0.025, D - 0.03, 'liso', 0x6c665d);
  for (let x = 5; x < 10.5; x += 1.2) pano('frente', x, x + 0.025, 2.6, 4.4, D - 0.03, 'liso', 0x6c665d);
  // left concrete column
  caja(X0, 5.2, 0, 4.42, 0.1, 1.3, 'concreto', 0xaaa59b);
  for (const y of [0.9, 1.8, 2.7, 3.6]) pano('frente', X0, 5.2, y, y + 0.025, 0.09, 'liso', JUNTA);
  // garage gate
  pano('frente', 4.4, 7.9, 0.05, 2.5, D - 0.04, 'metal', 0x2c2d2e);
  for (let i = 0; i < 15; i++) {
    const y = 0.12 + i * 0.165;
    pano('frente', 4.4, 7.9, y, y + 0.05, D - 0.06, 'metal', 0xc3c4c2);
  }
  for (const x of [4.4, 6.12, 7.84]) caja(x, x + 0.07, 0, 2.55, D - 0.1, D, 'metal', 0xd0d1cf);
  caja(4.4, 7.91, 2.5, 2.58, D - 0.1, D, 'metal', 0xd0d1cf);
  // glazed building entrance
  ventana('frente', 8.5, 10.55, 0.05, 2.45, D - 0.02, {vidrio: 0x2f383d, marco: 0xb9bcbc, nx: 2, ny: 1});
  ventana('frente', 8.5, 10.55, 2.45, 3.45, D - 0.02, {vidrio: 0x3a444a, marco: 0xb9bcbc, nx: 2, ny: 1});
  // yellow column
  caja(9.05, 9.45, 0, 4.42, 0.3, 1.35, 'liso', AMAR);
  pano('frente', 9.2, 9.27, 2.1, 2.45, 0.29, 'liso', 0x3a3a38);

  // shop volume
  const Z = 1.0, SX0 = 10.7, SX1 = 20.35;
  caja(SX0, SX1, 0, 4.42, Z, D, 'liso', AMAR);
  caja(SX1, XR, 0, 4.42, Z - 0.1, D, 'concreto', GRIS);
  caja(SX0, SX1, 0, 0.16, Z - 0.1, Z, 'concreto', 0xb5b0a5);
  const ys = [0.16, 1.25, 2.35, 3.5];
  for (let j = 0; j < 3; j++) {
    rejilla(SX0, SX1, ys[j], ys[j + 1], 5, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, Z, {vidrio: j === 2 ? 0xa3b9bb : 0x3d494d, marco: 0xd8dbda, grosor: 0.06});
    }, {margenX: 0, margenY: 0});
    rejilla(Z, D, ys[j], ys[j + 1], 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, SX0, {vidrio: j === 2 ? 0x94a9ab : 0x39464a, marco: 0xd8dbda, grosor: 0.06});
    }, {margenX: 0, margenY: 0});
  }
  // frosted stripes on the shopfront glass
  for (const y of [1.5, 1.62, 1.74, 2.55, 2.68])
    pano('frente', SX0 + 0.08, SX1 - 0.08, y, y + 0.035, Z - 0.03, 'liso', 0xb7c5c5);

  // 4Life sign: blue panel with a chamfered upper-left corner and sun rays
  const AZ = 0x263f9c, zs = Z - 0.1;
  caja(14.0, 16.35, 3.47, 4.38, zs, Z, 'liso', AZ);
  cuad([13.55, 3.47, zs], [14.0, 3.47, zs], [14.0, 4.38, zs], [13.55, 4.0, zs], 'liso', AZ);
  cuad([13.55, 3.47, zs], [13.55, 3.47, Z], [13.55, 4.0, Z], [13.55, 4.0, zs], 'liso', AZ);
  aviso('frente', 14.05, 16.3, 3.62, 4.34, zs - 0.015, '4Life', {fondo: AZ, tinta: 0xffffff});
  pano('frente', 14.6, 15.9, 3.55, 3.585, zs - 0.015, 'liso', 0xe8ebf5);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * (0.62 + i * 0.12), c = Math.cos(a), s = Math.sin(a);
    const ox = 14.12, oy = 3.72, w = 0.018, z = zs - 0.025;
    cuad([ox + c * 0.24 - s * w, oy + s * 0.24 + c * w, z], [ox + c * 0.42 - s * w, oy + s * 0.42 + c * w, z],
         [ox + c * 0.42 + s * w, oy + s * 0.42 - c * w, z], [ox + c * 0.24 + s * w, oy + s * 0.24 - c * w, z], 'liso', 0xffffff);
  }

  // ---------- inferred rear facade ----------
  const pared = (xa, xb, ya, yb, o, mat, col) =>
    cuad([xa, ya, B(xa) + o], [xb, ya, B(xb) + o], [xb, yb, B(xb) + o], [xa, yb, B(xa) + o], mat, col);
  for (const s of losas) {
    for (let i = 0; i < 6; i++) {
      const a = 1.4 + i * 3.2, b = a + 2.4;
      pared(a, b, s + 0.6, s + 2.2, 0.03, 'metal', MARCO);
      pared(a + 0.07, a + 1.17, s + 0.67, s + 2.13, 0.05, 'vidrio', 0x4f5e6a);
      pared(a + 1.23, b - 0.07, s + 0.67, s + 2.13, 0.05, 'vidrio', 0x4f5e6a);
    }
    pared(0.3, 20.7, s - 0.3, s - 0.26, 0.03, 'liso', JUNTA);
  }
  pared(9, 10.2, 0, 2.3, 0.03, 'metal', 0x6d7275);
  // floor joints on the blind side walls
  for (const s of losas) {
    pano('der', 1.5, 31.6, s - 0.3, s - 0.26, XR + 0.01, 'liso', JUNTA);
    cuad([L(1.4) - 0.02, s - 0.3, 1.4], [L(34.8) - 0.02, s - 0.3, 34.8], [L(34.8) - 0.02, s - 0.26, 34.8], [L(1.4) - 0.02, s - 0.26, 1.4], 'liso', JUNTA);
  }
}
