export const medidas = { ancho: 6.6, fondo: 18.2, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e5e0, W2 = 0xd3d2cc, ST = 0xc9c8c2, TEJA = 0x8f5b48, TEJA2 = 0x74483a, RED = 0x9a5443;
  const MAR = 0x4a2e25, VID = 0x59615f, OSC = 0x2a211d;
  const F = 2.2;      // facade wall plane (the stairs stand in front of it)
  const X1 = 6.5;

  // ---------- main volumes ----------
  caja(0, X1, 0, 5.3, 2.5, 18.0, 'concreto', W);
  // front skin, leaving the entrance recessed
  caja(0, 0.25, 0, 5.3, F, 2.5, 'concreto', W);
  caja(0.25, 1.6, 0, 2.2, F, 2.5, 'concreto', W);
  caja(0.25, 1.6, 4.55, 5.3, F, 2.5, 'concreto', W);
  caja(1.6, X1, 0, 5.3, F, 2.5, 'concreto', W);
  // projecting band under the lower roof
  caja(0, X1, 4.78, 5.28, 1.8, F, 'liso', W2);
  // upper floor: recessed left part, forward right part
  caja(0, 3.0, 5.2, 7.5, 3.6, 15, 'concreto', W);
  caja(3.0, X1, 5.2, 7.5, 3.1, 15, 'concreto', W);

  // ---------- tiled roofs ----------
  function tejado(x0, x1, y0, z0, y1, z1, n) {
    inclinado(x0, x1, y0, z0, y1, z1, 'concreto', TEJA2);
    const d = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + d * (i + 0.12), b = x0 + d * (i + 0.88), m = (a + b) / 2;
      const c = i % 3 === 0 ? 0x9b6753 : (i % 3 === 1 ? TEJA : 0x855343);
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'concreto', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'concreto', c);
      cuad([a, y0 - 0.05, z0], [b, y0 - 0.05, z0], [m, y0 + h, z0], [a, y0, z0], 'concreto', c);
    }
  }
  // lower roof between floors
  tejado(0, 3.0, 5.3, 1.75, 5.9, 3.6, 13);
  tejado(3.0, 6.6, 5.3, 1.75, 5.74, 3.1, 16);
  caja(0, 6.6, 5.22, 5.3, 1.75, 2.3, 'concreto', TEJA2);
  cuad([X1, 5.28, 1.8], [X1, 5.28, 3.1], [X1, 5.73, 3.1], [X1, 5.3, 1.8], 'liso', W2);
  cuad([0, 5.28, 1.8], [0, 5.28, 3.6], [0, 5.89, 3.6], [0, 5.3, 1.8], 'liso', W2);

  // upper roof
  tejado(0, 3.0, 7.55, 3.3, 8.5, 9, 13);
  tejado(3.0, 6.6, 7.467, 2.8, 8.5, 9, 16);
  tejado(0, 6.6, 7.45, 15.3, 8.5, 9, 28);
  caja(0, 6.6, 8.46, 8.6, 8.88, 9.12, 'concreto', TEJA);
  // eaves
  caja(0, 3.0, 7.34, 7.53, 3.34, 3.7, 'liso', W2);
  caja(3.0, 6.55, 7.27, 7.46, 2.85, 3.2, 'liso', W2);
  caja(0, 6.55, 7.3, 7.45, 14.9, 15.25, 'liso', W2);
  // gable ends
  for (const x of [0, X1]) {
    cuad([x, 7.4, 3.1], [x, 7.4, 9], [x, 8.5, 9], [x, 7.5, 3.1], 'concreto', W);
    cuad([x, 7.4, 9], [x, 7.4, 15], [x, 7.5, 15], [x, 8.5, 9], 'concreto', W);
  }
  // rear terrace over the first floor
  techo(0, X1, 15, 18, 5.31, 'concreto', 0xa29a90);
  caja(0, X1, 5.3, 6.1, 17.85, 18.0, 'concreto', W);
  caja(0, 0.15, 5.3, 6.1, 15, 17.85, 'concreto', W);
  caja(X1 - 0.15, X1, 5.3, 6.1, 15, 17.85, 'concreto', W);

  // ---------- chimneys ----------
  function chimenea(x0, x1, z0, z1, y0, y1) {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', W);
    const m = (x0 + x1) / 2, e = 0.12, a = x0 - e, b = x1 + e, c = z0 - e, d = z1 + e;
    pano('frente', m - 0.13, m + 0.13, y1 - 0.4, y1 - 0.14, z0 - 0.015, 'liso', OSC);
    pano('izq', (z0 + z1) / 2 - 0.13, (z0 + z1) / 2 + 0.13, y1 - 0.4, y1 - 0.14, x0 - 0.015, 'liso', OSC);
    caja(a, b, y1, y1 + 0.07, c, d, 'concreto', TEJA2);
    const t = y1 + 0.07, r = y1 + 0.25;
    cuad([a, t, c], [a, t, d], [m, r, d], [m, r, c], 'concreto', TEJA);
    cuad([b, t, c], [b, t, d], [m, r, d], [m, r, c], 'concreto', TEJA);
    cuad([a, t, c], [m, t, c], [b, t, c], [m, r, c], 'concreto', TEJA);
    cuad([a, t, d], [m, t, d], [b, t, d], [m, r, d], 'concreto', TEJA);
  }
  chimenea(0.13, 0.8, 2.95, 3.7, 5.3, 8.8);
  // flared base of the front chimney
  cuad([0.8, 5.6, 2.95], [1.2, 5.6, 2.95], [0.8, 7.3, 2.95], [0.8, 6.4, 2.95], 'concreto', W);
  cuad([1.2, 5.6, 2.95], [1.2, 5.6, 3.65], [0.8, 7.3, 3.65], [0.8, 7.3, 2.95], 'concreto', W);
  caja(0.05, 1.25, 5.45, 5.75, 2.88, 3.65, 'concreto', W2);
  chimenea(5.45, 6.3, 5.2, 6.0, 7.4, 9.2);

  // ---------- upper floor windows ----------
  const op = { vidrio: VID, marco: MAR, grosor: 0.06 };
  const v = (c, a, b, y0, y1, p, nx, ny) => ventana(c, a, b, y0, y1, p, { ...op, nx, ny });
  v('frente', 1.3, 1.72, 6.3, 7.1, 3.6, 1, 2);
  v('frente', 2.15, 2.78, 6.3, 7.1, 3.6, 2, 2);
  caja(1.24, 1.78, 6.22, 6.3, 3.5, 3.6, 'concreto', RED);
  caja(2.09, 2.84, 6.22, 6.3, 3.5, 3.6, 'concreto', RED);
  v('frente', 3.4, 3.95, 5.98, 7.12, 3.1, 2, 4);
  v('frente', 3.95, 5.6, 5.98, 7.12, 3.1, 1, 1);
  caja(3.32, 5.68, 5.88, 5.98, 2.98, 3.1, 'concreto', RED);

  // ---------- first floor window ----------
  v('frente', 2.1, 2.7, 3.12, 4.58, F, 2, 5);
  v('frente', 2.7, 3.7, 3.12, 4.58, F, 1, 1);
  v('frente', 3.7, 4.7, 3.12, 4.58, F, 1, 1);
  v('frente', 4.7, 5.3, 3.12, 4.58, F, 2, 5);
  caja(2.02, 5.38, 3.02, 3.12, 2.08, F, 'concreto', RED);

  // ---------- entrance: dark door behind a white lattice ----------
  pano('frente', 0.25, 1.6, 2.2, 4.55, 2.49, 'liso', OSC);
  v('frente', 0.3, 0.62, 2.3, 4.45, 2.49, 1, 4);
  pano('frente', 0.68, 1.54, 2.2, 4.45, 2.47, 'liso', 0x53362a);
  const dx0 = 0.25, dx1 = 1.6, dy0 = 2.2, dy1 = 4.55, zg = 2.24, HI = 0xf0efea;
  caja(dx0, dx0 + 0.05, dy0, dy1, zg - 0.02, zg + 0.03, 'metal', HI);
  caja(dx1 - 0.05, dx1, dy0, dy1, zg - 0.02, zg + 0.03, 'metal', HI);
  caja(dx0, dx1, dy1 - 0.05, dy1, zg - 0.02, zg + 0.03, 'metal', HI);
  caja(dx0, dx1, dy0, dy0 + 0.05, zg - 0.02, zg + 0.03, 'metal', HI);
  caja(0.9, 0.95, dy0, dy1, zg - 0.02, zg + 0.03, 'metal', HI);
  const s = 1.25, w = dx1 - dx0, h = dy1 - dy0, g = 0.022;
  for (let c = -w * s + 0.3; c < h; c += 0.34) {
    // u from the jamb, height = c + s*u, clipped to the opening
    const u0 = Math.max(0, -c / s), u1 = Math.min(w, (h - c) / s);
    if (u1 - u0 < 0.08) continue;
    const a = dy0 + c + s * u0, b = dy0 + c + s * u1;
    cuad([dx0 + u0, a - g, zg], [dx0 + u1, b - g, zg], [dx0 + u1, b + g, zg], [dx0 + u0, a + g, zg], 'metal', HI);
    cuad([dx1 - u0, a - g, zg], [dx1 - u1, b - g, zg], [dx1 - u1, b + g, zg], [dx1 - u0, a + g, zg], 'metal', HI);
  }
  caja(0.78, 1.07, 3.2, 3.5, zg - 0.03, zg + 0.03, 'metal', HI);

  // ---------- front stairs ----------
  const L = 1.15;
  caja(0, X1, 0, L, -0.05, F, 'concreto', ST);
  techo(0.05, 6.45, 0, F, L + 0.01, 'ladrillo', RED);
  // upper flight, from the landing to the door
  for (let i = 0; i < 5; i++) {
    const z = 0.95 + i * 0.25, y = L + 0.21 * (i + 1);
    caja(0.25, 1.6, L, y - 0.05, z, F, 'liso', 0x8a4a3b);
    caja(0.25, 1.6, y - 0.05, y, z - 0.025, F, 'concreto', 0xb06a56);
  }
  // lower flight, from the landing to the street
  for (let i = 0; i < 5; i++) {
    const z = -1.45 + i * 0.28, y = 0.19 * (i + 1);
    caja(4.6, 6.3, 0, y - 0.05, z, -0.05, 'liso', 0x8a4a3b);
    caja(4.6, 6.3, y - 0.05, y, z - 0.025, -0.05, 'concreto', 0xb06a56);
  }
  // stair walls with sloping red coping
  function muro(x0, x1, z0, y0, z1, y1, b) {
    for (const x of [x0, x1])
      cuad([x, b, z0], [x, b, z1], [x, y1, z1], [x, y0, z0], 'concreto', W);
    pano('frente', x0, x1, b, y0, z0, 'concreto', W);
    const a = x0 - 0.03, c = x1 + 0.03, t = 0.08;
    inclinado(a, c, y0 + t, z0, y1 + t, z1, 'concreto', RED);
    for (const x of [a, c])
      cuad([x, y0, z0], [x, y1, z1], [x, y1 + t, z1], [x, y0 + t, z0], 'concreto', RED);
    pano('frente', a, c, y0, y0 + t, z0 - 0.005, 'concreto', RED);
  }
  muro(0.05, 0.25, 0.8, 1.7, F, 2.85, L);
  muro(1.6, 1.8, 0.8, 1.7, F, 2.85, L);
  muro(4.4, 4.6, -1.45, 0.5, -0.05, 1.62, 0);
  muro(6.3, 6.5, -1.45, 0.5, -0.05, 1.62, 0);
  // landing parapets
  caja(0, 4.6, L, 1.62, -0.05, 0.12, 'concreto', W);
  caja(0, 4.63, 1.62, 1.7, -0.08, 0.15, 'concreto', RED);
  caja(6.33, 6.5, L, 1.62, -0.05, F, 'concreto', W);
  caja(6.3, 6.53, 1.62, 1.7, -0.05, F, 'concreto', RED);
  caja(0, 0.12, L, 1.62, 0.12, 0.8, 'concreto', W);

  // ---------- back facade ----------
  v('fondo', 0.8, 2.6, 0.9, 2.1, 18.0, 3, 1);
  v('fondo', 3.6, 5.6, 0.1, 2.1, 18.0, 3, 2);
  v('fondo', 0.8, 2.6, 3.1, 4.5, 18.0, 3, 2);
  v('fondo', 3.6, 5.6, 3.1, 4.5, 18.0, 3, 2);
  v('fondo', 0.8, 2.6, 6.0, 7.1, 15, 3, 2);
  v('fondo', 3.9, 5.6, 5.35, 7.1, 15, 2, 3);
}
