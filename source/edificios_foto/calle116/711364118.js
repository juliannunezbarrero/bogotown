export const medidas = { ancho: 32.8, fondo: 14.5, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xc6c5c1, CON2 = 0xb5b4b0, BLA = 0xd6d5d1, LAD = 0x8f7763, LAD2 = 0x6f5846;
  const VID = 0x93a7b4, VOSC = 0x3d4a50, MAR = 0x20292e;
  const H = 3.45, B0 = 4.1, S = 3.35, T = 25.0, R = 24.4;
  const yb = i => B0 + H * i;
  const SOF = yb(4) + 3.3;   // soffit of the tall recess
  const FT = yb(4) + 1.2;    // top of the white frame on the right

  // ---------- massing ----------
  caja(0.9, 32.79, 0, S + 0.05, 1.3, 14.4, 'concreto', CON2);
  caja(0.2, 30, S, R, 0.2, 14.2, 'concreto', CON);
  caja(30, 31.8, 0, SOF + 0.05, 1.1, 14.2, 'concreto', CON);
  caja(31.8, 32.79, S, SOF + 0.05, 0.2, 14.2, 'concreto', CON);
  caja(30, 32.79, SOF, R, 0.2, 14.2, 'concreto', CON);
  // rear skin and right party wall
  caja(0.2, 32.79, S, T, 14.2, 14.4, 'ladrillo', LAD);
  pano('der', 0.2, 14.4, S, R, 32.8, 'ladrillo', LAD);
  // soffits
  cuad([0, S, 0], [30, S, 0], [30, S, 1.3], [0, S, 1.3], 'liso', BLA);
  cuad([0, S, 1.3], [0.9, S, 1.3], [0.9, S, 14.4], [0, S, 14.4], 'liso', BLA);
  cuad([31.8, S, -0.2], [32.8, S, -0.2], [32.8, S, 1.3], [31.8, S, 1.3], 'liso', BLA);
  cuad([30, SOF, 0.1], [31.8, SOF, 0.1], [31.8, SOF, 1.1], [30, SOF, 1.1], 'liso', CON2);
  // white band over the ground floor
  caja(0, 30, S, B0 - 0.1, -0.05, 0.2, 'concreto', BLA);
  caja(-0, 30, S, S + 0.14, -0.15, -0.05, 'concreto', BLA);
  caja(0, 0.2, S, B0 - 0.1, 0.2, 14.4, 'concreto', BLA);

  // ---------- windows ----------
  function vent(cara, a0, a1, y0, y1, p, n) {
    const ym = y0 + (y1 - y0) * 0.36;
    ventana(cara, a0, a1, y0, ym, p, {vidrio: VID, marco: MAR, nx: n, ny: 1, grosor: 0.06});
    ventana(cara, a0, a1, ym, y1, p, {vidrio: VID, marco: MAR, nx: n, ny: 1, grosor: 0.06});
  }
  // measured window positions of the staggered part: [left ref, width ref, windows...]
  const filas = [
    [113, 540, [[120, 139], [177, 215], [238, 258], [302, 343], [386, 409], [430, 452]]],
    [117, 522, [[145, 173], [194, 213], [234, 273], [295, 313], [356, 397], [418, 462]]],
    [121, 506, [[138, 157], [176, 195], [234, 272], [313, 331], [352, 392], [432, 453]]],
    [125, 490, [[126, 141], [179, 215], [235, 252], [291, 328], [368, 387], [407, 427], [447, 468]]],
    [128, 476, [[131, 162], [199, 216], [235, 252], [273, 308], [328, 365], [403, 423]]],
    [131, 463, [[148, 165], [183, 217], [254, 270], [290, 325], [362, 379], [399, 435]]]
  ];
  for (let i = 0; i < 6; i++) {
    const f = filas[i], y = yb(i);
    const w0 = y + 0.55, w1 = i === 5 ? y + 2.8 : y + 3.2;
    const b1 = i === 5 ? T : y + 3.2;
    const X = px => { const t = (px - f[0]) / f[1]; return 30 * t * 1.07 / (1 + 0.07 * t); };
    const ws = f[2].map(w => [Math.max(0.25, X(w[0])), X(w[1])]);
    if (i < 2) ws.push([20.6, 23.0]);
    let c = 0;
    for (const w of ws) {
      if (w[0] - c > 0.3) caja(c, w[0], y, b1, 0, 0.2, 'ladrillo', LAD);
      vent('frente', w[0], w[1], w0, w1, 0.2, w[1] - w[0] > 1.6 ? 2 : 1);
      c = w[1];
    }
    if (i >= 2) {
      // frameless narrow strip, undivided
      caja(c, 22.05, y, b1, 0, 0.2, 'ladrillo', LAD);
      ventana('frente', 22.05, 23.05, w0, w1, 0.2, {vidrio: VID, marco: CON2, grosor: 0.04, nx: 1, ny: 1});
    }
    // aligned columns
    vent('frente', 23.75, 24.95, w0, w1, 0.2, 1);
    vent('frente', 26.7, 29.2, w0, w1, 0.2, 2);
  }
  // continuous brick piers
  caja(23.08, 23.75, B0 - 0.1, T, 0, 0.2, 'ladrillo', LAD);
  caja(24.95, 26.7, B0 - 0.1, T, 0, 0.2, 'ladrillo', LAD);
  caja(29.2, 30, B0 - 0.1, yb(5), 0, 0.2, 'ladrillo', LAD);
  caja(29.2, 29.7, yb(5), T, 0, 0.2, 'ladrillo', LAD);
  // top floor bridging over the recess
  vent('frente', 29.7, 32.06, yb(5) + 0.55, yb(5) + 2.8, 0.2, 2);
  caja(32.06, 32.8, yb(5), T, 0, 0.2, 'ladrillo', LAD);
  caja(31.8, 32.8, FT, yb(5) - 0.15, 0, 0.2, 'ladrillo', LAD);

  // ---------- tall recess ----------
  pano('frente', 30, 31.8, FT, SOF, 1.08, 'ladrillo', LAD2);
  pano('der', 0.2, 1.1, FT, SOF, 30.02, 'ladrillo', LAD2);
  for (let i = 1; i < 5; i++)
    pano('frente', 30, 31.8, yb(i) - 0.02, yb(i) + 0.02, 1.08, 'liso', 0x9b9a96);

  // ---------- white frame volume at the right ----------
  caja(31.8, 32.25, S, FT, -0.2, 1.1, 'concreto', BLA);
  caja(32.25, 32.8, FT - 0.45, FT, -0.2, 0.2, 'concreto', BLA);
  caja(32.25, 32.8, S, yb(0) + 0.5, -0.2, 0.2, 'concreto', BLA);
  for (let i = 0; i < 4; i++) {
    vent('frente', 32.27, 32.79, yb(i) + 0.55, yb(i) + 3.1, 0.2, 1);
    if (i < 3) caja(32.25, 32.8, yb(i) + 3.1, yb(i + 1) + 0.55, 0, 0.2, 'concreto', CON);
  }
  caja(32.25, 32.8, yb(3) + 3.1, FT - 0.45, 0, 0.2, 'concreto', CON);

  // ---------- left side: same staggered rhythm ----------
  const lado = [
    [[1.6, 3.9], [5.6, 6.8], [8.7, 11.0], [12.4, 13.6]],
    [[0.7, 1.9], [3.7, 6.0], [7.4, 8.6], [10.6, 12.9]],
    [[1.8, 3.0], [4.6, 6.9], [9.0, 10.2], [11.7, 12.9]],
    [[0.7, 3.0], [5.0, 6.2], [7.7, 10.0], [12.0, 13.2]],
    [[1.6, 2.8], [4.2, 6.5], [8.5, 9.7], [11.2, 13.5]],
    [[1.0, 3.3], [5.2, 6.4], [8.0, 10.3], [12.1, 13.3]]
  ];
  for (let i = 0; i < 6; i++) {
    const y = yb(i), b1 = i === 5 ? T : y + 3.2;
    let c = 0.2;
    for (const w of lado[i]) {
      caja(0, 0.2, y, b1, c, w[0], 'ladrillo', LAD);
      vent('izq', w[0], w[1], y + 0.55, i === 5 ? y + 2.8 : b1, 0.2, w[1] - w[0] > 1.6 ? 2 : 1);
      c = w[1];
    }
    caja(0, 0.2, y, b1, c, 14.4, 'ladrillo', LAD);
  }

  // ---------- back ----------
  for (let i = 0; i < 6; i++) {
    pano('fondo', 0.2, 32.79, yb(i) - 0.15, yb(i) + 0.1, 14.42, 'concreto', CON);
    for (let j = 0; j < 8; j++) {
      const a = 1.5 + j * 3.95;
      ventana('fondo', a, a + 2.1, yb(i) + 0.9, yb(i) + 2.7, 14.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 4, 6.4, 0.1, 2.6, 14.4, {vidrio: VOSC, marco: MAR, nx: 2, ny: 1});
  ventana('fondo', 24, 26.4, 0.1, 2.6, 14.4, {vidrio: VOSC, marco: MAR, nx: 2, ny: 1});

  // ---------- ground floor ----------
  const pil = [[0.6, 1.5], [9.6, 10.4], [17.7, 18.4], [20.6, 21.8], [25.9, 26.8]];
  for (const p of pil) caja(p[0], p[1], 0, S, 0.85, 1.35, 'concreto', BLA);
  const gv = (a, b, n) => ventana('frente', a, b, 0.08, S - 0.05, 1.3, {vidrio: VOSC, marco: 0x8b9294, nx: n, ny: 1, grosor: 0.05});
  gv(1.5, 5.4, 3);
  gv(5.4, 9.6, 3);
  gv(10.4, 12.2, 1);
  gv(12.2, 17.7, 4);
  gv(18.4, 20.6, 2);
  gv(21.8, 25.9, 3);
  gv(28.9, 30, 1);
  gv(31.85, 32.77, 1);
  // main entrance: double glass door with transom
  ventana('frente', 26.8, 28.9, 0.05, 2.5, 1.3, {vidrio: VOSC, marco: 0x9aa0a2, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 26.8, 28.9, 2.5, S - 0.05, 1.3, {vidrio: VOSC, marco: 0x9aa0a2, nx: 2, ny: 1, grosor: 0.05});
  aviso('frente', 26.9, 28.8, 1.72, 1.92, 1.22, 'Btk Tower | Btk Tower', {fondo: 0xc9cdcd, tinta: 0x2b3033});
  caja(27.76, 27.8, 0.9, 1.5, 1.16, 1.3, 'metal', 0xc0c4c6);
  caja(27.9, 27.94, 0.9, 1.5, 1.16, 1.3, 'metal', 0xc0c4c6);
  // built-in planters along the glazing
  for (const q of [[21.8, 25.9], [28.9, 30], [31.8, 32.8]]) {
    caja(q[0], q[1], 0, 0.55, 0.8, 1.3, 'concreto', 0xaaa79f);
    caja(q[0] + 0.05, q[1] - 0.05, 0.5, 1.75, 0.9, 1.25, 'liso', 0x36432a);
  }
  // building plaque on the concrete pier
  caja(30.12, 31.72, 1.9, 2.85, 1.02, 1.1, 'metal', 0x55565a);
  aviso('frente', 30.16, 31.68, 2.38, 2.8, 1.0, 'Edificio', {fondo: 0x55565a, tinta: 0xd8d8d4});
  aviso('frente', 30.16, 31.68, 1.95, 2.38, 1.0, 'Btk Tower', {fondo: 0x55565a, tinta: 0xd8d8d4});
  // left side ground floor
  for (let j = 0; j < 4; j++) {
    const z = 1.5 + j * 3.2;
    ventana('izq', z, z + 2.6, 0.08, S - 0.05, 0.9, {vidrio: VOSC, marco: 0x8b9294, nx: 2, ny: 1, grosor: 0.05});
    caja(0.6, 0.95, 0, S, z + 2.6, z + 3.2, 'concreto', BLA);
  }

  // ---------- roof ----------
  techo(0.2, 32.79, 0.2, 14.3, R + 0.02, 'concreto', 0x8d8c88);
  caja(0.2, 32.8, R - 0.1, T, 0.2, 0.4, 'concreto', CON);
  caja(0.2, 0.4, R - 0.1, T, 0.4, 14.2, 'concreto', CON);
  caja(32.6, 32.8, R - 0.1, T, 0.4, 14.2, 'ladrillo', LAD);
  // coping
  caja(0, 32.8, T, T + 0.12, -0.05, 0.45, 'concreto', CON2);
  caja(0, 0.45, T, T + 0.12, 0.45, 14.0, 'concreto', CON2);
  caja(32.4, 32.8, T, T + 0.12, 0.45, 14.0, 'concreto', CON2);
  caja(0, 32.8, T, T + 0.12, 14.0, 14.45, 'concreto', CON2);
  // light perimeter fence
  baranda('frente', 0.1, 32.7, T + 0.12, 0.2, {alto: 0.55, color: 0xb9bdbf, cada: 1.5});
  baranda('izq', 0.2, 14.2, T + 0.12, 0.2, {alto: 0.55, color: 0xb9bdbf, cada: 1.5});
  // lift and stair housing, set back out of street view
  caja(20, 25.5, R, 26.5, 7.5, 12, 'concreto', CON2);
  caja(19.9, 25.6, 26.5, 26.6, 7.4, 12.1, 'concreto', 0x9a9995);
  pano('frente', 21, 21.9, R + 0.05, 26.3, 7.48, 'metal', 0x6d7274);
  caja(8, 10, R, 25.3, 8, 9.6, 'metal', 0x9da1a2);
}
