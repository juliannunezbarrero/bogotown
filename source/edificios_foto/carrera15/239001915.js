export const medidas = { ancho: 5.2, fondo: 21.7, alto: 4.0 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9654c, PLINTH = 0x8c4638, WHITE = 0xc9c9cb, DARK = 0x25272a;
  const ROOF = 0x34373b, FASCIA = 0x2b2e32, GREEN = 0x1d4a3e, GREEN2 = 0x163a31;
  const GLASS = 0x4a565a, FRAME = 0x2e3133, BAR = 0xc9b8ac;
  const W0 = 0.25, W1 = 4.4, ZB = 21.4, H = 2.4;
  // underside of the folded roof: high left edge, valley, long rise to the right
  const under = x => x < 1.2 ? 2.95 - 0.25 * x / 1.2 : 2.7 + 0.55 * (x - 1.2) / 4;

  // ---------- massing ----------
  caja(0.3, 3.4, 0, H, 0.3, ZB, 'liso', DARK);
  caja(W0, W1, 0, H, 0, 0.3, 'ladrillo', BRICK);
  caja(3.4, W1, 0, H, 0.3, 1.3, 'ladrillo', BRICK);
  caja(W0, W1, 0, H, ZB - 0.3, ZB, 'ladrillo', BRICK);
  caja(0.19, W1 + 0.06, 0, 0.2, -0.06, 0.3, 'liso', PLINTH);
  caja(W1, W1 + 0.06, 0, 0.2, 0.3, 1.3, 'liso', PLINTH);
  caja(3.4, W1, 0, 0.05, 1.3, ZB - 0.3, 'concreto', 0x7d5a4e);
  caja(3.4, W1, 2.28, H, 1.3, ZB - 0.3, 'liso', 0x3a3d3e);
  caja(W0, W1, H, H + 0.06, 0, ZB, 'metal', FRAME);

  // ---------- roof ----------
  const xs = [0, 1.2, 5.2], T = 0.2, Z0 = -0.6, Z1 = 21.7;
  for (let i = 0; i < 2; i++) {
    const a = xs[i], b = xs[i + 1], ya = under(a), yb = under(b);
    cuad([a, ya + T, Z0], [b, yb + T, Z0], [b, yb + T, Z1], [a, ya + T, Z1], 'concreto', ROOF);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb, Z1], [a, ya, Z1], 'liso', 0x45474a);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb + T, Z0], [a, ya + T, Z0], 'concreto', FASCIA);
    cuad([a, ya, Z1], [b, yb, Z1], [b, yb + T, Z1], [a, ya + T, Z1], 'concreto', FASCIA);
  }
  pano('izq', Z0, Z1, under(0), under(0) + T, 0, 'concreto', FASCIA);
  pano('der', Z0, Z1, under(5.2), under(5.2) + T, 5.2, 'concreto', FASCIA);

  // ---------- clerestory under the roof ----------
  const cx = [0.3, 1.2, 1.95, 2.75, 3.55, 4.35];
  for (const z of [0.12, ZB - 0.12]) {
    for (let i = 0; i < cx.length - 1; i++) {
      const a = cx[i], b = cx[i + 1];
      cuad([a, H, z], [b, H, z], [b, under(b), z], [a, under(a), z], 'vidrio', GLASS);
    }
    for (const x of cx) {
      caja(x - 0.03, x + 0.03, H, under(x) + 0.03, z - 0.05, z + 0.05, 'metal', FRAME);
    }
  }
  pano('izq', 0.12, ZB - 0.12, H, under(0.3), 0.3, 'vidrio', GLASS);
  pano('der', 0.12, ZB - 0.12, H, under(4.35), 4.35, 'vidrio', GLASS);
  for (let i = 0; i <= 18; i++) {
    const z = 0.15 + i * (ZB - 0.3) / 18;
    caja(4.33, 4.4, H, under(4.37) + 0.02, z - 0.035, z + 0.035, 'metal', FRAME);
    caja(0.25, 0.31, H, under(0.28) + 0.02, z - 0.035, z + 0.035, 'metal', FRAME);
  }

  // ---------- main (brick) facade ----------
  ventana('frente', 1.9, 3.55, 0.55, 2.1, 0, {vidrio: 0x39443f, marco: 0x4a4744, nx: 2, ny: 1});
  caja(1.82, 3.63, 0.47, 0.56, -0.14, 0, 'liso', 0xe2e0dc);
  // banner and flowers seen in the shop window
  cuad([2.12, 1.32, -0.035], [2.26, 1.4, -0.035], [2.58, 0.86, -0.035], [2.44, 0.78, -0.035], 'liso', 0xe9dfe2);
  const pinks = [0xc65f86, 0xe3c7cf, 0xb23a5c, 0xd9a441, 0xd98aa8, 0xe8e2dc, 0xb0487a];
  for (let i = 0; i < 7; i++) {
    const a = 1.99 + i * 0.21;
    pano('frente', a, a + 0.19, 0.62, 0.74 + 0.05 * ((i * 3) % 4), -0.03, 'liso', pinks[i]);
  }
  // security grilles at both sides
  const reja = (a0, a1, nv) => {
    for (let i = 0; i <= nv; i++) {
      const x = a0 + (a1 - a0) * i / nv;
      caja(x - 0.012, x + 0.012, 0.55, 2.1, -0.06, -0.035, 'metal', BAR);
    }
    for (let j = 0; j <= 5; j++) {
      const y = 0.6 + j * 0.29;
      caja(a0 - 0.02, a1 + 0.02, y - 0.012, y + 0.012, -0.05, 0, 'metal', BAR);
    }
  };
  reja(1.0, 1.82, 7);
  reja(3.63, 4.28, 6);

  // front awning
  const A0 = 1.55, A1 = 3.68;
  inclinado(A0, A1, 1.97, -0.75, 2.4, 0, 'liso', GREEN);
  cuad([A0, 1.965, -0.75], [A1, 1.965, -0.75], [A1, 2.39, 0], [A0, 2.39, 0], 'liso', GREEN2);
  caja(A0, A1, 1.83, 1.98, -0.77, -0.74, 'liso', GREEN);
  for (const x of [A0, A1]) {
    cuad([x, 2.4, 0], [x, 1.97, -0.75], [x, 1.83, -0.75], [x, 2.1, 0], 'liso', GREEN2);
  }
  // white graffiti on the awning
  const sl = (x, z) => [x, 2.4 + (0.43 / 0.75) * z + 0.015, z];
  for (let i = 0; i < 9; i++) {
    const x = 2.3 + i * 0.12, up = i % 2 === 0;
    const za = up ? -0.62 : -0.34, zb = up ? -0.34 : -0.62;
    cuad(sl(x, za), sl(x + 0.035, za), sl(x + 0.155, zb), sl(x + 0.12, zb), 'liso', 0xdfe5e2);
  }
  cuad(sl(2.25, -0.5), sl(3.45, -0.46), sl(3.45, -0.43), sl(2.25, -0.47), 'liso', 0xdfe5e2);

  // ---------- right side: open flower stalls ----------
  const NB = 6, S0 = 1.3, S1 = ZB - 0.3, BW = (S1 - S0) / NB;
  const flores = [0xd8b53a, 0xe8e4da, 0xb83a4e, 0xd77a9a, 0x7a4a8c, 0xe07b32, 0x4f7a3a, 0xf0d9e0, 0x9c2f3a, 0x5f8a45];
  const baldes = [0xd9d9d6, 0xd9b92f, 0xd9d9d6, 0x3b5f9a, 0xe2e0da, 0xc9a92a];
  for (let b = 0; b < NB; b++) {
    const z0 = S0 + b * BW, z1 = z0 + BW;
    // partition and post
    caja(3.4, 4.36, 0, 2.3, z1 - 0.1, z1, 'liso', b % 2 ? 0x8f8d88 : WHITE);
    caja(4.3, 4.4, 0, H, z1 - 0.1, z1, 'metal', FRAME);
    // closed white panel in the second bay
    let f0 = z0 + 0.08;
    const f1 = z1 - 0.15;
    if (b === 1) {
      caja(4.2, 4.32, 0, 2.3, z0, z0 + 1.6, 'liso', 0xbfc0c1);
      f0 = z0 + 1.68;
    }
    // stepped display
    caja(3.4, 4.12, 0, 0.35, f0, f1, 'liso', 0x3c3a34);
    caja(3.4, 3.88, 0.35, 0.72, f0, f1, 'liso', 0x3a4034);
    caja(3.4, 3.64, 0.72, 1.1, f0, f1, 'liso', 0x35402f);
    const n = Math.max(4, Math.round((f1 - f0) / 0.34)), w = (f1 - f0) / n;
    for (let i = 0; i < n; i++) {
      const a = f0 + i * w;
      caja(4.13, 4.35, 0, 0.32, a + 0.05, a + w - 0.05, 'liso', baldes[(i + b * 2) % 6]);
      caja(4.1, 4.38, 0.32, 0.52 + 0.04 * ((i * 5 + b) % 3), a + 0.02, a + w - 0.02, 'liso', flores[(i * 3 + b) % 10]);
      caja(3.88, 4.1, 0.35, 0.86 + 0.05 * ((i * 2 + b) % 3), a + 0.02, a + w - 0.03, 'liso', flores[(i * 7 + b * 3 + 2) % 10]);
      caja(3.64, 3.86, 0.72, 1.24 + 0.06 * ((i + b) % 3), a + 0.03, a + w - 0.02, 'liso', flores[(i * 3 + b * 5 + 5) % 10]);
      caja(3.42, 3.62, 1.1, 1.5 + 0.07 * ((i * 2 + b) % 4), a + 0.02, a + w - 0.03, 'liso', flores[(i * 7 + b + 6) % 10]);
    }
    // awning of the bay
    const t0 = z0 + 0.03, t1 = z1 - 0.03;
    cuad([W1, H, t0], [5.14, 2.05, t0], [5.14, 2.05, t1], [W1, H, t1], 'liso', b % 2 ? 0x1f5044 : GREEN);
    caja(5.12, 5.16, 1.9, 2.06, t0, t1, 'liso', GREEN);
    for (const z of [t0, t1]) {
      cuad([W1, H, z], [5.14, 2.05, z], [5.14, 2.0, z], [W1, 2.33, z], 'metal', GREEN2);
    }
  }

  // ---------- left side: white wall, shelves windows, metal door ----------
  const X = 0.2;
  caja(X, 0.3, 0, 1.05, 0.3, 3.0, 'liso', WHITE);
  ventana('izq', 0.4, 2.95, 1.08, 2.36, 0.3, {vidrio: 0x4a4f4c, marco: FRAME, nx: 4, ny: 2});
  // metal door with panels
  caja(X, 0.3, 0, H, 3.0, 5.4, 'liso', 0xb4b5b8);
  caja(X - 0.04, X, 0.04, 2.15, 3.3, 5.1, 'metal', 0x6d7173);
  for (let i = 1; i < 6; i++) {
    const z = 3.3 + i * 0.3;
    caja(X - 0.06, X - 0.03, 0.06, 2.13, z - 0.015, z + 0.015, 'metal', 0x4d5153);
  }
  for (let i = 0; i < 6; i++) {
    const z = 3.5 + i * 0.2, u = i % 2;
    cuad([X - 0.065, u ? 1.5 : 0.95, z], [X - 0.065, u ? 1.5 : 0.95, z + 0.06],
         [X - 0.065, u ? 0.95 : 1.5, z + 0.26], [X - 0.065, u ? 0.95 : 1.5, z + 0.2], 'liso', 0xd5d8d6);
  }
  // long low wall with bookshelf windows
  caja(X, 0.3, 0, 1.05, 5.4, 16.2, 'liso', WHITE);
  caja(X - 0.04, 0.3, 1.0, 1.07, 5.4, 16.2, 'liso', 0xdadada);
  const libros = [0x8c5a44, 0xb9a98a, 0x4f6474, 0x9c4a42, 0xc7bfae, 0x5d6b4c];
  for (let i = 0; i < 6; i++) {
    const a = 5.4 + i * 1.8;
    ventana('izq', a + 0.05, a + 1.75, 1.09, 2.36, 0.3, {vidrio: 0x4b4d49, marco: FRAME, nx: 3, ny: 3});
    for (let j = 0; j < 6; j++) {
      const z = a + 0.18 + (j % 3) * 0.53, y = j < 3 ? 1.2 : 1.62;
      pano('izq', z, z + 0.38, y, y + 0.2 + 0.03 * ((i + j) % 3), 0.265, 'liso', libros[(i * 2 + j) % 6]);
    }
  }
  // full-height white panel and last window
  caja(X, 0.3, 0, H, 16.2, 19.2, 'liso', 0xd0d0d2);
  caja(X, 0.3, 0, 1.05, 19.2, ZB - 0.3, 'liso', WHITE);
  ventana('izq', 19.25, ZB - 0.35, 1.08, 2.36, 0.3, {vidrio: 0x4a4f4c, marco: FRAME, nx: 3, ny: 2});

  // ---------- back ----------
  ventana('fondo', 0.9, 2.3, 0.9, 2.05, ZB, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(3.0, 3.95, 0.02, 2.1, ZB, ZB + 0.05, 'metal', 0x5d6163);
  caja(W0, W1, 0, 0.2, ZB, ZB + 0.06, 'liso', PLINTH);

  // ---------- satellite dishes on the roof ----------
  const dish = (x, z, r, col) => {
    const y0 = under(x) + T - 0.05, yc = y0 + 0.45;
    caja(x - 0.025, x + 0.025, y0, yc, z - 0.025, z + 0.025, 'metal', 0x6a6e70);
    const p = k => {
      const t = Math.PI * 2 * k / 8;
      return [x + r * Math.cos(t), yc + 0.75 * r * Math.sin(t), z - 0.03 + 0.5 * r * Math.sin(t)];
    };
    cuad(p(0), p(1), p(2), p(3), 'liso', col);
    cuad(p(0), p(3), p(4), p(7), 'liso', col);
    cuad(p(4), p(5), p(6), p(7), 'liso', col);
  };
  dish(1.0, 2.2, 0.36, 0x4c86ad);
  dish(0.8, 15.5, 0.34, 0xb9bdbf);
}
