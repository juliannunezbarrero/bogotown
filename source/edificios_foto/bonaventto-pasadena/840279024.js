export const medidas = { ancho: 9.0, fondo: 23.9, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xeeeef0, B2 = 0xe0e0e3, SOM = 0xcfcfd3;
  const MARCO = 0x6b6250, MARCO2 = 0x4f463a, VERDE = 0x5f8a80, VOSC = 0x59645f;
  const HIERRO = 0x25262a, MADERA = 0x5a3325, TEJA = 0x9b9a95;

  // Arched opening head: wall above the curve, soffit and curved frame
  function arco(a0, a1, yS, yT, yW, z0, z1, n, marco){
    const f = (i) => {
      const t = Math.abs(2 * i / n - 1);
      return yS + (yT - yS) * (1 - Math.pow(t, 2.2));
    };
    for (let i = 0; i < n; i++) {
      const xa = a0 + (a1 - a0) * i / n, xb = a0 + (a1 - a0) * (i + 1) / n;
      const ya = f(i), yb = f(i + 1);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yW, z0], [xa, yW, z0], 'liso', B);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', SOM);
      if (marco !== null) {
        const zf = z0 + (z1 - z0) * 0.45;
        cuad([xa, ya - 0.07, zf], [xb, yb - 0.07, zf], [xb, yb, zf], [xa, ya, zf], 'metal', marco);
      }
    }
  }

  // ---------- Main two-storey volume ----------
  caja(0, 4.5, 0, 2.95, 0.2, 17, 'liso', B);
  caja(4.5, 5.7, 0, 2.95, 1.0, 17, 'liso', B);
  caja(5.7, 9, 0, 2.95, 0.2, 17, 'liso', B);
  caja(0, 5.6, 2.95, 5.5, 0.2, 17, 'liso', B);
  caja(5.6, 8.8, 2.95, 5.5, 1.3, 17, 'liso', B);
  caja(8.8, 9, 2.95, 5.5, 0, 17, 'liso', B);
  caja(0, 9, 5.5, 5.75, 0, 17, 'liso', B);
  // balcony ceiling
  cuad([5.6, 5.49, 0], [8.8, 5.49, 0], [8.8, 5.49, 1.3], [5.6, 5.49, 1.3], 'liso', B2);

  // ---------- Ground floor front wall ----------
  caja(0, 0.4, 0, 2.85, 0, 0.2, 'liso', B);
  caja(3.6, 4.5, 0, 2.85, 0, 0.2, 'liso', B);
  caja(5.7, 6.05, 0, 2.85, 0, 0.2, 'liso', B);
  caja(8.8, 9, 0, 2.85, 0, 0.2, 'liso', B);
  caja(0.4, 3.6, 0, 0.7, 0, 0.2, 'liso', B);
  caja(0.35, 3.65, 0.63, 0.71, -0.05, 0.1, 'liso', B2);
  arco(0.4, 3.6, 2.1, 2.62, 2.85, 0, 0.2, 14, MARCO);
  arco(4.5, 5.7, 2.28, 2.55, 2.85, 0, 1.0, 10, null);
  arco(6.05, 8.8, 2.2, 2.65, 2.85, 0, 0.2, 14, MARCO2);

  // left window with its dense grid
  ventana('frente', 0.4, 3.6, 0.71, 2.68, 0.19, {vidrio: VERDE, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 8, ny: 5});
  caja(1.17, 1.23, 0.71, 2.55, 0.09, 0.19, 'metal', MARCO);
  caja(2.77, 2.83, 0.71, 2.55, 0.09, 0.19, 'metal', MARCO);

  // recessed wooden entrance door
  caja(4.55, 5.6, 0, 2.3, 0.94, 1.0, 'liso', 0x432519);
  rejilla(4.62, 5.53, 0.1, 2.22, 2, 4, (a0, a1, y0, y1) => {
    caja(a0 + 0.05, a1 - 0.05, y0 + 0.04, y1 - 0.04, 0.9, 0.95, 'liso', MADERA);
  });
  caja(5.42, 5.46, 0.95, 1.15, 0.85, 0.92, 'metal', 0xb39a55);
  caja(4.5, 5.7, 0, 0.08, 0.02, 1.0, 'concreto', 0x9a8f86);

  // glazed garage door
  ventana('frente', 6.05, 8.8, 0.02, 2.7, 0.19, {vidrio: VOSC, marco: MARCO2, grosor: 0.08, saliente: 0.06, nx: 10, ny: 6});
  for (let i = 1; i < 4; i++) {
    const x = 6.05 + 2.75 * i / 4;
    caja(x - 0.04, x + 0.04, 0.02, 2.5, 0.09, 0.19, 'metal', MARCO2);
  }
  caja(6.05, 8.8, 0.02, 0.4, 0.1, 0.19, 'metal', MARCO2);

  // ---------- Band between storeys ----------
  caja(0, 9, 2.85, 2.97, -0.06, 0.2, 'liso', B2);

  // ---------- Upper floor front wall ----------
  caja(0, 0.3, 2.97, 5.5, 0, 0.2, 'liso', B);
  caja(3.5, 5.6, 2.97, 5.5, 0, 0.2, 'liso', B);
  caja(0.3, 3.5, 2.97, 3.65, 0, 0.2, 'liso', B);
  caja(0.15, 3.65, 3.54, 3.65, -0.06, 0.1, 'liso', B2);
  arco(0.3, 3.5, 4.5, 5.15, 5.5, 0, 0.2, 16, MARCO);

  ventana('frente', 0.3, 3.5, 3.65, 5.2, 0.19, {vidrio: VERDE, marco: MARCO, grosor: 0.07, saliente: 0.06});
  // large centre pane, narrow side lights, lower row of panes
  caja(0.88, 0.95, 3.65, 5.0, 0.1, 0.19, 'metal', MARCO);
  caja(2.85, 2.92, 3.65, 5.0, 0.1, 0.19, 'metal', MARCO);
  caja(0.3, 3.5, 4.02, 4.08, 0.1, 0.19, 'metal', MARCO);
  caja(0.3, 0.9, 4.45, 4.49, 0.11, 0.19, 'metal', MARCO);
  caja(2.9, 3.5, 4.45, 4.49, 0.11, 0.19, 'metal', MARCO);
  for (let i = 1; i < 4; i++) {
    const x = 0.92 + 1.96 * i / 4;
    caja(x - 0.02, x + 0.02, 3.65, 4.05, 0.11, 0.19, 'metal', MARCO);
  }

  // orange plaque and house number
  caja(4.85, 5.45, 3.14, 3.38, -0.03, 0.02, 'liso', 0xe5a033);
  pano('frente', 4.98, 5.32, 3.28, 3.31, -0.035, 'liso', 0x5b4a2a);
  pano('frente', 4.93, 5.37, 3.21, 3.24, -0.035, 'liso', 0x5b4a2a);
  caja(4.72, 4.98, 3.01, 3.08, -0.02, 0.02, 'liso', 0x4b5363);

  // ---------- Recessed balcony ----------
  ventana('frente', 5.75, 7.1, 2.98, 5.0, 1.29, {vidrio: 0x6f827c, marco: 0x3c4743, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3});
  arco(5.75, 7.1, 4.65, 4.95, 5.06, 1.2, 1.3, 10, 0x3c4743);
  // open door leaf
  cuad([7.1, 2.98, 1.29], [7.4, 2.98, 0.75], [7.4, 4.65, 0.75], [7.1, 4.65, 1.29], 'metal', 0x3c4743);
  cuad([7.13, 3.4, 1.2], [7.36, 3.4, 0.79], [7.36, 4.55, 0.79], [7.13, 4.55, 1.2], 'vidrio', 0x6f827c);
  baranda('frente', 5.6, 8.8, 2.97, 0.06, {alto: 0.95, color: HIERRO, cada: 0.12});
  caja(5.6, 8.8, 3.68, 3.71, 0.045, 0.075, 'metal', HIERRO);
  // hanging lantern
  caja(7.19, 7.21, 5.15, 5.5, 0.49, 0.51, 'metal', HIERRO);
  caja(7.1, 7.3, 5.1, 5.16, 0.4, 0.6, 'metal', HIERRO);
  caja(7.13, 7.27, 4.9, 5.1, 0.43, 0.57, 'vidrio', 0xb9b6a4);

  // ---------- Stepped cornice ----------
  caja(0, 9, 5.47, 5.68, -0.14, 0.3, 'liso', B);
  caja(0, 9, 5.68, 5.93, -0.28, 0.3, 'liso', B);
  caja(0, 9, 5.93, 6.15, -0.42, 0.3, 'liso', B2);

  // ---------- Low-pitched roof ----------
  caja(0, 0.15, 5.75, 6.15, 0.3, 17, 'liso', B);
  caja(8.85, 9, 5.75, 6.15, 0.3, 17, 'liso', B);
  caja(0.15, 8.85, 5.75, 6.04, 16.85, 17, 'liso', B);
  inclinado(0.05, 8.95, 6.05, 0.3, 6.9, 8.6, 'metal', TEJA);
  inclinado(0.05, 8.95, 6.05, 17, 6.9, 8.6, 'metal', TEJA);
  for (const x of [0.08, 8.92]) {
    cuad([x, 6.0, 0.3], [x, 6.0, 8.6], [x, 6.89, 8.6], [x, 6.04, 0.3], 'liso', B);
    cuad([x, 6.0, 17], [x, 6.0, 8.6], [x, 6.89, 8.6], [x, 6.04, 17], 'liso', B);
  }
  caja(0.05, 8.95, 6.84, 6.95, 8.48, 8.72, 'metal', 0x8a8984);

  // ---------- Rear: single-storey wing and patio ----------
  caja(0, 5.5, 0, 2.95, 17, 23.8, 'liso', B);
  caja(0, 5.5, 2.95, 3.1, 17, 23.8, 'concreto', 0xb5b3ad);
  caja(8.85, 9, 0, 2.4, 17, 23.9, 'liso', B2);
  caja(5.5, 9, 0, 2.4, 23.75, 23.9, 'liso', B2);
  caja(5.5, 8.85, 0, 0.06, 17, 23.75, 'concreto', 0x9d9890);
  ventana('fondo', 0.8, 2.4, 0.9, 2.2, 23.8, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 2});
  ventana('fondo', 3.2, 4.8, 0.9, 2.2, 23.8, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 2});
  ventana('fondo', 6.0, 8.3, 0.1, 2.3, 17, {vidrio: VOSC, marco: MARCO, nx: 4, ny: 2});
  ventana('fondo', 0.9, 3.0, 3.8, 5.0, 17, {vidrio: VERDE, marco: MARCO, nx: 3, ny: 2});
  ventana('fondo', 4.1, 4.9, 4.2, 5.0, 17, {vidrio: VOSC, marco: MARCO});
  ventana('fondo', 6.0, 8.1, 3.8, 5.0, 17, {vidrio: VERDE, marco: MARCO, nx: 3, ny: 2});
  ventana('der', 18.5, 21.5, 0.9, 2.2, 5.5, {vidrio: VOSC, marco: MARCO, nx: 4, ny: 2});
}
