export const medidas = { ancho: 78.7, fondo: 58.2, alto: 28.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5ab9a, BEIGE2 = 0xa59b8b, OLIVA = 0x8d8b7b, MALLA = 0x51463c, MALLA2 = 0x3a322b;
  const OSC = 0x26262a, LAMA = 0x3c3937, MARRON = 0x6a4235, BLANCO = 0xe6e7e6, GRIS = 0x74767a;
  const VID = 0x4a5a66, PIEDRA = 0x6b6b69, NEGRO = 0x1d1e20;

  // box projecting "s" metres outwards from wall plane p
  const bx = (c, a0, a1, y0, y1, p, s, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - s, p, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + s, m, col);
    else if (c === 'izq') caja(p - s, p, y0, y1, a0, a1, m, col);
    else caja(p, p + s, y0, y1, a0, a1, m, col);
  };
  const fuera = (c, p, s) => (c === 'frente' || c === 'izq') ? p - s : p + s;

  // brown metal mesh cladding
  const malla = (c, a0, a1, y0, y1, p) => {
    pano(c, a0, a1, y0, y1, fuera(c, p, 0.02), 'metal', MALLA);
    const n = Math.max(2, Math.round((a1 - a0) / 0.75));
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0 - 0.08) * i / n;
      bx(c, a, a + 0.08, y0, y1, p, 0.1, 'metal', i % 2 ? 0x65584b : MALLA2);
    }
    const k = Math.max(1, Math.round((y1 - y0) / 1.5));
    for (let j = 0; j <= k; j++) {
      const y = y0 + (y1 - y0 - 0.07) * j / k;
      bx(c, a0, a1, y, y + 0.07, p, 0.13, 'metal', MALLA2);
    }
  };

  // horizontal louvre screen
  const lamas = (c, a0, a1, y0, y1, p) => {
    const n = Math.round((y1 - y0) / 0.42);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.3) / n;
      bx(c, a0, a1, y, y + 0.16, p, 0.2, 'metal', i % 5 === 2 ? 0x57524c : LAMA);
    }
    const k = Math.round((a1 - a0) / 3);
    for (let i = 0; i <= k; i++) {
      const a = a0 + (a1 - a0 - 0.12) * i / k;
      bx(c, a, a + 0.12, y0, y1, p, 0.12, 'metal', 0x4c4742);
    }
  };

  // white perforated lattice
  const celosia = (c, a0, a1, y0, y1, p) => {
    const nx = Math.max(2, Math.round((a1 - a0) / 0.85)), ny = Math.max(2, Math.round((y1 - y0) / 0.8));
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i <= nx; i++) {
      const g = i % 4 === 0 || i === nx ? 0.16 : 0.07;
      const a = Math.min(a0 + i * dx, a1 - g);
      bx(c, a, a + g, y0, y1, p, 0.1, 'metal', BLANCO);
    }
    for (let j = 0; j <= ny; j++) {
      const g = j === 0 || j === ny ? 0.18 : 0.08;
      const y = Math.min(y0 + j * dy, y1 - g);
      bx(c, a0, a1, y, y + g, p, 0.12, 'metal', BLANCO);
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = (i * 7 + j * 11 + i * j * 3) % 5;
      const a = a0 + i * dx, y = y0 + j * dy;
      if (h < 2) pano(c, a, a + dx * 0.62, y, y + dy * 0.7, fuera(c, p, 0.05), 'metal', 0xd6d9da);
      else if (h === 3) pano(c, a + dx * 0.4, a + dx, y + dy * 0.35, y + dy, fuera(c, p, 0.05), 'metal', 0xdfe1e1);
    }
  };

  // disc on a front/back wall
  const disco = (cx, cy, r, z, col) => {
    const n = 20, q = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };

  // ================= MASSING =================
  const H = 26;
  caja(18.8, 76.7, 0, H, 3, 38, 'concreto', BEIGE);
  caja(18.8, 78.5, 4.8, H, 1.2, 3, 'concreto', BEIGE);
  caja(18.8, 32, 0, 22, 38, 50, 'concreto', BEIGE);
  caja(32, 56, 0, 16, 38, 50, 'concreto', BEIGE2);
  caja(56, 66.5, 0, 23.2, 38, 49.5, 'liso', GRIS);
  caja(66.5, 76.7, 0, 26.8, 38, 51, 'concreto', BEIGE);
  // oblique east party wall
  cuad([78.5, 0, 3], [76.75, 0, 51], [76.75, H, 51], [78.5, H, 3], 'concreto', BEIGE);
  cuad([76.6, H, 3], [78.5, H, 3], [76.75, H, 51], [76.6, H, 51], 'concreto', 0x8c877d);
  pano('frente', 76.6, 78.5, 0, 4.8, 3, 'concreto', PIEDRA);
  for (const y of [4.5, 9.2, 13.2, 17.6, 21.8])
    cuad([78.53, y, 3], [76.78, y, 51], [76.78, y + 0.12, 51], [78.53, y + 0.12, 3], 'liso', 0x8f8779);
  for (let i = 1; i < 8; i++) {
    const z = 3 + i * 6, x = 78.53 - (z - 3) * 1.75 / 48, x2 = x - 0.1 * 1.75 / 48;
    cuad([x, 0, z], [x2, 0, z + 0.1], [x2, H, z + 0.1], [x, H, z], 'liso', 0x9c9384);
  }

  // ================= MAIN FACADE =================
  // screen body, levels 2-3
  caja(18.8, 78.5, 4.8, 13.2, 0.35, 1.2, 'liso', OSC);
  cuad([18.8, 4.79, 0.1], [78.5, 4.79, 0.1], [78.5, 4.79, 3], [18.8, 4.79, 3], 'liso', 0x3b3836);
  for (let i = 0; i < 9; i++) {
    const a = 20 + i * 3.1;
    pano('frente', a, a + 2.7, 5.6, 8.5, 0.32, 'vidrio', 0x46505a);
    pano('frente', a, a + 2.7, 9.6, 12.5, 0.32, 'vidrio', 0x46505a);
  }
  lamas('frente', 19.2, 78.2, 5.2, 12.9, 0.35);
  bx('frente', 18.8, 78.5, 4.7, 5.15, 0.4, 0.35, 'metal', MARRON);
  bx('frente', 18.8, 78.5, 12.9, 13.3, 1.2, 1.15, 'metal', MARRON);
  bx('frente', 18.8, 19.25, 4.7, 13.3, 1.2, 1.15, 'metal', MARRON);
  bx('frente', 78.1, 78.5, 4.7, 13.3, 1.2, 1.15, 'metal', MARRON);

  // ATLANTIS emblem
  caja(24.2, 28.8, 6.9, 13.1, 0, 0.36, 'metal', 0xc3c5c8);
  pano('frente', 25, 28, 11.3, 11.65, -0.02, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) pano('frente', 25.25 + i * 0.75, 25.5 + i * 0.75, 7.3, 10.6, -0.02, 'liso', NEGRO);
  caja(24, 29.6, 5.5, 6.8, 0.05, 0.36, 'metal', 0x2b2a2b);
  aviso('frente', 24, 29.6, 5.5, 6.8, 0.02, 'ATLANTIS', {fondo: 0x2b2a2b, tinta: 0xe4e4e4});

  // left mesh tower (ACTION)
  caja(18.8, 25.8, 13.2, 27, 0.5, 5, 'metal', MALLA);
  malla('frente', 18.8, 25.8, 13.3, 27, 0.5);
  malla('izq', 0.5, 5, 21.6, 27, 18.8);
  malla('izq', 0.5, 1.8, 13.3, 21.6, 18.8);
  caja(19.8, 25.75, 21.7, 24.6, 0.2, 0.5, 'liso', 0x3e444c);
  aviso('frente', 19.8, 25.75, 21.7, 24.6, 0.17, 'ACTION', {fondo: 0x3e444c, tinta: 0xffffff});

  // beige wall between towers
  ventana('frente', 26.2, 31.8, 13.7, 15.9, 1.2, {vidrio: VID, marco: 0x55585a, nx: 5, ny: 1});
  for (const a of [32.8, 35]) {
    pano('frente', a, a + 1, 14.5, 15.2, 1.17, 'metal', 0x3a3a38);
    pano('frente', a, a + 1, 13.6, 14.2, 1.17, 'metal', 0x3a3a38);
  }
  bx('frente', 25.8, 37, 18.3, 18.5, 1.2, 0.08, 'concreto', 0x8f8678);
  for (const a of [29.5, 33.2]) bx('frente', a, a + 0.07, 16.2, 25.4, 1.2, 0.03, 'liso', 0x968d7f);

  // Jumbo bay
  caja(37, 51, 13.2, 21.5, 0.6, 1.2, 'metal', MALLA);
  malla('frente', 37, 51, 13.3, 21.5, 0.6);
  caja(36.6, 51.6, 21.5, 24.3, 0.25, 1.2, 'concreto', BEIGE);
  cuad([36.6, 21.49, 0.25], [51.6, 21.49, 0.25], [51.6, 21.49, 1.2], [36.6, 21.49, 1.2], 'concreto', 0x8b8274);
  bx('frente', 50.9, 51.6, 19, 21.5, 1.2, 0.95, 'concreto', BEIGE);
  caja(37, 51.4, 24.3, 27, 0.8, 5, 'metal', MALLA);
  malla('frente', 37, 51.4, 24.3, 27, 0.8);
  caja(43.8, 45.2, 17.4, 18.6, 0.35, 0.6, 'metal', 0x888888);
  disco(44.5, 18, 2.45, 0.42, 0xf2f4ee);
  disco(46.3, 19.7, 0.6, 0.4, 0x63b745);
  disco(44.5, 18, 2.2, 0.38, 0x63b745);
  aviso('frente', 42.75, 46.25, 17.7, 18.9, 0.33, 'JUMBO', {fondo: 0x63b745, tinta: 0xffffff});
  aviso('frente', 43.3, 45.7, 16.8, 17.4, 0.33, 'cencosud', {fondo: 0x63b745, tinta: 0xffffff});

  // two ribbon windows
  for (const y of [13.6, 17]) {
    rejilla(51.3, 67.8, y, y + 2.1, 4, 1, (a0, a1, y0, y1) =>
      ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: VID, marco: 0x3b3e40, nx: 3, ny: 1}), {margenX: 0.04, margenY: 0});
    bx('frente', 51.2, 67.9, y - 0.18, y, 1.2, 0.16, 'concreto', 0xc0b7a6);
  }
  for (const a of [56.5, 62]) bx('frente', a, a + 0.07, 19.6, 25.4, 1.2, 0.03, 'liso', 0x968d7f);
  bx('frente', 51.6, 68, 21.4, 21.55, 1.2, 0.06, 'concreto', 0x968d7f);

  // Cinemark tower
  caja(68, 78.5, 13.2, 25.4, 0.5, 1.2, 'metal', MALLA);
  malla('frente', 68, 78.5, 13.3, 25.4, 0.5);
  caja(70, 78, 20.2, 24.8, 0.2, 0.5, 'liso', 0x2c3240);
  aviso('frente', 70, 78, 23.2, 24.8, 0.17, 'CINEMARK', {fondo: 0x2c3240, tinta: 0xe0413c});
  aviso('frente', 70, 78, 21.7, 23, 0.17, 'Seratta', {fondo: 0x2c3240, tinta: 0xffffff});
  aviso('frente', 70, 78, 20.3, 21.5, 0.17, 'Casaideas', {fondo: 0x2c3240, tinta: 0xe0413c});

  // cornice
  caja(25.8, 37, 25.5, 26.4, 0.95, 1.6, 'concreto', 0x9d9485);
  caja(51.4, 78.5, 25.4, 26.4, 0.9, 1.6, 'concreto', 0x9d9485);

  // ground floor, recessed
  pano('frente', 18.8, 78.5, 0, 4.8, 2.97, 'concreto', PIEDRA);
  bx('frente', 18.8, 78.5, 0, 0.3, 3, 0.35, 'concreto', 0x55554f);
  for (let i = 0; i <= 10; i++) {
    const a = 18.8 + i * 5.9;
    caja(a, a + 0.7, 0, 4.8, 1.2, 1.9, 'concreto', 0x5d5d5b);
  }
  const rot = ['ATLANTIS', 'CAFE', 'DOLLARCITY', '', 'JUMBO', '', 'SERATTA', 'CINEMARK', '', 'CASAIDEAS'];
  for (let i = 0; i < 10; i++) {
    const a = 19.7 + i * 5.9;
    if (i === 3 || i === 5) {
      caja(a + 0.4, a + 2.5, 0.8, 3.5, 2.85, 2.97, 'metal', 0x4b5257);
      pano('frente', a + 0.55, a + 2.35, 0.95, 3.35, 2.83, 'liso', i === 3 ? 0x9fc2d4 : 0xc9b8a4);
      bx('frente', a + 3.1, a + 4.8, 0.3, 3.3, 2.97, 0.08, 'metal', 0x2c2c2e);
    } else {
      ventana('frente', a, a + 5, 0.3, 3.7, 2.97, {vidrio: 0x3d4a52, marco: 0x2b2c2e, nx: i % 2 ? 3 : 4, ny: 1});
      caja(a, a + 5, 3.8, 4.6, 2.7, 2.97, 'metal', NEGRO);
      aviso('frente', a, a + 5, 3.8, 4.6, 2.67, rot[i] || 'ATLANTIS', {fondo: i === 4 ? 0x4f9b39 : NEGRO, tinta: 0xf0f0ee});
    }
  }

  // ================= WEST SIDE =================
  pano('izq', 3, 13.4, 0, 9.8, 18.77, 'concreto', OLIVA);
  pano('izq', 28.2, 50, 0, 8.2, 18.77, 'concreto', OLIVA);
  pano('izq', 1.2, 3, 4.8, 9.8, 18.77, 'concreto', OLIVA);
  for (const y of [4.5, 13.5, 17.8, 22]) {
    bx('izq', 1.2, 17, y, y + 0.14, 18.8, 0.07, 'concreto', 0x91887a);
    if (y < 21) bx('izq', 28.2, 50, y, y + 0.14, 18.8, 0.07, 'concreto', 0x91887a);
  }
  bx('izq', 28.2, 38, 25, 25.4, 18.8, 0.18, 'concreto', 0x9d9485);
  for (const z of [6, 10, 31, 34.5, 41, 45.5]) bx('izq', z, z + 0.08, 0, 21, 18.8, 0.04, 'liso', 0x978e80);
  malla('izq', 38, 50, 19.2, 22, 18.8);
  for (const z of [44.6, 47]) ventana('izq', z, z + 1.6, 18.3, 19, 18.8, {vidrio: 0x2f383e, marco: 0x55534e, nx: 2});

  // west wing
  caja(3.2, 13, 0, 23, 13.6, 28.1, 'concreto', BEIGE);
  caja(1.3, 3.2, 0, 17.5, 13.7, 28.1, 'concreto', BEIGE2);
  caja(13, 18.8, 0, 22, 17, 28.1, 'concreto', 0x8c8b80);
  caja(13, 18.8, 0, 7.2, 13.6, 17, 'concreto', OLIVA);
  pano('frente', 3.2, 13, 0, 9.8, 13.57, 'concreto', OLIVA);
  pano('frente', 1.3, 3.2, 0, 9.8, 13.67, 'concreto', OLIVA);
  bx('frente', 1.3, 18.8, 5.4, 5.6, 13.6, 0.12, 'concreto', 0x77766a);
  for (const y of [9.8, 14.6, 19.6]) bx('frente', 3.2, 13, y, y + 0.12, 13.6, 0.06, 'concreto', 0x91887a);
  for (const a of [5.2, 11.6]) bx('frente', a, a + 0.08, 9.8, 23, 13.6, 0.04, 'liso', 0x978e80);
  for (const a of [4.2, 8.5, 12.3]) bx('frente', a, a + 0.3, 5, 5.4, 13.6, 0.25, 'metal', 0x55564f);
  // stair-notch windows
  ventana('frente', 13.5, 16.4, 8, 9.8, 17, {vidrio: 0x8fa3a5, marco: 0x9a9a90, nx: 5, ny: 4});
  ventana('frente', 13.5, 16.4, 11.6, 14, 17, {vidrio: 0x35434a, marco: 0x3f4142, nx: 3, ny: 1});
  ventana('frente', 13.5, 16.4, 16, 17.8, 17, {vidrio: 0x8698a0, marco: 0x9a9a90, nx: 2, ny: 1});
  bx('frente', 13, 18.8, 20.8, 22.2, 17, 0.4, 'metal', 0x8a8d8e);
  bx('frente', 17.9, 18.1, 7.2, 20.8, 17, 0.18, 'metal', 0x9b9c98);
  // wing pitched metal roof
  caja(2.9, 13.3, 22.8, 23.15, 13.5, 28.2, 'metal', 0x7d8184);
  inclinado(2.9, 13.3, 23.15, 13.5, 24.8, 20.8, 'metal', 0x8b9093);
  cuad([2.9, 23.15, 28.2], [13.3, 23.15, 28.2], [13.3, 24.8, 20.8], [2.9, 24.8, 20.8], 'metal', 0x8b9093);
  for (const x of [2.9, 13.3])
    cuad([x, 23.15, 13.5], [x, 23.15, 20.8], [x, 23.15, 28.2], [x, 24.8, 20.8], 'metal', 0x9a9d9e);
  // wing west and north faces
  for (const y of [18.7, 20.9]) ventana('izq', 15, 26.6, y, y + 1.6, 3.2, {vidrio: VID, marco: 0x3b3e40, nx: 8, ny: 1});
  for (const y of [5.5, 9.8, 14.2]) {
    bx('izq', 13.7, 28.1, y, y + 0.12, 1.3, 0.05, 'concreto', 0x91887a);
    bx('fondo', 1.3, 18.8, y, y + 0.12, 28.1, 0.06, 'concreto', 0x91887a);
  }
  for (const y of [7, 11.4]) ventana('izq', 17, 25, y, y + 1.6, 1.3, {vidrio: VID, marco: 0x3b3e40, nx: 5, ny: 1});
  bx('fondo', 3.2, 18.8, 18.8, 18.92, 28.1, 0.06, 'concreto', 0x91887a);

  // ================= REAR STREET FACADE =================
  caja(22.5, 76.7, 4.8, 13, 49.5, 52.1, 'liso', OSC);
  cuad([18.9, 4.79, 50], [76.7, 4.79, 50], [76.7, 4.79, 52.3], [18.9, 4.79, 52.3], 'liso', 0x35302d);
  for (let i = 0; i < 11; i++) {
    pano('fondo', 23 + i * 3, 25.6 + i * 3, 5.6, 8.4, 52.13, 'vidrio', 0x3d464e);
    pano('fondo', 23 + i * 3, 25.6 + i * 3, 9.4, 12.2, 52.13, 'vidrio', 0x3d464e);
  }
  lamas('fondo', 22.6, 56.5, 5.1, 12.8, 52.1);
  bx('fondo', 22.5, 76.7, 4.6, 5, 52.1, 0.3, 'metal', MARRON);
  bx('fondo', 22.5, 76.7, 12.8, 13.15, 52.1, 0.3, 'metal', 0x4b4644);
  bx('der', 51, 52.4, 4.6, 13.1, 76.35, 0.4, 'metal', MARRON);
  // beige rounded west end with white panel
  caja(18.8, 22.5, 0, 13.4, 50, 51.4, 'concreto', BEIGE);
  cuad([22.5, 0, 52.3], [20.3, 0, 52], [20.3, 13.4, 52], [22.5, 13.4, 52.3], 'concreto', BEIGE);
  cuad([20.3, 0, 52], [18.8, 0, 51.4], [18.8, 13.4, 51.4], [20.3, 13.4, 52], 'concreto', BEIGE);
  cuad([22.5, 13.4, 52.3], [20.3, 13.4, 52], [18.8, 13.4, 51.4], [22.5, 13.4, 51.4], 'concreto', BEIGE2);
  pano('der', 51.4, 52.3, 0, 13.4, 22.5, 'concreto', BEIGE);
  caja(23.2, 25.8, 6, 12.4, 52.1, 52.42, 'metal', 0xe2e3e4);

  // billboard
  caja(56.8, 76.3, 4.9, 13.3, 52.1, 52.9, 'liso', 0x34363b);
  aviso('fondo', 59, 74, 9.6, 12, 52.94, 'DOOH', {fondo: 0x34363b, tinta: 0xf2f2f2});
  aviso('fondo', 61, 72, 8, 9.2, 52.94, 'Efectimedios', {fondo: 0x34363b, tinta: 0xe8e8e8});
  aviso('fondo', 60.5, 72.5, 6.2, 7.6, 52.94, '320 2858320', {fondo: 0x34363b, tinta: 0xe8e8e8});
  pano('fondo', 56.8, 76.3, 4.95, 5.2, 52.93, 'liso', 0x3c62b5);

  // white perforated screens on the terraces
  caja(22.5, 76.2, 13, 13.3, 49.5, 52, 'concreto', 0x8c8a85);
  celosia('fondo', 22.6, 74, 13.2, 16.6, 51.7);
  celosia('der', 50.9, 51.7, 13.2, 16.6, 74);
  caja(32, 66.5, 16, 16.3, 48.8, 50.4, 'concreto', 0x9a9a98);
  pano('fondo', 32, 66.5, 13.2, 16, 50.03, 'liso', 0x8f9294);
  celosia('fondo', 50, 66.5, 16.2, 19.6, 50.2);
  celosia('fondo', 32, 50, 16.2, 18.4, 50.2);
  // tall lattice box at the west end
  caja(20, 32.5, 13, 13.4, 50, 51.8, 'concreto', 0x8c8a85);
  celosia('fondo', 20, 32.5, 16.4, 20.6, 51.7);
  celosia('fondo', 20, 22.6, 13.3, 16.5, 51.7);
  celosia('izq', 50, 51.7, 13.3, 20.6, 20.1);
  celosia('der', 50, 51.7, 16.4, 20.6, 32.4);
  for (let i = 0; i <= 5; i++) caja(20 + i * 2.46, 20.12 + i * 2.46, 20.45, 20.6, 50, 51.7, 'metal', BLANCO);
  // glazed atrium roof
  inclinado(37, 50, 16, 39.5, 20, 44.2, 'vidrio', 0x9fb0b4);
  cuad([37, 16, 49], [50, 16, 49], [50, 20, 44.2], [37, 20, 44.2], 'vidrio', 0x9fb0b4);
  for (const x of [37, 50]) cuad([x, 16, 39.5], [x, 16, 44.2], [x, 16, 49], [x, 20, 44.2], 'vidrio', 0x9fb0b4);
  for (let i = 0; i <= 6; i++) {
    const x = 37 + i * 2.14;
    cuad([x, 16.05, 49.05], [x + 0.12, 16.05, 49.05], [x + 0.12, 20.05, 44.2], [x, 20.05, 44.2], 'metal', BLANCO);
  }

  // rear sign tower
  malla('fondo', 66.5, 76.7, 13.3, 26.8, 51);
  malla('der', 46.5, 51, 13.3, 26.8, 76.72);
  caja(66.7, 76.2, 16.6, 26.6, 51, 51.4, 'liso', 0x35363a);
  aviso('fondo', 67, 76, 25, 26.4, 51.44, 'CINEMARK', {fondo: 0x35363a, tinta: 0xb8323a});
  aviso('fondo', 67, 76, 23.4, 24.9, 51.44, 'Casaideas.', {fondo: 0x35363a, tinta: 0xf2f2f2});
  disco(73.9, 21.6, 1.7, 51.44, 0xf0f3ec);
  disco(73.9, 21.6, 1.55, 51.47, 0x5fb346);
  aviso('fondo', 72.7, 75.1, 21.2, 22.1, 51.5, 'JUMBO', {fondo: 0x5fb346, tinta: 0xffffff});
  aviso('fondo', 67.6, 70.6, 20.4, 22.9, 51.44, 'M', {fondo: 0x35363a, tinta: 0xf0b429});
  aviso('fondo', 68, 75.4, 18.6, 19.8, 51.44, 'Seratta', {fondo: 0x35363a, tinta: 0xf2f2f2});
  caja(66.7, 76.4, 16.6, 18.2, 51.4, 51.6, 'liso', 0x1f3b3c);
  aviso('fondo', 66.7, 76.4, 16.6, 18.2, 51.64, 'Dollarcity', {fondo: 0x1f3b3c, tinta: 0xf2d02c});

  // rear ground floor: restaurant pavilion
  caja(62, 76.2, 0, 4, 50, 55.6, 'liso', 0x4a3c36);
  caja(61.9, 76.3, 0, 0.9, 50, 55.75, 'concreto', 0x55575a);
  rejilla(62.2, 74, 1, 3.2, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 55.6, {vidrio: 0x58656a, marco: 0xd8d4cb, grosor: 0.16, nx: 2, ny: 1}), {margenX: 0.08, margenY: 0});
  ventana('izq', 52.6, 55.2, 1, 3.2, 62, {vidrio: 0x58656a, marco: 0xd8d4cb, grosor: 0.14, nx: 2});
  ventana('der', 51.5, 55.2, 1, 3.2, 76.2, {vidrio: 0x58656a, marco: 0xd8d4cb, grosor: 0.14, nx: 2});
  pano('fondo', 74.3, 75.9, 0.9, 3.2, 55.63, 'vidrio', 0x2f373b);
  caja(62, 76.2, 3.3, 4.05, 55.6, 55.8, 'metal', 0x3d2a25);
  aviso('fondo', 65.5, 71.5, 3.35, 4, 55.83, 'LA BIFERIA', {fondo: 0x3d2a25, tinta: 0xeae4d8});
  cuad([62, 4.05, 55.8], [76.2, 4.05, 55.8], [76.2, 4.8, 52.3], [62, 4.8, 52.3], 'metal', 0x8f9190);
  for (let i = 0; i < 6; i++) {
    const x = 62.6 + i * 2.6;
    cuad([x, 4.1, 55.4], [x + 0.14, 4.1, 55.4], [x + 0.14, 5.6, 52.9], [x, 5.6, 52.9], 'metal', 0xc3c5c6);
  }
  // rear entrance and shopfronts
  for (let i = 0; i < 6; i++) {
    const a = 23.2 + i * 6.3;
    ventana('fondo', a, a + 5.5, 0.6, 3.8, 50, {vidrio: 0x3f4b52, marco: 0x2c2d2f, nx: 4, ny: 1});
    caja(a + 5.7, a + 6.2, 0, 4.8, 51.3, 51.8, 'concreto', 0x5d5d5b);
  }
  bx('fondo', 22.5, 62, 3.9, 4.8, 50, 0.4, 'metal', 0x3a3431);
  for (let i = 0; i < 4; i++) caja(42, 61.9, 0, 0.6 - i * 0.15, 50, 51 + i * 0.4, 'concreto', 0x85827b);
  aviso('fondo', 48.5, 54, 4, 4.7, 50.43, 'ATLANTIS', {fondo: 0x3a3431, tinta: 0xe6e6e6});

  // ================= ROOF =================
  techo(19.2, 76.3, 5.2, 37.6, 26.03, 'concreto', 0x85837d);
  techo(19.2, 31.6, 38.3, 49.6, 22.03, 'concreto', 0x85837d);
  techo(56.3, 66.2, 38.3, 49.2, 23.23, 'metal', 0x7f8387);
  caja(18.8, 19.2, 26, 26.6, 5, 38, 'concreto', 0x9d9485);
  caja(76.3, 76.7, 26, 26.6, 3, 38, 'concreto', 0x9d9485);
  caja(19.2, 76.3, 26, 26.6, 37.6, 38, 'concreto', 0x9d9485);
  caja(66.5, 76.7, 26.8, 27.1, 50.7, 51, 'metal', MALLA2);
  caja(28, 36, 26, 28, 20, 28, 'concreto', 0xa39a8b);
  caja(56, 65, 26, 27.8, 22, 30, 'metal', 0x9a9d9e);
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 2.8;
    caja(x, x + 2, 26, 27.5, 14, 16.4, 'metal', 0xb3b6b7);
    caja(x + 0.4, x + 1.6, 27.5, 27.75, 14.6, 15.8, 'metal', 0x4a4c4e);
  }
  for (let i = 0; i < 3; i++) {
    caja(19.5, 19.9, 26, 28, 9 + i * 0.8, 9.4 + i * 0.8, 'metal', 0x8d9092);
    caja(19.35, 20.05, 28, 28.35, 8.9 + i * 0.8, 9.5 + i * 0.8, 'metal', 0x34363a);
  }
}
