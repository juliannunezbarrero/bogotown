export const medidas = { ancho: 131.8, fondo: 293.7, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d6, JUNTA = 0xa4a8ab, NEGRO = 0x292b2f, AZUL = 0x25418f, LAD = 0xa9694b;
  const GRIS = 0x8f9496, VID = 0x5f7480, OSC = 0x15171a, NISS = 0x2c3038;

  // ---------- helpers ----------
  // front wall of depth D with real openings [a, b, y0, y1]
  function muro(x0, x1, H, D, col, huecos){
    let x = x0;
    for (const [a, b, y0, y1] of huecos){
      if (a > x) caja(x, a, 0, H, 0, D, 'liso', col);
      caja(a, b, y1, H, 0, D, 'liso', col);
      cuad([a, y1, 0], [b, y1, 0], [b, y1, D], [a, y1, D], 'liso', col);
      if (y0 > 0) caja(a, b, 0, y0, 0, D, 'liso', col);
      x = b;
    }
    if (x < x1) caja(x, x1, 0, H, 0, D, 'liso', col);
  }
  function aro(cx, cy, r, w, p, col, t0, t1, n){
    for (let i = 0; i < n; i++){
      const t = t0 + (t1 - t0) * i / n, u = t0 + (t1 - t0) * (i + 1) / n, q = r - w;
      cuad([cx + r * Math.cos(t), cy + r * Math.sin(t), p], [cx + r * Math.cos(u), cy + r * Math.sin(u), p],
           [cx + q * Math.cos(u), cy + q * Math.sin(u), p], [cx + q * Math.cos(t), cy + q * Math.sin(t), p], 'liso', col);
    }
  }
  function rombo(cx, cy, rx, ry, w, p, col){
    const P = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let i = 0; i < 4; i++){
      const a = P[i], b = P[(i + 1) % 4], k = 1 - w;
      cuad([cx + a[0] * rx, cy + a[1] * ry, p], [cx + b[0] * rx, cy + b[1] * ry, p],
           [cx + b[0] * rx * k, cy + b[1] * ry * k, p], [cx + a[0] * rx * k, cy + a[1] * ry * k, p], 'liso', col);
    }
  }
  function foco(x, H, zf){
    caja(x - 0.04, x + 0.04, H - 0.05, H + 0.3, zf, zf + 0.3, 'metal', 0x33363a);
    caja(x - 0.04, x + 0.04, H + 0.22, H + 0.3, zf - 0.7, zf + 0.1, 'metal', 0x33363a);
    caja(x - 0.4, x + 0.4, H + 0.18, H + 0.36, zf - 0.95, zf - 0.6, 'metal', 0x2b2e31);
  }

  // ---------- 1. NISSAN / DINISSAN (0 - 22.7) ----------
  muro(0, 22.7, 11, 1.2, NISS, [[0.4, 4.4, 5.7, 7.1], [5, 10.3, 0.15, 6.9], [11.5, 15.7, 0.15, 6.9], [16.7, 22.2, 0.15, 6.9]]);
  pano('frente', 0.4, 4.4, 5.7, 7.1, 0.6, 'liso', OSC);
  for (let i = 0; i < 14; i++) caja(0.5 + i * 0.29, 0.58 + i * 0.29, 5.7, 7.1, 0.1, 0.2, 'metal', 0x4a4f57);
  caja(0.4, 4.4, 6.36, 6.44, 0.08, 0.22, 'metal', 0x4a4f57);
  for (const [a, b] of [[5, 10.3], [11.5, 15.7], [16.7, 22.2]]){
    ventana('frente', a, b, 4.1, 6.9, 0.35, {vidrio: VID, marco: 0x1d2024, nx: 3, ny: 2});
    ventana('frente', a, b, 0.15, 4.0, 0.35, {vidrio: 0x4d616c, marco: 0x1d2024, nx: 3, ny: 1});
    caja(a, b, 3.95, 4.15, 0.12, 0.4, 'metal', 0x1d2024);
  }
  for (const x of [4.7, 10.9, 16.2]) caja(x - 0.2, x + 0.2, 0, 8.7, -0.15, 0, 'liso', 0x23262c);
  for (const x of [1.55, 3.1]) pano('frente', x, x + 0.03, 0, 5.6, -0.012, 'liso', 0x1c1f24);
  caja(0, 22.7, 7.6, 7.72, -0.12, 0, 'metal', 0x1d2024);
  // white fascia
  caja(0, 11.8, 8.7, 11, -0.4, 0, 'liso', BLANCO);
  caja(15.7, 22.7, 8.7, 11, -0.4, 0, 'liso', BLANCO);
  cuad([0, 8.7, -0.4], [22.7, 8.7, -0.4], [22.7, 8.7, 0], [0, 8.7, 0], 'liso', GRIS);
  for (const x of [2.95, 5.9, 8.85, 18, 20.35]) pano('frente', x, x + 0.03, 8.7, 11, -0.41, 'liso', JUNTA);
  aviso('frente', 0.9, 10.1, 9.15, 10.55, -0.43, 'NISSAN', {fondo: BLANCO, tinta: 0x4b5054});
  aviso('frente', 16.6, 22, 9.2, 10.5, -0.43, 'Dinissan', {fondo: BLANCO, tinta: 0x5a5f63});
  caja(11.8, 15.7, 7.2, 11, -0.5, 0, 'liso', 0xb8323a);
  aro(13.75, 9.1, 1.35, 0.16, -0.53, 0xf0f0f0, 0.25, Math.PI - 0.25, 12);
  aro(13.75, 9.1, 1.35, 0.16, -0.53, 0xf0f0f0, Math.PI + 0.25, 2 * Math.PI - 0.25, 12);
  aviso('frente', 12.25, 15.25, 8.85, 9.35, -0.53, 'NISSAN', {fondo: 0xb8323a, tinta: 0xffffff});

  // ---------- 2. VOLVO / RENAULT TRUCKS / ANDINA (22.7 - 70) ----------
  muro(22.7, 70, 10.9, 5, BLANCO, [
    [24, 28.5, 0.3, 3.7], [29, 33.5, 0.3, 3.7],
    [40.5, 45.8, 0, 6.2], [46.8, 51.9, 0, 6.4],
    [52.6, 57.7, 1.3, 6.5], [58.6, 64.3, 1.3, 6.5], [66.2, 68.4, 0, 2.7]]);
  caja(22.7, 70, 0, 10.5, 5, 14, 'liso', 0xbfc2c3);
  for (const [a, b] of [[24, 28.5], [29, 33.5]])
    ventana('frente', a, b, 0.3, 3.7, 0.3, {vidrio: VID, marco: 0x6b7176, nx: 3, ny: 1});
  for (const [a, b] of [[24, 28.5], [29, 33.5], [34, 39.8]])
    ventana('frente', a, b, 5, 6.8, 0, {vidrio: 0x7d8f96, marco: 0x8b9195, nx: 3, ny: 2});
  // gate 1: open bay with fence
  pano('frente', 40.5, 45.8, 0, 6.2, 4.97, 'liso', 0x9da1a1);
  pano('frente', 42.6, 43.7, 0, 2.5, 4.94, 'liso', OSC);
  techo(40.5, 45.8, 0, 5, 0.03, 'concreto', 0x85868a);
  baranda('frente', 40.5, 45.8, 0, 0.3, {alto: 2.7, color: 0x8c9296, cada: 0.25});
  // gate 2: dark workshop bay
  pano('frente', 46.8, 51.9, 0, 6.4, 4.97, 'liso', 0x24272a);
  techo(46.8, 51.9, 0, 5, 0.03, 'concreto', 0x6f7073);
  caja(46.8, 51.9, 5.5, 6.4, 0.3, 0.6, 'metal', 0x4b5055);
  // big glazed bays with white louvre bars
  for (const [a, b] of [[52.6, 57.7], [58.6, 64.3]]){
    ventana('frente', a, b, 1.3, 6.5, 0.25, {vidrio: 0x55666c, marco: 0xc4c8ca, nx: 2, ny: 5});
    caja(a, b, 4.85, 5.1, 0.08, 0.3, 'metal', 0xdadddd);
  }
  pano('frente', 66.2, 68.4, 0, 2.7, 0.3, 'metal', 0x6d7378);
  pano('frente', 67.28, 67.32, 0, 2.7, 0.28, 'liso', OSC);
  // grey portal surrounds
  caja(40, 52.2, 6.45, 7.05, -0.08, 0, 'liso', 0xa3a7a9);
  for (const x of [40, 45.95, 52]) caja(x, x + 0.45, 0, 6.45, -0.08, 0, 'liso', 0xa3a7a9);
  caja(22.7, 40, 0, 0.3, -0.05, 0, 'concreto', GRIS);
  caja(52.6, 66.2, 0, 0.3, -0.05, 0, 'concreto', GRIS);
  // panel joints
  for (let i = 1; i < 16; i++){
    const x = 22.7 + i * 2.956;
    pano('frente', x, x + 0.03, 7.1, 10.9, -0.012, 'liso', JUNTA);
  }
  for (const y of [7.1, 8.05, 9.75]) pano('frente', 22.7, 70, y, y + 0.03, -0.014, 'liso', JUNTA);
  for (const x of [33.7, 40.1, 58.1, 65]) pano('frente', x, x + 0.03, 0.3, 7.1, -0.012, 'liso', JUNTA);
  caja(22.7, 70, 10.8, 10.95, -0.08, 0.3, 'metal', 0xb6babc);
  // signs
  aviso('frente', 24, 34.3, 8.15, 9.7, -0.12, 'VOLVO', {fondo: BLANCO, tinta: 0x26409a});
  caja(41, 42.6, 7.15, 9.8, -0.18, 0, 'liso', 0xc3353a);
  rombo(41.8, 8.95, 0.5, 0.68, 0.4, -0.2, 0xf2f2f2);
  aviso('frente', 41.05, 42.55, 7.2, 7.95, -0.2, 'RENAULT TRUCKS', {fondo: 0xf0f0f0, tinta: 0x222222});
  aviso('frente', 64.6, 69.4, 8.2, 9.6, -0.12, 'Andina', {fondo: BLANCO, tinta: 0x26409a});
  aviso('frente', 38.4, 39.7, 1.3, 2.4, -0.05, 'TALLER', {fondo: 0x2a4fa3, tinta: 0xffffff});
  for (let i = 0; i < 8; i++) foco(25 + i * 5.9, 10.95, 0);

  // ---------- 3. RENAULT (70 - 88.3) ----------
  muro(70, 88.3, 10.9, 3, NEGRO, [[70.5, 77.5, 0, 6.9], [78.4, 88, 0.2, 6.9]]);
  caja(70, 88.3, 0, 10.6, 3, 25, 'liso', 0x3a3c40);
  caja(70, 88.3, 7.9, 10.95, -0.3, 0, 'liso', 0x303236);
  cuad([70, 7.9, -0.3], [88.3, 7.9, -0.3], [88.3, 7.9, 0], [70, 7.9, 0], 'liso', OSC);
  for (const x of [74.5, 79.1, 83.7]) pano('frente', x, x + 0.03, 7.9, 10.95, -0.31, 'liso', 0x1d1f22);
  ventana('frente', 70.5, 77.5, 4.2, 6.9, 0.25, {vidrio: VID, marco: 0x1b1d20, nx: 5, ny: 2});
  caja(70.5, 77.5, 3.0, 4.2, 0.15, 0.5, 'liso', 0x25272b);
  aviso('frente', 74.7, 77.3, 3.1, 4.1, 0.12, 'Entrada Taller', {fondo: 0x25272b, tinta: 0xffffff});
  ventana('frente', 70.5, 73.4, 0.05, 3.0, 0.3, {vidrio: 0x4d5f69, marco: 0x1b1d20, nx: 2, ny: 1});
  caja(73.4, 73.7, 0, 3.0, 0.15, 3, 'liso', NEGRO);
  pano('frente', 73.7, 77.5, 0, 4.2, 2.97, 'liso', 0x3c4044);
  techo(73.7, 77.5, 0, 3, 0.03, 'concreto', 0x6f7073);
  cuad([70.5, 3, 0.15], [77.5, 3, 0.15], [77.5, 3, 3], [70.5, 3, 3], 'liso', OSC);
  ventana('frente', 78.4, 88, 0.2, 6.9, 0.2, {vidrio: 0x7793a0, marco: 0x9aa2a6, nx: 6, ny: 1});
  rombo(71.4, 9.45, 0.48, 0.75, 0.32, -0.33, 0xf2f2f2);
  aviso('frente', 72.1, 76.2, 9, 9.9, -0.33, 'RENAULT', {fondo: 0x303236, tinta: 0xffffff});
  aviso('frente', 85.4, 88, 9, 9.8, -0.33, '| Marcali', {fondo: 0x303236, tinta: 0xffffff});
  for (const x of [72, 75.8, 79.5, 83.2, 86.9]) foco(x, 10.95, -0.2);

  // ---------- 4. FOTON (88.3 - 95.9) ----------
  muro(88.3, 95.9, 11.3, 3, AZUL, [[90.2, 94.9, 0, 6.9]]);
  caja(88.3, 95.9, 0, 11, 3, 25, 'liso', 0x3a3c40);
  caja(88.3, 95.9, 10.3, 11.35, -0.4, 0, 'liso', AZUL);
  caja(88.3, 95.75, 7, 10.3, -0.45, 0, 'liso', 0x4a4d53);
  caja(88.3, 90.2, 0, 7, -0.25, 0, 'liso', AZUL);
  caja(94.9, 95.9, 0, 7, -0.25, 0, 'liso', AZUL);
  cuad([88.3, 7, -0.45], [95.75, 7, -0.45], [95.75, 7, 0], [88.3, 7, 0], 'liso', OSC);
  ventana('frente', 90.2, 94.9, 4.0, 6.9, 0.2, {vidrio: 0x7a8b93, marco: 0x3b3f45, nx: 2, ny: 1});
  caja(90.2, 94.9, 3.8, 4.02, 0.1, 0.4, 'metal', 0xd5d8d9);
  pano('frente', 90.2, 94.9, 0, 4, 2.97, 'liso', 0x2b2f35);
  aviso('frente', 90.5, 94.6, 2.7, 3.5, 2.94, 'MI MEJOR OPCION', {fondo: 0x24344f, tinta: 0xffffff});
  techo(90.2, 94.9, 0, 3, 0.03, 'concreto', 0x7b7c7e);
  pano('frente', 88.6, 89.2, 1.2, 1.9, -0.27, 'metal', 0x9a9ea2);
  aro(89.85, 9.25, 0.95, 0.13, -0.48, 0xf0f0f0, 0, 2 * Math.PI, 20);
  cuad([89.2, 9.55, -0.48], [89.6, 9.75, -0.48], [89.95, 8.65, -0.48], [89.7, 8.5, -0.48], 'liso', 0xf0f0f0);
  cuad([89.75, 9.75, -0.48], [90.55, 9.75, -0.48], [90.4, 9.45, -0.48], [89.85, 9.45, -0.48], 'liso', 0xf0f0f0);
  cuad([89.95, 9.3, -0.48], [90.35, 9.3, -0.48], [90.05, 8.7, -0.48], [89.95, 8.85, -0.48], 'liso', 0xf0f0f0);
  aviso('frente', 90.95, 95.5, 8.8, 9.75, -0.48, 'FOTON', {fondo: 0x4a4d53, tinta: 0xffffff});
  aviso('frente', 92.6, 95.4, 7.45, 8.15, -0.48, 'corautos', {fondo: 0x4a4d53, tinta: 0xdfe9f5});
  foco(89.3, 11.35, -0.3);
  foco(93.4, 11.35, -0.3);

  // ---------- 5. ARISTAS (95.9 - 119.9) ----------
  muro(95.9, 119.9, 11.5, 2, 0x2a2b30, [[97.4, 118.6, 0.15, 7.15]]);
  caja(95.9, 119.9, 0, 11.2, 2, 25, 'liso', 0x37393d);
  ventana('frente', 97.4, 110.8, 0.15, 7.15, 0.3, {vidrio: 0x5b6d78, marco: 0x24262a, nx: 7, ny: 1});
  ventana('frente', 112, 118.6, 0.15, 7.15, 0.3, {vidrio: 0x5b6d78, marco: 0x24262a, nx: 4, ny: 1});
  ventana('frente', 110.8, 112, 4, 7.15, 0.3, {vidrio: 0x5b6d78, marco: 0x24262a});
  caja(110.7, 110.85, 0, 4, 0.1, 2, 'liso', OSC);
  caja(111.95, 112.1, 0, 4, 0.1, 2, 'liso', OSC);
  caja(110.7, 112.1, 3.9, 4.1, 0.1, 2, 'liso', OSC);
  ventana('frente', 110.85, 111.95, 0.15, 3.9, 1.2, {vidrio: 0x2c363c, marco: OSC});
  caja(110, 112.6, 0, 0.16, -0.6, 0.1, 'concreto', 0x8b8b88);
  caja(97.5, 103.4, 4.1, 7.1, 0.12, 0.32, 'liso', 0xe9eaec);
  aviso('frente', 97.7, 103.2, 4.9, 6.4, 0.1, 'NUEVA ERA', {fondo: 0xe9eaec, tinta: 0x8a8278});
  caja(104.2, 105.9, 4.1, 7.0, 0.12, 0.32, 'liso', 0xdfe0e0);
  pano('frente', 104.65, 105.45, 5.1, 6.5, 0.1, 'liso', 0x8f979c);
  pano('frente', 104.4, 105.7, 4.4, 4.75, 0.1, 'liso', 0x6d6a66);
  caja(115, 118.2, 4.1, 7.15, 0.12, 0.32, 'liso', 0x5a5654);
  aviso('frente', 115.2, 118, 5.8, 6.3, 0.1, 'SEGUNDO PISO', {fondo: 0x5a5654, tinta: 0xffffff});
  aviso('frente', 115.2, 118, 5.05, 5.75, 0.1, 'OUTLET', {fondo: 0x5a5654, tinta: 0xffffff});
  aviso('frente', 97.6, 104.3, 7.6, 9.5, -0.04, 'ARISTAS', {fondo: 0x2a2b30, tinta: 0xffffff});
  for (let i = 1; i < 8; i++) pano('frente', 118.75, 119.8, i * 0.9, i * 0.9 + 0.03, -0.012, 'liso', 0x17181b);
  caja(95.9, 119.9, 11.42, 11.55, -0.06, 0.3, 'metal', 0x1f2023);

  // ---------- 6. Red banner unit (119.9 - 131.6) ----------
  muro(119.9, 131.6, 11.4, 2, 0x26282c, [[121, 127.2, 1.1, 7.1], [127.8, 131.1, 1.1, 7.1]]);
  caja(119.9, 131.6, 0, 11.1, 2, 25, 'liso', 0x37393d);
  ventana('frente', 121, 127.2, 1.1, 7.1, 0.25, {vidrio: 0x60727c, marco: 0xb5babd, nx: 4, ny: 3});
  ventana('frente', 127.8, 131.1, 1.1, 7.1, 0.25, {vidrio: 0x60727c, marco: 0xb5babd, nx: 2, ny: 3});
  caja(120.1, 131.6, 8.1, 11.4, -0.2, 0, 'liso', 0xa32c35);
  aviso('frente', 120.8, 130.8, 9.9, 11.1, -0.23, 'VEN A DARLE DURO', {fondo: 0xa32c35, tinta: 0xffffff});
  aviso('frente', 121.6, 126.4, 8.6, 9.6, -0.23, 'MES DESDE', {fondo: 0x8c222b, tinta: 0xffffff});
  aviso('frente', 126.8, 130.8, 8.4, 9.8, -0.23, '$59.900', {fondo: 0xa32c35, tinta: 0xffffff});
  caja(119.9, 131.6, 7.5, 7.65, -0.1, 0, 'metal', 0x1a1b1e);

  // ---------- Roof equipment on the front blocks ----------
  for (const x of [77, 84, 101, 108, 115, 126]){
    caja(x, x + 2, 10.4, 11.85, 14, 16, 'metal', 0x9ca1a4);
    caja(x + 0.3, x + 1.7, 11.85, 11.95, 14.3, 15.7, 'metal', 0x50555a);
  }

  // ---------- Brick warehouses behind ----------
  const L = 0.15, E = 7.5;
  caja(L, 22.7, 0, E, 1.2, 14, 'ladrillo', LAD);
  caja(L, 131.2, 0, E, 14, 120, 'ladrillo', LAD);
  const an = (131.2 - L) / 6;
  for (let i = 0; i < 6; i++){
    const a = L + i * an, b = a + an, m = (a + b) / 2, z0 = i === 0 ? 1.2 : 14, z1 = 120, R = 9.6;
    cuad([a, E, z0], [m, R, z0], [m, R, z1], [a, E, z1], 'metal', 0x9a9d9c);
    cuad([m, R, z0], [b, E, z0], [b, E, z1], [m, R, z1], 'metal', 0x8f9291);
    for (const z of [z0, z1]) cuad([a, E, z], [m, R, z], [b, E, z], [m, E, z], 'liso', 0xb2b3ae);
    // translucent roof strips
    for (let k = 0; k < 6; k++){
      const s = 32 + k * 15, f = 0.2, g = 0.8, d = 0.05;
      const ya = E + (R - E) * f + d, yb = E + (R - E) * g + d, w = an / 2;
      cuad([a + w * f, ya, s], [a + w * g, yb, s], [a + w * g, yb, s + 1.6], [a + w * f, ya, s + 1.6], 'liso', 0xcdd5d4);
      cuad([b - w * f, ya, s], [b - w * g, yb, s], [b - w * g, yb, s + 1.6], [b - w * f, ya, s + 1.6], 'liso', 0xcdd5d4);
    }
  }
  // rear naves: ridges across the lot, gables to the side street, stepped with the lot edge
  const der = [131.0, 130.85, 130.7, 129.75, 127.6, 124.0, 115.0];
  const nz = (293.4 - 120) / 7;
  for (let i = 0; i < 7; i++){
    const a = 120 + i * nz, b = a + nz, m = (a + b) / 2, X = der[i], R = 11;
    caja(L, X, 0, E, a, b, 'ladrillo', LAD);
    inclinado(L, X, E, a, R, m, 'metal', 0x9a9d9c);
    inclinado(L, X, R, m, E, b, 'metal', 0x8d9190);
    for (const x of [L, X]) cuad([x, E, a], [x, R, m], [x, E, b], [x, E, m], 'liso', 0xc3c4bf);
    pano('izq', m - 2.2, m + 2.2, 8, 9.3, L - 0.03, 'metal', 0x6f7679);
    // roller door and high windows on the side street
    pano('izq', m - 2.5, m + 2.5, 0, 4.8, L - 0.03, 'metal', 0x858c90);
    caja(0.03, L, 4.8, 5.1, m - 2.8, m + 2.8, 'concreto', 0xb5b2aa);
    for (const c of [a + 4.5, b - 4.5])
      ventana('izq', c - 2, c + 2, 4.6, 6.2, L, {vidrio: 0x6b7d84, marco: 0xd0d2d0, nx: 4, ny: 1});
    for (let k = 0; k < 5; k++){
      const x = 12 + k * 21, f = 0.2, g = 0.8, h = nz / 2;
      if (x + 1.6 < X) inclinado(x, x + 1.6, E + (R - E) * f + 0.05, a + h * f, E + (R - E) * g + 0.05, a + h * g, 'liso', 0xcdd5d4);
    }
  }

  // left side wall: windows near the corner, brick piers, concrete coping
  for (let i = 0; i < 4; i++){
    const z = 2.6 + i * 3.4;
    ventana('izq', z, z + 2.6, 1.1, 3.5, L, {vidrio: 0x5d6d74, marco: 0xe2e3e1, nx: 4, ny: 2});
  }
  for (let z = 17; z < 292; z += 8.2) caja(0.02, L, 0, 7.3, z, z + 0.45, 'ladrillo', 0x9b5f44);
  caja(0.02, L + 0.2, 7.3, 7.65, 1.2, 293.4, 'concreto', 0xb9b5ac);
  caja(0.05, L, 0, 0.5, 16.5, 120, 'concreto', 0x8f8d87);
  for (let i = 0; i < 3; i++){
    const z = 35 + i * 28;
    pano('izq', z, z + 4.6, 0, 4.6, L - 0.03, 'metal', 0x7f868a);
    caja(0.03, L, 4.6, 4.9, z - 0.3, z + 4.9, 'concreto', 0xb5b2aa);
  }

  // right side: blank party wall with piers
  for (let z = 30; z < 118; z += 11) caja(131.2, 131.28, 0, E, z, z + 0.45, 'concreto', 0xa09c94);

  // back facade
  for (let i = 0; i < 7; i++){
    const x = 5 + i * 15.6;
    ventana('fondo', x, x + 5, 4.4, 6.2, 293.4, {vidrio: 0x6b7d84, marco: 0xc8cac8, nx: 5, ny: 1});
    if (i % 2 === 1) pano('fondo', x + 7, x + 12, 0, 4.8, 293.43, 'metal', 0x858c90);
    caja(x - 1.6, x - 1.15, 0, 7.4, 293.4, 293.55, 'ladrillo', 0x9b5f44);
  }
}
