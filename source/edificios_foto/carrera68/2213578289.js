export const medidas = { ancho: 39.8, fondo: 23.0, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, JUNTA = 0xbdbebc, GRIS = 0x74777b, OSCURO = 0x3a3b3d;
  const MAGENTA = 0xb3224f, BAJO = 0x4d4946, CUBIERTA = 0xb4b6b3, ACERO = 0x5b5855;
  // walls
  const X0 = 4, X1 = 35.7, Z0 = 2.6, Z1 = 12.6;
  // butterfly roof: high front edge, valley, rising rear wing
  const RX0 = 0.2, RX1 = 38.5, RZ0 = 0.15, ZV = 8.5, RZ1 = 13.8, T = 0.16;
  const yb = z => z <= ZV ? 6.0 - (z - RZ0) / (ZV - RZ0) * 2.0
                          : 4.0 + (z - ZV) / (RZ1 - ZV) * 1.1;

  // ---------- main volume ----------
  const H = 3.95;
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X0, X1, H, yb(Z0 + 0.2), Z0, Z0 + 0.2, 'liso', BLANCO);
  caja(X0, X1, H, yb(Z1 - 0.2), Z1 - 0.2, Z1, 'liso', BLANCO);
  for (const x of [X0, X1]) {
    cuad([x, H, Z0], [x, H, ZV], [x, yb(ZV), ZV], [x, yb(Z0), Z0], 'liso', BLANCO);
    cuad([x, H, ZV], [x, H, Z1], [x, yb(Z1), Z1], [x, yb(ZV), ZV], 'liso', BLANCO);
  }

  // horizontal siding joints
  for (let i = 1; i <= 17; i++) {
    const y = i * 0.3;
    pano('frente', X0, X1, y, y + 0.025, Z0 - 0.012, 'liso', JUNTA);
    let zf = Z1;
    if (y > 3.9) zf = RZ0 + (6.0 - y - 0.05) / 2.0 * (ZV - RZ0);
    if (zf > Z0 + 0.2) {
      pano('izq', Z0, zf, y, y + 0.025, X0 - 0.012, 'liso', JUNTA);
      pano('der', Z0, zf, y, y + 0.025, X1 + 0.012, 'liso', JUNTA);
    }
    if (y < 4.6) pano('fondo', X0, X1, y, y + 0.025, Z1 + 0.012, 'liso', JUNTA);
  }
  // corner trims and pilasters
  for (const x of [X0, 14.6, 22.0, 29.45, X1 - 0.18])
    caja(x, x + 0.18, 0, 5.38, Z0 - 0.06, Z0 + 0.05, 'liso', 0xeeeeeb);
  caja(X0 - 0.07, X0 + 0.05, 0, 4.2, 7.3, 7.5, 'liso', 0xeeeeeb);
  caja(X0 - 0.12, X0 + 0.1, 0, 4.8, 12.35, 12.6, 'liso', 0xeeeeeb);

  // ---------- roof ----------
  const faldon = (z0, z1) => {
    const a = yb(z0), b = yb(z1);
    cuad([RX0, a, z0], [RX1, a, z0], [RX1, b, z1], [RX0, b, z1], 'metal', BAJO);
    cuad([RX0, a + T, z0], [RX1, a + T, z0], [RX1, b + T, z1], [RX0, b + T, z1], 'metal', CUBIERTA);
    for (const x of [RX0, RX1])
      cuad([x, a, z0], [x, b, z1], [x, b + T, z1], [x, a + T, z0], 'metal', 0x8b8b88);
    for (let x = RX0 + 0.5; x < RX1 - 0.1; x += 0.8)
      cuad([x, a + T + 0.015, z0], [x + 0.1, a + T + 0.015, z0],
           [x + 0.1, b + T + 0.015, z1], [x, b + T + 0.015, z1], 'metal', 0x969895);
  };
  faldon(RZ0, ZV);
  faldon(ZV, RZ1);
  cuad([RX0, 6.0, RZ0], [RX1, 6.0, RZ0], [RX1, 6.0 + T, RZ0], [RX0, 6.0 + T, RZ0], 'metal', 0x7d7b78);
  cuad([RX0, 5.1, RZ1], [RX1, 5.1, RZ1], [RX1, 5.1 + T, RZ1], [RX0, 5.1 + T, RZ1], 'metal', 0x8b8b88);
  // valley gutter
  caja(RX0, X0, 3.86, 4.06, ZV - 0.15, ZV + 0.15, 'metal', 0x8d8f8f);
  caja(X1, RX1, 3.86, 4.06, ZV - 0.15, ZV + 0.15, 'metal', 0x8d8f8f);

  // lattice truss at front edge
  caja(RX0, RX1, 5.88, 6.0, 0.17, 0.27, 'metal', ACERO);
  caja(RX0, RX1, 5.5, 5.57, 0.17, 0.27, 'metal', ACERO);
  const NT = 48, dt = (RX1 - RX0) / NT;
  for (let i = 0; i < NT; i++) {
    const a = RX0 + i * dt, b = a + dt;
    const ya = i % 2 ? 5.9 : 5.54, yc = i % 2 ? 5.54 : 5.9;
    cuad([a, ya, 0.2], [b, yc, 0.2], [b, yc + 0.05, 0.2], [a, ya + 0.05, 0.2], 'metal', 0x77736f);
  }
  // rafters
  const viga = (x, z0, z1, h) => {
    for (const d of [0, 0.08])
      cuad([x + d, yb(z0), z0], [x + d, yb(z1), z1], [x + d, yb(z1) - h, z1], [x + d, yb(z0) - h, z0], 'metal', ACERO);
    cuad([x, yb(z0) - h, z0], [x + 0.08, yb(z0) - h, z0], [x + 0.08, yb(z1) - h, z1], [x, yb(z1) - h, z1], 'metal', ACERO);
  };
  for (let i = 0; i <= 20; i++) {
    const x = RX0 + 0.02 + i * (RX1 - RX0 - 0.12) / 20;
    if (x < X0 - 0.1 || x > X1) {
      viga(x, 0.2, ZV, 0.3);
      viga(x, ZV, RZ1, 0.25);
    } else {
      viga(x, 0.2, Z0, 0.4);
      viga(x, Z1, RZ1, 0.25);
    }
  }
  // purlins
  for (const z of [0.9, 1.7]) caja(RX0, RX1, yb(z) - 0.12, yb(z) + 0.02, z, z + 0.07, 'metal', 0x69645f);
  for (const z of [2.9, 4.1, 5.3, 6.5, 7.6, 9.7, 10.9, 12.1, 13.2]) {
    const y = yb(z);
    caja(RX0, X0, y - 0.12, y + 0.02, z, z + 0.07, 'metal', 0x69645f);
    caja(X1, RX1, y - 0.12, y + 0.02, z, z + 0.07, 'metal', 0x69645f);
  }

  // ---------- helpers ----------
  const persiana = (cara, a0, a1, y0, y1, p, s, col, paso) => {
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', col);
    for (let y = y0 + paso; y < y1 - 0.03; y += paso)
      pano(cara, a0, a1, y, y + paso * 0.3, p + s * 0.045, 'metal', 0x3f4246);
  };
  const puerta = (a0, a1, y1) => {
    caja(a0 - 0.08, a1 + 0.08, 0, y1 + 0.08, Z0 - 0.06, Z0, 'metal', 0x55585c);
    const m = (a0 + a1) / 2;
    pano('frente', a0, m - 0.02, 0.05, y1, Z0 - 0.075, 'metal', GRIS);
    pano('frente', m + 0.02, a1, 0.05, y1, Z0 - 0.075, 'metal', GRIS);
    caja(m + 0.08, m + 0.13, 1.0, 1.35, Z0 - 0.13, Z0 - 0.06, 'metal', 0x2c2d2f);
  };

  // ---------- front facade, left part: entrance ----------
  ventana('frente', 4.5, 7.0, 0.05, 2.95, Z0, {vidrio: 0x2b3034, marco: 0x45484b, nx: 3, ny: 1, saliente: 0.08});
  ventana('frente', 4.5, 7.0, 3.6, 4.7, Z0, {vidrio: 0x33393d, marco: 0x55585a, nx: 4, ny: 1});
  ventana('frente', 7.6, 10.1, 1.1, 3.0, Z0, {vidrio: 0x2f3539, marco: 0x55585a, nx: 3, ny: 2});
  ventana('frente', 7.6, 10.1, 3.6, 4.7, Z0, {vidrio: 0x33393d, marco: 0x55585a, nx: 4, ny: 1});

  // ---------- dessert mural ----------
  const MX0 = 14.9, MX1 = 22.0, MZ = Z0 - 0.07;
  caja(MX0, MX1, 0.25, 5.3, MZ, Z0, 'liso', 0xa48370);
  pano('frente', MX0, MX1, 0.25, 1.7, MZ - 0.008, 'liso', 0x8b6753);
  let capa = 0;
  const disco = (cx, cy, rx, ry, col) => {
    capa++;
    const z = MZ - 0.012 - capa * 0.004, n = 16;
    for (let i = 0; i < n; i += 2) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, c = (i + 2) / n * Math.PI * 2;
      cuad([cx, cy, z], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + rx * Math.cos(c), cy + ry * Math.sin(c), z], 'liso', col);
    }
  };
  disco(17.3, 1.05, 1.7, 0.6, 0xc99a68);
  disco(17.3, 1.45, 1.8, 0.65, 0x6e1f22);
  disco(17.3, 1.95, 1.0, 0.65, 0xe9dccb);
  disco(19.2, 2.85, 1.15, 0.4, 0xb9774f);
  disco(19.2, 3.15, 1.05, 0.35, 0xecdccb);
  disco(19.2, 3.45, 0.85, 0.28, 0x9c3a34);
  disco(20.8, 1.95, 1.1, 0.8, 0xd2a263);
  disco(20.4, 2.2, 0.22, 0.16, 0x4a2a1e);
  disco(21.1, 2.3, 0.24, 0.15, 0x4a2a1e);
  disco(20.8, 1.75, 0.25, 0.17, 0x4a2a1e);
  disco(21.4, 1.8, 0.2, 0.15, 0x4a2a1e);
  disco(20.4, 0.78, 0.95, 0.42, 0x8a2326);
  disco(20.2, 0.9, 0.4, 0.15, 0xb4483f);
  for (const c of [[16.0, 3.0], [17.6, 3.3], [20.9, 3.2], [21.4, 3.5], [18.3, 2.4], [16.6, 2.8]])
    disco(c[0], c[1], 0.13, 0.1, 0x55291f);
  aviso('frente', 17.6, 20.9, 3.85, 4.65, MZ - 0.02, '$7.900', {fondo: 0xa48370, tinta: 0x4b2a26});
  cuad([20.7, 5.3, MZ - 0.02], [22.0, 5.3, MZ - 0.02], [22.0, 4.0, MZ - 0.02], [21.6, 4.5, MZ - 0.02], 'liso', 0xb23a50);

  // ---------- main Popsy sign ----------
  caja(22.7, 29.0, 3.55, 5.15, Z0 - 0.2, Z0, 'liso', MAGENTA);
  aviso('frente', 22.95, 24.95, 3.75, 4.95, Z0 - 0.215, 'Popsy', {fondo: MAGENTA, tinta: 0xffffff});
  aviso('frente', 25.05, 28.8, 4.0, 4.6, Z0 - 0.215, 'HELADERÍA Y PASTELERÍA GOURMET', {fondo: MAGENTA, tinta: 0xf3d5de});

  // ---------- right part of front: doors, louvres, clerestory ----------
  puerta(25.1, 27.75, 2.85);
  puerta(31.5, 33.2, 2.85);
  caja(33.55, 35.4, 0.3, 2.85, Z0 - 0.05, Z0, 'metal', 0x8a8d8f);
  persiana('frente', 33.63, 34.44, 0.4, 2.77, Z0 - 0.05, -1, 0x777a7d, 0.14);
  persiana('frente', 34.52, 35.32, 0.4, 2.77, Z0 - 0.05, -1, 0x777a7d, 0.14);
  ventana('frente', 29.8, 33.5, 3.7, 4.38, Z0, {vidrio: 0x34383b, marco: 0x4c4e50, nx: 4, ny: 1});
  ventana('frente', 29.8, 33.5, 4.62, 5.28, Z0, {vidrio: 0x34383b, marco: 0x4c4e50, nx: 4, ny: 1});

  // painted yellow/black base
  for (let i = 0; i < 20; i++) {
    const a = 7.6 + i * 0.86;
    caja(a, a + 0.86, 0, 0.22, Z0 - 0.22, Z0, 'concreto', i % 2 ? 0x2d2d2c : 0xd8a42c);
  }
  for (let i = 0; i < 11; i++) {
    const a = Z0 + i * 0.9;
    caja(X0 - 0.25, X0, 0, 0.25, a, a + 0.9, 'concreto', i % 2 ? 0x2d2d2c : 0xd8a42c);
  }

  // ---------- left facade ----------
  caja(X0 - 0.18, X0, 3.4, 4.3, 2.85, 6.7, 'liso', MAGENTA);
  aviso('izq', 5.3, 6.55, 3.5, 4.2, X0 - 0.195, 'Popsy', {fondo: MAGENTA, tinta: 0xffffff});
  aviso('izq', 2.95, 5.2, 3.68, 4.05, X0 - 0.195, 'HELADERÍA Y PASTELERÍA GOURMET', {fondo: MAGENTA, tinta: 0xf3d5de});
  caja(X0 - 0.06, X0, 0.95, 3.35, 3.2, 7.0, 'metal', 0x5a5d60);
  persiana('izq', 3.3, 6.9, 1.05, 3.27, X0 - 0.06, -1, 0x63666a, 0.16);
  ventana('izq', 8.2, 11.6, 2.6, 3.75, X0, {vidrio: 0x3b4042, marco: 0x8b8d8d, nx: 1, ny: 1});
  for (let i = 1; i < 20; i++) {
    const z = 8.2 + i * 0.17;
    caja(X0 - 0.09, X0, 2.6, 3.75, z - 0.02, z + 0.02, 'metal', 0xa4a6a5);
  }

  // ---------- back facade ----------
  for (const x of [7, 13, 19, 25])
    ventana('fondo', x, x + 2.2, 2.4, 3.4, Z1, {vidrio: 0x3b4246, marco: 0x77797a, nx: 3, ny: 1});

  // ---------- rear service volume ----------
  caja(30.3, X1, 0, 3.2, Z1, 22.8, 'concreto', 0xd2d1cb);
  techo(30.45, X1 - 0.15, Z1, 22.65, 3.22, 'concreto', 0x8c8b86);
  caja(30.3, X1, 3.2, 3.45, 22.65, 22.8, 'concreto', 0xc5c4be);
  caja(30.3, 30.45, 3.2, 3.45, Z1, 22.65, 'concreto', 0xc5c4be);
  caja(X1 - 0.15, X1, 3.2, 3.45, Z1, 22.65, 'concreto', 0xc5c4be);
  for (const z of [15, 19]) ventana('der', z, z + 1.8, 1.1, 2.4, X1, {vidrio: 0x3b4246, marco: 0x77797a, nx: 2});
  ventana('fondo', 31.6, 34.2, 1.1, 2.4, 22.8, {vidrio: 0x3b4246, marco: 0x77797a, nx: 3});

  // ---------- side yard: gate and boundary wall ----------
  caja(39.18, 39.42, 0, 3.4, Z0, 22.8, 'liso', 0xdededa);
  caja(X1, 39.18, 0, 3.0, 22.6, 22.8, 'liso', 0xd2d1cb);
  for (const x of [X1, 37.4, 39.08]) caja(x, x + 0.1, 0, 3.4, Z0 + 0.02, Z0 + 0.12, 'metal', 0x6c7075);
  for (const y of [0.08, 1.25, 2.5, 3.3]) caja(X1, 39.18, y, y + 0.08, Z0 + 0.03, Z0 + 0.11, 'metal', 0x6c7075);
  for (let x = X1 + 0.2; x < 39.05; x += 0.15)
    caja(x, x + 0.035, 0.08, 3.38, Z0 + 0.05, Z0 + 0.085, 'metal', 0x7d8186);
  pano('frente', X1, 39.18, 0.1, 1.25, Z0 + 0.1, 'metal', 0x84888c);
}
