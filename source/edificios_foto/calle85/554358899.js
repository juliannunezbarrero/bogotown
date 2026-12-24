export const medidas = { ancho: 15.1, fondo: 23.1, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 1.3, R = 2.1, B = 22.8, L = 0.1, W = 15.1;
  const NEGRO = 0x25272b, GRANATE = 0x7c3b3c, TERRA = 0xb0705a, LADR = 0xa5694f;
  const GRIS = 0x8f8f8c, BLANCO = 0xe6e6e2, AMAR = 0xf2b51d, MORADO = 0x5b2a86;
  const ROSA = 0xd42a68, VERDE = 0x3f9a4a, MADERA = 0xa98352, VID = 0x55636c;

  // flat disc on the front face
  const disco = (cx, cy, r, z, color) => {
    const n = 12;
    const q = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', color);
  };

  // ---------- MASSING ----------
  caja(L, W, 0, 3.6, R, B, 'concreto', 0x77736d);          // ground floor, recessed shopfronts
  caja(L, W, 3.3, 7.0, F, B, 'liso', NEGRO);               // dark second floor
  // front parapet and side copings
  caja(L, W, 7.0, 7.3, F, F + 0.2, 'liso', 0x1d1f22);
  caja(L, L + 0.2, 7.0, 7.3, F + 0.2, 8, 'liso', 0x1d1f22);
  caja(W - 0.2, W, 7.0, 7.3, F + 0.2, 5, 'liso', 0x1d1f22);
  techo(L + 0.2, W - 0.2, F + 0.2, 8, 7.02, 'concreto', GRIS);

  // rear left brick volume
  caja(L, 5.4, 7.0, 10.2, 8, B, 'ladrillo', LADR);
  caja(L, 5.4, 10.2, 10.4, 7.9, B, 'liso', BLANCO);
  techo(L + 0.1, 5.3, 8.1, B - 0.1, 10.42, 'concreto', GRIS);
  pano('frente', 1.0, 4.9, 8.0, 9.8, 7.98, 'ladrillo', 0xb5684a);
  ventana('frente', 1.5, 2.8, 8.2, 9.5, 7.98, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 3.2, 4.5, 8.2, 9.5, 7.98, {vidrio: VID, marco: BLANCO, nx: 2});

  // tall maroon volume, set back from the street
  caja(5.4, 10.8, 7.0, 13.0, 4.5, B, 'liso', GRANATE);
  pano('frente', 5.4, 10.8, 7.02, 13.0, 4.48, 'ladrillo', TERRA);
  caja(5.4, 10.8, 13.0, 13.25, 4.4, 4.65, 'liso', 0xb98068);
  caja(5.4, 10.8, 13.0, 13.25, B - 0.2, B, 'liso', GRANATE);
  caja(5.4, 5.6, 13.0, 13.25, 4.65, B - 0.2, 'liso', 0x8d4a48);
  caja(10.6, 10.8, 13.0, 13.25, 4.65, B - 0.2, 'liso', 0x8d4a48);
  techo(5.6, 10.6, 4.65, B - 0.2, 13.02, 'concreto', GRIS);
  rejilla(6.0, 10.4, 7.5, 12.7, 2, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.48, {vidrio: VID, marco: 0x55504c, nx: 2});
  }, {margenX: 0.3, margenY: 0.45});

  // right terracotta volume with a gabled top
  const gx = 13.0, gz = 5, gy = 8.6, gp = 9.9;
  caja(10.8, W, 7.0, gy, gz, B, 'liso', TERRA);
  cuad([10.8, gy, gz], [gx, gy, gz], [W, gy, gz], [gx, gp, gz], 'liso', TERRA);
  cuad([10.8, gy, B], [gx, gy, B], [W, gy, B], [gx, gp, B], 'liso', TERRA);
  cuad([10.8, gy, gz], [gx, gp, gz], [gx, gp, B], [10.8, gy, B], 'liso', 0x9a5a45);
  cuad([gx, gp, gz], [W, gy, gz], [W, gy, B], [gx, gp, B], 'liso', 0x9a5a45);
  ventana('frente', 13.0, 14.1, 7.6, 8.6, gz, {vidrio: VID, marco: 0x6a4a40, nx: 2});
  ventana('frente', 11.4, 12.4, 7.6, 8.6, gz, {vidrio: VID, marco: 0x6a4a40, nx: 2});

  // roof objects: antennas, dish, tank
  const antena = (x, z, h) => {
    caja(x - 0.03, x + 0.03, 13.0, 13.0 + h, z - 0.03, z + 0.03, 'metal', 0x777777);
    caja(x - 0.75, x + 0.75, 12.82 + h, 12.86 + h, z - 0.02, z + 0.02, 'metal', 0x888888);
    for (let i = -3; i <= 3; i++)
      caja(x + i * 0.22 - 0.012, x + i * 0.22 + 0.012, 12.82 + h, 12.86 + h, z - 0.35, z + 0.35, 'metal', 0x888888);
  };
  antena(6.4, 5.8, 1.75);
  antena(9.4, 6.4, 1.5);
  caja(5.75, 5.81, 13.0, 13.7, 7.4, 7.46, 'metal', 0x777777);
  cuad([5.65, 13.4, 7.0], [5.65, 13.5, 7.85], [5.95, 14.1, 7.85], [5.95, 14.0, 7.0], 'metal', 0xa5a8a8);
  caja(7.6, 9.4, 13.0, 14.3, 15, 17, 'concreto', 0x8c8780);

  // ---------- SECOND FLOOR FACADE ----------
  // Flor de Loto: dark panel with ornament, then white gridded window
  pano('frente', 0.25, 2.3, 3.9, 6.8, F - 0.015, 'liso', 0x303236);
  disco(1.3, 5.2, 0.55, F - 0.03, 0xb8612c);
  disco(1.3, 5.2, 0.4, F - 0.045, 0x2a2523);
  disco(1.3, 5.2, 0.2, F - 0.06, 0xd89a3c);
  ventana('frente', 2.5, 4.4, 3.85, 6.3, F, {vidrio: 0x7d8a90, marco: BLANCO, nx: 3, ny: 3, grosor: 0.08});
  // above SPID
  pano('frente', 4.65, 10.3, 3.85, 6.2, F - 0.015, 'liso', 0x4b4d50);
  rejilla(4.75, 10.2, 3.95, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F - 0.015, {vidrio: VID, marco: 0x9a9c9c, nx: 2, ny: 2});
  }, {margenX: 0.08, margenY: 0.05});
  // right end: pale panels and glazing below the dark fascia with the flag
  pano('frente', 10.6, 14.9, 3.75, 5.3, F - 0.015, 'liso', 0xc3c6c7);
  ventana('frente', 10.7, 12.6, 3.85, 5.2, F - 0.015, {vidrio: 0x7d8a90, marco: 0xd5d7d7, nx: 2});
  ventana('frente', 12.8, 14.8, 3.85, 5.2, F - 0.015, {vidrio: 0x9aa5a9, marco: 0xd5d7d7, nx: 2});
  caja(10.4, W, 5.35, 7.3, F - 0.12, F, 'liso', 0x1f2124);
  // Indian flag
  const fz = F - 0.14;
  pano('frente', 12.3, 14.3, 6.5, 6.9, fz, 'liso', 0xe58a3a);
  pano('frente', 12.3, 14.3, 6.1, 6.5, fz, 'liso', 0xf0efea);
  pano('frente', 12.3, 14.3, 5.7, 6.1, fz, 'liso', 0x2f8a45);
  disco(13.3, 6.3, 0.17, fz - 0.01, 0x2d4a94);
  disco(13.3, 6.3, 0.12, fz - 0.02, 0xf0efea);
  disco(13.3, 6.3, 0.04, fz - 0.03, 0x2d4a94);

  // ---------- GROUND FLOOR: FLOR DE LOTO ----------
  caja(L, 4.55, 2.75, 3.65, F - 0.18, R, 'liso', 0x1a1a1c);
  aviso('frente', 1.45, 4.35, 2.98, 3.4, F - 0.2, 'flor de loto', {fondo: 0x1a1a1c, tinta: 0xf0e6c8});
  aviso('frente', 2.0, 3.8, 3.42, 3.6, F - 0.2, 'Indian Restaurant', {fondo: 0x1a1a1c, tinta: 0xd8b25a});
  aviso('frente', 1.8, 4.0, 2.79, 2.96, F - 0.2, 'la India en tu paladar', {fondo: 0x1a1a1c, tinta: 0xe0d8c0});
  // lotus emblem
  disco(0.85, 3.22, 0.33, F - 0.2, 0xd9b45c);
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.5, s = Math.sin(a), c = Math.cos(a), X = 0.85, Y = 3.02, z = F - 0.215 - 0.003 * (i + 2);
    cuad([X, Y, z], [X + 0.18 * s - 0.06 * c, Y + 0.18 * c + 0.06 * s, z],
      [X + 0.36 * s, Y + 0.36 * c, z], [X + 0.18 * s + 0.06 * c, Y + 0.18 * c - 0.06 * s, z],
      'liso', i % 2 ? 0xf3e7c4 : 0xffffff);
  }
  inclinado(L + 0.1, 4.45, 2.5, F - 0.65, 2.78, F - 0.15, 'liso', 0x55534c);
  caja(L + 0.1, 4.45, 2.42, 2.5, F - 0.65, F, 'liso', 0x6b685f);
  caja(L, 0.5, 0, 2.75, F, R, 'liso', MADERA);
  caja(3.75, 4.1, 0, 2.75, F, R, 'liso', MADERA);
  caja(4.1, 4.75, 0, 2.75, F, R, 'liso', VERDE);
  pano('frente', 0.5, 3.75, 0, 2.75, R - 0.02, 'liso', 0x17181a);
  ventana('frente', 0.6, 2.2, 0.5, 2.4, R - 0.02, {vidrio: 0x2e3436, marco: 0x3b2f24, nx: 2});
  ventana('frente', 2.35, 3.6, 0.05, 2.4, R - 0.02, {vidrio: 0x2e3436, marco: 0x3b2f24, nx: 2});
  for (let i = 0; i < 4; i++) {
    const x = 0.65 + i * 0.36, z = R - 0.1;
    cuad([x, 0.5, z], [x + 0.07, 0.5, z], [x + 0.42, 2.4, z], [x + 0.35, 2.4, z], 'liso', 0x6f5334);
  }
  // black slatted planters belonging to the restaurant
  const jardinera = (a, b) => {
    caja(a, b, 0, 0.6, F - 0.45, F + 0.02, 'liso', 0x202123);
    for (let i = 0; i < 3; i++)
      caja(a, b, 0.1 + i * 0.17, 0.17 + i * 0.17, F - 0.48, F - 0.45, 'liso', 0x35373a);
    const n = 6, w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w + 0.02, a + (i + 1) * w - 0.02, 0.6, 0.95 + 0.13 * ((i * 2) % 3),
        F - 0.4, F - 0.05, 'liso', i % 2 ? 0x4c6236 : 0x3d522d);
  };
  jardinera(0.5, 2.2);
  jardinera(3.6, 5.2);

  // ---------- GROUND FLOOR: SPID ----------
  caja(4.55, 10.4, 2.7, 3.55, F - 0.2, R, 'liso', ROSA);
  caja(4.55, 10.4, 3.55, 3.75, F - 0.26, F, 'liso', AMAR);
  pano('frente', 4.55, 5.2, 2.7, 3.55, F - 0.215, 'liso', AMAR);
  pano('frente', 5.2, 6.7, 2.7, 3.55, F - 0.215, 'liso', MORADO);
  cuad([6.7, 2.7, F - 0.215], [7.0, 2.7, F - 0.215], [6.7, 3.55, F - 0.215], [6.7, 3.1, F - 0.215], 'liso', MORADO);
  disco(7.3, 3.12, 0.4, F - 0.23, 0xffffff);
  disco(7.3, 3.12, 0.35, F - 0.24, ROSA);
  aviso('frente', 7.02, 7.58, 3.0, 3.25, F - 0.25, 'SPID', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 7.8, 10.25, 2.86, 3.4, F - 0.215, 'Súper rápido!', {fondo: ROSA, tinta: 0xffffff});
  // piers
  caja(5.55, 6.15, 0, 2.7, F, R, 'liso', 0xa8408f);
  cuad([5.55, 1.9, F - 0.015], [6.15, 1.5, F - 0.015], [6.15, 2.7, F - 0.015], [5.55, 2.7, F - 0.015], 'liso', 0x8cc24a);
  caja(8.9, 9.5, 0, 2.7, F, R, 'liso', AMAR);
  caja(10.05, 10.55, 0, 2.7, F, R, 'liso', 0xc0327a);
  // door bay
  ventana('frente', 4.8, 5.5, 0.05, 2.5, R, {vidrio: 0x39424a, marco: MORADO});
  // grille bay with posters
  pano('frente', 6.15, 8.9, 0, 2.7, R - 0.02, 'liso', 0x2b2730);
  ventana('frente', 6.2, 8.85, 0.1, 2.6, R - 0.02, {vidrio: 0x39424a, marco: 0x4a3a5a, nx: 3});
  for (let i = 0; i <= 16; i++) {
    const x = 6.2 + i * 0.163;
    caja(x, x + 0.03, 0, 2.7, F + 0.3, F + 0.33, 'metal', 0x5a5560);
  }
  for (let j = 0; j < 4; j++)
    caja(6.15, 8.9, 0.3 + j * 0.6, 0.34 + j * 0.6, F + 0.28, F + 0.34, 'metal', 0x5a5560);
  aviso('frente', 6.45, 8.0, 1.95, 2.4, F + 0.26, 'SPID 24 horas', {fondo: 0xe0447c, tinta: 0xffffff});
  aviso('frente', 6.45, 8.0, 1.35, 1.8, F + 0.26, 'Pide y recoge', {fondo: 0xf0dfe6, tinta: 0xc02560});
  caja(6.45, 8.0, 1.8, 1.95, F + 0.27, F + 0.3, 'liso', ROSA);
  pano('frente', 9.5, 10.05, 0, 2.7, R - 0.02, 'metal', 0x4c4d52);

  // ---------- GROUND FLOOR: SALUDABLEMENTE NATURAL ----------
  caja(10.4, W, 2.75, 3.5, F - 0.2, R, 'liso', 0x1b1c1e);
  aviso('frente', 10.6, 14.9, 2.85, 3.4, F - 0.215, 'Saludablemente Natural!', {fondo: 0x1b1c1e, tinta: 0xf4f4f0});
  inclinado(10.45, W - 0.05, 2.55, F - 0.8, 2.8, F - 0.2, 'liso', 0x2b2c2e);
  caja(10.45, W - 0.05, 2.47, 2.55, F - 0.8, F, 'liso', 0x232426);
  // mural pier, purple / green / white
  caja(10.55, 11.7, 0, 2.75, F, R, 'liso', MORADO);
  cuad([10.6, 0.2, F - 0.015], [11.1, 0.2, F - 0.015], [11.5, 1.4, F - 0.015], [10.8, 1.5, F - 0.015], 'liso', 0x4fae62);
  cuad([10.75, 1.5, F - 0.015], [11.2, 1.5, F - 0.015], [11.1, 2.4, F - 0.015], [10.6, 2.3, F - 0.015], 'liso', 0x9bd08c);
  cuad([11.2, 1.55, F - 0.015], [11.35, 1.55, F - 0.015], [11.55, 2.4, F - 0.015], [11.4, 2.4, F - 0.015], 'liso', 0xe8e2ee);
  caja(W - 0.35, W, 0, 2.75, F, R, 'liso', 0x3a3b3d);
  pano('frente', 11.7, W - 0.35, 0, 2.75, R - 0.02, 'liso', 0x1c1e1f);
  ventana('frente', 11.8, 13.2, 0.05, 2.45, R - 0.02, {vidrio: 0x39424a, marco: 0x444648, nx: 2});
  ventana('frente', 13.3, 14.65, 0.5, 2.45, R - 0.02, {vidrio: 0x39424a, marco: 0x444648, nx: 2});
  // stacked produce crates displayed at the shopfront
  const cr = [0x2f8a45, 0x2f8a45, 0xc9342c, 0xd8622a, 0xc9342c, 0xd9b72e];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) {
    const x = 12.75 + i * 0.62, y = j * 0.29;
    caja(x, x + 0.58, y, y + 0.29, F + 0.1, R - 0.08, 'liso', cr[(j + (i === 1 && j > 2 ? 1 : 0)) % 6]);
    pano('frente', x + 0.06, x + 0.52, y + 0.09, y + 0.2, F + 0.085, 'liso', 0x3a2a24);
  }

  // ---------- SIDES (party walls) ----------
  pano('izq', F, B, 3.3, 7.0, L - 0.015, 'ladrillo', 0x96604a);
  pano('der', F, B, 3.3, 7.0, W, 'concreto', 0x6d6a66);
  ventana('izq', 5.2, 6.4, 10.8, 12.1, 5.4, {vidrio: VID, marco: 0x55504c, nx: 2});
  rejilla(9, 21, 10.6, 12.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 10.8, {vidrio: VID, marco: 0x55504c, nx: 2});
  }, {margenX: 0.7, margenY: 0.35});

  // ---------- BACK ----------
  pano('fondo', L, W, 0, 7.0, B + 0.015, 'ladrillo', 0x9a6750);
  rejilla(0.6, 14.6, 3.6, 6.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B + 0.015, {vidrio: VID, marco: 0x77736d, nx: 2});
  }, {margenX: 0.5, margenY: 0.75});
  rejilla(5.6, 10.6, 7.2, 12.8, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0x55504c, nx: 2});
  }, {margenX: 0.4, margenY: 0.65});
  ventana('fondo', 1.6, 3.9, 8.0, 9.5, B, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.2, 3.2, 0.9, 2.3, B + 0.015, {vidrio: VID, marco: 0x77736d, nx: 2});
  ventana('fondo', 11.2, 13.6, 0.9, 2.3, B + 0.015, {vidrio: VID, marco: 0x77736d, nx: 2});
  caja(6.8, 7.9, 0, 2.3, B, B + 0.06, 'metal', 0x55585a);
}
