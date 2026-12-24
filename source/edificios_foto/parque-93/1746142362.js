export const medidas = { ancho: 38.0, fondo: 28.6, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb7babc, GRISO = 0x8d9092, NEGRO = 0x25242a, BLANCO = 0xe4e3de, CREMA = 0xd2cfc2;
  const VID = 0x8199a8, VOSC = 0x46525a, LINEA = 0x3a4045, TRAV = 0xc8c3b6, MADERA = 0x4a2d25, VERDE = 0x7ab51d;
  const X0 = 4.2, X1 = 26.4, ZF = 0.75, ZB = 22, Y0 = 6.6, H = 3.2, SP = 0.8, N = 17;
  const YT = Y0 + 5 * H; // 22.6
  const W = (X1 - X0) / N;

  // ---------- MASSING ----------
  caja(0.75, 20.6, 0, 3.2, 1.53, ZB, 'liso', 0x55534f);          // ground floor, institute
  caja(20.6, 25.2, 0, 3.9, 2.2, ZB, 'liso', 0x6a6a68);           // lobby
  caja(0.72, 20.6, 3.15, 3.7, 0.8, ZB, 'liso', NEGRO);           // dark fascia
  caja(0.7, 20.75, 3.7, 3.88, 0.68, ZB, 'concreto', CREMA);      // pale slab edge
  caja(4.4, 20.7, 3.85, Y0, 1.33, ZB, 'liso', 0x35353a);         // second floor
  caja(20.7, X1, 3.6, Y0, 2.2, ZB, 'liso', 0x35353a);
  caja(X0, X1, Y0, YT, ZF, ZB, 'liso', GRIS);                    // tower
  caja(X0, X1, YT, YT + 0.15, ZF, ZB, 'liso', GRIS);
  techo(X0 + 0.2, X1 - 0.2, ZF + 0.2, ZB - 0.2, YT + 0.17, 'concreto', 0x8b8a86);

  // Rear low wing and parking wing
  caja(0.1, 37.9, 0, 3.7, ZB, 28.5, 'concreto', 0xb9b5aa);
  techo(0.3, 37.7, ZB + 0.1, 28.3, 3.72, 'concreto', 0x85837d);
  caja(X1, 33.7, 0, 3.6, 6, ZB, 'concreto', 0xb5b2a9);
  caja(33.7, 37.9, 0, 3.6, 15, ZB, 'concreto', 0xb5b2a9);
  caja(25.2, X1, 0, 3.6, 6, ZB, 'concreto', 0xa5a29a);

  // ---------- TOWER MAIN FACADE ----------
  const abiertas = [
    [[4, 2], [6, 0], [10, 0], [12, 2], [15, 0]],
    [[2, 2], [4, 1], [6, 0], [8, 0], [10, 0], [12, 0], [14, 1]],
    [[2, 2], [4, 2], [6, 2], [8, 0], [10, 0], [12, 0], [15, 0]],
    [[1, 2], [5, 1], [7, 2], [10, 0], [13, 0], [15, 1]],
    [[2, 1], [6, 0], [9, 2], [12, 0], [14, 0]]
  ];
  for (let k = 0; k < 5; k++) {
    const yb = Y0 + k * H, y0 = yb + SP, y1 = yb + H;
    pano('frente', X0 + 0.02, X1 - 0.02, y0, y1, ZF - 0.02, 'vidrio', VID);
    caja(X0, X1, yb, y0, ZF - 0.05, ZF, 'metal', GRIS);
    caja(X0, X1, y0 + 0.82, y0 + 0.85, ZF - 0.045, ZF, 'metal', LINEA);
    caja(X0, X1, y1 - 0.03, y1, ZF - 0.055, ZF, 'metal', LINEA);
    for (const [c, m] of abiertas[k]) {
      const a = X0 + c * W + (m === 1 ? W / 2 : 0) + 0.03;
      const b = X0 + c * W + (m === 0 ? W / 2 : W) - 0.03;
      const t = y0 + 0.8, l = y0 + 0.32, zf = ZF - 0.05, zo = ZF - 0.38;
      pano('frente', a, b, y0 + 0.05, t, ZF - 0.04, 'liso', 0x1b1e21);
      cuad([a, t, zf], [b, t, zf], [b, l, zo], [a, l, zo], 'vidrio', 0xc3cdd2);
      caja(a, b, l - 0.03, l + 0.02, zo - 0.02, zo + 0.03, 'metal', LINEA);
      if (m === 2) caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, y0 + 0.05, t, ZF - 0.07, ZF, 'metal', LINEA);
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = Math.min(X1 - 0.03, X0 + i * W);
    caja(x, x + 0.03, Y0, YT, ZF - 0.06, ZF, 'metal', LINEA);
  }
  // Soffit with downlights
  caja(X0, X1, Y0 - 0.14, Y0, ZF + 0.05, 2.3, 'liso', 0x9a9894);
  for (let i = 0; i < 8; i++) caja(5.5 + i * 2.6, 5.65 + i * 2.6, Y0 - 0.17, Y0 - 0.13, 1.0, 1.12, 'liso', 0xf4efe0);

  // ---------- CHAMFERED SIDE BALCONIES ----------
  const balcon = (xw, xo, y, h) => {
    const P = [[xw, ZF], [xo, 1.75], [xo, 4.8], [xw, 4.8]];
    for (let i = 0; i < 3; i++) {
      const p = P[i], q = P[i + 1];
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + h, q[1]], [p[0], y + h, p[1]], 'metal', i === 0 ? GRIS : 0xa9acad);
    }
    cuad([xw, y, ZF], [xo, y, 1.75], [xo, y, 4.8], [xw, y, 4.8], 'liso', GRISO);
    cuad([xw, y + h, ZF], [xo, y + h, 1.75], [xo, y + h, 4.8], [xw, y + h, 4.8], 'liso', GRIS);
  };
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    balcon(X0, 3.0, y, 1.1);
    balcon(X1, 27.6, y, 1.1);
    ventana('izq', 1.0, 4.7, y + 1.12, y + H - 0.05, X0, {vidrio: VOSC, marco: LINEA, nx: 3, ny: 1});
    ventana('der', 1.0, 4.7, y + 1.12, y + H - 0.05, X1, {vidrio: VOSC, marco: LINEA, nx: 3, ny: 1});
  }
  baranda('izq', 1.8, 4.75, Y0 + 4 * H + 1.1, 3.05, {alto: 0.8, color: 0x9a9da0, cada: 0.6});
  baranda('der', 1.8, 4.75, Y0 + 4 * H + 1.1, 27.55, {alto: 0.8, color: 0x9a9da0, cada: 0.6});

  // ---------- LEFT SIDE ----------
  caja(3.65, X0, 3.85, YT + 0.4, 4.8, 8.3, 'concreto', TRAV);
  for (let y = 5; y < YT; y += 1.07) caja(3.63, 3.66, y, y + 0.025, 4.8, 8.3, 'liso', 0x9d998d);
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    ventana('izq', 8.4, 13.5, y + 0.1, y + H - 0.05, X0, {vidrio: VID, marco: LINEA, grosor: 0.05, nx: 4, ny: 2});
    for (let j = 0; j < 2; j++) {
      const a = 8.5 + ((k + j * 2) % 4) * 1.27;
      cuad([X0 - 0.05, y + 1.0, a], [X0 - 0.05, y + 1.0, a + 1.15], [X0 - 0.35, y + 0.5, a + 1.15], [X0 - 0.35, y + 0.5, a], 'vidrio', 0xb9c4ca);
    }
  }
  caja(3.5, X0, 3.85, YT + 0.4, 13.6, ZB, 'concreto', 0xd6d3ca);

  // ---------- RIGHT SIDE ----------
  caja(X1, 26.9, 3.6, YT + 0.4, 4.8, 8.3, 'concreto', 0xd6d3ca);
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    ventana('der', 8.6, 13.4, y + SP, y + H - 0.1, X1, {vidrio: VID, marco: LINEA, grosor: 0.05, nx: 4, ny: 2});
    ventana('der', 15.5, 19.5, y + 1.1, y + H - 0.3, X1, {vidrio: VID, marco: LINEA, nx: 3, ny: 1});
  }

  // ---------- BACK ----------
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    rejilla(X0 + 0.5, X1 - 0.5, y + 0.95, y + H - 0.3, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.15, a1 - 0.15, b0, b1, ZB, {vidrio: VID, marco: LINEA, nx: 2, ny: 1});
    });
  }
  for (let i = 0; i < 6; i++) ventana('fondo', 5 + i * 3.6, 7.6 + i * 3.6, 4.4, 6.1, ZB, {vidrio: VOSC, marco: LINEA, nx: 2, ny: 1});
  for (let i = 0; i < 8; i++) ventana('fondo', 2 + i * 4.5, 4.4 + i * 4.5, 1.2, 2.8, 28.5, {vidrio: VOSC, marco: LINEA, nx: 2, ny: 1});

  // ---------- SECOND FLOOR ----------
  pano('frente', 4.45, 20.6, 3.88, 6.2, 1.3, 'vidrio', VOSC);
  caja(4.4, 20.7, 6.2, 6.47, 1.22, 1.34, 'liso', NEGRO);
  caja(4.4, 20.7, 3.88, 3.95, 1.24, 1.34, 'metal', 0x9a9da0);
  for (const x of [4.4, 15.6, 20.45]) caja(x, x + 0.14, 3.88, 6.22, 1.18, 1.34, 'metal', 0xc3c6c8);
  for (let i = 1; i < 12; i++) {
    const x = 4.4 + i * 1.35;
    if (Math.abs(x - 15.6) > 0.4) caja(x, x + 0.02, 3.95, 6.2, 1.28, 1.33, 'metal', 0x30363a);
  }
  ventana('izq', 1.5, 7.5, 3.95, 6.2, 4.4, {vidrio: VOSC, marco: 0x9a9da0, nx: 4, ny: 1});
  // Left planted terrace
  baranda('frente', 0.85, 4.3, 3.88, 1.0, {alto: 0.85, color: 0x2c2d30, cada: 0.35});
  baranda('izq', 1.0, 12, 3.88, 0.85, {alto: 0.85, color: 0x2c2d30, cada: 0.6});
  caja(0.75, 1.6, 3.88, 4.65, 0.8, 1.6, 'liso', 0x3b3c40);
  caja(1.7, 3.6, 3.88, 4.35, 1.6, 2.4, 'liso', 0x3b3c40);
  for (let i = 0; i < 5; i++) caja(1.7 + i * 0.37, 2.12 + i * 0.37, 4.3, 4.95 + (i * 3 % 4) * 0.13, 1.55 + (i % 2) * 0.1, 2.35, 'liso', i % 2 ? 0x3d5230 : 0x4b6338);
  // Flag
  cuad([3.5, 4.5, 1.0], [3.55, 4.5, 1.0], [3.05, 6.2, 0.7], [3.0, 6.2, 0.7], 'metal', 0xc0b8a8);
  const band = [0xc94a3c, 0xe0a33a, 0x5b8a4a, 0x6a3f8c];
  for (let i = 0; i < 4; i++) {
    const y = 5.95 - i * 0.28, x = 3.07 + i * 0.083, z = 0.74 + i * 0.05;
    cuad([x, y, z], [x + 0.42, y - 0.22, z], [x + 0.47, y - 0.5, z + 0.05], [x + 0.083, y - 0.28, z + 0.05], 'liso', band[i]);
  }

  // ---------- GROUND FLOOR ----------
  pano('frente', 1.5, 19.9, 0.05, 3.15, 1.5, 'vidrio', VOSC);
  caja(1.4, 20, 0, 0.12, 1.44, 1.54, 'metal', 0x55585a);
  caja(1.4, 20, 3.0, 3.16, 1.42, 1.54, 'metal', 0x4a4b4e);
  for (const x of [3.6, 5.8, 8.4, 13.2, 15.6, 17.8]) caja(x, x + 0.025, 0.1, 3.05, 1.47, 1.54, 'metal', 0x596064);
  for (let i = 0; i < 9; i++) caja(2.2 + i * 2.1, 2.4 + i * 2.1, 3.11, 3.17, 1.0, 1.15, 'liso', 0xfff3d6);
  // Slanted end piers, wider at the top
  const pier = (a, b0, b1, y, z, c) => {
    cuad([a, 0, z], [b0, 0, z], [b1, y, z], [a, y, z], 'concreto', c);
    cuad([b0, 0, z], [b0, 0, 2.3], [b1, y, 2.3], [b1, y, z], 'concreto', c);
    cuad([a, 0, z], [a, 0, 2.3], [a, y, 2.3], [a, y, z], 'concreto', c);
  };
  pier(0.72, 1.3, 1.75, 3.7, 0.75, CREMA);
  pier(20.6, 20.3, 19.8, 3.7, 0.75, CREMA);
  pier(20.78, 21.6, 21.35, Y0 - 0.1, 0.9, BLANCO);

  // Entrance
  for (const x of [9.25, 11.0]) caja(x, x + 0.08, 0, 3.15, 1.38, 1.54, 'metal', 0xb4b8ba);
  caja(10.13, 10.16, 0.1, 2.5, 1.45, 1.54, 'metal', 0x8b9092);
  caja(10.0, 10.04, 0.8, 1.6, 1.4, 1.52, 'metal', 0xc8cccd);
  caja(10.25, 10.29, 0.8, 1.6, 1.4, 1.52, 'metal', 0xc8cccd);
  caja(9.33, 11.0, 2.5, 3.08, 1.42, 1.54, 'liso', 0xe9ebe6);
  aviso('frente', 9.82, 10.97, 2.62, 2.96, 1.41, 'GOETHE-INSTITUT', {fondo: 0xe9ebe6, tinta: VERDE});
  // Goethe logo: open concentric arcs and a small ring
  const arco = (cx, cy, r0, r1, g0, g1, n, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180, b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  const logo = (cx, cy, s, z, col) => {
    arco(cx, cy, 0.76 * s, s, 90, 360, 14, z, col);
    arco(cx, cy, 0.4 * s, 0.64 * s, 90, 360, 12, z, col);
    arco(cx + 0.55 * s, cy + 0.6 * s, 0.2 * s, 0.34 * s, 0, 360, 10, z, col);
  };
  logo(9.57, 2.77, 0.2, 1.41, VERDE);
  // Grey poster with logo
  caja(6.8, 7.9, 0.6, 2.6, 1.45, 1.54, 'liso', 0xa19f96);
  logo(7.35, 2.02, 0.3, 1.44, 0x2d2d2d);
  aviso('frente', 6.95, 7.75, 1.36, 1.6, 1.44, 'GOETHE', {fondo: 0xa19f96, tinta: 0x2d2d2d});
  aviso('frente', 6.95, 7.75, 1.12, 1.36, 1.44, 'INSTITUT', {fondo: 0xa19f96, tinta: 0x2d2d2d});
  // Coloured strip and notices
  const tiras = [0x8cc63f, 0x6b3f94, 0xe6a23a, 0xe2562f, 0x9bcb3c];
  for (let i = 0; i < 5; i++) caja(9.48, 9.74, 0.5 + i * 0.29, 0.79 + i * 0.29, 1.46, 1.54, 'liso', tiras[i]);
  caja(10.4, 10.62, 1.5, 2.05, 1.46, 1.54, 'liso', 0xc9cac8);
  caja(11.5, 11.95, 1.45, 2.1, 1.46, 1.54, 'liso', 0xdcdde0);
  caja(11.78, 11.93, 1.5, 1.95, 1.45, 1.53, 'liso', 0x55565c);

  // Timber planters
  const maceta = (a, b, s) => {
    caja(a, b, 0, 0.45, 0.8, 1.35, 'liso', MADERA);
    caja(a, b, 0.22, 0.24, 0.785, 0.81, 'liso', 0x2f1c17);
    for (let j = 0; j < 3; j++) {
      const w = (b - a) / 3;
      caja(a + j * w - 0.02, a + (j + 1) * w + 0.02, 0.43, 0.7 + ((s * 2 + j * 3) % 4) * 0.05, 0.76 + ((s + j) % 2) * 0.06, 1.38, 'liso', (s + j) % 2 ? 0x55753a : 0x6f9148);
    }
  };
  for (let i = 0; i < 8; i++) maceta(1.45 + i * 0.95, 2.33 + i * 0.95, i);
  for (let i = 0; i < 9; i++) maceta(11.4 + i * 0.95, 12.28 + i * 0.95, i + 1);

  // ---------- LOBBY 93-52 ----------
  ventana('frente', 21.6, 25.1, 0.05, 2.5, 2.2, {vidrio: 0x6f8685, marco: 0xa9adae, nx: 3, ny: 1});
  caja(21.4, 25.3, 2.5, 3.35, 1.95, 2.25, 'liso', BLANCO);
  aviso('frente', 22.4, 23.5, 2.75, 3.1, 1.93, '93-52', {fondo: 0x6f7a76, tinta: 0xffffff});
  ventana('frente', 21.5, 26.3, 3.65, 6.35, 2.2, {vidrio: VOSC, marco: LINEA, nx: 3, ny: 1});
  caja(24.2, 24.32, 0, Y0 - 0.1, 1.75, 1.9, 'metal', 0xb9bcbd);
  ventana('der', 2.4, 5.9, 0.05, 2.8, 25.2, {vidrio: 0x6f8685, marco: 0xa9adae, nx: 3, ny: 1});
  // Oblique canopy beneath the tower
  cuad([20.8, Y0 - 0.05, ZF], [26.4, Y0 - 0.05, ZF], [25.8, Y0 - 0.2, 0.05], [21.2, Y0 - 0.2, 0.05], 'metal', 0xc0c2c3);
  cuad([20.8, Y0 + 0.02, ZF], [26.4, Y0 + 0.02, ZF], [25.8, Y0 - 0.08, 0.05], [21.2, Y0 - 0.08, 0.05], 'metal', GRIS);
  cuad([21.2, Y0 - 0.2, 0.05], [25.8, Y0 - 0.2, 0.05], [25.8, Y0 - 0.08, 0.05], [21.2, Y0 - 0.08, 0.05], 'metal', GRIS);

  // ---------- PUBLIC PARKING ENTRANCE ----------
  caja(25.2, 31.4, 2.85, 3.65, 1.5, 6.1, 'liso', 0x2b2c30);
  aviso('frente', 25.25, 26.15, 2.87, 3.63, 1.48, 'P', {fondo: 0x2f5fb3, tinta: 0xffffff});
  aviso('frente', 26.15, 30.6, 2.87, 3.63, 1.48, 'PÚBLICO', {fondo: 0x2b2c30, tinta: 0xffffff});
  caja(31.1, 31.4, 0, 2.9, 1.6, 1.9, 'concreto', 0x9b9993);
  pano('frente', 25.5, 31, 0, 2.8, 5.97, 'liso', 0x1e1f21);
  ventana('frente', 31.6, 33.4, 1.0, 2.7, 6, {vidrio: VOSC, marco: LINEA, nx: 2, ny: 1});
  techo(X1 + 0.1, 33.6, 6.1, ZB, 3.62, 'concreto', 0x85837d);
  techo(33.6, 37.8, 15.1, ZB, 3.62, 'concreto', 0x85837d);

  // ---------- ROOF ----------
  caja(5.8, 24.8, YT + 0.1, 23.32, 1.6, 9, 'liso', 0xa3a5a6);
  caja(5.8, 24.8, 23.3, 23.6, -0.35, 9.2, 'metal', 0xa2a5a7);      // long roof visor
  for (const [a, b, e] of [[4.0, 5.85, 4.0], [24.75, 26.6, 26.48]]) { // open end frames
    caja(a, b, 23.42, 23.58, -0.35, -0.2, 'metal', 0xc9cccd);
    caja(a, b, 23.42, 23.58, 4.6, 4.75, 'metal', 0xc9cccd);
    caja(e, e + 0.12, 23.42, 23.58, -0.35, 4.75, 'metal', 0xc9cccd);
  }
  caja(4.3, 4.42, YT, 23.45, 4.6, 4.72, 'metal', 0xb9bcbd);
  caja(26.2, 26.32, YT, 23.45, 4.6, 4.72, 'metal', 0xb9bcbd);
  baranda('izq', 0.9, 4.7, YT + 0.15, X0 + 0.08, {alto: 0.75, color: 0x9a9da0, cada: 0.7});
  baranda('der', 0.9, 4.7, YT + 0.15, X1 - 0.08, {alto: 0.75, color: 0x9a9da0, cada: 0.7});
  baranda('frente', 4.3, 5.8, YT + 0.15, ZF + 0.08, {alto: 0.75, color: 0x9a9da0, cada: 0.7});
  baranda('frente', 24.8, 26.3, YT + 0.15, ZF + 0.08, {alto: 0.75, color: 0x9a9da0, cada: 0.7});
  baranda('fondo', X0 + 0.1, X1 - 0.1, YT + 0.15, ZB - 0.1, {alto: 0.75, color: 0x9a9da0, cada: 1.2});
  caja(10, 17, YT + 0.1, 23.5, 12, 18, 'concreto', 0xc4c1b8);      // lift and plant room
  caja(3.5, 9, YT + 0.1, 23.5, 16, 21.8, 'liso', 0xb0b2b3);        // rear roof volume
  for (let i = 0; i < 3; i++) caja(19 + i * 2, 20.2 + i * 2, YT + 0.1, 23.3, 14, 15.4, 'metal', 0x9b9e9f);
}
