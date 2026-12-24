export const medidas = { ancho: 10.1, fondo: 24.7, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, L = 0.04, R = 10.06;
  const BLANCO = 0xe6e3dc, MURO = 0xdedbd3, VID = 0x59636a, MARCO = 0xd5d6d4;
  const AZUL = 0x2f3f86, ROJO = 0xc23a40, GRIS = 0x8b8983, TEJA = 0x3f6fa8;
  const ZM = 15, ZF = 24.7, ZP = 20.3;      // end of front hall, back of lot, rear ridge
  const Y1 = 3.0, YV = 5.7, YP = 6.3, YT = 6.34, YS = 7.1, H = 8.25;
  const X0 = 0.28, X1 = 9.9, N = 7, B = (X1 - X0) / N;
  const bx = i => X0 + B * i;
  const XE = bx(2), ZE = 2.6;               // entrance recess

  // ---------- main hall massing ----------
  caja(XE, R, 0, Y1, 0.25, ZM, 'concreto', MURO);
  caja(L, XE, 0, Y1, ZE, ZM, 'concreto', MURO);
  caja(L, X0, 0, Y1, 0, ZE, 'concreto', MURO);
  caja(L, R, Y1, 6.2, 0.25, ZM, 'concreto', MURO);
  // sloping upper part of the side walls and roof
  for (const x of [L, R]) {
    cuad([x, 6.2, 0.25], [x, 6.2, ZM], [x, 6.27, ZM], [x, 8.1, 0.25], 'concreto', MURO);
  }
  pano('fondo', L, R, 6.18, 6.27, ZM, 'concreto', MURO);
  inclinado(L, R, 8.1, 0.25, 6.27, ZM, 'metal', 0x9a9c9b);
  // roof edge flashing on both sides
  for (const s of [0, 1]) {
    const xe = s ? W : 0, xi = s ? W - 0.25 : 0.25;
    cuad([xe, 7.99, 0.25], [xe, 6.16, ZM], [xe, 6.31, ZM], [xe, 8.14, 0.25], 'metal', 0x777773);
    cuad([xe, 8.14, 0.25], [xe, 6.31, ZM], [xi, 6.31, ZM], [xi, 8.14, 0.25], 'metal', 0x8d8d88);
  }
  // roof sheet seams
  for (let i = 1; i < 10; i++) {
    const x = i * 1.01;
    cuad([x - 0.03, 8.12, 0.25], [x + 0.03, 8.12, 0.25], [x + 0.03, 6.29, ZM], [x - 0.03, 6.29, ZM], 'metal', 0x7f8281);
  }

  // ---------- rear volume with blue gabled roof ----------
  caja(L, R, 0, 5.1, ZM, ZF - 0.05, 'concreto', 0xd3cfc5);
  for (const x of [L, R]) {
    cuad([x, 5.1, ZM], [x, 5.1, ZP], [x, 6.1, ZP], [x, 5.2, ZM], 'concreto', 0xd3cfc5);
    cuad([x, 5.1, ZP], [x, 5.1, ZF - 0.05], [x, 5.14, ZF - 0.05], [x, 6.1, ZP], 'concreto', 0xd3cfc5);
  }
  inclinado(0, W, 5.2, ZM, 6.12, ZP, 'metal', TEJA);
  inclinado(0, W, 6.12, ZP, 5.14, ZF, 'metal', TEJA);
  for (let i = 0; i <= 12; i++) {
    const x = 0.04 + i * 0.83;
    cuad([x, 5.23, ZM], [x + 0.05, 5.23, ZM], [x + 0.05, 6.15, ZP], [x, 6.15, ZP], 'metal', 0x335d90);
    cuad([x, 6.15, ZP], [x + 0.05, 6.15, ZP], [x + 0.05, 5.17, ZF], [x, 5.17, ZF], 'metal', 0x335d90);
  }
  // back face
  for (let i = 0; i < 3; i++) {
    const a = 1.2 + i * 2.9;
    ventana('fondo', a, a + 1.7, 3.2, 4.4, ZF - 0.05, {vidrio: VID, marco: 0x8c8f90, nx: 3, saliente: 0.04});
  }
  pano('fondo', 4.1, 5.1, 0, 2.2, ZF - 0.03, 'metal', 0x2d4a66);

  // ---------- front: side piers, upper wall, pointed heads ----------
  caja(L, X0, Y1, YT, 0, 0.25, 'liso', BLANCO);
  caja(X1, R, 0, YT, 0, 0.25, 'liso', BLANCO);
  caja(L, R, YT, 8.1, 0, 0.25, 'liso', BLANCO);
  for (let i = 0; i < N; i++) {
    const a = bx(i), b = bx(i + 1), m = (a + b) / 2;
    cuad([a, YV, 0], [m, YP, 0], [m, YT, 0], [a, YT, 0], 'liso', BLANCO);
    cuad([m, YP, 0], [b, YV, 0], [b, YT, 0], [m, YT, 0], 'liso', BLANCO);
    cuad([a, YV, 0], [m, YP, 0], [m, YP, 0.25], [a, YV, 0.25], 'liso', 0xc9c6bf);
    cuad([m, YP, 0], [b, YV, 0], [b, YV, 0.25], [m, YP, 0.25], 'liso', 0xc9c6bf);
    // full-height upper glass
    pano('frente', a, b, Y1 + 0.1, YP, 0.2, 'vidrio', VID);
    caja(a, b, 5.5, 5.53, 0.16, 0.21, 'metal', 0x9da1a2);
  }
  for (let i = 0; i <= N; i++) {
    const x = bx(i);
    caja(x - 0.04, x + 0.04, Y1, YV + 0.05, -0.01, 0.25, 'metal', MARCO);
    if (i >= 2) caja(x - 0.04, x + 0.04, 0, Y1, 0.0, 0.25, 'metal', MARCO);
  }
  // floor beam
  caja(L, R, Y1 - 0.06, Y1 + 0.12, -0.03, 0.25, 'liso', 0xdad9d5);
  // thin vertical joint above the third bay
  pano('frente', bx(2) + 0.02, bx(2) + 0.05, YT, YS, -0.01, 'liso', 0xb9b6af);

  // ---------- ground floor: open entrance (bays 1-2) ----------
  techo(X0, XE, 0, ZE, 0.03, 'liso', 0x6d6c69);
  cuad([X0, Y1 - 0.02, 0], [XE, Y1 - 0.02, 0], [XE, Y1 - 0.02, ZE], [X0, Y1 - 0.02, ZE], 'liso', 0xb9b7b1);
  pano('frente', X0, XE, 0, Y1, ZE - 0.01, 'liso', 0xc4c3bd);
  ventana('frente', 1.35, 2.9, 0.05, 2.5, ZE - 0.02, {vidrio: 0x353c41, marco: MARCO, nx: 2});
  // folded dark gate against the left inner wall
  pano('der', 0.05, 1.7, 0.03, 2.9, X0 + 0.02, 'metal', 0x45474a);
  for (let k = 0; k < 9; k++) {
    caja(X0, X0 + 0.07, 0.03, 2.9, 0.1 + k * 0.18, 0.15 + k * 0.18, 'metal', 0x2f3134);
  }
  // pennants hanging from the beam
  for (let k = 0; k < 12; k++) {
    const x = X0 + 0.05 + k * 0.225;
    cuad([x, Y1 - 0.05, -0.02], [x + 0.19, Y1 - 0.05, -0.02], [x + 0.105, Y1 - 0.29, -0.02], [x + 0.085, Y1 - 0.29, -0.02],
      'liso', k % 2 ? AZUL : ROJO);
  }

  // ---------- ground floor: barred shop windows (bays 3-6) and pale bay 7 ----------
  for (let i = 2; i < N; i++) {
    const a = bx(i) + 0.04, b = bx(i + 1) - 0.04;
    if (i < 6) {
      pano('frente', a, b, 0.2, Y1, 0.2, 'vidrio', 0x424b50);
      const n = 9;
      for (let k = 1; k < n; k++) {
        const x = a + (b - a) * k / n;
        caja(x - 0.011, x + 0.011, 0.2, Y1 - 0.05, 0.08, 0.11, 'metal', 0xe2e2de);
      }
      for (const y of [0.35, 1.15, 1.95, 2.6]) {
        caja(a, b, y, y + 0.035, 0.07, 0.11, 'metal', 0xe2e2de);
      }
    } else {
      pano('frente', a, b, 0.2, Y1, 0.2, 'vidrio', 0x9da19f);
      caja(a, b, 2.1, 2.14, 0.14, 0.21, 'metal', MARCO);
    }
    caja(a, b, 0, 0.2, 0.03, 0.25, 'concreto', 0xa5a29b);
  }

  // ---------- sign band ----------
  const ZS = -0.18, ZL = -0.2, FS = 0xe7e6e6;
  caja(0, W, YS, H, ZS, 0.05, 'liso', FS);
  techo(0, W, 0.05, 0.27, 8.12, 'metal', 0x8d8d88);
  pano('frente', 0, W, H - 0.07, H, ZL, 'liso', AZUL);
  pano('frente', 0, W, YS, YS + 0.07, ZL, 'liso', ROJO);
  aviso('frente', 0.4, 3.3, YS + 0.12, H - 0.1, ZL, 'Lisan', {fondo: FS, tinta: AZUL});
  aviso('frente', 3.32, 6.5, YS + 0.26, H - 0.36, ZL, 'MOTORS', {fondo: FS, tinta: ROJO});
  aviso('frente', 6.56, 7.12, YS + 0.32, YS + 0.58, ZL, 'S.A.S.', {fondo: FS, tinta: 0x7d86ad});

  // M&M checked emblem
  const c = 8.08, ye = 7.74;
  for (let k = 0; k < 6; k++) {
    const u0 = -0.54 + k * 0.18, u1 = u0 + 0.18;
    const t0 = 0.4 - 0.75 * u0 * u0, t1 = 0.4 - 0.75 * u1 * u1;
    for (let j = 0; j < 2; j++) {
      const f0 = j / 2, f1 = (j + 1) / 2;
      cuad([c + u0, ye + 0.08 + (t0 - 0.08) * f0, ZL], [c + u1, ye + 0.08 + (t1 - 0.08) * f0, ZL],
        [c + u1, ye + 0.08 + (t1 - 0.08) * f1, ZL], [c + u0, ye + 0.08 + (t0 - 0.08) * f1, ZL],
        'liso', (k + j) % 2 ? AZUL : ROJO);
    }
  }
  aviso('frente', c - 0.45, c + 0.45, ye - 0.16, ye + 0.08, ZL, 'M&M', {fondo: FS, tinta: 0x2a2a35});
  cuad([c - 0.54, ye - 0.06, ZL], [c - 0.45, ye - 0.06, ZL], [c - 0.3, ye - 0.16, ZL], [c - 0.36, ye - 0.2, ZL], 'liso', ROJO);
  cuad([c + 0.54, ye - 0.06, ZL], [c + 0.45, ye - 0.06, ZL], [c + 0.3, ye - 0.16, ZL], [c + 0.36, ye - 0.2, ZL], 'liso', ROJO);
  pano('frente', c - 0.36, c + 0.36, ye - 0.21, ye - 0.17, ZL, 'liso', ROJO);
  aviso('frente', c - 0.58, c + 0.58, YS + 0.24, YS + 0.41, ZL, 'TAXIS BOGOTA', {fondo: FS, tinta: 0x3a3a48});
  aviso('frente', c - 0.15, c + 0.15, YS + 0.11, YS + 0.22, ZL, 'SAS', {fondo: FS, tinta: 0x3a3a48});

  // round emblem with three bars
  const d = 9.43, yd = 7.8;
  for (let k = 0; k < 10; k++) {
    const g0 = Math.PI * (0.9 + k * 0.12), g1 = Math.PI * (0.9 + (k + 1) * 0.12);
    const p = (r, g) => [d + r * Math.cos(g), yd + r * 0.85 * Math.sin(g), ZL];
    cuad(p(0.4, g0), p(0.4, g1), p(0.29, g1), p(0.29, g0), 'liso', AZUL);
  }
  pano('frente', d - 0.2, d - 0.08, yd - 0.14, yd + 0.16, ZL - 0.01, 'liso', ROJO);
  pano('frente', d - 0.05, d + 0.07, yd - 0.2, yd + 0.32, ZL - 0.01, 'liso', ROJO);
  pano('frente', d + 0.1, d + 0.22, yd - 0.14, yd + 0.22, ZL - 0.01, 'liso', ROJO);
  aviso('frente', d - 0.42, d + 0.42, YS + 0.16, YS + 0.32, ZL, 'JUBLSCARS', {fondo: FS, tinta: AZUL});

  // ---------- left side wall: blue door, stains, joints ----------
  pano('izq', 0, ZM, 0, 0.3, 0.025, 'concreto', 0xaaa69c);
  pano('izq', ZM, ZF - 0.05, 0, 0.45, 0.025, 'concreto', 0xa29d92);
  caja(0.005, 0.1, 0, 2.5, 6.5, 7.9, 'metal', 0x2b4058);
  pano('izq', 6.6, 7.8, 0.08, 2.4, 0.0, 'metal', 0x35587a);
  pano('izq', 7.18, 7.22, 0.08, 2.4, -0.0 + 0.002, 'metal', 0x22364b);
  caja(0.0, 0.1, 2.5, 3.1, 7.95, 8.15, 'metal', 0x3a3d42);
  pano('izq', 9.6, 9.64, 0.3, 6.8, 0.03, 'liso', 0xb8b4aa);
  pano('izq', ZM - 0.04, ZM + 0.04, 0, 5.1, 0.02, 'concreto', 0xa9a59b);
  // weathered patches on the rear wall
  for (let k = 0; k < 7; k++) {
    const z = 15.8 + k * 1.25, h = 0.5 + ((k * 3) % 5) * 0.22;
    pano('izq', z, z + 0.28, 5.0 - h, 5.0, 0.03, 'concreto', 0xb0aba0);
  }
  // small floodlight at the front corner
  caja(0.0, 0.12, 6.72, 6.86, 0.12, 0.3, 'metal', 0x4a4b4d);

  // ---------- right side: blank party wall ----------
  pano('der', 0, ZM, 0, 0.3, 10.075, 'concreto', 0xaaa69c);
  pano('der', ZM, ZF - 0.05, 0, 0.45, 10.075, 'concreto', 0xa29d92);
  pano('der', 9.6, 9.64, 0.3, 6.8, 10.07, 'liso', 0xb8b4aa);
}
