export const medidas = { ancho: 110.3, fondo: 124.5, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5a42, BRICK2 = 0x8c503b, WHITE = 0xc9ccce, GREY = 0x9b9fa2,
        ROOF = 0x85857f, ROOF2 = 0x777872, DARK = 0x34383e, CONC = 0xa09c94,
        GLASS = 0x46525a, FRAME = 0xb4b6b5, FIN = 0xb9bbba;
  const H = 8.3, R = 10.6;

  // ---------- helpers ----------
  // gable end wall on plane x
  const gable = (x, z0, z1, mat, col) => {
    const m = (z0 + z1) / 2;
    cuad([x, R, m], [x, H, z0], [x, H, m], [x, H, z1], mat, col);
  };
  // one roof slope, with sheet joints
  const slope = (x0, x1, za, ya, zb, yb) => {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'concreto', ROOF);
    for (let k = 1; k < 5; k++) {
      const t = k / 5, z = za + (zb - za) * t, y = ya + (yb - ya) * t + 0.025;
      const dz = (zb - za) * 0.008, dy = (yb - ya) * 0.008;
      cuad([x0, y, z], [x1, y, z], [x1, y + dy, z + dz], [x0, y + dy, z + dz], 'concreto', ROOF2);
    }
  };
  const ridge = (x0, x1, z) => caja(x0, x1, R - 0.1, R + 0.1, z - 0.25, z + 0.25, 'concreto', ROOF2);

  // ---------- front bay (z 1.6 .. 23) ----------
  const XA = 9.3, XB = 49, XC = 62, XD = 66.5, XE = 105.2;
  const ZW = 1.6, ZU_B = 1.35, ZU_C = 1.12;
  caja(XA, XC, 0, H, ZW, 23, 'ladrillo', BRICK);
  caja(XC, XD, 0, H, 3.2, 23, 'ladrillo', BRICK2);
  caja(XD, XE, 0, H, ZW, 23, 'ladrillo', BRICK);
  // projecting upper storeys
  caja(XB, XC, 3.95, H, ZU_B, ZW, 'ladrillo', BRICK);
  caja(XD, XE, 3.95, H, ZU_C, ZW, 'ladrillo', BRICK);
  // brick above the entrance recess
  caja(XC, XD, 5.3, H, ZU_B, 3.2, 'ladrillo', BRICK);

  // roof, by facade section, following each eave
  const eaves = [[XA - 0.05, XB, ZW], [XB, XD, ZU_B], [XD, XE + 0.1, ZU_C]];
  for (const [x0, x1, z] of eaves) {
    slope(x0, x1, z - 0.1, H + 0.08, 12, R);
    caja(x0, x1, H - 0.17, H + 0.07, z - 0.1, z + 0.12, 'metal', GREY);
  }
  slope(XA - 0.05, XE + 0.1, 23, H + 0.05, 12, R);
  ridge(XA - 0.05, XE + 0.1, 12);
  for (let x = 20; x < 104; x += 14) caja(x, x + 0.5, R, R + 0.45, 11.75, 12.25, 'metal', GREY);

  // plinth and panel band of the blank brick section
  caja(XA, XB, 0, 0.35, ZW - 0.06, ZW, 'concreto', CONC);
  caja(15.5, 46, 4.9, 5.85, ZW - 0.1, ZW, 'liso', 0xa7abae);
  for (let x = 18.55; x < 45.5; x += 3.05) pano('frente', x, x + 0.04, 4.9, 5.85, ZW - 0.115, 'liso', 0x85898c);
  caja(10.6, 11, 7.45, 7.7, ZW - 0.35, ZW, 'metal', DARK);
  // downpipes
  caja(XB - 0.2, XB - 0.06, 0, H - 0.1, ZW - 0.14, ZW, 'metal', GREY);
  caja(XE - 0.2, XE - 0.06, 0, H - 0.1, ZU_C - 0.1, ZW, 'metal', GREY);

  // ribbon windows with vertical fins
  const ribbon = (x0, x1, p, n) => {
    const w = (x1 - x0) / n;
    caja(x0 - 0.1, x1 + 0.1, 6.42, 6.6, p - 0.1, p, 'concreto', FRAME);
    caja(x0 - 0.1, x1 + 0.1, 4.98, 5.13, p - 0.1, p, 'concreto', FRAME);
    for (let i = 0; i < n; i++) {
      const c = i % 7 === 3 ? 0x7b8584 : (i % 5 === 1 ? 0x5d696d : GLASS);
      ventana('frente', x0 + i * w, x0 + (i + 1) * w, 5.13, 6.42, p, {vidrio: c, marco: FRAME, grosor: 0.05});
    }
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * w;
      caja(x - 0.035, x + 0.035, 3.95, 7.45, p - 0.12, p, 'metal', FIN);
    }
  };
  ribbon(XB + 0.5, XC - 0.4, ZU_B, 11);
  ribbon(XD + 0.6, XE - 1, ZU_C, 33);
  // concrete beam under the upper storey
  caja(XB, XC, 3.6, 3.97, ZU_B - 0.08, ZW, 'concreto', CONC);
  caja(XD, XE, 3.6, 3.97, ZU_C - 0.08, ZW, 'concreto', CONC);

  // ground floor, office section
  caja(51.4, 53.2, 0.7, 2.5, ZW - 0.06, ZW, 'liso', 0x24507a);
  caja(53.4, 55, 0.7, 2.5, ZW - 0.06, ZW, 'liso', 0x2f6593);
  pano('frente', 51.7, 52.9, 1.8, 2.2, ZW - 0.075, 'liso', 0xc8d3da);
  ventana('frente', 56.6, 58.5, 0.9, 2.5, ZW, {vidrio: GLASS, marco: 0xd2d4d3, nx: 3, ny: 2});
  caja(59.3, 60.5, 0, 2.3, ZW - 0.05, ZW, 'metal', 0x2b2725);
  // dark recessed main entrance
  caja(XC, XC + 0.15, 0, 5.3, ZU_B, 3.2, 'metal', DARK);
  caja(XD - 0.15, XD, 0, 5.3, ZU_B, 3.2, 'metal', DARK);
  caja(XC, XD, 5, 5.3, ZU_B - 0.08, 3.2, 'metal', DARK);
  pano('frente', XC + 0.15, XD - 0.15, 0, 5, 3.17, 'metal', 0x454b53);
  caja(XC + 0.15, XC + 1.3, 0, 5, 2.2, 3.2, 'metal', 0x3b4149);
  ventana('frente', XC + 1.5, XC + 2.9, 0.05, 2.9, 3.15, {vidrio: 0x3b464e, marco: 0x5b6067, ny: 2});
  ventana('frente', XC + 2.9, XD - 0.3, 0.05, 2.9, 3.15, {vidrio: 0x3b464e, marco: 0x5b6067, ny: 2});
  pano('frente', XC + 1.5, XD - 0.3, 3, 4.1, 3.12, 'liso', 0xc3c8ca);
  pano('frente', XC + 1.5, XD - 0.3, 0.9, 1.5, 3.06, 'liso', 0x2a4b8c);
  // air conditioner in its housing
  caja(63.4, 65.1, 5.55, 6.75, ZU_B - 0.3, ZU_B, 'liso', 0x6b4a3b);
  pano('frente', 63.6, 64.9, 5.7, 6.55, ZU_B - 0.315, 'metal', 0xc6c7c3);
  pano('frente', 63.8, 64.5, 5.8, 6.45, ZU_B - 0.33, 'metal', 0x303335);
  // round-vent openings and plinth of the long wing
  for (let x = 76.5; x < 101; x += 8) {
    caja(x - 0.32, x + 0.32, 2.5, 3.1, ZW - 0.05, ZW, 'metal', DARK);
  }
  caja(XD, XE, 0, 0.3, ZW - 0.05, ZW, 'concreto', CONC);

  // ---------- left end: white metal cladding ----------
  pano('izq', ZW, 23, 0, H, XA - 0.03, 'liso', WHITE);
  gable(XA - 0.03, ZW, 23, 'liso', WHITE);
  for (let y = 0.9; y < H; y += 0.9) pano('izq', ZW, 23, y, y + 0.04, XA - 0.045, 'liso', 0xa6aaad);
  // loading door with canopy
  pano('izq', 11.6, 16.4, 0, 4.2, XA - 0.06, 'metal', 0x2c2e30);
  caja(XA - 0.16, XA, 0, 4.3, 11.4, 11.6, 'metal', GREY);
  caja(XA - 0.16, XA, 0, 4.3, 16.4, 16.6, 'metal', GREY);
  caja(7.3, XA, 4.6, 4.75, 11, 17, 'metal', GREY);
  for (let z = 11; z < 17; z += 1.95) {
    cuad([XA, 5.4, z], [XA, 4.75, z], [7.4, 4.75, z], [7.4, 4.85, z], 'metal', 0x8b8f91);
  }
  cuad([XA, 5.4, 11], [XA, 5.4, 17], [7.3, 4.85, 17], [7.3, 4.85, 11], 'metal', 0xaaa89f);
  ventana('izq', 18.6, 20.2, 5, 6.3, XA - 0.04, {vidrio: GLASS, marco: GREY, nx: 2});

  // ---------- parallel warehouse bays behind ----------
  const bays = [[23, 42, XE], [42, 60, XE], [60, 78, XE], [78, 100.5, 76.7]];
  for (const [z0, z1, xr] of bays) {
    const m = (z0 + z1) / 2;
    caja(0.3, xr, 0, H, z0, z1, 'ladrillo', BRICK2);
    gable(0.3, z0, z1, 'ladrillo', BRICK2);
    gable(xr, z0, z1, 'ladrillo', BRICK2);
    slope(0.2, xr + 0.1, z0, H + 0.05, m, R);
    slope(0.2, xr + 0.1, z1, H + 0.05, m, R);
    ridge(0.2, xr + 0.1, m);
    // valley gutter
    caja(0.2, xr, H - 0.1, H + 0.12, z0 - 0.2, z0 + 0.2, 'metal', GREY);
    // left side: loading door and high windows
    caja(0.15, 0.3, 0, 4.4, m - 2.4, m + 2.4, 'metal', 0x73797d);
    for (let y = 0.6; y < 4.3; y += 0.6) pano('izq', m - 2.3, m + 2.3, y, y + 0.05, 0.135, 'metal', 0x565b5f);
    ventana('izq', z0 + 1.5, z0 + 5.5, 5.4, 6.6, 0.3, {vidrio: GLASS, marco: FRAME, nx: 4});
    ventana('izq', z1 - 5.5, z1 - 1.5, 5.4, 6.6, 0.3, {vidrio: GLASS, marco: FRAME, nx: 4});
    // skylight sheets on the front slope
    for (let x = 12; x < xr - 6; x += 12) {
      const f = t => [H + 0.09 + (R - H - 0.05) * t, z0 + (m - z0) * t];
      const a = f(0.3), b = f(0.75);
      cuad([x, a[0], a[1]], [x + 1.1, a[0], a[1]], [x + 1.1, b[0], b[1]], [x, b[0], b[1]], 'liso', 0xb3b8b2);
    }
  }
  // front wall of the second bay, visible left of the white gable
  ventana('frente', 2, 4, 5.2, 6.5, 23, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(5.6, 6.8, 0, 2.3, 22.93, 23, 'metal', DARK);

  // ---------- right side ----------
  gable(XE, ZW, 23, 'ladrillo', BRICK);
  for (const [z0, z1] of [[3, 21], [25, 40], [44, 58], [62, 76]]) {
    const n = Math.round((z1 - z0) / 2.4), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      ventana('der', z0 + i * w, z0 + (i + 1) * w, 5.13, 6.42, XE, {vidrio: GLASS, marco: FRAME, nx: 2});
    }
    caja(XE, XE + 0.08, 3.6, 3.95, z0 - 1, z1 + 1, 'concreto', CONC);
  }
  caja(XE, XE + 0.08, 0, 3.4, 49, 53, 'metal', 0x73797d);

  // ---------- back ----------
  // low flat-roofed annex
  caja(76.7, 95.4, 0, 4.6, 78, 85.7, 'ladrillo', BRICK2);
  caja(76.7, 95.4, 4.6, 4.85, 78, 85.7, 'concreto', CONC);
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 78.5 + i * 3.3, 80.5 + i * 3.3, 1.6, 3, 85.7, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  // rear wall
  caja(0.2, 76.8, H - 0.17, H + 0.07, 100.4, 100.6, 'metal', GREY);
  for (let i = 0; i < 9; i++) {
    const x = 3 + i * 8.2;
    ventana('fondo', x, x + 4, 5.3, 6.5, 100.5, {vidrio: GLASS, marco: FRAME, nx: 4});
    caja(x + 5.9, x + 6.2, 0, H - 0.17, 100.5, 100.65, 'concreto', CONC);
  }
  for (const x of [19, 43.8]) caja(x, x + 4.5, 0, 4.2, 100.5, 100.58, 'metal', 0x73797d);
}
