export const medidas = { ancho: 21.8, fondo: 6.9, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.8, B = 6.8;
  const BRICK = 0x7d4c3d, DARK = 0x4a2622, WHITE = 0xd9d8d3, BEIGE = 0xcdc1ac;
  const SHUT = 0xa3946f, FRAME = 0xb9b7ae, GOLD = 0x8f8468;
  const ZU = -0.5; // plane of the upper floors, cantilevered over the sidewalk

  // ---------- massing ----------
  caja(0.6, W, 0, 3.0, 0, B, 'ladrillo', BRICK);
  caja(0.25, W, 3.0, 5.6, ZU, B, 'ladrillo', BRICK);
  caja(0.1, W, 5.6, 6.6, -0.62, B, 'liso', WHITE);
  caja(0.25, W, 6.6, 8.1, ZU, B, 'liso', 0xb4b3ad);
  caja(0, W, 8.1, 8.2, -0.75, 6.9, 'metal', 0x8b8d8c);
  caja(0, W, 8.07, 8.24, -0.85, -0.72, 'metal', 0xe0dfda);
  // slab edge between ground and second floor
  caja(4.35, W, 2.98, 3.18, -0.62, 0.1, 'liso', WHITE);
  caja(0.1, 0.6, 2.98, 3.18, -0.5, B, 'liso', WHITE);

  // ---------- mottled brick cladding ----------
  const tones = [0x8d5a47, 0x6a3f35, 0x94674f, 0x5d3a33, 0x86503f];
  const w2 = [
    [0.92, 3.65, 3.92, 5.5], [4.6, 6.15, 4.55, 5.45], [6.65, 7.5, 3.85, 5.5],
    [8.0, 10.2, 3.8, 5.5], [11.35, 13.3, 3.75, 5.5], [15.05, 15.95, 4.5, 5.35],
    [16.45, 17.9, 3.85, 5.4], [19.1, 20.6, 3.9, 5.4]
  ];
  const g1 = [
    [0.6, 5.06, 0, 3], [5.06, 6.8, 0.95, 2.95], [8.3, 10.05, 0.95, 2.95],
    [10.85, 17.5, 0, 3], [18.3, 20.2, 0.9, 2.95], [20.9, 21.8, 0, 3]
  ];
  const mottled = (x0, x1, y0, y1, p, holes, seed) => {
    const nx = Math.floor((x1 - x0) / 0.55), ny = Math.floor((y1 - y0) / 0.2);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const h = (i * 37 + j * 61 + i * j * 13 + seed) % 11;
      if (h > 3) continue;
      const a = x0 + i * 0.55 + (j % 2) * 0.2, b = Math.min(x1, a + 0.52);
      const c = y0 + j * 0.2, d = c + 0.18;
      let ok = b > a + 0.05;
      for (const q of holes)
        if (b > q[0] - 0.1 && a < q[1] + 0.1 && d > q[2] - 0.1 && c < q[3] + 0.1) ok = false;
      if (ok) pano('frente', a, b, c, d, p, 'ladrillo', tones[(h + i + j) % 5]);
    }
  };
  mottled(0.3, W, 3.2, 5.6, ZU - 0.012, w2.concat([[0, 4.4, 3, 3.95], [0.28, 0.85, 4.1, 4.5]]), 3);
  mottled(5.1, W, 0.05, 2.95, -0.012, g1, 7);

  // ---------- second floor windows ----------
  const nxs = [4, 3, 2, 4, 3, 2, 3, 2];
  w2.forEach((q, i) => ventana('frente', q[0], q[1], q[2], q[3], ZU,
    { vidrio: i === 1 ? 0x7f8a8c : 0x8e999b, marco: FRAME, grosor: 0.06, nx: nxs[i], ny: 1 }));
  const bars = (q, n, m) => {
    for (let i = 1; i < n; i++) {
      const x = q[0] + (q[1] - q[0]) * i / n;
      caja(x - 0.01, x + 0.01, q[2], q[3], ZU - 0.09, ZU, 'metal', 0xd2d2cc);
    }
    for (let j = 1; j < m; j++) {
      const y = q[2] + (q[3] - q[2]) * j / m;
      caja(q[0], q[1], y - 0.01, y + 0.01, ZU - 0.09, ZU, 'metal', 0xd2d2cc);
    }
  };
  bars(w2[3], 12, 4);
  bars(w2[6], 9, 4);
  bars(w2[7], 9, 4);
  aviso('frente', 11.75, 12.45, 4.65, 5.0, ZU - 0.08, 'SE ARRIENDA', { fondo: 0xe9e4e0, tinta: 0xb0413a });
  aviso('frente', 0.3, 0.84, 4.15, 4.47, ZU - 0.03, 'AV CARRERA 9', { fondo: 0x1d5b45, tinta: 0xffffff });
  caja(4.75, 5.05, 3.3, 3.52, ZU - 0.03, ZU, 'liso', 0xc9b684);

  // ---------- third floor continuous glazing ----------
  const L = 0xa0a4a2, M = 0x7d8385, D = 0x3b4247;
  const cuts = [0.32, 2.09, 2.6, 3.19, 3.7, 4.4, 5.2, 6.2, 7.3, 8.65, 9.27, 10.45, 11.2,
    12.2, 13.25, 14.2, 15.1, 16.1, 17.1, 18.1, 19.9, 21.72];
  const cols = [L, L, D, D, D, D, D, M, M, D, D, D, D, L, L, D, D, D, D, L, L];
  for (let i = 0; i < cols.length; i++) {
    ventana('frente', cuts[i], cuts[i + 1], 6.64, 8.03, ZU,
      { vidrio: cols[i], marco: 0xc9c8c2, grosor: 0.045 });
    if (i === 6 || i === 10 || i === 12 || i === 16)
      caja(cuts[i], cuts[i + 1], 7.27, 7.31, ZU - 0.06, ZU, 'metal', 0xc9c8c2);
  }

  // ---------- white downpipes ----------
  for (const x of [4.42, 11.05, 18.15]) {
    caja(x - 0.05, x + 0.05, 3.0, 8.1, -0.74, ZU, 'liso', 0xe2e1dc);
    caja(x - 0.09, x + 0.09, 5.48, 5.6, -0.76, ZU, 'liso', 0xe2e1dc);
    if (x > 5) caja(x - 0.05, x + 0.05, 0, 3.0, -0.12, 0, 'liso', 0xd4d0c8);
  }

  // ---------- corner shop: projecting sign ----------
  caja(0, 4.36, 2.95, 3.88, -0.9, ZU, 'liso', BEIGE);
  caja(0, 0.25, 2.95, 3.88, ZU, 2.2, 'liso', BEIGE);
  aviso('frente', 0.75, 2.45, 3.17, 3.72, -0.92, 'MARKET', { fondo: BEIGE, tinta: 0xffffff });
  caja(2.72, 4.05, 3.14, 3.62, -0.95, -0.9, 'liso', 0xe8e8ea);
  aviso('frente', 2.75, 3.75, 3.17, 3.59, -0.965, 'Colombina', { fondo: 0x1b2350, tinta: 0xffffff });
  pano('frente', 3.75, 4.02, 3.17, 3.59, -0.96, 'liso', 0x1b2350);
  cuad([3.68, 3.38, -0.975], [3.88, 3.67, -0.975], [4.12, 3.38, -0.975], [3.88, 3.09, -0.975], 'liso', 0xe8e8ea);
  cuad([3.73, 3.38, -0.985], [3.88, 3.61, -0.985], [4.07, 3.38, -0.985], [3.88, 3.15, -0.985], 'liso', 0x1b2350);

  // ---------- ground floor ----------
  const shutter = (a, b, y1, col) => {
    pano('frente', a, b, 0.05, y1, -0.012, 'metal', col);
    for (let y = 0.12; y < y1 - 0.05; y += 0.13)
      caja(a, b, y, y + 0.05, -0.035, 0, 'metal', col);
    caja(a - 0.05, a, 0, y1, -0.07, 0, 'metal', GOLD);
    caja(b, b + 0.05, 0, y1, -0.07, 0, 'metal', GOLD);
  };
  caja(0.52, 1.6, 0, 2.95, -0.16, 0.9, 'liso', DARK);
  caja(3.5, 4.3, 0, 2.95, -0.16, 0, 'liso', DARK);
  caja(4.3, 5.06, 0, 2.95, -0.12, 0, 'liso', 0x522c26);
  pano('frente', 1.6, 3.5, 2.4, 3.0, -0.02, 'liso', 0xa99b7d);
  caja(1.6, 3.5, 2.36, 2.48, -0.1, 0, 'metal', GOLD);
  shutter(1.65, 3.45, 2.36, SHUT);
  caja(1.6, 3.5, 0, 0.07, -0.18, 0, 'concreto', 0xa7a39a);

  const beigeTop = (a, b, y) => pano('frente', a, b, y, 2.97, -0.02, 'liso', 0xa89a80);
  beigeTop(5.1, 6.75, 2.55);
  ventana('frente', 5.1, 6.75, 1.05, 2.52, 0, { vidrio: 0x858b89, marco: GOLD, nx: 2, ny: 1 });
  beigeTop(8.35, 10.0, 2.55);
  ventana('frente', 8.35, 10.0, 1.05, 2.52, 0, { vidrio: 0x6d7576, marco: GOLD, nx: 2, ny: 1 });

  // entrance bay
  pano('frente', 11.2, 14.5, 2.42, 2.98, -0.02, 'liso', 0xa89a80);
  ventana('frente', 11.4, 12.3, 1.15, 2.38, 0, { vidrio: 0x596265, marco: GOLD, nx: 2, ny: 1 });
  shutter(12.55, 13.95, 2.4, 0x9b8d69);
  caja(13.2, 13.26, 0.05, 2.4, -0.06, 0, 'metal', GOLD);
  pano('frente', 14.95, 17.5, 2.42, 2.98, -0.02, 'liso', 0xa89a80);
  shutter(15.2, 17.2, 2.4, SHUT);
  aviso('frente', 17.35, 17.85, 2.3, 2.75, -0.04, 'ABIERTO', { fondo: 0x62c043, tinta: 0xffffff });

  // barred shop window at the right end
  beigeTop(18.4, 20.1, 2.6);
  ventana('frente', 18.4, 20.1, 1.0, 2.58, 0, { vidrio: 0x4d5550, marco: GOLD, nx: 3, ny: 2 });
  for (let x = 18.6; x < 20.05; x += 0.19)
    caja(x - 0.01, x + 0.01, 1.0, 2.58, -0.09, 0, 'metal', GOLD);
  aviso('frente', 18.85, 19.65, 1.25, 1.7, -0.1, 'ARRIENDO', { fondo: 0xeee9e0, tinta: 0xc23a33 });
  pano('frente', 21.0, W, 0, 2.97, -0.02, 'liso', 0xcfcbc4);

  // ---------- graffiti, painted as strokes ----------
  const trazo = (pts, z, col, w) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z],
        [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', col);
    }
  };
  const T = 0xdcdad6;
  trazo([[0.7, 1.9], [0.95, 1.85], [0.8, 1.68], [0.95, 1.55], [0.72, 1.42]], -0.175, T, 0.035);
  trazo([[1.08, 1.92], [1.05, 1.4]], -0.175, T, 0.035);
  trazo([[1.18, 1.85], [1.42, 1.85], [1.28, 1.67], [1.48, 1.55], [1.22, 1.42]], -0.175, T, 0.035);
  // red piece on the corner shutter
  const blob = (x, y, rx, ry, z, col) => {
    for (let k = 0; k < 4; k++) {
      const p = a => [x + rx * Math.cos(a), y + ry * Math.sin(a), z];
      const s = Math.PI / 8, a = k * Math.PI / 4;
      if (k < 2) cuad(p(a - s), p(a + s), p(a + s + Math.PI / 2), p(a + Math.PI - s), 'liso', col);
      else cuad(p(a + s), p(a + Math.PI / 2 - s + 0.01), p(a + Math.PI - s), p(a + Math.PI + s), 'liso', col);
    }
  };
  for (const q of [[2.05, 1.05, 0.36, 0.5], [2.5, 1.3, 0.36, 0.75], [2.95, 1.15, 0.36, 0.65]]) {
    blob(q[0], q[1], q[2] + 0.05, q[3] + 0.05, -0.045, 0xd8cfc8);
    blob(q[0], q[1], q[2], q[3], -0.055, 0x9e3a45);
  }
  trazo([[2.2, 1.65], [1.95, 1.6], [1.93, 0.85], [2.2, 0.8]], -0.065, T, 0.05);
  trazo([[1.95, 1.22], [2.15, 1.22]], -0.065, T, 0.05);
  trazo([[2.65, 1.75], [2.4, 1.6], [2.38, 0.9], [2.65, 0.9], [2.65, 1.25]], -0.065, T, 0.05);
  trazo([[2.9, 1.65], [2.88, 0.8], [3.15, 0.8]], -0.065, T, 0.05);
  // tag on the right pillar
  trazo([[4.45, 1.5], [4.7, 1.4], [4.5, 1.2], [4.8, 1.1], [4.5, 0.85]], -0.135, T, 0.04);
  trazo([[4.75, 1.5], [4.85, 0.95], [4.95, 1.35]], -0.135, T, 0.04);
  // large white letters between the ground floor windows
  trazo([[7.2, 1.05], [6.95, 1.1], [6.85, 0.7], [6.98, 0.32], [7.22, 0.38]], -0.03, T, 0.12);
  trazo([[7.4, 0.3], [7.4, 1.08], [7.68, 0.95], [7.45, 0.7], [7.75, 0.52], [7.4, 0.3]], -0.03, T, 0.12);
  trazo([[7.9, 1.0], [8.0, 0.32], [8.15, 0.8], [8.3, 0.32], [8.42, 1.05]], -0.03, T, 0.11);
  trazo([[9.2, 0.85], [9.3, 0.62], [9.45, 0.82], [9.55, 0.62], [9.72, 0.82], [9.85, 0.62], [10.1, 0.85]], -0.03, T, 0.035);
  trazo([[7.1, 1.75], [7.3, 1.95], [7.4, 1.7], [7.6, 1.95], [7.75, 1.7]], -0.03, 0xa85a72, 0.05);
  // tags on the right shutters and end wall
  trazo([[12.9, 1.3], [13.6, 0.8]], -0.075, 0x2c2a28, 0.05);
  trazo([[12.95, 0.75], [13.55, 1.35]], -0.075, 0x2c2a28, 0.05);
  trazo([[15.5, 1.0], [15.8, 1.9], [16.0, 1.1], [16.3, 1.9], [16.5, 1.0], [16.9, 1.7]], -0.045, T, 0.05);
  trazo([[21.2, 1.9], [21.5, 1.7], [21.25, 1.5], [21.55, 1.3], [21.25, 1.05]], -0.035, 0xb0506a, 0.04);

  // ---------- left side (secondary street) ----------
  for (const z of [1.3, 3.2, 5.0]) {
    pano('izq', z, z + 1.45, 0.05, 2.4, 0.585, 'metal', 0x6b5d4c);
    for (let y = 0.2; y < 2.35; y += 0.2)
      caja(0.56, 0.6, y, y + 0.06, z, z + 1.45, 'metal', 0x7b6c58);
  }
  ventana('izq', 0.4, 1.9, 3.95, 5.45, 0.25, { vidrio: 0x7d888b, marco: FRAME, nx: 3, ny: 1 });
  ventana('izq', 2.6, 4.1, 3.95, 5.45, 0.25, { vidrio: 0x7d888b, marco: FRAME, nx: 3, ny: 1 });
  ventana('izq', 4.8, 6.3, 3.95, 5.45, 0.25, { vidrio: 0x7d888b, marco: FRAME, nx: 3, ny: 1 });
  rejilla(-0.42, 6.7, 6.64, 8.03, 6, 1, (a, b, c, d, i) =>
    ventana('izq', a, b, c, d, 0.25, { vidrio: i % 3 === 0 ? L : D, marco: 0xc9c8c2, grosor: 0.045 }));

  // ---------- back ----------
  pano('fondo', 0.6, W, 0, 3.0, B + 0.012, 'concreto', 0x9a948a);
  for (let i = 0; i < 6; i++) {
    const x = 1.5 + i * 3.45;
    ventana('fondo', x, x + 1.5, 4.0, 5.3, B, { vidrio: 0x69757a, marco: FRAME, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.5, 6.75, 7.9, B, { vidrio: 0x69757a, marco: FRAME, nx: 2, ny: 1 });
  }

  // ---------- low sloped roof behind the gutter ----------
  inclinado(0, W, 8.21, -0.73, 8.55, 1.4, 'metal', 0x8f918f);
  for (let x = 0.3; x < W; x += 0.6)
    cuad([x, 8.225, -0.73], [x + 0.06, 8.225, -0.73], [x + 0.06, 8.565, 1.4], [x, 8.565, 1.4], 'metal', 0xb3b4b1);
  caja(0, W, 8.2, 8.55, 1.4, 1.5, 'liso', 0xb9b7b0);
  cuad([0, 8.2, -0.73], [0, 8.21, -0.73], [0, 8.55, 1.4], [0, 8.2, 1.4], 'metal', 0x8f918f);
  cuad([W, 8.2, -0.73], [W, 8.21, -0.73], [W, 8.55, 1.4], [W, 8.2, 1.4], 'metal', 0x8f918f);
  techo(0.05, W - 0.05, 1.5, 6.85, 8.212, 'concreto', 0x918d85);

  // ---------- set-back rooftop level ----------
  // glazed room
  caja(4.5, 9.2, 8.2, 10.05, 1.8, 6.3, 'liso', 0xaaa9a3);
  rejilla(4.55, 9.15, 8.5, 9.98, 6, 1, (a, b, c, d, i) =>
    ventana('frente', a, b, c, d, 1.8, { vidrio: i < 3 ? 0x8d9596 : 0x737c7f, marco: 0xc5c5bf, grosor: 0.045, nx: 1, ny: 2 }));
  caja(4.4, 9.3, 10.05, 10.14, 1.65, 6.4, 'metal', 0x85878a);
  // brick block with water tanks
  caja(9.2, 14.0, 8.2, 9.75, 1.8, 6.3, 'ladrillo', 0xa3664a);
  caja(9.2, 14.05, 9.75, 9.85, 1.75, 6.35, 'concreto', 0x9b8f82);
  ventana('fondo', 10.5, 12.0, 8.6, 9.5, 6.3, { vidrio: 0x5f6a6e, marco: FRAME, nx: 2, ny: 1 });
  const tank = (x, z, r) => {
    const n = 12, y0 = 9.85, y1 = 10.75, y2 = 10.95;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = (t, q, y) => [x + q * Math.cos(t), y, z + q * Math.sin(t)];
      cuad(p(a, r * 0.88, y0), p(b, r * 0.88, y0), p(b, r, y1), p(a, r, y1), 'liso', 0x25292a);
      cuad(p(a, r, y1), p(b, r, y1), p(b, r * 0.35, y2), p(a, r * 0.35, y2), 'liso', 0x303536);
    }
    caja(x - r * 0.3, x + r * 0.3, 10.9, 11.0, z - r * 0.3, z + r * 0.3, 'liso', 0x25292a);
  };
  tank(9.85, 2.6, 0.5);
  tank(11.05, 2.7, 0.5);

  // terrace canopy: high at the front, curving down to the back
  const N = 8, prof = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    prof.push([1.7 + 4.6 * Math.sin(t * Math.PI / 2), 8.75 + 1.4 * Math.cos(t * Math.PI / 2)]);
  }
  for (let i = 0; i < N; i++) {
    const a = prof[i], b = prof[i + 1];
    cuad([0.7, a[1], a[0]], [4.5, a[1], a[0]], [4.5, b[1], b[0]], [0.7, b[1], b[0]], 'metal', 0x6f7274);
    for (const x of [0.7, 1.95, 3.2, 4.42])
      cuad([x, a[1], a[0]], [x, b[1], b[0]], [x, b[1] - 0.12, b[0]], [x, a[1] - 0.12, a[0]], 'metal', 0xc4c4be);
  }
  caja(0.66, 4.5, 10.05, 10.17, 1.65, 1.75, 'metal', 0xb9bab6);
  for (const x of [0.7, 2.6, 4.4]) caja(x, x + 0.08, 8.2, 10.1, 1.66, 1.74, 'metal', 0xd2d1cb);
  caja(0.7, 4.5, 8.2, 8.8, 6.22, 6.32, 'ladrillo', 0xa3664a);
  baranda('izq', 1.75, 6.2, 8.2, 0.72, { alto: 0.9, color: 0xb9bab6, cada: 0.3 });
}
