export const medidas = { ancho: 8.1, fondo: 5.0, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96523f, LAD2 = 0x87483a, CON = 0xa9a49b, BLA = 0xe4e5e6, BLA2 = 0xd3d5d8;
  const VID = 0x2c363d, MAR = 0x4a4d50, TEC = 0x77756f, AZU = 0x1d3f7c;
  const X0 = 0.1, X1 = 8.0, XM = 5.2, ZB = 2.2, ZF = 4.9;

  // ---- Rear brick building ----
  // recessed ground floor core
  caja(X0, X1, 0, 2.3, ZB + 0.4, ZF, 'liso', 0xb8b3aa);
  // concrete slab band
  caja(X0, X1, 2.3, 3.0, ZB, ZF, 'concreto', CON);
  // left brick mass (taller)
  caja(X0, XM, 3.0, 5.7, ZB, ZF, 'ladrillo', LAD);
  // right mass: recessed window strip and brick band above
  caja(XM, X1, 3.0, 3.95, ZB + 0.25, ZF, 'concreto', 0x9a958c);
  caja(XM, X1, 3.95, 5.3, ZB, ZF, 'ladrillo', LAD2);

  // fine brick courses on the front
  for (let i = 1; i < 6; i++) {
    const y = 3.0 + i * 0.45;
    pano('frente', X0, XM, y, y + 0.025, ZB - 0.01, 'ladrillo', 0x7d4335);
  }
  for (let i = 1; i < 3; i++) {
    const y = 3.95 + i * 0.45;
    pano('frente', XM + 0.2, X1, y, y + 0.025, ZB - 0.01, 'ladrillo', 0x733d31);
  }

  // concrete columns
  caja(X0, X0 + 0.3, 0, 2.3, ZB, ZB + 0.4, 'concreto', CON);
  caja(XM - 0.12, XM + 0.14, 0, 5.1, ZB - 0.1, ZB + 0.4, 'concreto', 0xb5b0a7);
  caja(X1 - 0.25, X1, 0, 3.95, ZB, ZB + 0.4, 'concreto', CON);

  // ground floor glazing, left of the white volume
  ventana('frente', 0.45, 1.85, 0.1, 2.25, ZB + 0.4, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  // high window strip on the right
  rejilla(XM + 0.2, X1 - 0.3, 3.28, 3.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZB + 0.25, {vidrio: VID, marco: 0xc9c7c1, nx: 2, ny: 1, grosor: 0.05});
  }, {margenX: 0.03, margenY: 0.02});

  // parapets and copings, left roof
  techo(X0, XM, ZB, ZF, 5.71, 'concreto', TEC);
  caja(X0, XM, 5.7, 5.82, ZB, ZB + 0.18, 'concreto', 0x8d877e);
  caja(X0, XM, 5.7, 5.82, ZF - 0.18, ZF, 'concreto', 0x8d877e);
  caja(X0, X0 + 0.18, 5.7, 5.82, ZB + 0.18, ZF - 0.18, 'concreto', 0x8d877e);
  caja(XM - 0.18, XM, 5.7, 5.82, ZB + 0.18, ZF - 0.18, 'concreto', 0x8d877e);
  // right roof
  techo(XM, X1, ZB, ZF, 5.31, 'concreto', TEC);
  caja(XM, X1, 5.3, 5.42, ZB, ZB + 0.18, 'concreto', 0x8d877e);
  caja(XM, X1, 5.3, 5.42, ZF - 0.18, ZF, 'concreto', 0x8d877e);
  caja(X1 - 0.18, X1, 5.3, 5.42, ZB + 0.18, ZF - 0.18, 'concreto', 0x8d877e);
  // low rooftop unit
  caja(2.9, 4.2, 5.7, 5.95, 3.1, 4.1, 'metal', 0x6d6f70);

  // ---- White front volume ----
  const W0 = 1.95, W1 = 8.0, WH = 3.1;
  caja(W0, W1, 0, WH, 0.05, ZB, 'liso', BLA);
  techo(W0, W1, 0.05, ZB, WH + 0.01, 'concreto', 0xb9b9b6);
  // thin parapet
  caja(W0, W1, WH, WH + 0.12, 0.05, 0.17, 'liso', BLA);
  caja(W0, W0 + 0.12, WH, WH + 0.12, 0.17, ZB, 'liso', BLA);
  caja(W1 - 0.12, W1, WH, WH + 0.12, 0.17, ZB, 'liso', BLA);
  // base and panel joints
  pano('frente', W0, W1, 0, 0.18, 0.035, 'liso', 0xa9abad);
  pano('frente', XM - 0.02, XM + 0.02, 0.18, WH, 0.035, 'liso', BLA2);
  pano('izq', 0.05, ZB, 0, 0.18, W0 - 0.015, 'liso', 0xa9abad);

  // sign: blue letters on a pale panel, upper right
  caja(5.95, W1, 2.3, 3.16, -0.03, 0.05, 'liso', 0xdfe5ec);
  aviso('frente', 6.0, W1 - 0.03, 2.36, 3.11, -0.045, 'Autos Mar', {fondo: 0xdfe5ec, tinta: AZU});

  // ---- Sides ----
  ventana('izq', 2.95, 4.5, 0.9, 2.1, X0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  pano('der', ZB + 0.45, ZF, 0, 0.2, X1 + 0.012, 'concreto', 0x8f8b84);
  ventana('der', 2.9, 4.5, 3.25, 3.85, X1, {vidrio: VID, marco: 0xc9c7c1, nx: 3, ny: 1});

  // ---- Back ----
  for (const x of [X0, 2.6, XM - 0.12, X1 - 0.26]) {
    caja(x, x + 0.26, 0, 3.0, ZF, ZF + 0.05, 'concreto', CON);
  }
  ventana('fondo', 0.7, 2.3, 1.0, 2.1, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
  ventana('fondo', 3.2, 4.8, 1.0, 2.1, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
  pano('fondo', 6.0, 7.0, 0, 2.15, ZF + 0.02, 'metal', 0x5c6166);
}
