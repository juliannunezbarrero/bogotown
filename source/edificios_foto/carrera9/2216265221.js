export const medidas = { ancho: 43.3, fondo: 28.8, alto: 15.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3664a, LAD2 = 0x96583f, LADB = 0x8a4f39;
  const MARCO = 0x37271f, ROJO = 0x7d322d, COP = 0x47423a, TEJ = 0x6e665d, NEGRO = 0x1d1a19;
  const CLARO = 0xc3c9ca, MEDIO = 0x8b959a, OSC = 0x3f474c, MADERA = 0x7a5a3c;
  const tonos = [CLARO, OSC, MEDIO, CLARO, OSC, MEDIO, CLARO];
  const Y = [4.8, 7.3, 9.8, 12.3], H = 1.45, G0 = 1.9, G1 = 3.3, T = 14.6, S = 3.5;

  // window with an off-centre mullion: lado -1 = near a0, 1 = near a1, 0 = none
  function win(cara, a0, a1, y0, y1, p, col, lado) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: col, marco: MARCO, grosor: 0.07, saliente: 0.06 });
    if (lado) {
      const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
      const m = lado < 0 ? a0 + (a1 - a0) * 0.2 : a1 - (a1 - a0) * 0.2;
      pano(cara, m - 0.03, m + 0.03, y0 + 0.05, y1 - 0.05, p + s * 0.05, 'metal', MARCO);
    }
  }
  // barred window
  function reja(cara, a0, a1, p, col, lado) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    win(cara, a0, a1, G0, G1, p, col, lado);
    baranda(cara, a0 + 0.05, a1 - 0.05, G0 + 0.02, p + s * 0.07, { alto: G1 - G0 - 0.04, color: NEGRO, cada: 0.2 });
  }
  // semi-basement ventilation strip
  function vent(cara, a0, a1, p) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, 0.62, 1.08, p + s * 0.015, 'liso', NEGRO);
    baranda(cara, a0, a1, 0.62, p + s * 0.04, { alto: 0.46, color: ROJO, cada: 0.3 });
  }

  // ---------- FRONT WING: massing ----------
  // ground floor, set back under the overhang
  caja(1.3, 27.3, 0, S, 1.2, 10.9, 'ladrillo', LADB);
  caja(0.08, 1.3, 0, S, 1.75, 9.5, 'ladrillo', LADB);
  caja(27.3, 28.4, 0, S, 3.4, 10.9, 'ladrillo', LADB);
  // upper floors
  caja(0.7, 27.8, S, T, 0.4, 10.95, 'ladrillo', LAD);
  caja(0.7, 9.95, S, T, 0, 0.4, 'ladrillo', LAD);
  caja(18.55, 27.8, S, T, 0, 0.4, 'ladrillo', LAD);
  caja(9.95, 18.55, S, 4.55, 0, 0.4, 'ladrillo', LAD);
  caja(9.95, 18.55, 14.02, T, 0, 0.4, 'ladrillo', LAD);
  // left step
  caja(0.08, 0.7, S, T - 0.05, 1.75, 9.5, 'ladrillo', LAD2);
  // right steps
  caja(27.8, 28.4, S, T - 0.03, 2.5, 10.95, 'ladrillo', LAD);
  caja(28.4, 29.95, 0, T - 0.06, 5.35, 10.95, 'ladrillo', LAD2);
  // red edge of the overhang
  caja(0.7, 27.8, S - 0.1, S, 0.03, 1.25, 'liso', ROJO);
  caja(27.2, 28.4, S - 0.1, S, 2.53, 3.45, 'liso', ROJO);
  caja(27.2, 27.8, S - 0.1, S, 1.25, 2.53, 'liso', ROJO);
  caja(0.72, 1.35, S - 0.1, S, 1.25, 1.75, 'liso', ROJO);
  // copings
  caja(0.7, 27.8, T, T + 0.12, 0, 0.3, 'concreto', COP);
  caja(0.7, 27.8, T, T + 0.12, 10.65, 10.95, 'concreto', COP);
  caja(27.5, 27.8, T, T + 0.12, 0.3, 2.5, 'concreto', COP);
  caja(28.1, 28.4, T - 0.03, T + 0.12, 2.5, 5.35, 'concreto', COP);
  caja(28.4, 29.95, T - 0.06, T + 0.12, 5.35, 5.65, 'concreto', COP);
  caja(29.65, 29.95, T - 0.06, T + 0.12, 5.65, 10.1, 'concreto', COP);
  caja(0.08, 0.38, T - 0.05, T + 0.12, 1.75, 9.5, 'concreto', COP);
  caja(0.38, 0.7, T - 0.05, T + 0.12, 1.75, 2.05, 'concreto', COP);
  caja(0.7, 1.0, T, T + 0.12, 0.3, 1.75, 'concreto', COP);
  techo(1.0, 27.5, 0.3, 10.65, T + 0.03, 'concreto', TEJ);
  // roof bulkhead, set well back from the street
  caja(12.2, 16.2, T, 15.5, 6.2, 9.4, 'ladrillo', LAD2);
  techo(12.2, 16.2, 6.2, 9.4, 15.52, 'concreto', TEJ);

  // red plinth
  caja(1.28, 27.32, 0, 0.6, 1.14, 1.2, 'liso', ROJO);
  caja(28.4, 29.95, 0, 0.6, 5.29, 5.35, 'liso', ROJO);
  [[1.7, 5.6], [6.1, 8.6], [10.6, 13.4], [14.6, 17.4], [19.2, 21.6], [23.2, 26.6]].forEach(v => vent('frente', v[0], v[1], 1.2));

  // ---------- FRONT WING: main facade ----------
  for (let i = 0; i < 4; i++) {
    const y0 = Y[i], y1 = y0 + H;
    win('frente', 5.75, 6.12, y0 - 0.02, y1 + 0.03, 0, MEDIO, 0);
    win('frente', 6.6, 8.0, y0, y1, 0, [CLARO, CLARO, CLARO, MEDIO][i], 1);
    win('frente', 20.5, 21.9, y0, y1, 0, [CLARO, OSC, MADERA, CLARO][i], 1);
    win('frente', 22.4, 22.76, y0 - 0.02, y1 + 0.03, 0, OSC, 0);

    // large glazed band in the shallow recess
    const b0 = y0 - 0.15, b1 = y1 + 0.1;
    ventana('frente', 10.0, 14.1, b0, b1, 0.4, { vidrio: [MEDIO, CLARO, CLARO, CLARO][i], marco: MARCO, nx: 5 });
    ventana('frente', 14.4, 18.5, b0, b1, 0.4, { vidrio: [CLARO, OSC, OSC, CLARO][i], marco: MARCO, nx: 5 });
    if (i === 3) {
      pano('frente', 10.1, 10.8, b0 + 0.1, b1 - 0.1, 0.35, 'vidrio', OSC);
      pano('frente', 11.75, 12.45, b0 + 0.1, b1 - 0.55, 0.35, 'vidrio', OSC);
    }
    if (i === 2) pano('frente', 14.5, 15.2, b0 + 0.1, b1 - 0.1, 0.35, 'vidrio', MEDIO);
    if (i === 1) pano('frente', 11.75, 12.45, b0 + 0.1, b1 - 0.1, 0.35, 'vidrio', OSC);
    if (i === 0) {
      pano('frente', 10.1, 14.0, b1 - 0.6, b1 - 0.1, 0.35, 'vidrio', OSC);
      pano('frente', 14.5, 15.7, b0 + 0.1, b0 + 0.85, 0.35, 'vidrio', OSC);
    }
    // brick spandrels and sills of the band
    if (i < 3) caja(9.95, 18.55, b1 + 0.02, Y[i + 1] - 0.17, 0.2, 0.4, 'ladrillo', LAD);
    caja(9.95, 18.55, b0 - 0.07, b0 - 0.01, 0.12, 0.4, 'concreto', COP);
    caja(14.13, 14.37, b0, b1, 0.25, 0.4, 'metal', MARCO);

    // corner windows, right end
    const c = [CLARO, OSC, MADERA, CLARO][i];
    win('frente', 26.95, 27.8, y0, y1, 0, c, 0);
    win('der', 0, 0.8, y0, y1, 27.8, c, 0);
    // corner windows, left end
    win('frente', 0.7, 1.55, y0, y1, 0, CLARO, 0);
    win('izq', 0, 0.8, y0, y1, 0.7, CLARO, 0);
    // left step corner
    win('frente', 0.08, 0.66, y0, y1, 1.75, MEDIO, 0);
    win('izq', 1.75, 2.6, y0, y1, 0.08, MEDIO, 0);
    // left side
    win('izq', 5.0, 6.3, y0, y1, 0.08, tonos[(i + 2) % 7], 1);
    win('izq', 7.7, 8.1, y0, y1, 0.08, OSC, 0);
  }
  // step corner next to the right wing (five storeys)
  for (let i = -1; i < 4; i++) {
    const y0 = i < 0 ? G0 : Y[i], y1 = i < 0 ? G1 : y0 + H;
    const c = [MEDIO, CLARO, OSC, CLARO, OSC][i + 1];
    if (i < 0) reja('frente', 29.05, 29.95, 5.35, c, 0);
    else win('frente', 29.05, 29.95, y0, y1, 5.35, c, -1);
    win('der', 5.35, 6.2, y0, y1, 29.95, c, 0);
  }

  // ground floor windows
  reja('frente', 3.3, 4.7, 1.2, MEDIO, 1);
  reja('frente', 5.2, 6.5, 1.2, OSC, 1);
  win('frente', 8.9, 9.25, G0, G1, 1.2, OSC, 0);
  reja('frente', 10.9, 13.5, 1.2, OSC, 1);
  win('frente', 15.0, 17.4, G0, G1, 1.2, MEDIO, 1);
  win('frente', 19.2, 19.55, G0, G1, 1.2, OSC, 0);
  win('frente', 20.4, 21.4, G0, G1, 1.2, OSC, 1);
  win('frente', 23.6, 25.1, G0, G1, 1.2, MEDIO, 1);
  win('izq', 5.0, 6.3, G0, G1, 0.08, OSC, 1);

  // rear of the front wing
  for (let i = 0; i < 4; i++) {
    [2.5, 6.2, 9.6, 17.0, 20.6, 24.4].forEach((x, k) => win('fondo', x, x + 1.4, Y[i], Y[i] + H, 10.95, tonos[(i * 2 + k) % 7], 1));
    win('fondo', 13.6, 14.6, Y[i], Y[i] + H, 10.95, MEDIO, 0);
  }
  [2.5, 6.2, 9.6, 17.0, 20.6, 24.4].forEach((x, k) => win('fondo', x, x + 1.4, G0, G1, 10.9, tonos[k], 1));
  pano('fondo', 13.5, 14.7, 0, 2.3, 10.92, 'metal', MARCO);

  // ---------- RIGHT WING: massing ----------
  const F = 10.1, B = 28.68, XR = 43.2, ZC = 10.9;
  caja(28.85, 42.1, 0, T, F, B, 'ladrillo', LAD2);
  // gabled top, ridge running front to back
  const xl = 28.85, xm = 36.5, xr = 42.1, yl = 14.65, ym = 15.65, yr = 14.95;
  [F, B].forEach(z => {
    cuad([xl, T, z], [xm, T, z], [xm, ym, z], [xl, yl, z], 'ladrillo', LAD2);
    cuad([xm, T, z], [xr, T, z], [xr, yr, z], [xm, ym, z], 'ladrillo', LAD2);
    const d = z === F ? z - 0.03 : z + 0.03;
    const x0 = z === F ? 29.95 : xl;
    const y0 = yl + (ym - yl) * (x0 - xl) / (xm - xl);
    cuad([x0, y0 - 0.13, d], [xm, ym - 0.13, d], [xm, ym + 0.02, d], [x0, y0 + 0.02, d], 'concreto', COP);
    cuad([xm, ym - 0.13, d], [xr, yr - 0.13, d], [xr, yr + 0.02, d], [xm, ym + 0.02, d], 'concreto', COP);
  });
  cuad([xr, T, F], [xr, T, B], [xr, yr, B], [xr, yr, F], 'ladrillo', LAD2);
  cuad([xl, T, F], [xl, T, B], [xl, yl, B], [xl, yl, F], 'ladrillo', LAD2);
  cuad([xl, yl, F], [xm, ym, F], [xm, ym, B], [xl, yl, B], 'concreto', TEJ);
  cuad([xm, ym, F], [xr, yr, F], [xr, yr, B], [xm, ym, B], 'concreto', TEJ);

  // right-hand strip: corner bay and recessed balconies
  const R0 = 17.5, R1 = 22.5, ZB = 28.05;
  caja(42.1, XR, 0, T, ZC, R0, 'ladrillo', LAD2);
  caja(42.1, XR, 0, T, R1, ZB, 'ladrillo', LAD2);
  caja(42.1, XR, 0, 4.7, R0, R1, 'ladrillo', LAD2);
  caja(42.1, XR, 14.05, T, R0, R1, 'ladrillo', LAD2);
  caja(42.1, XR, T, T + 0.12, ZC, ZB, 'concreto', COP);

  // ---------- RIGHT WING: street facade ----------
  const colA = [CLARO, CLARO, OSC, CLARO, OSC];
  const colB = [CLARO, MEDIO, OSC, CLARO, CLARO];
  const colC = [MADERA, CLARO, CLARO, OSC, MEDIO];
  const colD = [MEDIO, OSC, CLARO, CLARO, MEDIO];
  for (let i = -1; i < 4; i++) {
    const y0 = i < 0 ? G0 : Y[i], y1 = i < 0 ? G1 : y0 + H, k = i + 1;
    win('frente', 31.65, 33.0, y0, y1, F, colA[k], -1);
    win('frente', 33.4, 34.75, y0, y1, F, colB[k], 1);
    win('frente', 37.7, 39.05, y0, y1, F, colC[k], -1);
    win('frente', 39.42, 39.78, y0 - 0.02, y1 + 0.03, F, OSC, 0);
    // corner bay; glass blocks on the ground floor
    if (i < 0) {
      ventana('frente', 42.2, XR, y0, y1, ZC, { vidrio: 0xa9ad9c, marco: MARCO, nx: 6, ny: 7 });
      ventana('der', ZC, 11.8, y0, y1, XR, { vidrio: 0xa9ad9c, marco: MARCO, nx: 5, ny: 7 });
    } else {
      win('frente', 42.2, XR, y0, y1, ZC, colD[k], 1);
      win('der', ZC, 11.8, y0, y1, XR, colD[k], 0);
    }
  }
  // dark blind gaps seen at the foot of two windows
  pano('frente', 33.5, 34.4, Y[0] + 0.1, Y[0] + 0.6, F - 0.04, 'vidrio', OSC);
  baranda('frente', 37.75, 39.0, G0 + 0.02, F - 0.07, { alto: 1.36, color: MADERA, cada: 0.2 });
  baranda('frente', 33.45, 34.7, G0 + 0.02, F - 0.07, { alto: 1.36, color: 0xd8d8d8, cada: 0.25 });
  aviso('frente', 38.02, 38.98, Y[1] + 0.12, Y[1] + 0.95, F - 0.075, 'VENDO', { fondo: 0xe6e6e2, tinta: 0xb8455a });

  // plinth, vents and red entrance canopy
  caja(29.95, 42.1, 0, 0.6, F - 0.05, F, 'liso', ROJO);
  [[30.3, 33.6], [34.0, 37.2], [37.6, 40.8]].forEach(v => vent('frente', v[0], v[1], F));
  caja(42.1, XR, 1.45, 1.75, F, ZC, 'liso', ROJO);
  pano('frente', 42.25, 43.1, 0, 1.42, ZC - 0.02, 'metal', 0x5e2a26);
  // small floodlight
  caja(40.2, 40.35, 4.0, 4.12, F - 0.2, F, 'metal', 0xd0d0cc);

  // ---------- RIGHT WING: right side ----------
  for (let i = 0; i < 4; i++) {
    const y0 = Y[i], y1 = y0 + H;
    win('der', 16.3, R0, y0, y1, XR, tonos[i], 0);
    win('der', R1, 23.7, y0, y1, XR, tonos[i + 2], 0);
    ventana('der', R0 + 0.1, R1 - 0.1, y0 - 0.1, y1 + 0.15, 42.1, { vidrio: [MEDIO, CLARO, OSC, OSC][i], marco: MARCO, nx: 5 });
    if (i < 3) caja(42.1, XR, y1 + 0.25, Y[i + 1], R0, R1, 'ladrillo', LAD2);
    win('der', 25.6, 26.0, y0, y1, XR, OSC, 0);
  }
  [13.2, 16.3, 19.3, 22.5, 25.4].forEach((z, k) => win('der', z, z + 1.3, G0, G1, XR, tonos[k], 1));
  caja(XR, 43.25, 0, 0.6, ZC, ZB, 'liso', ROJO);

  // ---------- RIGHT WING: inner side and back ----------
  for (let i = -1; i < 4; i++) {
    const y0 = i < 0 ? G0 : Y[i], y1 = i < 0 ? G1 : y0 + H;
    [13.0, 16.4, 21.4, 25.0].forEach((z, k) => win('izq', z, z + 1.4, y0, y1, 28.85, tonos[(k + i + 2) % 7], 1));
    win('izq', 19.3, 19.7, y0, y1, 28.85, OSC, 0);
    [30.6, 33.4, 37.6].forEach((x, k) => win('fondo', x, x + 1.4, y0, y1, B, tonos[(k * 2 + i + 1) % 7], 1));
    win('fondo', 39.8, 40.2, y0, y1, B, OSC, 0);
  }
}
