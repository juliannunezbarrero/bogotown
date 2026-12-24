export const medidas = { ancho: 6.7, fondo: 21.0, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.7, D = 21;
  const NEGRO = 0x222327, NEGRO2 = 0x2d2e33, MARCO = 0x17181b, GRIS = 0x6d6d6b;
  const ORO = 0xa88a55, ORO2 = 0xc2a46c, VID = 0x29333a, BLANCO = 0xf3f1e8;
  const F = 2.2; // upper facade plane, set back behind the terrace enclosure

  // ---------- main volumes ----------
  caja(0, W, 0, 3.5, 3.4, D, 'concreto', NEGRO2);
  caja(0, W, 3.5, 6.8, 3.6, D, 'concreto', NEGRO2);
  caja(0, W, 0, 3.0, 0.12, 3.4, 'liso', NEGRO);
  caja(0, W, 3.0, 3.5, F, 3.6, 'liso', NEGRO);
  techo(0.2, W - 0.2, 3.8, D - 0.2, 6.82, 'concreto', 0x77756f);

  // ---------- ground floor: glazed enclosure ----------
  caja(0, W, 0, 0.28, -0.08, 0.12, 'concreto', 0x85827b);
  caja(0, W, 2.82, 3.02, -0.06, 0.14, 'metal', MARCO);
  for (const x of [0, 1.95, 4.0, W - 0.14])
    caja(x, x + 0.14, 0.2, 2.9, -0.07, 0.14, 'metal', MARCO);

  // left bay
  ventana('frente', 0.16, 1.93, 0.95, 2.35, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 0.16, 1.93, 2.37, 2.82, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.14, 1.95, 0.28, 0.93, 0.0, 0.14, 'liso', 0x292a2d);

  // central entrance: double glass door with bars
  ventana('frente', 2.1, 3.04, 0.28, 2.35, 0.1, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 3.05, 3.99, 0.28, 2.35, 0.1, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 2.1, 3.99, 2.37, 2.82, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', 2.1, 3.99, 0.28, 0.02, {alto: 1.0, color: MARCO, cada: 0.13});
  caja(2.96, 3.0, 1.1, 1.6, 0.0, 0.1, 'metal', 0x9a9a96);
  caja(3.09, 3.13, 1.1, 1.6, 0.0, 0.1, 'metal', 0x9a9a96);
  caja(2.1, 3.99, 0, 0.14, -0.35, -0.08, 'concreto', 0x918d85);

  // right bay with planting
  ventana('frente', 4.16, 6.54, 0.28, 2.35, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.16, 6.54, 2.37, 2.82, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.14, 6.56, 0.28, 0.6, -0.12, 0.1, 'liso', 0x25262a);
  const verdes = [0x3d5535, 0x526b42, 0x2f452c];
  for (let i = 0; i < 24; i++) {
    const x = 4.24 + i * 0.096;
    const h = 0.4 + 0.3 * Math.abs(Math.sin(i * 2.3));
    const s = 0.16 * Math.sin(i * 1.7);
    const a = Math.max(4.16, Math.min(6.4, x + s));
    cuad([x, 0.58, -0.08], [x + 0.09, 0.58, -0.08],
         [a + 0.13, 0.6 + h, -0.13], [a, 0.55 + h, -0.13], 'liso', verdes[i % 3]);
  }

  // logos on the glazing
  aviso('frente', 0.6, 1.5, 1.72, 1.98, 0.02, 'REPUBLIK', {fondo: 0x20262b, tinta: 0xd9d5c4});
  aviso('frente', 2.22, 2.92, 1.75, 1.97, 0.02, 'REPUBLIK', {fondo: 0x20262b, tinta: 0xd9d5c4});
  aviso('frente', 4.85, 5.85, 1.72, 2.0, 0.02, 'REPUBLIK', {fondo: 0x20262b, tinta: 0xd9d5c4});

  // ---------- sloping awning over the enclosure ----------
  inclinado(0, W, 3.04, -0.55, 3.5, F, 'metal', 0x92928e);
  inclinado(0, W, 3.0, -0.55, 3.46, F, 'metal', 0x3a3a3c);
  caja(0, W, 2.96, 3.07, -0.6, -0.53, 'metal', 0xaaa9a3);
  for (let i = 0; i < 6; i++) {
    const x = 0.05 + i * 1.31;
    caja(x, x + 0.05, 2.94, 3.01, -0.56, 0.12, 'metal', MARCO);
  }
  for (const x of [0, W])
    cuad([x, 3.0, -0.02], [x, 3.0, F], [x, 3.48, F], [x, 3.12, -0.02], 'liso', NEGRO);

  // ---------- upper facade: black portal frame ----------
  caja(0, 0.35, 3.4, 7.1, F - 0.12, 3.7, 'liso', NEGRO);
  caja(W - 0.45, W, 3.4, 7.1, F - 0.12, 3.7, 'liso', NEGRO);
  caja(0.35, W - 0.45, 4.85, 7.1, F + 0.1, 3.7, 'liso', NEGRO);
  caja(0.35, W - 0.45, 6.78, 7.1, F - 0.12, F + 0.1, 'liso', NEGRO);
  caja(0.35, W - 0.45, 4.82, 5.06, F - 0.12, F + 0.1, 'liso', NEGRO);
  caja(0, W, 7.1, 7.15, F - 0.15, 3.7, 'metal', 0x4b4c50);

  // recessed balcony with glazing behind it
  ventana('frente', 0.45, W - 0.55, 3.55, 4.75, 3.58, {vidrio: 0x34403f, marco: MARCO, nx: 5, ny: 1});
  caja(0.35, W - 0.45, 3.5, 3.95, F, F + 0.1, 'liso', 0x9b8968);
  for (let k = 0; k < 3; k++)
    caja(0.35, W - 0.45, 3.57 + k * 0.13, 3.61 + k * 0.13, F - 0.03, F, 'liso', 0x74664c);
  baranda('frente', 0.35, W - 0.45, 3.95, F + 0.05, {alto: 0.28, color: MARCO, cada: 0.5});
  caja(2.35, 2.42, 3.9, 4.85, F + 0.02, F + 0.1, 'metal', MARCO);
  caja(4.3, 4.37, 3.9, 4.85, F + 0.02, F + 0.1, 'metal', MARCO);
  aviso('frente', 4.45, 5.75, 4.36, 4.8, F + 0.09, 'Sutton', {fondo: 0x1b1c1e, tinta: 0xe8e0c8});
  caja(4.4, 5.8, 4.32, 4.86, F + 0.1, F + 0.16, 'liso', 0x1b1c1e);

  // golden slatted panel
  const px0 = 0.5, px1 = W - 0.6;
  caja(px0, px1, 5.12, 6.7, F + 0.02, F + 0.12, 'liso', ORO);
  const n = 56, paso = (px1 - px0) / n;
  for (let i = 0; i < n; i++)
    caja(px0 + i * paso, px0 + (i + 0.55) * paso, 5.12, 6.7, F - 0.02, F + 0.02, 'liso', ORO2);

  // "Dura" script lettering, with dark shadow
  const trazos = [
    [[0.35, 1.05], [0.18, 0.12]],
    [[0.0, 0.9], [0.2, 1.08], [0.6, 1.08], [0.88, 0.85], [0.85, 0.45], [0.58, 0.14], [0.18, 0.08], [0.0, 0.2]],
    [[1.12, 0.68], [1.02, 0.28], [1.12, 0.12], [1.3, 0.15], [1.52, 0.4]],
    [[1.6, 0.7], [1.48, 0.25], [1.56, 0.12], [1.76, 0.28]],
    [[1.92, 0.72], [1.78, 0.12]],
    [[1.84, 0.42], [2.02, 0.66], [2.2, 0.68], [2.26, 0.56]],
    [[2.86, 0.62], [2.66, 0.7], [2.46, 0.52], [2.42, 0.25], [2.54, 0.12], [2.72, 0.24], [2.88, 0.6]],
    [[2.92, 0.7], [2.8, 0.25], [2.9, 0.12], [3.14, 0.28]]
  ];
  const letras = (dx, dy, g, z, color) => {
    for (const t of trazos) for (let i = 0; i + 1 < t.length; i++) {
      const ax = 1.78 + t[i][0] + dx, ay = 5.3 + t[i][1] * 1.08 + dy;
      const bx = 1.78 + t[i + 1][0] + dx, by = 5.3 + t[i + 1][1] * 1.08 + dy;
      const l = Math.hypot(bx - ax, by - ay);
      const ux = (bx - ax) / l, uy = (by - ay) / l;
      const e = g * 0.35, qx = -uy * g, qy = ux * g;
      const x0 = ax - ux * e, y0 = ay - uy * e, x1 = bx + ux * e, y1 = by + uy * e;
      cuad([x0 - qx, y0 - qy, z], [x1 - qx, y1 - qy, z],
           [x1 + qx, y1 + qy, z], [x0 + qx, y0 + qy, z], 'liso', color);
    }
  };
  letras(0.03, -0.03, 0.12, F - 0.035, 0x2b251d);
  letras(0, 0, 0.075, F - 0.06, BLANCO);

  // ---------- set-back top volume with shallow gable ----------
  const a = 0.35, b = W - 0.35, m = W / 2, z0 = 5.2, z1 = 15;
  caja(a, b, 6.8, 8.2, z0, z1, 'liso', 0x3b3d41);
  rejilla(a + 0.1, b - 0.1, 7.15, 8.12, 5, 1, (u0, u1, v0, v1) => {
    ventana('frente', u0, u1, v0, v1, z0, {vidrio: 0x536069, marco: 0x292b2f, nx: 1, ny: 1});
  }, {margenX: 0.04, margenY: 0.02});
  for (const z of [z0, z1]) {
    cuad([a, 8.2, z], [m, 8.2, z], [m, 8.85, z], [a, 8.22, z], 'liso', 0x3b3d41);
    cuad([m, 8.2, z], [b, 8.2, z], [b, 8.22, z], [m, 8.85, z], 'liso', 0x3b3d41);
  }
  const r0 = z0 - 0.3, r1 = z1 + 0.2;
  cuad([a - 0.15, 8.19, r0], [m, 8.9, r0], [m, 8.9, r1], [a - 0.15, 8.19, r1], 'metal', 0x65696c);
  cuad([m, 8.9, r0], [b + 0.15, 8.19, r0], [b + 0.15, 8.19, r1], [m, 8.9, r1], 'metal', 0x65696c);
  caja(m - 0.1, m + 0.1, 8.84, 8.95, r0, r1, 'metal', 0x4d5053);
  for (let i = 0; i < 4; i++) {
    const z = 6.0 + i * 2.2;
    ventana('izq', z, z + 1.5, 7.3, 8.0, a, {vidrio: 0x536069, marco: 0x292b2f, nx: 2});
    ventana('der', z, z + 1.5, 7.3, 8.0, b, {vidrio: 0x536069, marco: 0x292b2f, nx: 2});
  }

  // ---------- parapets and roof equipment ----------
  caja(0, 0.15, 6.8, 7.1, 3.7, D, 'concreto', NEGRO2);
  caja(W - 0.15, W, 6.8, 7.1, 3.7, D, 'concreto', NEGRO2);
  caja(0.15, W - 0.15, 6.8, 7.1, D - 0.15, D, 'concreto', NEGRO2);
  caja(1.0, 2.2, 6.8, 7.6, 17, 18.2, 'metal', 0x9a9b98);
  caja(4.4, 5.0, 6.8, 7.9, 17.4, 18, 'metal', 0x85878a);

  // ---------- back facade (inferred) ----------
  rejilla(0.5, W - 0.5, 3.9, 6.1, 3, 1, (u0, u1, v0, v1) => {
    ventana('fondo', u0, u1, v0 + 0.4, v1 - 0.2, D - 0.07, {vidrio: 0x3b474d, marco: GRIS, nx: 2, saliente: 0.05});
    pano('fondo', u0, u1, v0 + 0.4, v1 - 0.2, D, 'vidrio', 0x3b474d);
  }, {margenX: 0.25, margenY: 0});
  pano('fondo', 0.8, 1.9, 0, 2.3, D, 'metal', 0x4a4c4f);
  pano('fondo', 3.0, 5.8, 1.1, 2.4, D, 'vidrio', 0x3b474d);
}
