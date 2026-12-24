export const medidas = { ancho: 25.2, fondo: 24.3, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87a5f, LAD2 = 0xa4664e, BL = 0xebe6da, BEI = 0xd2c9b6, SOF = 0xcfc8ba;
  const MAR = 0x3a2f28, VID = 0x55626b, OSC = 0x1d1a18, REJ = 0x9a937c, CON = 0xaaa59a;
  const S = 4.4, T = 10.7;
  const w = { vidrio: VID, marco: MAR };
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  const cuna = (x0, x1, z0, z1, ya, yb, mat, col, colTecho) => {
    inclinado(x0, x1, ya, z0, yb, z1, 'concreto', colTecho);
    cuad([x0, T, z0], [x0, T, z1], [x0, yb, z1], [x0, ya, z0], mat, col);
    cuad([x1, T, z0], [x1, T, z1], [x1, yb, z1], [x1, ya, z0], mat, col);
    pano('frente', x0, x1, T, ya, z0, mat, col);
    pano('fondo', x0, x1, T, yb, z1, mat, col);
  };

  // ---------- Main volumes ----------
  caja(0.1, 1.2, 0, S, 2.4, 13, 'ladrillo', LAD);
  caja(1.2, 19.1, 0, S, 2.4, 24, 'ladrillo', LAD);
  caja(19.1, 20.8, 0, S, 3.7, 24, 'ladrillo', LAD2);
  caja(20.8, 21.8, 0, S, 2.4, 24, 'ladrillo', LAD);
  caja(0, 21.4, S, T, 1.2, 6.5, 'ladrillo', LAD);
  caja(1.2, 21.4, S, T, 6.5, 24, 'ladrillo', LAD);

  // ---------- Upper front: brick piers and window columns ----------
  caja(0, 2.3, S, 10.9, 0.8, 1.2, 'ladrillo', LAD);
  caja(19.5, 21.8, S, 10.9, 0.8, 1.2, 'ladrillo', LAD);
  caja(5.6, 7.4, S, 11.1, 0.4, 1.2, 'ladrillo', LAD);
  caja(14.4, 16.2, S, 11.1, 0.4, 1.2, 'ladrillo', LAD);
  caja(9.0, 12.8, S, 11.1, 0.4, 1.2, 'ladrillo', LAD);

  // wide columns
  for (const x0 of [2.3, 16.2]) {
    const x1 = x0 + 3.3;
    caja(x0, x1, S, 5.5, 0.8, 1.2, 'ladrillo', LAD);
    caja(x0, x1, 5.5, T, 0.86, 1.2, 'liso', BL);
    for (const y of [5.5, 8.2]) {
      ventana('frente', x0 + 0.04, x1 - 0.04, y + 0.06, y + 1.5, 0.86, w);
      caja(x0 + 1.02, x0 + 1.09, y + 0.12, y + 1.44, 0.81, 0.86, 'metal', MAR);
      caja(x0 + 1.4, x0 + 1.52, y + 0.12, y + 1.44, 0.81, 0.86, 'metal', MAR);
      caja(x0 + 1.95, x0 + 2.02, y + 0.12, y + 1.44, 0.81, 0.86, 'metal', MAR);
      caja(x0, x1, y - 0.02, y + 0.06, 0.74, 0.86, 'liso', BL);
    }
  }
  // narrow columns
  for (const x0 of [7.4, 12.8]) {
    const x1 = x0 + 1.6;
    caja(x0, x1, S, T, 0.9, 1.2, 'liso', BL);
    for (const y of [5.2, 7.9]) {
      ventana('frente', x0 + 0.04, x1 - 0.04, y + 0.06, y + 1.5, 0.9, { vidrio: VID, marco: MAR, nx: 2 });
      caja(x0, x1, y - 0.02, y + 0.06, 0.8, 0.9, 'liso', BL);
    }
  }

  // projecting chimney with stepped brick corbel
  caja(9.0, 10.5, 5.9, 13.6, 0, 0.4, 'ladrillo', LAD);
  caja(9.0, 10.5, 11.1, 13.6, 0.4, 0.9, 'ladrillo', LAD);
  caja(8.95, 10.55, 13.6, 13.8, 0, 0.95, 'ladrillo', LAD2);
  soffit(9.0, 10.5, 0, 0.4, 5.9, LAD2);
  for (let i = 0; i < 4; i++) {
    const z = 0.08 + i * 0.08;
    caja(9.0, 10.5, 5.75 - i * 0.15, 5.9 - i * 0.15, z, 0.4, 'ladrillo', LAD2);
    soffit(9.0, 10.5, z, 0.4, 5.75 - i * 0.15, LAD2);
  }

  // overhang soffit and thin white edge
  soffit(0, 21.8, 0.8, 3.7, S - 0.03, SOF);
  for (const [a, b] of [[5.6, 7.4], [9.0, 12.8], [14.4, 16.2]]) {
    soffit(a, b, 0.4, 0.8, S - 0.03, SOF);
    caja(a, b, S - 0.06, S, 0.37, 0.44, 'liso', BL);
  }
  for (const [a, b] of [[0, 5.6], [7.4, 9.0], [12.8, 14.4], [16.2, 21.8]])
    caja(a, b, S - 0.06, S, 0.77, 0.84, 'liso', BL);

  // ---------- Ground floor, front ----------
  const pb = [[0.9, 3.4], [4.4, 6.2], [9.6, 10.9], [13.0, 14.5], [16.1, 17.8]];
  for (const [a, b] of pb) {
    caja(a, b, 0, 2.2, 2.3, 2.4, 'liso', BL);
    caja(a, b, 3.9, S - 0.04, 2.3, 2.4, 'liso', BEI);
    ventana('frente', a + 0.03, b - 0.03, 2.25, 3.9, 2.4, { vidrio: 0x5b4a3c, marco: MAR, grosor: 0.09 });
    const n = Math.round((b - a) / 0.24);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 2.3, 3.85, 2.33, 'metal', REJ);
    }
    for (let j = 1; j < 6; j++)
      pano('frente', a + 0.1, b - 0.1, 2.25 + j * 0.27, 2.27 + j * 0.27, 2.325, 'metal', REJ);
    caja(a, b, 2.18, 2.26, 2.24, 2.32, 'liso', BL);
  }
  for (const [a, b] of [[0.1, 0.9], [3.4, 4.4], [6.2, 9.6], [10.9, 13.0], [14.5, 16.1], [17.8, 19.1]])
    caja(a, b, 0, S - 0.04, 1.8, 2.4, 'ladrillo', LAD);

  // quarter-arch brick fin on the left half
  for (let i = 0; i < 10; i++) {
    const y0 = 3.1 + i * 0.126, t = (i + 0.5) / 10;
    const z = 1.8 - 1.0 * (1 - Math.sqrt(1 - t * t));
    caja(7.7, 8.2, y0, y0 + 0.126, z, 1.8, 'ladrillo', LAD2);
    soffit(7.7, 8.2, z, 1.8, y0, LAD2);
  }

  // address
  aviso('frente', 18.05, 18.75, 3.85, 4.1, 1.78, 'AV. 9', { fondo: 0xa8694f, tinta: 0x1c1614 });
  aviso('frente', 17.9, 18.9, 3.55, 3.8, 1.78, '135c65', { fondo: 0xa8694f, tinta: 0x1c1614 });
  aviso('frente', 18.8, 19.06, 3.95, 4.1, 1.77, '135-65', { fondo: 0x1f4a3a, tinta: 0xffffff });

  // entrance: steps, landing, recessed door
  caja(19.1, 20.8, 0, 1.6, 2.4, 3.7, 'ladrillo', LAD2);
  for (let i = 0; i < 6; i++) {
    const h = 0.23 * (i + 1);
    caja(18.8, 20.7, 0, h, 0.6 + i * 0.3, i === 5 ? 2.4 : 0.9 + i * 0.3, 'ladrillo', LAD2);
    caja(18.8, 20.7, h, h + 0.02, 0.6 + i * 0.3, 0.68 + i * 0.3, 'concreto', 0xb8a596);
  }
  ventana('frente', 19.3, 20.6, 1.62, 3.85, 3.7, { vidrio: 0x1e2224, marco: 0x4a3022, grosor: 0.13, nx: 2 });
  caja(19.1, 20.8, 3.95, 4.36, 3.6, 3.7, 'liso', 0x4a3022);
  caja(19.88, 19.94, 2.4, 2.9, 3.57, 3.66, 'metal', 0xb09a6a);
  // sloped cheek wall and handrail
  for (const x of [18.5, 18.8])
    cuad([x, 0, 0.6], [x, 0, 1.8], [x, 2.1, 1.8], [x, 0.7, 0.6], 'ladrillo', LAD);
  inclinado(18.5, 18.8, 0.7, 0.6, 2.1, 1.8, 'ladrillo', LAD2);
  pano('frente', 18.5, 18.8, 0, 0.7, 0.6, 'ladrillo', LAD);
  for (const [y, z] of [[0.7, 0.65], [1.35, 1.2], [1.95, 1.7]])
    caja(18.63, 18.67, y, y + 0.72, z, z + 0.04, 'metal', MAR);
  cuad([18.62, 1.4, 0.62], [18.68, 1.4, 0.62], [18.68, 2.72, 1.78], [18.62, 2.72, 1.78], 'metal', MAR);
  cuad([18.65, 1.35, 0.62], [18.65, 1.43, 0.62], [18.65, 2.75, 1.78], [18.65, 2.67, 1.78], 'metal', MAR);
  // low planter in front of the ground-floor windows
  caja(15.9, 18.5, 0, 1.2, 1.1, 1.8, 'liso', BL);
  caja(15.9, 18.5, 1.2, 1.32, 1.05, 1.8, 'ladrillo', LAD2);
  caja(16.1, 18.3, 1.32, 1.6, 1.2, 1.75, 'liso', 0x55733a);

  // entrance pier, white beam end and arch towards the wall
  caja(20.8, 21.7, 0, S - 0.04, 0.9, 1.7, 'ladrillo', LAD);
  caja(20.45, 21.2, 3.85, S - 0.02, 0.5, 1.5, 'liso', BL);
  soffit(20.45, 21.2, 0.5, 0.9, 3.85, SOF);
  for (let i = 0; i < 7; i++) {
    const y0 = 3.6 + i * 0.108, t = (i + 0.5) / 7;
    const d = 0.35 * (1 - Math.sqrt(1 - t * t));
    caja(21.25, 21.7, y0, y0 + 0.108, 1.7, 1.71 + d, 'ladrillo', LAD2);
    caja(21.25, 21.7, y0, y0 + 0.108, 2.39 - d, 2.4, 'ladrillo', LAD2);
  }
  caja(20.8, 21.7, 0, 1.6, 1.7, 2.4, 'ladrillo', LAD);

  // ---------- Right wing: garage, planter, EDIFICIO VIANI ----------
  const WX = 25.1;
  caja(21.8, WX, 2.0, S, 4.4, 11.5, 'ladrillo', LAD);
  caja(21.8, WX, 2.0, 2.9, 3.4, 4.4, 'ladrillo', LAD);
  caja(21.8, WX, 2.9, 2.98, 3.36, 3.65, 'ladrillo', LAD2);
  soffit(21.8, WX, 3.4, 11.4, 1.99, 0x6b655c);
  caja(24.5, WX, 0, 2.0, 3.5, 11.5, 'ladrillo', LAD);
  caja(21.8, 24.5, 0, 2.0, 7.5, 11.5, 'liso', OSC);
  caja(24.1, 24.5, 0, 2.0, 5.2, 5.6, 'liso', 0xd8b62c);
  for (let i = 0; i < 4; i++)
    cuad([24.1, 0.2 + i * 0.45, 5.18], [24.5, 0.4 + i * 0.45, 5.18], [24.5, 0.6 + i * 0.45, 5.18], [24.1, 0.4 + i * 0.45, 5.18], 'liso', OSC);
  for (let i = 0; i <= 14; i++) {
    const x = 21.85 + i * 0.183;
    caja(x, x + 0.04, 0, 1.97, 3.6, 3.64, 'metal', REJ);
  }
  for (const y of [0.1, 0.75, 1.6]) caja(21.8, 24.5, y, y + 0.06, 3.58, 3.66, 'metal', REJ);
  ventana('frente', 21.95, 24.0, 2.95, 4.0, 4.4, { vidrio: 0x5d7486, marco: MAR, nx: 3 });
  pano('frente', 21.8, 24.1, 4.06, S, 4.38, 'liso', BEI);
  caja(21.9, 24.0, 2.9, 3.1, 3.75, 4.05, 'liso', 0x4d6a34);
  for (let i = 0; i < 7; i++)
    caja(22.0 + i * 0.29, 22.1 + i * 0.29, 3.08, 3.17, 3.72, 3.82, 'liso', 0xc8413a);
  caja(21.8, WX, S, 5.5, 3.5, 3.7, 'liso', BL);
  techo(21.8, WX, 3.7, 4.4, S, 'concreto', CON);
  soffit(21.8, WX, 3.5, 4.4, S - 0.02, SOF);
  caja(24.9, WX, S, 5.5, 3.7, 5.2, 'liso', BL);
  caja(24.9, WX, S, 5.2, 5.2, 11.5, 'ladrillo', LAD);
  caja(21.8, 24.9, S, 5.2, 11.3, 11.5, 'ladrillo', LAD);
  aviso('frente', 22.4, 24.7, 4.78, 5.14, 3.48, 'EDIFICIO VIANI', { fondo: BL, tinta: 0x3a3430 });
  baranda('frente', 21.9, 25.0, 5.5, 3.6, { alto: 0.35, color: 0xc9c9c4, cada: 1.0 });
  for (const x of [21.95, 23.0, 24.2]) {
    caja(x, x + 0.45, 5.5, 5.68, 3.52, 3.68, 'liso', 0x3a3634);
    caja(x + 0.03, x + 0.42, 5.68, 5.92, 3.52, 3.68, 'liso', 0x4f6b38);
  }
  ventana('der', 7.0, 8.6, 2.7, 3.9, WX, w);

  // ---------- Right side, upper floors ----------
  const X = 21.4, XP = 21.8;
  for (const [a, b, h] of [[1.2, 8.2, 10.9], [9.8, 10.6, 11.1], [12.0, 12.6, 10.9], [15.0, 15.4, 11.1], [16.8, 17.8, 10.9], [19.4, 20.4, 10.9], [21.4, 24.0, 10.9]])
    caja(X, XP, S, h, a, b, 'ladrillo', LAD);
  ventana('der', 6.0, 7.7, 5.3, 6.8, XP, { vidrio: VID, marco: MAR, nx: 3 });
  const cols = [[8.2, 9.8, 5.3], [10.6, 12.0, 4.9], [15.4, 16.8, 6.1], [17.8, 19.4, 5.6], [20.4, 21.4, 5.3]];
  for (const [a, b, y] of cols) {
    caja(X, X + 0.12, S, T, a, b, 'liso', BEI);
    for (const yy of [y, y + 2.7])
      ventana('der', a + 0.04, b - 0.04, yy, yy + 1.45, X + 0.12, { vidrio: VID, marco: MAR, nx: 2 });
  }
  // glazed stairwell
  caja(17.6, X, T, 13.3, 12.4, 15.2, 'concreto', BEI);
  caja(X, X + 0.25, S, 13.0, 12.6, 15.0, 'vidrio', 0x8a979c);
  for (let i = 0; i <= 3; i++) {
    const z = 12.6 + i * 0.78;
    caja(X + 0.25, X + 0.31, S, 13.0, z, z + 0.06, 'metal', MAR);
  }
  for (let j = 0; j <= 6; j++)
    caja(X + 0.25, X + 0.3, S + j * 1.42, S + j * 1.42 + 0.06, 12.6, 15.0, 'metal', MAR);
  // ground floor behind the garage wing
  for (const [a, b] of [[12.6, 15.0], [15.6, 17.0], [18.0, 19.6], [20.8, 22.4]])
    ventana('der', a, b, 2.2, 3.8, XP, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- Left side ----------
  for (const [a, b] of [[3.2, 5.4], [6.6, 8.6], [9.8, 11.8]]) {
    pano('izq', a, b, 0.3, S - 0.1, 0.085, 'liso', BL);
    ventana('izq', a + 0.03, b - 0.03, 2.2, 3.8, 0.085, { vidrio: VID, marco: MAR, nx: 3, saliente: 0.05 });
  }
  caja(1.0, 1.2, S, T, 7.2, 8.8, 'vidrio', 0x6d7b82);
  for (const z of [7.2, 7.97, 8.74]) caja(0.94, 1.0, S, T, z, z + 0.06, 'metal', MAR);
  for (let j = 0; j < 5; j++) caja(0.95, 1.0, S + j * 1.5, S + j * 1.5 + 0.06, 7.2, 8.8, 'metal', MAR);
  for (const [a, b, y] of [[10.2, 11.8, 5.5], [13.0, 14.6, 5.2], [16.0, 17.6, 5.5], [19.2, 20.8, 5.2]]) {
    caja(1.1, 1.2, S, T, a, b, 'liso', BEI);
    for (const yy of [y, y + 2.7])
      ventana('izq', a + 0.04, b - 0.04, yy, yy + 1.5, 1.1, { vidrio: VID, marco: MAR, nx: 2 });
  }
  for (const [a, b] of [[8.9, 9.9], [12.0, 12.8], [14.8, 15.8], [17.8, 19.0], [21.0, 24.0]])
    caja(0.9, 1.2, S, 10.9, a, b, 'ladrillo', LAD);
  for (const a of [14.2, 17.2, 20.2])
    ventana('izq', a, a + 1.6, 2.2, 3.8, 1.2, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- Back (inferred) ----------
  for (const x of [2.8, 6.6, 10.4, 14.2, 18.0]) {
    caja(x, x + 2.2, S, T, 24.0, 24.08, 'liso', BEI);
    for (const y of [5.4, 8.1])
      ventana('fondo', x + 0.05, x + 2.15, y, y + 1.5, 24.08, { vidrio: VID, marco: MAR, nx: 3 });
    ventana('fondo', x + 0.05, x + 2.15, 2.2, 3.8, 24.0, { vidrio: VID, marco: MAR, nx: 3 });
  }

  // ---------- Roof and set-back top floor ----------
  techo(1.3, 21.3, 1.3, 23.9, T + 0.02, 'concreto', CON);
  caja(7.4, 14.4, T, 12.9, 1.6, 9.0, 'liso', BL);
  caja(7.3, 14.5, 12.9, 13.02, 1.5, 9.1, 'concreto', CON);
  ventana('frente', 7.5, 8.9, 11.1, 12.6, 1.6, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 11.0, 12.6, 11.1, 12.6, 1.6, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('frente', 12.9, 14.3, 11.1, 12.6, 1.6, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 2.4, 5.0, 10.9, 12.6, 7.4, { vidrio: VID, marco: MAR, nx: 3 });
  // sloped penthouse, right
  cuna(14.4, 21.2, 4.6, 9.4, 11.3, 13.0, 'liso', BL, 0x9c8f82);
  ventana('der', 7.3, 9.2, 10.95, 12.0, 21.2, { vidrio: VID, marco: MAR, nx: 2 });
  caja(20.7, 21.35, T, 13.5, 9.4, 10.2, 'ladrillo', LAD);
  caja(20.7, 21.35, T, 13.3, 3.8, 4.6, 'ladrillo', LAD);
  caja(16.0, 20.7, T, 12.7, 9.4, 12.4, 'liso', BEI);
  ventana('der', 10.3, 12.2, 11.0, 12.4, 20.7, { vidrio: VID, marco: MAR, nx: 2 });
  // rear penthouse, sloping down to the back
  cuna(13.0, 20.8, 15.2, 22.0, 13.0, 11.6, 'ladrillo', LAD, 0x9c8f82);
  ventana('der', 15.6, 17.6, 11.0, 12.3, 20.8, { vidrio: VID, marco: MAR, nx: 3 });
  baranda('der', 15.6, 23.8, T, 21.3, { alto: 0.9, color: 0x8b8d8c, cada: 0.6 });
  // glazed rooftop room on the left
  caja(1.3, 4.4, T, 12.4, 6.7, 10.2, 'vidrio', 0x8fa3ab);
  caja(1.2, 4.5, 12.4, 12.52, 6.6, 10.3, 'metal', 0xb9bab5);
  for (let i = 0; i <= 4; i++) {
    const z = 6.68 + i * 0.86;
    caja(1.24, 1.3, T, 12.4, z, z + 0.06, 'metal', 0xb9bab5);
    const x = 1.3 + i * 0.76;
    caja(x, x + 0.06, T, 12.4, 6.64, 6.7, 'metal', 0xb9bab5);
  }
  // second chimney, front-left
  caja(5.9, 6.7, T, 13.3, 1.2, 1.9, 'ladrillo', LAD);
  caja(5.85, 6.75, 13.3, 13.45, 1.15, 1.95, 'ladrillo', LAD2);
  // terrace railings and planting
  baranda('frente', 2.35, 5.55, T, 1.0, { alto: 0.7, color: 0x6d6a64, cada: 0.4 });
  baranda('frente', 16.25, 19.45, T, 1.0, { alto: 0.7, color: 0x6d6a64, cada: 0.4 });
  baranda('izq', 1.3, 6.4, T, 0.15, { alto: 0.7, color: 0x6d6a64, cada: 0.6 });
  caja(2.6, 5.3, T, 11.2, 1.25, 1.7, 'liso', 0x5a7440);
}
