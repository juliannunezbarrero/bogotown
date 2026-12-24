export const medidas = { ancho: 20.3, fondo: 18.2, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0775a, BR2 = 0xa56c50, OSC = 0x2c2d2f, MET = 0x3a3c3f, GRIS = 0x8b8984;
  const L = 2.8, R = 20.2, B = 18.1, W = 0.1;   // left, right, back, wing left
  const ZF = 1.2, ZG = 0.25;                     // depth of front strip, glass plane
  const P = 2.75, HB = 1.3, HV = 1.45;           // storey pitch, brick band, window strip
  const TOP = 14.8, LOSA = 14.3;
  const D0 = 10.95, D1 = 11.95;                  // dark divider between the two window runs
  const PX0 = 7.65, PX1 = 15.65, PZ = 12;        // penthouse

  // ---------- main volumes ----------
  caja(L, R, 0, LOSA, ZF, 10, 'ladrillo', BR);
  caja(L, 16, 0, LOSA, 10, B, 'ladrillo', BR);
  caja(W, L, 0, LOSA, 11, B, 'ladrillo', BR);

  // parapets around the roof terraces
  caja(L, L + 0.2, LOSA, TOP, ZF, 11, 'ladrillo', BR);
  caja(R - 0.2, R, LOSA, TOP, ZF, 10, 'ladrillo', BR);
  caja(16, R - 0.2, LOSA, TOP, 9.8, 10, 'ladrillo', BR);
  caja(15.8, 16, LOSA, TOP, 10, B, 'ladrillo', BR);
  caja(W, 15.8, LOSA, TOP, B - 0.2, B, 'ladrillo', BR);
  caja(W, W + 0.2, LOSA, TOP, 11, B - 0.2, 'ladrillo', BR);
  caja(W + 0.2, L + 0.2, LOSA, TOP, 11, 11.2, 'ladrillo', BR);
  techo(L + 0.2, R - 0.2, ZF, 9.8, LOSA + 0.02, 'concreto', GRIS);
  techo(W + 0.2, 15.8, 11.2, B - 0.2, LOSA + 0.02, 'concreto', GRIS);

  // ---------- front: brick bands and ribbon windows ----------
  const izqV = [0x4a5254, 0x3b4446, 0x465052, 0x5a5e60, 0xc9cdcd];
  const derV = [0xb9bfbf, 0x39423f, 0xb4bfbd, 0x4c5557, 0x8d9b9c];

  caja(L, R, 0, 0.99, 0, ZF, 'ladrillo', BR);
  caja(L - 0.04, R + 0.04, 0.99, 1.05, -0.04, ZF, 'metal', OSC);

  for (let f = 0; f < 5; f++) {
    const y0 = 1.05 + f * P, y1 = y0 + HV;
    // recessed strip behind the glass
    caja(L + 0.25, R - 0.2, y0, y1, ZG, ZF, 'liso', OSC);
    caja(L, L + 0.25, y0, y1, 0.75, ZF, 'ladrillo', BR);
    // brick band over it, with its dark drip edge
    caja(L, R, y1, y1 + HB - 0.06, 0, ZF, 'ladrillo', f === 4 ? BR2 : BR);
    caja(L - 0.04, R + 0.04, y1 + HB - 0.06, y1 + HB, -0.04, ZF, 'metal', OSC);

    // left run
    const a = L + 0.25;
    if (f === 1) {
      ventana('frente', a, a + 0.9, y0, y1, ZG, {vidrio: 0xb5bab8, marco: MET, grosor: 0.05});
      ventana('frente', a + 0.9, D0 - 0.95, y0, y1, ZG, {vidrio: izqV[f], marco: MET, grosor: 0.05, nx: 4});
      ventana('frente', D0 - 0.95, D0, y0, y1, ZG, {vidrio: 0xaab0af, marco: MET, grosor: 0.05});
    } else {
      ventana('frente', a, D0, y0, y1, ZG, {vidrio: izqV[f], marco: MET, grosor: 0.05, nx: f === 3 ? 2 : 4});
    }
    // right run
    ventana('frente', D1, R - 0.2, y0, y1, ZG, {vidrio: derV[f], marco: MET, grosor: 0.05, nx: f === 4 ? 2 : 4});
    // glass returns at both corners
    ventana('der', ZG, ZF, y0, y1, R - 0.2, {vidrio: 0x4a5355, marco: OSC, grosor: 0.05});
    ventana('izq', ZG, 0.75, y0, y1, L + 0.25, {vidrio: 0x687173, marco: OSC, grosor: 0.05});

    // dark slatted divider
    caja(D0, D1, y0, y1, 0.17, ZG, 'metal', 0x292a2d);
    for (let k = 0; k < 4; k++) {
      const x = D0 + 0.08 + k * 0.25;
      caja(x, x + 0.09, y0, y1, 0.11, 0.17, 'metal', k === 3 && f === 3 ? 0x5b4335 : 0x45474b);
    }
  }

  // curtain folds on the 5th floor, left
  for (let k = 0; k < 24; k++) {
    const x = L + 0.45 + k * 0.32;
    pano('frente', x, x + 0.08, 12.15, 13.4, 0.215, 'liso', 0xb2b7b7);
  }
  // horizontal blinds on the 4th floor, left
  for (let k = 0; k < 9; k++) {
    const y = 9.42 + k * 0.14;
    pano('frente', L + 0.35, D0 - 0.1, y, y + 0.035, 0.215, 'liso', 0x707476);
  }

  // sale signs behind the glass
  aviso('frente', 17.75, 19.85, 10.27, 10.64, 0.18, 'SE VENDE', {fondo: 0xe8d43a, tinta: 0xc0281f});
  aviso('frente', 17.75, 19.85, 9.93, 10.27, 0.18, '310 8583042', {fondo: 0xe8d43a, tinta: 0x1c1c1c});
  aviso('frente', 17.75, 19.85, 9.59, 9.93, 0.18, '315 4999490', {fondo: 0xe8d43a, tinta: 0x1c1c1c});
  aviso('frente', 7.3, 8.65, 7.33, 7.75, 0.18, 'VENTA', {fondo: 0xeeeeec, tinta: 0x9a4a42});
  aviso('frente', 7.3, 8.65, 6.95, 7.33, 0.18, '321 347 57 22', {fondo: 0xeeeeec, tinta: 0x40444c});
  // small street plate on the corner
  pano('frente', L + 0.15, L + 0.7, 2.8, 3.05, -0.02, 'liso', 0x2c6f62);

  // ---------- small windows on the sides ----------
  for (let f = 0; f < 5; f++) {
    const y = 1.05 + f * P;
    if (f > 0) {
      ventana('der', 6.1, 7.15, y + 0.2, y + 1.2, R, {vidrio: f === 4 ? 0x9aa5a6 : 0x465052, marco: OSC, nx: 2});
      ventana('izq', 5.2, 6.0, y + 0.15, y + 1.25, L, {vidrio: 0x67757b, marco: OSC, nx: 2});
    }
    ventana('frente', 1.8, 2.5, y + 0.35, y + 1.05, 11, {vidrio: 0x55626a, marco: OSC});
    ventana('izq', 14.1, 14.5, y + 0.1, y + 1.3, W, {vidrio: 0x55626a, marco: OSC, grosor: 0.05});
  }
  // security bars on the lowest right-hand window
  for (let k = 0; k < 5; k++) {
    const z = 6.25 + k * 0.18;
    caja(R, R + 0.08, 4.0, 5.0, z, z + 0.03, 'metal', 0xc4c4be);
  }

  // ---------- back ----------
  rejilla(3.2, 15.6, 1.05, 1.05 + 5 * P, 4, 5, (a0, a1, y0, y1, i, j) => {
    const f = Math.round((y0 - 1.05) / P);
    if (f === 0 && a0 < 4) return;
    const ancho = a0 < 6 || a0 > 11 ? 2.2 : 1.3;
    const c = (a0 + a1) / 2, y = 1.05 + f * P;
    ventana('fondo', c - ancho / 2, c + ancho / 2, y, y + 1.4, B, {vidrio: 0x55626a, marco: OSC, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 3.9, 5.3, 0, 2.3, B, {vidrio: 0x3f494c, marco: OSC, nx: 2});

  // ---------- penthouse ----------
  const py0 = TOP, py1 = 16.25;
  caja(PX0, PX1, LOSA, py1, ZG, PZ, 'ladrillo', BR2);
  caja(PX0 - 0.05, PX1 + 0.05, py1, 16.95, 0, PZ + 0.05, 'ladrillo', BR2);
  caja(PX0 - 0.09, PX1 + 0.09, 16.95, 17.02, -0.04, PZ + 0.09, 'metal', OSC);
  techo(PX0 + 0.2, PX1 - 0.2, 0.25, PZ - 0.2, 17.04, 'concreto', GRIS);
  ventana('frente', PX0 + 0.05, D0, py0, py1, ZG, {vidrio: 0xc3c8c6, marco: MET, grosor: 0.05, nx: 2});
  for (let k = 0; k < 9; k++) {
    const y = py0 + 0.13 + k * 0.14;
    pano('frente', PX0 + 0.15, D0 - 0.1, y, y + 0.03, 0.215, 'liso', 0x9fa5a4);
  }
  caja(D0, D1 - 0.2, py0, py1, 0.15, ZG, 'metal', 0x2f3134);
  for (let k = 0; k < 3; k++) {
    caja(D0 + 0.08 + k * 0.25, D0 + 0.17 + k * 0.25, py0, py1, 0.1, 0.15, 'metal', 0x4a4c50);
  }
  ventana('frente', D1 - 0.2, PX1, py0, py1, ZG, {vidrio: 0x93a3a4, marco: MET, grosor: 0.05, nx: 2});
  ventana('der', 1, 7.6, LOSA + 0.1, py1, PX1, {vidrio: 0x5d6a6c, marco: OSC, nx: 4});
  ventana('izq', 2, 7, LOSA + 0.1, py1, PX0, {vidrio: 0x6d797b, marco: OSC, nx: 3});
  ventana('fondo', 9, 14, LOSA + 0.5, py1, PZ, {vidrio: 0x5d6a6c, marco: OSC, nx: 3});

  // ---------- pergola over the right-hand terrace ----------
  const G0 = PX1, G1 = 20.1, GZ0 = 0.05, GZ1 = 8.2;
  caja(G0, G1, 16.8, 17.02, GZ0, GZ0 + 0.12, 'metal', MET);
  caja(G0, G1, 16.8, 17.02, GZ1 - 0.12, GZ1, 'metal', MET);
  caja(G1 - 0.12, G1, 16.8, 17.02, GZ0 + 0.12, GZ1 - 0.12, 'metal', MET);
  for (let k = 1; k < 3; k++) {
    const x = G0 + k * 1.48;
    caja(x, x + 0.07, 16.78, 16.9, GZ0 + 0.12, GZ1 - 0.12, 'metal', MET);
  }
  for (let k = 0; k < 26; k++) {
    const z = 0.38 + k * 0.295;
    caja(G0, G1 - 0.12, 16.9, 16.97, z, z + 0.08, 'metal', 0x77797a);
  }
  for (const z of [GZ0, 4.1, GZ1 - 0.12]) {
    caja(G1 - 0.12, G1, LOSA, 16.8, z, z + 0.12, 'metal', MET);
  }
  // dark enclosure at the back of the terrace
  caja(17, 20, LOSA, 16.2, 8.3, 9.8, 'metal', 0x3d4040);

  // ---------- railings ----------
  baranda('frente', G0 + 0.1, G1 - 0.15, TOP, 0.12, {alto: 0.9, color: 0x9aa0a0, vidrio: 0xa9b8ba});
  baranda('der', 0.2, 9.8, TOP, R - 0.1, {alto: 0.9, color: 0x9aa0a0, vidrio: 0xa9b8ba});
  baranda('frente', L + 0.1, PX0 - 0.1, TOP, 0.12, {alto: 0.45, color: 0x8d9192, cada: 0.9});
  baranda('izq', 0.15, 11, TOP, L + 0.1, {alto: 0.9, color: 0xb4b8b8, vidrio: 0xb3c0c2});

  // ---------- chimney ----------
  caja(3.1, 3.8, LOSA, 16.7, 8.5, 9.3, 'ladrillo', BR2);
  caja(3.05, 3.85, 16.7, 16.8, 8.45, 9.35, 'concreto', 0x8f7567);
}
