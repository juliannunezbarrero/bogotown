export const medidas = { ancho: 20.1, fondo: 20.3, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceae4, TRIM = 0xf6f4ef, DARK = 0x2b2725, GLASS = 0x36424a;
  const T1 = 0xb5745a, T2 = 0xa56650, RIDGE = 0x9a5c47, BASE = 0xb9b4aa;
  const F = 5.1, B = 19.95;

  // ===== Main gabled house, with a recessed entrance =====
  caja(0.1, 10, 0, 5.2, 6.5, B, 'liso', W);
  caja(0.1, 2.6, 0, 2.7, F, 6.5, 'liso', W);
  caja(5.1, 10, 0, 2.7, F, 6.5, 'liso', W);
  caja(0.1, 10, 2.7, 5.2, F, 6.5, 'liso', W);
  // asymmetric gables, front and back
  for (const z of [F, B]) {
    cuad([0.1, 5.2, z], [10, 5.2, z], [10, 5.7, z], [6.25, 7.4, z], 'liso', W);
  }
  pano('der', F, B, 5.2, 5.7, 10, 'liso', W);

  // main roof: tile courses running down each slope
  const RZ0 = 4.95, RZ1 = 20.05, RX = 6.25, RY = 7.55;
  const LX = 0.02, LY = 5.32, DX = 10.2, DY = 5.76;
  const n = 38, dz = (RZ1 - RZ0) / n;
  for (let i = 0; i < n; i++) {
    const a = RZ0 + i * dz, b = a + dz, c = i % 2 ? T1 : T2;
    cuad([LX, LY, a], [RX, RY, a], [RX, RY, b], [LX, LY, b], 'liso', c);
    cuad([RX, RY, a], [DX, DY, a], [DX, DY, b], [RX, RY, b], 'liso', c);
  }
  // white verges, soffits and eaves
  const g = 0.17;
  for (const z of [RZ0, RZ1]) {
    cuad([LX, LY - g, z], [RX, RY - g, z], [RX, RY, z], [LX, LY, z], 'liso', TRIM);
    cuad([RX, RY - g, z], [DX, DY - g, z], [DX, DY, z], [RX, RY, z], 'liso', TRIM);
  }
  cuad([LX, LY - g, RZ0], [RX, RY - g, RZ0], [RX, RY - g, RZ1], [LX, LY - g, RZ1], 'liso', TRIM);
  cuad([RX, RY - g, RZ0], [DX, DY - g, RZ0], [DX, DY - g, RZ1], [RX, RY - g, RZ1], 'liso', TRIM);
  pano('izq', RZ0, RZ1, LY - g, LY, LX, 'liso', TRIM);
  pano('der', RZ0, RZ1, DY - g, DY, DX, 'liso', TRIM);
  caja(RX - 0.12, RX + 0.12, RY - 0.08, RY + 0.06, RZ0 + 0.03, RZ1, 'liso', RIDGE);

  // white chimney with open top and cap
  caja(1.2, 2.3, 5.1, 7.0, 7.6, 8.5, 'liso', W);
  caja(1.32, 2.18, 7.0, 7.25, 7.72, 8.38, 'liso', DARK);
  caja(1.2, 1.36, 7.0, 7.25, 7.6, 8.5, 'liso', W);
  caja(2.14, 2.3, 7.0, 7.25, 7.6, 8.5, 'liso', W);
  caja(1.12, 2.38, 7.25, 7.36, 7.52, 8.58, 'liso', W);
  caja(1.32, 2.18, 7.36, 7.46, 7.55, 8.55, 'liso', W);

  // upper strip window and sign
  ventana('frente', 2.5, 7.7, 3.55, 5.0, F, {vidrio: GLASS, marco: DARK, grosor: 0.09, nx: 4, ny: 1});
  caja(2.4, 7.8, 3.45, 3.55, F - 0.1, F, 'liso', TRIM);
  caja(4.35, 7.85, 5.3, 6.2, F - 0.08, F + 0.02, 'metal', 0xcfc9a8);
  aviso('frente', 4.38, 7.82, 5.33, 6.17, F - 0.095, 'NOTARIA 11', {fondo: 0xd9d3b0, tinta: 0x1c2a9a});

  // entrance recess
  ventana('frente', 3.0, 4.7, 0.05, 2.35, 6.5, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  caja(2.6, 5.1, 0, 0.06, F, 6.5, 'ladrillo', 0xa0705c);
  caja(2.45, 5.25, 2.66, 2.8, F - 0.1, F + 0.05, 'liso', TRIM);
  // wall lanterns
  for (const x of [2.2, 5.5]) {
    caja(x - 0.03, x + 0.03, 2.2, 2.34, F - 0.1, F, 'metal', DARK);
    caja(x - 0.09, x + 0.09, 1.86, 2.2, F - 0.16, F - 0.02, 'metal', DARK);
    pano('frente', x - 0.06, x + 0.06, 1.92, 2.14, F - 0.165, 'vidrio', 0xd8d0b0);
  }
  // ground floor windows
  ventana('frente', 0.8, 1.65, 0.95, 2.25, F, {vidrio: GLASS, marco: DARK});
  ventana('frente', 6.0, 7.5, 0.95, 2.3, F, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('frente', 8.0, 9.5, 0.95, 2.3, F, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  // plinth
  caja(0.1, 2.6, 0, 0.25, F - 0.04, F, 'concreto', BASE);
  caja(5.1, 10, 0, 0.25, F - 0.04, F, 'concreto', BASE);

  // left side and back
  for (const z of [10.5, 13.5, 16.5]) {
    ventana('izq', z, z + 1.4, 3.4, 4.6, 0.1, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
    ventana('izq', z, z + 1.4, 0.95, 2.2, 0.1, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }
  rejilla(0.8, 9.4, 3.3, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0.1});
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, B, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('fondo', 4.4, 6.2, 0.05, 2.3, B, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('fondo', 7.2, 9.2, 0.9, 2.3, B, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  // upper right side, above the low wing
  for (const z of [12.5, 15.5]) {
    ventana('der', z, z + 1.4, 4.3, 5.2, 10, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }

  // ===== Low tiled wing beside the house =====
  const E = 2.9, R = 4.2;
  caja(9.95, 14, 0, E, F, 11.3, 'liso', W);
  const m = 20, dx = (16.85 - 10) / m;
  for (let i = 0; i < m; i++) {
    const a = 10 + i * dx, b = a + dx, c = i % 2 ? T1 : T2;
    inclinado(a, b, E, 4.85, R, 8.1, 'liso', c);
    cuad([a, R, 8.1], [b, R, 8.1], [b, E, 11.35], [a, E, 11.35], 'liso', c);
  }
  caja(10, 16.85, R - 0.06, R + 0.05, 8.0, 8.2, 'liso', RIDGE);
  caja(10, 13.6, E - 0.14, E, 4.85, F + 0.02, 'liso', TRIM);
  ventana('frente', 10.5, 11.7, 0.95, 2.3, F, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('frente', 12.2, 13.2, 0.05, 2.3, F, {vidrio: GLASS, marco: DARK});

  // ===== Low forward wing on the right =====
  const X0 = 13.8, X1 = 19.95, XM = 16.875, Z0 = 0.35, Z1 = 11.3;
  caja(X0, X1, 0, E, Z0, Z1, 'liso', W);
  for (const z of [Z0, Z1]) {
    cuad([X0, E, z], [X1, E, z], [XM, R, z], [(X0 + XM) / 2, (E + R) / 2, z], 'liso', W);
  }
  const k = 28, dk = (11.35 - 0.2) / k;
  for (let i = 0; i < k; i++) {
    const a = 0.2 + i * dk, b = a + dk, c = i % 2 ? T1 : T2;
    cuad([13.75, E, a], [XM, R + 0.03, a], [XM, R + 0.03, b], [13.75, E, b], 'liso', c);
    cuad([XM, R + 0.03, a], [20.05, E, a], [20.05, E, b], [XM, R + 0.03, b], 'liso', c);
  }
  caja(XM - 0.1, XM + 0.1, R - 0.05, R + 0.09, 0.2, 11.35, 'liso', RIDGE);
  cuad([13.75, E - 0.12, 0.2], [XM, R - 0.1, 0.2], [XM, R + 0.03, 0.2], [13.75, E, 0.2], 'liso', TRIM);
  cuad([XM, R - 0.1, 0.2], [20.05, E - 0.12, 0.2], [20.05, E, 0.2], [XM, R + 0.03, 0.2], 'liso', TRIM);
  caja(X1 - 0.02, 20.05, E - 0.12, E - 0.01, 0.2, 11.35, 'liso', TRIM);
  ventana('frente', 14.5, 16.2, 0.95, 2.3, Z0, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('frente', 17.5, 19.2, 0.95, 2.3, Z0, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  for (const z of [2, 5, 8]) {
    ventana('der', z, z + 1.5, 1.0, 2.3, X1, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }

  // ===== Rear arms around the patio =====
  const arm = (x0, x1, y0, y1) => {
    const z0 = 11.25, z1 = 19.85, lo = 2.8;
    caja(x0, x1, 0, lo, z0, z1, 'liso', W);
    for (const z of [z0, z1]) {
      cuad([x0, lo, z], [x1, lo, z], [x1, y1, z], [x0, y0, z], 'liso', W);
    }
    cuad([x0, lo, z0], [x0, lo, z1], [x0, y0, z1], [x0, y0, z0], 'liso', W);
    cuad([x1, lo, z0], [x1, lo, z1], [x1, y1, z1], [x1, y1, z0], 'liso', W);
    const q = 20, d = (z1 - z0) / q;
    for (let i = 0; i < q; i++) {
      const a = z0 + i * d, b = a + d;
      cuad([x0, y0, a], [x1, y1, a], [x1, y1, b], [x0, y0, b], 'liso', i % 2 ? T1 : T2);
    }
  };
  arm(9.98, 13.5, 3.8, 2.95);
  arm(16.7, 19.95, 2.95, 3.7);
  for (const z of [12.6, 15.2, 17.6]) {
    ventana('der', z, z + 1.4, 0.95, 2.3, 13.5, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
    ventana('izq', z, z + 1.4, 0.95, 2.3, 16.7, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }
  ventana('fondo', 10.9, 12.6, 0.95, 2.3, 19.85, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('fondo', 17.5, 19.2, 0.95, 2.3, 19.85, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  ventana('fondo', 14.3, 16.1, 0.05, 2.3, 11.3, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
}
