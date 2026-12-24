export const medidas = { ancho: 103.5, fondo: 60.1, alto: 80 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96694f, BR2 = 0x8a5f48, GR = 0x17191c, GR2 = 0x1f2226, NEG = 0x0b0c0e;
  const TOR = 0x1d2025, JUN = 0x0f1114, VT = 0x6f8c98, VO = 0x27313d, ROOF = 0x77746e, VERDE = 0x35472a;

  // ---------- GRANITE BASE (under tower and tall brick block) ----------
  const F = 34.4, H = 8.6;
  caja(4, 45.8, 0, H, 36.6, 57.5, 'liso', GR);
  caja(4, 45.8, 5, H, F, 36.6, 'liso', GR);
  for (const [a, b] of [[4, 5], [15.5, 18], [30, 31.2], [44.8, 45.8]]) caja(a, b, 0, 5, F, 36.6, 'liso', GR2);
  pano('frente', 18, 30, 0, 5, 36.55, 'liso', NEG);
  pano('frente', 31.2, 44.8, 0, 5, 36.55, 'liso', NEG);
  for (const x of [22, 26, 35.5, 40]) caja(x - 0.2, x + 0.2, 0, 5, 36.1, 36.6, 'concreto', 0x55565a);
  for (let i = 0; i < 4; i++) {
    pano('frente', 19 + i * 2.8, 20.3 + i * 2.8, 4.2, 4.3, 36.5, 'liso', 0xe8edf0);
    pano('frente', 32.3 + i * 3.1, 33.7 + i * 3.1, 4.2, 4.3, 36.5, 'liso', 0xe8edf0);
  }
  rejilla(5, 15.5, 0.1, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 36.55, { vidrio: 0x3a4650, marco: 0x111111, ny: 2 });
  }, { margenX: 0.05, margenY: 0 });
  for (let x = 5.5; x < 45; x += 1.5) caja(x, x + 0.03, 5, H, F - 0.02, F, 'liso', 0x33373c);
  for (const y of [6.2, 7.4]) caja(4, 45.8, y, y + 0.03, F - 0.02, F, 'liso', 0x33373c);
  aviso('frente', 19, 22, 5.05, 5.6, F - 0.05, 'SALIDA', { fondo: 0x151515, tinta: 0xe9d9a0 });
  aviso('frente', 25, 28, 5.05, 5.6, F - 0.05, 'SALIDA', { fondo: 0x151515, tinta: 0xe9d9a0 });
  aviso('frente', 36.5, 41, 5.05, 5.6, F - 0.05, 'ENTRADA', { fondo: 0x151515, tinta: 0xe9d9a0 });

  // ---------- CURVED GRANITE CANOPY OVER THE RAMP ----------
  const P = [[45.8, 0.5], [44.1, 4.15], [42.4, 7.8], [39.2, 10.6], [36.0, 13.4], [35.9, F]];
  const y0b = 5.4;
  for (let s = 0; s < P.length - 1; s++) {
    const [ax, az] = P[s], [bx, bz] = P[s + 1];
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, bz - az) / 1.3));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = ax + (bx - ax) * t0, x1 = ax + (bx - ax) * t1;
      const z0 = az + (bz - az) * t0, z1 = az + (bz - az) * t1;
      for (let j = 0; j < 3; j++) {
        const ya = y0b + j * 3.2 / 3, yb = y0b + (j + 1) * 3.2 / 3;
        cuad([x0, ya, z0], [x1, ya, z1], [x1, yb, z1], [x0, yb, z0], 'liso', (i + j) % 2 ? GR : GR2);
      }
      // clipped hedge along the edge
      cuad([x0, H, z0], [x1, H, z1], [x1, H + 0.75, z1], [x0, H + 0.75, z0], 'liso', i % 2 ? VERDE : 0x3c5030);
    }
    const w0 = Math.min(45.8, ax + 0.9), w1 = Math.min(45.8, bx + 0.9);
    cuad([ax, H + 0.75, az], [bx, H + 0.75, bz], [w1, H + 0.75, bz], [w0, H + 0.75, az], 'liso', VERDE);
    cuad([w0, H, az], [w1, H, bz], [w1, H + 0.75, bz], [w0, H + 0.75, az], 'liso', VERDE);
  }
  pano('der', 0.5, F, y0b, H, 45.8, 'liso', GR);
  for (const [y, c] of [[H, 0x5d5a55], [y0b, 0x2a2b2d]]) {
    cuad([45.8, y, 0.5], [44.1, y, 4.15], [42.4, y, 7.8], [45.8, y, 7.8], 'concreto', c);
    cuad([42.4, y, 7.8], [36, y, 13.4], [45.8, y, 13.4], [45.8, y, 7.8], 'concreto', c);
    cuad([36, y, 13.4], [35.9, y, F], [45.8, y, F], [45.8, y, 13.4], 'concreto', c);
  }
  // granite side wall of the ramp
  caja(45.3, 45.8, 0, y0b, 1.8, F, 'liso', GR);
  for (let z = 3; z < 34; z += 1.6) pano('izq', z, z + 0.03, 0, y0b, 45.28, 'liso', 0x3a3e43);
  for (const y of [1.3, 2.6, 3.9]) pano('izq', 1.8, F, y, y + 0.03, 45.28, 'liso', 0x3a3e43);
  for (const z of [14.2, 23.5]) caja(36.1, 36.6, 0, y0b, z, z + 0.5, 'liso', GR2);

  // low granite planter in front of the plain brick wing
  caja(45.8, 103.3, 0, 5, 31, 34.9, 'liso', GR);
  techo(46, 103.1, 31.2, 33.9, 5.03, 'liso', VERDE);
  for (let x = 47.5; x < 103; x += 1.8) pano('frente', x, x + 0.03, 0, 5, 30.98, 'liso', 0x3a3e43);
  for (const y of [1.25, 2.5, 3.75]) pano('frente', 45.8, 103.3, y, y + 0.03, 30.98, 'liso', 0x3a3e43);

  // ---------- BLACK TOWER ----------
  const TZ = 34.5, TB = 57.4, TH = 67;
  caja(5, 22.6, H, TH, TZ, TB, 'liso', TOR);
  const fl = 3.75, r0 = 14.5;
  for (let r = 0; r < 14; r++) {
    const c = r0 + r * fl, ya = c - 1.1, yb = c + 1.1;
    const col = r > 6 ? 0x8fa9b5 : VT;
    const o = { vidrio: col, marco: 0x0d0f12, grosor: 0.09 };
    for (let k = 0; k < 5; k++) {
      const x = 8.1 + k * 3.1;
      ventana('frente', x - 1.08, x + 1.08, ya, yb, TZ, o);
      ventana('fondo', x - 1.08, x + 1.08, ya, yb, TB, o);
    }
    for (let k = 0; k < 6; k++) {
      const z = 37.1 + k * 3.55;
      ventana('izq', z - 1.08, z + 1.08, ya, yb, 5, o);
    }
    caja(4.97, 22.6, c + 1.85, c + 1.9, TZ - 0.03, TB + 0.03, 'liso', 0x353a41);
  }
  for (let k = 0; k < 6; k++) {
    const x = 6.55 + k * 3.1;
    pano('frente', x, x + 0.04, H, TH, TZ - 0.02, 'liso', 0x353a41);
  }
  // stepped curtain wall on the right
  caja(22.6, 25, H, TH, TZ + 0.5, TB - 0.5, 'vidrio', VO);
  caja(25, 26.9, H, TH - 0.6, TZ + 1.2, TB - 1.2, 'vidrio', 0x323c49);
  for (let y = H + 1.8; y < TH - 1; y += 1.875) {
    caja(22.6, 25.03, y, y + 0.06, TZ + 0.46, TB - 0.46, 'liso', JUN);
    caja(25, 26.94, y, y + 0.06, TZ + 1.16, TB - 1.16, 'liso', JUN);
  }
  for (const x of [23.4, 24.2, 24.95]) caja(x, x + 0.05, H, TH, TZ + 0.45, TZ + 0.5, 'liso', JUN);
  for (const x of [25.6, 26.25, 26.85]) caja(x, x + 0.05, H, TH - 0.6, TZ + 1.15, TZ + 1.2, 'liso', JUN);
  for (let z = 37.2; z < 56; z += 1.55) caja(26.9, 26.95, H, TH - 0.6, z, z + 0.05, 'liso', JUN);
  // roof and glazed crown
  techo(5.3, 22.6, TZ + 0.3, TB - 0.3, TH + 0.02, 'concreto', 0x55565a);
  caja(5, 9.5, TH, TH + 0.8, TZ, TZ + 0.25, 'liso', TOR);
  caja(5, 5.25, TH, TH + 0.8, TZ, TB, 'liso', TOR);
  caja(5, 22.6, TH, TH + 0.8, TB - 0.25, TB, 'liso', TOR);
  caja(9.5, 11, TH, 80, TZ, 52, 'liso', 0x14161a);
  caja(11, 22.6, TH, 78, TZ, 52, 'vidrio', 0x3d5062);
  for (let y = TH + 0.1; y < 78; y += 1.8) caja(11, 22.63, y, y + 0.07, TZ - 0.03, 52.03, 'liso', JUN);
  for (let x = 12.4; x < 22.6; x += 1.45) caja(x, x + 0.06, TH, 78, TZ - 0.03, TZ, 'liso', JUN);
  for (let z = 36; z < 52; z += 1.6) caja(22.6, 22.63, TH, 78, z, z + 0.06, 'liso', JUN);
  techo(11.1, 22.5, TZ + 0.1, 51.9, 78.03, 'concreto', 0x55565a);
  caja(14, 19, 78, 79.4, 41, 48, 'metal', 0x6b6f73);

  // ---------- GLASS BRIDGE ----------
  caja(26.8, 31.6, 25.2, 26.3, 37, 41.5, 'liso', 0x15181b);
  caja(26.8, 31.6, 26.3, 33.1, 37, 41.5, 'vidrio', 0x5f9ba3);
  caja(26.8, 31.6, 33.1, 33.4, 36.95, 41.55, 'liso', 0x24454a);
  for (const y of [27.6, 29, 30.4, 31.8]) caja(26.9, 31.5, y, y + 0.06, 36.95, 41.55, 'metal', 0x2f5a60);
  for (const x of [28, 29.2, 30.4]) caja(x, x + 0.06, 26.3, 33.1, 36.95, 41.55, 'metal', 0x2f5a60);

  // red kiosk on the terrace
  caja(27.2, 31.2, H, 10.4, 34.7, 36.4, 'liso', 0xb3202a);
  caja(27, 31.4, 10.4, 10.6, 34.5, 36.6, 'liso', 0xc92a33);

  // ---------- TALL BRICK BLOCK ----------
  const BZ = 34.3, BB = 58.4, TT = 36;
  caja(33, 45.5, H, TT, BZ + 0.45, 46, 'ladrillo', BR);
  caja(33, 45.5, 0, 32, 46, BB, 'ladrillo', BR);
  // front skin with recessed strip windows
  caja(31.5, 38.5, H, TT, BZ, BZ + 0.45, 'ladrillo', BR);
  caja(42.5, 45.5, H, TT, BZ, BZ + 0.45, 'ladrillo', BR);
  let prev = H;
  for (let i = 6; i >= 0; i--) {
    const c = 31.5 - i * 3;
    caja(38.5, 42.5, prev, c - 0.6, BZ, BZ + 0.45, 'ladrillo', BR);
    ventana('frente', 38.5, 42.5, c - 0.6, c + 0.6, BZ + 0.45, { vidrio: 0x71828a, marco: 0x24211f, nx: 3 });
    prev = c + 0.6;
  }
  caja(38.5, 42.5, prev, TT, BZ, BZ + 0.45, 'ladrillo', BR);
  // left flank: open parking decks
  caja(31.5, 33, H, TT, BZ + 0.45, 38, 'ladrillo', BR);
  caja(31.5, 33, H, 29, 47.2, 48, 'ladrillo', BR2);
  caja(31.5, 33, H, 29, 57.4, BB, 'ladrillo', BR2);
  pano('izq', 38, 57.4, H, 29, 32.95, 'liso', NEG);
  prev = H;
  for (let i = 6; i >= 0; i--) {
    const c = 28.3 - i * 3;
    caja(31.5, 33, prev, c - 0.7, 38, 57.4, 'ladrillo', BR);
    prev = c + 0.7;
  }
  caja(31.5, 33, prev, TT, 38, 46, 'ladrillo', BR);
  caja(31.5, 33, prev, 32, 46, BB, 'ladrillo', BR);
  // tall block roof
  techo(31.8, 45.2, BZ + 0.3, 45.7, TT + 0.02, 'concreto', ROOF);
  caja(31.5, 45.5, TT, TT + 0.35, BZ, BZ + 0.3, 'ladrillo', BR2);
  caja(31.5, 45.5, TT, TT + 0.35, 45.7, 46, 'ladrillo', BR2);
  caja(31.5, 31.8, TT, TT + 0.35, BZ, 46, 'ladrillo', BR2);
  caja(45.2, 45.5, TT, TT + 0.35, BZ, 46, 'ladrillo', BR2);
  caja(36, 40, TT, TT + 1.5, 39, 43, 'concreto', 0x8b8781);
  techo(31.8, 45.4, 46, BB - 0.2, 32.03, 'concreto', ROOF);

  // ---------- OPEN DECK SECTION ----------
  const OZ = 34.9, OT = 29.8;
  caja(45.5, 54.5, 0, OT, 36.6, BB, 'ladrillo', BR);
  pano('frente', 45.5, 54.5, 12, OT, 36.55, 'liso', NEG);
  prev = 0;
  for (let i = 5; i >= 0; i--) {
    const c = 28.3 - i * 3;
    caja(45.5, 54.5, prev, c - 0.65, OZ, 36.6, 'ladrillo', BR);
    pano('frente', 47.2 + (i % 3) * 1.6, 48.5 + (i % 3) * 1.6, c + 0.35, c + 0.43, 36.5, 'liso', 0xe6ecef);
    pano('frente', 45.5, 54.5, c - 0.12, c - 0.05, 36.5, 'metal', 0x4a4a4a);
    prev = c + 0.65;
  }
  caja(45.5, 54.5, prev, 30.3, OZ, 36.6, 'ladrillo', BR);
  techo(45.5, 54.5, 36.6, BB, OT + 0.02, 'concreto', ROOF);
  baranda('frente', 45.6, 54.4, 30.3, OZ + 0.2, { alto: 1.3, color: 0x3c4146, cada: 0.35 });
  caja(50.4, 50.5, 30.3, 33.6, 35.6, 35.7, 'metal', 0x4a4d50);
  caja(50.4, 51.5, 33.5, 33.6, 35.6, 35.7, 'metal', 0x4a4d50);

  // ---------- PLAIN BRICK WING ----------
  const WZ = 34, WX = 103.3, WT = 32;
  caja(54.5, WX, 0, WT - 0.8, WZ, BB, 'ladrillo', BR);
  techo(54.8, WX - 0.3, WZ + 0.3, BB - 0.3, WT - 0.77, 'concreto', ROOF);
  caja(54.5, WX, WT - 0.8, WT, WZ, WZ + 0.3, 'ladrillo', BR);
  caja(54.5, WX, WT - 0.8, WT, BB - 0.3, BB, 'ladrillo', BR);
  caja(54.5, 54.8, WT - 0.8, WT, WZ, BB, 'ladrillo', BR);
  caja(WX - 0.3, WX, WT - 0.8, WT, WZ, BB, 'ladrillo', BR);
  caja(66, 73, WT - 0.8, WT + 2, 46, 53, 'ladrillo', BR2);
  techo(66, 73, 46, 53, WT + 2.02, 'concreto', ROOF);
  caja(68, 68.1, WT - 0.8, WT + 2, 35.5, 35.6, 'metal', 0x4a4d50);
  // roof parking bays
  for (let x = 57; x < 101; x += 2.6) techo(x, x + 0.12, 35, 40, WT - 0.74, 'liso', 0xd8d5cc);

  // back and right side: inferred parking-deck openings
  for (let i = 0; i < 8; i++) {
    const c = 28.3 - i * 3;
    for (let k = 0; k < 7; k++) {
      const x = 34 + k * 9.8;
      const yTop = c + 0.65;
      pano('fondo', x, x + 8.2, c - 0.65, yTop, BB + 0.03, 'liso', NEG);
      caja(x, x + 8.2, c - 0.8, c - 0.65, BB, BB + 0.1, 'concreto', 0x86705f);
    }
    for (let k = 0; k < 2; k++) {
      const z = 38 + k * 10;
      pano('der', z, z + 8.2, c - 0.65, c + 0.65, WX + 0.03, 'liso', NEG);
      caja(WX, WX + 0.1, c - 0.8, c - 0.65, z, z + 8.2, 'concreto', 0x86705f);
    }
  }

  // ---------- FLAGPOLES AND BLACK FLUE ON THE TERRACE ----------
  caja(36.4, 36.58, H, 29, 32.4, 32.58, 'metal', 0x2a2c2f);
  caja(36.38, 36.6, 26, 29.2, 32.38, 32.6, 'metal', 0xb9bdc0);
  caja(39.6, 39.78, H, 29, 32.4, 32.58, 'metal', 0x2a2c2f);
  caja(39.58, 39.8, 26, 29.2, 32.38, 32.6, 'metal', 0xb9bdc0);
  caja(37.2, 37.9, H, 20.5, 33.2, 33.9, 'metal', 0x141518);
}
