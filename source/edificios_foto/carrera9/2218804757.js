export const medidas = { ancho: 35.9, fondo: 19.2, alto: 37.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb4704e, LAD2 = 0xa9674a, BEI = 0xbd976a, GRIS = 0x8c8b7e, BASE = 0x85877a;
  const OSC = 0x34332f, MET = 0x2b2a28, VID = 0x5f7078, VOSC = 0x3b464c, MARCO = 0x4a4844, TECHO = 0x7d7a72;
  const B = 3.1, H = 2.6, N = 12, T = B + N * H, L = B + 10 * H;

  // slab with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, mat, col){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }
  function parapeto(x0, x1, z0, z1, y, h, col){
    const g = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + g, 'ladrillo', col);
    caja(x0, x1, y, y + h, z1 - g, z1, 'ladrillo', col);
    caja(x0, x0 + g, y, y + h, z0 + g, z1 - g, 'ladrillo', col);
    caja(x1 - g, x1, y, y + h, z0 + g, z1 - g, 'ladrillo', col);
  }

  // ---------- CONCRETE BASE ----------
  caja(1, 14.4, 0, B, 0, 12, 'concreto', BASE);
  caja(14.4, 22, 0, B, 1.2, 12, 'concreto', 0x77786c);
  caja(22, 35.7, 0, B, 0, 12, 'concreto', BASE);
  caja(1, 7.2, 0, B, 12, 19, 'concreto', BASE);
  caja(29.2, 35.2, 0, B, 12, 13, 'concreto', BASE);
  cuad([14.4, B, 0], [22, B, 0], [22, B, 1.2], [14.4, B, 1.2], 'concreto', GRIS);
  losa(0.9, 14.4, B - 0.4, B, -0.12, 0, 'concreto', 0x96978a);
  losa(22, 35.8, B - 0.4, B, -0.12, 0, 'concreto', 0x96978a);
  losa(35.7, 35.82, B - 0.4, B, 0, 8, 'concreto', 0x96978a);
  losa(0.88, 1, B - 0.4, B, 0, 8.9, 'concreto', 0x96978a);
  caja(10, 10.7, 0.25, 0.9, -0.2, 0, 'metal', MET);
  caja(25.2, 25.9, 0.25, 0.9, -0.2, 0, 'metal', MET);

  // ---------- MAIN VOLUMES ----------
  // left wing
  caja(1, 7.2, B, T, 0, 8.9, 'ladrillo', LAD);
  caja(0.5, 7.2, 0, T, 8.9, 10.9, 'ladrillo', BEI);
  caja(3.2, 7.2, B, T, 10.9, 13.7, 'ladrillo', LAD2);
  caja(0.5, 7.2, 0, T, 13.7, 15.6, 'ladrillo', BEI);
  caja(1, 7.2, B, T, 15.6, 19, 'ladrillo', LAD);
  caja(0.3, 1, 0, T, 8.65, 8.9, 'concreto', GRIS);
  caja(0.3, 1, 0, T, 15.6, 15.85, 'concreto', GRIS);
  // left loggia, grey strip, pier
  caja(7.2, 11, B, T, 1.6, 12, 'ladrillo', BEI);
  caja(11, 12.3, B, T + 0.4, 0.6, 12, 'concreto', GRIS);
  caja(12.3, 14.4, B, T + 0.6, 0, 12, 'ladrillo', LAD);
  caja(12.3, 14.4, T + 0.6, 37.4, 0, 3, 'ladrillo', LAD);
  // balcony bay
  caja(14.4, 22, B, T, 0, 12, 'concreto', GRIS);
  caja(22, 23.2, B, T + 1, 0, 12, 'ladrillo', LAD);
  // right loggia
  caja(23.2, 29.2, B, T, 1.6, 12, 'ladrillo', BEI);
  // right tower
  caja(29.2, 35.7, B, T, 0, 8, 'ladrillo', LAD);
  caja(29.2, 35.2, B, T - 1.2, 8, 13, 'ladrillo', BEI);

  // ---------- FLOOR BY FLOOR ----------
  for (let i = 0; i < N; i++){
    const y = B + i * H, s = y + 0.95, d = y + 2.25;

    // paired windows of both end towers
    ventana('frente', 2.4, 4.2, s, d, 0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 4.6, 6.4, s, d, 0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 30.6, 32.3, s, d, 0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 32.7, 34.4, s, d, 0, {vidrio: VID, marco: MARCO, nx: 2});

    // grey strip and brick pier
    ventana('frente', 11.2, 12.1, s, d, 0.6, {vidrio: VID, marco: MARCO});
    ventana('frente', 12.7, 14, s, d, 0, {vidrio: VID, marco: MARCO, nx: 2});

    // recessed loggias with beige parapets
    losa(7.2, 11, y - 0.2, y, 0.15, 1.6, 'concreto', GRIS);
    caja(7.2, 11, y, y + 0.85, 0.15, 0.33, 'ladrillo', BEI);
    pano('frente', 7.7, 10.5, y + 0.1, y + 2.2, 1.56, 'vidrio', VOSC);
    pano('frente', 9.06, 9.14, y + 0.1, y + 2.2, 1.53, 'metal', MARCO);
    losa(23.2, 29.2, y - 0.2, y, 0.15, 1.6, 'concreto', GRIS);
    caja(23.2, 29.2, y, y + 0.7, 0.15, 0.33, 'ladrillo', BEI);
    pano('frente', 23.6, 25.6, y + 0.1, y + 2.2, 1.56, 'vidrio', VOSC);
    pano('frente', 26.4, 28.8, y + 0.1, y + 2.2, 1.56, 'vidrio', VOSC);
    pano('frente', 24.56, 24.64, y + 0.1, y + 2.2, 1.53, 'metal', MARCO);
    pano('frente', 27.56, 27.64, y + 0.1, y + 2.2, 1.53, 'metal', MARCO);
    caja(25.85, 26.15, y, y + H - 0.2, 0.33, 1.6, 'concreto', GRIS);

    // projecting central balconies
    losa(14.2, 22.2, y - 0.38, y, -1.3, 0, 'concreto', GRIS);
    pano('frente', 17.75, 18.85, y, y + H - 0.38, -0.02, 'ladrillo', LAD);
    ventana('frente', 14.9, 17.65, y + 0.05, y + 2.15, 0, {vidrio: VOSC, marco: MARCO, nx: 3});
    ventana('frente', 18.95, 21.5, y + 0.05, y + 2.15, 0, {vidrio: VOSC, marco: MARCO, nx: 3});
    baranda('frente', 14.25, 22.15, y, -1.22, {alto: 1, color: MET, cada: 0.4});
    baranda('izq', -1.22, 0, y, 14.27, {alto: 1, color: MET, cada: 0.4});
    baranda('der', -1.22, 0, y, 22.13, {alto: 1, color: MET, cada: 0.4});

    // left side: window column and two stacks of small balconies
    ventana('izq', 4.9, 6.4, s, d, 1, {vidrio: VID, marco: MARCO, nx: 2});
    for (const z of [6.85, 15.85]){
      losa(0.05, 1, y - 0.28, y, z, z + 1.8, 'concreto', GRIS);
      pano('izq', z + 0.2, z + 1.6, y + 0.05, y + 2.2, 0.96, 'vidrio', VID);
      pano('izq', z + 0.86, z + 0.94, y + 0.05, y + 2.2, 0.93, 'metal', 0xd0cec6);
      baranda('izq', z + 0.03, z + 1.77, y, 0.1, {alto: 0.95, color: MET, cada: 0.4});
      baranda('frente', 0.1, 1, y, z + 0.05, {alto: 0.95, color: MET, cada: 0.45});
    }

    // curved bands in the side recess
    losa(1.6, 3.2, y - 0.2, y, 10.9, 13.7, 'concreto', GRIS);
    for (let k = 0; k < 5; k++){
      const t0 = k / 5, t1 = (k + 1) / 5;
      const z0 = 10.9 + 2.8 * t0, z1 = 10.9 + 2.8 * t1;
      const x0 = 1.6 - 3.0 * t0 * (1 - t0), x1 = 1.6 - 3.0 * t1 * (1 - t1);
      cuad([x0, y - 0.2, z0], [x1, y - 0.2, z1], [x1, y + 0.3, z1], [x0, y + 0.3, z0], 'concreto', 0xa3a092);
      cuad([x0, y + 0.3, z0], [x1, y + 0.3, z1], [x1, y + 0.85, z1], [x0, y + 0.85, z0], 'ladrillo', LAD);
      cuad([x0, y - 0.2, z0], [x1, y - 0.2, z1], [1.6, y - 0.2, z1], [1.6, y - 0.2, z0], 'concreto', GRIS);
    }
    pano('izq', 11.7, 12.9, y + 0.9, y + 2.1, 3.17, 'vidrio', VOSC);

    // right side
    ventana('der', 5.6, 7.2, s, d, 35.7, {vidrio: VID, marco: MARCO, nx: 2});
    if (i < N - 1){
      pano('der', 8.3, 9.2, y + 0.9, y + 2.1, 35.23, 'vidrio', VOSC);
    }

    // back, simplified
    for (let k = 0; k < 6; k++){
      const x = 8.4 + k * 3.55;
      pano('fondo', x, x + 1.8, s, d, 12.03, 'vidrio', VID);
      pano('fondo', x - 0.1, x + 1.9, s - 0.12, s, 12.04, 'concreto', GRIS);
    }
    pano('fondo', 1.9, 3.5, s, d, 19.03, 'vidrio', VID);
    pano('fondo', 4.6, 6.2, s, d, 19.03, 'vidrio', VID);
    pano('der', 14.4, 16.2, s, d, 7.23, 'vidrio', VID);
    if (i < N - 1){
      pano('fondo', 30.6, 32, s, d, 13.03, 'vidrio', VID);
      pano('fondo', 32.8, 34.2, s, d, 13.03, 'vidrio', VID);
    }
  }

  // ---------- DARK LEDGES TWO STOREYS BELOW THE TOP ----------
  losa(0.4, 7.2, L - 0.1, L + 0.22, -0.7, 0, 'concreto', OSC);
  losa(0.4, 1, L - 0.1, L + 0.22, 0, 4.4, 'concreto', OSC);
  losa(29.2, 35.85, L - 0.1, L + 0.22, -0.7, 0, 'concreto', OSC);
  losa(28.7, 29.2, L - 0.1, L + 0.22, -0.7, 1.6, 'concreto', OSC);
  losa(35.7, 35.88, L - 0.1, L + 0.22, 0, 4.4, 'concreto', OSC);
  losa(0.5, 1, L - 0.1, L + 0.22, 17.65, 19, 'concreto', OSC);

  // pergolas bridging the piers on the left side
  for (const y of [L, T - 0.1]){
    losa(0.02, 0.24, y, y + 0.35, 6.85, 17.65, 'concreto', OSC);
    losa(0.8, 1, y, y + 0.35, 6.85, 17.65, 'concreto', OSC);
    for (let k = 0; k < 14; k++){
      const z = 6.9 + k * 0.815;
      losa(0.24, 0.8, y + 0.08, y + 0.3, z, z + 0.14, 'concreto', OSC);
    }
  }

  // ---------- ROOF ----------
  techo(1.2, 7, 0.2, 8.8, T + 0.02, 'concreto', TECHO);
  techo(7.2, 11, 1.6, 12, T + 0.02, 'concreto', TECHO);
  techo(14.4, 22, 3, 12, T + 0.02, 'concreto', TECHO);
  techo(23.2, 29.2, 1.6, 12, T + 0.02, 'concreto', TECHO);
  techo(29.4, 35.5, 0.2, 7.8, T + 0.02, 'concreto', TECHO);
  parapeto(1, 7.2, 0, 8.9, T, 0.9, LAD);
  parapeto(1, 7.2, 13.7, 19, T, 0.9, LAD);
  parapeto(29.2, 35.7, 0, 8, T, 0.8, LAD);
  caja(7.2, 11, T, T + 0.7, 1.6, 1.8, 'ladrillo', BEI);
  caja(7.2, 29.2, T, T + 0.8, 11.8, 12, 'ladrillo', LAD);
  // stepped raised brick volumes
  caja(2.2, 7.2, T, T + 2.3, 4, 8.7, 'ladrillo', LAD);
  caja(3.2, 7.2, T, T + 1.6, 8.9, 13.7, 'ladrillo', LAD2);
  caja(15.5, 21.5, T, T + 2.2, 5.5, 10.5, 'ladrillo', LAD);
  pano('fondo', 17.8, 18.8, T, T + 2, 10.53, 'metal', MARCO);

  // sloped dark crown above the central balconies
  const ya = 37.1, yb = 35.7;
  cuad([14.4, T, 0], [22, T, 0], [22, yb, 0], [14.4, ya, 0], 'ladrillo', LAD);
  cuad([14.4, T, 3], [22, T, 3], [22, yb, 3], [14.4, ya, 3], 'ladrillo', LAD);
  cuad([14.4, ya, -1.3], [22.3, yb, -1.3], [22.3, yb, 3.1], [14.4, ya, 3.1], 'metal', OSC);
  cuad([14.4, ya - 0.3, -1.3], [22.3, yb - 0.3, -1.3], [22.3, yb, -1.3], [14.4, ya, -1.3], 'metal', OSC);
  cuad([14.4, ya - 0.3, -1.3], [22.3, yb - 0.3, -1.3], [22.3, yb - 0.3, 0], [14.4, ya - 0.3, 0], 'metal', OSC);
  cuad([22.3, yb - 0.3, -1.3], [22.3, yb - 0.3, 3.1], [22.3, yb, 3.1], [22.3, yb, -1.3], 'metal', OSC);
  ventana('frente', 15.4, 20.6, T + 0.3, T + 1.0, 0, {vidrio: VOSC, marco: MARCO, nx: 4});

  // pergola over the right loggia
  losa(23.2, 29.2, T, T + 0.4, -0.15, 0.1, 'concreto', OSC);
  losa(23.2, 29.2, T, T + 0.4, 1.6, 1.8, 'concreto', OSC);
  for (let k = 0; k < 12; k++){
    const x = 23.4 + k * 0.5;
    losa(x, x + 0.14, T + 0.08, T + 0.36, 0.1, 1.6, 'concreto', OSC);
  }

  // glazed terrace on the rear part of the right tower
  const g0 = T - 1.2, g1 = T + 1.1;
  ventana('der', 8.1, 12.9, g0, g1, 35.1, {vidrio: 0x8b9a9c, marco: MARCO, nx: 6, ny: 2});
  ventana('fondo', 29.3, 35.1, g0, g1, 12.9, {vidrio: 0x8b9a9c, marco: MARCO, nx: 6, ny: 2});
  pano('izq', 8, 12.9, g0, g1, 29.3, 'vidrio', 0x8b9a9c);
  losa(29.2, 35.2, g1, g1 + 0.12, 8, 13, 'metal', 0x77766f);

  // light pergola frame over the right tower
  const p0 = T + 0.8, p1 = T + 1.7;
  for (const x of [29.25, 32.4, 35.55]){
    caja(x, x + 0.1, p0, p1, 0.05, 0.15, 'metal', MARCO);
    caja(x, x + 0.1, p0, p1, 7.85, 7.95, 'metal', MARCO);
    losa(x, x + 0.1, p1, p1 + 0.14, 0.05, 7.95, 'metal', 0x8a7f70);
  }
  for (let k = 0; k < 14; k++){
    const z = 0.05 + k * 0.597;
    losa(29.25, 35.65, p1 + 0.14, p1 + 0.22, z, z + 0.1, 'metal', 0x8a7f70);
  }
}
