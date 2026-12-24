export const medidas = { ancho: 9.0, fondo: 13.8, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 13.8;
  const NEGRO = 0x17171b, MURO = 0x8d8c88, OSC = 0x3b3d45, ALU = 0x85888a;
  const VID = 0x4b5759, VIDC = 0xa9b4b8, BLANCO = 0xdfe0dc, LAD = 0x8f4f3b;

  // ---------- Main volume ----------
  const zb = D - 0.1;
  caja(0.03, W - 0.03, 0, 7.5, 0.9, zb, 'concreto', MURO);

  // Black fascia / tall front parapet
  const zf = 0.86;
  caja(0, W, 5.5, 8.2, zf, 1.16, 'liso', NEGRO);
  caja(0, W, 8.2, 8.25, zf - 0.03, 1.2, 'metal', 0x2a2a2e);
  caja(0, W, 5.46, 5.58, zf - 0.06, zf, 'metal', 0x4a4b4e);
  for (let i = 1; i < 5; i++) {
    pano('frente', i * 1.8 - 0.01, i * 1.8 + 0.01, 5.6, 8.18, zf - 0.006, 'liso', 0x242429);
  }

  // Side and rear parapets
  caja(0, 0.2, 7.3, 8.0, 1.16, zb, 'liso', OSC);
  caja(W - 0.2, W, 7.3, 8.0, 1.16, zb, 'liso', OSC);
  caja(0.2, W - 0.2, 7.4, 7.85, zb - 0.2, zb, 'concreto', MURO);

  // Low-pitched sheet roof behind the parapets
  const zm = (1.16 + zb - 0.2) / 2;
  inclinado(0.2, W - 0.2, 7.52, 1.16, 7.9, zm, 'metal', 0x8b8f90);
  inclinado(0.2, W - 0.2, 7.9, zm, 7.52, zb - 0.2, 'metal', 0x7f8384);
  caja(0.2, W - 0.2, 7.8, 7.94, zm - 0.12, zm + 0.12, 'metal', 0x74787a);

  // ---------- Lettering and checkered band ----------
  aviso('frente', 0.9, 4.4, 6.62, 7.55, zf - 0.02, 'Autos', { fondo: NEGRO, tinta: 0xc9c5bb });
  aviso('frente', 4.42, 6.1, 6.62, 7.6, zf - 0.02, '67', { fondo: NEGRO, tinta: 0x3f68c8 });
  // little antennae of the logo above the "o"
  const za = zf - 0.03;
  cuad([3.26, 7.5, za], [3.33, 7.5, za], [3.24, 7.74, za], [3.17, 7.74, za], 'liso', 0xc9c5bb);
  cuad([3.17, 7.74, za], [3.24, 7.74, za], [3.12, 7.8, za], [3.06, 7.76, za], 'liso', 0xc9c5bb);
  cuad([3.36, 7.5, za], [3.43, 7.5, za], [3.54, 7.76, za], [3.47, 7.78, za], 'liso', 0xc9c5bb);
  cuad([3.47, 7.78, za], [3.54, 7.76, za], [3.42, 7.88, za], [3.36, 7.84, za], 'liso', 0xc9c5bb);

  const c0 = 0.15, c1 = 8.95, nc = 50, cw = (c1 - c0) / nc;
  caja(c0, c1, 6.05, 6.37, zf - 0.03, zf, 'liso', BLANCO);
  for (let i = 0; i < nc; i++) {
    const j = i % 2;
    pano('frente', c0 + i * cw, c0 + (i + 1) * cw, 6.07 + j * 0.14, 6.21 + j * 0.14, zf - 0.037, 'liso', NEGRO);
  }

  // ---------- Projecting glazed showroom front ----------
  const gx0 = 0.06, gx1 = W - 0.06, zg = 0.08, yT = 4.6, yS = 5.5;
  caja(gx0, gx1, 0, yT, zg, 0.9, 'metal', ALU);
  const n = 5, bw = (gx1 - gx0) / n;

  for (let i = 0; i < n; i++) {
    const a = gx0 + i * bw, b = a + bw;
    // white structural columns just behind the curtain wall
    const col = (i === 2 || i === 4) ? 0.3 : 0;
    if (col) {
      pano('frente', a + 0.04, a + col, 0.15, 2.55, zg - 0.01, 'liso', BLANCO);
      pano('frente', a + 0.04, a + col, 2.7, yT - 0.05, zg - 0.01, 'liso', BLANCO);
    }
    const l = a + 0.03 + col, r = b - 0.03;
    // upper glass
    ventana('frente', l, r, 2.7, yT - 0.05, zg, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    // lower glass
    if (i === 0) {
      ventana('frente', l, a + bw * 0.62, 0.12, 2.55, zg, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
      ventana('frente', a + bw * 0.62 + 0.04, r, 0.12, 2.55, zg, { vidrio: VID, marco: 0xb4b7b6, grosor: 0.08, saliente: 0.05 });
    } else if (i === 1) {
      ventana('frente', l, a + bw * 0.36, 0.25, 2.55, zg, { vidrio: VID, marco: 0xb4b7b6, grosor: 0.07, saliente: 0.05 });
      ventana('frente', a + bw * 0.36 + 0.04, r, 0.25, 2.55, zg, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    } else if (i === 2) {
      // entrance: double glass door
      ventana('frente', l, r, 0.03, 2.55, zg, { vidrio: 0x414c4f, marco: 0x6b6e70, grosor: 0.09, saliente: 0.06, nx: 2 });
      const m = (l + r) / 2;
      caja(m - 0.13, m - 0.09, 0.95, 1.35, 0.0, zg, 'metal', 0xc4c6c6);
      caja(m + 0.09, m + 0.13, 0.95, 1.35, 0.0, zg, 'metal', 0xc4c6c6);
    } else {
      ventana('frente', l, r, 0.25, 2.55, zg, { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05 });
    }
    // brick plinth under the fixed panes
    if (i === 1 || i >= 3) caja(a, b, 0, 0.22, 0.0, zg, 'ladrillo', LAD);
  }

  // Main posts and horizontal rails
  for (let i = 0; i <= n; i++) {
    const x = Math.min(gx1 - 0.035, Math.max(gx0 + 0.035, gx0 + i * bw));
    caja(x - 0.035, x + 0.035, 0, yT, 0.0, zg, 'metal', ALU);
    // rafters on the sloped glazing
    cuad([x - 0.035, yT + 0.03, zg - 0.03], [x + 0.035, yT + 0.03, zg - 0.03],
         [x + 0.035, yS + 0.03, zf - 0.03], [x - 0.035, yS + 0.03, zf - 0.03], 'metal', ALU);
  }
  caja(gx0, gx1, 2.56, 2.68, -0.01, zg, 'metal', ALU);
  caja(gx0, gx1, yT - 0.05, yT + 0.04, -0.01, zg + 0.02, 'metal', ALU);

  // Sloped glass crown and its glazed ends
  inclinado(gx0, gx1, yT, zg, yS, zf, 'vidrio', VIDC);
  const ym = (yT + yS) / 2, zmid = (zg + zf) / 2;
  for (const x of [gx0, gx1]) {
    cuad([x, yT, zg], [x, yT, 0.9], [x, yS, 0.9], [x, ym, zmid], 'vidrio', VIDC);
  }

  // Glazed returns
  for (const s of [['izq', gx0], ['der', gx1]]) {
    ventana(s[0], 0.12, 0.86, 0.15, 2.55, s[1], { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04 });
    ventana(s[0], 0.12, 0.86, 2.7, yT - 0.05, s[1], { vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.04 });
  }

  // Address sign over the entrance
  const ex = gx0 + 2.5 * bw;
  caja(ex - 0.55, ex + 0.55, 2.72, 3.24, -0.03, zg, 'liso', 0x33363a);
  aviso('frente', ex - 0.53, ex + 0.53, 3.04, 3.22, -0.04, 'AV. CARRERA 68', { fondo: 0xf0f0ec, tinta: 0x222222 });
  aviso('frente', ex - 0.53, ex + 0.53, 2.74, 3.04, -0.04, '67D - 50', { fondo: 0xf0f0ec, tinta: 0x151515 });

  // Small notice on the right-hand panes
  const nx0 = gx0 + 3 * bw + 1.05;
  caja(nx0, nx0 + 0.55, 1.45, 1.95, 0.02, zg, 'liso', 0xe9ecec);
  pano('frente', nx0 + 0.03, nx0 + 0.52, 1.77, 1.92, 0.01, 'liso', 0x3d86b8);
  pano('frente', nx0 + 0.08, nx0 + 0.22, 1.53, 1.69, 0.01, 'liso', 0xb8483c);

  // ---------- Party walls ----------
  for (const s of [['izq', 0.02], ['der', W - 0.02]]) {
    pano(s[0], 1.16, zb, 5.5, 7.3, s[1], 'liso', OSC);
    pano(s[0], 0.92, 2.6, 5.0, 5.5, s[1], 'ladrillo', LAD);
    for (let k = 1; k < 4; k++) {
      const z = 0.9 + k * 3.2;
      pano(s[0], z - 0.15, z + 0.15, 0, 5.5, s[1], 'concreto', 0x7c7b77);
    }
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, W - 0.6, 3.6, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zb, { vidrio: VID, marco: ALU, nx: 2 });
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, zb, zb + 0.08, 'concreto', 0xa19f99);
  }, { margenX: 0.25, margenY: 0.05 });
  caja(0.9, 1.9, 0, 2.2, zb, zb + 0.05, 'metal', 0x565b5e);
  ventana('fondo', 3.0, 4.8, 1.1, 2.3, zb, { vidrio: VID, marco: ALU, nx: 2 });
  ventana('fondo', 5.8, 7.6, 1.1, 2.3, zb, { vidrio: VID, marco: ALU, nx: 2 });
  caja(W - 0.45, W - 0.35, 0, 7.4, zb, zb + 0.09, 'metal', 0x9a9c9b);
}
