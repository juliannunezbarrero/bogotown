export const medidas = { ancho: 7.0, fondo: 17.4, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d1cb, MURO = 0xc2c0ba, MADERA = 0x33241f, OSCURO = 0x2a201d;
  const CREMA = 0x8f8468, CREMA2 = 0xa69a7c, BARRA = 0x81765b, VID = 0x7d8583;
  const TEJA = [0xa8705a, 0x96604c, 0xb58069, 0x8a5a49, 0xa3786a];
  const VIEJA = [0x94796c, 0x856a5e, 0xa38a7d, 0x79635a, 0x9a7565];

  // Barrel-tile roof plane: from the eave (y0,z0) up to the ridge (y1,z1)
  function tejas(x0, x1, y0, z0, y1, z1, cols, rows, h, pal, facetas) {
    const w = (x1 - x0) / cols;
    const perfil = facetas === 3
      ? [[0, 0], [0.25, 1], [0.75, 1], [1, 0]]
      : [[0, 0], [0.5, 1], [1, 0]];
    for (let r = 0; r < rows; r++) {
      const t0 = r / rows, t1 = (r + 1) / rows;
      const ya = y0 + (y1 - y0) * t0 + 0.035, yb = y0 + (y1 - y0) * t1 + 0.005;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      for (let c = 0; c < cols; c++) {
        const col = pal[(c * 7 + r * 3 + ((c * r) % 4)) % pal.length];
        const xa = x0 + c * w;
        for (let k = 0; k < perfil.length - 1; k++) {
          const p = perfil[k], q = perfil[k + 1];
          cuad([xa + p[0] * w, ya + p[1] * h, za], [xa + q[0] * w, ya + q[1] * h, za],
               [xa + q[0] * w, yb + q[1] * h, zb], [xa + p[0] * w, yb + p[1] * h, zb], 'liso', col);
        }
      }
    }
  }

  // ---------- MAIN HOUSE (set back behind the patio) ----------
  const ZF = 8.3, ZB = 16.9, ZE = 7.82, ZT = 17.25, ZR = 12.5, YE = 5.2, YR = 7.1;
  caja(0, 7, 0, 5.3, ZF, ZB, 'concreto', BLANCO);

  // gable ends
  for (const x of [0.02, 6.98]) {
    cuad([x, 5.3, ZF], [x, YR - 0.03, ZR], [x, 5.3, ZB], [x, 5.1, ZR], 'concreto', MURO);
  }
  // roof deck and tiles
  cuad([0, YE, ZE], [7, YE, ZE], [7, YR, ZR], [0, YR, ZR], 'liso', 0x6b5148);
  cuad([0, YE, ZT], [7, YE, ZT], [7, YR, ZR], [0, YR, ZR], 'liso', 0x6b5148);
  tejas(0, 7, YE, ZE, YR, ZR, 28, 12, 0.07, VIEJA, 2);
  tejas(0, 7, YE, ZT, YR, ZR, 28, 6, 0.07, VIEJA, 2);
  for (let i = 0; i < 14; i++) {
    caja(i * 0.5, i * 0.5 + 0.48, YR - 0.05, YR + 0.12, ZR - 0.13, ZR + 0.13, 'liso', VIEJA[i % 5]);
  }
  // eaves: gutter, soffit and rafter ends
  caja(0, 7, 5.1, 5.23, ZE, ZE + 0.1, 'liso', OSCURO);
  caja(0, 7, 5.1, 5.23, ZT - 0.1, ZT, 'liso', OSCURO);
  caja(0, 7, 5.16, 5.21, ZE + 0.05, ZF + 0.02, 'liso', 0x55433a);
  caja(0, 7, 5.16, 5.21, ZB - 0.02, ZT - 0.05, 'liso', 0x55433a);
  for (let i = 0; i < 12; i++) {
    const x = 0.15 + i * 0.6;
    caja(x, x + 0.1, 5.03, 5.17, ZE + 0.08, ZF + 0.02, 'liso', MADERA);
  }

  // upper floor: wide window with small-paned side casements
  caja(3.95, 6.8, 4.98, 5.1, ZF - 0.1, ZF + 0.02, 'liso', MADERA);
  ventana('frente', 4.0, 4.5, 3.85, 4.98, ZF, {vidrio: 0x59605f, marco: MADERA, grosor: 0.07, nx: 2, ny: 4});
  ventana('frente', 4.5, 6.2, 3.85, 4.98, ZF, {vidrio: VID, marco: MADERA, grosor: 0.06});
  ventana('frente', 6.2, 6.75, 3.85, 4.98, ZF, {vidrio: 0x59605f, marco: MADERA, grosor: 0.07, nx: 2, ny: 4});
  caja(3.95, 6.8, 3.77, 3.85, ZF - 0.12, ZF + 0.02, 'liso', MADERA);
  caja(6.82, 7, 0, 5.16, ZF - 0.14, ZF + 0.02, 'concreto', BLANCO);
  // left upper window
  caja(1.0, 3.45, 4.98, 5.1, ZF - 0.1, ZF + 0.02, 'liso', MADERA);
  ventana('frente', 1.05, 1.55, 3.85, 4.98, ZF, {vidrio: 0x59605f, marco: MADERA, nx: 2, ny: 4});
  ventana('frente', 1.55, 2.9, 3.85, 4.98, ZF, {vidrio: VID, marco: MADERA});
  ventana('frente', 2.9, 3.4, 3.85, 4.98, ZF, {vidrio: 0x59605f, marco: MADERA, nx: 2, ny: 4});
  caja(1.0, 3.45, 3.77, 3.85, ZF - 0.12, ZF + 0.02, 'liso', MADERA);
  // floor band and ground floor facing the patio
  caja(0, 6.82, 2.62, 2.76, ZF - 0.05, ZF + 0.02, 'liso', MADERA);
  caja(4.15, 5.05, 0, 2.15, ZF - 0.05, ZF + 0.02, 'liso', MADERA);
  ventana('frente', 5.3, 6.7, 0.7, 2.2, ZF, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});

  // back facade
  ventana('fondo', 0.6, 2.8, 3.7, 4.9, ZB, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 4.1, 6.3, 3.7, 4.9, ZB, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 0.6, 3.2, 0.1, 2.2, ZB, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 4.4, 6.2, 1.0, 2.2, ZB, {vidrio: VID, marco: MADERA, nx: 2});

  // chimney with small tiled cap
  caja(4.8, 5.5, 5.6, 7.45, 10.1, 10.75, 'concreto', 0xb9b2a9);
  caja(4.86, 5.44, 7.45, 7.57, 10.16, 10.69, 'liso', OSCURO);
  caja(4.73, 5.57, 7.56, 7.62, 10.03, 10.82, 'liso', 0x6f5b52);
  tejas(4.73, 5.57, 7.6, 10.03, 7.74, 10.425, 4, 1, 0.05, VIEJA, 2);
  tejas(4.73, 5.57, 7.6, 10.82, 7.74, 10.425, 4, 1, 0.05, VIEJA, 2);

  // TV antenna
  caja(6.5, 6.54, 6.9, 8.3, 12.48, 12.52, 'metal', 0x55565a);
  caja(5.95, 6.95, 8.2, 8.23, 12.48, 12.51, 'metal', 0x55565a);
  for (let i = 0; i < 6; i++) {
    const x = 5.98 + i * 0.18;
    caja(x, x + 0.02, 8.2, 8.22, 12.25, 12.75, 'metal', 0x55565a);
  }

  // ---------- PATIO ----------
  caja(3.82, 7, 0, 0.06, 0.05, ZF, 'concreto', 0x8d8a84);
  caja(3.82, 3.97, 0, 2.5, 0.3, ZF, 'concreto', MURO);
  caja(6.86, 7, 0, 2.5, 0.3, ZF, 'concreto', MURO);
  caja(3.82, 3.97, 2.5, 2.56, 0.7, ZF, 'liso', 0x96604c);
  caja(6.86, 7, 2.5, 2.56, 0.7, ZF, 'liso', 0x96604c);

  // ---------- STREET FRONT: pillars, gate, tiled canopy ----------
  caja(3.82, 4.2, 0, 2.5, 0, 0.35, 'concreto', BLANCO);
  caja(6.86, 7, 0, 2.5, 0, 0.35, 'concreto', BLANCO);
  caja(4.2, 6.86, 2.32, 2.52, 0.02, 0.35, 'liso', MADERA);

  // metal gate, two unequal leaves
  caja(4.2, 6.86, 0.03, 2.32, 0.12, 0.18, 'liso', CREMA2);
  function hoja(a, b, n) {
    const f = 0.09, z0 = 0.06, z1 = 0.13;
    caja(a, a + f, 0.03, 2.32, z0, z1, 'liso', CREMA);
    caja(b - f, b, 0.03, 2.32, z0, z1, 'liso', CREMA);
    caja(a + f, b - f, 2.23, 2.32, z0, z1, 'liso', CREMA);
    caja(a + f, b - f, 0.03, 0.13, z0, z1, 'liso', CREMA);
    caja(a + f, b - f, 0.52, 0.61, z0, z1, 'liso', CREMA);
    caja(a + f, b - f, 1.4, 1.44, z0 + 0.02, z1, 'liso', BARRA);
    const paso = (b - a - 2 * f) / (n + 1);
    for (let i = 1; i <= n; i++) {
      const x = a + f + paso * i;
      caja(x - 0.014, x + 0.014, 0.61, 2.23, 0.04, z1, 'liso', BARRA);
      if (i % 2 === 0) caja(x - 0.025, x + 0.025, 0.13, 0.52, z0, z1, 'liso', CREMA);
    }
  }
  hoja(4.2, 5.84, 8);
  hoja(5.86, 6.86, 4);
  caja(5.835, 5.865, 0.03, 2.32, 0.09, 0.13, 'liso', 0x4c4536);
  caja(4.32, 4.68, 0.55, 0.585, 0.045, 0.07, 'metal', 0x3a352b);
  caja(5.75, 5.79, 1.05, 1.13, 0.035, 0.07, 'metal', 0x5a5342);

  // house number plates on the lintel
  caja(5.33, 5.6, 2.36, 2.46, 0, 0.03, 'liso', 0x1f2a26);
  aviso('frente', 5.34, 5.59, 2.365, 2.455, -0.006, '68 - 32', {fondo: 0x1f2a26, tinta: 0xe4e6de});
  caja(4.93, 5.12, 2.38, 2.45, 0, 0.03, 'liso', 0xb5b3a5);

  // tiled canopy above the gate
  const X0 = 3.82, X1 = 7;
  caja(X0, X1, 2.46, 2.52, -0.28, 0.75, 'liso', OSCURO);
  caja(X0, X1, 2.5, 2.78, 0.12, 0.38, 'liso', 0x6b5148);
  cuad([X0, 2.51, -0.36], [X1, 2.51, -0.36], [X1, 2.83, 0.25], [X0, 2.83, 0.25], 'liso', 0x5b4038);
  cuad([X0, 2.51, 0.85], [X1, 2.51, 0.85], [X1, 2.83, 0.25], [X0, 2.83, 0.25], 'liso', 0x5b4038);
  tejas(X0, X1, 2.5, -0.36, 2.82, 0.25, 14, 2, 0.08, TEJA, 3);
  tejas(X0, X1, 2.5, 0.85, 2.82, 0.25, 14, 2, 0.08, TEJA, 3);
  for (const x of [X0 + 0.01, X1 - 0.01]) {
    cuad([x, 2.51, -0.34], [x, 2.83, 0.25], [x, 2.51, 0.83], [x, 2.47, 0.25], 'liso', MURO);
  }
  // grey ridge tiles
  const nr = 8, wr = (X1 - X0) / nr;
  for (let i = 0; i < nr; i++) {
    caja(X0 + i * wr, X0 + (i + 1) * wr - 0.015, 2.8, 2.95 + (i % 2) * 0.012, 0.13, 0.37,
      'concreto', [0x85817e, 0x928e8b, 0x7a7471][i % 3]);
  }
}
