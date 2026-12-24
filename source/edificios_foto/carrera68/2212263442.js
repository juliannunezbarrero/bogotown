export const medidas = { ancho: 83.6, fondo: 109.4, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2c7a6, JUNTA = 0xb3a988, REMATE = 0x5b5a50, AZUL = 0x223f94, AZULO = 0x1b3278;
  const VID = 0x5f6c74, MARCO = 0xd6d8d4, GRIS = 0x8b8f8f, OSC = 0x34383a, ROJO = 0x9c4030, CUB = 0x8f8f88;
  const H = 8.6, HR = 8.2, HB = 4.6;

  // ---------- main volumes ----------
  caja(4.4, 61.2, 0, HR, 5.5, 15, 'liso', CREMA);
  caja(4.4, 62.9, 0, HR, 15, 42.3, 'liso', CREMA);
  caja(2.9, 83.5, 0, HR, 42.3, 109.3, 'liso', CREMA);
  techo(4.6, 61, 5.8, 15, HR + 0.02, 'concreto', CUB);
  techo(4.6, 62.7, 15, 42.3, HR + 0.02, 'concreto', CUB);
  techo(3.1, 83.3, 42.5, 109.1, HR + 0.02, 'concreto', CUB);

  // parapets with dark coping
  const peto = (x0, x1, z0, z1) => {
    caja(x0, x1, HR, H - 0.07, z0, z1, 'liso', CREMA);
    caja(x0, x1, H - 0.07, H, z0, z1, 'metal', REMATE);
  };
  peto(4.4, 56.4, 5.5, 5.75);
  peto(4.4, 4.65, 5.75, 42.3);
  peto(60.95, 61.2, 10.5, 15);
  peto(62.65, 62.9, 15, 42.3);
  peto(62.9, 83.5, 42.3, 42.55);
  peto(2.9, 4.4, 42.3, 42.55);
  peto(2.9, 3.15, 42.55, 109.05);
  peto(83.25, 83.5, 42.55, 109.05);
  peto(2.9, 83.5, 109.05, 109.3);

  // panel joints
  const juntas = (cara, a0, a1, y0, y1, p, paso, hs) => {
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.02, a + 0.02, y0, y1, p, 'liso', JUNTA);
    }
    for (const y of hs) pano(cara, a0, a1, y - 0.02, y + 0.02, p, 'liso', JUNTA);
  };
  juntas('frente', 4.4, 24.4, 0, 8.5, 5.48, 1.3, [2.9, 4.6, 6.5]);
  juntas('frente', 24.4, 56.4, HB, 8.5, 5.48, 1.3, [6.5]);
  juntas('izq', 5.5, 42.3, 0, 8.5, 4.38, 1.6, [4.3, 6.5]);
  juntas('izq', 42.3, 109.3, 0, 8.5, 2.88, 2.4, [4.3, 6.5]);
  juntas('der', 15, 42.3, 0, 8.5, 62.92, 1.5, [4.3, 6.5]);
  juntas('der', 42.3, 109.3, 0, 8.5, 83.52, 2.4, [4.3, 6.5]);
  juntas('frente', 62.9, 83.5, 0, 8.5, 42.28, 1.5, [4.9, 6.9]);
  juntas('fondo', 2.9, 83.5, 0, 8.5, 109.32, 2.4, [4.3, 6.5]);

  // ---------- lower projecting body ----------
  caja(24.4, 56.4, 0, HB - 0.08, 0.2, 5.5, 'liso', CREMA);
  caja(24.4, 56.4, HB - 0.08, HB, 0.2, 5.5, 'metal', REMATE);
  techo(24.6, 56.2, 0.45, 5.5, HB + 0.02, 'concreto', CUB);
  for (let x = 25; x < 40; x += 2.4) pano('frente', x, x + 1.2, HB - 0.08, HB, 0.18, 'liso', 0xb8a04a);
  juntas('frente', 24.4, 41, 2.9, HB - 0.1, 0.18, 1.3, [3.7]);
  juntas('izq', 0.2, 5.5, 0, HB - 0.1, 24.38, 1.3, [2.9]);

  // blue split-block wall
  caja(24.4, 41, 0, 2.9, 0.02, 0.2, 'concreto', AZUL);
  for (let i = 1; i < 10; i++) pano('frente', 24.4, 41, i * 0.29 - 0.01, i * 0.29 + 0.01, 0.005, 'liso', AZULO);

  // entrance body: blue base, cream fascia, signs
  caja(41, 44.6, 0, 2.9, -0.6, 0.2, 'concreto', AZUL);
  caja(48.4, 56.4, 0, 2.9, -0.6, 0.2, 'concreto', AZUL);
  for (let i = 1; i < 10; i++) {
    const y = i * 0.29;
    pano('frente', 41, 44.6, y - 0.01, y + 0.01, -0.615, 'liso', AZULO);
    if (y < 0.95 || y > 2.7) pano('frente', 48.4, 56.4, y - 0.01, y + 0.01, -0.615, 'liso', AZULO);
  }
  caja(41, 56.4, 2.9, HB + 0.1, -0.85, 0.2, 'liso', 0xd6caa6);
  caja(41, 56.4, HB + 0.1, HB + 0.16, -0.85, 0.2, 'metal', 0xa79d80);
  caja(41.3, 48.8, 3.15, 4.4, -0.95, -0.85, 'liso', 0xc9c4b2);
  aviso('frente', 41.6, 45.2, 3.3, 4.25, -0.97, 'eurofarma', {fondo: 0xc9c4b2, tinta: 0x24397f});
  aviso('frente', 45.4, 48.5, 3.3, 4.25, -0.97, 'Genfar', {fondo: 0xc9c4b2, tinta: 0xc02a35});
  // recessed glass entrance
  ventana('frente', 44.75, 46.4, 0.05, 2.85, 0.18, {vidrio: 0x46545a, marco: MARCO, grosor: 0.09, nx: 1, ny: 2});
  ventana('frente', 46.5, 48.25, 0.05, 2.85, 0.18, {vidrio: 0x3b484e, marco: 0xaeb3b3, grosor: 0.09, nx: 2});
  caja(44.6, 44.75, 0, 2.9, -0.66, 0.2, 'metal', MARCO);
  caja(48.25, 48.4, 0, 2.9, -0.66, 0.2, 'metal', MARCO);
  ventana('frente', 50.2, 55.2, 1.0, 2.6, -0.6, {vidrio: 0x20282c, marco: 0xe8eaea, grosor: 0.12});
  caja(51.4, 52, 0.76, 0.88, -0.65, -0.6, 'metal', 0x6b5d3c);

  // ---------- main facade, upper windows ----------
  const vf = (a0, a1, nx, y0, y1) =>
    ventana('frente', a0, a1, y0 || 4.8, y1 || 6.2, 5.5, {vidrio: VID, marco: MARCO, nx: nx});
  vf(9.0, 13.6, 3);
  vf(16.0, 22.7, 1); vf(22.75, 23.2, 1);
  vf(25.5, 26.3, 1); vf(26.35, 27.4, 1);
  vf(28.1, 28.9, 1); vf(28.95, 32.2, 1); vf(32.25, 32.9, 1); vf(32.95, 35.9, 1); vf(35.95, 36.75, 1);
  vf(37.7, 38.5, 1); vf(38.55, 41.4, 1); vf(41.45, 45, 1);
  vf(46.8, 48.7, 1); vf(48.75, 52.3, 1); vf(52.35, 52.95, 1);
  vf(53.8, 56.0, 2);
  // ground floor, left set-back wing
  for (const x of [6.5, 11, 15.5, 20]) ventana('frente', x, x + 2.8, 1.1, 2.6, 5.5, {vidrio: VID, marco: MARCO, nx: 2});

  // facade pipes
  caja(14.5, 14.62, 0, 8.9, 5.36, 5.5, 'metal', ROJO);
  caja(14.5, 15.3, 8.8, 8.95, 5.36, 5.5, 'metal', 0xb9aea0);
  caja(24.75, 25.05, HB, 8.8, 5.3, 5.5, 'metal', OSC);
  caja(37.0, 37.18, HB, 8.75, 5.3, 5.5, 'metal', 0xc4c5bf);
  caja(37.26, 37.44, HB, 8.75, 5.3, 5.5, 'metal', 0xc4c5bf);
  for (let i = 0; i < 3; i++) caja(53.05 + i * 0.2, 53.18 + i * 0.2, HB, 8.75, 5.28, 5.5, 'metal', OSC);
  caja(53.66, 53.76, HB, 8.75, 5.28, 5.5, 'metal', 0xd8d8d2);
  caja(45.95, 46.6, HB, 6.7, 4.7, 5.5, 'metal', GRIS);
  caja(45.3, 45.42, HB, 6.7, 5.3, 5.5, 'metal', 0xdadad4);
  // floodlight
  caja(33.3, 33.7, 4.1, 4.35, 0.0, 0.2, 'metal', OSC);

  // ---------- chamfered corner tower ----------
  const A = [56.4, 5.5], B = [60.1, 1.2], C = [64.15, 1.2], D = [64.05, 7.2], E = [61.2, 10.5], F = [62.9, 15];
  // strip on an oblique wall; s in metres from P, off = outward distance
  const obl = (P, Q, s0, s1, y0, y1, off, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const a = [P[0] + ux * s0 + nx * off, P[1] + uz * s0 + nz * off];
    const b = [P[0] + ux * s1 + nx * off, P[1] + uz * s1 + nz * off];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const largo = (P, Q) => Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
  const muros = [[A, B], [B, C], [C, D], [D, E], [E, F]];
  for (const m of muros) {
    const L = largo(m[0], m[1]);
    obl(m[0], m[1], 0, L, 0, H, 0, 'liso', CREMA);
    obl(m[0], m[1], 0, L, H - 0.1, H, 0.02, 'metal', REMATE);
    const n = Math.round(L / 1.3);
    for (let i = 1; i < n; i++) obl(m[0], m[1], L * i / n - 0.02, L * i / n + 0.02, 0, H - 0.1, 0.015, 'liso', JUNTA);
    obl(m[0], m[1], 0, L, 6.48, 6.52, 0.015, 'liso', JUNTA);
  }
  cuad([A[0], H, A[1]], [B[0], H, B[1]], [C[0], H, C[1]], [D[0], H, D[1]], 'concreto', CUB);
  cuad([A[0], H, A[1]], [D[0], H, D[1]], [E[0], H, E[1]], [58.8, H, 8], 'concreto', CUB);
  cuad([E[0], HR, E[1]], [A[0], HR, A[1]], [A[0], H, A[1]], [E[0], H, E[1]], 'liso', CREMA);
  cuad([61.2, H, 10.5], [62.9, H, 15], [61.2, H, 15], [61.2, H, 12.7], 'concreto', CUB);
  cuad([61.2, HR, 15], [62.9, HR, 15], [62.9, H, 15], [61.2, H, 15], 'liso', CREMA);

  // corner glazing: two panes on the chamfer, one on the front
  const LA = largo(A, B);
  obl(A, B, 2.2, LA, 2.9, 6.2, 0.03, 'metal', MARCO);
  obl(A, B, 2.29, 3.85, 2.99, 6.11, 0.05, 'vidrio', VID);
  obl(A, B, 3.94, LA - 0.1, 2.99, 6.11, 0.05, 'vidrio', VID);
  ventana('frente', 60.15, 63.75, 2.9, 6.2, 1.2, {vidrio: VID, marco: MARCO, grosor: 0.09});
  ventana('frente', 60.5, 63.6, 0.1, 2.5, 1.2, {vidrio: VID, marco: MARCO, nx: 3});
  aviso('frente', 60.35, 63.9, 7.0, 8.0, 1.16, 'eurofarma', {fondo: CREMA, tinta: 0x24397f});
  // window on the rear chamfer
  const LE = largo(E, F);
  obl(E, F, 1.0, LE - 0.8, 4.8, 6.2, 0.03, 'metal', MARCO);
  obl(E, F, 1.08, LE - 0.88, 4.88, 6.12, 0.05, 'vidrio', VID);

  // ---------- right side, facing the yard ----------
  for (let i = 0; i < 5; i++) {
    const z = 16.5 + i * 5.1;
    ventana('der', z, z + 3.4, 4.8, 6.2, 62.9, {vidrio: VID, marco: MARCO, nx: 3});
    if (i !== 2) ventana('der', z, z + 3.4, 1.1, 2.6, 62.9, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('der', 27, 29.2, 0.05, 2.6, 62.9, {vidrio: 0x46545a, marco: MARCO, nx: 2});
  caja(62.9, 63.0, 0, 8.8, 15.6, 15.75, 'metal', ROJO);

  // ---------- loading-dock wing at the back of the yard ----------
  ventana('frente', 63.6, 65.5, 5.3, 6.6, 42.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 65.6, 67.4, 5.3, 6.6, 42.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 63.6, 66.6, 2.2, 3.3, 42.3, {vidrio: VID, marco: MARCO, nx: 3});
  for (const x of [67.8, 72.7]) {
    caja(x, x + 0.7, 0, 4.7, 41.5, 42.3, 'liso', 0x24272a);
    caja(x + 3.9, x + 4.6, 0, 4.7, 41.5, 42.3, 'liso', 0x24272a);
    caja(x + 0.7, x + 3.9, 3.6, 4.7, 41.5, 42.3, 'liso', 0x24272a);
    caja(x, x + 4.6, 4.7, 4.82, 41.45, 42.3, 'metal', 0xc9a832);
    pano('frente', x + 0.7, x + 3.9, 0, 3.6, 42.26, 'metal', 0x6f7577);
    for (let k = 1; k < 7; k++) pano('frente', x + 0.7, x + 3.9, k * 0.5 - 0.02, k * 0.5 + 0.02, 42.24, 'liso', 0x55595b);
    caja(x + 0.7, x + 3.9, 0, 1.0, 41.9, 42.25, 'concreto', 0x77756d);
  }
  aviso('frente', 77.6, 83.1, 6.95, 8.05, 42.25, 'eurofarma', {fondo: CREMA, tinta: 0x24397f});
  ventana('frente', 79, 82, 1.1, 2.6, 42.3, {vidrio: VID, marco: MARCO, nx: 3});
  caja(71.0, 71.12, 4.82, 8.8, 42.18, 42.3, 'metal', ROJO);

  // ---------- inferred sides and back ----------
  for (let i = 0; i < 5; i++) {
    const z = 8 + i * 6.8;
    ventana('izq', z, z + 4.2, 4.8, 6.2, 4.4, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 8; i++) {
    const z = 45 + i * 8;
    ventana('izq', z, z + 4.6, 5.0, 6.2, 2.9, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', z, z + 4.6, 5.0, 6.2, 83.5, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 9; i++) {
    const x = 6 + i * 8.6;
    ventana('fondo', x, x + 4.6, 5.0, 6.2, 109.3, {vidrio: VID, marco: MARCO, nx: 3});
    if (i % 3 === 1) {
      pano('fondo', x, x + 4.2, 0, 3.8, 109.33, 'metal', 0x7d8385);
      for (let k = 1; k < 7; k++) pano('fondo', x, x + 4.2, k * 0.54 - 0.02, k * 0.54 + 0.02, 109.35, 'liso', 0x5d6264);
    }
  }

  // ---------- roof ----------
  baranda('frente', 25.2, 56.2, H, 5.62, {alto: 0.55, color: 0x55585a, cada: 1.9});
  baranda('der', 15.2, 42, H, 62.78, {alto: 0.55, color: 0x55585a, cada: 1.9});
  baranda('frente', 63.2, 83.2, H, 42.42, {alto: 0.55, color: ROJO, cada: 1.9});

  // tall round chimney (octagonal)
  const cx = 21, cz = 24, r = 0.62;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a), bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
    cuad([ax, HR, az], [bx, HR, bz], [bx, 14.1, bz], [ax, 14.1, az], 'metal', 0x6d787c);
  }
  caja(cx - 0.45, cx + 0.45, 14, 14.12, cz - 0.45, cz + 0.45, 'metal', OSC);
  caja(cx - 1, cx + 1, HR, HR + 0.5, cz - 1, cz + 1, 'concreto', 0x85857e);

  // curved grey duct behind the parapet
  const dx0 = 36.6, dx1 = 41.6, dz0 = 8, dz1 = 10.4, nD = 8, mx = (dx0 + dx1) / 2, rx = (dx1 - dx0) / 2;
  for (let i = 0; i < nD; i++) {
    const a = Math.PI * i / nD, b = Math.PI * (i + 1) / nD;
    const xa = mx - rx * Math.cos(a), ya = HR + 1.9 * Math.sin(a), xb = mx - rx * Math.cos(b), yb = HR + 1.9 * Math.sin(b);
    cuad([xa, ya, dz0], [xb, yb, dz0], [xb, yb, dz1], [xa, ya, dz1], 'metal', 0x5c6467);
    cuad([xa, HR, dz0], [xb, HR, dz0], [xb, yb, dz0], [xa, ya, dz0], 'metal', 0x666e71);
    cuad([xa, HR, dz1], [xb, HR, dz1], [xb, yb, dz1], [xa, ya, dz1], 'metal', 0x666e71);
  }
  caja(41, 45, HR, HR + 1.1, 8.4, 10, 'metal', 0x7a8183);

  // air handlers
  for (const q of [[12, 14], [30, 20], [48, 18], [54, 30], [34, 34], [14, 35]]) {
    caja(q[0], q[0] + 3.2, HR, HR + 1.5, q[1], q[1] + 2.2, 'metal', 0xa3a7a5);
    pano('frente', q[0] + 0.3, q[0] + 2.9, HR + 0.3, HR + 1.2, q[1] - 0.02, 'metal', 0x5f6567);
  }
  // low industrial roofs over the rear sheds
  for (let i = 0; i < 4; i++) {
    const x0 = 6 + i * 19, x1 = x0 + 17.5, xm = (x0 + x1) / 2, z0 = 47, z1 = 105, yr = HR + 1.7;
    cuad([x0, HR, z0], [xm, yr, z0], [xm, yr, z1], [x0, HR, z1], 'metal', 0x9a9d99);
    cuad([xm, yr, z0], [x1, HR, z0], [x1, HR, z1], [xm, yr, z1], 'metal', 0x9a9d99);
    cuad([x0, HR, z0], [x1, HR, z0], [xm, yr, z0], [xm, yr, z0], 'liso', CREMA);
    cuad([x0, HR, z1], [x1, HR, z1], [xm, yr, z1], [xm, yr, z1], 'liso', CREMA);
    for (let k = 0; k < 5; k++) caja(xm - 0.5, xm + 0.5, yr - 0.15, yr + 0.45, 52 + k * 11, 53.2 + k * 11, 'metal', GRIS);
  }
}
