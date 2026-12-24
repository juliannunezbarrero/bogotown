export const medidas = { ancho: 18.8, fondo: 16.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5440, LAD2 = 0x79432f, CON = 0xa89f90, TEJA = 0x7d4633;
  const VID = 0x3c4a50, MAR = 0xd6d2c6, OSC = 0x3a332d;
  const X0 = 0.1, X1 = 18.7, ZF = 1.7, ZB = 16.6, ZR = 9.15, YE = 5.6, YR = 7.8, YW = 5.1;
  const s = (YR - YE) / (ZR - ZF);
  const yT = z => YE + 0.05 + (z - ZF) * s;
  const vo = { vidrio: VID, marco: MAR };

  // main volume and the two projecting front wings
  caja(X0, X1, 0, YE, ZF, ZB, 'ladrillo', LAD);
  caja(X0, 4.8, 0, YW, 0, ZF, 'ladrillo', LAD);
  caja(14.8, X1, 0, YW, 0, ZF, 'ladrillo', LAD);

  // gable ends
  for (const x of [X0, X1]) {
    cuad([x, YE, ZF], [x, YE, ZR], [x, YR, ZR], [x, (YE + YR) / 2, (ZF + ZR) / 2], 'ladrillo', LAD);
    cuad([x, YE, ZB], [x, YE, ZR], [x, YR, ZR], [x, (YE + YR) / 2, (ZB + ZR) / 2], 'ladrillo', LAD);
  }
  // sloping tops of the wing side walls
  for (const x of [X0, 4.8, 14.8, X1]) {
    cuad([x, YW, 0], [x, YW, ZF], [x, YE, ZF], [x, (YW + YE) / 2, ZF / 2], 'ladrillo', LAD);
  }

  // clay tile roof
  inclinado(0, 18.8, yT(ZF), ZF, yT(ZR), ZR, 'ladrillo', TEJA);
  inclinado(0, 18.8, yT(ZR) - (16.8 - ZR) * s, 16.8, yT(ZR), ZR, 'ladrillo', TEJA);
  inclinado(4.8, 14.8, yT(1.3), 1.3, yT(ZF), ZF, 'ladrillo', TEJA);
  inclinado(0, 4.9, yT(-0.2), -0.2, yT(ZF), ZF, 'ladrillo', TEJA);
  inclinado(14.7, 18.8, yT(-0.2), -0.2, yT(ZF), ZF, 'ladrillo', TEJA);
  caja(0, 18.8, YR - 0.03, YR + 0.14, ZR - 0.14, ZR + 0.14, 'ladrillo', LAD2);

  // eaves and gutters
  caja(4.8, 14.8, 5.36, 5.52, 1.3, ZF, 'liso', OSC);
  caja(0, 4.9, 4.93, 5.08, -0.2, 0, 'liso', OSC);
  caja(14.7, 18.8, 4.93, 5.08, -0.2, 0, 'liso', OSC);
  caja(0, 18.8, 5.42, 5.57, ZB, 16.8, 'liso', OSC);

  // chimneys
  for (const x of [5.6, 12.6]) {
    caja(x, x + 0.9, 6.6, 8.35, 10.2, 10.9, 'ladrillo', LAD2);
    caja(x - 0.08, x + 0.98, 8.35, 8.5, 10.12, 10.98, 'concreto', CON);
  }

  // concrete plinth and floor band
  const banda = (y0, y1, d) => {
    caja(X0, 4.8, y0, y1, -d, 0, 'concreto', CON);
    caja(14.8, X1, y0, y1, -d, 0, 'concreto', CON);
    caja(4.8, 14.8, y0, y1, ZF - d, ZF, 'concreto', CON);
    caja(X0, X1, y0, y1, ZB, ZB + d, 'concreto', CON);
    caja(X0 - d, X0, y0, y1, 0, ZB, 'concreto', CON);
    caja(X1, X1 + d, y0, y1, 0, ZB, 'concreto', CON);
  };
  banda(0, 0.3, 0.05);
  banda(2.62, 2.82, 0.04);

  // wing windows
  for (const [a, b] of [[1.25, 3.65], [15.55, 17.95]]) {
    ventana('frente', a, b, 0.9, 2.3, 0, { ...vo, nx: 3 });
    ventana('frente', a, b, 3.45, 4.7, 0, { ...vo, nx: 3 });
    caja(a - 0.1, b + 0.1, 0.78, 0.88, -0.1, 0, 'concreto', CON);
    caja(a - 0.1, b + 0.1, 3.33, 3.43, -0.1, 0, 'concreto', CON);
  }

  // recessed centre: two entrances with windows
  for (const [a, b] of [[5.4, 7.3], [12.3, 14.2]]) {
    ventana('frente', a, b, 0.9, 2.3, ZF, { ...vo, nx: 2 });
    caja(a - 0.1, b + 0.1, 0.78, 0.88, ZF - 0.1, ZF, 'concreto', CON);
  }
  for (const x of [8.1, 10.4]) {
    caja(x, x + 1.1, 0, 2.25, ZF - 0.07, ZF, 'liso', 0x4b3022);
    caja(x + 0.88, x + 0.96, 1, 1.15, ZF - 0.12, ZF - 0.07, 'metal', 0xb0a890);
  }
  caja(7.8, 11.8, 2.42, 2.58, 0.7, ZF, 'concreto', CON);
  caja(7.9, 11.7, 0, 0.12, 0.8, ZF, 'concreto', CON);
  rejilla(4.8, 14.8, 3.45, 4.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, { ...vo, nx: 2 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0 - 0.02, ZF - 0.1, ZF, 'concreto', CON);
  }, { margenX: 0.45, margenY: 0 });

  // sides
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    for (const z of [3.2, 8.4, 13.4]) {
      ventana(cara, z, z + 1.5, 1, 2.3, p, { ...vo, nx: 2 });
      ventana(cara, z, z + 1.5, 3.5, 4.8, p, { ...vo, nx: 2 });
    }
  }

  // back
  rejilla(X0, X1, 3.45, 4.85, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { ...vo, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  rejilla(X0, X1, 0.35, 2.35, 6, 1, (a0, a1, y0, y1, i) => {
    const puerta = i === 1 || i === 4;
    ventana('fondo', a0, a1, puerta ? y0 : 1, y1, ZB, { ...vo, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
}
