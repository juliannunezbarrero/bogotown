export const medidas = { ancho: 15, fondo: 26, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e1d3, W2 = 0xd3ccbb, TEJA = 0xa0674a, TEJA2 = 0x80503a;
  const OSC = 0x2b2d30, VID = 0x35424b, MARCO = 0xeeebe2, ZOC = 0x8d8578, PUERTA = 0x4d3a2d;
  const X0 = 2.1, X1 = 15, ZF = 0.1, ZG = 1.0, ZB = 14.7, YE = 5.95, YR = 8.1, ZR = 7.3;

  // ---- Main two-storey volume: ground floor recessed under the upper floor
  caja(X0, X1, 0, 2.7, ZG, ZB, 'liso', W);
  caja(X0, X1, 2.7, YE, ZF, ZB, 'liso', W);
  // Set-back left wing and rear volumes, following the lot
  caja(0, X0, 0, 5.5, 6.15, ZB, 'liso', W2);
  caja(0, 11.4, 0, 5.5, ZB, 19.6, 'liso', W2);
  caja(0, 14.9, 0, 5.5, 19.6, 25.9, 'liso', W2);

  // ---- Clay tile roof, ridge parallel to the street
  inclinado(X0, X1, 5.8, -0.6, YR, ZR, 'ladrillo', TEJA);
  cuad([X0, YR, ZR], [X1, YR, ZR], [X1, YE, ZB], [X0, YE, ZB], 'ladrillo', TEJA);
  for (let i = 0; i <= 30; i++) {
    const x = X0 + 0.02 + i * (X1 - X0 - 0.12) / 30;
    inclinado(x, x + 0.08, 5.83, -0.6, YR + 0.03, ZR, 'liso', TEJA2);
    cuad([x, YR + 0.03, ZR], [x + 0.08, YR + 0.03, ZR], [x + 0.08, YE + 0.03, ZB], [x, YE + 0.03, ZB], 'liso', TEJA2);
  }
  caja(X0, X1, YR - 0.08, YR + 0.1, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
  // eaves and gutter
  caja(X0, X1, 5.68, 5.8, -0.6, ZF, 'liso', 0xc9c0ae);
  caja(X0, X1, 5.7, 5.84, -0.68, -0.6, 'metal', 0x6d5a4d);
  // gable ends
  for (const x of [X0 + 0.01, X1 - 0.01]) {
    cuad([x, YE, ZF], [x, YR, ZR], [x, YE, ZB], [x, YE, ZR], 'liso', W2);
  }

  // ---- Main facade: two paired houses
  const H = (X1 - X0) / 2;
  for (let h = 0; h < 2; h++) {
    const a = X0 + h * H;
    // piers carrying the upper floor
    caja(a, a + 0.25, 0, 2.7, ZF, ZG, 'liso', W);
    caja(a + H - 0.25, a + H, 0, 2.7, ZF, ZG, 'liso', W);
    caja(a + 3.35, a + 3.6, 0, 2.7, ZF, ZG, 'liso', W);
    // garage gate
    pano('frente', a + 0.4, a + 3.2, 0.05, 2.4, ZG - 0.02, 'metal', OSC);
    for (let k = 0; k <= 10; k++) {
      const x = a + 0.4 + k * 0.276;
      caja(x, x + 0.04, 0, 2.4, ZG - 0.07, ZG, 'metal', 0x484b4e);
    }
    caja(a + 0.4, a + 3.2, 1.2, 1.28, ZG - 0.08, ZG, 'metal', 0x484b4e);
    // entrance door and ground floor window
    caja(a + 3.75, a + 4.65, 0, 2.2, ZG - 0.06, ZG, 'liso', PUERTA);
    ventana('frente', a + 3.75, a + 4.65, 2.25, 2.58, ZG, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', a + 4.85, a + 6.1, 0.85, 2.3, ZG, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    caja(a + 4.75, a + 6.2, 0, 0.45, ZG - 0.04, ZG, 'concreto', ZOC);
    // upper windows with sills
    ventana('frente', a + 0.6, a + 3.1, 3.55, 5.15, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    caja(a + 0.5, a + 3.2, 3.42, 3.53, ZF - 0.14, ZF, 'liso', W2);
    ventana('frente', a + 4.0, a + 5.8, 3.55, 5.15, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(a + 3.9, a + 5.9, 3.42, 3.53, ZF - 0.14, ZF, 'liso', W2);
  }
  // band at first-floor slab, joint and downpipe between the houses
  caja(X0, X1, 2.62, 2.84, ZF - 0.08, ZF, 'liso', W2);
  caja(X0 + H - 0.05, X0 + H + 0.05, 2.84, 5.68, ZF - 0.09, ZF, 'metal', 0xb5aea0);

  // ---- Set-back left wing front
  ventana('frente', 0.45, 1.65, 3.4, 4.8, 6.15, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0.55, 1.55, 0, 2.2, 6.08, 6.15, 'liso', PUERTA);

  // ---- Exposed left side of the front volume
  ventana('izq', 2.2, 3.6, 3.6, 5.0, X0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  ventana('izq', 2.2, 3.6, 0.95, 2.2, X0, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});

  // ---- Rear flat roofs with parapets
  techo(0, 11.4, ZB, 19.6, 5.52, 'concreto', 0x8f8a82);
  techo(0, 14.9, 19.6, 25.9, 5.52, 'concreto', 0x8f8a82);
  techo(0, X0, 6.15, ZB, 5.52, 'concreto', 0x8f8a82);
  caja(0, 0.15, 5.5, 5.95, 6.15, 25.9, 'liso', W2);
  caja(0.15, X0, 5.5, 5.95, 6.15, 6.3, 'liso', W2);
  caja(0.15, 14.9, 5.5, 5.95, 25.75, 25.9, 'liso', W2);
  caja(14.75, 14.9, 5.5, 5.95, 19.6, 25.75, 'liso', W2);
  caja(11.4, 14.75, 5.5, 5.95, 19.6, 19.75, 'liso', W2);
  caja(11.25, 11.4, 5.5, 5.95, ZB, 19.75, 'liso', W2);

  // stair head with black water tank
  caja(7.6, 10.6, 5.5, 7.8, 15.6, 18.6, 'liso', W2);
  techo(7.6, 10.6, 15.6, 18.6, 7.82, 'concreto', 0x8f8a82);
  caja(8.0, 8.9, 5.5, 7.5, 18.6, 18.66, 'metal', 0x5a5d60);
  const cx = 9.1, cz = 17.1, r = 0.68, n = 10;
  for (let i = 0; i < n; i++) {
    const t0 = i * 2 * Math.PI / n, t1 = (i + 1) * 2 * Math.PI / n;
    const ax = cx + r * Math.cos(t0), az = cz + r * Math.sin(t0);
    const bx = cx + r * Math.cos(t1), bz = cz + r * Math.sin(t1);
    cuad([ax, 7.8, az], [bx, 7.8, bz], [bx, 8.9, bz], [ax, 8.9, az], 'liso', 0x202224);
    cuad([ax, 8.9, az], [bx, 8.9, bz], [(bx + cx) / 2, 9.05, (bz + cz) / 2], [(ax + cx) / 2, 9.05, (az + cz) / 2], 'liso', 0x2a2c2e);
  }
  caja(cx - 0.36, cx + 0.36, 8.88, 9.08, cz - 0.36, cz + 0.36, 'liso', 0x2a2c2e);

  // ---- Side courtyard windows
  for (const y of [0.95, 3.6]) {
    ventana('der', 15.5, 16.8, y, y + 1.3, 11.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 17.5, 18.8, y, y + 1.3, 11.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 12.3, 14.1, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 12.3, 14.1, y, y + 1.3, 19.6, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---- Back facade
  rejilla(0.4, 14.5, 3.0, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 0.6, y1 - 0.4, 25.9, {vidrio: VID, marco: MARCO, nx: 2});
  });
  rejilla(0.4, 14.5, 0, 2.7, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) caja(a0 + 1.1, a1 - 1.1, 0, 2.2, 25.9, 25.96, 'liso', PUERTA);
    else ventana('fondo', a0 + 0.8, a1 - 0.8, 0.9, 2.2, 25.9, {vidrio: VID, marco: MARCO, nx: 2});
  });
}
