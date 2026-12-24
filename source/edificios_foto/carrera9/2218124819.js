export const medidas = { ancho: 25.9, fondo: 46.6, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb57a5c, LAD2 = 0xa96d50, LADC = 0xc18a6b, NEG = 0x1d1c1e, CREMA = 0xd8cfbd;
  const BLANCO = 0xdcdad2, GRIS = 0x77746f, OSC = 0x2c343b, CORT = 0xb4b8ba, MED = 0x59636b;
  const sills = [3.4, 6.2, 8.95, 11.7, 14.4];
  const H = 1.9;

  // ---------- main tower ----------
  const X0 = 5.5, X1 = 25.1, ZF = 12.25, ZB = 46.5;
  caja(X0, X1, 0, 16.9, ZF, ZB, 'ladrillo', LAD);
  techo(X0 + 0.25, X1 - 0.25, ZF + 0.25, ZB - 0.25, 16.92, 'concreto', 0x8d8880);
  caja(X0, X1, 16.9, 17.25, ZF, ZF + 0.25, 'ladrillo', LAD);
  caja(X0, X1, 16.9, 17.25, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, 16.9, 17.25, ZF + 0.25, ZB - 0.25, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, 16.9, 17.25, ZF + 0.25, ZB - 0.25, 'ladrillo', LAD);

  // central projecting section and chimney column
  const ZC = 11.75;
  caja(10.5, 20.1, 0, 17.1, ZC, ZF, 'ladrillo', LAD);
  caja(14.0, 16.6, 0, 18.1, 11.0, 13.2, 'ladrillo', LAD);
  caja(13.94, 16.66, 18.1, 18.25, 10.94, 13.26, 'ladrillo', LAD2);
  caja(14.9, 15.5, 18.25, 18.55, 11.8, 12.4, 'metal', 0x3a3836);

  // corner bays, one at each end
  const vidL = [CORT, 0x9da3a6, MED, 0x9fa6a8];
  const vidR = [CORT, 0xa5a59f, OSC, OSC];
  [[5.7, vidL], [20.9, vidR]].forEach(([b, vid], k) => {
    caja(b, b + 4, 5.65, 17.25, ZC, ZF, 'ladrillo', LADC);
    caja(b - 0.04, b + 4.04, 17.25, 17.33, ZC - 0.04, ZF + 0.1, 'ladrillo', LAD2);
    for (let f = 1; f < 5; f++) {
      const s = sills[f], t = s + H, v = vid[f - 1];
      ventana('frente', b + 0.06, b + 1.5, s, t, ZC, { vidrio: v, marco: NEG });
      ventana('frente', b + 1.5, b + 2.45, s - 0.45, t, ZC, { vidrio: k === 1 && f === 2 ? 0xb9b39c : OSC, marco: NEG });
      pano('frente', b + 1.5, b + 2.45, t - 0.42, t - 0.36, ZC - 0.065, 'metal', NEG);
      ventana('frente', b + 2.45, b + 3.94, s, t, ZC, { vidrio: v, marco: NEG });
      baranda('frente', b + 1.52, b + 2.43, s - 0.43, ZC - 0.05, { alto: 0.5, color: NEG, cada: 0.13 });
      caja(b, b + 4, t, t + 0.06, ZC - 0.07, ZC, 'liso', CREMA);
      ventana('izq', ZC + 0.03, ZF - 0.02, s, t, b, { vidrio: v, marco: NEG, grosor: 0.05 });
      ventana('der', ZC + 0.03, ZF - 0.02, s, t, b + 4, { vidrio: v, marco: NEG, grosor: 0.05 });
    }
  });
  // flat windows below the bays
  ventana('frente', 7.1, 9.7, sills[0], sills[0] + H, ZF, { vidrio: 0x8c8f8f, marco: NEG, nx: 2 });
  ventana('frente', 20.9, 23.6, sills[0], sills[0] + H, ZF, { vidrio: 0x9b9c99, marco: NEG, nx: 2 });

  // central windows: small one at the corner, larger one with railing beside the column
  for (let f = 1; f < 5; f++) {
    const s = sills[f], t = s + H;
    const c1 = [MED, CORT, OSC, 0xaeb4b8][f - 1], c2 = [OSC, MED, MED, 0x9aa1a5][f - 1];
    const c3 = [CORT, OSC, OSC, OSC][f - 1], c4 = [CORT, 0xa8aaa6, MED, MED][f - 1];
    ventana('frente', 10.56, 11.65, s + 0.15, t, ZC, { vidrio: c1, marco: NEG });
    ventana('frente', 12.05, 13.75, s - 0.35, t, ZC, { vidrio: c2, marco: NEG });
    ventana('frente', 16.85, 18.55, s - 0.35, t, ZC, { vidrio: c3, marco: NEG });
    ventana('frente', 18.95, 20.04, s + 0.15, t, ZC, { vidrio: c4, marco: NEG });
    ventana('izq', ZC + 0.03, ZF - 0.02, s + 0.15, t, 10.5, { vidrio: c1, marco: NEG, grosor: 0.05 });
    ventana('der', ZC + 0.03, ZF - 0.02, s + 0.15, t, 20.1, { vidrio: c4, marco: NEG, grosor: 0.05 });
    baranda('frente', 12.08, 13.72, s - 0.33, ZC - 0.07, { alto: 0.55, color: NEG, cada: 0.14 });
    baranda('frente', 16.88, 18.52, s - 0.33, ZC - 0.07, { alto: 0.55, color: NEG, cada: 0.14 });
    [[10.5, 11.7], [12.0, 13.8], [16.8, 18.6], [18.9, 20.1]].forEach(([a, b]) =>
      caja(a, b, t, t + 0.06, ZC - 0.07, ZC, 'liso', CREMA));
  }
  // terrace doors on the first floor, above entrance and stationery shop
  ventana('frente', 16.9, 19.9, 3.5, 5.4, ZC, { vidrio: OSC, marco: NEG, nx: 3 });
  inclinado(16.8, 20.1, 5.2, 10.3, 5.6, ZC, 'vidrio', 0x4c4a48);
  [16.8, 18.4, 20.05].forEach(x => caja(x, x + 0.05, 3.4, 5.2, 10.3, 10.36, 'metal', NEG));
  caja(16.8, 20.1, 5.14, 5.2, 10.3, 10.36, 'metal', NEG);

  // garage under the right bay, service door under the left bay
  pano('frente', 20.95, 24.7, 0, 2.0, ZF - 0.02, 'liso', 0x17120f);
  caja(20.9, 24.8, 2.0, 2.12, ZF - 0.08, ZF, 'liso', CREMA);
  for (let i = 0; i < 14; i++) {
    const x = 21.0 + i * 0.25;
    cuad([x, 0, ZF - 0.04], [x + 0.1, 0, ZF - 0.04], [x + 0.35, 2, ZF - 0.04], [x + 0.25, 2, ZF - 0.04], 'liso', 0x4d2c20);
  }
  pano('frente', 8.2, 9.9, 0, 2.2, ZF - 0.02, 'metal', 0x221f1f);
  for (let i = 0; i < 9; i++) caja(8.25 + i * 0.19, 8.29 + i * 0.19, 0, 2.2, ZF - 0.06, ZF, 'metal', 0x3b3633);

  // ---------- pharmacy volume (two storeys, terrace on top) ----------
  const DZ = 2.95, DX0 = 10.1, DX1 = 14.9;
  caja(DX0, DX1, 0, 5.95, DZ, ZC, 'ladrillo', LADC);
  techo(DX0 + 0.1, DX1 - 0.1, DZ + 0.1, ZC - 0.75, 5.97, 'concreto', 0x94887c);
  caja(DX0 - 0.04, DX1 + 0.04, 5.8, 5.96, DZ - 0.05, DZ + 0.15, 'ladrillo', LAD2);
  baranda('frente', DX0 + 0.05, DX1 - 0.05, 5.95, DZ + 0.08, { alto: 0.8, color: NEG, cada: 0.16 });
  baranda('izq', DZ + 0.08, ZC - 0.05, 5.95, DX0 + 0.08, { alto: 0.8, color: NEG, cada: 0.18 });
  baranda('der', DZ + 0.08, ZC - 0.8, 5.95, DX1 - 0.08, { alto: 0.8, color: NEG, cada: 0.18 });
  ventana('frente', 10.55, 14.5, 3.45, 5.3, DZ, { vidrio: 0x2b3135, marco: NEG, nx: 3 });
  for (let i = 0; i < 4; i++) pano('frente', 10.65, 14.4, 4.2 + i * 0.2, 4.26 + i * 0.2, DZ - 0.07, 'liso', 0x7d8588);
  baranda('frente', 10.58, 14.47, 3.47, DZ - 0.1, { alto: 0.6, color: NEG, cada: 0.2 });
  caja(10.5, 14.55, 5.3, 5.36, DZ - 0.08, DZ, 'liso', CREMA);
  caja(10.5, 14.7, 2.72, 3.4, DZ - 0.15, DZ, 'liso', 0x1b2a78);
  aviso('frente', 11.5, 14.6, 2.78, 3.34, DZ - 0.17, 'DROGUERÍA SAPAQ', { fondo: 0x1b2a78, tinta: 0xffffff });
  // heart logo
  const hz = DZ - 0.18;
  cuad([11.05, 2.8, hz], [10.77, 3.1, hz], [10.9, 3.28, hz], [11.05, 3.17, hz], 'liso', 0xf2f2f2);
  cuad([11.05, 2.8, hz], [11.33, 3.1, hz], [11.2, 3.28, hz], [11.05, 3.17, hz], 'liso', 0xf2f2f2);
  pano('frente', 11.02, 11.08, 2.96, 3.16, hz - 0.01, 'liso', 0xd8434f);
  pano('frente', 10.95, 11.15, 3.03, 3.09, hz - 0.012, 'liso', 0xd8434f);
  ventana('frente', 10.55, 12.0, 0.1, 2.68, DZ, { vidrio: 0x222b3c, marco: NEG });
  ventana('frente', 12.0, 13.5, 0.1, 2.68, DZ, { vidrio: 0x263246, marco: NEG, nx: 2 });
  ventana('frente', 13.5, 14.65, 0.1, 2.68, DZ, { vidrio: 0x263a68, marco: NEG });
  aviso('frente', 13.6, 14.55, 1.9, 2.35, DZ - 0.08, 'Droguería', { fondo: 0x1f3a86, tinta: 0xf07080 });
  aviso('frente', 13.6, 14.55, 1.45, 1.85, DZ - 0.08, '601 755 0910', { fondo: 0x1f3a86, tinta: 0xffffff });
  pano('frente', 13.6, 14.55, 0.25, 1.1, DZ - 0.08, 'liso', 0x4f9fc4);
  // left flank
  ventana('izq', 4.6, 5.7, 3.75, 5.4, DX0, { vidrio: OSC, marco: NEG });
  ventana('izq', 4.6, 5.7, 0.7, 2.6, DX0, { vidrio: OSC, marco: NEG });
  ventana('izq', 9.6, 11.0, 3.4, 5.3, DX0, { vidrio: MED, marco: NEG, nx: 2 });
  caja(DX0 - 0.05, DX0, 3.0, 3.12, DZ, ZC, 'ladrillo', LAD2);
  // green parasol
  const ux = 12.5, uz = 5.1;
  caja(ux - 0.04, ux + 0.04, 5.95, 8.4, uz - 0.04, uz + 0.04, 'metal', 0x4a3a2c);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    const P = (r, t, y) => [ux + r * Math.cos(t), y, uz + r * Math.sin(t)];
    cuad(P(1.9, a, 7.55), P(1.9, b, 7.55), P(0.04, b, 8.4), P(0.04, a, 8.4), 'liso', i % 2 ? 0x14533f : 0x186049);
    cuad(P(1.9, a, 7.38), P(1.9, b, 7.38), P(1.9, b, 7.55), P(1.9, a, 7.55), 'liso', 0x103f31);
  }

  // ---------- residential entrance ----------
  caja(14.9, 18, 0, 3.4, 5.1, ZC, 'concreto', 0xc9c6bd);
  caja(14.95, 18, 0, 0.35, 4.3, 5.1, 'concreto', 0x85827c);
  caja(14.95, 17.95, 2.95, 4.5, 4.25, 5.4, 'liso', BLANCO);
  caja(15.0, 16.5, 0.35, 1.45, 4.45, 5.1, 'liso', BLANCO);
  caja(15.0, 16.5, 1.45, 2.95, 4.5, 5.1, 'liso', 0x3a4242);
  ventana('frente', 15.0, 16.5, 1.45, 2.95, 4.5, { vidrio: 0x47524f, marco: 0x5b5f5e });
  for (let i = 0; i < 3; i++) pano('frente', 15.1, 16.4, 1.8 + i * 0.3, 1.9 + i * 0.3, 4.43, 'liso', 0x8b9492);
  ventana('frente', 16.5, 17.95, 0.35, 2.95, 5.1, { vidrio: 0x4d5a57, marco: 0x5b5f5e, nx: 2 });
  caja(16.15, 17.75, 3.15, 4.25, 4.19, 4.25, 'liso', 0x141414);
  aviso('frente', 16.2, 17.7, 3.7, 4.15, 4.17, 'PARQUE DE CORCEGA', { fondo: 0x141414, tinta: 0xeeeeea });
  aviso('frente', 16.2, 17.7, 3.25, 3.65, 4.17, 'Av. 9 No. 145 - 62', { fondo: 0x141414, tinta: 0xeeeeea });
  caja(17.8, 18.05, 3.4, 4.5, 4.35, 7.5, 'liso', BLANCO);

  // ---------- stationery shop (one storey, terrace on top) ----------
  const PX = 20.75, PZ = 4.3;
  caja(18, PX, 0, 3.4, PZ, ZF, 'ladrillo', LADC);
  techo(15, PX - 0.1, 5.4, ZC, 3.42, 'concreto', 0x9a8f84);
  caja(18, PX + 0.05, 3.28, 3.44, PZ - 0.05, PZ + 0.15, 'ladrillo', LAD2);
  caja(PX - 0.15, PX + 0.05, 3.28, 3.44, PZ + 0.15, ZC, 'ladrillo', LAD2);
  baranda('frente', 18.05, PX - 0.05, 3.44, PZ + 0.05, { alto: 1.0, color: NEG, cada: 0.15 });
  baranda('der', PZ + 0.05, ZC, 3.44, PX - 0.05, { alto: 1.0, color: NEG, cada: 0.15 });
  ventana('frente', 18.25, 20.45, 0.75, 2.6, PZ, { vidrio: 0x2a1b17, marco: NEG, nx: 2 });
  caja(18.1, 20.6, 0.62, 0.75, PZ - 0.12, PZ, 'ladrillo', LAD2);
  pano('frente', 18.32, 19.2, 0.8, 2.55, PZ - 0.08, 'liso', 0x151515);
  ['PAPELERIA', 'FOTOCOPIAS', 'B/N COLOR', 'IMPRESION', 'LASER', 'LAMINACION', 'ANILLADO'].forEach((t, i) =>
    aviso('frente', 18.36, 19.16, 2.28 - i * 0.24, 2.5 - i * 0.24, PZ - 0.1, t, { fondo: 0x151515, tinta: 0xe8e8e0 }));
  ventana('der', 5.0, 7.2, 0.75, 2.6, PX, { vidrio: 0x6a6455, marco: NEG, grosor: 0.1 });
  for (let i = 1; i < 9; i++) pano('der', 5.0 + i * 0.244, 5.03 + i * 0.244, 0.85, 2.0, PX + 0.05, 'metal', 0xb8ad8c);
  for (let i = 0; i < 5; i++) pano('der', 5.1, 7.1, 0.95 + i * 0.23, 0.98 + i * 0.23, PX + 0.055, 'metal', 0xb8ad8c);
  aviso('der', 5.2, 7.0, 2.05, 2.45, PX + 0.07, 'PAPELERIA PAPELYE', { fondo: 0x3a3833, tinta: 0xf0f0e8 });
  ventana('der', 9.3, 10.7, 1.8, 2.75, PX, { vidrio: 0x2b2220, marco: NEG, nx: 5 });

  // ---------- left garden wall with round opening, low rear annex ----------
  caja(0.05, X0, 0, 5.1, 11.9, 12.25, 'ladrillo', LAD);
  caja(0.02, X0, 5.1, 5.24, 11.84, 12.31, 'ladrillo', LAD2);
  caja(0.05, X0, 0, 3.0, 12.25, 19.9, 'ladrillo', LAD);
  techo(0.05, X0, 12.25, 19.9, 3.02, 'concreto', 0x8d8880);
  const cx = 2.4, cy = 3.7;
  for (let i = 0; i < 20; i++) {
    const a = i * Math.PI / 10, b = (i + 1) * Math.PI / 10;
    const P = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(P(0.9, a, 11.86), P(1.14, a, 11.86), P(1.14, b, 11.86), P(0.9, b, 11.86), 'ladrillo', i % 2 ? 0xc59a78 : 0xb98866);
    cuad(P(1.14, a, 11.85), P(1.2, a, 11.85), P(1.2, b, 11.85), P(1.14, b, 11.85), 'liso', CREMA);
  }
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 10, b = a + Math.PI / 10;
    const ya = cy + 0.92 * Math.sin(a), yb = cy + 0.92 * Math.sin(b);
    const wa = 0.92 * Math.cos(a) + 0.01, wb = 0.92 * Math.cos(b) + 0.01;
    cuad([cx - wa, ya, 11.88], [cx + wa, ya, 11.88], [cx + wb, yb, 11.88], [cx - wb, yb, 11.88], 'liso', 0x2a1d1a);
  }
  // front planter wall and ramp parapet
  caja(0.05, 4.85, 0, 2.5, 9.2, 9.5, 'ladrillo', LADC);
  caja(0.05, 4.87, 2.5, 2.62, 9.15, 9.55, 'ladrillo', LAD2);
  caja(0.05, 4.85, 0, 0.6, 9.14, 9.2, 'liso', 0x232326);
  caja(0.05, 4.55, 0, 0.18, 7.4, 9.2, 'concreto', 0x7d7a74);
  caja(4.55, 4.85, 0, 0.95, 0.1, 9.2, 'ladrillo', LADC);
  caja(4.5, 4.88, 0.95, 1.07, 0.05, 9.2, 'ladrillo', LAD2);
  // solid planter bed and side wall tying the planter wall to the garden wall
  caja(0.1, 4.55, 0, 0.3, 9.45, 11.95, 'concreto', 0x7d7a74);
  caja(4.55, 4.84, 0, 2.5, 9.45, 11.95, 'ladrillo', LADC);
  caja(4.5, 4.86, 2.5, 2.61, 9.5, 11.95, 'ladrillo', LAD2);

  // ---------- both side facades ----------
  ['izq', 'der'].forEach(c => {
    const w = c === 'izq' ? X0 : X1, d = c === 'izq' ? -1 : 1;
    const box = (z0, z1, y0, y1, s, m, col) => caja(Math.min(w, w + d * s), Math.max(w, w + d * s), y0, y1, z0, z1, m, col);
    // downpipe at the front corner
    box(12.5, 12.62, 0, 17.0, 0.1, 'metal', NEG);
    // narrow vertical windows
    for (let f = 0; f < 5; f++) {
      if (c === 'izq' && f === 0) continue;
      const s = sills[f];
      [14.6, 17.4, 20.2, 22.4].forEach((z, i) => {
        if (f === 4 && (i === 1 || i === 2)) return;
        ventana(c, z, z + 0.65, s - 0.2, s + H, w, { vidrio: i % 2 ? 0x8f989c : MED, marco: NEG });
      });
    }
    // corbelled brick box on the top floor
    box(16.6, 21.6, 14.0, 17.25, 0.45, 'ladrillo', LADC);
    for (let i = 0; i < 5; i++) {
      const z = 16.7 + i * 1.1;
      box(z, z + 0.4, 13.65, 14.0, 0.36, 'ladrillo', LAD2);
      box(z, z + 0.4, 13.3, 13.65, 0.22, 'ladrillo', LAD2);
    }
    ventana(c, 17.3, 18.3, 14.5, 16.2, w + d * 0.45, { vidrio: OSC, marco: NEG });
    ventana(c, 19.8, 20.8, 14.5, 16.2, w + d * 0.45, { vidrio: OSC, marco: NEG });
    // white glazed bays with tapered feet
    [[24.4, 27.4], [37.2, 40.2]].forEach(([a, b]) => {
      box(a, b, 11.2, 18.0, 0.5, 'liso', BLANCO);
      box(a + 0.25, b - 0.25, 10.75, 11.2, 0.38, 'liso', BLANCO);
      box(a + 0.55, b - 0.55, 10.3, 10.75, 0.26, 'liso', BLANCO);
      box(a + 0.9, b - 0.9, 9.85, 10.3, 0.14, 'liso', BLANCO);
      [11.7, 14.4].forEach(s => {
        ventana(c, a + 0.1, b - 0.1, s, s + H, w + d * 0.5, { vidrio: 0x66727a, marco: NEG, nx: 3 });
        baranda(c, a + 0.1, b - 0.1, s, w + d * 0.54, { alto: 0.5, color: NEG, cada: 0.2 });
      });
      [3.4, 6.2].forEach(s => ventana(c, a + 0.6, b - 0.6, s, s + H, w, { vidrio: MED, marco: NEG, nx: 2 }));
    });
    // brick bays between them
    [[29.0, 32.0], [42.0, 45.0]].forEach(([a, b]) => {
      box(a, b, 2.9, 17.25, 0.45, 'ladrillo', LADC);
      sills.forEach((s, f) => {
        ventana(c, a + 0.3, b - 0.3, s, s + H, w + d * 0.45, { vidrio: f % 2 ? 0x8d9599 : OSC, marco: NEG, nx: 3 });
        baranda(c, a + 0.3, b - 0.3, s, w + d * 0.49, { alto: 0.5, color: NEG, cada: 0.25 });
      });
    });
    sills.forEach(s => ventana(c, 34.2, 35.0, s - 0.2, s + H, w, { vidrio: MED, marco: NEG }));
  });

  // ---------- back (inferred, same rhythm) ----------
  sills.forEach((s, f) => {
    [[6.2, 9.6, 3], [10.8, 12.0, 1], [12.6, 14.3, 2], [16.3, 18.0, 2], [18.6, 19.8, 1], [21.0, 24.4, 3]].forEach(([a, b, n], i) =>
      ventana('fondo', a, b, s, s + H, ZB, { vidrio: (i + f) % 3 ? MED : 0x9da3a6, marco: NEG, nx: n }));
  });
  pano('fondo', 14.5, 16.1, 0, 2.3, ZB + 0.03, 'metal', 0x3a3633);

  // ---------- penthouse and roof ----------
  const PZ0 = 15.0;
  caja(6.6, 24.0, 16.9, 19.5, PZ0, 44, 'ladrillo', LAD);
  caja(6.52, 24.08, 19.5, 19.62, PZ0 - 0.08, 44.08, 'ladrillo', LAD2);
  techo(6.6, 24.0, PZ0, 44, 19.64, 'concreto', 0x8a857d);
  caja(9.6, 21.0, 19.5, 20.0, PZ0 + 0.3, 36, 'ladrillo', LAD);
  caja(11.6, 19.0, 20.0, 20.45, PZ0 + 0.6, 30, 'ladrillo', LADC);
  techo(11.6, 19.0, PZ0 + 0.6, 30, 20.47, 'concreto', 0x8a857d);
  [[7.2, 10.2, 3], [11.0, 13.8, 3], [16.8, 19.6, 3], [20.4, 23.4, 3]].forEach(([a, b, n]) => {
    ventana('frente', a, b, 17.1, 19.1, PZ0, { vidrio: 0x5d686e, marco: NEG, nx: n });
    ventana('fondo', a, b, 17.3, 19.1, 44, { vidrio: 0x5d686e, marco: NEG, nx: n });
  });
  for (let i = 0; i < 5; i++) {
    const z = 20 + i * 4.8;
    ventana('izq', z, z + 1.8, 17.4, 19.0, 6.6, { vidrio: MED, marco: NEG, nx: 2 });
    ventana('der', z, z + 1.8, 17.4, 19.0, 24.0, { vidrio: MED, marco: NEG, nx: 2 });
  }
  // terrace railings
  baranda('frente', 5.75, 9.65, 17.3, ZC + 0.12, { alto: 0.75, color: NEG, cada: 0.16 });
  baranda('frente', 20.95, 24.85, 17.3, ZC + 0.12, { alto: 0.75, color: NEG, cada: 0.16 });
  baranda('frente', 10.5, 14.0, 17.08, ZC + 0.12, { alto: 0.8, color: NEG, cada: 0.16 });
  baranda('frente', 16.6, 20.1, 17.08, ZC + 0.12, { alto: 0.8, color: NEG, cada: 0.16 });
  baranda('izq', 12.3, 15.3, 17.24, X0 + 0.12, { alto: 0.8, color: NEG, cada: 0.18 });
  baranda('der', 12.3, 15.3, 17.24, X1 - 0.12, { alto: 0.8, color: NEG, cada: 0.18 });
  // dark pergolas at both terraces
  [[5.8, 11.2], [19.4, 24.8]].forEach(([a, b]) => {
    [a, (a + b) / 2, b - 0.1].forEach(x => {
      caja(x, x + 0.1, 16.9, 18.9, 12.55, 12.65, 'metal', NEG);
      caja(x, x + 0.1, 18.9, 19.05, 12.3, PZ0, 'metal', NEG);
    });
    caja(a, b, 18.8, 18.92, 12.5, 12.7, 'metal', NEG);
    for (let i = 0; i < 9; i++) caja(a, b, 19.05, 19.11, 12.35 + i * 0.29, 12.47 + i * 0.29, 'metal', 0x2b2725);
  });
  // brick chimneys with vent slots at both sides
  [5.5, 23.5].forEach(x => {
    caja(x, x + 1.6, 16.9, 21.45, 15.4, 17.0, 'ladrillo', LADC);
    caja(x, x + 1.6, 21.45, 21.62, 15.35, 17.05, 'ladrillo', LAD2);
    for (let i = 0; i < 4; i++) {
      const o = 0.22 + i * 0.32;
      pano('frente', x + o, x + o + 0.17, 20.85, 21.3, 15.38, 'liso', 0x2a1f1b);
      pano('izq', 15.4 + o, 15.57 + o, 20.85, 21.3, x - 0.02, 'liso', 0x2a1f1b);
      pano('der', 15.4 + o, 15.57 + o, 20.85, 21.3, x + 1.62, 'liso', 0x2a1f1b);
    }
  });
  // lift and stair head
  caja(13.4, 17.2, 19.5, 21.4, 31, 35.5, 'ladrillo', LAD2);
  techo(13.4, 17.2, 31, 35.5, 21.42, 'concreto', GRIS);
}
