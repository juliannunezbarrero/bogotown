export const medidas = { ancho: 30, fondo: 26.1, alto: 41.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08d68, BR2 = 0xa58665, BRC = 0xb99a78, CL = 0xd2cbbf, SOF = 0xaaa49b;
  const PIE = 0xd3c9b4, OSC = 0x2b2d31, VID = 0x5d6f79, VCL = 0xa9b7bc, RAIL = 0xa3b9c1, MET = 0x3a3d40;
  const H = 2.95, F = n => 9.4 + (n - 1) * H;
  const TOP = F(10);

  // ---------- Street retaining wall and podium ----------
  caja(0, 30, 0, 4.8, 0, 12, 'ladrillo', BR2);
  caja(0, 26.5, 0, 4.8, 12, 26.1, 'ladrillo', BR2);
  caja(0, 30, 0, 3.52, -0.08, 0, 'concreto', PIE);
  caja(0, 30, 4.68, 4.86, -0.05, 0.35, 'ladrillo', BRC);
  // stone blocks: irregular pale / ochre pieces
  const tonos = [0xdfd8c8, 0xc9b48c, 0xc4bba7, 0xe3ddd0, 0xbf9a62, 0xcbbf9f];
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 24; i++) {
      const h = (i * 37 + j * 53 + i * j * 11) % 17;
      if (h > 6) continue;
      const a = i * 1.22 + (j % 2) * 0.6 + 0.04;
      const b = Math.min(a + 1.18, 29.95);
      pano('frente', a, b, j * 0.44 + 0.02, j * 0.44 + 0.42, -0.095, 'concreto', tonos[h % 6]);
    }
  }
  for (let j = 1; j < 8; j++) pano('frente', 0, 30, j * 0.44 - 0.008, j * 0.44 + 0.008, -0.1, 'liso', 0xa89f8c);
  // ventilation louvre
  caja(22.4, 24.6, 0.35, 1.75, -0.14, -0.08, 'liso', 0xd9d2c0);
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 9; j++) {
      const a = 22.5 + k * 0.51;
      pano('frente', a, a + 0.45, 0.45 + j * 0.138, 0.51 + j * 0.138, -0.15, 'liso', 0x5c574c);
    }
  }
  // second tier of planters
  caja(0, 27, 4.8, 6.3, 2.2, 12, 'ladrillo', BR);
  caja(0, 26.3, 4.8, 6.3, 12, 25.9, 'ladrillo', BR);
  caja(0, 27.05, 6.22, 6.36, 2.12, 2.42, 'ladrillo', BRC);
  // planting
  const verdes = [0x3f5c2c, 0x4d6d33, 0x35502a, 0x5a7a3b];
  for (let i = 0; i < 50; i++) {
    const h = (i * 29 + 7) % 11, a = i * 0.59 + 0.1;
    caja(a, a + 0.7, 4.5 - (h % 4) * 0.09, 5.15 + h * 0.045, -0.2 + (h % 3) * 0.08, 0.9 + (h % 5) * 0.15, 'liso', verdes[h % 4]);
  }
  for (let i = 0; i < 14; i++) {
    const h = (i * 31 + 3) % 7, z = 2.7 + i * 0.62;
    caja(25.7, 26.9, 6.25, 6.6 + h * 0.07, z, z + 0.7, 'liso', verdes[h % 4]);
  }

  // ---------- Tower volumes ----------
  caja(1, 13.4, 6.3, TOP - 0.3, 5, 25, 'ladrillo', BR);
  caja(13.4, 15.2, 6.3, 9.1, 5, 25, 'ladrillo', BR);
  caja(13.4, 15.2, 9.1, TOP + 0.75, 3.4, 25, 'ladrillo', BR);
  caja(15.2, 23.7, 6.3, 9.1, 9, 25, 'ladrillo', BR2);
  caja(15.2, 23.7, 9.1, TOP - 0.3, 5, 25, 'ladrillo', BR);
  caja(23.7, 25, 6.3, 9.1, 6, 12.5, 'ladrillo', BR);
  caja(23.7, 25, 9.1, TOP - 0.3, 4.2, 12.5, 'ladrillo', BR);
  caja(23.7, 25, 6.3, TOP - 0.3, 19, 25, 'ladrillo', BR);

  // ---------- Lobby level ----------
  ventana('frente', 1.4, 15, 6.4, 9, 5, {vidrio: 0x55656f, marco: OSC, nx: 9, ny: 1});
  for (let j = 0; j < 4; j++) caja(1.3, 15.2, 6.85 + j * 0.6, 6.95 + j * 0.6, 4.72, 4.95, 'metal', OSC);
  for (let i = 0; i < 6; i++) caja(1.4 + i * 2.7, 1.48 + i * 2.7, 6.3, 9.05, 4.74, 4.99, 'metal', OSC);
  ventana('frente', 16, 23, 6.35, 8.9, 9, {vidrio: 0x46525a, marco: OSC, nx: 5});
  caja(18, 19.5, 6.3, 9.1, 4.6, 5.3, 'liso', OSC);
  caja(23.5, 24.6, 6.3, 9.1, 4.4, 5.4, 'liso', OSC);

  // ---------- Street balconies ----------
  const balcon = (x0, x1, z0, z1, f, brick, li, ld) => {
    const mat = brick ? 'ladrillo' : 'liso', col = brick ? BRC : CL;
    const t = f + (brick ? 0.62 : 0.28), alto = brick ? 0.38 : 0.78;
    caja(x0 + 0.03, x1 - 0.03, f - 0.3, f, z0 + 0.05, 5, 'liso', SOF);
    caja(x0, x1, f - 0.36, t, z0, z0 + 0.16, mat, col);
    if (brick) caja(x0, x1, f - 0.42, f - 0.36, z0 - 0.03, z0 + 0.16, 'liso', CL);
    baranda('frente', x0 + 0.05, x1 - 0.05, t, z0 + 0.08, {alto: alto, color: MET, vidrio: RAIL});
    if (li) {
      caja(x0, x0 + 0.16, f - 0.36, t, z0 + 0.16, z1, mat, col);
      baranda('izq', z0 + 0.1, z1, t, x0 + 0.08, {alto: alto, color: MET, vidrio: RAIL});
    }
    if (ld) {
      caja(x1 - 0.16, x1, f - 0.36, t, z0 + 0.16, z1, mat, col);
      baranda('der', z0 + 0.1, z1, t, x1 - 0.08, {alto: alto, color: MET, vidrio: RAIL});
    }
  };
  for (let n = 1; n <= 9; n++) {
    const f = F(n);
    // left half: pale slabs with glass balustrades
    balcon(0.5, 12.7, 3, 5, f, false, true, true);
    ventana('frente', 1.4, 13.2, f + 0.04, f + 2.5, 5, {vidrio: VID, marco: MET, nx: 7});
    // right half
    if (n === 5) {
      caja(15.2, 21.8, f - 0.36, f + 0.95, 3.1, 3.3, 'ladrillo', BR);
      caja(15.2, 21.8, f - 0.3, f, 3.3, 5, 'liso', SOF);
    } else if (n === 6) {
      caja(15.2, 21.8, f - 0.36, f + 0.28, 3.2, 3.36, 'liso', CL);
      caja(15.2, 21.8, f - 0.3, f, 3.36, 5, 'liso', SOF);
      baranda('frente', 15.25, 21.75, f + 0.28, 3.28, {alto: 0.75, color: MET, vidrio: RAIL});
    } else {
      balcon(15.2, 24.6, 3.1, 4.25, f, n !== 9, false, true);
    }
    const xf = (n === 5 || n === 6) ? 21.6 : 23.5;
    ventana('frente', 15.4, xf, f + 0.04, f + 2.5, 5, {vidrio: VID, marco: MET, nx: n === 5 || n === 6 ? 4 : 5});
  }
  // brick frame on floors 5-6 with the two square windows
  caja(21.8, 25.02, F(5) - 0.36, F(7) - 0.36, 3.1, 5, 'ladrillo', BR);
  caja(15.2, 21.8, F(7) - 0.75, F(7) - 0.36, 3.1, 3.4, 'ladrillo', BR);
  for (let n = 5; n <= 6; n++) {
    ventana('frente', 22.6, 24.3, F(n) + 0.75, F(n) + 2.2, 3.1, {vidrio: 0x46555e, marco: OSC, nx: 2});
  }

  // ---------- Right side ----------
  const lat = [[3, 7.2, 10.3, 0.75, 2.3], [5, 7.4, 10.1, 1.1, 2.1], [7, 7.2, 10.3, 0.75, 2.3], [8, 7.2, 10.3, 0.75, 2.3]];
  for (const w of lat) {
    const f = F(w[0]);
    ventana('der', w[1], w[2], f + w[3], f + w[4], 25, {vidrio: VCL, marco: MET, nx: 2, grosor: 0.09});
  }
  for (let n = 1; n <= 9; n++) {
    const f = F(n), brick = n === 1 || (n >= 3 && n <= 5);
    const mat = brick ? 'ladrillo' : 'liso', col = brick ? BRC : CL;
    const t = f + (brick ? 0.62 : 0.28), al = brick ? 0.38 : 0.78;
    caja(23.7, 25.45, f - 0.3, f, 12.53, 18.97, 'liso', SOF);
    caja(25.4, 25.56, f - 0.36, t, 12.5, 19, mat, col);
    caja(25, 25.4, f - 0.36, t, 12.5, 12.66, mat, col);
    caja(25, 25.4, f - 0.36, t, 18.84, 19, mat, col);
    baranda('der', 12.55, 18.95, t, 25.48, {alto: al, color: MET, vidrio: RAIL});
    ventana('der', 12.8, 18.7, f + 0.04, f + 2.5, 23.7, {vidrio: VID, marco: MET, nx: 4});
    // small punched windows at the rear
    ventana('der', 21.2, 22.7, f + 0.8, f + 2.2, 25, {vidrio: 0x3e4a52, marco: OSC});
  }
  ventana('der', 13, 18.5, 6.5, 8.8, 23.7, {vidrio: 0x46525a, marco: OSC, nx: 4});

  // ---------- Left side and back (inferred) ----------
  for (let n = 1; n <= 9; n++) {
    const f = F(n);
    ventana('izq', 8, 9.6, f + 0.8, f + 2.2, 1, {vidrio: VID, marco: MET});
    ventana('izq', 13.5, 16.5, f + 0.8, f + 2.3, 1, {vidrio: VID, marco: MET, nx: 2});
    ventana('izq', 20.5, 22.1, f + 0.8, f + 2.2, 1, {vidrio: VID, marco: MET});
    rejilla(1.6, 24.4, f + 0.7, f + 2.35, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 25, {vidrio: VID, marco: MET, nx: 2});
    }, {margenX: 0.6, margenY: 0});
    pano('fondo', 1, 25, f - 0.3, f - 0.05, 25.02, 'liso', CL);
  }
  rejilla(2, 24, 6.8, 8.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25, {vidrio: 0x46525a, marco: OSC, nx: 2});
  }, {margenX: 0.8, margenY: 0});

  // ---------- Top terrace and penthouse ----------
  const T = TOP + 0.25;
  caja(0.5, 25.6, TOP - 0.36, T, 5, 25.4, 'liso', CL);
  caja(0.5, 12.8, TOP - 0.36, T, 2.95, 5, 'liso', CL);
  caja(15.2, 25.6, TOP - 0.36, T, 2.95, 5, 'liso', CL);
  baranda('frente', 0.6, 12.7, T, 3.05, {alto: 0.85, color: MET, vidrio: RAIL});
  baranda('frente', 15.3, 25.5, T, 3.05, {alto: 0.85, color: MET, vidrio: RAIL});
  baranda('der', 3.05, 25.3, T, 25.5, {alto: 0.85, color: MET, vidrio: RAIL});
  baranda('izq', 3.05, 25.3, T, 0.6, {alto: 0.85, color: MET, vidrio: RAIL});
  baranda('fondo', 0.6, 25.5, T, 25.3, {alto: 0.85, color: MET, vidrio: RAIL});
  techo(0.8, 25.3, 5.1, 25.1, T + 0.01, 'concreto', 0xa59e92);

  const R = TOP + H;
  caja(2.4, 23.6, T, R, 6.4, 23.6, 'liso', 0xc6beb0);
  ventana('frente', 2.8, 13, T + 0.05, R - 0.25, 6.4, {vidrio: VID, marco: MET, nx: 7});
  ventana('frente', 15.4, 23.2, T + 0.05, R - 0.25, 6.4, {vidrio: VID, marco: MET, nx: 5});
  ventana('der', 7, 13, T + 0.05, R - 0.25, 23.6, {vidrio: VID, marco: MET, nx: 4});
  ventana('der', 14.5, 20, T + 0.05, R - 0.25, 23.6, {vidrio: VID, marco: MET, nx: 4});
  ventana('izq', 8, 14, T + 0.05, R - 0.25, 2.4, {vidrio: VID, marco: MET, nx: 4});
  ventana('fondo', 4, 11, T + 0.4, R - 0.35, 23.6, {vidrio: VID, marco: MET, nx: 4});
  ventana('fondo', 14, 21, T + 0.4, R - 0.35, 23.6, {vidrio: VID, marco: MET, nx: 4});
  caja(1.9, 24.1, R, R + 0.32, 5.7, 24.1, 'liso', CL);
  techo(2.1, 23.9, 5.9, 23.9, R + 0.33, 'concreto', 0x9c968b);
  // lift and machine room, chimneys
  caja(10.5, 17, R + 0.32, 41.05, 13, 18.5, 'ladrillo', BR);
  caja(10.3, 17.2, 41.05, 41.2, 12.8, 18.7, 'liso', CL);
  ventana('frente', 12, 13.6, R + 0.75, R + 1.6, 13, {vidrio: 0x46525a, marco: OSC, nx: 2});
  caja(5.5, 6.6, R + 0.32, R + 1.5, 15, 16.2, 'ladrillo', BR2);
  caja(20, 21.1, R + 0.32, R + 1.5, 15, 16.2, 'ladrillo', BR2);
  caja(7.5, 9.3, R + 0.32, R + 1.1, 19, 20.6, 'metal', 0x9a9d9e);
}
