export const medidas = { ancho: 9.9, fondo: 11.6, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x92604a, BR2 = 0x7d4f3e, TEJA = 0xa9654a, TEJA2 = 0x7f4535;
  const BLANCO = 0xd3cfc4, NEGRO = 0x1d1b1e, VID = 0x39434a, MARCO = 0x2b2826;
  const ZR = 6, ZB = 10.8, H = 6.65;
  const yr = z => z <= ZR ? H + 0.14 * z : H + 0.14 * ZR - 0.14 * (z - ZR);

  // ---- main volumes ----
  caja(0.1, 3.55, 0, H, 4, ZB, 'ladrillo', BR);
  caja(3.55, 6.0, 0, H, 2.35, ZB, 'ladrillo', BR);
  caja(6.0, 9.9, 0, H, 0.1, ZB, 'ladrillo', BR);

  // gently curved middle wall
  const c = [[3.55, 2.35], [4.0, 1.95], [4.7, 1.65], [5.4, 1.48], [6.0, 1.4]];
  for (let i = 0; i < c.length - 1; i++) {
    const a = c[i], b = c[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], yr(b[1]), b[1]], [a[0], yr(a[1]), a[1]], 'ladrillo', BR);
  }
  // wall tops up to the roof slope
  pano('frente', 0.1, 3.55, H, yr(4), 4, 'ladrillo', BR);
  pano('frente', 6.0, 9.9, H, yr(0.1), 0.1, 'ladrillo', BR);
  pano('fondo', 0.1, 9.9, H, yr(ZB), ZB, 'ladrillo', BR);
  cuad([3.55, H, 2.35], [3.55, H, 4], [3.55, yr(4), 4], [3.55, yr(2.35), 2.35], 'ladrillo', BR);
  cuad([6, H, 0.1], [6, H, 1.4], [6, yr(1.4), 1.4], [6, yr(0.1), 0.1], 'ladrillo', BR);
  for (const s of [[0.1, 4], [9.9, 0.1]]) {
    const x = s[0], z = s[1];
    cuad([x, H, z], [x, H, ZR], [x, yr(ZR), ZR], [x, yr(z), z], 'ladrillo', BR);
    cuad([x, H, ZR], [x, H, ZB], [x, yr(ZB), ZB], [x, yr(ZR), ZR], 'ladrillo', BR);
  }
  // whitewashed left party wall and its edge
  pano('izq', 4, ZB, 0, H, 0.08, 'liso', BLANCO);
  caja(0.05, 0.22, 3.9, yr(4) - 0.05, 3.94, 4.1, 'liso', BLANCO);

  // ---- clay tile roof ----
  const zf = x => {
    if (x < 3.4) return 3.65;
    if (x >= 5.95) return -0.25;
    if (x <= c[0][0]) return c[0][1] - 0.35;
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]) - 0.35;
    }
    return 1.05;
  };
  const faldon = (x0, z0, x1, z1) => cuad(
    [x0, yr(z0) + 0.05, z0], [x1, yr(z1) + 0.05, z1],
    [x1, yr(ZR) + 0.05, ZR], [x0, yr(ZR) + 0.05, ZR], 'liso', TEJA);
  faldon(0.02, 3.65, 3.4, 3.65);
  faldon(3.4, 2.0, 3.55, 2.0);
  for (let i = 0; i < c.length - 1; i++)
    faldon(c[i][0], c[i][1] - 0.35, c[i + 1][0], c[i + 1][1] - 0.35);
  faldon(5.95, -0.25, 9.9, -0.25);
  cuad([0.02, yr(ZR) + 0.05, ZR], [9.9, yr(ZR) + 0.05, ZR], [9.9, yr(ZB) + 0.05, ZB + 0.02], [0.02, yr(ZB) + 0.05, ZB + 0.02], 'liso', TEJA);
  caja(0.02, 9.9, yr(ZR), yr(ZR) + 0.13, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);
  // tile rows with rounded-looking ends at the eave
  for (let i = 0; i < 38; i++) {
    const x = 0.05 + i * 0.26, x1 = x + 0.13, z = zf(x + 0.065);
    inclinado(x, x1, yr(z) + 0.1, z, yr(ZR) + 0.1, ZR, 'liso', i % 3 ? 0xb8745a : 0x96563f);
    inclinado(x, x1, yr(ZR) + 0.1, ZR, yr(ZB) + 0.1, ZB, 'liso', TEJA2);
    caja(x, x1, yr(z) - 0.03, yr(z) + 0.1, z - 0.02, z + 0.3, 'liso', i % 3 ? 0xc08468 : 0x9c5e47);
  }
  // dark soffit boards under the eaves
  caja(0.1, 3.5, yr(3.7) - 0.1, yr(3.7) + 0.02, 3.72, 4.02, 'liso', 0x5b4035);
  caja(6.0, 9.9, yr(-0.2) - 0.1, yr(-0.2) + 0.02, -0.18, 0.12, 'liso', 0x5b4035);

  // ---- upper floor windows ----
  const reja = (a0, a1, y0, y1, p, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, p - 0.1, p, 'metal', 0x37312e);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.03])
      caja(a0, a1, y, y + 0.03, p - 0.11, p, 'metal', 0x37312e);
  };
  ventana('frente', 0.35, 2.8, 4.6, 6.2, 4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  reja(0.35, 2.8, 4.6, 6.2, 4, 14);
  caja(0.22, 3.55, 6.2, 6.38, 3.93, 4.02, 'concreto', 0x9b8b7d);
  caja(0.28, 2.88, 4.5, 4.6, 3.88, 4.02, 'ladrillo', BR2);

  ventana('frente', 6.15, 8.25, 4.25, 5.65, 0.1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  reja(6.15, 8.25, 4.25, 5.65, 0.1, 12);
  caja(6.08, 8.32, 4.15, 4.25, -0.02, 0.12, 'ladrillo', BR2);
  caja(6.08, 8.32, 5.65, 5.77, 0.04, 0.12, 'ladrillo', BR2);

  // slim windows on the curved wall
  const zc = x => {
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return 1.4;
  };
  const oblicua = (x0, x1, y0, y1) => {
    const q = (a, b, u, v, d, m, col) => cuad([a, u, zc(a) - d], [b, u, zc(b) - d], [b, v, zc(b) - d], [a, v, zc(a) - d], m, col);
    q(x0 - 0.06, x1 + 0.06, y0 - 0.06, y1 + 0.06, 0.02, 'liso', MARCO);
    q(x0, x1, y0, y1, 0.04, 'vidrio', VID);
    q(x0, x1, (y0 + y1) / 2 - 0.02, (y0 + y1) / 2 + 0.02, 0.05, 'liso', MARCO);
  };
  oblicua(4.88, 5.2, 4.95, 6.3);
  oblicua(5.47, 5.76, 4.0, 4.65);

  // ---- garage in front of the recessed facade ----
  caja(0.1, 6.0, 0, 3.35, 0.1, 4, 'liso', BLANCO);
  cuad([0.1, 3.35, 0.1], [0.1, 3.35, 4], [0.1, 4.05, 4], [0.1, 3.4, 0.1], 'liso', BLANCO);
  pano('izq', 0.1, 4, 0, 0.55, 0.08, 'concreto', 0x8f8175);
  // graffiti strokes on the side wall
  const g = [[0.6, 1.2, 0.9, 2.3], [0.9, 2.3, 1.3, 1.5], [1.3, 1.5, 1.6, 2.4], [1.6, 2.4, 1.9, 1.2],
    [1.9, 1.2, 2.4, 1.4], [2.4, 1.4, 2.3, 2.2], [2.3, 2.2, 2.9, 2.3], [2.9, 2.3, 3.2, 1.3], [0.6, 1.2, 1.3, 1.1]];
  for (const s of g)
    cuad([0.06, s[1], s[0]], [0.06, s[3], s[2]], [0.06, s[3] + 0.13, s[2] + 0.07], [0.06, s[1] + 0.13, s[0] + 0.07], 'liso', 0x25242a);

  // black folding gate
  caja(0.3, 5.85, 0.03, 3.12, 0.03, 0.12, 'metal', NEGRO);
  for (let i = 0; i <= 20; i++) {
    const x = 0.3 + i * 0.2755;
    caja(x, x + 0.04, 0.05, 3.12, i % 5 ? 0.01 : -0.02, 0.05, 'metal', i % 5 ? 0x29262a : 0x353136);
  }
  for (const y of [0.05, 1.05, 2.3, 3.04])
    caja(0.3, 5.85, y, y + 0.07, 0, 0.05, 'metal', 0x312d31);
  pano('frente', 3.75, 3.98, 2.0, 2.3, -0.03, 'liso', 0xd8d8d2);
  caja(0.1, 6.1, 3.12, 3.32, -0.05, 0.12, 'liso', 0x4a2a27);

  // red corrugated lean-to roof
  const yg = z => 3.42 + 0.165 * z;
  cuad([0.02, yg(-0.4), -0.4], [6.25, yg(-0.4), -0.4], [6.25, yg(0.1), 0.1], [0.02, yg(0.1), 0.1], 'liso', 0x85443d);
  cuad([0.02, yg(0.1), 0.1], [6.0, yg(0.1), 0.1], [6.0, yg(4), 4], [0.02, yg(4), 4], 'liso', 0x85443d);
  for (let i = 0; i < 24; i++) {
    const x = 0.04 + i * 0.257;
    inclinado(x, x + 0.12, yg(-0.4) + 0.04, -0.4, yg(4) + 0.04, 4, 'liso', i % 4 ? 0x9b544a : 0x74382f);
  }
  caja(0.02, 6.25, yg(-0.4) - 0.09, yg(-0.4) + 0.03, -0.42, -0.36, 'liso', 0x6d322c);
  caja(0.1, 0.18, 3.2, 3.36, -0.38, 0.12, 'metal', 0x4a2a27);
  caja(5.95, 6.03, 3.2, 3.36, -0.38, 0.12, 'metal', 0x4a2a27);

  // ---- small shop on the right ----
  caja(5.9, 6.3, 0, 3.2, -0.02, 0.12, 'liso', 0xd9d5ca);
  caja(6.3, 9.9, 2.65, 3.25, -0.03, 0.12, 'ladrillo', 0xa07a5c);
  caja(6.25, 9.9, 3.3, 3.4, -0.35, 0.12, 'liso', 0x8d5a48);
  for (let i = 0; i < 14; i++) {
    const x = 6.27 + i * 0.26;
    caja(x, x + 0.13, 3.38, 3.46, -0.37, 0.12, 'liso', TEJA);
  }
  caja(6.3, 9.9, 0, 0.35, 0.03, 0.12, 'concreto', 0x8c857b);
  pano('frente', 6.3, 9.9, 0.35, 2.65, 0.08, 'liso', 0xc9c3b6);
  ventana('frente', 6.45, 7.75, 0.4, 2.55, 0.08, {vidrio: 0x4b5963, marco: 0xe2e0d8, nx: 2, ny: 2});
  ventana('frente', 7.9, 8.8, 0.08, 2.55, 0.03, {vidrio: 0x414c54, marco: 0xe2e0d8, nx: 1, ny: 2});
  // posters on the shop glass
  pano('frente', 6.54, 7.04, 1.65, 2.35, 0.01, 'liso', 0xc9c4ae);
  pano('frente', 7.17, 7.66, 0.75, 1.3, 0.01, 'liso', 0x9a5a48);
  caja(8.95, 9.9, 0, 2.65, 0.02, 0.12, 'ladrillo', BR);

  // ---- rear facade (inferred) ----
  for (const w of [[0.9, 2.7], [4.0, 5.6], [7.0, 8.9]]) {
    ventana('fondo', w[0], w[1], 4.4, 5.8, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    caja(w[0] - 0.08, w[1] + 0.08, 4.28, 4.38, ZB - 0.02, ZB + 0.1, 'concreto', 0x9b8b7d);
  }
  ventana('fondo', 0.9, 2.7, 1.0, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.0, 8.9, 1.0, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  caja(4.3, 5.3, 0, 2.2, ZB - 0.02, ZB + 0.06, 'metal', 0x4a3f39);
}
