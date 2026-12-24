export const medidas = { ancho: 18.1, fondo: 27.5, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a42, LAD2 = 0x8c4e3a, CON = 0xb9b09a, CON2 = 0xa39a85, OSC = 0x4b4740;
  const ORO = 0xb8995c, ORO2 = 0x8d713c, MARCO = 0xa58a52, BLANCO = 0xd8d6cf, ROOF = 0x77736b;
  const XL = 0.9, XR = 14.3;          // upper volume
  const Y0 = 5.5, PASO = 2.65, HB = 1.15; // bands and storeys
  const ZB = 1.3;                     // recessed brick base

  // ---------- helpers ----------
  // ribbed golden panel
  function acanalado(cara, a0, a1, y0, y1, p){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', ORO);
    const n = Math.max(3, Math.round((a1 - a0) / 0.11));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      pano(cara, a0 + i * w, a0 + i * w + w * 0.35, y0, y1, p + s * 0.045, 'metal', ORO2);
  }
  // white security grille in front of a window
  function reja(cara, a0, a1, y0, y1, p, nv, nh){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let i = 1; i < nh; i++){
      const y = y0 + (y1 - y0) * i / nh;
      pano(cara, a0, a1, y - 0.012, y + 0.012, p + s * 0.05, 'liso', BLANCO);
    }
    for (let i = 1; i < nv; i++){
      const a = a0 + (a1 - a0) * i / nv;
      pano(cara, a - 0.012, a + 0.012, y0, y1, p + s * 0.055, 'liso', BLANCO);
    }
  }

  // ---------- brick base, two storeys, with recessed gate ----------
  caja(0, 6.6, 0, 2.6, ZB, 9.0, 'ladrillo', LAD);
  caja(11.6, 14.4, 0, 2.6, ZB, 9.0, 'ladrillo', LAD);
  caja(6.6, 11.6, 0, 2.6, 2.7, 9.0, 'liso', 0x1d1a18);
  caja(0, 14.4, 2.6, Y0, ZB, 9.0, 'ladrillo', LAD);
  cuad([6.6, 2.59, ZB], [11.6, 2.59, ZB], [11.6, 2.59, 2.7], [6.6, 2.59, 2.7], 'liso', 0x5a4c40);

  // ground floor windows (white curtains behind grilles)
  caja(0, 5.95, 0, 0.6, ZB - 0.06, ZB + 0.1, 'concreto', CON);
  caja(0, 5.95, 0.6, 0.7, ZB - 0.14, ZB + 0.1, 'concreto', CON2);
  [[0.2, 2.5, 2], [2.8, 5.4, 2], [5.4, 5.9, 1]].forEach(w => {
    ventana('frente', w[0], w[1], 0.7, 2.4, ZB, {vidrio: 0xb9bdc2, marco: MARCO, nx: w[2]});
    reja('frente', w[0], w[1], 0.7, 2.4, ZB, w[2] * 4, 5);
  });
  acanalado('frente', 2.5, 2.8, 0.7, 2.4, ZB);
  caja(5.95, 6.65, 0, 2.6, ZB - 0.08, ZB + 0.3, 'concreto', 0xc4bca9);

  // golden entrance and garage gate
  const zg = ZB + 0.2;
  caja(6.65, 11.6, 2.45, 2.6, zg - 0.05, zg + 0.08, 'metal', ORO);
  caja(6.65, 11.6, 0, 0.1, zg - 0.03, zg + 0.06, 'metal', ORO2);
  [6.65, 7.15, 8.5, 11.48].forEach(x => caja(x, x + 0.12, 0, 2.5, zg - 0.06, zg + 0.08, 'metal', ORO));
  for (let x = 6.9; x < 11.4; x += 0.23)
    caja(x, x + 0.065, 0.05, 2.5, zg - 0.03, zg + 0.04, 'metal', ORO);
  caja(7.2, 8.5, 0.1, 0.4, zg - 0.04, zg + 0.05, 'metal', ORO);
  caja(6.65, 8.6, 0, 0.08, 1.05, zg, 'ladrillo', LAD2);

  // street number
  aviso('frente', 7.1, 8.2, 2.63, 2.95, ZB - 0.02, '92-12', {fondo: LAD, tinta: 0x2f2723});
  caja(5.85, 5.95, 2.65, 2.9, ZB - 0.1, ZB, 'metal', 0x222222);

  // second floor window strip
  caja(0, 14.0, 3.02, 3.17, ZB - 0.16, ZB + 0.1, 'concreto', CON2);
  [[0.5, 2.9, 1], [2.9, 5.0, 1], [5.0, 5.35, 0], [5.8, 8.9, 2], [8.9, 9.3, 0], [9.65, 10.0, 0], [10.0, 13.4, 2]].forEach(w => {
    ventana('frente', w[0], w[1], 3.17, 4.95, ZB, {vidrio: 0x6e7674, marco: MARCO, nx: Math.max(1, w[2])});
    reja('frente', w[0], w[1], 3.17, 4.95, ZB, w[2] ? w[2] * 4 : 1, 8);
  });
  acanalado('frente', 5.35, 5.8, 3.17, 4.95, ZB);
  acanalado('frente', 9.3, 9.65, 3.17, 4.95, ZB);

  // ---------- low brick wing on the right ----------
  caja(14.4, 17.9, 0, 5.5, ZB, 9.4, 'ladrillo', LAD);
  cuad([14.3, 5.45, ZB], [17.9, 5.45, ZB], [17.9, 5.55, ZB], [14.3, 6.6, ZB], 'ladrillo', LAD);
  cuad([14.3, 6.6, ZB - 0.04], [15.6, 5.95, ZB - 0.04], [15.6, 6.05, ZB - 0.04], [14.3, 6.72, ZB - 0.04], 'concreto', 0xc9c4b8);
  cuad([15.6, 5.95, ZB - 0.04], [17.9, 5.5, ZB - 0.04], [17.9, 5.62, ZB - 0.04], [15.6, 6.05, ZB - 0.04], 'concreto', 0xc9c4b8);
  cuad([15.6, 5.5, ZB - 0.02], [17.9, 5.45, ZB - 0.02], [17.9, 5.55, ZB - 0.02], [15.6, 6.0, ZB - 0.02], 'ladrillo', LAD);
  techo(14.4, 17.8, ZB + 0.05, 9.35, 5.52, 'concreto', ROOF);
  caja(17.7, 17.95, 5.5, 5.62, ZB, 9.4, 'concreto', 0xc9c4b8);
  baranda('der', ZB + 0.1, 9.3, 5.6, 17.85, {alto: 0.45, color: 0x8d8d88, cada: 0.45});
  ventana('frente', 14.75, 15.2, 3.4, 4.9, ZB, {vidrio: 0x5d6664, marco: MARCO});
  ventana('frente', 15.2, 17.2, 3.4, 4.9, ZB, {vidrio: 0x7d8583, marco: MARCO});
  reja('frente', 15.2, 17.2, 3.4, 4.9, ZB, 6, 7);
  caja(14.55, 17.3, 3.27, 3.4, ZB - 0.14, ZB + 0.1, 'concreto', CON2);
  ventana('frente', 14.9, 16.7, 0.8, 1.5, ZB, {vidrio: 0x555c5a, marco: CON, nx: 3});
  caja(17.55, 17.75, 5.0, 5.12, ZB - 0.25, ZB, 'metal', 0xdddddd);
  caja(14.36, 14.44, 0, 5.5, ZB - 0.08, ZB, 'metal', 0x4a4a4a);

  // ---------- upper volume: core and brick body ----------
  caja(XL + 0.25, 14.05, Y0, 16.6, 0.3, 3.0, 'liso', 0x9a8250);
  caja(XL, 14.0, Y0, 16.7, 3.0, 9.0, 'ladrillo', LAD2);
  caja(4.1, 13.5, 0, 16.7, 9.0, 27.3, 'concreto', CON2);
  techo(XL + 0.1, 13.9, 3.0, 9.0, 16.72, 'concreto', ROOF);
  techo(4.2, 13.4, 9.0, 27.2, 16.72, 'concreto', ROOF);

  // concrete bands wrapping both corners
  for (let k = 0; k < 5; k++){
    const y0 = Y0 + k * PASO, y1 = k === 4 ? 17.0 : y0 + HB;
    caja(XL, XR, y0, y1, 0, 3.0, 'concreto', CON);
    caja(XL - 0.05, XR + 0.05, y1 - 0.08, y1 + 0.01, -0.06, 3.0, 'concreto', OSC);
    // soffit (whole overhang for the lowest band)
    const zs = k === 0 ? ZB : 0.3;
    cuad([XL, y0 - 0.005, 0], [XR, y0 - 0.005, 0], [XR, y0 - 0.005, zs], [XL, y0 - 0.005, zs], 'concreto', 0x9b9483);
    if (k > 0){
      cuad([14.05, y0 - 0.005, 0], [XR, y0 - 0.005, 0], [XR, y0 - 0.005, 3], [14.05, y0 - 0.005, 3], 'concreto', 0x9b9483);
      cuad([XL, y0 - 0.005, 0], [XL + 0.25, y0 - 0.005, 0], [XL + 0.25, y0 - 0.005, 3], [XL, y0 - 0.005, 3], 'concreto', 0x9b9483);
    }
    // slab joints
    for (let i = 1; i < 18; i++){
      const x = XL + (XR - XL) * i / 18;
      pano('frente', x - 0.01, x + 0.01, y0, y1 - 0.08, -0.012, 'concreto', 0x9d9581);
    }
    for (let i = 1; i < 4; i++)
      pano('der', i * 0.75 - 0.01, i * 0.75 + 0.01, y0, y1 - 0.08, XR + 0.012, 'concreto', 0x9d9581);
  }
  for (let i = 0; i < 4; i++)
    caja(2.6 + i * 3.2, 2.8 + i * 3.2, Y0 - 0.06, Y0 + 0.01, 0.6, 0.8, 'metal', 0x55504a);

  // window strips: exact rhythm of the main facade
  const ritmo = [[1.7, 'g'], [1.8, 'g'], [0.45, 'n'], [0.55, 'r'], [0.4, 'n'], [1.35, 'g'], [1.4, 'g'],
                 [0.42, 'n'], [0.85, 'r'], [0.36, 'n'], [1.62, 'g'], [2.0, 'g']];
  const tonos = [
    [0x9a9fa3, 0x5a5f62, 0x3e4245, 0x3a3634, 0x47413e, 0x8f959b],
    [0x8a9092, 0x7b8183, 0x5f6567, 0x565c5f, 0x747a7c, 0x81878a],
    [0xb2b8bd, 0xa9b0b5, 0xb0b6bb, 0xb4babf, 0xa7aeb4, 0x9fa6ac],
    [0x858b90, 0x7d8388, 0x9aa1a7, 0xa3aab0, 0x9ca3a9, 0x8d949a]];
  for (let k = 0; k < 4; k++){
    const y0 = Y0 + k * PASO + HB, y1 = Y0 + (k + 1) * PASO;
    let x = XL + 0.25, g = 0;
    ritmo.forEach(c => {
      const x1 = Math.min(14.05, x + c[0]);
      if (c[1] === 'r') acanalado('frente', x, x1, y0, y1, 0.3);
      else if (c[1] === 'n') ventana('frente', x, x1, y0, y1, 0.3, {vidrio: 0x7f8587, marco: MARCO, grosor: 0.05, ny: k === 3 ? 2 : 1});
      else ventana('frente', x, x1, y0, y1, 0.3, {vidrio: tonos[k][g++], marco: MARCO, grosor: 0.06});
      x = x1;
    });
    // right return
    ventana('der', 0.3, 1.95, y0, y1, 14.05, {vidrio: k === 0 ? 0x27468a : tonos[k][5], marco: MARCO, grosor: 0.06});
    acanalado('der', 1.95, 2.3, y0, y1, 14.05);
    ventana('der', 2.3, 2.9, y0, y1, 14.05, {vidrio: k === 0 ? 0x2d4c8c : 0x6d7375, marco: MARCO, grosor: 0.06});
    // left return
    ventana('izq', 0.3, 2.9, y0, y1, XL + 0.25, {vidrio: 0x7f8587, marco: MARCO, nx: 2});
  }

  // ---------- tall brick side wall with sloping top ----------
  const zA = 2.9, zB = 8.0, yA = 18.1, yB = 16.7, xa = 13.95, xb = 14.4;
  caja(xa, xb, Y0, yB, zA, zB, 'ladrillo', LAD);
  cuad([xb, yB, zA], [xb, yB, zB], [xb, yB + 0.02, zB], [xb, yA, zA], 'ladrillo', LAD);
  cuad([xa, yB, zA], [xa, yB, zB], [xa, yB + 0.02, zB], [xa, yA, zA], 'ladrillo', LAD);
  cuad([xa, yB, zA], [xb, yB, zA], [xb, yA, zA], [xa, yA, zA], 'ladrillo', LAD);
  cuad([xa - 0.04, yA + 0.02, zA - 0.04], [xb + 0.04, yA + 0.02, zA - 0.04], [xb + 0.04, yB + 0.04, zB], [xa - 0.04, yB + 0.04, zB], 'concreto', OSC);

  // ---------- right side behind the brick wall ----------
  caja(13.5, 13.95, 0, 16.7, 11.2, 12.9, 'concreto', CON);           // plain concrete pier
  caja(13.95, 14.03, 0, 16.6, 11.9, 12.0, 'metal', 0x55524c);        // downpipes
  caja(13.95, 14.03, 0, 16.6, 12.2, 12.28, 'metal', 0x6b675f);
  caja(13.5, 14.4, 0, 16.9, 23.4, 27.3, 'ladrillo', LAD);            // rear brick end
  caja(13.5, 14.35, 0, Y0, 9.0, 23.4, 'ladrillo', LAD2);             // lower storeys
  for (let k = 0; k < 5; k++){
    const y0 = Y0 + k * PASO, top = k === 4;
    const y1 = top ? 16.95 : y0 + HB;
    // concrete balconies / sills, front and rear groups
    [[8.0, 11.2], [19.6, 22.6]].forEach(b => {
      caja(13.5, 14.38, y0, y1, b[0], b[1], 'concreto', CON);
      caja(13.5, 14.41, y1 - 0.07, y1 + 0.01, b[0], b[1], 'concreto', OSC);
      cuad([13.5, y0 - 0.005, b[0]], [14.38, y0 - 0.005, b[0]], [14.38, y0 - 0.005, b[1]], [13.5, y0 - 0.005, b[1]], 'concreto', 0x9b9483);
      if (!top){
        const w = (b[1] - b[0]) / 4, yv = y0 + PASO;
        caja(13.5, 13.8, y1, yv, b[0], b[1], 'liso', 0x9a8250);
        ventana('der', b[0], b[0] + w, y1, yv, 13.8, {vidrio: 0x6d7375, marco: MARCO});
        acanalado('der', b[0] + w, b[0] + w * 1.6, y1, yv, 13.8);
        ventana('der', b[0] + w * 1.6, b[0] + w * 3.3, y1, yv, 13.8, {vidrio: 0x7f8587, marco: MARCO, nx: 2});
        acanalado('der', b[0] + w * 3.3, b[1], y1, yv, 13.8);
      }
    });
    // long brick balconies in the middle
    if (!top){
      caja(13.5, 14.4, y0, y0 + 1.0, 13.1, 19.2, 'ladrillo', LAD);
      caja(13.5, 14.43, y0 + 0.95, y0 + 1.05, 13.1, 19.2, 'concreto', OSC);
      cuad([13.5, y0 - 0.005, 13.1], [14.4, y0 - 0.005, 13.1], [14.4, y0 - 0.005, 19.2], [13.5, y0 - 0.005, 19.2], 'concreto', 0x8b8475);
      ventana('der', 13.4, 18.9, y0 + 1.05, y0 + 2.4, 13.5, {vidrio: 0x5d6466, marco: MARCO, nx: 5});
    } else {
      caja(13.5, 13.95, 16.2, 16.95, 12.9, 19.6, 'concreto', CON);
      for (let z = 13.6; z < 19.4; z += 1.3)
        caja(13.5, 14.35, 16.35, 16.7, z, z + 0.25, 'concreto', CON);
    }
    if (!top) ventana('der', 24.5, 26.0, y0 + 1.1, y0 + 2.4, 14.4, {vidrio: 0x6d7375, marco: MARCO, nx: 2});
  }

  // rear low terrace with planter
  caja(14.35, 17.9, 0, 3.6, 18.5, 27.3, 'ladrillo', LAD);
  techo(14.4, 17.8, 18.6, 27.2, 3.62, 'concreto', ROOF);
  caja(14.35, 17.9, 3.6, 4.3, 18.5, 18.75, 'ladrillo', LAD);
  caja(17.65, 17.9, 3.6, 4.3, 18.5, 27.3, 'ladrillo', LAD);
  baranda('fondo', 14.4, 17.8, 3.6, 27.25, {alto: 1.0, color: 0x3a3a3a, cada: 0.3});

  // ---------- left side ----------
  techo(0.02, XL, ZB + 0.05, 8.95, Y0 + 0.02, 'concreto', ROOF);
  baranda('izq', ZB + 0.1, 8.9, Y0, 0.08, {alto: 0.95, color: 0xc8c8c4, cada: 0.25});
  baranda('frente', 0.05, XL, Y0, ZB + 0.06, {alto: 0.95, color: 0xc8c8c4, cada: 0.2});
  for (let k = 0; k < 6; k++){
    const y = k < 2 ? 0.9 + k * 2.7 : Y0 + (k - 2) * PASO + 1.1;
    for (let i = 0; i < 4; i++)
      ventana('izq', 11.0 + i * 4.1, 12.9 + i * 4.1, y, y + 1.35, 4.1, {vidrio: 0x70777a, marco: MARCO, nx: 2});
  }

  // ---------- back facade ----------
  for (let k = 0; k < 6; k++){
    const yb = k < 2 ? k * 2.7 : Y0 + (k - 2) * PASO;
    if (k > 0) caja(4.1, 13.5, yb, yb + 0.9, 27.2, 27.38, 'concreto', CON);
    rejilla(4.4, 13.3, yb + 1.0, yb + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 27.3, {vidrio: 0x747b7e, marco: MARCO, nx: 2});
    }, {margenX: 0.2, margenY: 0});
  }

  // ---------- roof ----------
  caja(4.1, 4.3, 16.7, 17.0, 9.0, 27.3, 'concreto', CON2);
  caja(4.1, 13.5, 16.7, 17.0, 27.1, 27.3, 'concreto', CON2);
  caja(XL, XL + 0.2, 16.7, 17.0, 3.0, 9.0, 'ladrillo', LAD2);
  caja(XL, 4.3, 16.7, 17.0, 8.8, 9.0, 'ladrillo', LAD2);
  caja(7.0, 10.2, 16.7, 18.1, 12.0, 16.0, 'ladrillo', LAD2);
  caja(6.9, 10.3, 18.05, 18.18, 11.9, 16.1, 'concreto', CON2);
  ventana('frente', 8.0, 9.2, 17.1, 17.8, 12.0, {vidrio: 0x5d6466, marco: MARCO, nx: 2});
  caja(6.0, 7.6, 16.7, 17.1, 20.0, 22.0, 'vidrio', 0x8b979c);
}
