export const medidas = { ancho: 13.0, fondo: 16.6, alto: 17.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, B = 16.5;
  const WALL = 0xd3d0c8, SIDE = 0xc6c3bb, WHITE = 0xe2dfd7, SCREEN = 0xe6e2d6;
  const HOLE = 0x9f9b90, GLASS = 0x39434a, DARK = 0x2b3236, GREY = 0x7c8084;
  const RED = 0xcf3f48, REDSIDE = 0xa9323a, G = 0.3, F = -0.6;

  // ---------- Massing ----------
  caja(0, W, 0, 8.5, G, B, 'liso', SIDE);
  caja(0, W, 8.5, 16.3, F, B, 'liso', WALL);
  // underside of the overhang
  cuad([0, 8.5, F], [W, 8.5, F], [W, 8.5, G], [0, 8.5, G], 'liso', 0xc2beb5);

  // ---------- Lower facade frame, in front of the recessed glass ----------
  caja(0, W, 0, 0.8, 0, G + 0.02, 'concreto', 0xaaa69c);
  caja(0, W, 4.2, 5.1, 0, G + 0.02, 'liso', WALL);
  cuad([0, 4.2, 0], [W, 4.2, 0], [W, 4.2, G], [0, 4.2, G], 'liso', 0xb9b5ac);
  caja(0, W, 8.3, 8.5, 0, G + 0.02, 'liso', WALL);
  caja(0, 0.25, 0.8, 8.4, 0, G + 0.02, 'liso', WALL);
  caja(12.45, W, 0.8, 8.4, 0, G + 0.02, 'liso', WALL);
  caja(4.5, 5.1, 0.8, 4.25, 0.03, G + 0.02, 'liso', WHITE);
  caja(8.75, 9.3, 0.8, 4.25, 0.03, G + 0.02, 'liso', WHITE);

  // ---------- Ground floor: shopfront ----------
  const gl = {vidrio: DARK, marco: 0xc9c7c0, grosor: 0.06};
  ventana('frente', 0.25, 1.03, 0.8, 4.2, G, gl);
  ventana('frente', 4.03, 4.5, 0.8, 4.2, G, gl);
  ventana('frente', 5.1, 8.75, 0.8, 4.2, G, {vidrio: DARK, marco: 0xb5b4ae, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 9.3, 12.45, 0.8, 4.2, G, {vidrio: DARK, marco: 0xb5b4ae, grosor: 0.05, nx: 2, ny: 1});
  // entrance portal
  caja(1.03, 4.03, 3.45, 4.22, 0.05, G + 0.02, 'liso', WHITE);
  caja(1.03, 1.15, 0.8, 3.5, 0.05, G + 0.02, 'liso', WHITE);
  caja(3.91, 4.03, 0.8, 3.5, 0.05, G + 0.02, 'liso', WHITE);
  for (let i = 0; i < 4; i++) {
    const a = 1.15 + i * 0.69;
    ventana('frente', a, a + 0.69, 0.8, 3.45, G, {vidrio: 0x242a2d, marco: WHITE, grosor: 0.08});
    caja(a + (i % 2 ? 0.12 : 0.52), a + (i % 2 ? 0.17 : 0.57), 1.6, 2.2, 0.2, G, 'metal', 0x8f9294);
  }
  // store directory lettering on the window
  for (let i = 0; i < 4; i++) {
    const y = 3.15 - i * 0.17;
    pano('frente', 5.72, 6.25 + (i % 2) * 0.07 - (i === 3 ? 0.2 : 0), y, y + 0.09, G - 0.04, 'liso', 0xd8dadb);
  }

  // ---------- Second floor: continuous glazing with curtains ----------
  const bays = [[1.95, 3.35, 1], [4.9, 7.2, 2], [8.7, 10.3, 2], [11.85, 12.45, 1]];
  for (const b of bays) {
    ventana('frente', b[0], b[1], 5.1, 8.3, G, {vidrio: GLASS, marco: 0xaaa9a4, grosor: 0.045, nx: b[2], ny: 1});
  }
  const curtains = [[0.25, 1.95], [3.35, 4.9], [7.2, 8.7], [10.3, 11.85]];
  const pleat = [0xaaa098, 0x93897f, 0xb5aba2, 0x9d938a];
  for (const c of curtains) {
    const n = 16, d = (c[1] - c[0]) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', c[0] + i * d, c[0] + (i + 1) * d, 5.1, 8.3, G - 0.03, 'liso', pleat[i % 4]);
    }
  }
  caja(4.93, 5.13, 5.1, 8.35, 0.12, G + 0.02, 'liso', 0xd6d4ce);
  caja(8.85, 9.07, 5.1, 8.35, 0.12, G + 0.02, 'liso', 0xd6d4ce);
  caja(0.25, 12.45, 5.1, 5.17, 0.1, G + 0.02, 'metal', 0xa5a5a1);

  // ---------- Upper glass strip above the screen ----------
  ventana('frente', 0.65, 12.35, 13.9, 16.05, F, {vidrio: 0x66747d, marco: 0xaeb0ae, grosor: 0.07, nx: 6, ny: 1});

  // ---------- Undulating perforated screen ----------
  const X0 = 0.4, X1 = 12.65, Y0 = 8.55, Y1 = 14.3, WAVES = 9, N = 72;
  const dx = (X1 - X0) / N;
  const zs = i => -0.86 - 0.21 * Math.cos(i / N * WAVES * 2 * Math.PI);
  const ROWS = 28, dy = (Y1 - Y0) / ROWS;
  for (let i = 0; i < N; i++) {
    const xa = X0 + i * dx, xb = xa + dx, za = zs(i), zb = zs(i + 1);
    cuad([xa, Y0, za], [xb, Y0, zb], [xb, Y1, zb], [xa, Y1, za], 'liso', SCREEN);
    cuad([xa, Y1, za], [xb, Y1, zb], [xb, Y1, F], [xa, Y1, F], 'liso', SCREEN);
    cuad([xa, Y0, za], [xb, Y0, zb], [xb, Y0, F], [xa, Y0, F], 'liso', 0xc9c5ba);
    const o = 0.012;
    for (let j = 0; j < ROWS; j++) {
      const yb = Y0 + j * dy;
      if (j === 9 || j === 18) {
        cuad([xa, yb + 0.09, za - o], [xb, yb + 0.09, zb - o], [xb, yb + 0.12, zb - o], [xa, yb + 0.12, za - o], 'liso', 0xbdb9ae);
        continue;
      }
      const yc = yb + dy * (i % 2 ? 0.7 : 0.3);
      const zm = (za + zb) / 2 - o, xm = (xa + xb) / 2, t = 0.34;
      const zl = zm - (zb - za) * t, zr = zm + (zb - za) * t;
      cuad([xm - dx * t, yc, zl], [xm, yc - 0.06, zm], [xm + dx * t, yc, zr], [xm, yc + 0.06, zm], 'liso', HOLE);
    }
  }
  cuad([X0, Y0, zs(0)], [X0, Y0, F], [X0, Y1, F], [X0, Y1, zs(0)], 'liso', SCREEN);
  cuad([X1, Y0, zs(N)], [X1, Y0, F], [X1, Y1, F], [X1, Y1, zs(N)], 'liso', SCREEN);

  // ---------- H&M logo: extruded slanted strokes ----------
  const zf = -1.27, zk = -0.95;
  const prism = p => {
    cuad([p[0][0], p[0][1], zf], [p[1][0], p[1][1], zf], [p[2][0], p[2][1], zf], [p[3][0], p[3][1], zf], 'liso', RED);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zk], [a[0], a[1], zk], 'liso', REDSIDE);
    }
  };
  const stem = (xa, ya, xb, yb, w) => prism([[xa, ya], [xa + w, ya], [xb + w, yb], [xb, yb]]);
  const bar = (xa, ya, xb, yb, h) => prism([[xa, ya], [xb, yb], [xb, yb + h], [xa, ya + h]]);
  // H
  stem(7.45, 11.15, 7.92, 12.5, 0.24);
  stem(8.05, 11.15, 8.55, 12.7, 0.25);
  bar(7.35, 11.68, 8.62, 11.9, 0.19);
  // &
  bar(8.68, 11.2, 8.98, 11.2, 0.08);
  stem(8.66, 11.24, 8.86, 11.5, 0.09);
  stem(8.93, 11.2, 8.72, 11.66, 0.09);
  bar(8.72, 11.64, 8.93, 11.68, 0.07);
  // M
  stem(9.08, 11.2, 9.55, 12.7, 0.2);
  stem(9.6, 11.4, 9.55, 12.7, 0.26);
  stem(9.6, 11.4, 10.22, 12.8, 0.2);
  stem(10.08, 11.1, 10.22, 12.8, 0.28);

  // ---------- Roof and parapet ----------
  techo(0.2, W - 0.2, F + 0.2, B - 0.2, 16.32, 'concreto', 0x8f908c);
  caja(0, W, 16.3, 16.9, F, F + 0.25, 'liso', WALL);
  caja(0, W, 16.3, 16.9, B - 0.25, B, 'liso', SIDE);
  caja(0, 0.25, 16.3, 16.9, F + 0.25, B - 0.25, 'liso', SIDE);
  caja(W - 0.25, W, 16.3, 16.9, F + 0.25, B - 0.25, 'liso', SIDE);
  caja(0, W, 16.88, 17, F - 0.04, F + 0.28, 'metal', GREY);
  caja(0, W, 16.88, 17, B - 0.28, B, 'metal', GREY);
  caja(0, 0.28, 16.88, 17, F + 0.28, B - 0.28, 'metal', GREY);
  caja(W - 0.28, W, 16.88, 17, F + 0.28, B - 0.28, 'metal', GREY);
  // low rooftop equipment
  caja(2, 4.2, 16.3, 16.95, 10, 12, 'metal', 0xa3a6a7);
  caja(5.2, 7.4, 16.3, 16.95, 10, 12, 'metal', 0xa3a6a7);
  caja(9.2, 11.2, 16.3, 16.8, 5, 8, 'metal', 0x969a9c);

  // ---------- Side party walls: shallow panel joints ----------
  for (const y of [4.65, 8.5, 12.4]) {
    pano('izq', G, B, y, y + 0.04, -0.0 + 0.0, 'liso', 0xa9a69f);
    pano('der', G, B, y, y + 0.04, W, 'liso', 0xa9a69f);
  }

  // ---------- Back facade ----------
  rejilla(1, 12, 5.2, 16, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: GLASS, marco: 0x8d9092, grosor: 0.06, nx: 2});
  }, {margenX: 0.5, margenY: 1.0});
  pano('fondo', 1.5, 4.5, 0, 3.2, B + 0.03, 'metal', 0x777b7e);
  pano('fondo', 9, 10.1, 0, 2.3, B + 0.03, 'metal', 0x5d6164);

  // ---------- Raised entrance terrace, steps, railing and planters ----------
  const T = 0.76;
  caja(0.9, W, 0, T, -1.42, 0.02, 'concreto', 0x9c978c);
  for (let i = 0; i < 3; i++) {
    caja(i * 0.3, (i + 1) * 0.3 + 0.01, 0, (i + 1) * 0.19, -1.42, 0.02, 'concreto', 0xaaa59a);
  }
  baranda('frente', 0.95, W - 0.05, T, -1.36, {alto: 1.0, color: 0xe4e2dc, cada: 0.16});
  for (let i = 0; i < 6; i++) {
    const a = 6.75 + i * 0.93;
    caja(a, a + 0.8, T, T + 0.32, -0.42, -0.08, 'ladrillo', 0xb5694a);
    caja(a + 0.05, a + 0.75, T + 0.3, T + 0.5, -0.38, -0.12, 'liso', 0x6f7f45);
  }
}
