export const medidas = { ancho: 16.6, fondo: 23.3, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, BR2 = 0x9a5638, BL = 0xdcdcd8, BL2 = 0xc9c9c5, BEI = 0xc9b994;
  const VI = 0x4a555c, MA = 0x3a3b3c, GR = 0x8d8c88, OS = 0x4b3a31;
  const Y0 = 2.9, H = 2.75, N = 4, TOP = 14.7, ZB = 23.0, XR = 16.55;

  // ---- main volumes ----
  caja(1.9, XR, 0, Y0, 0.5, ZB, 'liso', BL2);            // recessed ground floor
  caja(0.7, XR, Y0 - 0.15, 14.2, 0.4, ZB, 'liso', BL);   // upper storeys
  cuad([0.3, Y0 - 0.16, 0.4], [1.95, Y0 - 0.16, 0.4], [1.95, Y0 - 0.16, ZB], [0.3, Y0 - 0.16, ZB], 'liso', BL2);
  techo(0.7, XR, 0.4, ZB, 14.23, 'concreto', GR);

  // ---- main facade ----
  const pilF = [
    [0, 2.7, 14.95, BR], [5.4, 6.1, 14.8, BR], [7.9, 9.7, 16.0, BR],
    [15.0, 15.7, 14.8, BR], [15.7, 16.6, 15.4, BEI]
  ];
  for (const [a, b, h, c] of pilF) {
    caja(a, b, 0, h, -0.2, 0.75, c === BEI ? 'concreto' : 'ladrillo', c);
  }
  // chimney body and caps
  caja(7.9, 9.7, 14.1, 16.0, 0.7, 1.7, 'ladrillo', BR);
  caja(7.82, 9.78, 16.0, 16.2, -0.28, 1.78, 'concreto', OS);
  caja(15.7, 16.6, 14.1, 15.4, 0.7, 1.9, 'concreto', BEI);
  caja(15.62, 16.6, 15.4, 15.58, -0.28, 1.98, 'concreto', OS);

  const vanosF = [[2.7, 5.4, 3], [6.1, 7.9, 2], [9.7, 12.3, 2], [12.4, 15.0, 2]];
  const bandasF = [[2.7, 5.4], [6.1, 7.9], [9.7, 15.0]];
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    for (const [a, b] of bandasF) {
      caja(a, b, y - 0.15, y + 1.2, 0, 0.45, 'liso', BL);
      pano('frente', a, b, y - 0.15, y - 0.08, -0.01, 'liso', BL2);
    }
    for (const [a, b, n] of vanosF) {
      ventana('frente', a + 0.05, b - 0.05, y + 1.2, y + H - 0.15, 0.39, {vidrio: VI, marco: MA, nx: n, saliente: 0.05});
    }
    caja(12.3, 12.4, y + 1.2, y + H - 0.15, 0.1, 0.45, 'liso', BL);
  }
  for (const [a, b] of bandasF) {
    caja(a, b, Y0 + N * H - 0.15, TOP, 0, 0.6, 'liso', BL);
    cuad([a, Y0 + N * H - 0.16, 0], [b, Y0 + N * H - 0.16, 0], [b, Y0 + N * H - 0.16, 0.42], [a, Y0 + N * H - 0.16, 0.42], 'liso', BL2);
    // ground floor: brick planter wall below glazing
    caja(a, b, 0, 0.85, -0.05, 0.55, 'ladrillo', BR2);
  }
  for (const [a, b, n] of vanosF) {
    ventana('frente', a + 0.1, b - 0.1, 0.95, 2.6, 0.49, {vidrio: VI, marco: MA, nx: n});
  }

  // ---- left facade: white bays between tall brick piers ----
  const pilL = [[5.0, 6.8, 14.95], [10.3, 11.8, 14.95], [15.4, 17.6, 15.7]];
  for (const [a, b, h] of pilL) caja(0, 0.95, 0, h, a, b, 'ladrillo', BR);
  caja(0.9, 1.6, 14.1, 15.7, 15.4, 17.6, 'ladrillo', BR);
  caja(0, 1.68, 15.7, 15.9, 15.32, 17.68, 'concreto', OS);

  const vanosL = [[0.75, 5.0, 3], [6.8, 10.3, 2], [11.8, 15.4, 2], [17.6, ZB, 3]];
  for (const [a, b, n] of vanosL) {
    for (let f = 0; f < N; f++) {
      const y = Y0 + f * H;
      caja(0.25, 0.75, y - 0.15, y + 1.2, a, b, 'liso', BL);
      ventana('izq', a + 0.12, b - 0.12, y + 1.2, y + H - 0.15, 0.69, {vidrio: VI, marco: MA, nx: n, saliente: 0.05});
    }
    caja(0.25, 0.95, Y0 + N * H - 0.15, TOP, a, b, 'liso', BL);
    cuad([0.25, Y0 + N * H - 0.16, a], [0.72, Y0 + N * H - 0.16, a], [0.72, Y0 + N * H - 0.16, b], [0.25, Y0 + N * H - 0.16, b], 'liso', BL2);
  }
  // white columns of the recessed ground floor
  for (const z of [2.7, 8.4, 13.5, 20.2, 22.7]) caja(0.3, 0.6, 0, Y0 - 0.14, z, z + 0.3, 'liso', BL);
  // ground floor glazing and entrance
  ventana('izq', 1.0, 4.8, 0.9, 2.55, 1.89, {vidrio: VI, marco: MA, nx: 3});
  ventana('izq', 7.2, 10.0, 0.45, 2.6, 1.89, {vidrio: 0x35404a, marco: 0x2b2b2b, nx: 3});
  ventana('izq', 12.1, 15.1, 0.9, 2.55, 1.89, {vidrio: VI, marco: MA, nx: 2});
  ventana('izq', 18.0, 22.4, 0.9, 2.55, 1.89, {vidrio: VI, marco: MA, nx: 3});
  // entrance steps
  caja(0.95, 1.95, 0, 0.45, 6.8, 10.3, 'concreto', GR);
  caja(0.65, 0.95, 0, 0.3, 6.8, 10.3, 'concreto', GR);
  caja(0.35, 0.65, 0, 0.15, 6.8, 10.3, 'concreto', GR);
  baranda('izq', 6.85, 8.0, 0.45, 1.0, {alto: 0.9, color: 0x2b2b2b, cada: 0.2});
  // brick planters
  for (const [a, b] of [[0.75, 5.0], [11.8, 15.4], [17.6, ZB]]) {
    caja(0.05, 0.3, 0, 0.8, a, b, 'ladrillo', BR2);
    caja(0.28, 1.0, 0, 0.65, a, b, 'liso', 0x55702f);
  }

  // ---- right side: blank brick party wall ----
  pano('der', 0.75, ZB, 0, 14.2, 16.57, 'ladrillo', BR2);
  caja(16.3, 16.58, 14.1, TOP, 1.9, ZB, 'ladrillo', BR2);

  // ---- back ----
  pano('fondo', 1.9, XR, 0, 2.75, 23.02, 'ladrillo', BR2);
  pano('fondo', 0.7, XR, 2.75, 14.2, 23.02, 'ladrillo', BR2);
  caja(0.7, 16.58, 14.1, TOP, 22.75, 23.08, 'liso', BL);
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    pano('fondo', 0.7, XR, y - 0.15, y + 0.1, 23.04, 'liso', BL);
    rejilla(1.6, 15.8, y + 1.1, y + 2.45, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.05, {vidrio: VI, marco: MA, nx: 2});
    }, {margenX: 0.6, margenY: 0});
  }
  rejilla(2.4, 15.8, 0.95, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.05, {vidrio: VI, marco: MA, nx: 2});
  }, {margenX: 0.6, margenY: 0});

  // ---- roof: set-back white penthouse, tank room, antennas ----
  caja(2.6, 7.2, 14.2, 15.75, 3.2, 9.5, 'liso', BL);
  caja(2.5, 7.3, 15.75, 15.88, 3.1, 9.6, 'concreto', BL2);
  ventana('frente', 3.2, 6.6, 14.75, 15.5, 3.19, {vidrio: VI, marco: MA, nx: 4});
  caja(9.5, 13.0, 14.2, 15.6, 12.5, 17.0, 'ladrillo', BR2);
  caja(9.4, 13.1, 15.6, 15.72, 12.4, 17.1, 'concreto', GR);
  // antennas standing on the penthouse
  caja(5.9, 5.95, 15.85, 17.6, 4.0, 4.05, 'metal', 0x777777);
  caja(5.5, 6.35, 17.1, 17.14, 4.0, 4.05, 'metal', 0x777777);
  caja(5.65, 6.2, 16.75, 16.79, 4.0, 4.05, 'metal', 0x777777);
  caja(3.1, 3.14, 15.85, 17.0, 4.4, 4.44, 'metal', 0x777777);
  // satellite dish
  caja(6.75, 6.81, 15.85, 16.35, 4.0, 4.06, 'metal', 0x555555);
  cuad([6.45, 16.25, 3.95], [6.85, 16.1, 3.95], [7.1, 16.5, 4.08], [6.7, 16.65, 4.08], 'metal', 0x2f4a63);
}
