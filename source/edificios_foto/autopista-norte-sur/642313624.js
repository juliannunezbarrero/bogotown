export const medidas = { ancho: 47.9, fondo: 17, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9ebee, W2 = 0xdfe2e6, G = 0xc3c8ce, AZ = 0x6d8dc2, AM = 0xf2b51d;
  const V = 0x4b5761, VC = 0x8c9aa2, MB = 0xeceeef, NE = 0x1d1f22, GR = 0x6a7076;
  const X0 = 0.03, X1 = 47.87, ZB = 16.9, S = 3.4, R = 1.9, P = 3.35;
  const T0 = 26.8, T1 = 34.2;

  // ---------- Massing ----------
  caja(X0, X1, S, 22.3, 0, ZB, 'liso', W);
  caja(X0, X1, 0, S, R, ZB, 'liso', W);
  caja(34.8, X1, 0, S, 1.1, R, 'liso', W);
  // parapets
  caja(X0, X1, 22.3, 23, 0, 0.25, 'liso', W);
  caja(X0, X1, 22.3, 23, ZB - 0.25, ZB, 'liso', W);
  caja(X0, X0 + 0.25, 22.3, 23, 0.25, ZB - 0.25, 'liso', W);
  caja(X1 - 0.25, X1, 22.3, 23, 0.25, ZB - 0.25, 'liso', W);
  // roof
  techo(X0 + 0.25, X1 - 0.25, 0.25, ZB - 0.25, 22.33, 'concreto', 0x8f9294);
  caja(27.5, 33.5, 22.3, 22.95, 6, 11, 'concreto', 0xc9cccd);
  caja(9, 11.2, 22.3, 22.9, 8, 9.6, 'metal', 0xa9aeb1);
  caja(14, 16.2, 22.3, 22.9, 8, 9.6, 'metal', 0xa9aeb1);
  caja(39, 41.2, 22.3, 22.9, 8, 9.6, 'metal', 0xa9aeb1);

  // ---------- Panel joints ----------
  const juntas = [4.3, 5.2, 6.1, 7.4, 8.3, 9.2, 11.15, 12, 14.6, 15.4, 17.95, 18.75];
  for (const y of juntas) {
    pano('frente', X0, T0, y, y + 0.03, -0.012, 'liso', G);
    pano('izq', 0, ZB, y, y + 0.03, 0.015, 'liso', G);
    pano('der', 0, ZB, y, y + 0.03, 47.885, 'liso', G);
  }
  for (const y of [7.4, 8.1, 11, 11.8, 14.6, 15.4, 17.95, 18.75]) {
    pano('frente', T1, X1, y, y + 0.03, -0.012, 'liso', G);
  }
  for (let i = 1; i < 8; i++) {
    pano('frente', i * P, i * P + 0.025, S, 6.1, -0.012, 'liso', G);
    pano('frente', i * P, i * P + 0.025, 11.15, 21.2, -0.012, 'liso', G);
  }
  for (const x of [40.1, 44]) pano('frente', x, x + 0.025, 4.95, 21.4, -0.012, 'liso', G);
  for (const z of [4.2, 8.4, 12.6]) {
    pano('izq', z, z + 0.03, S, 23, 0.015, 'liso', G);
    pano('der', z, z + 0.03, S, 23, 47.885, 'liso', G);
  }

  // ---------- Square windows with raised surround ----------
  const cuadrada = (c, y0, y1, k) => {
    caja(c - 0.86, c + 0.86, y0 - 0.17, y1 + 0.17, -0.05, 0, 'liso', W2);
    caja(c - 0.95, c + 0.95, y0 - 0.25, y0 - 0.17, -0.12, 0, 'liso', W);
    ventana('frente', c - 0.68, c + 0.68, y0, y1, -0.05, {vidrio: k ? VC : V, marco: MB, nx: 2, ny: 1});
  };
  const filas = [12.8, 16.2, 19.5];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 8; i++) {
      cuadrada(P * (i + 0.5), filas[j], filas[j] + 1.35, (i * 3 + j * 2) % 5 === 0);
    }
  }
  const filasD = [5.2, 9.05, 12.75, 16.2, 19.5];
  for (let j = 0; j < 5; j++) {
    const y = filasD[j];
    [38.1, 42.2, 45.8].forEach((c, i) => cuadrada(c, y, y + 1.35, (i + j) % 4 === 1));
    // small open awning windows beside the glass tower
    ventana('frente', 35.1, 36.3, y + 0.65, y + 1.25, 0, {vidrio: NE, marco: MB});
    inclinado(35.15, 36.25, y + 0.72, -0.42, y + 1.22, -0.06, 'vidrio', 0x59666e);
  }

  // ---------- Strip windows, floors 2 and 3 ----------
  const tira = (a, b, y0, y1, tipo) => {
    if (tipo === 0) {
      ventana('frente', a, b, y0, y1, 0, {vidrio: VC, marco: MB, grosor: 0.05});
    } else if (tipo === 1) {
      ventana('frente', a, b, y0, y1, 0, {vidrio: V, marco: MB, grosor: 0.05});
    } else {
      const s = 0.65;
      ventana('frente', a, a + s, y0, y1, 0, {vidrio: VC, marco: MB, grosor: 0.05});
      ventana('frente', a + s, b - s, y0, y1, 0, {vidrio: V, marco: MB, grosor: 0.05, nx: b - a > 3.5 ? 2 : 1});
      ventana('frente', b - s, b, y0, y1, 0, {vidrio: VC, marco: MB, grosor: 0.05});
    }
  };
  tira(0.95, 2.3, 10.1, 10.7, 0);
  tira(4.4, 6.6, 10.1, 10.7, 1);
  tira(7.55, 10.5, 10.1, 10.7, 2);
  tira(12.9, 16.0, 10.1, 10.7, 2);
  tira(17.35, 20.5, 10.1, 10.7, 2);
  tira(21.7, 25.9, 9.6, 10.75, 2);
  tira(1.1, 2.35, 6.4, 7.0, 0);
  tira(4.6, 6.6, 6.4, 7.0, 1);
  tira(7.6, 10.7, 6.4, 7.0, 2);
  tira(12.9, 16.0, 6.4, 7.0, 2);
  tira(17.3, 20.3, 6.4, 7.0, 2);
  tira(21.3, 22.5, 6.4, 7.0, 0);
  tira(23.2, 24.4, 6.4, 7.0, 0);
  ventana('frente', 24.9, 26.1, 6.4, 7.0, 0, {vidrio: V, marco: MB, grosor: 0.05, nx: 2, ny: 1});

  // ---------- Blue bands, signs and logos ----------
  caja(X0, T0, 21.25, 23, -0.08, 0, 'liso', AZ);
  caja(T1, X1, 21.45, 23, -0.08, 0, 'liso', AZ);
  caja(T1, X1, S, 4.95, -0.08, 0, 'liso', AZ);
  const logo = (x, y, h) => {
    const z = -0.11, w = h * 0.62;
    cuad([x, y + h * 0.45, z], [x + w * 0.45, y + h * 0.45, z], [x + w, y + h, z], [x + w * 0.5, y + h, z], 'liso', AM);
    cuad([x, y + h * 0.55, z], [x + w * 0.45, y + h * 0.55, z], [x + w, y, z], [x + w * 0.5, y, z], 'liso', AM);
    cuad([x, y + h * 0.2, z], [x + w * 0.25, y + h * 0.2, z], [x + w * 0.25, y + h * 0.85, z], [x, y + h * 0.85, z], 'liso', AM);
  };
  logo(0.7, 21.4, 1.45);
  aviso('frente', 1.8, 5.6, 21.4, 22.85, -0.1, 'salud', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 5.7, 8.7, 21.45, 22.15, -0.1, 'Colsubsidio', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 35, 47.2, 21.55, 22.9, -0.1, 'Clínica La Castellana', {fondo: AZ, tinta: 0xffffff});
  logo(34.6, 3.6, 1.2);
  aviso('frente', 35.5, 38.2, 3.55, 4.8, -0.1, 'salud', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 38.3, 40.4, 3.65, 4.25, -0.1, 'Colsubsidio', {fondo: AZ, tinta: 0xffffff});
  aviso('frente', 41.2, 47.6, 3.6, 4.7, -0.1, 'Clínica La Castellana', {fondo: AZ, tinta: 0xffffff});

  // ---------- Curved glass tower ----------
  const N = 6, M = 18, TB = 3.2, TH = 23, dy = (TH - TB) / M;
  const tx = i => T0 + (T1 - T0) * i / N;
  const tz = i => { const u = 2 * i / N - 1; return -0.75 - 0.55 * (1 - u * u); };
  const tonos = [0xb4c4c2, 0x657b80, 0x7b9094];
  const MT = 0xaab5b4;
  for (let i = 0; i < N; i++) {
    const a = tx(i), b = tx(i + 1), za = tz(i), zb = tz(i + 1);
    for (let j = 0; j < M; j++) {
      const y0 = TB + j * dy, y1 = y0 + dy;
      const c = j === M - 1 ? 0xc3d0ce : tonos[j % 3];
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'vidrio', c);
    }
    for (let j = 0; j <= M; j++) {
      const y = Math.min(TH - 0.07, TB + j * dy);
      cuad([a, y, za - 0.04], [b, y, zb - 0.04], [b, y + 0.07, zb - 0.04], [a, y + 0.07, za - 0.04], 'metal', MT);
    }
    cuad([a, TB, za], [b, TB, zb], [b, TB, 0.02], [a, TB, 0.02], 'liso', 0xd5d9da);
    cuad([a, TH - 0.02, za], [b, TH - 0.02, zb], [b, TH - 0.02, 0.25], [a, TH - 0.02, 0.25], 'metal', 0xb8c0c0);
  }
  for (let i = 0; i <= N; i++) {
    caja(tx(i) - 0.035, tx(i) + 0.035, TB, TH, tz(i) - 0.06, tz(i) + 0.03, 'metal', MT);
  }
  for (let j = 0; j < M; j++) {
    const y0 = TB + j * dy;
    pano('izq', -0.75, 0, y0, y0 + dy, T0, 'vidrio', tonos[j % 3]);
    pano('der', -0.75, 0, y0, y0 + dy, T1, 'vidrio', tonos[j % 3]);
    pano('izq', -0.75, 0, y0, y0 + 0.07, T0 - 0.02, 'metal', MT);
    pano('der', -0.75, 0, y0, y0 + 0.07, T1 + 0.02, 'metal', MT);
  }
  caja(T0, T1, TB, S, 0, 0.3, 'liso', W2);

  // ---------- Ground floor (recessed under the overhang) ----------
  const zocalo = (a, b, z) => caja(a, b, 0, 0.16, z - 0.04, z, 'liso', NE);
  zocalo(X0, 6.5, R);
  zocalo(11.7, 13.4, R);
  zocalo(16.4, 20.5, R);
  zocalo(23.3, 28.1, R);
  zocalo(32.6, 34.8, R);
  zocalo(34.8, X1, 1.1);
  // tall window
  ventana('frente', 2.8, 4.2, 0.3, 3.0, R, {vidrio: 0x7d8d8c, marco: MB, nx: 2, ny: 3});
  // service door and advanced wall with a high slot window
  caja(6.5, 7.75, 0, 3.05, R - 0.06, R, 'liso', W2);
  pano('frente', 6.65, 7.6, 2.2, 2.95, R - 0.07, 'vidrio', 0x33393d);
  pano('frente', 6.65, 7.6, 1.15, 1.18, R - 0.07, 'liso', G);
  caja(7.75, 11.75, 0, 2.65, R - 0.35, R, 'liso', W);
  zocalo(7.75, 11.75, R - 0.35);
  ventana('frente', 7.8, 11.7, 2.72, 3.08, R, {vidrio: 0x2a2f33, marco: GR, grosor: 0.04, nx: 3, ny: 1});
  // glazed double doors with side panes and transoms
  const puertas = (a, b) => {
    const s = (b - a) * 0.26;
    ventana('frente', a, b, 2.6, 3.1, R, {vidrio: 0x454f55, marco: MB, nx: 4, ny: 1});
    ventana('frente', a, a + s, 0.05, 2.6, R, {vidrio: 0x6d7a7e, marco: MB});
    ventana('frente', b - s, b, 0.05, 2.6, R, {vidrio: 0x6d7a7e, marco: MB});
    const m = (a + b) / 2;
    ventana('frente', a + s, m, 0.05, 2.6, R, {vidrio: 0x93a3a5, marco: MB, grosor: 0.13, saliente: 0.09});
    ventana('frente', m, b - s, 0.05, 2.6, R, {vidrio: 0x93a3a5, marco: MB, grosor: 0.13, saliente: 0.09});
    caja(m - 0.1, m - 0.06, 0.95, 1.4, R - 0.14, R, 'metal', 0x55595c);
    caja(m + 0.06, m + 0.1, 0.95, 1.4, R - 0.14, R, 'metal', 0x55595c);
  };
  puertas(13.4, 16.4);
  puertas(20.5, 23.3);
  caja(16.4, 16.65, 0, S, R - 0.3, R, 'liso', W);
  // shopfronts
  const vitrina = (a, b) => {
    const m = a + (b - a) * 0.3;
    ventana('frente', a, b, 2.4, 3.1, R, {vidrio: 0x6f7b80, marco: MB});
    ventana('frente', a, m, 0.3, 2.4, R, {vidrio: 0x7d898c, marco: MB});
    ventana('frente', m, b, 0.95, 2.4, R, {vidrio: 0x7d898c, marco: MB});
    ventana('frente', m, b, 0.3, 0.95, R, {vidrio: 0x687478, marco: MB});
  };
  vitrina(17.5, 20.2);
  vitrina(23.8, 26.2);
  // black narrow window
  ventana('frente', 26.9, 27.7, 0.2, 3.1, R, {vidrio: 0x16191c, marco: MB, nx: 1, ny: 3});
  // main entrance beneath the tower
  ventana('frente', 28.1, 29.7, 0.05, 3.1, R, {vidrio: 0x59656a, marco: GR, nx: 2, ny: 1});
  caja(29.7, 30.5, 0, 3.15, R - 0.12, R, 'metal', 0x2a2d30);
  ventana('frente', 30.5, 32.6, 0.05, 2.5, R, {vidrio: 0x3a4448, marco: GR, nx: 2, ny: 1});
  ventana('frente', 30.5, 32.6, 2.5, 3.1, R, {vidrio: 0x30383c, marco: GR});
  // slot windows of the right wing
  ventana('frente', 38.9, 42.2, 2.2, 2.65, 1.1, {vidrio: 0x24282c, marco: GR, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 42.8, 46.2, 2.2, 2.65, 1.1, {vidrio: 0x24282c, marco: GR, grosor: 0.05, nx: 3, ny: 1});
  // soffit lights
  for (const x of [2, 6, 10, 15, 19, 22, 25, 36, 40, 44]) {
    caja(x - 0.12, x + 0.12, S - 0.05, S, 0.8, 1.04, 'liso', 0xf6f3e6);
  }

  // ---------- Back facade (inferred) ----------
  for (const y of [5.3, 9.1, 12.8, 16.2, 19.5]) {
    for (let i = 0; i < 12; i++) {
      const c = 2.3 + i * 3.93;
      ventana('fondo', c - 0.68, c + 0.68, y, y + 1.35, ZB, {vidrio: V, marco: MB, nx: 2, ny: 1});
    }
  }
  for (const y of juntas) pano('fondo', X0, X1, y, y + 0.03, ZB + 0.012, 'liso', G);
  for (const x of [8, 22, 36]) {
    pano('fondo', x, x + 1.8, 0, 2.4, ZB + 0.02, 'metal', 0x7d8488);
  }
}
