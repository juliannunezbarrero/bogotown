export const medidas = { ancho: 32.0, fondo: 13.9, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa08a72, BR2 = 0x8a745e, BL = 0x3b3f4f, WH = 0xd9d7d0, BK = 0x1d1e22;
  const GL = 0xb4bec4, GD = 0x55626b, SL = 0x8d8a84, GREEN = 0x4f6b2c;
  const Y0 = 3.1, F0 = 3.6, H = 2.7, TOP = 14.5, PAR = 15.3, ZB = 13.6, XE = 28.4, REC = 1.3;
  const floors = [0, 1, 2, 3].map(i => F0 + H * i);
  // oblique left facade line
  const fx = z => 0.15 + z * 0.3796;

  // oblique quad parallel to the left facade
  function oq(z0, z1, y0, y1, off, mat, col){
    cuad([fx(z0) + off, y0, z0], [fx(z1) + off, y0, z1], [fx(z1) + off, y1, z1], [fx(z0) + off, y1, z0], mat, col);
  }
  // oblique prism between the facade line (plus off) and inner x values
  function prism(z0, z1, y0, y1, off, xi0, xi1, mat, col, under, top){
    const a = fx(z0) + off, b = fx(z1) + off;
    oq(z0, z1, y0, y1, off, mat, col);
    cuad([a, y1, z0], [b, y1, z1], [xi1, y1, z1], [xi0, y1, z0], top ? 'concreto' : mat, top || col);
    cuad([a, y0, z0], [b, y0, z1], [xi1, y0, z1], [xi0, y0, z0], 'liso', under || col);
    cuad([a, y0, z0], [xi0, y0, z0], [xi0, y1, z0], [a, y1, z0], mat, col);
    cuad([b, y0, z1], [xi1, y0, z1], [xi1, y1, z1], [b, y1, z1], mat, col);
  }
  // railing with horizontal bars, straight
  function railF(a0, a1, y, z){
    for (let k = 0; k < 6; k++) {
      const yy = y + 0.12 + k * 0.17, t = k === 5 ? 0.05 : 0.025;
      caja(a0, a1, yy, yy + t, z, z + 0.04, 'metal', BK);
    }
    const n = Math.max(2, Math.round((a1 - a0) / 0.9));
    for (let k = 0; k <= n; k++) {
      const x = a0 + (a1 - a0 - 0.04) * k / n;
      caja(x, x + 0.04, y, y + 1.0, z, z + 0.05, 'metal', BK);
    }
  }
  // railing with horizontal bars, oblique
  function railO(z0, z1, y){
    for (let k = 0; k < 6; k++) {
      const yy = y + 0.12 + k * 0.17;
      oq(z0, z1, yy, yy + (k === 5 ? 0.055 : 0.03), 0.05, 'metal', BK);
    }
    const n = Math.max(2, Math.round((z1 - z0) / 0.9));
    for (let k = 0; k <= n; k++) {
      const z = z0 + (z1 - z0 - 0.05) * k / n;
      oq(z, z + 0.05, y, y + 1.02, 0.05, 'metal', BK);
    }
  }
  // glass on the oblique ground wall
  function winO(z0, z1, y0, y1, off, n){
    oq(z0, z1, y0, y1, off - 0.03, 'metal', BK);
    const w = (z1 - z0) / n;
    for (let k = 0; k < n; k++) oq(z0 + k * w + 0.05, z0 + (k + 1) * w - 0.05, y0 + 0.06, y1 - 0.06, off - 0.05, 'vidrio', GD);
  }

  // ---------- UPPER VOLUME: core stepped behind the oblique side ----------
  const steps = [
    [REC, 4.6, fx(4.6)], [4.6, 5.1, fx(5.1)], [5.1, 8.3, fx(8.3)],
    [8.3, 9.3, fx(9.3)], [9.3, 12.7, fx(12.7)], [12.7, ZB, fx(ZB)]
  ];
  for (const s of steps) caja(s[2], XE, Y0, TOP, s[0], s[1], 'ladrillo', BR);

  // front layer, solid between balconies
  const solids = [[fx(4.6), 12.1], [14.7, 18.1], [19.8, 22.9], [25.6, 26.1]];
  for (const s of solids) caja(s[0], s[1], Y0, TOP, 0, REC, 'ladrillo', BR);

  // front balconies
  const balc = [[12.1, 14.7], [18.1, 19.8], [22.9, 25.6], [26.1, XE]];
  balc.forEach((b, bi) => {
    floors.forEach(f => {
      caja(b[0], b[1], f - 0.5, f + 0.05, 0, REC, 'ladrillo', BR);
      pano('frente', b[0], b[1], f - 0.17, f + 0.05, -0.015, 'ladrillo', BR2);
      const c = f + 2.195;
      cuad([b[0], c, 0], [b[1], c, 0], [b[1], c, REC], [b[0], c, REC], 'liso', WH);
      railF(b[0] + 0.02, b[1] - 0.02, f + 0.05, 0.05);
      const g0 = b[0] + (bi === 2 ? 0.55 : 0.25), g1 = b[1] - (bi === 3 ? 0.5 : 0.12);
      ventana('frente', g0, g1, f + 0.06, f + 2.1, REC, {vidrio: bi === 2 ? 0x8d9899 : GD, marco: BK, nx: bi === 1 ? 2 : 3, ny: 1});
      if (bi === 3) {
        for (let k = 0; k < 6; k++) {
          const yy = f + 0.17 + k * 0.17;
          caja(XE - 0.06, XE - 0.02, yy, yy + (k === 5 ? 0.05 : 0.025), 0.05, REC, 'metal', BK);
        }
      }
    });
    caja(b[0], b[1], floors[3] + 2.2, TOP, 0, REC, 'ladrillo', BR);
  });

  // large windows and small bathroom windows on the main facade
  const wins = [[2.4, 4.3, 1], [7.0, 9.0, 1], [9.9, 11.8, 0], [15.2, 17.1, 0], [20.5, 22.5, 0]];
  floors.forEach((f, i) => {
    for (const w of wins) {
      const y0 = f + 0.65, y1 = f + 2.15;
      const blue = (i + Math.round(w[0])) % 4 === 0;
      ventana('frente', w[0], w[1], y0, y1, 0, {vidrio: blue ? 0x74879a : GL, marco: BK, grosor: 0.06});
      const m = w[2] ? w[1] - 0.45 : w[0] + 0.42;
      caja(m, m + 0.06, y0, y1, -0.06, 0, 'metal', BK);
      pano('frente', w[0] - 0.1, w[1] + 0.1, y1, y1 + 0.22, -0.015, 'ladrillo', BR2);
      pano('frente', w[0] - 0.1, w[1] + 0.1, y0 - 0.12, y0, -0.015, 'ladrillo', BR2);
    }
    ventana('frente', 5.15, 6.3, f + 1.45, f + 2.05, 0, {vidrio: GD, marco: BK, nx: 2, ny: 1});
    pano('frente', 5.75, 6.24, f + 1.51, f + 1.99, -0.05, 'metal', 0x26282c);
    pano('frente', 5.05, 6.4, f + 2.05, f + 2.25, -0.015, 'ladrillo', BR2);
  });
  aviso('frente', 10.5, 11.6, floors[0] + 1.35, floors[0] + 1.9, -0.07, 'SE VENDE', {fondo: 0xe8e8e8, tinta: 0x2b4a86});

  // brick base course outside the blue frames
  pano('frente', 9.7, 17.6, Y0, Y0 + 0.25, -0.02, 'ladrillo', BR2);
  pano('frente', 26.1, XE, Y0, Y0 + 0.25, -0.02, 'ladrillo', BR2);

  // ---------- BLUE FRAMES, main facade ----------
  function frame(x0, x1, w, zc0, zc1){
    caja(x0, x0 + w, Y0, 14.7, -0.14, zc0, 'liso', BL);
    caja(x1 - w, x1, Y0, 14.7, -0.14, zc1, 'liso', BL);
    caja(x0 + w, x1 - w, Y0, 3.66, -0.14, 0.02, 'liso', BL);
    caja(x0 + w, x1 - w, 14.2, 14.7, -0.14, 0.02, 'liso', BL);
    cuad([x0, Y0, -0.14], [x1, Y0, -0.14], [x1, Y0, 0.02], [x0, Y0, 0.02], 'liso', BL);
    // panel joints
    for (let y = 4.6; y < 14; y += 1.0) {
      pano('frente', x0, x0 + w, y, y + 0.025, -0.15, 'liso', 0x23252f);
      pano('frente', x1 - w, x1, y, y + 0.025, -0.15, 'liso', 0x23252f);
    }
    for (let x = x0 + 1.2; x < x1 - 0.6; x += 1.2) {
      pano('frente', x, x + 0.025, Y0, 3.66, -0.15, 'liso', 0x23252f);
      pano('frente', x, x + 0.025, 14.2, 14.7, -0.15, 'liso', 0x23252f);
    }
  }
  frame(1.6, 9.7, 0.45, 0.45, 0.02);
  frame(17.6, 26.1, 0.5, 0.02, REC);
  // blue lining of the balconies beside the frame
  pano('der', 0.0, REC, Y0 + 0.55, 13.9, 18.115, 'liso', BL);
  pano('der', 0.0, REC, Y0 + 0.55, 13.9, 26.115, 'liso', BL);

  // ---------- LEFT OBLIQUE FACADE ----------
  const bays = [[0, 4.6, fx(4.6)], [5.1, 8.3, fx(8.3)], [9.3, 12.7, fx(12.7)]];
  bays.forEach((b, bi) => {
    floors.forEach(f => {
      prism(b[0], b[1], f - 0.5, f + 0.05, 0, b[2], b[2] + 0.01, 'ladrillo', BR, WH, SL);
      oq(b[0], b[1], f - 0.17, f + 0.05, -0.015, 'ladrillo', BR2);
      railO(b[0] + 0.03, b[1] - 0.05, f + 0.05);
      const g0 = bi === 0 ? 0.7 : b[0] + 0.6;
      ventana('izq', g0, b[1] - 0.35, f + 0.06, f + 2.1, b[2], {vidrio: 0x8fa0aa, marco: BK, nx: bi === 0 ? 4 : 3, ny: 1});
      if (bi === 0) railF(0.2, 1.6, f + 0.05, 0.03);
    });
    prism(b[0], b[1], floors[3] + 2.2, TOP, 0, b[2], b[2] + 0.01, 'ladrillo', BR, WH, SL);
  });
  // brick piers
  prism(4.6, 5.1, Y0, TOP, 0, fx(5.1), fx(5.1) + 0.01, 'ladrillo', BR, WH);
  prism(8.3, 9.3, Y0, TOP, 0, fx(9.3), fx(9.3) + 0.01, 'ladrillo', BR, WH);
  prism(12.7, ZB, Y0, TOP, 0, fx(ZB), fx(ZB) + 0.01, 'ladrillo', BR, WH);
  // blue frame on the oblique side
  const ofr = (z0, z1, y0, y1) => prism(z0, z1, y0, y1, -0.12, fx(z0) + 0.02, fx(z1) + 0.02, 'liso', BL);
  ofr(4.6, 5.1, Y0, 14.7);
  ofr(12.7, 13.2, Y0, 14.7);
  ofr(5.1, 12.7, Y0, 3.66);
  ofr(5.1, 12.7, 14.2, 14.7);
  for (let y = 4.6; y < 14; y += 1.0) {
    oq(4.6, 5.1, y, y + 0.025, -0.13, 'liso', 0x23252f);
    oq(12.7, 13.2, y, y + 0.025, -0.13, 'liso', 0x23252f);
  }
  for (let z = 6.2; z < 12.5; z += 1.1) oq(z, z + 0.025, Y0, 3.66, -0.13, 'liso', 0x23252f);

  // ---------- SOFFITS OF THE OVERHANG ----------
  cuad([fx(0), Y0 - 0.005, 0], [XE, Y0 - 0.005, 0], [XE, Y0 - 0.005, 1.4], [fx(1.4), Y0 - 0.005, 1.4], 'liso', WH);
  cuad([fx(1.4), Y0 - 0.005, 1.4], [fx(ZB), Y0 - 0.005, ZB], [7, Y0 - 0.005, ZB], [7, Y0 - 0.005, 1.4], 'liso', WH);

  // ---------- GROUND FLOOR ----------
  const GZ = 0.7, GO = 0.9;
  caja(6.0, XE, 0, Y0, GZ, ZB, 'ladrillo', BR);
  prism(GZ, 10, 0, Y0, GO, 6.0, 6.01, 'ladrillo', BR);
  caja(fx(ZB), 6.0, 0, Y0, 13.25, ZB, 'ladrillo', BR);
  // side: lobby glass, small window, dark slatted gate
  winO(1.5, 5.4, 0.6, 2.75, GO, 3);
  winO(7.3, 8.5, 1.7, 2.3, GO, 2);
  oq(GZ, 10, 2.85, Y0, GO - 0.02, 'ladrillo', BR2);
  pano('izq', 10.05, 13.2, 0, 2.95, 5.97, 'metal', 0x2a2421);
  for (let y = 0.15; y < 2.9; y += 0.2) caja(5.92, 5.97, y, y + 0.09, 10.05, 13.2, 'metal', 0x3a302b);
  // raised planter wall with fence along the side
  prism(0.3, 9.5, 0, 0.75, 0.1, fx(0.3) + 0.32, fx(9.5) + 0.32, 'ladrillo', BR);
  for (let k = 0; k <= 34; k++) {
    const z = 0.35 + k * 0.265;
    oq(z, z + 0.05, 0.75, 1.6, 0.2, 'metal', BK);
  }
  oq(0.3, 9.5, 0.9, 0.95, 0.19, 'metal', BK);
  oq(0.3, 9.5, 1.42, 1.47, 0.19, 'metal', BK);

  // main street: lobby glazing
  ventana('frente', 2.3, 6.2, 0.6, 2.75, GZ, {vidrio: 0x6f7d7c, marco: BK, grosor: 0.05, nx: 2, ny: 1});
  pano('frente', 2.35, 6.15, 0.95, 1.15, GZ - 0.055, 'liso', 0xb9c1bf);
  ventana('frente', 7.3, 13.0, 0.55, 2.75, GZ, {vidrio: 0x5f6b6c, marco: BK, grosor: 0.05, nx: 5, ny: 1});
  pano('frente', 7.35, 9.5, 0.95, 1.15, GZ - 0.055, 'liso', 0xb9c1bf);
  caja(10.65, 10.69, 1.0, 1.9, GZ - 0.12, GZ, 'metal', 0xc8c8c8);
  caja(10.95, 10.99, 1.0, 1.9, GZ - 0.12, GZ, 'metal', 0xc8c8c8);
  aviso('frente', 7.7, 8.3, 1.6, 2.15, GZ - 0.07, 'VENDO ARRIENDO', {fondo: 0x4a3f86, tinta: 0xffffff});
  pano('frente', 1.4, 13.9, 2.82, Y0, GZ - 0.02, 'ladrillo', BR2);
  // entrance steps
  for (let k = 0; k < 4; k++) {
    caja(8.6, 13.0, k * 0.135, (k + 1) * 0.135, -0.75 + k * 0.33, GZ, 'concreto', 0x3d414a);
    pano('frente', 8.6, 13.0, (k + 1) * 0.135 - 0.03, (k + 1) * 0.135, -0.76 + k * 0.33, 'liso', 0xb0b0b0);
  }
  // planter with fence at the corner
  caja(0.6, 8.6, 0, 0.75, -0.75, -0.5, 'ladrillo', BR);
  caja(0.6, 8.6, 0, 0.6, -0.5, GZ, 'concreto', 0x4a4030);
  caja(1.4, 7.6, 0.6, 0.95, -0.35, 0.3, 'liso', GREEN);
  for (let x = 0.65; x < 6.9; x += 0.24) caja(x, x + 0.045, 0.75, 1.55, -0.65, -0.61, 'metal', BK);
  caja(0.6, 6.9, 0.88, 0.93, -0.66, -0.6, 'metal', BK);
  caja(0.6, 6.9, 1.38, 1.43, -0.66, -0.6, 'metal', BK);
  caja(13.0, 15.4, 0, 0.5, -0.6, GZ, 'ladrillo', BR);
  caja(13.15, 15.25, 0.5, 0.8, -0.45, 0.5, 'liso', GREEN);

  // white band, sign, gate with pots
  caja(14.0, 23.0, 2.6, Y0, GZ - 0.12, GZ, 'liso', WH);
  caja(19.3, 20.2, 0, Y0, GZ - 0.2, GZ, 'ladrillo', BR);
  caja(16.0, 17.8, 1.35, 2.35, GZ - 0.06, GZ, 'metal', 0x4a3029);
  aviso('frente', 16.05, 17.75, 1.4, 2.3, GZ - 0.075, 'El Cedro', {fondo: 0x4a3029, tinta: 0xd9a24a});
  pano('frente', 20.3, 22.6, 0, 2.6, GZ - 0.03, 'metal', 0x2b211c);
  for (let k = 0; k <= 12; k++) {
    const x = 20.3 + k * 0.187;
    caja(x, x + 0.05, 0, 2.6, GZ - 0.08, GZ - 0.03, 'metal', k % 6 === 0 ? BK : 0x4a372c);
  }
  caja(20.3, 22.6, 1.72, 1.8, GZ - 0.1, GZ - 0.03, 'metal', BK);
  rejilla(21.05, 22.5, 0.2, 1.65, 5, 4, (a0, a1, y0, y1) => {
    caja(a0 + 0.04, a1 - 0.04, y0 + 0.05, y0 + 0.24, GZ - 0.18, GZ - 0.03, 'liso', 0xb9b5aa);
  }, {margenX: 0.02, margenY: 0.02});
  // banner and planter
  aviso('frente', 23.9, 26.6, 1.1, 2.6, GZ - 0.03, 'El Cedro VENDO - ARRIENDO 300 638 4443', {fondo: 0x6da62f, tinta: 0xffffff});
  pano('frente', 23.0, XE, 2.85, Y0, GZ - 0.02, 'ladrillo', BR2);
  caja(22.8, 28.3, 0, 0.35, -0.1, GZ, 'ladrillo', BR);
  for (let k = 0; k < 9; k++) {
    const x = 22.95 + k * 0.58;
    caja(x, x + 0.5, 0.35, 0.8 + (k * 7 % 4) * 0.1, 0.08, 0.6, 'liso', k > 6 ? 0x8a9a35 : 0x34492a);
  }
  caja(27.6, 28.4, 0, 0.8, -0.9, -0.1, 'ladrillo', BR);

  // ---------- SET-BACK SERVICE CORE, right ----------
  const SZ = 1.4, XR = 31.8;
  caja(XE, XR, 0, 14.9, SZ, ZB, 'ladrillo', 0x967f69);
  floors.forEach(f => {
    ventana('frente', 29.5, 30.8, f + 1.35, f + 2.0, SZ, {vidrio: 0x7d8b90, marco: BK, nx: 2, ny: 1});
    pano('frente', 30.18, 30.74, f + 1.41, f + 1.94, SZ - 0.05, 'metal', 0x2b2e33);
    pano('frente', 29.4, 30.9, f + 2.0, f + 2.2, SZ - 0.015, 'ladrillo', BR2);
  });
  pano('frente', XE, XR, 3.05, 3.3, SZ - 0.02, 'ladrillo', BR2);
  pano('frente', XE + 0.05, 31.6, 0, 2.7, SZ - 0.03, 'metal', BK);
  for (let y = 0.12; y < 2.65; y += 0.14) pano('frente', XE + 0.1, 31.55, y, y + 0.05, SZ - 0.04, 'metal', 0x33353b);
  for (const x of [XE + 0.05, 29.35, 30.0, 30.75, 31.54]) caja(x, x + 0.06, 0, 2.7, SZ - 0.08, SZ - 0.03, 'metal', 0x15161a);
  pano('frente', 28.5, 29.2, 1.72, 1.79, SZ - 0.09, 'liso', 0xe07a28);
  pano('frente', 29.4, 29.95, 1.78, 1.86, SZ - 0.09, 'liso', 0xe07a28);
  cuad([30.1, 1.5, SZ - 0.09], [30.6, 1.5, SZ - 0.09], [30.36, 1.92, SZ - 0.09], [30.34, 1.92, SZ - 0.09], 'liso', 0xe8862c);
  pano('frente', 31.0, 31.35, 1.52, 1.75, SZ - 0.09, 'liso', 0xc5d4e4);
  caja(31.68, XR, 0, 14.9, SZ - 0.1, SZ, 'metal', BK);

  // ---------- BACK FACADE ----------
  floors.forEach(f => {
    for (const x of [8.2, 11.6, 15.0, 18.4, 21.8, 25.2]) {
      ventana('fondo', x, x + 1.8, f + 0.7, f + 2.1, ZB, {vidrio: GL, marco: BK, nx: 2, ny: 1});
    }
    ventana('fondo', 6.2, 6.6, f + 0.4, f + 2.1, ZB, {vidrio: GD, marco: BK});
    ventana('fondo', 29.5, 30.5, f + 1.35, f + 2.0, ZB, {vidrio: GD, marco: BK, nx: 2, ny: 1});
  });

  // ---------- ROOF ----------
  techo(6.0, XE, 0.25, ZB - 0.2, TOP + 0.02, 'concreto', 0x9a9790);
  techo(XE + 0.1, XR - 0.1, SZ + 0.1, ZB - 0.1, 14.92, 'concreto', 0x9a9790);
  // brick parapets
  caja(3.3, XE, TOP, PAR, 0, 0.2, 'ladrillo', BR);
  caja(XE - 0.2, XE, TOP, PAR, 0.2, ZB, 'ladrillo', BR);
  caja(fx(ZB), XE - 0.2, TOP, PAR, ZB - 0.2, ZB, 'ladrillo', BR);
  prism(4.6, ZB, TOP, PAR, 0, fx(4.6) + 0.2, fx(ZB) + 0.2, 'ladrillo', BR);
  caja(3.3, XE, PAR, PAR + 0.05, -0.03, 0.23, 'concreto', 0x8b8378);
  // glass balustrade of the corner roof terrace
  caja(fx(0) + 0.05, 3.3, TOP, 14.65, 0, 0.15, 'ladrillo', BR);
  prism(0, 4.6, TOP, 14.65, 0, fx(0) + 0.15, fx(4.6) + 0.15, 'ladrillo', BR);
  baranda('frente', 0.3, 3.3, 14.65, 0.08, {alto: 0.95, color: 0xb8c0c2, vidrio: 0xbfd6d6});
  oq(0.1, 4.6, 14.65, 15.55, 0.08, 'vidrio', 0xbfd6d6);
  oq(0.1, 4.6, 15.55, 15.6, 0.08, 'metal', 0xb8c0c2);
  // stair / lift head
  caja(23.6, 28.0, TOP, 16.7, 6.0, 10.4, 'ladrillo', BR);
  caja(23.5, 28.1, 16.7, 16.8, 5.9, 10.5, 'concreto', 0x8b8880);
  pano('izq', 7.4, 8.4, TOP, 16.5, 23.58, 'metal', 0x3a3c42);
}
