export const medidas = { ancho: 13.5, fondo: 18.7, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const YEL = 0xb99d66, YEL2 = 0xa88d5a, CREAM = 0xc4b48f, RED = 0x9c4b35, DARK = 0x2a2826;
  const ROOF = 0x7d766c, ROOF2 = 0x5f5a53, WHITE = 0xd8d6cf, GREY = 0x4a4d53, CURT = 0xb4b3ab, GLASS = 0x39424a;
  const X0 = 1.6, X1 = 13.5, ZF = 2.2, ZM = 9;

  // ---------- ground floor volumes ----------
  caja(0.8, X1, 0, 3.15, 2.2, ZM, 'liso', CREAM);
  caja(3.2, X1, 0, 3.15, 1.3, 2.2, 'liso', DARK);
  caja(2.45, X1, 0, 3.4, ZM, 18.45, 'concreto', 0x9c9484);
  caja(3.2, X1, 3.03, 3.15, 0.3, 1.35, 'liso', 0x6b6154);
  caja(3.2, X1, 2.72, 3.12, 0.3, 0.45, 'liso', 0x8c7c62);

  // ---------- second floor ----------
  caja(X0, X1, 3.1, 7.2, ZF, ZM, 'concreto', YEL);
  caja(2.45, X1, 3.3, 7.2, ZM, 14, 'concreto', YEL2);
  caja(X0 - 0.08, X1, 7.0, 7.35, ZF - 0.1, ZM, 'concreto', 0xc2ab7a);
  caja(2.45, X1, 7.1, 7.35, ZM, 14, 'concreto', 0x8f897c);
  caja(X0 - 0.05, X1, 4.95, 5.05, ZF - 0.07, ZF + 0.05, 'concreto', 0xa58c5c);

  // main facade windows
  ventana('frente', 1.85, 3.15, 5.15, 6.65, ZF, {vidrio: GLASS, marco: WHITE, nx: 4, ny: 1});
  ventana('frente', 5.3, 6.45, 5.15, 6.65, ZF, {vidrio: 0x6d6c66, marco: WHITE, nx: 1, ny: 1});
  ventana('frente', 6.45, 7.4, 5.15, 6.65, ZF, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  ventana('frente', 8.7, 13.2, 5.15, 6.65, ZF, {vidrio: GLASS, marco: WHITE, nx: 7, ny: 1});
  // pale curtains seen behind some panes
  for (const a of [2.2, 6.85, 9.4, 11.95, 12.6]) {
    pano('frente', a, a + 0.24, 5.24, 6.56, ZF - 0.075, 'liso', 0xc6c5bd);
  }

  // left side windows
  ventana('izq', 2.45, 3.4, 5.15, 6.65, X0, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  ventana('izq', 4.4, 7.1, 5.15, 6.65, X0, {vidrio: GLASS, marco: WHITE, nx: 5, ny: 1});
  ventana('izq', 7.9, 8.75, 5.15, 6.65, X0, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  // back windows
  for (const a of [3.4, 6.6, 10.4]) {
    ventana('fondo', a, a + 1.8, 4.7, 6.1, 14, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});
  }
  ventana('fondo', 8.8, 10.4, 1.2, 2.4, 18.45, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  caja(4, 5, 0, 2.2, 18.42, 18.5, 'metal', 0x55524c);

  // ---------- third floor: red volume ----------
  caja(9.7, 13.45, 7.3, 10.1, ZF, ZM, 'concreto', RED);
  caja(9.6, X1, 10.1, 10.25, ZF - 0.15, ZM + 0.1, 'metal', 0x77726a);
  ventana('frente', 10.25, 13.0, 7.95, 9.65, ZF, {vidrio: CURT, marco: 0xc9c6bd, nx: 5, ny: 1, grosor: 0.09});
  ventana('fondo', 10.6, 12.4, 8.2, 9.5, ZM, {vidrio: GLASS, marco: WHITE, nx: 3, ny: 1});

  // ---------- third floor: glazed gallery ----------
  const ZG = 2.45;
  caja(5.2, 9.7, 7.3, 9.9, ZG, ZM, 'liso', 0xa5a49d);
  caja(5.1, 9.7, 7.3, 7.75, ZF, ZG + 0.05, 'concreto', RED);
  rejilla(5.25, 9.65, 7.8, 9.75, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, ZG, {vidrio: i === 3 ? 0x7d7f7c : CURT, marco: 0x8b8a84, nx: 3, ny: 1, grosor: 0.05});
  }, {margenX: 0.03, margenY: 0});
  ventana('izq', 2.6, 5.4, 7.8, 9.75, 5.2, {vidrio: CURT, marco: 0x8b8a84, nx: 6, ny: 1, grosor: 0.05});
  // slightly pitched sheet roof over the gallery
  caja(5.05, 9.7, 9.86, 9.96, ZG - 0.2, ZM, 'metal', 0x6d6a65);
  inclinado(5.05, 9.6, 9.97, ZG - 0.2, 10.3, ZM, 'metal', 0x827e76);
  cuad([5.05, 9.9, ZG - 0.2], [5.05, 9.9, ZM], [5.05, 10.3, ZM], [5.05, 9.97, ZG - 0.2], 'metal', 0x6d6a65);
  pano('fondo', 5.05, 9.7, 9.9, 10.3, ZM, 'metal', 0x6d6a65);

  // ---------- terrace and dark rear volume ----------
  caja(X0, 5.2, 7.3, 9.4, 5.6, ZM, 'liso', GREY);
  caja(X0, 5.25, 9.4, 9.52, 5.45, ZM, 'metal', 0x6d6e70);
  ventana('frente', 2.1, 3.3, 7.9, 9.1, 5.6, {vidrio: GLASS, marco: 0x8b8a84, nx: 2, ny: 1});
  caja(3.9, 4.8, 7.35, 9.35, 5.54, 5.62, 'metal', 0x34363a);
  ventana('izq', 5.9, 8.7, 7.9, 9.2, X0, {vidrio: CURT, marco: 0x8b8a84, nx: 5, ny: 1});
  caja(4.0, 5.0, 9.4, 11.2, 6.2, 7.3, 'liso', 0x34363b);
  baranda('frente', X0, 5.15, 7.35, ZF + 0.03, {alto: 0.95, color: WHITE, cada: 0.17});
  baranda('izq', ZF, 5.6, 7.35, X0 + 0.03, {alto: 0.95, color: WHITE, cada: 0.17});
  // low parapet on the rear roof
  caja(2.45, 2.6, 7.3, 7.9, ZM, 14, 'concreto', YEL2);
  caja(2.45, X1, 7.3, 7.9, 13.85, 14, 'concreto', YEL2);
  caja(13.35, X1, 7.3, 7.9, ZM, 14, 'concreto', YEL2);

  // ---------- corrugated lean-to roof around the ground floor ----------
  const yE = 3.2, yT = 4.35;
  inclinado(3.2, X1, yE, 0, yT, ZF, 'metal', ROOF);
  caja(3.2, X1, 3.08, 3.2, 0, 0.32, 'metal', 0x5b554c);
  const nR = 34, wR = (X1 - 3.2) / nR;
  for (let i = 0; i < nR; i++) {
    const a = 3.2 + i * wR;
    inclinado(a, a + wR * 0.42, yE + 0.02, 0, yT + 0.02, ZF, 'metal', i % 7 === 3 ? 0x9b9183 : ROOF2);
  }
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const faldon = (b0, b1, t0, t1, n) => {
    cuad(b0, b1, t1, t0, 'metal', ROOF);
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 0.42) / n;
      const up = p => [p[0], p[1] + 0.02, p[2]];
      cuad(up(lerp(b0, b1, u)), up(lerp(b0, b1, v)), up(lerp(t0, t1, v)), up(lerp(t0, t1, u)), 'metal', ROOF2);
    }
  };
  faldon([0.6, yE, 1.95], [3.2, yE, 0], [X0, yT, ZF], [3.2, yT, ZF], 10);
  faldon([0.03, yE, ZM], [0.6, yE, 1.95], [X0, yT, ZM], [X0, yT, ZF], 22);
  cuad([X1, 3.1, 0], [X1, 3.1, ZF], [X1, yT, ZF], [X1, yE, 0], 'liso', CREAM);
  cuad([0.06, 3.0, ZM], [X0, 3.0, ZM], [X0, yT, ZM], [0.06, yE, ZM], 'liso', CREAM);

  // ---------- oblique and left ground walls ----------
  const muro = (P, Q, t0, t1, y0, y1, off, mat, col) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * off, nz = dx / L * off;
    const ax = P[0] + dx * t0 + nx, az = P[1] + dz * t0 + nz;
    const bx = P[0] + dx * t1 + nx, bz = P[1] + dz * t1 + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  };
  // corner stretch, front (3.2, 0.4) to side (0.72, 2.05)
  const A = [3.2, 0.4], B = [0.72, 2.05], C = [0.13, 8.98];
  muro(A, B, 0, 1, 0, 3.2, 0, 'liso', CREAM);
  const s1 = -0.03, s2 = -0.05;
  // offsets are applied towards the street on both stretches
  muro(B, A, 0.08, 0.46, 0.05, 2.6, s1, 'liso', DARK);
  muro(B, A, 0.54, 0.93, 0.05, 2.6, s1, 'liso', DARK);
  muro(B, A, 0.57, 0.9, 0.9, 2.3, s2, 'vidrio', 0x66757a);
  muro(B, A, 0.57, 0.9, 0.1, 0.85, s2, 'liso', 0xc9c7bf);
  muro(B, A, 0.57, 0.9, 1.55, 1.62, -0.06, 'metal', WHITE);
  muro(B, A, 0.12, 0.3, 0.1, 1.9, s2, 'vidrio', 0x59666a);
  // left side shops
  muro(C, B, 0, 1, 0, 3.2, 0, 'liso', CREAM);
  for (let i = 0; i < 4; i++) {
    const t = 0.03 + i * 0.245;
    muro(C, B, t, t + 0.205, 0.05, 2.55, s1, 'liso', DARK);
    if (i % 2 === 0) {
      muro(C, B, t + 0.01, t + 0.195, 0.8, 2.4, s2, 'vidrio', 0x4d5a60);
      muro(C, B, t + 0.01, t + 0.195, 0.08, 0.78, s2, 'liso', 0x8f7b58);
      muro(C, B, t + 0.1, t + 0.106, 0.8, 2.4, -0.06, 'metal', WHITE);
    } else {
      muro(C, B, t + 0.01, t + 0.08, 0.08, 2.1, s2, 'metal', 0x6c6a64);
    }
  }
  pano('fondo', 0.13, 2.45, 0, 3.2, ZM, 'liso', CREAM);

  // ---------- main shopfront ----------
  for (const p of [[3.2, 3.4], [5.2, 5.38], [8.1, 8.4], [11.2, 11.35], [13.2, 13.5]]) {
    caja(p[0], p[1], 0, 3.05, 0.3, 0.5, 'liso', 0xa39a86);
  }
  caja(3.2, 3.3, 0, 3.05, 0.45, 1.35, 'liso', 0x8c8371);
  caja(5.25, 5.33, 0, 3.05, 0.45, 1.35, 'liso', 0x8c8371);
  caja(8.2, 8.32, 0, 3.05, 0.45, 1.35, 'liso', 0x8c8371);
  caja(13.38, 13.5, 0, 3.05, 0.45, 1.35, 'liso', 0x8c8371);
  // rolled-up shutter housings
  caja(5.38, 8.1, 2.45, 2.74, 0.4, 0.7, 'metal', 0x6a6862);
  caja(8.4, 13.2, 2.45, 2.74, 0.4, 0.7, 'metal', 0x6a6862);

  // shop 1: phone / drinks kiosk
  caja(3.45, 4.3, 0, 2.3, 0.6, 1.35, 'liso', 0x23479a);
  ventana('frente', 3.52, 4.23, 0.7, 2.0, 0.6, {vidrio: 0x55707f, marco: 0x1d3a80, nx: 1, ny: 3});
  caja(4.3, 5.2, 0, 1.25, 0.55, 1.35, 'liso', 0xb52f2b);
  ventana('frente', 4.35, 5.15, 1.35, 2.4, 1.3, {vidrio: 0x4d5a60, marco: 0xb52f2b, nx: 2, ny: 1});
  // shop 2: freezer, open bay and back glazing
  caja(5.5, 6.3, 0, 0.95, 0.5, 1.1, 'liso', 0xe0ded8);
  aviso('frente', 5.58, 6.22, 0.3, 0.75, 0.48, 'Helados', {fondo: 0xc8352c, tinta: 0xffffff});
  ventana('frente', 6.5, 7.9, 0.9, 2.3, 1.3, {vidrio: 0x3c474b, marco: 0x7a6a50, nx: 3, ny: 1});
  caja(7.4, 8.05, 0, 0.9, 0.8, 1.35, 'liso', 0x9a5a34);
  // shop 3: bakery
  ventana('frente', 8.6, 10.2, 0.9, 2.35, 1.3, {vidrio: 0x3a4448, marco: 0x6f6a60, nx: 3, ny: 1});
  caja(10.35, 11.1, 0, 2.2, 1.24, 1.32, 'liso', 0x17171a);
  caja(11.4, 13.2, 0, 2.3, 0.65, 1.35, 'liso', 0x9b8a6a);
  ventana('frente', 11.45, 13.15, 0.75, 2.2, 0.65, {vidrio: 0x7a705c, marco: 0xc9c4b6, nx: 3, ny: 3, grosor: 0.05});

  // ---------- signs ----------
  caja(3.35, 5.35, 2.7, 3.4, -0.12, 0.32, 'liso', 0x7b2523);
  aviso('frente', 3.37, 4.6, 2.72, 3.38, -0.14, '7000', {fondo: 0xc9302c, tinta: 0xffffff});
  aviso('frente', 4.6, 5.33, 2.72, 3.38, -0.14, 'pepsi', {fondo: 0x1f4fa3, tinta: 0xffffff});
  caja(6.1, 7.7, 2.7, 3.25, -0.08, 0.32, 'liso', 0x24465c);
  aviso('frente', 6.12, 7.68, 2.72, 3.23, -0.1, 'RESTAURANTE', {fondo: 0x2b5874, tinta: 0xd9e4ea});
  caja(5.12, 5.42, 0.9, 2.5, 0.22, 0.32, 'liso', 0xd9682c);
  aviso('frente', 5.13, 5.41, 0.92, 2.48, 0.2, 'M', {fondo: 0xe0702f, tinta: 0xffffff});
  caja(9.3, 11.6, 3.3, 4.3, 0.7, 0.8, 'liso', 0xb8b4a8);
  aviso('frente', 9.32, 11.58, 3.62, 4.28, 0.68, 'Barcelona', {fondo: 0xd2cfc4, tinta: 0x3a352f});
  // small vents on the lean-to roof
  caja(12.2, 12.5, 3.6, 4.5, 1.2, 1.5, 'metal', 0x85827b);
  caja(12.12, 12.58, 4.5, 4.58, 1.12, 1.58, 'metal', 0x6a6862);
  caja(8.5, 8.75, 3.6, 4.4, 1.3, 1.55, 'metal', 0x85827b);

  // roof antenna on the red volume
  caja(12.6, 12.64, 10.2, 11.15, 3.4, 3.44, 'metal', 0x8a8a88);
  caja(12.2, 13.04, 10.98, 11.01, 3.4, 3.44, 'metal', 0x8a8a88);
  caja(12.3, 12.94, 10.78, 10.81, 3.4, 3.44, 'metal', 0x8a8a88);
}
