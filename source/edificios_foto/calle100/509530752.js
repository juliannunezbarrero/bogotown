export const medidas = { ancho: 7.0, fondo: 22.6, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd3, BLANCO2 = 0xcfccc4, NEGRO = 0x25272a, NEGRO2 = 0x34373a;
  const TEJA = 0xb87860, TEJA2 = 0xc78a70, GRIS = 0x74787c, GRIS2 = 0x898d91;
  const MADERA = 0x5d4034, VID = 0x46525a, ZOC = 0x9a968e;
  const X0 = 0.1, X1 = 7.0, ZF = 7.9, ZB = 17.4, ZR = 12.65;

  // ---------- Volumes ----------
  caja(3.95, X1, 0, 3.1, 0.18, ZF, 'concreto', BLANCO);      // front garage
  caja(X0, X1, 0, 5.25, ZF, ZB, 'concreto', BLANCO);         // two-storey house
  caja(3.9, X1, 0, 2.9, ZB, 19.12, 'concreto', BLANCO2);     // rear connector
  caja(X0, X1, 0, 2.9, 19.12, 22.4, 'concreto', BLANCO2);    // rear service volume

  // ---------- Street front: pillars, lintel ----------
  caja(3.95, 4.17, 0, 3.17, 0, 0.2, 'concreto', BLANCO);
  caja(5.98, 6.2, 0, 3.17, 0, 0.2, 'concreto', BLANCO);
  caja(6.86, X1, 0, 3.17, 0, 0.2, 'concreto', BLANCO);
  caja(3.95, X1, 2.72, 3.17, 0, 0.5, 'concreto', BLANCO);
  caja(3.96, 4.16, 0, 0.25, -0.02, 0.02, 'liso', ZOC);
  caja(5.99, 6.19, 0, 0.25, -0.02, 0.02, 'liso', ZOC);

  // Panelled black garage gate
  function porton(a0, a1, y1, z, nx, ny){
    caja(a0, a1, 0, y1, z, z + 0.1, 'metal', NEGRO);
    rejilla(a0, a1, 0.05, y1 - 0.03, nx, ny, (p0, p1, q0, q1) => {
      caja(p0, p1, q0, q1, z - 0.025, z + 0.01, 'metal', NEGRO2);
    }, { margenX: 0.02, margenY: 0.02 });
  }
  porton(4.17, 5.98, 2.72, 0.09, 3, 6);

  // Pedestrian gate with bars
  pano('frente', 6.2, 6.86, 0, 2.72, 0.17, 'liso', 0x17191a);
  for (let i = 0; i < 7; i++){
    const x = 6.22 + i * 0.1;
    caja(x, x + 0.025, 0, 2.72, 0.06, 0.09, 'metal', NEGRO);
  }
  for (const y of [0.08, 1.15, 2.1, 2.64]) caja(6.2, 6.86, y, y + 0.05, 0.05, 0.1, 'metal', NEGRO);

  // Meter box and lamp
  caja(4.0, 4.13, 1.35, 1.8, -0.05, 0.01, 'metal', 0xa3a59f);
  caja(5.02, 5.16, 2.8, 2.92, -0.12, 0.01, 'liso', 0xb9b9b4);

  // Corrugated grey canopy
  function alero(a0, a1, z0, y0, z1, y1, zw){
    inclinado(a0, a1, y0, z0, y1, z1, 'metal', GRIS);
    cuad([a0, y0 - 0.06, z0], [a1, y0 - 0.06, z0], [a1, y1 - 0.06, z1], [a0, y1 - 0.06, z1], 'metal', 0x54585b);
    caja(a0, a1, y0 - 0.1, y0 + 0.01, z0, z0 + 0.04, 'metal', 0x5d6164);
    const n = Math.round((a1 - a0) / 0.17), d = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const x = a0 + i * d, m = x + d * 0.35, f = x + d * 0.7;
      cuad([x, y0, z0], [m, y0 + 0.05, z0], [m, y1 + 0.05, z1], [x, y1, z1], 'metal', GRIS2);
      cuad([m, y0 + 0.05, z0], [f, y0, z0], [f, y1, z1], [m, y1 + 0.05, z1], 'metal', GRIS);
    }
    for (const x of [a0, a1])
      cuad([x, y0 - 0.1, z0], [x, y0, z0], [x, y1, z1], [x, y0 - 0.1, z1], 'metal', GRIS);
    caja(a0 + 0.02, a0 + 0.08, y0 - 0.16, y0 - 0.08, z0, zw + 0.02, 'metal', NEGRO);
    caja(a1 - 0.08, a1 - 0.02, y0 - 0.16, y0 - 0.08, z0, zw + 0.02, 'metal', NEGRO);
  }
  alero(3.95, X1, -0.45, 3.0, 0.5, 3.35, 0);
  caja(3.95, X1, 3.1, 3.34, 0.44, 0.5, 'concreto', BLANCO2);

  // Garage roof sheets
  techo(3.95, X1, 0.5, ZF, 3.115, 'metal', GRIS2);
  for (let i = 0; i < 9; i++){
    const x = 4.05 + i * 0.34;
    caja(x, x + 0.06, 3.1, 3.15, 0.5, ZF, 'metal', GRIS);
  }

  // ---------- Set-back left part, ground floor ----------
  porton(0.4, 3.0, 2.6, ZF - 0.07, 4, 6);
  caja(X0, 0.38, 0, 2.75, ZF - 0.1, ZF + 0.02, 'concreto', BLANCO);
  caja(3.02, 3.85, 0, 2.75, ZF - 0.1, ZF + 0.02, 'concreto', BLANCO);
  ventana('frente', 3.15, 3.72, 1.1, 2.2, ZF - 0.1, { vidrio: VID, marco: NEGRO, nx: 2, ny: 2 });
  alero(X0, 3.88, ZF - 0.4, 2.86, ZF + 0.01, 3.02, ZF);

  // ---------- Upper floor ----------
  ventana('frente', 0.4, 1.5, 3.65, 4.8, ZF, { vidrio: VID, marco: MADERA, nx: 3, ny: 1 });
  // wide projecting timber window
  caja(1.95, 4.75, 3.5, 4.98, ZF - 0.18, ZF + 0.02, 'liso', MADERA);
  ventana('frente', 2.0, 4.7, 3.68, 4.9, ZF - 0.18, { vidrio: VID, marco: 0x6d4b3c, nx: 6, ny: 1, grosor: 0.08 });
  ventana('frente', 5.25, 6.55, 3.65, 4.8, ZF, { vidrio: VID, marco: MADERA, nx: 3, ny: 1 });
  caja(0.33, 1.57, 3.55, 3.63, ZF - 0.1, ZF + 0.02, 'concreto', BLANCO2);
  caja(5.18, 6.62, 3.55, 3.63, ZF - 0.1, ZF + 0.02, 'concreto', BLANCO2);
  // window guards
  for (const [a, b] of [[0.42, 1.48], [5.27, 6.53]]){
    for (const y of [3.85, 4.1, 4.35, 4.6]) caja(a, b, y, y + 0.02, ZF - 0.09, ZF - 0.05, 'metal', NEGRO);
  }
  // downpipe
  caja(6.8, 6.88, 3.1, 5.25, ZF - 0.08, ZF + 0.01, 'liso', BLANCO2);

  // ---------- Clay tile gable roof ----------
  const ZE = ZF - 0.28, ZE2 = ZB + 0.25, YE = 5.25, YR = 6.75;
  inclinado(X0, X1, YE, ZE, YR, ZR, 'liso', TEJA);
  inclinado(X0, X1, YR, ZR, YE, ZE2, 'liso', TEJA);
  techo(X0, X1, ZF, ZB, 5.255, 'liso', BLANCO2);
  caja(X0, X1, 5.14, 5.25, ZE, ZF + 0.02, 'liso', 0x8d6553);
  caja(X0, X1, 5.14, 5.25, ZB - 0.02, ZE2, 'liso', 0x8d6553);
  for (const x of [X0, X1]){
    cuad([x, 5.2, ZE], [x, YE, ZE], [x, YR, ZR], [x, 5.2, ZR], 'concreto', BLANCO);
    cuad([x, 5.2, ZR], [x, YR, ZR], [x, YE, ZE2], [x, 5.2, ZE2], 'concreto', BLANCO);
  }
  const nT = 30, dT = (X1 - X0) / nT;
  for (let i = 0; i < nT; i++){
    const x = X0 + i * dT, m = x + dT * 0.35, f = x + dT * 0.7;
    const c = i % 3 === 0 ? 0xad6b54 : TEJA2;
    for (const ze of [ZE, ZE2]){
      cuad([x, YE, ze], [m, YE + 0.07, ze], [m, YR + 0.07, ZR], [x, YR, ZR], 'liso', c);
      cuad([m, YE + 0.07, ze], [f, YE, ze], [f, YR, ZR], [m, YR + 0.07, ZR], 'liso', TEJA);
    }
  }
  // tile courses
  for (let k = 1; k < 10; k++){
    const t = k / 10, z = ZE + (ZR - ZE) * t, y = YE + (YR - YE) * t;
    caja(X0, X1, y - 0.03, y + 0.035, z - 0.02, z + 0.03, 'liso', 0xa5654f);
  }
  caja(X0, X1, YR - 0.06, YR + 0.1, ZR - 0.12, ZR + 0.12, 'liso', 0xa9674f);

  // ---------- Chimneys ----------
  function chimenea(x, z, base, top){
    caja(x, x + 0.6, base, top - 0.3, z, z + 0.6, 'concreto', BLANCO);
    caja(x - 0.06, x + 0.66, top - 0.36, top - 0.28, z - 0.06, z + 0.66, 'concreto', BLANCO2);
    caja(x + 0.12, x + 0.48, top - 0.28, top - 0.08, z + 0.12, z + 0.48, 'liso', 0x5a4a42);
    caja(x + 0.04, x + 0.56, top - 0.08, top, z + 0.04, z + 0.56, 'liso', 0xb0745e);
  }
  chimenea(2.3, 10.4, 5.4, 7.5);
  chimenea(6.1, 10.4, 5.4, 7.5);

  // Satellite dish on the roof
  caja(5.4, 5.45, 5.5, 6.75, 9.6, 9.65, 'metal', 0x555a5e);
  caja(5.22, 5.63, 6.5, 6.9, 9.55, 9.61, 'metal', 0x4a5157);

  // ---------- Back ----------
  ventana('fondo', 0.5, 1.7, 3.6, 4.8, ZB, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 2.3, 3.5, 3.6, 4.8, ZB, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 4.6, 6.3, 3.6, 4.8, ZB, { vidrio: VID, marco: MADERA, nx: 3 });
  ventana('fondo', 0.7, 3.2, 0.1, 2.3, ZB, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('frente', 0.8, 3.0, 0.9, 2.2, 19.12, { vidrio: VID, marco: MADERA, nx: 3 });
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, 22.4, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 4.4, 6.0, 1.0, 2.2, 22.4, { vidrio: VID, marco: MADERA, nx: 2 });

  // Rear roofs
  techo(3.9, X1, ZB, 19.12, 2.915, 'concreto', 0x9b9890);
  inclinado(X0, X1, 3.4, 19.12, 2.92, 22.45, 'liso', TEJA);
  caja(X0, X1, 2.85, 3.4, 19.12, 19.24, 'concreto', BLANCO2);
  for (const x of [X0, X1])
    cuad([x, 2.88, 19.12], [x, 3.4, 19.12], [x, 2.92, 22.45], [x, 2.88, 22.45], 'concreto', BLANCO2);
  for (let i = 0; i < 20; i++){
    const x = X0 + i * 0.345;
    cuad([x, 3.4, 19.12], [x + 0.1, 3.46, 19.12], [x + 0.1, 2.98, 22.45], [x, 2.92, 22.45], 'liso', TEJA2);
    cuad([x + 0.1, 3.46, 19.12], [x + 0.2, 3.4, 19.12], [x + 0.2, 2.92, 22.45], [x + 0.1, 2.98, 22.45], 'liso', TEJA);
  }
}
