export const medidas = { ancho: 17.1, fondo: 26.0, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe2e2df, W2 = 0xd3d3cf, SIDE = 0xcfcdc7, DK = 0x2b2726, FR = 0x2a2523;
  const GD = 0x35322f, GM = 0x5b534b, GL = 0x90867a, SP = 0x2c2827;
  const X0 = 0.1, X1 = 17.0, P = 0.35, TOP = 12.6;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main massing ----------
  caja(X0, X1, 3.4, TOP, P, 11.5, 'liso', SIDE);
  caja(X0, 11.8, 0, 3.4, 1.2, 11.5, 'liso', W2);
  caja(11.8, X1, 0, 3.4, 7, 11.5, 'liso', 0x4a4846);
  caja(2.8, 14.4, 0, TOP, 11.5, 17.5, 'liso', SIDE);
  caja(X0, X1, 0, TOP, 17.5, 25.9, 'liso', SIDE);
  soffit(X0, X1, 0.05, 1.2, 3.4, 0xb9b8b4);
  soffit(11.8, X1, 1.2, 7, 3.4, 0x77746f);

  // ---------- white facade skin ----------
  caja(X0, X1, 3.4, 4.85, 0.05, P, 'liso', W);
  caja(X0, X1, 11.8, 12.75, 0.05, P + 0.05, 'liso', W);
  caja(X0, 1.06, 4.85, 11.8, 0.05, P, 'liso', W);
  soffit(1.06, X1, 0.05, P, 11.8, W2);
  for (const [a, b] of [[6.4, 7.6], [9.2, 10.3]]) {
    caja(1.06, 5.45, a, b, 0.05, P, 'liso', W);
    soffit(1.06, 5.45, 0.05, P, a, W2);
    caja(11.23, X1, a, b, -0.2, P, 'liso', W);
    soffit(11.23, X1, -0.2, P, a, W2);
    // dark glazed spandrels of the central strip
    ventana('frente', 5.45, 8.55, a, b, P, {vidrio: SP, marco: FR, grosor: 0.05, saliente: 0.04});
    ventana('frente', 8.55, 11.23, a, b, P, {vidrio: SP, marco: FR, grosor: 0.05, saliente: 0.04});
  }

  // ---------- ribbon windows, irregular rhythm ----------
  const xs = [1.06, 2.26, 2.73, 4.16, 5.45, 7.62, 8.09, 8.55, 11.23, 12.6, 15.57, 16.0, 17.0];
  const rows = [
    [4.85, 6.4, [GM, GD, GM, GD, GD, GD, GM, GL, GD, GL, GD, GD]],
    [7.6, 9.2, [GM, GD, GL, GD, GL, GD, GM, GL, GD, GL, GM, GD]],
    [10.3, 11.8, [GM, GL, GL, GD, GM, GD, GD, GD, GD, GL, GM, GD]]
  ];
  for (const [a, b, cols] of rows) {
    for (let i = 0; i < cols.length; i++) {
      ventana('frente', xs[i], xs[i + 1], a, b, P, {vidrio: cols[i], marco: FR, grosor: 0.05, saliente: 0.05});
    }
  }

  // ---------- ground floor: shops on a raised plinth ----------
  caja(X0, 3.5, 0, 0.7, P, 1.2, 'concreto', 0x6b625a);
  caja(5.2, 10.3, 0, 0.7, P, 1.2, 'concreto', 0x6b625a);
  for (const [a, b] of [[3.5, 5.2], [10.3, 11.4]]) {
    for (let i = 0; i < 4; i++) {
      caja(a, b, 0, 0.175 * (i + 1), 0.2 + i * 0.22, 1.2, 'ladrillo', 0x8a6455);
    }
  }
  for (const [a, b] of [[0.2, 3.4], [5.3, 10.2]]) {
    caja(a, b, 0.7, 0.88, 0.4, 0.65, 'liso', 0x4d6136);
    baranda('frente', a, b, 0.7, 0.38, {alto: 0.5, color: 0x1f1d1c, cada: 0.25});
  }
  const shops = [
    [0.4, 1.9, GM], [1.9, 3.5, GM], [3.5, 4.95, GD],
    [5.4, 6.9, GM], [6.9, 8.35, GD], [8.6, 9.5, GM], [9.5, 10.3, 0x59303f]
  ];
  for (const [a, b, c] of shops) {
    ventana('frente', a, b, 0.72, 3.2, 1.2, {vidrio: c, marco: 0x26211f, grosor: 0.06});
  }
  aviso('frente', 8.65, 10.2, 2.85, 3.18, 1.1, 'SEX SHOP', {fondo: 0x4a1c22, tinta: 0xf2dede});
  caja(8.65, 10.2, 2.85, 3.18, 1.11, 1.2, 'liso', 0x4a1c22);
  // lobby door
  ventana('frente', 10.45, 11.4, 0.72, 3.1, 1.2, {vidrio: 0x3a2622, marco: 0x4b2d25, grosor: 0.09, nx: 2});
  // columns
  caja(X0, 0.35, 0, 3.4, 0.1, 1.2, 'liso', W);
  caja(4.98, 5.28, 0, 3.4, 0.5, 1.2, 'liso', W);
  caja(11.42, 11.8, 0, 3.4, 0.1, 1.2, 'liso', W);
  caja(16.5, X1, 0, 3.4, 0.1, 0.8, 'liso', W);
  caja(16.7, X1, 0, 3.4, 0.8, 7, 'liso', W2);

  // ---------- garage entrance ----------
  techo(11.8, 16.7, 0.4, 7, 0.03, 'concreto', 0x55524e);
  pano('frente', 12.6, 16.6, 0.03, 2.3, 6.97, 'liso', 0x1d1c1c);
  // curved white ramp wall
  const curve = [[11.8, 0.7], [12.5, 1.1], [13.1, 1.9], [13.5, 3.0], [13.7, 4.4], [13.75, 7]];
  for (let i = 0; i < curve.length - 1; i++) {
    const [xa, za] = curve[i], [xb, zb] = curve[i + 1];
    cuad([xa, 0, za], [xb, 0, zb], [xb, 1.35, zb], [xa, 1.35, za], 'liso', W);
    cuad([xa, 1.35, za], [xb, 1.35, zb], [11.8, 1.35, zb], [11.8, 1.35, za], 'liso', W2);
  }
  pano('der', 1.2, 7, 1.35, 3.4, 11.81, 'liso', 0x4b4744);
  // planter beside the shared column
  caja(15.7, 16.5, 0, 0.5, 0.25, 1.2, 'liso', W);
  caja(15.8, 16.4, 0.5, 0.8, 0.35, 1.1, 'liso', 0x596b3c);

  // ---------- signs on the fascia ----------
  caja(0.4, 4.3, 3.65, 4.45, 0, 0.05, 'liso', 0xd8587f);
  caja(8.0, 11.0, 3.6, 4.4, -0.03, 0.05, 'liso', 0xd6305c);
  aviso('frente', 8.0, 11.0, 3.6, 4.4, -0.05, 'TU DESEO', {fondo: 0xd6305c, tinta: 0xffffff});
  aviso('frente', 11.9, 16.6, 3.95, 4.4, 0.035, 'PLUSCENTRO - 1', {fondo: W, tinta: 0x96958f});

  // ---------- terrace edge: slotted beam and railing ----------
  for (let i = 0; i <= 8; i++) {
    const x = X0 + i * (X1 - X0 - 0.25) / 8;
    caja(x, x + 0.25, 12.75, 12.96, 0.08, 0.35, 'liso', W);
  }
  caja(X0, X1, 12.95, 13.13, 0.05, 0.4, 'liso', W);
  soffit(X0, X1, 0.05, 0.4, 12.95, W2);
  baranda('frente', X0, X1, 13.13, 0.2, {alto: 0.85, color: 0xe6e6e2, cada: 0.16});
  for (let i = 0; i <= 6; i++) {
    const x = X0 + i * (X1 - X0 - 0.12) / 6;
    caja(x, x + 0.12, 13.13, 14.0, 0.14, 0.28, 'liso', W);
  }
  techo(X0, X1, 0.4, 4.5, 12.62, 'ladrillo', 0x8b6a5c);
  caja(X0, 0.3, TOP, 13.6, 0.4, 4.5, 'liso', W);
  caja(16.8, X1, TOP, 15.2, 0.4, 4.5, 'liso', W);

  // ---------- set-back penthouse ----------
  caja(0.3, 16.8, TOP, 15.9, 4.5, 11.5, 'liso', W2);
  caja(0.3, 16.8, 15.9, 16.05, 4.3, 11.5, 'liso', W);
  soffit(0.3, 16.8, 4.3, 4.5, 15.9, W2);
  caja(1.2, 4.8, 15.45, 15.88, 4.4, 4.5, 'liso', 0x7c4b41);
  for (const [a, b, n] of [[1.0, 4.8, 4], [5.8, 8.3, 3], [8.6, 11.2, 3], [11.9, 16.4, 5]]) {
    ventana('frente', a, b, 12.75, 15.3, 4.5, {vidrio: 0x45464a, marco: 0x3a3634, nx: n});
  }
  // upper rear volume
  caja(3, 14.2, TOP, 17.4, 9, 20, 'liso', W2);
  caja(2.9, 14.3, 17.4, 17.55, 8.9, 20.1, 'liso', W);
  soffit(2.9, 14.3, 8.9, 9, 17.4, W2);
  for (const [a, b] of [[3.6, 6.4], [7.2, 10], [10.8, 13.6]]) {
    ventana('frente', a, b, 16.25, 17.15, 9, {vidrio: 0x3b3d40, marco: 0x45403c, nx: 3});
    ventana('fondo', a, b, 13.6, 15.4, 20, {vidrio: 0x45464a, marco: 0x45403c, nx: 3});
  }

  // ---------- chimneys ----------
  for (const [a, b, z, h] of [[4.95, 5.6, 1.2, 16.2], [8.4, 9.05, 3.6, 16.5], [11.2, 11.85, 1.2, 16.4]]) {
    caja(a, b, TOP, h, z, z + 0.7, 'liso', 0xd6d6d2);
    caja(a - 0.05, b + 0.05, h, h + 0.15, z - 0.05, z + 0.75, 'concreto', 0x8c8f89);
  }

  // ---------- slatted white pergolas ----------
  for (const [a, b] of [[8.3, 11.1], [11.9, 16.7]]) {
    const n = Math.round((b - a) / 0.35);
    inclinado(a, b, 14.75, 1.3, 15.85, 4.5, 'liso', 0xd9d6c4);
    for (let i = 0; i <= n; i++) {
      const x = a + i * (b - a - 0.07) / n;
      inclinado(x, x + 0.07, 14.82, 1.25, 15.92, 4.5, 'liso', 0xf4f2e8);
      pano('frente', x, x + 0.07, 14.55, 14.83, 1.25, 'liso', 0xf4f2e8);
    }
    caja(a, b, 14.62, 14.76, 1.27, 1.4, 'liso', W);
    for (const x of [a, (a + b) / 2, b - 0.1]) {
      caja(x, x + 0.1, TOP, 14.65, 1.28, 1.38, 'liso', W);
    }
  }

  // ---------- roof details ----------
  const parapet = (x0, x1, z0, z1) => caja(x0, x1, TOP, 13.3, z0, z1, 'liso', W2);
  parapet(X0, X1, 25.7, 25.9);
  parapet(X0, 0.3, 17.5, 25.7);
  parapet(16.8, X1, 17.5, 25.7);
  parapet(X0, 3, 17.5, 17.7);
  parapet(14.2, X1, 17.5, 17.7);
  techo(0.3, 16.8, 20, 25.7, 12.63, 'concreto', 0x8d8982);
  techo(3, 14.2, 9, 20, 17.57, 'concreto', 0x9a978f);
  caja(9.6, 10.6, 17.55, 18.3, 10.5, 11.5, 'liso', 0x2c2d2f);
  caja(5.0, 6.6, 17.55, 18.2, 13, 15, 'liso', W2);
  // TV antenna
  caja(8.0, 8.05, 17.55, 18.78, 9.6, 9.65, 'metal', 0x77777a);
  caja(7.4, 8.65, 18.6, 18.64, 9.6, 9.64, 'metal', 0x77777a);
  caja(7.6, 8.45, 18.35, 18.39, 9.6, 9.64, 'metal', 0x77777a);

  // ---------- light wells and rear facade (inferred) ----------
  const floors = [[1.0, 2.6], [4.85, 6.4], [7.6, 9.2], [10.3, 11.8]];
  for (const [a, b] of floors) {
    const o = {vidrio: 0x3f4042, marco: 0x3a3532, nx: 2};
    ventana('izq', 13.0, 16.2, a, b, 2.8, o);
    ventana('der', 13.0, 16.2, a, b, 14.4, o);
    if (a > 4) {
      for (const [c, d, g] of [[1.1, 4.2, GM], [5.4, 8.1, GD], [9.0, 11.7, GL], [12.9, 16, GD]]) {
        ventana('fondo', c, d, a, b, 25.9, {vidrio: g, marco: FR, nx: 3});
      }
    }
  }
  for (const y of [3.4, 6.5, 9.3]) {
    caja(X0, X1, y, y + 0.18, 25.9, 25.97, 'liso', W);
  }
  ventana('fondo', 2, 6, 0.9, 2.7, 25.9, {vidrio: GD, marco: FR, nx: 4});
  ventana('fondo', 11, 15, 0.9, 2.7, 25.9, {vidrio: GD, marco: FR, nx: 4});
  pano('fondo', 7.8, 9.0, 0, 2.3, 25.93, 'metal', 0x55524f);
}
