export const medidas = { ancho: 49.7, fondo: 66.2, alto: 42.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8a89, GRIS2 = 0x777677, CLARO = 0xbdbbb6, MARRON = 0x65564d, MARRON2 = 0x4c413b;
  const NEGRO = 0x15181c, VID = 0x35404a, VID2 = 0x46525d, VLADO = 0x74838f, MARCO = 0x20252a, ROJO = 0x8e1f2b;
  const H = 3.4, Y0 = 11.6, N = 8, YT = Y0 + N * H; // YT = 38.8
  const YL = Y0 - H; // 8.2: underside of the left glass block

  const columna = (cx, cz, r, y0, y1, color) => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', color);
    }
  };

  // ───────── LEFT BLOCK: ground levels ─────────
  caja(7, 22.8, 0, 7.9, 11.5, 34.9, 'liso', MARRON2);
  caja(2.2, 7, 0, 7.9, 5.9, 13.5, 'liso', MARRON);       // large corner pier
  caja(1.8, 7, 0, 7.9, 13.5, 34.9, 'liso', MARRON2);
  caja(13.9, 15.8, 0, 7.9, 6, 8, 'liso', MARRON);        // central pier
  caja(20.3, 22.8, 0, 7.9, 6, 11.5, 'liso', MARRON);     // pier beside the podium
  // tile joints on the brown piers
  for (let k = 1; k < 7; k++) {
    const y = k * 1.15;
    caja(2.18, 7.01, y, y + 0.025, 5.88, 13.4, 'liso', 0x55483f);
    caja(13.88, 15.82, y, y + 0.025, 5.98, 8.02, 'liso', 0x55483f);
    caja(20.28, 22.8, y, y + 0.025, 5.98, 11.4, 'liso', 0x55483f);
  }
  // steps and entrance platform
  caja(7, 22.8, 0, 0.16, 4.9, 11.5, 'concreto', 0x55575a);
  caja(7, 22.8, 0.16, 0.32, 5.3, 11.5, 'concreto', 0x606265);
  caja(7, 22.8, 0.32, 0.48, 5.7, 11.5, 'concreto', 0x6b6d70);
  // recessed lobby
  caja(7, 13.9, 0.48, 3.9, 10.4, 11.5, 'liso', MARRON2);
  caja(7, 20.3, 3.9, 5.1, 9.6, 11.5, 'liso', 0x9b9792);
  baranda('frente', 7, 20.3, 5.1, 9.7, {alto: 0.9, color: 0x33363a, vidrio: 0x5a6670});
  ventana('frente', 7, 20.3, 5.1, 7.9, 11.45, {vidrio: 0x2b333b, marco: MARCO, nx: 10, ny: 1});
  ventana('frente', 14.2, 17.8, 0.48, 3.9, 11.45, {vidrio: 0x28303a, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 17.9, 20.3, 0.48, 3.9, 11.45, {vidrio: 0x3a4650, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 7.8, 12.6, 1.7, 3.1, 10.36, 'asurion', {fondo: MARRON2, tinta: 0xd8d8d8});
  aviso('frente', 2.7, 6.5, 4.5, 5.1, 5.85, 'Av. 26 85B - 09', {fondo: MARRON, tinta: 0x25201d});
  aviso('frente', 3.2, 5.8, 3.6, 4.3, 5.85, 'asurion', {fondo: MARRON, tinta: 0xf2f2f2});
  aviso('frente', 3.7, 5.1, 2.2, 3.4, 5.85, 'Great Place To Work', {fondo: 0xd8322f, tinta: 0xffffff});
  aviso('frente', 3.7, 5.1, 1.65, 2.2, 5.85, 'Certified', {fondo: 0x17264f, tinta: 0xffffff});

  // first-floor glazed volume on the left side
  caja(0.5, 7, 4.5, 7.9, 13.6, 34.7, 'vidrio', VID2);
  caja(0.2, 7, 3.5, 4.6, 13.5, 34.8, 'liso', 0x7d7c7b);
  for (let k = 0; k <= 14; k++) {
    const z = 13.6 + k * 1.5;
    caja(0.43, 0.52, 4.6, 7.9, z, z + 0.07, 'metal', MARCO);
  }
  caja(0.44, 0.52, 5.7, 5.77, 13.6, 34.7, 'metal', MARCO);
  for (let k = 0; k < 5; k++)
    ventana('izq', 14 + k * 4.1, 17.6 + k * 4.1, 0.15, 3.4, 1.78, {vidrio: 0x2d3740, marco: MARCO, nx: 3, ny: 1});

  // ───────── LEFT BLOCK: dark curtain-wall volume ─────────
  caja(0.5, 22.8, 7.9, YL, 4.75, 34.9, 'liso', 0x5d5149);
  caja(0.5, 21.2, YL, YT, 4.75, 34.9, 'vidrio', VID);
  pano('izq', 4.8, 34.85, YL, YT, 0.48, 'vidrio', VLADO);
  caja(21.2, 22.8, YL, YT, 7, 34.9, 'vidrio', 0x1d2329); // recessed joint between blocks
  // zigzag ceiling lights
  const zig = (x, z, n) => {
    let px = x, pz = z;
    for (let k = 0; k < n; k++) {
      const qx = px + (k % 2 ? 0.5 : 1.3), qz = pz + (k % 2 ? 0.55 : 0.05);
      cuad([px, 7.87, pz], [qx, 7.87, qz], [qx, 7.87, qz + 0.12], [px, 7.87, pz + 0.12], 'liso', 0xffe7a3);
      px = qx; pz = qz;
    }
  };
  zig(7.6, 5.5, 5); zig(8.4, 7.4, 5); zig(12, 5.3, 4); zig(16.2, 5.4, 4); zig(16.4, 7, 4); zig(16, 8.6, 4);
  // front mullions
  for (let k = 0; k <= 17; k++) {
    const x = 0.5 + k * (20.63 / 17);
    caja(x, x + 0.07, YL, YT, 4.67, 4.77, 'metal', MARCO);
  }
  // left side mullions
  for (let k = 0; k <= 20; k++) {
    const z = 4.8 + k * 1.5;
    caja(0.42, 0.52, YL, YT, z, z + 0.06, 'metal', 0x3a4249);
  }
  // black vertical groove near the corner
  caja(1.75, 2.1, YL, YT, 4.58, 4.78, 'metal', NEGRO);
  for (let i = 0; i <= N; i++) {
    const y = YL + i * H;
    caja(0.45, 21.2, y, y + 0.09, 4.65, 4.77, 'metal', MARCO);
    caja(0.45, 21.2, y + 0.75, y + 0.81, 4.67, 4.77, 'metal', MARCO);
    caja(0.45, 21.2, y + 2.75, y + 2.8, 4.68, 4.77, 'metal', MARCO);
    pano('frente', 0.5, 21.2, y + 0.09, y + 0.75, 4.735, 'vidrio', 0x262e36);
    // side ledges with their dark shadow band
    caja(0.06, 0.5, y, y + 0.28, 4.5, 34.9, 'metal', 0x23282d);
    caja(0.4, 0.5, y + 1.15, y + 1.2, 4.8, 34.9, 'metal', 0x3a4249);
    // deep black fins on the left quarter of the front
    if (i > 0) caja(2.1, 7.4, y - 0.12, y + 0.2, 4.4, 4.77, 'metal', NEGRO);
    // stepped ledges inside the joint
    caja(21.2, 22.8, y, y + 0.3, 5.6, 7, 'metal', 0x22272c);
    caja(21.2, 22.1, y + 0.3, y + 1.25, 5.7, 7, 'vidrio', 0x2b333b);
    // opened awning windows
    const c = [3, 5, 11, 14, 8];
    for (let k = 0; k < 3; k++) {
      const n = c[(i * 2 + k * 2) % 5], x = 0.5 + n * (20.63 / 17);
      ventana('frente', x + 0.05, x + 1.2, y + 2.2, y + 2.75, 4.68, {vidrio: 0x596875, marco: NEGRO, saliente: 0.16});
      const z = 4.8 + ((i * 5 + k * 6) % 19) * 1.5;
      ventana('izq', z + 0.05, z + 1.45, y + 1.2, y + 1.75, 0.42, {vidrio: 0x3c4954, marco: NEGRO, saliente: 0.15});
    }
  }
  // back of the left block
  for (let i = 0; i <= N; i++) {
    const y = YL + i * H;
    pano('fondo', 0.5, 22.8, y, y + 1, 34.93, 'liso', GRIS2);
  }

  // ───────── RIGHT BLOCK: ground floor ─────────
  caja(22.8, 49, 0, 0.16, 2.9, 9, 'concreto', 0x55575a);
  caja(22.8, 48.8, 0.16, 0.32, 3.2, 9, 'concreto', 0x606265);
  caja(22.8, 48.6, 0.32, 0.48, 3.5, 9, 'concreto', 0x6b6d70);
  caja(31.8, 47.8, 0, 4.2, 5.7, 65.8, 'liso', 0x3b3634);
  caja(22.8, 31.8, 0, 4.2, 9, 34.9, 'liso', MARRON2);
  caja(26.7, 31.8, 0, 4.2, 34.9, 65.8, 'concreto', GRIS2);
  caja(22.8, 24.6, 0, 4.2, 4, 9, 'liso', MARRON);
  caja(24.6, 27, 0.48, 4.2, 8.4, 9, 'liso', 0x99928b);
  ventana('frente', 27.1, 31.7, 0.48, 3.7, 8.97, {vidrio: 0x2a333b, marco: MARCO, nx: 5, ny: 1});
  const cols = [31.8, 39.2, 46.6];
  for (const x of cols) {
    columna(x, 4.7, 0.72, 0, 4.2, MARRON);
    columna(x, 5, 0.72, 10, Y0, MARRON);
    pano('frente', x - 0.12, x + 0.12, 1.9, 2.2, 3.97, 'liso', 0xe4e6e8);
  }
  for (let s = 0; s < 2; s++) {
    const a = s ? 39.95 : 32.55, b = s ? 45.85 : 38.45;
    ventana('frente', a, a + 1.9, 0.48, 3.2, 5.67, {vidrio: 0x2c363f, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', a + 1.9, b - 1.9, 0.48, 3.2, 5.67, {vidrio: 0x3a4853, marco: 0x4a4f54, nx: 2, ny: 1});
    ventana('frente', b - 1.9, b, 0.48, 3.2, 5.67, {vidrio: 0x2c363f, marco: MARCO, nx: 2, ny: 1});
    caja(a, b, 3.25, 4.1, 5.35, 5.72, 'liso', ROJO);
    aviso('frente', a + 1.5, b - 1.3, 3.35, 4, 5.32, 'La Hipotecaria', {fondo: ROJO, tinta: 0xffffff});
    // little house logo
    cuad([a + 0.75, 3.75, 5.31], [a + 1.05, 3.98, 5.31], [a + 1.35, 3.75, 5.31], [a + 1.05, 3.8, 5.31], 'liso', 0xffffff);
    pano('frente', a + 0.88, a + 1.22, 3.45, 3.72, 5.31, 'liso', 0xffffff);
  }
  for (let k = 0; k < 9; k++)
    ventana('der', 8 + k * 6.3, 12.6 + k * 6.3, 0.9, 3.5, 47.82, {vidrio: 0x252d34, marco: NEGRO, nx: 4, ny: 1});

  // ───────── RIGHT BLOCK: grey podium box ─────────
  const PX = 49.4;
  caja(22.8, PX, 4.2, 10, 2.95, 34.9, 'liso', GRIS);
  caja(26.7, PX, 4.2, 10, 34.9, 65.9, 'liso', GRIS);
  caja(22.8, PX, 4.2, 5.55, 2.45, 2.95, 'liso', GRIS);
  caja(22.8, PX, 8.6, 10, 2.45, 2.95, 'liso', GRIS);
  caja(22.8, 23.9, 5.55, 8.6, 2.45, 2.95, 'liso', GRIS);
  caja(48.3, PX, 5.55, 8.6, 2.45, 2.95, 'liso', GRIS);
  ventana('frente', 23.9, 48.3, 5.55, 8.6, 2.9, {vidrio: VID, marco: MARCO, nx: 22, ny: 1});
  caja(23.9, 48.3, 6.5, 6.56, 2.82, 2.93, 'metal', MARCO);
  caja(23.9, 48.3, 8.05, 8.1, 2.82, 2.93, 'metal', MARCO);
  for (const n of [2, 6, 13, 19]) {
    const x = 23.9 + n * 24.4 / 22;
    ventana('frente', x, x + 1.1, 5.95, 6.5, 2.86, {vidrio: 0x62717d, marco: MARCO, saliente: 0.18});
  }
  // side of the podium: long strip window and panel joints
  for (let k = 0; k < 4; k++)
    ventana('der', 12 + k * 13, 25 + k * 13, 5.6, 8.5, PX + 0.01, {vidrio: VLADO, marco: 0x4b5157, nx: 9, ny: 2});
  for (let k = 0; k < 7; k++)
    pano('der', 3.8 + k * 1.3, 3.83 + k * 1.3, 4.2, 10, PX + 0.012, 'liso', GRIS2);

  // recessed storey between podium and tower
  caja(25, 46.8, 10, Y0, 6.6, 34.9, 'vidrio', 0x252c33);
  caja(27.5, 46.8, 10, Y0, 34.9, 64.5, 'vidrio', 0x252c33);
  for (let k = 0; k <= 12; k++)
    caja(25 + k * 1.8, 25.08 + k * 1.8, 10, Y0, 6.53, 6.62, 'metal', MARCO);
  for (let k = 0; k < 7; k++) columna(47.6, 13 + k * 8.2, 0.6, 10, Y0, MARRON);

  // ───────── RIGHT BLOCK: tower ─────────
  const YR = YT - H; // floor of the top storey
  caja(23.2, 48.6, Y0, YR, 3.6, 34.9, 'vidrio', VID);
  caja(26.7, 48.6, Y0, YT, 34.9, 65.6, 'vidrio', VID2);
  caja(23.2, 48.6, YR, YT, 4.5, 34.9, 'vidrio', 0x2c353e);
  // front mullions
  for (let k = 0; k <= 21; k++) {
    const x = 23.2 + k * (25.33 / 21);
    caja(x, x + 0.07, Y0, YR, 3.52, 3.62, 'metal', MARCO);
    caja(x, x + 0.07, YR, YT, 4.42, 4.52, 'metal', MARCO);
  }
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, hb = i === 0 ? 1.05 : 0.72, zf = i === N - 1 ? 4.5 : 3.6;
    // light band wrapping the left return
    caja(22.8, 48.6, y, y + hb, 3, 4.6, 'liso', CLARO);
    caja(22.8, 23.2, y, y + hb, 4.6, 8, 'liso', CLARO);
    caja(23.2, 48.6, y + 1.42, y + 1.48, zf - 0.07, zf + 0.02, 'metal', MARCO);
    caja(23.2, 48.6, y + 2.85, y + 2.9, zf - 0.06, zf + 0.02, 'metal', MARCO);
    for (let k = 0; k < 4; k++) {
      const n = (i * 7 + k * 5 + (k % 2) * 2) % 21, x = 23.2 + n * (25.33 / 21);
      ventana('frente', x + 0.06, x + 1.2, y + 1.48, y + 2, zf - 0.05, {vidrio: 0x5d6b77, marco: NEGRO, saliente: 0.18});
    }
    // right side: slit in the solid panel, then ribbon glazing
    ventana('der', 4.6, 9.4, y + 1.5, y + 2.25, 49.21, {vidrio: 0x1d2329, marco: NEGRO, nx: 3, ny: 1});
    caja(48.6, 49.15, y, y + 1.05, 14.5, 65.9, 'liso', 0xa3a5a6);
    caja(48.6, 48.68, y + 1.65, y + 1.7, 14.5, 65.6, 'metal', MARCO);
    for (let k = 0; k < 7; k++) {
      const z = 15.4 + ((i * 3 + k * 5) % 33) * 1.5;
      ventana('der', z + 0.05, z + 1.45, y + 1.7, y + 2.3, 48.66, {vidrio: 0x2a333b, marco: NEGRO, saliente: 0.2});
    }
    // back face
    caja(26.7, 49.15, y, y + 1.1, 65.6, 65.95, 'liso', 0x9a9a99);
    // inner side above the rear wing
    caja(26.62, 26.75, y, y + 1.1, 34.95, 65.6, 'liso', 0x9a9a99);
  }
  // mullions on the right side, back and inner side
  for (let k = 0; k <= 34; k++) {
    const z = 14.5 + k * 1.5;
    if (z < 65.5) caja(48.58, 48.68, Y0, YT, z, z + 0.06, 'metal', MARCO);
  }
  for (let k = 0; k <= 14; k++)
    caja(26.75 + k * 1.55, 26.82 + k * 1.55, Y0, YT, 65.58, 65.68, 'metal', MARCO);
  for (let k = 0; k <= 15; k++)
    caja(26.63, 26.72, Y0, YT, 35 + k * 2, 35.07 + k * 2, 'metal', MARCO);
  // grey frame: right wall and roof slab
  caja(48.6, 49.2, Y0 - 0.5, YT + 1.2, 2.8, 14.5, 'liso', GRIS);
  for (let k = 1; k < 8; k++)
    pano('der', 2.85, 14.45, Y0 + k * H, Y0 + k * H + 0.04, 49.215, 'liso', GRIS2);
  caja(22.8, 48.6, YT, YT + 1.2, 2.8, 34.9, 'liso', GRIS2);
  caja(48.6, 49.2, YT, YT + 1.2, 14.5, 34.9, 'liso', GRIS2);
  caja(26.65, 49.2, YT, YT + 1.2, 34.9, 65.95, 'liso', GRIS2);
  caja(22.8, 23.2, YR, YT, 3, 6.5, 'liso', GRIS2);
  aviso('frente', 44.6, 48.4, YT + 0.2, YT + 1.05, 2.77, 'asurion', {fondo: GRIS2, tinta: 0xe9e9e9});

  // ───────── ROOFS ─────────
  techo(23.2, 48.8, 3.2, 34.8, YT + 1.22, 'concreto', 0x8f8f8c);
  techo(27, 48.8, 34.8, 65.6, YT + 1.22, 'concreto', 0x8f8f8c);
  caja(0.5, 22.8, YT, YT + 0.12, 7, 34.9, 'concreto', 0x8a8a87);
  caja(0.5, 21.2, YT, YT + 0.12, 4.75, 7, 'concreto', 0x8a8a87);
  caja(0.4, 21.2, YT, YT + 0.95, 4.65, 4.95, 'metal', 0x2a3036);
  caja(0.4, 0.7, YT, YT + 0.95, 4.95, 34.9, 'metal', 0x2a3036);
  caja(0.7, 22.8, YT, YT + 0.95, 34.6, 34.9, 'metal', 0x2a3036);
  caja(27, 39, YT + 1.2, 42.6, 18, 29, 'concreto', 0x9a9995);
  for (let k = 0; k < 6; k++)
    pano('frente', 28 + k * 1.7, 29.3 + k * 1.7, YT + 1.6, 42, 17.98, 'metal', 0x5b5f63);
  caja(8, 16, YT + 0.1, 41.6, 17, 26, 'concreto', 0x94938f);
  for (let k = 0; k < 4; k++) {
    caja(32, 35, YT + 1.2, YT + 2.6, 38 + k * 5, 41 + k * 5, 'metal', 0xa9adaf);
    caja(39, 42, YT + 1.2, YT + 2.6, 38 + k * 5, 41 + k * 5, 'metal', 0xa9adaf);
  }

  // ───────── LOW REAR WING (inferred) ─────────
  const YW = 11.2;
  caja(0.75, 16.2, 0, YW, 37.7, 63.6, 'concreto', 0x92908c);
  caja(16.2, 26.7, 0, YW, 42.3, 60.2, 'concreto', 0x92908c);
  techo(1, 16, 38, 63.3, YW + 0.02, 'concreto', 0x7f7f7c);
  techo(16.2, 26.4, 42.6, 59.9, YW + 0.02, 'concreto', 0x7f7f7c);
  caja(0.75, 1, YW, YW + 0.8, 37.7, 63.6, 'concreto', 0x92908c);
  caja(1, 16.2, YW, YW + 0.8, 63.35, 63.6, 'concreto', 0x92908c);
  for (let j = 0; j < 3; j++) {
    const y = 1.1 + j * 3.6;
    for (let k = 0; k < 4; k++)
      ventana('izq', 38.8 + k * 6.2, 43.8 + k * 6.2, y, y + 1.7, 0.74, {vidrio: VID2, marco: MARCO, nx: 4, ny: 1});
    for (let k = 0; k < 2; k++)
      ventana('fondo', 1.8 + k * 7.2, 7.8 + k * 7.2, y, y + 1.7, 63.61, {vidrio: VID2, marco: MARCO, nx: 4, ny: 1});
    ventana('fondo', 17.5, 25.5, y, y + 1.7, 60.21, {vidrio: VID2, marco: MARCO, nx: 5, ny: 1});
  }
}
