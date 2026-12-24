export const medidas = { ancho: 20.1, fondo: 46.8, alto: 31.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIZ = 0x646870, PIZF = 0x6c6d70, JUNTA = 0x484b52, CLARO = 0x747982;
  const AMA = 0xd9b91f, AMAO = 0xb89a16, BLA = 0xc3c5c6, BEI = 0xb0a48f;
  const PAN = 0x96938f, VID = 0x35424a, MAR = 0x3b3e42, ACE = 0xa9afb4, OSC = 0x24272a;
  const X0 = 0.05, XR = 19.4, XM = 4.8;
  const ZF = 1.9, ZL = 3.6, ZT = 36, ZB = 46.5;
  const YP = 3.6, Y1 = 6.8, FH = 2.9, N = 7, YR = Y1 + FH * N, YT = YR + 0.8;

  // ---------- massing ----------
  caja(X0, XR, 0, YP, 4.2, ZB, 'concreto', BEI);
  caja(X0, XR, YP, Y1, ZL, ZB, 'concreto', BEI);
  caja(XM, XR, YP, Y1, 1.45, ZL, 'liso', BLA);
  caja(X0, XM, YP, Y1, 3.3, ZL, 'liso', BLA);
  caja(XM, XR, Y1, YR, ZF, ZT, 'liso', PIZ);
  caja(X0, XM, Y1, YR, ZL, ZT, 'liso', PIZ);

  // ---------- ground floor, front ----------
  pano('frente', X0, XR, 0, YP, 4.18, 'liso', OSC);
  rejilla(0.4, 18.2, 0.15, 3.2, 7, 1, (a, b, c, d, i) => {
    if (i === 4) {
      ventana('frente', a, b, 0.05, 2.6, 4.16, {vidrio: 0x46545a, marco: ACE, nx: 2, ny: 1});
      ventana('frente', a, b, 2.7, d, 4.16, {vidrio: VID, marco: ACE});
    } else ventana('frente', a, b, c, d, 4.16, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.1, margenY: 0});
  caja(18.5, XR, 0, YP, 1.5, 4.2, 'liso', BLA);
  caja(XM, 5.3, 0, YP, 1.6, 4.2, 'liso', PIZF);
  caja(9.3, 9.75, 0, YP, 1.8, 2.25, 'concreto', 0x8d8f91);
  caja(13.7, 14.15, 0, YP, 1.8, 2.25, 'concreto', 0x8d8f91);
  // slate planter with greenery
  caja(5.3, 9.3, 0, 0.75, 1.6, 2.4, 'concreto', 0x77787a);
  caja(5.4, 9.2, 0.75, 1.05, 1.7, 2.3, 'liso', 0x486332);
  // flag poles
  [[5.8, 0xe0bd20], [6.9, 0x34374a], [8.0, 0xb23a30]].forEach(([x, c]) => {
    caja(x, x + 0.09, 0, 6.3, 1.3, 1.39, 'metal', 0x858c95);
    caja(x, x + 0.09, 4.6, 4.7, 1.38, 1.46, 'metal', 0x858c95);
    cuad([x + 0.08, 6.1, 1.34], [x + 0.75, 5.5, 1.28], [x + 0.55, 3.5, 1.28], [x + 0.08, 3.9, 1.34], 'liso', c);
  });

  // ---------- pale podium band ----------
  ventana('frente', 5.4, 12.8, 4.7, 6.2, 1.45, {vidrio: VID, marco: MAR, nx: 6, ny: 1});
  ventana('frente', 0.6, 4.3, 4.7, 6.2, 3.3, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  for (let k = 0; k < 3; k++) {
    pano('frente', 13.2, XR, 4.38 + k * 0.8, 4.41 + k * 0.8, 1.43, 'liso', 0x96999b);
  }
  aviso('frente', 14.6, 18.2, 3.72, 4.28, 1.42, 'HOTEL', {fondo: BLA, tinta: 0x33363a});
  caja(XR - 0.02, 19.5, YP, Y1, 1.45, 9, 'liso', BLA);
  caja(XR - 0.02, 19.5, 0, YP, 1.5, 9, 'liso', 0xb7b9ba);
  for (let k = 0; k < 7; k++) pano('der', 1.5, 9, 0.9 + k * 0.85, 0.93 + k * 0.85, 19.52, 'liso', 0x94979a);
  for (let k = 1; k < 4; k++) pano('der', 1.5 + k * 1.9, 1.53 + k * 1.9, 0, Y1, 19.52, 'liso', 0x94979a);
  // beige side wall and dark clerestory
  rejilla(9.4, 35.6, 5.45, 6.6, 10, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, XR, {vidrio: 0x3c444b, marco: MAR, nx: 2, ny: 1}), {margenX: 0.08, margenY: 0});
  for (let k = 0; k < 5; k++) pano('der', 9, ZB, 0.95 + k * 0.95, 0.98 + k * 0.95, XR + 0.02, 'liso', 0x8d8371);

  // ---------- main facade, upper floors ----------
  for (let j = 0; j < N; j++) {
    const y = Y1 + j * FH, w0 = y + 0.95, w1 = y + 2.55;
    const odd = j % 2 === 0;
    // slate joints
    for (let k = 0; k < 3; k++) {
      const yy = y + 0.3 + k * 0.32;
      pano('frente', XM, XR, yy, yy + 0.025, ZF - 0.012, 'liso', JUNTA);
      pano('frente', X0, XM, yy, yy + 0.025, ZL - 0.012, 'liso', JUNTA);
    }
    for (let k = 0; k < 8; k++) {
      const x = XM + 0.4 + ((k * 1.85 + j * 0.7) % 13.8);
      pano('frente', x, x + 0.025, y, w0, ZF - 0.013, 'liso', JUNTA);
    }
    // continuous recessed-looking strip of grey panels between the openings
    pano('frente', 5.2, 19.1, w0, w1, ZF - 0.02, 'liso', PAN);
    pano('frente', 0.4, 4.5, w0, w1, ZL - 0.02, 'liso', PAN);
    caja(5.1, 19.2, w1, w1 + 0.1, ZF - 0.12, ZF + 0.02, 'metal', 0x55585c);
    caja(0.3, 4.6, w1, w1 + 0.1, ZL - 0.12, ZL + 0.02, 'metal', 0x55585c);
    // windows
    ventana('frente', 0.6, 2.9, w0, w1, ZL - 0.02, {vidrio: 0x4d5a61, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 5.3, 7.5, w0, w1, ZF - 0.02, {vidrio: 0x4d5a61, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 13.6, 15.7, w0, w1, ZF - 0.02, {vidrio: 0x56646b, marco: MAR, nx: 1, ny: 2});
    ventana('frente', 17.1, 19.0, w0, w1, ZF - 0.02, {vidrio: 0x4d5a61, marco: MAR, nx: 2, ny: 1});
    if (odd) {
      // balcony bay
      ventana('frente', 8.9, 11.9, y + 0.16, w1, ZF - 0.02, {vidrio: 0x46525a, marco: MAR, nx: 3, ny: 1});
      caja(8.7, 12.1, y - 0.08, y + 0.14, 0.95, ZF + 0.02, 'concreto', 0x55575a);
      baranda('frente', 8.7, 12.1, y + 0.14, 1.0, {alto: 1.0, color: 0x6d7377, vidrio: 0x93a7a4});
      baranda('izq', 1.0, ZF, y + 0.14, 8.75, {alto: 1.0, color: 0x6d7377, vidrio: 0x93a7a4});
      baranda('der', 1.0, ZF, y + 0.14, 12.05, {alto: 1.0, color: 0x6d7377, vidrio: 0x93a7a4});
      caja(12.7, 19.3, y + 0.02, w0 - 0.04, ZF - 0.2, ZF + 0.02, 'liso', AMA);
    } else {
      ventana('frente', 8.9, 11.4, w0, w1, ZF - 0.02, {vidrio: 0x46525a, marco: MAR, nx: 3, ny: 1});
      caja(5.0, 8.4, y + 0.02, w0 - 0.04, ZF - 0.2, ZF + 0.02, 'liso', AMA);
      caja(13.4, 17.0, y + 0.02, w0 - 0.04, ZF - 0.2, ZF + 0.02, 'liso', AMA);
      caja(0.3, 4.6, y + 0.02, w0 - 0.04, ZL - 0.2, ZL + 0.02, 'liso', AMA);
    }
  }

  // ---------- side facades: slate cladding ----------
  const filas = 21, h = (YR - Y1) / filas;
  for (let r = 0; r < filas; r++) {
    const y = Y1 + r * h;
    pano('der', ZF, ZT, y, y + 0.045, XR + 0.02, 'liso', JUNTA);
    pano('izq', ZL, ZT, y, y + 0.045, X0 - 0.02, 'liso', JUNTA);
    for (let k = 0; k < 9; k++) {
      const z = ZF + 0.6 + ((k * 3.7 + r * 1.55) % 31);
      pano('der', z, z + 0.035, y, y + h, XR + 0.022, 'liso', JUNTA);
      if ((k * 5 + r * 3) % 7 < 2)
        pano('der', z + 0.04, z + 1.8, y + 0.06, y + h - 0.02, XR + 0.012, 'liso', (k + r) % 2 ? CLARO : 0x5b5f68);
    }
  }
  // yellow projecting boxes, scattered as in the photos: [z0, z1, y0, y1]
  [
    [4.2, 6.0, 7.2, 10.1], [5.6, 7.2, 14.0, 17.0], [9.2, 11.0, 13.9, 17.3],
    [14.2, 16.0, 7.2, 11.3], [15.4, 17.2, 19.3, 24.0], [21.0, 22.7, 10.8, 14.8],
    [21.4, 23.0, 18.0, 21.4], [28.0, 29.7, 14.0, 17.6], [31.5, 33.2, 8.0, 11.6]
  ].forEach(([a, b, c, d]) => {
    caja(XR - 0.02, 19.84, c, d, a, b, 'liso', AMA);
    const n = Math.round((d - c) / 0.75);
    for (let k = 1; k < n; k++) {
      const y = c + (d - c) * k / n;
      pano('der', a, b, y, y + 0.025, 19.85, 'liso', AMAO);
    }
    // narrow glazed return facing the street
    ventana('frente', 19.45, 19.8, c + 0.15, d - 0.15, a, {vidrio: VID, marco: AMAO, grosor: 0.04, saliente: 0.03});
  });
  // left side: inferred small windows above the neighbour
  rejilla(8, 34, Y1 + FH * 3, YR, 5, 4, (a, b, c, d, i, j) => {
    if ((i + j) % 2 === 0)
      ventana('izq', a + 1.6, a + 3.2, c + 0.95, c + 2.45, X0, {vidrio: VID, marco: MAR, saliente: 0.04});
  });

  // ---------- back ----------
  rejilla(0.8, 18.8, Y1, YR, 6, N, (a, b, c, d, i, j) => {
    ventana('fondo', a + 0.4, b - 0.4, c + 0.95, c + 2.5, ZT, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    if ((i + j) % 3 === 0) caja(a + 0.3, b - 0.3, c + 0.1, c + 0.85, ZT - 0.02, ZT + 0.12, 'liso', AMA);
  });
  rejilla(0.8, 18.8, 0, Y1, 5, 2, (a, b, c, d) =>
    ventana('fondo', a + 0.5, b - 0.5, c + 1.0, c + 2.6, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1}));
  // rear low roof
  techo(X0, XR, ZT, ZB, Y1 + 0.02, 'concreto', 0x858482);
  caja(X0, XR, Y1, Y1 + 0.7, ZB - 0.2, ZB, 'concreto', BEI);
  caja(X0, X0 + 0.2, Y1, Y1 + 0.7, ZT, ZB - 0.2, 'concreto', BEI);
  caja(XR - 0.2, XR, Y1, Y1 + 0.7, ZT, ZB - 0.2, 'concreto', BEI);

  // ---------- roof terrace ----------
  techo(XM, XR, ZF, ZT, YR + 0.02, 'concreto', 0x8b8a87);
  techo(X0, XM, ZL, ZT, YR + 0.02, 'concreto', 0x8b8a87);
  const PC = 0x9da1a5;
  caja(XM, XR, YR, YT, ZF, ZF + 0.25, 'liso', PC);
  caja(X0, XM, YR, YT, ZL, ZL + 0.25, 'liso', PC);
  caja(XM, XM + 0.25, YR, YT, ZF + 0.25, ZL + 0.25, 'liso', PC);
  caja(XR - 0.25, XR, YR, YT, ZF + 0.25, ZT, 'liso', PC);
  caja(X0, X0 + 0.25, YR, YT, ZL + 0.25, ZT, 'liso', PC);
  caja(X0 + 0.25, XR - 0.25, YR, YT, ZT - 0.25, ZT, 'liso', PC);

  // steel pergola along the street and the right side
  const YV = 30.9, zA = ZF + 0.03, zZ = 31;
  const xi = 14.2;
  for (let k = 0; k <= 8; k++) {
    const z = zA + (zZ - zA) * k / 8;
    caja(XR - 0.22, XR - 0.04, YT, YV, z, z + 0.18, 'metal', ACE);
    caja(xi, xi + 0.18, YR, YV, z, z + 0.18, 'metal', ACE);
    caja(xi, XR - 0.04, YV - 0.02, YV + 0.2, z, z + 0.18, 'metal', ACE);
    if (k < 8) {
      const z2 = zA + (zZ - zA) * (k + 1) / 8;
      pano('der', z + 0.18, z2, YT, YT + 1.25, XR - 0.12, 'vidrio', 0x9fb1b8);
      caja(XR - 0.17, XR - 0.07, YT + 1.25, YT + 1.33, z + 0.18, z2, 'metal', ACE);
    }
  }
  caja(XR - 0.24, XR - 0.02, YV, YV + 0.25, zA, zZ + 0.18, 'metal', ACE);
  caja(xi, xi + 0.2, YV, YV + 0.25, zA, zZ + 0.18, 'metal', ACE);
  for (let k = 0; k < 4; k++) {
    const x = XM + 0.05 + k * 3.1;
    caja(x, x + 0.18, YT, YV, zA, zA + 0.18, 'metal', ACE);
  }
  caja(XM + 0.05, XR - 0.04, YV, YV + 0.25, zA, zA + 0.2, 'metal', ACE);
  baranda('frente', XM + 0.1, XR - 0.2, YT, ZF + 0.12, {alto: 1.1, color: ACE, vidrio: 0x9fb1b8});
  baranda('frente', X0 + 0.1, XM, YT, ZL + 0.12, {alto: 1.1, color: ACE, vidrio: 0x9fb1b8});

  // set-back rooftop lounge and service core
  caja(3.5, xi, YR, 30.5, 9, 24, 'liso', 0xa5a8aa);
  rejilla(3.7, xi - 0.2, YR + 0.2, 30.1, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 9, {vidrio: 0x5b6b73, marco: ACE, nx: 2, ny: 1}), {margenX: 0.05, margenY: 0});
  rejilla(9.3, 23.7, YR + 0.2, 30.1, 5, 1, (a, b, c, d) =>
    ventana('der', a, b, c, d, xi, {vidrio: 0x5b6b73, marco: ACE, nx: 2, ny: 1}), {margenX: 0.08, margenY: 0});
  caja(3.3, xi + 0.1, 30.5, 30.7, 8.6, 24.2, 'liso', 0x8c9093);
  caja(4.5, 10.5, YR, 31.1, 25, 32, 'concreto', 0x8f9091);
  caja(11.5, 13.3, YR, YR + 1.4, 26, 28.2, 'metal', 0x9a9fa3);
  caja(11.5, 13.3, YR, YR + 1.4, 29.2, 31.4, 'metal', 0x9a9fa3);
}
