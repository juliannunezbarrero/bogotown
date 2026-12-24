export const medidas = { ancho: 64.3, fondo: 10, alto: 6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 64.3, D = 10;
  const NEGRO = 0x24211f, HOLLIN = 0x3a2e29, NARANJA = 0xa2603f, BLANCO = 0xb9b8b1, HORM = 0x9c9a93;
  const ruido = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- drawing helpers (painted murals) ----------
  const trazo = (xa, ya, xb, yb, w, z, color, mat) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 0.001) return;
    const ux = dx / L * w / 2, uy = dy / L * w / 2;
    const f = (x, y) => [x, Math.max(0.06, y), z];
    cuad(f(xa - ux - uy, ya - uy + ux), f(xa - ux + uy, ya - uy - ux),
         f(xb + ux + uy, yb + uy - ux), f(xb + ux - uy, yb + uy + ux), mat || 'liso', color);
  };
  const G = {
    A: [[0,0,0.1,1],[0.1,1,1,1],[1,1,1,0],[0.05,0.42,1,0.42]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    Z: [[0,1,1,1],[1,1,0,0],[0,0,1,0]],
    Q: [[0,0,0,1],[0,1,1,1],[1,1,0,0],[0,0,1,0],[1,0,1,0.6]],
    X: [[0,1,0.5,0.5],[1,1,0,0],[0,0,1,0],[1,0,1,0.5]],
    K: [[0,0,0,1],[0,0.45,0.95,1],[0.3,0.55,1,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,0.5,0.8,0.5],[0,0,1,0]],
    G: [[1,1,0,0.9],[0,0.9,0,0.1],[0,0.1,1,0],[1,0,1,0.45],[1,0.45,0.5,0.45]],
    R: [[0,0,0,1],[0,1,0.9,0.95],[0.9,0.95,0.9,0.5],[0.9,0.5,0,0.45],[0.35,0.45,1,0]],
    M: [[0,0,0.1,1],[0.1,1,0.5,0.4],[0.5,0.4,0.9,1],[0.9,1,1,0]],
    U: [[0,1,0.1,0],[0.1,0,0.9,0],[0.9,0,1,1]],
    L: [[0.1,1,0,0],[0,0,1,0.05]]
  };
  const letra = (ch, x, y, w, h, g, z, color) => {
    G[ch].forEach(s => trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, g, z, color));
  };
  const mural = (txt, x0, x1, y0, h, g, relleno, borde, halo) => {
    const n = txt.length, paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * paso + g * 0.7, w = paso - g * 1.4;
      const y = y0 + g * 0.6 + (i % 2) * 0.12;
      const hh = h - g * 1.2 - (i % 2) * 0.12;
      if (halo !== undefined) letra(txt[i], x, y, w, hh, g + 0.26, -0.045, halo);
      letra(txt[i], x, y, w, hh, g + 0.14, -0.055, borde);
      letra(txt[i], x, y, w, hh, g, -0.065, relleno);
    }
  };
  // sooty brick wall with peeled orange patches along its upper half
  const muro = (x0, x1, h, sem) => {
    caja(x0, x1, 0, h, 0, 0.25, 'ladrillo', HOLLIN);
    const n = Math.floor((x1 - x0) * 5);
    for (let i = 0; i < n; i++) {
      const w = 0.2 + ruido(sem + i) * 0.65;
      const a = x0 + 0.05 + ruido(sem + i * 3 + 0.3) * (x1 - x0 - w - 0.1);
      const fila = Math.floor(ruido(sem + i * 5 + 0.7) * 11);
      const y = h - 0.2 - fila * 0.19;
      const c = [NARANJA, 0x7d4a35, 0x1f1b1a, 0x8a5038][i % 4];
      pano('frente', a, a + w, y, y + 0.14, -0.012, 'ladrillo', c);
    }
    // uneven coping
    for (let x = x0, i = 0; x < x1 - 0.05; x += 1.3, i++) {
      caja(x, Math.min(x1, x + 1.27), h, h + 0.05 + (i % 3) * 0.025, 0, 0.25, 'ladrillo', 0x2b2523);
    }
  };

  // ---------- ground and party walls ----------
  caja(0, W, 0, 0.05, 0, D, 'concreto', 0x77746d);
  caja(0, 0.2, 0, 3.9, 0.25, D, 'ladrillo', 0x7c5a49);
  caja(W - 0.2, W, 0, 4.5, 0.25, D, 'ladrillo', 0x5a453b);

  // ---------- sheds behind the street wall ----------
  const galpon = (x0, x1, z0, z1, eave, peak, cPared, cTecho) => {
    const m = (x0 + x1) / 2;
    caja(x0, x1, 0, eave, z0, z1, 'ladrillo', cPared);
    [z0, z1].forEach(z => {
      cuad([x0, eave, z], [m, eave, z], [m, peak, z], [x0, eave + 0.01, z], 'liso', cTecho);
      cuad([m, eave, z], [x1, eave, z], [x1, eave + 0.01, z], [m, peak, z], 'liso', cTecho);
    });
    cuad([x0, eave, z0], [m, peak, z0], [m, peak, z1], [x0, eave, z1], 'metal', cTecho);
    cuad([m, peak, z0], [x1, eave, z0], [x1, eave, z1], [m, peak, z1], 'metal', cTecho);
    for (let i = 0; i < 2; i++) {
      const a = i ? m : x0, b = i ? x1 : m, ya = i ? peak : eave, yb = i ? eave : peak;
      trazo(a + 0.06, ya, b - 0.06, yb, 0.1, z0 - 0.02, 0x55565a, 'metal');
    }
  };
  // left shed, dark gable seen through the bars
  galpon(0.2, 14, 2.5, D, 3.9, 5.1, 0x4a494b, 0x3f4044);
  rejilla(0.8, 13.4, 2.3, 3.75, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.5, {vidrio: 0x4c5a61, marco: 0x6d6d6a, nx: 4, ny: 2});
  }, {margenX: 0.2, margenY: 0.05});
  // dark gable behind the black gate
  galpon(18.5, 29, 2.5, 6, 4.1, 5.25, 0x4a4442, 0x36373a);
  rejilla(19, 28.5, 2.2, 3.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.5, {vidrio: 0x4c5a61, marco: 0x55524e, nx: 3, ny: 2});
  }, {margenX: 0.25, margenY: 0.05});
  // long pale metal roof with a blue stretch
  caja(14, 41, 0, 4.75, 6, D, 'ladrillo', 0x94563f);
  caja(14, 41, 4.62, 4.8, 5.9, 6.05, 'metal', 0xc9cac8);
  inclinado(14, 35, 4.8, 5.9, 5.4, D, 'metal', 0xc4c8ca);
  inclinado(35, 39.5, 4.8, 5.9, 5.4, D, 'metal', 0x3a55a4);
  inclinado(39.5, 41, 4.8, 5.9, 5.4, D, 'metal', 0xc4c8ca);
  pano('fondo', 14, 41, 4.75, 5.4, D, 'metal', 0xaeb1b1);
  cuad([14, 4.75, 5.95], [14, 4.75, D], [14, 5.4, D], [14, 4.8, 5.95], 'metal', 0xaeb1b1);
  cuad([41, 4.75, 5.95], [41, 4.75, D], [41, 5.4, D], [41, 4.8, 5.95], 'metal', 0xaeb1b1);
  for (let x = 15; x < 41; x += 1.5) {
    cuad([x, 4.82, 5.9], [x + 0.06, 4.82, 5.9], [x + 0.06, 5.42, D], [x, 5.42, D], 'metal', 0xa2a7aa);
  }
  // low building hidden by the right-hand wall
  caja(41, W - 0.2, 0, 4.1, 4, D, 'ladrillo', 0x6e5245);
  inclinado(41, W - 0.2, 4.12, 4, 4.4, D, 'metal', 0x8d9092);
  pano('fondo', 41, W - 0.2, 4.1, 4.4, D, 'metal', 0x8d9092);
  rejilla(42, 63, 1.6, 3.5, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4, {vidrio: 0x4c5a61, marco: 0x6d6d6a, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.1});
  // red flue
  caja(12.7, 13.1, 3.9, 5.7, 7.6, 8, 'metal', 0x8a4034);
  caja(12.6, 13.2, 5.1, 5.35, 7.5, 8.1, 'metal', 0x8a4034);
  caja(12.8, 13, 5.7, 6, 7.7, 7.9, 'metal', 0x6f352c);

  // ---------- 1. pale sheet-metal gates in a concrete frame (0 - 14) ----------
  [0, 6.8, 13.65].forEach((x, i) => caja(x, x + 0.35, 0, i === 1 ? 4.85 : 4.6, -0.05, 0.3, 'concreto', HORM));
  [[0.35, 6.8], [7.15, 13.65]].forEach((t, k) => {
    const a = t[0], b = t[1];
    caja(a, b, 0.05, 3.1, 0.02, 0.08, 'metal', BLANCO);
    for (let x = a + 0.12; x < b - 0.06; x += 0.27) {
      caja(x, x + 0.07, 0.08, 3.08, -0.025, 0.02, 'metal', 0xa7a69f);
    }
    caja(a, b, 3.05, 3.14, -0.03, 0.1, 'metal', 0x77756f);
    for (let x = a + 0.15; x < b; x += 0.24) {
      caja(x, x + 0.03, 3.1, 4.27, 0.04, 0.07, 'metal', 0x4b4844);
    }
    caja(a, b, 3.65, 3.69, 0.035, 0.075, 'metal', 0x4b4844);
    if (k === 0) {
      caja(a, b, 4.25, 4.52, 0, 0.26, 'concreto', 0xa5a39b);
      for (let x = a + 0.15; x < b; x += 0.3) caja(x, x + 0.03, 4.5, 4.95, 0.1, 0.13, 'metal', 0x3d3a37);
      [1.3, 5.3].forEach(x => {
        trazo(x, 4.5, x + 0.45, 5.05, 0.04, 0.12, 0x3d3a37, 'metal');
        trazo(x + 0.45, 5.05, x + 0.9, 4.95, 0.04, 0.12, 0x3d3a37, 'metal');
      });
    } else {
      caja(a, b, 4.22, 4.28, 0.03, 0.09, 'metal', 0x5a5650);
      caja(a, b, 4.52, 4.58, 0.03, 0.09, 'metal', 0x5a5650);
      const n = 14, p = (b - a) / n;
      for (let i = 0; i < n; i++) {
        trazo(a + i * p, i % 2 ? 4.55 : 4.25, a + (i + 1) * p, i % 2 ? 4.25 : 4.55, 0.04, 0.06, 0x5a5650, 'metal');
      }
    }
  });
  mural('MKMA', 1.6, 6.5, 1.75, 1.15, 0.3, 0xc2b52f, 0x3b2e2a);
  mural('RUKE', 1.5, 6.5, 0.35, 1.2, 0.16, 0xaab0b0, 0x59636a);
  mural('AMRNK', 7.4, 13.4, 1.6, 1.15, 0.2, 0x93a5ad, 0x5c6c74);

  // ---------- 2. black barred gate (14 - 17) ----------
  caja(14, 17, 0.05, 2.3, 0.02, 0.08, 'metal', NEGRO);
  for (let x = 14.05; x < 17; x += 0.2) caja(x, x + 0.04, 0.05, 3.7, -0.01, 0.03, 'metal', 0x2b2a2a);
  caja(14, 17, 3.65, 3.75, -0.02, 0.09, 'metal', NEGRO);
  caja(16.9, 17, 0, 3.9, -0.02, 0.12, 'metal', NEGRO);
  mural('GR', 14.3, 16.7, 0.7, 1.4, 0.2, 0xd6d3cc, 0x9c3a35);

  // ---------- 3. brick stretch left of the black gate (17 - 20) ----------
  muro(17, 20, 4, 3);
  mural('UN', 17.1, 18.5, 0.4, 1.9, 0.2, 0x8d9698, 0x2a2b2e);
  mural('G', 18.5, 19.9, 0.5, 1.8, 0.28, 0x6f8c86, 0x23292a);
  trazo(18.8, 1.75, 19.6, 1.55, 0.22, -0.075, 0xa58bb0);
  trazo(18.9, 1.45, 19.5, 1.35, 0.14, -0.075, 0xb7a552);

  // ---------- 4. black sheet gate with barbed wire (20 - 28) ----------
  caja(20, 28, 0.05, 3.9, 0.02, 0.1, 'metal', 0x1d1e21);
  for (let x = 20.15; x < 27.9; x += 0.31) caja(x, x + 0.05, 0.08, 3.86, -0.015, 0.02, 'metal', 0x2b2c30);
  caja(20, 28, 3.84, 3.98, -0.03, 0.14, 'metal', 0x2a2a2c);
  caja(20, 20.12, 0, 3.98, -0.03, 0.14, 'metal', 0x2a2a2c);
  caja(27.88, 28, 0, 3.98, -0.03, 0.14, 'metal', 0x2a2a2c);
  caja(20.35, 20.47, 3.9, 4.95, 0.02, 0.12, 'metal', 0x39393a);
  caja(27.45, 27.57, 3.9, 5.05, 0.02, 0.12, 'metal', 0x39393a);
  [4.25, 4.55, 4.85].forEach(y => caja(20.47, 27.45, y, y + 0.015, 0.06, 0.075, 'metal', 0x6b6a68));
  for (let i = 0; i < 20; i++) {
    const cx = 20.8 + i * 0.33, r = 0.27;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
      trazo(cx + Math.cos(a) * r, 4.72 + Math.sin(a) * r, cx + Math.cos(b) * r, 4.72 + Math.sin(b) * r, 0.016, 0.07, 0x77757a, 'metal');
    }
  }
  aviso('frente', 20.35, 27.65, 3.02, 3.72, -0.035, 'OWL.PEGADOMIEK', {fondo: 0x1d1e21, tinta: 0xe8e8e8});
  mural('GEE', 20.35, 24.6, 0.55, 2.35, 0.5, 0xa9abad, 0x26272a, 0xdedfe0);
  trazo(24.75, 2.3, 24.95, 2.3, 0.4, -0.06, 0xb3b5b6);
  mural('EKEN', 25.2, 27.75, 0.65, 1.95, 0.17, 0xb58ab6, 0x5f3a66);
  [[25.4, 2.55], [25.8, 2.7], [26.2, 2.6], [26.6, 2.72]].forEach(q => trazo(q[0], q[1], q[0] + 0.04, q[1], 0.1, -0.05, 0xb04f9b));

  // ---------- 5. brick wall with the blue mural (28 - 41) ----------
  muro(28, 41, 4.3, 41);
  pano('frente', 29.2, 30.3, 1.1, 2.5, -0.025, 'liso', 0x9a8d6c);
  pano('frente', 29.4, 30.1, 0.8, 2.7, -0.028, 'liso', 0xa3966f);
  pano('frente', 31, 40.7, 0.1, 1.5, -0.03, 'liso', 0x4f8ea3);
  mural('AKMAR', 30.9, 40.8, 0.25, 2.6, 0.5, 0x5fb0c9, 0x25262c, 0x8a7f96);
  // arrow and dotted diamond details
  cuad([33.2, 1.7, -0.08], [34.3, 2.5, -0.08], [34.4, 2.05, -0.08], [34.9, 1.7, -0.08], 'liso', 0x86cfe0);
  for (let i = 0; i < 6; i++) {
    const x = 32 + (i % 3) * 0.2, y = 1.95 + Math.floor(i / 3) * 0.18;
    pano('frente', x, x + 0.1, y, y + 0.1, -0.08, 'liso', 0x1c1c20);
  }

  // ---------- 6. tall brick wall with pink lettering (41 - 64.3) ----------
  muro(41, W, 4.6, 97);
  pano('frente', 41.1, W - 0.1, 2.55, 2.85, -0.018, 'liso', 0x4c4a4d);
  // concrete tie columns
  caja(41, 41.22, 0, 4.7, -0.02, 0.27, 'concreto', 0x5d5350);
  caja(49, 49.35, 0, 4.78, -0.02, 0.27, 'concreto', 0x65585a);
  caja(49.15, 49.18, 4.75, 5, 0.1, 0.13, 'metal', 0x4a3a34);
  [56.6, 60.6].forEach(x => {
    pano('frente', x, x + 0.3, 2.6, 3.4, -0.02, 'concreto', 0x55504c);
    pano('frente', x + 0.05, x + 0.25, 3, 3.3, -0.024, 'liso', 0x171514);
  });
  const ROSA = 0x8d5660;
  const letras = [[41.5, 'A'], [43.4, 'K'], [45.3, 'Q'], [47.2, 'N'], [49.7, 'A'], [51.6, 'Q'], [54.1, 'Z'], [57.1, 'X'], [59, 'A'], [61.1, 'Q'], [62.9, 'N']];
  letras.forEach((l, i) => {
    const w = l[0] > 62 ? 1.05 : 1.35;
    letra(l[1], l[0] + 0.12, 3.05, w, 1.1, 0.23, -0.035, ROSA);
    for (let k = 0; k < 5; k++) { // paint drips
      const x = l[0] + 0.1 + ruido(i * 9 + k) * w, lar = 0.15 + ruido(i * 7 + k + 0.5) * 0.4;
      pano('frente', x, x + 0.025, 2.96 - lar, 2.98, -0.03, 'liso', ROSA);
    }
  });
  // blue mural, left of the tie column
  pano('frente', 41.4, 47.2, 0.1, 2.3, -0.028, 'liso', 0x4d93b0);
  mural('KOLA'.replace('O', 'U'), 41.35, 47.3, 0.15, 2.45, 0.45, 0x5aa9c6, 0x2a2430, 0xb9c3cc);
  // chain-link pattern
  pano('frente', 47.4, 48.9, 0.1, 2.5, -0.025, 'liso', 0x2f2837);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) {
    const x = 47.45 + i * 0.28, y = 0.15 + j * 0.28, s = (i + j) % 2;
    trazo(x, s ? y : y + 0.28, x + 0.28, s ? y + 0.28 : y, 0.025, -0.035, 0x9a94a8);
  }
  // aqua mural with cream and blue bands
  pano('frente', 49.6, 64, 0.1, 2.2, -0.028, 'liso', 0x86a9a3);
  mural('ARUKUM', 49.55, 64.05, 0.15, 2.5, 0.62, 0x93bbb3, 0x211d24, 0x4a7fb8);
  const CREMA = 0xc4ae74, AZUL = 0x3f7fb5;
  [50.7, 52.3, 54.2, 55.6, 57.4, 59.1, 60.6, 61.7, 63.2].forEach((x, i) => {
    pano('frente', x - 0.07, x + 0.43, 0.3, 2.05, -0.072, 'liso', 0x211d24);
    for (let k = 0; k < 5; k++) {
      pano('frente', x, x + 0.36, 0.37 + k * 0.33, 0.66 + k * 0.33, -0.08, 'liso', (k + i) % 3 === 0 ? AZUL : CREMA);
    }
  });
  aviso('frente', 49.75, 50.55, 1.35, 1.9, -0.085, "YO'", {fondo: 0x93bbb3, tinta: 0x2c2036});

  // ---------- rear face: plain party wall with a few high openings ----------
  rejilla(1, 63, 2.6, 3.5, 12, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4c5a61, marco: 0x6d6d6a, saliente: 0.05, nx: 3});
  }, {margenX: 1.4, margenY: 0.05});
}
