export const medidas = { ancho: 17.0, fondo: 9.3, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e2de, BLANCO2 = 0xd3d2ce, AZUL = 0x1f3f94, AZULOSC = 0x182c68;
  const ROJO = 0xc3202b, AMAR = 0xf2b51d, NEGRO = 0x1c1c1e, CREMA = 0xd9d0b8;
  const TEJA = 0x9a4a35, GRIS = 0x8b8c8c, VID = 0x26313a, METAL = 0xb9bcbe;

  // flat polygon helpers on the front plane
  const q = (pts, z, c) => cuad(
    [pts[0][0], pts[0][1], z], [pts[1][0], pts[1][1], z],
    [pts[2][0], pts[2][1], z], [pts[3][0], pts[3][1], z], 'liso', c);
  const disco = (cx, cy, r, z, c) => {
    const n = 20, s = Math.PI * 2 / n;
    for (let i = 0; i < n; i += 2) {
      const f = k => [cx + r * Math.cos(k * s), cy + r * Math.sin(k * s)];
      q([[cx, cy], f(i), f(i + 1), f(i + 2)], z, c);
    }
  };

  // ===== 1. DR. SIMI VOLUME (x 4.5 - 11, sloping top) =====
  const xa = 4.5, xb = 11, ya = 5.5, yb = 7.45, zb = 9.0;
  const yTop = x => ya + (yb - ya) * (x - xa) / (xb - xa);
  caja(xa, xb, 0, 5.4, 0.6, zb, 'liso', BLANCO);
  caja(xa, 5.95, 0, 5.4, 0, 0.6, 'liso', BLANCO);
  caja(9.3, xb, 0, 5.4, 0, 0.6, 'liso', BLANCO);
  caja(5.95, 9.3, 2.7, 5.4, 0, 0.6, 'liso', BLANCO);
  for (const z of [0, zb]) {
    cuad([xa, 5.4, z], [xb, 5.4, z], [xb, yb, z], [xa, ya, z], 'liso', BLANCO);
  }
  cuad([xa, 5.4, 0], [xa, 5.4, zb], [xa, ya, zb], [xa, ya, 0], 'liso', BLANCO);
  cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, zb], [xa, ya, zb], 'metal', 0x8d8f8e);
  // dark roof edge
  cuad([xa, ya - 0.09, -0.05], [xb, yb - 0.09, -0.05], [xb, yb + 0.03, -0.05], [xa, ya + 0.03, -0.05], 'liso', 0x3a3a3c);
  cuad([xa, ya + 0.03, -0.05], [xb, yb + 0.03, -0.05], [xb, yb + 0.03, 0.12], [xa, ya + 0.03, 0.12], 'liso', 0x3a3a3c);
  // roof sheet ribs
  for (let i = 1; i < 11; i++) {
    const z = i * 0.82;
    cuad([xa, ya + 0.02, z], [xb, yb + 0.02, z], [xb, yb + 0.02, z + 0.07], [xa, ya + 0.02, z + 0.07], 'metal', 0x727473);
  }

  // recessed shop entrance
  pano('frente', 5.95, 9.3, 0, 2.7, 0.58, 'liso', 0x22252c);
  ventana('frente', 6.0, 6.9, 0.08, 2.6, 0.56, {vidrio: 0x2a333b, marco: 0x55585c, nx: 1, ny: 2});
  ventana('frente', 6.9, 7.9, 0.02, 2.6, 0.56, {vidrio: 0x1b2229, marco: 0x55585c, nx: 2, ny: 1});
  ventana('frente', 7.9, 9.25, 0.08, 2.6, 0.56, {vidrio: 0x2a333b, marco: 0x55585c, nx: 3, ny: 3});
  aviso('frente', 8.75, 9.2, 0.2, 0.85, 0.47, '3x', {fondo: AZUL, tinta: 0xffc81e});
  caja(9.3, 9.42, 1.0, 2.65, -0.04, 0, 'liso', 0xe0702a);
  caja(9.2, 9.75, 0, 1.0, -0.32, 0, 'liso', AZUL);

  // blue mural at the left of the entrance
  pano('frente', 4.52, 5.9, 0, 2.75, -0.02, 'liso', 0x2c6da3);
  q([[4.52, 0], [5.9, 0], [5.9, 0.55], [4.52, 0.8]], -0.03, 0x1d4777);
  q([[5.35, 0.5], [5.75, 0.6], [5.85, 1.75], [5.5, 1.85]], -0.035, 0xd9692f);
  q([[5.42, 1.1], [5.78, 1.15], [5.8, 1.4], [5.45, 1.4]], -0.04, 0xe9dcc0);
  disco(4.95, 1.05, 0.27, -0.035, 0x86bcd8);
  disco(4.95, 1.05, 0.14, -0.04, 0xd8514a);
  aviso('frente', 4.6, 5.8, 2.05, 2.55, -0.04, 'Más que salud', {fondo: 0x2c6da3, tinta: 0xffffff});

  // blue awning
  inclinado(4.55, 9.7, 3.0, -0.95, 3.5, 0, 'liso', AZUL);
  caja(4.55, 9.7, 2.72, 3.0, -0.97, -0.93, 'liso', AZULOSC);
  aviso('frente', 5.4, 8.6, 2.75, 2.98, -0.98, 'DROGUERÍAS DEL DR. SIMI', {fondo: AZULOSC, tinta: 0xffffff});
  for (const x of [4.55, 9.7]) {
    cuad([x, 2.72, -0.95], [x, 2.72, 0], [x, 3.5, 0], [x, 3.0, -0.95], 'liso', AZULOSC);
  }

  // main white sign box, blue rim
  caja(5.62, 10.18, 3.48, 4.75, -0.3, 0, 'liso', AZUL);
  pano('frente', 5.7, 10.1, 3.55, 4.68, -0.31, 'liso', 0xf0f1f3);
  aviso('frente', 6.5, 10.0, 3.7, 4.5, -0.32, 'DROGUERÍAS DEL DR. SIMI', {fondo: 0xf0f1f3, tinta: AZUL});
  // small emblem
  disco(6.1, 4.18, 0.14, -0.32, 0xc9a36b);
  q([[6.06, 3.8], [6.14, 3.8], [6.14, 4.06], [6.06, 4.06]], -0.32, 0x4d5d78);
  q([[5.8, 4.1], [5.95, 4.1], [5.95, 4.18], [5.8, 4.18]], -0.32, 0xb5404a);
  q([[6.25, 4.1], [6.4, 4.1], [6.4, 4.18], [6.25, 4.18]], -0.32, 0xb5404a);
  // spotlights
  for (const x of [6.0, 7.2, 8.6, 9.8]) caja(x, x + 0.22, 4.75, 4.9, -0.36, -0.12, 'liso', AZULOSC);

  // lime "precio justo" sign
  caja(6.35, 9.62, 4.75, 5.42, -0.1, 0, 'liso', 0x3e4a2a);
  aviso('frente', 6.4, 8.75, 4.8, 5.37, -0.11, 'PRECIO JUSTO', {fondo: 0xb9bf2e, tinta: 0x27341f});
  pano('frente', 8.75, 9.57, 4.8, 5.37, -0.11, 'liso', 0xb9bf2e);
  disco(9.15, 5.1, 0.22, -0.12, 0x3b62a8);
  disco(9.15, 5.16, 0.12, -0.125, 0xe6c3a0);

  // round Dr. Simi medallion
  disco(7.97, 5.94, 0.54, -0.1, 0x2e3a48);
  disco(7.97, 5.94, 0.54, -0.01, 0x2e3a48);
  caja(7.65, 8.29, 5.6, 6.28, -0.09, 0, 'liso', 0x2e3a48);
  disco(7.97, 5.94, 0.48, -0.11, 0xe9e2cf);
  disco(7.97, 5.92, 0.31, -0.12, 0xdcab8b);
  q([[7.7, 6.05], [8.24, 6.05], [8.14, 6.25], [7.8, 6.25]], -0.13, 0xf5f5f3);
  q([[7.75, 5.76], [8.19, 5.76], [8.13, 5.88], [7.81, 5.88]], -0.13, 0xf8f8f6);
  q([[7.82, 5.97], [7.9, 5.97], [7.9, 6.02], [7.82, 6.02]], -0.13, NEGRO);
  q([[8.04, 5.97], [8.12, 5.97], [8.12, 6.02], [8.04, 6.02]], -0.13, NEGRO);
  // little vent
  pano('frente', 5.05, 5.4, 5.12, 5.34, -0.02, 'liso', 0x77797a);

  // spiky fish graffiti
  const pez = (e, z, c) => {
    const n = 13, s = Math.PI * 2 / n, cx = 11.12, cy = 1.4;
    for (let i = 0; i < n; i++) {
      const a = i * s + 0.12, k = i % 2 ? 1.0 : 0.88;
      const p = (t, r) => [cx + Math.cos(t) * r * 1.03, cy + Math.sin(t) * r];
      q([[cx, cy], p(a - s / 2, 0.66 + e), p(a, (0.98 + e) * k), p(a + s / 2, 0.66 + e)], z, c);
    }
  };
  pez(0.1, -0.015, 0xe0a030);
  pez(0.04, -0.022, NEGRO);
  pez(-0.05, -0.03, 0xb9bcbe);
  q([[10.68, 1.75], [11.08, 1.52], [11.05, 1.38], [10.72, 1.45]], -0.037, NEGRO);
  q([[11.2, 1.52], [11.62, 1.78], [11.6, 1.48], [11.24, 1.38]], -0.037, NEGRO);
  q([[10.78, 1.5], [10.98, 1.44], [10.98, 1.5], [10.78, 1.6]], -0.044, 0xf4f4f0);
  q([[11.32, 1.44], [11.54, 1.52], [11.54, 1.62], [11.32, 1.52]], -0.044, 0xf4f4f0);
  q([[10.75, 0.98], [11.5, 0.98], [11.38, 1.16], [10.88, 1.16]], -0.037, NEGRO);
  q([[10.85, 1.02], [11.4, 1.02], [11.34, 1.09], [10.91, 1.09]], -0.044, 0xe6e6e2);

  // ===== 2. LA REBAJA BAY (x 11 - 16.6, flat parapet) =====
  const xr = 16.6, yp = 7.6;
  caja(xb, xr, 0, 7.15, 0, zb, 'liso', BLANCO);
  caja(xb, xr, 7.15, yp, 0, 0.2, 'liso', BLANCO);
  caja(xb, xr, 7.15, yp, zb - 0.2, zb, 'liso', BLANCO2);
  caja(xb, xb + 0.2, 7.15, yp, 0.2, zb - 0.2, 'liso', BLANCO2);
  caja(xr - 0.2, xr, 7.15, yp, 0.2, zb - 0.2, 'liso', BLANCO2);
  techo(xb + 0.2, xr - 0.2, 0.2, zb - 0.2, 7.17, 'concreto', 0x8f8f8b);
  caja(xb, xr, yp, yp + 0.07, -0.06, 0.24, 'liso', 0x77797b);
  // projecting piers and beams
  caja(12.5, 12.88, 0, 6.05, -0.12, 0, 'liso', BLANCO);
  caja(16.32, xr, 0, yp, -0.12, 0, 'liso', BLANCO);
  caja(12.88, 16.32, 2.62, 3.1, -0.1, 0, 'liso', BLANCO);
  caja(12.88, 16.32, 5.6, 6.05, -0.08, 0, 'liso', BLANCO2);

  // striped top sign
  const s0 = 12.2, s1 = 16.3, sy0 = 6.1, sy1 = 7.2;
  caja(s0, s1, sy0, sy1, -0.22, 0, 'liso', ROJO);
  pano('frente', s0 + 0.03, s1 - 0.03, sy0 + 0.03, sy1 - 0.03, -0.225, 'liso', AMAR);
  for (const x of [12.25, 12.85, 14.75, 15.3]) {
    q([[x, sy0 + 0.03], [x + 0.28, sy0 + 0.03], [x + 0.72, sy1 - 0.03], [x + 0.44, sy1 - 0.03]], -0.232, ROJO);
  }
  q([[15.85, sy0 + 0.03], [16.13, sy0 + 0.03], [16.27, sy0 + 0.4], [16.27, sy1 - 0.1]], -0.232, ROJO);
  aviso('frente', 12.75, 14.65, 6.38, 7.0, -0.24, 'la rebaja', {fondo: AMAR, tinta: ROJO});
  aviso('frente', 14.65, 15.85, 6.38, 7.0, -0.24, 'plus', {fondo: AMAR, tinta: 0x7a1c22});
  aviso('frente', 12.95, 14.35, 6.17, 6.37, -0.24, 'DROGUERÍA', {fondo: AMAR, tinta: ROJO});

  // red discounts billboard
  caja(13.02, 16.28, 3.28, 5.45, -0.1, 0, 'liso', 0x8e1a22);
  pano('frente', 13.08, 16.22, 3.34, 5.39, -0.11, 'liso', 0xb51f2a);
  q([[13.08, 5.0], [13.5, 5.39], [13.08, 5.39], [13.08, 5.2]], -0.115, AMAR);
  aviso('frente', 13.4, 14.7, 4.85, 5.25, -0.12, 'DCTOS.', {fondo: 0xb51f2a, tinta: 0xffffff});
  aviso('frente', 13.4, 14.7, 4.5, 4.85, -0.12, 'ESPECIALES', {fondo: 0xb51f2a, tinta: 0xffd23a});
  aviso('frente', 14.75, 16.1, 4.6, 5.2, -0.12, '-30%', {fondo: 0xf3efec, tinta: ROJO});
  pano('frente', 13.08, 16.22, 4.37, 4.4, -0.12, 'liso', 0x7c151d);
  const dias = ['LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADOS'];
  const cols = [0x4aa7a5, 0x58a65c, 0xe58a2b, 0x7d5aa5, 0xd84a70, 0xd9552f];
  rejilla(13.2, 16.15, 3.62, 4.32, 3, 2, (a0, a1, y0, y1, i, j) => {
    const k = (1 - j) * 3 + i;
    aviso('frente', a0, a1, y0, y1, -0.12, dias[k], {fondo: cols[k], tinta: 0xffffff});
  }, {margenX: 0.1, margenY: 0.05});
  aviso('frente', 14.2, 15.3, 3.38, 3.6, -0.12, 'DOMINGOS', {fondo: 0x4a9a62, tinta: 0xffffff});

  // shopfront and door
  ventana('frente', 12.92, 15.15, 0.35, 2.58, -0.01, {vidrio: 0xaab5b6, marco: 0xc9cccd, nx: 1, ny: 2, saliente: 0.05});
  caja(12.88, 15.15, 0, 0.33, -0.05, 0, 'liso', 0xc5c4c0);
  ventana('frente', 15.18, 16.3, 0.02, 2.58, -0.01, {vidrio: VID, marco: 0x4d5053, nx: 2, ny: 1, saliente: 0.05});
  pano('frente', 15.25, 16.22, 1.18, 1.36, -0.08, 'liso', 0xd99a35);

  // grey base line
  caja(9.75, 12.5, 0, 0.14, -0.03, 0, 'concreto', 0x9c9b97);

  // ===== 3. LEFT RESTAURANT WING (x 0 - 4.5, set back) =====
  const zr = 0.95;
  caja(0.05, xa, 0, 3.4, zr, 7.85, 'liso', CREMA);
  caja(0.05, xa, 0, 0.85, zr - 0.06, zr, 'ladrillo', 0x9a8470);
  caja(0.0, 0.05, 0, 0.85, zr, 7.85, 'ladrillo', 0x9a8470);
  ventana('frente', 0.95, 2.05, 0.95, 1.98, zr, {vidrio: 0x55626a, marco: 0xe4e2da, nx: 2, ny: 1});
  ventana('frente', 2.35, 3.55, 0.95, 1.98, zr, {vidrio: 0x55626a, marco: 0xe4e2da, nx: 3, ny: 1});
  caja(0.13, 0.85, 0, 2.1, zr - 0.08, zr, 'liso', 0x4a3427);
  pano('frente', 0.2, 0.78, 0.05, 2.03, zr - 0.09, 'vidrio', 0x2a2522);
  aviso('frente', 0.95, 2.05, 2.05, 2.27, zr - 0.07, 'BIENVENIDOS', {fondo: NEGRO, tinta: 0xffffff});
  rejilla(3.7, 4.42, 0.95, 2.1, 2, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, zr - 0.02, 'liso', (i + j) % 2 ? 0xe9e4d6 : 0x8c6b4a);
  }, {margenX: 0.04, margenY: 0.04});
  // clay tile canopy
  inclinado(0.05, 4.48, 2.3, 0.35, 2.75, zr, 'ladrillo', TEJA);
  caja(0.05, 4.48, 2.22, 2.3, 0.33, 0.41, 'liso', 0x6e3426);
  for (let i = 0; i < 15; i++) {
    const x = 0.12 + i * 0.3;
    inclinado(x, x + 0.1, 2.33, 0.35, 2.78, zr, 'liso', 0xb0604a);
  }
  for (const x of [0.05, 4.48]) {
    cuad([x, 2.22, 0.35], [x, 2.22, zr], [x, 2.75, zr], [x, 2.3, 0.35], 'liso', 0x6e3426);
  }
  // black sign band
  caja(0.05, 4.46, 2.75, 3.85, 0.72, zr, 'liso', 0x222223);
  caja(0.05, 4.46, 3.4, 3.8, zr, zr + 0.12, 'liso', 0x3a3a3a);
  aviso('frente', 0.12, 1.75, 3.3, 3.78, 0.71, 'ALMUERZOS', {fondo: 0x2b2b2c, tinta: 0xe4e0d2});
  aviso('frente', 0.12, 1.75, 2.85, 3.25, 0.71, 'COMIDAS RÁPIDAS', {fondo: 0x2b2b2c, tinta: 0xd8c25a});
  disco(2.2, 3.5, 0.26, 0.705, 0xc9b35a);
  disco(2.2, 3.44, 0.16, 0.7, 0xd9b08c);
  q([[1.95, 3.56], [2.45, 3.56], [2.34, 3.72], [2.06, 3.72]], 0.695, 0xe8dfc0);
  aviso('frente', 2.55, 4.38, 3.25, 3.78, 0.71, 'YO SOY PAISA', {fondo: 0x1e211d, tinta: 0xe3d24a});
  // food pictures
  const comida = [0xc78a3a, 0x8f4a28, 0xd9b04a, 0x6d8a3a];
  for (let i = 0; i < 4; i++) {
    const x = 2.0 + i * 0.62;
    pano('frente', x, x + 0.56, 2.8, 3.17, 0.71, 'liso', 0x35302a);
    disco(x + 0.28, 2.985, 0.16, 0.705, comida[i]);
  }
  techo(0.05, xa, zr, 7.85, 3.42, 'concreto', 0x85837d);

  // set-back upper floor with tiled roof
  caja(0.35, xa, 3.4, 4.9, 2.7, 7.6, 'liso', 0xcfc8ba);
  ventana('frente', 0.75, 1.95, 3.75, 4.6, 2.7, {vidrio: 0x37434a, marco: 0xe6e4de, nx: 2, ny: 1});
  ventana('frente', 2.6, 3.8, 3.75, 4.6, 2.7, {vidrio: 0x37434a, marco: 0xe6e4de, nx: 2, ny: 1});
  inclinado(0.15, xa, 4.8, 2.3, 5.45, 5.1, 'ladrillo', TEJA);
  inclinado(0.15, xa, 5.45, 5.1, 4.8, 7.8, 'ladrillo', TEJA);
  caja(0.15, xa, 4.72, 4.8, 2.28, 2.72, 'liso', 0x6e3426);
  for (const x of [0.35, xa - 0.01]) {
    cuad([x, 4.85, 2.7], [x, 4.85, 7.6], [x, 5.45, 5.1], [x, 5.43, 5.0], 'liso', 0xcfc8ba);
  }
  ventana('izq', 3.6, 4.7, 3.75, 4.6, 0.35, {vidrio: 0x37434a, marco: 0xe6e4de, nx: 2, ny: 1});
  ventana('izq', 5.6, 6.7, 3.75, 4.6, 0.35, {vidrio: 0x37434a, marco: 0xe6e4de, nx: 2, ny: 1});

  // ===== 4. BACK =====
  for (const x of [5.6, 8.0, 12.0, 14.4]) {
    ventana('fondo', x, x + 1.2, 3.6, 4.6, zb, {vidrio: 0x3b464d, marco: 0xc9c9c5, nx: 2, ny: 1});
  }
  caja(10.2, 11.2, 0, 2.2, zb, zb + 0.05, 'metal', 0x6b6f72);
  ventana('fondo', 1.2, 2.4, 1.1, 2.1, 7.85, {vidrio: 0x3b464d, marco: 0xc9c9c5, nx: 2, ny: 1});

  // ===== 5. ROOFTOP ELEMENTS =====
  // water tank beside the gable
  caja(3.2, 4.4, 4.9, 5.7, 4.4, 5.6, 'concreto', 0xaaa79f);
  caja(3.35, 4.25, 5.7, 6.45, 4.55, 5.45, 'liso', 0xc6c7c4);
  caja(3.45, 4.15, 6.45, 6.55, 4.65, 5.35, 'liso', 0xb2b3b0);
  // TV antenna
  const ax = 7.4, ay = yTop(7.4);
  caja(ax - 0.025, ax + 0.025, ay - 0.1, 8.35, 1.5, 1.55, 'metal', GRIS);
  caja(ax - 0.5, ax + 0.5, 8.25, 8.29, 1.5, 1.54, 'metal', GRIS);
  for (let i = 0; i < 6; i++) {
    const x = ax - 0.47 + i * 0.18;
    caja(x, x + 0.025, 8.25, 8.28, 1.25, 1.8, 'metal', GRIS);
  }
  // white vent pipes above the pharmacy
  for (const x of [14.6, 15.5]) {
    caja(x, x + 0.18, 7.15, 8.7, 5.2, 5.38, 'metal', METAL);
    caja(x - 0.05, x + 0.23, 8.7, 8.85, 5.02, 5.43, 'metal', METAL);
  }
}
