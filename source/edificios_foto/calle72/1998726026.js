export const medidas = { ancho: 15.8, fondo: 18, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6d1c4, CREMA2 = 0xc4bfb1, NEGRO = 0x1d1d20, CARBON = 0x37343a;
  const GRIS = 0x8b8d8f, TEJA = 0x9a6a52, TEJA2 = 0x74503f, ALERO = 0x6d6459, MARCO = 0x8f8a7c;
  const VID = 0x39434a, ROJO = 0xb8242c, TINTA = 0x18181a, REJA = 0xd0cdc4;

  // ---------- helpers ----------
  // painted stroke on a front-facing plane
  const trazo = (pts, w, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
    }
  };
  // filled half disc (arch head)
  const arco = (cx, cy, r, z, mat, color) => {
    const n = 12, p = i => [cx + r * Math.cos(Math.PI * i / n), cy + r * Math.sin(Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat, color);
  };
  // sloped roof slab, slope along x, with tile rows
  const faldon = (xa, ya, xb, yb, z0, z1) => {
    const t = 0.16;
    cuad([xa, ya + t, z0], [xb, yb + t, z0], [xb, yb + t, z1], [xa, ya + t, z1], 'liso', TEJA);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', ALERO);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb + t, z0], [xa, ya + t, z0], 'liso', 0xaaa598);
    cuad([xa, ya, z1], [xb, yb, z1], [xb, yb + t, z1], [xa, ya + t, z1], 'liso', 0xaaa598);
    cuad([xa, ya, z0], [xa, ya, z1], [xa, ya + t, z1], [xa, ya + t, z0], 'liso', ALERO);
    cuad([xb, yb, z0], [xb, yb, z1], [xb, yb + t, z1], [xb, yb + t, z0], 'liso', ALERO);
    for (let z = z0 + 0.2; z < z1 - 0.1; z += 0.36)
      cuad([xa, ya + t + 0.02, z], [xb, yb + t + 0.02, z], [xb, yb + t + 0.02, z + 0.1], [xa, ya + t + 0.02, z + 0.1], 'liso', TEJA2);
  };
  const yi = x => 8.5 + (x - 4.4) * 0.26;
  const yd = x => yi(9) - (x - 9) * 0.33;

  // ---------- ground floor masses ----------
  caja(0.75, 14.1, 0, 4.6, 0.4, 8.6, 'concreto', GRIS);
  caja(14.1, 14.4, 0, 4.6, 0.4, 2, 'liso', CARBON);
  caja(2.25, 13.8, 0, 4.6, 8.6, 15.6, 'concreto', 0xb5b0a4);
  caja(2.25, 15.55, 0, 4.0, 15.6, 17.9, 'concreto', 0xb5b0a4);

  // ---------- Starbucks front ----------
  caja(5.5, 6.2, 0, 3.3, 0.1, 0.4, 'liso', CARBON);
  caja(8.4, 9.2, 0, 3.3, 0.1, 0.4, 'liso', CARBON);
  caja(12.9, 14.4, 0, 3.3, 0.1, 0.4, 'liso', CARBON);
  caja(9.2, 12.9, 0, 0.42, 0.1, 0.4, 'liso', CARBON);
  caja(5.5, 14.4, 3.3, 5.0, 0.1, 0.4, 'liso', CARBON);
  caja(8.4, 14.4, 0, 0.2, 0.02, 0.1, 'liso', 0x2c2a2f);
  caja(5.5, 14.4, 4.0, 5.0, -0.06, 0.1, 'liso', NEGRO);
  caja(5.48, 14.42, 5.0, 5.05, -0.08, 0.42, 'metal', 0x2a2a2d);
  caja(5.5, 14.4, 3.96, 4.0, -0.03, 0.1, 'metal', 0x4a484e);
  aviso('frente', 6.1, 12.9, 4.2, 4.82, -0.08, 'STARBUCKS COFFEE', {fondo: NEGRO, tinta: 0xf1f1ee});
  // entrance: door leaf and side light
  ventana('frente', 6.24, 7.6, 0.04, 3.26, 0.4, {vidrio: 0x20262a, marco: 0x111113, grosor: 0.09});
  ventana('frente', 7.64, 8.38, 0.3, 3.26, 0.4, {vidrio: 0x2f393e, marco: 0x111113, grosor: 0.06});
  caja(7.64, 8.38, 0, 0.3, 0.28, 0.4, 'liso', CARBON);
  caja(7.42, 7.46, 0.95, 1.9, 0.29, 0.36, 'metal', 0xb8b8b8);
  // display window
  ventana('frente', 9.22, 12.88, 0.44, 3.28, 0.4, {vidrio: 0x323d43, marco: 0x111113, grosor: 0.08});
  pano('frente', 10.9, 11.65, 0.53, 1.38, 0.32, 'liso', 0x5fb0d0);
  pano('frente', 10.9, 11.65, 0.53, 0.85, 0.31, 'liso', 0xd9a765);
  // address plaque
  pano('frente', 13.4, 13.9, 3.55, 3.8, 0.08, 'liso', 0x2c4f7c);
  pano('frente', 13.68, 13.88, 3.66, 3.78, 0.07, 'liso', ROJO);

  // ---------- left shop with shutters ----------
  caja(0.75, 0.95, 0, 3.3, 0.1, 0.4, 'liso', GRIS);
  caja(3.7, 4.0, 0, 3.3, 0.1, 0.4, 'liso', GRIS);
  caja(5.2, 5.5, 0, 3.3, 0.1, 0.4, 'liso', GRIS);
  caja(0.75, 5.5, 3.3, 4.1, 0.02, 0.4, 'liso', 0x85888a);
  caja(0.75, 5.5, 4.1, 4.9, 0.2, 0.5, 'concreto', 0xbdb6a6);
  caja(0.75, 5.5, 4.08, 4.16, -0.02, 0.22, 'liso', 0x4c4943);
  caja(0.75, 5.5, 4.88, 4.95, 0.12, 0.52, 'liso', 0x77726a);
  inclinado(0.75, 5.5, 4.95, 0.14, 5.3, 2.5, 'metal', 0x8b857b);
  cuad([0.75, 4.6, 0.4], [0.75, 4.6, 2.5], [0.75, 5.3, 2.5], [0.75, 4.95, 0.14], 'concreto', 0xaaa497);
  cuad([5.5, 4.6, 0.4], [5.5, 4.6, 2.5], [5.5, 5.3, 2.5], [5.5, 4.95, 0.14], 'concreto', 0xaaa497);
  cuad([0.75, 4.6, 2.5], [4.4, 4.6, 2.5], [4.4, 5.3, 2.5], [0.75, 5.3, 2.5], 'concreto', 0xaaa497);
  for (let x = 0.85; x < 5.4; x += 0.24)
    cuad([x, 4.97, 0.14], [x + 0.09, 4.97, 0.14], [x + 0.09, 5.32, 2.5], [x, 5.32, 2.5], 'metal', 0x635e56);
  caja(0.95, 3.7, 0, 3.3, 0.3, 0.4, 'metal', 0x9a9da0);
  caja(4.0, 5.2, 0, 3.3, 0.3, 0.4, 'metal', 0x8f9294);
  for (let i = 0; i < 21; i++) {
    const y = 0.1 + i * 0.15;
    caja(0.95, 3.7, y, y + 0.09, 0.26, 0.3, 'metal', 0xa9acae);
    caja(4.06, 5.14, y, y + 0.06, 0.26, 0.3, 'metal', 0x74777a);
  }
  // shutter graffiti
  const zg = 0.245;
  trazo([[1.05, 2.6], [1.5, 2.95], [1.35, 2.2], [2.2, 1.75], [3.0, 1.25], [3.55, 0.7]], 0.07, TINTA, zg);
  trazo([[1.4, 1.5], [1.45, 2.4], [1.85, 2.45], [2.0, 1.9], [1.75, 1.45], [1.4, 1.5]], 0.06, TINTA, zg);
  trazo([[2.1, 1.4], [2.15, 2.5], [2.4, 2.5], [2.35, 1.4]], 0.06, TINTA, zg);
  trazo([[2.55, 1.35], [2.6, 2.5], [2.65, 1.95], [3.0, 2.5]], 0.06, TINTA, zg);
  trazo([[2.65, 1.95], [3.05, 1.45]], 0.06, TINTA, zg);
  trazo([[3.15, 2.1], [3.1, 2.8], [3.4, 3.0], [3.55, 2.6], [3.4, 2.1], [3.15, 2.1]], 0.05, TINTA, zg);
  trazo([[1.4, 0.4], [1.7, 0.75], [1.45, 0.75], [1.75, 0.4]], 0.05, TINTA, zg);
  trazo([[2.0, 0.4], [2.05, 0.8], [2.3, 0.4], [2.35, 0.8]], 0.05, TINTA, zg);
  trazo([[3.55, 0.7], [3.62, 1.5], [3.5, 2.0]], 0.05, 0xb9b545, zg);
  // fascia tags
  trazo([[1.0, 3.5], [1.4, 3.9], [1.8, 3.6], [2.3, 3.85]], 0.1, 0x7f9a80, 0.01);
  trazo([[3.0, 3.55], [3.2, 3.8], [3.4, 3.55], [3.6, 3.8], [3.8, 3.55]], 0.05, TINTA, 0.01);
  trazo([[4.1, 3.75], [4.4, 3.75], [4.25, 3.5], [4.6, 3.75], [4.7, 3.5], [5.1, 3.7]], 0.05, TINTA, 0.01);

  // left side wall: mural, posters and yellow shop sign
  aviso('izq', 1.2, 2.5, 3.0, 4.1, 0.73, 'tc', {fondo: 0xe9b52d, tinta: 0xc8402a});
  pano('izq', 0.8, 3.0, 0.2, 2.7, 0.73, 'liso', 0x77413e);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++)
    pano('izq', 3.4 + i * 0.95, 4.2 + i * 0.95, 0.6 + j * 1.2, 1.65 + j * 1.2, 0.73, 'liso', (i + j) % 2 ? 0xd8d4c8 : 0x59657a);

  // ---------- upper house masses ----------
  caja(4.4, 9, 4.6, 8.5, 2.5, 14, 'concreto', CREMA);
  caja(2.6, 4.4, 4.6, 8.03, 5.5, 14, 'concreto', CREMA);
  caja(9, 13.1, 4.6, 8.34, 3.3, 14, 'concreto', CREMA);
  caja(13.1, 13.85, 4.6, 7.4, 4.2, 10, 'concreto', CREMA);
  for (const z of [2.5, 14])
    cuad([4.4, 8.4, z], [9, 8.4, z], [9, yi(9), z], [4.4, 8.5, z], 'concreto', CREMA);
  for (const z of [5.5, 14])
    cuad([2.6, 7.95, z], [4.4, 7.95, z], [4.4, 8.5, z], [2.6, 8.03, z], 'concreto', CREMA);
  for (const z of [3.3, 14])
    cuad([9, 8.3, z], [13.1, 8.3, z], [13.1, yd(13.1), z], [9, yd(9), z], 'concreto', CREMA);
  for (const z of [4.2, 10])
    cuad([13.1, 7.35, z], [13.85, 7.35, z], [13.85, 7.42, z], [13.1, 7.72, z], 'concreto', CREMA);

  // ---------- main roofs ----------
  faldon(4.0, yi(4.0), 8.5, yi(8.5), 1.95, 5.1);
  faldon(2.35, yi(2.35), 8.5, yi(8.5), 5.1, 14.3);
  faldon(8.5, yi(8.5), 9, yi(9), 3.0, 14.3);
  faldon(9, yd(9), 13.4, yd(13.4), 2.8, 14.3);
  faldon(13.1, 7.72, 14.02, 7.35, 3.8, 10.2);
  caja(8.9, 9.1, yi(9) + 0.08, yi(9) + 0.26, 6.2, 14.3, 'liso', TEJA2);

  // ---------- tower ----------
  caja(8.5, 12, 4.6, 10.3, 2.3, 6.3, 'concreto', 0xdad5c9);
  caja(7.6, 12.8, 10.3, 10.46, 1.45, 7.1, 'liso', ALERO);
  for (let i = 0; i < 7; i++) {
    const x = 8.5 + i * 0.565;
    caja(x, x + 0.11, 10.1, 10.3, 1.55, 2.3, 'liso', 0xa39c8d);
  }
  for (let i = 0; i < 6; i++) {
    const z = 2.35 + i * 0.75;
    caja(12, 12.7, 10.1, 10.3, z, z + 0.11, 'liso', 0x8d7f6c);
    caja(7.7, 8.5, 10.1, 10.3, z, z + 0.11, 'liso', 0x8d7f6c);
  }
  // hipped tile roof
  const B = [[7.55, 10.46, 1.4], [12.85, 10.46, 1.4], [12.85, 10.46, 7.15], [7.55, 10.46, 7.15]];
  const T = [[9.9, 11.65, 4.15], [10.5, 11.65, 4.15], [10.5, 11.65, 4.4], [9.9, 11.65, 4.4]];
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const alza = p => [p[0], p[1] + 0.025, p[2]];
  for (let k = 0; k < 4; k++) {
    const m = (k + 1) % 4;
    cuad(B[k], B[m], T[m], T[k], 'liso', TEJA);
    for (let i = 0; i < 15; i++) {
      const t0 = (i + 0.3) / 15, t1 = (i + 0.62) / 15;
      cuad(alza(mez(B[k], B[m], t0)), alza(mez(B[k], B[m], t1)), alza(mez(T[k], T[m], t1)), alza(mez(T[k], T[m], t0)), 'liso', TEJA2);
    }
  }
  techo(9.9, 10.5, 4.15, 4.4, 11.66, 'liso', TEJA2);

  // ---------- upper front windows ----------
  const reja = {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 5};
  ventana('frente', 5.3, 6.4, 5.65, 7.6, 2.5, reja);
  ventana('frente', 6.68, 7.88, 5.65, 7.6, 2.5, reja);
  caja(5.2, 7.98, 5.55, 5.65, 2.38, 2.5, 'concreto', CREMA2);
  caja(5.2, 7.98, 7.6, 7.68, 2.42, 2.5, 'concreto', CREMA2);
  ventana('frente', 9.15, 10.8, 5.65, 7.6, 2.3, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 4, ny: 4});
  caja(9.05, 10.9, 5.55, 5.65, 2.18, 2.3, 'concreto', CREMA2);
  // painted 1312 on tower window
  const zw = 2.215;
  trazo([[9.45, 6.4], [9.45, 6.8]], 0.05, REJA, zw);
  trazo([[9.68, 6.8], [9.9, 6.7], [9.75, 6.6], [9.9, 6.5], [9.68, 6.4]], 0.05, REJA, zw);
  trazo([[10.12, 6.4], [10.12, 6.8]], 0.05, REJA, zw);
  trazo([[10.35, 6.75], [10.55, 6.75], [10.35, 6.4], [10.58, 6.4]], 0.05, REJA, zw);

  // blind arches with portraits
  for (const [cx, s] of [[9.52, 1], [10.88, -1]]) {
    pano('frente', cx - 0.51, cx + 0.51, 9.08, 9.44, 2.285, 'liso', 0xa8a396);
    arco(cx, 9.44, 0.51, 2.285, 'liso', 0xa8a396);
    pano('frente', cx - 0.46, cx + 0.46, 9.13, 9.44, 2.275, 'liso', 0xe2ded3);
    arco(cx, 9.44, 0.46, 2.275, 'liso', 0xe2ded3);
    cuad([cx - 0.32, 9.14, 2.265], [cx + 0.3, 9.14, 2.265], [cx + 0.14, 9.42, 2.265], [cx - 0.14, 9.42, 2.265], 'liso', s > 0 ? 0x8b8a86 : 0x3a3936);
    pano('frente', cx - 0.12, cx + 0.12, 9.38, 9.68, 2.26, 'liso', 0xefe9dc);
    pano('frente', cx - 0.15, cx + 0.14, 9.66, 9.78, 2.255, 'liso', TINTA);
    trazo([[cx - 0.14 * s, 9.72], [cx - 0.14 * s, 9.48]], 0.06, TINTA, 2.25);
  }

  // creature mural
  const zm = 2.28;
  cuad([8.95, 8.45, zm], [9.6, 8.1, zm], [10.0, 8.75, zm], [9.3, 8.8, zm], 'liso', 0xf0eeea);
  cuad([9.6, 7.85, zm], [10.6, 7.95, zm], [10.75, 8.6, zm], [9.9, 8.85, zm], 'liso', 0xf0eeea);
  cuad([8.95, 8.3, 2.27], [9.5, 8.05, 2.27], [9.75, 8.25, 2.27], [9.4, 8.42, 2.27], 'liso', ROJO);
  trazo([[8.9, 8.5], [9.25, 8.82], [9.6, 8.75], [9.8, 9.0], [10.0, 8.78], [10.45, 8.85], [10.8, 8.5], [10.7, 8.05], [10.3, 7.82], [9.7, 7.8], [9.1, 7.95]], 0.07, TINTA, 2.265);
  trazo([[8.9, 8.5], [9.4, 8.45], [9.75, 8.25], [9.5, 8.02], [9.1, 7.95]], 0.06, TINTA, 2.265);
  for (const [x, y] of [[10.0, 8.5], [10.3, 8.6], [10.55, 8.4], [10.15, 8.15], [10.45, 8.1], [9.9, 7.95]]) {
    pano('frente', x - 0.06, x + 0.06, y - 0.05, y + 0.05, 2.265, 'liso', TINTA);
    pano('frente', x + 0.07, x + 0.15, y - 0.09, y - 0.01, 2.264, 'liso', ROJO);
  }
  for (const [x, y] of [[8.75, 8.2], [8.9, 7.85], [9.2, 7.72], [10.95, 8.75], [11.1, 8.45], [10.9, 8.2], [10.75, 8.95], [11.2, 8.2]])
    trazo([[x - 0.05, y - 0.08], [x + 0.05, y + 0.08]], 0.08, ROJO, zm);
  // ET!
  trazo([[11.3, 7.95], [11.05, 7.95], [11.05, 7.55], [11.3, 7.55]], 0.08, ROJO, zm);
  trazo([[11.05, 7.75], [11.25, 7.75]], 0.07, ROJO, zm);
  trazo([[11.02, 7.42], [11.32, 7.42]], 0.08, ROJO, zm);
  trazo([[11.17, 7.42], [11.17, 7.02]], 0.08, ROJO, zm);
  trazo([[11.17, 6.9], [11.17, 6.62]], 0.08, ROJO, zm);
  // black tag left of the tower window
  trazo([[7.98, 7.0], [8.2, 7.4], [8.43, 7.3], [8.4, 6.9], [8.05, 7.05], [8.35, 6.7], [8.15, 6.35], [8.42, 6.2]], 0.045, TINTA, 2.48);
  trazo([[8.05, 7.72], [8.2, 7.8], [8.15, 7.62], [8.35, 7.7]], 0.04, TINTA, 2.48);
  // wall crack / downpipe
  caja(8.44, 8.5, 7.9, yi(8.44), 2.42, 2.5, 'liso', 0x5b564e);

  // ---------- right wing arched window ----------
  pano('frente', 12.1, 13.0, 5.0, 6.45, 3.285, 'liso', 0xa19a8b);
  arco(12.55, 6.45, 0.45, 3.285, 'liso', 0xa19a8b);
  arco(12.55, 6.45, 0.37, 3.27, 'liso', 0x6b4636);
  arco(12.55, 6.45, 0.29, 3.255, 'vidrio', VID);
  ventana('frente', 12.18, 12.92, 5.4, 6.45, 3.28, {vidrio: VID, marco: 0x6b4636, grosor: 0.08, nx: 2, ny: 2});
  trazo([[12.55, 6.45], [12.55, 6.74]], 0.04, 0x6b4636, 3.245);
  trazo([[12.05, 7.75], [12.2, 7.45], [12.15, 7.25], [12.35, 7.0]], 0.05, 0x9a7040, 3.28);
  caja(13.02, 13.1, 5.0, 8.2, 3.22, 3.3, 'metal', 0xb3aea2);

  // ---------- side and back windows ----------
  ventana('frente', 2.95, 4.0, 5.8, 7.2, 5.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
  ventana('izq', 3.3, 4.6, 5.8, 7.4, 4.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
  rejilla(6.0, 13.6, 5.7, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 2.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
  }, {margenX: 0.4, margenY: 0});
  ventana('der', 5.2, 6.3, 5.6, 6.9, 13.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 7.7, 8.8, 5.6, 6.9, 13.85, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 11.2, 12.6, 5.6, 7.3, 13.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  rejilla(3.2, 12.8, 5.6, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 4.0, 5.6, 1.2, 2.6, 17.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 11.0, 12.6, 1.2, 2.6, 17.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(7.8, 8.8, 0, 2.3, 17.86, 17.95, 'metal', 0x5b5d5f);

  // ---------- TV antenna ----------
  caja(7.32, 7.37, 9.1, 12.55, 3.4, 3.45, 'metal', 0x55585c);
  caja(7.0, 7.95, 12.3, 12.34, 3.4, 3.44, 'metal', 0x55585c);
  for (let i = 0; i < 5; i++)
    caja(7.02 + i * 0.21, 7.05 + i * 0.21, 12.3, 12.33, 3.1, 3.74, 'metal', 0x55585c);
}
