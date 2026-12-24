export const medidas = { ancho: 44.0, fondo: 5.7, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc9363b, GRIS = 0x33393f, BLANCO = 0xe6e6e4, PLAFON = 0xbdb6a8;
  const METAL = 0xa9adb0, MURO = 0xc9cac8, OSCURO = 0x24262a, BRONCE = 0x4a443e;
  const S = 4.95, F = 6.05, T = 6.3; // canopy soffit, top of red fascia, top of cap
  // rear line of the lot
  const L = x => x <= 14 ? 5.7 - 0.1 * x / 14 : 5.6 - 3 * (x - 14) / 28.4;

  // ---------- CANOPY ----------
  const plancha = (y, mat, col) => {
    cuad([0, y, 0], [14, y, 0], [14, y, 5.6], [0, y, 5.7], mat, col);
    cuad([14, y, 0], [42.4, y, 0], [42.4, y, 2.6], [14, y, 5.6], mat, col);
    cuad([42.4, y, 0], [44, y, 0], [43.7, y, 1.1], [42.4, y, 2.6], mat, col);
  };
  plancha(S, 'metal', PLAFON);
  plancha(6.14, 'metal', 0x777b7d);
  const borde = [[0, 0], [44, 0], [43.7, 1.1], [42.4, 2.6], [14, 5.6], [0, 5.7]];
  for (let i = 0; i < borde.length; i++) {
    const a = borde[i], b = borde[(i + 1) % borde.length];
    const extremo = i === 1 || i === 2;
    const corte = extremo ? 5.4 : F;
    cuad([a[0], S, a[1]], [b[0], S, b[1]], [b[0], corte, b[1]], [a[0], corte, a[1]], 'liso', ROJO);
    cuad([a[0], corte, a[1]], [b[0], corte, b[1]], [b[0], T, b[1]], [a[0], T, a[1]], 'liso', GRIS);
  }
  // projecting dark cap and lower trim of the front fascia
  caja(0, 43.95, F, T, -0.1, 0.1, 'metal', GRIS);
  caja(0, 43.95, S - 0.03, S + 0.04, -0.03, 0.08, 'liso', 0xd8d4ca);
  // fascia panel joints
  for (let x = 4.4; x < 43; x += 4.4) pano('frente', x, x + 0.025, S + 0.04, F, -0.012, 'liso', 0xa62c32);
  // front lettering
  aviso('frente', 0.5, 4.2, 5.13, 5.92, -0.03, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
  // round emblem with star on the right end
  {
    const n = Math.hypot(1.3, 1.5), ux = -1.3 / n, uz = 1.5 / n, nx = uz, nz = -ux;
    const P = (s, y, o) => [43.7 + ux * s - nx * 0 + nx * o, y, 1.1 + uz * s + nz * o];
    const cs = 0.95, cy = 5.82, R = 0.36;
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, b = a + Math.PI / 6, c = a + Math.PI / 3;
      const q = t => P(cs + R * Math.cos(t), cy + R * Math.sin(t), 0.015);
      cuad(P(cs, cy, 0.015), q(a), q(b), q(c), 'liso', 0xd4252c);
    }
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * 2 * Math.PI / 5, h = Math.PI / 5;
      const q = (t, r) => P(cs + r * Math.cos(t), cy + r * Math.sin(t), 0.03);
      cuad(P(cs, cy, 0.03), q(a - h, 0.12), q(a, 0.3), q(a + h, 0.12), 'liso', 0xffffff);
    }
  }
  // soffit slats and recessed lights
  for (let x = 0.8; x < 42.4; x += 0.8) {
    const z = L(x + 0.03) - 0.06;
    cuad([x, S - 0.012, 0.1], [x + 0.03, S - 0.012, 0.1], [x + 0.03, S - 0.012, z], [x, S - 0.012, z], 'liso', 0x958f83);
  }
  for (let x = 2.2; x < 42; x += 3.6) {
    caja(x - 0.2, x + 0.2, S - 0.05, S, 0.75, 1.05, 'liso', 0xf2f0e6);
    if (L(x) > 3.6) caja(x - 0.2, x + 0.2, S - 0.05, S, 2.5, 2.8, 'liso', 0xf2f0e6);
  }

  // ---------- COLUMNS, ISLANDS, PUMPS ----------
  const columna = (cx, cz, r, y0, y1, col) => {
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', col);
    }
  };
  for (let i = 0; i < 6; i++) {
    const c = 4 + i * 7.2;
    caja(c - 0.68, c + 0.68, 0, 0.14, 0.08, 2.05, 'concreto', 0x3d464e);
    columna(c, 1.72, 0.2, 0.1, S + 0.02, METAL);
    caja(c - 0.27, c + 0.27, 0.12, 0.22, 1.45, 1.99, 'metal', 0x85898c);
    // front cabinet and bollards
    caja(c - 0.23, c + 0.23, 0.1, 1.4, 0.24, 0.5, 'metal', 0xc3c7c7);
    pano('frente', c - 0.17, c + 0.17, 1.12, 1.32, 0.23, 'liso', i < 3 ? 0x8b7a3c : 0x4d79a8);
    for (const s of [-1, 1]) {
      const b = c + s * 0.52;
      caja(b - 0.075, b + 0.075, 0.1, 1.02, 0.17, 0.32, 'liso', 0xf0f0ee);
      caja(b - 0.08, b + 0.08, 0.76, 0.84, 0.165, 0.325, 'liso', ROJO);
      caja(b - 0.08, b + 0.08, 0.9, 0.98, 0.165, 0.325, 'liso', ROJO);
    }
    if (i < 3) {
      // multi-product dispensers with red and white crown
      caja(c - 0.36, c + 0.36, 0.12, 0.95, 0.66, 1.4, 'liso', 0xb92c31);
      caja(c - 0.33, c + 0.33, 0.95, 2.05, 0.68, 1.38, 'liso', 0xdedfdd);
      caja(c - 0.17, c + 0.17, 0.95, 2.35, 0.6, 0.72, 'metal', 0xd4d6d6);
      caja(c - 0.27, c + 0.27, 2.05, 2.35, 0.75, 1.3, 'metal', 0xb8bcbd);
      caja(c - 0.52, c + 0.52, 2.3, 2.95, 0.6, 1.42, 'liso', 0xe9e9e7);
      cuad([c - 0.52, 2.3, 0.585], [c + 0.52, 2.3, 0.585], [c + 0.52, 2.88, 0.585], [c - 0.52, 2.5, 0.585], 'liso', ROJO);
      cuad([c - 0.52, 2.95, 0.6], [c + 0.52, 2.95, 0.6], [c + 0.4, 3.08, 1.0], [c - 0.4, 3.08, 1.0], 'liso', 0xe9e9e7);
      cuad([c - 0.52, 2.95, 1.42], [c + 0.52, 2.95, 1.42], [c + 0.4, 3.08, 1.0], [c - 0.4, 3.08, 1.0], 'liso', 0xe9e9e7);
      for (const s of ['izq', 'der']) {
        const d = s === 'izq' ? -1 : 1;
        aviso(s, 0.68, 1.34, 2.38, 2.86, c + d * 0.535, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
        pano(s, 0.8, 1.26, 1.55, 1.92, c + d * 0.345, 'vidrio', 0x2c3a44);
        pano(s, 0.75, 1.31, 1.02, 1.45, c + d * 0.345, 'liso', 0x35373b);
        for (let k = 0; k < 3; k++) {
          const z = 0.8 + k * 0.19, x = c + d * 0.39;
          caja(x - 0.05, x + 0.05, 1.05, 1.36, z, z + 0.08, 'liso', [0x1f1f22, 0xb92c31, 0x2e7a4a][k]);
        }
      }
    } else {
      // slim units on the islands without tall pumps
      caja(c - 0.22, c + 0.22, 0.12, 1.65, 0.85, 1.25, 'metal', 0xb3b8ba);
      caja(c - 0.26, c + 0.26, 1.65, 2.05, 0.82, 1.28, 'liso', 0x4a4f55);
      pano('frente', c - 0.2, c + 0.2, 1.71, 1.99, 0.81, 'vidrio', 0x2b3640);
      pano('frente', c - 0.13, c + 0.13, 1.5, 1.68, 1.505, 'liso', ROJO);
      if (i === 3) columna(c + 0.44, 1.65, 0.22, 0.1, 0.98, 0x234f9b);
    }
  }

  // ---------- REAR BUILDINGS (compressed in depth to stay inside the lot) ----------
  // Service workshop
  const W = 3.75;
  caja(0.3, 14, 0, 3.7, W, 5.45, 'concreto', MURO);
  caja(14, 26.2, 0, 3.7, W, 4.25, 'concreto', MURO);
  caja(0.3, 26.2, 3.05, 3.95, 2.95, 3.8, 'liso', ROJO);
  caja(0.3, 26.2, 3.95, 4.03, 2.92, 3.85, 'metal', 0xd9d9d6);
  caja(0.35, 26.15, 2.98, 3.05, 3.0, 3.8, 'metal', 0x8d8f8e);
  inclinado(0.3, 14, 4.0, 3.8, 3.7, 5.45, 'metal', 0x8b8f90);
  inclinado(14, 26.2, 4.0, 3.8, 3.7, 4.25, 'metal', 0x8b8f90);
  for (let x = 0.7; x < 26.1; x += 0.4) pano('frente', x, x + 0.025, 3.07, 3.93, 2.94, 'liso', 0xad2f35);
  for (let x = 2; x < 26; x += 2.3) caja(x, x + 0.8, 2.94, 2.99, 3.2, 3.4, 'liso', 0xfafaf2);
  // bays and piers
  for (const x of [0.3, 5.1, 10, 15, 20.6, 25.95]) caja(x, x + 0.22, 0, 3.0, W - 0.14, W + 0.02, 'metal', 0x73777a);
  pano('frente', 0.6, 5.0, 0, 2.6, W - 0.02, 'liso', 0xa9abaa);
  ventana('frente', 0.9, 2.1, 1.0, 2.1, W - 0.03, {vidrio: 0x34414a, marco: 0xd5d5d2, nx: 2});
  pano('frente', 5.5, 9.8, 0, 2.55, W - 0.02, 'liso', 0x4a4c4e);
  aviso('frente', 5.8, 7.8, 1.5, 2.4, W - 0.05, 'SERVICIOS', {fondo: 0x2b2224, tinta: 0xe8d9c8});
  pano('frente', 10.4, 14.8, 0, 2.55, W - 0.02, 'liso', 0x55585a);
  ventana('frente', 11.0, 12.8, 1.0, 2.2, W - 0.03, {vidrio: 0x2d373e, marco: 0x8b8e90, nx: 3});
  // cashier office
  caja(15.5, 20.2, 0, 2.6, W - 0.28, W + 0.02, 'liso', 0xe2e2df);
  aviso('frente', 15.5, 20.2, 2.15, 2.6, W - 0.3, 'TEXACO', {fondo: 0xb52f34, tinta: 0xffffff});
  ventana('frente', 15.9, 17.8, 0.95, 1.95, W - 0.28, {vidrio: 0x3a4a50, marco: 0xb9bcbc, nx: 2});
  ventana('frente', 18.6, 19.5, 0.05, 2.05, W - 0.28, {vidrio: 0x303a40, marco: 0x8b8e90});
  // grey roller shutter with anniversary banner
  pano('frente', 20.95, 25.85, 0, 2.9, W - 0.02, 'metal', 0xa5a8a8);
  for (let y = 0.2; y < 2.1; y += 0.2) pano('frente', 20.95, 25.85, y, y + 0.025, W - 0.03, 'metal', 0x858989);
  aviso('frente', 21.2, 25.5, 2.05, 2.8, W - 0.05, '120 AÑOS', {fondo: 0xe9e6e3, tinta: 0xc3343a});

  // Two-storey shop
  const Q = 2.9;
  caja(26.2, 34.6, 0, S, Q, 3.38, 'liso', BLANCO);
  // raised terrace, sloping terracotta edge
  caja(26.2, 34.6, 0, 0.45, 2.3, Q, 'ladrillo', 0xb56f5b);
  inclinado(26.2, 29.2, 0, 2.08, 0.45, 2.3, 'ladrillo', 0xc27966);
  inclinado(30.8, 34.6, 0, 2.08, 0.45, 2.3, 'ladrillo', 0xc27966);
  for (let k = 0; k < 3; k++) caja(29.2, 30.8, 0, 0.15 * (k + 1), 2.08 + k * 0.08, 2.32, 'concreto', 0x9c7c4c);
  // ground-floor shopfront
  ventana('frente', 26.55, 29.0, 0.48, 2.5, Q, {vidrio: 0x20272c, marco: OSCURO, nx: 3});
  ventana('frente', 29.2, 30.8, 0.48, 2.5, Q, {vidrio: 0x171c20, marco: 0x3a3d40, nx: 2});
  ventana('frente', 31.0, 34.3, 0.48, 2.5, Q, {vidrio: 0x20272c, marco: OSCURO, nx: 4});
  aviso('frente', 29.5, 30.5, 2.12, 2.42, Q - 0.08, 'TIENDA', {fondo: 0x3a2020, tinta: 0xf1c65a});
  // overhanging upper floor
  caja(26.2, 34.6, 2.55, 3.25, 2.45, Q, 'liso', 0xeeeeec);
  caja(26.2, 34.6, 3.25, 4.45, 2.52, Q, 'liso', 0x6c655d);
  ventana('frente', 26.3, 34.5, 3.28, 4.42, 2.52, {vidrio: BRONCE, marco: 0x3a3835, nx: 9});
  caja(26.2, 34.6, 4.43, S, 2.42, Q, 'liso', ROJO);
  ventana('izq', 2.56, 2.88, 3.3, 4.4, 26.2, {vidrio: BRONCE, marco: 0x3a3835});
  ventana('der', 2.56, 2.88, 3.3, 4.4, 34.6, {vidrio: BRONCE, marco: 0x3a3835});
  for (const x of [26.9, 31.1, 34.2]) caja(x, x + 0.2, 0.45, 2.56, 2.5, 2.7, 'liso', BLANCO);
  baranda('frente', 28.2, 29.2, 0.45, 2.36, {alto: 0.8, color: 0x25272a, cada: 0.25});
  baranda('frente', 30.8, 31.9, 0.45, 2.36, {alto: 0.8, color: 0x25272a, cada: 0.25});
  // terrace planters and benches
  for (const x of [28.0, 31.6, 33.9]) {
    caja(x - 0.16, x + 0.16, 0.43, 0.75, 2.42, 2.74, 'ladrillo', 0xa3563e);
    caja(x - 0.05, x + 0.05, 0.74, 1.1, 2.53, 2.63, 'liso', 0x5b4a35);
    caja(x - 0.2, x + 0.2, 1.05, 1.5, 2.4, 2.76, 'liso', 0x536b38);
  }
  caja(32.2, 33.3, 0.43, 0.8, 2.5, 2.75, 'liso', 0xb8a37c);
  caja(26.4, 27.4, 0.43, 0.95, 2.6, 2.75, 'liso', 0xc3a53a);

  // White service block
  caja(34.6, 36.5, 0, S, 2.7, 3.18, 'liso', 0xdcdedf);
  ventana('frente', 35.2, 36.0, 1.5, 2.3, 2.7, {vidrio: 0x3b454c, marco: 0xb5b8b9, nx: 2});
  pano('frente', 35.15, 36.05, 0, 1.3, 2.685, 'metal', 0xb9bdbe);

  // Lubrication bay
  caja(36.5, 39.7, 0, 4.35, 2.72, 2.85, 'concreto', 0x77797a);
  pano('frente', 36.8, 39.4, 0, 3.4, 2.7, 'liso', 0x1d2023);
  caja(36.5, 36.8, 0, 3.5, 2.35, 2.75, 'liso', 0xcfd1d1);
  caja(39.4, 39.7, 0, 3.5, 2.35, 2.75, 'liso', 0xa7aaab);
  caja(36.5, 39.7, 3.45, 4.2, 2.3, 2.75, 'liso', ROJO);
  aviso('frente', 36.7, 39.5, 3.55, 4.1, 2.28, 'LUBRICACION', {fondo: ROJO, tinta: 0xffffff});
  inclinado(36.5, 39.7, 4.2, 2.25, 4.4, 2.85, 'metal', 0x6f6a62);
  for (let k = 0; k < 3; k++) {
    const x = 37.2 + k * 0.65;
    pano('frente', x, x + 0.45, 1.1, 1.6, 2.685, 'vidrio', 0x56636a);
  }

  // ---------- REAR AND SIDE DETAIL ----------
  for (let k = 0; k < 4; k++) {
    const x = 1.6 + k * 3.2;
    ventana('fondo', x, x + 1.4, 2.0, 2.9, 5.45, {vidrio: 0x3a464d, marco: 0x8b8e90, nx: 2});
  }
  for (let k = 0; k < 3; k++) {
    const x = 27.2 + k * 2.4;
    ventana('fondo', x, x + 1.3, 3.3, 4.3, 3.38, {vidrio: BRONCE, marco: 0x3a3835, nx: 2, saliente: 0.03});
  }
  ventana('izq', 4.1, 5.0, 1.6, 2.5, 0.3, {vidrio: 0x3a464d, marco: 0x8b8e90});
}
