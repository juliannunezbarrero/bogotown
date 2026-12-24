export const medidas = { ancho: 9.8, fondo: 22.3, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xd9a536, AM2 = 0xc79330, TEJA = 0xa65a3c, TEJA2 = 0x8a4630;
  const BL = 0xe9e7df, VID = 0x6f8794, MAR = 0x5f4439, MAR2 = 0x49342c;
  const LAD = 0x8f5a45, GRIS = 0x8d8980;
  const X0 = 1.3, X1 = 9.7, ZF = 0.15, ZM = 13, ZB = 22.1;
  const E = 4.95, R = 6.95, ZR = 6.5;

  // main volumes
  caja(X0, X1, 0, E, ZF, ZM, 'liso', AM);
  caja(0.2, X0, 0, 3.3, 7.0, 15.6, 'liso', AM);
  caja(X0, X1, 0, 3.2, ZM, ZB, 'liso', AM);

  // plinths
  caja(X0 - 0.05, 6.35, 0, 0.45, ZF - 0.06, ZF, 'ladrillo', LAD);
  caja(X0 - 0.06, X0, 0, 0.45, ZF, 7.0, 'ladrillo', LAD);
  caja(0.13, 0.2, 0, 0.45, 7.0, 15.6, 'ladrillo', LAD);

  // front tiled gable roof, ridge parallel to the street
  const rx0 = 1.05, rx1 = 9.78, ze = -0.45, zb = 13.45;
  caja(rx0, rx1, E - 0.12, E, ze, zb, 'liso', 0x6b4a35);
  inclinado(rx0, rx1, E, ze, R, ZR, 'liso', TEJA);
  cuad([rx0, E, zb], [rx1, E, zb], [rx1, R, ZR], [rx0, R, ZR], 'liso', TEJA);
  for (const x of [X0, X1]) {
    cuad([x, E, ze + 0.05], [x, E, zb - 0.05], [x, R - 0.03, ZR + 0.03], [x, R - 0.03, ZR - 0.03], 'liso', AM);
  }
  const n = 30, paso = (rx1 - rx0) / n;
  for (let i = 0; i < n; i++) {
    const a = rx0 + i * paso, b = a + paso * 0.45;
    cuad([a, E + 0.04, ze], [b, E + 0.04, ze], [b, R + 0.04, ZR], [a, R + 0.04, ZR], 'liso', TEJA2);
    cuad([a, E + 0.04, zb], [b, E + 0.04, zb], [b, R + 0.04, ZR], [a, R + 0.04, ZR], 'liso', TEJA2);
    caja(a, b, E - 0.04, E + 0.05, ze - 0.04, ze + 0.03, 'liso', TEJA);
  }
  caja(rx0, rx1, R - 0.08, R + 0.1, ZR - 0.13, ZR + 0.13, 'liso', TEJA2);

  // chimney
  caja(7.9, 8.6, 5.5, 7.5, 8.2, 8.9, 'liso', AM2);
  caja(7.8, 8.7, 7.5, 7.65, 8.1, 9.0, 'concreto', GRIS);

  // left annex, lean-to tiled roof
  caja(0.05, X0, 3.2, 3.3, 6.85, 15.75, 'liso', 0x6b4a35);
  cuad([0.05, 3.3, 6.85], [0.05, 3.3, 15.75], [X0, 3.8, 15.75], [X0, 3.8, 6.85], 'liso', TEJA);
  cuad([0.05, 3.3, 6.85], [X0, 3.3, 6.85], [X0, 3.8, 6.85], [0.06, 3.31, 6.85], 'liso', AM);
  cuad([0.05, 3.3, 15.75], [X0, 3.3, 15.75], [X0, 3.8, 15.75], [0.06, 3.31, 15.75], 'liso', AM);
  cuad([X0, 3.2, 13], [X0, 3.2, 15.75], [X0, 3.8, 15.75], [X0, 3.8, 13], 'liso', AM);
  for (let i = 0; i < 22; i++) {
    const z = 6.9 + i * 0.4;
    cuad([0.05, 3.33, z], [0.05, 3.33, z + 0.18], [X0, 3.83, z + 0.18], [X0, 3.83, z], 'liso', TEJA2);
  }

  // rear flat roof with parapet
  techo(X0, X1, ZM, ZB, 3.22, 'concreto', GRIS);
  caja(X0, X0 + 0.15, 3.2, 3.65, ZM, ZB, 'liso', AM2);
  caja(X1 - 0.15, X1, 3.2, 3.65, ZM, ZB, 'liso', AM2);
  caja(X0, X1, 3.2, 3.65, ZB - 0.15, ZB, 'liso', AM2);

  // main facade, ground floor: brown garage door
  caja(6.4, 9.5, 0, 2.6, ZF - 0.05, ZF, 'liso', BL);
  caja(6.52, 9.38, 0, 2.48, ZF - 0.09, ZF - 0.05, 'metal', MAR);
  for (let i = 0; i <= 14; i++) {
    const x = 6.54 + i * 0.2;
    caja(x, x + 0.04, 0.03, 2.45, ZF - 0.12, ZF - 0.09, 'metal', MAR2);
  }
  caja(6.52, 9.38, 1.2, 1.27, ZF - 0.13, ZF - 0.09, 'metal', MAR2);

  // entrance door
  caja(4.85, 5.95, 0, 2.4, ZF - 0.09, ZF, 'liso', BL);
  caja(4.95, 5.85, 0.05, 2.3, ZF - 0.13, ZF - 0.09, 'liso', MAR);
  ventana('frente', 5.15, 5.65, 1.3, 2.1, ZF - 0.13, {vidrio: VID, marco: BL, grosor: 0.05, saliente: 0.03});

  // shop window with coloured mural panels below
  ventana('frente', 1.8, 4.4, 1.05, 2.45, ZF, {vidrio: VID, marco: BL, nx: 4, ny: 2});
  const mural = [0x3f86b8, 0xe8e2d2, 0xc8463a, 0x5aa0c8, 0x6c9a4a, 0xe3bb3f];
  for (let i = 0; i < 6; i++) {
    const a = 1.8 + i * 2.6 / 6;
    pano('frente', a, a + 2.6 / 6, 0.5, 1.0, ZF - 0.03, 'liso', mural[i]);
  }

  // upper floor windows
  for (const [a, b, k] of [[1.9, 4.5, 4], [5.3, 6.5, 2], [7.0, 9.1, 3]]) {
    ventana('frente', a, b, 3.2, 4.45, ZF, {vidrio: VID, marco: BL, nx: k, ny: 2});
    caja(a - 0.08, b + 0.08, 3.08, 3.18, ZF - 0.14, ZF, 'liso', BL);
  }

  // left side: largely blank yellow wall with small windows
  ventana('izq', 2.2, 3.6, 3.2, 4.4, X0, {vidrio: VID, marco: BL, nx: 2, ny: 2});
  ventana('izq', 4.9, 5.9, 1.1, 2.3, X0, {vidrio: VID, marco: BL, nx: 2});
  ventana('izq', 8.3, 9.7, 1.1, 2.3, 0.2, {vidrio: VID, marco: BL, nx: 2, ny: 2});
  ventana('izq', 12.2, 13.6, 1.1, 2.3, 0.2, {vidrio: VID, marco: BL, nx: 2, ny: 2});
  ventana('izq', 18, 19.4, 1.1, 2.3, X0, {vidrio: VID, marco: BL, nx: 2, ny: 2});

  // back
  ventana('fondo', 2.2, 4.2, 1.0, 2.4, ZB, {vidrio: VID, marco: BL, nx: 3});
  ventana('fondo', 6.8, 8.8, 1.0, 2.4, ZB, {vidrio: VID, marco: BL, nx: 3});
  caja(5.0, 5.95, 0, 2.2, ZB, ZB + 0.05, 'liso', MAR);
  ventana('fondo', 2.4, 4.2, 3.75, 4.6, ZM, {vidrio: VID, marco: BL, nx: 2});
  ventana('fondo', 6.8, 8.6, 3.75, 4.6, ZM, {vidrio: VID, marco: BL, nx: 2});
}
