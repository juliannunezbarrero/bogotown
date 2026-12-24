export const medidas = { ancho: 10, fondo: 14.7, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e1, W2 = 0xd3d4d2, G = 0xb9bbba, N = 0x18191b;
  const V = 0x66757c, VO = 0x343e43, AL = 0xc3c7c8, OS = 0x2b2d2f;
  const zb = 0.4, zf = 14.6, H = 6.8;

  // Main volume
  caja(0, 10, 0, 6.3, zb, zf, 'liso', W);
  // Side and rear parapets
  caja(0, 0.15, 6.3, H, zb, zf, 'liso', W2);
  caja(9.85, 10, 6.3, H, zb, zf, 'liso', W2);
  caja(0.15, 9.85, 6.3, H, zf - 0.15, zf, 'liso', W2);

  // Projecting facade piers
  const piers = [[0, 0.3], [3.35, 3.95], [6.45, 7.0], [9.8, 10]];
  for (const [a, b] of piers) {
    caja(a, b, 0, H, 0, zb, 'liso', W);
    pano('frente', a, b, 0, 0.3, -0.01, 'concreto', 0x8f908d);
  }

  // White parapet and floor band, left and centre bays
  for (const [a, b] of [[0.3, 3.35], [3.95, 6.45]]) {
    caja(a, b, 5.85, H, 0.08, zb + 0.15, 'liso', W);
    caja(a, b, 2.65, 3.6, 0.08, zb, 'liso', W);
    caja(a, b, 3.6, 3.67, 0.02, zb, 'liso', W2);
    pano('frente', a, b, 2.65, 2.71, 0.07, 'liso', G);
  }
  // Coping
  caja(0, 7.0, H, H + 0.06, -0.04, 0.6, 'liso', W2);
  caja(7.0, 10, H, H + 0.06, -0.04, 0.6, 'metal', OS);

  // Upper windows, recessed between piers
  ventana('frente', 0.35, 3.3, 3.7, 5.82, zb, {vidrio: VO, marco: AL, nx: 3, ny: 1});
  pano('frente', 0.42, 3.23, 5.3, 5.34, zb - 0.05, 'metal', AL);
  aviso('frente', 1.0, 2.75, 4.65, 5.1, zb - 0.05, 'SALÓN', {fondo: VO, tinta: 0xe9e4d2});
  aviso('frente', 0.65, 3.05, 4.2, 4.65, zb - 0.05, 'JULIÁN PALACIOS', {fondo: VO, tinta: 0xe9e4d2});
  ventana('frente', 4.0, 6.4, 3.7, 5.82, zb, {vidrio: V, marco: AL, nx: 2, ny: 1});

  // Right bay: BODYBRITE
  caja(7.0, 9.8, 5.85, H, -0.06, zb + 0.15, 'liso', N);
  aviso('frente', 7.08, 8.85, 5.98, 6.68, -0.075, 'BODYBRITE', {fondo: N, tinta: 0xe6e6e6});
  aviso('frente', 8.87, 9.74, 6.12, 6.48, -0.075, '483 81 80', {fondo: N, tinta: 0xe6e6e6});
  ventana('frente', 7.05, 9.75, 3.85, 5.82, 0.3, {vidrio: 0x87979b, marco: AL, nx: 1, ny: 1});
  caja(7.0, 9.8, 3.75, 5.85, 0.3, zb, 'liso', W2);
  pano('frente', 7.12, 9.68, 5.32, 5.36, 0.25, 'metal', AL);
  pano('frente', 7.12, 9.68, 3.93, 4.08, 0.25, 'liso', 0xc9d1d1);
  // Body silhouette decal
  const sil = [[7.42, 5.2], [7.62, 5.02], [7.52, 4.78], [7.74, 4.55], [7.62, 4.32], [7.86, 4.08]];
  for (let i = 0; i < sil.length - 1; i++) {
    const [x0, y0] = sil[i], [x1, y1] = sil[i + 1];
    cuad([x0, y0, 0.25], [x0 + 0.045, y0, 0.25], [x1 + 0.045, y1, 0.25], [x1, y1, 0.25], 'liso', 0xe8eeee);
  }
  // Three service icons
  for (let i = 0; i < 3; i++) {
    const x = 8.35 + i * 0.45;
    cuad([x, 4.38, 0.25], [x + 0.12, 4.5, 0.25], [x, 4.62, 0.25], [x - 0.12, 4.5, 0.25], 'liso', 0x35464b);
    pano('frente', x - 0.14, x + 0.14, 4.27, 4.31, 0.25, 'liso', 0x35464b);
  }

  // Studio LASH sign box
  caja(6.95, 9.85, 2.6, 3.75, -0.16, zb, 'liso', N);
  aviso('frente', 7.05, 9.75, 2.98, 3.68, -0.175, 'Studio LASH', {fondo: N, tinta: 0xffffff});
  pano('frente', 7.1, 9.7, 2.93, 2.96, -0.175, 'liso', 0xffffff);
  aviso('frente', 7.05, 9.75, 2.65, 2.9, -0.175, 'Extensiones de Pestañas Semipermanentes', {fondo: N, tinta: 0xffffff});

  // Studio LASH storefront and door
  caja(7.0, 9.8, 0, 0.15, 0.1, zb, 'concreto', 0x91918d);
  ventana('frente', 7.05, 8.25, 0.18, 2.57, zb, {vidrio: V, marco: AL, nx: 1, ny: 1});
  ventana('frente', 8.3, 9.75, 0.18, 2.57, zb, {vidrio: 0x20272a, marco: OS, nx: 1, ny: 1});
  aviso('frente', 8.5, 9.55, 1.72, 2.1, zb - 0.05, 'Cejas', {fondo: 0x20272a, tinta: 0xf2f2f2});
  aviso('frente', 8.42, 9.63, 1.28, 1.68, zb - 0.05, 'y Pestañas', {fondo: 0x20272a, tinta: 0xf2f2f2});
  for (const y of [1.15, 2.2]) {
    pano('frente', 8.65, 9.4, y, y + 0.03, zb - 0.05, 'liso', 0xf2f2f2);
    cuad([9.025, y - 0.06, zb - 0.055], [9.1, y + 0.015, zb - 0.055], [9.025, y + 0.09, zb - 0.055], [8.95, y + 0.015, zb - 0.055], 'liso', 0xf2f2f2);
  }
  caja(8.36, 8.4, 0.8, 1.3, zb - 0.12, zb, 'metal', AL);

  // Centre ground floor: address, glazing and door
  aviso('frente', 4.75, 5.65, 2.98, 3.3, 0.065, '9-62', {fondo: W, tinta: 0x2b2b2b});
  caja(3.95, 6.45, 0, 0.12, 0.1, zb, 'concreto', 0x91918d);
  ventana('frente', 4.0, 5.35, 0.15, 2.6, zb, {vidrio: V, marco: AL, nx: 2, ny: 1});
  ventana('frente', 5.4, 6.4, 0.15, 2.6, zb, {vidrio: VO, marco: AL, nx: 1, ny: 1});
  pano('frente', 5.47, 6.33, 2.13, 2.18, zb - 0.05, 'metal', AL);
  caja(5.52, 5.56, 0.95, 1.4, zb - 0.12, zb, 'metal', AL);

  // Left ground floor storefront
  caja(0.3, 3.35, 0, 0.12, 0.1, zb, 'concreto', 0x91918d);
  ventana('frente', 0.35, 2.3, 0.15, 2.6, zb, {vidrio: VO, marco: OS, nx: 2, ny: 1});
  ventana('frente', 2.35, 3.3, 0.15, 2.6, zb, {vidrio: 0x20272a, marco: OS, nx: 1, ny: 1});
  pano('frente', 2.42, 3.23, 2.13, 2.18, zb - 0.05, 'metal', OS);
  caja(2.47, 2.51, 0.95, 1.4, zb - 0.12, zb, 'metal', AL);

  // Roof surface, seams and skylights
  techo(0.15, 9.85, 0.55, zf - 0.15, 6.32, 'concreto', 0x9a9b98);
  for (let i = 1; i < 10; i++) {
    caja(0.15, 9.85, 6.3, 6.35, 0.55 + i * 1.4, 0.61 + i * 1.4, 'liso', 0x858784);
  }
  for (const x of [2.0, 6.8]) {
    caja(x, x + 1.4, 6.3, 6.58, 8.2, 10.0, 'metal', AL);
    techo(x + 0.08, x + 1.32, 8.28, 9.92, 6.59, 'vidrio', 0x8fa4ab);
  }

  // Black water tank visible above the parapet
  caja(4.5, 6.1, 6.3, 6.5, 2.2, 3.8, 'concreto', G);
  const cx = 5.3, cz = 3, n = 12;
  for (let i = 0; i < n; i++) {
    const a = i * Math.PI * 2 / n, b = (i + 1) * Math.PI * 2 / n;
    const p = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
    cuad(p(a, 0.68, 6.5), p(b, 0.68, 6.5), p(b, 0.62, 7.35), p(a, 0.62, 7.35), 'liso', 0x202225);
    cuad(p(a, 0.62, 7.35), p(b, 0.62, 7.35), p(b, 0.22, 7.6), p(a, 0.22, 7.6), 'liso', 0x292b2e);
  }
  caja(cx - 0.22, cx + 0.22, 7.55, 7.68, cz - 0.22, cz + 0.22, 'liso', 0x202225);

  // Rear facade
  rejilla(0.5, 9.5, 3.9, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0, y1, zf, {vidrio: V, marco: AL, nx: 2, ny: 1});
    caja(a0 + 0.35, a1 - 0.35, y0 - 0.1, y0, zf, zf + 0.08, 'concreto', G);
  });
  ventana('fondo', 0.9, 3.1, 1.0, 2.4, zf, {vidrio: V, marco: AL, nx: 2, ny: 1});
  ventana('fondo', 6.9, 9.1, 1.0, 2.4, zf, {vidrio: V, marco: AL, nx: 2, ny: 1});
  caja(4.5, 5.5, 0, 2.2, zf, zf + 0.05, 'metal', 0x777c7e);
  pano('fondo', 0, 10, 3.1, 3.2, zf + 0.01, 'liso', G);

  // Blank party walls with subtle slab lines
  pano('izq', zb, zf, 3.1, 3.2, 0, 'concreto', G);
  pano('der', zb, zf, 3.1, 3.2, 10, 'concreto', G);
}
