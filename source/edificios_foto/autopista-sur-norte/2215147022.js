export const medidas = { ancho: 69.5, fondo: 61.0, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa39d91, GRIS = 0x8d8a83, OSC = 0x33363a, TOLDO = 0x2b2c32, BLANCO = 0xd9d8d2;
  const LAD = 0xa4664d, CAFE = 0x6d554a, VERDE = 0x5f9a80, TEJA = 0x8b9994, VID = 0x5b6a72, VOSC = 0x2c3439;
  const LOGO = 0x86b83c;

  // ---------- 1. FRONT WING (gabled house on the main street) ----------
  const L = 59.45, R = 69.4, M = (L + R) / 2;
  caja(L, R, 0, 9.4, 3.5, 13, 'liso', BEIGE);
  caja(L, R, 0, 4.6, 13, 25, 'liso', BEIGE);
  caja(61.4, R, 4.6, 9.4, 13, 26.6, 'liso', BEIGE);

  // glazed ground floor below the awning
  caja(L, R, 0, 2.85, 0.55, 3.5, 'liso', OSC);
  const n = 9, pw = (R - L - 0.1) / n;
  for (let i = 0; i < n; i++) {
    const a = L + 0.05 + i * pw;
    ventana('frente', a, a + pw, 0.45, 2.75, 0.55, {vidrio: VOSC, marco: 0x25272b, grosor: 0.06});
    caja(a + 0.04, a + pw - 0.04, 0.05, 0.42, 0.5, 0.56, 'metal', 0x2d3035);
  }
  aviso('frente', L + 0.2, L + 1.2, 1.95, 2.4, 0.46, 'BBC', {fondo: VOSC, tinta: 0xd8c48a});
  aviso('frente', L + 1.4, L + 3.3, 2.05, 2.35, 0.46, 'CERVECERÍA', {fondo: VOSC, tinta: 0xd6d2c4});
  aviso('frente', L + 4.6, L + 5.6, 1.95, 2.4, 0.46, 'BBC', {fondo: VOSC, tinta: 0xd8c48a});
  aviso('frente', L + 5.8, L + 7.4, 1.75, 2.4, 0.46, 'WOODSTOCK', {fondo: VOSC, tinta: 0xe6e6e0});
  aviso('frente', L + 7.5, L + 9.2, 1.45, 2.15, 0.46, 'FRONTERAS', {fondo: VOSC, tinta: 0xe3d32c});

  // big dark awning with pale lip and light flap at the right
  cuad([L, 2.85, 0.1], [68.6, 2.85, 0.1], [68.6, 4.5, 3.3], [L, 4.5, 3.3], 'liso', TOLDO);
  cuad([68.6, 2.85, 0.1], [R, 2.85, 0.1], [R, 4.5, 3.3], [68.6, 4.5, 3.3], 'liso', 0xaaa59b);
  for (let i = 1; i < 8; i++) {
    const a = L + i * 1.15;
    cuad([a, 2.88, 0.1], [a + 0.04, 2.88, 0.1], [a + 0.04, 4.53, 3.3], [a, 4.53, 3.3], 'liso', 0x44464d);
  }
  caja(L, R, 2.74, 2.87, 0.05, 0.16, 'liso', BLANCO);
  caja(L, R, 2.7, 2.85, 0.1, 0.6, 'metal', OSC);
  for (const x of [L, R]) cuad([x, 2.85, 0.1], [x, 4.5, 3.3], [x, 2.85, 3.5], [x, 2.8, 1], 'liso', TOLDO);
  caja(L, R, 4.4, 4.95, 3.1, 3.5, 'metal', 0x56585c);

  // second floor windows
  ventana('frente', 60.2, 61.35, 4.97, 6.15, 3.5, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 61.6, 63.95, 4.97, 6.2, 3.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  ventana('frente', 64.35, 66.75, 4.97, 6.2, 3.5, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('frente', 67.0, 69.15, 4.97, 6.15, 3.5, {vidrio: VID, marco: BLANCO, nx: 2});
  for (const x of [61.4, 64.05, 66.8]) caja(x, x + 0.2, 4.95, 6.4, 3.35, 3.5, 'concreto', GRIS);

  // third floor: central balcony, brick piers, side bays
  caja(61.2, 67.3, 6.35, 6.95, 2.2, 3.5, 'concreto', 0x9c968b);
  baranda('frente', 61.25, 67.25, 6.95, 2.28, {alto: 0.95, color: 0xb4b7b8, cada: 0.6});
  baranda('izq', 2.28, 3.5, 6.95, 61.25, {alto: 0.95, color: 0xb4b7b8, cada: 0.6});
  baranda('der', 2.28, 3.5, 6.95, 67.25, {alto: 0.95, color: 0xb4b7b8, cada: 0.6});
  for (let j = 0; j < 3; j++) caja(61.25, 67.25, 7.17 + j * 0.2, 7.2 + j * 0.2, 2.26, 2.3, 'metal', 0xb4b7b8);
  ventana('frente', 61.4, 64.05, 6.97, 8.75, 3.5, {vidrio: VID, marco: BLANCO, nx: 4});
  ventana('frente', 64.35, 67.2, 6.97, 8.75, 3.5, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(60.75, 61.25, 6.95, 8.95, 3.35, 3.5, 'ladrillo', 0xa9603f);
  caja(67.25, 67.5, 6.95, 8.95, 3.35, 3.5, 'ladrillo', 0xa9603f);
  ventana('frente', 59.65, 60.65, 7.6, 8.7, 3.5, {vidrio: VID, marco: GRIS});
  ventana('frente', 67.7, 69.15, 7.6, 8.7, 3.5, {vidrio: VID, marco: GRIS});
  caja(67.55, 69.3, 7.35, 7.47, 2.7, 3.5, 'metal', OSC);
  ventana('frente', 67.7, 69.15, 6.5, 7.25, 3.5, {vidrio: VOSC, marco: GRIS});

  // dark steel eave under the gable
  caja(L, R, 9.05, 9.4, 2.2, 3.5, 'metal', 0x3c3f44);
  for (const x of [L + 0.1, 61.8, 64.35, 66.9, R - 0.2]) caja(x, x + 0.1, 8.6, 9.1, 2.9, 3.5, 'metal', OSC);
  for (let j = 0; j < 3; j++) caja(L, R, 8.98 - j * 0.12, 9.01 - j * 0.12, 3.0, 3.06, 'metal', 0x4c4f54);

  // gable and roof, ridge along z
  const E = 9.45, C = 12.2;
  for (const s of [L, R]) {
    cuad([s, 9.3, 3.4], [M, 9.3, 3.4], [M, C - 0.05, 3.4], [s, E, 3.4], 'liso', 0x555b61);
    cuad([s, E, 2.2], [M, C, 2.2], [M, C, 27], [s, E, 27], 'metal', TEJA);
    cuad([s, E - 0.05, 2.18], [M, C - 0.45, 2.18], [M, C + 0.03, 2.18], [s, E + 0.35, 2.18], 'liso', 0xc9c6bc);
    cuad([s, E - 0.05, 2.18], [M, C - 0.45, 2.18], [M, C - 0.45, 3.4], [s, E - 0.05, 3.4], 'liso', 0xb5b2a8);
  }
  caja(M - 0.04, M + 0.04, 9.4, C - 0.2, 3.3, 3.42, 'metal', 0xb9bdbf);
  for (let j = 0; j < 6; j++) caja(M - 1.45, M + 1.45, 9.65 + j * 0.13, 9.71 + j * 0.13, 3.3, 3.42, 'metal', 0xc3c7c8);
  for (const x of [M - 1.45, M + 1.4]) caja(x, x + 0.05, 9.4, 10.42, 3.3, 3.42, 'metal', 0xc3c7c8);

  // left side of the wing: shopfronts, windows, long terrace
  for (let i = 0; i < 8; i++) {
    const z = 3.8 + i * 2.6;
    ventana('izq', z, z + 2.3, 0.4, 3.0, L, {vidrio: VOSC, marco: OSC, nx: 2});
  }
  ventana('izq', 0.8, 3.3, 0.45, 2.7, L, {vidrio: VOSC, marco: OSC, nx: 2});
  for (let i = 0; i < 3; i++) {
    const z = 4.2 + i * 2.9;
    ventana('izq', z, z + 2.2, 5.0, 6.3, L, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', z, z + 2.2, 7.4, 8.8, L, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  for (let i = 0; i < 4; i++) {
    const z = 13.3 + i * 2.9;
    ventana('izq', z, z + 2.5, 4.75, 6.9, 61.4, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('izq', z, z + 2.5, 7.9, 8.9, 61.4, {vidrio: VID, marco: GRIS, nx: 4});
    caja(L, L + 0.12, 4.6, 9.5, z, z + 0.12, 'metal', BLANCO);
  }
  caja(L, 61.4, 9.3, 9.45, 13, 25, 'metal', GRIS);
  caja(L, L + 0.15, 4.3, 4.75, 13, 25, 'concreto', GRIS);
  baranda('izq', 13, 24.9, 4.7, L + 0.08, {alto: 1, color: BLANCO, cada: 0.5});

  // ---------- 2. GABLED HALL behind the corner pavilion (ridge along x) ----------
  const HX = 52.2, H0 = 26.6, H1 = 45, HM = (H0 + H1) / 2;
  caja(HX, R, 0, 9.6, H0, H1, 'liso', 0x98948a);
  caja(51.7, 59.5, 0, 4.4, 24.75, H0, 'liso', BEIGE);
  baranda('frente', 51.75, 59.4, 4.4, 24.85, {alto: 1, color: BLANCO, cada: 0.5});
  baranda('izq', 24.85, 26.6, 4.4, 51.78, {alto: 1, color: BLANCO, cada: 0.5});
  for (let i = 0; i < 3; i++) {
    const a = 51.9 + i * 2.5;
    ventana('frente', a, a + 2.3, 0.4, 3.1, 24.75, {vidrio: VOSC, marco: OSC, nx: 2});
    ventana('frente', a + 0.5, a + 2.6, 4.6, 7.0, H0, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', a + 0.5, a + 2.6, 8.1, 9.2, H0, {vidrio: VID, marco: GRIS, nx: 3});
  }
  for (const x of [51.75, 54.4, 57]) caja(x, x + 0.12, 4.4, 7.5, 24.85, 24.97, 'metal', BLANCO);
  cuad([51.7, 7.45, 24.75], [59.5, 7.45, 24.75], [59.5, 7.9, H0], [51.7, 7.9, H0], 'metal', TEJA);
  for (const x of [HX, R]) for (const z of [H0, H1])
    cuad([x, 9.5, z], [x, 9.5, HM], [x, 12.85, HM], [x, 9.65, z], 'liso', 0x7f8688);
  for (const z of [H0 - 0.5, H1 + 0.5])
    cuad([51.6, 9.58, z], [69.45, 9.58, z], [69.45, 12.9, HM], [51.6, 12.9, HM], 'metal', TEJA);
  for (const z of [H0 - 0.5, H1 + 0.5])
    cuad([51.58, 9.4, z], [51.58, 12.6, HM], [51.58, 12.93, HM], [51.58, 9.75, z], 'liso', 0xc9c6bc);
  for (let i = 0; i < 6; i++) {
    const z = 27.2 + i * 2.95;
    ventana('izq', z, z + 2.5, 8.0, 9.2, HX, {vidrio: VID, marco: BLANCO, nx: 3});
  }
  for (let j = 0; j < 5; j++) caja(HX - 0.08, HX + 0.02, 10 + j * 0.25, 10.1 + j * 0.25, HM - 2.6, HM + 2.6, 'metal', 0xb9bdbf);
  // rooftop brick shafts and extractors
  caja(57, 58.6, 11, 13.4, 34, 35.6, 'ladrillo', LAD);
  caja(57.3, 58.3, 13.4, 14.0, 34.3, 35.3, 'metal', 0xb5b8b8);
  caja(63, 64.6, 10.5, 13.2, 32.5, 34, 'ladrillo', LAD);

  // ---------- 3. OCTAGONAL PAVILION (Mister Floyd) ----------
  const CX = 42.5, CZ = 40.15;
  const punto = (a, k, cx, cz) => {
    const r = a / Math.cos(Math.PI / 8), t = Math.PI / 8 + k * Math.PI / 4;
    return [cx + r * Math.cos(t), cz + r * Math.sin(t)];
  };
  const enLado = (a, k, t, cx, cz) => {
    const p = punto(a, k, cx, cz), q = punto(a, k + 1, cx, cz);
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  };
  const tramo = (k, t0, t1, a0, y0, a1, y1, m, c, cx = CX, cz = CZ) => {
    const p = enLado(a0, k, t0, cx, cz), q = enLado(a0, k, t1, cx, cz);
    const r = enLado(a1, k, t1, cx, cz), s = enLado(a1, k, t0, cx, cz);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y1, r[1]], [s[0], y1, s[1]], m, c);
  };
  const anillo = (a0, y0, a1, y1, m, c, cx = CX, cz = CZ) => {
    for (let k = 0; k < 8; k++) tramo(k, 0, 1, a0, y0, a1, y1, m, c, cx, cz);
  };
  anillo(7.7, 0, 7.7, 0.7, 'ladrillo', 0x7d4a38);
  anillo(7.7, 0.7, 7.7, 3.3, 'vidrio', VOSC);
  anillo(7.7, 3.3, 7.7, 4.4, 'liso', OSC);
  // awnings, alternating dark cloth and pale flaps
  for (let k = 0; k < 8; k++) {
    const claro = k === 4 || k === 6;
    const f = claro ? 0.7 : 1;
    tramo(k, 0, f, 9, 2.75, 7.5, 4.3, 'liso', TOLDO);
    if (claro) tramo(k, f, 1, 9, 2.75, 7.5, 4.3, 'liso', 0xbdb8aa);
    tramo(k, 0, 1, 9, 2.6, 9, 2.77, 'liso', BLANCO);
  }
  anillo(8.2, 4.25, 7, 5.1, 'metal', TEJA);
  anillo(8.2, 4.1, 8.2, 4.27, 'metal', GRIS);
  anillo(8.2, 4.1, 7.6, 4.1, 'metal', GRIS);
  anillo(7, 5.0, 7, 5.4, 'liso', GRIS);
  anillo(7, 5.4, 7, 7.8, 'vidrio', VID);
  anillo(7, 7.8, 7, 8.4, 'liso', BEIGE);
  for (let k = 0; k < 8; k++) for (let i = 0; i < 4; i++) {
    const g = i === 0 ? 0.16 : 0.05;
    const u = enLado(7, k, i / 4, CX, CZ), d = enLado(7.7, k, i / 4, CX, CZ);
    caja(u[0] - g, u[0] + g, 5, 8.2, u[1] - g, u[1] + g, 'metal', i === 0 ? GRIS : 0x4a4d50);
    caja(d[0] - g, d[0] + g, 0, 3.6, d[1] - g, d[1] + g, 'metal', OSC);
  }
  // flared metal roof with a dark roof deck and chimney
  anillo(8.6, 8.25, 6, 8.6, 'metal', TEJA);
  anillo(8.6, 8.1, 8.6, 8.27, 'metal', 0xb7b5aa);
  anillo(8.6, 8.1, 7, 8.0, 'liso', 0xbab5a6);
  anillo(6, 8.6, 3.4, 9.2, 'metal', TEJA);
  anillo(3.4, 9.2, 3.4, 9.7, 'metal', OSC);
  anillo(3.6, 9.7, 0.1, 9.95, 'metal', 0x4c5154);
  anillo(0.5, 8.8, 0.45, 13.7, 'concreto', 0x9a978d);
  anillo(0.55, 13.6, 0.55, 14.1, 'metal', 0x55564f);
  techo(CX - 0.45, CX + 0.45, CZ - 0.45, CZ + 0.45, 14.0, 'liso', 0x222222);
  caja(45.1, 45.8, 8.8, 11.2, 40, 40.7, 'metal', 0xc8682c);
  caja(45.1, 46.6, 11.2, 11.9, 40, 40.7, 'metal', 0xc8682c);
  aviso('frente', 39.8, 41.4, 5.9, 7.6, CZ - 7.1, 'Mister Floyd', {fondo: 0x3b4030, tinta: 0xd9c98c});
  aviso('frente', 43.7, 45.2, 5.9, 7.6, CZ - 7.1, 'Mister Floyd', {fondo: 0x3b4030, tinta: 0xd9c98c});
  aviso('izq', CZ - 1, CZ + 1, 5.9, 7.6, CX - 7.1, 'Mister Floyd', {fondo: 0x3b4030, tinta: 0xd9c98c});
  aviso('frente', 41.7, 43.3, 1.5, 2.5, CZ - 7.8, 'Mister Floyd', {fondo: 0x3b4030, tinta: 0xd9c98c});

  // ---------- 4. CARULLA TOWER ----------
  const TX0 = 4.6, TX1 = 20, TZ = 32.8;
  caja(TX0, TX1, 0, 11.7, TZ, 45, 'liso', CAFE);
  caja(TX0 - 0.1, TX1 + 0.1, 11.6, 12.4, TZ - 0.1, 45.1, 'metal', VERDE);
  for (let i = 1; i < 8; i++) {
    const a = TX0 + i * (TX1 - TX0) / 8;
    pano('frente', a - 0.02, a + 0.02, 4.3, 11.6, TZ - 0.02, 'liso', 0x55423a);
  }
  for (let j = 1; j < 5; j++) {
    pano('frente', TX0, TX1, 4.3 + j * 1.45, 4.34 + j * 1.45, TZ - 0.02, 'liso', 0x55423a);
    pano('izq', TZ, 41, 4.3 + j * 1.45, 4.34 + j * 1.45, TX0 - 0.02, 'liso', 0x55423a);
  }
  aviso('frente', 10.0, 14.6, 8.75, 10.25, TZ - 0.05, 'Carulla', {fondo: CAFE, tinta: LOGO});
  aviso('frente', 7.6, 17, 7.0, 7.65, TZ - 0.05, 'un placer para todos los días', {fondo: CAFE, tinta: 0xe8e6dc});
  aviso('izq', 35.4, 38.4, 8.9, 10.1, TX0 - 0.05, 'Carulla', {fondo: CAFE, tinta: LOGO});
  for (let i = 0; i < 28; i++) {
    const t0 = i * Math.PI / 14, t1 = (i + 1) * Math.PI / 14;
    const e = (c, r, t, s) => [c + r * s * Math.cos(t), 9.5 + 1.45 * s * Math.sin(t)];
    let a = e(12.3, 3.1, t0, 1), b = e(12.3, 3.1, t1, 1), c = e(12.3, 3.1, t1, 0.9), d = e(12.3, 3.1, t0, 0.9);
    let p = TZ - 0.08;
    cuad([a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], [d[0], d[1], p], 'liso', LOGO);
    a = e(36.9, 2.1, t0, 1); b = e(36.9, 2.1, t1, 1); c = e(36.9, 2.1, t1, 0.9); d = e(36.9, 2.1, t0, 0.9);
    p = TX0 - 0.08;
    cuad([p, a[1], a[0]], [p, b[1], b[0]], [p, c[1], c[0]], [p, d[1], d[0]], 'liso', LOGO);
  }
  // entrance glazing and metal canopy around the corner
  for (let i = 0; i < 6; i++) {
    const a = TX0 + 0.3 + i * 2.5;
    ventana('frente', a, a + 2.3, 0.1, 2.9, TZ, {vidrio: VOSC, marco: i % 2 ? 0x8e2f2c : GRIS, nx: 2});
  }
  cuad([3.15, 3.4, 31.1], [TX1, 3.4, 31.1], [TX1, 4.2, TZ], [TX0, 4.2, TZ], 'metal', TEJA);
  cuad([3.15, 3.4, 31.1], [3.15, 3.4, 41], [TX0, 4.2, 41], [TX0, 4.2, TZ], 'metal', TEJA);
  caja(3.15, TX1, 3.2, 3.42, 31.08, 31.2, 'metal', GRIS);
  caja(3.12, 3.24, 3.2, 3.42, 31.08, 41, 'metal', GRIS);
  for (let i = 0; i < 5; i++) {
    const a = 3.2 + i * 4.1;
    caja(a, a + 0.14, 0, 3.4, 31.12, 31.26, 'metal', OSC);
  }
  caja(3.15, 3.29, 0, 3.4, 36.5, 36.64, 'metal', OSC);

  // ---------- 5. LEFT BRICK VOLUMES (side street) ----------
  caja(3.25, 20, 0, 9.2, 41, 46.6, 'ladrillo', LAD);
  caja(3.15, 20, 9.2, 9.45, 41, 46.6, 'concreto', GRIS);
  ventana('izq', 42, 45.6, 5.3, 6.7, 3.25, {vidrio: VID, marco: BEIGE, nx: 4});
  caja(0.45, 20, 0, 8.4, 46.6, 57.1, 'ladrillo', LAD);
  caja(0.35, 20, 8.4, 8.7, 46.5, 57.15, 'concreto', GRIS);
  caja(0.35, 0.5, 4.1, 4.4, 46.6, 57.1, 'concreto', BEIGE);
  caja(0.36, 0.5, 6.7, 7.0, 46.6, 57.1, 'concreto', BEIGE);
  for (let i = 0; i < 4; i++) {
    const z = 47.1 + i * 2.45;
    ventana('izq', z, z + 2.2, 4.9, 6.5, 0.45, {vidrio: VID, marco: BEIGE, nx: 3});
  }
  pano('izq', 48, 51.5, 0, 3.4, 0.4, 'metal', 0x7d8080);
  pano('izq', 52.5, 56, 0, 3.4, 0.4, 'metal', 0x7d8080);

  // ---------- 6. CENTRAL AND REAR COMMERCIAL VOLUMES ----------
  caja(20, 32, 0, 7.4, 36, 58, 'ladrillo', LAD);
  caja(32, HX, 0, 7.4, 46, 58, 'ladrillo', LAD);
  caja(20, 32.1, 7.4, 7.7, 35.9, 58.05, 'concreto', BEIGE);
  caja(32.1, HX, 7.4, 7.7, 45.9, 58.05, 'concreto', BEIGE);
  caja(20, 32.1, 4.35, 4.8, 35.88, 36, 'concreto', BEIGE);
  for (let i = 0; i < 4; i++) {
    const a = 20.3 + i * 2.9;
    ventana('frente', a, a + 2.7, 5.1, 6.6, 36, {vidrio: VID, marco: BEIGE, nx: 3});
    ventana('frente', a, a + 2.7, 0.2, 3.0, 36, {vidrio: VOSC, marco: GRIS, nx: 2});
  }
  cuad([20, 3.4, 32.5], [32.4, 3.4, 32.5], [32.4, 4.4, 36], [20, 4.4, 36], 'metal', TEJA);
  caja(20, 32.4, 3.2, 3.42, 32.45, 32.6, 'metal', GRIS);
  for (let i = 0; i < 4; i++) {
    const a = 20.1 + i * 4;
    caja(a, a + 0.14, 0, 3.4, 32.48, 32.62, 'metal', OSC);
  }
  caja(HX, R, 0, 7.4, 45, 59.8, 'ladrillo', LAD);
  caja(HX, R, 7.4, 7.7, 45, 59.85, 'concreto', BEIGE);

  // rooftop equipment
  caja(23, 26, 7.7, 9, 44, 47, 'metal', 0xa3a6a5);
  caja(38, 41, 7.7, 8.9, 52, 54, 'metal', 0xa3a6a5);
  caja(58, 61, 7.7, 9, 51, 54, 'metal', 0xa3a6a5);
  caja(8, 11, 8.7, 10.4, 50, 53, 'ladrillo', LAD);

  // back facade: regular windows and service doors
  rejilla(1, 19.5, 4.7, 6.8, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 57.1, {vidrio: VID, marco: BEIGE, nx: 2}), {margenX: 0.6, margenY: 0.2});
  rejilla(20.5, 51.8, 4.6, 6.7, 8, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 58, {vidrio: VID, marco: BEIGE, nx: 2}), {margenX: 0.6, margenY: 0.2});
  rejilla(52.6, 69, 4.6, 6.7, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 59.8, {vidrio: VID, marco: BEIGE, nx: 2}), {margenX: 0.6, margenY: 0.2});
  for (const a of [24, 34, 44]) pano('fondo', a, a + 3.2, 0, 3.3, 58.04, 'metal', 0x7d8080);
  pano('fondo', 58, 61.5, 0, 3.3, 59.84, 'metal', 0x7d8080);
}
