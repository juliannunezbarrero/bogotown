export const medidas = { ancho: 37, fondo: 42.1, alto: 34.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5b42, LAD2 = 0x8c4f3a, SOF = 0x4c2c25, ALU = 0xb3aea4, PIEDRA = 0xb5a78f,
        CON = 0x9a958b, OSC = 0x24262a, NEGRO = 0x1b1c1f, AZUL = 0x16245c, ROJO = 0xc3202b;
  const W = 37, F = 42;
  const vid = [0x46525c, 0x5c6870, 0x3a454f, 0xaeb1ac, 0x4f5b64, 0x8d9494, 0x38424b, 0xbcbdb6];

  // underside of an overhang
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ribbon window: alternating wide fixed panes and narrow casements
  function cinta(cara, a0, a1, y0, y1, p, n, semilla) {
    const s = cara === 'frente' ? -1 : 1;
    const barra = (x0, x1, b0, b1, d) =>
      caja(x0, x1, b0, b1, Math.min(p, p + s * d), Math.max(p, p + s * d), 'metal', ALU);
    const m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * m, c = x + m * 0.72;
      const k = (i * 5 + semilla * 3 + ((i * semilla) % 7)) % 8;
      pano(cara, x, c, y0, y1, p + s * 0.03, 'vidrio', vid[k]);
      pano(cara, c, x + m, y0, y1, p + s * 0.03, 'vidrio', vid[(k + 2) % 3]);
      barra(x, x + 0.07, y0, y1, 0.1);
      barra(c, c + 0.06, y0, y1, 0.1);
    }
    barra(a1 - 0.07, a1, y0, y1, 0.1);
    barra(a0, a1, y0, y0 + 0.07, 0.12);
    barra(a0, a1, y1 - 0.07, y1, 0.12);
  }

  // ---------- PODIUM ----------
  caja(0, W, 0, 4.4, 6, F, 'ladrillo', LAD2);
  caja(0, W, 4.4, 5.9, 0, F, 'ladrillo', LAD);
  caja(0, W, 5.9, 7.5, 0.4, F, 'ladrillo', LAD);
  caja(0, 1.9, 5.9, 7.3, 0, 0.4, 'ladrillo', LAD);
  caja(34.7, W, 5.9, 7.3, 0, 0.4, 'ladrillo', LAD);
  cinta('frente', 1.9, 34.7, 5.9, 7.3, 0.4, 24, 3);
  caja(0, W, 7.3, 8.7, 0, 0.4, 'ladrillo', LAD);
  sofito(1.9, 34.7, 0, 0.4, 7.3, SOF);
  caja(0, 0.3, 7.5, 8.7, 0.4, F, 'ladrillo', LAD);
  caja(W - 0.3, W, 7.5, 8.7, 0.4, F, 'ladrillo', LAD);
  caja(0.3, W - 0.3, 7.5, 8.7, F - 0.3, F, 'ladrillo', LAD);
  techo(0.3, W - 0.3, 0.4, F - 0.3, 7.52, 'concreto', 0x8b857b);
  caja(0, W, 8.7, 8.76, 0, 0.42, 'concreto', 0x86776a);
  sofito(0, W, 0, 6, 4.39, SOF);

  // ---------- GROUND FLOOR ----------
  // left shop
  caja(0, 6.4, 0, 4.4, 1.2, 6, 'liso', PIEDRA);
  caja(0, 0.35, 0, 4.4, 0, 1.2, 'ladrillo', LAD);
  caja(0.35, 6.4, 3.5, 4.35, 0.8, 1.2, 'liso', 0x26382c);
  aviso('frente', 0.9, 5.2, 3.55, 4.3, 0.77, 'Gioconda', {fondo: 0x26382c, tinta: 0xe6d9a0});
  pano('frente', 0.45, 1.9, 0.3, 3.4, 1.17, 'liso', 0xa99b8c);
  ventana('frente', 2.0, 3.4, 0.3, 3.4, 1.18, {vidrio: 0x36423f, marco: 0xc9c7c0});
  ventana('frente', 3.4, 4.8, 0.05, 3.4, 1.18, {vidrio: 0x2c3534, marco: 0xc9c7c0, nx: 2});
  ventana('frente', 4.8, 6.2, 0.3, 3.4, 1.18, {vidrio: 0x36423f, marco: 0xc9c7c0});
  // stone wall beside the parking ramp
  caja(6.4, 8.5, 0, 4.4, 0.9, 6, 'concreto', PIEDRA);
  // parking entrance
  pano('frente', 8.5, 12.4, 0, 4.4, 5.96, 'liso', OSC);
  for (let i = 0; i <= 12; i++) {
    const x = 8.55 + i * 0.31;
    caja(x, x + 0.05, 0, 3, 5.86, 5.98, 'metal', 0x55585a);
  }
  caja(8.5, 12.4, 2.95, 3.05, 5.84, 5.98, 'metal', 0x55585a);
  caja(12.2, 12.8, 0, 4.4, 0.6, 6, 'concreto', PIEDRA);
  // entrance stair and lobby
  for (let i = 0; i < 8; i++)
    caja(12.8, 15.6, 0, 0.175 * (i + 1), 0.6 + i * 0.32, 6, 'concreto', i % 2 ? 0x77736c : 0x68645e);
  ventana('frente', 13.0, 15.4, 1.42, 3.9, 5.95, {vidrio: 0x2f3a40, marco: 0x8f8c86, nx: 3});
  baranda('izq', 0.5, 1.6, 1.4, 15.62, {alto: 0.9, color: 0x77797a, cada: 0.3});

  // bank
  caja(15.6, 35.4, 0, 4.4, 1.7, 6, 'liso', PIEDRA);
  caja(35.4, W, 0, 4.4, 0.7, 6, 'ladrillo', LAD);
  caja(15.6, 35.4, 0, 1.4, 0.35, 1.7, 'concreto', 0x7d7a74);
  caja(15.6, 29.7, 3.7, 4.36, 1.3, 1.7, 'liso', AZUL);
  aviso('frente', 16.5, 19.3, 3.76, 4.3, 1.27, 'Banco de Bogotá', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 26.1, 28.9, 3.76, 4.3, 1.27, 'Banco de Bogotá', {fondo: AZUL, tinta: 0xffffff});
  for (const x of [19.4, 29.0]) {
    pano('frente', x, x + 0.4, 3.82, 4.24, 1.27, 'liso', 0xc8312f);
    pano('frente', x + 0.14, x + 0.4, 3.92, 4.14, 1.25, 'liso', 0xe8b53a);
  }
  pano('frente', 15.7, 16.8, 1.42, 3.65, 1.67, 'liso', 0xc9c4bb);
  ventana('frente', 16.9, 17.9, 1.42, 3.65, 1.68, {vidrio: 0x64727a, marco: 0xd0d0cc, ny: 2});
  ventana('frente', 18.8, 20.4, 1.42, 3.65, 1.68, {vidrio: 0x35424c, marco: 0xc4c4c0});
  ventana('frente', 20.4, 22.2, 1.42, 3.65, 1.68, {vidrio: 0x28323a, marco: 0xc4c4c0, nx: 2});
  ventana('frente', 22.2, 23.7, 1.42, 3.65, 1.68, {vidrio: 0x35424c, marco: 0xc4c4c0});
  ventana('frente', 24.2, 29.6, 1.42, 3.65, 1.68, {vidrio: 0x46545c, marco: 0xc4c4c0, nx: 4});
  pano('frente', 25.7, 26.7, 1.8, 3.1, 1.6, 'liso', 0xd9d3bd);
  pano('frente', 27.2, 28.2, 1.8, 3.1, 1.6, 'liso', 0xd9d3bd);
  for (let i = 1; i < 4; i++)
    caja(29.7 + i * 1.42, 29.73 + i * 1.42, 1.4, 4.4, 1.67, 1.7, 'liso', 0x8d816d);

  // supermarket below the terrace
  rejilla(16, 35.2, 0.05, 0.55, 12, 1, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, y0, y1, 0.32, 'vidrio', 0x39434a);
  });
  caja(16, 35.2, 0.6, 1.42, 0.12, 0.35, 'liso', ROJO);
  aviso('frente', 23.1, 29.2, 0.64, 1.38, 0.09, 'OLIMPICA', {fondo: ROJO, tinta: 0xffffff});
  cuad([22.1, 0.8, 0.09], [22.6, 1.3, 0.09], [23.0, 1.05, 0.09], [22.6, 0.72, 0.09], 'liso', 0xffffff);
  cuad([22.3, 0.85, 0.07], [22.6, 1.15, 0.07], [22.85, 1.0, 0.07], [22.6, 0.8, 0.07], 'liso', 0x24428f);
  baranda('frente', 15.7, 35.3, 1.4, 0.45, {alto: 0.95, color: 0x8b8d8d, cada: 0.6});

  // signs on the podium
  caja(2.9, 12.4, 4.55, 5.95, -0.08, 0, 'liso', 0x1d3570);
  aviso('frente', 2.95, 5.9, 4.6, 5.9, -0.11, 'OFICINAS EN ARRIENDO', {fondo: 0x1d3570, tinta: 0xffffff});
  pano('frente', 5.9, 10.3, 4.6, 5.9, -0.1, 'liso', 0xe9ecef);
  rejilla(6.05, 6.95, 4.8, 5.7, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 4 < 2) pano('frente', a0, a1, y0, y1, -0.12, 'liso', 0x222831);
  });
  aviso('frente', 7.2, 10.2, 5.27, 5.85, -0.12, '322 628 54 33', {fondo: 0xe9ecef, tinta: 0x1d3570});
  aviso('frente', 7.2, 10.2, 4.65, 5.23, -0.12, '315 394 15 92', {fondo: 0xe9ecef, tinta: 0x1d3570});
  aviso('frente', 10.4, 12.3, 4.7, 5.8, -0.11, 'ISARCO', {fondo: 0x1d3570, tinta: 0xffffff});
  aviso('frente', 1.6, 7.3, 7.85, 8.62, -0.04, 'PARQUEADERO PÚBLICO', {fondo: 0xb5d5d2, tinta: 0x3d7f8a});
  pano('frente', 32.7, 33.7, 8.0, 8.65, -0.03, 'liso', 0xd3c44c);
  pano('frente', 34.3, 35.3, 8.0, 8.65, -0.03, 'liso', 0xd3c44c);

  // ---------- TOWER ----------
  const X0 = 6, X1 = 30.4, Z0 = 2.5, Z1 = 20, H = 2.68, B = 9.9, HB = 1.4;
  const wx0 = 6.25, wx1 = 30.15, zf = 3.2, zb = 19.3;
  // recessed third floor
  caja(7, 29.4, 7.5, B, 4.3, 18.6, 'ladrillo', LAD2);
  cinta('frente', 7.3, 29.1, 8.2, 9.7, 4.3, 12, 5);
  cinta('fondo', 7.3, 29.1, 8.2, 9.7, 18.6, 8, 2);
  for (let i = 0; i < 6; i++) {
    const x = 7 + i * 4.38;
    caja(x, x + 0.5, 7.5, B, 3.4, 3.9, 'concreto', CON);
    caja(x, x + 0.5, 7.5, B, 18.9, 19.3, 'concreto', CON);
  }
  sofito(X0, X1, Z0, Z1, B - 0.01, SOF);
  // main body
  caja(wx0, wx1, B, 32.5, zf, zb, 'ladrillo', LAD);
  // brick bands, front and back
  for (let k = 0; k < 9; k++) {
    const y = B + k * H;
    caja(X0, X1, y, y + HB, Z0, zf + 0.35, 'ladrillo', LAD);
    caja(X0, X1, y, y + HB, zb - 0.35, Z1, 'ladrillo', LAD);
    caja(X0, X1, y + HB, y + HB + 0.04, Z0, zf + 0.35, 'concreto', 0x8a6555);
    if (k > 0) {
      sofito(X0, X1, Z0, zf + 0.35, y - 0.01, SOF);
      sofito(X0, X1, zb - 0.35, Z1, y - 0.01, SOF);
    }
    if (k < 8) {
      cinta('frente', 6.5, 29.9, y + HB + 0.04, y + H - 0.02, zf, 17, k + 1);
      cinta('fondo', 6.5, 29.9, y + HB + 0.04, y + H - 0.02, zb, 10, k + 2);
      // narrow service windows on the left side
      ventana('izq', 14.2, 14.9, y + 1.3, y + 2.5, wx0 - 0.02, {vidrio: 0x2d363d, marco: 0x6d6a66});
      // emergency doors to the fire escape
      ventana('der', 14.1, 15.0, y + 0.45, y + 2.5, wx1 + 0.02, {vidrio: 0x2a3035, marco: 0x3a3a3c});
    }
  }
  // telephone banner
  aviso('frente', 15.7, 19.5, B + 5 * H + 0.55, B + 5 * H + 1.25, Z0 - 0.04, '318 744 4444', {fondo: 0xe4d3d4, tinta: 0xb8394a});

  // ---------- CROWN AND ROOF ----------
  const yc = B + 8 * H + HB;
  caja(6.25, 30.15, 32.4, yc, Z0 + 0.4, Z1 - 0.4, 'concreto', 0x85817a);
  caja(6.8, 29.6, yc, 33.85, 3.2, 19.2, 'metal', 0x8e979b);
  rejilla(6.85, 29.55, yc + 0.08, 33.8, 20, 1, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.04, a1 - 0.04, y0, y1, 3.17, 'vidrio', 0x7f9199);
    pano('fondo', a0 + 0.04, a1 - 0.04, y0, y1, 19.23, 'vidrio', 0x7f9199);
  });
  rejilla(3.3, 19.1, yc + 0.08, 33.8, 12, 1, (a0, a1, y0, y1) => {
    pano('izq', a0 + 0.04, a1 - 0.04, y0, y1, 6.77, 'vidrio', 0x8a989d);
    pano('der', a0 + 0.04, a1 - 0.04, y0, y1, 29.63, 'vidrio', 0x8a989d);
  });
  caja(6.5, 29.9, 33.85, 34.05, 2.9, 19.5, 'metal', 0x4e5357);
  sofito(6.5, 29.9, 2.9, 19.5, 33.84, 0x4e5357);
  techo(6.7, 29.7, 3.1, 19.3, 34.07, 'concreto', 0x77797a);
  caja(12, 14, 34.05, 34.4, 11, 13, 'metal', 0x8c8f90);
  caja(21, 24, 34.05, 34.35, 12, 14, 'metal', 0x8c8f90);

  // ---------- FIRE ESCAPE (right side) ----------
  const ex0 = 30.15, ex1 = 32.6, ez0 = 14, ez1 = 18.6;
  for (const z of [ez0, ez1 - 0.1])
    for (const x of [ex0 + 0.05, ex1 - 0.1])
      caja(x, x + 0.1, 7.5, 30.6, z, z + 0.1, 'metal', NEGRO);
  const tramo = (x0, x1, ya, za, yb, zb2) => {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb2], [x0, yb, zb2], 'metal', 0x2a2b2e);
    for (const x of [x0, x1]) {
      cuad([x, ya + 0.85, za], [x, ya + 0.95, za], [x, yb + 0.95, zb2], [x, yb + 0.85, zb2], 'metal', NEGRO);
      cuad([x, ya - 0.12, za], [x, ya + 0.12, za], [x, yb + 0.12, zb2], [x, yb - 0.12, zb2], 'metal', NEGRO);
    }
  };
  for (let k = 0; k < 8; k++) {
    const y = B + 0.4 + k * H, prev = k === 0 ? 7.52 : y - H, mid = (prev + y) / 2;
    caja(ex0, ex1, y - 0.08, y, ez0, 15.1, 'metal', NEGRO);
    sofito(ex0, ex1, ez0, 15.1, y - 0.09, NEGRO);
    caja(ex0, ex1, mid - 0.08, mid, 17.5, ez1, 'metal', NEGRO);
    sofito(ex0, ex1, 17.5, ez1, mid - 0.09, NEGRO);
    tramo(ex0 + 0.1, 31.3, prev, 15.1, mid, 17.5);
    tramo(31.45, ex1 - 0.05, mid, 17.5, y, 15.1);
    baranda('frente', ex0, ex1, y, ez0 + 0.05, {alto: 1, color: NEGRO, cada: 0.3});
    baranda('der', ez0, 15.1, y, ex1 - 0.05, {alto: 1, color: NEGRO, cada: 0.3});
    baranda('der', 17.5, ez1, mid, ex1 - 0.05, {alto: 1, color: NEGRO, cada: 0.3});
    baranda('fondo', ex0, ex1, mid, ez1 - 0.05, {alto: 1, color: NEGRO, cada: 0.3});
  }

  // ---------- PODIUM BACK ----------
  rejilla(2, 35, 5.9, 7.2, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F + 0.01, {vidrio: 0x4a565e, marco: ALU, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  rejilla(2, 35, 1.4, 3.2, 8, 1, (a0, a1, y0, y1, i) => {
    if (i !== 3) ventana('fondo', a0, a1, y0, y1, F + 0.01, {vidrio: 0x3c474f, marco: ALU, nx: 2});
  }, {margenX: 0.9, margenY: 0});
  pano('fondo', 15, 17.6, 0, 2.6, F + 0.03, 'metal', 0x55585a);
}
