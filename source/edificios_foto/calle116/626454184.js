export const medidas = { ancho: 17, fondo: 22.7, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7a6551, BD = 0x4b3b31, NEG = 0x17181b, MAR = 0x202226, CRE = 0xd8d1bd;
  const VID = 0x33404a, VOS = 0x232b32, GRIS = 0x8b8d8c, VERDE = 0x4d6b35;
  const X0 = 3.5, X1 = 13.9, H = 17, ZB = 22.5;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.8, 1.0, ZB, 'ladrillo', BD);              // ground floor, set back
  caja(X0 + 0.25, X1, 4.8, 16.6, 0.3, ZB, 'ladrillo', BR);    // upper core
  techo(X0 + 0.25, X1, 0.3, ZB, 16.63, 'concreto', 0x8f8c86);
  // brick skin of the left side, around the recessed window
  caja(X0, X0 + 0.25, 4.8, H, 0, 5.1, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 4.8, H, 18.1, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 15.1, H, 5.1, 18.1, 'ladrillo', BR);
  caja(X0, X0 + 0.25, 4.8, 8.2, 5.1, 18.1, 'ladrillo', BR);
  // brick frame of the main facade
  caja(X0 + 0.25, 4.1, 4.8, H, 0, 0.3, 'ladrillo', BR);
  caja(13.3, X1, 4.8, H, 0, 0.3, 'ladrillo', BR);
  caja(4.1, 13.3, 15.4, H, 0, 0.3, 'ladrillo', BR);
  // parapets
  caja(X0 + 0.25, X1, 16.6, H, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(X1 - 0.25, X1, 16.6, H, 11, ZB - 0.25, 'ladrillo', BR);
  // right strip and taller stair volume
  caja(X1, 17, 0, 18.8, 1.5, 11, 'ladrillo', BR);
  caja(11, X1, 16.6, 18.8, 1.5, 11, 'ladrillo', BR);
  techo(11.2, 16.8, 1.7, 10.8, 18.82, 'concreto', 0x8f8c86);
  caja(X1, 17, 0, 16.6, 11, ZB, 'ladrillo', BR);
  techo(X1, 17, 11, ZB, 16.63, 'concreto', 0x8f8c86);
  // roof equipment and antenna
  caja(6, 8, 16.6, 17.5, 13, 15, 'metal', 0x9a9d9e);
  caja(9, 10.4, 16.6, 17.3, 16, 17.6, 'metal', 0x85898b);
  caja(14.4, 14.48, 18.8, 20, 3, 3.08, 'metal', 0x777b7e);
  caja(14.3, 14.8, 19.85, 20, 2.96, 3.12, 'metal', 0x777b7e);

  // ---------- main facade: upper floors ----------
  const P = 0.3;
  pano('frente', 4.1, 13.3, 5.9, 15.4, P - 0.01, 'liso', NEG);
  // top floor: strip above, two large black blinds
  ventana('frente', 4.1, 13.3, 14.95, 15.4, P - 0.02, {vidrio: VOS, marco: MAR, nx: 4, ny: 1});
  [[4.2, 8.6], [8.75, 13.2]].forEach(([a, b]) => {
    caja(a, b, 12.2, 14.92, 0.17, P, 'liso', 0x1c1d20);
    for (let k = 1; k < 9; k++) {
      const x = a + (b - a) * k / 9;
      pano('frente', x - 0.012, x + 0.012, 12.25, 14.88, 0.16, 'liso', 0x292b2f);
    }
    caja(a, b, 12.12, 12.2, 0.12, P, 'metal', 0x34373b);
  });
  rejilla(4.1, 13.3, 11.0, 12.12, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, P - 0.02, {vidrio: 0x596a76, marco: MAR, nx: 1, ny: 2});
  });
  // Trattoria band
  caja(4.1, 13.3, 9.9, 11.0, 0.06, P, 'liso', NEG);
  aviso('frente', 7.6, 11.0, 10.02, 10.9, 0.04, 'TRATTORIA LA DIVINA COMEDIA', {fondo: NEG, tinta: 0xe9e4d6});
  aviso('frente', 4.5, 6.3, 10.2, 10.7, 0.04, 'BOGOTÁ - ARMENIA', {fondo: NEG, tinta: 0xbdb9ae});
  aviso('frente', 11.4, 13.0, 10.2, 10.7, 0.04, 'COCINA ITALIANA', {fondo: NEG, tinta: 0xbdb9ae});
  // round cream emblem
  for (let k = 0; k < 6; k++) {
    const t0 = Math.PI * k / 6, t1 = Math.PI * (k + 1) / 6, r = 0.38, cx = 7.1, cy = 10.46;
    cuad([cx + r * Math.cos(t0), cy + r * Math.sin(t0), 0.04], [cx + r * Math.cos(t1), cy + r * Math.sin(t1), 0.04],
         [cx + r * Math.cos(t1), cy - r * Math.sin(t1), 0.04], [cx + r * Math.cos(t0), cy - r * Math.sin(t0), 0.04], 'liso', 0xe2d9bd);
  }
  // second floor glazing: tall panes over two low rows
  rejilla(4.1, 13.3, 7.3, 9.9, 7, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, P - 0.02, {vidrio: VID, marco: MAR});
  });
  rejilla(4.1, 13.3, 5.9, 7.3, 7, 2, (a, b, c, d) => {
    ventana('frente', a, b, c, d, P - 0.02, {vidrio: VOS, marco: MAR});
  });
  caja(8.63, 8.77, 5.9, 9.9, 0.12, P, 'metal', MAR);

  // ---------- CANOA metal lettering ----------
  const MET = 0xb9bcbd, ZL = -0.16;
  const trazo = (xa, ya, xb, yb, w) => {
    const L = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / L * w / 2, ny = (xb - xa) / L * w / 2;
    const q = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([q[0][0], q[0][1], ZL], [q[1][0], q[1][1], ZL], [q[2][0], q[2][1], ZL], [q[3][0], q[3][1], ZL], 'metal', MET);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], ZL], [a[0], a[1], ZL], 'metal', 0x77797a);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    for (let k = 0; k < n; k++) {
      const a = (g0 + (g1 - g0) * k / n) * Math.PI / 180, b = (g0 + (g1 - g0) * (k + 1) / n) * Math.PI / 180;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), 0.17);
    }
  };
  arco(7.05, 16.2, 0.45, 0.4, 55, 305, 7);
  trazo(7.55, 15.8, 7.98, 16.6, 0.17); trazo(7.98, 16.6, 8.3, 15.8, 0.17);
  trazo(8.55, 15.8, 8.55, 16.6, 0.17); trazo(8.55, 16.6, 8.95, 15.8, 0.13); trazo(8.95, 15.8, 8.95, 16.6, 0.17);
  arco(9.65, 16.2, 0.43, 0.4, 0, 360, 10);
  trazo(10.2, 15.8, 10.6, 16.6, 0.17); trazo(10.6, 16.6, 10.98, 15.8, 0.17);

  // ---------- flag on the left corner ----------
  caja(3.6, 3.65, 16.9, 19.2, 0.1, 0.15, 'metal', 0xb0b0b0);
  cuad([3.63, 17.6, 0.12], [4.05, 17.8, 0.12], [4.4, 19.35, 0.12], [3.63, 19.05, 0.12], 'liso', 0x2a2630);
  cuad([3.8, 17.95, 0.1], [3.95, 18.0, 0.1], [4.15, 19.0, 0.1], [3.95, 18.95, 0.1], 'liso', 0xd8d4d4);

  // ---------- El Corral band ----------
  caja(X0, X1, 4.8, 5.9, -0.4, 0.3, 'liso', NEG);
  cuad([X0, 4.8, -0.4], [X1, 4.8, -0.4], [X1, 4.8, 1.0], [X0, 4.8, 1.0], 'liso', 0x222120);
  aviso('frente', 5.6, 7.2, 4.88, 5.86, -0.43, 'EL CORRAL', {fondo: 0x9c4a22, tinta: 0xf3d9a0});
  aviso('frente', 7.4, 10.0, 4.98, 5.72, -0.43, 'EL CORRAL', {fondo: NEG, tinta: 0xf0d9ae});
  aviso('frente', 10.1, 11.7, 5.0, 5.65, -0.43, 'Gourmet', {fondo: NEG, tinta: 0xf2f2f2});

  // ---------- ground floor: door, glazing, enclosed terrace ----------
  ventana('frente', 3.75, 4.55, 0.05, 2.9, 0.98, {vidrio: 0x1b2024, marco: 0x0f1012, ny: 1});
  rejilla(4.7, 13.7, 0.3, 3.6, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.98, {vidrio: VOS, marco: MAR});
  });
  const E0 = 4.7, E1 = 13.9, ZE = -1.4;
  caja(E0, E1, 0, 0.12, ZE - 0.05, 1.0, 'concreto', 0xcfc8b6);
  caja(E0, E1, 0.12, 0.85, ZE, 1.0, 'ladrillo', 0x7d6248);
  caja(E0, E1, 0.85, 1.25, -1.2, 1.0, 'liso', 0x26272a);
  // ventilation grille, front and side
  pano('izq', -0.8, 0.5, 0.28, 0.72, E0 - 0.015, 'metal', 0x25272a);
  for (let k = 0; k < 4; k++) pano('izq', -0.75, 0.45, 0.33 + k * 0.1, 0.36 + k * 0.1, E0 - 0.03, 'metal', 0x777a7c);
  // clear curtains with black posts
  rejilla(E0, E1, 1.25, 3.4, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, -1.15, {vidrio: 0x4a5253, marco: NEG});
  });
  ventana('izq', -1.15, 1.0, 1.25, 3.4, E0, {vidrio: 0x4a5253, marco: NEG});
  pano('der', -1.15, 1.0, 1.25, 3.4, E1, 'vidrio', 0x4a5253);
  caja(E0, E1, 3.4, 3.55, -1.2, 1.0, 'liso', NEG);
  // plants in the planter
  for (let k = 0; k < 22; k++) {
    const x = E0 + 0.1 + k * 0.41, h = 0.28 + 0.14 * ((k * 7) % 5) / 4;
    caja(x, x + 0.3, 0.85, 0.95 + h, -1.37, -1.2, 'liso', k % 3 ? VERDE : 0x6d8a48);
  }
  // dark awning with pale edge, and struts
  cuad([X0, 4.35, 1.0], [X1, 4.35, 1.0], [X1, 3.75, -1.45], [X0, 3.75, -1.45], 'liso', 0x2a2b2d);
  caja(X0, X1, 3.6, 3.76, -1.48, -1.38, 'metal', 0xa9aba8);
  caja(X0, X1, 4.2, 4.42, 0.7, 1.0, 'metal', 0x8f9190);
  for (let k = 0; k < 5; k++) {
    const x = X0 + 0.3 + k * 2.44;
    cuad([x, 4.85, -0.38], [x + 0.07, 4.85, -0.38], [x + 0.07, 3.72, -1.42], [x, 3.72, -1.42], 'metal', 0x55585b);
  }

  // ---------- right strip: entrance VORE and stair windows ----------
  caja(X1, 17, 4.7, 5.7, 0.3, 1.5, 'liso', NEG);
  cuad([X1, 4.7, 0.3], [17, 4.7, 0.3], [17, 4.7, 1.5], [X1, 4.7, 1.5], 'liso', NEG);
  aviso('frente', 14.2, 16.7, 4.85, 5.55, 0.28, 'VORĒ', {fondo: NEG, tinta: 0xf4f4f4});
  ventana('frente', 14.2, 16.5, 0.05, 3.0, 1.48, {vidrio: 0x1d2326, marco: NEG, nx: 2});
  ventana('frente', 14.2, 16.5, 3.0, 4.4, 1.48, {vidrio: VOS, marco: NEG, nx: 2});
  [[6.2, 9.3], [10.2, 12.0], [12.3, 14.8]].forEach(([a, b]) => {
    ventana('frente', 14.1, 15.3, a, b, 1.48, {vidrio: 0x5b6b75, marco: MAR, ny: 2});
  });

  // ---------- left side: large recessed window ----------
  const PX = X0 + 0.23;
  rejilla(5.1, 18.1, 12.1, 15.1, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, PX, {vidrio: 0x536b7e, marco: MAR, grosor: 0.09});
  });
  rejilla(5.1, 18.1, 11.2, 12.1, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, PX, {vidrio: 0xa9bfc0, marco: MAR});
  });
  rejilla(5.1, 18.1, 8.2, 11.2, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, PX, {vidrio: VID, marco: MAR, nx: 2, ny: 3});
  });
  // floodlight on the brick wall
  caja(2.8, X0, 9.75, 9.82, 3.2, 3.27, 'metal', 0x2a2b2d);
  caja(2.5, 2.95, 9.68, 9.84, 2.95, 3.5, 'metal', 0x3a3c3e);

  // ---------- left side: cream cantilevered terrace ----------
  const T0 = 0.1, Z0 = 1.8, Z1 = 22.3;
  caja(T0, X0, 3.3, 6.1, Z0, Z1, 'liso', CRE);
  cuad([T0, 3.3, Z0], [X0, 3.3, Z0], [X0, 3.3, Z1], [T0, 3.3, Z1], 'concreto', 0x9c978a);
  [4.2, 5.1].forEach(y => {
    pano('izq', Z0, Z1, y, y + 0.02, T0 - 0.01, 'liso', 0xb3ac99);
    pano('frente', T0, X0, y, y + 0.02, Z0 - 0.01, 'liso', 0xb3ac99);
  });
  // dark interior, glass balustrade, plants
  caja(0.75, X0, 6.1, 8.1, 2.4, Z1, 'liso', 0x25231f);
  const N = 8, dz = (Z1 - Z0) / N;
  for (let i = 0; i < N; i++) {
    const a = Z0 + i * dz, b = a + dz;
    ventana('izq', a, b, 6.1, 7.05, T0 + 0.08, {vidrio: 0x6d7b78, marco: MAR, grosor: 0.05, nx: 2});
    caja(T0 + 0.05, T0 + 0.15, 6.1, 8.12, a, a + 0.1, 'metal', NEG);
    // translucent roll-down awnings
    cuad([T0 + 0.1, 8.1, a + 0.12], [T0 + 0.1, 8.1, b - 0.04], [T0, 7.4, b - 0.04], [T0, 7.4, a + 0.12], 'liso', 0x85898a);
    pano('izq', a + 0.12, b - 0.04, 7.34, 7.42, T0, 'metal', NEG);
    for (let k = 0; k < 4; k++) {
      const z = a + 0.2 + k * 0.58, h = 0.95 + 0.12 * ((i * 3 + k * 2) % 4);
      caja(0.3, 0.7, 6.1, 6.1 + h, z, z + 0.42, 'liso', (i + k) % 3 ? VERDE : 0x7a7a3c);
    }
  }
  caja(T0 + 0.05, T0 + 0.15, 6.1, 8.12, Z1 - 0.1, Z1, 'metal', NEG);
  // sloped black terrace roof and its ends
  cuad([T0, 8.1, Z0], [X0, 8.9, Z0], [X0, 8.9, Z1], [T0, 8.1, Z1], 'metal', 0x1d1e21);
  cuad([T0, 7.3, Z0 + 0.05], [X0, 7.3, Z0 + 0.05], [X0, 8.9, Z0 + 0.05], [T0, 8.1, Z0 + 0.05], 'liso', NEG);
  cuad([T0, 6.1, Z1], [X0, 6.1, Z1], [X0, 8.9, Z1], [T0, 8.1, Z1], 'liso', NEG);
  aviso('frente', 0.6, 3.1, 7.42, 8.16, Z0 + 0.02, 'TRATTORIA', {fondo: 0xb9b5aa, tinta: 0x3a3833});
  ventana('frente', T0 + 0.05, X0, 6.1, 7.3, Z0 + 0.06, {vidrio: 0x5c6765, marco: MAR, nx: 2});

  // under the terrace: garage access at the back, column
  caja(T0, X0, 0, 3.3, 19, Z1, 'liso', 0x1b1b1c);
  pano('frente', T0, X0, 2.7, 3.0, 18.98, 'liso', 0x5f8a2e);
  ventana('frente', 0.4, 1.5, 0.05, 2.4, 18.98, {vidrio: 0x2c3532, marco: NEG});
  caja(0.5, 0.85, 0, 3.3, 13, 13.35, 'concreto', 0x9a958a);

  // ---------- back facade (inferred) ----------
  [[1.0, 3.2], [6.2, 8.6], [11.3, 13.7]].forEach(([y0, y1]) => {
    rejilla(4.2, 16.4, y0, y1, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MAR, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  });
}
