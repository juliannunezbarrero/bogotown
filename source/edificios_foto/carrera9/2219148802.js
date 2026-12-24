export const medidas = { ancho: 3.1, fondo: 10.4, alto: 5.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3aa3b8, AZUL2 = 0x2389ad, BLANCO = 0xd2d2cc, GRIS = 0x9b9a94;
  const W = 3.04;

  // ---------- ground floor massing ----------
  caja(0, W, 0, 2.5, 0.12, 10.3, 'concreto', 0xb4b3ab);
  // front wall skin, leaving door and shutter recessed
  const muro = (a, b) => {
    caja(a, b, 0, 0.22, 0, 0.12, 'concreto', GRIS);
    caja(a, b, 0.22, 1.25, 0, 0.12, 'concreto', BLANCO);
    caja(a, b, 1.25, 2.12, 0, 0.12, 'liso', AZUL);
  };
  muro(0, 0.12);
  muro(0.94, 1.5);
  muro(2.72, W);
  caja(0, W, 2.12, 2.8, 0, 0.12, 'liso', AZUL);

  // ---------- roof profiles ----------
  // ground roof: falls from the street to a valley, then a low gable
  const perfil = [[0, 2.82], [2.6, 2.55], [6.0, 3.3], [10.3, 2.6]];
  for (let i = 0; i < 3; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    const col = i === 0 ? 0x8fb0b8 : 0x35566e;
    cuad([W, 2.5, za], [W, 2.5, zb], [W, yb, zb], [W, ya, za], 'liso', col);
    cuad([0, 2.5, za], [0, 2.5, zb], [0, yb, zb], [0, ya, za], 'concreto', 0xb4b3ab);
  }
  pano('fondo', 0, W, 2.48, 2.61, 10.3, 'concreto', 0xb4b3ab);

  // corrugated sheet: zigzag section along x
  const teja = (x0, x1, z0, y0, z1, y1, color, color2) => {
    const n = Math.round((x1 - x0) / 0.17), d = (x1 - x0) / n, h = 0.05;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'concreto', color);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'concreto', color2);
    }
    cuad([x0, y0 - 0.02, z0], [x1, y0 - 0.02, z0], [x1, y1 - 0.02, z1], [x0, y1 - 0.02, z1], 'liso', 0x4f4a45);
    // dark edge along the gable side
    cuad([x1, y0 - 0.07, z0], [x1, y0 + 0.02, z0], [x1, y1 + 0.02, z1], [x1, y1 - 0.07, z1], 'liso', 0x4a4540);
  };
  teja(0, 3.1, -0.22, 2.85, 2.6, 2.56, 0xb9b8b1, 0xa3a29b);
  teja(0, 3.1, 2.6, 2.56, 6.0, 3.31, 0xaaa9a2, 0x8f8e88);
  teja(0, 3.1, 6.0, 3.31, 10.38, 2.6, 0xaaa9a2, 0x8f8e88);
  caja(0, W, 2.74, 2.82, -0.06, 0.02, 'liso', 0x4b3a30);

  // ---------- upper floor ----------
  const UX = 2.1, Z0 = 2.3, Z1 = 9.2, ZR = 5.75;
  caja(0.02, UX, 2.4, 4.4, Z0, Z1, 'liso', AZUL2);
  for (const x of [0.02, UX]) {
    cuad([x, 4.4, Z0], [x, 4.4, ZR], [x, 5.08, ZR], [x, 4.46, Z0], 'liso', AZUL2);
    cuad([x, 4.4, ZR], [x, 4.4, Z1], [x, 4.46, Z1], [x, 5.08, ZR], 'liso', AZUL2);
  }
  teja(0, 2.26, 2.02, 4.44, ZR, 5.11, 0x8b8279, 0x6f675f);
  teja(0, 2.26, ZR, 5.11, 9.46, 4.44, 0x8b8279, 0x6f675f);
  caja(0.02, UX, 4.33, 4.46, 2.18, Z0, 'liso', 0x5a4438);
  caja(0.02, UX, 4.36, 4.46, Z1, 9.3, 'liso', 0x5a4438);
  // beam ends under the gable eaves
  for (let i = 0; i < 9; i++) {
    const z = 2.5 + i * 0.8;
    const y = 5.08 - Math.abs(z - ZR) * 0.18;
    caja(UX - 0.02, 2.24, y - 0.13, y - 0.03, z - 0.04, z + 0.04, 'liso', 0x4b3a30);
  }
  // front windows, sill and pale corner
  pano('frente', 0.02, UX, 2.6, 3.12, Z0 - 0.01, 'liso', 0x49b2c4);
  caja(0.02, UX, 3.1, 3.17, Z0 - 0.07, Z0, 'liso', 0x8cc5cd);
  ventana('frente', 0.12, 0.92, 3.2, 4.18, Z0, {vidrio: 0x39434a, marco: 0x5b4336, nx: 2});
  ventana('frente', 1.06, 1.86, 3.2, 4.18, Z0, {vidrio: 0x39434a, marco: 0x5b4336, nx: 2});
  pano('frente', 1.67, 1.79, 3.27, 4.11, Z0 - 0.035, 'liso', 0xc9c4b8);
  pano('frente', 1.95, UX, 3.2, 4.3, Z0 - 0.012, 'liso', 0xc5d6d6);
  // side window
  ventana('der', 5.45, 6.4, 3.42, 4.2, UX, {vidrio: 0x3a3634, marco: 0x5e4a3d, nx: 3});
  // cloud graffiti on the upper side wall
  for (let i = 0; i < 5; i++) {
    const z = 7.75 + i * 0.2, y = 3.95 + (i % 2) * 0.13;
    cuad([UX + 0.01, y, z], [UX + 0.01, y + 0.03, z], [UX + 0.01, y + 0.13, z + 0.17], [UX + 0.01, y + 0.1, z + 0.17], 'liso', 0x8fc6d6);
    cuad([UX + 0.01, 3.6, z], [UX + 0.01, 3.6, z + 0.025], [UX + 0.01, 3.75, z + 0.08], [UX + 0.01, 3.75, z + 0.055], 'liso', 0x8fc6d6);
  }
  // back
  ventana('fondo', 0.55, 1.55, 3.4, 4.15, Z1, {vidrio: 0x39434a, marco: 0x5b4336, nx: 2});
  ventana('fondo', 1.9, 2.6, 1.3, 2.0, 10.3, {vidrio: 0x39434a, marco: 0x5b4336, nx: 2});

  // ---------- main facade: blue metal door ----------
  const PU = 0x2a639f, PU2 = 0x1d4a7c;
  caja(0.12, 0.94, 0, 2.12, 0.07, 0.12, 'metal', PU);
  caja(0.12, 0.18, 0, 2.12, 0.02, 0.08, 'metal', PU2);
  caja(0.88, 0.94, 0, 2.12, 0.02, 0.08, 'metal', PU2);
  caja(0.18, 0.88, 2.05, 2.12, 0.02, 0.08, 'metal', PU2);
  ventana('frente', 0.22, 0.84, 1.18, 1.98, 0.07, {vidrio: 0x26384a, marco: PU, grosor: 0.04, saliente: 0.03, nx: 5, ny: 4});
  rejilla(0.22, 0.84, 0.12, 1.1, 2, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.05, 0.075, 'metal', 0x3470ad);
  }, {margenX: 0.03, margenY: 0.04});
  for (let i = 0; i < 4; i++) {
    const x = 0.27 + i * 0.14;
    cuad([x, 0.5, 0.042], [x + 0.03, 0.5, 0.042], [x + 0.1, 0.78, 0.042], [x + 0.07, 0.78, 0.042], 'liso', 0xb9c9d6);
  }

  // small barred window
  ventana('frente', 1.08, 1.36, 1.38, 1.98, 0, {vidrio: 0x2b3338, marco: 0x3a3a3a, grosor: 0.035, saliente: 0.05});
  for (let i = 0; i < 4; i++) {
    const x = 1.1 + i * 0.075;
    caja(x, x + 0.015, 1.38, 1.98, -0.08, -0.045, 'metal', 0x2c2c2c);
  }
  for (let j = 0; j < 4; j++) {
    const y = 1.42 + j * 0.165;
    caja(1.07, 1.37, y, y + 0.02, -0.085, 0, 'metal', 0x2c2c2c);
  }
  pano('frente', 0.99, 1.09, 2.2, 2.32, -0.01, 'liso', 0x2c68b0);

  // roll-down shutter
  caja(1.5, 2.72, 0, 2.12, 0.08, 0.12, 'metal', 0x8b9095);
  for (let i = 0; i < 20; i++) {
    const y = 0.03 + i * 0.094;
    const c = i < 5 ? 0x62676c : (i % 2 ? 0xc4cbd0 : 0xb3bbc2);
    caja(1.54, 2.68, y, y + 0.07, 0.055, 0.085, 'metal', c);
  }
  caja(1.5, 1.545, 0, 2.12, 0.02, 0.09, 'metal', 0x4a4d50);
  caja(2.675, 2.72, 0, 2.12, 0.02, 0.09, 'metal', 0x4a4d50);
  caja(1.5, 2.72, 1.9, 2.12, 0.02, 0.09, 'metal', 0x5f6264);
  aviso('frente', 1.7, 2.5, 1.92, 2.1, 0.01, 'RUB', {fondo: 0x5f6264, tinta: 0xe6e6e6});
  // white tags on shutter and wall
  const trazo = (x0, y0, x1, y1, p, c) =>
    cuad([x0, y0, p], [x0 + 0.035, y0, p], [x1 + 0.035, y1, p], [x1, y1, p], 'liso', c);
  for (let i = 0; i < 6; i++) {
    trazo(1.62 + i * 0.16, 1.45, 1.7 + i * 0.16, 1.78, 0.046, 0xf0f2f2);
  }
  const zz = [2.3, 2.62, 2.34, 2.6, 2.28, 2.64, 2.36, 2.58];
  for (let i = 0; i < 7; i++) {
    trazo(1.14 + i * 0.1, zz[i], 1.24 + i * 0.1, zz[i + 1], -0.01, 0xdff0f0);
    trazo(2.1 + i * 0.1, zz[i] - 0.03, 2.2 + i * 0.1, zz[i + 1] - 0.05, -0.01, 0xc4e4e8);
  }
  trazo(2.8, 0.75, 2.9, 1.5, -0.01, 0x9fd3e0);
  trazo(2.9, 1.5, 2.95, 0.85, -0.01, 0x9fd3e0);

  // ---------- mural on the right side wall ----------
  const P = k => W + 0.008 * k;
  const poli = (a, b, c, d, k, col) =>
    cuad([P(k), a[1], a[0]], [P(k), b[1], b[0]], [P(k), c[1], c[0]], [P(k), d[1], d[0]], 'liso', col);
  const disco = (z, y, rz, ry, k, col, n = 8) => {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const y0 = Math.min(2.5, Math.max(0.12, y + ry * Math.sin(t0)));
      const y1 = Math.min(2.5, Math.max(0.12, y + ry * Math.sin(t1)));
      if (y1 - y0 < 0.002) continue;
      const w0 = Math.max(0.003, rz * Math.cos(t0)), w1 = Math.max(0.003, rz * Math.cos(t1));
      poli([z - w0, y0], [z + w0, y0], [z + w1, y1], [z - w1, y1], k, col);
    }
  };
  pano('der', 0, 10.3, 0, 2.5, P(0.5), 'ladrillo', 0xa3bcc6);
  pano('der', 0, 10.3, 0, 0.13, P(1), 'liso', 0x3f625f);
  // bushes, clouds and question block
  disco(0.6, 0.85, 0.52, 0.75, 1, 0x5f9150);
  disco(1.15, 0.55, 0.5, 0.5, 1, 0x4d7d45);
  disco(0.55, 2.12, 0.22, 0.12, 1, 0xe6ecec);
  disco(0.8, 2.08, 0.2, 0.1, 1, 0xe6ecec);
  aviso('der', 0.36, 0.78, 1.2, 1.58, P(2), '?', {fondo: 0xd9a62e, tinta: 0xffffff});
  // hair and hood
  poli([0.95, 0.45], [2.0, 0.3], [2.4, 2.5], [1.75, 2.5], 1, 0x33232a);
  poli([4.3, 0.4], [5.45, 0.45], [4.95, 2.5], [4.0, 2.5], 1, 0x33232a);
  poli([1.15, 1.35], [1.55, 1.35], [2.5, 2.5], [1.65, 2.5], 2, 0x84303a);
  // face and mask
  disco(3.15, 1.3, 1.6, 1.5, 3, 0xb98468, 12);
  disco(3.15, 1.4, 1.52, 1.22, 4, 0xc02a30, 12);
  poli([2.55, 2.5], [3.05, 2.5], [2.76, 2.05], [2.74, 2.05], 4.6, 0xe9e6e0);
  poli([3.05, 2.5], [3.6, 2.5], [3.31, 1.85], [3.29, 1.85], 4.6, 0xe9e6e0);
  poli([3.6, 2.5], [4.05, 2.5], [3.88, 2.08], [3.86, 2.08], 4.6, 0xe9e6e0);
  for (const z of [2.4, 3.95]) {
    disco(z, 1.2, 0.56, 0.42, 5, 0xc08c70, 10);
    poli([z - 0.42, 1.42], [z + 0.42, 1.44], [z + 0.36, 1.52], [z - 0.36, 1.5], 5.5, 0x6b4334);
    disco(z, 1.14, 0.36, 0.17, 5.5, 0x3a2420);
    disco(z, 1.13, 0.31, 0.13, 6, 0xe8e0da);
    disco(z, 1.14, 0.13, 0.13, 6.2, 0x4a2c20);
    disco(z + 0.04, 1.18, 0.035, 0.035, 6.24, 0xffffff, 4);
  }
  // fingers over the ledge
  for (let i = 0; i < 5; i++) {
    disco(0.55 + i * 0.4, 0.34 + (i % 2) * 0.05, 0.26, 0.2, 5, i % 2 ? 0xc89478 : 0xba866c, 6);
    disco(4.85 + i * 0.36, 0.36 + (i % 2) * 0.05, 0.24, 0.2, 5, i % 2 ? 0xc89478 : 0xba866c, 6);
  }
  // diagonal shadows and cloud
  poli([5.3, 0.6], [5.9, 0.6], [6.6, 1.9], [6.2, 1.9], 1.5, 0x66788a);
  poli([6.5, 0.4], [7.0, 0.4], [7.5, 1.7], [7.1, 1.7], 1.5, 0x66788a);
  disco(5.65, 2.2, 0.32, 0.14, 2, 0xf0f2f0);
  // green dinosaur
  disco(6.3, 0.95, 0.26, 0.36, 3, 0x3f9a3c);
  disco(6.38, 0.92, 0.15, 0.27, 4, 0xf0efe6);
  poli([6.12, 1.2], [6.35, 1.2], [6.4, 1.7], [6.18, 1.7], 3, 0x3f9a3c);
  disco(6.45, 1.72, 0.3, 0.2, 4, 0x46a842);
  disco(6.25, 1.98, 0.1, 0.16, 4.5, 0xf5f5f0);
  disco(6.28, 1.98, 0.035, 0.08, 5, 0x151515, 4);
  poli([6.35, 1.6], [6.7, 1.62], [6.66, 1.7], [6.36, 1.68], 5, 0xf5f5f0);
  disco(6.15, 0.55, 0.18, 0.1, 4, 0xd8752c, 6);
  disco(6.52, 0.57, 0.18, 0.1, 4, 0xd8752c, 6);
  // crowd of cartoon characters
  pano('der', 7.05, 10.25, 0.16, 2.42, P(2), 'liso', 0x2f5f86);
  const cols = [0xc9503a, 0x4aa3cc, 0xe0b23a, 0x2d3f66, 0xd98a6a, 0x5bb5b0, 0xb93434];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 5; i++) {
      const z = 7.4 + i * 0.6 + (j % 2) * 0.12, y = 0.55 + j * 0.7 + (i % 2) * 0.12;
      const c = cols[(i * 3 + j * 2) % 7];
      disco(z, y, 0.29, 0.34, 3 + (i % 2) * 0.4, c, 8);
      disco(z - 0.09, y + 0.12, 0.075, 0.09, 4, 0xf4f4ee, 5);
      disco(z + 0.09, y + 0.12, 0.075, 0.09, 4, 0xf4f4ee, 5);
      disco(z - 0.07, y + 0.11, 0.025, 0.04, 4.6, 0x111111, 4);
      disco(z + 0.11, y + 0.11, 0.025, 0.04, 4.6, 0x111111, 4);
      poli([z - 0.14, y - 0.16], [z + 0.14, y - 0.16], [z + 0.19, y - 0.04], [z - 0.19, y - 0.04], 4, 0xf4f4ee);
      poli([z - 0.16, y - 0.11], [z + 0.16, y - 0.11], [z + 0.16, y - 0.095], [z - 0.16, y - 0.095], 4.6, 0x222222);
    }
  }
  const rayo = [1.75, 2.2, 1.6, 2.1, 1.5, 2.15, 1.7];
  for (let i = 0; i < 6; i++) {
    const a = 7.3 + i * 0.45, b = a + 0.45;
    poli([a, rayo[i]], [b, rayo[i + 1]], [b, rayo[i + 1] + 0.08], [a, rayo[i] + 0.08], 5, 0xe8c52f);
  }
  // lettering in the low gable
  aviso('der', 4.75, 7.5, 2.56, 2.98, P(2), 'CHICADANIA', {fondo: 0x24384c, tinta: 0xf0b52c});
}
