export const medidas = { ancho: 15.3, fondo: 24.5, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4df, W2 = 0xd3d3cd, DK = 0x1c1c1e, ROOF = 0x37373a, FR = 0xc9cccd, GL = 0x5d6b73;
  const XL = 4.5, XR = 15.08, ZF = 0.1, ZL = 0.3, ZB = 9.5;

  // ---------- main two-storey volume ----------
  caja(XL, XR, 0, 2.85, 1.5, ZB, 'liso', W);
  caja(XL, XR, 2.85, 5.0, ZF, ZB, 'liso', W);
  caja(XL, XR, 5.0, 5.7, ZF, 0.4, 'liso', W);
  // ground floor piers and lintel
  caja(XL, 6.3, 0, 2.85, ZL, 1.5, 'liso', W);
  caja(8.1, 8.5, 0, 2.85, ZL, 1.5, 'liso', W);
  caja(11.6, 11.95, 0, 2.85, ZL, 1.5, 'liso', W);
  caja(12.7, 12.9, 0, 2.85, ZL, 1.5, 'liso', W);
  caja(14.95, XR, 0, 2.85, ZL, 1.5, 'liso', W);
  caja(6.3, 8.1, 2.45, 2.85, ZL, 1.5, 'liso', DK);
  caja(8.5, 11.6, 2.45, 2.85, ZL, 1.5, 'liso', DK);
  caja(11.95, 12.7, 2.35, 2.85, ZL, 1.5, 'liso', W);
  caja(12.9, 14.95, 2.35, 2.85, ZL, 1.5, 'liso', W);

  // ---------- pitched roof: ridge near the front ----------
  const ry = z => z < 2 ? 6.25 + (z - 2) * 0.267 : 6.25 - (z - 2) * 0.16;
  for (const x of [XL, XR]) {
    cuad([x, 5.0, ZF], [x, 5.7, ZF], [x, 6.2, 2], [x, 5.0, ZB], 'liso', W);
  }
  const RL = 4.25, RR = 15.12, segs = [[-0.2, 2], [2, 9.9]];
  for (const [za, zb] of segs) {
    cuad([RL, ry(za), za], [RR, ry(za), za], [RR, ry(zb), zb], [RL, ry(zb), zb], 'liso', ROOF);
    // white bargeboards and soffit on the left gable
    cuad([RL, ry(za) - 0.24, za], [RL, ry(za) - 0.05, za], [RL, ry(zb) - 0.05, zb], [RL, ry(zb) - 0.24, zb], 'liso', 0xf0f0ec);
    cuad([RL, ry(za) - 0.05, za], [RL, ry(za) + 0.03, za], [RL, ry(zb) + 0.03, zb], [RL, ry(zb) - 0.05, zb], 'liso', DK);
    cuad([RL, ry(za) - 0.24, za], [XL, ry(za) - 0.24, za], [XL, ry(zb) - 0.24, zb], [RL, ry(zb) - 0.24, zb], 'liso', W2);
    // tile courses
    for (let i = 0; i < 24; i++) {
      const x = RL + 0.15 + i * 0.45;
      cuad([x, ry(za) + 0.025, za], [x + 0.12, ry(za) + 0.025, za], [x + 0.12, ry(zb) + 0.025, zb], [x, ry(zb) + 0.025, zb], 'liso', 0x26262a);
    }
  }
  caja(RL, RR, 6.2, 6.3, 1.9, 2.1, 'liso', 0x2a2a2d);
  caja(RL, RR, 5.56, 5.69, -0.22, 0.1, 'metal', 0x29292c);
  caja(RL, RR, 4.88, 5.0, 9.5, 9.92, 'liso', W2);
  // downpipes
  caja(4.62, 4.72, 2.85, 5.58, 0.0, 0.1, 'liso', 0xefefeb);
  caja(4.58, 4.76, 5.36, 5.58, -0.08, 0.1, 'liso', 0xefefeb);
  caja(14.96, 15.05, 2.85, 5.58, 0.0, 0.1, 'liso', 0xd9d9d4);

  // satellite dish at the right end
  caja(14.5, 14.56, 5.7, 6.5, 0.8, 0.86, 'metal', 0x77797b);
  cuad([14.18, 6.35, 0.72], [14.4, 6.18, 0.72], [14.75, 6.62, 0.8], [14.53, 6.82, 0.8], 'metal', 0xa3a5a6);
  cuad([14.18, 6.35, 0.72], [14.53, 6.82, 0.8], [14.35, 6.8, 0.78], [14.17, 6.58, 0.75], 'metal', 0xa3a5a6);
  cuad([14.4, 6.18, 0.72], [14.62, 6.2, 0.74], [14.76, 6.4, 0.77], [14.75, 6.62, 0.8], 'metal', 0xa3a5a6);

  // ---------- upper floor windows ----------
  const o = { vidrio: GL, marco: FR, grosor: 0.06 };
  ventana('frente', 5.0, 7.6, 3.9, 5.25, ZF, o);
  ventana('frente', 7.6, 8.0, 3.9, 5.25, ZF, o);
  ventana('frente', 8.2, 9.6, 4.75, 5.25, ZF, o);
  // tilted awning pane
  cuad([8.25, 4.77, -0.1], [9.55, 4.77, -0.1], [9.55, 5.23, 0.03], [8.25, 5.23, 0.03], 'vidrio', 0x7d8a90);
  caja(8.22, 9.58, 4.73, 4.78, -0.12, 0.1, 'metal', FR);
  ventana('frente', 9.8, 10.55, 3.9, 5.25, ZF, o);
  ventana('frente', 10.55, 11.85, 3.9, 5.25, ZF, { vidrio: GL, marco: FR, grosor: 0.06, nx: 2 });
  ventana('frente', 12.0, 12.4, 3.9, 5.25, ZF, o);
  ventana('frente', 12.4, 14.9, 3.9, 5.25, ZF, o);
  // Vivace music academy lettering and keyboard strip
  aviso('frente', 5.75, 7.1, 4.5, 4.9, 0.03, 'VIVACE', { fondo: 0x59646b, tinta: 0xffffff });
  pano('frente', 5.75, 6.35, 4.92, 5.06, 0.03, 'liso', 0xd84fa0);
  aviso('frente', 5.75, 7.1, 4.34, 4.48, 0.03, 'ACADEMIA DE MÚSICA', { fondo: 0x59646b, tinta: 0xf0a8d0 });
  pano('frente', 5.4, 7.5, 3.97, 4.06, 0.03, 'liso', 0xe05aa8);
  for (let i = 0; i < 20; i++) pano('frente', 5.44 + i * 0.103, 5.5 + i * 0.103, 4.06, 4.14, 0.03, 'liso', 0xf3e6ee);
  // posters in the third window
  pano('frente', 10.62, 11.15, 4.05, 5.1, 0.03, 'liso', 0xd9dcda);
  rejilla(10.65, 11.12, 4.1, 5.05, 2, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, 0.02, 'liso', (i + j) % 2 ? 0x8f8078 : 0xb9c6b5);
  }, { margenX: 0.05, margenY: 0.06 });

  // ---------- signs ----------
  caja(5.6, 7.9, 2.87, 3.6, 0.0, 0.1, 'metal', DK);
  aviso('frente', 5.65, 7.85, 3.34, 3.56, -0.01, 'PAPELERÍA - LIBRERÍA', { fondo: 0x1d1d1f, tinta: 0xf2f2f2 });
  aviso('frente', 5.65, 7.85, 3.04, 3.34, -0.01, 'CLUB BOOK INTERNATIONAL', { fondo: 0x1d1d1f, tinta: 0xffffff });
  caja(8.6, 10.8, 2.9, 3.55, 0.0, 0.1, 'metal', 0x252326);
  pano('frente', 8.6, 9.7, 3.42, 3.55, -0.01, 'liso', 0xd9572f);
  aviso('frente', 8.65, 10.1, 3.14, 3.41, -0.01, 'SERVICIO TÉCNICO', { fondo: 0x252326, tinta: 0xffffff });
  aviso('frente', 8.65, 10.1, 2.94, 3.12, -0.01, 'DE EQUIPOS ELECTRÓNICOS', { fondo: 0x252326, tinta: 0xe0603a });
  pano('frente', 10.15, 10.77, 2.94, 3.5, -0.01, 'liso', 0x6b6f86);
  caja(12.3, 14.4, 2.9, 3.6, 0.0, 0.1, 'liso', 0x6d5236);
  aviso('frente', 12.37, 14.33, 2.97, 3.53, -0.01, 'Tul', { fondo: 0xa88a5e, tinta: 0x2a1d12 });
  // lamp arms over the signs
  for (const x of [6.7, 9.6]) {
    caja(x, x + 0.04, 3.66, 3.7, -0.35, 0.1, 'metal', DK);
    caja(x - 0.12, x + 0.16, 3.6, 3.67, -0.42, -0.3, 'metal', DK);
  }
  aviso('frente', 6.55, 7.85, 2.5, 2.8, 0.28, 'FOTOCOPIAS', { fondo: 0x18181a, tinta: 0xffffff });
  pano('frente', 6.32, 6.53, 2.53, 2.77, 0.28, 'liso', 0xe0c62a);
  pano('frente', 7.87, 8.08, 2.53, 2.77, 0.28, 'liso', 0xe0c62a);
  aviso('frente', 8.5, 9.75, 2.47, 2.83, 0.28, 'DOMICILIOS', { fondo: 0xc4352d, tinta: 0xffffff });
  aviso('frente', 9.75, 11.6, 2.47, 2.83, 0.28, '384 3908', { fondo: 0x1a1a1c, tinta: 0xffffff });

  // ---------- ground floor, left: posters ----------
  pano('frente', 4.68, 5.28, 0.5, 2.5, 0.285, 'liso', 0xdfe3ea);
  const pc = [0x3b56a8, 0xd2453e, 0xe6c33c, 0x7a4fa0, 0x3f9cc4, 0xf0f0f0, 0xd9689c];
  rejilla(4.7, 5.26, 0.55, 2.47, 2, 6, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, 0.275, 'liso', pc[(i * 3 + j * 2) % 7]);
  }, { margenX: 0.02, margenY: 0.025 });
  caja(5.36, 6.22, 0.08, 2.5, 0.25, 0.3, 'liso', 0xc3cfd6);
  pano('frente', 5.42, 6.16, 0.15, 2.44, 0.24, 'liso', 0xe3ecef);
  const pen = [0x2b4fa0, 0x3d9ac0, 0x57a86a, 0xd8bd3a, 0x2e3c80];
  for (let i = 0; i < 5; i++) {
    const x = 5.5 + i * 0.125, y = 1.25 - i * 0.1;
    pano('frente', x, x + 0.07, y, y + 0.85, 0.23, 'liso', pen[i]);
  }
  aviso('frente', 5.5, 6.1, 0.3, 0.5, 0.23, 'PAPELERÍA', { fondo: 0xe3ecef, tinta: 0x2b4fa0 });

  // open photocopy shop (recessed)
  pano('frente', 6.3, 8.1, 0, 2.45, 1.49, 'liso', 0x77777a);
  caja(6.3, 8.1, 0, 0.1, 0.35, 1.5, 'concreto', 0x8c8780);
  caja(6.85, 8.1, 0.95, 1.05, 0.75, 1.5, 'liso', 0xeeeeea);
  caja(6.95, 8.1, 0.1, 0.95, 0.95, 1.5, 'liso', 0xc9c9c5);
  caja(7.2, 7.65, 1.05, 1.5, 1.2, 1.3, 'liso', 0x141416);
  caja(6.32, 6.8, 0.1, 2.0, 1.25, 1.5, 'liso', 0x3b3230);

  // electronics shop
  caja(8.5, 11.6, 0, 0.12, 0.35, 1.5, 'concreto', 0x8c8780);
  pano('frente', 8.5, 11.6, 0.12, 2.45, 1.49, 'liso', 0x202126);
  ventana('frente', 8.5, 9.4, 0.12, 2.45, 0.55, { vidrio: 0x38434b, marco: 0xd5d7d6, grosor: 0.06 });
  ventana('frente', 10.25, 11.6, 0.12, 2.45, 0.55, { vidrio: 0x38434b, marco: 0xd5d7d6, grosor: 0.06, nx: 2 });
  caja(9.4, 9.52, 0, 2.45, 0.42, 0.6, 'liso', 0xe6e6e2);
  const goods = [0x6fa3bd, 0xd6d9d8, 0x4a6f8f, 0xb9564c, 0x9fc0c8, 0xe5e2d2];
  const stock = (a0, a1, nx, p) => rejilla(a0, a1, 0.25, 1.45, nx, 4, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, p, 'liso', goods[(i * 2 + j * 3) % 6]);
  }, { margenX: 0.025, margenY: 0.05 });
  stock(8.6, 9.3, 4, 0.47);
  stock(10.35, 11.5, 7, 0.47);
  caja(9.55, 10.2, 0.12, 1.1, 1.1, 1.5, 'liso', 0x9fb4bd);

  // white door and barred shop window at the right
  ventana('frente', 11.95, 12.7, 0.08, 2.35, 0.45, { vidrio: 0x3f484d, marco: 0xe8e8e4, grosor: 0.08, ny: 3 });
  caja(11.95, 12.7, 0, 0.08, 0.35, 1.5, 'concreto', 0x8c8780);
  pano('frente', 12.08, 12.57, 0.15, 0.75, 0.38, 'liso', 0xdededa);
  pano('frente', 12.15, 12.45, 1.75, 2.0, 0.37, 'liso', 0xc23b34);
  caja(12.9, 14.95, 0, 0.75, 0.35, 1.5, 'liso', W);
  ventana('frente', 12.9, 14.95, 0.75, 2.35, 0.5, { vidrio: 0x3f484d, marco: 0xe8e8e4, nx: 3 });
  for (let i = 0; i <= 14; i++) {
    const x = 12.92 + i * 0.143;
    caja(x, x + 0.025, 0.75, 2.35, 0.36, 0.385, 'metal', 0xf0f0ec);
  }
  for (let j = 0; j < 7; j++) caja(12.9, 14.95, 0.85 + j * 0.23, 0.875 + j * 0.23, 0.35, 0.375, 'metal', 0xf0f0ec);
  // low plinth
  caja(XL, 6.3, 0, 0.1, 0.24, 0.3, 'concreto', 0x96918a);

  // ---------- bakery "El Buen Pan" (single storey, set back) ----------
  const BH = 3.0;
  caja(0.15, XL, 0, BH, 3.4, 5.6, 'liso', W2);
  caja(0.35, XL, 0, BH, 5.6, ZB, 'liso', W2);
  caja(0.15, XL, 2.35, BH, 2.0, 3.4, 'liso', 0x2b2b2b);
  caja(0.15, 0.32, 0, 2.35, 2.0, 3.4, 'liso', W2);
  caja(3.4, 3.55, 0, 2.35, 2.0, 3.4, 'liso', 0x2a2a2b);
  techo(0.15, XL, 2.0, 5.6, BH + 0.01, 'concreto', 0x8b8a86);
  techo(0.35, XL, 5.6, ZB, BH + 0.01, 'concreto', 0x8b8a86);
  // interior backdrop of the open front
  pano('frente', 0.32, 3.4, 0, 2.35, 3.39, 'liso', 0x2a2522);
  caja(0.35, 1.4, 0, 0.75, 2.4, 3.1, 'liso', 0xbfd0cb);
  caja(0.35, 1.4, 0.75, 1.35, 2.45, 3.1, 'vidrio', 0x7c8f93);
  caja(2.45, 3.38, 0, 1.9, 2.75, 3.4, 'liso', 0x35271f);
  for (let j = 0; j < 4; j++) {
    pano('frente', 2.52, 3.31, 0.35 + j * 0.4, 0.39 + j * 0.4, 2.73, 'metal', 0xb9b4a8);
    for (let i = 0; i < 4; i++) pano('frente', 2.55 + i * 0.19, 2.69 + i * 0.19, 0.39 + j * 0.4, 0.51 + j * 0.4, 2.73, 'liso', i % 2 ? 0xc58d4b : 0xd9ad6a);
  }
  // sign
  caja(0.12, 3.5, 2.35, 3.5, 1.92, 2.0, 'liso', 0x8f9620);
  pano('frente', 0.12, 3.5, 3.05, 3.2, 1.915, 'liso', 0xa9ae35);
  aviso('frente', 0.75, 2.85, 2.72, 3.38, 1.9, 'El Buen Pan', { fondo: 0x23231c, tinta: 0xf5f3e4 });
  aviso('frente', 0.12, 3.5, 2.37, 2.65, 1.9, 'PANADERÍA - CAFETERÍA - RESTAURANTE - PIZZERÍA', { fondo: 0x25261c, tinta: 0xd5d64a });
  // dark stair bay with gate
  caja(3.55, XL, 0, 2.35, 2.35, 3.4, 'liso', 0x202022);
  baranda('frente', 3.56, 4.48, 0, 2.15, { alto: 2.3, color: 0x111113, cada: 0.13 });
  pano('frente', 3.75, 4.3, 1.1, 1.9, 2.1, 'liso', 0xb04a70);
  caja(3.52, 4.48, 2.35, 3.0, 1.94, 2.0, 'metal', 0x19191b);
  baranda('frente', 3.5, 4.48, 3.0, 2.05, { alto: 1.2, color: 0x111113, cada: 0.16 });
  baranda('izq', 2.05, 4.3, 3.0, 3.52, { alto: 1.2, color: 0x111113, cada: 0.16 });

  // ---------- left side of the upper floor ----------
  ventana('izq', 2.7, 3.9, 3.85, 5.15, XL, { vidrio: GL, marco: FR, nx: 2 });
  ventana('izq', 5.0, 6.0, 3.05, 5.0, XL, { vidrio: GL, marco: FR });
  ventana('izq', 6.0, 7.8, 3.75, 5.0, XL, { vidrio: GL, marco: FR, nx: 3 });
  // small curved canopy over the terrace door
  const arc = [[4.5, 5.12], [4.2, 5.08], [3.95, 4.95], [3.8, 4.75]];
  for (let i = 0; i < 3; i++) {
    const a = arc[i], b = arc[i + 1];
    cuad([a[0], a[1], 4.8], [a[0], a[1], 7.0], [b[0], b[1], 7.0], [b[0], b[1], 4.8], 'metal', 0x4a4d50);
  }
  for (const z of [4.8, 7.0]) cuad([4.5, 5.12, z], [4.2, 5.08, z], [3.8, 4.75, z], [4.5, 4.7, z], 'metal', 0x5a5d60);
  baranda('izq', 4.8, 8.4, 3.0, 3.3, { alto: 1.0, color: 0x151517, cada: 0.18 });
  // ground floor side windows of the bakery
  ventana('izq', 6.4, 7.6, 1.3, 2.3, 0.35, { vidrio: GL, marco: FR, nx: 2 });

  // ---------- rear single-storey volumes ----------
  caja(0.62, 14.85, 0, BH, ZB, 17.3, 'liso', W2);
  caja(1.72, 14.85, 0, BH, 17.3, 18.7, 'liso', W2);
  caja(0.84, 14.78, 0, BH, 18.7, 24.4, 'liso', W2);
  techo(0.62, 14.85, ZB, 17.3, BH + 0.01, 'concreto', 0x85847f);
  techo(1.72, 14.85, 17.3, 18.7, BH + 0.01, 'concreto', 0x85847f);
  techo(0.84, 14.78, 18.7, 24.4, BH + 0.01, 'concreto', 0x85847f);
  caja(0.84, 14.78, BH, 3.3, 24.25, 24.4, 'liso', W);
  caja(0.62, 0.77, BH, 3.3, ZB, 17.3, 'liso', W);
  caja(0.84, 0.99, BH, 3.3, 18.7, 24.25, 'liso', W);
  caja(14.63, 14.78, BH, 3.3, ZB, 24.25, 'liso', W);
  for (const z of [11.2, 14.4, 20.6]) {
    ventana('izq', z, z + 1.3, 1.2, 2.3, z < 17 ? 0.62 : 0.84, { vidrio: GL, marco: FR, nx: 2 });
  }
  // back facades
  for (const x of [5.3, 7.9, 10.5, 13.0]) {
    ventana('fondo', x, x + 1.5, 3.65, 4.7, ZB, { vidrio: GL, marco: FR, nx: 2 });
  }
  for (const x of [2.0, 5.0, 10.2, 12.6]) {
    ventana('fondo', x, x + 1.4, 1.1, 2.3, 24.4, { vidrio: GL, marco: FR, nx: 2, saliente: 0.04 });
  }
  pano('fondo', 7.8, 8.8, 0, 2.2, 24.42, 'metal', 0x5c5f61);
}
