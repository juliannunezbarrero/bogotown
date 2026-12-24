export const medidas = { ancho: 17.9, fondo: 9.1, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x87736a, BR2 = 0x6f5d55, BR3 = 0x988477, OSC = 0x23211f, NEGRO = 0x2b2c2e;
  const VERDE = 0x4b7d62, CREMA = 0xd9d0b4, GRIS = 0xa8a59e, ORO = 0xb39150;
  const XI = 0.3, XP = 5.2, XC = 14.1, XD = 17.72, ZB = 8.85, ZC = 3.6, ZR = 0.6;
  const H1 = 2.85, HG0 = 3.4, HG1 = 5.7, HT = 5.92;

  // ---------- main volumes ----------
  caja(XI, XC, 0, HG1, ZR, ZB, 'ladrillo', BR);
  caja(XC, XD, 0, HG1, ZR, ZC, 'ladrillo', BR);
  // chamfered rear right corner
  cuad([XC, 0, ZB], [XD, 0, ZC], [XD, HT, ZC], [XC, HT, ZB], 'ladrillo', BR);
  cuad([XC, HT, ZC], [XD, HT, ZC], [(XC + XD) / 2, HT, (ZB + ZC) / 2], [XC, HT, ZB], 'concreto', 0x77756f);
  // roof slab
  caja(XI, XC, HG1, HT, ZR, ZB, 'concreto', 0x77756f);
  caja(XC, XD, HG1, HT, ZR, ZC, 'concreto', 0x77756f);

  // ---------- cantilevered upper floor ----------
  caja(XP, XD, H1, HG1, 0, ZR, 'liso', 0x3c5147);
  caja(XP, XD + 0.05, H1, HG0, -0.15, ZR, 'ladrillo', BR3);
  cuad([XP, H1, -0.15], [XD + 0.05, H1, -0.15], [XD + 0.05, H1, ZR], [XP, H1, ZR], 'concreto', 0x5c544e);
  caja(XP, XD + 0.05, HG0, HG0 + 0.06, -0.18, 0, 'metal', 0x6d6a64);
  caja(XP, XD + 0.06, HG1, HT + 0.03, -0.2, ZR, 'metal', NEGRO);
  caja(XD - 0.1, XD + 0.06, HG1, HT + 0.03, ZR, ZC, 'metal', NEGRO);

  // continuous green glass band
  pano('frente', XP, XD, HG0 + 0.06, HG1, -0.02, 'vidrio', VERDE);
  const nP = 12;
  for (let i = 0; i <= nP; i++) {
    const x = XP + 0.02 + (XD - XP - 0.06) * i / nP;
    caja(x - 0.015, x + 0.015, HG0 + 0.06, HG1, -0.045, 0, 'metal', 0x9fb5a6);
  }
  // glass return on the right side
  pano('der', 0, ZC, HG0, HG1, XD + 0.02, 'vidrio', VERDE);
  for (let i = 0; i <= 3; i++) {
    const z = 0.03 + (ZC - 0.08) * i / 3;
    caja(XD, XD + 0.045, HG0, HG1, z - 0.015, z + 0.015, 'metal', 0x9fb5a6);
  }

  // ---------- BUCHANAN'S letters ----------
  const LET = {
    B: [[0, 0, 0, 1], [0, 1, .75, 1], [.75, 1, .92, .87], [.92, .87, .92, .65], [.92, .65, .75, .53], [0, .53, .75, .53], [.75, .53, 1, .4], [1, .4, 1, .14], [1, .14, .8, 0], [0, 0, .8, 0]],
    U: [[0, 1, 0, .2], [0, .2, .22, 0], [.22, 0, .78, 0], [.78, 0, 1, .2], [1, .2, 1, 1]],
    C: [[1, .82, .78, 1], [.78, 1, .25, 1], [.25, 1, 0, .78], [0, .78, 0, .22], [0, .22, .25, 0], [.25, 0, .78, 0], [.78, 0, 1, .18]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, .5, 1, .5]],
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .33, .8, .33]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    "'": [[.5, 1, .35, .75]],
    S: [[1, .84, .8, 1], [.8, 1, .2, 1], [.2, 1, 0, .85], [0, .85, 0, .65], [0, .65, .2, .53], [.2, .53, .8, .47], [.8, .47, 1, .35], [1, .35, 1, .15], [1, .15, .8, 0], [.8, 0, .2, 0], [.2, 0, 0, .16]]
  };
  const LZ = -0.08, LH = 0.74, LW = 0.42, LT = 0.055, LY = HG0 + 0.12;
  let lx = 8.1;
  for (const ch of "BUCHANAN'S") {
    const w = ch === "'" ? 0.16 : LW;
    for (const s of LET[ch]) {
      const ax = lx + s[0] * w, ay = LY + s[1] * LH, bx = lx + s[2] * w, by = LY + s[3] * LH;
      const dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / L * LT, uy = dy / L * LT;
      cuad([ax - ux + uy, ay - uy - ux, LZ], [bx + ux + uy, by + uy - ux, LZ],
           [bx + ux - uy, by + uy + ux, LZ], [ax - ux - uy, ay - uy + ux, LZ], 'liso', 0xf1f1ec);
    }
    lx += w + 0.18;
  }
  // red emblem near the right end
  const ex = 16.1, ey = 4.35;
  cuad([ex - .2, ey - .4, LZ], [ex + .2, ey - .4, LZ], [ex + .36, ey, LZ], [ex - .36, ey, LZ], 'liso', 0xb5282c);
  cuad([ex - .36, ey, LZ], [ex + .36, ey, LZ], [ex + .18, ey + .38, LZ], [ex - .18, ey + .38, LZ], 'liso', 0xb5282c);
  cuad([ex - .07, ey + .38, LZ], [ex + .07, ey + .38, LZ], [ex + .07, ey + .6, LZ], [ex - .07, ey + .6, LZ], 'liso', 0xb5282c);

  // ---------- recessed ground floor ----------
  caja(XP, XD, 0, 0.25, ZR - 0.1, ZR, 'concreto', 0x6b645d);
  ventana('frente', XP + 0.15, 7.5, 0.3, 2.65, ZR, { vidrio: 0x27323a, marco: OSC, nx: 8, ny: 7, grosor: 0.06 });
  for (let x = 7.7; x < XD; x += 0.66) {
    if (x > 15.3 && x < 16.5) continue;
    caja(x, x + 0.13, 0, H1, ZR - 0.22, ZR, 'ladrillo', BR2);
  }
  ventana('frente', 11.13, 11.6, 2.05, 2.65, ZR, { vidrio: 0x2c3438, marco: OSC });
  ventana('frente', 15.45, 16.4, 1.35, 2.6, ZR, { vidrio: 0x2c3438, marco: OSC, nx: 2, ny: 2 });

  // ---------- entrance bay ----------
  const EA = 1.4, EB = 4.1;
  ventana('frente', EA + 0.05, EB - 0.05, 0.05, 2.75, ZR, { vidrio: 0x2f3a3c, marco: ORO, grosor: 0.13, saliente: 0.1 });
  caja(EA + 0.18, EB - 0.18, 2.15, 2.25, ZR - 0.09, ZR, 'metal', ORO);
  for (const x of [2.02, 2.7, 3.38]) caja(x, x + 0.1, 0.05, 2.65, ZR - 0.09, ZR, 'metal', ORO);
  caja(2.6, 2.64, 0.9, 1.5, ZR - 0.15, ZR, 'metal', 0xd8c48c);
  caja(2.86, 2.9, 0.9, 1.5, ZR - 0.15, ZR, 'metal', 0xd8c48c);
  caja(EA, EB, 2.8, 3.25, 0.1, ZR, 'concreto', GRIS);
  cuad([EA, 2.8, 0.1], [EB, 2.8, 0.1], [EB, 2.8, ZR], [EA, 2.8, ZR], 'concreto', 0x7d7a74);
  ventana('frente', EA + 0.03, EB - 0.03, 3.28, 5.5, ZR - 0.02, { vidrio: 0x46555b, marco: NEGRO, nx: 3, ny: 1 });
  caja(EA, EB, 5.5, HT + 0.03, 0.2, ZR, 'metal', NEGRO);
  cuad([EA, 5.5, 0.2], [EB, 5.5, 0.2], [EB, 5.5, ZR], [EA, 5.5, ZR], 'metal', NEGRO);

  // battered brick piers with perforated fronts
  const PH = 6.4, Z0 = -0.95, Z1 = -0.4;
  const zf = y => Z0 + (Z1 - Z0) * y / PH;
  for (const [a, b] of [[XI, EA], [EB, XP]]) {
    caja(a, b, 0, PH, Z1, 1.1, 'ladrillo', BR);
    cuad([a, 0, Z0], [b, 0, Z0], [b, PH, Z1], [a, PH, Z1], 'ladrillo', BR);
    for (const x of [a, b])
      cuad([x, 0, Z0], [x, 0, Z1], [x, PH, Z1], [x, PH - 0.05, Z1 - 0.005], 'ladrillo', BR);
    rejilla(a + 0.2, b - 0.2, 0.5, 6.1, 4, 28, (p, q, y0, y1) => {
      const m = 0.035, n = 0.045;
      cuad([p + m, y0 + n, zf(y0 + n) - 0.015], [q - m, y0 + n, zf(y0 + n) - 0.015],
           [q - m, y1 - n, zf(y1 - n) - 0.015], [p + m, y1 - n, zf(y1 - n) - 0.015], 'liso', 0x2d2521);
    });
  }

  // ---------- sides and back ----------
  for (let z = 1.4; z < 3.4; z += 0.7) caja(XD, XD + 0.06, 0, H1, z, z + 0.13, 'ladrillo', BR2);
  caja(XD, XD + 0.05, H1, HG0, ZR, ZC, 'ladrillo', BR3);
  for (let i = 0; i < 5; i++) {
    const x = 1.5 + i * 2.5;
    ventana('fondo', x, x + 1.4, 3.7, 5.0, ZB, { vidrio: 0x39474a, marco: NEGRO, nx: 2 });
  }
  caja(6.4, 7.5, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4a4a48);

  // ---------- roof: cream terrace pergola ----------
  const px0 = 5.7, px1 = 12.0, pz0 = 1.4, pz1 = 6.2, py0 = 6.65, py1 = 7.05;
  for (let i = 0; i <= 4; i++) {
    const x = px0 + (px1 - px0 - 0.12) * i / 4;
    caja(x, x + 0.12, HT, py0, pz0, pz0 + 0.12, 'metal', CREMA);
    caja(x, x + 0.12, HT, py1, pz1 - 0.12, pz1, 'metal', CREMA);
  }
  caja(px0, px1, py0 - 0.05, py0 + 0.13, pz0, pz0 + 0.12, 'metal', CREMA);
  caja(px0, px1, py1 - 0.05, py1 + 0.13, pz1 - 0.12, pz1, 'metal', CREMA);
  for (let i = 0; i <= 12; i++) {
    const x = px0 + (px1 - px0 - 0.07) * i / 12;
    inclinado(x, x + 0.07, py0 + 0.14, pz0, py1 + 0.14, pz1, 'metal', CREMA);
    for (const e of [x, x + 0.07])
      cuad([e, py0, pz0], [e, py1, pz1], [e, py1 + 0.14, pz1], [e, py0 + 0.14, pz0], 'metal', CREMA);
  }
  inclinado(px0, px1, py0 + 0.1, 3.4, py1 + 0.1, pz1, 'liso', 0xe4dec9);
  pano('frente', px0, px1, HT, py1, pz1 - 0.13, 'liso', 0xc9c2ab);

  // ---------- roof: dark plant enclosure and exhausts ----------
  caja(12.2, 14.9, HT, 6.55, 1.5, 3.4, 'metal', 0x35373a);
  for (const x of [12.2, 13.5, 14.82])
    for (const z of [1.5, 3.32]) caja(x, x + 0.08, 6.55, 6.95, z, z + 0.08, 'metal', NEGRO);
  for (const z of [1.5, 3.32]) caja(12.2, 14.9, 6.87, 6.95, z, z + 0.08, 'metal', NEGRO);

  const cil = (cx, cz, r0, r1, y0, y1, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', col);
    }
  };
  for (const [cx, cz, t] of [[12.55, 2.4, 7.95], [14.0, 2.5, 7.65]]) {
    const c = 0xb9bcbd;
    cil(cx, cz, 0.22, 0.22, 6.5, t - 0.6, c);
    cil(cx, cz, 0.22, 0.36, t - 0.6, t - 0.45, c);
    cil(cx, cz, 0.36, 0.36, t - 0.45, t - 0.15, 0xa9adaf);
    cil(cx, cz, 0.36, 0.1, t - 0.15, t, c);
    techo(cx - 0.07, cx + 0.07, cz - 0.07, cz + 0.07, t, 'metal', c);
    caja(cx - 0.35, cx + 0.35, 6.55, 6.85, cz - 0.35, cz + 0.35, 'metal', 0x8d9193);
  }
  // rear roof units
  caja(2.0, 3.6, HT, 6.6, 4.5, 6.0, 'metal', 0x9a9c9b);
  caja(12.4, 13.6, HT, 6.5, 5.0, 6.2, 'metal', 0x9a9c9b);
}
