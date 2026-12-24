export const medidas = { ancho: 48.5, fondo: 17.9, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9603f, BR2 = 0x96523a, DK = 0x4b494c, DK2 = 0x3a393d, WH = 0xd9d6cf;
  const FR = 0xd5d6d4, GL = 0x7f929c, GD = 0x55656f, RV = 0xa9bcc2, WOOD = 0x9a6236;
  const X0 = 0.3, X1 = 48.2, ZB = 17.6, H0 = 3.3, H = 2.8, N = 6, T = H0 + H * N;
  const fy = k => H0 + H * k;

  // ---------- main volumes ----------
  caja(X0, X1, 0, H0, 0.5, ZB, 'ladrillo', BR);
  caja(X0, X1, H0, T, 1.5, ZB, 'ladrillo', BR);
  caja(X0, X1, 2.95, 3.35, -0.1, 1.6, 'liso', DK);
  techo(X0, X1, 1.5, ZB, T + 0.02, 'concreto', 0x98958e);

  // ---------- double-height glazed bays between brick piers ----------
  function doble(a, b, g0, g1, nx) {
    caja(a, b, fy(g0 * 2), fy(g1 * 2 + 2), 0, 1.55, 'ladrillo', BR);
    for (let g = g0; g <= g1; g++) {
      const y = fy(g * 2);
      ventana('frente', a + 0.4, b - 0.4, y + 0.3, y + 2.65, 0, {vidrio: GL, marco: FR, nx: nx, ny: 2});
      ventana('frente', a + 0.4, b - 0.4, y + 2.75, y + 5.2, 0, {vidrio: GD, marco: FR, nx: nx, ny: 2});
      // pale blinds in the lower part of each bay
      pano('frente', a + 0.5, b - 0.5, y + 0.38, y + 1.4, -0.02, 'liso', 0xb4bbbd);
      caja(a, b, y + 5.3, y + 5.75, -0.12, 0.1, 'liso', DK);
    }
  }
  doble(X0, 4.3, 0, 0, 4);
  doble(10.6, 15.6, 0, 2, 4);
  doble(15.6, 20.6, 0, 2, 4);
  doble(38, 42, 0, 2, 4);

  // ---------- dark full-height columns ----------
  caja(20.6, 21.9, 0, T + 1.5, -0.35, 1.6, 'liso', DK2);
  caja(36.8, 38, 0, T + 1.5, -0.35, 1.6, 'liso', DK2);

  // ---------- projecting balconies ----------
  function balcon(a, b, k, izq, der) {
    const y = fy(k), zf = -1.15;
    caja(a, b, y - 0.2, y + 0.05, zf, 1.55, 'liso', WH);
    caja(a, b, y - 0.3, y + 0.35, zf - 0.08, zf + 0.1, 'liso', DK);
    baranda('frente', a + 0.05, b - 0.05, y + 0.35, zf, {alto: 0.7, color: 0x777a7c, vidrio: RV});
    if (izq) caja(a, a + 0.15, y - 0.3, y + 0.35, zf, 1.6, 'liso', DK);
    if (der) caja(b - 0.15, b, y - 0.3, y + 0.35, zf, 1.6, 'liso', DK);
    if (izq) baranda('izq', zf, 1.5, y + 0.35, a + 0.08, {alto: 0.7, color: 0x777a7c, vidrio: RV});
    if (der) baranda('der', zf, 1.5, y + 0.35, b - 0.08, {alto: 0.7, color: 0x777a7c, vidrio: RV});
    // brick fin separating the two rooms, sliding doors behind
    const m = (a + b) / 2;
    caja(m - 0.35, m + 0.35, y, y + H, 0.2, 1.55, 'ladrillo', BR2);
    ventana('frente', a + 0.35, m - 0.6, y + 0.08, y + 2.35, 1.5, {vidrio: GL, marco: FR, nx: 3});
    ventana('frente', m + 0.6, b - 0.35, y + 0.08, y + 2.35, 1.5, {vidrio: GD, marco: FR, nx: 3});
  }
  for (let k = 0; k < N; k++) {
    if (k < 2) balcon(4.3, 10.6, k, true, false);
    else balcon(X0, 10.6, k, true, false);
    balcon(42, X1, k, false, true);
  }
  // roof slabs over the balcony stacks
  for (const [a, b] of [[X0, 10.6], [42, X1]]) {
    caja(a, b, T - 0.25, T + 0.1, -1.1, 1.55, 'liso', WH);
    caja(a, b, T - 0.35, T + 0.35, -1.23, -1.05, 'liso', DK);
  }
  caja(X0, X0 + 0.15, T - 0.35, T + 0.35, -1.1, 1.6, 'liso', DK);
  caja(X1 - 0.15, X1, T - 0.35, T + 0.35, -1.1, 1.6, 'liso', DK);

  // ---------- recessed balconies beside the dark columns ----------
  for (const [a, b] of [[21.9, 26], [33, 36.8]]) {
    for (let k = 0; k < N; k++) {
      const y = fy(k);
      caja(a, b, y - 0.2, y + 0.05, 0, 1.55, 'liso', WH);
      caja(a, b, y - 0.25, y + 0.5, 0, 0.16, 'ladrillo', BR);
      baranda('frente', a, b, y + 0.5, 0.08, {alto: 0.55, color: 0x777a7c, vidrio: RV});
      ventana('frente', a + 0.4, b - 0.4, y + 0.08, y + 2.35, 1.5, {vidrio: GL, marco: FR, nx: 3});
    }
    caja(a, b, T - 0.3, T + 0.1, 0, 1.55, 'liso', DK);
  }

  // ---------- central curtain wall ----------
  caja(26, 33, H0, T, 0, 1.55, 'ladrillo', BR);
  for (let k = 0; k < N; k++) {
    const y = fy(k);
    ventana('frente', 26.15, 32.85, y + 0.08, y + H - 0.05, 0, {vidrio: k % 2 ? GD : GL, marco: FR, nx: 7, ny: 3});
    pano('frente', 26.25, 32.75, y + 0.16, y + 0.85, -0.02, 'liso', 0xa3adb0);
  }
  pano('frente', 26.25, 28, fy(5) + 1.0, fy(5) + 2.6, -0.025, 'liso', 0x8d5548);
  pano('frente', 26.25, 28, fy(4) + 1.0, fy(4) + 2.6, -0.025, 'liso', 0x8d5548);

  // ---------- ground floor ----------
  function garaje(a, b) {
    pano('frente', a, b, 0, 2.75, 0.47, 'liso', 0x2f211a);
    const n = 15;
    for (let i = 0; i < n; i++) {
      const y = 0.06 + i * 0.18;
      caja(a, b, y, y + 0.12, 0.38, 0.52, 'liso', WOOD);
    }
    const w = (b - a) / 3;
    for (let i = 0; i <= 3; i++) {
      const x = Math.min(b - 0.1, a + i * w);
      caja(x, x + 0.1, 0, 2.78, 0.34, 0.52, 'liso', 0x6e432a);
    }
  }
  garaje(1.1, 7.3);
  garaje(9.1, 14.3);
  for (const [a, b] of [[X0, 1.1], [7.3, 9.1], [14.3, 15.3], [19.9, 20.6], [26, 26.7], [31, 31.7], [36.1, 36.8], [41.4, 42.1], [47.4, X1]])
    caja(a, b, 0, 3, 0, 0.55, 'ladrillo', BR);
  for (const [a, b] of [[15.3, 19.9], [26.7, 31], [31.7, 36.1], [38, 41.4], [42.1, 47.4]]) {
    ventana('frente', a + 0.15, b - 0.15, 0.55, 2.8, 0.5, {vidrio: GD, marco: 0x55585a, nx: 4, ny: 2});
    caja(a, b, 0, 0.5, 0.3, 0.55, 'ladrillo', BR2);
  }
  // lobby entrance and canopy
  ventana('frente', 22.1, 23, 0.05, 2.8, 0.5, {vidrio: GL, marco: DK2});
  ventana('frente', 23, 24.9, 0.05, 2.8, 0.5, {vidrio: GD, marco: DK2, nx: 2});
  ventana('frente', 24.9, 25.8, 0.05, 2.8, 0.5, {vidrio: GL, marco: DK2});
  caja(21.9, 26, 2.85, 3.1, -1.3, 0.55, 'liso', DK);
  caja(22.4, 25.5, 0, 0.05, -0.5, 0.55, 'concreto', 0x9d9a93);

  // ---------- side facades ----------
  for (let k = 0; k <= N; k++) {
    const y = fy(k);
    if (k >= 2) caja(X0 - 0.08, X0 + 0.1, y - 0.3, y + 0.25, 1.5, ZB, 'liso', DK);
    caja(X1 - 0.1, X1 + 0.08, y - 0.3, y + 0.25, 1.5, ZB, 'liso', DK);
    if (k === N) break;
    if (k >= 2) {
      ventana('izq', 2.4, 6, y + 0.55, y + 2.35, X0, {vidrio: GL, marco: FR, nx: 4});
      ventana('izq', 8.4, 9.6, y + 0.95, y + 2.25, X0, {vidrio: GD, marco: FR, nx: 2});
      ventana('izq', 11.8, 15.4, y + 0.55, y + 2.35, X0, {vidrio: GL, marco: FR, nx: 4});
    }
    ventana('der', 2.4, 6, y + 0.55, y + 2.35, X1, {vidrio: GL, marco: FR, nx: 4});
    ventana('der', 8.4, 9.6, y + 0.95, y + 2.25, X1, {vidrio: GD, marco: FR, nx: 2});
    ventana('der', 11.8, 15.4, y + 0.55, y + 2.35, X1, {vidrio: GL, marco: FR, nx: 4});
  }
  ventana('der', 3, 7, 0.8, 2.6, X1, {vidrio: GD, marco: 0x55585a, nx: 4});

  // ---------- back facade ----------
  rejilla(X0 + 0.6, X1 - 0.6, H0, T, 11, N, (a, b, y0, y1, i, j) => {
    const small = i % 3 === 2;
    ventana('fondo', a + (small ? 1.2 : 0.55), b - (small ? 1.2 : 0.55), y0 + (small ? 1.05 : 0.6), y0 + 2.35, ZB,
      {vidrio: (i + j) % 2 ? GL : GD, marco: FR, nx: small ? 2 : 3});
  }, {margenX: 0, margenY: 0});
  for (let g = 0; g <= 3; g++)
    caja(X0, X1, fy(g * 2) - 0.25, fy(g * 2) + 0.2, ZB - 0.1, ZB + 0.1, 'liso', DK);
  rejilla(X0 + 0.6, X1 - 0.6, 0, H0, 8, 1, (a, b) => {
    ventana('fondo', a + 0.9, b - 0.9, 1.1, 2.6, ZB, {vidrio: GD, marco: 0x55585a, nx: 3});
  }, {margenX: 0, margenY: 0});

  // ---------- parapet, glass terrace railing and roof structures ----------
  const P = T + 0.75;
  caja(X0, X1, T, P, 0, 0.25, 'ladrillo', BR);
  caja(X0, X1, T, P, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.25, T, P, 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(X1 - 0.25, X1, T, P, 0.2, ZB - 0.2, 'ladrillo', BR);
  caja(X0, X1, P, P + 0.08, -0.05, 0.3, 'liso', DK);
  techo(10.6, 42, 0.2, 1.5, T + 0.03, 'concreto', 0x98958e);
  for (const [a, b] of [[X0 + 0.1, 20.6], [21.9, 36.8], [38, X1 - 0.1]])
    baranda('frente', a, b, P + 0.08, 0.12, {alto: 0.75, color: 0x8b9092, vidrio: RV});
  baranda('izq', 0.2, ZB - 0.1, P, X0 + 0.12, {alto: 0.8, color: 0x8b9092, vidrio: RV});
  baranda('der', 0.2, ZB - 0.1, P, X1 - 0.12, {alto: 0.8, color: 0x8b9092, vidrio: RV});
  baranda('fondo', X0 + 0.1, X1 - 0.1, P, ZB - 0.12, {alto: 0.8, color: 0x8b9092, cada: 0.6});

  // stair / lift core and communal room, set back from the street
  caja(21.5, 27, T, T + 2.6, 8, 13.5, 'ladrillo', BR2);
  caja(21.35, 27.15, T + 2.55, T + 2.75, 7.85, 13.65, 'liso', DK);
  ventana('frente', 22.2, 26.3, T + 0.3, T + 2.2, 8, {vidrio: GL, marco: FR, nx: 4});
  caja(36, 39.5, T, T + 2.2, 10, 14, 'liso', 0xb9b5ac);
  caja(8.5, 11.5, T, T + 1.6, 11, 14, 'concreto', 0xa5a198);
  for (const x of [15, 17, 31]) caja(x, x + 1.1, T, T + 0.9, 11, 12.1, 'metal', 0x9da1a3);
}
