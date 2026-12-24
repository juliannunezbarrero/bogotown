export const medidas = { ancho: 15, fondo: 27.9, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe2e2e4, G = 0xa6abb2, J = 0x858b93, V = 0x4d84ab, VD = 0x26333d, M = 0xc9ced3;
  const NAVY = 0x2b3a7d, AZ = 0x1a50b4, LAZ = 0x7fa6e6, GRN = 0x3fa648, DK = 0x4a4d52;
  const X = 14.7, ZB = 27.7, ZL = 22.6, XL = 4.95;

  // ---------- Main volumes ----------
  caja(0, 14.2, 0, 3.4, 0.6, ZL, 'liso', W);
  caja(XL, 14.2, 0, 3.4, ZL, ZB, 'liso', W);
  caja(0, X, 3.4, 14.8, 0, ZL, 'liso', W);
  caja(XL, X, 3.4, 14.8, ZL, ZB, 'liso', W);

  // Sixth floor, slightly set back, with the open corner terrace
  caja(0.25, 8.8, 14.8, 17, 0.25, 5.2, 'liso', W);
  caja(0.25, 14.45, 14.8, 17, 5.2, ZL - 0.25, 'liso', W);
  caja(XL + 0.25, 14.45, 14.8, 17, ZL - 0.25, ZB - 0.25, 'liso', W);
  // White sill band around it
  caja(0, X, 14.8, 15.6, 0, 0.25, 'liso', W);
  caja(X - 0.25, X, 14.8, 15.6, 0.25, ZB, 'liso', W);
  caja(0, 0.25, 14.8, 15.6, 0.25, ZL, 'liso', W);
  caja(0.25, XL + 0.25, 14.8, 15.6, ZL - 0.25, ZL, 'liso', W);
  caja(XL, XL + 0.25, 14.8, 15.6, ZL, ZB, 'liso', W);
  caja(XL + 0.25, X - 0.25, 14.8, 15.6, ZB - 0.25, ZB, 'liso', W);
  techo(8.8, X - 0.25, 0.25, 5.2, 14.83, 'concreto', 0x8f9090);
  caja(13.3, 13.65, 14.8, 17, 1.1, 1.45, 'liso', 0xb9babd);

  // Roof slab and parapets
  caja(0, X, 17, 17.3, 0, ZL, 'liso', W);
  caja(XL, X, 17, 17.3, ZL, ZB, 'liso', W);
  techo(0.2, X - 0.2, 0.2, ZL, 17.32, 'concreto', 0x8d8f90);
  techo(XL + 0.2, X - 0.2, ZL, ZB - 0.2, 17.32, 'concreto', 0x8d8f90);
  caja(0, X, 17.3, 18.1, 0, 0.2, 'liso', W);
  caja(0, 0.2, 17.3, 18, 0.2, ZL, 'liso', W);
  caja(0.2, XL + 0.2, 17.3, 17.65, ZL - 0.2, ZL, 'liso', W);
  caja(XL, XL + 0.2, 17.3, 17.65, ZL, ZB, 'liso', W);
  caja(XL + 0.2, X, 17.3, 17.65, ZB - 0.2, ZB, 'liso', W);
  caja(X - 0.2, X, 17.3, 18.1, 0.2, 4.8, 'liso', W);
  caja(X - 0.2, X, 17.3, 17.65, 8, ZB - 0.2, 'liso', W);
  // Curved drop of the parapet on the side street
  const curva = (t) => 17.65 + 0.45 * (0.5 + 0.5 * Math.cos(Math.PI * t));
  for (let i = 0; i < 8; i++) {
    const za = 4.8 + 3.2 * i / 8, zb = 4.8 + 3.2 * (i + 1) / 8;
    const ya = curva(i / 8), yb = curva((i + 1) / 8);
    cuad([X, 17.3, za], [X, 17.3, zb], [X, yb, zb], [X, ya, za], 'liso', W);
    cuad([X - 0.2, 17.3, za], [X - 0.2, 17.3, zb], [X - 0.2, yb, zb], [X - 0.2, ya, za], 'liso', W);
    cuad([X - 0.2, ya, za], [X, ya, za], [X, yb, zb], [X - 0.2, yb, zb], 'liso', W);
  }

  // ---------- Front, floors 3 to 5 ----------
  const pisos = [[7.8, 9.3], [10.45, 11.95], [13.1, 14.6]];
  pano('frente', 1.5, 7.6, 7.1, 14.65, -0.03, 'liso', G);
  for (const [y0, y1] of pisos) {
    ventana('frente', 1.5, 3.95, y0, y1, -0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
    ventana('frente', 5.0, 7.6, y0, y1, -0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
    pano('frente', 1.5, 7.6, y0 - 0.62, y0 - 0.59, -0.04, 'liso', J);
  }
  for (const x of [2.72, 3.97, 4.98, 6.3]) pano('frente', x - 0.015, x + 0.015, 7.1, 14.6, -0.04, 'liso', J);

  // Metal-clad corner bay wrapping both streets
  caja(9.9, 14.8, 7.1, 14.65, -0.12, 5.1, 'liso', G);
  for (const [y0, y1] of pisos) {
    ventana('frente', 10.05, 13.6, y0, y1, -0.12, {vidrio: V, marco: M, nx: 3, ny: 1});
    ventana('der', 0.95, 4.95, y0, y1, 14.8, {vidrio: V, marco: M, nx: 3, ny: 1});
    pano('frente', 9.9, 14.8, y0 - 0.62, y0 - 0.59, -0.13, 'liso', J);
    pano('der', -0.12, 5.1, y0 - 0.62, y0 - 0.59, 14.81, 'liso', J);
    pano('frente', 13.65, 14.8, y0, y0 + 0.03, -0.13, 'liso', J);
    pano('frente', 13.65, 14.8, y1 - 0.03, y1, -0.13, 'liso', J);
  }
  for (const x of [11.23, 12.42, 13.63]) pano('frente', x - 0.015, x + 0.015, 7.1, 14.6, -0.13, 'liso', J);
  for (const z of [0.93, 2.28, 3.62]) pano('der', z - 0.015, z + 0.015, 7.1, 14.6, 14.81, 'liso', J);

  // Joints in the white cladding
  for (const y of [8.6, 10.1, 11.6, 13.1, 14.7]) {
    pano('frente', 0, 1.5, y, y + 0.025, -0.012, 'liso', 0xc4c5c8);
    pano('frente', 7.6, 9.9, y, y + 0.025, -0.012, 'liso', 0xc4c5c8);
    pano('der', 5.1, 7, y, y + 0.025, X + 0.012, 'liso', 0xc4c5c8);
    pano('der', 21.3, 23.5, y, y + 0.025, X + 0.012, 'liso', 0xc4c5c8);
  }

  // ---------- Front, floor 2 ----------
  pano('frente', 1.2, 7.75, 4.75, 6.4, -0.03, 'liso', G);
  ventana('frente', 1.2, 3.95, 4.85, 6.35, -0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
  ventana('frente', 5.0, 7.75, 4.85, 6.35, -0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
  caja(0, 9.1, 6.4, 7.1, -0.1, 0, 'liso', NAVY);
  caja(8.45, 9.1, 3.4, 6.4, -0.1, 0, 'liso', NAVY);
  // Corrugated grey canopy
  caja(0, 8.45, 3.4, 4.75, -0.5, 0, 'metal', 0x8d9299);
  for (let i = 0; i < 42; i++) {
    const x = 0.1 + i * 0.2;
    pano('frente', x, x + 0.05, 3.42, 4.73, -0.515, 'liso', 0x737981);
  }

  // ---------- Blue corner sign box ----------
  caja(9.1, 14.93, 6.65, 7.1, -0.42, 5.2, 'liso', NAVY);
  caja(9.1, 14.93, 4.45, 6.65, -0.42, 5.2, 'liso', AZ);
  caja(9.1, 14.93, 3.4, 4.45, -0.42, 5.2, 'liso', 0xdfe3e6);
  for (const y of [5.15, 5.9, 6.6]) {
    pano('frente', 9.15, 14.9, y, y + 0.05, -0.435, 'liso', LAZ);
    pano('der', -0.38, 5.15, y, y + 0.05, 14.945, 'liso', LAZ);
  }
  aviso('frente', 9.15, 12.0, 3.72, 4.42, -0.44, 'ORTHO', {fondo: GRN, tinta: 0xffffff});
  aviso('frente', 12.0, 14.9, 3.72, 4.42, -0.44, 'MEDIC', {fondo: 0xc9d0d6, tinta: 0x20262e});
  pano('frente', 9.15, 12.0, 3.42, 3.7, -0.435, 'liso', 0xe9eeea);
  pano('frente', 12.0, 14.9, 3.42, 3.7, -0.435, 'liso', 0x2f8fc4);
  aviso('der', -0.38, 2.4, 3.72, 4.42, 14.95, 'ORTHO', {fondo: GRN, tinta: 0xffffff});
  aviso('der', 2.4, 5.15, 3.72, 4.42, 14.95, 'MEDIC', {fondo: 0xc9d0d6, tinta: 0x20262e});
  pano('der', -0.38, 2.4, 3.42, 3.7, 14.945, 'liso', 0xe9eeea);
  pano('der', 2.4, 5.15, 3.42, 3.7, 14.945, 'liso', 0x2f8fc4);

  // ---------- Front ground floor ----------
  for (const [a, b] of [[0, 0.9], [4.2, 4.9], [8.3, 9.2]]) caja(a, b, 0, 3.4, 0, 0.6, 'liso', W);
  caja(13.1, 14.2, 0, 3.4, 0.05, 0.75, 'concreto', 0x9b9187);
  // Entrance behind white grilles
  pano('frente', 0.9, 4.2, 0, 3.4, 0.58, 'liso', DK);
  aviso('frente', 1.0, 4.1, 2.85, 3.3, 0.5, 'SERVICIOS', {fondo: 0xd8d9dc, tinta: 0x333a55});
  caja(0.9, 4.2, 2.78, 3.4, 0.51, 0.6, 'liso', 0xd8d9dc);
  ventana('frente', 2.0, 2.9, 0.1, 2.75, 0.57, {vidrio: VD, marco: M});
  for (let i = 0; i < 9; i++) {
    const x = 0.95 + i * 0.12;
    caja(x, x + 0.035, 0, 2.78, 0.5, 0.6, 'metal', 0xdadcde);
  }
  for (let i = 0; i < 11; i++) {
    const x = 2.92 + i * 0.12;
    caja(x, x + 0.035, 0, 2.78, 0.5, 0.6, 'metal', 0xdadcde);
  }
  for (const y of [0.1, 1.2, 2.3]) {
    caja(0.9, 2.0, y, y + 0.06, 0.49, 0.6, 'metal', 0xdadcde);
    caja(2.9, 4.2, y, y + 0.06, 0.49, 0.6, 'metal', 0xdadcde);
  }
  // Middle shop
  ventana('frente', 4.9, 8.3, 0.2, 2.8, 0.6, {vidrio: VD, marco: DK, nx: 3, ny: 1});
  aviso('frente', 4.95, 8.25, 2.85, 3.35, 0.55, 'ORTOPEDICOS', {fondo: 0x2a2632, tinta: 0xe8e8ee});
  caja(4.95, 8.25, 2.85, 3.35, 0.56, 0.6, 'liso', 0x2a2632);
  // Ortho Medic shop
  ventana('frente', 9.2, 10.9, 0.15, 3.2, 0.6, {vidrio: VD, marco: M, nx: 2, ny: 1});
  ventana('frente', 10.9, 13.1, 0.05, 3.2, 0.6, {vidrio: VD, marco: M, nx: 2, ny: 1});
  pano('frente', 13.35, 13.95, 0.5, 2.4, 0.035, 'liso', 0x3a9db5);

  // ---------- Side street ground floor ----------
  ventana('der', 0.85, 2.9, 0.15, 3.2, 14.2, {vidrio: VD, marco: M, nx: 2, ny: 1});
  ventana('der', 2.9, 5.1, 0.15, 3.2, 14.2, {vidrio: VD, marco: M, nx: 2, ny: 1});
  caja(14.2, X, 0, 3.4, 5.2, 6.0, 'liso', W);
  const locales = [[6.0, 8.6, 'OPTICA'], [8.95, 11.5, 'ORTOPEDIA'], [11.85, 14.4, 'SALUD']];
  const colL = [0x8d2630, 0x28356e, 0x30343c];
  locales.forEach(([a, b, t], i) => {
    ventana('der', a, b, 0.1, 2.65, 14.2, {vidrio: VD, marco: M, nx: 3, ny: 1});
    caja(14.2, 14.5, 2.7, 3.4, a, b, 'liso', colL[i]);
    aviso('der', a + 0.05, b - 0.05, 2.78, 3.32, 14.52, t, {fondo: colL[i], tinta: 0xffffff});
    caja(14.2, X, 0, 3.4, b, i < 2 ? b + 0.35 : 15.0, 'liso', W);
  });
  // White louvred garage fronts
  const gar = [[15.0, 18.7], [19.1, 22.8], [23.2, 26.9]];
  gar.forEach(([a, b], i) => {
    pano('der', a, b, 0, 3.4, 14.22, 'liso', 0x7c8085);
    for (let k = 0; k < 13; k++) {
      const y = 0.12 + k * 0.25;
      caja(14.2, 14.42, y, y + 0.14, a, b, 'metal', 0xe6e7e8);
    }
    caja(14.2, 14.45, 0, 3.4, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, 'metal', 0xe6e7e8);
    caja(14.2, X, 0, 3.4, b, i < 2 ? b + 0.4 : ZB, 'liso', W);
  });

  // ---------- Side street, floors 2 to 5 ----------
  const lado = [[4.95, 6.45], ...pisos];
  pano('der', 7, 21.3, 4.3, 14.65, X + 0.03, 'liso', G);
  pano('der', 23.5, 26, 4.3, 14.65, X + 0.03, 'liso', G);
  for (const [y0, y1] of lado) {
    for (let i = 0; i < 4; i++) {
      const z = 7 + i * 3.965;
      ventana('der', z, z + 2.4, y0, y1, X + 0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
      if (i < 3) pano('der', z + 3.17, z + 3.2, y0, y1, X + 0.04, 'liso', J);
    }
    ventana('der', 23.55, 25.95, y0, y1, X + 0.03, {vidrio: V, marco: M, nx: 2, ny: 1});
    pano('der', 7, 21.3, y0 - 0.6, y0 - 0.57, X + 0.04, 'liso', J);
    pano('der', 23.5, 26, y0 - 0.6, y0 - 0.57, X + 0.04, 'liso', J);
  }
  for (let i = 1; i < 11; i++) {
    const z = 7 + i * 1.3;
    for (const [y0] of lado) pano('der', z - 0.012, z + 0.012, y0 - 0.65, y0, X + 0.04, 'liso', J);
  }

  // ---------- Sixth floor glazing ----------
  ventana('frente', 0.9, 4.3, 15.62, 16.95, 0.25, {vidrio: V, marco: M, nx: 3, ny: 1});
  ventana('frente', 4.65, 8.7, 15.62, 16.95, 0.25, {vidrio: V, marco: M, nx: 4, ny: 1});
  ventana('der', 0.5, 5.0, 14.95, 16.9, 8.8, {vidrio: VD, marco: DK, nx: 4, ny: 1});
  ventana('frente', 9.0, 14.3, 14.95, 16.9, 5.2, {vidrio: VD, marco: DK, nx: 5, ny: 1});
  for (let i = 0; i < 6; i++) {
    const z = 5.5 + i * 3.6;
    ventana('der', z, z + 3.45, 15.62, 16.95, 14.45, {vidrio: V, marco: M, nx: 3, ny: 1});
  }

  // ---------- Left party wall ----------
  for (const y of [4.6, 7.1, 9.6, 12.1, 14.7]) pano('izq', 0, ZL, y, y + 0.03, -0.012 + 0.002, 'liso', 0xc0c1c4);
  for (const z of [4.5, 9, 13.5, 18]) pano('izq', z, z + 0.03, 3.4, 14.8, -0.01, 'liso', 0xc0c1c4);
  ventana('izq', 0.7, 3.2, 15.62, 16.95, 0.25, {vidrio: V, marco: M, nx: 2, ny: 1});

  // ---------- Back ----------
  for (const [y0, y1] of lado) {
    ventana('fondo', 6.2, 8.6, y0, y1, ZB, {vidrio: V, marco: M, nx: 2, ny: 1});
    ventana('fondo', 10.8, 13.2, y0, y1, ZB, {vidrio: V, marco: M, nx: 2, ny: 1});
    ventana('fondo', 1.5, 3.3, y0, y1, ZL, {vidrio: V, marco: M, nx: 2, ny: 1});
  }
  ventana('fondo', 6.2, 13.2, 15.62, 16.95, ZB - 0.25, {vidrio: V, marco: M, nx: 6, ny: 1});
  ventana('fondo', 6.4, 7.5, 0.05, 2.3, ZB, {vidrio: VD, marco: DK});

  // ---------- Rooftop: stair box, equipment, antennas ----------
  caja(5.2, 8.8, 17.3, 18.9, 11.5, 15.5, 'liso', 0xd2d3d5);
  caja(5.1, 8.9, 18.9, 19.02, 11.4, 15.6, 'concreto', 0x9a9c9e);
  ventana('der', 12.6, 13.6, 17.35, 18.75, 8.8, {vidrio: DK, marco: M});
  caja(11.6, 13, 17.3, 18.2, 12.2, 13.8, 'metal', 0xbfc3c6);
  const antena = (x, z, h, panel) => {
    caja(x - 0.04, x + 0.04, 17.3, h, z - 0.04, z + 0.04, 'metal', 0x8b8f93);
    if (panel) caja(x - 0.16, x + 0.16, h - 1.35, h - 0.05, z - 0.14, z - 0.03, 'liso', 0xd6d8d4);
  };
  antena(4.3, 1.2, 19.3, true);
  antena(5.0, 1.5, 19.5, false);
  antena(5.6, 1.2, 19.8, true);
  antena(7.2, 1.6, 19.4, false);
  antena(13.6, 8.8, 19.8, true);
  antena(13.9, 9.7, 19.6, false);
  antena(13.6, 10.5, 19.3, true);
  antena(13.8, 11.3, 19.2, false);
  antena(13.6, 20.2, 19.5, true);
  antena(13.8, 21.1, 19.7, false);
  antena(13.5, 22, 19.3, true);
}
