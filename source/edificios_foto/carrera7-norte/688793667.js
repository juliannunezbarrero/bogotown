export const medidas = { ancho: 21.0, fondo: 25.2, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e6ea, ZOC = 0xb4b7ba, ROJO = 0x935258, ROJO2 = 0x7c4249, GRIS = 0xc9cbcc, BAJO = 0xd4d6d8;
  const V = { vidrio: 0x55636c, marco: 0xb9bec2, grosor: 0.06, saliente: 0.05 };
  const op = (nx, ny) => ({ vidrio: V.vidrio, marco: V.marco, grosor: V.grosor, saliente: V.saliente, nx: nx, ny: ny });

  // ---------- Right wing: long gabled volume, gable end to the street ----------
  const X0 = 15.1, X1 = 19.9, XC = 17.5, ZF = 25.0, H = 4.45;
  caja(X0, X1, 0, H, 0, 9.5, 'liso', BL);
  caja(X0, 18.8, 0, H, 9.5, 11, 'liso', BL);
  caja(18.8, X1, 2.75, H, 9.5, 11, 'liso', BL);
  caja(X0, X1, 0, H, 11, ZF, 'liso', BL);
  const ry = x => 5.2 - Math.abs(x - XC) / 3.5 * 0.9;
  for (const z of [0, ZF]) {
    cuad([X0, H, z], [XC, H, z], [XC, 5.12, z], [X0, ry(X0) - 0.05, z], 'liso', BL);
    cuad([XC, H, z], [X1, H, z], [X1, ry(X1) - 0.05, z], [XC, 5.12, z], 'liso', BL);
  }

  // Roof with wide side eaves
  const RZ0 = -0.45, RZ1 = 25.2, T = 0.1;
  for (const xe of [14.0, 21.0]) {
    const ye = ry(xe);
    cuad([xe, ye, RZ0], [XC, 5.2, RZ0], [XC, 5.2, RZ1], [xe, ye, RZ1], 'metal', ROJO);
    cuad([xe, ye - T, RZ0], [XC, 5.2 - T, RZ0], [XC, 5.2 - T, RZ1], [xe, ye - T, RZ1], 'liso', BAJO);
    for (const z of [RZ0, RZ1]) {
      cuad([xe, ye - T, z], [XC, 5.2 - T, z], [XC, 5.2, z], [xe, ye, z], 'metal', GRIS);
    }
    cuad([xe, ye - T, RZ0], [xe, ye - T, RZ1], [xe, ye, RZ1], [xe, ye, RZ0], 'metal', GRIS);
    // sheet ribs
    for (let i = 0; i < 32; i++) {
      const z = RZ0 + 0.3 + i * 0.8;
      cuad([xe, ye + 0.015, z], [XC, 5.215, z], [XC, 5.215, z + 0.09], [xe, ye + 0.015, z + 0.09], 'metal', ROJO2);
    }
  }
  caja(XC - 0.14, XC + 0.14, 5.14, 5.25, RZ0, RZ1, 'metal', ROJO2);

  // White steel trusses holding the eaves
  function cercha(lado, z) {
    const xw = lado < 0 ? X0 : X1;
    const xe = lado < 0 ? 14.08 : 20.92;
    const xm = (xw + xe) / 2;
    const a = Math.min(xw, xe), b = Math.max(xw, xe);
    const yb = 3.3, w = 0.035;
    caja(a, b, yb, yb + 0.07, z - w, z + w, 'metal', 0xeceeef);
    caja(a, b, 3.78, 3.83, z - w, z + w, 'metal', 0xeceeef);
    for (const x of [xe, xm]) {
      caja(x - w, x + w, yb, ry(x) - T + 0.02, z - w, z + w, 'metal', 0xeceeef);
    }
    cuad([xw, yb, z], [xw, yb + 0.08, z], [xm, ry(xm) - T, z], [xm, ry(xm) - T - 0.08, z], 'metal', 0xeceeef);
    cuad([xm, yb, z], [xm, yb + 0.08, z], [xe, ry(xe) - T, z], [xe, ry(xe) - T - 0.08, z], 'metal', 0xeceeef);
  }
  for (const z of [0.06, 3.6]) cercha(-1, z);
  for (const z of [18.4, 24.9]) cercha(-1, z);
  for (const z of [0.06, 3.6, 9.1, 14.9, 20.6, 24.9]) cercha(1, z);

  // Street gable: blank wall with a small wall lamp
  caja(17.35, 17.62, 2.92, 3.06, -0.12, 0, 'metal', 0x9a8a68);
  pano('frente', X0, X1, 0, 0.18, -0.012, 'concreto', ZOC);

  // Right side: windows, entrance and emblems
  const der = [[0.8, 2.9, 4], [4.4, 5.6, 2], [6.5, 8.5, 4], [11.7, 13.2, 2], [17.7, 20.1, 4], [21.2, 23.4, 3]];
  for (const [a, b, n] of der) {
    ventana('der', a, b, 2.05, 3.05, X1, op(n, 2));
    caja(X1, X1 + 0.08, 1.98, 2.05, a - 0.05, b + 0.05, 'concreto', 0xcfd1d2);
  }
  pano('der', 0, 9.5, 0, 0.2, X1 + 0.012, 'concreto', ZOC);
  pano('der', 11, ZF, 0, 0.2, X1 + 0.012, 'concreto', ZOC);
  ventana('der', 9.6, 10.9, 0.05, 2.65, 18.8, { vidrio: 0x2f383d, marco: 0x8b9195, grosor: 0.07, saliente: 0.05, nx: 2, ny: 4 });
  caja(18.8, 20.1, 0, 0.06, 9.5, 11, 'concreto', 0xa9a9a5);

  function disco(zc, yc, r, x, color) {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 0.5) / n * Math.PI * 2, c = (i + 1) / n * Math.PI * 2;
      cuad([x, yc, zc],
        [x, yc + r * Math.sin(a), zc + r * Math.cos(a)],
        [x, yc + r * Math.sin(b), zc + r * Math.cos(b)],
        [x, yc + r * Math.sin(c), zc + r * Math.cos(c)], 'liso', color);
    }
  }
  disco(6.05, 1.55, 0.46, X1 + 0.015, 0xa52a2c);
  disco(6.05, 1.55, 0.30, X1 + 0.025, 0x2c3034);
  disco(6.05, 1.55, 0.16, X1 + 0.035, 0xd0a53a);

  // Triangular cavalry emblem
  const tx = X1 + 0.015, tz = 14.2;
  cuad([tx, 1.05, tz - 0.5], [tx, 1.05, tz + 0.5], [tx, 2.0, tz + 0.02], [tx, 2.0, tz - 0.02], 'liso', 0x24282c);
  cuad([tx + 0.01, 1.5, tz - 0.23], [tx + 0.01, 1.5, tz + 0.23], [tx + 0.01, 1.9, tz + 0.02], [tx + 0.01, 1.9, tz - 0.02], 'liso', 0xe0b52e);
  cuad([tx + 0.01, 1.1, tz - 0.42], [tx + 0.01, 1.1, tz], [tx + 0.01, 1.5, tz], [tx + 0.01, 1.5, tz - 0.23], 'liso', 0x2b4c94);
  cuad([tx + 0.01, 1.1, tz], [tx + 0.01, 1.1, tz + 0.42], [tx + 0.01, 1.5, tz + 0.23], [tx + 0.01, 1.5, tz], 'liso', 0xb42c2c);

  // Courtyard-side windows of the right wing
  ventana('izq', 1.1, 3.2, 2.05, 3.05, X0, op(4, 2));
  ventana('izq', 4.2, 5.1, 2.05, 3.05, X0, op(2, 2));
  pano('izq', 0, 5.9, 0, 0.18, X0 - 0.012, 'concreto', ZOC);
  ventana('izq', 19.2, 21.2, 2.05, 3.05, X0, op(4, 2));
  ventana('izq', 22.4, 23.6, 2.05, 3.05, X0, op(2, 2));

  // Back gable
  ventana('fondo', 16.4, 18.6, 2.05, 3.05, ZF, op(4, 2));
  pano('fondo', X0, X1, 0, 0.18, ZF + 0.012, 'concreto', ZOC);

  // ---------- Left wing: lower, set back, ridge parallel to the street ----------
  const W0 = 0.15, Z0 = 5.9, Z1 = 16.8, ZC = 11.35, HL = 3.72;
  caja(W0, X0, 0, HL, Z0, Z1, 'liso', BL);
  const rz = z => 4.9 - Math.abs(z - ZC) / 6.1 * 1.2;
  cuad([W0, HL, Z0], [W0, HL, ZC], [W0, 4.82, ZC], [W0, rz(Z0) - 0.05, Z0], 'liso', BL);
  cuad([W0, HL, ZC], [W0, HL, Z1], [W0, rz(Z1) - 0.05, Z1], [W0, 4.82, ZC], 'liso', BL);
  for (const ze of [5.25, 17.45]) {
    const ye = rz(ze);
    cuad([0, ye, ze], [X0, ye, ze], [16.3, 4.9, ZC], [0, 4.9, ZC], 'metal', ROJO);
    cuad([0, ye - T, ze], [X0, ye - T, ze], [X0, 4.8, ZC], [0, 4.8, ZC], 'liso', BAJO);
    cuad([0, ye - T, ze], [X0, ye - T, ze], [X0, ye, ze], [0, ye, ze], 'metal', GRIS);
    cuad([0, ye - T, ze], [0, 4.8, ZC], [0, 4.9, ZC], [0, ye, ze], 'metal', GRIS);
    for (let i = 0; i < 19; i++) {
      const x = 0.25 + i * 0.8;
      cuad([x, ye + 0.015, ze], [x + 0.09, ye + 0.015, ze], [x + 0.09, 4.915, ZC], [x, 4.915, ZC], 'metal', ROJO2);
    }
  }
  caja(0, 16.2, 4.84, 4.95, ZC - 0.13, ZC + 0.13, 'metal', ROJO2);

  // Street-facing windows of the left wing
  for (const [a, b, n] of [[1.6, 3.3, 3], [6.2, 8.1, 4], [11.7, 13.6, 4]]) {
    ventana('frente', a, b, 2.1, 3.0, Z0, op(n, 2));
    caja(a - 0.05, b + 0.05, 2.03, 2.1, Z0 - 0.08, Z0, 'concreto', 0xcfd1d2);
  }
  pano('frente', W0, X0, 0, 0.18, Z0 - 0.012, 'concreto', ZOC);
  // small wall lamp and downpipe at the inner corner
  caja(9.95, 10.15, 2.55, 2.68, Z0 - 0.1, Z0, 'metal', 0x8d8f90);
  caja(14.45, 14.55, 0, 3.7, Z0 - 0.1, Z0, 'metal', 0xc3c7ca);

  // Rear facade and left end (inferred)
  for (const [a, b, n] of [[1.6, 3.5, 4], [5.0, 6.9, 4], [11.4, 13.3, 4]]) {
    ventana('fondo', a, b, 2.1, 3.0, Z1, op(n, 2));
  }
  caja(8.5, 9.5, 0, 2.2, Z1, Z1 + 0.05, 'metal', 0x7d8488);
  pano('fondo', W0, 8.5, 0, 0.18, Z1 + 0.012, 'concreto', ZOC);
  pano('fondo', 9.5, X0, 0, 0.18, Z1 + 0.012, 'concreto', ZOC);
  ventana('izq', 8.0, 9.6, 2.1, 3.0, W0, op(3, 2));
  ventana('izq', 13.0, 14.6, 2.1, 3.0, W0, op(3, 2));
  pano('izq', Z0, Z1, 0, 0.18, W0 - 0.012, 'concreto', ZOC);
}
