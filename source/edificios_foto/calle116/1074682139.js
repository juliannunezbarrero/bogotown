export const medidas = { ancho: 31.5, fondo: 19.2, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, CARBON = 0x2b2c2f, AMAR = 0xe3ac16, BLANCO = 0xdedcd5;
  const GRIS = 0x77787a, VID = 0x46545d, LAD = 0x86503d, ZINC = 0x969ca1, MADERA = 0x8d7a60;

  // Gabled volume with ridge running towards the back
  function gablete(xl, xm, xr, yb, ye, yp, z0, z1, mat, col, lado) {
    for (const z of [z0, z1]) {
      const m = z === z0 ? mat : 'liso', c = z === z0 ? col : lado;
      cuad([xl, yb, z], [xm, yb, z], [xm, yp, z], [xl, ye, z], m, c);
      cuad([xm, yb, z], [xr, yb, z], [xr, ye, z], [xm, yp, z], m, c);
    }
    pano('izq', z0, z1, yb, ye, xl, 'liso', lado);
    pano('der', z0, z1, yb, ye, xr, 'liso', lado);
    const f = z0 - 0.35, t = 0.24;
    for (const [xa, xb] of [[xl, xm], [xr, xm]]) {
      cuad([xa, ye + 0.04, f], [xb, yp + 0.04, f], [xb, yp + 0.04, z1], [xa, ye + 0.04, z1], 'liso', CARBON);
      cuad([xa, ye - t, f], [xb, yp - t, f], [xb, yp + 0.04, f], [xa, ye + 0.04, f], 'liso', NEGRO);
      cuad([xa, ye - t, f], [xb, yp - t, f], [xb, yp - t, z0], [xa, ye - t, z0], 'liso', NEGRO);
    }
  }

  // ---------- CORNER RESTAURANT: black ground floor ----------
  caja(0.15, 10.5, 0, 3, 0, 19.1, 'liso', NEGRO);
  techo(0.15, 10.5, 0, 19.1, 3.02, 'concreto', 0x55565a);
  caja(0.1, 10.5, 2.92, 3.14, -0.55, 0.5, 'liso', 0x3a3b3e);
  caja(0.15, 10.5, 2.4, 2.92, -0.12, 0, 'liso', 0x242528);
  caja(0.15, 10.5, 0, 0.45, -0.08, 0, 'liso', 0x151517);
  // barred entrance
  caja(0.65, 0.8, 0, 2.4, -0.16, 0, 'liso', CARBON);
  caja(2.3, 2.45, 0, 2.4, -0.16, 0, 'liso', CARBON);
  ventana('frente', 0.85, 2.25, 0.08, 2.35, -0.09, {vidrio: 0x23282b, marco: 0x111112, nx: 2, ny: 2});
  for (let i = 1; i < 9; i++) caja(0.85 + i * 0.155, 0.88 + i * 0.155, 0.1, 2.35, -0.17, -0.08, 'metal', 0x151516);
  // shuttered window and glazed fronts with posters
  ventana('frente', 2.65, 5.0, 0.6, 2.3, 0, {vidrio: 0x30383c, marco: 0x111112, nx: 2});
  for (let i = 0; i < 7; i++) caja(2.7, 4.95, 0.75 + i * 0.22, 0.79 + i * 0.22, -0.09, 0, 'metal', 0x3c3e40);
  ventana('frente', 5.25, 7.6, 0.6, 2.3, 0, {vidrio: 0x5a553c, marco: 0x111112, nx: 3, ny: 2});
  rejilla(5.4, 7.45, 0.75, 2.15, 6, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, -0.075, 'liso', [0x8c7a32, 0x3f4a2c, 0x9c9470, 0x5b3624][(i * 3 + j) % 4]);
  }, {margenX: 0.07, margenY: 0.07});
  pano('frente', 7.85, 8.95, 0.45, 2.38, -0.03, 'liso', 0xa93632);
  pano('frente', 8.1, 8.7, 0.9, 1.9, -0.05, 'liso', 0xd68d86);
  ventana('frente', 9.15, 10.3, 0.6, 2.3, 0, {vidrio: 0x3b4649, marco: 0x111112, nx: 2});
  caja(3.75, 4.1, 2.55, 2.78, -0.16, -0.1, 'metal', 0xb58d3c);

  // Left side wall: grey, black base, food posters, slatted yellow door
  pano('izq', 0.3, 18.9, 0.85, 2.75, 0.13, 'liso', GRIS);
  caja(0.05, 0.35, 2.8, 3.1, 0, 19.1, 'liso', 0x3a3b3e);
  ventana('izq', 1.0, 2.0, 1.2, 2.4, 0.13, {vidrio: 0x8a8c8d, marco: 0x66686a});
  for (const z of [2.9, 8.2, 10.6, 13.0]) {
    ventana('izq', z, z + 1.7, 1.05, 2.6, 0.13, {vidrio: 0x2b2926, marco: 0x151517});
    pano('izq', z + 0.45, z + 1.25, 1.4, 2.1, 0.06, 'liso', 0xcbbda0);
    pano('izq', z + 0.65, z + 1.05, 1.57, 1.93, 0.045, 'liso', 0x8b4a25);
  }
  pano('izq', 5.7, 7.2, 0, 2.7, 0.11, 'liso', 0x17171a);
  for (let i = 0; i < 8; i++) pano('izq', 5.85, 7.05, 0.15 + i * 0.32, 0.33 + i * 0.32, 0.09, 'liso', 0xc99c3a);

  // ---------- Large glazed gable over the ground floor ----------
  gablete(0.4, 3.7, 8.1, 3, 4.65, 6.85, 0.9, 6.1, 'vidrio', 0x3d474e, NEGRO);
  caja(0.4, 8.1, 3.0, 3.25, 0.72, 0.95, 'liso', NEGRO);
  caja(0.4, 8.1, 4.55, 4.72, 0.74, 0.95, 'liso', NEGRO);
  caja(3.57, 3.85, 3, 6.7, 0.68, 0.95, 'liso', NEGRO);
  caja(0.4, 0.62, 3, 4.6, 0.7, 0.95, 'liso', NEGRO);
  caja(7.88, 8.1, 3, 4.6, 0.7, 0.95, 'liso', NEGRO);
  ventana('izq', 1.4, 3.4, 3.3, 4.35, 0.4, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 3.7, 5.7, 3.3, 4.35, 0.4, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(0.55, 0.85, 3, 3.65, 0.2, 0.5, 'metal', 0x9a9c9c);
  caja(0.45, 0.95, 3.65, 3.75, 0.1, 0.6, 'metal', 0x85888a);

  // ---------- Yellow rear-left upper volume ----------
  caja(1.1, 8.2, 3, 5.0, 6, 14.5, 'liso', AMAR);
  caja(1.1, 8.2, 5.0, 6.9, 6, 9.4, 'liso', AMAR);
  caja(1.3, 8.2, 5.0, 6.8, 9.4, 14.3, 'vidrio', VID);
  caja(0.75, 8.4, 6.88, 7.06, 5.8, 14.7, 'liso', CARBON);
  for (let i = 0; i < 5; i++)
    ventana('izq', 9.45 + i * 0.97, 10.38 + i * 0.97, 5.05, 6.85, 1.3, {vidrio: 0x72848d, marco: 0xb9bcbc});
  ventana('izq', 7.0, 8.6, 3.35, 4.55, 1.1, {vidrio: 0x262b2e, marco: NEGRO, nx: 2});
  ventana('izq', 10.4, 12.2, 3.35, 4.55, 1.1, {vidrio: 0x262b2e, marco: NEGRO, nx: 2});
  caja(0.7, 1.1, 4.7, 4.85, 6, 14.5, 'liso', NEGRO);
  for (const x of [2, 5]) ventana('fondo', x, x + 1.8, 3.4, 4.6, 14.5, {vidrio: VID, marco: NEGRO, nx: 2});
  for (const x of [1.5, 4.6, 7.4]) ventana('fondo', x, x + 1.5, 1, 2.2, 19.1, {vidrio: VID, marco: CARBON, nx: 2});

  // ---------- Yellow wing with black pitched roof ----------
  caja(8.0, 12.6, 0, 3.05, 1.7, 8, 'liso', NEGRO);
  gablete(8.0, 10.6, 12.6, 3, 6.7, 8.35, 1.7, 8, 'liso', AMAR, AMAR);
  ventana('frente', 8.6, 10.35, 5.0, 6.7, 1.7, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 10.75, 12.2, 5.0, 6.7, 1.7, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('frente', 8.6, 12.2, 3.4, 4.4, 1.7, {vidrio: 0x30383c, marco: NEGRO, nx: 4});
  caja(8.0, 12.6, 4.62, 4.8, 1.55, 1.75, 'liso', NEGRO);

  // ---------- Glazed volume with yellow band ----------
  caja(12.3, 19.3, 0, 5.0, 5, 13, 'liso', BLANCO);
  caja(12.3, 19.3, 5.0, 6.6, 4.9, 13, 'liso', AMAR);
  caja(12.4, 19.2, 6.6, 8.3, 5, 12.9, 'liso', CARBON);
  caja(12.0, 19.6, 8.3, 8.6, 4.55, 13.3, 'liso', CARBON);
  techo(12.1, 19.5, 4.65, 13.2, 8.62, 'metal', 0x4b4e52);
  pano('der', 5.1, 13, 3, 6.6, 19.32, 'liso', BLANCO);
  rejilla(12.5, 19.15, 6.65, 8.28, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 5, {vidrio: 0x596a74, marco: 0x34373a, ny: 2});
  }, {margenX: 0.04, margenY: 0.02});
  rejilla(5.1, 9.9, 6.65, 8.28, 4, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 19.2, {vidrio: 0x3c484f, marco: 0x26282a, ny: 2});
  }, {margenX: 0.04, margenY: 0.02});
  for (let i = 0; i <= 4; i++) caja(12.46 + i * 1.66, 12.54 + i * 1.66, 6.6, 8.3, 4.86, 5.02, 'metal', 0xa5a9aa);
  for (const x of [13.2, 16.4]) {
    ventana('fondo', x, x + 1.8, 6.8, 8.0, 12.9, {vidrio: VID, marco: CARBON, nx: 2});
    ventana('fondo', x, x + 1.8, 3.4, 4.6, 13, {vidrio: VID, marco: CARBON, nx: 2});
  }

  // Lean-to between the street wall and the glazed volume
  caja(10.5, 19.4, 0, 2.9, 0.1, 5, 'liso', 0x8b8a85);
  inclinado(10.5, 19.4, 2.95, 0.1, 4.0, 5, 'liso', 0x3b3835);
  pano('der', 0.1, 5, 2.85, 3.0, 19.4, 'liso', CARBON);
  cuad([19.4, 2.9, 0.1], [19.4, 2.9, 5], [19.4, 4.0, 5], [19.4, 2.95, 0.1], 'liso', BLANCO);

  // ---------- Gate and graffiti wall ----------
  caja(10.5, 14.5, 0, 2.95, 0, 0.15, 'liso', NEGRO);
  for (let i = 0; i < 12; i++) caja(10.65 + i * 0.32, 10.78 + i * 0.32, 0.1, 2.7, -0.05, 0, 'liso', i % 3 === 0 ? 0xc79c25 : 0x343230);
  caja(14.5, 19.4, 0, 2.95, 0, 0.18, 'concreto', 0xaaa99f);
  caja(14.4, 19.45, 2.9, 3.05, -0.05, 0.25, 'liso', CARBON);
  aviso('frente', 17.0, 19.25, 0.6, 2.7, -0.03, 'VSK', {fondo: 0xb9b9b2, tinta: 0x17171a});
  pano('frente', 14.65, 16.85, 0.5, 2.7, -0.02, 'liso', 0xb4b39c);
  for (let i = 0; i < 9; i++) {
    const t = Math.PI * i / 8, c = Math.cos(t), s = Math.sin(t);
    cuad([15.75 + c * 0.5 - s * 0.06, 1.55 + s * 0.5 + c * 0.06, -0.035], [15.75 + c * 0.5 + s * 0.06, 1.55 + s * 0.5 - c * 0.06, -0.035],
      [15.75 + c * 0.95 + s * 0.03, 1.55 + s * 0.95 - c * 0.03, -0.035], [15.75 + c * 0.95 - s * 0.03, 1.55 + s * 0.95 + c * 0.03, -0.035], 'liso', 0x2a2a28);
  }
  pano('frente', 15.3, 16.2, 0.75, 1.5, -0.035, 'liso', 0xc6bd62);
  pano('frente', 15.45, 15.6, 1.15, 1.35, -0.045, 'liso', NEGRO);
  pano('frente', 15.9, 16.05, 1.15, 1.35, -0.045, 'liso', NEGRO);
  pano('frente', 15.45, 16.05, 0.88, 0.98, -0.045, 'liso', NEGRO);

  // ---------- MURAL WALL ----------
  const M = 19.45, R = 31.4;
  caja(M, R, 0, 0.6, -0.06, 0.2, 'ladrillo', LAD);
  caja(M, R, 0.6, 2.95, 0, 0.18, 'liso', 0xc3bd78);
  caja(M, R, 2.95, 3.12, -0.12, 0.25, 'liso', 0x2c2c2e);
  // strip polygon: [u, yBottom, yTop]
  const franja = (p, z, col) => {
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      cuad([M + a[0], a[1], z], [M + b[0], b[1], z], [M + b[0], b[2], z], [M + a[0], a[2], z], 'liso', col);
    }
  };
  const disco = (u, y, rx, ry, z, col, n) => {
    const p = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI * i / n, h = Math.max(0.01, Math.sin(t) * ry);
      p.push([u - Math.cos(t) * rx, y - h, y + h]);
    }
    franja(p, z, col);
  };
  // sky patches and water
  for (let i = 0; i < 6; i++) disco(1.5 + i * 1.95, 2.72, 0.65, 0.1, -0.012, i % 2 ? 0x8fb7b4 : 0xe0c755, 6);
  pano('frente', M, R, 0.6, 1.3, -0.015, 'liso', 0x2467b4);
  for (let i = 0; i < 44; i++) {
    const u = 0.1 + i * 0.265, y = 1.08, d = i % 2 ? 0.07 : 0;
    franja([[u, y + d, y + d + 0.035], [u + 0.265, y + 0.07 - d, y + 0.105 - d]], -0.022, 0xb9d6df);
  }
  // brown face
  disco(0.65, 2.05, 0.48, 0.68, -0.025, 0x2b211d, 8);
  disco(0.65, 2.05, 0.43, 0.62, -0.032, 0xa4562c, 8);
  disco(0.5, 2.2, 0.1, 0.1, -0.04, 0xe8dfc8, 6);
  disco(0.83, 2.2, 0.1, 0.1, -0.04, 0xe8dfc8, 6);
  franja([[0.4, 1.72, 1.8], [0.65, 1.62, 1.72], [0.95, 1.72, 1.8]], -0.04, 0x2b211d);
  // sun
  disco(3.55, 2.1, 0.95, 0.8, -0.025, 0x9a7a1d, 12);
  disco(3.55, 2.1, 0.9, 0.76, -0.03, 0xe2bd2c, 12);
  for (const u of [3.5, 3.8]) {
    disco(u, 2.45, 0.1, 0.14, -0.036, 0xf1eee0, 6);
    disco(u + 0.02, 2.43, 0.04, 0.06, -0.042, 0x1c1c1c, 4);
  }
  // blue hollow under the tail
  franja([[8.9, 1.25, 1.6], [9.5, 1.25, 2.3], [10.3, 1.25, 2.55], [11.2, 1.25, 2.5], [11.7, 1.25, 2.1]], -0.025, 0x1f5cb0);
  // crocodile
  const PIEL = 0x86b48f, PIEL2 = 0x68a07f, LILA = 0x5d4a80;
  const lomo = [[4.6, 2.3], [5.1, 2.72], [5.7, 2.86], [6.3, 2.74], [6.8, 2.42], [7.5, 2.42], [8.3, 2.54], [8.9, 2.44], [9.4, 2.3]];
  for (let i = 0; i < lomo.length - 1; i++) for (let k = 0; k < 3; k++) {
    const a = lomo[i], b = lomo[i + 1], f = k / 3, g = (k + 1) / 3;
    const u0 = a[0] + (b[0] - a[0]) * f, u1 = a[0] + (b[0] - a[0]) * g;
    const y0 = a[1] + (b[1] - a[1]) * f, y1 = a[1] + (b[1] - a[1]) * g;
    franja([[u0, y0 - 0.1, y0 + 0.01], [(u0 + u1) / 2, (y0 + y1) / 2 - 0.1, Math.min(2.93, (y0 + y1) / 2 + 0.13)], [u1, y1 - 0.1, y1 + 0.01]], -0.034, LILA);
  }
  franja([[2.55, 1.5, 1.85], [2.8, 1.42, 2.08], [3.2, 1.42, 1.92], [4.2, 1.38, 1.88], [4.6, 1.36, 2.3], [5.1, 1.36, 2.72], [5.7, 1.4, 2.86],
    [6.3, 1.32, 2.74], [6.8, 1.28, 2.42], [7.5, 1.25, 2.42], [8.3, 1.25, 2.54], [8.9, 1.28, 2.44], [9.4, 1.4, 2.3]], -0.04, PIEL);
  franja([[2.6, 1.52, 1.56], [3.6, 1.6, 1.64], [4.6, 1.5, 1.55], [5.3, 1.62, 1.67]], -0.047, 0x2d4a40);
  for (let i = 0; i < 8; i++) franja([[2.9 + i * 0.28, 1.53, 1.56], [2.98 + i * 0.28, 1.4, 1.57], [3.06 + i * 0.28, 1.53, 1.56]], -0.05, 0xf0eee2);
  for (const u of [4.75, 5.15]) {
    disco(u, 2.05, 0.19, 0.2, -0.048, 0x2d4a40, 8);
    disco(u, 2.05, 0.16, 0.17, -0.053, 0xf3f1e8, 8);
    disco(u - 0.03, 2.03, 0.05, 0.07, -0.058, 0x1a1a1a, 4);
  }
  franja([[6.2, 1.28, 1.36], [7.0, 1.25, 1.42], [8.0, 1.25, 1.42], [8.9, 1.28, 1.38]], -0.046, 0xb7c98e);
  // legs and feet
  franja([[7.0, 0.95, 1.7], [7.35, 0.82, 1.85], [7.7, 0.9, 1.7]], -0.047, PIEL2);
  franja([[6.0, 0.76, 0.84], [6.5, 0.74, 1.02], [7.2, 0.74, 1.05], [7.65, 0.8, 1.02]], -0.05, 0x4f9a80);
  franja([[8.65, 0.95, 1.8], [9.05, 0.8, 2.0], [9.5, 0.82, 1.5], [9.65, 0.9, 1.15]], -0.047, PIEL2);
  franja([[8.35, 0.74, 0.82], [8.8, 0.72, 1.0], [9.3, 0.72, 1.02], [9.7, 0.78, 0.96]], -0.05, 0x4f9a80);
  // curled tail
  const cola = [[9.2, 2.1], [9.7, 2.32], [10.3, 2.52], [10.9, 2.55], [11.35, 2.35], [11.5, 2.0], [11.25, 1.65], [10.7, 1.48], [10.0, 1.42], [9.4, 1.36]];
  for (let i = 0; i < cola.length - 1; i++) {
    const a = cola[i], b = cola[i + 1], w0 = 0.25 - i * 0.02, w1 = 0.23 - i * 0.02;
    const nrm = q => { const dx = q[0] - 10.4, dy = (q[1] - 1.95) * 2.2, l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const na = nrm(a), nb = nrm(b);
    const P = (q, n, w, z) => [M + q[0] + n[0] * w, q[1] + n[1] * w, z];
    cuad(P(a, na, -w0, -0.042), P(b, nb, -w1, -0.042), P(b, nb, w1, -0.042), P(a, na, w0, -0.042), 'liso', PIEL);
    cuad(P(a, na, w0 * 0.75, -0.046), P(b, nb, w1 * 0.75, -0.046), P(b, nb, w1 + 0.06, -0.046), P(a, na, w0 + 0.06, -0.046), 'liso', LILA);
  }
  for (let i = 0; i < 9; i++) disco(6.1 + i * 0.36, 1.8 + (i % 3) * 0.22, 0.06, 0.06, -0.053, 0x4c8a55, 4);
  // panel joints
  for (let i = 0; i <= 8; i++) {
    const x = M + 0.02 + i * (R - M - 0.1) / 8;
    caja(x, x + 0.06, 0.6, 2.95, -0.075, 0, 'liso', i === 0 || i === 8 ? CARBON : 0x829b86);
    if (i % 2 === 0) caja(x - (i ? 0.03 : 0), x + 0.08, 0, 0.6, -0.1, 0, 'ladrillo', 0x5f3a30);
  }

  // Corrugated zinc fence above the mural
  caja(M, R, 3.1, 4.08, 0.05, 0.12, 'metal', ZINC);
  const nc = 80, dc = (R - M) / nc;
  for (let i = 0; i < nc; i++) {
    const x = M + i * dc;
    cuad([x, 3.12, 0.045], [x + dc / 2, 3.12, -0.01], [x + dc / 2, 4.08, -0.01], [x, 4.08, 0.045], 'metal', i % 13 < 6 ? 0xa3a9ad : 0x8c9297);
    cuad([x + dc / 2, 3.12, -0.01], [x + dc, 3.12, 0.045], [x + dc, 4.08, 0.045], [x + dc / 2, 4.08, -0.01], 'metal', 0x747b80);
  }
  for (const x of [22.4, 26.4]) {
    cuad([x, 3.1, -0.04], [x + 0.13, 3.1, -0.04], [x + 0.36, 4.95, -0.04], [x + 0.23, 4.95, -0.04], 'liso', MADERA);
    cuad([x + 0.13, 3.1, -0.04], [x + 0.13, 3.1, 0.06], [x + 0.36, 4.95, 0.06], [x + 0.36, 4.95, -0.04], 'liso', 0x6d5d49);
  }
  caja(24.6, 27.4, 3.72, 3.79, -0.06, 0.06, 'liso', 0x77705f);
  // razor-wire coil
  const pasos = 8, vueltas = 30, paso = (R - M - 0.7) / vueltas;
  const esp = k => {
    const t = k * 2 * Math.PI / pasos;
    return [M + 0.35 + paso * k / pasos + 0.2 * Math.sin(t), 4.32 - 0.27 * Math.cos(t), 0.08 + 0.12 * Math.sin(t)];
  };
  for (let k = 0; k < pasos * vueltas; k++) {
    const a = esp(k), b = esp(k + 1);
    cuad([a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0] + 0.012, b[1] + 0.018, b[2]], [a[0] + 0.012, a[1] + 0.018, a[2]], 'metal', 0x8b8d8d);
  }

  // ---------- Yard behind the mural ----------
  caja(M - 0.1, R, 0, 0.1, 0.1, 5.4, 'concreto', 0x85827b);
  caja(R - 0.18, R, 0, 3.1, 0.1, 5.4, 'ladrillo', 0x8d5b48);
  caja(19.3, R, 0, 3.3, 5.2, 5.4, 'liso', BLANCO);
  caja(19.3, R, 3.3, 3.4, 5.15, 5.45, 'concreto', 0x8f8c85);
  // unfinished columns with exposed rebar
  for (const x of [21.6, 25.2, 28.8]) {
    caja(x, x + 0.3, 0.05, 4.0, 4.9, 5.25, 'concreto', 0x99958c);
    for (const dx of [0.04, 0.23]) for (const z of [4.95, 5.17])
      caja(x + dx, x + dx + 0.03, 3.95, 5.1, z, z + 0.03, 'metal', 0x5e4a3f);
  }
}
