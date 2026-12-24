export const medidas = { ancho: 30.6, fondo: 21.4, alto: 16.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8b503d, BR2 = 0x7d4636, COP = 0x6d4034, SOF = 0xa39488;
  const GL = 0x4f6478, GLB = 0x3f5f96, CUR = 0xa9b0b4, MA = 0x2c2b2b, ROOF = 0x77706a, MET = 0x3a3a3c;
  const H = 2.7, N = 5, TOP = 13.5;

  // ---- main volumes, staggered backwards from left to right ----
  const bloque = (x0, x1, z0, z1, yp) => {
    caja(x0, x1, 0, TOP, z0, z1, 'ladrillo', BR);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, TOP + 0.03, 'concreto', ROOF);
    const t = 0.22;
    caja(x0, x1, TOP, yp, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, TOP, yp, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, TOP, yp, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, TOP, yp, z0 + t, z1 - t, 'ladrillo', BR);
    const c = yp + 0.07;
    caja(x0, x1, yp, c, z0 - 0.04, z0 + t, 'concreto', COP);
    caja(x0, x1, yp, c, z1 - t, z1 + 0.04, 'concreto', COP);
    caja(x0, x0 + t, yp, c, z0 + t, z1 - t, 'concreto', COP);
    caja(x1 - t, x1, yp, c, z0 + t, z1 - t, 'concreto', COP);
  };
  const AX0 = 0.15, AX1 = 10.5, AZ0 = 1.2, AZ1 = 12.8;
  const BX1 = 20.5, BZ0 = 4.2, BZ1 = 16.6;
  const CX1 = 30.4, CZ0 = 8.2, CZ1 = 21.2;
  bloque(AX0, AX1, AZ0, AZ1, 14.3);
  bloque(AX1, BX1, BZ0, BZ1, 14.15);
  bloque(BX1, CX1, CZ0, CZ1, 14.0);

  // blank brick pier projecting at the right end of the right block
  caja(26.4, CX1, 0, 14.12, 7.5, CZ0, 'ladrillo', BR);
  caja(26.4, CX1, 14.12, 14.2, 7.46, CZ0 + 0.22, 'concreto', COP);

  // ---- faceted corner bays of the left block ----
  const trap = (xl, xr, tl, tr, zb, zf, y0, y1, mat, col) => {
    cuad([xl, y0, zb], [tl, y0, zf], [tl, y1, zf], [xl, y1, zb], mat, col);
    cuad([tl, y0, zf], [tr, y0, zf], [tr, y1, zf], [tl, y1, zf], mat, col);
    cuad([tr, y0, zf], [xr, y0, zb], [xr, y1, zb], [tr, y1, zf], mat, col);
    cuad([xl, y1, zb], [tl, y1, zf], [tr, y1, zf], [xr, y1, zb], mat, col);
    cuad([xl, y0, zb], [tl, y0, zf], [tr, y0, zf], [xr, y0, zb], mat, col);
  };
  for (let f = 1; f < N; f++) {
    const y = f * H;
    trap(5.3, 9.0, 6.4, 8.3, AZ0, 0.2, y - 0.05, y + 0.7, 'ladrillo', BR2);
    trap(5.35, 8.95, 6.45, 8.25, AZ0, 0.25, y + 0.7, y + 2.15, 'vidrio', GLB);
    trap(3.6, 9.2, 6.3, 8.4, AZ0, 0.08, y + 2.15, y + 2.36, 'concreto', SOF);
    // frames
    for (const x of [6.42, 7.32, 8.2]) {
      caja(x, x + 0.08, y + 0.7, y + 2.15, 0.2, 0.3, 'metal', MA);
    }
    caja(6.42, 8.28, y + 0.7, y + 0.78, 0.2, 0.3, 'metal', MA);
    caja(6.42, 8.28, y + 2.07, y + 2.15, 0.2, 0.3, 'metal', MA);
    caja(5.86, 5.94, y + 0.7, y + 2.15, 0.68, 0.76, 'metal', MA);
  }

  // ---- street-side windows ----
  for (let f = 0; f < N; f++) {
    const y = f * H, g = f === 0;
    const y0 = y + (g ? 0.6 : 0.85), y1 = y + 2.2;
    const v = g ? CUR : GL;
    // left block
    ventana('frente', 1.3, 2.9, y0, y1, AZ0, {vidrio: v, marco: MA, nx: 2});
    if (g) ventana('frente', 5.4, 8.8, y0, y1, AZ0, {vidrio: CUR, marco: MA, nx: 4});
    // middle block
    ventana('frente', 11.5, 14.3, y0, y1, BZ0, {vidrio: v, marco: MA, nx: 3});
    if (!g) ventana('frente', 16.4, 18.5, y0, y1, BZ0, {vidrio: v, marco: MA, nx: 2});
    // right block: narrow window + two-pane window beside the pier
    ventana('frente', 21.2, 22.0, y0, y1, CZ0, {vidrio: GL, marco: MA});
    ventana('frente', 23.6, 25.6, y0, y1, CZ0, {vidrio: g || f === 1 ? CUR : GL, marco: MA, nx: 2});
    // sills
    caja(11.4, 14.4, y0 - 0.1, y0, BZ0 - 0.09, BZ0, 'ladrillo', BR2);
    caja(23.5, 25.7, y0 - 0.1, y0, CZ0 - 0.09, CZ0, 'ladrillo', BR2);
    // exposed returns between the staggered blocks
    ventana('der', 2.3, 3.1, y + 1.0, y1, AX1, {vidrio: GL, marco: MA});
    ventana('der', 5.7, 6.7, y + 1.0, y1, BX1, {vidrio: GL, marco: MA});

    // left side
    ventana('izq', 2.4, 4.2, y0, y1, AX0, {vidrio: v, marco: MA, nx: 2});
    ventana('izq', 6.3, 7.1, y + 1.3, y1, AX0, {vidrio: GL, marco: MA});
    ventana('izq', 9.3, 11.3, y0, y1, AX0, {vidrio: v, marco: MA, nx: 2});
    ventana('izq', 14.0, 15.4, y0, y1, AX1, {vidrio: v, marco: MA, nx: 2});
    ventana('izq', 18.0, 19.8, y0, y1, BX1, {vidrio: v, marco: MA, nx: 2});

    // right side: mostly blank gable with small openings
    ventana('der', 12.6, 13.4, y + 1.35, y + 2.1, CX1, {vidrio: GL, marco: MA});
    ventana('der', 16.4, 17.7, y0, y1, CX1, {vidrio: GL, marco: MA, nx: 2});

    // back
    ventana('fondo', 1.4, 3.4, y0, y1, AZ1, {vidrio: v, marco: MA, nx: 2});
    ventana('fondo', 6.2, 8.2, y0, y1, AZ1, {vidrio: v, marco: MA, nx: 2});
    ventana('fondo', 11.8, 13.8, y0, y1, BZ1, {vidrio: v, marco: MA, nx: 2});
    if (!g) ventana('fondo', 16.6, 18.0, y0, y1, BZ1, {vidrio: v, marco: MA, nx: 2});
    ventana('fondo', 22.0, 24.2, y0, y1, CZ1, {vidrio: v, marco: MA, nx: 2});
    ventana('fondo', 26.6, 28.8, y0, y1, CZ1, {vidrio: v, marco: MA, nx: 2});
  }

  // ---- entrances ----
  ventana('frente', 16.5, 18.4, 0.05, 2.25, BZ0, {vidrio: 0x36424a, marco: MA, nx: 2});
  caja(16.1, 18.8, 2.38, 2.56, BZ0 - 1.0, BZ0, 'concreto', SOF);
  ventana('fondo', 16.4, 18.2, 0.05, 2.25, BZ1, {vidrio: 0x36424a, marco: MA, nx: 2});
  caja(16.0, 18.6, 2.38, 2.56, BZ1, BZ1 + 0.9, 'concreto', SOF);

  // ---- roof: brick stair / lift tower ----
  caja(7.4, 12.4, TOP - 0.1, 16.65, 8.0, 12.2, 'ladrillo', BR);
  caja(7.34, 12.46, 16.65, 16.75, 7.94, 12.26, 'concreto', COP);
  ventana('der', 9.4, 10.4, 14.6, 15.9, 12.4, {vidrio: GL, marco: MA});

  // dark flue cluster near the front edge of the middle block
  caja(17.7, 20.0, TOP, 14.45, 4.6, 5.4, 'ladrillo', BR2);
  const flues = [[17.85, 15.9], [18.35, 15.5], [18.8, 15.35], [19.25, 15.1], [19.65, 15.0]];
  for (const [x, h] of flues) {
    caja(x, x + 0.24, 14.4, h, 4.86, 5.1, 'metal', MET);
    caja(x - 0.05, x + 0.29, h - 0.22, h, 4.81, 5.15, 'metal', MET);
  }

  // satellite dish and floodlight on the left parapet
  caja(5.36, 5.44, 14.3, 14.75, 1.28, 1.36, 'metal', MET);
  const cx = 5.4, cy = 14.95, r = 0.4, k = 0.166;
  cuad([cx - k, cy + r, 1.3], [cx + k, cy + r, 1.3], [cx + k, cy - r, 1.26], [cx - k, cy - r, 1.26], 'metal', 0x8d8f90);
  cuad([cx - r, cy + k, 1.29], [cx - k, cy + r, 1.3], [cx - k, cy - r, 1.26], [cx - r, cy - k, 1.27], 'metal', 0x8d8f90);
  cuad([cx + k, cy + r, 1.3], [cx + r, cy + k, 1.29], [cx + r, cy - k, 1.27], [cx + k, cy - r, 1.26], 'metal', 0x8d8f90);
  caja(2.6, 3.0, 14.35, 14.6, 1.2, 1.42, 'metal', 0xc9c9c4);
}
