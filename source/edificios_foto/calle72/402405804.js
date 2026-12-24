export const medidas = { ancho: 11.5, fondo: 31.4, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa85c40, BR2 = 0x8f4d37, CO = 0xb3aa98, CO2 = 0x8f8779;
  const VI = 0x3a4654, MA = 0xd3d5d4, NE = 0x1b1c1f, RO = 0xb3202a, GR = 0x77746f;
  const L = 0.18, R = 11.4, LB = 0.3, ZB = 31.0;

  // horizontal face looking down, for the underside of overhangs
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MAIN VOLUMES ----------
  // ground floor, set back behind the open entrance
  caja(L, R, 0, 3.3, 3.5, 6.45, 'ladrillo', BR2);
  caja(L, 0.6, 0, 3.3, 0, 3.5, 'ladrillo', BR);
  caja(7.1, 8.0, 0, 3.3, 0, 3.5, 'ladrillo', BR);
  caja(10.95, R, 0, 3.3, 0, 3.5, 'ladrillo', BR);
  caja(8.0, 10.95, 0, 3.3, 0.6, 3.5, 'ladrillo', BR2);
  caja(8.0, 10.95, 2.3, 3.3, 0, 0.6, 'ladrillo', BR);
  sofito(8.0, 10.95, 0, 0.6, 2.29, 'liso', 0x6d2a27);
  // upper floors
  caja(L, R, 3.3, 12.6, 0.2, 6.45, 'ladrillo', BR);
  sofito(0.6, 7.1, 0, 3.5, 3.28, 'liso', 0xb9ab93);
  // middle part (light well on the left) and rear part
  caja(3.45, R, 0, 12.6, 6.45, 10.55, 'ladrillo', BR);
  caja(LB, R, 0, 12.9, 10.55, ZB, 'ladrillo', BR);
  // set-back top floor
  caja(L, R, 12.6, 15.7, 2.0, 6.45, 'ladrillo', BR);
  caja(3.45, R, 12.6, 15.7, 6.45, 10.55, 'ladrillo', BR);
  caja(LB, R, 12.9, 15.7, 10.55, 17.0, 'ladrillo', BR);
  // stair tower
  caja(8.4, R, 15.7, 17.5, 9.0, 13.0, 'ladrillo', BR);
  caja(8.35, 11.44, 17.45, 17.6, 8.95, 13.05, 'concreto', CO2);
  ventana('frente', 9.2, 10.4, 16.3, 17.1, 9.0, { vidrio: VI, marco: MA, nx: 2 });

  // ---------- MAIN FACADE ----------
  const pisos = [[5.4, 6.85], [8.15, 9.65], [10.9, 12.3]];
  const bandas = [[3.3, 5.4], [6.85, 8.15], [9.65, 10.9], [12.3, 13.4]];
  for (const b of bandas) caja(L, R, b[0], b[1], 0, 0.2, 'ladrillo', BR);
  const wx0 = 0.4, wx1 = 11.15, paso = (wx1 - wx0) / 4, fino = 0.52;
  pisos.forEach((p, f) => {
    const y0 = p[0], y1 = p[1];
    caja(L, wx0, y0, y1, 0, 0.2, 'ladrillo', BR);
    caja(wx1, R, y0, y1, 0, 0.2, 'ladrillo', BR);
    // concrete lintel and sill
    caja(0.28, 11.27, y1, y1 + 0.17, -0.14, 0.05, 'concreto', CO);
    sofito(0.28, 11.27, -0.14, 0.2, y1 - 0.005, 'concreto', CO2);
    caja(0.35, 11.2, y0 - 0.07, y0 + 0.01, -0.06, 0.2, 'concreto', CO2);
    for (let i = 0; i < 4; i++) {
      const a = wx0 + i * paso, b = a + paso;
      const o = { vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05 };
      if (i < 2) {
        ventana('frente', a, a + fino, y0, y1, 0.2, o);
        ventana('frente', a + fino, b, y0, y1, 0.2, o);
      } else {
        ventana('frente', a, b - fino, y0, y1, 0.2, o);
        ventana('frente', b - fino, b, y0, y1, 0.2, o);
      }
      if (i > 0) caja(a - 0.06, a + 0.06, y0, y1, 0.08, 0.2, 'metal', 0xdcdcd8);
      // second-floor windows carry an extra low rail
      if (f === 0) caja(a + 0.06, b - 0.06, y0 + 0.2, y0 + 0.25, 0.1, 0.2, 'metal', 0xe2e2e0);
    }
  });
  // "for rent / for sale" banners on floors 2 and 3
  for (const y of [5.5, 8.25]) {
    aviso('frente', 1.35, 2.85, y + 0.86, y + 1.24, 0.12, 'ARRIENDA', { fondo: 0xe9e8ee, tinta: 0x4a3b8c });
    aviso('frente', 1.35, 2.85, y + 0.42, y + 0.86, 0.12, 'VENDE', { fondo: 0xe9e8ee, tinta: 0x4a3b8c });
    aviso('frente', 1.35, 2.85, y + 0.04, y + 0.42, 0.12, '485-3000', { fondo: 0xe9e8ee, tinta: 0x26243a });
    caja(1.35, 2.85, y + 0.04, y + 1.24, 0.13, 0.2, 'liso', 0xe9e8ee);
  }

  // ---------- GROUND FLOOR ----------
  caja(0.5, 7.2, 3.3, 3.45, -0.08, 0.05, 'concreto', CO);
  sofito(0.5, 7.2, -0.08, 0.05, 3.295, 'concreto', CO2);
  // black gate across the open entrance
  baranda('frente', 0.6, 7.1, 0, 1.1, { alto: 2.2, color: NE, cada: 0.16 });
  caja(3.75, 3.87, 0, 3.3, 1.05, 1.17, 'metal', NE);
  caja(0.6, 7.1, 1.1, 1.17, 1.08, 1.13, 'metal', NE);
  // back wall of the entrance
  ventana('frente', 1.0, 3.2, 0.9, 2.5, 3.5, { vidrio: 0x2c343c, marco: 0x55534f, nx: 3 });
  ventana('frente', 4.6, 6.2, 0, 2.4, 3.5, { vidrio: 0x262d33, marco: 0x3a3a3a, nx: 2 });
  // sign on the brick pier
  caja(6.5, 7.75, 1.35, 2.45, -0.04, 0.02, 'liso', 0xf0eeea);
  aviso('frente', 6.52, 7.73, 2.08, 2.43, -0.05, 'VENDO ARRIENDO', { fondo: 0xf0eeea, tinta: 0xb3202a });
  aviso('frente', 6.52, 7.73, 1.72, 2.08, -0.05, 'LOCAL', { fondo: 0xf0eeea, tinta: 0xb3202a });
  aviso('frente', 6.52, 7.73, 1.37, 1.72, -0.05, '3165541646', { fondo: 0xf0eeea, tinta: 0x222222 });
  // copy shop
  ventana('frente', 8.05, 9.35, 0.7, 2.25, 0.6, { vidrio: 0x2b3238, marco: 0x8c1d22, nx: 2 });
  pano('frente', 8.05, 9.35, 0, 0.7, 0.58, 'liso', 0x8c1d22);
  ventana('frente', 9.4, 10.9, 0, 2.25, 0.6, { vidrio: 0x1d2226, marco: 0x8c1d22, nx: 2 });
  caja(8.1, 10.95, 2.42, 3.4, -0.12, 0.02, 'liso', RO);
  aviso('frente', 8.13, 10.92, 2.92, 3.37, -0.13, 'CENTRO COPIADO Y COMPUTO', { fondo: RO, tinta: 0xffffff });
  aviso('frente', 8.13, 10.92, 2.45, 2.92, -0.13, 'INTERNET DE LA 72@', { fondo: RO, tinta: 0xffffff });
  // red awning
  inclinado(7.95, 11.2, 2.18, -0.8, 2.42, 0, 'liso', RO);
  sofito(7.95, 11.2, -0.8, 0, 2.17, 'liso', 0x7d171d);
  caja(7.95, 11.2, 2.0, 2.19, -0.83, -0.79, 'liso', 0x9c1b23);
  for (const x of [7.95, 11.2])
    cuad([x, 2.17, -0.8], [x, 2.17, 0], [x, 2.42, 0], [x, 2.18, -0.8], 'liso', 0x9c1b23);
  // small lamps above the sign
  for (const x of [8.5, 10.5]) caja(x - 0.05, x + 0.05, 3.62, 3.72, -0.3, 0.02, 'metal', 0x2a2a2a);

  // ---------- TERRACE AND SET-BACK TOP FLOOR ----------
  caja(L, L + 0.2, 12.6, 13.4, 0.2, 2.0, 'ladrillo', BR);
  caja(R - 0.2, R, 12.6, 13.4, 0.2, 2.0, 'ladrillo', BR);
  techo(L + 0.2, R - 0.2, 0.2, 2.0, 12.62, 'concreto', GR);
  caja(L - 0.03, R + 0.03, 13.4, 13.46, -0.04, 0.24, 'concreto', CO2);
  const tx0 = 0.55, tp = (10.95 - tx0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = tx0 + i * tp;
    ventana('frente', a, a + tp, 13.5, 14.85, 2.0, { vidrio: VI, marco: MA, nx: 2 });
    if (i > 0) caja(a - 0.07, a + 0.07, 13.5, 14.85, 1.9, 2.0, 'metal', 0xdcdcd8);
  }
  caja(0.4, 11.1, 14.85, 15.02, 1.82, 2.0, 'concreto', CO);
  sofito(0.4, 11.1, 1.82, 2.0, 14.845, 'concreto', CO2);

  // ---------- ROOFS ----------
  const T = 0.18, y0 = 15.7, y1 = 16.1;
  caja(L, R, y0, y1, 2.0, 2.0 + T, 'ladrillo', BR);
  caja(R - T, R, y0, y1, 2.0 + T, 17.0 - T, 'ladrillo', BR);
  caja(LB, R, y0, y1, 17.0 - T, 17.0, 'ladrillo', BR);
  caja(L, L + T, y0, y1, 2.0 + T, 6.45, 'ladrillo', BR);
  caja(L + T, 3.45 + T, y0, y1, 6.45 - T, 6.45, 'ladrillo', BR);
  caja(3.45, 3.45 + T, y0, y1, 6.45, 10.55, 'ladrillo', BR);
  caja(LB, 3.45 + T, y0, y1, 10.55, 10.55 + T, 'ladrillo', BR);
  caja(LB, LB + T, y0, y1, 10.55 + T, 17.0 - T, 'ladrillo', BR);
  caja(L - 0.03, R + 0.03, y1, y1 + 0.06, 1.95, 2.24, 'concreto', CO2);
  techo(L + T, R - T, 2.0 + T, 6.45 - T, 15.72, 'concreto', GR);
  techo(3.45 + T, R - T, 6.45 - T, 10.55 + T, 15.72, 'concreto', GR);
  techo(LB + T, R - T, 10.55 + T, 17.0 - T, 15.72, 'concreto', GR);
  // lower rear roof
  caja(LB, LB + T, 12.9, 13.4, 17.0, ZB, 'ladrillo', BR);
  caja(R - T, R, 12.9, 13.4, 17.0, ZB, 'ladrillo', BR);
  caja(LB + T, R - T, 12.9, 13.4, ZB - T, ZB, 'ladrillo', BR);
  techo(LB + T, R - T, 17.0, ZB - T, 12.92, 'concreto', GR);
  caja(4.2, 7.0, 12.9, 13.5, 21.0, 24.0, 'concreto', CO2);
  techo(4.35, 6.85, 21.15, 23.85, 13.52, 'vidrio', 0x7d8f99);
  // water tank and satellite dish
  caja(1.2, 2.8, 15.7, 16.9, 12.5, 14.1, 'liso', 0x3b3f44);
  caja(0.68, 0.74, 15.7, 16.5, 2.8, 2.86, 'metal', 0x55585a);
  cuad([0.4, 16.35, 2.74], [1.05, 16.35, 2.74], [1.05, 16.9, 2.9], [0.4, 16.9, 2.9], 'metal', 0x6a6d70);
  caja(0.66, 0.76, 16.45, 16.65, 2.76, 2.88, 'metal', 0x55585a);

  // ---------- PARTY WALLS: exposed concrete frame ----------
  const losas = [3.3, 7.45, 10.25, 12.75];
  for (const z of [0.25, 4.4, 8.6, 12.8, 16.65, 21.2, 25.8, 30.6]) {
    const top = z > 2 && z < 17 ? 15.7 : 12.9;
    caja(R, R + 0.05, 0, top, z, z + 0.35, 'concreto', CO2);
    if (z < 6) caja(L - 0.05, L, 0, top, z, z + 0.35, 'concreto', CO2);
    if (z > 11) caja(LB - 0.05, LB, 0, top, z, z + 0.35, 'concreto', CO2);
  }
  for (const y of losas) {
    caja(R, R + 0.04, y, y + 0.28, 0.25, ZB, 'concreto', CO2);
    caja(L - 0.04, L, y, y + 0.28, 0.25, 6.4, 'concreto', CO2);
    caja(LB - 0.04, LB, y, y + 0.28, 10.6, ZB, 'concreto', CO2);
  }
  caja(R, R + 0.04, 15.42, 15.7, 2.0, 17.0, 'concreto', CO2);

  // ---------- LIGHT WELL ----------
  for (const y of [1.2, 5.4, 8.15, 10.9, 13.6]) {
    ventana('izq', 7.3, 9.7, y, y + 1.3, 3.45, { vidrio: VI, marco: MA, saliente: 0.03, nx: 3 });
    ventana('fondo', 1.0, 2.8, y, y + 1.3, 6.45, { vidrio: VI, marco: MA, saliente: 0.03, nx: 2 });
  }

  // ---------- REAR FACADE ----------
  for (const y of [5.4, 8.15, 10.9]) {
    rejilla(0.8, 10.9, y, y + 1.4, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VI, marco: MA, saliente: 0.05, nx: 2 });
    }, { margenX: 0.12, margenY: 0 });
    caja(0.7, 11.0, y + 1.4, y + 1.56, ZB, ZB + 0.06, 'concreto', CO);
  }
  ventana('fondo', 1.2, 4.6, 1.0, 2.5, ZB, { vidrio: VI, marco: MA, saliente: 0.05, nx: 3 });
  ventana('fondo', 6.4, 7.5, 0, 2.3, ZB, { vidrio: 0x2c343c, marco: 0x55534f, saliente: 0.05 });
  ventana('fondo', 8.3, 10.6, 1.0, 2.5, ZB, { vidrio: VI, marco: MA, saliente: 0.05, nx: 2 });
  // rear of the top floor, facing the lower roof
  rejilla(0.9, 10.8, 13.7, 14.95, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 17.0, { vidrio: VI, marco: MA, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
}
