export const medidas = { ancho: 24.6, fondo: 11.4, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.6, L = 1.0, R = 24.6;
  const WHITE = 0xeeeff0, DARK = 0x2b2d30, FASCIA = 0x55565a, GREY = 0x50545b;
  const BLUE = 0x1f6fc0, BLUE2 = 0x1b64b0, BROWN = 0x5a4038, FENCE = 0x8b929c;

  // ---------- Massing ----------
  caja(L, R, 2.75, 4.9, F, 6.9, 'liso', WHITE);
  caja(L, 9.6, 0, 2.75, F, 6.9, 'liso', WHITE);
  caja(9.6, 12.7, 0, 2.75, 2.4, 6.9, 'liso', WHITE); // recessed ground floor
  caja(12.7, R, 0, 2.75, F, 6.9, 'liso', WHITE);
  caja(L, 7.3, 0, 4.9, 6.9, 11.4, 'liso', WHITE);
  caja(9.4, 20.0, 0, 4.9, 6.9, 11.2, 'liso', WHITE);

  // ---------- Asymmetric gable roof, ridge running to the back ----------
  const P = [[0.7, 5.12], [2.2, 5.2], [7.3, 7.15], [20.6, 5.3], [24.6, 5.2]];
  const H = (x) => {
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return 5.2;
  };
  const xs = [0.7, 2.2, 7.3, 9.4, 20.0, 20.6, 24.6];
  const zs = [11.4, 11.4, 6.9, 11.2, 6.9, 6.9];
  const ZF = 0.22, T = 0.3;
  for (let i = 0; i < zs.length; i++) {
    const a = xs[i], b = xs[i + 1], ya = H(a), yb = H(b), zb = zs[i];
    const n = Math.round(zb - ZF);
    for (let k = 0; k < n; k++) {
      const z0 = ZF + (zb - ZF) * k / n, z1 = ZF + (zb - ZF) * (k + 1) / n;
      cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'concreto', k % 2 ? 0xb3afa4 : 0xa8a499);
    }
    // front fascia and soffit
    cuad([a, ya - T, ZF], [b, yb - T, ZF], [b, yb, ZF], [a, ya, ZF], 'liso', FASCIA);
    cuad([a, ya - T, ZF], [b, yb - T, ZF], [b, yb - T, F], [a, ya - T, F], 'liso', 0xd5d7d9);
    // gable walls, front and back
    const w = Math.max(a, L), yw = H(w);
    cuad([w, 4.8, F], [b, 4.8, F], [b, yb, F], [w, yw, F], 'liso', WHITE);
    cuad([w, 4.8, zb], [b, 4.8, zb], [b, yb, zb], [w, yw, zb], 'liso', WHITE);
  }
  // left eave
  cuad([0.7, 4.82, ZF], [0.7, 4.82, 11.4], [0.7, 5.12, 11.4], [0.7, 5.12, ZF], 'liso', FASCIA);
  cuad([0.7, 4.82, ZF], [L, 4.82, ZF], [L, 4.82, 11.4], [0.7, 4.82, 11.4], 'liso', 0xd5d7d9);
  // side walls above the main boxes
  cuad([L, 4.8, F], [L, 4.8, 11.4], [L, H(L), 11.4], [L, H(L), F], 'liso', WHITE);
  cuad([7.3, 4.8, 6.9], [7.3, 4.8, 11.4], [7.3, H(7.3), 11.4], [7.3, H(7.3), 6.9], 'liso', WHITE);
  cuad([9.4, 4.8, 6.9], [9.4, 4.8, 11.2], [9.4, H(9.4), 11.2], [9.4, H(9.4), 6.9], 'liso', WHITE);
  cuad([20, 4.8, 6.9], [20, 4.8, 11.2], [20, H(20), 11.2], [20, H(20), 6.9], 'liso', WHITE);
  cuad([R, 4.8, F], [R, 4.8, 6.9], [R, 5.2, 6.9], [R, 5.2, F], 'liso', WHITE);
  // chimney
  caja(4.6, 5.4, 5.8, 7.35, 8.6, 9.4, 'liso', 0xe4e4e2);
  caja(4.5, 5.5, 7.35, 7.45, 8.5, 9.5, 'concreto', 0x9a9a96);

  // ---------- Upper floor windows ----------
  const win = (a, b, y0, y1, glass, mull) => {
    ventana('frente', a, b, y0, y1, F, {vidrio: glass, marco: DARK, grosor: 0.08, saliente: 0.07});
    for (const m of mull) {
      const x = a + (b - a) * m;
      caja(x - 0.03, x + 0.03, y0, y1, F - 0.06, F + 0.02, 'metal', DARK);
    }
    caja(a - 0.08, b + 0.08, y0 - 0.07, y0, F - 0.12, F + 0.02, 'liso', DARK);
  };
  win(4.35, 6.75, 3.3, 4.8, 0xb4bdc0, [0.18, 0.46, 0.81]);
  win(8.05, 10.8, 3.3, 4.8, 0x4a5257, [0.16, 0.8]);
  win(12.5, 14.7, 3.3, 4.8, 0x555b5c, [0.22, 0.78]);
  win(16.7, 19.7, 3.3, 4.8, 0x58646d, [0.2, 0.75]);
  win(20.8, 22.2, 3.4, 4.75, 0x4e5a63, [0.5]);
  // open grille shutters on the third window
  for (const s of [[12.45, 12.2], [14.75, 15.0]]) {
    const q = (t) => [s[0] + (s[1] - s[0]) * t, F - 0.5 * t];
    for (let k = 0; k < 5; k++) {
      const a = q(k / 4), xx = Math.min(a[0], 14.99);
      caja(xx - 0.015, xx + 0.015, 3.3, 4.8, a[1] - 0.015, a[1] + 0.015, 'metal', 0xc9ccc6);
    }
    for (const y of [3.3, 4.04, 4.76]) {
      const a = q(0), b = q(1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + 0.04, b[1]], [a[0], y + 0.04, a[1]], 'metal', 0xc9ccc6);
    }
  }
  // satellite dish
  caja(7.2, 7.26, 3.3, 3.7, F - 0.05, F + 0.02, 'metal', 0x777a7d);
  caja(7.2, 7.26, 3.62, 3.68, F - 0.36, F, 'metal', 0x777a7d);
  {
    const d = [];
    for (let k = 0; k < 8; k++) {
      const t = Math.PI * 2 * (k + 0.5) / 8;
      d.push([7.23 + 0.3 * Math.cos(t), 3.7 + 0.26 * Math.sin(t), F - 0.33 - 0.1 * Math.sin(t)]);
    }
    cuad(d[0], d[1], d[2], d[3], 'liso', 0xb5b7b6);
    cuad(d[0], d[3], d[4], d[7], 'liso', 0xb5b7b6);
    cuad(d[4], d[5], d[6], d[7], 'liso', 0xb5b7b6);
  }

  // ---------- Left side facade ----------
  ventana('izq', 2.0, 5.0, 3.35, 4.7, L, {vidrio: 0x66727a, marco: DARK, nx: 3});
  ventana('izq', 9.0, 10.0, 3.8, 4.65, L, {vidrio: 0x4e5a63, marco: DARK, nx: 2});
  pano('izq', F, 11.4, 0, 3.12, L - 0.015, 'liso', GREY);
  ventana('izq', 1.6, 4.4, 0.1, 2.4, L - 0.015, {vidrio: 0x23282c, marco: DARK, nx: 3});
  ventana('izq', 5.4, 7.8, 0.9, 2.4, L - 0.015, {vidrio: 0x2b3135, marco: DARK, nx: 2});
  pano('izq', 8.5, 10.6, 0.8, 2.3, L - 0.03, 'liso', 0x9c4a2c);

  // ---------- Blue corner awning, wrapping the left side ----------
  const prof = [[3.18, 0, 0], [3.12, 0.8, 0.38], [2.9, 1.5, 0.72], [2.5, 2.02, 0.97], [2.22, 2.04, 0.98]];
  const XE = 7.2;
  for (let k = 0; k < 4; k++) {
    const p = prof[k], q = prof[k + 1];
    const n = 6;
    for (let i = 0; i < n; i++) {
      const f = (r, t) => { const s = L - r[2]; return [s + (XE - s) * t, r[0], F - r[1]]; };
      const col = k === 3 ? 0x1a5ca3 : (i % 2 ? BLUE : BLUE2);
      cuad(f(p, i / n), f(p, (i + 1) / n), f(q, (i + 1) / n), f(q, i / n), 'liso', col);
    }
    const m = 9;
    for (let i = 0; i < m; i++) {
      const g = (r, t) => { const s = F - r[1]; return [L - r[2], r[0], s + (11.3 - s) * t]; };
      const col = k === 3 ? 0x1a5ca3 : (i % 2 ? BLUE : BLUE2);
      cuad(g(p, i / m), g(p, (i + 1) / m), g(q, (i + 1) / m), g(q, i / m), 'liso', col);
    }
    // closed ends
    cuad([XE, p[0], F - p[1]], [XE, q[0], F - q[1]], [XE, 2.22, F - q[1]], [XE, 2.22, F - p[1]], 'liso', 0x234f86);
    cuad([L - p[2], p[0], 11.3], [L - q[2], q[0], 11.3], [L - q[2], 2.22, 11.3], [L - p[2], 2.22, 11.3], 'liso', 0x234f86);
  }
  // terrace floor and posts
  caja(0.02, 13.3, 0, 0.06, -1.46, F, 'concreto', 0x8d8b87);
  caja(0.02, L, 0, 0.06, F, 11.3, 'concreto', 0x8d8b87);
  for (const x of [0.03, 2.4, 4.8, 7.12])
    caja(x, x + 0.07, 0, 2.5, -1.43, -1.36, 'metal', 0xd4d7da);
  for (const z of [1.6, 4.8, 8.0, 11.2])
    caja(0.03, 0.1, 0, 2.5, z, z + 0.07, 'metal', 0xd4d7da);

  // grey picket fence, open at the corner
  const picket = (x0, x1, h, col, step, w) => {
    for (const y of [0.25, h - 0.25]) caja(x0, x1, y, y + 0.05, -1.36, -1.32, 'metal', col);
    const n = Math.round((x1 - x0) / step);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0 - w) * i / n;
      caja(x, x + w, 0, h, -1.4, -1.36, 'metal', col);
    }
  };
  picket(2.4, 7.2, 1.2, FENCE, 0.16, 0.09);
  for (const y of [0.25, 0.95]) caja(0.1, 0.14, y, y + 0.05, 1.6, 11.25, 'metal', FENCE);
  for (let i = 0; i <= 48; i++) {
    const z = 1.6 + 9.55 * i / 48;
    caja(0.06, 0.1, 0, 1.2, z, z + 0.09, 'metal', FENCE);
  }

  // ---------- Corner shopfront ----------
  pano('frente', L, XE, 0, 3.15, F - 0.015, 'liso', GREY);
  ventana('frente', 2.2, 3.5, 0.85, 2.45, F - 0.015, {vidrio: 0x22272b, marco: DARK, nx: 2});
  ventana('frente', 3.55, 4.65, 0.08, 2.45, F - 0.015, {vidrio: 0x2b3135, marco: DARK, nx: 1, ny: 2});
  pano('frente', 2.3, 3.4, 0.4, 0.8, F - 0.03, 'liso', 0xa5464a);
  // end screen with the fruit and juice posters
  caja(7.12, 7.2, 0, 2.3, -1.36, F, 'liso', 0x3b3a3a);
  pano('izq', -1.25, -0.4, 0.75, 2.2, 7.1, 'liso', 0xd9822b);
  pano('izq', -0.32, 0.5, 0.75, 2.2, 7.1, 'liso', 0xe0b060);
  const fruit = [[-1.15, 1.7, 0xc8322b], [-0.85, 1.25, 0xe8b02c], [-0.65, 1.75, 0x7d9a35], [-1.1, 0.9, 0xf0d9a8],
                 [-0.2, 1.0, 0xd8432f], [0.05, 1.3, 0xf0c02e], [0.28, 1.0, 0x8fa33a], [-0.1, 1.8, 0xe56a2a]];
  for (const f of fruit) pano('izq', f[0], f[0] + 0.2, f[1], f[1] + 0.34, 7.09, 'liso', f[2]);

  // ---------- Middle premises: beige canopy ----------
  const mid = [[3.05, 0], [2.98, 0.65], [2.8, 1.3], [2.52, 1.85]];
  const M0 = 7.25, M1 = 15.0;
  for (let k = 0; k < 3; k++) {
    const p = mid[k], q = mid[k + 1];
    for (let i = 0; i < 5; i++) {
      const a = M0 + (M1 - M0) * i / 5, b = M0 + (M1 - M0) * (i + 1) / 5;
      inclinado(a, b, q[0], F - q[1], p[0], F - p[1], 'liso', i % 2 ? 0xb8b4a8 : 0xaeaaa0);
    }
    for (let i = 0; i <= 5; i++) {
      const a = M0 + (M1 - M0) * i / 5;
      cuad([a, p[0], F - p[1]], [a, q[0], F - q[1]], [a, q[0] - 0.07, F - q[1]], [a, p[0] - 0.07, F - p[1]], 'metal', 0xe0ddd2);
    }
  }
  caja(M0, M1, 2.46, 2.53, F - 1.87, F - 1.81, 'metal', 0xd8d5cb);
  for (const x of [M0, 11.1, M1 - 0.06]) caja(x, x + 0.06, 0, 2.5, F - 1.87, F - 1.81, 'metal', 0x8a8780);
  // vertical timber/metal slats
  pano('frente', 7.25, 9.3, 0, 2.75, F - 0.01, 'liso', 0x8f8a86);
  for (let i = 0; i < 11; i++) {
    const x = 7.3 + i * 0.185;
    caja(x, x + 0.09, 0, 2.7, F - 0.09, F, 'liso', 0x6d4f46);
  }
  // columns and recessed opening with its red dado
  caja(9.35, 9.75, 0, 2.8, F - 0.12, F + 0.3, 'concreto', 0xb9b6ae);
  caja(12.6, 12.85, 0, 2.8, F - 0.06, F + 0.3, 'concreto', 0xb9b6ae);
  pano('frente', 9.6, 12.7, 0, 1.15, 2.38, 'liso', 0xb3282c);
  ventana('frente', 10.1, 12.2, 1.35, 2.4, 2.4, {vidrio: 0x3a4246, marco: 0xdadada, nx: 3});
  // entrance door and white hanging sign
  caja(13.05, 13.95, 0, 2.3, F - 0.05, F, 'liso', 0x7a6042);
  ventana('frente', 13.2, 13.8, 1.2, 2.1, F - 0.05, {vidrio: 0x3a4246, marco: BROWN});
  pano('frente', 14.1, 16.3, 0, 2.75, F - 0.01, 'liso', 0x6b554a);
  caja(15.02, 16.05, 2.25, 3.22, F - 0.12, F, 'liso', 0xf2f2f0);
  cuad([15.3, 2.68, F - 0.13], [15.52, 3.05, F - 0.13], [15.68, 3.02, F - 0.13], [15.8, 2.68, F - 0.13], 'liso', 0x35373a);
  pano('frente', 15.2, 15.88, 2.45, 2.54, F - 0.13, 'liso', 0x35373a);
  ventana('frente', 14.4, 15.9, 0.8, 2.1, F - 0.01, {vidrio: 0x353c40, marco: BROWN, nx: 3});
  // brown pointed fence
  picket(7.3, 13.2, 1.15, BROWN, 0.17, 0.045);

  // ---------- Right premises: second blue awning ----------
  const B0 = 16.5, B1 = 24.3;
  pano('frente', 16.4, R, 0, 2.95, F - 0.012, 'liso', 0x6a6661);
  for (let k = 0; k < 4; k++) {
    const p = prof[k], q = prof[k + 1], s = 0.88;
    for (let i = 0; i < 6; i++) {
      const a = B0 + (B1 - B0) * i / 6, b = B0 + (B1 - B0) * (i + 1) / 6;
      const zp = F - p[1] * s, zq = F - q[1] * s;
      cuad([a, p[0], zp], [b, p[0], zp], [b, q[0], zq], [a, q[0], zq], 'liso', k === 3 ? 0x1a5ca3 : (i % 2 ? BLUE : BLUE2));
    }
    for (const x of [B0, B1])
      cuad([x, p[0], F - p[1] * s], [x, q[0], F - q[1] * s], [x, 2.22, F - q[1] * s], [x, 2.22, F - p[1] * s], 'liso', x === B0 ? 0xa9a390 : 0x234f86);
  }
  for (const x of [B0, 19.1, 21.7, B1 - 0.07])
    caja(x, x + 0.07, 0, 2.5, F - 1.8, F - 1.73, 'metal', 0x4a4a4a);
  ventana('frente', 16.8, 19.2, 0.7, 2.35, F - 0.012, {vidrio: 0x2d3439, marco: DARK, nx: 4});
  caja(19.6, 20.7, 0, 2.35, F - 0.05, F, 'liso', 0x4b3a30);
  ventana('frente', 19.75, 20.55, 1.1, 2.15, F - 0.05, {vidrio: 0x353c40, marco: DARK});
  ventana('frente', 21.2, 24.0, 0.7, 2.35, F - 0.012, {vidrio: 0x2d3439, marco: DARK, nx: 4});
  // dark railing between the awning posts, with an entrance gap
  for (const s of [[16.5, 19.17], [21.7, 24.3]]) {
    for (const y of [0.15, 1.35]) caja(s[0], s[1], y, y + 0.05, -1.18, -1.14, 'metal', 0x3e3430);
    const n = Math.round((s[1] - s[0]) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = s[0] + (s[1] - s[0] - 0.04) * i / n;
      caja(x, x + 0.04, 0, 1.5, -1.18, -1.14, 'metal', 0x3e3430);
    }
  }

  // ---------- Back and courtyard ----------
  ventana('fondo', 2.2, 4.0, 3.4, 4.6, 11.4, {vidrio: 0x5a666d, marco: DARK, nx: 2});
  ventana('fondo', 5.0, 6.4, 3.4, 4.6, 11.4, {vidrio: 0x5a666d, marco: DARK, nx: 2});
  rejilla(10.0, 19.4, 3.35, 4.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.2, {vidrio: 0x5a666d, marco: DARK, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 21.2, 23.4, 3.4, 4.6, 6.9, {vidrio: 0x5a666d, marco: DARK, nx: 2});
  ventana('fondo', 21.4, 22.4, 0, 2.2, 6.9, {vidrio: 0x3a4246, marco: DARK});
  ventana('fondo', 7.8, 8.9, 3.4, 4.6, 6.9, {vidrio: 0x5a666d, marco: DARK});
}
