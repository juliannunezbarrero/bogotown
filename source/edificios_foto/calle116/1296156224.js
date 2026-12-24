export const medidas = { ancho: 26.8, fondo: 21.9, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xe0a81c, ROJO = 0x8f2a25, VERDE = 0x2c5a34, AZUL = 0x1f3f9c, TEJA = 0x8d4f3b, TEJA2 = 0xa9674e;
  const GRIS = 0x59616b, NEGRO = 0x222224, BLANCO = 0xd4d5d4, OSC = 0x2b2422, PIZ = 0x45484c;

  // even number of points, drawn as a fan of quads from a centre
  const poli = (pts, cx, cy, z, col) => {
    for (let i = 0; i < pts.length; i += 2) {
      const a = pts[i], b = pts[i + 1], c = pts[(i + 2) % pts.length];
      cuad([cx, cy, z], [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], 'liso', col);
    }
  };
  const ovalo = (cx, cy, rx, ry, z, col, n = 12) => {
    const p = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2;
      p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    poli(p, cx, cy, z, col);
  };
  const estrella = (cx, cy, r, z) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2, q = i % 2 ? r * 0.35 : r;
      p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]);
    }
    poli(p, cx, cy, z, 0xe8c53a);
  };
  // gable with its ridge running along z
  const hastial = (x0, x1, ye, ya, z0, z1, vuelo, muro, cub, borde) => {
    const c = (x0 + x1) / 2, zf = z0 - vuelo;
    cuad([x0, ye, z0], [c, ye, z0], [x1, ye, z0], [c, ya, z0], 'liso', muro);
    cuad([x0, ye, zf], [c, ya, zf], [c, ya, z1], [x0, ye, z1], 'liso', cub);
    cuad([x1, ye, zf], [c, ya, zf], [c, ya, z1], [x1, ye, z1], 'liso', cub);
    cuad([x0, ye - 0.16, zf], [x0, ye, zf], [c, ya, zf], [c, ya - 0.2, zf], 'liso', borde);
    cuad([x1, ye - 0.16, zf], [x1, ye, zf], [c, ya, zf], [c, ya - 0.2, zf], 'liso', borde);
    for (let i = 0; i < 9; i++) {
      const t = i / 9, u = t + 0.055;
      for (const s of [-1, 1]) {
        const h = (x1 - x0) / 2, xa = c + s * h * (1 - t), xb = c + s * h * (1 - u);
        const y1 = ye + (ya - ye) * t + 0.03, y2 = ye + (ya - ye) * u + 0.03;
        cuad([xa, y1, zf], [xb, y2, zf], [xb, y2, z1], [xa, y1, z1], 'liso', borde);
      }
    }
  };

  // ---------- YELLOW CORNER HOUSE ----------
  caja(0.5, 6.3, 0, 3.6, 2.6, 18.8, 'concreto', AMA);
  cuad([0.05, 3.6, 2.1], [6.3, 3.6, 2.1], [6.3, 5.6, 8], [4.5, 5.6, 8], 'liso', TEJA);
  cuad([0.05, 3.6, 2.1], [4.5, 5.6, 8], [4.5, 5.6, 14], [0.05, 3.6, 19.2], 'liso', TEJA);
  cuad([0.05, 3.6, 19.2], [4.5, 5.6, 14], [6.3, 5.6, 14], [6.3, 3.6, 19.2], 'liso', TEJA);
  techo(4.5, 6.3, 8, 14, 5.6, 'liso', TEJA);
  for (let x = 0.2; x < 6.1; x += 0.27) {
    const t = Math.min(1, (x - 0.05) / 4.45);
    inclinado(x, x + 0.13, 3.64, 2.1, 3.64 + 2 * t, 2.1 + 5.9 * t, 'liso', TEJA2);
    inclinado(x, x + 0.13, 3.64 + 2 * t, 19.2 - 5.2 * t, 3.64, 19.2, 'liso', TEJA2);
  }
  for (let z = 2.35; z < 19; z += 0.3) {
    const t = Math.min(1, (z - 2.1) / 5.9, (19.2 - z) / 5.2);
    cuad([0.05, 3.64, z], [0.05 + 4.45 * t, 3.64 + 2 * t, z], [0.05 + 4.45 * t, 3.64 + 2 * t, z + 0.14], [0.05, 3.64, z + 0.14], 'liso', TEJA2);
  }
  caja(0.05, 3.7, 3.44, 3.6, 2.1, 2.6, 'liso', ROJO);
  caja(0.05, 0.5, 3.44, 3.6, 2.1, 19.2, 'liso', ROJO);
  caja(0.5, 6.3, 3.44, 3.6, 18.8, 19.2, 'liso', ROJO);
  caja(0.95, 1.07, 0.7, 3.45, 2.48, 2.6, 'liso', ROJO);
  // paired lattice windows
  caja(1.3, 3.5, 1.2, 1.32, 2.48, 2.6, 'liso', ROJO);
  caja(1.3, 3.5, 3.12, 3.24, 2.48, 2.6, 'liso', ROJO);
  for (const a of [1.38, 2.42]) {
    caja(a, a + 0.98, 1.32, 3.12, 2.55, 2.6, 'liso', VERDE);
    ventana('frente', a + 0.09, a + 0.89, 1.4, 3.04, 2.54, {vidrio: 0x3a3436, marco: 0xa23530, grosor: 0.05, nx: 4, ny: 6});
  }
  aviso('frente', 3.52, 3.98, 2.75, 3.0, 2.57, '28 68', {fondo: 0xe0a81c, tinta: 0x4a3a16});
  // red planter
  caja(0.1, 3.4, 0, 0.72, 1.6, 2.6, 'concreto', 0x93332f);
  caja(0.1, 0.5, 0, 0.72, 2.6, 6, 'concreto', 0x93332f);
  techo(0.22, 3.3, 1.72, 2.5, 0.74, 'liso', 0x4b5a2c);
  // left side
  for (const z of [4.2, 7.2, 10.2, 13.2, 16.2]) {
    caja(0.44, 0.5, 1.25, 3.05, z - 0.1, z + 1.5, 'liso', VERDE);
    ventana('izq', z, z + 1.4, 1.35, 2.95, 0.44, {vidrio: 0x3a3436, marco: 0xa23530, grosor: 0.05, nx: 4, ny: 5});
  }
  ventana('fondo', 1.5, 2.9, 1.3, 2.7, 18.8, {vidrio: 0x3a4248, marco: VERDE, nx: 2, ny: 2});
  ventana('fondo', 4, 5.4, 1.3, 2.7, 18.8, {vidrio: 0x3a4248, marco: VERDE, nx: 2, ny: 2});

  // small blue tower on the roof
  caja(2.4, 3.5, 4.2, 6.2, 6.8, 7.9, 'liso', AZUL);
  ventana('frente', 2.6, 2.88, 5.5, 5.95, 6.8, {vidrio: 0x2a3038, marco: BLANCO, grosor: 0.04});
  ventana('frente', 3.02, 3.3, 5.5, 5.95, 6.8, {vidrio: 0x2a3038, marco: BLANCO, grosor: 0.04});
  caja(2.2, 3.7, 6.2, 6.3, 6.6, 8.1, 'liso', TEJA);
  caja(2.4, 3.5, 6.3, 6.42, 6.8, 7.9, 'liso', TEJA2);
  caja(2.65, 3.25, 6.42, 6.55, 7.05, 7.65, 'liso', TEJA);

  // blue dormer behind the porch
  caja(3.8, 6.3, 3.6, 4.7, 3.6, 8, 'liso', AZUL);
  hastial(3.6, 6.4, 4.7, 6.05, 3.6, 8, 0.25, AZUL, TEJA, ROJO);

  // ---------- ENTRANCE PORCH ----------
  for (let i = 0; i < 5; i++) {
    caja(4.05, 6.35, 0, 0.18 * (i + 1), 0.6 + i * 0.32, 2.6, 'concreto', i % 2 ? 0x4c5a42 : 0x5d504a);
    caja(4.05, 6.35, 0.18 * (i + 1) - 0.05, 0.18 * (i + 1) + 0.005, 0.58 + i * 0.32, 0.64 + i * 0.32, 'liso', i % 2 ? 0x34583a : 0x7a4a42);
  }
  for (const x of [3.75, 6.65]) {
    caja(x - 0.3, x + 0.3, 0, 0.35, 0.35, 0.95, 'concreto', 0xa23c36);
    caja(x - 0.11, x + 0.11, 0.35, 3.2, 0.54, 0.76, 'liso', VERDE);
    caja(x - 0.11, x + 0.11, 0, 3.2, 2.45, 2.65, 'liso', VERDE);
    caja(x - 0.1, x + 0.1, 3.1, 3.4, 0.6, 2.8, 'liso', VERDE);
  }
  caja(3.5, 4.05, 0, 0.75, 0.95, 2.6, 'concreto', 0x93332f);
  caja(6.35, 6.9, 0, 0.75, 0.95, 2.8, 'concreto', 0x93332f);
  for (const x of [4.05, 6.35]) {
    cuad([x, 0.95, 0.7], [x, 1.05, 0.7], [x, 1.85, 2.5], [x, 1.75, 2.5], 'liso', 0xb03a35);
    cuad([x, 0.55, 0.7], [x, 0.63, 0.7], [x, 1.43, 2.5], [x, 1.35, 2.5], 'liso', 0xb03a35);
    caja(x - 0.04, x + 0.04, 0, 1.05, 0.66, 0.74, 'liso', 0xb03a35);
  }
  caja(3.45, 6.95, 2.98, 3.45, 0.5, 0.66, 'liso', AZUL);
  hastial(3.15, 7.25, 3.4, 5.2, 0.5, 3.3, 0.3, AZUL, PIZ, 0x34373a);
  // sign with a stepped outline
  caja(4.35, 6.05, 3.35, 4.2, 0.43, 0.5, 'liso', 0xe6ebe6);
  caja(4.7, 5.7, 3.2, 4.4, 0.44, 0.5, 'liso', 0xbfdcea);
  aviso('frente', 4.41, 5.99, 3.42, 4.13, 0.42, 'La vieja Antioquia', {fondo: 0xa9d3e6, tinta: 0x1d2320});
  aviso('frente', 4.8, 5.6, 3.23, 3.36, 0.42, 'DESDE 1984', {fondo: 0x86ad4a, tinta: 0x1d2320});
  // red double door
  caja(4.05, 6.3, 0.9, 3.1, 2.52, 2.6, 'liso', VERDE);
  for (const a of [4.2, 5.2]) {
    caja(a, a + 0.95, 0.9, 3.0, 2.47, 2.53, 'liso', 0x7c2229);
    ventana('frente', a + 0.12, a + 0.83, 2.1, 2.88, 2.47, {vidrio: 0x3a3436, marco: VERDE, grosor: 0.05, saliente: 0.03, nx: 3, ny: 3});
    cuad([a + 0.05, 1.95, 2.45], [a + 0.15, 1.95, 2.45], [a + 0.52, 1.05, 2.45], [a + 0.42, 1.05, 2.45], 'liso', VERDE);
    cuad([a + 0.9, 1.95, 2.45], [a + 0.8, 1.95, 2.45], [a + 0.43, 1.05, 2.45], [a + 0.53, 1.05, 2.45], 'liso', VERDE);
  }

  // ---------- BLUE TWO-STOREY RESTAURANT ----------
  caja(6.3, 14.8, 0, 6.1, 2.8, 18.8, 'liso', AZUL);
  cuad([5.9, 6.1, 2.1], [15.1, 6.1, 2.1], [15.1, 7.2, 9.5], [5.9, 7.2, 9.5], 'liso', TEJA);
  cuad([5.9, 7.2, 9.5], [15.1, 7.2, 9.5], [15.1, 6.1, 19.3], [5.9, 6.1, 19.3], 'liso', TEJA);
  for (let x = 5.95; x < 15; x += 0.28) {
    inclinado(x, x + 0.14, 6.15, 2.1, 7.25, 9.5, 'liso', TEJA2);
    inclinado(x, x + 0.14, 7.25, 9.5, 6.15, 19.3, 'liso', TEJA2);
  }
  for (const x of [6.3, 14.8]) cuad([x, 6.05, 2.4], [x, 6.05, 9.5], [x, 6.05, 19], [x, 7.18, 9.5], 'liso', AZUL);
  caja(5.9, 15.1, 5.95, 6.1, 2.1, 2.8, 'liso', 0x2a2f55);
  caja(5.85, 15.15, 5.93, 6.13, 2.02, 2.12, 'liso', 0x9a2f2a);
  caja(5.9, 6.3, 5.95, 6.1, 2.8, 19.2, 'liso', 0x2a2f55);
  caja(5.9, 15.1, 5.95, 6.1, 18.8, 19.3, 'liso', ROJO);
  caja(6.9, 14.6, 5.5, 5.64, 2.72, 2.8, 'liso', ROJO);
  for (const w of [[7.5, 9.3], [9.75, 10.55], [12.35, 14.1]]) {
    ventana('frente', w[0], w[1], 4.1, 5.42, 2.8, {vidrio: 0x4b4a48, marco: VERDE, grosor: 0.09, nx: 4, ny: 2});
    for (let x = w[0] + 0.2; x < w[1] - 0.1; x += 0.22) caja(x, x + 0.025, 4.1, 5.42, 2.71, 2.75, 'metal', 0x2f3331);
  }
  // projecting sign
  caja(10.2, 12.3, 4.3, 5.7, 2.38, 2.5, 'liso', 0xe9b321);
  caja(10.5, 10.6, 4.6, 5.4, 2.5, 2.8, 'metal', GRIS);
  caja(11.9, 12, 4.6, 5.4, 2.5, 2.8, 'metal', GRIS);
  aviso('frente', 10.26, 11.65, 4.72, 5.64, 2.36, 'Donde Pele', {fondo: 0xd8342a, tinta: 0xfff3d0});
  aviso('frente', 10.26, 11.65, 4.36, 4.68, 2.36, 'Comidas Rápidas', {fondo: 0xeeb524, tinta: 0xa82a20});
  ovalo(11.96, 5.0, 0.23, 0.4, 2.36, 0xf2d13c);
  ovalo(11.98, 5.43, 0.22, 0.18, 2.35, 0xf4f1e6);
  ovalo(12.0, 4.58, 0.25, 0.18, 2.35, 0x6eae45);
  ovalo(11.89, 5.1, 0.04, 0.06, 2.34, NEGRO, 8);
  ovalo(12.02, 5.1, 0.04, 0.06, 2.34, NEGRO, 8);
  // downpipe on the right corner
  caja(14.66, 14.78, 4.6, 6, 2.68, 2.8, 'liso', 0x9a2f2a);
  caja(14.66, 14.78, 3.3, 4.6, 2.68, 2.8, 'metal', 0x8d9498);
  // floodlight
  caja(7.0, 7.4, 5.75, 5.92, 1.75, 2.05, 'metal', 0x5d6058);

  // stainless extractor
  const cil = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0], [cx + Math.cos(b) * r0, y0, cz + Math.sin(b) * r0],
        [cx + Math.cos(b) * r1, y1, cz + Math.sin(b) * r1], [cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1], 'metal', col);
    }
  };
  caja(11.2, 12.2, 6.1, 7.2, 4.8, 5.8, 'metal', 0x9da2a4);
  cil(11.7, 5.3, 0.4, 0.4, 7.2, 7.5, 0xa9aeb0);
  cil(11.7, 5.3, 0.4, 0.62, 7.5, 7.7, 0xb4b9bb);
  cil(11.7, 5.3, 0.62, 0.62, 7.7, 8.2, 0xb4b9bb);
  cil(11.7, 5.3, 0.62, 0.85, 8.2, 8.32, 0x8b9092);
  cil(11.7, 5.3, 0.85, 0.85, 8.32, 8.42, 0x777c7e);
  cil(11.7, 5.3, 0.85, 0.05, 8.42, 8.6, 0x9da2a4);

  // ground floor dining room behind the terrace
  pano('frente', 7.1, 13, 0.1, 3.1, 2.77, 'liso', 0x6e2a24);
  rejilla(7.3, 12.9, 0.5, 2.6, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 2.76, {vidrio: 0x3b3a38, marco: 0xc79a2b, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  // glazed terrace
  caja(7.1, 13, 0, 0.1, 0.35, 2.8, 'concreto', 0x55504c);
  caja(7.08, 7.18, 0, 1.4, 0.4, 2.8, 'liso', 0xb23029);
  for (let i = 0; i < 5; i++) {
    const a = 7.2 + i * 1.15;
    caja(a + 0.03, a + 1.12, 0.1, 2.15, 0.43, 0.46, 'vidrio', 0x5a6062);
    caja(a - 0.03, a + 0.03, 0.1, 2.25, 0.4, 0.49, 'metal', 0xa5a9aa);
  }
  caja(12.92, 12.98, 0.1, 2.25, 0.4, 0.49, 'metal', 0xa5a9aa);
  for (const x of [7.15, 10.05, 12.9]) caja(x - 0.05, x + 0.05, 0, 3.0, 0.32, 0.42, 'metal', 0xb9bcbb);
  ovalo(8.2, 1.45, 0.34, 0.34, 0.415, 0x2b2220);
  aviso('frente', 7.95, 8.45, 1.32, 1.58, 0.405, 'DISTRITO', {fondo: 0x2b2220, tinta: 0xe0a060});
  // awning
  cuad([7.0, 2.98, 0.2], [13.9, 2.98, 0.2], [13.9, 3.85, 2.8], [7.0, 3.85, 2.8], 'liso', 0xd0b468);
  inclinado(7.0, 8.1, 3.02, 0.2, 3.89, 2.8, 'metal', 0xa9adae);
  inclinado(10.6, 11.3, 3.02, 0.2, 3.89, 2.8, 'metal', 0xa9adae);
  inclinado(13.2, 13.9, 3.02, 0.2, 3.89, 2.8, 'metal', 0x9a9c94);
  for (let x = 8.6; x < 13; x += 0.6) inclinado(x, x + 0.03, 3.0, 0.2, 3.87, 2.8, 'liso', 0xa98f4c);
  caja(7.0, 13.9, 2.86, 3.0, 0.2, 0.28, 'metal', 0xcfcabb);

  // ---------- FENCED YARD ----------
  caja(13, 16.8, 0, 2.75, 1.2, 1.28, 'metal', 0xb9bcc0);
  caja(13, 13.1, 0, 2.95, 0.4, 2.8, 'metal', 0xbfc1c0);
  for (let x = 13.55; x < 16.8; x += 0.2) caja(x, x + 0.03, 0.15, 2.8, 1.13, 1.17, 'metal', GRIS);
  for (const x of [13.45, 14.5, 15.6, 16.7]) caja(x, x + 0.1, 0, 2.9, 1.08, 1.2, 'metal', GRIS);
  for (const y of [0.15, 1.0, 2.7]) caja(13.45, 16.8, y, y + 0.07, 1.1, 1.2, 'metal', GRIS);
  caja(13, 16.9, 2.75, 2.95, 1.2, 1.3, 'metal', 0x4a4f55);
  cuad([13, 2.96, 1.05], [17.2, 2.96, 1.05], [17.2, 3.45, 4.6], [13, 3.45, 4.6], 'metal', 0x6d6f72);
  for (let x = 13.05; x < 17.1; x += 0.24) inclinado(x, x + 0.11, 3.0, 1.05, 3.49, 4.6, 'metal', 0x8b8d90);
  caja(16.8, 16.9, 0, 3.0, 1.2, 4.6, 'metal', 0xb0b1ad);
  // staircase up to the white house
  for (let i = 0; i < 12; i++) caja(16.9, 19, 0, 0.27 * (i + 1), 1.6 + i * 0.22, 4.6, 'concreto', i % 2 ? 0x5b5750 : 0x6b665e);
  // stair gate
  for (let x = 16.98; x < 18.9; x += 0.17) caja(x, x + 0.03, 0.05, 3.0, 1.2, 1.24, 'metal', GRIS);
  for (const y of [0.05, 1.1, 2.2, 2.95]) caja(16.8, 19, y, y + 0.08, 1.18, 1.26, 'metal', GRIS);
  caja(18.88, 19.12, 0, 3.2, 1.1, 1.32, 'metal', GRIS);
  // small gate with the blue graffiti
  caja(19.12, 20.7, 0, 1.6, 1.2, 1.3, 'liso', 0xc9cbca);
  for (let x = 19.2; x < 20.6; x += 0.14) caja(x, x + 0.025, 1.6, 3.0, 1.22, 1.26, 'metal', 0x34383c);
  caja(19.12, 20.7, 2.95, 3.1, 1.2, 1.3, 'metal', GRIS);
  caja(20.1, 20.55, 1.7, 2.4, 1.19, 1.28, 'metal', 0x4f555c);
  caja(20.6, 20.75, 0, 3.4, 1.2, 2.5, 'metal', 0x8a8d90);
  caja(19, 20.75, 3.1, 3.22, 1.15, 4.6, 'metal', 0x3c3c3c);
  poli([[19.9, 0.15], [20.25, 0.45], [20.45, 0.85], [20.5, 1.2], [20.3, 1.45], [20.1, 1.3], [19.9, 1.45], [19.6, 1.45], [19.35, 1.2], [19.4, 0.7]], 19.9, 0.85, 1.185, 0x1c2c40);
  poli([[19.9, 0.23], [20.2, 0.5], [20.38, 0.85], [20.42, 1.18], [20.28, 1.36], [20.1, 1.2], [19.88, 1.37], [19.62, 1.37], [19.43, 1.15], [19.47, 0.72]], 19.9, 0.85, 1.175, 0x6db4dc);
  cuad([19.55, 1.0, 1.165], [19.6, 1.08, 1.165], [19.9, 0.88, 1.165], [19.85, 0.8, 1.165], 'liso', 0x1c2c40);
  cuad([19.95, 0.88, 1.165], [20.0, 0.8, 1.165], [20.3, 1.0, 1.165], [20.25, 1.08, 1.165], 'liso', 0x1c2c40);
  cuad([19.72, 0.5, 1.165], [19.72, 0.55, 1.165], [20.08, 0.6, 1.165], [20.08, 0.55, 1.165], 'liso', 0x1c2c40);

  // ---------- WHITE HOUSE ----------
  caja(14.8, 20.7, 0, 5.25, 4.6, 15.5, 'concreto', 0xc4c4bf);
  // arched window
  poli([[15.75, 3.6], [17.95, 3.6], [17.95, 4.45], [17.6, 4.85], [16.1, 4.85], [15.75, 4.45]], 16.85, 4.1, 4.57, 0x4a3026);
  ventana('frente', 15.9, 17.8, 3.68, 4.42, 4.55, {vidrio: 0x3c3634, marco: 0x5a3a2c, nx: 3});
  ventana('frente', 16.2, 17.5, 4.44, 4.75, 4.55, {vidrio: 0x3c3634, marco: 0x5a3a2c, nx: 2, grosor: 0.05});
  // tiled roof under the deck
  cuad([14.85, 5.2, 4.0], [19.1, 5.2, 4.0], [19.1, 6.1, 7.2], [14.85, 6.1, 7.2], 'liso', 0x5e4038);
  for (let x = 14.9; x < 19; x += 0.27) inclinado(x, x + 0.13, 5.24, 4.0, 6.14, 7.2, 'liso', 0x7a5548);
  caja(14.85, 19.1, 5.1, 5.2, 4.0, 4.6, 'liso', 0x3b2c27);
  caja(14.8, 20.7, 5.25, 6.2, 7.2, 15.5, 'liso', 0x3a3532);
  // barred door
  caja(19.0, 20.6, 3.22, 5.15, 4.52, 4.6, 'liso', 0x1d1b1b);
  for (let i = 0; i < 6; i++) {
    const a = 19.05 + i * 0.25;
    caja(a, a + 0.03, 3.22, 5.1, 4.46, 4.52, 'metal', 0x4a4744);
  }
  for (let y = 3.5; y < 5; y += 0.35) caja(19.0, 20.6, y, y + 0.03, 4.46, 4.52, 'metal', 0x4a4744);
  caja(19.0, 20.7, 5.15, 5.4, 4.4, 4.6, 'concreto', 0x8b877e);
  baranda('frente', 17.9, 19.0, 3.24, 4.45, {alto: 0.65, color: 0xb8b2a0, cada: 0.12});

  // ---------- GRAFFITI BUILDING ----------
  caja(20.7, 26.7, 0, 6.2, 2.5, 15.5, 'concreto', 0x77746f);
  caja(22.95, 26.7, 0, 6.2, 15.5, 20.9, 'concreto', 0x8a867e);
  techo(22.95, 26.7, 15.5, 20.9, 6.22, 'concreto', 0x6d6b67);
  // black gates
  pano('frente', 20.75, 26.7, 0.05, 3.3, 2.47, 'metal', NEGRO);
  for (const x of [20.75, 22.9, 25.1, 26.55]) caja(x, x + 0.06, 0, 3.3, 2.42, 2.5, 'metal', 0x35373a);
  caja(20.75, 26.7, 2.35, 2.41, 2.43, 2.5, 'metal', 0x35373a);
  caja(20.7, 26.7, 3.3, 3.42, 2.36, 2.55, 'metal', 0x8a8b88);
  // dog mural
  const zg = 2.415;
  poli([[21.0, 0.35], [21.35, 0.1], [22.35, 0.1], [22.75, 0.35], [22.7, 1.4], [22.45, 2.3], [22.25, 3.2], [22.0, 2.75], [21.7, 2.75], [21.45, 3.2], [21.25, 2.3], [21.02, 1.4]], 21.87, 1.5, zg, 0xd58a90);
  poli([[21.07, 0.42], [21.4, 0.18], [22.3, 0.18], [22.67, 0.42], [22.62, 1.4], [22.38, 2.3], [22.23, 3.05], [22.0, 2.65], [21.7, 2.65], [21.47, 3.05], [21.32, 2.3], [21.1, 1.4]], 21.87, 1.5, zg - 0.01, 0x17181d);
  poli([[21.2, 0.6], [21.5, 0.4], [21.55, 1.3], [21.8, 1.9], [21.95, 1.9], [22.2, 1.3], [22.25, 0.4], [22.55, 0.6], [22.48, 1.5], [22.2, 2.45], [21.55, 2.45], [21.25, 1.5]], 21.87, 2.1, zg - 0.02, 0xc3c5c8);
  poli([[21.6, 0.75], [22.14, 0.75], [22.2, 1.2], [22.0, 1.6], [21.74, 1.6], [21.54, 1.2]], 21.87, 1.15, zg - 0.03, 0xc3c5c8);
  ovalo(21.87, 1.32, 0.13, 0.09, zg - 0.04, 0x17181d, 8);
  for (const s of [-1, 1]) {
    cuad([21.87 + s * 0.12, 1.75, zg - 0.04], [21.87 + s * 0.35, 1.9, zg - 0.04], [21.87 + s * 0.35, 1.8, zg - 0.04], [21.87 + s * 0.15, 1.65, zg - 0.04], 'liso', 0x17181d);
    cuad([21.87 + s * 0.22, 0.95, zg - 0.04], [21.87 + s * 0.08, 0.95, zg - 0.04], [21.87 + s * 0.12, 0.7, zg - 0.04], [21.87 + s * 0.16, 0.7, zg - 0.04], 'liso', 0xf0f0ec);
    cuad([21.87 + s * 0.38, 2.9, zg - 0.04], [21.87 + s * 0.45, 2.4, zg - 0.04], [21.87 + s * 0.3, 2.3, zg - 0.04], [21.87 + s * 0.28, 2.6, zg - 0.04], 'liso', 0xc3c5c8);
  }
  // walrus mural
  poli([[23.55, 1.3], [23.9, 0.85], [24.4, 0.65], [24.9, 0.85], [25.25, 1.3], [25.25, 2.1], [25.1, 2.75], [25.0, 3.22], [24.7, 2.9], [24.1, 2.9], [23.8, 3.22], [23.65, 2.75], [23.55, 2.1], [23.5, 1.7]], 24.4, 1.8, zg, 0xd58a90);
  poli([[23.62, 1.35], [23.95, 0.93], [24.4, 0.74], [24.85, 0.93], [25.18, 1.35], [25.18, 2.1], [25.03, 2.72], [24.95, 3.08], [24.7, 2.82], [24.1, 2.82], [23.85, 3.08], [23.72, 2.72], [23.62, 2.1], [23.58, 1.7]], 24.4, 1.8, zg - 0.01, 0x17181d);
  ovalo(24.4, 2.35, 0.62, 0.4, zg - 0.02, 0xc3c5c8);
  ovalo(24.08, 1.5, 0.37, 0.3, zg - 0.02, 0xc3c5c8);
  ovalo(24.72, 1.5, 0.37, 0.3, zg - 0.02, 0xc3c5c8);
  ovalo(24.4, 1.72, 0.17, 0.11, zg - 0.03, 0x17181d, 8);
  aviso('frente', 24.05, 24.75, 1.98, 2.28, zg - 0.04, 'AMA', {fondo: 0x3b3f8f, tinta: 0xf2f2f2});
  for (const s of [-1, 1]) {
    cuad([24.4 + s * 0.12, 1.28, zg - 0.03], [24.4 + s * 0.3, 1.28, zg - 0.03], [24.4 + s * 0.24, 0.85, zg - 0.03], [24.4 + s * 0.16, 0.85, zg - 0.03], 'liso', 0xf0f0ec);
    for (let k = 0; k < 3; k++) ovalo(24.4 + s * (0.25 + k * 0.1), 1.55 - (k % 2) * 0.1, 0.025, 0.025, zg - 0.03, 0x17181d, 6);
  }
  estrella(22.6, 2.72, 0.33, zg - 0.03);
  estrella(20.98, 1.25, 0.24, zg - 0.03);
  estrella(23.4, 2.98, 0.22, zg - 0.03);
  estrella(25.25, 1.05, 0.26, zg - 0.03);
  // white tags on the right gate
  for (let i = 0; i < 4; i++) {
    const y = 0.35 + i * 0.45;
    caja(25.6, 26.15, y, y + 0.05, 2.45, 2.475, 'liso', 0xb9bcbc);
    caja(25.65 + (i % 2) * 0.4, 25.71 + (i % 2) * 0.4, y, y + 0.32, 2.45, 2.475, 'liso', 0xb9bcbc);
    caja(26.28, 26.34, y, y + 0.33, 2.45, 2.475, 'liso', 0xb9bcbc);
  }
  aviso('frente', 25.35, 26.3, 2.5, 2.85, 2.44, 'Solta', {fondo: 0x222224, tinta: 0xc9cccc});

  // corrugated sheet and dark panels of the second storey
  caja(20.7, 26.7, 3.42, 4.4, 2.44, 2.5, 'metal', 0x9b988c);
  for (let x = 20.75; x < 26.6; x += 0.17) caja(x, x + 0.07, 3.42, 4.38, 2.41, 2.45, 'metal', 0xb2afa2);
  caja(20.7, 26.7, 4.4, 6.2, 2.45, 2.5, 'metal', OSC);
  rejilla(20.75, 26.65, 4.45, 6.15, 6, 1, (a, b, c, d) => {
    caja(a, b, c, d, 2.4, 2.46, 'metal', 0x30251f);
  }, {margenX: 0.04, margenY: 0.03});
  caja(21.75, 23.7, 4.38, 4.44, 2.36, 2.46, 'metal', 0xc2c3c0);
  caja(23.72, 26.6, 4.38, 4.44, 2.36, 2.46, 'metal', 0xc2c3c0);
  caja(23.68, 23.74, 3.42, 6.2, 2.36, 2.46, 'metal', 0xb0a894);
  caja(26.0, 26.05, 3.42, 6.2, 2.35, 2.42, 'metal', 0xd0d0cc);
  // left flank of the box over the entrance
  pano('izq', 2.55, 4.6, 3.42, 6.2, 20.68, 'metal', 0x3a302b);

  // white fascia / deck slab
  caja(16.6, 26.7, 6.2, 7.1, 2.4, 15.5, 'liso', BLANCO);
  for (const x of [18.6, 20.6, 22.6, 24.6]) caja(x, x + 0.02, 6.2, 7.1, 2.385, 2.41, 'liso', 0xa9abab);
  caja(16.6, 26.7, 6.18, 6.24, 2.37, 2.42, 'metal', 0x8b8d8e);

  // third storey: metal parapet, open gallery and light roof
  caja(16.8, 26.6, 7.1, 9.15, 5.2, 15.4, 'metal', 0x33353a);
  rejilla(17.2, 26.2, 7.5, 8.8, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 5.2, {vidrio: 0x353c42, marco: GRIS, nx: 3});
  }, {margenX: 0.15, margenY: 0});
  caja(16.7, 26.65, 7.25, 7.4, 2.5, 2.66, 'metal', GRIS);
  caja(16.7, 26.65, 7.4, 8.5, 2.56, 2.62, 'metal', 0xc6c9cb);
  caja(16.7, 26.65, 8.46, 8.55, 2.5, 2.66, 'metal', GRIS);
  for (let x = 16.9; x < 26.6; x += 0.33) caja(x, x + 0.04, 7.4, 8.48, 2.51, 2.57, 'metal', 0x868c92);
  for (const x of [16.7, 26.59]) {
    caja(x, x + 0.06, 7.1, 8.5, 2.6, 5.3, 'metal', 0xb5b9bc);
    for (let z = 2.9; z < 5.2; z += 0.4) caja(x - 0.02, x + 0.08, 7.1, 8.5, z, z + 0.04, 'metal', 0x868c92);
  }
  for (const x of [16.95, 20.1, 23.2, 26.35]) {
    caja(x, x + 0.16, 7.1, 9.42, 2.42, 2.58, 'metal', GRIS);
    caja(x, x + 0.12, 9.1, 9.25, 2.5, 5.3, 'metal', 0x474c52);
  }
  for (let x = 17.3; x < 26.4; x += 0.8) caja(x, x + 0.06, 7.1, 7.27, 2.5, 2.62, 'metal', GRIS);
  // coiled razor wire
  for (let i = 0; i < 48; i++) {
    const a = 16.9 + i * 0.2, s = i % 2;
    cuad([a, s ? 8.95 : 8.52, 2.54], [a + 0.02, s ? 8.95 : 8.52, 2.54], [a + 0.22, s ? 8.52 : 8.95, 2.54], [a + 0.2, s ? 8.52 : 8.95, 2.54], 'metal', 0x7d8286);
  }
  // corrugated roof
  cuad([16.6, 9.5, 2.35], [26.72, 9.5, 2.35], [26.72, 9.16, 15.5], [16.6, 9.16, 15.5], 'metal', 0xb9b08a);
  for (let x = 16.65; x < 26.6; x += 0.25) inclinado(x, x + 0.12, 9.54, 2.35, 9.2, 15.5, 'metal', 0xcfc7a2);
  caja(16.6, 26.72, 9.4, 9.5, 2.35, 2.42, 'metal', 0x9f9778);
  for (const x of [16.62, 26.62]) cuad([x, 9.1, 5.2], [x, 9.42, 5.2], [x, 9.17, 15.4], [x, 9.1, 15.4], 'metal', 0x33353a);

  // ---------- REAR AND PARTY WALLS ----------
  rejilla(7, 14.4, 0.6, 5.8, 4, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 18.8, {vidrio: 0x46525a, marco: VERDE, nx: 2});
  }, {margenX: 0.3, margenY: 0.6});
  rejilla(23.1, 26.5, 0.4, 6, 2, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 20.9, {vidrio: 0x46525a, marco: GRIS, nx: 2});
  }, {margenX: 0.25, margenY: 0.7});
  rejilla(15.2, 20.5, 0.5, 5, 3, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15.5, {vidrio: 0x46525a, marco: 0x6b5a4c, nx: 2});
  }, {margenX: 0.3, margenY: 0.5});
  rejilla(17, 26.4, 7.4, 8.8, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15.4, {vidrio: 0x46525a, marco: GRIS, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
}
