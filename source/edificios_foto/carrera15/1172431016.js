export const medidas = { ancho: 36.5, fondo: 19.5, alto: 37.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x6d7175, JUNTA = 0x4b4e52, OSC = 0x4a4f56, NEGRO = 0x1c1e21;
  const VID = 0x2d363e, MARCO = 0x24272a, ROJO = 0xd8343a, NAVY = 0x1c2140;
  const BLANCO = 0xf4f4f4, PIEDRA = 0x9b9890, SOF = 0x2c2e31, TECHO = 0x77787a;
  const G = 5.2, TOP = 35.0, R = 0.35;

  // ---------- window rows: 6 regular storeys + double-height top ----------
  const filas = [];
  for (let i = 0; i < 6; i++) filas.push([7.1 + 3.5 * i, 9.4 + 3.5 * i]);
  filas.push([28.1, 33.7]);
  const bandas = [];
  let yb = G;
  for (const f of filas) { bandas.push([yb, f[0]]); yb = f[1]; }
  bandas.push([yb, TOP]);

  // ---------- main volumes ----------
  caja(R, 33.15, G, 34.4, R, 13, 'concreto', CON);
  caja(R, 30, G, 34.4, 13, 16.5, 'concreto', CON);
  caja(2, 30, G, 34.4, 16.5, 19.5, 'concreto', CON);
  caja(33.15, 36.47, G, 35.9, 4.35, 13, 'liso', OSC);
  // ground floor, set back under the overhang
  caja(0.5, 30.5, 0, G, 1.3, 13, 'liso', 0x3a3d41);
  caja(0.5, 30, 0, G, 13, 16.5, 'liso', OSC);
  caja(2, 30, 0, G, 16.5, 19.5, 'liso', OSC);
  caja(30.5, 36.47, 0, G, 4.3, 13, 'liso', OSC);
  // plinth and entrance steps
  caja(0, 33.5, 0, 0.45, 0, 4.3, 'concreto', PIEDRA);
  caja(33.5, 36.47, 0, 0.45, 4, 4.3, 'concreto', PIEDRA);
  caja(18, 33.5, 0, 0.3, -0.4, 0, 'concreto', PIEDRA);
  caja(18, 33.5, 0, 0.15, -0.8, -0.4, 'concreto', PIEDRA);
  // soffits
  cuad([0, G, 0], [33.5, G, 0], [33.5, G, 4.35], [0, G, 4.35], 'liso', SOF);
  cuad([33.5, G, 4], [36.47, G, 4], [36.47, G, 4.35], [33.5, G, 4.35], 'liso', SOF);
  cuad([0, G, 4.35], [0.5, G, 4.35], [0.5, G, 16.5], [0, G, 16.5], 'liso', SOF);

  // ---------- stone grid: spandrels ----------
  for (const b of bandas) {
    caja(0, 33.5, b[0], b[1], 0, R, 'concreto', CON);
    caja(0, R, b[0], b[1], R, 16.5, 'concreto', CON);
    caja(33.15, 33.5, b[0], b[1], R, 4.35, 'concreto', CON);
    caja(33.5, 35.1, b[0], b[1], 4, 4.35, 'concreto', CON);
    if (b[0] > G) {
      const y = b[0];
      cuad([0, y, 0], [33.5, y, 0], [33.5, y, R], [0, y, R], 'liso', JUNTA);
      cuad([0, y, R], [R, y, R], [R, y, 16.5], [0, y, 16.5], 'liso', JUNTA);
      cuad([33.15, y, R], [33.5, y, R], [33.5, y, 4.35], [33.15, y, 4.35], 'liso', JUNTA);
      cuad([33.5, y, 4], [35.1, y, 4], [35.1, y, 4.35], [33.5, y, 4.35], 'liso', JUNTA);
    }
  }

  // ---------- piers and recessed windows ----------
  const W = 2.4, P = 3.0;
  filas.forEach((f, r) => {
    const y0 = f[0], y1 = f[1], ny = r === 6 ? 2 : 1;
    const op = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 1, ny: ny };
    // main facade: 11 bays
    caja(0, 0.55, y0, y1, 0, R, 'concreto', CON);
    for (let i = 0; i < 11; i++) {
      const a = 0.55 + P * i;
      ventana('frente', a, a + W, y0, y1, R, op);
      caja(a + W, i === 10 ? 33.5 : a + P, y0, y1, 0, R, 'concreto', CON);
    }
    // left side: 5 bays
    caja(0, R, y0, y1, R, 1.05, 'concreto', CON);
    for (let i = 0; i < 5; i++) {
      const a = 1.05 + P * i;
      ventana('izq', a, a + W, y0, y1, R, op);
      caja(0, R, y0, y1, a + W, i === 4 ? 16.5 : a + P, 'concreto', CON);
    }
    // right side: glazing folding round the inner corner
    caja(33.15, 33.5, y0, y1, R, 1.0, 'concreto', CON);
    ventana('der', 1.0, 4.33, y0, y1, 33.15, op);
    ventana('frente', 33.17, 35.1, y0, y1, 4.35, op);
    // back
    for (let i = 0; i < 9; i++) {
      const a = 2.8 + P * i;
      ventana('fondo', a, a + W, y0, y1, 19.4 + 0.1 - 0.06, { vidrio: VID, marco: MARCO, saliente: 0.05, ny: ny });
      pano('fondo', a, a + W, y0, y1, 19.5, 'vidrio', VID);
    }
  });

  // ---------- cladding joints ----------
  bandas.forEach((b, k) => {
    const paso = k === 0 ? 1.0 : 1.5;
    for (let x = 0.25 + paso; x < 33.2; x += paso)
      pano('frente', x - 0.015, x + 0.015, b[0], b[1], -0.01, 'liso', JUNTA);
    if (k > 0 && k < 7) {
      const m = (b[0] + b[1]) / 2;
      pano('frente', 0, 33.5, m - 0.012, m + 0.012, -0.01, 'liso', JUNTA);
    }
    for (const z of [1.4, 2.8])
      pano('der', z - 0.015, z + 0.015, b[0], b[1], 33.51, 'liso', JUNTA);
  });
  // blank party wall joints
  for (let y = 8.7; y < 35; y += 3.5)
    pano('der', 4.35, 13, y - 0.015, y + 0.015, 36.485, 'liso', 0x3e4349);

  // ---------- black louvre strip ----------
  caja(35.1, 36.47, G, 35.9, 4.08, 4.35, 'metal', 0x202326);
  for (let y = G + 0.1; y < 35.7; y += 0.42)
    caja(35.1, 36.47, y, y + 0.17, 4, 4.08, 'metal', 0x34383c);

  // ---------- logo helpers ----------
  const rombo = (cx, cy, w, h, z, c) =>
    cuad([cx - w, cy, z], [cx, cy - h, z], [cx + w, cy, z], [cx, cy + h, z], 'liso', c);
  const petalo = (x0, y0, x1, y1, g, z) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g, ny = dx / l * g;
    const mx = x0 + dx * 0.6, my = y0 + dy * 0.6;
    cuad([x0, y0, z], [mx + nx, my + ny, z], [x1, y1, z], [mx - nx, my - ny, z], 'liso', BLANCO);
  };
  const trebol = (cx, cy, s, z) => {
    petalo(cx, cy - s * 0.6, cx, cy + s, s * 0.4, z);
    petalo(cx, cy - s * 0.6, cx - s * 1.25, cy + s * 0.05, s * 0.38, z);
    petalo(cx, cy - s * 0.6, cx + s * 1.25, cy + s * 0.05, s * 0.38, z);
  };

  // ---------- red crown strip and rooftop sign ----------
  caja(12, 33.5, 33.78, 34.1, -0.07, 0, 'liso', ROJO);
  caja(0, 12, 33.75, 35.1, -0.12, 0, 'liso', ROJO);
  aviso('frente', 2.9, 11.2, 33.82, 35.03, -0.14, 'mapfre', { fondo: ROJO, tinta: BLANCO });
  trebol(1.75, 34.35, 0.5, -0.15);

  // ---------- ground floor shopfronts ----------
  const Z = 1.3, S0 = 3.05, S1 = 3.9, B = 0.45, T = 5.15;
  const vit = (a, b, y0, y1, nx, c, z) =>
    ventana('frente', a, b, y0, y1, z, { vidrio: c, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1 });
  for (const c of [[0.5, 0.8], [15.4, 15.8], [23.1, 23.5], [30.2, 30.5]])
    caja(c[0], c[1], B, G, 0.95, Z, 'metal', NEGRO);
  caja(9.2, 9.6, B, G, 1.1, Z, 'metal', NEGRO);
  // Banco de Occidente
  vit(0.8, 9.2, B, S0, 6, 0x35414a, Z);
  vit(0.8, 9.2, S1, T, 6, VID, Z);
  caja(0.5, 15.4, S0, S1, 1.0, Z, 'liso', NAVY);
  aviso('frente', 3.7, 7.9, 3.17, 3.78, 0.98, 'Banco de Occidente', { fondo: NAVY, tinta: BLANCO });
  rombo(3.35, 3.48, 0.3, 0.3, 0.97, BLANCO);
  rombo(3.35, 3.48, 0.13, 0.13, 0.96, NAVY);
  // grey blind panels
  for (const q of [[9.6, 11.6], [11.65, 13.5]]) {
    pano('frente', q[0], q[1], B, S0, 1.27, 'liso', 0x96989a);
    pano('frente', q[0], q[1], S1, T, 1.27, 'liso', 0x96989a);
  }
  pano('frente', 13.55, 15.4, S1, T, 1.27, 'liso', 0x96989a);
  vit(13.55, 15.4, B, S0, 2, 0x5a636a, Z);
  rombo(14.45, 3.56, 0.24, 0.24, 0.98, BLANCO);
  rombo(14.45, 3.56, 0.12, 0.12, 0.97, NAVY);
  aviso('frente', 14.05, 14.85, 3.1, 3.27, 0.98, 'RedAval', { fondo: NAVY, tinta: BLANCO });

  // graphic line pattern used on the mapfre glass
  const lineas = (x0, y0, n, paso, h, z, c) => {
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso, y = y0 + (i % 3) * h, y2 = y0 + ((i + 1) % 3) * h;
      pano('frente', a, a + paso, y, y + 0.03, z, 'liso', c);
      if (i < n - 1) pano('frente', a + paso - 0.03, a + paso, Math.min(y, y2), Math.max(y, y2) + 0.03, z, 'liso', c);
    }
  };
  // mapfre office, left
  vit(15.8, 20.6, B, S0, 3, 0x4a4d4e, Z);
  vit(20.6, 23.1, B, S0, 1, 0x98a09f, Z);
  for (let i = 0; i < 3; i++)
    pano('frente', 15.8 + i * 2.44, 18.2 + i * 2.44, S1, T, 1.27, 'liso', 0xa3a4a3);
  lineas(15.9, 4.2, 10, 0.71, 0.27, 1.25, 0x4c4e50);
  lineas(16.0, 1.2, 6, 0.7, 0.24, 1.21, 0xd8d8d4);
  caja(15.8, 23.1, S0, S1, 0.95, Z, 'liso', ROJO);
  aviso('frente', 18.4, 21.5, 3.12, 3.83, 0.93, 'mapfre', { fondo: ROJO, tinta: BLANCO });
  trebol(17.9, 3.45, 0.29, 0.92);
  // Torre mapfre entrance: tall warm glass hall
  const HALL = 0x54483d;
  vit(23.5, 30.2, S0, T, 4, HALL, Z);
  vit(23.5, 25.1, B, S0, 1, HALL, Z);
  vit(25.1, 28.5, B, S0, 4, 0x4a4038, Z);
  vit(28.5, 30.2, B, S0, 1, HALL, Z);
  caja(23.5, 30.2, S0 - 0.06, S0 + 0.06, 1.18, Z, 'metal', NEGRO);
  aviso('frente', 25.0, 26.5, 3.8, 4.22, 1.2, 'Torre', { fondo: HALL, tinta: BLANCO });
  aviso('frente', 25.0, 28.1, 3.18, 3.8, 1.2, 'mapfre', { fondo: HALL, tinta: BLANCO });
  aviso('frente', 23.9, 24.8, 2.6, 2.9, 1.2, '91-46', { fondo: HALL, tinta: BLANCO });
  pano('frente', 25.2, 28.4, 1.5, 1.62, 1.21, 'liso', 0xb9b4aa);
  for (const x of [26.7, 26.95])
    caja(x - 0.02, x + 0.02, 1.1, 2.1, 1.17, Z, 'metal', 0xb5b7b9);
  ventana('der', 1.35, 4.25, B, T, 30.5, { vidrio: HALL, marco: NEGRO, nx: 2, ny: 2 });
  // mapfre office, right, on the rear plane under the overhang
  const Z2 = 4.3;
  caja(30.5, 30.8, B, G, 4.05, Z2, 'metal', NEGRO);
  caja(36.15, 36.47, 0, G, 4.02, Z2, 'metal', NEGRO);
  vit(30.8, 34.4, B, S0, 3, 0x59605f, Z2);
  vit(34.4, 36.15, B, S0, 2, 0x4a4d4e, Z2);
  vit(30.8, 36.15, S1, T, 4, VID, Z2);
  pano('frente', 31.0, 33.3, 1.0, 2.65, 4.21, 'liso', 0xe9e7e6);
  aviso('frente', 31.3, 32.6, 2.15, 2.5, 4.2, 'Somos', { fondo: 0xe9e7e6, tinta: ROJO });
  pano('frente', 34.65, 35.1, 1.75, 2.2, 4.21, 'liso', ROJO);
  caja(30.8, 36.15, S0, S1, 4.03, Z2, 'liso', ROJO);
  aviso('frente', 32.4, 35.4, 3.12, 3.83, 4.015, 'mapfre', { fondo: ROJO, tinta: BLANCO });
  trebol(31.85, 3.45, 0.29, 4.01);

  // left side ground floor
  ventana('izq', 1.4, 9.0, B, S0, 0.5, { vidrio: 0x35414a, marco: NEGRO, nx: 5 });
  ventana('izq', 1.4, 9.0, S1, T, 0.5, { vidrio: VID, marco: NEGRO, nx: 5 });
  caja(0.3, 0.5, S0, S1, 1.0, 9.0, 'liso', NAVY);
  caja(0.25, 0.5, 0, G, 9.0, 9.4, 'metal', NEGRO);
  for (let i = 0; i < 2; i++)
    pano('izq', 9.6 + i * 3.4, 12.8 + i * 3.4, B, T, 0.47, 'liso', 0x85888a);
  // service doors at the back
  pano('fondo', 6, 8.4, 0, 2.6, 19.5, 'metal', 0x33373b);
  pano('fondo', 20, 24, 0, 3.0, 19.5, 'metal', 0x5b5f63);

  // ---------- roof ----------
  techo(R, 33.15, R, 13, 34.42, 'concreto', TECHO);
  techo(R, 30, 13, 16.5, 34.42, 'concreto', TECHO);
  techo(2, 30, 16.5, 19.5, 34.42, 'concreto', TECHO);
  caja(2, 30, 34.4, TOP, 19.25, 19.5, 'concreto', CON);
  caja(29.75, 30, 34.4, TOP, 13, 19.25, 'concreto', CON);
  caja(30, 33.15, 34.4, TOP, 12.75, 13, 'concreto', CON);
  caja(R, 2.25, 34.4, TOP, 16.25, 16.5, 'concreto', CON);
  caja(2, 2.25, 34.4, TOP, 16.5, 19.25, 'concreto', CON);
  // set-back dark penthouse and plant
  caja(5, 22, 34.4, 37.0, 2.6, 12, 'liso', 0x43474c);
  caja(4.85, 22.15, 37.0, 37.12, 2.45, 12.15, 'liso', 0x303337);
  for (let x = 6.5; x < 21.5; x += 1.5)
    pano('frente', x - 0.02, x + 0.02, 34.42, 37.0, 2.59, 'liso', 0x2e3135);
  caja(24.5, 27.5, 34.4, 35.8, 8, 11, 'metal', 0x8b8f92);
  // service core roof and its railing
  techo(33.15, 36.47, 4.35, 13, 35.92, 'concreto', TECHO);
  baranda('der', 4.4, 12.95, 35.9, 36.38, { alto: 1.1, color: 0x3a3e42, cada: 0.9 });
  baranda('frente', 33.25, 36.38, 35.9, 4.42, { alto: 1.1, color: 0x3a3e42, cada: 0.9 });
  baranda('fondo', 33.25, 36.38, 35.9, 12.9, { alto: 1.1, color: 0x3a3e42, cada: 0.9 });
}
