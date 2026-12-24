export const medidas = { ancho: 26.2, fondo: 37.7, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c604a, BR2 = 0x8a5341, BR3 = 0x7a483a, NEG = 0x1d1d1f, LIN = 0x8d8877;
  const VID = 0x55626b, CORT = 0xb4bab8, VERDE = 0x7fa79c, MV = 0x34524b, TEJA = 0x9a3f38;
  const S = 2.2;            // building set back behind the garden wall
  const C = S + 2.2;        // front of the core
  const T = 1.8, P = 2.65;  // raised garden level, storey height
  const H = 15.2;           // main roof
  const ZB = 18;            // back of the main body
  const R = 25.85;
  const fy = k => T + P * k;

  // window with concrete lintel and brick sill
  const V = (a0, a1, y0, y1, p, o) => {
    ventana('frente', a0, a1, y0, y1, p, Object.assign({ vidrio: VID, marco: NEG }, o || {}));
    caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.1, p - 0.09, p + 0.05, 'concreto', LIN);
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.2, y0, p - 0.05, p + 0.05, 'ladrillo', BR3);
  };

  // ---------- garden wall, terrace and fence ----------
  caja(0, 26.1, 0, T, 0, 0.35, 'ladrillo', 0xa5614a);
  caja(0, 26.05, 0, T - 0.03, 0.35, C + 0.1, 'concreto', 0xb5b4ae);
  baranda('frente', 0.05, 26.05, T, 0.18, { alto: 1.45, color: NEG, cada: 0.24 });
  for (let i = 0; i < 5; i++) {
    const x = 0.05 + i * 6.47;
    caja(x, x + 0.13, T, T + 1.65, 0.12, 0.26, 'metal', NEG);
  }
  caja(0.05, 26.05, T + 1.02, T + 1.08, 0.15, 0.21, 'metal', NEG);
  baranda('der', 0.3, S - 0.1, T - 0.03, 26.0, { alto: 1.45, color: NEG, cada: 0.24 });

  // ---------- core ----------
  caja(0, R, 0, H - 0.15, C, ZB, 'ladrillo', BR);
  techo(0, R, C, ZB, H - 0.13, 'concreto', 0x8f8a84);

  // ---------- left part: end pier, projecting bay, recessed windows ----------
  caja(0, 0.75, 0, H + 0.1, S - 0.1, C, 'ladrillo', BR2);
  caja(0.75, 2.75, 0, H, S + 1.0, C, 'ladrillo', BR);
  caja(2.75, 4.2, 0, H, S + 1.95, C, 'ladrillo', BR2);
  caja(4.2, 5.95, 0, H, S + 1.4, C, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const y = fy(k);
    ventana('der', S + 0.2, S + 0.8, y + 0.95, y + 2.2, 0.75, { vidrio: VID, marco: NEG });
    ventana('der', S + 1.15, S + 1.8, y + 0.95, y + 2.2, 2.75, { vidrio: VID, marco: NEG });
    V(2.98, 4.05, y + 0.95, y + 2.2, S + 1.95, { nx: 2, ny: k === 0 ? 4 : 1, vidrio: k === 3 ? CORT : VID });
    V(4.4, 5.8, y + 0.75, y + 2.3, S + 1.4, { nx: k === 0 ? 4 : 3, ny: k === 0 ? 5 : 1, vidrio: k >= 3 ? CORT : VID });
    if (k > 0) {
      caja(4.4, 5.8, y + 0.95, y + 1.0, S + 1.32, S + 1.42, 'metal', NEG);
      caja(1.0, 1.25, y + 0.35, y + 0.55, S + 0.93, S + 1.02, 'metal', 0x9a978e);
    }
  }

  // ---------- chimney piers ----------
  const chimenea = (x0, x1) => {
    const xc = (x0 + x1) / 2;
    caja(x0, x1, 0, 17.6, S - 0.3, S + 0.7, 'ladrillo', BR);
    caja(x0, x1, 0, 16.9, S + 0.7, S + 1.5, 'ladrillo', BR);
    caja(x0, x1, 0, 16.2, S + 1.5, C + 0.4, 'ladrillo', BR);
    caja(xc - 0.24, xc + 0.24, 3.2, 17.6, S - 0.34, S - 0.29, 'metal', 0x2b2726);
    caja(xc - 0.13, xc + 0.13, 3.0, 17.75, S - 0.52, S - 0.33, 'metal', NEG);
    caja(x0 - 0.06, x1 + 0.06, 17.6, 17.7, S - 0.36, S + 0.76, 'concreto', 0x4a4541);
    caja(xc - 0.18, xc + 0.18, 17.7, 18.0, S - 0.3, S + 0.1, 'metal', 0x2f2f31);
    caja(xc - 0.26, xc + 0.26, 18.0, 18.08, S - 0.38, S + 0.18, 'metal', 0x2f2f31);
    caja(xc - 0.1, xc + 0.1, 18.08, 18.2, S - 0.2, S, 'metal', 0x2f2f31);
  };
  chimenea(5.95, 6.95);
  chimenea(15.9, 16.95);

  // ---------- middle block ----------
  const M = S + 0.9;
  const b0 = 11.55, b1 = 13.62, mx = 13.78;
  caja(6.95, b0, 0, H, M, C, 'ladrillo', BR);
  caja(b1, mx, 0, H, M, C, 'ladrillo', BR);
  const g1a = fy(1) + 0.5, g1b = fy(1) + 2.3, g3a = fy(3) + 0.6, g3b = fy(3) + 2.3;
  caja(b0, b1, 0, g1a, M, C, 'ladrillo', BR);
  caja(b0, b1, g1b, g3a, M, C, 'ladrillo', BR);
  caja(b0, b1, g3b, H, M, C, 'ladrillo', BR);
  // small windows only on alternate storeys
  for (const k of [0, 2, 4]) {
    const y = fy(k);
    V(9.2, 10.35, y + 0.85, y + 2.2, M, { nx: k ? 2 : 4, ny: k ? 1 : 5 });
  }
  // bay column
  V(11.6, 13.6, fy(0) + 0.65, fy(0) + 2.3, M, { nx: 8, ny: 5, vidrio: 0x30383c });
  V(11.65, 13.6, fy(2) + 0.85, fy(2) + 2.25, M, { nx: 2, vidrio: 0x98a3a6 });
  V(11.95, 13.6, fy(4) + 0.9, fy(4) + 2.15, M, { nx: 2 });
  // caged balcony with plants
  ventana('frente', b0 + 0.05, b1 - 0.05, g1a, g1b, C, { nx: 3, vidrio: 0x3a4448, marco: NEG });
  for (let i = 0; i <= 10; i++) {
    const x = b0 + (b1 - b0 - 0.03) * i / 10;
    caja(x, x + 0.03, g1a, g1b, M - 0.05, M - 0.02, 'metal', NEG);
  }
  for (let j = 0; j <= 7; j++) {
    const y = g1a + (g1b - g1a - 0.03) * j / 7;
    caja(b0, b1, y, y + 0.03, M - 0.05, M + 0.01, 'metal', NEG);
  }
  for (let i = 0; i < 6; i++) {
    const x = b0 + 0.12 + i * 0.32;
    caja(x, x + 0.22, g1a, g1a + 0.35 + (i * 3 % 4) * 0.2, M + 0.15, M + 0.4, 'liso', i % 2 ? 0x3f6233 : 0x57703a);
  }
  caja(b0 - 0.05, mx, g1b, g1b + 0.1, M - 0.08, M + 0.05, 'concreto', LIN);
  // open balcony
  ventana('frente', b0 + 0.05, b1 - 0.05, g3a, g3b - 0.3, C, { nx: 3, vidrio: VID, marco: NEG });
  pano('frente', b0, b1, g3b - 0.3, g3b, C - 0.02, 'liso', 0xc4c1ba);
  baranda('frente', b0, b1, g3a, M + 0.06, { alto: 0.35, color: NEG, cada: 0.35 });
  caja(b0 - 0.05, mx, g3b, g3b + 0.1, M - 0.08, M + 0.05, 'concreto', LIN);
  // service conduit and meter boxes
  caja(8.95, 8.99, T, fy(2) + 0.2, M - 0.04, M + 0.01, 'metal', 0x3a302c);
  caja(8.85, 9.1, fy(2) + 0.2, fy(2) + 0.45, M - 0.1, M + 0.01, 'metal', 0x9a978e);

  // ---------- recessed window column beside chimney ----------
  const Q = S + 1.4;
  caja(mx, 15.9, 0, H - 0.4, Q, C, 'ladrillo', BR2);
  for (let k = 0; k < 5; k++) {
    const y = fy(k);
    if (k === 0) V(mx + 0.05, 15.82, y + 0.4, y + 2.3, Q, { nx: 8, ny: 6, vidrio: 0x2c3336 });
    else if (k % 2) V(14.1, 15.65, y + 0.75, y + 2.15, Q, { nx: 2, vidrio: k === 3 ? CORT : VID });
    else {
      V(mx + 0.05, 15.82, y + 0.65, y + 2.2, Q, { nx: 3, saliente: 0.12, vidrio: k === 2 ? 0xa9aeac : VID });
      caja(mx + 0.05, 15.82, y + 0.88, y + 0.94, Q - 0.13, Q + 0.02, 'metal', NEG);
    }
  }

  // ---------- recess between chimney 2 and right block ----------
  caja(16.95, 17.6, 0, H - 0.4, S + 1.3, C, 'ladrillo', BR);
  caja(17.6, 19.8, 0, H - 0.9, S + 1.9, C, 'ladrillo', BR2);
  for (let k = 0; k < 5; k++) {
    const y = fy(k);
    V(17.95, 19.3, y + 0.85, y + 2.15, S + 1.9, { nx: k ? 2 : 4, ny: k ? 1 : 4, vidrio: k === 1 ? 0x8f9a9c : VID });
  }

  // ---------- right block with corner windows ----------
  caja(19.8, R, 0, H, S, C, 'ladrillo', BR);
  let yPrev = 0;
  for (let k = 0; k < 5; k++) {
    const y = fy(k), y0 = y + 0.8, y1 = y + 2.15;
    V(21.0, 21.5, y + 0.8, y + 2.2, S, { vidrio: VID });
    V(24.0, R, y0, y1, S, { nx: k ? 2 : 5, ny: k ? 1 : 2, vidrio: CORT });
    ventana('der', S + 0.02, S + 1.3, y0, y1, R, { vidrio: 0x9fb0b2, marco: NEG });
    caja(R, 26.15, yPrev, y0, S, S + 1.5, 'ladrillo', BR);
    yPrev = y1;
  }
  caja(R, 26.15, yPrev, H, S, S + 1.5, 'ladrillo', BR);
  pano('frente', 25.0, 25.5, fy(1) + 0.05, fy(1) + 0.3, S - 0.02, 'liso', 0x2f6b56);

  // ---------- parapets ----------
  caja(19.75, 26.17, H, H + 0.08, S - 0.04, S + 0.25, 'concreto', 0x5c4a42);
  caja(6.95, mx, H, H + 0.08, M - 0.04, M + 0.25, 'concreto', 0x5c4a42);
  caja(0.75, 5.95, H, H + 0.08, C - 0.2, C + 0.1, 'concreto', 0x5c4a42);
  caja(R - 0.25, R, H - 0.2, H + 0.4, C, ZB, 'ladrillo', BR);
  caja(0, 0.25, H - 0.2, H + 0.4, C, ZB, 'ladrillo', BR);
  caja(0.25, R - 0.25, H - 0.2, H + 0.4, ZB - 0.25, ZB, 'ladrillo', BR);

  // ---------- glazed roof crown, right block ----------
  {
    const x0 = 20.0, x1 = 25.75, z0 = S + 0.2, z1 = S + 5.2, ya = H + 0.6, yb = H + 1.45, d = 1.1;
    caja(x0, x1, H - 0.2, H + 0.02, z0, z1, 'concreto', 0x8f8a84);
    pano('frente', x0, x1, H, ya, z0, 'vidrio', VERDE);
    pano('der', z0, z1, H, ya, x1, 'vidrio', VERDE);
    pano('izq', z0, z1, H, ya, x0, 'vidrio', VERDE);
    pano('fondo', x0, x1, H, ya, z1, 'vidrio', VERDE);
    cuad([x0, ya, z0], [x1, ya, z0], [x1 - d, yb, z0 + d], [x0 + 0.5, yb, z0 + d], 'vidrio', VERDE);
    cuad([x1, ya, z0], [x1, ya, z1], [x1 - d, yb, z1 - 0.3], [x1 - d, yb, z0 + d], 'vidrio', VERDE);
    cuad([x0, ya, z0], [x0, ya, z1], [x0 + 0.5, yb, z1 - 0.3], [x0 + 0.5, yb, z0 + d], 'vidrio', VERDE);
    cuad([x0, ya, z1], [x1, ya, z1], [x1 - d, yb, z1 - 0.3], [x0 + 0.5, yb, z1 - 0.3], 'vidrio', VERDE);
    techo(x0 + 0.5, x1 - d, z0 + d, z1 - 0.3, yb, 'vidrio', VERDE);
    caja(x0, x1, ya - 0.03, ya + 0.03, z0 - 0.03, z0 + 0.03, 'metal', MV);
    caja(x1 - 0.03, x1 + 0.03, ya - 0.03, ya + 0.03, z0, z1, 'metal', MV);
    caja(x0 + 0.5, x1 - d, yb - 0.03, yb + 0.03, z0 + d - 0.03, z0 + d + 0.03, 'metal', MV);
    for (let i = 0; i <= 7; i++) {
      const x = x0 + (x1 - x0) * i / 7, xt = x0 + 0.5 + (x1 - d - x0 - 0.5) * i / 7;
      caja(x - 0.025, x + 0.025, H, ya, z0 - 0.03, z0 + 0.03, 'metal', MV);
      cuad([x - 0.03, ya + 0.02, z0 - 0.01], [x + 0.03, ya + 0.02, z0 - 0.01], [xt + 0.03, yb + 0.02, z0 + d - 0.01], [xt - 0.03, yb + 0.02, z0 + d - 0.01], 'metal', MV);
    }
    for (let i = 1; i <= 5; i++) {
      const z = z0 + (z1 - z0) * i / 5;
      caja(x1 - 0.03, x1 + 0.03, H, ya, z - 0.05, z, 'metal', MV);
    }
  }

  // ---------- lean-to conservatories ----------
  const inver = (x0, x1, z0, z1, y0, ya, yb, n) => {
    pano('frente', x0, x1, y0, ya, z0, 'vidrio', VERDE);
    inclinado(x0, x1, ya, z0, yb, z1, 'vidrio', VERDE);
    for (const x of [x0, x1]) cuad([x, y0, z0], [x, y0, z1], [x, yb, z1], [x, ya, z0], 'vidrio', VERDE);
    caja(x0, x1, ya - 0.03, ya + 0.04, z0 - 0.04, z0 + 0.03, 'metal', MV);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.025, x + 0.025, y0, ya, z0 - 0.03, z0 + 0.03, 'metal', MV);
      cuad([x - 0.03, ya + 0.03, z0], [x + 0.03, ya + 0.03, z0], [x + 0.03, yb + 0.03, z1], [x - 0.03, yb + 0.03, z1], 'metal', MV);
    }
  };
  const ZP = S + 4.4;
  inver(8.0, 13.2, M + 0.3, ZP, H, H + 0.65, H + 1.5, 6);
  inver(13.8, 15.9, Q + 0.05, ZP, H - 0.4, H + 0.35, H + 1.2, 3);
  inver(16.95, 19.95, S + 2.0, ZP, H - 0.9, H + 0.3, H + 1.2, 4);

  // ---------- penthouse and tiled roofs ----------
  caja(7.4, 19.0, H - 0.2, 17.2, ZP, 13.5, 'ladrillo', BR);
  caja(7.2, 19.2, 17.2, 17.36, ZP - 0.25, 13.7, 'metal', 0x5a2b29);
  techo(7.3, 19.1, ZP - 0.15, 13.6, 17.38, 'metal', TEJA);
  for (let i = 0; i < 4; i++) {
    const x = 8.2 + i * 2.7;
    ventana('frente', x, x + 2.0, 16.55, 17.1, ZP, { nx: 2, vidrio: VID, marco: NEG });
    ventana('fondo', x, x + 1.8, 15.9, 16.95, 13.5, { nx: 2, vidrio: VID, marco: NEG });
  }
  // left gabled red roof
  {
    const x0 = 0.4, x1 = 7.4, za = C + 1.3, zr = 9.6, zb = 14, y0 = H + 0.25, y1 = 17.5;
    caja(x0, x1, H - 0.2, y0, za, zb, 'ladrillo', BR);
    inclinado(x0, x1, y0, za, y1, zr, 'metal', TEJA);
    cuad([x0, y1, zr], [x1, y1, zr], [x1, y0, zb], [x0, y0, zb], 'metal', TEJA);
    for (const x of [x0, x1]) cuad([x, y0, za], [x, y1, zr - 0.05], [x, y1, zr + 0.05], [x, y0, zb], 'ladrillo', BR);
    caja(x0, x1, y1 - 0.06, y1 + 0.06, zr - 0.12, zr + 0.12, 'metal', 0x7d322d);
    for (let i = 1; i < 14; i++) {
      const x = x0 + (x1 - x0) * i / 14;
      cuad([x - 0.03, y0 + 0.03, za], [x + 0.03, y0 + 0.03, za], [x + 0.03, y1 + 0.03, zr], [x - 0.03, y1 + 0.03, zr], 'metal', 0x84352f);
    }
    // dormer
    caja(3.6, 5.8, H - 0.1, 16.5, za - 0.5, za + 2.2, 'ladrillo', BR);
    caja(3.5, 5.9, 16.5, 16.6, za - 0.6, za + 2.3, 'metal', TEJA);
    ventana('frente', 3.8, 5.6, H + 0.3, 16.35, za - 0.5, { nx: 3, vidrio: VID, marco: NEG });
  }
  // right red roof behind the glass crown
  caja(19.2, 25.3, H - 0.2, H + 0.5, S + 5.3, 14, 'ladrillo', BR);
  inclinado(19.2, 25.3, H + 0.5, S + 5.3, H + 1.6, 10.8, 'metal', TEJA);
  cuad([19.2, H + 1.6, 10.8], [25.3, H + 1.6, 10.8], [25.3, H + 0.5, 14], [19.2, H + 0.5, 14], 'metal', TEJA);
  for (const x of [19.2, 25.3]) cuad([x, H + 0.5, S + 5.3], [x, H + 1.6, 10.75], [x, H + 1.6, 10.85], [x, H + 0.5, 14], 'ladrillo', BR);

  // ---------- rear wing ----------
  const W0 = 8, W1 = 18, WZ = 29;
  caja(W0, W1, 0, H, ZB, WZ, 'ladrillo', BR2);
  caja(W0 - 0.05, W1 + 0.05, H, H + 0.12, ZB, WZ + 0.05, 'concreto', 0x6b5a50);
  techo(W0 + 0.2, W1 - 0.2, ZB, WZ - 0.2, H + 0.14, 'concreto', 0x8f8a84);

  // ---------- side and rear windows ----------
  for (let k = 0; k < 5; k++) {
    const y = fy(k), o = { nx: 2, vidrio: VID, marco: NEG };
    for (const z of [6.2, 9.6, 14.4]) {
      if (k === 0 && z === 9.6) continue;
      ventana('der', z, z + 1.7, y + 0.85, y + 2.2, R, o);
      caja(R - 0.02, R + 0.08, y + 2.2, y + 2.3, z - 0.05, z + 1.75, 'concreto', LIN);
    }
    ventana('der', 12.4, 12.9, y + 0.85, y + 2.2, R, { vidrio: VID, marco: NEG });
    for (const x of [1.2, 4.8, 19.2, 22.8]) ventana('fondo', x, x + 1.8, y + 0.85, y + 2.2, ZB, o);
    for (const x of [8.8, 12.1, 15.4]) ventana('fondo', x, x + 1.8, y + 0.85, y + 2.2, WZ, o);
    for (const z of [19.6, 23, 26.3]) {
      ventana('izq', z, z + 1.6, y + 0.85, y + 2.2, W0, o);
      ventana('der', z, z + 1.6, y + 0.85, y + 2.2, W1, o);
    }
  }
  // side entrance
  ventana('der', 9.4, 11.4, 0.05, 2.5, R, { nx: 2, vidrio: 0x3f4a4e, marco: NEG });
  caja(R - 0.05, 26.18, 2.6, 2.75, 9.1, 11.7, 'concreto', LIN);
}
