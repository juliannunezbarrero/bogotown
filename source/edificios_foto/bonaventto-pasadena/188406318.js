export const medidas = { ancho: 8.7, fondo: 12.9, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe0e4, BLANCO2 = 0xd2d4da, NEGRO = 0x2a2526, ZOCALO = 0xb4b3b5;
  const VID = 0x46525c, JUNTA = 0x633427, PISO = 0xa4553f;
  const TEJAS = [0xb0623f, 0xa65639, 0xbb6d48, 0x98503a, 0xb5653f, 0x8c4a38, 0xc07650];

  // main gable
  const XL = 4.75, XR = 8.6, XC = 6.68, CUM = 7.3, K = 2.02, AL = 3.4;
  const ZF = 0.1, ZB = 12.8;
  const yMain = x => CUM - Math.abs(x - XC) * K;
  // side wing, with its ridge parallel to the street
  const ZC = 8.85, CUM2 = 5.6, K2 = 0.582, AL2 = 3.3;
  const yAla = z => CUM2 - Math.abs(z - ZC) * K2;

  const tri = (a, b, c, m, col) =>
    cuad([(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2], b, c, a, m, col);

  // tiled slope: a,b = eave ; d,c = ridge
  function faldon(a, b, c, d, nu, nv){
    cuad(a, b, c, d, 'liso', JUNTA);
    const P = (u, v) => [0, 1, 2].map(i =>
      (a[i]*(1-u) + b[i]*u)*(1-v) + (d[i]*(1-u) + c[i]*u)*v + (i === 1 ? 0.05 : 0));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++){
      const u0 = (i + 0.08)/nu, u1 = (i + 0.92)/nu;
      const v0 = (j + 0.05)/nv, v1 = (j + 0.93)/nv;
      cuad(P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1), 'liso',
        TEJAS[(i*5 + j*3 + ((i*j) % 4)) % TEJAS.length]);
    }
  }

  // ---------- main volume ----------
  caja(XL, XR, 0, AL, ZF, ZB, 'concreto', BLANCO);
  tri([XL, AL, ZF], [XR, AL, ZF], [XC, CUM, ZF], 'concreto', BLANCO);
  tri([XL, AL, ZB], [XR, AL, ZB], [XC, CUM, ZB], 'concreto', BLANCO2);
  caja(XL, XR, 0, 0.3, ZF - 0.03, ZF + 0.05, 'concreto', ZOCALO);

  const RF = -0.25, RB = 12.88, EL = 4.45, ER = 8.69;
  faldon([EL, yMain(EL), RF], [EL, yMain(EL), RB], [XC, CUM, RB], [XC, CUM, RF], 42, 11);
  faldon([ER, yMain(ER), RF], [ER, yMain(ER), RB], [XC, CUM, RB], [XC, CUM, RF], 42, 8);
  caja(XC - 0.09, XC + 0.09, CUM - 0.08, CUM + 0.12, RF, RB, 'liso', 0x9c523a);

  // dark timber verges and eaves
  for (const z of [RF - 0.01, RB + 0.01]){
    for (const e of [EL, ER]){
      cuad([e, yMain(e) + 0.05, z], [XC, CUM + 0.05, z],
           [XC, CUM - 0.38, z], [e, yMain(e) - 0.3, z], 'liso', NEGRO);
    }
  }
  for (const e of [EL, ER]){
    cuad([e, yMain(e) - 0.3, RF], [XC, CUM - 0.38, RF],
         [XC, CUM - 0.38, ZF], [e, yMain(e) - 0.3, ZF], 'liso', NEGRO);
  }
  caja(EL, EL + 0.07, yMain(EL) - 0.12, yMain(EL) + 0.05, RF, 4.9, 'liso', NEGRO);
  caja(EL, XL + 0.02, yMain(EL) - 0.12, yMain(EL) - 0.07, RF + 0.02, 4.9, 'liso', 0x4a3a34);

  // tie beam across the gable
  caja(XC - 0.94, XC + 0.94, 5.27, 5.47, ZF - 0.12, ZF + 0.02, 'liso', NEGRO);

  // front windows
  ventana('frente', 5.8, 7.5, 3.85, 5.02, ZF, {vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 4, ny: 2});
  ventana('frente', 5.75, 7.9, 1.3, 2.95, ZF, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.1, nx: 4, ny: 3});
  caja(5.68, 7.97, 1.2, 1.3, ZF - 0.14, ZF + 0.02, 'liso', NEGRO);
  caja(5.74, 7.56, 3.76, 3.85, ZF - 0.12, ZF + 0.02, 'liso', NEGRO);
  pano('frente', 5.0, 5.28, 2.1, 2.26, ZF - 0.015, 'liso', 0x35363c);

  // ---------- recessed side wing ----------
  const X0 = 0.15, X1 = 1.65, ZA = 4.9, ZM = 9.7;
  caja(X0, XL, 0, AL2, ZA, ZM, 'concreto', BLANCO);
  caja(X1, XL, 0, AL2, ZM, ZB, 'concreto', BLANCO2);
  tri([X0, AL2, ZA], [X0, AL2, ZC], [X0, CUM2, ZC], 'concreto', BLANCO2);
  cuad([X0, AL2, ZC], [X0, AL2, ZM], [X0, yAla(ZM), ZM], [X0, CUM2, ZC], 'concreto', BLANCO2);
  cuad([X0, AL2, ZM], [X1, AL2, ZM], [X1, yAla(ZM), ZM], [X0, yAla(ZM), ZM], 'concreto', BLANCO2);
  tri([X1, AL2, ZM], [X1, AL2, ZB], [X1, yAla(ZM), ZM], 'concreto', BLANCO2);

  const xEnc = y => XC - (CUM - y)/K;
  const ZE = 4.82, XA = 0.1;
  faldon([XA, yAla(ZE), ZE], [xEnc(yAla(ZE)), yAla(ZE), ZE],
         [xEnc(CUM2), CUM2, ZC], [XA, CUM2, ZC], 17, 9);
  faldon([X1 - 0.05, yAla(RB), RB], [xEnc(yAla(RB)), yAla(RB), RB],
         [xEnc(CUM2), CUM2, ZC], [X1 - 0.05, CUM2, ZC], 12, 8);
  faldon([XA, yAla(ZM), ZM], [X1 - 0.05, yAla(ZM), ZM],
         [X1 - 0.05, CUM2, ZC], [XA, CUM2, ZC], 5, 2);
  caja(XA, xEnc(CUM2), CUM2 - 0.08, CUM2 + 0.11, ZC - 0.09, ZC + 0.09, 'liso', 0x9c523a);
  caja(XA, XL, yAla(ZE) - 0.14, yAla(ZE) + 0.03, ZE - 0.02, ZA + 0.02, 'liso', NEGRO);

  // entrance door and wing window
  caja(3.05, 4.1, 0.12, 2.4, ZA - 0.06, ZA + 0.02, 'liso', NEGRO);
  pano('frente', 3.13, 4.02, 0.14, 2.32, ZA - 0.07, 'liso', 0x3d2c26);
  rejilla(3.18, 3.97, 0.3, 2.25, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, ZA - 0.08, j === 2 ? 'vidrio' : 'liso', j === 2 ? VID : 0x4d3830);
  }, {margenX: 0.05, margenY: 0.06});
  ventana('frente', 0.55, 1.85, 1.1, 2.4, ZA, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  ventana('izq', 2.6, 3.8, 1.2, 2.3, XL, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});

  // ---------- gated porch ----------
  caja(2.35, XL, 0, 0.12, 1.65, ZA, 'liso', PISO);
  for (let i = 1; i < 6; i++)
    pano('frente', 2.35 + i*0.4, 2.37 + i*0.4, 0, 0.12, 1.645, 'liso', 0x7d4131);
  for (let i = 1; i < 6; i++)
    techo(2.35 + i*0.4, 2.37 + i*0.4, 1.65, ZA, 0.125, 'liso', 0x7d4131);
  for (let i = 1; i < 8; i++)
    techo(2.35, XL, 1.65 + i*0.4, 1.67 + i*0.4, 0.126, 'liso', 0x7d4131);
  caja(2.35, 2.5, 0, 2.45, 1.65, ZA, 'concreto', BLANCO);

  const ZR = 1.72;
  baranda('frente', 2.5, XL, 0.12, ZR, {alto: 2.2, color: 0x242326, cada: 0.12});
  for (const y of [0.25, 1.15, 2.05])
    caja(2.5, XL, y, y + 0.05, ZR - 0.03, ZR + 0.03, 'metal', 0x242326);
  for (const x of [2.5, 3.72, 4.66]){
    caja(x, x + 0.09, 0, 2.42, ZR - 0.05, ZR + 0.05, 'metal', 0x242326);
    caja(x - 0.02, x + 0.11, 2.42, 2.55, ZR - 0.07, ZR + 0.07, 'liso', 0xc9c6c0);
  }
  // outward-curving spikes on top of the gate
  for (let i = 0; i < 17; i++){
    const x = 2.62 + i*0.12;
    cuad([x, 2.3, ZR], [x + 0.025, 2.3, ZR], [x + 0.025, 2.5, ZR - 0.05], [x, 2.5, ZR - 0.05], 'metal', 0x242326);
    cuad([x, 2.5, ZR - 0.05], [x + 0.025, 2.5, ZR - 0.05], [x + 0.025, 2.46, ZR - 0.17], [x, 2.46, ZR - 0.17], 'metal', 0x242326);
  }
  caja(3.83, 4.1, 1.15, 1.5, ZR - 0.07, ZR + 0.04, 'metal', 0x343338);

  // ---------- back ----------
  ventana('fondo', 5.75, 7.6, 1.0, 2.5, ZB, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  ventana('fondo', 5.95, 7.4, 3.85, 5.0, ZB, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  ventana('fondo', 3.3, 4.2, 0.1, 2.3, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 3});
  ventana('fondo', 1.95, 2.95, 1.0, 2.3, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2});
}
