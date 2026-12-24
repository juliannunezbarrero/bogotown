export const medidas = { ancho: 45.3, fondo: 50, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 9.9, X1 = 44.2, ZF = 0.6, ZB = 49.2, L = X1 - X0, BAY = L / 6;
  const R = x => { const t = (x - X0) / L; return 10 - 0.3 * t - 2.5 * t * t; };   // curved roof
  const M = x => { const t = (x - X0) / L; return 6.4 + 2.8 * (1 - t) * (1 - t); }; // top of mural
  const MID = x => (M(x) + R(x)) / 2;
  const ACERO = 0xc3c5c4, BLANCO = 0xd9dad7, OSCURO = 0x2b2d31, HORM = 0xaaa79e, NARANJA = 0xc4482b;

  // ---------- main hall volume ----------
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = X0 + L * i / N, b = X0 + L * (i + 1) / N;
    caja(a, b, 0, Math.min(R(a), R(b)) - 0.16, ZF, ZB, 'metal', 0xb9bab7);
    // front upper band: white sheet below, dark clerestory above
    cuad([a, M(a), 0.57], [b, M(b), 0.57], [b, MID(b), 0.57], [a, MID(a), 0.57], 'metal', BLANCO);
    cuad([a, MID(a), 0.57], [b, MID(b), 0.57], [b, R(b) - 0.1, 0.57], [a, R(a) - 0.1, 0.57], 'vidrio', OSCURO);
    // back
    cuad([b, 1.6, ZB + 0.03], [a, 1.6, ZB + 0.03], [a, M(a), ZB + 0.03], [b, M(b), ZB + 0.03], 'metal', NARANJA);
    cuad([b, M(b), ZB + 0.03], [a, M(a), ZB + 0.03], [a, R(a) - 0.1, ZB + 0.03], [b, R(b) - 0.1, ZB + 0.03], 'metal', BLANCO);
  }
  // concrete plinth
  caja(X0, X1 + 0.12, 0, 1.6, 0.45, ZF, 'concreto', HORM);
  caja(X1, X1 + 0.12, 0, 1.6, ZF, ZB, 'concreto', HORM);
  caja(X0, X1 + 0.12, 0, 1.6, ZB, ZB + 0.12, 'concreto', HORM);

  // ---------- roof ----------
  const losa = (a, b, z0, z1) => {
    const ya = R(a), yb = R(b), g = 0.18;
    cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'metal', 0xc9cdc8);
    cuad([a, ya - g, z0], [b, yb - g, z0], [b, yb - g, z1], [a, ya - g, z1], 'metal', 0x65686a);
    cuad([a, ya - g, z0], [b, yb - g, z0], [b, yb, z0], [a, ya, z0], 'metal', 0xb5bab2);
    cuad([a, ya - g, z1], [b, yb - g, z1], [b, yb, z1], [a, ya, z1], 'metal', 0xb5bab2);
  };
  const RX = 45.15, RL = 8.5, ZR0 = -0.7, ZR1 = 49.7;
  for (let i = 0; i < N; i++) losa(X0 + L * i / N, X0 + L * (i + 1) / N, ZR0, ZR1);
  losa(X1, RX, ZR0 + 1.05, ZR1);
  losa(X1, 44.85, ZR0, ZR0 + 1.05);
  losa(RL, X0, ZR0, 39);
  cuad([RL, R(RL) - 0.18, ZR0], [RL, R(RL) - 0.18, 39], [RL, R(RL), 39], [RL, R(RL), ZR0], 'metal', 0xb5bab2);
  // right eave gutter
  caja(RX - 0.12, RX, R(RX) - 0.28, R(RX), 0.4, ZR1, 'metal', 0xc9cdc8);

  // ---------- mural ----------
  const C = [0xd9603f, 0xe8a33d, 0xe58a72, 0x6b2d6b, 0xe6c3b2, 0xc23f45, 0x4a90c4, 0xe07a4f, 0x26344f];
  const Z1 = 0.54, Z2 = 0.51;
  const disco = (cx, cy, r, g0, g1, col, z) => {
    const n = Math.max(2, Math.round((g1 - g0) / 45)), s = (g1 - g0) / n * Math.PI / 180;
    const p = q => [cx + r * Math.cos(q), cy + r * Math.sin(q), z];
    for (let k = 0; k < n; k++) {
      const q = g0 * Math.PI / 180 + k * s;
      cuad([cx, cy, z], p(q), p(q + s / 2), p(q + s), 'liso', col);
    }
  };
  const NT = 30, T = L / NT;
  const tapado = (a, b, y0, y1) => a > 10.2 && b < 21.3 && y0 > 3.5 && y1 < 7.25;
  for (let i = 0; i < NT; i++) {
    const a = X0 + i * T, b = a + T, m = (a + b) / 2;
    const c1 = C[(i * 4 + 1) % 8], c2 = C[(i * 5 + 2) % 8];
    cuad([a, 1.6, 0.57], [m, 1.6, 0.57], [m, M(m), 0.57], [a, M(a), 0.57], 'liso', c1);
    cuad([m, 1.6, 0.57], [b, 1.6, 0.57], [b, M(b), 0.57], [m, M(m), 0.57], 'liso', c2);
    for (let j = 0; j < 7; j++) {
      const y0 = 1.6 + j * T, y1 = y0 + T;
      if (y1 > M(b) - 0.02 || tapado(a, b, y0, y1)) continue;
      const h = (i * 7 + j * 5 + (i * j) % 4) % 10;
      const bg = C[(i * 2 + j * 3) % 8], fg = C[(i * 2 + j * 3 + 3 + (i % 3)) % 9], ym = (y0 + y1) / 2;
      if (h !== 7) pano('frente', a, b, y0, y1, Z1, 'liso', bg);
      if (h === 0) disco(m, y0, T / 2, 0, 180, fg, Z2);
      else if (h === 1) disco(a, y0, T, 0, 90, fg, Z2);
      else if (h === 2) {
        for (let u = 0; u < 4; u++) for (let v = 0; v < 4; v++) if ((u + v) % 2 === 0)
          pano('frente', a + u * T / 4, a + (u + 1) * T / 4, y0 + v * T / 4, y0 + (v + 1) * T / 4, Z2, 'liso', i % 2 ? 0x26344f : 0x3f86bd);
      } else if (h === 3) {
        disco(a, y0, T / 2, 0, 90, 0xe6c3b2, Z2); disco(b, y0, T / 2, 90, 180, 0xe6c3b2, Z2);
        disco(b, y1, T / 2, 180, 270, 0xe6c3b2, Z2); disco(a, y1, T / 2, 270, 360, 0xe6c3b2, Z2);
      } else if (h === 4) {
        disco(b, y0, T, 90, 180, fg, Z2); disco(b, y0, T * 0.55, 90, 180, 0xe8a33d, 0.485);
      } else if (h === 5) disco(m, ym, T / 2, 0, 360, fg, Z2);
      else if (h === 6) {
        disco(a, ym, T / 2, -90, 90, fg, Z2); pano('frente', m, b, ym, y1, Z2, 'liso', 0x6b2d6b);
      } else if (h === 8) {
        for (let u = 0; u < 4; u++) pano('frente', a + u * T / 4, a + (u + 0.5) * T / 4, y0, y1, Z2, 'liso', fg);
      } else if (h === 9) disco(b, y1, T, 180, 270, fg, Z2);
    }
  }
  // large blue square frame
  pano('frente', 28, 30.2, 3.6, 5.5, 0.47, 'liso', 0x4a90c4);
  pano('frente', 28.25, 29.95, 3.85, 5.25, 0.445, 'liso', 0xe6b9a6);
  // corrugation joints
  for (let i = 1; i < NT * 2; i++) {
    const x = X0 + i * T / 2;
    pano('frente', x - 0.015, x + 0.015, 1.6, M(x) - 0.03, 0.44, 'liso', 0x9a5548);
  }

  // ---------- exposed steel structure, front ----------
  const barra = (xa, ya, xb, yb, w, z0, z1, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa - nx, ya - ny, z0], [xb - nx, yb - ny, z0], [xb + nx, yb + ny, z0], [xa + nx, ya + ny, z0], 'metal', col);
    cuad([xa - nx, ya - ny, z0], [xb - nx, yb - ny, z0], [xb - nx, yb - ny, z1], [xa - nx, ya - ny, z1], 'metal', col);
    cuad([xa + nx, ya + ny, z0], [xb + nx, yb + ny, z0], [xb + nx, yb + ny, z1], [xa + nx, ya + ny, z1], 'metal', col);
  };
  for (let k = 0; k <= 6; k++) {
    const x = Math.min(X1 - 0.12, Math.max(X0 + 0.12, X0 + k * BAY));
    caja(x - 0.12, x + 0.12, 0, R(x) - 0.2, 0.22, ZF, 'metal', ACERO);
  }
  for (let k = 0; k < 6; k++) {
    const a = X0 + k * BAY, b = a + BAY, m = (a + b) / 2;
    // V bracing meeting at the plinth in mid bay
    barra(a + 0.1, M(a) - 0.7, m, 1.35, 0.09, 0.3, 0.42, ACERO);
    barra(b - 0.1, M(b) - 0.5, m, 1.35, 0.09, 0.3, 0.42, ACERO);
    caja(m - 0.12, m + 0.12, 1.2, 1.5, 0.28, 0.46, 'metal', ACERO);
    // chords and web of the lens truss
    for (let s = 0; s < 3; s++) {
      const p = a + s * BAY / 3, q = p + BAY / 3, c = (p + q) / 2;
      barra(p, M(p), q, M(q), 0.16, 0.12, 0.57, ACERO);
      barra(p, R(p) - 0.27, q, R(q) - 0.27, 0.16, 0.12, 0.57, ACERO);
      barra(p, R(p) - 0.27, c, M(c), 0.1, 0.16, 0.3, 0xe2e3e0);
      barra(c, M(c), q, R(q) - 0.27, 0.1, 0.16, 0.3, 0xe2e3e0);
    }
    // floodlight on the lower chord
    const f = a + BAY * 0.42;
    caja(f - 0.04, f + 0.04, M(f) - 0.05, M(f) + 0.04, -0.5, 0.2, 'metal', 0x55585a);
    caja(f - 0.25, f + 0.25, M(f) - 0.03, M(f) + 0.17, -0.75, -0.4, 'metal', 0x34373a);
  }

  // ---------- billboard ----------
  const Bz = 0.02;
  caja(10.2, 21.3, 3.5, 7.2, 0.05, 0.3, 'liso', 0x8a6a58);
  pano('frente', 10.2, 17.8, 3.5, 7.2, Bz, 'liso', 0x9b7765);
  pano('frente', 10.2, 17.8, 3.5, 4.35, 0, 'liso', 0xb59a88);
  pano('frente', 10.9, 13, 5.5, 6.9, 0, 'liso', 0x3b2a25);
  for (let i = 0; i < 3; i++) pano('frente', 11, 12.9, 5.75 + i * 0.4, 5.81 + i * 0.4, -0.02, 'liso', 0xa8846a);
  pano('frente', 13.4, 14.6, 4.6, 7.2, 0, 'liso', 0xd8cdc2);
  disco(14.05, 6.2, 0.42, 0, 360, 0xf0e6da, -0.02);
  pano('frente', 15.9, 17.8, 4.4, 7.2, 0, 'liso', 0xcfd6d8);
  pano('frente', 16.7, 16.78, 4.4, 7.2, -0.02, 'liso', 0x6e6862);
  pano('frente', 12.6, 15.2, 4.3, 5.1, -0.02, 'liso', 0xe4ddd5);
  pano('frente', 12.9, 14.9, 5.05, 5.5, -0.02, 'liso', 0xd6cdc4);
  pano('frente', 10.5, 12.1, 4.75, 4.87, -0.02, 'liso', 0xc09a78);
  pano('frente', 10.8, 10.9, 4.1, 4.75, -0.02, 'liso', 0x5a4034);
  pano('frente', 11.7, 11.8, 4.1, 4.75, -0.02, 'liso', 0x5a4034);
  disco(14.6, 4.35, 0.6, 0, 180, 0x7a5138, -0.04);
  disco(16.9, 3.75, 0.9, 0, 180, 0x5d4a45, -0.04);
  disco(15.5, 6.3, 0.35, 0, 360, 0x3f5a3a, -0.02);
  pano('frente', 15.46, 15.54, 4.5, 6.1, -0.02, 'liso', 0x3f5a3a);
  aviso('frente', 10.4, 12.3, 3.58, 3.88, -0.05, 'www.tugo.co', {fondo: 0xb59a88, tinta: 0xffffff});
  pano('frente', 17.8, 21.3, 3.5, 7.2, Bz, 'liso', 0xb9512f);
  cuad([18.9, 7.2, 0], [21.3, 6.1, 0], [21.3, 6.6, 0], [20.1, 7.2, 0], 'liso', 0xcf6b45);
  cuad([17.8, 6, 0], [21.3, 5.2, 0], [21.3, 5.6, 0], [17.8, 6.2, 0], 'liso', 0xa54527);
  aviso('frente', 17.8, 18.9, 6.2, 7.2, -0.03, '2026', {fondo: 0x8a7a45, tinta: 0xffffff});
  aviso('frente', 18, 21.1, 4.3, 5.7, -0.03, 'slow', {fondo: 0xb9512f, tinta: 0xffffff});
  aviso('frente', 18.2, 20.9, 3.8, 4.2, -0.03, 'Equilibrio interior', {fondo: 0xb9512f, tinta: 0xffffff});

  // ---------- right side: orange sheet, steel frames ----------
  const NS = 8, DS = (ZB - ZF) / NS, WR = X1 + 0.03;
  pano('der', ZF, ZB, 1.6, 6.1, WR, 'metal', NARANJA);
  pano('der', ZF, ZB, 6.1, R(X1) - 0.18, WR, 'metal', 0x3a3d40);
  for (let i = 1; i < 64; i++) {
    const z = ZF + (ZB - ZF) * i / 64;
    pano('der', z - 0.02, z + 0.02, 1.6, 6.1, WR + 0.03, 'liso', 0x96351f);
  }
  caja(X1, X1 + 0.14, 6.02, 6.2, ZF, ZB, 'metal', ACERO);
  const barraZ = (x, za, ya, zb, yb, w) =>
    cuad([x, ya - w, za], [x, yb - w, zb], [x, yb + w, zb], [x, ya + w, za], 'metal', ACERO);
  for (let k = 0; k <= NS; k++) {
    const z = Math.min(ZB - 0.2, Math.max(ZF + 0.2, ZF + k * DS));
    caja(X1, X1 + 0.32, 0, R(X1) - 0.2, z - 0.12, z + 0.12, 'metal', ACERO);
    cuad([X1 + 0.3, 5.9, z - 0.05], [X1 + 0.3, 5.9, z + 0.05], [RX - 0.05, R(RX) - 0.2, z + 0.05], [RX - 0.05, R(RX) - 0.2, z - 0.05], 'metal', ACERO);
    if (k < NS) {
      const a = ZF + k * DS, m = a + DS / 2;
      barraZ(X1 + 0.2, a, 5.9, m, 1.5, 0.07);
      barraZ(X1 + 0.2, m, 1.5, a + DS, 5.9, 0.07);
      caja(X1, X1 + 0.24, 1.3, 1.6, m - 0.12, m + 0.12, 'metal', ACERO);
    }
  }

  // ---------- left side of the hall ----------
  const WL = X0 - 0.03;
  pano('izq', ZF, ZB, 1.6, 7.6, WL, 'metal', NARANJA);
  pano('izq', ZF, ZB, 7.6, R(X0) - 0.18, WL, 'metal', 0xa9adae);
  pano('izq', ZF, ZB, 0, 1.6, WL, 'concreto', HORM);
  for (let i = 1; i < 48; i++) {
    const z = ZF + (ZB - ZF) * i / 48;
    pano('izq', z - 0.02, z + 0.02, 7.6, R(X0) - 0.2, WL - 0.02, 'liso', 0x7f8486);
  }
  for (let k = 0; k <= 6; k++) {
    const z = 0.8 + k * 6.3;
    caja(X0 - 0.2, X0, 0, R(X0) - 0.2, z - 0.1, z + 0.1, 'metal', ACERO);
    cuad([X0 - 0.15, 8.6, z - 0.05], [X0 - 0.15, 8.6, z + 0.05], [RL + 0.05, R(RL) - 0.18, z + 0.05], [RL + 0.05, R(RL) - 0.18, z - 0.05], 'metal', ACERO);
  }

  // ---------- back ----------
  for (let k = 0; k <= 6; k++) {
    const x = Math.min(X1 - 0.12, Math.max(X0 + 0.12, X0 + k * BAY));
    caja(x - 0.12, x + 0.12, 0, R(x) - 0.2, ZB, ZB + 0.3, 'metal', ACERO);
  }
  for (const k of [1, 4]) {
    const a = X0 + k * BAY + 0.9;
    caja(a, a + 3.9, 0, 4.2, ZB, ZB + 0.18, 'metal', 0x8d9193);
    for (let j = 1; j < 8; j++) pano('fondo', a, a + 3.9, j * 0.52, j * 0.52 + 0.04, ZB + 0.21, 'liso', 0x65696b);
  }

  // ---------- "tugo" sign box over the entrance porch ----------
  const SX = 0.9, SZ = 0.92, SB = 6.5, GRIS = 0xc9cac8;
  caja(SX, X0, 3.1, 7, SZ, SB, 'metal', GRIS);
  caja(SX + 0.15, X0, 2.6, 3.1, SZ + 0.2, SB, 'metal', 0x9b9e9e);
  for (let j = 1; j < 11; j++) {
    const y = 3.1 + j * 0.355;
    pano('frente', SX, X0 - 0.2, y, y + 0.025, SZ - 0.02, 'liso', 0xa9abaa);
    pano('izq', SZ, SB, y, y + 0.025, SX - 0.02, 'liso', 0xa0a2a1);
  }
  caja(SX, X0 - 0.2, 6.92, 7.06, SZ - 0.06, SB, 'metal', 0x8f9393);
  caja(SX, X0 - 0.2, 3.04, 3.14, SZ - 0.06, SZ + 0.1, 'metal', 0x8f9393);
  aviso('frente', 2.5, 7.7, 4.2, 6.65, SZ - 0.05, 'tugo', {fondo: GRIS, tinta: 0x2c2f33});
  cuad([7.45, 6.3, SZ - 0.08], [7.8, 6.42, SZ - 0.08], [7.95, 6.65, SZ - 0.08], [7.55, 6.55, SZ - 0.08], 'liso', 0xd9583a);
  aviso('frente', 2.5, 7.7, 3.45, 4.05, SZ - 0.05, 'muebles y objetos', {fondo: GRIS, tinta: 0x2c2f33});
  // grey block wall under the box and porch posts
  caja(3.5, X0, 0, 2.6, 1.5, SB, 'ladrillo', 0x9c9a94);
  for (const z of [1.35, 3.8, 6.2]) caja(1.1, 1.3, 0, 2.62, z - 0.1, z + 0.1, 'metal', ACERO);
  // inner post, attached to the block wall
  caja(3.32, 3.52, 0, 2.62, 3.7, 3.9, 'metal', ACERO);

  // ---------- low entrance wing behind the sign ----------
  caja(0.5, X0, 0, 4, SB, 38.9, 'concreto', 0xb4b2ab);
  caja(0.4, X0, 4, 4.25, SB, 39, 'metal', 0x8f9393);
  ventana('frente', 0.65, 3.35, 0.05, 2.5, SB, {vidrio: 0x3c4a50, marco: 0x8f9393, nx: 3, ny: 1});
  for (let k = 0; k < 6; k++) {
    const z = 7.4 + k * 5.2;
    if (k === 1) {
      ventana('izq', z, z + 4.2, 0.05, 3, 0.5, {vidrio: 0x3c4a50, marco: 0x8f9393, nx: 4, ny: 1});
      aviso('izq', z, z + 4.2, 3.15, 3.8, 0.45, 'tugo', {fondo: 0xc9532f, tinta: 0xffffff});
    } else ventana('izq', z, z + 4.2, 0.9, 3, 0.5, {vidrio: 0x3c4a50, marco: 0x8f9393, nx: 3, ny: 1});
  }
}
