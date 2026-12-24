export const medidas = { ancho: 123.7, fondo: 47.9, alto: 9.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.6, G = 9.85;
  const NEGRO = 0x2b2c30, LAD = 0xa85a40, CREMA = 0xb9b09b, GRIS = 0x8d8c86;
  const OSC = 0x3a3836, OXIDO = 0x8a4a34, BLANCO = 0xd6d5d0, LAMINA = 0xa3a49f;

  // ---------- helpers ----------
  const disco = (cx, cy, rx, ry, p, col, mat = 'liso', a0 = 0, a1 = Math.PI * 2, n = 12) => {
    const q = i => {
      const a = a0 + (a1 - a0) * i / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), p];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, p], q(i), q(i + 1), q(i + 2), mat, col);
  };
  const poste = (x0, y0, x1, y1, z, g, col) => {
    const h = g / 2;
    const b = [[x0 - h, y0, z - h], [x0 + h, y0, z - h], [x0 + h, y0, z + h], [x0 - h, y0, z + h]];
    const t = [[x1 - h, y1, z - h], [x1 + h, y1, z - h], [x1 + h, y1, z + h], [x1 - h, y1, z + h]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(b[i], b[j], t[j], t[i], 'liso', col);
    }
  };
  const lamina = (x0, x1, y0, y1, z, col, colR, paso) => {
    caja(x0, x1, y0, y1, z, z + 0.15, 'metal', col);
    const n = Math.round((x1 - x0) / paso);
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.3) * (x1 - x0) / n;
      caja(x, x + paso * 0.35, y0, y1, z - 0.05, z, 'metal', colR);
    }
  };
  const cortina = (x0, x1, y1, z) => {
    pano('frente', x0, x1, 0, y1, z - 0.02, 'metal', 0x5e574f);
    const n = 16;
    for (let i = 0; i < n; i++) {
      const y = i * y1 / n;
      caja(x0, x1, y, y + 0.07, z - 0.05, z, 'metal', i % 2 ? 0x776e63 : 0x6b635a);
    }
  };
  // block-letter graffiti: outlined slanted shapes
  const graf = (x0, x1, y0, y1, p, borde, relleno, n) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, s = (i % 2 ? 0.22 : -0.18) * w;
      const u = (i % 3) * 0.12 * (y1 - y0), d = ((i + 1) % 3) * 0.08 * (y1 - y0);
      const l = a + 0.2 * w, r = a + 0.8 * w;
      cuad([l - 0.16 * w, y0 + d, p], [r + 0.16 * w, y0 + d, p], [r + 0.16 * w + s, y1 - u, p], [l - 0.16 * w + s, y1 - u, p], 'liso', borde);
      cuad([l, y0 + d + 0.12, p - 0.02], [r, y0 + d + 0.12, p - 0.02], [r + s, y1 - u - 0.12, p - 0.02], [l + s, y1 - u - 0.12, p - 0.02], 'liso', relleno);
      const m = (y0 + y1) / 2, c = (l + r) / 2;
      cuad([c - 0.08 * w, m - 0.4, p - 0.04], [c + 0.1 * w, m - 0.4, p - 0.04], [c + 0.1 * w + s * 0.4, m + 0.35, p - 0.04], [c - 0.08 * w + s * 0.4, m + 0.35, p - 0.04], 'liso', borde);
    }
  };
  const nave = (x0, x1, z0, zr, z1, ya, yr, franjas) => {
    const w = (x1 - x0) / franjas;
    const tonos = [0x8b8a84, 0x9b9a93, 0x7d7c77, 0xaaa99f];
    for (let i = 0; i < franjas; i++) {
      inclinado(x0 + i * w, x0 + (i + 1) * w, ya, z0, yr, zr, 'metal', tonos[(i * 7 + (i >> 1)) % 4]);
    }
    cuad([x0, yr, zr], [x1, yr, zr], [x1, ya, z1], [x0, ya, z1], 'metal', 0x85847f);
    for (const x of [x0, x1]) cuad([x, ya, z0], [x, yr, zr], [x, ya, z1], [x, ya, (z0 + z1) / 2], 'ladrillo', LAD);
    caja(x0, x1, yr - 0.12, yr + 0.08, zr - 0.35, zr + 0.35, 'metal', OSC);
  };

  // ---------- 1. White-painted brick building (left end) ----------
  caja(0.15, 16, 0, 5.1, F, 10.8, 'ladrillo', CREMA);
  techo(0.15, 16, F, 10.8, 5.11, 'concreto', 0x77756f);
  caja(0.15, 16, 5.1, 5.25, F - 0.1, F + 0.25, 'concreto', 0x6d675e);
  disco(4.5, 2.6, 1.75, 1.75, F - 0.02, 0xd0c8b4, 'ladrillo', 0, Math.PI, 12);
  disco(4.5, 2.6, 1.4, 1.4, F - 0.04, 0x39434a, 'vidrio', 0, Math.PI, 12);
  ventana('frente', 3.1, 5.9, 0.9, 2.6, F, { vidrio: 0x39434a, marco: 0x7a4a30, nx: 4, ny: 2 });
  for (let i = 0; i < 5; i++) {
    const x = 3.5 + i * 0.5, h = Math.sqrt(1.96 - (x - 4.5) * (x - 4.5));
    caja(x - 0.02, x + 0.02, 2.6, 2.6 + h, F - 0.08, F, 'metal', 0x6d4630);
  }
  graf(7, 13.2, 3.0, 4.8, F - 0.02, 0xe2e2de, 0x282b38, 4);
  pano('frente', 7.6, 15.8, 0.3, 2.7, F - 0.015, 'liso', 0x39465f);
  graf(8, 15.6, 0.4, 2.6, F - 0.03, 0xb7a559, 0x2f3c58, 5);

  // ---------- 2. Black gate with steel canopy ----------
  lamina(16, 27, 0, 4.0, F, 0x26262a, 0x34343a, 0.42);
  graf(18, 24.5, 0.5, 3.2, F - 0.07, 0x8f80b4, 0xd9d9dc, 4);
  disco(17.3, 2.8, 0.35, 0.35, F - 0.08, 0xc9cf4a);
  disco(25.4, 1.6, 0.4, 0.4, F - 0.08, 0xc9cf4a);
  caja(16, 27, 0, 4.2, 10.4, 10.7, 'ladrillo', 0x8f8476);
  const yc = z => 6.9 - (z - 0.7) * 0.1;
  cuad([14.6, yc(0.7), 0.7], [27.6, yc(0.7), 0.7], [27.6, yc(10.5), 10.5], [14.6, yc(10.5), 10.5], 'metal', 0x5f6466);
  for (let i = 0; i < 9; i++) {
    const z = 0.7 + i * 1.18;
    caja(14.6, 27.6, yc(z) - 0.22, yc(z) - 0.01, z, z + 0.1, 'metal', 0x303338);
  }
  for (const x of [16.2, 21.3, 26.4]) {
    caja(x, x + 0.45, 0, yc(1.2) - 0.1, 0.95, 1.4, 'concreto', 0x3b3d42);
    caja(x, x + 0.45, 0, yc(10.1) - 0.05, 9.8, 10.2, 'concreto', 0x3b3d42);
    cuad([x + 0.2, yc(1) - 0.35, 1], [x + 0.2, yc(1) - 0.1, 1], [x + 0.2, yc(10) - 0.1, 10], [x + 0.2, yc(10) - 0.35, 10], 'metal', 0x303338);
  }

  // ---------- 3. Long hall behind the street wall ----------
  caja(27, 68.6, 0, 6.0, 4, 10.8, 'liso', 0x3b3c40);
  nave(27, 68.6, 3.8, 8, 10.8, 6.0, 7.35, 36);
  rejilla(28, 68, 5.2, 5.85, 14, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4, { vidrio: 0x4d585e, marco: 0x2c2d30, nx: 3 });
  }, { margenX: 0.45, margenY: 0.03 });
  // rusty duct, silver duct and flues
  caja(41.6, 42.6, 6.3, 8.6, 6.1, 7.0, 'metal', 0xa8683c);
  caja(41.5, 42.7, 7.45, 7.6, 6.0, 7.1, 'metal', 0x9a958a);
  caja(41.65, 42.8, 8.6, 8.95, 5.9, 7.0, 'metal', 0x8f5532);
  caja(34.9, 35.3, 6.2, 7.9, 6.0, 6.4, 'metal', 0x9b9d9c);
  caja(34.9, 35.75, 7.9, 8.2, 5.9, 6.5, 'metal', 0x9b9d9c);
  caja(41.0, 41.18, 6.5, 8.9, 7.0, 7.18, 'metal', 0x7f8385);
  caja(41.25, 41.4, 6.5, 8.7, 7.0, 7.15, 'metal', 0x6c7072);
  for (const x of [29, 34, 38, 39, 47.5, 58, 64]) caja(x, x + 0.09, 7.2, 8.6, 7.95, 8.04, 'metal', 0x45433f);

  // ---------- 4. Street wall with roller shutters ----------
  caja(27, 54, 0, 4.7, F, 4.05, 'ladrillo', LAD);
  techo(27, 53, F, 4, 4.72, 'metal', 0x55565a);
  for (let i = 0; i < 66; i++) { // corrugated tile edge
    const x = 27 + i * 0.34;
    caja(x, x + 0.2, 4.68, 4.88, F - 0.15, F + 0.7, 'concreto', i % 3 ? 0x7c766c : 0x676159);
  }
  // white graffiti wall and light-blue panel
  pano('frente', 27, 31.6, 0, 4.4, F - 0.015, 'liso', 0xb9b7b2);
  pano('frente', 27, 31.6, 3.9, 4.4, F - 0.03, 'liso', 0xc9c1b8);
  graf(27.2, 31.4, 2.1, 3.7, F - 0.035, 0x55555c, 0xdedee0, 4);
  graf(27.2, 31.4, 0.4, 1.7, F - 0.035, 0x6da3ac, 0xb7b9b4, 5);
  pano('frente', 31.7, 33.4, 0, 4.55, F - 0.03, 'liso', 0x9fc4cf);
  disco(32.5, 2.4, 0.65, 1.1, F - 0.045, 0xc3bf94);
  disco(32.6, 2.8, 0.25, 0.25, F - 0.06, 0x2c3440);
  // shutters
  for (const [a, b] of [[34, 37.7], [40.3, 43.7]]) {
    cortina(a, b, 3.75, F);
    pano('frente', a, b, 3.75, 4.65, F - 0.02, 'concreto', 0x4a4541);
    caja(a + 0.5, b - 0.3, 3.9, 4.35, F - 0.06, F, 'concreto', 0xc4c0b8);
    caja(a - 0.1, a, 0, 4.3, F - 0.08, F, 'concreto', 0x5d5048);
    caja(b, b + 0.1, 0, 4.3, F - 0.08, F, 'concreto', 0x5d5048);
  }
  // ghost on shutter 1
  disco(36.1, 2.2, 1.45, 1.35, F - 0.07, 0x36363a);
  disco(36.1, 2.2, 1.35, 1.25, F - 0.09, 0x9a978f);
  disco(35.6, 2.5, 0.35, 0.45, F - 0.11, 0x2f2f33);
  disco(36.4, 2.6, 0.3, 0.4, F - 0.11, 0x2f2f33);
  // mask on shutter 2
  disco(42.0, 2.2, 1.3, 1.95, F - 0.07, 0x2f2f33);
  disco(42.0, 2.2, 1.18, 1.82, F - 0.09, 0xa5a29b);
  cuad([40.9, 2.75, F - 0.11], [42.0, 2.35, F - 0.11], [42.0, 2.65, F - 0.11], [40.95, 3.1, F - 0.11], 'liso', 0x242428);
  cuad([42.0, 2.35, F - 0.11], [43.1, 2.95, F - 0.11], [43.0, 3.3, F - 0.11], [42.0, 2.65, F - 0.11], 'liso', 0x242428);
  for (let i = 0; i < 4; i++) pano('frente', 41.4 + i * 0.35, 41.46 + i * 0.35, 0.9, 2.0, F - 0.11, 'liso', 0x3a3a3e);
  // mouse and skull on the brick pier
  for (const x of [38.35, 39.65]) {
    disco(x, 3.45, 0.55, 0.55, F - 0.02, 0x242428);
    disco(x, 3.45, 0.44, 0.44, F - 0.04, 0xe3dfe0);
  }
  disco(39, 2.3, 1.22, 1.2, F - 0.05, 0x242428);
  disco(39, 2.3, 1.1, 1.08, F - 0.07, 0xe3dfe0);
  disco(39.45, 1.5, 0.62, 0.75, F - 0.09, 0x2a2a2c);
  disco(39.45, 1.5, 0.52, 0.65, F - 0.11, 0xd0c88f);
  disco(39.25, 1.5, 0.15, 0.18, F - 0.13, 0x242428);
  disco(39.68, 1.5, 0.15, 0.18, F - 0.13, 0x242428);
  // blue painted sign with the yellow dog
  aviso('frente', 43.9, 46.5, 2.9, 3.75, F - 0.03, 'ACADEMIA DE', { fondo: 0x24508c, tinta: 0xf0f0ee });
  pano('frente', 43.9, 46.5, 1.3, 2.9, F - 0.03, 'liso', 0x24508c);
  disco(45.05, 2.4, 1.0, 1.05, F - 0.06, 0xa99a3c);
  disco(45.05, 2.4, 0.9, 0.95, F - 0.08, 0xded6a0);
  cuad([44.2, 3.0, F - 0.07], [44.7, 3.2, F - 0.07], [44.4, 3.7, F - 0.07], [44.25, 3.7, F - 0.07], 'liso', 0xc9ba55);
  cuad([45.4, 3.2, F - 0.07], [45.9, 3.0, F - 0.07], [45.95, 3.6, F - 0.07], [45.8, 3.65, F - 0.07], 'liso', 0xc9ba55);
  disco(44.7, 1.95, 0.6, 0.35, F - 0.1, 0xe9e4c4);
  disco(44.4, 2.1, 0.16, 0.12, F - 0.12, 0x2b2b2b);
  disco(44.85, 2.75, 0.18, 0.2, F - 0.1, 0x6f6a35);
  disco(45.35, 2.75, 0.18, 0.2, F - 0.1, 0x6f6a35);
  // blue mural on brick
  pano('frente', 43.9, 46.5, 0, 1.25, F - 0.015, 'liso', 0x55707a);
  graf(44, 46.5, 0.1, 1.2, F - 0.03, 0x2b3a46, 0x7aa0ab, 4);
  graf(46.7, 49.3, 0.3, 3.8, F - 0.02, 0x2e3a48, 0x6f98a8, 3);
  graf(46.9, 49.2, 1.2, 2.9, F - 0.07, 0x93657c, 0x4d7788, 4);

  // ---------- 5. Kiosk with corrugated awning ----------
  caja(49.4, 53, 0, 4.2, F - 0.35, F + 0.1, 'ladrillo', 0x96705c);
  const K = F - 0.35;
  for (let i = 0; i < 16; i++) {
    const x = 49.3 + i * 0.235;
    cuad([x, 4.25, -0.5], [x + 0.13, 4.4, -0.5], [x + 0.13, 4.98, F + 0.4], [x, 4.83, F + 0.4], 'concreto', 0xb5b0a4);
    cuad([x + 0.13, 4.4, -0.5], [x + 0.235, 4.25, -0.5], [x + 0.235, 4.83, F + 0.4], [x + 0.13, 4.98, F + 0.4], 'concreto', 0x8f8a80);
  }
  for (const x of [49.45, 52.85]) caja(x, x + 0.1, 4.0, 4.35, -0.45, K, 'liso', 0x5a4636);
  for (let i = 0; i < 6; i++) {
    aviso('frente', 49.55 + i * 0.56, 50.09 + i * 0.56, 3.2, 4.1, K - 0.02, 'RAA', { fondo: [0x8fb6d2, 0xc58fae, 0xa9c8dc][i % 3], tinta: 0x2a2340 });
  }
  disco(51.3, 1.75, 1.3, 1.45, K - 0.02, 0x39302d);
  disco(51.3, 1.75, 1.2, 1.35, K - 0.04, 0xc39a80);
  for (const x of [50.85, 51.75]) {
    disco(x, 2.2, 0.38, 0.3, K - 0.06, 0x39302d);
    disco(x, 2.2, 0.32, 0.24, K - 0.08, 0xd8c5b2);
    disco(x, 2.15, 0.09, 0.09, K - 0.1, 0x222222);
  }
  disco(51.3, 1.75, 0.28, 0.22, K - 0.07, 0xa97e66);
  pano('frente', 50.75, 51.85, 1.05, 1.13, K - 0.06, 'liso', 0x39302d);

  // ---------- 6. Red concrete portal ----------
  caja(49.4, 49.7, 4.6, 8.6, F, F + 0.35, 'concreto', 0x55433e);
  caja(53.2, 53.85, 0, 6.3, F - 0.1, F + 0.4, 'concreto', 0xb4b1a9);
  caja(53.2, 53.85, 6.3, 8.6, F - 0.1, F + 0.4, 'concreto', OXIDO);
  caja(49.4, 53.85, 8.25, 8.6, F - 0.05, F + 0.35, 'concreto', OXIDO);
  caja(49.4, 53.3, 6.05, 6.4, F - 0.05, F + 0.35, 'concreto', 0x8f4c38);
  for (let i = 1; i < 5; i++) caja(49.6 + i * 0.75, 49.62 + i * 0.75, 6.4, 8.3, F + 0.1, F + 0.12, 'metal', 0x6a6864);
  for (let i = 1; i < 5; i++) caja(49.6, 53.3, 6.4 + i * 0.38, 6.42 + i * 0.38, F + 0.1, F + 0.12, 'metal', 0x6a6864);
  cuad([51.6, 6.1, F + 0.1], [51.8, 6.1, F + 0.1], [53.3, 5.0, F + 0.1], [53.3, 4.8, F + 0.1], 'metal', OSC);
  caja(48.7, 48.78, 4.6, 8.6, F + 0.1, F + 0.18, 'metal', OSC);
  for (const y of [6.4, 6.9, 7.9]) caja(48.7, 49.45, y, y + 0.06, F + 0.1, F + 0.16, 'metal', OSC);
  caja(52.95, 53.3, 0, 3.6, F - 0.05, F + 0.3, 'ladrillo', 0x9a4a3b);

  // ---------- 7. Corrugated metal fence ----------
  lamina(53.85, 68.5, 0, 4.6, F, 0x999b98, LAMINA, 0.45);
  caja(53.85, 68.5, 6.1, 6.4, F + 0.05, F + 0.25, 'concreto', 0xa09f98);
  for (let i = 0; i < 32; i++) {
    const x = 54 + i * 0.46;
    caja(x, x + 0.035, 4.5, 6.75, F + 0.08, F + 0.115, 'metal', 0x55534f);
  }
  for (const x of [58.6, 63.4, 68.2]) caja(x, x + 0.3, 0, 6.4, F + 0.1, F + 0.4, 'concreto', 0xb4b1a9);
  caja(68.2, 68.55, 0, 4.6, F + 0.3, 9.9, 'ladrillo', 0x8a7566);
  disco(57.2, 3.1, 1.3, 1.0, F - 0.07, 0x2e2e2c);
  disco(57.3, 3.1, 1.1, 0.8, F - 0.09, 0xb9b13a);
  graf(56, 60, 0.7, 2.0, F - 0.07, 0x4b4d50, 0xa9aba8, 5);
  graf(61, 67, 0.7, 3.2, F - 0.07, 0x5d6166, 0xbabbb8, 5);

  // leaning timber posts and barbed wire
  const ps = [[27.5, 27.5, 8.0], [34.0, 33.9, 8.2], [38.8, 38.4, 8.6], [44.2, 44.0, 8.9], [48.74, 48.74, 8.5]];
  for (const [a, b, h] of ps) {
    poste(a, 4.6, b, h, F + 0.2, 0.15, 0x4b423b);
    poste(a + 0.35, 4.6, a, 6.2, F + 0.2, 0.09, 0x3d3631);
  }
  for (let i = 0; i < 4; i++) for (const t of [0.35, 0.7]) {
    const A = ps[i], B = ps[i + 1];
    const xa = A[0] + (A[1] - A[0]) * t, ya = 4.6 + (A[2] - 4.6) * t;
    const xb = B[0] + (B[1] - B[0]) * t, yb = 4.6 + (B[2] - 4.6) * t;
    cuad([xa, ya, F + 0.2], [xb, yb, F + 0.2], [xb, yb + 0.025, F + 0.2], [xa, ya + 0.025, F + 0.2], 'metal', 0x5c5a57);
  }

  // ---------- 8. Link between wings and rear annex ----------
  caja(68, 69.9, 0, 4.8, 9.9, 10.8, 'ladrillo', 0x8a7566);
  caja(63.95, 69.9, 0, 5.0, 12.45, 18.8, 'ladrillo', 0x94664f);
  techo(63.95, 69.9, 12.45, 18.8, 5.02, 'metal', GRIS);

  // ---------- 9. Set-back right wing: street walls ----------
  lamina(69.8, 77, 0, 4.9, G, 0x25262a, 0x37383d, 0.4);
  caja(69.8, 77, 4.85, 5.05, G - 0.03, G + 0.25, 'metal', 0x1e1f22);
  graf(70.8, 76, 0.5, 3.6, G - 0.07, 0xa34a40, 0xcfd0d2, 4);
  caja(77, 83, 0, 5.1, G, 14.1, 'concreto', 0xaaa8a2);
  for (let i = 0; i < 3; i++) caja(77, 83, 1.65 * (i + 1) - 0.08, 1.65 * (i + 1), G - 0.04, G, 'concreto', 0x7f7d78);
  graf(77.3, 82.7, 3.5, 4.75, G - 0.03, 0x4a4b50, 0xc6c6c5, 5);
  graf(77.3, 82.7, 1.8, 3.1, G - 0.03, 0x3c3d42, 0xd6d6d4, 4);
  graf(77.3, 82.7, 0.2, 1.4, G - 0.03, 0x6d6480, 0xb4b1b6, 5);
  // burnt brick wall
  caja(83, 97, 0, 5.3, G, 14.1, 'ladrillo', 0x4a3029);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) {
    const k = (i * 5 + j * 11 + i * j) % 7;
    if (k < 3) {
      const x = 83.2 + i * 0.85, y = 2.95 + j * 0.32;
      pano('frente', x, x + 0.3 + k * 0.17, y, y + 0.17, G - 0.015, 'ladrillo', k === 1 ? 0xa1624a : 0x7d4534);
    }
  }
  graf(83.4, 92.3, 0.3, 3.3, G - 0.03, 0xa9b9b8, 0x344154, 7);
  disco(94.7, 1.8, 1.7, 1.4, G - 0.03, 0x25272c);
  disco(94.7, 1.8, 1.5, 1.2, G - 0.05, 0x6f7f86);
  disco(94.9, 2.0, 0.9, 0.55, G - 0.07, 0xb3b06a);
  disco(94.5, 1.4, 0.7, 0.3, G - 0.09, 0x8a6a8d);
  techo(77, 97, G, 14.1, 5.32, 'metal', 0x5c5b58);
  // black sheet-metal gate
  lamina(97, 108, 0, 5.1, G, 0x222328, 0x313238, 0.42);
  caja(97, 97.3, 0, 6.3, G, G + 0.3, 'metal', 0x2e2f33);
  disco(99.8, 2.0, 1.3, 1.7, G - 0.07, 0xd5d6d8);
  disco(99.8, 2.0, 1.12, 1.52, G - 0.09, 0x2a2b30);
  graf(102, 107.3, 0.7, 3.8, G - 0.07, 0xd5d6d8, 0x3a3b42, 4);
  // end brick section
  caja(108, 123.6, 0, 5.0, G, 14.1, 'ladrillo', 0x9c5a43);
  techo(108, 123.6, G, 14.1, 5.02, 'metal', 0x6d6c68);
  caja(108, 123.6, 4.9, 5.1, G - 0.1, G + 0.3, 'concreto', 0x6d675e);
  for (const x of [109, 118.6]) {
    cortina(x, x + 4, 3.6, G);
    caja(x, x + 4, 3.65, 4.1, G - 0.07, G, 'concreto', 0xbdb9b1);
    graf(x + 0.2, x + 3.8, 0.5, 3.0, G - 0.07, 0x34353a, 0x9fa3a5, 3);
  }
  for (const x of [113.8, 116.2]) {
    ventana('frente', x, x + 1.8, 1.4, 3.5, G, { vidrio: 0x46535a, marco: 0x4a3a32, nx: 3, ny: 2 });
  }

  // ---------- 10. Right wing: halls ----------
  caja(69.8, 98, 0, 6.0, 14, 28.1, 'liso', 0x6d6a64);
  nave(69.8, 98, 13.8, 20.5, 28.1, 6.0, 7.7, 24);
  caja(98, 123.6, 0, 5.8, 14, 28.1, 'ladrillo', 0x8f6350);
  nave(98, 123.6, 13.8, 21, 28.1, 5.8, 7.4, 20);
  rejilla(70.5, 123, 5.3, 5.8, 16, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 14, { vidrio: 0x4d585e, marco: 0x3a3a3a, nx: 3 });
  }, { margenX: 0.5, margenY: 0.02 });
  // rusty duct and flues
  caja(75.5, 76.5, 6.2, 8.4, 16, 17, 'metal', 0xa8683c);
  caja(75.6, 77.0, 8.4, 8.85, 15.9, 17.1, 'metal', 0x8f5532);
  caja(92, 92.3, 6.5, 9.2, 18, 18.3, 'metal', 0x85898b);
  for (const x of [73, 80.5, 81.4, 86.5, 95]) caja(x, x + 0.09, 7.5, 9.0, 20.4, 20.49, 'metal', 0x45433f);

  // large pale curved-roof warehouse at the back
  const xa = 69.85, xb = 123.6, za = 28, zb = 47.35, N = 10;
  caja(xa, xb, 0, 7.0, za, zb, 'concreto', 0x9d978d);
  const yb = i => 7.0 + 2.3 * Math.sin(Math.PI * i / N);
  const zz = i => za + (zb - za) * i / N;
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 9; k++) {
      const w = (xb - xa) / 9;
      cuad([xa + k * w, yb(i), zz(i)], [xa + (k + 1) * w, yb(i), zz(i)], [xa + (k + 1) * w, yb(i + 1), zz(i + 1)], [xa + k * w, yb(i + 1), zz(i + 1)], 'metal', k % 2 ? 0xc3c7c7 : BLANCO);
    }
    for (const x of [xa, xb]) cuad([x, 7, zz(i)], [x, 7, zz(i + 1)], [x, yb(i + 1), zz(i + 1)], [x, yb(i), zz(i)], 'metal', 0xb4b6b3);
  }
  // rear and side elevations
  rejilla(xa, xb, 4.6, 6.2, 11, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, { vidrio: 0x55636a, marco: 0x55534f, nx: 4 });
  }, { margenX: 0.8, margenY: 0.05 });
  for (let i = 0; i <= 11; i++) {
    const x = xa + i * (xb - xa - 0.3) / 11;
    caja(x, x + 0.3, 0, 7, zb - 0.02, zb + 0.04, 'concreto', 0x857f76);
  }
  for (let i = 0; i < 4; i++) {
    const z = 29.5 + i * 4.5;
    ventana('der', z, z + 2.8, 4.6, 6.0, xb, { vidrio: 0x55636a, marco: 0x55534f, nx: 3 });
  }
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 6.3;
    ventana('fondo', x, x + 2.4, 3.8, 5.0, 10.8, { vidrio: 0x55636a, marco: 0x55534f, nx: 3 });
  }
}
