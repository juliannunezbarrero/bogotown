export const medidas = { ancho: 59.9, fondo: 36.1, alto: 37.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674f, BR2 = 0x95583f, GR = 0x80605c, GR2 = 0x8d6f6b, GRL = 0x70443d, JO = 0x553c39;
  const VI = 0x8496a3, VD = 0x35424a, MA = 0x4a3732, SL = 0x4b4c4b, ST = 0x5a5a58, AC = 0xb9bdc0, RF = 0x77736d;
  const H = 3.5, W0 = 7.1, WH = 1.95, F = 1.7, S = 5.5, R = 31.2;

  const cyl = (cx, cz, r, y0, y1, n, mat, col, tapa) => {
    const P = (i, y) => [cx + r * Math.cos(2 * Math.PI * i / n), y, cz + r * Math.sin(2 * Math.PI * i / n)];
    for (let i = 0; i < n; i++) {
      cuad(P(i, y0), P(i + 1, y0), P(i + 1, y1), P(i, y1), mat, col);
      if (tapa && i % 2 === 0) cuad([cx, y1, cz], P(i, y1), P(i + 1, y1), P(i + 2, y1), mat, col);
    }
  };

  // ---------- Main brick volume ----------
  caja(25.3, 53.1, S, R, 0.15, 18, 'ladrillo', BR);
  caja(23.1, 25.3, S, 9.05, 0.15, 13.2, 'ladrillo', BR);
  caja(19.4, 25.3, 9.05, R, 0.15, 13.2, 'ladrillo', BR);
  caja(15, 19.4, 9.05, 27.6, 0.15, 16, 'ladrillo', BR);
  caja(53.1, 56.2, S, R, 3.3, 18, 'ladrillo', BR);
  caja(56.2, 57.5, S, R, 3.3, 11.8, 'ladrillo', BR);
  // ground floor, recessed
  caja(25.3, 53.1, 0, S, 2.5, 18, 'liso', 0x5a3f3a);
  caja(23.1, 25.3, 0, S, 2.5, 13.2, 'liso', 0x5a3f3a);
  caja(53.1, 56.2, 0, S, 4, 18, 'liso', 0x5a3f3a);
  caja(56.2, 57.5, 0, S, 4, 11.8, 'liso', 0x5a3f3a);
  // double-height entrance recess
  caja(15, 23.1, 0, 9.05, 5, 13.2, 'liso', 0x4c302b);
  caja(15, 19.4, 0, 9.05, 13.2, 16, 'ladrillo', BR);
  // granite blade on the right end
  caja(57.5, 59.5, 0, R, 5.1, 11.8, 'liso', GR);
  for (let y = 2.9; y < 31; y += 1.75) {
    pano('frente', 57.5, 59.5, y, y + 0.04, 5.08, 'liso', JO);
    pano('der', 5.1, 11.8, y, y + 0.04, 59.52, 'liso', JO);
  }
  pano('frente', 58.48, 58.52, F, R, 5.08, 'liso', JO);

  // brick bands of the main facade
  caja(23.1, 53.1, S, W0, 0, 0.15, 'ladrillo', BR);
  for (let k = 0; k < 6; k++) caja(15, 53.1, W0 + WH + k * H, W0 + (k + 1) * H, 0, 0.15, 'ladrillo', BR);
  caja(19.4, 53.1, W0 + WH + 6 * H, 31.7, 0, 0.3, 'ladrillo', BR);
  caja(23.1, 23.8, W0, W0 + WH, 0, 0.15, 'ladrillo', BR);
  // dark sill and lintel lines
  for (let k = 0; k < 7; k++) {
    const x0 = k === 0 ? 23.8 : k === 6 ? 19.4 : 15;
    const y = W0 + k * H;
    caja(x0, 53.1, y - 0.1, y, -0.04, 0.15, 'liso', MA);
    pano('frente', x0, 53.1, y + WH, y + WH + 0.08, -0.02, 'liso', MA);
  }
  // ribbon windows: eight 3-pane bays and one 2-pane bay
  for (let k = 0; k < 7; k++) {
    const y = W0 + k * H;
    for (let b = 0; b < 9; b++) {
      if (k === 0 && b < 2) continue;
      if (k === 6 && b < 1) continue;
      const a = 15 + b * 4.4, e = b === 8 ? 53.1 : a + 4.4;
      const vid = (b * 3 + k * 5) % 7 === 0 ? 0xa3adb0 : (b + k * 2) % 5 === 0 ? 0x6d7f8b : VI;
      ventana('frente', a + 0.08, e - 0.08, y, y + WH, 0.13, {vidrio: vid, marco: MA, nx: b === 8 ? 2 : 3, ny: 1, grosor: 0.06, saliente: 0.05});
      pano('frente', a - 0.08, a + 0.08, y, y + WH, 0.05, 'liso', 0x6b4840);
    }
  }

  // ---------- Right chamfer ----------
  const P = (t, y, o) => [53.1 + 4.4 * t - 0.6 * o, y, 3.3 * t + 0.8 * o];
  const ch = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
  ch(0, 1, S, W0, 0, 'ladrillo', BR);
  for (let k = 0; k < 7; k++) {
    const y = W0 + k * H;
    ch(0, 1, y + WH, k === 6 ? 31.7 : y + H, 0, 'ladrillo', BR);
    ch(0, 1, y, y + WH, 0.1, 'vidrio', VI);
    ch(0, 1, y, y + 0.09, 0.04, 'liso', MA);
    ch(0, 1, y + WH - 0.09, y + WH, 0.04, 'liso', MA);
    for (let i = 0; i <= 4; i++) {
      const t = i * 0.2475;
      ch(t, t + 0.013, y, y + WH, 0.04, 'liso', MA);
    }
  }
  for (const y of [S, R]) cuad([57.5, y, 3.3], [53.1, y, 3.3], [53.1, y, 0], [55.3, y, 1.65], 'liso', y === R ? RF : 0x4a3a34);
  cuad([53.1, S - 0.01, 3.3], [57.5, S - 0.01, 3.3], [57.5, S - 0.01, 4], [53.1, S - 0.01, 4], 'liso', 0x4a3a34);

  // soffits
  cuad([23.1, S - 0.01, 0], [53.1, S - 0.01, 0], [53.1, S - 0.01, 2.5], [23.1, S - 0.01, 2.5], 'liso', 0x4a3a34);
  cuad([15, 9.04, 0], [23.1, 9.04, 0], [23.1, 9.04, 5], [15, 9.04, 5], 'liso', 0x4d2a1b);
  for (let i = 0; i < 16; i++) {
    const x = 15.2 + i * 0.5;
    cuad([x, 9.02, 0.02], [x + 0.25, 9.02, 0.02], [x + 0.25, 9.02, 5], [x, 9.02, 5], 'liso', 0x8c4f30);
  }

  // ---------- Plinth and stairs ----------
  caja(22, 36.6, 0, F, -1.2, 2.5, 'liso', SL);
  caja(41.2, 53.1, 0, F, -1.2, 2.5, 'liso', SL);
  caja(53.1, 53.12, 0, F, 0, 2.5, 'liso', SL);
  caja(15, 22, 0, F, 0, 5, 'liso', ST);
  caja(22, 23.1, 0, F, 2.5, 5, 'liso', ST);
  cuad([53.1, 0, 0], [59.5, 0, 4.8], [59.5, F, 4.8], [53.1, F, 0], 'liso', SL);
  cuad([53.1, F, 5.1], [53.1, F, 0], [59.5, F, 4.8], [59.5, F, 5.1], 'liso', ST);
  cuad([59.5, 0, 4.8], [59.5, 0, 5.1], [59.5, F, 5.1], [59.5, F, 4.8], 'liso', SL);
  for (let i = 0; i < 9; i++) {
    const h = F * (i + 1) / 9;
    const c = i % 2 ? 0x5c5c5a : 0x4e4e4d;
    caja(9, 22, F * i / 9, h, -1.5 + i * 0.165, 0, 'liso', c);
    caja(36.6, 41.2, F * i / 9, h, -1.2 + i * 0.3, 2.5, 'liso', c);
  }
  // slate tiles
  const tonos = [0x565450, 0x434749, 0x5c5348, 0x4a4d4c, 0x3e4142];
  for (const [a, b] of [[22, 36.6], [41.2, 53.1]]) {
    const n = Math.round((b - a) / 0.75);
    rejilla(a, b, 0.02, F - 0.1, n, 3, (a0, a1, y0, y1, i, j) => {
      pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.015, y1 - 0.015, -1.22, 'liso', tonos[(i * 7 + j * 3 + (i * j) % 4) % 5]);
    });
    baranda('frente', a + 0.05, b - 0.05, F, -1.08, {alto: 1, color: AC, cada: 1.45});
    for (const h of [0.3, 0.52, 0.74]) caja(a + 0.05, b - 0.05, F + h, F + h + 0.035, -1.1, -1.06, 'metal', AC);
  }
  for (const h of [0.3, 0.52, 0.74, 0.96])
    cuad([53.1, F + h, 0.12], [59.4, F + h, 4.85], [59.4, F + h + 0.04, 4.85], [53.1, F + h + 0.04, 0.12], 'metal', AC);
  for (let i = 0; i <= 4; i++) {
    const x = 53.12 + i * 1.55, z = 0.13 + i * 1.164;
    caja(x, x + 0.05, F, F + 1, z, z + 0.05, 'metal', AC);
  }
  aviso('frente', 22.4, 25.6, 1.15, 1.5, -1.25, 'CALLE 84A', {fondo: 0x4b4c4b, tinta: 0xd8d8d4});

  // ---------- Ground floor fronts ----------
  for (const x of [23.5, 32.4, 41.1, 49.9]) cyl(x, 0.9, 0.36, F, S, 10, 'concreto', 0x99928a, false);
  // Protección office
  ventana('frente', 24.2, 31.6, F, 4.4, 2.5, {vidrio: VD, marco: 0x3a3a3c, nx: 4, ny: 1});
  pano('frente', 24.2, 31.6, 4.42, 5.42, 2.44, 'liso', 0x4a4644);
  aviso('frente', 26.4, 29.4, 4.6, 5.25, 2.4, 'Protección', {fondo: 0x4a4644, tinta: 0xc9c6c0});
  // café in the middle
  ventana('frente', 32.6, 37, F, 4.7, 2.5, {vidrio: 0x2e3336, marco: 0x2b2725, nx: 3, ny: 1});
  ventana('frente', 37.3, 39.4, F, 4.7, 2.5, {vidrio: VD, marco: 0x2b2725, nx: 2, ny: 1});
  pano('frente', 32.6, 39.4, 4.72, 5.4, 2.45, 'liso', 0x3b302c);
  caja(39.6, 40.7, F, S, 0.7, 2.5, 'liso', 0x5b3731);
  // Juvenia shop
  ventana('frente', 42, 45.4, F, 4.1, 2.5, {vidrio: 0x5a2c31, marco: 0xb0b0ae, nx: 2, ny: 1});
  ventana('frente', 45.4, 48, F, 4.1, 2.5, {vidrio: VD, marco: 0xb0b0ae, nx: 2, ny: 1});
  pano('frente', 42, 48, 4.12, 4.5, 2.43, 'metal', 0xb5b8b8);
  pano('frente', 42, 48, 4.5, 5.42, 2.43, 'liso', 0x8b8680);
  aviso('frente', 43.6, 46.4, 4.62, 5.3, 2.39, 'JUVENIA', {fondo: 0x8b8680, tinta: 0xf4f0ec});
  caja(48.1, 49.3, F, S, 1.3, 2.5, 'liso', 0x5b3731);
  // corner shop
  ventana('frente', 50, 53, F, 5.2, 2.5, {vidrio: 0x5f7478, marco: 0x3a3a3c, nx: 2, ny: 2});
  ventana('frente', 53.3, 57.2, F, 5.2, 4, {vidrio: 0x5f7478, marco: 0x3a3a3c, nx: 3, ny: 2});
  ventana('der', 2.6, 3.95, F, 5.2, 53.12, {vidrio: 0x5f7478, marco: 0x3a3a3c});
  caja(53.1, 53.12, F, S, 2.5, 4, 'liso', 0x3a3a3c);

  // Main entrance: tall glass wall, doors, glass canopy
  ventana('frente', 15.4, 22.8, 5.3, 8.8, 5, {vidrio: 0x5d7078, marco: 0x4a4d50, nx: 5, ny: 2});
  ventana('frente', 15.4, 17.4, F, 5.2, 5, {vidrio: VD, marco: 0x4a4d50, nx: 2, ny: 2});
  ventana('frente', 17.4, 20.4, F, 5.2, 4.7, {vidrio: 0x455860, marco: AC, nx: 4, ny: 1});
  caja(17.4, 20.4, F, 5.2, 4.72, 5, 'metal', 0x4a4d50);
  ventana('frente', 20.4, 22.8, F, 5.2, 5, {vidrio: VD, marco: 0x4a4d50, nx: 2, ny: 2});
  ventana('izq', 2.6, 4.9, F, 5.3, 23.1, {vidrio: VD, marco: 0x4a4d50, nx: 2, ny: 1});
  cuad([16, 5.9, 0.3], [22.2, 5.9, 0.3], [22.2, 5.4, 5], [16, 5.4, 5], 'vidrio', 0xa9bcc2);
  caja(16, 22.2, 5.84, 5.94, 0.25, 0.35, 'metal', AC);
  for (let i = 0; i < 5; i++) {
    const x = 16 + i * 1.53;
    cuad([x, 5.92, 0.3], [x + 0.07, 5.92, 0.3], [x + 0.07, 5.42, 5], [x, 5.42, 5], 'metal', AC);
    if (i % 2 === 0) cuad([x, 5.9, 0.5], [x + 0.05, 5.9, 0.5], [x + 0.05, 8.7, 5], [x, 8.7, 5], 'metal', AC);
  }
  // handrail on the wide stair
  cuad([19, 0.9, -1.45], [19, 0.96, -1.45], [19, F + 0.96, 0], [19, F + 0.9, 0], 'metal', AC);
  caja(18.98, 19.03, 0, 0.95, -1.46, -1.41, 'metal', AC);
  caja(18.98, 19.03, F, F + 0.95, 0, 0.05, 'metal', AC);

  // ---------- Granite tower ----------
  const TT = 37.5;
  caja(6.9, 15, 0, TT, 0, 16, 'liso', GR);
  caja(1.4, 6.9, 0, TT, 4.6, 16, 'liso', GR);
  // vertical ribs, darker and redder near the ground
  for (const x of [7.0, 8.45, 9.9, 13.3]) {
    caja(x, x + 0.75, 0, 13, -0.08, 0, 'liso', GRL);
    caja(x, x + 0.75, 13, TT, -0.08, 0, 'liso', GR2);
  }
  for (const x of [1.5, 3.1]) {
    caja(x, x + 0.8, 0, 13, 4.54, 4.6, 'liso', GRL);
    caja(x, x + 0.8, 13, TT, 4.54, 4.6, 'liso', GR2);
  }
  for (let i = 0; i < 7; i++) {
    const z = 5.1 + i * 1.55;
    caja(1.34, 1.4, 0, 13, z, z + 0.8, 'liso', GRL);
    caja(1.34, 1.4, 13, TT, z, z + 0.8, 'liso', GR2);
  }
  for (let y = 1.95; y < 37; y += 1.17) {
    pano('frente', 6.9, 11.7, y, y + 0.035, -0.1, 'liso', JO);
    pano('frente', 13, 15, y, y + 0.035, -0.1, 'liso', JO);
    pano('frente', 1.4, 4.9, y, y + 0.035, 4.52, 'liso', JO);
    pano('izq', 4.6, 16, y, y + 0.035, 1.33, 'liso', JO);
    pano('izq', 0, 4.6, y, y + 0.035, 6.88, 'liso', JO);
  }
  // small windows of the tower front
  for (let k = 0; k < 9; k++) {
    const y = 6.15 + k * H;
    ventana('frente', 11.9, 12.8, y, y + 1.5, 0, {vidrio: 0x66757c, marco: 0x453936, grosor: 0.08});
  }
  // window column in the set-back corner, brick spandrels
  pano('frente', 5, 6.8, F, TT - 0.8, 4.57, 'ladrillo', BR2);
  for (let k = 0; k < 10; k++) {
    const y = 2.6 + k * H;
    ventana('frente', 5.1, 6.7, y, y + 2.1, 4.55, {vidrio: VI, marco: MA});
  }
  aviso('izq', 6.6, 15, 35.3, 36.9, 1.31, 'Protección', {fondo: GR2, tinta: 0xf2f0ec});
  // tower exposed right and back faces
  for (let y = 32; y < 37; y += 1.17) {
    pano('der', 0, 16, y, y + 0.035, 15.02, 'liso', JO);
    pano('fondo', 1.4, 15, y, y + 0.035, 16.02, 'liso', JO);
  }
  // tower roof and parapet
  techo(1.7, 14.7, 4.9, 15.7, TT + 0.02, 'concreto', RF);
  techo(7.2, 14.7, 0.3, 4.9, TT + 0.02, 'concreto', RF);
  caja(6.9, 15, TT, 37.9, 0, 0.3, 'liso', GR);
  caja(14.7, 15, TT, 37.9, 0.3, 16, 'liso', GR);
  caja(1.4, 14.7, TT, 37.9, 15.7, 16, 'liso', GR);
  caja(1.4, 1.7, TT, 37.9, 4.6, 15.7, 'liso', GR);
  caja(1.7, 6.9, TT, 37.9, 4.6, 4.9, 'liso', GR);
  caja(6.9, 7.2, TT, 37.9, 0.3, 4.9, 'liso', GR);

  // ---------- Terrace and brick drum at the top left ----------
  techo(15, 19.4, 0.15, 16, 27.62, 'concreto', RF);
  cyl(17.2, 5.2, 2.15, 27.6, 33.6, 16, 'ladrillo', BR, true);
  ventana('izq', 0.6, 3, 28.1, 30.05, 19.4, {vidrio: VI, marco: MA, nx: 2, ny: 1});

  // ---------- Rear wing ----------
  caja(1.4, 19.2, 0, 28, 16, 32.5, 'ladrillo', BR);
  techo(1.7, 18.9, 16, 32.2, 28.02, 'concreto', RF);
  caja(1.4, 19.2, 28, 28.5, 32.2, 32.5, 'ladrillo', BR);
  caja(1.4, 1.7, 28, 28.5, 16, 32.2, 'ladrillo', BR);
  caja(18.9, 19.2, 28, 28.5, 16, 32.2, 'ladrillo', BR);
  const o2 = {vidrio: VI, marco: MA, nx: 2, ny: 1};
  for (let k = 0; k < 6; k++) {
    const y = W0 + k * H;
    for (let b = 0; b < 3; b++) {
      const z = 17.6 + b * 4.8;
      ventana('izq', z, z + 4.2, y, y + WH, 1.4, o2);
      ventana('der', z, z + 4.2, y, y + WH, 19.2, o2);
    }
    for (let b = 0; b < 4; b++) ventana('fondo', 2.1 + b * 4.2, 5.9 + b * 4.2, y, y + WH, 32.5, o2);
  }
  for (let b = 0; b < 4; b++) ventana('fondo', 2.1 + b * 4.2, 5.9 + b * 4.2, 2.4, 4.6, 32.5, o2);

  // ---------- Back and right side of the main volume ----------
  for (let k = 0; k < 7; k++) {
    const y = W0 + k * H;
    for (let b = 0; b < 7; b++) ventana('fondo', 25.8 + b * 4.3, 29.7 + b * 4.3, y, y + WH, 18, o2);
    ventana('der', 12.6, 17.2, y, y + WH, 56.2, o2);
    ventana('fondo', 20, 24.8, y, y + WH, 13.2, o2);
  }
  for (let b = 0; b < 7; b++) ventana('fondo', 26.3 + b * 4.3, 29.2 + b * 4.3, 2.2, 4.4, 18, {vidrio: VD, marco: MA});

  // ---------- Main roof ----------
  techo(25.3, 53.1, 0.3, 17.7, R + 0.02, 'concreto', RF);
  techo(19.7, 25.3, 0.3, 12.9, R + 0.02, 'concreto', RF);
  techo(53.1, 55.9, 3.3, 17.7, R + 0.02, 'concreto', RF);
  techo(55.9, 57.5, 3.3, 11.5, R + 0.02, 'concreto', RF);
  techo(57.5, 59.5, 5.1, 11.8, R + 0.02, 'liso', GR);
  caja(25.3, 56.2, R, 31.7, 17.7, 18, 'ladrillo', BR);
  caja(19.4, 25.3, R, 31.7, 12.9, 13.2, 'ladrillo', BR);
  caja(19.4, 19.7, R, 31.7, 0.3, 12.9, 'ladrillo', BR);
  caja(25.3, 25.6, R, 31.7, 13.2, 17.7, 'ladrillo', BR);
  caja(55.9, 56.2, R, 31.7, 11.8, 17.7, 'ladrillo', BR);
  caja(56.2, 57.5, R, 31.7, 11.5, 11.8, 'ladrillo', BR);
  caja(57.2, 57.5, R, 31.7, 3.3, 11.5, 'ladrillo', BR);
  // lift and plant rooms
  caja(31, 40, R, 33.8, 8.5, 14.5, 'ladrillo', BR2);
  techo(31.1, 39.9, 8.6, 14.4, 33.82, 'concreto', RF);
  caja(44, 47, R, 32.6, 9.5, 12.5, 'metal', 0x9a9c9c);
  caja(48.2, 50.4, R, 32.4, 9.5, 12, 'metal', 0x9a9c9c);
}
