export const medidas = { ancho: 7.1, fondo: 15.3, alto: 12.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, NERV = 0x292a2e, PISO2 = 0x26272a, LADO2 = 0x323236;
  const BAJO = 0x17181a, BLANCO = 0xeeeeef, ALU = 0xb4b6b8, VID = 0x3a4750, GRIS = 0x55575a;
  const W = 7.1, D = 15.3;

  // ---------- MASSING ----------
  // ground floor, recessed on the front and on the left side
  caja(0.95, W, 0, 2.6, 1.1, D, 'liso', BAJO);
  // second floor
  caja(0.3, W, 2.6, 5.4, 0, D, 'liso', PISO2);
  pano('izq', 0, D, 2.6, 5.4, 0.29, 'liso', LADO2);
  // projecting ribbed box (third floor)
  caja(0.12, W, 5.4, 9.0, -0.25, D, 'liso', NEGRO);
  // parapet
  caja(0.12, W, 9.0, 9.3, -0.25, -0.07, 'liso', NEGRO);
  caja(0.12, 0.3, 9.0, 9.3, -0.07, D, 'liso', NEGRO);
  caja(W - 0.18, W, 9.0, 9.3, -0.07, D, 'liso', NEGRO);
  caja(0.3, W - 0.18, 9.0, 9.3, D - 0.18, D, 'liso', NEGRO);
  techo(0.3, W - 0.18, -0.07, D - 0.18, 9.02, 'concreto', 0x6a6a68);

  // ---------- VERTICAL RIBS ----------
  for (let i = 0; i < 32; i++) {
    const x = 0.14 + i * 0.222;
    caja(x, x + 0.07, 5.42, 9.28, -0.29, -0.25, 'liso', NERV);
  }
  for (let i = 0; i < 62; i++) {
    const z = -0.2 + i * 0.25;
    caja(0.08, 0.12, 5.42, 9.28, z, z + 0.08, 'liso', NERV);
  }
  // lower and upper trims of the box
  caja(0.07, W, 5.36, 5.44, -0.3, -0.25, 'metal', 0x111214);
  caja(0.07, 0.12, 5.36, 5.44, -0.3, D, 'metal', 0x111214);
  caja(0.07, W, 9.26, 9.33, -0.3, -0.07, 'metal', 0x111214);
  caja(0.07, 0.3, 9.26, 9.33, -0.07, D, 'metal', 0x111214);

  // ---------- 3D LOGO (front and left side) ----------
  function logo(cara) {
    const P = (q, d) => cara === 'frente'
      ? [q[0], q[1], -0.25 - d]
      : [8.3 - q[0], q[1], 0.12 - d];
    const prisma = (a, b, c, e, col) => {
      const v = [a, b, c, e], h = 0.115;
      cuad(P(a, h), P(b, h), P(c, h), P(e, h), 'liso', col);
      for (let i = 0; i < 4; i++) {
        const m = v[i], n = v[(i + 1) % 4];
        cuad(P(m, 0), P(n, 0), P(n, h), P(m, h), 'liso', col);
      }
    };
    const b = 7.18, t = 8.12, g = 0.24;
    // V
    prisma([1.45, t], [1.45 + g, t], [1.99, b], [1.76, b], BLANCO);
    prisma([2.06, t], [2.3, t], [1.99, b], [1.76, b], BLANCO);
    // A
    prisma([2.2, b], [2.44, b], [2.75, t], [2.51, t], BLANCO);
    prisma([2.82, b], [3.06, b], [2.75, t], [2.51, t], BLANCO);
    prisma([2.42, 7.36], [2.84, 7.36], [2.79, 7.53], [2.47, 7.53], BLANCO);
    // T
    prisma([2.98, t - 0.2], [3.74, t - 0.2], [3.74, t], [2.98, t], BLANCO);
    prisma([3.25, b], [3.47, b], [3.47, t - 0.2], [3.25, t - 0.2], BLANCO);
    // I
    prisma([3.86, b], [4.08, b], [4.08, t], [3.86, t], BLANCO);
    // O
    const cx = 4.72, cy = 7.65, n = 18;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, c = (i + 1) / n * Math.PI * 2;
      prisma(
        [cx + 0.3 * Math.cos(a), cy + 0.3 * Math.sin(a)],
        [cx + 0.5 * Math.cos(a), cy + 0.5 * Math.sin(a)],
        [cx + 0.5 * Math.cos(c), cy + 0.5 * Math.sin(c)],
        [cx + 0.3 * Math.cos(c), cy + 0.3 * Math.sin(c)], BLANCO);
    }
    // coloured rays
    const rayos = [
      [135, 0x7c2430], [101, 0xc4452f], [66, 0xd9782f], [35, 0xd9a63a], [3, 0x62b04a],
      [-28, 0x2f7a4c], [-57, 0x2f8c80], [-90, 0x2b3f86], [-125, 0x3c2f6e]
    ];
    for (const [gr, col] of rayos) {
      const a = gr * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), w = 0.075;
      const q = (r, s) => [cx + ux * r - uy * s * w, cy + uy * r + ux * s * w];
      prisma(q(0.8, -1), q(1.18, -1), q(1.18, 1), q(0.8, 1), col);
    }
    // secondary lettering
    if (cara === 'frente') {
      aviso('frente', 2.2, 3.8, 6.76, 7.08, -0.31, 'by Kaalpanik', {fondo: NEGRO, tinta: BLANCO});
      aviso('frente', 1.5, 6.2, 5.86, 6.42, -0.31, 'www.e-vatio.com', {fondo: NEGRO, tinta: BLANCO});
    } else {
      aviso('izq', 4.5, 6.1, 6.76, 7.08, 0.06, 'by Kaalpanik', {fondo: NEGRO, tinta: BLANCO});
      aviso('izq', 2.1, 6.8, 5.86, 6.42, 0.06, 'www.e-vatio.com', {fondo: NEGRO, tinta: BLANCO});
    }
  }
  logo('frente');
  logo('izq');

  // ---------- SECOND FLOOR, FRONT ----------
  ventana('frente', 0.75, 3.05, 3.6, 5.27, 0, {vidrio: VID, marco: ALU, grosor: 0.08, saliente: 0.08});
  ventana('frente', 3.7, 6.6, 3.6, 5.27, 0, {vidrio: VID, marco: ALU, grosor: 0.08, saliente: 0.08});
  // posters behind the panes
  pano('frente', 1.05, 2.95, 3.7, 5.17, -0.045, 'liso', 0x30232b);
  pano('frente', 1.2, 1.75, 3.85, 4.75, -0.05, 'liso', 0x8c3a45);
  aviso('frente', 1.85, 2.88, 4.62, 5.02, -0.055, '¡Todo en', {fondo: 0xc23b6b, tinta: 0xffffff});
  aviso('frente', 1.85, 2.88, 4.08, 4.58, -0.055, 'LED !', {fondo: 0x30232b, tinta: 0xffffff});
  aviso('frente', 1.6, 2.88, 3.74, 3.98, -0.055, '¡Ilumina Tus Espacios!', {fondo: 0x30232b, tinta: 0xffffff});
  pano('frente', 3.8, 6.1, 3.7, 5.17, -0.045, 'liso', 0x33272f);
  pano('frente', 3.95, 4.55, 4.1, 4.95, -0.05, 'liso', 0xb9b4b2);
  pano('frente', 5.62, 6.02, 3.75, 4.5, -0.05, 'liso', 0x4d7898);
  aviso('frente', 4.65, 5.95, 4.8, 5.08, -0.055, 'ILUMINACIÓN', {fondo: 0xc23b6b, tinta: 0xffffff});
  aviso('frente', 4.6, 5.58, 4.1, 4.72, -0.055, 'MEJOR PRECIO!', {fondo: 0x33272f, tinta: 0xffffff});
  caja(6.13, 6.18, 3.62, 5.25, -0.07, 0, 'metal', ALU);
  caja(6.34, 6.38, 3.62, 5.25, -0.07, 0, 'metal', ALU);
  // edge band under the second floor
  caja(0.26, W, 2.55, 2.68, -0.04, 0.1, 'liso', 0x151618);
  caja(0.25, 0.4, 2.55, 2.68, 0.1, D, 'liso', 0x151618);

  // ---------- SECOND FLOOR, LEFT SIDE ----------
  const lat = [[1.6, 3.5], [4.8, 6.65], [7.3, 9.1], [9.7, 11.5], [12.5, 14.5]];
  lat.forEach(([a, b], i) => {
    ventana('izq', a, b, 3.62, 5.25, 0.29, {vidrio: VID, marco: 0x8e9092, grosor: 0.07, saliente: 0.07, nx: 2});
    const m = (a + b) / 2;
    pano('izq', a + 0.14, m - 0.1, 3.8, 5.05, 0.245, 'liso', i % 2 ? 0x5a4a50 : 0x4a3038);
    pano('izq', m + 0.1, b - 0.14, 3.8, 5.05, 0.245, 'liso', i === 0 ? 0x6d6a3c : 0x55525a);
    pano('izq', a + 0.22, m - 0.18, 4.6, 4.85, 0.24, 'liso', 0xc9c5c6);
    pano('izq', m + 0.18, b - 0.22, 3.95, 4.2, 0.24, 'liso', 0xb8476a);
  });
  // wall joints and downpipe
  for (const z of [4.15, 7.0, 9.4, 12.0]) caja(0.27, 0.3, 2.7, 5.36, z, z + 0.04, 'liso', 0x1c1c1f);
  caja(0.22, 0.3, 2.6, 5.4, 14.85, 14.93, 'metal', 0x222326);

  // ---------- GROUND FLOOR, FRONT ----------
  caja(0.85, 1.75, 0, 2.6, 0.7, 1.1, 'liso', BAJO);
  caja(4.4, 4.9, 0, 2.6, 0.7, 1.1, 'liso', BAJO);
  caja(6.9, W, 0, 2.6, 0.7, 1.1, 'liso', BAJO);
  caja(1.75, 4.4, 2.35, 2.6, 0.7, 1.1, 'liso', BAJO);
  caja(4.9, 6.9, 2.35, 2.6, 0.7, 1.1, 'liso', BAJO);
  for (let i = 0; i < 13; i++) {
    const y = 0.12 + i * 0.185;
    caja(0.87, 1.73, y, y + 0.09, 0.67, 0.7, 'liso', 0x26272a);
  }
  // main shop entrance
  ventana('frente', 1.75, 3.35, 0.03, 2.35, 1.1, {vidrio: 0x6b7f86, marco: 0x2b2c2f, grosor: 0.06, nx: 2});
  ventana('frente', 3.35, 4.4, 0.03, 2.35, 1.1, {vidrio: 0x7890a0, marco: ALU, grosor: 0.05, ny: 3});
  pano('frente', 1.85, 4.3, 2.2, 2.27, 1.02, 'liso', 0xf3f5ee);
  caja(1.75, 4.4, 0, 0.05, 0.7, 1.1, 'concreto', 0x9a9892);
  // right-hand shop window
  ventana('frente', 4.9, 6.9, 0.35, 2.35, 1.1, {vidrio: 0x60737a, marco: 0x8e9092, grosor: 0.06, nx: 3, ny: 2});
  caja(4.9, 6.9, 0, 0.35, 0.85, 1.1, 'liso', 0x242528);
  pano('frente', 5.0, 6.8, 2.2, 2.27, 1.02, 'liso', 0xf3f5ee);

  // ---------- GROUND FLOOR, LEFT SIDE ----------
  // projecting piers and lintel
  const pil = [[1.1, 1.5], [4.4, 5.1], [6.0, 6.7], [9.2, 9.9], [12.0, 12.7], [14.7, D]];
  for (const [a, b] of pil) caja(0.85, 0.95, 0, 2.6, a, b, 'liso', BAJO);
  caja(0.85, 0.95, 2.35, 2.6, 1.1, D, 'liso', BAJO);
  // grilled window next to the corner
  ventana('izq', 1.5, 4.4, 0.25, 2.35, 0.95, {vidrio: 0x33414a, marco: 0x101113, grosor: 0.06, nx: 4, ny: 2});
  for (let i = 1; i < 16; i++) {
    const z = 1.5 + i * 0.181;
    caja(0.86, 0.89, 0.25, 2.35, z - 0.012, z + 0.012, 'metal', 0x0e0f10);
  }
  for (const y of [0.25, 0.9, 1.55, 2.2]) caja(0.86, 0.95, y, y + 0.04, 1.5, 4.4, 'metal', 0x0e0f10);
  caja(0.86, 0.95, 0, 0.25, 1.5, 4.4, 'liso', 0x202124);
  // small white notice on the corner pier
  pano('izq', 1.15, 1.42, 1.3, 1.9, 0.84, 'liso', 0xcfcfcb);
  // illuminated panel
  caja(0.88, 0.95, 0.1, 2.35, 5.1, 6.0, 'liso', 0x202225);
  pano('izq', 5.18, 5.48, 0.35, 2.15, 0.87, 'liso', 0xeaf6f2);
  pano('izq', 5.62, 5.92, 0.35, 2.15, 0.87, 'liso', 0xeaf6f2);
  // side shopfronts
  ventana('izq', 6.7, 9.2, 0.05, 2.35, 0.95, {vidrio: 0x6e7f80, marco: 0x2b2c2f, nx: 3});
  ventana('izq', 9.9, 12.0, 0.05, 2.35, 0.95, {vidrio: 0x6e7f80, marco: 0x2b2c2f, nx: 3});
  ventana('izq', 12.7, 14.7, 0.05, 2.35, 0.95, {vidrio: 0x5d6c70, marco: 0x2b2c2f, nx: 2});
  for (const [a, b] of [[6.8, 9.1], [10, 11.9], [12.8, 14.6]])
    pano('izq', a, b, 2.18, 2.25, 0.87, 'liso', 0xf3f0df);

  // ---------- SET-BACK TOP FLOOR ----------
  const x0 = 0.95, x1 = 6.85, zA = 1.7, zB = 9.6, yL = 10.6, yR = 11.05;
  caja(x0, x1, 9.0, yL, zA, zB, 'liso', 0x222326);
  // wedge below the sloping roof
  cuad([x0, yL, zA], [x1, yL, zA], [x1, yR, zA], [x0, yL + 0.01, zA], 'liso', 0x222326);
  cuad([x0, yL, zB], [x1, yL, zB], [x1, yR, zB], [x0, yL + 0.01, zB], 'liso', 0x222326);
  cuad([x1, yL, zA], [x1, yL, zB], [x1, yR, zB], [x1, yR, zA], 'liso', 0x222326);
  // roof slab with eaves
  const e0 = 0.65, e1 = 7.05, f0 = 1.35, f1 = 9.8, r0 = 10.58, r1 = 11.07, g = 0.16;
  cuad([e0, r0 + g, f0], [e1, r1 + g, f0], [e1, r1 + g, f1], [e0, r0 + g, f1], 'metal', 0x3a3c3f);
  cuad([e0, r0, f0], [e1, r1, f0], [e1, r1, f1], [e0, r0, f1], 'liso', 0x17181a);
  cuad([e0, r0, f0], [e1, r1, f0], [e1, r1 + g, f0], [e0, r0 + g, f0], 'liso', 0x2c2e31);
  cuad([e0, r0, f1], [e1, r1, f1], [e1, r1 + g, f1], [e0, r0 + g, f1], 'liso', 0x2c2e31);
  cuad([e0, r0, f0], [e0, r0, f1], [e0, r0 + g, f1], [e0, r0 + g, f0], 'liso', 0x2c2e31);
  cuad([e1, r1, f0], [e1, r1, f1], [e1, r1 + g, f1], [e1, r1 + g, f0], 'liso', 0x2c2e31);
  // top floor windows
  ventana('frente', 3.7, 5.6, 9.4, 10.15, zA, {vidrio: 0x66757c, marco: 0x8e9092, nx: 3});
  ventana('izq', 2.3, 4.7, 9.5, 10.3, x0, {vidrio: 0x7b8a90, marco: 0x8e9092, nx: 3});
  ventana('izq', 6.0, 8.8, 9.5, 10.3, x0, {vidrio: 0x7b8a90, marco: 0x8e9092, nx: 3});
  // floodlight on the front wall
  caja(3.1, 3.35, 10.3, 10.45, zA - 0.2, zA, 'metal', 0xb9b6a8);

  // lower rear section
  caja(0.75, 6.85, 9.0, 10.2, zB, 14.9, 'liso', 0x2a2b2e);
  caja(0.62, 6.92, 10.2, 10.32, zB, 15.05, 'liso', 0x1b1c1e);
  techo(0.62, 6.92, 9.8, 15.05, 10.33, 'concreto', 0x5b5c5c);
  ventana('izq', 10.4, 11.1, 9.35, 10.1, 0.75, {vidrio: 0x7b8a90, marco: 0xc4c6c6});
  ventana('izq', 12.4, 14.0, 9.45, 10.1, 0.75, {vidrio: 0x8b989c, marco: 0xa9abab, nx: 2});

  // ---------- BLUE WATER TANK ----------
  const tx = 3.6, tz = 7.4, N = 12, ty0 = 10.75, ty1 = 12.0;
  caja(tx - 0.6, tx + 0.6, 10.6, 11.0, tz - 0.6, tz + 0.6, 'concreto', GRIS);
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const p = (r, t, y) => [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
    cuad(p(0.5, a, ty0), p(0.5, b, ty0), p(0.6, b, ty1), p(0.6, a, ty1), 'liso', 0x2d5f94);
    cuad(p(0.62, a, ty1), p(0.62, b, ty1), p(0.15, b, ty1 + 0.14), p(0.15, a, ty1 + 0.14), 'liso', 0x24507f);
    cuad(p(0.15, a, ty1 + 0.14), p(0.15, b, ty1 + 0.14), [tx, ty1 + 0.14, tz], [tx, ty1 + 0.14, tz], 'liso', 0x24507f);
  }
  // TV antenna
  caja(2.48, 2.52, 10.6, 12.1, 4.48, 4.52, 'metal', 0x8a8c8e);
  caja(2.485, 2.515, 11.95, 11.98, 4.0, 5.0, 'metal', 0x8a8c8e);
  for (let i = 0; i < 5; i++)
    caja(2.25, 2.75, 11.95, 11.975, 4.05 + i * 0.22, 4.075 + i * 0.22, 'metal', 0x8a8c8e);

  // ---------- BACK (inferred) ----------
  rejilla(0.9, 6.7, 2.9, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.2, D - 0.08, {vidrio: VID, marco: 0x77797b, nx: 2, saliente: 0.07});
    caja(a0 - 0.02, a1 + 0.02, y0 + 0.4, y0 + 0.5, D - 0.1, D, 'liso', 0x3a3b3e);
  }, {margenX: 0.35, margenY: 0});
  caja(3.0, 4.0, 0, 2.1, D - 0.05, D, 'metal', 0x3b3d40);
}
