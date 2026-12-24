export const medidas = { ancho: 20.0, fondo: 20.9, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e3, W2 = 0xd6d6d5, SOF = 0xc4c3c0, MARCO = 0x5e574a, V = 0x4a4d52, VO = 0x2b2f35;
  const NEG = 0x1b1b1d, ORO = 0x7d7048, LAD = 0xa8644e;
  const ZB = 20.7;      // back face
  const ZL = 1.0;       // recessed plane of the two lower storeys
  const ZR = 4.0;       // back of the ground floor porches
  const YS = 5.35;      // underside of the projecting volume
  const YD = 16.75;     // roof deck
  const YP = 17.3;      // parapet top
  const XB = 19.6;      // right side of the set-back rear body
  const soffit = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MASSING ----------
  caja(0, 20, YS, YD, 0, 4.5, 'liso', W);
  caja(0, XB, 0, YD, 4.5, ZB, 'liso', W);
  caja(0, 20, 2.5, YS, ZL, 4.5, 'liso', W);
  caja(0, 20, 0, 2.5, ZR, 4.5, 'liso', W2);
  soffit(0, 20, YS - 0.01, 0, ZL, SOF);

  // ground floor piers and shop blocks
  caja(0, 0.4, 0, 2.5, ZL, ZR, 'liso', W);
  caja(4.8, 9.3, 0, 2.5, ZL, ZR, 'liso', W);
  caja(9.3, 10.85, 0, 2.5, 1.7, ZR, 'liso', W2);
  caja(10.85, 13.6, 0, 2.5, ZL, ZR, 'liso', W);
  caja(16.0, 20, 0, 2.5, ZL, ZR, 'liso', W);
  soffit(0.4, 4.8, 2.49, ZL, ZR, SOF);
  soffit(9.3, 10.85, 2.49, ZL, 1.7, SOF);
  soffit(13.6, 16.0, 2.49, ZL, ZR, SOF);
  // tiled porch floors
  caja(0.4, 4.8, 0, 0.12, ZL, ZR, 'ladrillo', LAD);
  caja(9.3, 10.85, 0, 0.12, ZL, 1.7, 'liso', 0x8d8a84);
  caja(13.6, 16.0, 0, 0.12, ZL, ZR, 'ladrillo', LAD);
  // plinth
  caja(4.8, 9.3, 0, 0.1, ZL - 0.04, ZL, 'liso', 0x9a9894);
  caja(10.85, 13.6, 0, 0.1, ZL - 0.04, ZL, 'liso', 0x9a9894);
  caja(16.0, 20, 0, 0.1, ZL - 0.04, ZL, 'liso', 0x9a9894);

  // ---------- FOUR PROJECTING UPPER STOREYS ----------
  const cols = [[0.95, 2.7, 2], [2.87, 5.3, 3], [5.45, 10.75, 6], [10.92, 16.1, 5], [16.27, 18.3, 2]];
  const tonos = [
    [0x50565b, 0x454a4d, 0x59605f, 0x3c4046, 0x343a40],
    [0x4b4c50, 0x4b4d51, 0x55575a, 0x5a5654, 0x6a605c],
    [0x87929a, 0x5c5d62, 0x64666b, 0x4c4b4f, 0x504d50],
    [0x66625f, 0x5d5b5b, 0x57565a, 0x5b5654, 0x56565b]
  ];
  for (let f = 0; f < 4; f++) {
    const y0 = 6.45 + f * 2.75, y1 = y0 + 1.48;
    for (let c = 0; c < cols.length; c++) {
      const w = cols[c];
      ventana('frente', w[0], w[1], y0, y1, 0, { vidrio: tonos[f][c], marco: MARCO, nx: w[2], ny: 1, grosor: 0.06, saliente: 0.05 });
      caja(w[0] - 0.04, w[1] + 0.04, y0 - 0.06, y0, -0.06, 0, 'liso', W2);
    }
  }
  // thin joint / cable running down the facade
  caja(5.355, 5.385, YS, YP, -0.02, 0, 'liso', 0xb5b4b1);

  // for sale / to let posters
  const PAP = 0xe3dfda, ROJ = 0xb4685f;
  aviso('frente', 7.24, 8.06, 7.2, 7.75, -0.07, 'SE VENDE O', { fondo: PAP, tinta: 0x333333 });
  aviso('frente', 7.24, 8.06, 6.65, 7.2, -0.07, 'SE ARRIENDA', { fondo: PAP, tinta: 0x333333 });
  aviso('frente', 7.3, 8.02, 12.75, 13.3, -0.07, 'SE VENDE', { fondo: PAP, tinta: ROJ });
  aviso('frente', 7.3, 8.02, 12.2, 12.75, -0.07, 'SE ARRIENDA', { fondo: PAP, tinta: ROJ });
  aviso('frente', 13.05, 13.9, 12.45, 13.05, -0.07, 'SE VENDE', { fondo: PAP, tinta: ROJ });
  aviso('frente', 14.15, 14.95, 12.4, 12.95, -0.07, 'SE ARRIENDA', { fondo: PAP, tinta: ROJ });
  aviso('frente', 17.4, 18.15, 12.45, 13.0, -0.07, 'SE VENDE', { fondo: PAP, tinta: ROJ });

  // ---------- SECOND STOREY (recessed) ----------
  const seg = [[0.45, 2.8, 3], [2.93, 4.96, 3], [5.47, 8.9, 4], [9.2, 10.58, 2], [10.68, 13.2, 3], [13.36, 15.6, 3], [15.74, 19.3, 4]];
  for (const w of seg) {
    ventana('frente', w[0], w[1], 3.8, 5.08, ZL, { vidrio: VO, marco: MARCO, nx: w[2], ny: 1, grosor: 0.06 });
  }
  aviso('frente', 1.05, 2.1, 3.88, 4.7, 0.93, 'CONSULTORIO', { fondo: 0x7f7596, tinta: 0xe8e4ee });
  // Studio Pmu poster
  pano('frente', 10.76, 11.32, 3.86, 5.02, 0.93, 'liso', 0xb99c94);
  pano('frente', 12.55, 13.12, 3.86, 5.02, 0.93, 'liso', 0xc6707c);
  aviso('frente', 11.32, 12.55, 4.62, 5.02, 0.93, 'Diseño de Cejas', { fondo: 0x2c2624, tinta: 0xe6dccf });
  aviso('frente', 11.32, 12.55, 4.2, 4.62, 0.93, 'Studio Pmu', { fondo: 0x2c2624, tinta: 0xf0e6da });
  aviso('frente', 11.32, 12.55, 3.86, 4.2, 0.93, 'Laminado de Cejas', { fondo: 0x2c2624, tinta: 0xe6dccf });

  // ---------- GROUND FLOOR ----------
  // left porch: hairdresser's glazing and dark door
  ventana('frente', 1.5, 3.75, 0.12, 2.42, ZR, { vidrio: VO, marco: 0x8b8b88, nx: 3, ny: 1 });
  caja(3.8, 4.75, 0.12, 2.45, ZR - 0.08, ZR, 'liso', NEG);
  aviso('frente', 1.75, 3.45, 1.15, 1.5, ZR - 0.07, 'PELUQUERIA', { fondo: 0x25282c, tinta: 0xd8d8d8 });
  aviso('frente', 3.9, 4.65, 1.5, 1.95, ZR - 0.1, 'HORARIO', { fondo: NEG, tinta: 0xa9a9a9 });

  // Natalia Blanco
  ventana('frente', 5.12, 7.4, 0.5, 2.45, ZL, { vidrio: 0x2d2728, marco: 0x7a7365, nx: 2, ny: 1 });
  caja(5.15, 7.35, 2.6, 3.12, 0.9, ZL, 'liso', NEG);
  aviso('frente', 5.15, 7.35, 2.6, 3.12, 0.89, 'NATALIA BLANCO', { fondo: NEG, tinta: 0xeeeeee });
  caja(8.42, 8.48, 2.15, 2.45, 0.93, ZL, 'metal', 0x333333);

  // main entrance
  ventana('frente', 9.34, 10.1, 0.12, 2.45, 1.7, { vidrio: 0x5d6260, marco: 0x77766f, nx: 1, ny: 1 });
  ventana('frente', 10.1, 10.82, 0.12, 2.45, 1.7, { vidrio: 0x727a77, marco: 0x77766f, nx: 1, ny: 1 });
  aviso('frente', 9.1, 10.75, 3.38, 3.7, 0.97, 'CENTRO', { fondo: W, tinta: ORO });
  aviso('frente', 8.95, 10.9, 3.0, 3.34, 0.97, 'COUNTRY', { fondo: W, tinta: ORO });
  aviso('frente', 9.05, 10.95, 2.68, 2.93, 0.97, 'CRA. 14 N° 83-26/32', { fondo: W, tinta: 0x6b6350 });

  // multi-brand shop with heart border
  ventana('frente', 10.98, 13.45, 0.45, 2.47, ZL, { vidrio: 0x25272b, marco: 0x3a3937, nx: 2, ny: 1 });
  const corazon = (x, y) => {
    pano('frente', x - 0.1, x + 0.1, y - 0.085, y + 0.085, 0.93, 'liso', 0xeadfe0);
    pano('frente', x - 0.05, x + 0.05, y - 0.04, y + 0.045, 0.92, 'liso', 0xd0566f);
  };
  for (let i = 0; i < 8; i++) {
    corazon(11.17, 0.63 + i * 0.235);
    corazon(13.26, 0.63 + i * 0.235);
  }
  for (let i = 1; i < 8; i++) corazon(11.17 + i * 0.261, 0.63);
  aviso('frente', 11.15, 11.95, 2.98, 3.16, 0.97, 'MOREZON', { fondo: W, tinta: 0x222222 });
  aviso('frente', 12.15, 13.2, 2.98, 3.16, 0.97, 'SELVA', { fondo: W, tinta: 0x222222 });
  aviso('frente', 11.1, 12.05, 2.67, 2.88, 0.97, 'BeMonocromo', { fondo: W, tinta: 0x333333 });
  aviso('frente', 12.3, 13.1, 2.67, 2.88, 0.97, 'INFINITA', { fondo: W, tinta: 0x222222 });

  // right porch
  ventana('frente', 13.75, 14.7, 0.12, 2.42, ZR, { vidrio: 0x3a3d40, marco: 0x55514a, nx: 1, ny: 1 });
  caja(14.8, 15.85, 0.12, 2.42, ZR - 0.08, ZR, 'liso', 0x2a2523);
  caja(15.88, 16.0, 0.12, 2.5, ZL + 0.1, ZL + 0.3, 'liso', 0xd9772f);

  // food shop at the right end
  ventana('frente', 16.15, 19.6, 0.45, 2.47, ZL, { vidrio: 0x2a2020, marco: 0x4a4038, nx: 3, ny: 1 });
  aviso('frente', 16.3, 18.6, 1.65, 2.3, 0.93, 'La Pars', { fondo: 0x3a2420, tinta: 0xe0b45a });
  pano('frente', 16.4, 17.15, 0.55, 1.25, 0.93, 'liso', 0xcfa64c);
  pano('frente', 17.6, 18.5, 0.55, 0.95, 0.93, 'liso', 0xb4472f);

  // small wall cameras
  caja(4.86, 4.98, 2.62, 2.74, 0.8, ZL, 'metal', 0xb5b5b5);
  caja(13.5, 13.62, 2.68, 2.8, 0.8, ZL, 'metal', 0xb5b5b5);

  // ---------- BACK ----------
  const atras = [[16.9, 18.9, 2], [14.3, 16.0, 2], [9.6, 13.4, 4], [5.0, 9.0, 4], [3.0, 4.7, 2], [0.6, 2.4, 2]];
  for (let f = 0; f < 5; f++) {
    const y0 = 3.75 + f * 2.75;
    for (const w of atras) {
      ventana('fondo', w[0], w[1], y0, y0 + 1.4, ZB, { vidrio: f % 2 ? V : 0x3b3e43, marco: MARCO, nx: w[2], ny: 1, grosor: 0.06, saliente: 0.05 });
    }
  }
  ventana('fondo', 5.0, 9.0, 1.0, 2.4, ZB, { vidrio: VO, marco: MARCO, nx: 4, ny: 1, saliente: 0.05 });
  ventana('fondo', 9.6, 13.4, 1.0, 2.4, ZB, { vidrio: VO, marco: MARCO, nx: 4, ny: 1, saliente: 0.05 });
  caja(14.6, 15.7, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x55585a);

  // ---------- ROOF ----------
  techo(0.2, XB - 0.2, 0.2, ZB - 0.2, YD + 0.02, 'concreto', 0x9b9892);
  caja(0, 20, YD, YP, 0, 0.25, 'liso', W);
  caja(0, 0.25, YD, YP, 0.25, ZB, 'liso', W);
  caja(19.75, 20, YD, YP, 0.25, 4.5, 'liso', W);
  caja(XB - 0.25, 20, YD, YP, 4.3, 4.5, 'liso', W);
  caja(XB - 0.25, XB, YD, YP - 0.1, 4.5, ZB, 'liso', W);
  caja(0.25, XB - 0.25, YD, YP - 0.1, ZB - 0.25, ZB, 'liso', W);
  // dark flashing on the rear right party wall
  caja(XB - 0.28, XB + 0.05, YP - 0.1, YP, 4.5, ZB, 'metal', 0x4b4845);
  // roof railing
  const RB = { alto: 0.65, color: 0x777a7c, cada: 1.6 };
  baranda('frente', 0.1, 19.9, YP, 0.12, RB);
  baranda('izq', 0.12, 4.4, YP, 0.12, RB);
  baranda('der', 0.12, 4.4, YP, 19.88, RB);

  // stair / tank house with antennas
  caja(9.8, 13.4, YD, 18.9, 13.5, 17.5, 'liso', W2);
  caja(9.65, 13.55, 18.9, 19.05, 13.35, 17.65, 'concreto', 0xa5a29c);
  caja(10.6, 12.2, 19.05, 19.6, 14.4, 16.4, 'liso', W2);
  ventana('fondo', 10.6, 12.4, 17.6, 18.4, 17.5, { vidrio: V, marco: MARCO, nx: 2, ny: 1 });
  caja(12.7, 13.3, YD, 18.7, 13.44, 13.5, 'metal', 0x6b6e70);
  caja(10.9, 10.95, 19.6, 21.0, 15.2, 15.25, 'metal', 0x6d6d6d);
  caja(10.5, 11.35, 20.6, 20.64, 15.2, 15.25, 'metal', 0x6d6d6d);
  caja(10.6, 11.25, 20.25, 20.29, 15.2, 15.25, 'metal', 0x6d6d6d);
  caja(11.8, 11.85, 19.6, 20.7, 15.8, 15.85, 'metal', 0x6d6d6d);
  caja(11.5, 12.15, 20.4, 20.44, 15.8, 15.85, 'metal', 0x6d6d6d);
  caja(12.9, 12.95, 19.05, 19.7, 16.6, 16.65, 'metal', 0x6d6d6d);
  cuad([12.6, 19.45, 16.7], [13.25, 19.45, 16.7], [13.25, 20.0, 16.5], [12.6, 20.0, 16.5], 'metal', 0xb8b8b6);
}
