export const medidas = { ancho: 6.8, fondo: 38.5, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAUPE = 0x81786a, TAUPE2 = 0x71695c, BLANCO = 0xd6d8d3, VINO = 0x3d2226, MARRON = 0x4b3530;
  const AZUL = 0x7fa6c4, TEAL = 0x2f8580, OCRE = 0x9a8b6c, GRIS = 0xb9bdbb, OSCURO = 0x24272a;
  const W = 6.72; // exposed face of the long side wall

  // ---------- MASSING ----------
  caja(0, 6.47, 0, 3.0, 1.5, 8, 'liso', 0xbdb8aa);
  caja(0, 5.9, 0, 6.2, 8, 38.4, 'liso', 0x9b9382);
  caja(5.9, 6.47, 0, 4.2, 8, 38.4, 'concreto', TAUPE2);
  techo(0.1, 5.8, 8.1, 38.3, 6.22, 'concreto', 0x86857f);

  // ---------- LONG SIDE WALL AND STEPPED FRONT PIER ----------
  caja(6.47, W, 0, 4.5, 1.0, 38.4, 'concreto', TAUPE);
  caja(6.42, 6.77, 4.5, 4.58, 1.2, 38.4, 'concreto', TAUPE2);
  caja(6.0, W, 0, 2.8, 0, 1.2, 'concreto', TAUPE);
  caja(5.93, 6.79, 2.8, 2.98, -0.07, 1.22, 'concreto', TAUPE2);
  caja(6.08, W, 2.98, 4.6, 0.28, 1.2, 'concreto', TAUPE);
  caja(5.98, 6.79, 4.6, 4.9, 0.18, 1.35, 'concreto', TAUPE2);
  // white painted strip and teal downpipe
  caja(5.76, 6.0, 0, 3.0, 0, 1.5, 'liso', 0xc9cac5);
  caja(5.78, 6.08, 3.0, 3.8, 0.6, 1.5, 'liso', 0xc9cac5);
  caja(5.6, 5.76, 0, 3.05, -0.08, 0.1, 'metal', TEAL);

  // barred window and low vent in the side wall
  ventana('der', 1.95, 3.1, 1.3, 2.25, W, {vidrio: 0x4b555a, marco: 0x1c1d1f, grosor: 0.08, nx: 2, ny: 5});
  pano('der', 0.45, 1.15, 0.08, 0.75, W + 0.01, 'metal', 0x191a1b);
  for (let i = 0; i < 5; i++) caja(W, W + 0.04, 0.08, 0.75, 0.45 + i * 0.165, 0.49 + i * 0.165, 'metal', 0x34332f);
  caja(W, W + 0.04, 0.04, 0.09, 0.43, 1.17, 'metal', 0x34332f);
  caja(W, W + 0.04, 0.74, 0.79, 0.43, 1.17, 'metal', 0x34332f);

  // blue graffiti
  const trazo = (z0, y0, z1, y1) => {
    const dz = z1 - z0, dy = y1 - y0, L = Math.sqrt(dz * dz + dy * dy);
    const a = -dy / L * 0.022, b = dz / L * 0.022, x = W + 0.012;
    cuad([x, y0 - b, z0 - a], [x, y1 - b, z1 - a], [x, y1 + b, z1 + a], [x, y0 + b, z0 + a], 'liso', 0x263f8f);
  };
  [[0.6, 2.05, 0.75, 1.65], [0.75, 1.65, 0.9, 2.1], [0.9, 2.1, 0.85, 1.5], [0.85, 1.5, 1.08, 1.95],
   [1.08, 1.95, 1.0, 1.45], [1.0, 1.45, 1.3, 2.0], [0.62, 1.55, 1.2, 1.75], [0.9, 1.5, 0.95, 1.1],
   [0.95, 1.1, 1.05, 1.3], [0.85, 2.1, 0.9, 2.55], [0.9, 2.55, 1.02, 2.3], [1.02, 2.3, 0.82, 2.3]
  ].forEach(t => trazo(t[0], t[1], t[2], t[3]));

  // ---------- ROOFTOP HOTEL SIGN ----------
  caja(6.5, 6.68, 4.55, 5.95, 2.2, 7.2, 'metal', 0x6b2a27);
  pano('der', 2.25, 7.15, 4.6, 5.9, 6.69, 'liso', 0xd2a544);
  aviso('der', 2.27, 7.13, 5.42, 5.9, 6.70, 'HOTEL RESTAURANTE', {fondo: 0xa84540, tinta: 0xe5b980});
  aviso('der', 2.65, 6.75, 5.03, 5.4, 6.70, 'UN VIAJE A LA INDIA', {fondo: 0xd2a544, tinta: 0x3b2a22});
  aviso('der', 4.7, 6.5, 4.83, 5.02, 6.70, 'RESTAURANTE', {fondo: 0xb03a3c, tinta: 0xf0d18a});
  aviso('der', 2.65, 4.5, 4.64, 4.82, 6.70, 'BIENVENIDOS', {fondo: 0xc9772f, tinta: 0xf5e2b0});
  aviso('der', 5.5, 7.0, 4.63, 4.81, 6.70, 'HOTEL', {fondo: 0x8f2f4a, tinta: 0xf0d18a});
  for (let i = 0; i < 5; i++) pano('der', 2.32, 2.55, 4.65 + i * 0.15, 4.75 + i * 0.15, 6.70, 'liso', i % 2 ? 0x8a3b38 : 0x5d6b45);

  // ---------- STREET FRONT: GATE ----------
  caja(0, 0.12, 0, 3.0, 0, 1.5, 'liso', MARRON);
  caja(4.12, 4.28, 0, 2.7, -0.03, 0.15, 'metal', VINO);
  caja(0, 5.6, 2.6, 3.0, -0.05, 0.15, 'liso', MARRON);
  caja(0.12, 4.12, 0.04, 0.5, 0.02, 0.07, 'metal', VINO);
  caja(0.12, 4.12, 1.3, 1.38, 0, 0.09, 'metal', VINO);
  caja(0.12, 4.12, 2.2, 2.27, 0, 0.09, 'metal', VINO);
  for (let i = 0; i < 34; i++) {
    const x = 0.17 + i * 0.118;
    caja(x, x + 0.035, 0, 2.62, 0.02, 0.06, 'metal', i % 2 ? 0x4c292c : VINO);
  }
  for (const x of [1.4, 2.75]) caja(x, x + 0.09, 0, 2.62, -0.02, 0.1, 'metal', VINO);
  // spikes under the arched canopy
  for (let i = 0; i < 28; i++) {
    const x = 0.05 + i * 0.198;
    cuad([x, 2.93, -0.07], [x + 0.13, 2.93, -0.07], [x + 0.08, 2.7, -0.055], [x + 0.05, 2.7, -0.055], 'metal', 0x211b1b);
  }
  // recessed entrance behind the gate
  ventana('frente', 0.35, 1.75, 0.8, 2.3, 1.5, {vidrio: 0x47545a, marco: 0x59453b, nx: 3, ny: 2});
  ventana('frente', 2.1, 3.1, 0, 2.3, 1.5, {vidrio: 0x3f4a50, marco: 0x59453b, nx: 2, ny: 3});
  ventana('frente', 3.3, 4.1, 0.8, 2.3, 1.5, {vidrio: 0x47545a, marco: 0x59453b, nx: 2, ny: 2});

  // yellow banner
  caja(2.98, 4.08, 0.42, 2.52, -0.08, 0.02, 'liso', 0xd6a83c);
  aviso('frente', 3.1, 3.95, 2.27, 2.43, -0.09, 'Taller de', {fondo: 0xd6a83c, tinta: 0x8b4a35});
  aviso('frente', 3.03, 4.03, 2.0, 2.27, -0.09, 'Cocina', {fondo: 0xd6a83c, tinta: 0x7b3040});
  aviso('frente', 3.08, 3.98, 1.81, 1.99, -0.09, 'Practico', {fondo: 0xd6a83c, tinta: 0x7b3040});
  for (let i = 0; i < 5; i++) pano('frente', 3.1, 3.5, 1.6 - i * 0.08, 1.63 - i * 0.08, -0.09, 'liso', 0x65452e);
  const disco = (cx, cy, r, z, c) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(b), cy - r * Math.sin(b), z], [cx + r * Math.cos(a), cy - r * Math.sin(a), z], 'liso', c);
    }
  };
  disco(3.76, 1.4, 0.27, -0.09, 0x29453d);
  disco(3.76, 1.4, 0.18, -0.095, 0x6d4634);
  disco(3.3, 0.72, 0.25, -0.09, 0x5c2f4b);
  disco(3.3, 0.72, 0.18, -0.095, 0xd88b3d);
  pano('frente', 3.68, 3.96, 0.68, 0.98, -0.09, 'liso', 0xe8e5dc);
  rejilla(3.7, 3.94, 0.7, 0.96, 5, 5, (a, b, c, d, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 3 !== 1) pano('frente', a, b, c, d, -0.095, 'liso', 0x252525);
  }, {margenX: 0, margenY: 0});

  // white panel with two ventilation grilles
  caja(4.28, 5.6, 0, 2.62, 0, 1.5, 'liso', BLANCO);
  caja(4.28, 5.6, 0, 0.14, -0.02, 0.05, 'concreto', 0x77756e);
  caja(4.4, 5.52, 0.28, 1.4, -0.035, 0.02, 'metal', 0xaaaea9);
  for (let k = 0; k < 2; k++) {
    const x0 = 4.46 + k * 0.53;
    pano('frente', x0, x0 + 0.47, 0.35, 1.33, -0.04, 'metal', 0x555a59);
    for (let i = 1; i < 7; i++) pano('frente', x0 + i * 0.067 - 0.009, x0 + i * 0.067 + 0.009, 0.35, 1.33, -0.045, 'metal', 0xb4b7b1);
    for (let j = 1; j < 13; j++) pano('frente', x0, x0 + 0.47, 0.35 + j * 0.075 - 0.009, 0.35 + j * 0.075 + 0.009, -0.047, 'metal', 0xb4b7b1);
  }
  caja(5.32, 5.55, 1.6, 2.15, -0.05, 0.02, 'metal', 0xa7aba7);

  // two vaulted canopy roofs
  for (let v = 0; v < 2; v++) {
    const x0 = v * 2.85, w = 2.85, n = 10;
    const h = t => 3.0 + 0.5 * Math.sin(Math.PI * t);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, a = x0 + w * t0, b = x0 + w * t1;
      cuad([a, h(t0) + 0.04, -0.15], [b, h(t1) + 0.04, -0.15], [b, h(t1) + 0.04, 3.5], [a, h(t0) + 0.04, 3.5], 'metal', 0xc5c8c5);
      cuad([a, h(t0) - 0.06, -0.15], [b, h(t1) - 0.06, -0.15], [b, h(t1) + 0.04, -0.15], [a, h(t0) + 0.04, -0.15], 'metal', 0xdcdedb);
      cuad([a, 2.94, -0.04], [b, 2.94, -0.04], [b, h(t1) + 0.03, -0.04], [a, h(t0) + 0.03, -0.04], 'liso', 0x5b463c);
      cuad([a, 2.94, 3.5], [b, 2.94, 3.5], [b, h(t1) + 0.04, 3.5], [a, h(t0) + 0.04, 3.5], 'liso', 0x8c8980);
    }
  }

  // ---------- SET-BACK UPPER HOUSE ----------
  caja(0, 3.0, 3.0, 5.3, 4.6, 8, 'liso', 0xc6cbc9);
  caja(0, 3.1, 3.0, 3.2, 3.55, 4.6, 'concreto', GRIS);
  baranda('frente', 0.05, 3.05, 3.2, 3.62, {alto: 0.85, color: 0x292d30, cada: 0.13});
  baranda('der', 3.62, 4.6, 3.2, 3.05, {alto: 0.85, color: 0x292d30, cada: 0.13});
  for (const x of [0.02, 1.45, 2.9]) caja(x, x + 0.13, 3.2, 5.3, 4.47, 4.62, 'liso', AZUL);
  caja(2.9, 3.03, 3.2, 5.3, 3.75, 3.88, 'liso', AZUL);
  caja(0.02, 0.15, 3.2, 5.3, 3.75, 3.88, 'liso', AZUL);
  ventana('frente', 0.28, 1.32, 3.25, 5.0, 4.6, {vidrio: 0x5c6d75, marco: 0x6b5141, nx: 2, ny: 3});
  ventana('frente', 1.72, 2.76, 3.9, 5.0, 4.6, {vidrio: 0x5c6d75, marco: AZUL, nx: 2, ny: 2});
  caja(0, 3.3, 5.3, 5.4, 3.5, 8, 'metal', 0xbfc3c1);
  inclinado(0, 3.3, 5.4, 3.5, 5.75, 8, 'metal', 0xcdd0ce);
  cuad([3.3, 5.4, 3.5], [3.3, 5.4, 8], [3.3, 5.75, 8], [3.3, 5.41, 3.6], 'metal', 0xaeb2b0);

  // blue gabled volume
  caja(3.3, 5.1, 3.0, 4.1, 4.3, 8, 'liso', 0xa9bfcc);
  cuad([3.3, 4.1, 4.3], [4.2, 4.1, 4.3], [4.2, 5.15, 4.3], [3.75, 4.625, 4.3], 'liso', 0xa9bfcc);
  cuad([4.2, 4.1, 4.3], [5.1, 4.1, 4.3], [4.65, 4.625, 4.3], [4.2, 5.15, 4.3], 'liso', 0xa9bfcc);
  cuad([3.2, 4.0, 4.15], [4.2, 5.2, 4.15], [4.2, 5.2, 8], [3.2, 4.0, 8], 'metal', 0x7894a5);
  cuad([5.2, 4.0, 4.15], [4.2, 5.2, 4.15], [4.2, 5.2, 8], [5.2, 4.0, 8], 'metal', 0x7894a5);
  cuad([3.2, 4.0, 4.14], [4.2, 5.2, 4.14], [4.2, 5.02, 4.14], [3.3, 3.93, 4.14], 'liso', 0x4e86ae);
  cuad([5.2, 4.0, 4.14], [4.2, 5.2, 4.14], [4.2, 5.02, 4.14], [5.1, 3.93, 4.14], 'liso', 0x4e86ae);
  ventana('frente', 3.88, 4.52, 3.4, 4.2, 4.3, {vidrio: 0x526a78, marco: 0x4e86ae, nx: 2});
  disco(4.2, 4.27, 0.32, 4.285, 0x4e86ae);
  disco(4.2, 4.27, 0.24, 4.275, 0x526a78);

  // ---------- MOSAIC WALLS ----------
  const tonos = [0x59615f, 0xa58a45, 0x4f6d80, 0x7b5964, 0x7d8580, 0xb39a5a, 0x3f5062, 0x6b7355];
  rejilla(0.05, 5.85, 4.2, 6.1, 16, 5, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, 7.98, 'liso', tonos[(i * 3 + j * 5 + i * j) % 8]);
  }, {margenX: 0.015, margenY: 0.015});
  rejilla(8.1, 22.1, 4.3, 6.1, 35, 4, (a, b, c, d, i, j) => {
    pano('der', a, b, c, d, 5.92, 'liso', tonos[(i * 5 + j * 3 + i * j) % 8]);
  }, {margenX: 0.015, margenY: 0.015});
  // painted figures among the mosaics
  for (let k = 0; k < 5; k++) {
    const z = 9.3 + k * 2.7;
    pano('der', z - 0.55, z + 0.55, 4.3, 6.05, 5.935, 'liso', k % 2 ? 0x394d73 : 0x6d5276);
    pano('der', z - 0.3, z + 0.3, 4.3, 5.2, 5.945, 'liso', k % 2 ? 0xb85f58 : 0xc49a45);
    pano('der', z - 0.25, z + 0.25, 5.2, 5.85, 5.945, 'liso', 0x29252a);
    pano('der', z - 0.15, z + 0.15, 5.25, 5.7, 5.955, 'liso', 0xb98b6c);
  }
  // upper side windows toward the back
  for (let i = 0; i < 5; i++) {
    const z = 23.4 + i * 3;
    ventana('der', z, z + 1.4, 4.7, 5.8, 5.9, {vidrio: 0x5b6a70, marco: 0xc5c6c0, nx: 2});
  }

  // ---------- SCALLOPED PARAPET AND ONION FINIALS ----------
  caja(0, 6.0, 6.15, 6.4, 7.9, 8.15, 'liso', OCRE);
  caja(5.78, 6.0, 6.15, 6.4, 8.15, 38.4, 'liso', OCRE);
  caja(0, 0.2, 6.15, 6.4, 8.15, 38.4, 'liso', OCRE);
  caja(0.2, 5.78, 6.15, 6.4, 38.2, 38.4, 'liso', OCRE);
  const perfil = [[-0.5, 0], [-0.43, 0.17], [-0.22, 0.28], [0.22, 0.28], [0.43, 0.17], [0.5, 0]];
  const lobulo = (P, w) => {
    const q = perfil.map(e => [e[0] * w, 6.38 + e[1]]);
    cuad(P(q[0]), P(q[5]), P(q[4]), P(q[1]), 'liso', OCRE);
    cuad(P(q[1]), P(q[4]), P(q[3]), P(q[2]), 'liso', OCRE);
  };
  for (let i = 0; i < 10; i++) {
    const c = 0.3 + i * 0.6;
    for (const z of [7.92, 8.12]) lobulo(e => [c + e[0], e[1], z], 0.6);
    for (let k = 0; k < 5; k++) {
      const a = perfil[k], b = perfil[k + 1];
      cuad([c + a[0] * 0.6, 6.38 + a[1], 7.92], [c + b[0] * 0.6, 6.38 + b[1], 7.92],
           [c + b[0] * 0.6, 6.38 + b[1], 8.12], [c + a[0] * 0.6, 6.38 + a[1], 8.12], 'liso', 0xa99a7a);
    }
  }
  for (let i = 0; i < 50; i++) {
    const c = 8.3 + i * 0.6;
    for (const x of [5.8, 5.98]) lobulo(e => [x, e[1], c + e[0]], 0.6);
    for (let k = 0; k < 5; k++) {
      const a = perfil[k], b = perfil[k + 1];
      cuad([5.8, 6.38 + a[1], c + a[0] * 0.6], [5.98, 6.38 + a[1], c + a[0] * 0.6],
           [5.98, 6.38 + b[1], c + b[0] * 0.6], [5.8, 6.38 + b[1], c + b[0] * 0.6], 'liso', 0xa99a7a);
    }
  }
  const cebolla = (cx, cz) => {
    const p = [[0.36, 6.38], [0.46, 6.65], [0.38, 6.86], [0.16, 7.03], [0.06, 7.17], [0.015, 7.35]];
    for (let k = 0; k < 5; k++) for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, r = p[k][0], s = p[k + 1][0];
      cuad([cx + r * Math.cos(a), p[k][1], cz + r * Math.sin(a)], [cx + r * Math.cos(b), p[k][1], cz + r * Math.sin(b)],
           [cx + s * Math.cos(b), p[k + 1][1], cz + s * Math.sin(b)], [cx + s * Math.cos(a), p[k + 1][1], cz + s * Math.sin(a)], 'liso', 0x8c7b60);
    }
  };
  cebolla(2.7, 8.03);
  cebolla(5.88, 14.6);
  cebolla(5.88, 22.4);
  cebolla(5.88, 30.2);

  // ---------- BACK FACADE ----------
  for (let f = 0; f < 2; f++) for (let i = 0; i < 3; i++) {
    const x = 0.55 + i * 1.8, y = 0.95 + f * 3;
    ventana('fondo', x, x + 1.2, y, y + 1.3, 38.4, {vidrio: 0x5b6a70, marco: 0xc5c6c0, nx: 2});
  }
  // rooftop skylight and tank
  caja(1.8, 3.8, 6.2, 6.55, 17, 20, 'metal', 0x9da3a4);
  techo(1.9, 3.7, 17.1, 19.9, 6.57, 'vidrio', 0x71858e);
  caja(1.0, 2.4, 6.2, 7.1, 31, 32.5, 'concreto', 0x8b8a84);
}
